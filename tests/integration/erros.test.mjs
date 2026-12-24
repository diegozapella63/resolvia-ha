// 2.176.0 (RE-T36), com o servidor de verdade: o que o Home Assistant recusa e o que o programa erra vão para o registro; a tela
// recebe uma frase em português com o que fazer.
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import { Stack } from "./_harness.mjs";

const RECUSOU = "O Home Assistant recusou o pedido. Tente de novo.";
const NAO_DEU = "Não deu certo. Tente de novo.";

describe("as mensagens cruas não chegam à tela", () => {
  let s, c;
  before(async () => {
    s = new Stack({ fakeEnv: { FAKE_FAIL: "call_service" } });
    await s.start();
    c = await s.client();
  });
  after(() => s && s.stop());

  it("o Home Assistant recusou: a frase, e a mensagem dele no registro", async () => {
    await assert.rejects(c.call("call_service", { domain: "todo", service: "add_item", service_data: { item: "Varrer" }, target: { entity_id: "todo.casa" } }), { message: RECUSOU });
    await s.app.waitLine(/WARNING O Home Assistant recusou call_service: Falha simulada em call_service/);
  });
  it("uma lista que ele não conhece, também pela assinatura", async () => {
    await assert.rejects(c.call("todo/item/subscribe", { entity_id: "todo.nao_existe" }), { code: "invalid_entity_id", message: RECUSOU });
  });
  it("um pedido errado: não deu certo, e o porquê no registro", async () => {
    await assert.rejects(c.call("resolvia/prefs/set_app", { prefs: "x" }), { code: "failed", message: NAO_DEU });
    await s.app.waitLine(/WARNING Não deu certo: resolvia\/prefs\/set_app: prefs must be an object/);
    await assert.rejects(c.call("todo/item/list", { entity_id: "light.sala" }), { code: "invalid_format", message: NAO_DEU });
    await s.app.waitLine(/WARNING Pedido recusado: not a to-do entity/);
  });
  it("uma tela de outra versão: recarregar a página", async () => {
    await assert.rejects(c.call("resolvia/nope"), { code: "unknown_command", message: "Não deu certo. Recarregue a página." });
  });
  it("importar um .zip que não abre diz o que ele tem", async () => {
    const res = await fetch(`${s.appUrl}/api/import`, { method: "POST", headers: { "x-file-name": "copia.zip" }, body: Buffer.from("PK quebrado") });
    assert.equal(res.status, 400);
    assert.deepEqual(await res.json(), { error: "O arquivo está incompleto ou não é um backup. Baixe de novo e tente outra vez.", code: "invalid_format" });
  });
});
