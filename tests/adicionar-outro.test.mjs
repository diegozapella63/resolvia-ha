// ResolvIA 2.156.0 (o dono, com o print do Novo investimento do GerencIA: "Esse adicionar e abrir outro é muito legal, faz para
// todos os apps"): na janela da tarefa nova, o Adicionar e abrir outro (com contorno, ao lado do Adicionar) adiciona e deixa a
// mesma janela aberta, limpa, na mesma lista, no mesmo cômodo e com os mesmos equipamentos; sem fechar, o Voltar continua
// certo. Na janela aberta por outro app (o Adicionar do CorrerIA), não aparece: ela fecha ao salvar. Tarefas inventadas.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

const src = readFileSync(new URL("../frontend/src/resolvia-panel.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
const AsyncFunction = (async () => {}).constructor;

/** O _saveItem, com o store e o clip de mentira (o resto vem do this). */
function saveItem() {
  const i = src.indexOf("  async _saveItem(outro = false) {");
  assert.ok(i > 0);
  const corpo = src.slice(src.indexOf("{", i) + 1, src.indexOf("\n  }\n", i));
  return new AsyncFunction("store", "clip", "LAST_LIST_KEY", "outro", corpo);
}

function falso(ok = true) {
  const feito = [];
  const lista = { id: "todo.casa", name: "Casa", items: [] };
  const t = {
    feito,
    _form: { mode: "add", listId: "todo.casa", target: "todo.casa", summary: "  Trocar a lâmpada ", description: "", date: null, time: null,
             room: "sala", equips: ["e1"], points: 0 },
    _janela: null,
    renderRoot: { querySelector: () => ({ scrollTop: 90 }) },
    _recusar: (c) => feito.push(["recusar", c]),
    _list: (id) => (id === lista.id ? lista : null),
    _repSpec: () => null,
    _openAdd: (id, extra) => feito.push(["abre", id, extra]),
    _janelaSalva: () => feito.push("janelaSalva"),
    _closeSheet: () => feito.push("fecha"),
    _haptic: () => {},
    _addFull: async (l, d) => (feito.push(["add", l.id, d.summary]), ok),
    _setTaskPoints: async () => {},
    _saveTaskPlace: async (_, s, f) => feito.push(["lugar", s, f.room]),
    _saveTaskExternal: async () => {},
    _saveTaskPhotos: async () => {},
    _janelaSalvou: () => (feito.push("janelaSalvou"), false),
    _janelaAdicionou: (n) => feito.push(["adicionado", n]),
    _showToast: (m) => feito.push(["aviso", m]),
    _view: () => ({ id: "todo.casa" }),
  };
  return t;
}
const store = { set: () => {} };

describe("2.156.0: Adicionar e abrir outro", () => {
  it("adiciona e abre a janela de novo, limpa, na mesma lista e com o mesmo cômodo, sem fechar", async () => {
    const t = falso();
    await saveItem().call(t, store, (s) => s, "k", true);
    assert.deepEqual(t.feito, [["abre", "todo.casa", { room: "sala", equips: ["e1"] }], ["add", "todo.casa", "Trocar a lâmpada"],
      ["lugar", "Trocar a lâmpada", "sala"], ["adicionado", "Trocar a lâmpada"], ["aviso", "Adicionado. Pode adicionar o próximo."]]);
  });

  it("sem dar certo, sem o aviso; o Adicionar de sempre fecha a janela", async () => {
    let t = falso(false);
    await saveItem().call(t, store, (s) => s, "k", true);
    assert.deepEqual(t.feito.map((x) => (Array.isArray(x) ? x[0] : x)), ["abre", "add"]);
    t = falso();
    await saveItem().call(t, store, (s) => s, "k", false);
    assert.deepEqual(t.feito.slice(0, 2), ["janelaSalva", "fecha"]);
    assert.ok(!t.feito.some((x) => x[0] === "abre"));
  });

  it("o botão só ao adicionar (2.157.0: também na janela de outro app), com contorno, antes do Adicionar", () => {
    assert.match(src, /\$\{f\.mode === "add"\n\s+\? html`<button class="btn outline outro" @click=\$\{\(\) => this\._saveItem\(true\)\}>\$\{icon\("plus"\)\}Adicionar e abrir outro<\/button>`\n\s+: nothing\}\n\s+<button class="btn primary" @click=\$\{\(\) => this\._saveItem\(\)\}>/);
  });
});

/** O _saveNovaLista, com o clip de mentira (o resto vem do this). */
function saveNovaLista() {
  const i = src.indexOf("  async _saveNovaLista(outro = false) {");
  assert.ok(i > 0);
  const corpo = src.slice(src.indexOf("{", i) + 1, src.indexOf("\n  }\n", i));
  return new AsyncFunction("clip", "outro", corpo);
}

function falsaLista(ok = true) {
  const feito = [];
  const t = {
    feito,
    _sheet: "lista",
    _form: { name: " Mercado ", color: "azul" },
    renderRoot: { querySelector: () => ({ scrollTop: 90 }) },
    hass: { callWS: async (m) => { feito.push(["cria", m.name, m.color]); if (!ok) throw new Error("Sem conexão"); } },
    _loadPrefs: async () => {},
    _recusar: (c) => feito.push(["recusar", c]),
    _openSheet(s, f) { this._sheet = s; this._form = f; feito.push(["abre", f.name, f.color]); },
    _setForm(x) { this._form = { ...this._form, ...x }; },
    _corMenosUsada: () => "verde",
    _janelaSalva: () => feito.push("janelaSalva"),
    _closeSheet: () => feito.push("fecha"),
    _janelaSalvou: () => (feito.push("janelaSalvou"), false),
    _janelaAdicionou: (n) => feito.push(["adicionado", n]),
    _showToast: (m) => feito.push(["aviso", m]),
  };
  return t;
}

describe("2.157.0: Adicionar e abrir outro também na Nova lista e na janela do CorrerIA", () => {
  // o dono: "Cadê os adicionar e abrir outra? Tem um monte de lugar faltando"
  it("cria a lista e a janela fica, limpa, com a próxima cor livre; na janela do CorrerIA, o adicionado", async () => {
    const t = falsaLista();
    await saveNovaLista().call(t, (s) => s, true);
    assert.deepEqual(t.feito, [["abre", "", "azul"], ["cria", "Mercado", "azul"], ["adicionado", "Mercado"], ["aviso", "Adicionado. Pode adicionar o próximo."]]);
    assert.deepEqual([t._sheet, t._form.name, t._form.color], ["lista", "", "verde"]);
  });

  it("sem dar certo, a janela volta com o que estava; o Adicionar de sempre fecha", async () => {
    let t = falsaLista(false);
    await saveNovaLista().call(t, (s) => s, true);
    assert.deepEqual(t.feito.at(-1), ["abre", " Mercado ", "azul"]);
    assert.ok(!t.feito.some((x) => x[0] === "adicionado"));
    t = falsaLista();
    await saveNovaLista().call(t, (s) => s, false);
    assert.deepEqual(t.feito.slice(0, 2), ["janelaSalva", "fecha"]);
  });

  it("o botão da Nova lista, com contorno, antes do Adicionar; o adicionado na janela", () => {
    assert.match(src, /<button class="btn outline outro" @click=\$\{\(\) => this\._saveNovaLista\(true\)\}>\$\{icon\("plus"\)\}Adicionar e abrir outro<\/button>\n\s+<button class="btn primary" @click=\$\{\(\) => this\._saveNovaLista\(\)\}>/);
    const jan = readFileSync(new URL("../frontend/src/janela.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
    assert.match(jan, /_janelaAdicionou\(nome\) \{\n\s+const j = this\._janela;\n\s+if \(!j\) return;\n\s+this\._janelaAvisa\(nome \? \{ novo: "adicionado", tipo: j\.tipo, nome \}/);
  });
});

describe("2.157.0: o Abrir tudo também com um grupo só (o Agrupar por Nenhum)", () => {
  // o dono: "Abrir e fechar tudo deve sempre aparecer, mesmo quando marcado nenhum, padrão, todos os apps"
  it("o data-min é 1 de início, também nas Configurações", () => {
    assert.match(src, /_dobrarTudo\(cabecas, linha = true, min = 1, todas = false\)/);
    assert.match(src, /this\._dobrarTudo\("\.panel > \.mais-head", false, 1, true\)/);
    assert.doesNotMatch(src, /_dobrarTudo\([^)]*, 2[,)]/);
  });
});

describe("2.157.3: Adicionar e abrir outro também no que a IA leu", () => {
  // o dono: "Já falei 200x que vale pra tudo"
  function importAdd() {
    const i = src.indexOf("  async _importAdd(outro = false) {");
    assert.ok(i > 0);
    const corpo = src.slice(src.indexOf("{", i) + 1, src.indexOf("\n  }\n", i));
    return new AsyncFunction("store", "clip", "plural", "LAST_LIST_KEY", "history", "outro", corpo);
  }
  const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
  function falsa(parent = null) {
    const feito = [];
    const lista = { id: "todo.casa", name: "Casa" };
    return {
      feito,
      _form: { step: "review", target: "todo.casa", text: "pilhas e lâmpada", images: [{}], items: [{ text: "Comprar pilhas", on: true }, { text: "Trocar a lâmpada", on: true }] },
      _parentSheet: parent,
      _passo: false,
      renderRoot: { querySelector: () => ({ scrollTop: 90 }) },
      _list: (id) => (id === lista.id ? lista : null),
      _importListOf: () => "todo.casa",
      _releaseImages: () => feito.push("solta"),
      _setForm(x) { this._form = { ...this._form, ...x }; },
      _janelaSalva: () => feito.push("janelaSalva"),
      _closeSheet: () => feito.push("fecha"),
      _haptic: () => {},
      _call: async (_, d) => (feito.push(["add", d.item]), true),
      _roomsOn: () => false,
      _equipsOn: () => false,
      _janelaSalvou: () => (feito.push("janelaSalvou"), false),
      _janelaAdicionou: (n) => feito.push(["adicionado", n]),
      _showToast: (m) => feito.push(["aviso", m]),
    };
  }

  it("adiciona as marcadas e volta para as opções, limpo, na mesma lista; a janela não fecha", async () => {
    const t = falsa();
    await importAdd().call(t, store, (s) => s, plural, "k", { state: null }, true);
    assert.deepEqual(t.feito, ["solta", ["add", "Comprar pilhas"], ["add", "Trocar a lâmpada"], ["adicionado", "2 itens"], ["aviso", "Adicionado. Pode adicionar o próximo."]]);
    assert.deepEqual([t._form.step, t._form.text, t._form.items, t._form.target], ["pick", "", [], "todo.casa"]);
  });

  it("aberta de dentro de outra janela, ou o Adicionar de sempre: fecha como antes", async () => {
    const t = falsa({ sheet: "item" });
    await importAdd().call(t, store, (s) => s, plural, "k", { state: null }, true);
    assert.deepEqual(t.feito.slice(0, 3), ["solta", "janelaSalva", "fecha"]);
    assert.ok(t.feito.some((x) => x[0] === "aviso" && /adicionados/.test(x[1])));
  });

  it("o botão com contorno, antes do Adicionar, fora da janela aberta de dentro de outra", () => {
    assert.match(src, /\$\{this\._parentSheet \? nothing : html`<button class="btn outline outro" \?disabled=\$\{!chosen\} @click=\$\{\(\) => this\._importAdd\(true\)\}>\$\{icon\("plus"\)\}Adicionar e abrir outro<\/button>`\}\n\s+<button class="btn primary" \?disabled=\$\{!chosen\} @click=\$\{\(\) => this\._importAdd\(\)\}>/);
  });
});
