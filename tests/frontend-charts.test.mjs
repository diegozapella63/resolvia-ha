// frontend/src/charts.js: Mais › Gráficos (where the pending items are: by list, room, equipment, deadline, who does it).
import "./_lit.mjs";
import { describe, it, beforeEach, afterEach, mock } from "node:test";
import assert from "node:assert/strict";
import { html } from "../frontend/vendor/lit-all.min.js";
import { text as textoTodo, click, labels, render, fakeHass, hostOf } from "./_lit.mjs";
// 2.165.2: the Ordem dos cartões button closes the Gráficos; the texts below end at the last chart (the button: graficos-ordem-2165.test.mjs)
const text = (v) => textoTodo(v).replace(/ ?Ordem dos cartões$/, "");
import { ChartsMixin, chartStyles, summarize, rank, foldTop, dueKey, DUE_PARTS, TOP, curto } from "../frontend/src/charts.js";
import { RoomsMixin } from "../frontend/src/rooms.js";
import { ExternalMixin } from "../frontend/src/external.js";
import { colorById, colorVars } from "../frontend/src/util.js";
import { local } from "./_helpers.mjs";

const NOW = local(2026, 11, 4, 15, 0); // a Wednesday afternoon
const ymd = (d) => {
  const x = new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate() + d);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
};
const item = (summary, extra = {}) => ({ uid: summary, summary, status: "needs_action", ...extra });
const done = (summary) => item(summary, { status: "completed" });
const list = (id, items, over = {}) => ({ id, name: id.replace("todo.", ""), icon: "house", color: colorById("azul"), items, pending: 0, noDue: false, ...over });

const ROOMS = [
  { id: "cozinha", nome: "Cozinha" },
  { id: "sala", nome: "Sala" },
  { id: "banheiro", nome: "Banheiro" },
];
const EQUIPS = [
  { id: "geladeira", nome: "Geladeira", comodo: "cozinha" },
  { id: "fogao", nome: "Fogão", comodo: "cozinha" },
  { id: "ar", nome: "Ar-condicionado", comodo: "sala" },
  { id: "chuveiro", nome: "Chuveiro", comodo: "banheiro" },
];

