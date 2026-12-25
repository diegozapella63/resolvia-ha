// 2.184.0 (RE-R03): sem conexão, o que foi anotado ou marcado fica no aparelho e vai uma vez só quando ela volta. Com as
// funções de verdade da tela (fila.js e salvar.js), a conexão dela (app-hass.js) e o servidor. Tarefas inventadas.
import { describe, it, before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { Stack, waitFor } from "./_harness.mjs";
import { celular, desliga } from "../_painel.mjs";

const CASA = "todo.casa";
const disco = new Map();
const guarda = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
let stack, c, x;
const erro = console.error;
const noServidor = async (nome) => (await x.call("todo/item/list", { entity_id: CASA })).items.filter((i) => i.summary === nome);
const vem = (nome) => waitFor(() => c.item(CASA, nome), { what: `${nome} à vista` });
const anota = async (summary, campos = {}) => {
  c._openAdd(CASA);
  c._setForm({ summary, ...campos });
  await c._saveItem();
};
const naFila = () => JSON.parse(disco.get("resolvia-fila") || "[]");
const manda = async () => {
  clearTimeout(c._filaT);
  await waitFor(() => c.hass.connected !== false && c.hass.ha !== false, { timeout: 25_000, what: "a conexão de volta" });
  await c._mandaFila();
};

before(async () => {
  console.error = () => {};
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: { getItem: (k) => disco.get(k) ?? null, setItem: (k, v) => disco.set(k, String(v)) } });
  stack = await new Stack().start();
  x = await stack.client();
  c = await celular(stack.appUrl, [CASA]);
  await vem("Passar pano na casa");
});
after(async () => {
  console.error = erro;
  clearTimeout(c && c._filaT);
  desliga();
  if (stack) await stack.stop();
  if (guarda) Object.defineProperty(globalThis, "localStorage", guarda);
  else delete globalThis.localStorage;
});
beforeEach(() => {
  Object.assign(c, { _sheet: null, _form: null, recusa: null });
  for (const k of ["pedidos", "toasts", "undos"]) c[k].length = 0;
});

describe("2.184.0: sem conexão, guardar e mandar depois (RE-R03)", () => {
  it("a resposta do item novo se perdeu: mandado de novo com o mesmo número, o servidor não põe outro", async () => {
    c.recusa = (t) => (t === "add_item" ? "perdeu" : null);
    await anota("Comprar gás");
    assert.deepEqual([c._sheet, c.toasts, naFila().length], [null, ["Vai quando a conexão voltar"], 1]);
    await vem("Comprar gás");
    // outra pessoa já fez: a pergunta «já entrou?» não acha o item, e só o número diz que é o mesmo
    await x.call("call_service", { domain: "todo", service: "update_item", service_data: { item: "Comprar gás", status: "completed" }, target: { entity_id: CASA } });
    c.recusa = null;
    await manda();
    assert.deepEqual([(await noServidor("Comprar gás")).map((i) => i.status), naFila(), c.toasts.at(-1)], [["completed"], [], "Adicionado em Casa"]);
  });

  it("o app fora do ar: o item e a marca esperam, e vão uma vez quando ele volta", async () => {
    await anota("Regar as plantas");
    await vem("Regar as plantas");
    await stack.app.stop();
    await waitFor(() => c.hass.connected === false, { what: "a tela saber que caiu" });
    await anota("Levar o lixo", { date: "2027-01-04", rmodo: "semana", rdias: [1] });
    await c._toggle(c._list(CASA), c.item(CASA, "Regar as plantas"));
    assert.equal(naFila().length, 2);
    assert.equal(c.item(CASA, "Regar as plantas"), null, "marcada na tela");
    await stack.startApp();
    await manda();
    x = await stack.client();
    assert.deepEqual([(await noServidor("Levar o lixo")).map((i) => i.due), (await noServidor("Regar as plantas")).map((i) => i.status)], [["2027-01-04"], ["completed"]]);
    assert.deepEqual([naFila(), c.toasts.at(-1)], [[], "2 itens enviados"]);
    await manda();
    assert.equal((await noServidor("Levar o lixo")).length, 1);
  });

  it("o Home Assistant fora: o app diz, a tela guarda, e vai quando ele volta", async () => {
    await stack.fake.stop();
    await anota("Trocar a lâmpada");
    assert.deepEqual([c._sheet, naFila().length, c.toasts], [null, 1, ["Vai quando a conexão voltar"]]);
    await stack.startFake();
    await waitFor(async () => (await noServidor("Passar pano na casa")).length, { timeout: 25_000, what: "o Home Assistant de volta" });
    await waitFor(async () => (await manda(), !naFila().length), { timeout: 20_000, every: 300, what: "a fila mandada" });
    assert.equal((await noServidor("Trocar a lâmpada")).length, 1);
  });
});
