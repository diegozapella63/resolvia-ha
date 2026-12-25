// ResolvIA 2.165.0 (o dono: «em todos os apps na parte de gráficos ter a opção de ordem dos cards»; «no mesmo padrão do
// agora do correria»): a ordem dos cartões dos Gráficos e quais aparecem, nos ajustes do app (charts_order, charts_hidden):
// os mesmos no celular e no computador. 2.165.2 (o dono: «Tem que ficar na aba no botão lá debaixo»): saiu de
// Configurações › Opções e foi para o botão Ordem dos cartões no fim dos Gráficos, a janela do Agora.
import "./_lit.mjs";
import { describe, it, beforeEach, afterEach, mock } from "node:test";
import assert from "node:assert/strict";
import { html } from "../frontend/vendor/lit-all.min.js";
import { render, fakeHass, hostOf, click, fire } from "./_lit.mjs";
import { ChartsMixin, CHART_CARDS, chartOrder, chartMove, chartStyles } from "../frontend/src/charts.js";
import { RoomsMixin } from "../frontend/src/rooms.js";
import { ExternalMixin } from "../frontend/src/external.js";
import { SuggestMixin } from "../frontend/src/suggest.js";
import { colorById } from "../frontend/src/util.js";
import { Store } from "../resolvia/rootfs/app/lib/store.js";
import { local, tmpDir } from "./_helpers.mjs";
import fs from "node:fs";

const NOW = local(2026, 11, 4, 15, 0);
const ALL = CHART_CARDS.map((c) => c.id);
const item = (summary, extra = {}) => ({ uid: summary, summary, status: "needs_action", ...extra });
const list = (id, items, over = {}) => ({ id, name: id.replace("todo.", ""), icon: "house", color: colorById("azul"), items, pending: 0, noDue: false, ...over });

class Panel extends hostOf(RoomsMixin, ExternalMixin, ChartsMixin) {
  constructor(lists, app = {}) {
    super(fakeHass());
    this.hass.resolvia = {};
    this.lists = lists;
    this._rooms = null;
    this._ext = {};
    this._dark = false;
    Object.assign(this._app_, app);
  }
  _visible() {
    return this.lists;
  }
  _semLista() {
    return null; // 2.175.0: só fala na casa sem nenhuma lista
  }
  _go() {}
  _renderPageHead(title) {
    return html`<header><h1>${title}</h1></header>`;
  }
  _dobrarTudo() {
    return "";
  }
  _openSheet(name) {
    this.opened = name;
  }
}
// a janela da Ordem dos cartões do Agora (suggest.js), a mesma dos Gráficos
Panel.prototype._renderOrderSheet = SuggestMixin(class {}).prototype._renderOrderSheet;
const LISTS = () => [list("todo.casa", [item("Limpar o filtro"), item("Consertar a pia")], { name: "Casa" })];
const sections = (p) => [...render(p._renderCharts()).html.matchAll(/<h2>([^<]+)<\/h2>/g)].map((m) => m[1]);

describe("2.165.0 Gráficos: a ordem dos cartões", () => {
  it("sem nada guardado: a ordem de sempre, a mesma dos Gráficos de antes", () => {
    assert.deepEqual(chartOrder(null), ALL);
    assert.deepEqual(chartOrder(undefined), ALL);
    assert.deepEqual(ALL.slice(0, 5), ["resumo", "atrasadas-tempo", "semanas", "idades", "listas"]);
    assert.equal(ALL.length, 11);
  });
  it("a guardada primeiro; o que ela não tem, no fim, na ordem de sempre", () => {
    assert.deepEqual(chartOrder(["listas", "resumo"]).slice(0, 3), ["listas", "resumo", "atrasadas-tempo"]);
    assert.equal(chartOrder(["listas", "resumo"]).length, 11);
  });
  it("um id que não existe mais sai; repetido, só a primeira vez", () => {
    assert.deepEqual(chartOrder(["sumiu", "quem", "quem", "resumo"]).slice(0, 3), ["quem", "resumo", "atrasadas-tempo"]);
    assert.deepEqual(chartOrder("resumo"), ALL, "não é uma lista: a de sempre");
  });
  it("um cartão novo (que a ordem guardada não conhece) aparece no fim, à vista", () => {
    assert.deepEqual(chartOrder(["b", "a"], ["a", "b", "novo"]), ["b", "a", "novo"]);
  });
  it("chartMove: o solto vai para o lugar do outro, na ordem inteira", () => {
    assert.deepEqual(chartMove(["a", "b", "c", "d"], "d", "a"), ["d", "a", "b", "c"]);
    assert.deepEqual(chartMove(["a", "b", "c", "d"], "a", "c"), ["b", "c", "a", "d"]);
    assert.deepEqual(chartMove(["a", "b"], "a", "a"), ["a", "b"], "no mesmo lugar: nada muda");
    assert.deepEqual(chartMove(["a", "b"], "x", "a"), ["a", "b"], "um que não está: nada muda");
  });
});