describe("charts: counting", () => {
  it("rank: the most first, ties in the order given, none at zero", () => {
    const rows = [
      { k: "a", n: 1 },
      { k: "b", n: 3 },
      { k: "c", n: 0 },
      { k: "d", n: 1 },
      { k: "e", n: 3 },
    ];
    assert.deepEqual(rank(rows).map((r) => r.k), ["b", "e", "a", "d"]);
    assert.deepEqual(rank([]), []);
  });
  it("foldTop: the first 6 and the rest folded, only when that hides two or more; open shows all", () => {
    const rows = (n) => Array.from({ length: n }, (_, k) => ({ n: 10 - k }));
    assert.equal(TOP, 6);
    assert.deepEqual(foldTop(rows(7)), { shown: rows(7), more: 0, moreN: 0 }, "7: all (a “+1” would hide just one)");
    const f = foldTop(rows(9));
    assert.equal(f.shown.length, 6);
    assert.equal(f.more, 3);
    assert.equal(f.moreN, 4 + 3 + 2);
    assert.equal(foldTop(rows(9), true).shown.length, 9);
    assert.equal(foldTop(rows(5), false, 2).more, 3);
  });
  it("dueKey: late, today, the next 7 days, later, none (like Prazos)", () => {
    assert.equal(dueKey(null, NOW), "none");
    assert.equal(dueKey("nada", NOW), "none");
    assert.equal(dueKey(ymd(-1), NOW), "late");
    assert.equal(dueKey(new Date(NOW.getTime() - 3600000).toISOString(), NOW), "late", "earlier today, with a time: late");
    assert.equal(dueKey(ymd(0), NOW), "today");
    assert.equal(dueKey(new Date(NOW.getTime() + 3600000).toISOString(), NOW), "today");
    assert.equal(dueKey(ymd(1), NOW), "week");
    assert.equal(dueKey(ymd(6), NOW), "week");
    assert.equal(dueKey(ymd(7), NOW), "later");
    assert.equal(typeof dueKey(ymd(0)), "string", "now by default");
    assert.deepEqual(DUE_PARTS.map((p) => p.label), ["Atrasados", "Hoje", "Próximos 7 dias", "Mais adiante", "Sem prazo"]);
  });

  it("by list: only what is not completed; a list not loaded yet counts what Home Assistant says", () => {
    const s = summarize({
      lists: [list("todo.casa", [item("a"), done("b"), item("c")]), list("todo.vazia", [done("x")]), list("todo.longe", null, { pending: "4" }), list("todo.zero", null)],
      now: NOW,
    });
    assert.equal(s.pending, 6);
    assert.deepEqual(s.lists.map((l) => [l.id, l.n]), [["todo.longe", 4], ["todo.casa", 2]], "the most first; the ones with nothing out");
    assert.equal(s.lists[1].name, "casa");
    assert.equal(s.lists[1].icon, "house");
    assert.deepEqual(s.lists[1].color, colorById("azul"));
    assert.deepEqual(summarize(), { pending: 0, done: 0, lists: [], rooms: null, equips: null, due: null, ext: null });
  });

  it("rooms and equipments: null when off", () => {
    const s = summarize({ lists: [list("todo.casa", [item("a")])], roomsOf: () => ["cozinha"], equipsOf: () => ["geladeira"], now: NOW });
    assert.equal(s.rooms, null);
    assert.equal(s.equips, null);
  });

  it("a task with two equipments counts for both, and for both of their rooms (once each)", () => {
    const rooms = { "limpar a pia": ["cozinha"], "trocar lampada": ["sala", "sala"], "sumiu": ["porao"] };
    const equips = { "limpar o filtro": ["ar", "geladeira"], "limpar a geladeira": ["geladeira", "fogao"], "velho": ["apagado"], "chuveiro": ["chuveiro"] };
    const key = (s) => s.toLowerCase();
    const s = summarize({
      lists: [list("todo.casa", [item("Limpar o filtro"), item("Limpar a geladeira"), item("Limpar a pia"), item("Trocar lampada"), item("Sumiu"), item("Velho"), item("Nada"), done("Chuveiro")])],
      rooms: ROOMS,
      equips: EQUIPS.map((e) => ({ ...e, room: ROOMS.find((r) => r.id === e.comodo).nome })),
      roomsOf: (l, sm) => rooms[key(sm)] || [],
      equipsOf: (l, sm) => equips[key(sm)] || [],
      now: NOW,
    });
    assert.deepEqual(s.rooms.rows.map((r) => [r.name, r.n]), [["Cozinha", 3], ["Sala", 2]], "Cozinha: filtro, geladeira (two items there, once), pia; Sala: filtro, lâmpada (twice in the list, once)");
    assert.equal(s.rooms.none, 3, "a deleted room, a deleted item and nothing: no room (the completed one is out)");
    assert.deepEqual(s.equips.rows.map((r) => [r.name, r.n, r.room]), [["Geladeira", 2, "Cozinha"], ["Fogão", 1, "Cozinha"], ["Ar-condicionado", 1, "Sala"]], "ties in the order of the InventarIA; Chuveiro (only completed) out");
    assert.equal(s.equips.none, 5);
    assert.equal(s.rooms.rows[0].id, "cozinha");
  });

  it("with the equipments off, the room is only the task's own; an equipment without a room", () => {
    const s = summarize({ lists: [list("todo.casa", [item("a")])], rooms: ROOMS, roomsOf: () => [], equipsOf: () => ["geladeira"], now: NOW });
    assert.deepEqual(s.rooms.rows, []);
    assert.equal(s.rooms.none, 1);
    const e = summarize({ lists: [list("todo.casa", [item("a")])], equips: [{ id: "x", nome: "X" }], equipsOf: () => ["x"], now: NOW });
    assert.deepEqual(e.equips.rows, [{ id: "x", name: "X", room: "", n: 1, late: 0 }]);
  });

  it("by deadline: every open item, a date that is no deadline in Sem prazo (2.175.0, RE-T06: the sum is the open ones, as in the Relatório); null with Controlar prazos off or nothing open in the lists with deadlines", () => {
    const lists = [
      list("todo.casa", [item("late", { due: ymd(-2) }), item("today", { due: ymd(0) }), item("week", { due: ymd(3) }), item("later", { due: ymd(30) }), item("none"), item("none2"), done("old", { due: ymd(-9) })]),
      list("todo.problemas", [item("unavailable since", { due: ymd(-60) })], { noDue: true }),
    ];
    const s = summarize({ lists, now: NOW });
    assert.deepEqual(s.due.map((p) => [p.key, p.n]), [["late", 1], ["today", 1], ["week", 1], ["later", 1], ["none", 3]]);
    assert.equal(s.due[0].label, "Atrasados");
    assert.equal(s.due[0].icon, "circle-alert");
    assert.equal(summarize({ lists, due: false, now: NOW }).due, null, "Controlar prazos off");
    assert.equal(summarize({ lists: [lists[1]], now: NOW }).due, null, "only dates of the integration");
    assert.equal(summarize({ lists: [list("todo.casa", [done("x")])], now: NOW }).due, null, "nothing open");
    assert.deepEqual(summarize({ lists: [list("todo.casa", [item("a", { due: ymd(0) })])], now: NOW }).due.map((p) => p.key), ["today"], "the parts at zero go out");
  });

  it("who does it: Nós mesmos × Serviço externo, the names together whatever the case; null when nobody from outside", () => {
    const ext = { a: "Eletricista", b: "eletricista", c: true, d: "Encanador" };
    const s = summarize({ lists: [list("todo.casa", [item("a"), item("b"), item("c"), item("d"), item("e"), done("d")])], extOf: (l, sm) => ext[sm] || null, now: NOW });
    assert.deepEqual(s.ext, { house: 1, ext: 4, late: 0, prazos: true, who: [{ name: "Eletricista", n: 2 }, { name: "Encanador", n: 1 }] });
    assert.equal(summarize({ lists: [list("todo.casa", [item("a")])], now: NOW }).ext, null);
    // 2.162.0: os serviços externos atrasados (o sinal de Quem faz)
    const late = summarize({ lists: [list("todo.casa", [item("a", { due: ymd(-1) }), item("b", { due: ymd(-2) }), item("e", { due: ymd(-1) }), item("c", { due: ymd(3) })])], extOf: (l, sm) => ext[sm] || null, now: NOW });
    assert.deepEqual([late.ext.late, late.ext.prazos], [2, true]);
    assert.equal(summarize({ lists: [list("todo.casa", [item("a", { due: ymd(-1) })])], due: false, extOf: () => true, now: NOW }).ext.prazos, false);
  });
});

// ------------------------------------------------------------------ the screen

