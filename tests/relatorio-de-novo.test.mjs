// ResolvIA 2.174.0 (a revisão da primeira versão): o relatório que não carrega diz o porquê, com o Tentar de novo embaixo, e abre
// sozinho quando a conexão volta. Antes, sem conexão, cada desenho da tela pedia o relatório outra vez, sem parar.
import { describe, it, afterEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { novaPagina } from "./_pagina.mjs";

novaPagina(); // o lit procura o navegador quando carrega
const { naoVeio } = await import("../frontend/src/busca.js");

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
    hass: { resolvia: { report: (k) => `relatorio?${k}` } },
    _histDeNovo() {},
    _repLoad: metodo("_repLoad", { naoVeio, repAviso: (x) => `<p>${x}</p>` }),
    _repDeNovo: metodo("_repDeNovo"),
    _voltou: metodo("_voltou"),
  };
  globalThis.fetch = async () => {
    const r = respostas[Math.min(t.pedidos++, respostas.length - 1)];
    if (r instanceof Error) throw r;
    return { ok: r.ok !== false, status: r.ok === false ? 502 : 200, text: async () => r.texto };
  };
  return t;
}
const SEM_REDE = new TypeError("Failed to fetch");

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

  it("a conexão voltou: só o que tinha falhado abre de novo", async () => {
    const t = tela([SEM_REDE, { texto: "ok" }]);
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
    const t = tela([SEM_REDE]);
    t._repLoad();
    await vez();
    t.nome = "agora";
    t._repLoad();
    assert.equal(t._repErro, "");
    assert.match(src, /\$\{this\._repErro\s+\? deNovo\(this\._repErro, \(\) => this\._repDeNovo\(\)\)\s+: html`<rel-corpo /);
  });

  it("a volta da conexão: a do Home Assistant e a do aparelho", () => {
    assert.match(src, /if \(antes && \(\(antes\.ha === false && this\.hass\.ha\) \|\| \(antes\.connected === false && this\.hass\.connected\)\)\) this\._voltou\(\);/);
  });
});
