// ResolvIA 2.124.0, três padrões da família (o PADROES.md):
// - «O contorno do foco só com o teclado» (o dono: "percebi que o foco em vários campos fica muito estranho"): o teclas.js
//   marca o jeito da última mexida no data-foco (do <html> e do host do app); o CSS só desenha o contorno com o teclado, e
//   nas linhas de lista por dentro.
// - «Passar o mouse não pinta nada» (o dono: "olha a borda quando passo com mouse… revisar todos os apps"): nenhum :hover
//   do CSS da tela pinta, fora as linhas da barra lateral.
// - «O relatório é uma tela do app» (o dono: "pq o relatório do inventaria trás e deixa o menu lateral…"; "Igual ao
//   InventarIA"): o /relatorio é uma tela, com a parte que o servidor faz (relatorio?parte=1) no <rel-corpo>.
import "./_lit.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { pendencias, reportHtml } from "../resolvia/rootfs/app/lib/report.js";
import { RelCorpo, nomeDoDia, baixarNoTopo, dadosDaParte } from "../frontend/src/relatorio.js";

const ler = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const SRC = readdirSync(new URL("../frontend/src/", import.meta.url)).filter((f) => f.endsWith(".js"));

/** Cada regra com :hover de um texto de CSS: [seletor, [propriedades]]. */
export function hovers(css) {
  const out = [];
  for (const m of css.matchAll(/:hover/g)) {
    const i = m.index;
    const a = Math.max(css.lastIndexOf("}", i), css.lastIndexOf("{", i), css.lastIndexOf(";", i), css.lastIndexOf("`", i));
    const b = css.indexOf("{", i);
    const c = css.indexOf("}", b);
    const sel = css.slice(a + 1, b).replace(/\s+/g, " ").trim();
    const props = css.slice(b + 1, c).split(";").filter((p) => p.includes(":")).map((p) => p.split(":")[0].trim());
    out.push([sel, props]);
  }
  return out;
}
// o que um :hover pode fazer: o cursor, o sublinhado de um link e mostrar um botão escondido
const PODE = new Set(["cursor", "text-decoration", "text-decoration-line", "text-underline-offset", "opacity"]);
const LATERAL = /^\.side-link:hover, \.side-list:hover, \.side-cal:hover$/;

test("2.124.0: o teclas.js marca o jeito da última mexida (o teclado ou o ponteiro)", () => {
  const t = ler("frontend/src/teclas.js");
  assert.ok(t.includes('window.addEventListener("pointerdown", () => marcarFoco("ponteiro"), true);'));
  assert.ok(t.includes('if (e.key === "Tab" || (/^(Arrow|Page)|^(Home|End)$/.test(e.key) && !escrevendo(ativo()))) marcarFoco("teclado");'));
  assert.ok(t.includes("for (const el of [document.documentElement, r && r.host])"));
});