class Panel extends hostOf(RoomsMixin, ExternalMixin, ChartsMixin) {
  constructor(lists, { rooms = null, ext = {}, due = true } = {}) {
    super(fakeHass());
    this.hass.resolvia = {};
    this.lists = lists;
    this._rooms = rooms;
    this._ext = ext;
    this.due = due;
    this._dark = false;
    this.went = [];
  }
  _visible() {
    return this.lists.filter((l) => !l.hidden);
  }
  _dueOn() {
    return this.due;
  }
  _go(p) {
    this.went.push(p);
  }
  // 2.175.0 (RE-T04): o que os Gráficos dizem na casa sem nenhuma lista (o _semLista do suggest.js; telas-2175.test.mjs)
  _semLista(numeros) {
    this.numeros = numeros;
    return this.vazio || null;
  }
  _renderPageHead(title, status, up) {
    return html`<header><h1>${title}</h1>${status ? html`<p class="status">${status.text}</p>` : ""}${up ? "‹ Mais" : ""}</header>`;
  }
  // 2.112.0: o Abrir tudo e o Fechar tudo do painel (resolvia-panel.js › _dobrarTudo), que os Gráficos põem no alto da grade
  // (como no tests/frontend-suggest.test.mjs, 2.117.0)
  _dobrarTudo(...args) {
    this.dobrar = args;
    return "";
  }
}
const ROOMS_STATE = (over = {}) => ({
  on: true,
  equips_on: true,
  encontrado: true,
  comodos: ROOMS,
  itens: EQUIPS,
  map: { "todo.casa": { "limpar o filtro": ["sala", "cozinha"], "consertar a pia": "cozinha" } },
  emap: { "todo.casa": { "limpar o filtro": ["ar", "geladeira"], "limpar a geladeira": "geladeira" } },
  ...over,
});
const LISTS = () => [
  list("todo.casa", [item("Limpar o filtro", { due: ymd(-1) }), item("Limpar a geladeira", { due: ymd(0) }), item("Consertar a pia"), item("Chamar o eletricista", { due: ymd(2) }), done("Feito")], { name: "Casa" }),
  list("todo.compras", [item("Pão"), item("Leite")], { name: "Compras", icon: "shopping-cart", color: colorById("menta"), noDue: true }),
  list("todo.oculta", [item("x"), item("y"), item("z")], { name: "Oculta", hidden: true }),
];
const sections = (p) => [...render(p._renderCharts()).html.matchAll(/<h2>([^<]+)<\/h2>/g)].map((m) => m[1]);

