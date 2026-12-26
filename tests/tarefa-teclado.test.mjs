// ResolvIA 2.174.0 (a revisão da primeira versão): a tarefa abre pelo teclado. Antes, o Tab e as setas só chegavam ao círculo de
// resolver, e o nome, que abre a tarefa com o toque, ficava fora do teclado e do leitor de tela. No Selecionar, a linha
// inteira é a marca. E o Filtros fechado diz também de quem são as tarefas.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { render, controls } from "./_lit.mjs";

const { html, nothing } = await import("../frontend/vendor/lit-all.min.js");
const { F, has, dueInfo, colorVars, splitLinks, fold } = await import("../frontend/src/util.js");
const { stripMark } = await import("../frontend/src/points.js");

const ler = (f) => readFileSync(new URL(`../frontend/src/${f}`, import.meta.url), "utf8").replace(/\r\n/g, "\n");
const src = ler("resolvia-panel.js");
const css = ler("styles.js");
/** Um método da classe do app, para rodar com um this de mentira. */
const metodo = (nome, usa = {}) => {
  const i = src.indexOf(`\n  ${nome}(`);
  assert.ok(i > 0, nome);
  return new Function(...Object.keys(usa), `return function ${src.slice(i + 3, src.indexOf("\n  }\n", i) + 4)}`)(...Object.values(usa));
};
const usa = {
  html, nothing, F, has, dueInfo, colorVars, splitLinks, stripMark,
  icon: () => "",
  rotulo: () => "",
  isDone: (i) => i.status === "completed",
  keyOf: (i) => i.uid || i.summary,
};
const CASA = { id: "todo.casa", name: "Casa", features: F.UPDATE };

/** A tela com uma tarefa, guardando o que cada gesto fez. */
function tela() {
  const nada = () => "";
  return {
    feito: [],
    _dueOn: () => true,
    _ruleFor: () => null,
    _roomIdOf: nada, _equipIdOf: nada, _externalOf: nada, _photosOf: () => [], _passosOf: () => [],
    _renderExternalTag: nada, _renderRoomTag: nada, _renderEquipTag: nada, _renderPhotoTag: nada, _renderPassosTag: nada, _renderPointsTag: nada,
    _renderText: (s) => s,
    _abreTarefa(l, i) { this.feito.push(`abre ${i.summary}`); },
    _toggle(l, i) { this.feito.push(`resolve ${i.summary}`); },
    _toggleSel(i) { this.feito.push(`marca ${i.summary}`); },
    _showToast(t) { this.feito.push(t); },
    _tecla: metodo("_tecla"),
    _renderItem: metodo("_renderItem", usa),
  };
}
/** Uma tecla no próprio elemento (ou num filho dele, com o alvo dado). */
function tecla(c, key, alvo) {
  const ev = { key, parou: 0, preventDefault() { ev.parou++; }, stopPropagation() {} };
  ev.currentTarget = ev.target = {};
  if (alvo) ev.target = alvo;
  c.on.keydown(ev);
  return ev.parou > 0;
}
const doNome = (view) => controls(view).find((c) => /class="it-text"/.test(c.attrs));

