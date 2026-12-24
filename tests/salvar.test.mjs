// 2.175.0 (RE-T01, RE-F01, RE-F06, RE-F07): o que a janela mostra enquanto salva e quando não dá certo (salvar.js), e as frases
// de quando a conexão cai. O caminho inteiro, com o servidor de verdade: tests/integration/dois-celulares.test.mjs e
// tests/integration/sem-conexao.test.mjs. Tarefas inventadas.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { painel } from "./_painel.mjs";
import { render, text } from "./_lit.mjs";
import { F, SEM_CONEXAO, SEM_RESPOSTA, porque, semConexao, naoSalvou } from "../frontend/src/util.js";

const src = readFileSync(new URL("../frontend/src/resolvia-panel.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
const casa = (features = 127, items = []) => ({ id: "todo.casa", name: "Casa", features, items });

describe("2.175.0: o aviso dentro da janela", () => {
  const p = painel();
  it("o que não deu certo, o que é bom saber antes, e o item que outro apagou; sem nada a dizer, nada", () => {
    const v = p._avisoSalvar({ erro: SEM_CONEXAO, aviso: "outro" });
    assert.equal(text(v), SEM_CONEXAO);
    assert.match(render(v).html, /^<div class="imp-error salva-aviso " role="alert">/);
    const a = p._avisoSalvar({ aviso: "Também mudou em outro aparelho." });
    assert.equal(text(a), "Também mudou em outro aparelho.");
    assert.match(render(a).html, /class="imp-error salva-aviso soft"/);
    assert.equal(text(p._avisoSalvar({ sumiu: "item" })), "Esse item foi apagado em outro aparelho. O que você escreveu está aqui.");
    assert.equal(text(p._avisoSalvar({ sumiu: "lista" })), "A lista desse item não existe mais. O que você escreveu está aqui.");
    assert.equal(text(p._avisoSalvar({})), "");
  });
  it("o ícone do botão tocado gira; o dos outros fica", () => {
    assert.match(render(p._icSalva({ busy: "salvar" }, "salvar", "plus")).html, /class="i ai-spin"/);
    assert.doesNotMatch(render(p._icSalva({ busy: "salvar" }, "outro", "plus")).html, /ai-spin/);
    assert.doesNotMatch(render(p._icSalva({}, "salvar", "nao-existe")).html, /ai-spin/);
  });
  it("vem à vista, com os botões embaixo dele (quem salva pelo Enter está no alto da janela)", async () => {
    const q = painel();
    const foi = [];
    const el = (nome, mais = {}) => ({ scrollIntoView: (o) => foi.push([nome, o.block]), ...mais });
    q.renderRoot = { querySelector: (s) => (s === ".sheet .salva-aviso" ? el("aviso", { nextElementSibling: el("botões") }) : null) };
    q._mostraAviso();
    await new Promise((r) => setImmediate(r));
    assert.deepEqual(foi, [["botões", "nearest"], ["aviso", "nearest"]]);
    q.renderRoot = null;
    q._mostraAviso();
    q.updateComplete = null;
    q._mostraAviso();
  });
  it("cada janela que salva tem o aviso em cima dos botões, e nenhum botão dela aceita outro toque enquanto salva", () => {
    assert.equal(src.match(/\$\{this\._avisoSalvar\(f\)\}\n\s+<div class="sheet-actions/g).length, 5, "Item, Nova lista, Revisar itens, Alterar e Personalizar");
    for (const fn of ["_saveItem()", "_saveItem(true)", "_deleteItem()", "_saveNovaLista()", "_saveNovaLista(true)", "_importAdd()", "_importAdd(true)", "_applyBulk()", "_saveCustomize()"]) {
      const botao = src.split("\n").filter((l) => l.includes("<button") && l.includes(`this.${fn}`));
      // (o Apagar da tarefa que vem da CronologIA está numa janela só de ver, que não salva)
      assert.ok(botao.some((b) => /\?disabled=\$\{[^}]*!!f\.busy\}/.test(b)), fn);
    }
  });
  it("mudar um campo da janela tira o aviso do Salvar que não foi; o resto não", () => {
    const q = painel();
    q._guarda = { chaves: ["summary", "date"] };
    q._form = { summary: "a", erro: SEM_CONEXAO };
    q._setForm({ equipQ: "procurando" });
    assert.equal(q._form.erro, SEM_CONEXAO);
    q._setForm({ summary: "ab" });
    assert.deepEqual([q._form.erro, q._form.aviso], ["", ""]);
  });
});

describe("2.175.0: o prazo que cada lista aceita", () => {
  const p = painel();
  const campos = (f, ...a) => p._dueFields(casa(f), ...a);
  it("com a data e o horário, só com a data, e para tirar", () => {
    assert.deepEqual(campos(F.DUE_DATE | F.DUE_DATETIME, "2027-01-05", "14:00", false), { due_datetime: "2027-01-05 14:00:00" });
    assert.deepEqual(campos(F.DUE_DATE, "2027-01-05", "14:00", false), { due_date: "2027-01-05" });
    assert.deepEqual(campos(F.DUE_DATETIME, "2027-01-05", null, false), { due_datetime: "2027-01-05 09:00:00" });
    assert.deepEqual(campos(F.CREATE, "2027-01-05", null, false), {});
    assert.deepEqual([campos(F.DUE_DATE, null, null, true), campos(F.DUE_DATETIME, null, null, true), campos(F.CREATE, null, null, true), campos(F.DUE_DATE, null, null, false)], [{ due_date: null }, { due_datetime: null }, {}, {}]);
  });
});

describe("2.175.0: o que a pessoa lê quando não dá certo", () => {
  it("sem conexão, a frase da família; o motivo que veio; sem motivo, o que fazer", () => {
    assert.equal(porque(Object.assign(new Error("x"), { code: "disconnected" })), SEM_CONEXAO);
    assert.equal(porque(Object.assign(new Error("x"), { code: "ha_fora" })), SEM_CONEXAO);
    assert.equal(porque(new TypeError("Failed to fetch")), SEM_CONEXAO);
    assert.equal(porque(Object.assign(new Error(SEM_RESPOSTA), { code: "timeout" })), SEM_RESPOSTA);
    assert.equal(porque(new Error("")), "Não deu certo. Tente de novo.");
    assert.equal(porque(null, "Outra frase."), "Outra frase.");
    assert.equal(semConexao(null), false);
  });
  it("dentro de um salvar, fica na conta dele; fora, o aviso de baixo na hora", () => {
    const avisos = [];
    const host = { _salvando: null, _showToast: (t) => avisos.push(t) };
    naoSalvou(host, new Error("Lista cheia"), "os pontos", "Não consegui salvar os pontos");
    naoSalvou(host, new Error("Lista cheia"));
    assert.deepEqual(avisos, ["Não consegui salvar os pontos", "Lista cheia"]);
    host._salvando = { faltou: [] };
    naoSalvou(host, Object.assign(new Error("x"), { code: "timeout" }), "os pontos", "não aparece");
    assert.deepEqual([avisos.length, host._salvando.faltou], [2, [{ oque: "os pontos", porque: "x", rede: true }]]);
  });
  it("um toque da lista (concluir) não entra na conta do salvar que estiver andando; dentro do Home Assistant, quem diz é ele", async () => {
    const p = painel();
    const erro = console.error;
    console.error = () => {};
    try {
      p.hass = { callService: async () => Promise.reject(new Error("Recusado")) };
      p._salvando = { faltou: [] };
      assert.equal(await p._call("update_item", {}, "todo.casa", true), false);
      assert.deepEqual([p.toasts, p._salvando.faltou], [["Recusado"], []]);
      p._inHA = () => true;
      p._salvando = null;
      await p._call("update_item", {}, "todo.casa");
      assert.equal(p.toasts.length, 1);
    } finally {
      console.error = erro;
    }
  });
});

describe("2.175.0: achar o item da janela", () => {
  const p = painel();
  const i = (uid, summary, status = "needs_action") => ({ uid, summary, status });
  it("pela chave; com outra chave, pelo nome, mas nunca um dos que já tinham o mesmo nome", () => {
    const f = { key: "u1", de: { summary: "Pão", iguais: ["u9"] } };
    assert.equal(p._oItem(f, casa(127, [i("u1", "Pão de queijo")])).uid, "u1");
    assert.equal(p._oItem(f, casa(127, [i("u9", "Pão"), i("u2", "Pão")])).uid, "u2");
    assert.equal(p._oItem(f, casa(127, [i("u9", "Pão"), i("u3", "Pão", "completed")])), null);
    assert.equal(p._oItem({ key: "u1" }, casa(127, [i("u2", "Pão")])), null);
    assert.equal(p._oItem({ key: "u1", de: { summary: "Pão" } }, casa(127, [i("u2", "Pão")])).uid, "u2");
    assert.equal(p._oItem(f, null), null);
  });
  it("a lista que não respondeu não é um item apagado", async () => {
    const q = painel();
    q.hass = { states: { "todo.casa": { state: "unavailable", attributes: { friendly_name: "Casa", supported_features: 127 } } }, entities: {}, devices: {}, connected: false, callWS: async () => ({}) };
    q._setItems("todo.casa", [i("u1", "Pão")]);
    q.edita("todo.casa", "Pão");
    q._setForm({ description: "integral" });
    q._setItems("todo.casa", undefined);
    await q._saveItem();
    assert.deepEqual([q._sheet, q._form.sumiu, q.aviso], ["item", undefined, "Essa lista não respondeu. Espere um pouco e tente de novo."]);
  });
  it("sem conexão, os dados guardados não são lidos de novo, e a recusa sem resposta não diz que o item saiu", async () => {
    const q = painel();
    q.hass = { connected: false, callWS: async () => assert.fail("não pergunta") };
    await q._relerDados();
    q.hass = { callWS: async () => Promise.reject(new Error("caiu")) };
    assert.equal(await q._saiuDaLista({ key: "u1" }, casa()), false);
    q.hass = { callWS: async () => ({}) };
    assert.equal(await q._saiuDaLista({ key: "u1" }, casa()), false);
  });
});