test("2.124.0: o contorno do foco só com o teclado, na cor do app, por dentro nas linhas", () => {
  const css = ler("frontend/src/styles.js");
  assert.match(css, /:focus-visible \{\s*outline: 2px solid var\(--rv-accent-ink\);\s*outline-offset: 2px;\s*\}/);
  assert.match(css, /:host\(:not\(\[data-foco="teclado"\]\)\) :focus-visible,\s*:host\(:not\(\[data-foco="teclado"\]\)\) \.switch input:focus-visible \+ \.track \{\s*outline: none !important;\s*\}/);
  assert.match(css, /\.more-row:focus-visible,\s*\.list-card:focus-visible,\s*\.side-link:focus-visible,\s*\.side-list:focus-visible,[^{]*\{\s*outline-offset: -2px;/);
  const ss = ler("frontend/src/selectsheet.js");
  assert.ok(ss.includes('html[data-foco="teclado"] .ss-opt:focus-visible{background:var(--ss-soft2)}'));
  assert.ok(ss.includes('html:not([data-foco="teclado"]) .ss-wrap :focus-visible{outline:none}'));
});

test("2.124.0: passar o mouse não pinta nada (fora a barra lateral)", () => {
  let n = 0;
  for (const f of SRC) {
    for (const [sel, props] of hovers(ler(`frontend/src/${f}`))) {
      if (sel.startsWith("@media")) continue;
      n++;
      if (LATERAL.test(sel)) continue;
      assert.deepEqual(props.filter((p) => !PODE.has(p)), [], `${f}: ${sel}`);
    }
  }
  assert.ok(n >= 1, "a barra lateral continua com o fundo claro");
});

test("2.124.0: o relatório é uma tela do app (o /relatorio, a barra lateral, o ‹ Mais)", () => {
  const p = ler("frontend/src/resolvia-panel.js");
  assert.ok(p.includes('if (p === "/relatorio") return { name: "relatorio" };'));
  assert.ok(p.includes('const IN_MORE = ["listas", "graficos", "relatorio", "config", "sobre"];'));
  assert.match(p, /const HA_TELAS = \/\^\\\/\([^)]*\|relatorio\|/);
  assert.ok(p.includes('${item("relatorio", "/relatorio", "Relatório", "clipboard-list")}'));
  assert.ok(p.includes('<rel-corpo class="rep-corpo" .html=${this._repHtml || ""}></rel-corpo>'));
  assert.ok(!/location\.href = r\.report/.test(p), "sem sair do app");
  const tela = p.slice(p.indexOf("  _renderReport() {"), p.indexOf("  // Arrastar para o lado"));
  // 2.139.1: o alto de toda tela, com o título; o ‹ Mais só sem a barra lateral
  assert.ok(tela.includes('${this._renderPageHead("Relatório", null, "lateral")}'));
  assert.ok(p.includes('<button class="uplink ${up === "lateral" ? "na-lateral" : ""}" @click=${() => this._toMenu()}>${icon("chevron-left")}Mais</button>'));
  assert.ok(tela.indexOf("Baixar PDF") < tela.indexOf("<rel-corpo"), "o Baixar PDF em cima");
});

test("2.124.0: a parte do relatório, sem a página em volta, no tema do app", () => {
  const rep = pendencias({ lists: [{ id: "todo.casa", name: "Casa", hidden: false, due: true }], items: new Map([["todo.casa", [{ summary: "Regar as plantas", status: "needs_action", uid: "1" }]]]), now: Date.UTC(2026, 11, 1, 12) });
  const parte = reportHtml(rep, { tema: "escuro", cor: "#3b82f6", parte: true });
  assert.ok(parte.startsWith("<style>:host{display:block;--a:#3b82f6;--bg:var(--ha-bg-dark"));
  assert.ok(!/<html|<body|class="barra"|Voltar|@font-face/.test(parte), "só a parte: o app desenha o alto, as escolhas e o Baixar PDF");
  for (const pedaco of ['<header class="cab">', "Relatório de pendências", 'class="resumo"', "Regar as plantas", '<footer class="marca">']) assert.ok(parte.includes(pedaco), pedaco);
  assert.ok(reportHtml(rep, { tema: "claro", parte: true }).includes("--bg:var(--ha-bg-light"));
  // a página do servidor continua igual (o mesmo estilo)
  const pagina = reportHtml(rep, { tema: "claro" });
  assert.ok(pagina.startsWith("<!doctype html>") && pagina.includes('<div class="barra">') && pagina.includes(".cab{display:flex;gap:14px;"));
});

test("2.124.0: o <rel-corpo> põe a parte num Shadow DOM só dela; o nome do PDF com o dia", () => {
  const sombra = { innerHTML: "" };
  const el = Object.create(RelCorpo.prototype);
  el.attachShadow = () => (el.shadowRoot = sombra);
  el.html = "<style>p{color:red}</style><p>oi</p>";
  assert.equal(sombra.innerHTML, "<style>p{color:red}</style><p>oi</p>");
  sombra.innerHTML = "mexido";
  el.html = "<style>p{color:red}</style><p>oi</p>"; // o mesmo: não desenha de novo
  assert.equal(sombra.innerHTML, "mexido");
  assert.equal(el.html, "<style>p{color:red}</style><p>oi</p>");
  assert.equal(nomeDoDia("pendencias", new Date(2026, 11, 1)), "pendencias-2026-12-01.pdf");
  assert.equal(baixarNoTopo({ currentTarget: null }), false);
});

test("2.124.0: o relatorio.js (igual no MemorIA) lê as escolhas e os emojis que faltam do <main> da parte", () => {
  const d = dadosDaParte('<style>x</style><main class="relatorio" data-escolhas="{&quot;bloco&quot;:&quot;b1&quot;,&quot;nome&quot;:&quot;Ana &amp; Beto&quot;}" data-faltam="[&quot;😀&quot;]"><p>oi</p></main>');
  assert.deepEqual(d, { escolhas: { bloco: "b1", nome: "Ana & Beto" }, faltam: ["😀"] });
  assert.deepEqual(dadosDaParte("<main><p>sem dados</p></main>"), { escolhas: null, faltam: [] });
  assert.deepEqual(dadosDaParte('<main data-escolhas="{quebrado">'), { escolhas: null, faltam: [] });
  assert.deepEqual(dadosDaParte(null), { escolhas: null, faltam: [] });
});