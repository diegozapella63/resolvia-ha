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
      ["lugar", "Trocar a lâmpada", "sala"], ["aviso", "Adicionado. Pode adicionar o próximo."]]);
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

  it("o botão só ao adicionar e fora da janela de outro app, com contorno, antes do Adicionar", () => {
    assert.match(src, /\$\{f\.mode === "add" && !this\._janela\n\s+\? html`<button class="btn outline outro" @click=\$\{\(\) => this\._saveItem\(true\)\}>\$\{icon\("plus"\)\}Adicionar e abrir outro<\/button>`\n\s+: nothing\}\n\s+<button class="btn primary" @click=\$\{\(\) => this\._saveItem\(\)\}>/);
  });
});
