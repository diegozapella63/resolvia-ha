// ResolvIA 2.154.0 (o dono: "no caso do resolvia quando seleciono varios a opção de excluir em lote"): no Selecionar (da
// lista e de Tarefas), o Apagar em vermelho ao lado do Mover e do Alterar; a pergunta antes, cada lista uma vez (o
// remove_item com as chaves), a repetição de cada item junto e o Desfazer que põe de volta. Listas e tarefas inventadas.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import "./_lit.mjs";
import { F, has, plural, clip, parseDue } from "../frontend/src/util.js";
import { SalvarMixin } from "../frontend/src/salvar.js"; // 2.175.0: o apagar e o Desfazer moram aqui

const src = readFileSync(new URL("../frontend/src/resolvia-panel.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
const css = readFileSync(new URL("../frontend/src/styles.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
const keyOf = (item) => item.uid || item.summary;

/** Um método do painel, para rodar com um this de mentira (com o que ele usa de fora). */
function metodo(assinatura) {
  const i = src.indexOf(`  ${assinatura} {`);
  assert.ok(i > 0, assinatura);
  const corpo = src.slice(src.indexOf("{", i) + 1, src.indexOf("\n  }\n", i));
  const args = assinatura.slice(assinatura.indexOf("(") + 1, assinatura.lastIndexOf(")")).split(",").map((a) => a.trim()).filter(Boolean);
  const f = new Function("F", "has", "plural", "clip", "parseDue", "keyOf", ...args, corpo);
  return function (...a) {
    return f.call(this, F, has, plural, clip, parseDue, keyOf, ...a);
  };
}

const APAGA = F.DELETE | F.CREATE;
const casa = () => ({ id: "todo.casa", name: "Casa", features: APAGA, items: [{ uid: "a", summary: "Regar a horta", due: "2026-12-20" }, { uid: "b", summary: "Lavar o carro" }, { uid: "c", summary: "Varrer a garagem" }] });
const alexa = () => ({ id: "todo.alexa", name: "Alexa", features: F.CREATE, items: [{ uid: "x", summary: "Comprar pilhas" }] });

function falso(rows, { falha = [] } = {}) {
  const t = Object.assign(new (SalvarMixin(class {}))(), {
    feito: [],
    listas: {},
    toast: null,
    _bsel: null,
    _bulkRows: () => rows,
    _openSheet: (nome, f) => t.feito.push(["sheet", nome, f]),
    _closeSheet: () => t.feito.push("fecha"),
    _endBulk: () => t.feito.push("fimBusca"),
    _endSelect: () => t.feito.push("fimLista"),
    _haptic: () => {},
    _setItems: (id, items) => (t.listas[id] = items.map(keyOf)),
    _call: async (servico, dados, id) => (t.feito.push([servico, dados.item, id]), !falha.includes(id)),
    _ruleFor: (id, item) => (item.uid === "a" ? { uid: "a", match: "regar a horta" } : null),
    _ruleSpec: () => ({ days: 3 }),
    _setRule: async (id, r) => t.feito.push(["regra", id, r.uid || r.summary, r.days]),
    _list: (id) => null,
    _addFull: async (l, f) => t.feito.push(["volta", l.id, f.summary, f.date]),
    _showToast: (texto, acao) => (t.toast = { texto, acao }),
    // o que o app guarda pelo nome (tests/integration/dois-celulares.test.mjs, com o servidor de verdade)
    _relerDados: async () => {},
    _dadosDe: () => ({ points: 5 }),
    _gravaDados: async (id, summary, g) => t.feito.push(["dados", id, summary, g.points]),
  });
  t._apagaveis = metodo("_apagaveis()").bind(t);
  return t;
}

describe("2.154.0: o Apagar do Selecionar", () => {
  it("só os itens de uma lista que apaga contam; a pergunta diz quantos e de onde", () => {
    const l = casa(), a = alexa();
    const rows = [{ l, i: l.items[0] }, { l, i: l.items[1] }, { l: a, i: a.items[0] }];
    const t = falso(rows);
    assert.deepEqual(t._apagaveis().map((r) => r.i.uid), ["a", "b"], "a lista da Alexa não apaga: fica de fora");
    metodo("_confirmApagarSel()").call(t);
    const [, nome, f] = t.feito[0];
    assert.equal(nome, "confirm");
    assert.equal(f.title, "Apagar 2 itens?");
    assert.equal(f.label, "Apagar");
    assert.equal(f.text, "Saem da lista, com a repetição. Depois, o Desfazer põe de volta.");
    // um só: o nome dele
    const um = falso([{ l, i: l.items[2] }]);
    metodo("_confirmApagarSel()").call(um);
    assert.equal(um.feito[0][2].title, "Apagar “Varrer a garagem”?");
    assert.match(um.feito[0][2].text, /^Sai da lista/);
    // nada para apagar: nem a pergunta
    const nada = falso([{ l: a, i: a.items[0] }]);
    metodo("_confirmApagarSel()").call(nada);
    assert.deepEqual(nada.feito, []);
  });

  it("cada lista uma vez, a repetição junto, e o Desfazer põe de volta onde a lista aceita item novo", async () => {
    const l = casa(), d = { id: "todo.depois", name: "Depois", features: F.DELETE, items: [{ uid: "d", summary: "Pintar o muro" }] };
    const t = falso([]);
    await t._apagarSel([{ l, i: l.items[0] }, { l, i: l.items[1] }, { l: d, i: d.items[0] }]);
    assert.deepEqual(t.feito.slice(0, 2), ["fecha", "fimLista"], "a pergunta fecha e a seleção da lista acaba");
    assert.deepEqual(t.feito.filter((x) => x[0] === "remove_item"), [["remove_item", ["a", "b"], "todo.casa"], ["remove_item", ["d"], "todo.depois"]]);
    assert.deepEqual(t.listas, { "todo.casa": ["c"], "todo.depois": [] }, "somem da tela já");
    assert.deepEqual(t.feito.filter((x) => x[0] === "regra"), [["regra", "todo.casa", "a", null]]);
    assert.equal(t.toast.texto, "3 itens apagados");
    assert.equal(t.toast.acao.label, "Desfazer");
    await t.toast.acao.run();
    assert.deepEqual(t.feito.filter((x) => x[0] === "volta"), [["volta", "todo.casa", "Regar a horta", "2026-12-20"], ["volta", "todo.casa", "Lavar o carro", null]], "a lista Depois não aceita item novo");
    // 2.175.0 (RE-F04): a repetição e o que o app guarda também voltam
    assert.deepEqual(t.feito.filter((x) => x[0] === "regra").at(-1), ["regra", "todo.casa", "Regar a horta", 3]);
    assert.deepEqual(t.feito.filter((x) => x[0] === "dados"), [["dados", "todo.casa", "Regar a horta", 5], ["dados", "todo.casa", "Lavar o carro", 5]]);
  });

  it("em Tarefas, a seleção de lá acaba; a lista que falha volta como era e o aviso diz quantos", async () => {
    const l = casa(), d = { id: "todo.depois", name: "Depois", features: F.DELETE, items: [{ uid: "d", summary: "Pintar o muro" }] };
    const t = falso([], { falha: ["todo.casa"] });
    t._bsel = { keys: new Set() };
    await t._apagarSel([{ l, i: l.items[1] }, { l: d, i: d.items[0] }]);
    assert.equal(t.feito[1], "fimBusca");
    assert.deepEqual(t.listas["todo.casa"], ["a", "b", "c"], "a que falhou volta");
    assert.equal(t.toast.texto, "Apagados 1 de 2");
    assert.equal(t.toast.acao, null, "nada que volte");
    const nenhum = falso([], { falha: ["todo.casa"] });
    await nenhum._apagarSel([{ l, i: l.items[0] }]);
    assert.equal(nenhum.toast, null, "nada apagado: nenhum aviso daqui (o erro é do _call)");
  });

  it("o botão: na lista que apaga, Apagar, Mover e Alterar lado a lado; em Tarefas, Apagar e Alterar", () => {
    // 2.175.0 (RE-T13): os botões são os mesmos nas duas telas, cada um escrito uma vez só; a lista também tem o Mover
    assert.match(src, /_renderSelApagar\(\) \{\n\s*return html`<button class="btn outline danger sel-apagar" \?disabled=\$\{!this\._apagaveis\(\)\.length\} @click=\$\{\(\) => this\._confirmApagarSel\(\)\}>\$\{icon\("trash"\)\}Apagar<\/button>`/);
    assert.match(src, /<div class="sel-bar \$\{canDelete \? "tres" : "dois"\}">\n\s*\$\{canDelete \? this\._renderSelApagar\(\) : nothing\}\n\s*<button class="btn outline" [^\n]*Mover<\/button>\n\s*\$\{this\._renderSelAlterar\(\)\}/);
    assert.match(src, /<div class="sel-bar dois">\$\{this\._renderSelApagar\(\)\}\$\{this\._renderSelAlterar\(\)\}<\/div>/);
    // 2.174.0: a barra é a do busca.js, igual nos três: com fundo, encostada na de baixo
  const busca = readFileSync(new URL("../frontend/src/busca.js", import.meta.url), "utf8");
  assert.match(busca, /\.sel-bar\.tres \{ grid-template-columns: repeat\(3, minmax\(0, 1fr\)\); \}/);
  });
});