describe("a tarefa abre pelo teclado", () => {
  it("o nome é um botão: o Enter e o Espaço abrem; as outras teclas, não; o toque na linha abre uma vez só", () => {
    const t = tela();
    const view = t._renderItem(CASA, { summary: "Trocar o filtro" });
    const nome = doNome(view);
    assert.match(nome.attrs, /data-abre/);
    assert.match(nome.attrs, /role="button"/);
    assert.match(nome.attrs, /tabindex="0"/);
    assert.match(nome.attrs, /aria-label=""/, "o nome do botão é o texto dele");
    assert.equal(tecla(nome, "Enter"), true);
    assert.equal(tecla(nome, " "), true);
    assert.equal(tecla(nome, "a"), false);
    assert.deepEqual(t.feito, ["abre Trocar o filtro", "abre Trocar o filtro"]);
    assert.equal(nome.on.click, undefined, "o clique no nome sobe para a linha");
    controls(view).find((c) => /class="it-body"/.test(c.attrs)).on.click();
    assert.equal(t.feito.length, 3);
    assert.match(render(view).html, /class="item "[^>]*data-resultado/, "uma linha da lista, para as setas");
  });

  it("com um link no nome, um grupo que diz «Abrir…»; o Enter em cima do link é do link", () => {
    const t = tela();
    const nome = doNome(t._renderItem(CASA, { summary: "Ver https://exemplo.com/filtro" }));
    assert.match(nome.attrs, /role="group"/);
    assert.match(nome.attrs, /aria-label="Abrir Ver https:\/\/exemplo\.com\/filtro"/);
    assert.equal(tecla(nome, "Enter", { localName: "a" }), false);
    assert.deepEqual(t.feito, []);
    tecla(nome, "Enter");
    assert.equal(t.feito.length, 1);
  });

  it("numa lista que não deixa mudar, o nome é só o nome", () => {
    const t = tela();
    const view = t._renderItem({ ...CASA, features: 0 }, { summary: "Só para ver" });
    const nome = doNome(view);
    assert.doesNotMatch(nome.attrs, /data-abre|role="button"|tabindex="0"/);
    assert.equal(tecla(nome, "Enter"), false);
    controls(view).find((c) => /class="it-body"/.test(c.attrs)).on.click();
    assert.deepEqual(t.feito, []);
  });

  it("no Selecionar, a linha inteira é a marca: o toque, o Enter e o Espaço; a presa diz o porquê", () => {
    const t = tela();
    const linha = (opts) => controls(t._renderItem(CASA, { summary: "Pão" }, { selecting: true, ...opts })).find((c) => /class="item selecting/.test(c.attrs));
    const solta = linha({ selected: false });
    assert.match(solta.attrs, /role="checkbox" tabindex="0" aria-checked="false" aria-disabled="false" aria-label="Selecionar Pão"/);
    solta.on.click();
    assert.equal(tecla(solta, " "), true);
    assert.match(linha({ selected: true }).attrs, /aria-checked="true"/);
    const presa = linha({ locked: "Esta lista não deixa mudar." });
    assert.match(presa.attrs, /aria-disabled="true"/);
    tecla(presa, "Enter");
    assert.deepEqual(t.feito, ["marca Pão", "marca Pão", "Esta lista não deixa mudar."]);
    let outra = 0;
    linha({ onToggle: () => outra++ }).on.click();
    assert.equal(outra, 1);
  });

  it("o contorno do foco: por dentro na linha do Selecionar, solto em volta do nome", () => {
    assert.match(css, /\.item\.selecting:focus-visible,\n\s*\.grp-h:focus-visible \{\n\s*outline-offset: -2px;/);
    assert.match(css, /\.it-text:focus-visible \{\n\s*outline-offset: 4px;/);
  });
});

describe("as listas que as setas percorrem a partir da busca (data-resultados)", () => {
  it("Tarefas, Catálogo, uma lista e os resolvidos dela, Mais › Listas e Repetição", () => {
    for (const s of ['class="side-lists" data-resultados', '<div class="grp-cols" data-resultados>', 'class="panel items" data-resultados', 'class="panel items search-list list-grp" data-resultados', 'id="listas-ativas" data-resultados', 'id="listas-inativas" data-inicio-fechado data-resultados', "html`<div data-resultados>${this._rules.map("])
      assert.ok(src.includes(s), s);
    assert.equal(src.split('data-abre style="text-align:left"').length - 1, 2, "em Listas e na Repetição, a linha abre pelo nome, não pelo botão do fim");
  });
});

describe("o Filtros fechado", () => {
  const com = (extra = {}) => ({
    hass: { user: { name: "Beto Souza" } },
    _searchPeople: () => ["Ana", "Beto"],
    _searchWhoNow: metodo("_searchWhoNow", { fold }),
    _filtrosVal: metodo("_filtrosVal"),
    _extOn: () => true, _roomsOn: () => true, _equipsOn: () => true,
    ...extra,
  });
  it("diz de quem são as tarefas, antes do resto; com Todos, só o resto", () => {
    assert.equal(com()._filtrosVal(false), "Beto", "sem escolher, quem usa o app");
    assert.equal(com({ _searchDone: true, _searchExt: true })._filtrosVal(false), "Beto, Concluídos, Serviços externos");
    assert.equal(com({ _searchWho: "Ana", _searchDone: true })._filtrosVal(true), "Ana", "no Selecionar, os concluídos não entram");
    assert.equal(com({ _searchWho: "" })._filtrosVal(false), "");
    assert.equal(com({ _searchWho: "", _rooms: { encontrado: true }, _searchRooms: true, _searchEquips: true })._filtrosVal(false), "Cômodos, Equipamentos");
  });

  it("o cartão tem o respiro dos outros (o do .panel), sem um só dele", () => {
    for (const [, regra] of css.matchAll(/\.panel\.alto-lista \{([^}]*)\}/g)) assert.doesNotMatch(regra, /padding|margin-top|margin:/);
    assert.match(css, /\.panel\.alto-lista > \.incluir > :last-child \{[^}]*margin-bottom: 0;/);
  });
});