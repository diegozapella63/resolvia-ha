// ResolvIA 2.185.0 (o dono, com as notas da versão dentro do app: "importante… isso vale para todos os apps?"): o cartão
// Novidades da versão do Sobre (about.js, igual nos três em Lit) e o pedido dele ao servidor (o _loadNovidades do painel).
import { render, text } from "./_lit.mjs";
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { doPainel } from "./_painel.mjs";
import { aboutPage, novidadesCard, PRODUCTS } from "../frontend/src/about.js";

const v = (versao, ...itens) => ({ versao, itens });

describe("2.185.0 Sobre › Novidades da versão", () => {
  it("a de agora à vista, as de antes numa linha que dobra; sem elas, sem o cartão", () => {
    const com = (novidades) => render(aboutPage({ app: "ResolvIA", version: "1.2.0", novidades }));
    for (const nada of [undefined, null, []]) assert.doesNotMatch(com(nada).html, /about-nov/);
    const so = com([v("1.2.0", "**Salvar**: fica à vista.", "Um ** sozinho")]).html;
    assert.match(so, /Novidades da versão<\/h2>/);
    assert.match(so, /Versão 1\.2\.0<\/h3>[\s\S]*<li><b>Salvar<\/b>: fica à vista\.<\/li>\s*<li>Um \*\* sozinho<\/li>/);
    assert.doesNotMatch(so, /Versões anteriores/, "só uma: nada para dobrar");
    const t = text(aboutPage({ app: "ResolvIA", version: "1.2.0", novidades: [v("1.2.0", "a"), v("1.1.0", "b"), v("1.0.0", "c")] }));
    assert.match(t, /desenvolvimento de softwares .*Novidades da versão Versão 1\.2\.0 a Versões anteriores Versão 1\.1\.0 b Versão 1\.0\.0 c Por que CorrerIA\?/);
    for (const [nome] of PRODUCTS) assert.match(t, new RegExp(`${nome.slice(0, -2)} ?${nome.slice(-2)}`));
    assert.match(t, /Este app · v1\.2\.0/);
  });
  it("Versões anteriores: um toque mostra, outro esconde, e o leitor de tela sabe", () => {
    const { html, fns } = render(novidadesCard([v("1.2.0", "a"), v("1.1.0", "b")]));
    assert.match(html, /class="nov-antes fechado"[\s\S]*class="agrupar-l" tabindex="-1" aria-expanded="false"/);
    const classes = new Set(["fechado"]);
    const linha = { parentElement: { classList: { toggle: (c) => (classes.has(c) ? (classes.delete(c), false) : (classes.add(c), true)) } }, setAttribute: (k, x) => (linha[k] = x) };
    fns[0]({ currentTarget: linha });
    assert.deepEqual([classes.size, linha["aria-expanded"]], [0, "true"]);
    fns[0]({ currentTarget: linha });
    assert.deepEqual([classes.has("fechado"), linha["aria-expanded"]], [true, "false"]);
  });
  it("pedidas ao abrir o Sobre, uma vez; o que não veio é pedido na próxima, sem aviso nenhum", async () => {
    const T = new Function(`return class { ${doPainel("_loadNovidades")} }`)();
    const t = Object.assign(new T(), { desenhos: 0, requestUpdate: () => t.desenhos++ });
    await t._loadNovidades(); // antes da conexão: nada
    let pedidos = 0, falha = true;
    t.hass = { callWS: async (m) => ((pedidos++, assert.deepEqual(m, { type: "resolvia/novidades" })), falha ? Promise.reject(new Error("caiu")) : { versoes: [v("1.2.0", "a")] }) };
    await t._loadNovidades();
    assert.deepEqual([t._novidades || null, t.desenhos], [null, 0]);
    falha = false;
    await t._loadNovidades();
    await t._loadNovidades();
    assert.deepEqual([t._novidades[0].versao, pedidos, t.desenhos], ["1.2.0", 2, 1]);
    assert.match(doPainel("updated"), /if \(changed\.has\("_path"\) && view\.name === "sobre"\) this\._loadNovidades\(\);/);
  });
});
