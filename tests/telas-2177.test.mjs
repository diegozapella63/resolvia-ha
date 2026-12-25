// ResolvIA 2.177.0: o que mudou nas telas, com listas inventadas: a alça de arrastar só quando há o que trocar de lugar
// (RE-T33), o ícone do lugar, o mesmo em toda tela (RE-T30), e o mesmo nome para a mesma coisa (Observações e Repete).
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { telaDe } from "./_painel.mjs";
import { render, text, fakeHass, hostOf } from "./_lit.mjs";
import { html, nothing } from "../frontend/vendor/lit-all.min.js";
import { ICONS } from "../frontend/src/icons.js";
import { RoomsMixin } from "../frontend/src/rooms.js";
import { haOrdem, ymd } from "../frontend/src/util.js";

const HOJE = new Date();
const dia = (n) => ymd(new Date(HOJE.getFullYear(), HOJE.getMonth(), HOJE.getDate() + n));
const casa = (...itens) => telaDe({ "todo.casa": { nome: "Casa", itens } });
const alcas = (p) => render(p._renderList("todo.casa")).html.split('class="grip"').length - 1;

describe("2.177.0 (RE-T33): a alça de arrastar", () => {
  it("só com dois ou mais pendentes no mesmo grupo: um sozinho não tem com quem trocar de lugar", () => {
    const luz = { summary: "Pagar a luz", due: dia(2) };
    const feito = { summary: "Regar", status: "completed" };
    assert.equal(alcas(casa(luz, { summary: "Varrer" }, feito)), 0, "Sem prazo com um item");
    assert.equal(alcas(casa(luz, { summary: "Varrer" }, { summary: "Podar" }, feito)), 2, "Sem prazo com dois; no prazo, a ordem é a das datas");
    assert.equal(alcas(casa({ summary: "Varrer" }, feito)), 0, "sem grupos, um pendente e um concluído");
    assert.equal(alcas(casa({ summary: "Varrer" }, { summary: "Podar" })), 2, "sem grupos, dois pendentes");
    assert.deepEqual([haOrdem([]), haOrdem([{ status: "needs_action" }]), haOrdem([{ status: "needs_action" }, { status: "completed" }]), haOrdem([{}, {}])], [false, false, false, true]);
  });
});

describe("2.177.0 (RE-T30): o ícone do lugar", () => {
  const LUGARES = { on: true, equips_on: false, encontrado: true, itens: [], emap: {}, comodos: [{ id: "coz", nome: "Cozinha" }, { id: "qua", nome: "Quarto" }, { id: "fora", nome: "Bens", tipo: "bens" }] };
  const map = { "todo.casa": { varrer: "coz", "trocar o oleo": "fora" } };
  /** Os desenhos que uma parte da tela usa (o render dos testes escreve todos iguais). */
  const desenhos = (v) => (Array.isArray(v) ? v.flatMap(desenhos) : !v || !v.values ? [] : typeof v.values[0] === "string" && v._$litDirective$ ? [v.values[0]] : [...v.values].flatMap(desenhos));

  it("Agrupar por Cômodo, dentro da lista e em Tarefas: o carro nos Bens, a porta nos cômodos", () => {
    const p = casa({ summary: "Varrer" }, { summary: "Trocar o oleo" }, { summary: "Podar" });
    p._rooms = { ...LUGARES, map };
    const l = p._L[0];
    const nomes = (gs) => gs.map((g) => [g.name, g.icon]);
    assert.deepEqual(nomes(p._listGroups(l, l.items, "comodo")), [["Cozinha", "door-open"], ["Bens", "car"], ["Sem cômodo", "ban"]]);
    assert.deepEqual(nomes(p._byRoom([{ l, hits: l.items }])), [["Cozinha", "door-open"], ["Bens", "car"], ["Sem cômodo", "ban"]]);
  });

  it("e na etiqueta do item; no Revisar itens, a casa em Todos os cômodos e a porta sem nenhum", () => {
    const p = new (hostOf(RoomsMixin))(fakeHass());
    p._rooms = { ...LUGARES, map };
    const etiqueta = (s) => desenhos(p._renderRoomTag("todo.casa", { summary: s }));
    assert.deepEqual([etiqueta("Trocar o oleo"), etiqueta("Varrer")], [[ICONS.car], [ICONS["door-open"]]]);
    assert.deepEqual(["*", "fora", "coz", null].map((id) => p._comodoIc(id)), ["house", "car", "door-open", "door-open"]);
    p._rooms = null;
    assert.equal(p._comodoIc("fora"), "door-open", "sem o InventarIA lido");
  });
});

