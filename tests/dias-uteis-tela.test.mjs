// 2.158.0 (o dono: «os prazos podem contar só os dias úteis»): na janela do item, a chave Somente dias úteis embaixo
// da repetição; ela vai na regra (uteis), volta ao editar e muda a data que a repetição pôs. O resolvia-panel.js não
// abre no node: os métodos saem do código, como no tests/revisao-tela.test.mjs.
import { describe, it, mock } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { proxima, seguinte, primeira, voltaDepois, diasEntre } from "../resolvia/rootfs/app/lib/repete.js";
import { ymd, dueInfo } from "../frontend/src/util.js";

const src = readFileSync(new URL("../frontend/src/resolvia-panel.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
const REPEAT_PICKS = [{ days: 1 }, { days: 7 }];
const metodo = (nome, args) => {
  const re = args.replace(/[{}]/g, (c) => `\\${c}`);
  const m = new RegExp(String.raw`\n  ${nome}\(${re}\) \{([\s\S]*?)\n  \}\n`).exec(src);
  assert.ok(m, nome);
  return new Function("proxima", "seguinte", "primeira", "voltaDepois", "diasEntre", "ymd", "parseDue", "REPEAT_PICKS", `return function (${args}) {${m[1]}\n};`)(proxima, seguinte, primeira, voltaDepois, diasEntre, ymd, (d) => (d ? { date: d.slice(0, 10) } : null), REPEAT_PICKS);
};
const repSpec = metodo("_repSpec", "f");
const t = { _repSpec: repSpec, _repKey: (f) => JSON.stringify(repSpec(f)) };
t._repForm = metodo("_repForm", "rule").bind(t);

describe("Somente dias úteis na janela do item", () => {
  it("a regra com uteis abre com a chave ligada e vai de volta igual", () => {
    const f = t._repForm({ days: 1, uteis: true });
    assert.equal(f.ruteis, true);
    assert.deepEqual(repSpec(f), { days: 1, uteis: true });
    assert.deepEqual(repSpec({ ...f, ruteis: false }), { days: 1 });
    assert.deepEqual(repSpec({ rmodo: "semana", rdias: [3, 1], ruteis: true }), { tipo: "semana", dias: [1, 3], uteis: true });
    assert.deepEqual(repSpec({ rmodo: "mes", rdia: 5, ruteis: true }), { tipo: "mes", dia: 5, uteis: true });
    assert.equal(repSpec({ rmodo: "nao", ruteis: true }), null);
    assert.equal(t._repForm(null).ruteis, false);
    assert.notEqual(f.repeatOrig, t._repKey({ ...f, ruteis: false }), "desligar muda o que se salva");
  });
  it("_ruleSpec leva o uteis ao mudar de lista; _setRule manda sempre true ou false", async () => {
    const ruleSpec = metodo("_ruleSpec", "rule");
    assert.deepEqual(ruleSpec({ days: 3, uteis: true }), { days: 3, uteis: true });
    assert.deepEqual(ruleSpec({ tipo: "mes", dia: 5 }), { tipo: "mes", dia: 5 });
    const enviados = [];
    const p = { _rulesOk: true, hass: { callWS: async (m) => enviados.push(m) }, _showToast() {} };
    const setRule = metodo("_setRule", "entityId, { uid, summary, days, tipo, dias, dia, mes, cada, desde, uteis }").bind(p);
    await setRule("todo.casa", { summary: "Pão", days: 1, uteis: true });
    await setRule("todo.casa", { summary: "Pão", days: 1 });
    assert.deepEqual(enviados.map((m) => m.uteis), [true, false]);
  });
  it("ligar a chave muda a data que a repetição pôs; a volta diz o dia útil", () => {
    const visto = [];
    const p = { _form: { rmodo: "mes", rdia: 2 }, _setForm: (o) => visto.push(o), _repDate: (f) => ({ date: primeira(repSpec(f), "2026-11-01"), dateAuto: true }) };
    metodo("_setRepUteis", "on, feat").call(p, true, 0);
    assert.deepEqual(visto[0], { ruteis: true, date: "2026-11-03", dateAuto: true }, "o dia 2 é Finados");
    const volta = metodo("_voltaTexto", "rule, item").bind({ _returnLabel: (ms) => ymd(new Date(ms)), _reopenAt: (dias) => Date.now() + dias * 86400000, _diaMs: (d) => new Date(`${d}T12:00:00`).getTime() });
    assert.match(volta({ days: 1, uteis: true }, null), /^volta \d{4}-\d\d-\d\d$/);
    assert.match(volta({ days: 1 }, null), /^volta /);
    // 2.175.0 (RE-F13): the day it says is the one the server puts (seguinte): paid on the day, late or before
    mock.timers.enable({ apis: ["Date"], now: new Date(2026, 9, 2, 12) });
    try {
      const mes = (due) => volta({ tipo: "mes", dia: 2, uteis: true }, due && { due });
      assert.equal(mes("2026-10-02"), "próxima 2026-11-03");
      assert.equal(mes("2026-08-02"), "próxima 2026-11-03", "two months late: not one that has already passed");
      assert.equal(mes("2026-11-03"), "próxima 2026-12-02", "paid before: the one after it");
      assert.equal(mes(null), "próxima 2026-11-03");
    } finally {
      mock.timers.reset();
    }
  });
  it("a chave fica embaixo da repetição, só com uma repetição escolhida", () => {
    assert.match(src, /f\.rmodo && f\.rmodo !== "nao"\s*\? \/\/ 2\.158\.0[^\n]*\n\s*html`<div class="row switch-row rep-uteis">/);
    assert.match(src, /<div class="label">Somente dias úteis<\/div><div class="hint" style="white-space:normal">No fim de semana ou feriado, volta no dia útil seguinte\.<\/div>/);
    assert.match(src, /aria-label="Somente dias úteis"/);
  });
  it("o prazo num feriado diz qual", () => {
    assert.equal(dueInfo("2026-12-25", new Date(2026, 11, 13)).holiday, "Natal");
    assert.equal(dueInfo("2026-12-24", new Date(2026, 11, 13)).holiday, "");
  });
});

describe("2.163.4 (o dono: \"repetir coloca acima do prazo\"): a ordem na janela do item", () => {
  // 2.183.0 (a ideia «Adicionar uma tarefa numa linha só»): no Novo item, o Item, a Lista e o Prazo; o resto em Mais detalhes
  it("Repete, depois Prazo, depois Horário, no Editar item", () => {
    const m = /\n  _renderItemSheet\(\) \{([\s\S]*?)\n  \}\n/.exec(src);
    assert.ok(m, "_renderItemSheet");
    assert.match(m[1], /\n {8}: html`\$\{anexos\}\$\{passos\}\$\{onde\}\$\{repete\}\$\{prazo\}\$\{horario\}\$\{lugar\}\$\{notas\}\$\{lista\}\$\{this\._botaoLembrar\(f\)\}`\}/);
    assert.match(m[1], /f\.mode === "add"\n {8}\? html`\$\{lista\}\$\{prazo\}\$\{horario\}\$\{this\._renderDetalhes\(f, \[tiles, anexos, passos, onde, repete, \.\.\.lugar, notas\]\)\}`/);
  });
  it("2.173.0 (o dono: \"deixar o nome por primeiro ,fazer isso no resolvia também\"): o Item antes das fotos, no Novo item e no Editar item", () => {
    const m = /\n  _renderItemSheet\(\) \{([\s\S]*?)\n  \}\n/.exec(src)[1];
    const tela = m.slice(m.lastIndexOf("return html`"));
    const [item, campos] = [`"lbl-ic")}Item</span>`, "this._renderDetalhes(f, [tiles, anexos,"].map((x) => tela.indexOf(x));
    assert.ok(item > 0 && campos > item, `Item ${item}, os outros campos ${campos}`);
    assert.equal(m.split(`"lbl-ic")}Item</span>`).length, 2, "um campo só");
  });
});
