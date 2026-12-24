// Mais › Relatório (2.45.0): the open tasks of the marked lists (or of the chosen one), with their
// deadlines and what is on, and the page with a header (the app, the report, when, which lists).
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { pendencias, reportHtml, dueText, reportPdf, pdfName, graficos, listLooks, BAIXAR } from "../resolvia/rootfs/app/lib/report.js";
import { Pdf, winAnsi, textWidth, wrap, rgb, glyphChar, isGlyph } from "../resolvia/rootfs/app/lib/pdf.js";
import { tendencias, curto } from "../resolvia/rootfs/app/lib/tendencias.js";
import { ymd, DIA } from "../resolvia/rootfs/app/lib/historico.js";
import { colorById } from "../frontend/src/util.js";

const NOW = new Date(2026, 10, 7, 17, 0).getTime();
const LISTS = [
  { id: "todo.casa", name: "Casa", owner: "Ana", hidden: false, due: true },
  { id: "todo.mercado", name: "Mercado", owner: "", hidden: false, due: false },
  { id: "todo.velha", name: "Velha", owner: "", hidden: true, due: true },
];
const ITEMS = new Map([
  ["todo.casa", [
    { uid: "a", summary: "Trocar filtro", status: "needs_action", due: "2026-11-04" },
    { uid: "b", summary: "Pagar <luz>", status: "needs_action", due: "2026-11-07" },
    { uid: "c", summary: "Lavar carro", status: "needs_action" },
    { uid: "d", summary: "Feito já", status: "completed", due: "2026-11-01" },
    { uid: "e", summary: "Dentista", status: "needs_action", due: "2026-11-09T14:30:00-03:00" },
  ]],
  ["todo.mercado", [{ uid: "m", summary: "Leite", status: "needs_action", due: "2026-11-01" }]],
  ["todo.velha", [{ uid: "v", summary: "Antiga", status: "needs_action" }]],
]);

