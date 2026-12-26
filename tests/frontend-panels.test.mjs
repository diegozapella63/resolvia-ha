// frontend/src: usage-panel.js (Uso da IA), look.js (Aparência), swipe.js (arrastar para trocar de aba)
// and datapanel.js (Mais › Configurações › Dados).
import "./_lit.mjs";
import { describe, it, beforeEach, afterEach, mock } from "node:test";
import assert from "node:assert/strict";
import { html } from "../frontend/vendor/lit-all.min.js";
import { text, click, fire, labels, controls, render, fakeHass, hostOf } from "./_lit.mjs";
import { usagePanel, kTokens, usageStyles } from "../frontend/src/usage-panel.js";
import { USO_NOMES } from "../frontend/src/uso-nomes.js";
import { themePicker, colorPicker, lookStyles, colorOfDay } from "../frontend/src/look.js";
import { swipeStart, swipeEnd, slideIn } from "../frontend/src/swipe.js";
import { DataMixin } from "../frontend/src/datapanel.js";
import { DadosAvisoMixin } from "../frontend/src/dados-aviso.js";
import { PALETTE } from "../frontend/src/util.js";
import { local } from "./_helpers.mjs";
import { doPainel } from "./_painel.mjs";

const NOW = local(2026, 11, 2, 15, 30); // a Monday
const icon = (n) => html`<i data-icon=${n}></i>`;

// ------------------------------------------------------------------ usage-panel.js

