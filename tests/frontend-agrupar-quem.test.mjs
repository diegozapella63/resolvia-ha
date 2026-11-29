// 2.115.0 (o dono: "no resolvia TER OPÇÃO DE AGRUPAR por de quem é, igual os outros apps"; "alguns casos estão ficando sem
// a linha de separação do meio"): o Agrupar por de Minhas listas e o De quem é do Buscar (util.js: listasGrupos,
// gruposDeQuem) e a linha em pé entre as duas colunas (styles.js).
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { listasGrupos, gruposDeQuem } from "../frontend/src/util.js";

const L = (id, over = {}) => ({ id: `todo.${id}`, name: id, pending: 0, ...over });
const names = (gs) => gs.map((g) => `${g.name}: ${g.lists.map((l) => l.name).join(", ")}${g.off.length ? ` (+${g.off.map((l) => l.name).join(", ")})` : ""}`);

describe("Minhas listas › Agrupar por", () => {
  const lists = [
    L("mercado", { pending: 9, group: "Alexa" }),
    L("coisas-beto", { pending: 4, owner: "Beto" }),
    L("casa", { pending: 2 }),
    L("coisas-ana", { pending: 1, owner: "Ana Souza", group: "Alexa" }),
    L("mais-ana", { pending: 0, owner: " ana souza " }),
  ];
  it("De quem é: cada pessoa de A a Z (o mesmo nome sem acento e maiúscula junto), depois De todos", () => {
    const gs = listasGrupos(lists, [], "quem");
    assert.deepEqual(names(gs), ["Ana Souza: coisas-ana, mais-ana", "Beto: coisas-beto", "De todos: mercado, casa"]);
    assert.deepEqual(gs.map((g) => g.icon), ["user-round", "user-round", "users"]);
    assert.deepEqual(gs.map((g) => g.key), ["ana souza", "beto", ""]);
  });
  it("Dispositivo: o de mais pendentes primeiro, as listas locais por último", () => {
    const gs = listasGrupos(lists, [], "dispositivo");
    assert.deepEqual(names(gs), ["Alexa: mercado, coisas-ana", "Listas locais: coisas-beto, casa, mais-ana"]);
    assert.deepEqual(gs.map((g) => g.icon), ["layout-list", "list-checks"]);
    assert.deepEqual(names(listasGrupos([L("a"), L("b")], [], "dispositivo")), ["Listas: a, b"], "sem dispositivo nenhum: um cartão, Listas");
  });
  it("Nenhum: um cartão só, Listas", () => {
    assert.deepEqual(names(listasGrupos(lists, [], "nenhum")), ["Listas: mercado, coisas-beto, casa, coisas-ana, mais-ana"]);
  });
  it("as inativas no cartão do grupo delas; sem o cartão, no último; sem lista nenhuma ativa, um cartão só com elas", () => {
    const off = [L("velha-beto", { owner: "Beto", hidden: true }), L("velha-caio", { owner: "Caio", hidden: true }), L("velha", { hidden: true })];
    assert.deepEqual(names(listasGrupos(lists, off, "quem")), ["Ana Souza: coisas-ana, mais-ana", "Beto: coisas-beto (+velha-beto)", "De todos: mercado, casa (+velha-caio, velha)"]);
    assert.deepEqual(names(listasGrupos(lists, off, "nenhum")), ["Listas: mercado, coisas-beto, casa, coisas-ana, mais-ana (+velha-beto, velha-caio, velha)"]);
    assert.deepEqual(names(listasGrupos([], off, "quem")), ["Listas:  (+velha-beto, velha-caio, velha)"]);
    assert.deepEqual(listasGrupos([], [], "nenhum"), []);
  });
});

describe("Buscar › Agrupar por › De quem é", () => {
  it("os itens achados pela pessoa da lista, de A a Z, depois De todos", () => {
    const a = L("a", { owner: "Beto" });
    const b = L("b");
    const c = L("c", { owner: "Ana" });
    const d = L("d", { owner: "beto" });
    const gs = gruposDeQuem([
      { l: a, hits: [{ summary: "x" }] },
      { l: b, hits: [{ summary: "y" }, { summary: "z" }] },
      { l: c, hits: [{ summary: "w" }] },
      { l: d, hits: [{ summary: "v" }] },
    ]);
    assert.deepEqual(gs.map((g) => [g.id, g.name, g.icon, g.rows.map((r) => `${r.l.name}/${r.i.summary}`).join(" ")]), [
      ["quem:ana", "Ana", "user-round", "c/w"],
      ["quem:beto", "Beto", "user-round", "a/x d/v"],
      ["quem:", "De todos", "users", "b/y b/z"],
    ]);
    assert.deepEqual(gruposDeQuem([]), []);
  });
});

describe("a linha em pé entre as duas colunas (computador)", () => {
  const css = readFileSync(new URL("../frontend/src/styles.js", import.meta.url), "utf8");
  it("vai no item da esquerda, para a última linha com um só também ter", () => {
    assert.match(css, /\.panel\.grp > \.list-card:nth-child\(odd of \.list-card\) \{\s*padding-right: 14px;\s*box-shadow: inset -1px 0 0 var\(--rv-line\);/);
    assert.doesNotMatch(css, /box-shadow: inset 1px 0 0 var\(--rv-line\)/, "não no da direita");
    assert.match(css, /\.panel\.grp > \.list-card:nth-child\(1 of \.list-card\):nth-last-child\(1 of \.list-card\) \{\s*box-shadow: none;/, "uma lista sozinha, sem a linha");
  });
});