describe("charts: the screen", () => {
  beforeEach(() => mock.timers.enable({ apis: ["Date"], now: NOW }));
  afterEach(() => mock.timers.reset());

  it("2.169.0: Por cômodo, a barra de cada cômodo na cor dele (a do InventarIA); sem ela, a do app", () => {
    const comodos = ROOMS.map((r) => (r.id === "cozinha" ? { ...r, cor: "laranja" } : r));
    const h = render(new Panel(LISTS(), { rooms: ROOMS_STATE({ comodos }) })._renderCharts()).html;
    assert.match(h, /class="g-row[^"]*" style="--c:#FFA23E;[^"]*" aria-label="Cozinha/);
    assert.match(h, /class="g-row[^"]*" style="" aria-label="Sala/);
  });

  it("2.175.0 (RE-T04): the house without lists: only the title and what the start of the app says", () => {
    const p = new Panel([]);
    p._histLoad = () => assert.fail("nothing to ask");
    p.vazio = html`<div>Os números aparecem com a primeira lista.</div>`;
    assert.equal(text(p._renderCharts()), "Gráficos ‹ Mais Os números aparecem com a primeira lista.");
    assert.equal(p.numeros, "chart-column");
  });

  it("the line of the menu says what is on", () => {
    assert.equal(new Panel([], { rooms: ROOMS_STATE() })._chartsLine(), "Itens pendentes por lista, cômodo, equipamento e prazo.");
    assert.equal(new Panel([], { rooms: ROOMS_STATE({ on: false }) })._chartsLine(), "Itens pendentes por lista, equipamento e prazo.");
    assert.equal(new Panel([], { rooms: ROOMS_STATE({ equips_on: false }), due: false })._chartsLine(), "Itens pendentes por lista e cômodo.");
    assert.equal(new Panel([], { due: false })._chartsLine(), "Itens pendentes por lista.");
  });

  it("everything on: by list, room, equipment, deadline and who; the hidden list is not counted", () => {
    const p = new Panel(LISTS(), { rooms: ROOMS_STATE(), ext: { "todo.casa": { "chamar o eletricista": "Eletricista", "consertar a pia": true } } });
    assert.deepEqual(sections(p), ["Resumo", "Por lista", "Por cômodo", "Por equipamento", "Por prazo", "Quem faz"]);
    const t = text(p._renderCharts());
    assert.match(t, /^Gráficos 6 pendentes em 2 listas ‹ Mais/);
    // 2.159.0: beside each list, room and equipment, the late ones (in red)
    assert.match(t, /Por lista Casa 1 atrasado 4 Compras 2 Por cômodo/, "Oculta is not there");
    assert.match(t, /Por cômodo Cozinha 1 atrasado 3 Sala 1 atrasado 1 Sem cômodo: 3/, "the kitchen: the filter (two rooms), the fridge (from its item) and the sink");
    assert.match(t, /Por equipamento Geladeira Cozinha · 1 atrasado 2 Ar-condicionado Sala · 1 atrasado 1 Sem equipamento: 4/);
    // 2.162.0: Por prazo e Quem faz com o sinal no alto; sem histórico, Por lista e os lugares sem frase
    // 2.175.0 (RE-T06): as duas de Compras, que não tem prazos, em Sem prazo: a soma é a das 6 pendentes
    // 2.177.0 (RE-T37): as partes somam 100 (davam 101)
    assert.match(t, /Por prazo 1 atrasado: 33% dos que têm prazo Atrasados 1 17% Hoje 1 17% Próximos 7 dias 1 16% Sem prazo 3 50% Quem faz/);
    assert.match(t, /Quem faz Nenhum serviço externo atrasado Nós mesmos 4 67% Serviço externo Eletricista 2 33%$/);
    assert.match(render(p._renderCharts()).html.split('id="g-prazos"')[1], /^[^]*?<p class="g-sinal ruim">/);
    const h = render(p._renderCharts()).html;
    assert.match(h, /aria-label="Pendentes por lista: Casa 4, Compras 2"/, "the split bar says what it shows");
    assert.match(h, /title="Casa: 4"/);
    assert.match(h, /class="g-row\s+with-pct k-late"/, "late in its color, with its share");
    assert.doesNotMatch(h, /g-more/, "two lists: nothing folded");
  });

  it("the room beside an equipment only with Usar cômodos on; no chart of what is off", () => {
    const p = new Panel(LISTS(), { rooms: ROOMS_STATE({ on: false }), due: false });
    assert.deepEqual(sections(p), ["Resumo", "Por lista", "Por equipamento"]);
    assert.match(text(p._renderCharts()), /Por equipamento Geladeira 2 Ar-condicionado 1 Sem equipamento: 4$/);
    const q = new Panel(LISTS(), { rooms: ROOMS_STATE({ equips_on: false }) });
    assert.deepEqual(sections(q), ["Resumo", "Por lista", "Por cômodo", "Por prazo"]);
    assert.match(text(q._renderCharts()), /Por cômodo Cozinha 1 atrasado 2 Sala 1 atrasado 1 Sem cômodo: 4/, "without equipments: the rooms of the tasks only");
    assert.deepEqual(sections(new Panel(LISTS(), { rooms: ROOMS_STATE({ itens: [], comodos: [] }) })), ["Resumo", "Por lista", "Por prazo"], "on, but nothing came from the InventarIA");
  });

  it("2.104.0: only Usar bens (without the equipments): Por bens", () => {
    const p = new Panel(LISTS(), { rooms: ROOMS_STATE({ on: false, equips_on: false, bens_on: true }), due: false });
    assert.deepEqual(sections(p), ["Resumo", "Por lista", "Por bens"]);
    assert.match(text(p._renderCharts()), /Por bens Geladeira 2 Ar-condicionado 1 Sem bem: 4$/);
    const q = new Panel([list("todo.casa", [item("a")])], { rooms: ROOMS_STATE({ on: false, equips_on: false, bens_on: true, emap: {} }), due: false });
    assert.match(text(q._renderCharts()), /Por bens Nenhum item pendente com bem\.$/);
  });

  it("a room on with nothing in it: a short line", () => {
    const p = new Panel([list("todo.casa", [item("a")])], { rooms: ROOMS_STATE({ map: {}, emap: {} }), due: false });
    const t = text(p._renderCharts());
    assert.match(t, /Por cômodo Nenhum item pendente com cômodo\. Por equipamento Nenhum item pendente com equipamento\.$/);
    assert.deepEqual(sections(p), ["Resumo", "Por lista", "Por cômodo", "Por equipamento"]);
    assert.doesNotMatch(render(p._renderCharts()).html, /g-split/, "one list: no split bar");
  });

  // 2.150.0 (o dono, com o print dos Gráficos: "no gráfico do resolvia faltou um resumo, igual dos outros apps")
  it("2.150.0: the Resumo on top, the whole width, with the numbers", () => {
    const p = new Panel(LISTS(), { rooms: ROOMS_STATE() });
    const t = text(p._renderCharts());
    // 2.159.0: as Concluídas dos últimos 7 dias, do histórico (antes de ele chegar, «–»)
    assert.match(t, /‹ Mais Resumo 6 Pendentes em 2 listas – Concluídos em 7 dias 1 Atrasado 1 Para hoje Por lista/);
    const h = render(p._renderCharts()).html;
    assert.match(h, /<div class="panel g-panel g-full" id="g-resumo">/);
    assert.match(h, /<div class="g-kpis" style="--k:4">/);
    assert.match(h, /<div class="g-kpi late">/, "late ones in red");
    // 2.151.0 (o dono: "faltou uns icones nesses cards de resumo, de todos os apps"; o anel em todo «X de Y")
    assert.equal((h.match(/<span class="g-kpi-ic">/g) || []).length, 4, "um ícone em cada cartão");
    assert.doesNotMatch(h, /g-kpi-anel|com-anel/, "2.159.0: as Concluídas não são mais «X de Y» (as marcadas que ainda estavam na lista)");
    const q = new Panel(LISTS(), { due: false, ext: { "todo.casa": { "consertar a pia": true } } });
    assert.match(text(q._renderCharts()), /Resumo 6 Pendentes em 2 listas – Concluídos em 7 dias 2 Listas 1 Serviço externo Por lista/, "without deadlines: the lists and who is from outside");
    const r = new Panel([list("todo.casa", [item("a")])], { due: false });
    assert.match(text(r._renderCharts()), /Resumo 1 Pendente em 1 lista – Concluídos em 7 dias 1 Lista Por lista/);
    assert.match(render(r._renderCharts()).html, /--k:3/);
    assert.match(chartStyles, /\.g-grid > \.g-panel\.g-full \{ grid-column: 1 \/ -1; \}/);
    assert.match(chartStyles, /\.g-kpis \{ grid-template-columns: repeat\(var\(--k, 4\), minmax\(0, 1fr\)\); \}/);
  });

  it("nothing pending: Nada pendente", () => {
    const p = new Panel([list("todo.casa", [done("a")]), list("todo.oculta", [item("b")], { hidden: true })]);
    assert.equal(text(p._renderCharts()), "Gráficos Nada pendente ‹ Mais Nada pendente");
    assert.deepEqual(sections(p), []);
  });

  it("a tap: a list opens it; a room, an equipment or Serviço externo, Buscar with the word; a deadline, Sugestões (the start, 2.48.0)", () => {
    const p = new Panel(LISTS(), { rooms: ROOMS_STATE(), ext: { "todo.casa": { "consertar a pia": "Encanador" } } });
    p._searchDone = true;
    p._searchRooms = p._searchEquips = p._searchExt = false;
    click(p._renderCharts(), "Casa: 4 pendentes");
    assert.deepEqual(p.went, ["/lista/todo.casa"]);
    click(p._renderCharts(), "Cozinha: 3 pendentes");
    assert.deepEqual([p._query, p._searchDone, p._searchRooms, p._searchEquips, p.went[1]], ["Cozinha", false, true, false, "/buscar"]);
    click(p._renderCharts(), "Geladeira: 2 pendentes");
    assert.deepEqual([p._query, p._searchEquips, p._searchExt], ["Geladeira", true, false]);
    click(p._renderCharts(), "Serviço externo: 1 pendente");
    assert.deepEqual([p._query, p._searchExt], ["Serviço externo", true]);
    click(p._renderCharts(), "Atrasados: 1 pendente");
    assert.equal(p.went.at(-1), "");
    assert.deepEqual(p.haptics, ["light", "light", "light"]);
    const tappable = labels(p._renderCharts());
    assert.ok(!tappable.some((l) => /^Sem prazo|^Nós mesmos/.test(l)), `Sem prazo and Nós mesmos open nothing (${tappable})`);
  });

  it("many lists: the 6 with the most, “+3 listas” with their pending, and Ver menos", () => {
    const lists = Array.from({ length: 9 }, (_, k) => list(`todo.l${k}`, Array.from({ length: 9 - k }, (_, j) => item(`i${j}`)), { name: `Lista ${k}`, noDue: true }));
    const p = new Panel(lists);
    let t = text(p._renderCharts());
    assert.match(t, /Lista 5 4 \+3 listas 6$/, "3 + 2 + 1 folded");
    assert.doesNotMatch(t, /Lista 6/);
    let h = render(p._renderCharts()).html;
    assert.equal((h.match(/<i class="[^"]*" style="flex:/g) || []).length, 7, "the split bar: 6 lists and the rest");
    assert.match(h, /aria-expanded="false"/);
    click(p._renderCharts(), "+3 listas 6");
    t = text(p._renderCharts());
    assert.match(t, /Lista 8 1 Ver menos$/);
    h = render(p._renderCharts()).html;
    assert.match(h, /g-more open" aria-expanded="true"/);
    assert.equal((h.match(/<i class="[^"]*" style="flex:/g) || []).length, 9);
    click(p._renderCharts(), "Ver menos");
    assert.match(text(p._renderCharts()), /\+3 listas 6$/);
    assert.ok(p.updates >= 2);
  });

  it("many rooms fold too", () => {
    const comodos = Array.from({ length: 8 }, (_, k) => ({ id: `c${k}`, nome: `Cômodo ${k}` }));
    const map = { "todo.casa": Object.fromEntries(comodos.map((c, k) => [`t${k}`, c.id])) };
    const p = new Panel([list("todo.casa", comodos.map((c, k) => item(`t${k}`)), { noDue: true })], { rooms: ROOMS_STATE({ comodos, map, equips_on: false }) });
    assert.match(text(p._renderCharts()), /Cômodo 5 1 \+2 cômodos 2$/);
  });

  it("who does it: only from outside (no split bar), and how many others besides the first name", () => {
    const ext = { "todo.casa": { a: "Pintor", b: "Pintor", c: "Eletricista", d: "Encanador", e: true } };
    const p = new Panel([list("todo.casa", ["a", "b", "c", "d", "e"].map((s) => item(s)), { noDue: true })], { ext });
    assert.match(text(p._renderCharts()), /Quem faz Serviço externo Pintor \+2 5 100%$/, "no list with deadlines: no signal");
    assert.doesNotMatch(render(p._renderCharts()).html.split('id="g-quem"')[1], /g-split/);
    const q = new Panel([list("todo.casa", [item("a"), item("b")], { noDue: true })], { ext: { "todo.casa": { a: true } } });
    assert.match(text(q._renderCharts()), /Quem faz Nós mesmos 1 50% Serviço externo 1 50%$/, "no name: nothing beside it");
    q._app_ = { ext_off: true };
    assert.doesNotMatch(text(q._renderCharts()), /Quem faz|Serviço externo/, "Serviços externos off: no Quem faz");
  });

  it("the bars: the biggest full, the others in proportion, a sliver for very little", () => {
    const p = new Panel([list("todo.a", Array.from({ length: 300 }, (_, k) => item(`a${k}`)), { noDue: true }), list("todo.b", [item("b")], { noDue: true })]);
    const h = render(p._renderCharts()).html;
    assert.deepEqual([...h.matchAll(/class="g-bar"><i style="width:(\d+)%"/g)].map((m) => +m[1]), [100, 1]);
    assert.match(h, /style="--c:#62B5FF;--ci:#0B67A8;--cs:/, "each list in its color");
    p._dark = true;
    assert.match(render(p._renderCharts()).html, /--ci:#62B5FF;/, "dark: the bright one");
  });

  it("the styles: the colors of Prazos, light and dark, and two columns on the computer", () => {
    assert.match(chartStyles, /\.k-late \{ --c: var\(--rv-late\)/);
    assert.match(chartStyles, /:host\(\[dark\]\) \{ --g-today/);
    // 2.121.0 (o dono: "deixar as bordas ficarem do mesmo tamanho"): uma grade de duas colunas, os dois de uma linha com a
    // altura do maior, o fechado só com o título
    assert.match(chartStyles, /@media \(min-width: 1000px\)[\s\S]*\.g-grid \{ display: grid; grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);[^}]*align-items: stretch; \}/);
    assert.match(chartStyles, /\.g-grid > \.g-panel\.fechada \{ align-self: start; \}/);
    assert.doesNotMatch(chartStyles, /column-count/);
    for (const k of ["week", "later", "none", "house", "rest"]) assert.doesNotMatch(chartStyles.match(new RegExp(`\\.k-${k} \\{[^}]*\\}`))[0], /accent/, `${k}: not the accent (the Cor do dia can be red)`);
  });
});

