// ResolvIA 2.174.0 (a revisão da primeira versão): o relatório que não carrega diz o porquê, com o Tentar de novo embaixo, e abre
// sozinho quando a conexão volta. Antes, sem conexão, cada desenho da tela pedia o relatório outra vez, sem parar.
import { describe, it, afterEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { novaPagina, desenhar, textoDe, botoesDe } from "./_pagina.mjs";

novaPagina(); // o lit procura o navegador quando carrega
const { naoVeio, deNovo } = await import("../frontend/src/busca.js");
const { DadosAvisoMixin } = await import("../frontend/src/dados-aviso.js");
const { semFrase } = await import("../frontend/src/util.js");
const { html, nothing } = await import("../frontend/vendor/lit-all.min.js");

const src = readFileSync(new URL("../frontend/src/resolvia-panel.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
/** Um método da classe do app, para rodar com um this de mentira. */
const metodo = (nome, usa = {}) => {
  const i = src.indexOf(`\n  ${nome}(`);
  assert.ok(i > 0, nome);
  return new Function(...Object.keys(usa), `return function ${src.slice(i + 3, src.indexOf("\n  }\n", i) + 4)}`)(...Object.values(usa));
};
const vez = () => new Promise((r) => setImmediate(r));
const fetchDeAntes = globalThis.fetch;
afterEach(() => (globalThis.fetch = fetchDeAntes));

/** A tela do relatório, com o que o servidor responde a cada pedido. */
function tela(respostas) {
  const t = {
    pedidos: 0,
    desenhos: 0,
    nome: "relatorio",
    _view: () => ({ name: t.nome }),
    _repQuery: () => "parte=1",
    requestUpdate: () => t.desenhos++,
    _dadosNaoAbriu: () => false,
    _app: (k, v) => v, // a ordem de sempre (o relatorio-ordem.test.mjs)
    hass: { resolvia: { report: (k) => `relatorio?${k}` } },
    _histDeNovo() {},
    _repLoad: metodo("_repLoad", { naoVeio, semFrase, repAviso: (x) => `<p>${x}</p>` }),
    _repDeNovo: metodo("_repDeNovo"),
    _voltou: metodo("_voltou"),
  };
  globalThis.fetch = async () => {
    const r = respostas[Math.min(t.pedidos++, respostas.length - 1)];
    if (r instanceof Error) throw r;
    return { ok: r.ok !== false, status: r.status || (r.ok === false ? 502 : 200), text: async () => r.texto };
  };
  return t;
}
const SEM_REDE = new TypeError("Failed to fetch");

/** A tela do relatório desenhada, com o aviso dos dados de verdade (dados-aviso.js). */
function desenha(t) {
  const { _dadosNaoAbriu, _administra, _dadosCard } = DadosAvisoMixin(class {}).prototype;
  const icon = () => nothing;
  return Object.assign(t, {
    _dadosNaoAbriu,
    _administra,
    _dadosCard,
    _secHead: (ic, titulo, texto) => html`<h2>${titulo}</h2><p>${texto}</p>`,
    _openBackups: () => (t.abriu = "backups"),
    _L: [{ id: "todo.casa", name: "Casa", hidden: false }],
    _semLista: () => null,
    _repItens: () => false,
    _repCards: () => ({ rows: [{ id: "resumo", off: false }] }),
    _renderPageHead: (titulo) => html`<h1>${titulo}</h1>`,
    _renderReport: metodo("_renderReport", { html, icon, nothing, deNovo, colorVars: () => "", nomeDoDia: () => "pendencias.pdf", altoFechado: () => false, store: { get: () => false }, REP_FILTROS_KEY: "filtros" }),
  });
}

describe("o relatório que não carrega", () => {
  it("sem conexão: a frase, um pedido só, e o Tentar de novo pede outra vez", async () => {
    const t = tela([SEM_REDE, { texto: "<main>pronto</main>" }]);
    t._repLoad();
    await vez();
    assert.equal(t._repErro, "Sem conexão com o Home Assistant.");
    for (let i = 0; i < 5; i++) t._repLoad(); // cada desenho da tela passa por aqui
    await vez();
    assert.equal(t.pedidos, 1);
    t._repDeNovo();
    assert.equal(t._repErro, "");
    t._repLoad();
    await vez();
    assert.equal(t.pedidos, 2);
    assert.equal(t._repHtml, "<main>pronto</main>");
    assert.equal(t._repErro, "");
  });

  it("o app parado diz que ele não respondeu", async () => {
    const t = tela([{ ok: false, texto: "" }]);
    t._repLoad();
    await vez();
    assert.equal(t._repErro, "O ResolvIA não respondeu.");
  });

  it("2.176.0 (RE-T36): a sessão do Home Assistant que acabou diz o que fazer", async () => {
    const t = tela([{ ok: false, status: 401, texto: "401: Unauthorized" }]);
    t._repLoad();
    await vez();
    assert.equal(t._repErro, "A sessão do Home Assistant expirou. Recarregue a página.");
  });

  it("a conexão voltou: só o que tinha falhado abre de novo", async () => {
    const t = tela([SEM_REDE, { texto: "ok" }]);
    t._filaDepois = () => {}; // 2.184.0: a fila de quem estava sem conexão (o fila.test.mjs)
    t._repLoad();
    await vez();
    t._voltou();
    t._repLoad();
    await vez();
    assert.equal(t.pedidos, 2);
    assert.equal(t._repHtml, "ok");
    const antes = t.desenhos;
    t._voltou();
    t._repLoad();
    assert.equal(t.pedidos, 2, "com o relatório na tela, nada é pedido");
    assert.equal(t.desenhos, antes);
  });

  it("sair da tela esquece o erro; a tela mostra o cartão no lugar do relatório", async () => {
    const t = desenha(tela([SEM_REDE]));
    t._repLoad();
    await vez();
    assert.match(textoDe(t._renderReport()), /Baixar PDF Sem conexão com o Home Assistant\. Tentar de novo$/);
    t.nome = "agora";
    t._repLoad();
    assert.equal(t._repErro, "");
  });

  it("2.176.0: com os dados que não abriram, nada de números: o PDF desligado e o cartão que diz por quê; voltaram, abre sozinho", async () => {
    const t = desenha(tela([{ texto: "<main>pronto</main>" }]));
    t._dados = { voltou: "", nao_abriu: true, falha: "" };
    t._repHtml = "<main>de antes</main>";
    t._repLoad();
    t._repLoad();
    await vez();
    assert.equal(t.pedidos, 0, "nem pede");
    const v = t._renderReport();
    assert.match(textoDe(v), /^Relatório .*Baixar PDF Os dados não abriram Não consegui abrir os dados guardados\. Nada foi apagado\. Restaure um backup ou importe um arquivo\. Ver backups$/);
    assert.match(desenhar(v).html, /<button class="btn primary" disabled>/);
    assert.doesNotMatch(desenhar(v).html, /<rel-corpo|download=|de antes/, "nem o relatório nem o endereço do PDF");
    botoesDe(v).find((b) => b.texto === "Ver backups").fn();
    assert.equal(t.abriu, "backups");
    t._dados = { voltou: "", nao_abriu: false, falha: "" };
    t._repLoad();
    await vez();
    assert.equal(t._repHtml, "<main>pronto</main>");
    assert.match(desenhar(t._renderReport()).html, /<a class="btn primary" href="relatorio\?parte=1" download="pendencias\.pdf"/);
  });

  it("a volta da conexão: a do Home Assistant e a do aparelho", () => {
    assert.match(src, /if \(antes && \(\(antes\.ha === false && this\.hass\.ha\) \|\| \(antes\.connected === false && this\.hass\.connected\)\)\) this\._voltou\(\);/);
  });
});
