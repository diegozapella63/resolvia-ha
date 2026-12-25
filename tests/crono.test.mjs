// tests: ResolvIA 2.153.0 (o dono, com a janela de uma tarefa da CronologIA no InventarIA: "ele poderia abrir o editar lá do
// cronologia quando é isso aqui, tanto no resolvia quanto no inventaria"): a tarefa que a CronologIA guarda aqui abre o
// Editar dela na CronologIA, num quadro (<tela>/?editar=<calendário>|<uid>&janela=1), que avisa pronto, salvo e fechou.
import "./_lit.mjs";
import { describe, it, mock } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { nothing } from "../frontend/vendor/lit-all.min.js";
import { render, text } from "./_lit.mjs";
import { CronoMixin, enderecoCrono, cronoStyles } from "../frontend/src/crono.js";
import { alturaDentro } from "../frontend/src/util.js";

const TELA = "/api/hassio_ingress/CrOnO_123";
const LISTA = { id: "todo.casa", name: "Casa" };
const ITEM = { uid: "u-1", summary: "Trocar o filtro" };
const M = { pontos: 5, tipo: "manutencao", cal: "calendar.casa", ev: "ev-9" };

class Base {
  constructor(over = {}) {
    this._sheet = null;
    this.toasts = [];
    this.opened = [];
    this.edits = [];
    this._pts = { placar: { tela: TELA } };
    this.espelho = { "u-1": M };
    Object.assign(this, over);
  }
  _mirrored(list, uid) {
    return this.espelho[uid] || null;
  }
  _openSheet(name) {
    this._sheet = name;
    this.opened.push(name);
  }
  _closeSheet() {
    this._sheet = null;
  }
  _showToast(t) {
    this.toasts.push(t);
  }
  _openEdit(list, item, semCrono) {
    this.edits.push([item.summary, semCrono]);
    this._sheet = "item";
  }
  requestUpdate() {}
  _guardaPop() {
    return "super";
  }
}
const App = CronoMixin(Base);

/** Uma .sheet de lá, desenhada: a altura do scroll e da caixa, o fundo de cada filho e o padding de baixo. */
const folhaDe = (scrollHeight, clientHeight, fundos, padB) => ({
  scrollHeight,
  clientHeight,
  getClientRects: () => [1],
  getBoundingClientRect: () => ({ top: 0 }),
  children: fundos.map((b) => ({ getBoundingClientRect: () => ({ bottom: b, height: b ? 10 : 0 }) })),
  _pad: padB,
});