describe("usage panel", () => {
  beforeEach(() => mock.timers.enable({ apis: ["Date"], now: NOW }));
  afterEach(() => mock.timers.reset());
  const days = [
    { dia: "2026-10-27", chamadas: 0 },
    { dia: "2026-10-28", chamadas: 4, erros: 1 },
    { dia: "2026-10-29", chamadas: 2, cota: 2 },
    { dia: "2026-10-30", chamadas: 0 },
    { dia: "2026-10-31", chamadas: 1 },
    { dia: "2026-11-01", chamadas: 0 },
    { dia: "2026-11-02", chamadas: 8 },
  ];
  const U = (over = {}) => ({
    hoje: { chamadas: 8, tokens: 950 },
    semana: { chamadas: 15, tokens: 12345, erros: 1, tipos: { fotos: 3, mensagem: 10, outra: 2 }, ias: { "ai_task.google_ai_task": 15 } },
    mes: { chamadas: 40, tokens: 50000, cota: 2, ias: {} },
    dias: days,
    ultimas: [
      { tipo: "fotos", ia: "ai_task.google_ai_task", resultado: "ok", segundos: 3.25, tokens: 1500, imagens: 2, quando: "2026-11-02T14:05:00-03:00" },
      { tipo: "mensagem", ia: "ai_task.meu_ollama", resultado: "cota", segundos: 0.4, tokens: 0, quando: "2026-10-30T09:07:00-03:00" },
      { tipo: "sugestao", ia: "", resultado: "formato", segundos: 1, tokens: 800, imagens: 1, quando: "não é data" },
    ],
    ...over,
  });
  it("kTokens: up to 999 as is, then in thousands with a comma", () => {
    assert.deepEqual([0, 849.6, 999, 1000, 1250, 12345, undefined].map(kTokens), ["0", "850", "999", "1 mil", "1,3 mil", "12,3 mil", "0"]);
  });
  it("loading while there is no summary", () => {
    assert.equal(text(usagePanel({ u: null, head: html`<h2>Uso</h2>` })), "Uso Carregando…");
    assert.equal(text(usagePanel({ u: {}, head: "" })), "Carregando…");
  });
  it("today, 7 days and the month: tokens, errors or the quota", () => {
    const t = text(usagePanel({ u: U(), head: "", app: "ResolvIA" }));
    assert.match(t, /^Hoje 8 ≈ 950 tokens 7 dias 15 1 com erro Este mês 40 2 recusados pelo limite/);
  });
  it("a bar per day, today chosen; tapping another says that day", () => {
    let picked = null;
    const v = usagePanel({ u: U(), onDay: (d) => (picked = d), head: "" });
    assert.deepEqual(labels(v), ["ter: 0 pedidos", "qua: 4 pedidos", "qui: 2 pedidos", "sex: 0 pedidos", "sáb: 1 pedido", "dom: 0 pedidos", "hoje: 8 pedidos"]);
    const bars = controls(v);
    assert.match(bars[6].attrs, /aria-pressed="true"/);
    assert.match(bars[6].attrs, /class="uso-bar today"/);
    assert.match(render(v).html, /<i style="height:50%"><\/i>/, "4 of 8 calls: half the height");
    assert.match(render(v).html, /<i style="height:0%"><\/i>/);
    assert.doesNotMatch(render(v).html, /uso-cap/, "o dia de hoje já está no quadrinho Hoje");
    click(v, "qua: 4 pedidos");
    assert.equal(picked, "2026-10-28");
    assert.match(text(usagePanel({ u: U(), day: "2026-10-28", head: "" })), /qua, 28\/10: 4 pedidos, 1 com erro\./);
    assert.match(text(usagePanel({ u: U(), day: "2026-10-29", head: "" })), /qui, 29\/10: 2 pedidos, 2 recusados pelo limite\./);
  });
  it("sem o Em 7 dias (o dono: «agora que tem o agrupar que mostra token e número de pedidos, isso aqui me pareceu desnecessário … tirar fora esse em 7 dias de todos os apps»)", () => {
    assert.doesNotMatch(render(usagePanel({ u: U(), head: "" })).html, /Em 7 dias|uso-kinds|Nos últimos 7 dias/);
    assert.doesNotMatch(text(usagePanel({ u: U(), head: "" })), /Mensagens 10|Fotos 3|outra 2/, "nem os tipos da semana");
  });
  it("the last calls: kind, AI (friendly name or from the id), result, seconds, tokens, images, when", () => {
    const t = text(usagePanel({ u: U(), head: "", names: { "ai_task.google_ai_task": "Google AI Task" } }));
    assert.match(t, /Fotos Google AI Task 3,3 s · ≈ 1,5 mil tokens · 2 imagens · hoje 14:05/);
    assert.match(t, /Mensagens Meu Ollama recusado pelo limite 0,4 s · ≈ 0 tokens · 30\/10 09:07/);
    assert.match(t, /Sugestões padrão do Home Assistant resposta fora do formato 1 s · ≈ 800 tokens · 1 imagem ·/);
    assert.match(text(usagePanel({ u: U({ ultimas: [] }), head: "" })), /Nenhum pedido\./);
  });
  it("organized like the CorrerIA (o dono: \"organizar isso aqui, olha a zona\"): the day, the cost, the notes folded and Últimos pedidos at the end", () => {
    const u = U({ hoje: { chamadas: 8, tokens: 950, custo_usd: 0.004 }, semana: { ...U().semana, custo_usd: 0.09 }, mes: { ...U().mes, custo_usd: 1.234 } });
    const h = render(usagePanel({ u, day: "2026-10-28", head: "", using: "ai_task.google_ai_task" })).html;
    const at = ['class="uso-tiles"', 'class="uso-chart"', 'class="uso-days"', 'class="uso-cap"', "Custo pelo CorrerIA", 'class="uso-tile din"', 'class="uso-ult uso-onde"', 'class="uso-note"', 'class="uso-ult"'].map((s) => h.indexOf(s));
    assert.ok(at.every((x, i) => x >= 0 && (i === 0 || x > at[i - 1])), `in order (${at})`);
    assert.match(text(usagePanel({ u, head: "", using: "ai_task.google_ai_task" })), /Custo pelo CorrerIA Hoje US\$ 0 menos de 1 centavo 7 dias US\$ 0,09 Este mês US\$ 1,23 Onde ver o consumo e o saldo Gemini: /);
    assert.doesNotMatch(text(usagePanel({ u, head: "", using: "ai_task.google_ai_task" })), /estima o custo/, "o dono: «pode tirar fora esse comentário»");
    const sem = render(usagePanel({ u: U(), head: "" })).html;
    assert.ok(!sem.includes("Custo") && !sem.includes("Em 7 dias") && sem.includes('class="uso-ult"'), "no cost: no Custo");
  });
  it("where to see the exact use and the balance: a line for each provider of the AIs in use", () => {
    const panel = (using, ias = {}, names = {}) => usagePanel({ u: U({ semana: { chamadas: 0, ias }, mes: { chamadas: 0 } }), head: "", using, names });
    // the notes come before the Últimos pedidos, the last thing in the card
    const note = (...a) => text(panel(...a)).split("Últimos pedidos")[0];
    assert.match(note("ai_task.google_generative_ai"), /Gemini: veja o consumo e o limite no Google AI Studio, em Dashboard › Usage\. O saldo fica em Billing\./);
    assert.doesNotMatch(note("ai_task.google_generative_ai"), /Cloud Console/, "the Gemini API is in AI Studio, not in the Cloud Console");
    assert.match(note("", { "ai_task.openai_ai_task": 1 }), /OpenAI: veja o consumo e o custo em platform\.openai\.com\/usage\./);
    assert.match(note("ai_task.claude"), /Claude: veja o consumo e o custo no Claude Console\. O saldo fica em Billing\./);
    assert.doesNotMatch(render(panel("ai_task.ollama")).html, /class="uso-note"/, "T5: no note that does not say where");
    // one to chat and another to read photos: both, each with its link
    const dois = render(panel(["ai_task.google_conversa", "ai_task.claude_leitura"])).html;
    assert.equal((dois.match(/class="uso-note"/g) || []).length, 2);
    for (const href of ["https://aistudio.google.com/", "https://platform.claude.com/usage", "https://platform.claude.com/settings/billing"]) assert.ok(dois.includes(`href="${href}"`), href);
    assert.match(note(["ai_task.google_conversa", "ai_task.claude_leitura"]), /Gemini: .*Claude: /);
    // by the name of the entity too, and an empty one of the list does not count
    assert.match(note(["ai_task.minha", ""], {}, { "ai_task.minha": "Claude Leitura" }), /Claude Console/);
    assert.equal((render(panel(["ai_task.claude", "ai_task.claude_2"])).html.match(/class="uso-note"/g) || []).length, 1, "the same provider once");
    // the AIs in use all by the central of the CorrerIA (DIRETO): only its line, even with calls of before with the key of
    // the app (the owner: "quando coloquei as opções DIRETO na ia ele deixou somente aquele informativo lá embaixo, que é o certo")
    const direto = panel(["correria.claude", "correria.gemini"], { "ai_task.google_generative_ai": 3, "ai_task.claude": 2 });
    assert.equal((render(direto).html.match(/class="uso-note"/g) || []).length, 1, "only the CorrerIA line");
    assert.match(note(["correria.claude", "correria.gemini"], { "ai_task.google_generative_ai": 3 }), /Claude e Gemini pelo CorrerIA: o consumo e o custo ficam no Uso da IA do CorrerIA; o limite de cada app, em Chaves para os apps\./);
    assert.doesNotMatch(text(direto), /Google AI Studio|Claude Console/);
    assert.equal((render(panel("correria.gemini", { "ai_task.claude": 1 })).html.match(/class="uso-note"/g) || []).length, 1, "one, by the central");
    // one by the central and the other with the key of the app: its line and the CorrerIA's
    assert.match(note(["correria.claude", "ai_task.google_leitura"]), /Gemini: .*Claude e Gemini pelo CorrerIA/);
  });
  it("as notas de onde ver numa dobra fechada de início (o dono: «coloca isso dentro de uma sessão de informação retrátil para não aparecer sempre sem necessidade»)", () => {
    const v = () => usagePanel({ u: U(), head: "", using: ["ai_task.google_conversa", "ai_task.claude_leitura"] });
    const dobra = (h) => /<details class="uso-ult uso-onde"([^>]*)>([\s\S]*?)<\/details>/.exec(h);
    let d = dobra(render(v()).html);
    assert.ok(d, "a dobra");
    assert.doesNotMatch(d[1], /\bopen\b/, "fechada de início");
    assert.match(text(d[0]), /^Onde ver o consumo e o saldo Gemini: .*Claude: /);
    const abre = (open) => controls(v()).find((c) => c.on.toggle).on.toggle({ target: { open } });
    abre(true);
    d = dobra(render(v()).html);
    assert.match(d[1], /\bopen\b/, "aberta, a sessão lembra");
    for (const href of ["https://aistudio.google.com/", "https://platform.claude.com/usage"]) assert.ok(d[2].includes(`href="${href}"`), href);
    abre(false);
    assert.doesNotMatch(dobra(render(v()).html)[1], /\bopen\b/, "fechada de novo");
    assert.doesNotMatch(render(usagePanel({ u: U({ semana: { chamadas: 0 }, mes: { chamadas: 0 } }), head: "", using: "ai_task.ollama" })).html, /uso-onde/, "sem nota, sem dobra");
  });
  it("o nome de cada tipo vem do app, o que é e de onde vem (o dono: «sugestões do que? … precisa indicar corretamente em todos os cenários e apps com uso de IA»)", () => {
    const u = U({ semana: { ...U().semana, tipos: { sugestao: 2, anexo: 1, arquivo: 1, fotos: 1 } }, ultimas: [{ tipo: "sugestao", ia: "", resultado: "ok", segundos: 1, tokens: 800, quando: "2026-11-02T14:05:00-03:00" }] });
    const t = text(usagePanel({ u, head: "", kinds: USO_NOMES }));
    assert.doesNotMatch(t, /Em 7 dias/);
    assert.match(t, /Últimos pedidos \(1\) Sugestões de tarefas para começar padrão do Home Assistant/);
    assert.doesNotMatch(t, /(Sugestões|Mensagens|Fotos|Anexos|Arquivos pelo CorrerIA) (\d|padrão)|sugestao|\bmensagem \d|\bfotos \d/, "nem o nome genérico nem a chave crua");
    // cada tipo que o servidor deste app grava tem o seu nome
    assert.deepEqual(Object.keys(USO_NOMES).sort(), ["anexo", "arquivo", "conversa", "fotos", "mensagem", "sugestao", "voz"]);
    // sem o mapa do app, o nome genérico (os testes de cima); com um tipo desconhecido, a chave
    const novo = [{ tipo: "novo", ia: "", resultado: "ok", segundos: 1, tokens: 1, quando: "2026-11-02T14:05:00-03:00" }];
    assert.match(text(usagePanel({ u: U({ ultimas: novo }), head: "", kinds: USO_NOMES })), /Últimos pedidos \(1\) novo /);
  });
  it("o dono: «chamada» vira «pedido» e «cota» vira «limite» (só o texto)", () => {
    const v = usagePanel({ u: U(), day: "2026-10-29", head: "" });
    const t = text(v);
    assert.doesNotMatch(t, /chamada|\bcota\b/i, "nenhuma «chamada» nem «cota» na tela");
    assert.match(t, /Este mês 40 2 recusados pelo limite/);
    assert.match(t, /qui, 29\/10: 2 pedidos, 2 recusados pelo limite\./);
    assert.match(t, /Últimos pedidos \(\d+\)/);
    assert.match(render(v).html, /aria-label="Pedidos à IA nos últimos 7 dias"/);
    assert.match(text(usagePanel({ u: U({ ultimas: [] }), head: "" })), /Nenhum pedido\./);
  });

  it("Últimos pedidos: the last thing in the card, after the notes; the arrow then the clock, like the CorrerIA", () => {
    const h = render(usagePanel({ u: U(), head: "", using: "ai_task.claude" })).html;
    const det = h.search(/<details class="uso-ult"[\s>]/); // the owner: "separando histórico e consultas em 2 colunas": in the .uso-cons
    assert.ok(det > h.lastIndexOf('class="uso-note"') && h.lastIndexOf('class="uso-note"') > 0, "after the last note");
    assert.match(h.slice(det), /^<details class="uso-ult"[^>]*>\s*<summary><svg class="ic-s"[^>]*><path d="m9 18 6-6-6-6" \/><\/svg><svg class="ic-s"[^>]*><circle cx="12" cy="12" r="9" \/><path d="M12 7v5l3 2" \/><\/svg>Últimos pedidos \(3\)<\/summary>/);
    assert.match(h.slice(det), /<\/details>\s*<\/div><\/div>\s*<\/div>\s*$/, "nothing after it in the card");
    assert.equal((h.slice(det).match(/<svg/g) || []).length, 2, "no arrow at the end");
    assert.match(render(usagePanel({ u: U({ ultimas: [] }), head: "" })).html, /<\/svg>Últimos pedidos<\/summary>/, "none: no count");
    assert.match(usageStyles, /\.uso-ult\[open\] summary > \.ic-s:first-child \{ transform: rotate\(90deg\); \}/, "the arrow turns when open");
  });
  it("the styles are plain CSS", () => {
    assert.match(usageStyles, /\.uso-tiles \{/);
    // the owner: «o inventaria está certo»: the tiles with a border, the bars in gray and the chosen day in the app color
    assert.match(usageStyles, /\.uso-tile \{ background: var\(--rv-surface\); border: 1px solid var\(--rv-line\);/, "the tiles with a border");
    assert.match(usageStyles, /\.uso-bar i \{[^}]*background: color-mix\(in srgb, var\(--rv-muted\) 50%, transparent\)/, "the bars in gray");
    assert.match(usageStyles, /\.uso-bar\[aria-pressed="true"\] i \{ background: var\(--rv-accent\); \}/, "the chosen day in the app color");
    assert.doesNotMatch(usageStyles, /opacity: 0\.45|\.uso-bar\.today i/, "no faded app color on every bar");
    assert.match(lookStyles, /\.tag-swatches \{/);
  });
});

// ------------------------------------------------------------------ look.js

describe("look: Aparência", () => {
  it("three themes, the chosen one marked; a tap says which", () => {
    let got = null;
    const v = themePicker({ theme: "dark", onTheme: (k) => (got = k), icon });
    assert.deepEqual(labels(v), ["Sistema", "Claro", "Escuro"]);
    const c = controls(v);
    assert.deepEqual(c.map((x) => /aria-checked="true"/.test(x.attrs)), [false, false, true]);
    assert.match(c[2].attrs, /class="on"/);
    click(v, "Claro");
    assert.equal(got, "light");
    assert.match(render(v).html, /data-icon="smartphone".*data-icon="sun".*data-icon="moon"/s);
  });
  it("the colors as tags with their names; the chosen one checked", () => {
    let got = null;
    const palette = [
      { id: "vermelho", label: "Vermelho", fill: "#FF5A4F" },
      { id: "azul", label: "Azul", fill: "#2D8CFF" },
    ];
    const v = colorPicker({ palette, value: "azul", onPick: (id) => (got = id) });
    assert.deepEqual(labels(v), ["Vermelho", "Azul"]);
    const c = controls(v);
    assert.match(c[0].attrs, /style="--a:#FF5A4F"/);
    assert.match(c[1].attrs, /class="tsw on"/);
    assert.match(c[1].attrs, /aria-checked="true"/);
    click(v, "Vermelho");
    assert.equal(got, "vermelho");
  });
  describe("Cor do dia", () => {
    const palette = ["vermelho", "rosa", "grafite", "azul", "menta"].map((id) => ({ id }));
    const day = (y, m, d, h = 12, min = 0) => colorOfDay(palette, new Date(y, m - 1, d, h, min)).id;
    it("the same color all day, the next one tomorrow, round and round", () => {
      assert.equal(day(2026, 11, 3, 0, 0), day(2026, 11, 3, 23, 59));
      const week = [3, 4, 5, 6, 7, 8, 9].map((d) => day(2026, 11, d));
      const order = ["vermelho", "rosa", "azul", "menta"];
      const start = order.indexOf(week[0]);
      assert.deepEqual(week, week.map((_, i) => order[(start + i) % 4]));
      assert.notEqual(day(2026, 11, 3, 23, 59), day(2026, 11, 4, 0, 0), "it changes at midnight");
    });
    it("never the gray one, also across months, years and before 1970", () => {
      for (const [y, m, d] of [[2026, 12, 31], [2027, 1, 1], [2028, 2, 29], [1969, 12, 31], [1960, 1, 1]]) assert.notEqual(day(y, m, d), "grafite");
      const seen = new Set();
      for (let i = 0; i < 8; i++) seen.add(colorOfDay(palette, new Date(2026, 10, 28 + i)).id);
      assert.deepEqual([...seen].sort(), ["azul", "menta", "rosa", "vermelho"]);
    });
    it("a known day (the same on every device: by the local date only)", () => {
      // 2026-11-03 is day 20760 since 1970-01-01; 20760 % 4 = 0
      assert.equal(day(2026, 11, 3), "vermelho");
      assert.equal(day(2026, 11, 4), "rosa");
      assert.equal(colorOfDay(palette).id.length > 0, true, "today by default");
    });
    it("2.53.0: with the palette of the family, the same color as every app on the same day (the 11 without Grafite)", () => {
      const eleven = ["vermelho", "coral", "laranja", "ouro", "verde", "menta", "turquesa", "azul", "indigo", "lilas", "rosa"];
      const of = (y, m, d) => colorOfDay(PALETTE, new Date(y, m - 1, d, 21, 30)).id;
      for (const [y, m, d] of [[1970, 1, 1], [2026, 11, 9], [2026, 11, 10], [2027, 2, 28], [2030, 6, 15]]) {
        assert.equal(of(y, m, d), eleven[Math.floor(Date.UTC(y, m - 1, d) / 86400000) % 11], `${d}/${m}/${y}`);
      }
      assert.equal(of(1970, 1, 1), "vermelho");
      assert.equal(of(2026, 11, 9), "lilas", "9/11/2026 is day 20766; 20766 % 11 = 9");
    });
  });
});

// ------------------------------------------------------------------ swipe.js

describe("swipe", () => {
  class El {
    constructor(matches = false, overflow = "visible", sw = 0, cw = 0) {
      Object.assign(this, { m: matches, st: { overflowX: overflow }, scrollWidth: sw, clientWidth: cw });
    }
    matches() {
      return this.m;
    }
  }
  const root = {};
  const touch = (x, y, path = []) => ({ touches: [{ clientX: x, clientY: y }], composedPath: () => [...path, root], currentTarget: root });
  beforeEach(() => {
    globalThis.Element = El;
    globalThis.getComputedStyle = (el) => el.st;
    globalThis.window.innerWidth = 390;
    globalThis.window.matchMedia = () => ({ matches: false });
    mock.timers.enable({ apis: ["Date"], now: 1000000 });
  });
  afterEach(() => {
    mock.timers.reset();
    delete globalThis.window.matchMedia;
  });
  it("starts with one finger away from the edges, on the phone", () => {
    assert.deepEqual(swipeStart(touch(200, 300)), { x: 200, y: 300, at: 1000000 });
    assert.equal(swipeStart({ touches: [{}, {}] }), null, "two fingers: zoom");
    assert.equal(swipeStart({}), null);
    assert.equal(swipeStart(touch(10, 300)), null, "left edge: the menu of the Home Assistant");
    assert.equal(swipeStart(touch(380, 300)), null, "right edge: Voltar of the phone");
    window.matchMedia = (q) => ({ matches: /min-width: 1000px/.test(q) });
    assert.equal(swipeStart(touch(200, 300)), null, "the computer has the side bar");
  });
  it("not on fields, the grip, data-noswipe, what was asked to skip, or a row that scrolls sideways", () => {
    assert.equal(swipeStart(touch(200, 300, [new El(true)])), null);
    assert.equal(swipeStart(touch(200, 300, [new El(false, "auto", 800, 390)])), null);
    assert.ok(swipeStart(touch(200, 300, [new El(false, "auto", 391, 390)])), "2 px of scroll don't count");
    assert.ok(swipeStart(touch(200, 300, [new El(false, "hidden", 800, 390), { not: "an element" }])));
    let asked = "";
    const el = new El();
    el.matches = (sel) => ((asked = sel), false);
    swipeStart(touch(200, 300, [el]), ".mes-grid");
    assert.match(asked, /input, textarea, select, \[contenteditable\], \.grip, \[data-noswipe\], \.mes-grid$/);
  });
  it("ends: 70 px sideways, mostly sideways, in under 0.8 s", () => {
    const s = { x: 200, y: 300, at: 1000000 };
    const end = (x, y) => swipeEnd({ changedTouches: [{ clientX: x, clientY: y }] }, s);
    assert.equal(end(100, 310), 1, "to the left: the next tab");
    assert.equal(end(290, 300), -1);
    assert.equal(end(150, 300), 0, "50 px is not a swipe");
    assert.equal(end(100, 360), 0, "too diagonal");
    assert.equal(swipeEnd({ changedTouches: [] }, s), 0);
    assert.equal(swipeEnd({ changedTouches: [{ clientX: 0, clientY: 300 }] }, null), 0);
    mock.timers.tick(900);
    assert.equal(end(100, 300), 0, "too slow");
  });
  it("slideIn: the new page comes from the side of the finger (unless motion is reduced)", async () => {
    const anims = [];
    const page = { animate: (k, o) => anims.push([k, o]) };
    const host = { _view: () => ({ name: "lista" }), updateComplete: Promise.resolve(), renderRoot: { querySelector: () => page } };
    await slideIn(host, "lista", 1);
    await slideIn(host, "lista", -1);
    assert.deepEqual(anims.map(([k]) => k[0].transform), ["translateX(40px)", "translateX(-40px)"]);
    assert.equal(anims[0][1].duration, 280);
    window.matchMedia = (q) => ({ matches: /reduce/.test(q) });
    await slideIn(host, "lista", 1);
    assert.equal(anims.length, 2);
    await slideIn({ ...host, renderRoot: { querySelector: () => null } }, "lista", 1);
  });
});

// ------------------------------------------------------------------ datapanel.js

describe("data panel: Mais › Configurações › Dados", () => {
  class Base extends DadosAvisoMixin(hostOf(DataMixin)) {
    constructor(api) {
      super(fakeHass());
      this.hass.resolvia = api === undefined ? {} : { data: api };
      this.loaded = 0;
      this.input = { value: "x", clicks: 0, click() { this.clicks++; } };
      this.renderRoot = { querySelector: (s) => (s === "#rv-data-import" ? this.input : null) };
    }
    async _loadPrefs() {
      this.loaded++;
    }
  }
  const api = (over = {}) => ({
    calls: [],
    url: (fmt) => `/api/export/${fmt}`,
    backups: async () => ({ available: true, backups: [{ name: "resolvia-2026-11-01.zip", date: local(2026, 11, 1, 9, 5).getTime(), size: 2 * 1048576 + 300000 }, { name: "pequeno.zip", date: local(2026, 10, 30, 22, 0).getTime(), size: 300 }] }),
    createBackup: async () => ({ folder: "share/resolvia", name: "resolvia-novo.zip" }),
    import: async () => ({ added: 2, rules: 1, missing: ["todo.velha"], unsupported: 1, failed: 0 }),
    restoreBackup: async () => ({ added: 0, rules: 3 }),
    versions: async () => [{ name: "v1", when: local(2026, 11, 2, 8, 0).getTime(), lists: 2, rules: 1, reason: "antes-de-importar" }, { name: "v2", when: local(2026, 11, 1, 8, 0).getTime(), lists: 1, rules: 0, reason: "x" }],
    restoreVersion: async () => ({}),
    erase: async () => ({ rules: 2, points: 1, rooms: 0, equips: 0, ext: 0 }),
    ...over,
  });
  const P = (a = api()) => new Base(a);

  it("outside the app: no panel", () => {
    assert.equal(text(new Base(undefined)._renderDataPanel()), "");
    assert.equal(new Base(undefined)._data(), null);
  });
  it("date and time in Brazilian format", () => assert.equal(P()._dateTime(local(2026, 3, 4, 5, 6).getTime()), "04/03/2026 às 05:06"));
  it("exports, backups (size in MB or KB), import and versions", async () => {
    const p = P();
    await p._loadBackups();
    const t = text(p._renderDataPanel());
    assert.match(t, /Planilha \(CSV\).*Baixar CSV.*Baixar JSON.*Baixar ZIP/);
    // 2.107.0 (PADROES.md): the backups in a window, Ver backups
    assert.match(t, /Criar backup Ver backups Criar backup sozinho Um por semana\. Ficam os 10 últimos\. Apagados Os itens apagados ficam aqui por 30 dias\. Ver apagados Importar/);
    assert.doesNotMatch(t, /pequeno\.zip/);
    click(p._renderDataPanel(), /Ver backups/);
    assert.equal(p._sheet, "backups");
    await p._openBackups();
    const w = text(p._renderBackups());
    assert.match(w, /^Backups 01\/11\/2026 às 09:05 2,3 MB · resolvia-2026-11-01\.zip Restaurar 30\/10\/2026 às 22:00 1 KB · pequeno\.zip Restaurar$/);
    controls(p._renderBackups()).filter((c) => c.text === "Restaurar")[1].on.click();
    assert.equal(p._form.title, "Restaurar este backup?");
    assert.match(p._form.text, /30\/10\/2026 às 22:00/, "the one tapped");
    const none = P(api({ backups: async () => ({ available: true, backups: [] }) }));
    await none._openBackups();
    assert.match(text(none._renderBackups()), /Nenhum backup\. Toque em Criar backup\./);
    none._backups = null;
    assert.match(text(none._renderBackups()), /Carregando…/);
    none._backups = { available: false, backups: [] };
    assert.match(text(none._renderBackups()), /O app não consegue gravar na pasta do Home Assistant onde ficam os backups\./);
    assert.match(t, /Escolher arquivo.*Ver versões/);
    assert.deepEqual([...render(p._renderDataPanel()).html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]), ["/api/export/csv", "/api/export/json", "/api/export/zip"]);
  });
  it("the data did not open: Exportar and Criar backup are off, with the reason on top; the rest works", () => {
    const p = P();
    p._dados = { voltou: "", nao_abriu: true, falha: "" };
    const v = p._renderDataPanel();
    assert.match(text(v), /^Os dados não abriram .*Até lá, o Exportar e o Criar backup ficam desligados, para não guardar uma casa vazia\. Exportar /);
    assert.doesNotMatch(render(v).html, /href="/, "no file to download");
    assert.equal((render(v).html.match(/<button class="btn outline sm" disabled>/g) || []).length, 3);
    assert.match(controls(v).find((c) => c.text === "Criar backup").attrs, /disabled/);
    for (const b of [/Ver backups/, /Escolher arquivo/, /Ver versões/]) assert.doesNotMatch(controls(v).find((c) => b.test(c.text)).attrs, /disabled/);
  });
  it("in the preview (no file urls) a download says so instead", () => {
    const p = P(api({ url: () => "" }));
    let prevented = false;
    click(p._renderDataPanel(), /Baixar CSV/, { preventDefault: () => (prevented = true) });
    assert.equal(prevented, true);
    assert.deepEqual(p.toasts, ["Na prévia os arquivos não são baixados."]);
    const q = P();
    let prev2 = false;
    click(q._renderDataPanel(), /Baixar JSON/, { preventDefault: () => (prev2 = true) });
    assert.equal(prev2, false, "in the app the link downloads");
  });
  it("no share folder: Criar backup off, and says why", async () => {
    const p = P(api({ backups: async () => ({ available: false, backups: [] }) }));
    await p._loadBackups();
    const v = p._renderDataPanel();
    assert.match(text(v), /O app não consegue gravar na pasta do Home Assistant onde ficam os backups\./);
    assert.match(controls(v).find((c) => /Criar backup/.test(c.text)).attrs, /disabled/);
    let parado = true;
    const q = P(api({ backups: async () => (parado ? Promise.reject(new Error("sem share")) : { backups: [] }) }));
    await q._loadBackups();
    // 2.176.0 (RE-T36): sem a resposta do app, dizia que a pasta não deixa gravar
    assert.deepEqual(q._backups, { error: "O ResolvIA não respondeu.", backups: [] });
    assert.doesNotMatch(text(q._renderDataPanel()), /não consegue gravar/);
    assert.equal(text(q._renderBackups()), "Backups O ResolvIA não respondeu. Tentar de novo");
    parado = false;
    const run = click(q._renderBackups(), /Tentar de novo/);
    assert.match(text(q._renderBackups()), /Carregando…/);
    await run;
    assert.match(text(q._renderBackups()), /Nenhum backup\. Toque em Criar backup\./);
  });
  it("Criar backup: Criando…, then where it went; an error says it", async () => {
    const p = P();
    const run = click(p._renderDataPanel(), /Criar backup/);
    assert.match(text(p._renderDataPanel()), /Criando…/);
    await run;
    assert.deepEqual(p.toasts, ["Backup criado"]);
    assert.deepEqual([p.haptics, p._dataBusy], [["success"], null]);
    const q = P(api({ createBackup: async () => Promise.reject(new Error("disco cheio")) }));
    await q._createBackup();
    assert.deepEqual(q.toasts, ["Não consegui criar o backup. disco cheio"]);
  });
  it("2.185.0: Criar backup sozinho, on from the start: only off is kept", () => {
    const p = P();
    assert.match(render(p._renderDataPanel()).html, /checked="true"[^>]*aria-label="Criar backup sozinho"/);
    fire(p._renderDataPanel(), "Criar backup sozinho", "change", { target: { checked: false } });
    assert.deepEqual(p.prefs.at(-1), { backup_auto: false });
    assert.match(render(p._renderDataPanel()).html, /checked="false"[^>]*aria-label="Criar backup sozinho"/);
    fire(p._renderDataPanel(), "Criar backup sozinho", "change", { target: { checked: true } });
    assert.deepEqual(p.prefs.at(-1), { backup_auto: null });
  });
  it("2.185.0: less than 2 GB free: the card says that Criar backup sozinho stopped, while it is on; the button still works", async () => {
    const p = P(api({ backups: async () => ({ available: true, sem_espaco: true, backups: [] }) }));
    const frase = /Ver backups O backup sozinho está parado: há menos de 2 GB livres no Home Assistant\. Libere espaço\. Criar backup sozinho/;
    assert.doesNotMatch(text(p._renderDataPanel()), frase, "before the answer, nothing");
    await p._loadBackups();
    assert.match(text(p._renderDataPanel()), frase);
    assert.doesNotMatch(controls(p._renderDataPanel()).find((c) => c.text === "Criar backup").attrs, /disabled/);
    fire(p._renderDataPanel(), "Criar backup sozinho", "change", { target: { checked: false } });
    assert.doesNotMatch(text(p._renderDataPanel()), /está parado/);
  });
  it("Escolher arquivo opens the picker (cleared, so the same file can be chosen again)", () => {
    const p = P();
    click(p._renderDataPanel(), /Escolher arquivo/);
    assert.deepEqual([p.input.value, p.input.clicks], ["", 1]);
    const q = P();
    q.renderRoot = { querySelector: () => null };
    q._pickDataImport();
  });
  it("importing asks first, then says what came back", async () => {
    const p = P();
    const target = { files: [{ name: "resolvia-backup.zip" }], value: "c:/x" };
    p._onDataImport({ target });
    assert.equal(target.value, "");
    assert.equal(p._sheet, "confirm");
    assert.match(p._form.text, /passam a ser os de “resolvia-backup\.zip”/);
    await p._form.run();
    assert.deepEqual(p.toasts, ["Importando…", "Importado: 2 itens voltaram para as listas, 1 repetição. Lista não encontrada: todo.velha. 1 item ficou de fora (a lista não aceita itens novos)"]);
    assert.equal(p.loaded, 1);
    P()._onDataImport({ target: { files: [], value: "" } });
  });
  it("an import that fails says why", async () => {
    const p = P(api({ import: async () => Promise.reject(new Error("arquivo inválido")) }));
    p._onDataImport({ target: { files: [{ name: "x.json" }] } });
    await p._form.run();
    assert.equal(p.toasts.at(-1), "Não consegui importar. arquivo inválido");
  });
  it("the line of what came back covers every case", () => {
    const p = P();
    assert.equal(p._restoredText({ added: 0, rules: 0 }, "Importado"), "Importado: nenhum item faltava nas listas, 0 repetições");
    assert.equal(p._restoredText({ added: 1, rules: 2 }, "X"), "X: 1 item voltou para as listas, 2 repetições");
    assert.equal(p._restoredText({ rules: 1 }, "X"), "X: 1 repetição");
    assert.equal(p._restoredText({ rules: 0, missing: ["a", "b"], unsupported: 2, failed: 3 }, "X"), "X: 0 repetições. Listas não encontradas: a, b. 2 itens ficaram de fora (a lista não aceita itens novos). 3 itens falharam");
  });
  it("restoring a backup asks first, then says what came back; an error shows", async () => {
    const p = P();
    p._confirmRestoreBackup({ name: "b.zip", date: local(2026, 11, 1, 9, 5).getTime() });
    assert.match(p._form.text, /os do backup de 01\/11\/2026 às 09:05/);
    await p._form.run();
    assert.deepEqual(p.toasts, ["Restaurando…", "Backup restaurado: nenhum item faltava nas listas, 3 repetições"]);
    const q = P(api({ restoreBackup: async () => Promise.reject(new Error("backup corrompido")) }));
    q._confirmRestoreBackup({ name: "b.zip", date: 0 });
    await q._form.run();
    assert.equal(q.toasts.at(-1), "Não consegui restaurar. backup corrompido");
  });
  it("versions: loading, the list with why each was kept, restore", async () => {
    const p = P();
    const loading = p._openVersions();
    assert.match(text(p._renderVersions()), /Versões anteriores Carregando…/);
    await loading;
    const v = p._renderVersions();
    assert.match(text(v), /02\/11\/2026 às 08:00 2 listas personalizadas · 1 repetição · antes de importar Restaurar 01\/11\/2026 às 08:00 1 lista personalizada · automática Restaurar/); // 2.176.0 (RE-T35): sem o que é zero
    assert.deepEqual([{}, { items: 0, lists: 0, rules: 0, reason: "antes-de-apagar" }, { items: 1, rules: 2 }].map((x) => p._oQueTem(x)), ["Automática", "Antes de começar do zero", "1 item · 2 repetições · automática"]);
    p._confirmRestoreVersion({ name: "v1", when: local(2026, 11, 2, 8, 0).getTime() });
    assert.match(p._form.text, /voltam a ser os de 02\/11\/2026 às 08:00\. Os itens das listas não mudam\./);
    await p._form.run();
    assert.deepEqual([p.toasts.at(-1), p.loaded], ["Versão restaurada", 1]);
  });
  it("versions: none yet, an error, and a restore that fails", async () => {
    const p = P(api({ versions: async () => [] }));
    await p._openVersions();
    assert.match(text(p._renderVersions()), /Nenhuma versão anterior\./);
    const q = P(api({ versions: async () => Promise.reject(new Error("sem dados")) }));
    await q._openVersions();
    assert.match(text(q._renderVersions()), /Versões anteriores O ResolvIA não respondeu\. Tentar de novo$/);
    const r = P(api({ restoreVersion: async () => Promise.reject(new Error("não deu")) }));
    r._confirmRestoreVersion({ name: "v", when: 0 });
    await r._form.run();
    assert.equal(r.toasts.at(-1), "Não consegui restaurar. não deu");
  });
  it("2.53.0: the sections in the order of every app, Começar do zero last", () => {
    const t = text(P()._renderDataPanel());
    const at = ["Exportar", "Backup na pasta share", "Importar", "Versões anteriores", "Onde ficam os dados", "Começar do zero"].map((h) => t.indexOf(h));
    assert.ok(at.every((x, i) => x >= 0 && (i === 0 || x > at[i - 1])), `in order (${at})`);
    assert.match(t, /Começar do zero Apaga os itens das listas ligadas aqui, as repetições, os pontos, os cômodos, os equipamentos, quem faz, os passos e o histórico dos Gráficos\. As configurações ficam\. Antes, o app guarda uma cópia em Versões anteriores\. Apagar tudo$/);
    // 2.79.0: the common sentences like the other apps
    assert.match(t, /Backup na pasta share Uma cópia completa do app, para restaurar quando precisar\./);
    assert.match(t, /Versões anteriores O app guarda uma cópia sozinho enquanto você usa e antes de importar, restaurar ou começar do zero\. Ver versões/);
    assert.match(t, /Onde ficam os dados Os backups do Home Assistant guardam os itens e os ajustes\. Começar do zero/);
  });
  it("Começar do zero asks first, then erases and reloads; an error says it", async () => {
    let erased = 0;
    const p = P(api({ erase: async () => (erased++, {}) }));
    click(p._renderDataPanel(), /Apagar tudo/);
    assert.equal(p._sheet, "confirm");
    assert.equal(p._form.title, "Começar do zero?");
    assert.equal(p._form.text, "Apaga os itens das listas ligadas aqui e o que o app guarda deles: repetições, pontos, cômodos, equipamentos, quem faz, passos e o histórico dos Gráficos. As configurações continuam. Antes, o app guarda uma cópia em Versões anteriores, e restaurar traz de volta os itens pendentes.");
    Object.assign(p, { _hist: { p: 1 }, _histAt: NOW });
    assert.equal(p._form.label, "Apagar tudo");
    assert.equal(erased, 0, "nothing before confirming");
    await p._form.run();
    assert.deepEqual([erased, p.loaded, p.toasts.at(-1)], [1, 1, "Pronto: começando do zero. A cópia está em Versões anteriores."]);
    assert.deepEqual([p._hist, p._histAt], [null, 0], "2.176.0: os Gráficos leem o histórico de novo, já sem o de antes");
    const q = P(api({ erase: async () => Promise.reject(new Error("sem disco")) }));
    q._confirmErase();
    await q._form.run();
    assert.equal(q.toasts.at(-1), "Não consegui apagar. sem disco");
    // revisão: sem a cópia, nada foi apagado, e o aviso diz isso como veio
    const semCopia = Object.assign(new Error("Não consegui guardar a cópia em Versões anteriores. Nada foi apagado."), { code: "no_copy" });
    const r = P(api({ erase: async () => Promise.reject(semCopia) }));
    r._confirmErase();
    await r._form.run();
    assert.deepEqual([r.loaded, r.toasts.at(-1)], [0, "Não consegui guardar a cópia em Versões anteriores. Nada foi apagado."]);
  });
  it("2.176.0 (RE-F14): Começar do zero diz de quais listas os itens ficam: as que não deixam apagar e devolver", () => {
    const L = (name, over = {}) => ({ name, features: 127, hidden: false, unavailable: false, items: [{ uid: "1", status: "needs_action" }], ...over });
    const pergunta = (...listas) => {
      const p = P();
      p._L = listas;
      p._confirmErase();
      return p._form.text;
    };
    assert.match(pergunta(L("Casa"), L("Chamados", { features: 6 })), /o histórico dos Gráficos\. Os itens de Chamados ficam: essa lista não deixa o app apagar e devolver\. As configurações continuam\./);
    assert.match(pergunta(L("Chamados", { features: 6 }), L("Avisos", { features: 0 })), / Os itens de Chamados e Avisos ficam: essas listas não deixam o app apagar e devolver\. /);
    assert.match(pergunta(...["A", "B", "C"].map((n) => L(n, { features: 1 }))), / Os itens de A, B e C ficam: /);
    assert.match(pergunta(...["A", "B", "C", "D"].map((n) => L(n, { features: 1 }))), / Os itens de A, B e mais 2 listas ficam: /);
    // fora da conta: a que não está ligada aqui, a que o Home Assistant perdeu e a que não tem nada
    const nada = [L("Fora", { features: 0, hidden: true }), L("Sumida", { features: 0, unavailable: true }), L("Vazia", { features: 0, items: [] }), L("Ainda", { features: 0, items: null })];
    assert.doesNotMatch(pergunta(L("Casa"), ...nada), /ficam?:/);
  });
  it("2.176.0 (o dono: «sim para todos»): quem não administra não vê o que importa, restaura ou apaga tudo", () => {
    const beto = P();
    beto._administra = () => false;
    const v = beto._renderDataPanel();
    const t = text(v);
    for (const fora of ["Importar", "Escolher arquivo", "Versões anteriores", "Ver versões", "Ver backups", "Começar do zero", "Apagar tudo"]) assert.ok(!t.includes(fora), fora);
    assert.match(t, /^Exportar .*Baixar CSV.*Baixar JSON.*Baixar ZIP Backup na pasta share .* Criar backup Criar backup sozinho .* Ver apagados Onde ficam os dados /);
    assert.doesNotMatch(render(v).html, /rv-data-import|sec-actions two/, "o Criar backup fica na largura do botão sozinho");
    beto._dados = { voltou: "", nao_abriu: true, falha: "" };
    assert.match(text(beto._renderDataPanel()), /Quem administra o Home Assistant pode restaurar uma versão\. Até lá, /);
    // a Ana e quem o app não sabe quem é (a prévia) veem tudo
    assert.match(text(P()._renderDataPanel()), /Criar backup Ver backups .* Ver apagados Importar .* Versões anteriores .* Começar do zero /);
  });
  it("2.176.0: quem administra é o que o Home Assistant em volta diz; sem saber, sim", () => {
    const administra = new Function(`return ({ ${doPainel("_administra")} })._administra`)();
    const de = (hass) => administra.call({ hass });
    assert.deepEqual([{ user: { is_admin: true } }, { user: { is_admin: false } }, { user: {} }, {}, null].map(de), [true, false, true, true, true]);
  });
  it("2.176.0: a resposta que já diz tudo vai como veio, sem o «Não consegui…» na frente", async () => {
    const nega = (code, message) => async () => Promise.reject(Object.assign(new Error(message), { code }));
    const casos = [
      ["unauthorized", "Só quem administra o Home Assistant apaga tudo."],
      ["unavailable", "Não consegui conferir quem administra o Home Assistant. Espere um pouco e tente de novo."],
    ];
    for (const [code, frase] of casos) {
      const p = P(api({ erase: nega(code, frase), import: nega(code, frase), restoreBackup: nega(code, frase), restoreVersion: nega(code, frase) }));
      p._confirmErase();
      await p._form.run();
      p._onDataImport({ target: { files: [{ name: "x.zip", size: 1 }] } });
      await p._form.run();
      p._confirmRestoreBackup({ name: "b.zip", date: 0 });
      await p._form.run();
      p._confirmRestoreVersion({ name: "v", when: 0 });
      await p._form.run();
      assert.deepEqual(p.toasts, [frase, "Importando…", frase, "Restaurando…", frase, frase]);
      assert.equal(p.loaded, 0);
    }
    const semRede = P(api({ import: nega("disconnected", "Failed to fetch") }));
    semRede._onDataImport({ target: { files: [{ name: "x.zip", size: 1 }] } });
    await semRede._form.run();
    assert.equal(semRede.toasts.at(-1), "Sem conexão com o Home Assistant. Tente de novo.");
  });
  it("a version kept before erasing says so", async () => {
    const p = P(api({ versions: async () => [{ name: "v", when: local(2026, 11, 2, 8, 0).getTime(), lists: 1, rules: 0, items: 3, reason: "antes-de-apagar" }] }));
    await p._openVersions();
    assert.match(text(p._renderVersions()), /3 itens · 1 lista personalizada · antes de começar do zero/);
    click(p._renderVersions(), /Restaurar/);
    assert.match(p._form.text, /Os itens pendentes que faltarem voltam, sem duplicar\./, "2.107.0: the copy brings the items back");
  });
  it("the list of versions arriving after the sheet closed is dropped", async () => {
    let done;
    const p = P(api({ versions: () => new Promise((r) => (done = r)) }));
    const run = p._openVersions();
    p._sheet = null;
    p._form = { other: 1 };
    done([{ name: "v" }]);
    await run;
    assert.deepEqual(p._form, { other: 1 });
  });
});
