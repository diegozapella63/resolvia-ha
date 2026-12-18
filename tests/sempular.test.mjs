// O sempular.js (o mesmo arquivo no ResolvIA, no MemorIA e no EconomIA): o título do cartão que fecha fica no mesmo lugar
// da tela, também no fim da página (a folga embaixo), contra uma caixa que rola de mentira.
import { describe, it } from "node:test";
import assert from "node:assert/strict";

let agora = 1000;
performance.now = () => agora;
const raf = [];
const naJanela = {};
const estilos = new Map();
globalThis.window = globalThis;
window.addEventListener = (ev, fn) => ((naJanela[ev] ||= []).push(fn));
window.removeEventListener = (ev, fn) => (naJanela[ev] = (naJanela[ev] || []).filter((f) => f !== fn));
globalThis.requestAnimationFrame = (fn) => raf.push(fn);
globalThis.getComputedStyle = (el) => estilos.get(el) || { overflowY: "visible", paddingBottom: "0px" };

/** Uma caixa que rola: o conteúdo, a parte à vista, a rolagem cortada no fim como no navegador, e o padding de baixo. */
function caixa({ conteudo, visivel, topo = 0, base = 10, rola = true }) {
  const ouv = {};
  const p = {
    conteudo,
    clientHeight: visivel,
    _topo: topo,
    style: { paddingBottom: "", removeProperty(k) { if (k === "padding-bottom") this.paddingBottom = ""; } },
    get extra() { return this.style.paddingBottom ? parseFloat(this.style.paddingBottom) - base : 0; },
    get scrollHeight() { return this.conteudo + this.extra; },
    get scrollTop() { return this._topo; },
    set scrollTop(v) { this._topo = Math.max(0, Math.min(v, this.scrollHeight - this.clientHeight)); },
    addEventListener: (ev, fn) => (ouv[ev] = fn),
    removeEventListener: (ev) => delete ouv[ev],
    ouv,
    encolhe(n) { this.conteudo -= n; this.scrollTop = this._topo; },
  };
  estilos.set(p, { overflowY: rola ? "auto" : "visible", get paddingBottom() { return p.style.paddingBottom || `${base}px`; } });
  return p;
}
const titulo = (p, y, pai = { parentElement: p }) => ({ isConnected: true, ...pai, getBoundingClientRect: () => ({ top: y - p.scrollTop }) });
const pagina = caixa({ conteudo: 3000, visivel: 800, rola: false, base: 0 });
const corpo = { style: pagina.style };
estilos.set(corpo, { paddingBottom: "0px" });
globalThis.document = { scrollingElement: pagina, documentElement: pagina, body: corpo };
await import("../frontend/src/sempular.js");
const { semPular } = window;
const espera = () => new Promise((r) => setTimeout(r, 0));
const quadros = () => raf.splice(0).forEach((f) => f());

