// frontend/src/suggest.js: Agora (Sugestões up to 2.59: what to resolve now), Comece por aqui (automatic or by the AI)
// and Ordem dos cartões (2.60.0).
import "./_lit.mjs";
import { describe, it, beforeEach, afterEach, mock } from "node:test";
import assert from "node:assert/strict";
import { text, click, fire, labels, controls, render, fakeHass, hostOf } from "./_lit.mjs";
import { html } from "../frontend/vendor/lit-all.min.js";
import { FilaMixin } from "../frontend/src/fila.js";
import { SuggestMixin, ageText, NOW_CARDS, nowOrder } from "../frontend/src/suggest.js";
import { PointsMixin } from "../frontend/src/points.js";
import { RoomsMixin } from "../frontend/src/rooms.js";
import { ExternalMixin } from "../frontend/src/external.js";
import { F, colorById, dueInfo } from "../frontend/src/util.js";
import { local } from "./_helpers.mjs";

const NOW = local(2026, 11, 2, 10);
const DAY = 86400000;
const ago = (d) => NOW.getTime() - d * DAY;
const ymd = (d) => {
  const x = new Date(NOW.getTime() + d * DAY);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
};
const RW = F.CREATE | F.UPDATE | F.DELETE;
// pending and done counted as the panel does (resolvia-panel.js), for the summary of Agora (2.125.0)
const list = (id, items, over = {}) => {
  const its = items.map((x, k) => (typeof x === "string" ? { uid: `${id}-${k}`, summary: x, status: "needs_action" } : { uid: `${id}-${k}`, status: "needs_action", ...x }));
  const done = its.filter((i) => i.status === "completed").length;
  return { id, name: id.replace("todo.", ""), icon: "list", color: colorById("vermelho"), features: RW, canDue: true, items: its, pending: its.length - done, done, ...over };
};
// 2.125.0: the summary beside the notebook page with no deadline anywhere
const SEM_PRAZOS = "Atrasados Nada atrasado Para hoje Nada para hoje Próximo prazo Sem prazos marcados";

/** The window of Ordem dos cartões, for the drag: the rows (40 px each, or altos), one under the other, seen from top (the title, that stays) to bottom (the foot). */
const janelaDe = (ids, { altos = ids.map(() => 40), top = 0, bottom = altos.reduce((n, a) => n + a, 0) } = {}) => {
  const alto = bottom - top;
  const sheet = {
    scrollTop: 0,
    clientHeight: alto,
    scrollHeight: Math.max(alto, altos.reduce((n, a) => n + a, 0)),
    getBoundingClientRect: () => ({ top: top - 60, bottom: bottom + 80 }),
    querySelector: (q) => ({ getBoundingClientRect: () => (/sheet-head/.test(q) ? { bottom: top } : { top: bottom }) }),
  };
  const parent = {};
  const rows = ids.map((id, k) => ({
    dataset: { card: id },
    style: {},
    parentElement: parent,
    closest: () => sheet,
    classList: { s: new Set(), add(...c) { c.forEach((x) => this.s.add(x)); }, remove(...c) { c.forEach((x) => this.s.delete(x)); } },
    getBoundingClientRect: () => ({ top: top + altos.slice(0, k).reduce((n, a) => n + a, 0) - sheet.scrollTop, height: altos[k] }),
  }));
  parent.querySelectorAll = () => rows;
  return { rows, sheet };
};
const alca = (row) => {
  const on = {};
  return { on, closest: () => row, setPointerCapture() { throw new Error("sem captura"); }, addEventListener: (n, f) => (on[n] = f), removeEventListener: (n) => delete on[n] };
};
/** The frames of the screen, by hand (node has none): roda(n) runs n of them; espera() says whether one is waiting. */
const quadros = (t) => {
  const antes = [globalThis.requestAnimationFrame, globalThis.cancelAnimationFrame];
  let prox = null;
  globalThis.requestAnimationFrame = (f) => ((prox = f), 1);
  globalThis.cancelAnimationFrame = () => (prox = null);
  t.after(() => ([globalThis.requestAnimationFrame, globalThis.cancelAnimationFrame] = antes));
  return {
    espera: () => !!prox,
    roda(n) {
      for (let i = 0; i < n && prox; i++) {
        const f = prox;
        prox = null;
        f();
      }
    },
  };
};

class Base extends hostOf(PointsMixin, RoomsMixin, ExternalMixin) {
  constructor(lists, answers = {}) {
    super(fakeHass(answers));
    this.hass.resolvia = {};
    this.lists = lists;
    this._recent = new Set();
    this.rules = {};
    this.aiOn = false;
    this.ai = { ready: true };
  }
  // 2.179.0: o «Vamos começar» (_comecar): o dados-aviso.js e o charts.js do painel
  _dadosNaoAbriu() {
    return false;
  }
  _administra() {
    return this.admin !== false;
  }
  _histLoad() {}
  _newList() {
    this.nova = true;
  }
  _visible() {
    return this.lists.filter((l) => !l.hidden);
  }
  get _L() {
    return this.lists;
  }
  _canNewList() {
    return this.admin !== false;
  }
  _renderNewList() {
    return this._canNewList() ? html`<button @click=${() => (this.nova = true)}>Nova lista</button>` : "";
  }
  _list(id) {
    return this.lists.find((l) => l.id === id);
  }
  _ruleFor(listId, item) {
    return this.rules[`${listId}|${item.uid}`] || null;
  }
  _aiOn() {
    return this.aiOn;
  }
  _aiInfo() {
    return this.ai;
  }
  _renderItem(l, i, o) {
    return html`<div class="it">${i.summary} (${o.why})</div>`;
  }
  _renderPageHead(title, o) {
    return html`<h1>${title}</h1>${o ? html`<p>${o.text}</p>` : ""}`;
  }
  // 2.97.0: the notebook page of the panel (resolvia-panel.js › _renderHero)
  _renderHero() {
    const n = this._visible().reduce((k, l) => k + l.items.filter((i) => i.status !== "completed").length, 0);
    return html`<div class="hero">Folha ${n}</div>`;
  }
  // 2.127.0: the Procurar of the panel (resolvia-panel.js › _renderHomeSearch), above the summary
  _renderHomeSearch() {
    return html`<form class="home-search"></form>`;  // sem texto: as contas do texto da tela ficam as mesmas
  }
  _go(path) {
    this.went = path;
  }
  // 2.112.0: o Abrir tudo e o Fechar tudo do painel (resolvia-panel.js › _dobrarTudo); faltava aqui e os testes do Agora caíam
  _dobrarTudo(...args) {
    this.dobrar = args; // 2.120.0: o que o Agora pediu
    return "";
  }
  // the groups of what is due come from the panel (resolvia-panel.js › _dueSections)
  _dueSections() {
    return this.due || { cards: {}, coming: "", comingN: 0, rows: [], late: 0, today: 0 };
  }
  // 2.125.0: what the summary of Agora uses from the panel: the open items with a date, soonest first
  // (resolvia-panel.js › _dueRows), and the fold of a card (› _toggleFold)
  _dueRows(lists) {
    return lists
      .flatMap((l) => l.items.filter((i) => i.status !== "completed" && i.due).map((i) => ({ l, i, d: dueInfo(i.due) })))
      .sort((a, b) => a.d.at - b.d.at);
  }
  _toggleFold(head) {
    (this.folded ||= []).push(head);
  }
}
const Panel = FilaMixin(SuggestMixin(Base)); // 2.184.0: o cartão do que espera a conexão (fila.js)
const top = (p) => p._suggestions().top.map((r) => `${r.i.summary}: ${r.why}`);

