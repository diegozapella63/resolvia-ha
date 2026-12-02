// 2.127.0 (o dono, com o print do Agora: "coloca o procurar aqui exatamente igual o inventaria faz"): o Procurar (o
// _renderHomeSearch, que leva ao Buscar) em cima do resumo, ao lado da folha, como o .homesearch do Início do InventarIA
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const sug = readFileSync(new URL("../frontend/src/suggest.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../frontend/src/styles.js", import.meta.url), "utf8");

describe("o Procurar no Agora", () => {
  it("em cima do resumo, os dois no .home-side ao lado da folha", () => {
    assert.match(sug, /<div class="home-top">\$\{this\._renderHero\(\)\}<div class="home-side">\$\{this\._renderHomeSearch\(\)\}\$\{this\._renderHomeFacts\(this\._visible\(\)\)\}<\/div><\/div>/);
  });
  it("no computador, o .home-side com as margens da folha e o resumo sem a margem dele", () => {
    assert.match(css, /\.home-side \{\s*margin: 30px 0 18px;/);
    assert.match(css, /\.home-side > \.facts \{\s*margin: 0;/);
  });
});
