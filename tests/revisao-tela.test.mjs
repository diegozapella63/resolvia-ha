// A revisão completa, na tela (o resolvia-panel.js não abre no node: os métodos dele saem do código; o apagar é o do
// salvar.js). Concluir usa os pontos de agora; apagar uma tarefa tira a repetição dela.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import "./_lit.mjs";
import { F, has, clip, parseDue } from "../frontend/src/util.js";
import { SalvarMixin } from "../frontend/src/salvar.js";

const src = readFileSync(new URL("../frontend/src/resolvia-panel.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
const metodo = (nome, args) => {
  const m = new RegExp(String.raw`\n  async ${nome}\(${args}\) \{([\s\S]*?)\n  \}\n`).exec(src);
  assert.ok(m, nome);
  const isDone = (item) => item.status === "completed";
  const keyOf = (item) => item.uid || item.summary;
  return new Function("F", "has", "clip", "parseDue", "isDone", "keyOf", `return async function (${args}) {${m[1]}\n};`)(F, has, clip, parseDue, isDone, keyOf);
};

/** Uma tela de mentira: o que o _toggle e o _deleteItem chamam, com o registro do que fizeram. */
function tela({ pts, novos, regra = null, ok = true } = {}) {
  const feito = [];
  const t = Object.assign(new (SalvarMixin(class {}))(), {
    feito,
    _pts: pts,
    _recent: new Map(),
    _rules: regra ? [regra] : [],
    _form: null,
    _haptic() {},
    _patchItem() {},
    requestUpdate() {},
    _call: async (servico, dados) => (feito.push([servico, dados]), ok),
    _tiraMarca: () => null, // 2.184.0: com conexão, nada na fila
    _semSinal: () => false,
    async _loadPoints() {
      feito.push(["points/get"]);
      t._pts = novos;
    },
    _pointsOf(listId, summary) {
      return (t._pts && t._pts.points && t._pts.points[summary]) || 0;
    },
    _mirrored: () => null,
    _ruleFor: () => regra,
    _voltaTexto: () => "volta amanhã",
    _givePoints: (list, item) => feito.push(["dar", item.summary]),
    _takePoints: (list, item) => feito.push(["tirar", item.summary]),
    _showToast: (texto) => feito.push(["aviso", texto]),
    _setRule: async (id, r) => feito.push(["regra", id, r]),
    _list: (id) => t.lista,
    _setItems() {},
    _closeSheet() {},
    _janelaSalva() {},
    _janelaSalvou: () => false,
    _openEdit() {},
    _addFull() {},
    // 2.175.0: o que o app guarda da tarefa é lido antes de apagar, para o Desfazer
    _relerDados: async () => {},
    _dadosDe: () => ({}),
    _ruleSpec: () => ({ days: 3 }),
  });
  return t;
}

const LISTA = { id: "todo.casa", name: "Casa", features: F.CREATE | F.UPDATE | F.DELETE, items: [] };

describe("revisão: concluir dá os pontos de agora, não os de quando a tela abriu", () => {
  const toggle = metodo("_toggle", "list, item");
  it("a IA do CorrerIA pôs pontos depois de a tela abrir: concluir dá esses pontos", async () => {
    const t = tela({ pts: { points: {} }, novos: { points: { "Regar as plantas": 10 } } });
    await toggle.call(t, LISTA, { uid: "u1", summary: "Regar as plantas", status: "needs_action" });
    assert.deepEqual(t.feito.map((f) => f[0]), ["update_item", "points/get", "dar"]);
  });
  it("tirou os pontos: concluir não dá; desmarcar também lê de novo", async () => {
    const t = tela({ pts: { points: { "Regar as plantas": 10 } }, novos: { points: {} } });
    await toggle.call(t, LISTA, { uid: "u1", summary: "Regar as plantas", status: "needs_action" });
    assert.deepEqual(t.feito.map((f) => f[0]), ["update_item", "points/get", "aviso"]);
    const u = tela({ pts: { points: {} }, novos: { points: { "Regar as plantas": 10 } } });
    await toggle.call(u, LISTA, { uid: "u1", summary: "Regar as plantas", status: "completed" });
    assert.deepEqual(u.feito.map((f) => f[0]), ["update_item", "points/get", "tirar"]);
  });
  it("sem resposta do servidor: os pontos de antes; o Home Assistant recusou: nada", async () => {
    const t = tela({ pts: { points: { "Regar as plantas": 10 } }, novos: null });
    await toggle.call(t, LISTA, { uid: "u1", summary: "Regar as plantas", status: "needs_action" });
    assert.deepEqual(t.feito.map((f) => f[0]), ["update_item", "points/get", "dar"]);
    assert.deepEqual(t._pts, { points: { "Regar as plantas": 10 } });
    const u = tela({ pts: { points: {} }, novos: { points: {} }, ok: false });
    await toggle.call(u, LISTA, { uid: "u1", summary: "Regar as plantas", status: "needs_action" });
    assert.deepEqual(u.feito.map((f) => f[0]), ["update_item"]);
    for (const x of [t, u]) for (const timer of x._recent.values()) clearTimeout(timer);
  });
});

describe("revisão: apagar uma tarefa tira a repetição dela (como o apagar_tarefa)", () => {
  const apagar = SalvarMixin(class {}).prototype._deleteItem;
  const item = { uid: "u1", summary: "Regar as plantas", status: "completed" };
  it("a concluída que se repete: a regra sai, e a tarefa apagada não volta sozinha", async () => {
    const t = tela({ regra: { id: "r1", entity_id: "todo.casa", uid: "u1", match: null, summary: "Regar as plantas", days: 3 } });
    t.lista = { ...LISTA, items: [item] };
    t._form = { listId: "todo.casa", key: "u1" };
    await apagar.call(t);
    assert.deepEqual(t.feito.slice(0, 2), [["remove_item", { item: ["u1"] }], ["regra", "todo.casa", { uid: "u1", summary: "Regar as plantas", days: null }]]);
  });
  it("a que espera pelo nome (sem uid) sai pelo nome; sem regra, nada; o Home Assistant recusou: a regra fica", async () => {
    const t = tela({ regra: { id: "r1", entity_id: "todo.casa", uid: null, match: "Regar as plantas", summary: "Regar as plantas", days: 3 } });
    t.lista = { ...LISTA, items: [{ ...item, status: "needs_action" }] };
    t._form = { listId: "todo.casa", key: "u1" };
    await apagar.call(t);
    assert.deepEqual(t.feito[1], ["regra", "todo.casa", { uid: null, summary: "Regar as plantas", days: null }]);
    const u = tela();
    u.lista = { ...LISTA, items: [item] };
    u._form = { listId: "todo.casa", key: "u1" };
    await apagar.call(u);
    assert.deepEqual(u.feito.map((f) => f[0]), ["remove_item", "aviso"]);
    const v = tela({ regra: { id: "r1", entity_id: "todo.casa", uid: "u1", summary: "Regar as plantas", days: 3 }, ok: false });
    v.lista = { ...LISTA, items: [item] };
    v._form = { listId: "todo.casa", key: "u1" };
    await apagar.call(v);
    assert.deepEqual(v.feito.map((f) => f[0]), ["remove_item"]);
  });
});
