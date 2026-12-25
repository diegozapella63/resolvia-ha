// 2.149.0 (o dono: "no relatório do resolvia criar opção para mostrar itens, desmarcado por padrão, igual outros padrões
// dos apps"): a tela do Relatório tem o Mostrar itens (o do InventarIA), desligado de início e guardado no aparelho; a
// parte da tela e o PDF pedem itens=1 ou itens=0.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const ler = (f) => readFileSync(new URL(`../frontend/src/${f}`, import.meta.url), "utf8").replace(/\r\n/g, "\n");
const app = ler("resolvia-panel.js");
const css = ler("styles.js").replace(/\s+/g, " ");
const corpo = (nome) => {
  const i = app.indexOf(`  ${nome}(`);
  assert.ok(i > 0, nome);
  return app.slice(i, app.indexOf("\n  }\n", i));
};

describe("o Mostrar itens do Relatório", () => {
  it("guardado no aparelho, desligado de início", () => {
    assert.match(app, /const REP_ITENS_KEY = "resolvia\.relatorioItens";/);
    assert.match(corpo("_repItens"), /store\.get\(REP_ITENS_KEY, false\) === true/);
    assert.match(corpo("_setRepItens"), /store\.set\(REP_ITENS_KEY, !!on\)/);
  });
  it("a parte da tela e o PDF dizem itens=1 ou itens=0", () => {
    assert.match(corpo("_repQuery"), /q\.set\("itens", this\._repItens\(\) \? "1" : "0"\)/);
  });
  it("a chave fica entre a lista e o Baixar PDF, com o ícone e o nome", () => {
    const r = corpo("_renderReport");
    const i = r.indexOf("</select>"), j = r.indexOf('class="btn outline rep-sw"'), k = r.indexOf("Baixar PDF</");
    assert.ok(i > 0 && j > i && k > j, "a lista, o Mostrar itens e o Baixar PDF");
    assert.match(r, /<span class="rep-sw-l">\$\{icon\("list"\)\}<span>Mostrar itens<\/span><\/span>/);
    assert.match(r, /role="switch" \.checked=\$\{this\._repItens\(\)\} @change=\$\{\(e\) => this\._setRepItens\(e\.target\.checked\)\} aria-label="Mostrar itens"/);
  });
  it("o CSS: o nome à esquerda e a chave à direita; a lista e a chave lado a lado, e o Baixar PDF fora, à direita", () => {
    assert.match(css, /\.rep-tools \.btn\.rep-sw \{ justify-content: space-between;/);
    assert.match(css, /\.rep-tools \.select \{ min-width: 0; width: 100%; \}/);
    assert.match(css, /\.rep-fil \{ display: grid; grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);/);
    assert.ok(css.includes("@media (min-width: 1000px) { .rep-tools > .btn { justify-self: end; width: 280px; } }"), "o Baixar PDF com 280 px, à direita");
  });
  // 2.150.0 (o dono: "veja o relatório do correria os campos se expandem na largura… faz igual do correria que ficou top")
  // 2.177.1 (o dono: "cade opção de retrair? só dos filtros no caso dos relatórios"; "e o baixar pdf deve estar fora do retrair")
  it("2.177.1: as escolhas no Filtros, que fecha pelo título, e o Baixar PDF fora do cartão", () => {
    const r = corpo("_renderReport").replace(/\s+/g, " ");
    assert.match(app, /const REP_FILTROS_KEY = "resolvia-relatorio-filtros-fechado";/);
    assert.match(r, /const shut = altoFechado\(store\.get\(REP_FILTROS_KEY\)\);/);
    assert.match(r, /<div class="rep-tools"> <div class="panel alto-lista"> <button type="button" class="filters-label" id="rep-filtros" tabindex="-1" aria-expanded=\$\{shut \? "false" : "true"\}/);
    const cartao = r.slice(r.indexOf('<div class="panel alto-lista">'), r.indexOf("${naoAbriu"));
    assert.ok(cartao.includes("Listas do relatório") && cartao.includes("Mostrar itens") && !cartao.includes("Baixar PDF"), "a lista e o Mostrar itens dentro; o Baixar PDF fora");
    assert.doesNotMatch(css, /\.rep-tools \{[^}]*max-width/, "sem o limite da largura");
  });
});
