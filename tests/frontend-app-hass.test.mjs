// frontend/src/app-hass.js: the hass-like object over the app's own websocket (inside the Home Assistant app),
// with reconnection, queued messages, subscriptions and the fetch calls (Falar, IA, Dados).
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
    this.onmessage({ data: typeof o === "string" ? o : JSON.stringify(o) });
  }
  ok(id, result) {
    this.reply({ type: "result", id, success: true, result });
  }
  drop() {
    this.onclose();
  }
  last(type) {
    return [...this.sent].reverse().find((m) => m.type === type);
  }
}
globalThis.window = globalThis;
globalThis.location = { href: "https://casa.example/api/hassio_ingress/abc/", protocol: "https:" };
globalThis.WebSocket = FakeWS;
const { createAppHass, appEnv, textoDaEspera } = await import("../frontend/src/app-hass.js");

const BOOT = { version: "2.30.2", states: { "todo.casa": { state: "2" } }, entities: { e: 1 }, devices: { d: 1 }, user: { name: "Ana" }, ai: { ready: true, images: true, entities: [] } };
async function start(boot = BOOT) {
  const changes = [];
  const pr = createAppHass((h) => changes.push(h));
  const ws = FakeWS.all.at(-1);
  ws.open();
  ws.ok(ws.last("resolvia/bootstrap").id, boot);
  const hass = await pr;
  return { hass, ws, changes, last: () => changes.at(-1) || hass };
}

beforeEach(() => {
  FakeWS.all = [];
  window.parent = window;
  mock.timers.enable({ apis: ["setTimeout", "setInterval"] });
});
afterEach(() => {
  mock.timers.reset();
  delete globalThis.fetch;
});

