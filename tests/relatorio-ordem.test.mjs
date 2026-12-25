// ResolvIA 2.185.0 (o dono: «RELATORIOS DEIXAR TER ORDEM DOS CARTÕES EM TODOS OS APPS»): a Ordem dos cartões do Relatório, a
// janela do Agora e dos Gráficos, com o Resumo, cada gráfico e, com o Mostrar itens, cada lista. Guardada à parte
// (relatorio_ordem, relatorio_ocultos), para todos da casa; a tela e o PDF saem na mesma ordem, sem os escondidos.
import { describe, it, beforeEach, afterEach, mock } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { render, fakeHass, hostOf, click, fire, text } from "./_lit.mjs";
import { doPainel } from "./_painel.mjs";
import { local, tmpDir, fakeLog } from "./_helpers.mjs";
import { html, nothing } from "../frontend/vendor/lit-all.min.js";
import { ChartsMixin, CHART_CARDS } from "../frontend/src/charts.js";
import { SuggestMixin } from "../frontend/src/suggest.js";
import { colorById } from "../frontend/src/util.js";
import { pendencias, reportHtml, reportPdf, cartoes, SEM_CARTOES } from "../resolvia/rootfs/app/lib/report.js";
import { tendencias } from "../resolvia/rootfs/app/lib/tendencias.js";
import { ymd, DIA } from "../resolvia/rootfs/app/lib/historico.js";
import { Store } from "../resolvia/rootfs/app/lib/store.js";

const NOW = new Date(2026, 10, 7, 17, 0).getTime();
const LISTAS = [
  { id: "todo.casa", name: "Casa", owner: "", hidden: false, due: true },
  { id: "todo.mercado", name: "Mercado", owner: "", hidden: false, due: true },
];
const ITENS = new Map([
  ["todo.casa", [{ uid: "a", summary: "Trocar filtro", status: "needs_action", due: "2026-11-04" }, { uid: "b", summary: "Lavar carro", status: "needs_action" }]],
  ["todo.mercado", [{ uid: "m", summary: "Leite", status: "needs_action", due: "2026-11-07" }]],
]);
/** O relatório com os onze cartões dos Gráficos e as duas listas. */
function rep() {
  const dias = Object.fromEntries(Array.from({ length: 30 }, (_, k) => [ymd(NOW - k * DIA), { l: { "todo.casa": { p: 2, a: 1, c: 1, f: 1 }, "todo.mercado": { p: 1, a: 0 } }, q: {} }]));
  const feitas = [{ em: NOW - DIA, l: "todo.casa", u: "1", q: "Ana" }, { em: NOW - 2 * DIA, l: "todo.casa", u: "r", r: "rg", n: "Regar as plantas", ok: true }];
  const r = pendencias({ lists: LISTAS, items: ITENS, now: NOW, extra: (l, i) => (i.uid === "a" ? { rooms: ["Cozinha"], roomIds: ["coz"], equips: ["Geladeira"], equipIds: ["gel"], external: "Encanador" } : {}) });
  r.tend = tendencias({ hist: { inicio: ymd(NOW - 29 * DIA), dias, feitas }, idades: { "todo.casa": { a: NOW - DIA, b: NOW - 9 * DIA } }, idadesInicio: NOW - 40 * DIA, ids: ["todo.casa", "todo.mercado"], now: NOW });
  return r;
}
const IDS = CHART_CARDS.map((c) => c.id);
const TODOS = [...IDS, "todo.casa", "todo.mercado"];
const NOME = Object.fromEntries(CHART_CARDS.map((c) => [c.id, c.name]));
/** O que a página traz embaixo do cabeçalho, na ordem: o Resumo, os títulos dos gráficos e os nomes das listas. */
const naPagina = (h) => [...h.slice(h.lastIndexOf("</header>")).matchAll(/<div class="resumo">|<h3>.*?<\/span>([^<]+)<\/h3>|<h2><span><span class="hic">.*?<\/svg><\/span>([^<]+)<\/span>/g)].map((m) => m[1] || m[2] || "Resumo");
const octal = (s) => [...s].map((c) => (c.charCodeAt(0) > 126 ? `\\${c.charCodeAt(0).toString(8)}` : c)).join("");
/** O mesmo, no PDF: a ordem em que os títulos são escritos. */
const noPdf = (b, nomes) => {
  const s = b.toString("latin1");
  return nomes.map((n) => [n, s.indexOf(`(${octal(n === "Resumo" ? "Pendentes" : n)}) Tj`)]).filter(([, i]) => i > 0).sort((a, b) => a[1] - b[1]).map(([n]) => n);
};