describe("2.153.0: o Editar da CronologIA", () => {
  it("o endereço: a tela da CronologIA, o calendário e o uid juntos no editar; sem um deles, nada", () => {
    assert.equal(enderecoCrono(TELA, M), `${TELA}/?editar=${encodeURIComponent("calendar.casa|ev-9")}&janela=1`);
    assert.equal(enderecoCrono("", M), "");
    assert.equal(enderecoCrono(TELA, null), "");
    assert.equal(enderecoCrono(TELA, { pontos: 1, tipo: "rotina" }), "", "uma CronologIA de antes, sem o cal e o ev");
  });

  it("abre o quadro e ouve só o quadro dele, da mesma origem: pronto, salvo e fechou", async () => {
    const ouvintes = new Set();
    const antes = { add: globalThis.addEventListener, rem: globalThis.removeEventListener, loc: globalThis.location, gcs: globalThis.getComputedStyle };
    globalThis.addEventListener = (n, f) => n === "message" && ouvintes.add(f);
    globalThis.removeEventListener = (n, f) => ouvintes.delete(f);
    globalThis.location = { origin: "http://casa" };
    globalThis.getComputedStyle = (el) => ({ paddingBottom: String(el._pad || 0), borderBottomWidth: "0" });
    const posts = [];
    const quadro = { contentWindow: { postMessage: (m, o) => posts.push([m, o]) } };
    const manda = (data, source = quadro.contentWindow, origin = "http://casa") => [...ouvintes].forEach((f) => f({ data, source, origin }));
    try {
      const a = new App();
      a.renderRoot = { querySelector: (q) => (q === ".sheet-cr iframe" ? quadro : null) };
      assert.equal(a._renderCrono(), nothing, "antes de abrir, nada");
      assert.equal(a._abrirCrono(LISTA, ITEM), true);
      assert.equal(a._sheet, "crono");
      assert.match(render(a._renderCrono()).html, /<iframe title="Editar no CronologIA" src="\/api\/hassio_ingress\/CrOnO_123\/\?editar=calendar\.casa%7Cev-9&janela=1"/);
      assert.match(text(a._renderCrono()), /Abrindo o CronologIA/);
      assert.equal(a._cronoAltura(), "", "sem a medida, a altura de sempre");
      // antes do pronto, o X fecha direto
      await a._cronoFechar();
      assert.deepEqual([a._sheet, posts], [null, []]);
      a._abrirCrono(LISTA, ITEM);
      quadro.contentDocument = { body: { children: [{ shadowRoot: { querySelectorAll: () => [folhaDe(300, 300, [80, 280], 20)] } }] } };
      manda({ novo: "pronto" }, {});
      manda({ novo: "pronto" }, quadro.contentWindow, "http://outro");
      manda("pronto");
      assert.equal(a._cq.pronto, false, "de outro quadro, de outra origem ou sem o formato: nada");
      manda({ novo: "pronto" });
      assert.equal(a._cq.pronto, true);
      assert.equal(a._cq.alt, 300, "a altura de dentro da janela de lá");
      assert.equal(a._cronoAltura(), "height:300px;");
      a._cronoMedir(a._cq);
      assert.equal(a._cq.alt, 300, "a mesma: nada muda");
      a._cronoFechar();
      assert.deepEqual(posts, [[{ novo: "fechar" }, "http://casa"]], "o X daqui pede o fechar à janela de lá");
      manda({ novo: "salvo", nome: "Trocar o filtro da geladeira" });
      assert.equal(a._sheet, null);
      assert.equal(a.toasts.at(-1), "Salvo no CronologIA: Trocar o filtro da geladeira");
      assert.equal(ouvintes.size, 0, "e para de ouvir");
      await a._cronoFim(a._cq, "de novo");
      assert.equal(a.toasts.length, 1, "o fim uma vez só");
      a._abrirCrono(LISTA, ITEM);
      manda({ novo: "salvo" });
      assert.equal(a.toasts.at(-1), "Salvo no CronologIA: Trocar o filtro", "sem o nome, o da tarefa");
      a._abrirCrono(LISTA, ITEM);
      manda({ novo: "pronto" });
      manda({ novo: "fechou" });
      assert.equal(a._sheet, null);
      assert.equal(a.toasts.length, 2, "fechou sem salvar: sem aviso");
      // o quadro sumiu: o X fecha aqui
      a._abrirCrono(LISTA, ITEM);
      manda({ novo: "pronto" });
      a.renderRoot = { querySelector: () => null };
      await a._cronoFechar();
      assert.equal(a._sheet, null);
    } finally {
      Object.assign(globalThis, { addEventListener: antes.add, removeEventListener: antes.rem, location: antes.loc, getComputedStyle: antes.gcs });
    }
  });

  it("sem a tela da CronologIA, sem o cal e o ev, ou dentro de uma janela do CorrerIA: a janela de só ver", () => {
    assert.equal(new App({ _pts: { placar: { tela: "" } } })._abrirCrono(LISTA, ITEM), false);
    assert.equal(new App({ _pts: null })._abrirCrono(LISTA, ITEM), false);
    assert.equal(new App({ espelho: { "u-1": { pontos: 1, tipo: "rotina" } } })._abrirCrono(LISTA, ITEM), false);
    assert.equal(new App({ _janela: { tipo: "item" } })._abrirCrono(LISTA, ITEM), false);
  });

  it("sem o pronto em 10 s, a janela de só ver (o _openEdit sem a CronologIA); fechada antes, não abre outra", async () => {
    const antes = { add: globalThis.addEventListener, rem: globalThis.removeEventListener };
    globalThis.addEventListener = () => {};
    globalThis.removeEventListener = () => {};
    mock.timers.enable({ apis: ["setTimeout"] });
    try {
      const a = new App();
      a._abrirCrono(LISTA, ITEM);
      mock.timers.tick(10000);
      await new Promise((r) => setImmediate(r));
      assert.equal(a.toasts.at(-1), "O CronologIA não abriu.");
      assert.deepEqual(a.edits, [["Trocar o filtro", true]]);
      const b = new App();
      b._abrirCrono(LISTA, ITEM);
      b._sheet = null;
      mock.timers.tick(10000);
      await new Promise((r) => setImmediate(r));
      assert.deepEqual([b._sheet, b.edits, b.toasts], [null, [], []]);
      const c = new App();
      c._abrirCrono(LISTA, ITEM);
      c._cq.pronto = true;
      mock.timers.tick(10000);
      assert.deepEqual(c.edits, [], "pronto: o tempo não faz nada");
    } finally {
      mock.timers.reset();
      Object.assign(globalThis, { addEventListener: antes.add, removeEventListener: antes.rem });
    }
  });

  it("o Voltar com a janela pronta devolve a entrada dela e pede o fechar; senão, o de sempre", () => {
    const antes = { h: globalThis.history, add: globalThis.addEventListener, rem: globalThis.removeEventListener };
    let frente = 0;
    globalThis.history = { forward: () => frente++ };
    globalThis.addEventListener = () => {};
    globalThis.removeEventListener = () => {};
    mock.timers.enable({ apis: ["setTimeout"] });
    try {
      const a = new App();
      assert.equal(a._guardaPop(), "super", "sem a janela da CronologIA, o de sempre");
      a._abrirCrono(LISTA, ITEM);
      assert.equal(a._guardaPop(), "super", "antes do pronto, o de sempre (ela fecha)");
      a._cq.pronto = true;
      let pediu = 0;
      a._cronoFechar = () => pediu++;
      assert.equal(a._guardaPop(), true);
      assert.deepEqual([frente, pediu, a._guardaPula], [1, 1, true]);
      assert.equal(a._guardaPop(), "super", "o popstate do forward: o de sempre (o guarda.js limpa o pula)");
      mock.timers.tick(800);
      assert.equal(a._guardaPula, false, "depois de 800 ms, limpa sozinho");
      a._guardaPop();
      a._guardaPula = false;
      mock.timers.tick(800);
      assert.equal(a._guardaPula, false, "já limpo: fica");
    } finally {
      mock.timers.reset();
      Object.assign(globalThis, { history: antes.h, addEventListener: antes.add, removeEventListener: antes.rem });
    }
  });

  it("alturaDentro: o scroll de uma janela que rola; o fim do último filho mais o padding; sem como medir, 0", () => {
    const antes = globalThis.getComputedStyle;
    globalThis.getComputedStyle = (el) => ({ paddingBottom: String(el._pad || 0), borderBottomWidth: "1" });
    try {
      const doc = (folhas, sombra = true) => ({ contentDocument: { body: { children: sombra ? [{ shadowRoot: { querySelectorAll: () => folhas } }] : [] }, querySelectorAll: () => folhas } });
      assert.equal(alturaDentro(doc([folhaDe(900, 600, [], 0)])), 900, "rola: o scroll");
      assert.equal(alturaDentro(doc([folhaDe(300, 300, [80, 0, 250], 20)])), 271, "o fim do último filho, o padding e a borda");
      assert.equal(alturaDentro(doc([folhaDe(300, 300, [100], 0)], false)), 101, "sem o Shadow DOM, no documento");
      assert.equal(alturaDentro(doc([])), 0);
      assert.equal(alturaDentro({ get contentDocument() { throw new Error("outra origem"); } }), 0);
      assert.equal(alturaDentro(null), 0);
    } finally {
      globalThis.getComputedStyle = antes;
    }
  });

  it("a tela: o toque numa tarefa espelhada tenta a CronologIA, o X e o Esc fecham por ela, e a janela é larga", () => {
    const src = readFileSync(new URL("../frontend/src/resolvia-panel.js", import.meta.url), "utf8");
    assert.match(src, /if \(!semCrono && this\._mirrored\(list\.id, item\.uid\) && this\._abrirCrono\(list, item\)\) return;/);
    assert.match(src, /if \(this\._sheet === "crono"\) return this\._cronoFechar\(\);/);
    assert.match(src, /JANELAS_LARGAS = new Set\(\[[^\]]*"crono"/);
    assert.match(src, /class ResolviaPanel extends FilaMixin\(SalvarMixin\(CronoMixin\(JanelaMixin\((\w+Mixin\()*GuardaMixin\(/);
    assert.match(cronoStyles, /\.sheet\.sheet-cr \{ height: min\(860px, 94dvh\); max-height: 94dvh;/);
  });
});

describe("2.153.0: o Editar da CronologIA, os cantos", () => {
  it("depois do pronto, mede a cada 250 ms; sem o quadro, sem medida; o nome vazio é o da tarefa; o X sem janela", async () => {
    const ouvintes = new Set();
    const antes = { add: globalThis.addEventListener, rem: globalThis.removeEventListener, loc: globalThis.location };
    globalThis.addEventListener = (n, f) => ouvintes.add(f);
    globalThis.removeEventListener = (n, f) => ouvintes.delete(f);
    globalThis.location = { origin: "http://casa" };
    mock.timers.enable({ apis: ["setTimeout", "setInterval"] });
    try {
      const a = new App();
      await a._cronoFechar();
      assert.equal(a._sheet, null, "sem a janela, nada");
      const quadro = { contentWindow: {} };
      a.renderRoot = { querySelector: () => quadro };
      a._abrirCrono(LISTA, ITEM);
      let medidas = 0;
      const medir = a._cronoMedir.bind(a);
      a._cronoMedir = (q) => (medidas++, medir(q));
      [...ouvintes].forEach((f) => f({ data: { novo: "pronto" }, source: quadro.contentWindow, origin: "http://casa" }));
      mock.timers.tick(500);
      assert.equal(medidas, 3, "uma no pronto e uma a cada 250 ms");
      assert.equal(a._cq.alt, undefined, "sem o documento de dentro, sem medida");
      a.renderRoot = undefined;
      medir(a._cq);
      a.renderRoot = { querySelector: () => quadro };
      [...ouvintes].forEach((f) => f({ data: { novo: "salvo", nome: "" }, source: quadro.contentWindow, origin: "http://casa" }));
      assert.equal(a.toasts.at(-1), "Salvo no CronologIA: Trocar o filtro");
      mock.timers.tick(500);
      assert.equal(medidas, 3, "fechada, para de medir");
      // a mensagem que chega com a janela já fechada (o quadro sumiu)
      a._abrirCrono(LISTA, ITEM);
      a.renderRoot = undefined;
      [...ouvintes].forEach((f) => f({ data: { novo: "pronto" }, source: quadro.contentWindow, origin: "http://casa" }));
      assert.equal(a._cq.pronto, false);
    } finally {
      mock.timers.reset();
      Object.assign(globalThis, { addEventListener: antes.add, removeEventListener: antes.rem, location: antes.loc });
    }
  });
});