describe("app-hass: connecting", () => {
  it("opens ws(s) next to the page and builds hass from the bootstrap", async () => {
    const { hass, ws } = await start();
    assert.equal(ws.url, "wss://casa.example/api/hassio_ingress/abc/ws");
    assert.deepEqual(hass.states, BOOT.states);
    assert.deepEqual([hass.version, hass.user.name, hass.user.is_admin, hass.language, hass.connected], ["2.30.2", "Ana", true, "pt-BR", true]);
    assert.equal(hass.resolvia.ai.ready, true);
    assert.equal(hass.themes.darkMode, false);
    assert.equal(ws.last("resolvia/subscribe_lists").type, "resolvia/subscribe_lists");
  });
  it("http: ws://; an empty bootstrap gives empty maps and the AI off", async () => {
    location.protocol = "http:";
    const { hass, ws } = await start({ version: "1" });
    location.protocol = "https:";
    assert.match(ws.url, /^ws:\/\//);
    assert.deepEqual([hass.states, hass.entities, hass.devices, hass.user.name], [{}, {}, {}, ""]);
    assert.deepEqual(hass.resolvia.ai, { ready: false, images: false, entities: [] });
  });
  it("messages sent before the socket opens wait and go in order", async () => {
    const pr = createAppHass(() => {});
    const ws = FakeWS.all.at(-1);
    assert.equal(ws.sent.length, 0);
    ws.open();
    assert.equal(ws.sent[0].type, "resolvia/bootstrap");
    ws.ok(ws.sent[0].id, BOOT);
    await pr;
  });
  it("2.176.0 (RE-T36): a abertura que falha tenta de novo sozinha, e a tela diz o que houve", async (t) => {
    t.mock.method(console, "warn", () => {});
    const vez = async (ms = 0) => {
      for (let i = 0; i < 8; i++) await Promise.resolve();
      mock.timers.tick(ms);
      for (let i = 0; i < 8; i++) await Promise.resolve();
    };
    const ditos = [];
    const pr = createAppHass(() => {}, (up, err) => ditos.push(textoDaEspera(up, err)));
    FakeWS.all.at(-1).drop(); // o app parado: a primeira conexão nem abre
    await vez();
    assert.deepEqual(ditos, ["Sem conexão com o Home Assistant. Reconectando…"]);
    await vez(3000); // outra vez: a conexão volta e o app responde com um erro
    const ws = FakeWS.all.at(-1);
    assert.equal(FakeWS.all.length, 2);
    ws.open();
    ws.reply({ type: "result", id: ws.last("resolvia/bootstrap").id, success: false, error: { code: "failed", message: "Não deu certo. Tente de novo." } });
    await vez();
    assert.equal(ditos.at(-1), "Não consegui abrir o ResolvIA. Tentando de novo…");
    await vez(3000);
    ws.ok(ws.last("resolvia/bootstrap").id, BOOT);
    assert.equal((await pr).version, BOOT.version);
    assert.equal(textoDaEspera(true), "Carregando ResolvIA…");
  });
});

describe("app-hass: calls", () => {
  it("callWS resolves with the result; a failure rejects with the message and code", async () => {
    const { hass, ws } = await start();
    const a = hass.callWS({ type: "resolvia/points/get" });
    ws.ok(ws.last("resolvia/points/get").id, { on: true });
    assert.deepEqual(await a, { on: true });
    const b = hass.callWS({ type: "x" });
    ws.reply({ type: "result", id: ws.last("x").id, success: false, error: { code: "not_found", message: "Lista não encontrada" } });
    await assert.rejects(b, (e) => e.message === "Lista não encontrada" && e.code === "not_found");
    const c = hass.callWS({ type: "y" });
    ws.reply({ type: "result", id: ws.last("y").id, success: false });
    await assert.rejects(c, /^Error: Não deu certo\. Tente de novo\.$/);
  });
  it("callService becomes call_service with the data and the target", async () => {
    const { hass, ws } = await start();
    const p = hass.callService("todo", "add_item", { item: "leite" }, { entity_id: "todo.casa" });
    const m = ws.last("call_service");
    assert.deepEqual({ ...m, id: 0 }, { type: "call_service", domain: "todo", service: "add_item", service_data: { item: "leite" }, target: { entity_id: "todo.casa" }, id: 0 });
    ws.ok(m.id, null);
    await p;
    hass.callService("todo", "x");
    assert.deepEqual(ws.last("call_service").service_data, {});
  });
  it("garbage and answers to nobody are ignored", async () => {
    const { ws } = await start();
    ws.reply("not json {");
    ws.reply({ type: "result", id: 999, success: true });
    ws.reply({ type: "event", id: 999, event: {} });
  });
  it("the resolvia helpers ask the right messages", async () => {
    const { hass, ws } = await start();
    hass.resolvia.aiStatus();
    hass.resolvia.voiceStatus();
    hass.resolvia.voiceStatus(true);
    hass.resolvia.data.versions();
    hass.resolvia.data.restoreVersion("v1");
    hass.resolvia.data.backups();
    hass.resolvia.data.createBackup();
    hass.resolvia.data.restoreBackup("b.zip");
    hass.resolvia.data.erase();
    assert.deepEqual(ws.sent.slice(2).map(({ id, ...m }) => m), [
      { type: "resolvia/ai/status" },
      { type: "resolvia/voice/status" },
      { type: "resolvia/voice/status", fresh: true },
      { type: "resolvia/versions/list" },
      { type: "resolvia/versions/restore", name: "v1" },
      { type: "resolvia/backups/list" },
      { type: "resolvia/backups/create" },
      { type: "resolvia/backups/restore", name: "b.zip" },
      { type: "resolvia/data/erase" },
    ]);
    assert.equal(hass.resolvia.data.url("csv"), "https://casa.example/api/hassio_ingress/abc/api/export/csv");
  });
});

describe("app-hass: the list states", () => {
  it("events add, change and remove lists, and each change reaches the panel", async () => {
    const { ws, changes, last } = await start();
    const sub = ws.last("resolvia/subscribe_lists");
    ws.ok(sub.id, null);
    ws.reply({ type: "event", id: sub.id, event: { entity_id: "todo.mercado", new_state: { state: "1" } } });
    ws.reply({ type: "event", id: sub.id, event: { entity_id: "todo.casa", new_state: null } });
    assert.deepEqual(Object.keys(last().states), ["todo.mercado"]);
    assert.equal(changes.length, 2);
  });
});

describe("app-hass: reconnecting", () => {
  it("a drop rejects what was waiting, marks offline, and retries after 1 s, 2 s, 4 s… up to 15 s", async () => {
    const { hass, ws, last } = await start();
    const waiting = hass.callWS({ type: "lento" });
    ws.drop();
    // 2.175.0 (RE-T01): a frase da família, que diz o que fazer
    await assert.rejects(waiting, (e) => e.code === "disconnected" && e.message === "Sem conexão com o Home Assistant. Tente de novo.");
    assert.equal(last().connected, false);
    assert.equal(FakeWS.all.length, 1);
    mock.timers.tick(999);
    assert.equal(FakeWS.all.length, 1);
    mock.timers.tick(1);
    assert.equal(FakeWS.all.length, 2);
    // failing again (never opened): 2 s, 4 s, 8 s, 15 s, 15 s
    const waits = [];
    for (let k = 0; k < 5; k++) {
      const n = FakeWS.all.length;
      FakeWS.all.at(-1).drop();
      let t = 0;
      while (FakeWS.all.length === n) {
        mock.timers.tick(500);
        t += 500;
      }
      waits.push(t);
    }
    assert.deepEqual(waits, [2000, 4000, 8000, 15000, 15000]);
  });
  it("back online: sends what was queued, subscribes again, reloads the lists and resets the wait", async () => {
    const { hass, ws, last } = await start();
    const sub = ws.last("resolvia/subscribe_lists");
    ws.ok(sub.id, null);
    ws.drop();
    const queued = hass.callWS({ type: "na-fila" });
    mock.timers.tick(1000);
    const ws2 = FakeWS.all.at(-1);
    ws2.open();
    assert.deepEqual(ws2.sent.map((m) => m.type), ["resolvia/subscribe_lists", "na-fila", "resolvia/bootstrap"]);
    assert.equal(last().connected, true);
    ws2.ok(ws2.last("na-fila").id, "ok");
    assert.equal(await queued, "ok");
    ws2.ok(ws2.last("resolvia/bootstrap").id, { ...BOOT, states: { "todo.nova": {} } });
    await new Promise((r) => setImmediate(r));
    assert.deepEqual(Object.keys(last().states), ["todo.nova"]);
    // the subscription works on the new socket
    const sub2 = ws2.last("resolvia/subscribe_lists");
    ws2.reply({ type: "event", id: sub2.id, event: { entity_id: "todo.x", new_state: { state: "0" } } });
    assert.ok("todo.x" in last().states);
    // and the wait starts again from 1 s
    ws2.drop();
    mock.timers.tick(1000);
    assert.equal(FakeWS.all.length, 3);
  });
  it("revisão: what the screen already heard as «Sem conexão» never goes when the connection is back (concluir sem rede)", async () => {
    const { hass, ws } = await start();
    ws.drop();
    // Ana conclui sem rede: a tela ouve a falha e desfaz a marca e os pontos
    const concluir = hass.callWS({ type: "call_service", domain: "todo", service: "update_item", service_data: { item: "u1", status: "completed" } });
    const novo = hass.callWS({ type: "call_service", domain: "todo", service: "add_item", service_data: { item: "Comprar pão" } });
    hass.connection._send({ type: "solta", id: 999 }); // ninguém espera (nada a recusar): continua na fila
    assert.equal(hass.connection.queue.length, 3);
    mock.timers.tick(1000);
    FakeWS.all.at(-1).drop(); // não abriu: cai
    await assert.rejects(concluir, { code: "disconnected", message: "Sem conexão com o Home Assistant. Tente de novo." });
    await assert.rejects(novo, { code: "disconnected" });
    assert.deepEqual(hass.connection.queue.map((q) => q.id), [999]);
    mock.timers.tick(2000);
    const ws3 = FakeWS.all.at(-1);
    ws3.open();
    assert.deepEqual(ws3.sent.map((m) => m.type), ["resolvia/subscribe_lists", "solta", "resolvia/bootstrap"], "nem o update_item nem o add_item");
    assert.deepEqual(hass.connection.queue, []);
  });
  it("a reload that fails after reconnecting waits for the next one", async () => {
    const { ws, last } = await start();
    ws.drop();
    mock.timers.tick(1000);
    const ws2 = FakeWS.all.at(-1);
    ws2.open();
    ws2.reply({ type: "result", id: ws2.last("resolvia/bootstrap").id, success: false, error: { message: "x" } });
    await new Promise((r) => setImmediate(r));
    assert.deepEqual(last().states, BOOT.states);
  });
});

describe("2.175.0: nenhum pedido espera sem fim (RE-T01 e RE-F06)", () => {
  const SEM = "Sem conexão com o Home Assistant. Tente de novo.";
  const adiciona = (hass) => hass.callService("todo", "add_item", { item: "Comprar gás" }, { entity_id: "todo.casa" });
  it("sem a conexão, o pedido espera a volta por 5 s; depois a tela ouve que não foi, e ele não vai mais", async () => {
    const { hass, ws } = await start();
    ws.drop();
    let ouviu = null;
    adiciona(hass).catch((e) => (ouviu = e));
    mock.timers.tick(1000); // abre outra vez, e a rede engole: nem abre, nem cai
    mock.timers.tick(3999);
    await new Promise((r) => setImmediate(r));
    assert.equal(ouviu, null);
    mock.timers.tick(1);
    await new Promise((r) => setImmediate(r));
    assert.deepEqual([ouviu.code, ouviu.message], ["disconnected", SEM]);
    const ws2 = FakeWS.all.at(-1);
    ws2.open();
    assert.deepEqual(ws2.sent.map((m) => m.type), ["resolvia/subscribe_lists", "resolvia/bootstrap"], "nada vai depois");
  });
  it("com alguém esperando, a conexão é tentada em até 1 s, e não nos 15 s de quem ficou fora; os outros pedidos não a adiam", async () => {
    const { hass, ws } = await start();
    ws.drop();
    for (let k = 0; k < 4; k++) {
      mock.timers.tick(15000);
      FakeWS.all.at(-1).drop();
    }
    const n = FakeWS.all.length;
    const foi = adiciona(hass);
    mock.timers.tick(600);
    hass.callWS({ type: "resolvia/points/get" }).catch(() => {});
    assert.equal(FakeWS.all.length, n);
    mock.timers.tick(400);
    assert.equal(FakeWS.all.length, n + 1, "1 s depois do toque");
    const ws2 = FakeWS.all.at(-1);
    ws2.open();
    ws2.ok(ws2.last("call_service").id, null);
    await foi;
  });
  it("mandado e sem resposta (a rede do celular morreu sem avisar): em 15 s a tela ouve; a resposta que chega depois não muda nada", async () => {
    const { hass, ws } = await start();
    const p = adiciona(hass);
    mock.timers.tick(14999);
    const ler = hass.callWS({ type: "resolvia/ai/extract" }); // a leitura da IA demora mesmo: sem este limite
    mock.timers.tick(1);
    await assert.rejects(p, { code: "timeout", message: "O Home Assistant não respondeu. Espere um pouco e tente de novo." });
    ws.ok(ws.last("call_service").id, null);
    mock.timers.tick(60000);
    ws.ok(ws.last("resolvia/ai/extract").id, { items: [] });
    assert.deepEqual(await ler, { items: [] });
  });
  it("o que esperou na fila tem o limite da resposta contado de quando foi mandado", async () => {
    const { hass, ws } = await start();
    ws.drop();
    const p = adiciona(hass);
    mock.timers.tick(1000);
    const ws2 = FakeWS.all.at(-1);
    ws2.open();
    mock.timers.tick(14000);
    ws2.ok(ws2.last("call_service").id, "foi");
    assert.equal(await p, "foi");
    hass.connection._limite(12345); // já respondido: nada
    hass.connection._desiste(12345, new Error("x"));
  });
  it("antes da primeira conexão, o bootstrap espera o quanto for: a tela diz que está abrindo", async () => {
    const pr = createAppHass(() => {});
    mock.timers.tick(60000);
    const ws = FakeWS.all.at(-1);
    ws.open();
    ws.ok(ws.last("resolvia/bootstrap").id, BOOT);
    assert.equal((await pr).version, "2.30.2");
  });
  it("o que vai por HTTP (a foto, a Conversa, o Importar) diz a mesma frase quando a rede cai", async () => {
    const { hass } = await start();
    globalThis.fetch = async () => {
      throw new TypeError("Failed to fetch");
    };
    for (const vai of [() => hass.resolvia.uploadPhoto({}), () => hass.resolvia.chat({}), () => hass.resolvia.extract({}), () => hass.resolvia.voiceText(new Uint8Array(2)), () => hass.resolvia.data.import({ name: "a.zip" })])
      await assert.rejects(vai(), { code: "disconnected", message: SEM });
  });
});

describe("app-hass: the app without Home Assistant", () => {
  it("the panel hears it after 3 s (a short drop is not noticed) and right away when it is back", async () => {
    const { hass, ws, changes, last } = await start();
    assert.equal(hass.ha, true);
    const n = changes.length;
    ws.reply({ type: "ha", up: false });
    mock.timers.tick(2999);
    ws.reply({ type: "ha", up: true });
    mock.timers.tick(10000);
    assert.equal(changes.length, n, "a short one");
    ws.reply({ type: "ha", up: false });
    mock.timers.tick(3000);
    assert.equal(last().ha, false);
    assert.equal(last().connected, true, "the connection of the screen is fine");
    ws.reply({ type: "ha", up: false }); // said again: nothing new
    mock.timers.tick(3000);
    assert.equal(changes.length, n + 1);
    ws.reply({ type: "ha", up: true });
    assert.equal(last().ha, true);
  });
  it("what happened to the data file (it did not open, a full disk): the panel hears it, and each connection starts clean", async () => {
    const { hass, ws, changes, last } = await start();
    assert.equal(hass.dados, null);
    const recado = { voltou: "", nao_abriu: false, falha: "cheio" };
    ws.reply({ type: "dados", ...recado });
    assert.deepEqual(last().dados, recado);
    const semResposta = assert.rejects(hass.resolvia.data.entendi()); // the connection drops before the answer
    assert.ok(ws.last("resolvia/dados/entendi"));
    ws.drop();
    mock.timers.tick(1000);
    const ws2 = FakeWS.all.at(-1);
    ws2.open();
    assert.equal(last().dados, null, "the server says it again, if it still is so");
    await semResposta;
    const n = changes.length;
    ws2.drop();
    mock.timers.tick(1000);
    FakeWS.all.at(-1).open();
    assert.equal(changes.slice(n).filter((h, i, l) => i && h.dados !== l[i - 1].dados).length, 0);
    // said before the first answer: the panel opens with it
    const pr = createAppHass(() => {});
    const ws3 = FakeWS.all.at(-1);
    ws3.open();
    ws3.reply({ type: "dados", ...recado });
    ws3.ok(ws3.last("resolvia/bootstrap").id, BOOT);
    assert.deepEqual((await pr).dados, recado);
  });
  it("opening while it is away: the loading screen says what it waits for, and opens when it is back", async () => {
    const espera = [];
    const pr = createAppHass(() => {}, (up) => espera.push(up));
    const ws = FakeWS.all.at(-1);
    ws.open();
    ws.reply({ type: "ha", up: false });
    mock.timers.tick(3000);
    assert.deepEqual(espera, [false]);
    ws.reply({ type: "ha", up: true });
    assert.deepEqual(espera, [false, true]);
    ws.ok(ws.last("resolvia/bootstrap").id, BOOT);
    assert.equal((await pr).ha, true);
    // no one to tell (the preview): nothing breaks
    const outro = createAppHass(() => {});
    const ws2 = FakeWS.all.at(-1);
    ws2.open();
    ws2.reply({ type: "ha", up: false });
    mock.timers.tick(3000);
    ws2.reply({ type: "ha", up: true });
    ws2.ok(ws2.last("resolvia/bootstrap").id, BOOT);
    await outro;
  });
  it("the app came back too: still away, the warning stays; with Home Assistant, it goes away after a second", async () => {
    const { ws, last } = await start();
    ws.reply({ type: "ha", up: false });
    mock.timers.tick(3000);
    ws.drop();
    mock.timers.tick(1000);
    const ws2 = FakeWS.all.at(-1);
    ws2.open();
    ws2.reply({ type: "ha", up: false });
    mock.timers.tick(5000);
    assert.deepEqual([last().connected, last().ha], [true, false]);
    ws2.drop();
    mock.timers.tick(1000);
    const ws3 = FakeWS.all.at(-1);
    ws3.open();
    assert.equal(last().ha, false);
    mock.timers.tick(1000);
    assert.equal(last().ha, true);
  });
});

describe("app-hass: subscriptions", () => {
  it("unsubscribing stops the events and tells the server", async () => {
    const { hass, ws } = await start();
    const got = [];
    const p = hass.connection.subscribeMessage((e) => got.push(e), { type: "resolvia/subscribe_x" });
    const m = ws.last("resolvia/subscribe_x");
    ws.ok(m.id, null);
    const unsub = await p;
    ws.reply({ type: "event", id: m.id, event: 1 });
    await unsub();
    ws.reply({ type: "event", id: m.id, event: 2 });
    assert.deepEqual(got, [1]);
    assert.deepEqual({ ...ws.last("unsubscribe_events"), id: 0 }, { type: "unsubscribe_events", subscription: m.id, id: 0 });
  });
  it("a subscription the server refuses rejects; one made while offline starts when online", async () => {
    const { hass, ws } = await start();
    const p = hass.connection.subscribeMessage(() => {}, { type: "resolvia/nope" });
    ws.reply({ type: "result", id: ws.last("resolvia/nope").id, success: false, error: { message: "Proibido" } });
    await assert.rejects(p, /Proibido/);
    ws.drop();
    const q = hass.connection.subscribeMessage(() => {}, { type: "resolvia/later" });
    mock.timers.tick(1000);
    const ws2 = FakeWS.all.at(-1);
    ws2.open();
    ws2.ok(ws2.last("resolvia/later").id, null);
    const unsub = await q;
    ws2.drop();
    await unsub(); // offline: nothing to tell
  });
});

describe("app-hass: fetch calls", () => {
  const reply = (status, body) => async (url, opts) => {
    reply.last = { url: String(url), opts };
    return { ok: status < 400, status, json: async () => (body === undefined ? Promise.reject(new Error("no json")) : body) };
  };
  it("voiceText posts the audio bytes; an error carries the code", async () => {
    const { hass } = await start();
    globalThis.fetch = reply(200, { text: "comprar leite" });
    const pcm = new Int16Array([1, 2, 3, 4]).subarray(1, 3);
    assert.deepEqual(await hass.resolvia.voiceText(pcm), { text: "comprar leite" });
    assert.equal(reply.last.url, "https://casa.example/api/hassio_ingress/abc/api/voice");
    assert.equal(reply.last.opts.body.byteLength, 4, "only the samples of the view");
    globalThis.fetch = reply(503, { error: "Sem STT", code: "no_stt" });
    await assert.rejects(hass.resolvia.voiceText(pcm), (e) => e.message === "Sem STT" && e.code === "no_stt");
    globalThis.fetch = reply(500);
    await assert.rejects(hass.resolvia.voiceText(pcm), { code: "app_fora", message: "O ResolvIA não respondeu. Espere um pouco e tente de novo." }); // 2.176.0 (RE-T36): dizia «Erro 500»
  });
  it("extract posts JSON; errors become Error with the code", async () => {
    const { hass } = await start();
    globalThis.fetch = reply(200, { items: [] });
    await hass.resolvia.extract({ text: "a, b" });
    assert.equal(reply.last.opts.body, JSON.stringify({ text: "a, b" }));
    globalThis.fetch = reply(429, { error: "Sem cota", code: "quota" });
    await assert.rejects(hass.resolvia.extract({}), (e) => e.code === "quota");
    globalThis.fetch = reply(502);
    await assert.rejects(hass.resolvia.extract({}), { code: "app_fora" });
    // a sessão que acabou: 401, 403 ou a página de entrar (que não é JSON) no lugar da resposta
    for (const status of [401, 403, 200]) {
      globalThis.fetch = reply(status);
      await assert.rejects(hass.resolvia.extract({}), { code: "sessao", message: "A sessão do Home Assistant expirou. Recarregue a página." }, String(status));
    }
    globalThis.fetch = reply(403, { error: "Só quem administra o Home Assistant importa dados.", code: "unauthorized" });
    await assert.rejects(hass.resolvia.extract({}), { code: "unauthorized", message: "Só quem administra o Home Assistant importa dados." }, "a recusa do servidor é a dele");
  });
  it("import sends the file with its name", async () => {
    const { hass } = await start();
    globalThis.fetch = reply(200, { added: 1 });
    const file = { name: "cópia de segurança.zip" };
    assert.deepEqual(await hass.resolvia.data.import(file), { added: 1 });
    assert.equal(reply.last.opts.headers["x-file-name"], encodeURIComponent("cópia de segurança.zip"));
    assert.equal(reply.last.opts.body, file);
    globalThis.fetch = reply(400, { error: "Arquivo inválido" });
    await assert.rejects(hass.resolvia.data.import({}), /Arquivo inválido/);
    globalThis.fetch = reply(413);
    await assert.rejects(hass.resolvia.data.import({}), { code: "too_big", message: "O arquivo é grande demais. Escolha um menor." });
  });
});

describe("app-hass: inside the Home Assistant", () => {
  const parent = (over = {}) => {
    const p = { events: [], pushed: [], document: { querySelector: () => ({ hass: { user: { name: "Beto", is_admin: false }, themes: { darkMode: true } } }) }, history: { pushState: (...a) => p.pushed.push(a) }, dispatchEvent: (e) => p.events.push(e), CustomEvent: class { constructor(type, o) { this.type = type; this.detail = o.detail; } }, ...over };
    return p;
  };
  it("the user and the dark mode come from the Home Assistant around", async () => {
    window.parent = parent();
    const { hass } = await start();
    assert.deepEqual([hass.user.name, hass.user.is_admin, hass.themes.darkMode], ["Beto", false, true]);
  });
  it("the dark mode follows the Home Assistant (checked every 1.5 s)", async () => {
    const p = parent();
    window.parent = p;
    const { last } = await start();
    p.document.querySelector = () => ({ hass: { themes: { darkMode: false } } });
    mock.timers.tick(1500);
    assert.equal(last().themes.darkMode, false);
  });
  it("another origin (no access): falls back to the bootstrap user", async () => {
    window.parent = { get document() { throw new Error("cross-origin"); } };
    const { hass } = await start();
    assert.deepEqual([hass.user.name, hass.user.is_admin], ["Ana", true]);
  });
  it("2.176.0: inside the window of another app, the Home Assistant is one window further up", async () => {
    window.parent = { document: { querySelector: () => null }, parent: parent() };
    const { hass } = await start();
    assert.deepEqual([hass.user.name, hass.user.is_admin, hass.themes.darkMode], ["Beto", false, true]);
    // sem nenhum Home Assistant até a última janela: quem o servidor diz
    const topo = { document: { querySelector: () => null } };
    topo.parent = topo;
    window.parent = topo;
    assert.deepEqual([(await start()).hass.user.name, (await start()).hass.user.is_admin], ["Ana", true]);
  });
  it("appEnv: no top bar inside the Home Assistant; haptics and navigation go to it", () => {
    const p = parent();
    window.parent = p;
    const env = appEnv();
    assert.equal(env.topbar, false);
    env.haptic("success");
    env.openInHA("/cronologia");
    assert.deepEqual(p.events.map((e) => [e.type, e.detail]), [["haptic", "success"], ["location-changed", { replace: false }]]);
    assert.deepEqual(p.pushed, [[null, "", "/cronologia"]]);
  });
  it("appEnv alone (a browser tab): top bar, no haptics, links open on top", () => {
    window.parent = window;
    const opened = [];
    window.open = (...a) => opened.push(a);
    const env = appEnv();
    assert.equal(env.topbar, true);
    env.haptic("light");
    env.openInHA("/config");
    assert.deepEqual(opened, [["/config", "_top"]]);
    window.parent = { dispatchEvent() { throw new Error("cross-origin"); }, get document() { throw new Error("x"); } };
    appEnv().haptic("x");
    appEnv().openInHA("/y");
    assert.equal(opened.length, 2);
  });
});