describe("2.185.0 o servidor: a página e o PDF na ordem da casa", () => {
  const SEMPRE = [...IDS.map((id) => NOME[id]), "Casa", "Mercado"];
  it("sem nada guardado: o Resumo, os gráficos na ordem dos Gráficos e as listas, como antes", () => {
    assert.deepEqual(naPagina(reportHtml(rep())), SEMPRE);
    assert.deepEqual(naPagina(reportHtml(rep(), { ordem: [], ocultos: [] })), SEMPRE);
    assert.equal((reportHtml(rep()).match(/<div class="graficos">/g) || []).length, 1, "os gráficos numa grade só");
  });
  it("cada id dos Gráficos é o mesmo cartão no Relatório", () => {
    for (const id of IDS) assert.deepEqual(naPagina(reportHtml(rep(), { itens: false, ocultos: IDS.filter((x) => x !== id) })), [NOME[id]], id);
  });
  it("a ordem guardada na página e no PDF: uma lista em cima, o Resumo no meio dos gráficos, uma lista entre eles", () => {
    const ordem = ["todo.mercado", "listas", "resumo", "prazos", "todo.casa", "quem"];
    const quer = ["Mercado", "Por lista", "Resumo", "Por prazo", "Casa", "Quem faz", ...IDS.filter((id) => !ordem.includes(id)).map((id) => NOME[id])];
    const h = reportHtml(rep(), { ordem });
    assert.deepEqual(naPagina(h), quer, "os que a ordem não tem ficam depois dela");
    assert.equal((h.match(/<div class="graficos">/g) || []).length, 3, "os que ficam seguidos, juntos na mesma grade");
    assert.match(h, /<\/header>\s*<section><h2>.*?Mercado/, "o cabeçalho segue no alto");
    assert.ok(h.lastIndexOf('<footer class="marca">') > h.lastIndexOf('class="graficos"'), "e a marca, no fim");
    assert.deepEqual(noPdf(reportPdf(rep(), { ordem, ocultos: ["listas"] }), quer.filter((n) => n !== "Mercado" && n !== "Casa")), quer.filter((n) => !["Mercado", "Casa", "Por lista"].includes(n)));
    const s = reportPdf(rep(), { ordem }).toString("latin1");
    assert.ok(s.indexOf("(Leite) Tj") < s.indexOf("(Pendentes) Tj") && s.indexOf("(Pendentes) Tj") < s.indexOf("(Trocar filtro) Tj"), "os itens, com a lista deles");
  });
  it("os escondidos não saem, nem na página nem no PDF", () => {
    const ocultos = ["resumo", "semanas", "todo.casa"];
    const quer = SEMPRE.filter((n) => !["Resumo", NOME.semanas, "Casa"].includes(n));
    assert.deepEqual(naPagina(reportHtml(rep(), { ocultos })), quer);
    const s = reportPdf(rep(), { ocultos }).toString("latin1");
    assert.ok(!s.includes("(Pendentes) Tj") && !s.includes(`(${octal(NOME.semanas)}) Tj`) && !s.includes("(Trocar filtro) Tj"));
    assert.ok(s.includes("(Leite) Tj"));
  });
  it("sem o Mostrar itens, a ordem vale para o resto; um id que não existe mais não atrapalha", () => {
    assert.deepEqual(naPagina(reportHtml(rep(), { itens: false, ordem: ["sumiu", "todo.casa", "quem"] })), ["Quem faz", ...IDS.filter((id) => id !== "quem").map((id) => NOME[id])]);
  });
  it("tudo escondido: a frase dos Gráficos no lugar dos cartões, com o cabeçalho e a marca", () => {
    const h = reportHtml(rep(), { ocultos: TODOS });
    assert.deepEqual(naPagina(h), []);
    assert.match(h, /<\/header>\s*<section><p class="vazio">Todos os cartões estão escondidos\. Mostre algum em Ordem dos cartões\.<\/p><\/section>\s*<footer class="marca">/);
    assert.equal(cartoes(rep(), { ocultos: TODOS }).escondidos, true);
    const s = reportPdf(rep(), { ocultos: TODOS }).toString("latin1");
    assert.ok(s.includes(`(${octal(SEM_CARTOES)}) Tj`) && s.includes("(Relat\\363rio) Tj"));
    // só as listas à vista, com o Mostrar itens desligado: também não sobra nenhum
    assert.match(reportHtml(rep(), { itens: false, ocultos: IDS }), /Todos os cartões estão escondidos/);
  });
  it("sem nada para mostrar (nenhuma lista, ou nada pendente e sem histórico), a frase dos escondidos não aparece", () => {
    const nenhuma = pendencias({ lists: [], items: new Map(), now: NOW });
    assert.match(reportHtml(nenhuma, { ocultos: TODOS }), /Nenhuma lista marcada\./);
    assert.doesNotMatch(reportHtml(nenhuma, { ocultos: TODOS }), /escondidos/);
    assert.ok(!reportPdf(nenhuma, { ocultos: TODOS }).toString("latin1").includes("escondidos"));
    const nada = pendencias({ lists: LISTAS, items: new Map(), now: NOW });
    assert.doesNotMatch(reportHtml(nada, { itens: false, ocultos: TODOS }), /escondidos/);
  });
  it("no PDF, o Resumo depois de uma lista comprida vai inteiro para a página seguinte", () => {
    for (let n = 1; n <= 40; n++) {
      const muitos = new Map([["todo.casa", Array.from({ length: n }, (_, i) => ({ uid: `t${i}`, summary: `Tarefa ${i + 1}`, status: "needs_action" }))]]);
      const r = pendencias({ lists: [LISTAS[0]], items: muitos, now: NOW });
      const s = reportPdf(r, { ordem: ["todo.casa", "resumo"] }).toString("latin1");
      const y = (t) => +new RegExp(`Td|([\\d.]+) Td \\(${t}\\) Tj`).exec(s.slice(s.lastIndexOf("BT", s.indexOf(`(${t}) Tj`))))[1];
      assert.ok(y("Pendentes") > 90, `${n} itens: o quadro do Resumo acima do rodapé (${y("Pendentes")})`);
    }
  });
  it("no PDF, um gráfico sozinho entre duas listas usa a linha toda, como na página; dois, metade cada um", () => {
    const direita = (ordem) => {
      const s = reportPdf(rep(), { ordem }).toString("latin1");
      const i = s.indexOf("(Por prazo) Tj");
      const fim = Math.min(...["(Mercado) Tj", "(Quem faz) Tj"].map((x) => s.indexOf(x, i)).filter((k) => k > 0));
      return Math.max(...[...s.slice(i, fim).matchAll(/([\d.]+) [\d.]+ Td \(\d+/g)].map((m) => +m[1])); // onde ficam os números das linhas
    };
    const so = direita(["todo.casa", "prazos", "todo.mercado"]);
    const par = direita(["todo.casa", "prazos", "quem", "todo.mercado"]);
    assert.ok(so > 480 && par < 300, `sozinho ${so}, em par ${par}`);
  });
});

describe("2.185.0 o servidor guarda a ordem e os escondidos", () => {
  it("à parte dos Gráficos; null apaga; a lista que troca de id no Home Assistant leva o lugar dela", () => {
    const dir = tmpDir("rv-rel-ordem-");
    const s = new Store(dir, fakeLog());
    s.setAppPrefs({ relatorio_ordem: ["todo.velha", "resumo"], relatorio_ocultos: ["quem", "todo.velha"], charts_order: ["listas"] });
    assert.equal(s.renameLists({ "todo.velha": "todo.nova" }), true);
    assert.deepEqual([s.prefs.app.relatorio_ordem, s.prefs.app.relatorio_ocultos, s.prefs.app.charts_order], [["todo.nova", "resumo"], ["quem", "todo.nova"], ["listas"]]);
    assert.throws(() => s.setAppPrefs({ relatorio_ordem: "resumo" }), /relatorio_ordem must be a list of text/);
    s.setAppPrefs({ relatorio_ordem: null, relatorio_ocultos: null });
    assert.deepEqual(Object.keys(s.prefs.app), ["charts_order"]);
    fs.rmSync(dir, { recursive: true, force: true });
  });
});

// ------------------------------------------------------------------ a tela

const altos = { icon: (n) => html`<i>${n}</i>`, html, nothing, deNovo: (t) => html`<p>${t}</p>`, colorVars: () => "", nomeDoDia: () => "pendencias.pdf", altoFechado: () => false, store: { get: () => null, set() {} }, REP_FILTROS_KEY: "f", semFrase: () => new Error("não"), naoVeio: () => "Não veio.", repAviso: (t) => `<p>${t}</p>` };
const nomes = Object.keys(altos);
const Painel = new Function("Base", ...nomes, `return class extends Base {${["_renderReport", "_repLoad", "_saveRep", "_repDeNovo"].map(doPainel).join("\n")}}`)(hostOf(ChartsMixin, SuggestMixin), ...Object.values(altos));
const lista = (id, name, hidden = false) => ({ id, name, hidden, color: null, items: [] });
function painel(app = {}, itens = false) {
  const p = new Painel(fakeHass());
  Object.assign(p, {
    hass: { resolvia: { report: (q) => `relatorio?${q}` } },
    _L: [lista("todo.mercado", "Mercado"), lista("todo.casa", "Casa"), lista("todo.velha", "Antiga", true)],
    itens,
    pedidos: [],
    _repItens: () => p.itens,
    _setRepItens() {},
    _repQuery: () => "parte=1",
    _view: () => ({ name: "relatorio" }),
    _semLista: () => null,
    _dadosNaoAbriu: () => false,
    _dadosCard: () => html`<p>Os dados não abriram</p>`,
    _baixarPdf() {},
    _renderPageHead: (t) => html`<h1>${t}</h1>`,
    _roomsOn: () => false,
    _equipsOn: () => false,
    _app_: { ...app },
  });
  return p;
}
const linhas = (v) => [...render(v).html.matchAll(/class="row nc-row ([^"]*)" data-card="([^"]+)"/g)].map((m) => m[2] + (m[1].trim() ? " (apagado)" : ""));

describe("2.185.0 Relatório › Ordem dos cartões: a janela", () => {
  const SEMPRE = ["resumo", "atrasadas-tempo", "semanas", "idades", "listas", "prazos", "pessoas", "repetidas", "quem"];
  it("a janela dos Gráficos com a frase do Relatório; sem os cartões de um recurso desligado", () => {
    const v = painel()._renderRepSheet();
    assert.match(text(v), /^Ordem dos cartões A ordem do Relatório e do PDF e quais cartões aparecem, para todos da casa\. Resumo Atrasados ao longo do tempo /);
    assert.deepEqual(linhas(v), SEMPRE);
    assert.match(render(v).html, /<div class="sheet-actions"><button class="btn outline now-reset" disabled/, "na ordem de sempre, o Voltar desativado");
    assert.deepEqual(linhas(painel({ due_off: true })._renderRepSheet()), SEMPRE.filter((id) => !["atrasadas-tempo", "prazos"].includes(id)));
  });
  it("com o Mostrar itens, uma linha por lista marcada, por nome, com o ícone de lista", () => {
    const v = painel({}, true)._renderRepSheet();
    assert.deepEqual(linhas(v), [...SEMPRE, "todo.casa", "todo.mercado"], "a desmarcada não está no Relatório");
    assert.match(render(v).html, /aria-label="Arrastar Mercado"/);
    assert.match(render(v).html, /aria-label="Mostrar Casa"/);
  });
  it("soltar guarda a ordem inteira, com as listas (também sem o Mostrar itens), e o Voltar apaga só a ordem", async () => {
    const p = painel({ relatorio_ocultos: ["quem"] });
    const janela = p._renderOrderSheet;
    let soltar;
    p._renderOrderSheet = (o) => ((soltar = o.drop), janela.call(p, o));
    p._renderRepSheet();
    soltar("listas", "resumo");
    assert.deepEqual(p.prefs.at(-1), { relatorio_ordem: ["listas", "resumo", ...IDS.filter((id) => !["listas", "resumo"].includes(id)), "todo.velha", "todo.casa", "todo.mercado"] });
    p.itens = true;
    p._renderRepSheet();
    soltar("todo.mercado", "listas");
    assert.deepEqual(p.prefs.at(-1).relatorio_ordem.slice(0, 3), ["todo.mercado", "listas", "resumo"]);
    assert.deepEqual(linhas(p._renderRepSheet()).slice(0, 2), ["todo.mercado", "listas"]);
    click(p._renderRepSheet(), "Voltar à ordem de sempre");
    assert.deepEqual(p.prefs.at(-1), { relatorio_ordem: null });
    assert.ok(linhas(p._renderRepSheet()).includes("quem (apagado)"), "o escondido segue escondido");
    assert.ok(p.prefs.every((x) => !("charts_order" in x)), "a dos Gráficos é outra");
  });
  it("a chave Mostrar guarda o escondido; ligada de novo, tira (e, sem nenhum, apaga o ajuste)", () => {
    const p = painel({}, true);
    fire(p._renderRepSheet(), "Mostrar Por lista", "change", { target: { checked: false } });
    fire(p._renderRepSheet(), "Mostrar Casa", "change", { target: { checked: false } });
    assert.deepEqual(p.prefs.at(-1), { relatorio_ocultos: ["listas", "todo.casa"] });
    assert.deepEqual(linhas(p._renderRepSheet()).filter((x) => x.includes("apagado")), ["listas (apagado)", "todo.casa (apagado)"]);
    fire(p._renderRepSheet(), "Mostrar Por lista", "change", { target: { checked: true } });
    fire(p._renderRepSheet(), "Mostrar Casa", "change", { target: { checked: true } });
    assert.deepEqual(p.prefs.at(-1), { relatorio_ocultos: null });
  });
});

describe("2.185.0 a tela do Relatório", () => {
  const fetchDeAntes = globalThis.fetch;
  afterEach(() => (globalThis.fetch = fetchDeAntes));
  const vez = () => new Promise((r) => setImmediate(r));
  const responde = (p) => (globalThis.fetch = async (u) => (p.pedidos.push(u), { ok: true, text: async () => `<main>${p.pedidos.length}</main>` }));
  it("o botão no fim, depois do relatório aberto; ele abre a janela", async () => {
    const p = painel();
    responde(p);
    assert.doesNotMatch(render(p._renderReport()).html, /now-order/, "antes de o relatório vir, não");
    p._repLoad();
    await vez();
    const h = render(p._renderReport()).html;
    assert.match(h, /<\/rel-corpo>\s*<button class="add-line now-order"[^>]*>.*Ordem dos cartões<\/button>\s*<\/section>/s);
    click(p._renderReport(), /Ordem dos cartões$/);
    assert.equal(p._sheet, "relatorio");
    assert.match(doPainel("_renderSheet"), /this\._sheet === "relatorio"\) body = this\._renderRepSheet\(\)/);
    p._L = [lista("todo.velha", "Antiga", true)];
    assert.doesNotMatch(render(p._renderReport()).html, /now-order/, "sem nenhuma lista marcada, não há cartão");
  });
  it("mudou a ordem: primeiro grava, depois pede o relatório outra vez, uma vez só", async () => {
    const p = painel();
    responde(p);
    p._repLoad();
    await vez();
    let gravou;
    p._saveAppPrefs = (c) => (Object.assign(p._app_, c), new Promise((r) => (gravou = r)));
    const salva = p._saveRep({ relatorio_ordem: ["listas"] });
    p._repLoad(); // cada desenho da tela passa por aqui
    await vez();
    assert.equal(p.pedidos.length, 1, "o servidor ainda não tem a ordem nova");
    gravou();
    await salva;
    p._repLoad();
    p._repLoad();
    await vez();
    assert.equal(p.pedidos.length, 2);
    assert.equal(p._repHtml, "<main>2</main>");
    // a ordem mudada em outro aparelho chega com os ajustes
    p._app_ = { relatorio_ordem: ["quem"] };
    p._repLoad();
    await vez();
    assert.equal(p.pedidos.length, 3);
    p._repLoad();
    await vez();
    assert.equal(p.pedidos.length, 3, "sem mudança, nada é pedido");
  });
  it("tudo escondido: o Baixar PDF apagado; com um à vista, ele volta", () => {
    const p = painel({ relatorio_ocultos: IDS });
    assert.match(render(p._renderReport()).html, /<button class="btn primary" disabled>/);
    p.itens = true;
    assert.doesNotMatch(render(p._renderReport()).html, /<button class="btn primary" disabled>/, "as listas seguem à vista");
  });
});