// ------------------------------------------------------------------ 2.159.0: the charts of the history
// (o dono: «gráficos que realmente importam, que tragam coisas boas ou ruins»)

import { tendencias } from "../resolvia/rootfs/app/lib/tendencias.js";

describe("charts: the history (2.159.0)", () => {
  beforeEach(() => mock.timers.enable({ apis: ["Date"], now: NOW }));
  afterEach(() => mock.timers.reset());
  const DIA = 86400000;
  const T = NOW.getTime();
  const IDS = ["todo.casa", "todo.compras"];
  const HIST = (n, over = {}) => {
    const dias = {};
    for (let k = n - 1; k >= 0; k--) dias[ymd(-k)] = { l: { "todo.casa": { p: 4, a: k < 7 ? 3 : 1, c: 2, f: 1 }, "todo.compras": { p: 2, a: 0 } }, q: {} };
    const feitas = [
      { em: T - DIA, l: "todo.casa", u: "1", q: "Ana" },
      { em: T - 2 * DIA, l: "todo.casa", u: "2", q: "Beto" },
      { em: T - 3 * DIA, l: "todo.casa", u: "3", q: "Ana" },
      { em: T - 3 * DIA, l: "todo.casa", u: "4" },
      { em: T - 5 * DIA, l: "todo.casa", u: "r", r: "rg1", n: "Regar as plantas", ok: true },
      { em: T - 2 * DIA, l: "todo.casa", u: "r", r: "rg1", n: "Regar as plantas", ok: false },
      { em: T - 2 * DIA, l: "todo.casa", u: "s", r: "rg2", n: "Tirar o lixo" },
    ];
    return { inicio: ymd(-(n - 1)), dias, feitas, ...over };
  };
  const IDADES = { "todo.casa": { a: T - DIA, b: T - 10 * DIA, c: T - 40 * DIA }, "todo.compras": { d: T - 2 * DIA } };
  const hist = (n, over = {}, extra = {}) => tendencias({ hist: HIST(n, over), idades: IDADES, idadesInicio: T - 40 * DIA, ids: IDS, now: T, ...extra });
  const panel = (h, opts) => {
    const p = new Panel(LISTS(), opts);
    p._hist = h;
    return p;
  };

  it("loads from the server the lists on screen; again only after a minute or other lists; an error keeps what is there", async () => {
    const h1 = hist(30);
    let answer = h1;
    const p = new Panel(LISTS());
    p.hass = fakeHass({ "resolvia/historico/get": () => (answer instanceof Error ? Promise.reject(answer) : answer) });
    p._histLoad(T);
    p._histLoad(T);
    assert.equal(p.hass.calls.length, 1, "one at a time");
    await new Promise((r) => setImmediate(r));
    assert.deepEqual(p.hass.calls[0], { type: "resolvia/historico/get", ids: ["todo.casa", "todo.compras"] });
    assert.equal(p._hist, h1);
    p._histLoad(T + 59000);
    assert.equal(p.hass.calls.length, 1, "within the minute: what it has");
    answer = new Error("caiu");
    p._histLoad(T + 61000);
    await new Promise((r) => setImmediate(r));
    assert.equal(p.hass.calls.length, 2);
    assert.equal(p._hist, h1, "an error: the charts stay");
    p.lists = p.lists.slice(1);
    answer = hist(3);
    p._histLoad(T + 62000);
    await new Promise((r) => setImmediate(r));
    assert.deepEqual(p.hass.calls[2].ids, ["todo.compras"], "other lists: at once");
    assert.equal(p._hist.historico, 3);
  });

  it("2.174.0: the server does not answer and there is no history: one request a minute, the reason and Tentar de novo", async () => {
    let answer = new TypeError("Failed to fetch");
    const p = new Panel(LISTS());
    p.hass = fakeHass({ "resolvia/historico/get": () => (answer instanceof Error ? Promise.reject(answer) : answer) });
    const espera = () => new Promise((r) => setImmediate(r));
    p._histLoad(T);
    await espera();
    p._histLoad(T + 1000);
    await espera();
    assert.equal(p.hass.calls.length, 1, "drawing the screen again asks nothing");
    assert.match(text(p._renderCharts()), /Alguns gráficos não abriram\. Sem conexão com o Home Assistant\. ?Tentar de novo/);
    assert.ok(sections(p).includes("Por lista"), "the ones made here are there");
    click(p._renderCharts(), "Tentar de novo");
    answer = hist(30);
    p._histLoad(T + 2000);
    await espera();
    assert.equal(p.hass.calls.length, 2, "the tap asks at once");
    assert.doesNotMatch(text(p._renderCharts()), /não abriram/);
    assert.ok(sections(p).includes("Criados × concluídos por semana"));
  });

  it("the trend first, then where the pending are; who did it and the repeated ones after Por prazo", () => {
    const p = panel(hist(30), { rooms: ROOMS_STATE(), ext: { "todo.casa": { "chamar o eletricista": "Eletricista" } } });
    assert.deepEqual(sections(p), ["Resumo", "Atrasados ao longo do tempo", "Criados × concluídos por semana", "Idade dos itens pendentes", "Por lista", "Por cômodo", "Por equipamento", "Por prazo", "Concluídos por pessoa", "Repetidos: em dia × atrasados", "Quem faz"]);
    const t = text(p._renderCharts());
    assert.match(t, /Atrasados ao longo do tempo Crescendo: 3 hoje, 1 há 7 dias 3 \d+\/\d+ Hoje Criados × concluídos/);
    assert.match(t, /Criados × concluídos por semana A fila cresceu: \d+ a mais em 4 semanas( \d+\/\d+)+ Criados \d+ Concluídos \d+ Criados conta também os repetidos que voltaram\. Idade/);
    assert.match(t, /Idade dos itens pendentes 2 parados há mais de 30 dias|Idade dos itens pendentes 1 parado há mais de 30 dias/);
    assert.match(t, /Até 7 dias 2 50% De 8 a 30 dias 1 25% Mais de 30 dias 1 25%/);
    assert.match(t, /Concluídos por pessoa Nas últimas 4 semanas\. Ana 2 Beto 1 Sem saber quem: 4/);
    assert.match(t, /Repetidos: em dia × atrasados 1 atrasado e 1 em dia Regar as plantas 1 em dia · 1 atrasado 2 Tirar o lixo 1 sem prazo 1 Nos últimos 90 dias\./);
    const h = render(p._renderCharts()).html;
    assert.match(h, /<p class="g-sinal ruim">/);
    assert.match(h, /<div class="g-linha ruim" role="img" aria-label="Atrasados por dia: [^"]+">/);
    assert.match(h, /<polyline class="g-traco" points="0\.0,[\d.]+ /);
    assert.match(h, /<div class="g-cols" role="img" aria-label="Por semana: até /);
    assert.match(h, /<i class="k-criadas" style="height:\d+%"><\/i><i class="k-feitas" style="height:\d+%"><\/i>/);
    assert.match(h, /class="g-row\s+bare duo"/);
    assert.match(h, /<b>Regar as plantas<\/b><small>1 em dia · 1 atrasado<\/small><\/span>\s*<span class="g-n">2<\/span>/, "2.177.0 (RE-T37): o total na cor do texto; o vermelho é a parte atrasada da barra");
    assert.match(h, /<i class="k-feitas" style="width:50%"><\/i><i class="k-late" style="width:50%"><\/i>/);
    assert.match(h, /class="g-row\s+with-pct k-late"/, "more than 30 days in red");
  });

  it("2.175.0 (FA-X09): each person in the color of the CronologIA, in the light and in the dark; without one, the first free of the palette", () => {
    const p = panel(hist(30, {}, { pessoas: [{ nome: "Ana Lima", pet: false, cor: "menta" }, { nome: "Rex", pet: true, cor: "vermelho" }] }));
    const barra = (nome) => new RegExp(`<div class="g-row[^"]*" style="([^"]*)">\\s*<span class="g-name"><b>${nome}</b>`).exec(render(p._renderCharts()).html)[1];
    for (const escuro of [false, true]) {
      p._dark = escuro;
      assert.equal(barra("Ana"), colorVars(colorById("menta"), escuro));
      assert.equal(barra("Beto"), colorVars(colorById("coral"), escuro), "the red is Rex's");
    }
    p._hist = { ...p._hist, pessoas: { ...p._hist.pessoas, linhas: [{ nome: "Ana", n: 2, semana: 1 }] } };
    assert.equal(barra("Ana"), "", "a server from before (the screen updates first): the color of the app");
  });

  it("the Resumo: the done of 7 days and the created beside; green when the queue moves; since when, at the start", () => {
    const p = panel(hist(30));
    assert.match(text(p._renderCharts()), /Resumo 6 Pendentes em 2 listas 7 Concluídos em 7 dias · 14 criados 1 Atrasado/);
    const bom = panel({ ...hist(30), feitas7: 9, criadas7: 9 });
    assert.match(render(bom._renderCharts()).html, /<div class="g-kpi bom">/);
    const novo = panel(hist(3));
    assert.match(text(novo._renderCharts()), new RegExp(`Resumo 6 Pendentes em 2 listas 3 Concluídos desde ${curto(ymd(-2))} 1 Atrasado`));
    const uma = panel({ ...hist(30), feitas7: 1 });
    assert.match(text(uma._renderCharts()), /em 2 listas 1 Concluído em 7 dias/);
  });

  it("few days: «Ainda juntando dados», never an empty chart; without who or repeated, says when it comes", () => {
    const p = panel(hist(3, { feitas: [] }));
    const t = text(p._renderCharts());
    assert.match(t, /Atrasados ao longo do tempo Ainda juntando dados: o gráfico aparece com 1 semana de histórico\./);
    assert.match(t, /Criados × concluídos por semana Ainda juntando dados: o gráfico aparece com 2 semanas de histórico\./);
    assert.match(t, /Concluídos por pessoa Ainda juntando dados: o gráfico aparece quando o app souber quem concluiu um item\./);
    assert.match(t, /Repetidos: em dia × atrasados Ainda juntando dados: o gráfico aparece quando um item que se repete for concluído\./);
    assert.doesNotMatch(render(p._renderCharts()).html, /g-traco|g-cols/);
    const off = panel(hist(30, {}, { repete: false }), { due: false });
    assert.deepEqual(sections(off), ["Resumo", "Criados × concluídos por semana", "Idade dos itens pendentes", "Por lista", "Concluídos por pessoa"], "no deadlines: no line; Repetir off: no repeated");
    const semIdade = panel({ ...hist(30), idades: { ...hist(30).idades, faixas: hist(30).idades.faixas.map((f) => ({ ...f, n: 0 })), desde: null } });
    assert.ok(!sections(semIdade).includes("Idade dos itens pendentes"));
  });

  it("Por lista: the late ones and how much it changed in 7 days", () => {
    const h = hist(30);
    h.listas = { "todo.casa": { d7: 2 }, "todo.compras": { d7: -1 } };
    assert.match(text(panel(h)._renderCharts()), /Por lista Crescendo em 7 dias: Casa \+2 Casa 1 atrasado · 2 a mais em 7 dias 4 Compras 1 a menos em 7 dias 2/);
    // 2.162.0: o sinal do alto: crescendo (ruim), diminuindo (bom), igual (neutro)
    assert.match(render(panel(h)._renderCharts()).html.split('id="g-listas"')[1], /^[^]*?<p class="g-sinal ruim">/);
    h.listas = { "todo.casa": { d7: -2 }, "todo.compras": { d7: 1 } };
    assert.match(text(panel(h)._renderCharts()), /Por lista Diminuindo em 7 dias: Casa −2 Casa/);
    h.listas = { "todo.casa": { d7: 0 } };
    assert.match(text(panel(h)._renderCharts()), /Por lista Igual a 7 dias atrás Casa 1 atrasado 4/);
  });

  it("2.162.0: Por cômodo e Por equipamento: the change in 7 days (by id, from the history) and the signal; without it, the late ones only", () => {
    const h = hist(30);
    h.lugares = { comodos: { cozinha: 2, sala: 1, banheiro: -1 }, equipamentos: { geladeira: -1, ar: 0 } };
    const t = text(panel(h, { rooms: ROOMS_STATE() })._renderCharts());
    assert.match(t, /Por cômodo Crescendo em 7 dias: Cozinha \+2, Sala \+1 Cozinha 1 atrasado · 2 a mais em 7 dias 3 Sala 1 atrasado · 1 a mais em 7 dias 1 Sem cômodo: 3/);
    assert.match(t, /Por equipamento Diminuindo em 7 dias: Geladeira −1 Geladeira Cozinha · 1 atrasado · 1 a menos em 7 dias 2 Ar-condicionado Sala · 1 atrasado 1/);
    h.lugares = { comodos: null, equipamentos: {} };
    const sem = text(panel(h, { rooms: ROOMS_STATE() })._renderCharts());
    assert.match(sem, /Por cômodo Cozinha 1 atrasado 3 Sala 1 atrasado 1 Sem cômodo: 3 Por equipamento Geladeira Cozinha · 1 atrasado 2/, "no snapshot of 7 days ago: no signal, no change");
    delete h.lugares;
    assert.match(text(panel(h, { rooms: ROOMS_STATE() })._renderCharts()), /Por cômodo Cozinha 1 atrasado 3/, "a history of before 2.162.0");
  });

  it("nothing pending: Nada pendente, and the history still there", () => {
    const p = new Panel([list("todo.casa", [done("a")])]);
    p._hist = hist(30);
    const t = text(p._renderCharts());
    assert.match(t, /^Gráficos Nada pendente ‹ Mais Nada pendente Atrasados ao longo do tempo/);
    assert.deepEqual(sections(p), ["Atrasados ao longo do tempo", "Criados × concluídos por semana", "Concluídos por pessoa", "Repetidos: em dia × atrasados"]);
  });

  it("many people and repeated ones fold like the lists", () => {
    const feitas = [];
    for (let k = 0; k < 9; k++) {
      feitas.push({ em: T - DIA, l: "todo.casa", u: `p${k}`, q: `Pessoa ${k}` });
      feitas.push({ em: T - DIA, l: "todo.casa", u: `r${k}`, r: `rg${k}`, n: `Tarefa ${k}`, ok: true });
    }
    const p = panel(hist(30, { feitas }));
    const t = text(p._renderCharts());
    assert.match(t, /\+3 pessoas 3/);
    assert.match(t, /\+3 itens 3/);
  });

  it("the styles: green and red of the signals, the line, the columns", () => {
    assert.match(chartStyles, /\.g-sinal\.ruim/);
    assert.match(chartStyles, /\.g-sinal\.bom/);
    assert.match(chartStyles, /\.g-linha/);
    assert.match(chartStyles, /\.g-cols/);
    assert.match(chartStyles, /\.k-feitas/);
    assert.match(chartStyles, /\.g-kpi\.bom/);
    assert.equal(curto("2026-01-05"), "5/1");
  });
});