beforeEach(() => mock.timers.enable({ apis: ["Date", "setTimeout"], now: NOW }));
afterEach(() => mock.timers.reset());

describe("suggest: ageText", () => {
  it("days, then weeks, months and years", () => {
    assert.deepEqual([1, 13, 14, 59, 60, 729, 730, 1500].map(ageText), ["1 dia", "13 dias", "2 semanas", "8 semanas", "2 meses", "24 meses", "2 anos", "4 anos"]);
  });
});

describe("suggest: which lists count", () => {
  it("only visible, available lists that can be changed; completed items don't count", () => {
    const p = new Panel([
      list("todo.a", ["x", { summary: "feito", status: "completed" }]),
      list("todo.b", ["y"], { unavailable: true }),
      list("todo.c", ["z"], { features: F.CREATE }),
      list("todo.d", ["w"], { hidden: true }),
      list("todo.e", [{ summary: "só feitos", status: "completed" }]),
      { id: "todo.f", name: "f", features: RW },
    ]);
    const s = p._suggestions();
    assert.deepEqual([s.pending, s.lists], [1, 1]);
    assert.deepEqual(s.top.map((r) => r.i.summary), ["x"]);
  });
  it("2.106.0: a shopping list is a list like the others (the owner: \"para o resolvia a lista de compras é só uma lista normal\")", () => {
    const p = new Panel([list("todo.mercado", ["leite", "ovos", "pão"], { icon: "shopping-cart" }), list("todo.feira", ["alface"], { icon: "shopping-cart" }), list("todo.casa", ["varrer"])]);
    p._ages = { "todo.mercado": { "todo.mercado-0": ago(20), "todo.mercado-1": ago(2) } };
    const s = p._suggestions();
    assert.equal(s.shopping, undefined);
    assert.deepEqual(s.top.map((r) => r.i.summary).sort(), ["alface", "leite", "ovos", "pão", "varrer"]);
    assert.equal(s.top[0].i.summary, "alface", "the last of its list first, as in any list");
    assert.equal(s.pending, 5);
  });
});

describe("suggest: the reasons", () => {
  it("age (from 3 days), the last of a list, 2 to go", () => {
    const p = new Panel([list("todo.a", ["velho", "novo", "c", "d"]), list("todo.b", ["sozinho"]), list("todo.c", ["um", "dois"])]);
    p._ages = { "todo.a": { "todo.a-0": ago(16), "todo.a-1": ago(2) } };
    assert.deepEqual(top(p), ["sozinho: É o último da lista", "velho: Na lista há 2 semanas", "um: Faltam 2 para zerar a lista", "dois: 2º da lista", "novo: 2º da lista"]); // 2.176.0 (RE-T35): o «Faltam 2» só na primeira
  });
  it("points, Voltou para fazer and dates someone set", () => {
    const p = new Panel([list("todo.a", ["a1", "Lavar louça", "repete", { summary: "atrasado", due: ymd(-2) }, { summary: "hoje", due: ymd(0) }, { summary: "amanhã", due: ymd(1) }])]);
    p._pts = { on: true, placar: { ativo: true }, points: { "todo.a": { "lavar louca": 20 } } };
    p.rules["todo.a|todo.a-2"] = { days: 7 };
    // the two strongest of the list first (at most 2 per list), then the rest of the top in order of strength
    assert.deepEqual(top(p), ["atrasado: A data já passou", "Lavar louça: Vale pontos", "hoje: Tem data para hoje", "repete: Voltou para fazer", "a1: Primeiro da lista"]);
  });
  it("tasks of the CronologIA say so (rotina atrasada, manutenção para hoje)", () => {
    const p = new Panel([list("todo.a", [{ summary: "r", due: ymd(-1) }, { summary: "m", due: ymd(0) }, "x", "y"])]);
    p._pts = { on: false, espelho: { "todo.a": { "todo.a-0": { tipo: "rotina", pontos: 5 }, "todo.a-1": { tipo: "manutencao", pontos: 0 } } } };
    assert.deepEqual(top(p).slice(0, 2), ["r: Rotina do CronologIA atrasada", "m: Manutenção do CronologIA para hoje"]);
  });
  it("2.175.0 (RE-T23): with Controlar prazos off (in the app or in the list) the date is no reason: not in the words, not in the order, not to the AI", async () => {
    const itens = [{ summary: "sem data" }, { summary: "atrasado", due: ymd(-2) }, { summary: "hoje", due: ymd(0) }];
    const p = new Panel([list("todo.a", itens, { noDue: true })], { "resolvia/ai/suggest": { picks: [] } });
    assert.deepEqual(top(p), ["sem data: Primeiro da lista", "atrasado: 2º da lista", "hoje: 3º da lista"], "the order of the list");
    await p._askAi();
    assert.deepEqual(p.hass.calls[0].items.map((i) => [i.texto, i.prazo, i.dias]), [["sem data", null, null], ["atrasado", null, null], ["hoje", null, null]]);
    const q = new Panel([list("todo.a", itens)], { "resolvia/ai/suggest": { picks: [] } });
    assert.equal(top(q)[0], "atrasado: A data já passou", "with it on, as always");
    await q._askAi();
    assert.deepEqual(q.hass.calls[0].items.map((i) => i.prazo), [null, -2, 0]);
  });
  it("a list without deadlines: the date is since when (Assim há …)", () => {
    const p = new Panel([list("todo.quebrados", [{ summary: "torneira", due: ymd(-21) }, "b", "c"], { canDue: false })]);
    assert.equal(p._ageOf(p.lists[0], p.lists[0].items[0]), 21);
    assert.equal(top(p)[0], "torneira: Assim há 3 semanas");
  });
  it("unknown ages: null, and the order of the list fills the top", () => {
    const p = new Panel([list("todo.a", ["primeiro", "segundo", "terceiro"])]);
    assert.equal(p._ageOf(p.lists[0], p.lists[0].items[0]), null);
    assert.deepEqual(top(p), ["primeiro: Primeiro da lista", "segundo: 2º da lista", "terceiro: 3º da lista"]);
  });
  it("at most 5, at most 2 of a list while other lists have reasons", () => {
    const lists = [list("todo.a", ["a1", "a2", "a3", "a4"]), list("todo.b", ["b1", "b2", "b3"]), list("todo.c", ["c1", "c2", "c3"])];
    const p = new Panel(lists);
    p._ages = Object.fromEntries(lists.map((l) => [l.id, Object.fromEntries(l.items.map((i) => [i.uid, ago(30)]))]));
    const t = p._suggestions().top.map((r) => r.l.id);
    assert.equal(t.length, 5);
    assert.ok(["todo.a", "todo.b", "todo.c"].every((id) => t.filter((x) => x === id).length <= 2));
  });
});