describe("2.185.0 os Gráficos com tudo escondido: a mesma frase, no lugar dos cartões", () => {
  beforeEach(() => mock.timers.enable({ apis: ["Date"], now: local(2026, 11, 4, 15, 0) }));
  afterEach(() => mock.timers.reset());
  const FRASE = "Todos os cartões estão escondidos. Mostre algum em Ordem dos cartões.";
  const item = (summary, extra = {}) => ({ uid: summary, summary, status: "needs_action", ...extra });
  const pendentes = [{ ...lista("todo.casa", "Casa"), items: [item("Limpar o filtro"), item("Consertar a pia")], pending: 2, color: colorById("azul") }];
  const graficos = (app, hist = null) => {
    const p = painel(app);
    Object.assign(p, { _visible: () => pendentes, _dobrarTudo: () => "", _hist: hist, _roomIdsOf: () => [], _equipIdsOf: () => [], _externalOf: () => null });
    return text(p._renderCharts());
  };
  it("nos Gráficos, com o botão para mostrar de novo", () => {
    assert.equal(graficos({ charts_hidden: IDS }), `Gráficos ${FRASE} Ordem dos cartões`);
    assert.doesNotMatch(graficos({}), /escondidos/);
  });
  it("esperando os do histórico, a frase não aparece antes da hora", () => {
    const so = { charts_hidden: IDS.filter((id) => id !== "pessoas") };
    assert.doesNotMatch(graficos(so), /escondidos/);
    // um cartão que não pode aparecer (o Controlar prazos desligado) não conta como à vista
    assert.match(graficos({ due_off: true, charts_hidden: IDS.filter((id) => id !== "prazos" && id !== "atrasadas-tempo") }), /Todos os cartões estão escondidos/);
  });
  it("o SEM_CARTOES do servidor é a mesma frase", () => assert.equal(SEM_CARTOES, FRASE));
});
