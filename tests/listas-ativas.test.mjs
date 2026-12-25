// ResolvIA 2.153.0 (o dono, em Mais › Listas: "opção de abrir/fechar tudo aqui"; "a parte Inativas deve ser um card
// separado embaixo. E dai o abrir fechar deve vale para todos... Acredito que serão cards de nome 'Ativos' e outro
// 'Inativos'"; com o print de Minhas listas: "faltou as linhas divisoras aqui igual os outros padroes"). Listas inventadas.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../frontend/src/resolvia-panel.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
const css = readFileSync(new URL("../frontend/src/styles.js", import.meta.url), "utf8").replace(/\s+/g, " ");

/** O _applyFolds do painel, com o foldKeyOf do módulo. */
const corpo = src.slice(src.indexOf("{", src.indexOf("  _applyFolds() {")) + 1, src.indexOf("\n  }\n", src.indexOf("  _applyFolds() {")));
const applyFolds = new Function("foldKeyOf", corpo);
// o foldKeyOf do módulo (o painel não abre no Node: as fontes)
const fk = src.slice(src.indexOf("export const foldKeyOf = "), src.indexOf("\n};\n", src.indexOf("export const foldKeyOf = ")) + 3);
const foldKeyOf = new Function(`${fk.replace("export const ", "const ")}; return foldKeyOf;`)();

/** Um cartão de mentira, com o id, o título e as classes. */
function cartao(id, { inicio = false, buscando = false, sobre = false } = {}) {
  const cls = new Set(buscando ? ["buscando"] : []);
  const attrs = {};
  const head = { setAttribute: (k, v) => (attrs[k] = v), attrs };
  const card = {
    id,
    dataset: {},
    head,
    classList: { add: (c) => cls.add(c), toggle: (c, on) => (on ? cls.add(c) : cls.delete(c)), contains: (c) => cls.has(c), cls },
    hasAttribute: (n) => n === "data-inicio-fechado" && inicio,
    querySelector: () => null,
    closest: (s) => (sobre && s === ".about" ? {} : null),
  };
  head.parentElement = card;
  return card;
}
const rodar = (cards, fechadas) => applyFolds.call({ renderRoot: { querySelectorAll: () => cards.map((c) => c.head) }, _closedCards: () => new Set(fechadas) }, foldKeyOf);

describe("2.153.0: Mais › Listas, os cartões Ativas e Inativas", () => {
  it("o Inativas começa fechado; guardado, abre; procurando, fica aberto; o Ativas, como os outros cartões", () => {
    const at = cartao("listas-ativas");
    const ina = cartao("listas-inativas", { inicio: true });
    rodar([at, ina], []);
    assert.deepEqual([at.classList.contains("fechada"), ina.classList.contains("fechada")], [false, true]);
    assert.equal(ina.head.attrs["aria-expanded"], "false");
    rodar([at, ina], ["listas-ativas", "listas-inativas"]);
    assert.deepEqual([at.classList.contains("fechada"), ina.classList.contains("fechada")], [true, false], "a chave guardada troca o de início");
    const achou = cartao("listas-inativas", { inicio: true, buscando: true });
    rodar([achou], []);
    assert.equal(achou.classList.contains("fechada"), false, "procurando: aberto, para ver o que casou");
    rodar([cartao("")], []);
  });

  it("2.177.1: os cartões do Sobre dobram como os outros, e o fechado guardado vale", () => {
    const sobre = cartao("Por que CorrerIA?", { sobre: true });
    const outro = cartao("falar");
    rodar([sobre, outro], ["Por que CorrerIA?"]);
    assert.deepEqual([sobre.classList.contains("dobra"), sobre.classList.contains("fechada"), sobre.head.attrs["aria-expanded"]], [true, true, "false"]);
    assert.deepEqual([outro.classList.contains("dobra"), outro.head.attrs["aria-expanded"]], [true, "true"]);
  });

  it("dois cartões com o título e quantas; o Inativas só com alguma desligada; o Abrir tudo ao lado do Procurar", () => {
    const fn = src.slice(src.indexOf("  _renderListsTab() {"), src.indexOf("  _renderRulesPanels() {"));
    assert.match(fn, /<section class="panel lists-panel" id="listas-ativas" data-resultados>\s*\$\{cab\("list-checks", "Ativas", on\.length\)\}/);
    assert.match(fn, /off\.length\s*\? html`<section class="panel lists-panel inativas \$\{buscando \? "buscando" : ""\}" id="listas-inativas" data-inicio-fechado data-resultados>\$\{cab\("eye-off", "Inativas", off\.length\)\}/);
    assert.match(fn, /this\._dobrarTudo\("\.lists-panel > \.mais-head", this\._L\.length < 2\)/);
    assert.match(fn, /this\._buscaCampo\("listas", "Procurar lista", !on\.length && !off\.length, dobrar\)/);
    assert.doesNotMatch(src, /offFold|_renderFold|inact-head/, "saiu a linha Inativas (n)");
  });
});

describe("2.153.0: Minhas listas em duas colunas, com as linhas", () => {
  it("a deitada entre uma linha e outra, a em pé no meio e, na última sozinha, a de cima até o fim", () => {
    assert.match(css, /\.panel\.grp > \.list-card \{ border-top: 1px solid var\(--rv-line\); border-bottom: 0; \}/);
    assert.match(css, /\.panel\.grp > \.list-card:nth-child\(-n \+ 2 of \.list-card\) \{ border-top: 0; \}/);
    assert.match(css, /\.panel\.grp > \.list-card:nth-child\(odd of \.list-card\) \{ padding-right: 14px; box-shadow: inset -1px 0 0 var\(--rv-line\); \}/);
    assert.match(css, /\.panel\.grp > \.list-card:nth-child\(odd of \.list-card\):nth-last-child\(1 of \.list-card\):not\(:nth-child\(1 of \.list-card\)\)::after \{ content: "";/);
    assert.match(css, /\.panel\.grp > \.list-card \{ position: relative; \}/);
    assert.doesNotMatch(css, /\.panel\.grp > \.list-card, \.panel\.grp > \.list-card:nth-child\(odd of \.list-card\) \{ border-top: 0; box-shadow: none; \}/, "saiu o sem linhas da 2.121.0");
  });
});