// o CronologIA edita o mesmo item, e lá o texto livre é Observações e a repetição é Repete (PADROES.md, «Os mesmos nomes em
// todos os apps»). O arquivo exportado e as ferramentas do CorrerIA ficam com os nomes de antes
describe("2.177.0: o mesmo nome para a mesma coisa", () => {
  const titulos = (v) => [...render(v).html.matchAll(/class="flabel"[^>]*>(?:<svg[^>]*><\/svg>)?([^<]+)</g)].map((m) => m[1].trim());
  const comTelas = (mais) => {
    const p = telaDe({ "todo.casa": { nome: "Casa", itens: [{ summary: "Pagar a luz", description: "Vence dia 10" }] } }, { app: { repeat_on: true }, mais: ["_notesOn", ...mais] });
    return Object.assign(p, { _secHead: (ic, nome) => html`<h2>${nome}</h2>`, _canImport: () => false, _oQueFalta: () => nothing });
  };

  it("na janela do item: Repete e Observações", () => {
    const p = comTelas(["_renderItemSheet"]);
    p.edita("todo.casa", "Pagar a luz");
    const t = titulos(p._renderItemSheet());
    assert.deepEqual(t.filter((x) => /^(Repet|Prazo|Observa|Nota)/.test(x)), ["Repete", "Prazo", "Observações"], t.join(", "));
    assert.match(render(p._renderItemSheet()).html, /<textarea[^>]*aria-label="?Observações/);
    p._setForm({ rmodo: "mes", rdia: 5 });
    const modos = render(p._renderItemSheet()).html.match(/rep-modos[\s\S]*?<\/div>/)[0];
    assert.deepEqual([...modos.matchAll(/<span>([^<]+)<\/span>/g)].map((m) => m[1]), ["Não", "Depois de concluir", "Dias da semana", "Todo mês", "Todo ano", "De meses em meses"]);
  });

  it("nas Opções: a chave Observações e a frase de quem ainda não repete nada", () => {
    const p = comTelas(["_renderOptionsTab", "_renderRulesPanels"]);
    for (const m of ["_renderDueAlert", "_renderExternalOption", "_renderShortcut", "_renderChartOrder"]) p[m] = () => nothing;
    const t = text(p._renderOptionsTab());
    assert.match(t, /Observações ?Cada item ganha um campo para os detalhes\./);
    assert.match(t, /Nenhum item se repete\. Abra um item e escolha em Repete\./);
    assert.doesNotMatch(t, /\bNotas\b|em Repetir\b/);
  });

  it("nenhum rótulo ficou com o nome de antes", () => {
    const pasta = new URL("../frontend/src/", import.meta.url);
    const velhos = readdirSync(pasta)
      .filter((a) => a.endsWith(".js"))
      .flatMap((a) => [...readFileSync(new URL(a, pasta), "utf8").matchAll(/[>}]\s*(?:Notas|Repetir)\s*<|"(?:Notas|Repetir)"/g)].map((m) => `${a}: ${m[0]}`));
    assert.deepEqual(velhos, []);
  });

  it("o campo que o aparelho guardou fechado, com o nome de antes, continua fechado", () => {
    const antes = globalThis.localStorage;
    globalThis.localStorage = { getItem: () => '["Nota","Repetir","Cômodo"]' };
    try {
      assert.deepEqual([...comTelas(["_closedFields"])._closedFields()], ["Observaçõe", "Repete", "Cômodo"]);
    } finally {
      globalThis.localStorage = antes;
    }
  });
});