describe("suggest: the AI", () => {
  const lists = () => [list("todo.casa", ["Trocar lâmpada", { summary: "feito", status: "completed" }, { summary: "sem uid", uid: "" }]), list("todo.mercado", ["leite"], { icon: "shopping-cart" })];
  it("Sugerir com IA sends the pending items with what the app knows about them", async () => {
    const p = new Panel(lists(), { "resolvia/ai/suggest": { picks: [{ key: "todo.casa|todo.casa-0", motivo: "Rápido" }] } });
    p._ages = { "todo.casa": { "todo.casa-0": ago(10) } };
    p.rules["todo.casa|todo.casa-0"] = { days: 30 };
    p._ext = { "todo.casa": { "trocar lampada": "Eletricista" } };
    await p._askAi();
    const m = p.hass.calls[0];
    assert.equal(m.type, "resolvia/ai/suggest");
    assert.deepEqual(m.items, [
      { key: "todo.casa|todo.casa-0", lista: "casa", texto: "Trocar lâmpada", dias: 10, pontos: 0, repete: 30, comodo: "", equipamento: "", externo: "Eletricista", prazo: null },
      { key: "todo.mercado|todo.mercado-0", lista: "mercado", texto: "leite", dias: null, pontos: 0, repete: 0, comodo: "", equipamento: "", externo: "", prazo: null },
    ]);
    assert.deepEqual([p._aiBusy, p._aiAsking, p.haptics], [false, false, ["light"]]);
    assert.deepEqual(p._aiRows().map((r) => [r.i.summary, r.why, r.ai]), [["Trocar lâmpada", "Rápido", true]]);
    // Serviços externos off: the AI isn't told who from outside does it
    p._app_ = { ext_off: true };
    await p._askAi();
    assert.equal(p.hass.calls[1].items[0].externo, "");
  });
  it("at most 150 items; nothing pending, or already thinking: nothing is asked", async () => {
    const many = new Panel([list("todo.a", Array.from({ length: 200 }, (_, k) => `t${k}`))], { "resolvia/ai/suggest": { picks: [] } });
    await many._askAi();
    assert.equal(many.hass.calls[0].items.length, 150);
    const none = new Panel([list("todo.a", [{ summary: "x", status: "completed" }])]);
    await none._askAi();
    const busy = new Panel(lists());
    busy._aiBusy = true;
    await busy._askAi();
    assert.equal(none.hass.calls.length + busy.hass.calls.length, 0);
  });
  it("an AI that fails says why (or a default)", async () => {
    const p = new Panel(lists(), { "resolvia/ai/suggest": new Error("Sem cota") });
    await p._askAi();
    assert.equal(p._aiErr, "Sem cota");
    const q = new Panel(lists(), { "resolvia/ai/suggest": () => Promise.reject(null) });
    await q._askAi();
    assert.equal(q._aiErr, "Não consegui falar com a IA. Tente de novo.");
  });
  it("the picks: gone lists and items are left out; a resolved one stays only while recent", () => {
    const p = new Panel([...lists(), list("todo.oculta", ["x"], { hidden: true })]);
    p.lists[0].items[1].uid = "done1";
    p._aiPick = { picks: [{ key: "todo.casa|todo.casa-0" }, { key: "todo.casa|done1" }, { key: "todo.sumiu|x" }, { key: "todo.casa|nada" }, { key: "todo.oculta|todo.oculta-0" }] };
    assert.deepEqual(p._aiRows().map((r) => [r.i.summary, r.why]), [["Trocar lâmpada", "Escolhido pela IA"]]);
    p._recent.add("done1");
    assert.deepEqual(p._aiRows().map((r) => r.i.summary), ["Trocar lâmpada", "feito"]);
  });
  it("Voltar ao automático forgets the pick, even if the server doesn't answer", async () => {
    const p = new Panel(lists(), { "resolvia/ai/suggest/clear": new Error("x") });
    p._aiPick = { picks: [] };
    p._aiErr = "velho";
    await p._clearAi();
    assert.deepEqual([p._aiPick, p._aiErr, p.hass.calls[0].type], [null, null, "resolvia/ai/suggest/clear"]);
  });
  it("_loadSuggest: ages and the pick from the server; while it thinks, asks again in 3 s", async () => {
    let n = 0;
    const p = new Panel(lists(), { "resolvia/suggest/get": () => (n++ ? { ages: { a: 1 }, ai: { picks: [] }, busy: false } : { ages: {}, ai: null, busy: true }) });
    await p._loadSuggest();
    assert.equal(p._aiBusy, true);
    mock.timers.tick(3000);
    await new Promise((r) => setImmediate(r));
    assert.equal(n, 2);
    assert.deepEqual([p._ages, p._aiPick, p._aiBusy], [{ a: 1 }, { picks: [] }, false]);
  });
  it("_loadSuggest keeps the old ages when it fails, and keeps a pick being asked", async () => {
    const p = new Panel(lists(), { "resolvia/suggest/get": new Error("x") });
    await p._loadSuggest();
    assert.deepEqual(p._ages, {});
    const q = new Panel(lists(), { "resolvia/suggest/get": { ages: {}, ai: { picks: ["velho"] } } });
    q._aiAsking = true;
    q._aiPick = "novo";
    await q._loadSuggest();
    assert.deepEqual([q._aiPick, q._aiBusy], ["novo", true]);
  });
});

