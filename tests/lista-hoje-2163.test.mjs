// 2.163.4 (o dono, com o print de Listas: «ele mostra o 2 ali de vencido, coloca também em amarelo o que vence hoje a
// quantidade»): o cartão de uma lista mostra o vermelho dos atrasados e, ao lado, o amarelo do que vence hoje; o nome do
// botão diz os dois em palavras. Listas inventadas.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { plural } from "../frontend/src/util.js";

const app = readFileSync(new URL("../frontend/src/resolvia-panel.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
const card = app.slice(app.indexOf("  _renderListCard(l, showGroup) {"), app.indexOf("    return html`\n      <button class=\"list-card"));
const corpo = app.slice(app.indexOf("  _listCardLabel(l, showGroup) {") + "  _listCardLabel(l, showGroup) {".length, app.indexOf("  _renderListCard(l, showGroup) {"));
const label = new Function("plural", `return (l, showGroup) => {${corpo.slice(0, corpo.lastIndexOf("}"))}};`)(plural);

test("o amarelo do que vence hoje também quando há atrasados, cada um com o seu número", () => {
  // 2.175.0 (RE-T16): o vermelho em palavras («2 atrasados»), como o «3 hoje» ao lado
  assert.match(card, /if \(l\.late\) meta\.push\(html`<span class="tag late">\$\{icon\("circle-alert"\)\}\$\{plural\(l\.late, "atrasado", "atrasados"\)\}<\/span>`\);/);
  assert.match(card, /\n      if \(l\.today\) meta\.push\(html`<span class="tag today">\$\{icon\("clock"\)\}\$\{l\.today\} hoje<\/span>`\);/, "não é mais um else");
  assert.doesNotMatch(card, /else if \(l\.today\)/);
  assert.match(app, /<button class="list-card [^>]*aria-label=\$\{this\._listCardLabel\(l, showGroup\)\}/);
});

test("o nome do botão em palavras: pendentes, feitos, atrasados e os que vencem hoje", () => {
  assert.equal(label({ name: "Casa", items: [], pending: 33, done: 0, late: 2, today: 3 }, false), "Casa: 33 pendentes, 2 atrasados, 3 vencem hoje");
  assert.equal(label({ name: "Casa", items: [], pending: 1, done: 1, late: 1, today: 1, group: "Alexa" }, true), "Casa: Alexa, 1 pendente, 1 concluído, 1 atrasado, 1 vence hoje");
  assert.equal(label({ name: "Compras", items: [], pending: 0, done: 4, late: 0, today: 0 }, false), "Compras: nada pendente, 4 concluídos");
  assert.equal(label({ name: "Trabalho", items: [], pending: 5, done: 0, late: 0, today: 0 }, false), "Trabalho: 5 pendentes");
  assert.equal(label({ name: "Ana", unavailable: true }, false), "Ana: indisponível");
  assert.equal(label({ name: "Beto" }, false), "Beto: carregando");
});