describe("2.165.0 Gráficos: a tela segue a ordem e os escondidos", () => {
  beforeEach(() => mock.timers.enable({ apis: ["Date"], now: NOW }));
  afterEach(() => mock.timers.reset());
  it("sem ajuste: Resumo, Por lista e Por prazo, como antes", () => {
    assert.deepEqual(sections(new Panel(LISTS())), ["Resumo", "Por lista", "Por prazo"]);
  });
  it("na ordem guardada, sem o escondido", () => {
    const p = new Panel(LISTS(), { charts_order: ["prazos", "listas"], charts_hidden: ["resumo"] });
    assert.deepEqual(sections(p), ["Por prazo", "Por lista"]);
  });
  it("todos escondidos: a frase no lugar da grade (2.185.0)", () => {
    const p = new Panel(LISTS(), { charts_hidden: ALL });
    assert.deepEqual(sections(p), []);
    assert.match(render(p._renderCharts()).html, /<div class="empty"><p>Todos os cartões estão escondidos\. Mostre algum em Ordem dos cartões\.<\/p><\/div>/);
  });
  it("sem nenhuma pendência, com o histórico: os de tendência na ordem guardada, sem o Resumo", () => {
    const p = new Panel([list("todo.casa", [])], { charts_order: ["pessoas", "semanas"], charts_hidden: ["idades"] });
    p._hist = { atrasadas: { pronto: false }, semanas: { pronto: false }, pessoas: { linhas: [] }, repetidas: null };
    assert.deepEqual(sections(p), ["Concluídos por pessoa", "Criados × concluídos por semana", "Atrasados ao longo do tempo"]);
  });
});


