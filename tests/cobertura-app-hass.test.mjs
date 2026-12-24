// frontend/src/app-hass.js, a ligação da tela com o servidor do app: a Conversa com arquivos e as fotos da tarefa (pelo
// POST), os endereços da foto e do Relatório, o fim de uma assinatura que o servidor recusa e a volta da conexão com o
// servidor respondendo vazio (fora o frontend-app-hass.test.mjs).
import { describe, it, beforeEach, afterEach, mock } from "node:test";
import assert from "node:assert/strict";

class FakeWS {
  static all = [];
  constructor(url) {
    this.url = url;
    this.sent = [];
    FakeWS.all.push(this);
  }
  send(t) {
    this.sent.push(JSON.parse(t));
  }
  open() {
    this.onopen();
  }
  reply(o) {
    this.onmessage({ data: JSON.stringify(o) });
  }
  ok(id, result) {
    this.reply({ type: "result", id, success: true, result });
  }
  last(type) {
    return [...this.sent].reverse().find((m) => m.type === type);
  }
}
globalThis.window = globalThis;
globalThis.location = { href: "https://casa.example/api/hassio_ingress/abc/", protocol: "https:" };
globalThis.WebSocket = FakeWS;
const { createAppHass } = await import("../frontend/src/app-hass.js");

async function abrir(boot = { version: "1.0.0", states: {}, user: { name: "Ana" } }) {
  const mudancas = [];
  const pr = createAppHass((h) => mudancas.push(h));
  const ws = FakeWS.all.at(-1);
  ws.open();
  ws.ok(ws.last("resolvia/bootstrap").id, boot);
  return { hass: await pr, ws, mudancas };
}
const resposta = (status, body) => {
  const f = async (url, opts) => {
    f.ultimo = { url: String(url), opts };
    return { ok: status < 400, status, json: async () => (body === undefined ? Promise.reject(new Error("sem json")) : body) };
  };
  return f;
};

beforeEach(() => {
  FakeWS.all = [];
  window.parent = window;
  mock.timers.enable({ apis: ["setTimeout", "setInterval"] });
});
afterEach(() => {
  mock.timers.reset();
  delete globalThis.fetch;
});

describe("app-hass: a Conversa com arquivos e as fotos da tarefa", () => {
  it("a Conversa manda o pedido em JSON pelo POST; o erro vem com o código, ou com o status", async () => {
    const { hass } = await abrir();
    globalThis.fetch = resposta(200, { reply: "Li." });
    assert.deepEqual(await hass.resolvia.chat({ messages: [{ role: "user", text: "oi" }], files: [{ nome: "a.jpg" }] }), { reply: "Li." });
    assert.equal(globalThis.fetch.ultimo.url, "https://casa.example/api/hassio_ingress/abc/api/chat");
    assert.deepEqual([globalThis.fetch.ultimo.opts.method, JSON.parse(globalThis.fetch.ultimo.opts.body).files], ["POST", [{ nome: "a.jpg" }]]);
    globalThis.fetch = resposta(413, { error: "Arquivo grande demais", code: "too_big" });
    await assert.rejects(hass.resolvia.chat({}), (e) => e.message === "Arquivo grande demais" && e.code === "too_big");
    globalThis.fetch = resposta(502);
    await assert.rejects(hass.resolvia.chat({}), /^Error: O ResolvIA não respondeu\. Espere um pouco e tente de novo\.$/); // 2.176.0: dizia «Erro 502»
  });

  it("a foto vai em JPEG e volta o nome do arquivo; sem o nome, ou recusada, é erro", async () => {
    const { hass } = await abrir();
    globalThis.fetch = resposta(200, { file: "0123456789abcdef.jpg" });
    assert.equal(await hass.resolvia.uploadPhoto({ size: 10 }), "0123456789abcdef.jpg");
    assert.deepEqual([globalThis.fetch.ultimo.url, globalThis.fetch.ultimo.opts.headers["content-type"]], ["https://casa.example/api/hassio_ingress/abc/api/photo", "image/jpeg"]);
    globalThis.fetch = resposta(200, {});
    await assert.rejects(hass.resolvia.uploadPhoto({}), /^Error: Não consegui guardar o arquivo\. Tente de novo\.$/); // 2.175.0: dizia «Erro 200»
    globalThis.fetch = resposta(400, { error: "Não é uma foto" });
    await assert.rejects(hass.resolvia.uploadPhoto({}), /Não é uma foto/);
    globalThis.fetch = resposta(500);
    await assert.rejects(hass.resolvia.uploadPhoto({}), /O ResolvIA não respondeu\./);
  });

  it("os endereços da foto e do Relatório ficam ao lado da página", async () => {
    const { hass } = await abrir();
    assert.equal(hass.resolvia.photoUrl("0123456789abcdef.jpg"), "https://casa.example/api/hassio_ingress/abc/api/photo/0123456789abcdef.jpg");
    assert.equal(hass.resolvia.photoUrl("a b"), "https://casa.example/api/hassio_ingress/abc/api/photo/a%20b");
    assert.equal(hass.resolvia.report("lista=todo.casa"), "https://casa.example/api/hassio_ingress/abc/relatorio?lista=todo.casa");
  });
});

describe("app-hass: assinaturas e a volta da conexão", () => {
  it("o servidor recusa o fim de uma assinatura: nada quebra", async () => {
    const { hass, ws } = await abrir();
    const sub = hass.connection.subscribeMessage(() => {}, { type: "resolvia/subscribe_x" });
    ws.ok(ws.last("resolvia/subscribe_x").id, null);
    const parar = await sub;
    await parar();
    const fim = ws.last("unsubscribe_events");
    ws.reply({ type: "result", id: fim.id, success: false, error: { message: "não existe" } });
    await new Promise((r) => setImmediate(r));
    assert.equal(fim.subscription, ws.last("resolvia/subscribe_x").id);
  });

  it("de volta, o servidor responde sem as listas: as listas ficam vazias", async () => {
    const { ws, mudancas } = await abrir({ version: "1.0.0", states: { "todo.casa": { state: "1" } } });
    ws.onclose();
    mock.timers.tick(1000);
    const ws2 = FakeWS.all.at(-1);
    ws2.open();
    ws2.ok(ws2.last("resolvia/bootstrap").id, {});
    await new Promise((r) => setImmediate(r));
    const h = mudancas.at(-1);
    assert.deepEqual([h.states, h.entities, h.devices, h.connected], [{}, {}, {}, true]);
  });
});
