// ResolvIA 2.149.0 (o dono, com o print de Mais › Listas no computador: "lá em cima chamar só de adicionar, e dai aqui tirar
// o nova lista, quando estou focado aqui, o adicionar lá de cima deve adicionar categoria"): o botão do alto diz só
// «Adicionar» e faz o mesmo que o + da barra (o _addHere: em Mais › Listas, uma lista nova); com o servidor do app, a
// janela Nova lista daqui (o Nome e a Cor); o Nova lista no fim só sem nenhuma lista. Listas inventadas.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

const src = readFileSync(new URL("../frontend/src/resolvia-panel.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");

/** Um método do painel, para rodar com um this de mentira. */
function metodo(assinatura) {
  const i = src.indexOf(`  ${assinatura} {`);
  assert.ok(i > 0, assinatura);
  const corpo = src.slice(src.indexOf("{", i) + 1, src.indexOf("\n  }\n", i));
  const args = assinatura.slice(assinatura.indexOf("(") + 1, assinatura.lastIndexOf(")"));
  return new Function(...args.split(",").map((a) => a.trim()).filter(Boolean), corpo);
}

describe("2.149.0: Mais › Listas, o Adicionar do alto cria a lista", () => {
  const addHere = metodo("_addHere(view)");
  const newList = metodo("_newList()");
  const addLista = metodo("_addLista(view)");
  const falso = (admin = true, remoto = true) => {
    const feito = [];
    return {
      feito,
      _L: [{ id: "todo.compras" }], // 2.175.0: sem nenhuma lista, toda tela cria a primeira (telas-2175.test.mjs)
      _addLista(view) { return addLista.call(this, view); },
      _prefsRemote: remoto,
      _canNewList: () => admin,
      _openNovaLista: () => feito.push("janela"),
      _openInHA: (p) => feito.push(p),
      _openAdd: (id) => feito.push(["item", id]),
      _newList() { return newList.call(this); },
    };
  };

  it("em Listas, o Adicionar abre a Nova lista do app; sem o servidor do app, a do Home Assistant", () => {
    let t = falso();
    addHere.call(t, { name: "listas" });
    assert.deepEqual(t.feito, ["janela"]);
    t = falso(true, false);
    addHere.call(t, { name: "listas" });
    assert.deepEqual(t.feito, ["/config/integrations/dashboard/add?domain=local_todo"]);
  });

  it("quem não administra, e as outras telas, adicionam um item (numa lista, nela)", () => {
    let t = falso(false);
    addHere.call(t, { name: "listas" });
    assert.deepEqual(t.feito, [["item", null]]);
    t = falso();
    addHere.call(t, { name: "list", id: "todo.compras" });
    addHere.call(t, { name: "home" });
    assert.deepEqual(t.feito, [["item", "todo.compras"], ["item", null]]);
  });

  it("o botão do alto diz só Adicionar e chama o _addHere; o Nova lista no fim só sem nenhuma lista", () => {
    const i = src.indexOf("  _renderTopActs() {");
    const top = src.slice(i, src.indexOf("\n  }\n", i));
    assert.match(top, /<button class="btn nova sm" aria-label=\$\{this\._addRotulo\(this\._view\(\)\)\} title=\$\{this\._addNome\(this\._view\(\)\)\} @click=\$\{\(\) => this\._addHere\(this\._view\(\)\)\}>\$\{icon\("plus"\)\}Adicionar<\/button>/);
    assert.doesNotMatch(top, /Adicionar item|Nova lista/);
    assert.match(src, /\$\{this\._L\.length \? nothing : this\._renderNewList\(\)\}/);
    assert.match(src, /<button class="tab fab" @click=\$\{\(\) => this\._addHere\(view\)\} aria-label=\$\{this\._addRotulo\(view\)\} title=\$\{this\._addNome\(view\)\}>/);
  });

  it("2.163.4 (o dono: «… deve sempre se chamar Adicionar»): o nome do botão começa por Adicionar e o title diz o que ele cria", () => {
    const addNome = metodo("_addNome(view)");
    const addRotulo = metodo("_addRotulo(view)");
    const t = (admin) => { const o = { ...falso(admin), _addNome: (v) => addNome.call(o, v) }; return o; };
    assert.equal(addNome.call(t(true), { name: "listas" }), "Nova lista");
    assert.equal(addRotulo.call(t(true), { name: "listas" }), "Adicionar: nova lista");
    assert.equal(addRotulo.call(t(false), { name: "listas" }), "Adicionar: novo item");
    assert.equal(addRotulo.call(t(true), { name: "list", id: "todo.compras" }), "Adicionar: novo item");
    assert.equal(addNome.call(t(true), { name: "home" }), "Novo item");
  });
});