describe("2.165.2 Gráficos › Ordem dos cartões (o botão no fim da aba, a janela do Agora)", () => {
  beforeEach(() => mock.timers.enable({ apis: ["Date"], now: NOW }));
  afterEach(() => mock.timers.reset());
  const sheet = (p) => render(p._renderChartsSheet()).html;
  const rows = (p) => [...sheet(p).matchAll(/data-card="([^"]+)"/g)].map((m) => m[1]);
  it("o botão Ordem dos cartões no fim dos Gráficos, como o do Agora; ele abre a janela", () => {
    const p = new Panel(LISTS());
    const h = render(p._renderCharts()).html;
    assert.match(h, /<button class="add-line now-order"[^>]*>.*Ordem dos cartões<\/button>\s*<\/section>/s);
    assert.ok(h.lastIndexOf("g-grid") < h.indexOf("now-order"), "depois dos cartões");
    click(p._renderCharts(), "Ordem dos cartões");
    assert.equal(p.opened, "graficos");
  });
  it("sem pendência e sem histórico: sem o botão (não há cartão)", () => {
    assert.doesNotMatch(render(new Panel([list("todo.casa", [])])._renderCharts()).html, /now-order/);
  });
  it("todos escondidos: o botão fica, para mostrar de novo", () => {
    assert.match(render(new Panel(LISTS(), { charts_hidden: ALL })._renderCharts()).html, /Ordem dos cartões/);
  });
  it("a janela do Agora: o título, a frase, uma linha por cartão com a alça e a chave Mostrar; sem os de um recurso desligado", () => {
    const p = new Panel(LISTS());
    const h = sheet(p);
    assert.match(h, /<h3 class="display">.*Ordem dos cartões<\/h3>/s);
    assert.match(h, /A ordem dos Gráficos e quais cartões aparecem, para todos da casa\./);
    assert.match(h, /<ol class="now-cards">/);
    // sem o InventarIA (cômodos e equipamentos), sem a repetição: fora; Quem faz fica (Serviços externos ligado de início)
    assert.deepEqual(rows(p), ["resumo", "atrasadas-tempo", "semanas", "idades", "listas", "prazos", "pessoas", "repetidas", "quem"]);
    assert.match(h, /aria-label="Arrastar Resumo"/);
    assert.match(h, /title="Arrastar para mudar a ordem"/);
    assert.match(h, /aria-label="Mostrar Por lista"/);
    assert.ok(!/Subir|Descer/.test(h), "arrastar, sem Subir e Descer");
    assert.match(h, /<div class="sheet-actions"><button class="btn outline now-reset" disabled/, "2.165.3: na ordem de sempre, o Voltar desativado");
  });
  it("sem o Controlar prazos: sem as Atrasados ao longo do tempo e o Por prazo", () => {
    assert.deepEqual(rows(new Panel(LISTS(), { due_off: true, ext_off: true })), ["resumo", "semanas", "idades", "listas", "pessoas", "repetidas"]);
  });
  it("com a repetição desligada (_repeatOn), sem as Repetidas", () => {
    const p = new Panel(LISTS());
    p._repeatOn = () => false;
    assert.ok(!rows(p).includes("repetidas"));
  });
  it("com cômodos e equipamentos; Usar bens sem cômodos: o Por bens com o carro", () => {
    const p = new Panel(LISTS());
    p._rooms = { on: true, equips_on: true, comodos: [{ id: "garagem", nome: "Garagem", tipo: "bens" }], itens: [{ id: "carro", nome: "Carro", comodo: "garagem" }] };
    assert.ok(rows(p).includes("rooms") && rows(p).includes("equips"));
    p._soBens = () => true;
    assert.match(sheet(p), /aria-label="Arrastar Por bens"/);
  });
  it("o escondido aparece apagado (.off), com a chave desligada", () => {
    const p = new Panel(LISTS(), { charts_hidden: ["pessoas"] });
    assert.match(sheet(p), /class="row nc-row off" data-card="pessoas"/);
    assert.match(sheet(p), /checked="false"[^>]*aria-label="Mostrar Concluídos por pessoa"/);
    assert.match(sheet(p), /checked="true"[^>]*aria-label="Mostrar Por lista"/);
  });
  it("a chave Mostrar: desligar guarda o escondido; ligar de novo tira (e, sem nenhum, apaga o ajuste)", () => {
    const p = new Panel(LISTS());
    p._showChartCard("pessoas", false);
    assert.deepEqual(p.prefs.at(-1), { charts_hidden: ["pessoas"] });
    p._showChartCard("idades", false);
    assert.deepEqual(p.prefs.at(-1), { charts_hidden: ["pessoas", "idades"] });
    p._showChartCard("pessoas", true);
    assert.deepEqual(p.prefs.at(-1), { charts_hidden: ["idades"] });
    p._showChartCard("idades", true);
    assert.deepEqual(p.prefs.at(-1), { charts_hidden: null });
  });
  it("a chave na janela chama o Mostrar do cartão", () => {
    const p = new Panel(LISTS());
    fire(p._renderChartsSheet(), "Mostrar Idade dos itens pendentes", "change", { target: { checked: false } });
    assert.deepEqual(p.prefs.at(-1), { charts_hidden: ["idades"] });
  });
  it("soltar um cartão no lugar de outro guarda a ordem inteira", () => {
    const p = new Panel(LISTS());
    p._dropChartCard("listas", "resumo");
    assert.deepEqual(p.prefs.at(-1).charts_order.slice(0, 3), ["listas", "resumo", "atrasadas-tempo"]);
    assert.equal(p.prefs.at(-1).charts_order.length, 11);
  });
  it("com uma ordem própria (a guardada em Opções vale igual): o Voltar à ordem de sempre apaga a ordem", () => {
    const p = new Panel(LISTS(), { charts_order: ["listas", "resumo"] });
    assert.deepEqual(rows(p).slice(0, 2), ["listas", "resumo"]);
    click(p._renderChartsSheet(), "Voltar à ordem de sempre");
    assert.deepEqual(p.prefs.at(-1), { charts_order: null });
  });
  it("saiu de Configurações › Opções: nem o cartão nem o estilo dele", () => {
    const src = fs.readFileSync(new URL("../frontend/src/resolvia-panel.js", import.meta.url), "utf8");
    assert.doesNotMatch(src, /_renderChartsOrder/);
    assert.match(src, /this\._sheet === "graficos"\) body = this\._renderChartsSheet\(\)/);
    assert.doesNotMatch(chartStyles, /g-ordem/);
  });
});

describe("2.165.0 o servidor guarda a ordem e os escondidos", () => {
  it("charts_order e charts_hidden: listas de texto; null apaga", () => {
    const dir = tmpDir("rv-graf-");
    const store = new Store(dir, { warn() {}, error() {}, info() {} });
    store.setAppPrefs({ charts_order: ["listas", "resumo"], charts_hidden: ["pessoas"] });
    assert.deepEqual(store.prefs.app.charts_order, ["listas", "resumo"]);
    assert.deepEqual(store.prefs.app.charts_hidden, ["pessoas"]);
    assert.throws(() => store.setAppPrefs({ charts_order: "listas" }), /charts_order must be a list of text/);
    store.setAppPrefs({ charts_order: null, charts_hidden: null });
    assert.equal(store.prefs.app.charts_order, undefined);
    assert.equal(store.prefs.app.charts_hidden, undefined);
    fs.rmSync(dir, { recursive: true, force: true });
  });
});