describe("Relatório", () => {
  it("dueText: late, today, tomorrow, a day; with the time", () => {
    assert.deepEqual(dueText("2026-11-04", NOW), { text: "Atrasado há 3 dias", late: true, days: -3 });
    assert.equal(dueText("2026-11-06", NOW).text, "Atrasado desde ontem");
    assert.deepEqual(dueText("2026-11-07", NOW), { text: "Hoje", late: false, days: 0 });
    assert.equal(dueText("2026-11-08", NOW).text, "Amanhã");
    assert.equal(dueText("2026-11-14", NOW).text, "sáb, 14 nov");
    assert.equal(dueText("2026-11-07T09:00:00", NOW).text, "Atrasado (hoje às 09:00)");
    // 2.175.0 (RE-T29): as ferramentas do CorrerIA falam de tarefa, e o texto delas não muda
    assert.deepEqual(["2026-11-04", "2026-11-06", "2026-11-07T09:00:00", "2026-11-08"].map((x) => dueText(x, NOW, true).text), ["Atrasada há 3 dias", "Atrasada desde ontem", "Atrasada (hoje às 09:00)", "Amanhã"]);
  });
  it("all the marked lists: open tasks, late first, without a deadline last; the counts", () => {
    const rep = pendencias({ lists: LISTS, items: ITEMS, now: NOW });
    assert.deepEqual(rep.sections.map((s) => s.name), ["Casa", "Mercado"], "not the hidden one");
    assert.deepEqual(rep.sections[0].rows.map((r) => r.title), ["Trocar filtro", "Pagar <luz>", "Dentista", "Lavar carro"]);
    assert.equal(rep.sections[1].rows[0].due, null, "a list whose dates are not deadlines: none");
    assert.deepEqual([rep.total, rep.late, rep.today, rep.undated], [5, 1, 1, 2]);
    assert.equal(rep.sections[0].late, 1);
  });
  it("the chosen list; a hidden or unknown one: all the marked", () => {
    assert.deepEqual(pendencias({ lists: LISTS, items: ITEMS, pick: "todo.casa", now: NOW }).sections.map((s) => s.name), ["Casa"]);
    for (const pick of ["todo.velha", "todo.nada"]) {
      const rep = pendencias({ lists: LISTS, items: ITEMS, pick, now: NOW });
      assert.deepEqual([rep.pick, rep.sections.length], ["", 2], pick);
    }
  });
  it("what is on: repeat, points, rooms, equipment, serviço externo", () => {
    const extra = (l, i) => (i.uid === "a" ? { repeat: 30, points: 10, rooms: ["Cozinha"], equips: ["Geladeira"], external: "Encanador" } : {});
    const r = pendencias({ lists: LISTS, items: ITEMS, now: NOW, extra }).sections[0].rows[0];
    assert.deepEqual([r.tags, r.points], [["repete todo mês", "serviço externo: Encanador", "Cozinha", "Geladeira"], 10]);
  });
  it("revisão: a fixed repetition comes in words (it has no days): «repete toda segunda»", () => {
    const extra = (l, i) => (i.uid === "a" ? { repeat: "toda segunda" } : i.uid === "b" ? { repeat: "todo dia 5" } : {});
    const rows = pendencias({ lists: LISTS, items: ITEMS, now: NOW, extra }).sections[0].rows;
    assert.deepEqual(rows.filter((r) => r.tags.length).map((r) => [r.title, r.tags]), [["Trocar filtro", ["repete toda segunda"]], ["Pagar <luz>", ["repete todo dia 5"]]]);
  });
  it("the page: a header with the app, the report, when and which lists; the choice of list; escaped", () => {
    const html = reportHtml(pendencias({ lists: LISTS, items: ITEMS, now: NOW }), { tema: "escuro", cor: "#ff5a4f" });
    assert.match(html, /<html lang="pt-BR" data-theme="dark">/);
    assert.match(html, /<span class="wm">Resolv<b>IA<\/b><\/span> · listas de tarefas<\/div>/, "the app and what it is, nothing repeated (2.47: no name of the house)");
    assert.match(html, /<h1>Relatório<\/h1><p>O que falta fazer nas 2 listas marcadas · 07\/11\/2026 às 17:00<\/p>/);
    assert.match(html, /<option value="" selected>Todas as listas marcadas<\/option><option value="todo.casa">Casa<\/option>/);
    assert.doesNotMatch(html, /todo\.velha|Velha/, "a hidden list is not offered");
    assert.match(html, /Pagar &lt;luz&gt;/);
    assert.match(html, /de Ana · 4 pendentes · 1 atrasado/);
    assert.match(html, /<a class="pdf" href="relatorio.pdf\?cor=%23ff5a4f" download="pendencias-2026-11-07.pdf" onclick="[^"]+"><svg class="i"[^>]*>.*?<\/svg><span>Baixar PDF<\/span><\/a>/, "a PDF to download: the app Home Assistant doesn't print a page");
    // 2.47.1: the download goes through the top page (the app Home Assistant on Android only downloads from there)
    assert.ok(html.includes(`onclick="${BAIXAR}"`) && BAIXAR.startsWith("try{var d=window.top.document") && !BAIXAR.includes('"'));
    assert.doesNotMatch(html, /window\.print/);
    assert.match(html, /@media print\{[^}]*\} \.barra\{display:none\}/, "on paper: no buttons, always light");
    // only the box of choice in the look of the app (2.46) and the background of the Home Assistant theme (2.74)
    assert.deepEqual(html.match(/<script[^>]*>/gi), ['<script src="selectsheet.js">', '<script src="hatema.js">']);
    // 2.52: closed, the box is like the boxes of the app: its own arrow and a long name ending in "…"
    assert.match(html, /\.barra select\{[^}]*text-overflow:ellipsis;-webkit-appearance:none;appearance:none;background-image:linear-gradient\(45deg,transparent 50%,var\(--mut\) 50%\)/);
    // 2.47: the charts of Mais › Gráficos, then the lists; at the end the mark of CorrerIA Code (as in Mais › Sobre)
    assert.match(html, /<div class="graficos"><section class="g"><h3><span class="hic"><svg class="i"[^>]*><path d="M13 5h8"\/>.*?<\/svg><\/span>Por lista<\/h3>.*<section class="g"><h3><span class="hic"><svg class="i"[^>]*><path d="M16 14v2.2l1.6 1"\/>.*?<\/svg><\/span>Por prazo<\/h3>/s);
    assert.ok(html.indexOf('class="graficos"') < html.indexOf("<section><h2>"), "the charts before the lists");
    // 2.66: every section with its icon (the lists in their color), and Voltar and Baixar PDF with theirs
    assert.match(html, /<section><h2><span><span class="hic"><svg class="i"[^>]*>.*?<\/svg><\/span>Casa<\/span>/i);
    assert.match(html, /return false\}"><svg class="i"[^>]*><path d="m15 18-6-6 6-6"\/><\/svg><span>Voltar<\/span><\/a>/);
    assert.ok(BAIXAR.includes("this.querySelector('span')||this"), "Baixando… in the place of the words, the icon stays");
    assert.match(html, /<footer class="marca"><span class="raio" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M13 2L3 14L12 14L11 22L21 10L12 10Z"\/><\/svg><\/span><span><b class="nome">Correr<i>IA<\/i> Code<\/b><small>desenvolvimento de softwares<\/small><\/span><\/footer>/);
    assert.doesNotMatch(html, /relatório gerado em/, "the time only in the header");
    assert.ok(html.trimEnd().endsWith("</footer>\n</main></body></html>"), "the mark is the last thing");
  });
  it("one list chosen: says which; a bad color: the default", () => {
    const html = reportHtml(pendencias({ lists: LISTS, items: ITEMS, pick: "todo.mercado", now: NOW }), { cor: "red;}" });
    assert.match(html, /O que falta fazer na lista Mercado/);
    assert.match(html, /--a:#ff8a65/);
    assert.match(html, /<option value="todo.mercado" selected>/);
    assert.match(html, /href="relatorio.pdf\?lista=todo.mercado&amp;cor=%23ff8a65" download="pendencias-mercado-2026-11-07.pdf"/);
  });
  // 2.149.0 (o dono: "no relatório do resolvia criar opção para mostrar itens, desmarcado por padrão")
  it("2.149.0: itens: false: the header, the counts and the charts, without the part of each list; the PDF the same", () => {
    const rep = pendencias({ lists: LISTS, items: ITEMS, now: NOW });
    const sem = reportHtml(rep, { cor: "#ff5a4f", itens: false });
    assert.match(sem, /<h1>Relatório<\/h1>/);
    assert.match(sem, /<div class="resumo">/);
    assert.match(sem, /<div class="graficos">/);
    assert.doesNotMatch(sem, /<section><h2>|Trocar filtro|Pagar &lt;luz&gt;/, "no list and no task");
    assert.doesNotMatch(sem, /Nenhuma lista marcada/, "there are lists: only not shown");
    assert.match(sem, /href="relatorio.pdf\?cor=%23ff5a4f&amp;itens=0"/, "the PDF of what is on screen");
    assert.match(sem, /<footer class="marca">/);
    const parte = reportHtml(rep, { parte: true, itens: false });
    assert.doesNotMatch(parte, /<section><h2>/);
    assert.match(reportHtml(rep, {}), /<section><h2>/, "by default (an old link): with the items");
    assert.doesNotMatch(reportHtml(rep, {}), /itens=0/);
    const vazio = reportHtml(pendencias({ lists: [], items: new Map(), now: NOW }), { itens: false });
    assert.match(vazio, /Nenhuma lista marcada/, "no list marked: says so, with or without the items");
    const pdf = reportPdf(rep, { itens: false }).toString("latin1");
    assert.ok(pdf.includes("(Relat\\363rio) Tj") && pdf.includes("(Por lista) Tj") && pdf.includes("(DESENVOLVIMENTO DE SOFTWARES) Tj"));
    assert.ok(!pdf.includes("(Pagar <luz>) Tj") && !pdf.includes("(Trocar filtro) Tj") && !pdf.includes("(Atrasada h\\341 3 dias) Tj"), "no task in the PDF");
    assert.ok(reportPdf(rep).toString("latin1").includes("(Pagar <luz>) Tj"), "by default: with the items");
  });
  it("2.172.1: inside the app, the letters and the colors of the app, in the light and in the dark; a page of its own keeps its own", () => {
    const rep = pendencias({ lists: LISTS, items: ITEMS, now: NOW });
    const estilo = (o) => reportHtml(rep, { parte: true, ...o }).match(/<style>([\s\S]*?)<\/style>/)[1];
    for (const tema of [null, "claro", "escuro"]) {
      const css = estilo({ tema });
      assert.match(css, /--card:var\(--rv-surface\);--fg:var\(--rv-text\)/, String(tema));
      assert.doesNotMatch(css.replaceAll('"RV Barlow Condensed"', "").replaceAll('"RV Barlow"', ""), /Barlow/, "the page that shows it has only these letters");
      assert.ok(css.indexOf("--card:var(--rv-surface)") > css.lastIndexOf("--card:#"), "the colors of the app come last");
    }
    assert.doesNotMatch(reportHtml(rep, {}), /RV Barlow|--rv-/, "the page of the server has no app around it");
  });
  // 2.151.0 (o dono: "o mesmo vale para resumos dos relatórios, para todos os apps")
  it("2.151.0: each count of the summary with its icon, the name above and the number below", () => {
    const rep = pendencias({ lists: LISTS, items: ITEMS, now: NOW });
    const html = reportHtml(rep, { itens: false });
    const resumo = html.match(/<div class="resumo">([\s\S]*?)<\/div><\/div>/)[0];
    const tiles = [...resumo.matchAll(/<div class="[^"]*"><span class="hic"><svg class="i"[\s\S]*?<\/svg><\/span><span class="rt">([^<]+)<\/span><b>\d+<\/b>/g)].map((m) => m[1]);
    assert.ok(tiles.length >= 2 && tiles[0] === "Pendentes" && tiles.at(-1) === "Sem prazo", tiles.join());
    assert.match(html, /\.resumo div\{display:grid;grid-template-columns:30px minmax\(0,1fr\)/);
    assert.match(html, /\.resumo b\{grid-column:1\/-1/);
  });
});

describe("the PDF (2.45.1)", () => {
  it("text in WinAnsi (the accents of Portuguese), widths and lines that fit", () => {
    assert.deepEqual([...winAnsi("ação·€—x😀")], [0x61, 0xe7, 0xe3, 0x6f, 0xb7, 0x80, 0x97, 0x78], "the emoji is left out");
    assert.equal(textWidth("Olá", 10), 15.56);
    assert.equal(textWidth("Olá", 10, true) > textWidth("Olá", 10), true);
    assert.deepEqual(wrap("Estudo completo home assistant", 80, 11), ["Estudo", "completo home", "assistant"]);
    assert.ok(wrap("x".repeat(80), 50, 11).every((l) => textWidth(l, 11) <= 50), "a long word is cut");
    assert.equal(rgb("#ff8a65"), "1 0.541 0.396");
  });
  it("a valid file: the objects where the table says", () => {
    const b = new Pdf({ title: "Teste (ação)" }).text(40, 40, "Olá (1) \\ fim", { bold: true }).rect(40, 60, 100, 20, { fill: "#ff8a65", r: 6 }).build();
    const s = b.toString("latin1");
    assert.ok(s.startsWith("%PDF-1.4"));
    assert.ok(s.endsWith("%%EOF\n"));
    const at = s.indexOf("\nxref\n") + 1;
    const offs = [...s.slice(at).matchAll(/^(\d{10}) 00000 n $/gm)].map((m) => +m[1]);
    assert.ok(offs.length >= 5);
    offs.forEach((o, i) => assert.equal(s.slice(o, o + `${i + 1} 0 obj`.length), `${i + 1} 0 obj`));
    assert.equal(+/startxref\n(\d+)/.exec(s)[1], at);
    assert.ok(s.includes("(Ol\\341 \\(1\\) \\\\ fim) Tj"), "escaped, the accents in octal");
  });
  it("the report: the header, the counts, the lists; a page after another, numbered", () => {
    const rep = pendencias({ lists: LISTS, items: ITEMS, now: NOW });
    const s = reportPdf(rep, { cor: "#ff5a4f" }).toString("latin1");
    const has = (t) => assert.ok(s.includes(t), t);
    has("(Relat\\363rio) Tj");
    has("/Producer (ResolvIA)"); // the writer is the MemorIA's too (tools/iguais.py): the name goes in producer
    has("(\\267 listas de tarefas) Tj");
    // 2.47: the charts and, at the foot, the mark of CorrerIA Code
    has("(Por lista) Tj");
    has("(Por prazo) Tj");
    has("(Correr) Tj");
    has("(IA) Tj");
    has("( Code) Tj");
    has("0.9 Tc");
    has("(DESENVOLVIMENTO DE SOFTWARES) Tj");
    assert.ok(!s.includes("relat\\363rio gerado em"), "the time only in the header");
    has("(O que falta fazer nas 2 listas marcadas \\267 07/11/2026 \\340s 17:00) Tj");
    has("(Atrasado h\\341 3 dias) Tj");
    has("(Pagar <luz>) Tj");
    has("/Count 1 >>");
    const many = new Map([["todo.casa", Array.from({ length: 80 }, (_, i) => ({ uid: `t${i}`, summary: `Tarefa ${i}`, status: "needs_action" }))]]);
    const big = reportPdf(pendencias({ lists: LISTS.slice(0, 1), items: many, now: NOW })).toString("latin1");
    const pages = +/\/Count (\d+) >>/.exec(big)[1];
    assert.ok(pages >= 3, `pages: ${pages}`);
    assert.ok(big.includes(`p\\341gina ${pages} de ${pages}`));
    assert.ok(big.includes("(Casa \\(continua\\347\\343o\\)) Tj"), "the list goes on, saying so");
  });
  it("the name of the file", () => {
    assert.equal(pdfName(pendencias({ lists: LISTS, items: ITEMS, now: NOW })), "pendencias-2026-11-07.pdf");
    assert.equal(pdfName(pendencias({ lists: LISTS, items: ITEMS, now: NOW, pick: "todo.casa" })), "pendencias-casa-2026-11-07.pdf");
  });
});

describe("Gráficos no relatório (2.47.0)", () => {
  const EXTRA = (l, i) =>
    ({
      a: { rooms: ["Cozinha", "Área"], equips: ["Geladeira"], external: "Encanador" },
      b: { rooms: ["Cozinha"], external: true },
      e: { external: "Dentista" },
    })[i.uid] || {};
  it("by list, by deadline (only the lists with deadlines), the shares", () => {
    const g = graficos(pendencias({ lists: LISTS, items: ITEMS, now: NOW }));
    assert.deepEqual(g.lists.rows.map((x) => [x.name, x.n]), [["Casa", 4], ["Mercado", 1]]);
    assert.deepEqual(g.due.rows.map((x) => [x.key, x.name, x.n]), [["late", "Atrasados", 1], ["today", "Hoje", 1], ["week", "Próximos 7 dias", 1], ["none", "Sem prazo", 2]], "Leite (Mercado: dates are no deadlines) is sem prazo, as in the counts");
    assert.equal(g.due.pct, true);
    assert.equal(g.due.total, 5);
    const off = LISTS.map((l) => ({ ...l, due: false }));
    assert.equal(graficos(pendencias({ lists: off, items: ITEMS, now: NOW })).due, null, "Controlar prazos off: no Por prazo");
    assert.deepEqual([g.rooms, g.equips, g.who], [null, null, null], "nothing with rooms, equipment or Serviço externo: no chart");
  });
  it("one list: no Por lista; nothing pending: no charts", () => {
    assert.equal(graficos(pendencias({ lists: LISTS, items: ITEMS, now: NOW, pick: "todo.casa" })).lists, null);
    assert.deepEqual(Object.values(graficos(pendencias({ lists: LISTS, items: new Map(), now: NOW }))), [null, null, null, null, null, null, null, null, null, null], "without the history (rep.tend) either");
  });
  it("by room and equipment (a task in two counts in both; the ones without), who does it", () => {
    const g = graficos(pendencias({ lists: LISTS, items: ITEMS, now: NOW, extra: EXTRA }));
    assert.deepEqual(g.rooms.rows.map((x) => [x.name, x.n]), [["Cozinha", 2], ["Área", 1]]);
    assert.deepEqual([g.rooms.none, g.rooms.noneLabel], [3, "Sem cômodo"]);
    assert.deepEqual(g.equips.rows.map((x) => [x.name, x.n]), [["Geladeira", 1]]);
    assert.equal(g.equips.title, "Por equipamento");
    assert.deepEqual(g.who.rows.map((x) => [x.key, x.n, x.sub || ""]), [["house", 2, ""], ["ext", 3, "Encanador +1"]]);
    // 2.104.0: só com o Usar bens, os itens são bens
    const rep = pendencias({ lists: LISTS, items: ITEMS, now: NOW, extra: EXTRA });
    rep.soBens = true;
    const b = graficos(rep).equips;
    assert.deepEqual([b.title, b.noneLabel, b.unit], ["Por bens", "Sem bem", ["bem", "bens"]]);
    // 2.162.0: Por prazo e Quem faz com o sinal; sem o histórico, os lugares sem frase
    assert.deepEqual([g.due.sinal, g.due.frase], ["ruim", "1 atrasado: 33% dos que têm prazo"]);
    assert.deepEqual([g.who.sinal, g.who.frase], ["ruim", "1 serviço externo atrasado"], "the plumber of the filter is late");
    assert.deepEqual([g.rooms.sinal, g.rooms.frase, g.rooms.rows.map((x) => x.sub)], ["neutro", undefined, ["1 atrasado", "1 atrasado"]]);
    const emDia = graficos(pendencias({ lists: LISTS, items: ITEMS, now: NOW, extra: (l, i) => (i.uid === "e" ? { external: "Dentista" } : {}) }));
    assert.deepEqual([emDia.who.sinal, emDia.who.frase], ["bom", "Nenhum serviço externo atrasado"]);
    const semPrazo = graficos(pendencias({ lists: LISTS, items: ITEMS, now: NOW, pick: "todo.mercado", extra: () => ({ external: true }) }));
    assert.deepEqual([semPrazo.who.sinal, semPrazo.who.frase], ["neutro", undefined], "no list with deadlines: nothing late to say");
    const nada = graficos(pendencias({ lists: LISTS, items: new Map([["todo.casa", [{ uid: "b", summary: "Pagar", status: "needs_action", due: "2026-11-07" }, { uid: "c", summary: "Lavar", status: "needs_action" }]]]), now: NOW }));
    assert.deepEqual([nada.due.sinal, nada.due.frase], ["bom", "Nada atrasado; 1 vence nos próximos 7 dias"]);
  });
  it("2.162.0: Por cômodo e Por bens with the change in 7 days (by the ids, from the history) and the signal", () => {
    const extra = (l, i) =>
      ({
        a: { rooms: ["Cozinha", "Área"], roomIds: ["coz", "area"], equips: ["Geladeira"], equipIds: ["gel"] },
        b: { rooms: ["Cozinha"], roomIds: ["coz"] },
        c: { rooms: ["Cozinha"], roomIds: ["coz2"] }, // two rooms with the same name: one row, the change of both
      })[i.uid] || {};
    const rep = pendencias({ lists: LISTS, items: ITEMS, now: NOW, extra });
    rep.tend = { ...tendencias({ hist: null, ids: ["todo.casa"], now: NOW }), listas: { "todo.casa": { d7: 3 }, "todo.mercado": { d7: -2 } }, lugares: { comodos: { coz: 1, coz2: 1, area: -1, sala: -4 }, equipamentos: { gel: 1 } } };
    const g = graficos(rep);
    assert.deepEqual(g.rooms.rows.map((x) => [x.name, x.n, x.d7, x.sub]), [["Cozinha", 3, 2, "1 atrasado · 2 a mais em 7 dias"], ["Área", 1, -1, "1 atrasado · 1 a menos em 7 dias"]]);
    assert.deepEqual([g.rooms.sinal, g.rooms.frase], ["bom", "Diminuindo em 7 dias: Área −1"], "the whole went down (the room now empty too)");
    assert.deepEqual([g.equips.sinal, g.equips.frase], ["ruim", "Crescendo em 7 dias: Geladeira +1"]);
    assert.deepEqual([g.lists.sinal, g.lists.frase], ["ruim", "Crescendo em 7 dias: Casa +3"]);
    rep.tend.lugares = { comodos: { coz: 0 }, equipamentos: null };
    const igual = graficos(rep);
    assert.deepEqual([igual.rooms.sinal, igual.rooms.frase, igual.equips.frase, igual.equips.rows[0].sub], ["neutro", "Igual a 7 dias atrás", undefined, "1 atrasado"]);
    const html = reportHtml(rep, {});
    assert.match(html, /<h3><span class="hic">[^]*?<\/span>Por cômodo<\/h3><p class="sinal neutro">Igual a 7 dias atrás<\/p>/);
    assert.ok(reportPdf(rep, { itens: false }).toString("latin1").includes("(Igual a 7 dias atr\\341s) Tj"), "the PDF the same");
  });
  it("2.177.0 (RE-T37): Por cômodo com a cor de cada um, a mesma dos Gráficos; o sem cor, na do app; e as partes somam 100%", () => {
    const extra = (l, i) => ({ a: { rooms: ["Cozinha", "Área"], roomIds: ["coz", "area"], external: "Dentista" }, b: { rooms: ["Cozinha"], roomIds: ["coz"] }, c: { rooms: ["Copa"], roomIds: ["copa"] } })[i.uid] || {};
    const rep = pendencias({ lists: LISTS, items: ITEMS, now: NOW, extra });
    assert.deepEqual(graficos(rep).rooms.rows.map((x) => x.color), ["", "", ""], "sem o InventarIA lido");
    rep.coresComodos = { coz: "menta", area: "vermelho", copa: "outra" };
    const cor = (id) => colorById(id).fill;
    assert.deepEqual(Object.fromEntries(graficos(rep).rooms.rows.map((x) => [x.name, x.color])), { Cozinha: cor("menta"), Área: cor("vermelho"), Copa: "" });
    const html = reportHtml(rep, {});
    assert.match(html, new RegExp(`<b>Cozinha</b>[^]*?<i style="width:\\d+%;background:${cor("menta")}`), "na barra dele");
    // Por prazo e Quem faz: as partes de um todo
    const partes = (titulo) => [...new RegExp(`${titulo}</h3>([^]*?)</section>|${titulo}</h3>([^]*)`).exec(html)[0].split("<h3>")[0].matchAll(/<span class="p">(\d+)%<\/span>/g)].map((m) => +m[1]);
    for (const t of ["Por prazo", "Quem faz"]) {
      const p = partes(t);
      assert.ok(p.length > 1, `${t}: ${p}`);
      assert.equal(p.reduce((s, x) => s + x, 0), 100, `${t}: ${p}`);
    }
  });
  it("many lists: the first six and +N", () => {
    const lists = Array.from({ length: 9 }, (_, k) => ({ id: `todo.l${k}`, name: `L${k}`, hidden: false, due: false, color: "#62B5FF" }));
    const items = new Map(lists.map((l, k) => [l.id, Array.from({ length: 9 - k }, (_, j) => ({ uid: `${k}-${j}`, summary: `T${j}`, status: "needs_action" }))]));
    const rep = pendencias({ lists, items, now: NOW });
    const html = reportHtml(rep, {});
    assert.equal((html.match(/<div class="gl">/g) || []).length, 6);
    assert.match(html, /<p class="gpe">\+3 listas: <b>6<\/b><\/p>/);
    assert.match(html, /background:#62B5FF/, "the color of the list");
    assert.match(html, /<h2><span><span class="hic" style="--c:#62B5FF"><svg class="i"/, "the icon of each list in its color");
    assert.ok(reportPdf(rep).toString("latin1").includes("(+3 listas: 6) Tj"));
  });
  it("listLooks: the names and colors of the lists as in the app", () => {
    const st = (n) => ({ attributes: { friendly_name: n } });
    const states = new Map([
      ["todo.shopping_list", st("Notas e Rotinas do Alexa Shopping list")],
      ["todo.to_do_list", st("Notas e Rotinas do Alexa To-do list")],
      ["todo.casa", st("Casa")],
      ["todo.mercado", st("mercado")],
      ["sensor.x", st("x")],
    ]);
    const looks = listLooks({
      states,
      entities: [{ ei: "todo.shopping_list", di: "d1" }, { ei: "todo.to_do_list", di: "d1" }],
      devices: [{ id: "d1", name: "Notas e Rotinas do Alexa", name_by_user: null }],
      prefs: { "todo.mercado": { name: "Feira", color: "menta" } },
    });
    // the order of the app: without device first (""), then by device, by name; the colors in turn
    assert.deepEqual([...looks].map(([id, l]) => [id, l.name, l.color]), [
      ["todo.casa", "Casa", "#FF5A4F"],
      ["todo.mercado", "Feira", "#4ED3A6"],
      ["todo.shopping_list", "Shopping list", "#FF77A9"],
      ["todo.to_do_list", "To-do list", "#FFA23E"],
    ]);
  });

  it("listLooks: a list Sem cor goes without a color (2.70.0)", () => {
    const states = new Map([["todo.casa", { attributes: { friendly_name: "Casa" } }]]);
    const looks = listLooks({ states, prefs: { "todo.casa": { color: "sem", icon: "sem" } } });
    assert.equal(looks.get("todo.casa").color, "");
  });
});

// 2.81.0: the PDF writer is the same file of the MemorIA, which draws a small picture in the place of a character (its
// emojis): here nothing uses it, but the file is tested the same
// 2.159.0 (o dono: «gráficos que realmente importam, que tragam coisas boas ou ruins»): the charts of the history, the
// same as in Mais › Gráficos, on the page and in the PDF
describe("Gráficos do histórico no relatório (2.159.0)", () => {
  const dia = (n) => ymd(NOW + n * DIA);
  const IDS = ["todo.casa", "todo.mercado"];
  const HIST = (n) => {
    const dias = {};
    for (let k = n - 1; k >= 0; k--) dias[dia(-k)] = { l: { "todo.casa": { p: 4, a: k < 7 ? 3 : 1, c: 2, f: 1 }, "todo.mercado": { p: 1, a: 0 } }, q: {} };
    const feitas = [
      { em: NOW - DIA, l: "todo.casa", u: "1", q: "Ana" },
      { em: NOW - 2 * DIA, l: "todo.casa", u: "2", q: "Beto" },
      { em: NOW - 3 * DIA, l: "todo.casa", u: "3", q: "Ana" },
      { em: NOW - 3 * DIA, l: "todo.casa", u: "4" },
      { em: NOW - 5 * DIA, l: "todo.casa", u: "r", r: "rg1", n: "Regar as plantas", ok: true },
      { em: NOW - 2 * DIA, l: "todo.casa", u: "r", r: "rg1", n: "Regar as plantas", ok: false },
      { em: NOW - 2 * DIA, l: "todo.casa", u: "s", r: "rg2", n: "Tirar o lixo" },
    ];
    return { inicio: dia(-(n - 1)), dias, feitas };
  };
  const IDADES = { "todo.casa": { a: NOW - DIA, b: NOW - 10 * DIA, c: NOW - 40 * DIA, e: NOW - 40 * DIA }, "todo.mercado": { m: NOW - 2 * DIA } };
  const rep = (n, extra = {}) => {
    const r = pendencias({ lists: LISTS, items: ITEMS, now: NOW });
    r.tend = tendencias({ hist: HIST(n), idades: IDADES, idadesInicio: NOW - 40 * DIA, ids: IDS, now: NOW, ...extra });
    return r;
  };

  it("the history first; each with its signal; Por lista with the late ones and the change in 7 days", () => {
    const g = graficos(rep(30));
    assert.deepEqual([g.atrasadas.kind, g.atrasadas.sinal, g.atrasadas.frase, g.atrasadas.ainda], ["linha", "ruim", "Crescendo: 3 hoje, 1 há 7 dias", ""]);
    assert.deepEqual([g.semanas.kind, g.semanas.serie.length, g.semanas.sinal], ["colunas", 5, "ruim"]);
    assert.deepEqual(g.idades.rows.map((x) => [x.key, x.n]), [["novas", 2], ["meio", 1], ["late", 2]]);
    assert.equal(g.idades.foot, `Desde ${curto(dia(-40))}: 2 já estavam nas listas quando o app começou a contar.`);
    assert.deepEqual(g.pessoas.rows, [{ name: "Ana", n: 2, color: "#FF5A4F" }, { name: "Beto", n: 1, color: "#FF8A65" }]); // 2.175.0: as cores das pessoas
    assert.deepEqual([g.pessoas.none, g.pessoas.lead], [4, "Nas últimas 4 semanas."]);
    assert.deepEqual(g.repetidas.rows.map((x) => [x.name, x.ok, x.late, x.sub]), [["Regar as plantas", 1, 1, "1 em dia · 1 atrasado"], ["Tirar o lixo", 0, 0, "1 sem prazo"]]);
    assert.deepEqual(g.lists.rows.map((x) => [x.name, x.late, x.sub]), [["Casa", 1, "1 atrasado"], ["Mercado", 0, ""]], "Mercado: its dates are no deadlines");
    const off = pendencias({ lists: LISTS.map((l) => ({ ...l, due: false })), items: ITEMS, now: NOW });
    off.tend = rep(30).tend;
    assert.equal(graficos(off).atrasadas, null, "Controlar prazos off: no line of the late ones");
    const sem = pendencias({ lists: LISTS, items: new Map(), now: NOW });
    sem.tend = tendencias({ hist: HIST(30), ids: IDS, now: NOW, repete: false });
    const gs = graficos(sem);
    assert.deepEqual([gs.lists, gs.idades, gs.repetidas, !!gs.semanas, !!gs.pessoas], [null, null, null, true, true], "nothing pending: the history still shows");
  });

  it("2.175.0 (FA-X09): each person's bar in their color, on the page and in the PDF", () => {
    const r = rep(30, { pessoas: [{ nome: "Ana Lima", pet: false, cor: "menta" }] });
    const h = reportHtml(r, { itens: false });
    assert.match(h, /<b>Ana<\/b><\/span><span class="v">2<\/span><span class="bar"><i style="width:100%;background:#4ED3A6">/);
    assert.match(h, /<b>Beto<\/b><\/span><span class="v">1<\/span><span class="bar"><i style="width:50%;background:#FF5A4F">/);
    const s = reportPdf(r, { itens: false }).toString("latin1");
    for (const c of ["#4ED3A6", "#FF5A4F"]) assert.ok(s.includes(`${rgb(c)} rg`), `${c} in the PDF`);
    r.tend.pessoas.linhas[0].cor = "cor que não existe";
    assert.match(reportHtml(r, { itens: false }), /<b>Ana<\/b><\/span><span class="v">2<\/span><span class="bar"><i style="width:100%;background:var\(--a\)">/);
  });

  it("the change in 7 days beside each list", () => {
    const r = rep(30);
    r.tend.listas = { "todo.casa": { d7: 3 }, "todo.mercado": { d7: -2 } };
    assert.deepEqual(graficos(r).lists.rows.map((x) => x.sub), ["1 atrasado · 3 a mais em 7 dias", "2 a menos em 7 dias"]);
  });

  it("few days: «Ainda juntando dados», never an empty or flat chart", () => {
    const g = graficos(rep(3, { hist: { inicio: dia(-2), dias: {}, feitas: [] } }));
    assert.equal(g.atrasadas.ainda, "Ainda juntando dados: o gráfico aparece com 1 semana de histórico.");
    assert.equal(g.semanas.ainda, "Ainda juntando dados: o gráfico aparece com 2 semanas de histórico.");
    assert.equal(g.pessoas.ainda, "Ainda juntando dados: o gráfico aparece quando o app souber quem concluiu um item.");
    assert.equal(g.repetidas.ainda, "Ainda juntando dados: o gráfico aparece quando um item que se repete for concluído.");
    const h = reportHtml(rep(3, { hist: { inicio: dia(-2), dias: {}, feitas: [] } }), { itens: false });
    assert.match(h, /<h3><span class="hic"><svg[^>]*>.*?<\/svg><\/span>Atrasados ao longo do tempo<\/h3><p class="ainda">Ainda juntando dados: o gráfico aparece com 1 semana de histórico\.<\/p>/);
    assert.doesNotMatch(h, /<polyline/);
    const pdf = reportPdf(rep(3, { hist: { inicio: dia(-2), dias: {}, feitas: [] } }), { itens: false }).toString("latin1");
    assert.ok(pdf.includes("(Ainda juntando dados: o gr\\341fico aparece com 1) Tj"), "the phrase, on two lines");
  });

  it("the page: the line, the columns with their legend, the two bars, the order of Mais › Gráficos", () => {
    const h = reportHtml(rep(30), { itens: false });
    const titulos = [...h.matchAll(/<\/span>([^<]+)<\/h3>/g)].map((m) => m[1]);
    assert.deepEqual(titulos, ["Atrasados ao longo do tempo", "Criados × concluídos por semana", "Idade dos itens pendentes", "Por lista", "Por prazo", "Concluídos por pessoa", "Repetidos: em dia × atrasados"]);
    assert.match(h, /<p class="sinal ruim">Crescendo: 3 hoje, 1 há 7 dias<\/p><div class="linha ruim" role="img" aria-label="Atrasados por dia: [^"]+"><span class="max">3<\/span><svg viewBox="0 0 300 90"/);
    assert.match(h, /<polyline class="traco" points="0\.0,[\d.]+ /);
    assert.match(h, /<div class="eixo"><span>\d+\/\d+<\/span><span>Hoje<\/span><\/div>/);
    assert.match(h, /<div class="cols" role="img" aria-label="Por semana: até \d+\/\d+ 4 criados e 2 concluídos; até \d+\/\d+ 14 criados e 7 concluídos;/);
    assert.match(h, /<div class="leg"><span><i style="background:var\(--g2\)"><\/i>Criados <b>\d+<\/b><\/span><span><i style="background:var\(--ok\)"><\/i>Concluídos <b>\d+<\/b><\/span><\/div><p class="gpe">Criados conta também os repetidos que voltaram\.<\/p>/);
    assert.match(h, /<span class="bar duo"><i style="width:50%;background:var\(--ok\)"><\/i><i style="width:50%;background:var\(--late\)"><\/i><\/span>/);
    assert.match(h, /<p class="gpe lead">Nas últimas 4 semanas\.<\/p>/);
    assert.match(h, /<p class="gpe">Sem saber quem: <b>4<\/b><\/p>/);
    assert.match(h, /<b>Mais de 30 dias<\/b><\/span><span class="v">2<\/span><span class="bar"><i style="width:100%;background:var\(--late\)">/, "the old ones in red");
    assert.match(h, /<div class="gl late"><span class="nm"><b>Casa<\/b><small>1 atrasado<\/small>/);
    assert.match(h, /--ok:#1a7f37/);
    assert.match(h, /\.sinal\.ruim\{/);
  });

  it("the PDF: the same charts, the signal in words, the line and the columns drawn", () => {
    const s = reportPdf(rep(30), { itens: false }).toString("latin1");
    const has = (t) => assert.ok(s.includes(t), t);
    has("(Atrasados ao longo do tempo) Tj");
    has("(Crescendo: 3 hoje, 1 h\\341 7 dias) Tj");
    has("(Criados \\327 conclu\\355dos por semana) Tj");
    has("(Criados conta tamb\\351m os repetidos que voltaram.) Tj");
    has("(Idade dos itens pendentes) Tj");
    has("(Conclu\\355dos por pessoa) Tj");
    has("(Nas \\372ltimas 4 semanas.) Tj");
    has("(Repetidos: em dia \\327 atrasados) Tj");
    has("(Regar as plantas) Tj");
    has("(1 em dia \\267 1 atrasado) Tj");
    has("(Hoje) Tj");
    has("(Nos \\372ltimos 90 dias.) Tj");
    const one = reportPdf((() => {
      const r = rep(30);
      r.tend.atrasadas.serie = r.tend.atrasadas.serie.slice(-1);
      r.tend.semanas.serie = [{ de: dia(-6), ate: dia(0), criadas: 0, feitas: 0 }];
      return r;
    })(), { itens: false }).toString("latin1");
    assert.ok(one.includes("(Atrasados ao longo do tempo) Tj"), "one point and an empty week: still drawn, no division by zero");
    assert.ok(!/NaN|Infinity/.test(one));
    assert.ok(!/NaN|Infinity/.test(s));
  });
});

describe("2.177.0: o nome principal sai inteiro no Relatório", () => {
  const nome = "Churrasqueira coberta, garagem dos fundos, varanda gourmet e quintal da casa da praia";
  const rep = pendencias({
    lists: [{ id: "todo.l", name: nome, owner: "", hidden: false, due: true }, { id: "todo.m", name: "Mercado", owner: "", hidden: false, due: true }],
    items: new Map([["todo.l", [{ uid: "a", summary: "Lavar o piso", status: "needs_action" }, { uid: "b", summary: "Podar", status: "needs_action" }]], ["todo.m", [{ uid: "m", summary: "Leite", status: "needs_action" }]]]),
    now: NOW,
  });
  it("no PDF: em mais linhas, sem cobrir a contagem, e o que vem depois desce", () => {
    const s = reportPdf(rep).toString("latin1");
    const textos = (fonte, letra) => [...s.matchAll(new RegExp(`/${fonte} ${letra} Tf [\\d. ]+ rg ([\\d.]+) ([\\d.]+) Td \\(([^()]*)\\) Tj`, "g"))].map((m) => ({ x: +m[1], y: +m[2], t: m[3] }));
    const titulo = textos("F2", 14).filter((x) => nome.includes(x.t));
    assert.equal(titulo.map((x) => x.t).join(" "), nome, "o nome da lista, em cima dos itens dela");
    assert.ok(titulo.length > 1 && titulo[1].y < titulo[0].y);
    const conta = textos("F1", 9).find((x) => x.t === "2 pendentes");
    assert.ok(titulo[0].x + textWidth(titulo[0].t, 14, true) < conta.x, "a contagem ao lado, livre");
    const linha = textos("F1", 10);
    const barra = linha.filter((x) => x.t.length > 5 && nome.includes(x.t));
    assert.equal(barra.map((x) => x.t).join(" "), nome, "e no gráfico Por lista");
    assert.ok(linha.find((x) => x.t === "Mercado").y < barra.at(-1).y - 12, "a linha seguinte embaixo dele");
  });
  it("na página: sem «…», e no celular o prazo desce quando não cabe ao lado do nome", () => {
    const h = reportHtml(rep);
    assert.doesNotMatch(/\.nm b\{[^}]*\}/.exec(h)[0], /ellipsis|nowrap|hidden/);
    assert.match(h, /@media \(max-width:480px\)\{table,tbody\{display:block\}tr\{display:flex;flex-wrap:wrap;justify-content:flex-end;/);
    assert.match(h, /td:nth-child\(2\)\{flex:1;flex-basis:min-content;/);
  });
});

describe("the PDF writer: pictures in the text", () => {
  it("a character with a picture is drawn as the picture, one em wide; without one it is left out", () => {
  const S = 48;
  const g = glyphChar(0);
  assert.ok(isGlyph(g) && !isGlyph("a"));
  assert.equal(textWidth(g, 10), 10);
  assert.equal(winAnsi(`a${g}b`).toString("latin1"), "ab");
  const pdf = new Pdf({ title: "t", producer: "x" });
  pdf.setGlyph(g, { w: S, h: S, rgba: Buffer.alloc(S * S * 4, 180) });
  pdf.setGlyph(glyphChar(1), { w: S, h: S, rgba: Buffer.alloc(10) });
  pdf.setGlyph("a", { w: S, h: S, rgba: Buffer.alloc(S * S * 4) });
  pdf.setGlyph(glyphChar(2));
  assert.equal(pdf.glyphs.size, 1);
  pdf.text(40, 60, `Café ${g} fim ${glyphChar(1)}!`, { size: 10 });
  pdf.text(300, 80, `${g}${g}`, { size: 10, align: "right" });
  const s = pdf.build().toString("latin1");
  assert.match(s, /\(Caf\\351 \) Tj ET\nq 9\.2 0 0 9\.2 [\d.]+ [\d.]+ cm \/Im1 Do Q\nBT \/F1 10 Tf [\d. ]+ rg [\d.]+ [\d.]+ Td \( fim \) Tj ET\nBT[^\n]+\(!\) Tj ET/);
  assert.equal((s.match(/\/Im1 Do/g) || []).length, 3);
  assert.match(s, /\/ColorSpace \/DeviceRGB \/BitsPerComponent 8 \/SMask \d+ 0 R \/Filter \/FlateDecode/);
  assert.match(s, /\/Resources << \/Font << \/F1 \d+ 0 R \/F2 \d+ 0 R \/F3 \d+ 0 R >> \/XObject << \/Im1 \d+ 0 R >> >>/);
  assert.doesNotMatch(new Pdf().text(10, 10, "sem figura").build().toString("latin1"), /XObject/);
});
});
