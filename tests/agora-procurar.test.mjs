// 2.127.0 (o dono, com o print do Agora: "coloca o procurar aqui exatamente igual o inventaria faz"): o Procurar (o
// _renderHomeSearch, que leva ao Buscar) em cima do resumo, como o .homesearch do Início do InventarIA. 2.177.0 (a revisão
// final dos 8 apps): no computador, ele e o Abrir/Fechar tudo numa linha inteira no alto, e a folha da altura do Resumo ao lado
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const sug = readFileSync(new URL("../frontend/src/suggest.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../frontend/src/styles.js", import.meta.url), "utf8");

describe("o Procurar no Agora", () => {
  it("em cima do resumo, os dois na grade da folha", () => {
    // 2.136.0: com cartões, o Abrir tudo ao lado do Procurar, na .busca-linha.agora-linha
    assert.match(sug, /<div class="home-top">\$\{this\._renderHero\(\)\}\$\{any \|\| fila !== nothing \? html`<div class="busca-linha agora-linha">\$\{this\._renderHomeSearch\(\)\}\$\{this\._dobrarTudo\([^)]*\)\}<\/div>` : this\._renderHomeSearch\(\)\}\$\{this\._renderHomeFacts\(this\._visible\(\)\)\}<\/div>/);
  });
  it("no computador, o Procurar numa linha inteira no alto; embaixo, a folha e o Resumo nas colunas dos cartões, da mesma altura", () => {
    const duas = "grid-template-columns: repeat\\(2, minmax\\(0, 1fr\\)\\);\\s*gap: 18px;";
    assert.match(css, new RegExp(`\\.home-top \\{\\s*display: grid;\\s*${duas}\\s*margin: 0 0 18px;\\s*\\}`), "sem align-items: os dois esticam até o mais alto");
    assert.match(css, new RegExp(`div\\.now-cards \\{\\s*display: grid;\\s*${duas}`), "as mesmas colunas dos cartões");
    assert.match(css, /\.page \.home-top > \.agora-linha,\s*\.page \.home-top > \.home-search \{\s*order: -1;\s*grid-column: 1 \/ -1;\s*margin: 0;/);
    assert.match(css, /\.home-top > \.panel\.home-resumo \{\s*display: block;\s*margin: 0;/);
    assert.match(css, /\.home-top > \.panel\.home-resumo\.fechada \{\s*align-self: start;/, "fechado, o Resumo só com o título");
  });
  it("no celular, 18 px entre a folha, o Procurar e os cartões, com ou sem o Abrir tudo", () => {
    assert.match(css, /\.page \.home-top > \.agora-linha,\s*\.page \.home-top > \.home-search \{\s*margin: 0 0 18px;/);
    assert.match(css, /@media \(max-width: 999px\) \{\s*\.hero \{\s*margin-bottom: 24px;/, "a folha inclinada: o canto mais baixo a 18 px");
  });
  // 2.152.0 (o dono: "colocar dentro de uma sessão resumo este cara do agora, igual fizemos no inventaria")
  it("2.152.0: o resumo num cartão Resumo, que fecha pelo título e entra no Abrir tudo", () => {
    assert.match(sug, /<section class="panel home-resumo" id="home-resumo">\s*<div class="mais-head"><span class="mais-ic" aria-hidden="true">\$\{icon\("chart-pie"\)\}<\/span><h2>Resumo<\/h2><\/div>\s*<dl class="facts">/);
    assert.match(sug, /this\._dobrarTudo\("\.home-resumo > \.mais-head, \.fila > \.mais-head, \.now-cards \.panel > \.mais-head", false, 1\)/);
    // no celular, como antes, sem o resumo; no cartão, sem a linha de cima nem a do fim
    assert.match(css, /\.facts,\s*\.home-top > \.panel\.home-resumo \{\s*display: none;/);
    assert.match(css, /\.home-resumo > \.facts \{\s*margin: 0;\s*border-top: 0;/);
    assert.match(css, /\.home-resumo \.fact-row:last-child \{\s*border-bottom: 0;/);
  });
});
