// 2.155.0 (o dono: "nos relatórios pdf não tem os icones, igual da tela mesmo, pq? isso vale para todos os apps"): no PDF
// do Relatório de pendências, cada número do resumo, cada gráfico e cada lista com o ícone num quadrado, como na tela: na
// cor do app, o de Atrasadas em vermelho, com o fundo da cor clarinha.
import test from "node:test";
import assert from "node:assert/strict";
import { pendencias, reportPdf, mixWhite } from "../resolvia/rootfs/app/lib/report.js";
import { rgb } from "../resolvia/rootfs/app/lib/pdf.js";

const ICONES = /cm ([\d. ]+) RG \1 rg 2\.20 w 1 J 1 j/g;
const NOW = new Date(2026, 10, 7, 17, 0).getTime();
const LISTS = [{ id: "todo.casa", name: "Casa", owner: "Ana", hidden: false, due: true }, { id: "todo.mercado", name: "Mercado", owner: "", hidden: false, due: false }];
const ITEMS = new Map([
  ["todo.casa", [{ uid: "a", summary: "Trocar filtro", status: "needs_action", due: "2026-11-04" }, { uid: "c", summary: "Lavar carro", status: "needs_action" }]],
  ["todo.mercado", [{ uid: "f", summary: "Leite", status: "needs_action" }]],
]);
const cores = (pdf) => [...pdf.toString("latin1").matchAll(ICONES)].map((m) => m[1]);

test("2.155.0: os ícones do resumo, dos gráficos e de cada lista, na cor do app", () => {
  const rep = pendencias({ lists: LISTS, items: ITEMS, now: NOW });
  const c = cores(reportPdf(rep, { cor: "#ff5a4f" }));
  assert.equal(c.length, 8, "4 números, 2 gráficos e as 2 listas");
  assert.equal(c.filter((x) => x === rgb("#ff5a4f")).length, 7, "na cor do app");
  assert.equal(c.filter((x) => x !== rgb("#ff5a4f")).length, 1, "o de Atrasadas em vermelho");
  const s = reportPdf(rep, { cor: "#ff5a4f" }).toString("latin1");
  assert.ok(s.includes(`${rgb(mixWhite("#ff5a4f", 0.16))} rg`), "o fundo do quadrado, a cor clarinha");
  assert.equal(cores(reportPdf(rep, { cor: "#ff5a4f", itens: false })).length, 6, "sem os itens, sem as listas");
});

test("2.155.0: a cor clarinha", () => {
  assert.equal(mixWhite("#000000", 0.16), "#d6d6d6");
  assert.equal(mixWhite("#ffffff", 0.5), "#ffffff");
});