describe("sempular.js: o título que fecha fica no lugar", () => {
  it("no fim da página: a folga embaixo dá o espaço que falta; o título não se mexe; passado 1 s, a folga abaixo da tela sai ao rolar", async () => {
    const p = caixa({ conteudo: 2000, visivel: 900, topo: 1100 });
    const t = titulo(p, 1541);
    semPular.segurar(t);
    assert.equal(t.getBoundingClientRect().top, 441);
    p.encolhe(200); // o cartão fechou: a página encurta, e a rolagem é cortada no fim
    assert.equal(t.getBoundingClientRect().top, 641, "sem o arquivo, o título desceria 200 px");
    semPular.acertar();
    assert.deepEqual([t.getBoundingClientRect().top, p.style.paddingBottom, p.scrollTop], [441, "210px", 1100]);
    quadros();
    p.ouv.scroll(); // preso: rolar não tira a folga
    assert.equal(p.style.paddingBottom, "210px");
    agora += 1100;
    semPular.acertar(); // solto: no fim da página, nada abaixo da tela
    assert.equal(semPular._estado().s, null);
    assert.equal(p.style.paddingBottom, "210px");
    p.scrollTop = 1000;
    p.ouv.scroll();
    assert.equal(p.style.paddingBottom, "110px", "rolou 100 para cima: saem 100");
    p.scrollTop = 600;
    p.ouv.scroll();
    assert.deepEqual([p.style.paddingBottom, semPular._estado().folga, "scroll" in p.ouv], ["", null, false], "e a folga toda sai");
    await espera();
  });

  it("no meio da página nada se mexe; a roda e o toque soltam; no Abrir tudo, vale o primeiro título", async () => {
    agora += 5000;
    const p = caixa({ conteudo: 5000, visivel: 900, topo: 1000 });
    const a = titulo(p, 1400);
    const b = titulo(p, 2400);
    semPular.segurar(a);
    semPular.segurar(b); // no mesmo toque (o Abrir tudo): fica o primeiro
    assert.equal(semPular._estado().s.el, a);
    p.encolhe(300); // abaixo do título: nada muda na tela
    semPular.acertar();
    assert.deepEqual([a.getBoundingClientRect().top, p.style.paddingBottom], [400, ""]);
    naJanela.wheel[0]();
    assert.equal(semPular._estado().s, null, "a roda solta");
    await espera();
    semPular.segurar(b);
    naJanela.pointerdown[0]();
    assert.equal(semPular._estado().s, null, "um toque em outro lugar também");
    naJanela.touchmove[0](); // nada preso: nada a fazer
    semPular.segurar(null);
    semPular.segurar({});
    assert.equal(semPular._estado().s, null, "sem título, nada");
    await espera();
  });

  it("no Shadow DOM dos apps em Lit, sobe pelo host; sem caixa que rola, a página leva a folga no body", async () => {
    agora += 5000;
    const p = caixa({ conteudo: 1800, visivel: 900, topo: 900 });
    const t = titulo(p, 1300, { parentElement: null, parentNode: { host: p } });
    semPular.segurar(t);
    p.encolhe(100);
    quadros();
    assert.equal(t.getBoundingClientRect().top, 400, "o quadro seguinte acerta");
    agora += 2000;
    semPular.acertar();
    await espera();
    const solto = { isConnected: true, parentElement: corpo, getBoundingClientRect: () => ({ top: 1200 - pagina.scrollTop }) };
    pagina.scrollTop = 2200;
    semPular.segurar(solto);
    pagina.encolhe(150);
    semPular.acertar();
    assert.deepEqual([solto.getBoundingClientRect().top, corpo.style.paddingBottom], [-1000, "150px"], "a folga no body, e o título no lugar");
    naJanela.scroll.at(-1)();
    semPular.solta();
    assert.equal(corpo.style.paddingBottom, "150px", "no fim da página, nada abaixo da tela");
    pagina.scrollTop = 1500;
    naJanela.scroll.at(-1)();
    assert.equal(corpo.style.paddingBottom, "", "rolou para cima: sai");
    const desligado = titulo(p, 1300);
    semPular.segurar(desligado);
    desligado.isConnected = false;
    semPular.acertar();
    assert.equal(semPular._estado().s, null, "o título saiu da tela: solta");
  });

  it("a folga de uma caixa sai quando outra precisa; um título sem pai usa a página", async () => {
    agora += 5000;
    await espera();
    const p1 = caixa({ conteudo: 2000, visivel: 900, topo: 1100 });
    const t1 = titulo(p1, 1500);
    semPular.segurar(t1);
    p1.encolhe(200);
    semPular.acertar();
    assert.equal(p1.style.paddingBottom, "210px");
    await espera();
    const p2 = caixa({ conteudo: 1500, visivel: 900, topo: 600 });
    const t2 = titulo(p2, 1000);
    semPular.segurar(t2); // outro toque, em outra caixa: o primeiro é solto
    p2.encolhe(100);
    semPular.acertar();
    assert.deepEqual([p1.style.paddingBottom, p2.style.paddingBottom, t2.getBoundingClientRect().top], ["", "110px", 400]);
    agora += 2000;
    semPular.acertar();
    await espera();
    const orfao = { isConnected: true, parentElement: null, parentNode: null, getBoundingClientRect: () => ({ top: 10 }) };
    semPular.segurar(orfao);
    assert.equal(semPular._estado().s.p, pagina, "sem caixa em volta: a página");
    semPular.solta();
    semPular.solta(); // já solto: nada
  });
});