describe("suggest: the page", () => {
  it("nothing pending: the notebook page says it (2.97.0), with the summary beside it (2.125.0), without Ordem dos cartões", () => {
    assert.equal(text(new Panel([list("todo.a", [])])._renderSuggest()), `Agora Folha 0 Resumo ${SEM_PRAZOS} Mais cheia Nada pendente`);
  });
  it("2.175.0 (RE-T04): the house without lists: the first step is to create one (it said Tudo em dia); the numbers say when they come", () => {
    const p = new Panel([]);
    assert.equal(text(p._renderSuggest()), "Agora Vamos começar Crie a primeira lista da casa. Nova lista Importar backup"); // 2.179.0
    click(p._renderSuggest(), "Nova lista");
    assert.equal(p.nova, true);
    assert.equal(text(p._semLista("chart-column")), "Nenhuma lista ainda Os números aparecem com a primeira lista. Nova lista");
    p.admin = false;
    assert.equal(text(p._renderSuggest()), "Agora Crie a primeira lista Quem administra o Home Assistant pode criar.");
    p.hass.ha = false; // o app abriu com o Home Assistant fora: as listas ainda não vieram, e a faixa do alto já diz
    assert.equal(text(p._renderSuggest()), "Agora");
    const q = new Panel([list("todo.a", ["x"], { hidden: true })]);
    assert.match(text(q._renderSuggest()), /^Agora Nenhuma lista ativa /);
    click(q._renderSuggest(), "Listas");
    assert.equal(q.went, "/listas");
    assert.equal(new Panel([list("todo.a", [])])._semLista(), null);
  });
  it("Comece por aqui with the reasons; no card Compras (2.106.0): the shopping items there like the others", () => {
    const p = new Panel([list("todo.casa", ["Varrer", "Lavar"]), list("todo.mercado", ["leite", "ovos"], { icon: "shopping-cart" }), list("todo.feira", ["alface"], { icon: "shopping-cart" })]);
    p._ages = { "todo.mercado": { "todo.mercado-0": ago(15) } };
    const v = p._renderSuggest();
    const t = text(v);
    assert.ok(t.startsWith(`Agora Folha 5 Resumo ${SEM_PRAZOS} Mais cheia casa 2 pendentes Comece por aqui 5 leite (Na lista há 2 semanas · Faltam 2 para zerar a lista)`), t);
    assert.match(t, /alface \(É o último da lista\)/);
    assert.doesNotMatch(t, /Compras/);
    assert.doesNotMatch(t, /Sugerir com IA/, "AI off: no button");
    // 2.120.0 (o dono, com o print do Agora com o Comece por aqui: "opção de abrir e fechar tudo aqui também"): o Abrir
    // tudo e o Fechar tudo dos cartões, já com um cartão só; 2.136.0: ao lado do Procurar, sem a linha própria
    assert.deepEqual(p.dobrar, [".home-resumo > .mais-head, .fila > .mais-head, .now-cards .panel > .mais-head", false, 1]); // 2.152.0: e o Resumo
  });
  const dated = () => {
    const p = new Panel([list("todo.casa", [{ summary: "Pagar luz", due: ymd(-1) }, "Varrer", "Lavar", { summary: "Consertar", due: ymd(3) }])]);
    const items = p.lists[0].items;
    p.due = {
      cards: { late: html`<div>Atrasados 1</div>`, week: html`<div>Próximos 7 dias 1</div>` },
      coming: html`<div>Voltam sozinhas 1</div>`,
      comingN: 1,
      rows: [{ l: p.lists[0], i: items[0] }, { l: p.lists[0], i: items[3] }],
      late: 1,
      today: 0,
    };
    return p;
  };
  it("2.48.0: the start of the app: late and today first, then Comece por aqui (without them), then the rest of what is due", () => {
    const t = text(dated()._renderSuggest());
    assert.match(t, /^Agora Folha 4 Resumo Atrasados Pagar luz 1 .* Mais cheia casa 4 pendentes Atrasados 1 Comece por aqui 2 Varrer .* Lavar .* Próximos 7 dias 1 Voltam sozinhas 1 Ordem dos cartões$/);
    assert.doesNotMatch(t, /Comece por aqui.*Pagar luz/, "a late one is not repeated in Comece por aqui");
  });
  it("2.48.0: nothing pending but a task that comes back by itself: it shows", () => {
    const p = new Panel([list("todo.a", [])]);
    p.due = { cards: {}, coming: html`<div>Voltam sozinhas 1</div>`, comingN: 1, rows: [], late: 0, today: 0 };
    assert.equal(text(p._renderSuggest()), `Agora Folha 0 Resumo ${SEM_PRAZOS} Mais cheia Nada pendente Voltam sozinhas 1 Ordem dos cartões`);
  });
  it("2.125.0: the summary of the lists beside the notebook page (the owner: \"essas infos devem aparecer do lado do card bonitão ali no agora, igual o inventaria faz\")", () => {
    const p = dated();
    const { html: h } = render(p._renderSuggest());
    // the notebook page and the summary in the same .home-top, before the cards
    assert.match(h, /<div class="home-top"><div class="hero">Folha 4<\/div><div class="busca-linha agora-linha"><form class="home-search"><\/form>.*?<\/div><section class="panel home-resumo" id="home-resumo">\s*<div class="mais-head">.*?<h2>Resumo<\/h2><\/div>\s*<dl class="facts">/); // 2.127.0: o Procurar em cima do resumo; 2.136.0: com o Abrir tudo ao lado; 2.177.0: os três na mesma grade
    assert.ok(h.indexOf('class="home-top"') < h.indexOf('class="now-cards"'));
    const facts = p._renderHomeFacts(p._visible());
    // one row a fact: what is late (the first one and how many), for today, the next deadline (its day) and the fullest list
    const linhas = controls(facts).map((c) => c.text);
    assert.deepEqual(linhas, ["Atrasados Pagar luz 1", "Para hoje Nada para hoje", `Próximo prazo Consertar ${dueInfo(ymd(3)).text}`, "Mais cheia casa 4 pendentes"]);
    // what is there is a link (Tab stops); what says nothing is not
    assert.deepEqual(controls(facts).map((c) => /role="(\w+)"/.exec(c.attrs)[1] + /tabindex="(-?\d)"/.exec(c.attrs)[1]), ["link0", "group-1", "link0", "link0"]);
    assert.match(render(facts).html, /<span class="sec-ic late"/, "Atrasados in the color of late");
  });
  it("2.125.0: Atrasados and Para hoje go to their card on the same screen, opening it; Próximo prazo and Mais cheia open the list", () => {
    const p = new Panel([list("todo.casa", [{ summary: "Pagar luz", due: ymd(-1) }, { summary: "Regar", due: ymd(0) }, "Varrer"]), list("todo.pets", [{ summary: "Vacina", due: ymd(5) }])]);
    const head = { cabeca: true };
    const visto = [];
    let fechado = true;
    const card = { classList: { contains: (c) => c === "fechada" && fechado }, querySelector: (sel) => (sel === ":scope > .mais-head" ? head : null), scrollIntoView: (o) => visto.push(o) };
    const pedidos = [];
    p.renderRoot = { querySelector: (sel) => (pedidos.push(sel), card) };
    const facts = p._renderHomeFacts(p._visible());
    // closed: it opens (the tap on its heading) and comes into view
    click(facts, "Atrasados Pagar luz 1");
    assert.deepEqual(pedidos, ['.now-cards > .due-group[data-card="late"]']);
    assert.deepEqual(p.folded, [head]);
    assert.deepEqual(visto, [{ block: "start", behavior: "smooth" }]);
    assert.equal(p.went, undefined, "it stays on Agora");
    // open: only into view; by the keyboard, the Enter
    fechado = false;
    fire(facts, "Para hoje Regar 1", "keydown", { key: "Enter" });
    fire(facts, "Para hoje Regar 1", "keydown", { key: "a" });
    assert.deepEqual(pedidos.at(-1), '.now-cards > .due-group[data-card="today"]');
    assert.deepEqual([p.folded.length, visto.length], [1, 2]);
    // the other two open the list
    click(facts, `Próximo prazo Vacina ${dueInfo(ymd(5)).text}`);
    assert.equal(p.went, "/lista/todo.pets");
    click(facts, "Mais cheia casa 3 pendentes");
    assert.equal(p.went, "/lista/todo.casa");
    // no card on the screen (or no screen yet): nothing happens
    p.renderRoot = { querySelector: () => null };
    click(facts, "Atrasados Pagar luz 1");
    p.renderRoot = null;
    click(facts, "Atrasados Pagar luz 1");
    assert.deepEqual([p.folded.length, visto.length], [1, 2]);
  });
  it("2.125.0: a fact with nothing to show does nothing on a tap; with Controlar prazos off, Mais cheia and Resolvidos", () => {
    const p = new Panel([list("todo.casa", ["Varrer", { summary: "Lavar", status: "completed" }]), list("todo.pets", [{ summary: "Banho", status: "completed" }])]);
    const facts = p._renderHomeFacts(p._visible());
    p.renderRoot = { querySelector: () => assert.fail("no card is looked for") };
    click(facts, "Atrasados Nada atrasado");
    fire(facts, "Para hoje Nada para hoje", "keydown", { key: "Enter" });
    assert.equal(p.went, undefined);
    p._app_.due_off = true;
    assert.equal(text(p._renderHomeFacts(p._visible())), "Resumo Mais cheia casa 1 pendente Concluídos 2 itens");
  });
  it("2.60.0: nowOrder: every card, without repeats or unknowns; one missing goes after the one before it by default", () => {
    assert.deepEqual(nowOrder(null), NOW_CARDS);
    assert.deepEqual(nowOrder(["shopping", "x", "late", "late"]), ["late", "today", "start", "tomorrow", "week", "later", "coming"], "2.106.0: the Compras of before goes away");
    assert.deepEqual(nowOrder(["coming", "start"]), ["late", "today", "coming", "start", "tomorrow", "week", "later"]);
  });
  it("2.60.0: Ordem dos cartões: each person their order; dragging (2.117.0) and Voltar à ordem de sempre", () => {
    const p = dated();
    p.hass.user = { id: "u-ana", name: "Ana" };
    p._repeatOn = () => true;
    const v = p._renderSuggest();
    click(v, /^Ordem dos cartões$/);
    assert.equal(p._sheet, "cards");
    let sheet = p._renderCardsSheet();
    let t = text(sheet);
    assert.match(t, /^Ordem dos cartões A ordem do Agora e quais cartões aparecem, só para você\. Atrasados Hoje Sem nada agora Comece por aqui Amanhã Sem nada agora Próximos 7 dias Mais adiante Sem nada agora Voltam sozinhas Voltar à ordem de sempre$/);
    // 2.165.3 (o dono: «também deve ter o botão voltar ao original, o mesmo do resolvia»): sempre; na ordem de sempre, desativado
    assert.match(render(sheet).html, /<div class="sheet-actions"><button class="btn outline now-reset" disabled/);
    // 2.117.0 (o dono: "essa opção de subir e descer é muito ruim… arrastar e soltar"): a alça em cada card, sem Subir e Descer
    assert.ok(controls(sheet).some((c) => c.aria === "Arrastar Atrasados"));
    assert.ok(!controls(sheet).some((c) => /^(Subir|Descer) /.test(c.aria || "")));
    p._dropNowCard("start", "today");
    assert.deepEqual(p.prefs.at(-1), { now_order: { "u-ana": ["late", "start", "today", "tomorrow", "week", "later", "coming"] } });
    p._dropNowCard("late", "start");
    assert.deepEqual(p._nowOrder().slice(0, 3), ["start", "late", "today"]);
    assert.match(text(p._renderSuggest()), /^Agora .* Comece por aqui 2 .* Atrasados 1 Próximos 7 dias 1 Voltam sozinhas 1 Ordem dos cartões$/);
    // another person: the order of always
    p.hass.user = { id: "u-beto", name: "Beto" };
    assert.deepEqual(p._nowOrder(), NOW_CARDS);
    p.hass.user = { id: "u-ana", name: "Ana" };
    sheet = p._renderCardsSheet();
    click(sheet, /Voltar à ordem de sempre/);
    assert.deepEqual(p.prefs.at(-1), { now_order: null });
    assert.match(render(p._renderCardsSheet()).html, /<div class="sheet-actions"><button class="btn outline now-reset" disabled/);
  });
  it("2.165.3 (o dono: «No resolvia também opção de inativar um card»): the switch Mostrar; a card off leaves Agora, for that person only", () => {
    const p = dated();
    const ana = { id: "u-ana", name: "Ana" };
    p.hass.user = ana;
    p._repeatOn = () => true;
    p._renderSuggest();
    let sheet = p._renderCardsSheet();
    let h = render(sheet).html;
    // one switch a card, all on
    assert.equal((h.match(/aria-label="Mostrar /g) || []).length, 7);
    assert.match(h, /checked="true"[^>]*aria-label="Mostrar Atrasados"/);
    fire(sheet, "Mostrar Atrasados", "change", { target: { checked: false } });
    assert.deepEqual(p.prefs.at(-1), { now_hidden: { "u-ana": ["late"] } });
    // Agora without it; the Atrasados of the Resumo does not lead to it (no card to go to)
    let t = text(p._renderSuggest());
    assert.match(t, /Mais cheia casa 4 pendentes Comece por aqui 2 .* Próximos 7 dias 1 Voltam sozinhas 1 Ordem dos cartões$/);
    assert.doesNotMatch(t.split("Mais cheia")[1], /Atrasados/);
    assert.match(controls(p._renderHomeFacts(p._visible()))[0].attrs, /role="group"/);
    // in the sheet: muted and off; an empty one hidden: muted, without «Sem nada agora» (only the ones on and empty say it)
    sheet = p._renderCardsSheet();
    h = render(sheet).html;
    assert.match(h, /class="row nc-row off" data-card="late"/);
    assert.match(h, /checked="false"[^>]*aria-label="Mostrar Atrasados"/);
    fire(sheet, "Mostrar Hoje", "change", { target: { checked: false } });
    assert.deepEqual(p.prefs.at(-1), { now_hidden: { "u-ana": ["late", "today"] } });
    assert.match(text(p._renderCardsSheet()), /só para você\. Atrasados Hoje Comece por aqui Amanhã Sem nada agora/);
    // another person: nothing hidden
    p.hass.user = { id: "u-beto", name: "Beto" };
    assert.equal(p._nowHidden().size, 0);
    assert.match(text(p._renderSuggest()), /Mais cheia casa 4 pendentes Atrasados 1 Comece por aqui/);
    p.hass.user = ana;
    // Voltar à ordem de sempre: only the order; the hidden stay hidden
    p._dropNowCard("start", "late");
    click(p._renderCardsSheet(), /Voltar à ordem de sempre/);
    assert.deepEqual(p.prefs.at(-1), { now_order: null });
    assert.deepEqual([...p._nowHidden()], ["late", "today"]);
    // the switch brings them back; none hidden: the setting goes away (an unknown id saved is ignored)
    fire(p._renderCardsSheet(), "Mostrar Atrasados", "change", { target: { checked: true } });
    fire(p._renderCardsSheet(), "Mostrar Hoje", "change", { target: { checked: true } });
    assert.deepEqual(p.prefs.at(-1), { now_hidden: null });
    assert.match(text(p._renderSuggest()), /Mais cheia casa 4 pendentes Atrasados 1 Comece por aqui/);
    // 2.185.0: every card with something hidden: the phrase of the Gráficos in their place, and the button stays
    p._app_.now_hidden = { "u-ana": [...NOW_CARDS] };
    assert.match(text(p._renderSuggest()), /Todos os cartões estão escondidos\. Mostre algum em Ordem dos cartões\. Ordem dos cartões$/);
    p._app_.now_hidden = { "u-ana": NOW_CARDS.filter((id) => id !== "start") };
    assert.doesNotMatch(text(p._renderSuggest()), /estão escondidos/);
    p._app_.now_hidden = { "u-ana": ["shopping", "week"], "u-beto": ["late"] };
    assert.deepEqual([...p._nowHidden()], ["week"]);
    fire(p._renderCardsSheet(), "Mostrar Próximos 7 dias", "change", { target: { checked: true } });
    assert.deepEqual(p.prefs.at(-1), { now_hidden: { "u-beto": ["late"] } }, "the others keep theirs");
    // Controlar prazos off: its cards are not in the list, as before
    p._app_.due_off = true;
    assert.deepEqual(labels(p._renderCardsSheet(), "change"), ["Mostrar Comece por aqui"]);
  });
  it("2.185.0: near the title or the foot, that stay, the window scrolls by itself: the last row gets to the top in one go", (t) => {
    const p = dated();
    const q = quadros(t);
    const soltos = [];
    const pega = (row, clientY) => {
      const h = alca(row);
      p._cardDragStart({ button: 0, preventDefault() {}, currentTarget: h, clientY, pointerId: 1 }, (id, to) => soltos.push([id, to]));
      return h;
    };
    // 12 rows of 40 px in a window that shows 260 px of them, from the title (at 160) to the foot (at 420)
    const ids = [...Array(12).keys()].map((k) => `c${k}`);
    const { rows, sheet } = janelaDe(ids, { top: 160, bottom: 420 });
    sheet.scrollTop = 220; // at the end
    let h = pega(rows[11], 400); // the last one is against the foot: taking it there scrolls nothing
    q.roda(3);
    assert.deepEqual([sheet.scrollTop, rows[11].style.transform], [220, undefined]);
    h.on.pointermove({ clientY: 300 });
    q.roda(3);
    assert.equal(sheet.scrollTop, 220, "in the middle, nothing scrolls");
    h.on.pointermove({ clientY: 190 }); // 18 px into the edge: 3 px at a time; the row stays under the finger
    q.roda(1);
    assert.deepEqual([sheet.scrollTop, rows[11].style.transform], [217, "translateY(-213px)"]);
    h.on.pointermove({ clientY: 100 }); // over the title: faster, up to 10 px at a time
    q.roda(1);
    assert.equal(sheet.scrollTop, 207);
    q.roda(40);
    assert.equal(sheet.scrollTop, 0, "up to the beginning");
    h.on.pointerup();
    assert.deepEqual([soltos, q.espera()], [[["c11", "c0"]], false], "dropped at the top, and the window stops");
    // down, held over the foot: to the end and no further (the row past the foot would make the window grow)
    h = pega(rows[0], 180);
    h.on.pointermove({ clientY: 460 });
    sheet.scrollHeight += 60;
    q.roda(60);
    assert.equal(sheet.scrollTop, 220);
    h.on.pointercancel();
    assert.deepEqual([soltos.at(-1), q.espera()], [["c0", "c11"], false]);
    // rows of different heights (a name in two lines): the others make room for the one that is taken, by its height
    const mistas = janelaDe(["a", "b", "c", "d"], { altos: [40, 64, 40, 64] }).rows;
    h = pega(mistas[3], 176);
    h.on.pointermove({ clientY: 10 });
    assert.deepEqual(mistas.slice(0, 3).map((r) => r.style.transform), ["translateY(64px)", "translateY(64px)", "translateY(64px)"]);
    h.on.pointerup();
    assert.deepEqual(soltos.at(-1), ["d", "a"]);
  });
  it("2.117.0: the handle drags a card by the pointer: the others make room, and the drop saves the new place", (t) => {
    const p = dated();
    p.hass.user = { id: "u-ana", name: "Ana" };
    quadros(t);
    const fila = (ids) => janelaDe(ids).rows;
    let rows = fila(["late", "today", "start"]);
    let h = alca(rows[0]);
    let parou = 0;
    p._cardDragStart({ button: 0, preventDefault: () => parou++, currentTarget: h, clientY: 20, pointerId: 1 });
    assert.equal(parou, 1);
    assert.deepEqual([[...rows[0].classList.s], [...rows[1].classList.s], [...rows[2].classList.s]], [["dragging"], ["shifting"], ["shifting"]]);
    h.on.pointermove({ clientY: 70 }); // down, past the middle of the second: the second goes up to make room
    assert.deepEqual(rows.map((r) => r.style.transform), ["translateY(50px)", "translateY(-40px)", ""]);
    h.on.pointerup();
    assert.deepEqual(Object.keys(h.on), [], "the listeners go away");
    assert.deepEqual(rows.map((r) => [r.style.transform, r.classList.s.size]), [["", 0], ["", 0], ["", 0]]);
    assert.deepEqual(p._nowOrder().slice(0, 3), ["today", "late", "start"]);
    // up: the third goes to the top, the two above go down
    rows = fila(["today", "late", "start"]);
    h = alca(rows[2]);
    h.setPointerCapture = () => {};
    p._cardDragStart({ button: 0, preventDefault() {}, currentTarget: h, clientY: 100, pointerId: 1 });
    h.on.pointermove({ clientY: 10 });
    assert.deepEqual(rows.map((r) => r.style.transform), ["translateY(40px)", "translateY(40px)", "translateY(-90px)"]);
    h.on.pointercancel();
    assert.deepEqual(p._nowOrder().slice(0, 3), ["start", "today", "late"]);
    // dropped where it was: the order stays; another button or a single row: nothing starts
    rows = fila(["start", "today", "late"]);
    h = alca(rows[1]);
    p._cardDragStart({ button: 0, preventDefault() {}, currentTarget: h, clientY: 60, pointerId: 1 });
    h.on.pointermove({ clientY: 65 });
    h.on.pointerup();
    assert.deepEqual(p._nowOrder().slice(0, 3), ["start", "today", "late"]);
    const n = p.prefs.length;
    parou = 0;
    p._cardDragStart({ button: 2, preventDefault: () => parou++, currentTarget: alca(rows[0]), clientY: 0 });
    const so = fila(["late"]);
    const h1 = alca(so[0]);
    p._cardDragStart({ button: 0, preventDefault() {}, currentTarget: h1, clientY: 0 });
    assert.deepEqual([parou, Object.keys(h1.on), so[0].classList.s.size, p.prefs.length], [0, [], 0, n]);
  });
  it("2.106.0: Ordem dos cartões with Controlar prazos off: only the cards that are on (the owner: \"se tá desligado, ocultar\")", () => {
    const p = new Panel([list("todo.casa", ["Varrer"])]);
    p._app_.due_off = true;
    p.hass.user = { id: "u-ana", name: "Ana" };
    p._renderSuggest();
    const sheet = p._renderCardsSheet();
    assert.equal(text(sheet), "Ordem dos cartões A ordem do Agora e quais cartões aparecem, só para você. Comece por aqui Voltar à ordem de sempre");
    assert.ok(!controls(sheet).some((c) => c.aria === "Arrastar Comece por aqui"), "one card alone: no handle");
    // the repetition off: no Voltam sozinhas; with the deadlines on, a move skips the hidden one
    p._app_.due_off = false;
    p._repeatOn = () => false;
    const t = text(p._renderCardsSheet());
    assert.doesNotMatch(t, /Voltam sozinhas/);
    assert.match(t, /Mais adiante Sem nada agora Voltar à ordem de sempre$/);
    p._moveNowCard("start", "late");
    assert.deepEqual(p._nowOrder().slice(0, 3), ["start", "today", "late"]);
  });
  // 2.173.0: o número em vermelho ao lado do Agora
  const SEIS = ["Trocar a lâmpada", "Doar as roupas", "Pintar o portão", "Arrumar a estante", "Limpar a calha", "Lavar o tapete"];
  it("2.173.0 (o dono: \"quando nada tem porazo, o agora do resolvia deve mostrar a quantidade do comece por aqui que tem disponivel lá pendente, ou seja, 5\"): sem nada atrasado nem de hoje, os do Comece por aqui", () => {
    const p = new Panel([list("todo.casa", SEIS), list("todo.fora", [{ summary: "feita", status: "completed" }])]);
    assert.equal(p._agoraAtencao(), 5);
    assert.match(text(p._renderStart(p._suggestions())), /Comece por aqui 5/, "o mesmo número do cartão");
    assert.equal(new Panel([list("todo.casa", ["Varrer"])])._agoraAtencao(), 1);
    assert.equal(new Panel([list("todo.casa", [{ summary: "feita", status: "completed" }])])._agoraAtencao(), 0, "nada pendente");
    assert.equal(new Panel([])._agoraAtencao(), 0);
    // uma com prazo mais adiante está no cartão dela, e não no Comece por aqui
    assert.equal(new Panel([list("todo.casa", ["Varrer", { summary: "Vacina", due: ymd(5) }])])._agoraAtencao(), 1);
  });
  it("2.173.0: com algo atrasado ou de hoje, só eles; um cartão escondido na Ordem dos cartões não conta", () => {
    const p = new Panel([list("todo.casa", SEIS, { late: 2, today: 1 }), list("todo.b", ["x"], { late: 1, today: 0 }), list("todo.c", ["y"], { late: 9, today: 9, hidden: true })]);
    p.hass.user = { id: "u-ana", name: "Ana" };
    const esconde = (...ids) => (p._app_.now_hidden = { "u-ana": ids });
    assert.equal(p._agoraAtencao(), 4);
    esconde("late");
    assert.equal(p._agoraAtencao(), 1);
    esconde("late", "today");
    assert.equal(p._agoraAtencao(), 5, "sem os dois cartões, o Comece por aqui");
    esconde("late", "today", "start");
    assert.equal(p._agoraAtencao(), 0);
    esconde("start");
    assert.equal(p._agoraAtencao(), 4);
    // o Controlar prazos desligado: os prazos não contam
    esconde();
    p._app_.due_off = true;
    assert.equal(p._agoraAtencao(), 5);
  });
  it("2.173.0: a escolha da IA: os que ela pôs no Comece por aqui, sem o que já foi feito", () => {
    const p = new Panel([list("todo.casa", ["Varrer", "Lavar", { summary: "Secar", status: "completed" }, "Passar"])]);
    p._aiPick = { picks: [0, 1, 2].map((k) => ({ key: `todo.casa|todo.casa-${k}`, motivo: "Rápida" })) };
    assert.equal(p._agoraAtencao(), 3, "a IA desligada: a automática");
    p.aiOn = true;
    p._recent = new Set(["todo.casa-2"]);
    assert.equal(p._startRows(p._suggestions()).byAi, true);
    assert.equal(p._agoraAtencao(), 2);
    p._aiPick = { picks: [{ key: "todo.casa|sumiu" }] };
    assert.equal(p._agoraAtencao(), 3, "tudo dela foi resolvido: a automática");
  });
  it("with the AI on: Sugerir com IA (off while the AI isn't ready, saying why)", () => {
    const p = new Panel([list("todo.casa", ["Varrer"])]);
    p.aiOn = true;
    p.ai = { ready: false, reason: "Nenhuma IA configurada." };
    const v = p._renderStart(p._suggestions());
    assert.match(text(v), /Nenhuma IA configurada\. Sugerir com IA/);
    assert.match(controls(v).find((c) => c.text === "Sugerir com IA").attrs, /disabled/);
  });
  it("picked by the AI: Escolhidos pela IA, Sugerir de novo and Voltar ao automático", async () => {
    const p = new Panel([list("todo.casa", ["Varrer", "Lavar"])], { "resolvia/ai/suggest/clear": {} });
    p.aiOn = true;
    p._aiPick = { picks: [{ key: "todo.casa|todo.casa-1", motivo: "Leva 5 minutos" }] };
    const v = p._renderStart(p._suggestions());
    assert.match(text(v), /Comece por aqui 1 Escolhidos pela IA\. Lavar \(Leva 5 minutos\)/);
    assert.deepEqual(labels(v), ["Sugerir de novo", "Voltar ao automático"]);
    await click(v, "Voltar ao automático");
    assert.equal(p._aiPick, null);
  });
  it("everything the AI picked was resolved: says so, and shows the automatic one", () => {
    const p = new Panel([list("todo.casa", ["Varrer"])]);
    p.aiOn = true;
    p._aiPick = { picks: [{ key: "todo.casa|sumiu" }] };
    assert.match(text(p._renderStart(p._suggestions())), /Varrer \(É o último da lista\) Tudo o que a IA sugeriu foi concluído\./);
  });
  it("thinking: Pensando… (disabled); an error shows under the list", () => {
    const p = new Panel([list("todo.casa", ["Varrer"])]);
    p.aiOn = true;
    p._aiBusy = true;
    p._aiErr = "Sem cota";
    const v = p._renderStart(p._suggestions());
    assert.match(text(v), /Sem cota Pensando…/);
    assert.match(controls(v).find((c) => c.text === "Pensando…").attrs, /disabled/);
  });
});
