// 2.176.0 (RE-T36): lib/frase.js, o que vai para a tela quando um pedido não dá certo e o que vai só para o registro.
import { describe, it, mock } from "node:test";
import assert from "node:assert/strict";
import { HomeAssistant, paraTela, HA_RECUSOU, NAO_DEU } from "../resolvia/rootfs/app/lib/frase.js";
import { HA_FORA, ESPERA_DA_TELA } from "../resolvia/rootfs/app/lib/ha.js";

const erro = (message, mais = {}) => Object.assign(new Error(message), mais);

describe("lib/frase.js: o que a pessoa lê", () => {
  it("a frase que o app escreveu vai como está, com o code dela", () => {
    assert.deepEqual(paraTela(erro("A IA está desligada.", { code: "ai_off" })), { code: "ai_off", message: "A IA está desligada.", crua: "" });
    assert.deepEqual(paraTela(erro("Falta o nome da lista.", { status: 400 })), { code: "failed", message: "Falta o nome da lista.", crua: "" }, "a de uma ferramenta não tem code");
    assert.deepEqual(paraTela(erro(HA_FORA, { code: "ha_fora" })), { code: "ha_fora", message: HA_FORA, crua: "" });
  });
  it("o que o Home Assistant recusou: a frase da família, o code dele, e a mensagem para o registro", () => {
    const de = erro("extra keys not allowed @ data['due_datetime']", { code: "invalid_format", doHA: true });
    assert.deepEqual(paraTela(de), { code: "invalid_format", message: HA_RECUSOU, crua: "extra keys not allowed @ data['due_datetime']" });
    assert.deepEqual(paraTela(erro("Request failed", { doHA: true })), { code: "failed", message: HA_RECUSOU, crua: "Request failed" });
  });
  it("um erro do programa ou do sistema: não deu certo, e a mensagem para o registro", () => {
    assert.deepEqual(paraTela(new TypeError("x is not a function")), { code: "failed", message: NAO_DEU, crua: "x is not a function" });
    assert.deepEqual(paraTela(erro("EACCES: permission denied", { code: "EACCES" })), { code: "failed", message: NAO_DEU, crua: "EACCES: permission denied" });
    assert.deepEqual(paraTela("sem objeto"), { code: "failed", message: NAO_DEU, crua: "sem objeto" });
    assert.deepEqual(paraTela(null), { code: "failed", message: NAO_DEU, crua: "null" });
  });
});

describe("lib/frase.js: a marca do que o Home Assistant recusou", () => {
  const ligado = () => {
    const ha = new HomeAssistant("ws://casa", "x", { info() {}, warn() {}, error() {} });
    ha.ready = true;
    ha.ws = { send() {}, close() {} };
    return ha;
  };
  it("a recusa ganha a marca, também na assinatura; a resposta certa passa", async () => {
    const ha = ligado();
    const a = ha.sendNow({ type: "x" });
    const b = ha.sendNow({ type: "y" });
    const s = ha.subscribe({ type: "todo/item/subscribe" }, () => {}, () => {});
    ha._onMessage({ type: "result", id: 1, success: false, error: { code: "not_found", message: "Service not found." } });
    ha._onMessage({ type: "result", id: 2, success: true, result: 7 });
    ha._onMessage({ type: "result", id: 3, success: false, error: { code: "invalid_entity_id", message: "To-do list entity not found" } });
    await assert.rejects(a, { code: "not_found", message: "Service not found.", doHA: true });
    assert.equal(await b, 7);
    await assert.rejects(s.ready, { code: "invalid_entity_id", doHA: true });
  });
  it("sem resposta, ou com a conexão caída: a frase da família, sem a marca", async () => {
    const ha = ligado();
    const semMarca = (code) => (e) => e.code === code && e.message === HA_FORA && !("doHA" in e);
    await assert.rejects(ha.sendNow({ type: "x" }, 5), semMarca("timeout"));
    const p = ha.sendNow({ type: "y" });
    ha.stopped = true; // não tenta de novo
    ha._onClose();
    await assert.rejects(p, semMarca("disconnected"));
  });
});

describe("2.177.0: o pedido de uma tela que chega com o Home Assistant fora não grava quando ele volta", () => {
  const novo = () => {
    const ha = new HomeAssistant("ws://casa", "x", { info() {}, warn() {}, error() {} });
    const foram = [];
    ha.ws = { send: (t) => foram.push(JSON.parse(t).type), close() {} };
    return { ha, foram };
  };
  const GRAVA = { type: "call_service", domain: "todo", service: "add_item" };
  const responde = (ha) => {
    for (const id of [...ha.pending.keys()]) ha._onMessage({ type: "result", id, success: true, result: id });
  };
  const volta = (ha) => {
    ha.ready = true;
    for (const w of ha.waiters.splice(0)) w();
  };

  it("o que grava falha na hora; o que só lê, e o serviço que devolve uma resposta, esperam a volta", async () => {
    const { ha, foram } = novo();
    for (const m of [GRAVA, { type: "todo/item/move" }]) await assert.rejects(ha.pedido(() => ha.send(m)), { code: "disconnected", message: HA_FORA }, m.type);
    const leem = [{ type: "todo/item/list" }, { type: "call_service", domain: "ai_task", return_response: true }].map((m) => ha.pedido(() => ha.send(m)));
    await new Promise(setImmediate);
    assert.deepEqual(foram, []);
    volta(ha);
    await new Promise(setImmediate);
    assert.deepEqual(foram, ["todo/item/list", "call_service"], "o que grava não vai depois");
    responde(ha);
    assert.equal((await Promise.all(leem)).length, 2);
  });

  it("o pedido que chegou com ele no ar espera uma queda curta; o que o app faz sozinho espera o quanto for preciso", async () => {
    mock.timers.enable({ apis: ["setTimeout"] });
    try {
      const { ha, foram } = novo();
      ha.ready = true;
      const p = ha.pedido(async () => {
        ha.ready = false; // cai no meio
        return ha.send(GRAVA);
      });
      const sozinho = ha.send(GRAVA);
      // o trabalho que um pedido começou e segue depois da resposta também é do app
      let depois;
      ha.ready = false;
      await ha.pedido(async () => {
        depois = new Promise((ok) => setImmediate(() => ok(ha.send(GRAVA))));
      });
      const falha = assert.rejects(p, { code: "ha_fora", message: HA_FORA });
      await new Promise(setImmediate);
      mock.timers.tick(ESPERA_DA_TELA);
      await falha;
      assert.deepEqual(foram, []);
      volta(ha);
      await new Promise(setImmediate);
      assert.deepEqual(foram, ["call_service", "call_service"]);
      responde(ha);
      assert.equal((await Promise.all([sozinho, depois])).length, 2);
    } finally {
      mock.timers.reset();
    }
  });
});
