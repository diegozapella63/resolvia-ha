// ResolvIA 2.131.0 (o dono: "temos as opções de alterar em lote (selecionar), hora uma tela mostra o botão de selecionar na
// esquerda, hora na direita… padronizar tudo na esquerda, em todos os apps"; o PADROES.md, «O alto das listas»): na linha
// da contagem (a lista e o Buscar), o Selecionar vem primeiro, na ponta esquerda; o Abrir tudo colado nele; a contagem na
// ponta direita.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const ler = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("the list and Buscar: Selecionar, then Abrir tudo, then the count", () => {
  const src = ler("frontend/src/resolvia-panel.js");
  const linhas = [...src.matchAll(/<div class="res-head">([\s\S]*?)<\/div>/g)].map((m) => m[1]).filter((h) => /Selecionar<\/button>/.test(h));
  assert.equal(linhas.length, 2, "the list and Buscar");
  for (const h of linhas) {
    const sel = h.indexOf("Selecionar</button>");
    const dob = h.indexOf("this._dobrarTudo(");
    const n = h.indexOf('class="page-sub"');
    assert.ok(sel >= 0 && dob > sel && n > dob, h);
    assert.match(h, /class="text-btn sel-start"/);
  }
});

test("the CSS: from the left, the count pushed to the right edge", () => {
  const css = ler("frontend/src/styles.js");
  assert.match(css, /\.res-head \{\s+display: flex;\s+align-items: center;\s+justify-content: flex-start;/);
  assert.match(css, /\.res-head \.page-sub \{\s+margin: 0 0 0 auto;/);
  assert.match(css, /\.res-head > \.text-btn \+ \.dobrar-tudo \{\s+margin-left: 10px;/);
  assert.doesNotMatch(css, /\.res-head \.dobrar-tudo \{\s+margin-left: auto;/);
});
