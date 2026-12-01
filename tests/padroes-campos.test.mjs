// ResolvIA 2.123.0, três padrões da família (o PADROES.md):
// - «Toda busca igual» (o dono: "o buscar deve ser aquele com fundo mais cinza, isso vale para todos os apps"; "o padrão
//   pode ser sempre procurar, não precisa ser procurar XXXXX"): dentro de todo campo de busca, só «Procurar»; o fundo
//   cinza, a borda e os cantos do Procurar das Configurações.
// - «Campo obrigatório» (o dono: "campos obrigatórios deve ter talvez uma borda diferente"; "o foco deve ir para o campo
//   obrigatório quando rodado em desktop, no celular nunca ir para o campo automático"): o Item.
// - O Tab não para no Abrir tudo e no Fechar tudo, no X da janela, na alça de arrastar nem na lixeira de uma linha.
import "./_lit.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import vm from "node:vm";
import { render } from "./_lit.mjs";
import { BuscaMixin, buscaStyles } from "../frontend/src/busca.js";
import { campoRecusado } from "../frontend/src/teclado.js";
import { equipPickerStyles } from "../frontend/src/equip-picker.js";

const ler = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const SRC = readdirSync(new URL("../frontend/src/", import.meta.url)).filter((f) => f.endsWith(".js"));
const css = ler("frontend/src/styles.js");
const regra = (fonte, sel) => {
  const i = fonte.indexOf(`${sel} {`);
  assert.ok(i >= 0, `sem a regra ${sel}`);
  return fonte.slice(i, fonte.indexOf("}", i));
};

test("2.123.0: a busca rápida diz só «Procurar» dentro; o nome diz o quê", () => {
  const B = BuscaMixin(class {});
  const b = new B();
  b._busca = {};
  const { html } = render(b._buscaCampo("mem", "Procurar na memória"));
  assert.match(html, /placeholder="Procurar"/);
  assert.match(html, /aria-label="Procurar na memória"/);
});

test("2.123.0: nenhum campo de busca com outro texto dentro", () => {
  for (const f of SRC) {
    const s = ler(`frontend/src/${f}`);
    for (const m of s.matchAll(/<input\b(?:=>|[^>])*?type="search"(?:=>|[^>])*>/g)) assert.match(m[0], /placeholder="Procurar"/, `${f}: ${m[0].slice(0, 140)}`);
    assert.doesNotMatch(s, /placeholder=[^\s>]*(Buscar|Filtrar)/, f);
  }
});

test("2.123.0: toda busca com o fundo cinza, a borda fina e os cantos do Procurar das Configurações", () => {
  const ref = regra(buscaStyles, ".busca-rapida input");
  assert.match(ref, /border: 1px solid var\(--rv-line-strong\)/);
  assert.match(ref, /background: var\(--rv-surface-2\)/);
  assert.match(ref, /border-radius: 12px/);
  for (const sel of [".search-box", ".side-busca"]) {
    const r = regra(css, sel);
    assert.match(r, /background: var\(--rv-surface-2\)/, sel);
    assert.match(r, /border: 1px solid var\(--rv-line-strong\)/, sel);
    assert.match(r, /border-radius: 12px/, sel);
  }
  assert.match(regra(css, ".search-box"), /min-height: 50px/);
  const eq = regra(equipPickerStyles, ".eq-search");
  assert.match(eq, /background: var\(--rv-surface-2/);
  assert.match(eq, /border: 1px solid var\(--rv-line-strong/);
  assert.match(eq, /border-radius: 12px/);
  assert.match(eq, /min-height: 50px/);
});

test("2.123.0: o Item é obrigatório: a borda na cor do app; recusado, a vermelha, até escrever", () => {
  const p = ler("frontend/src/resolvia-panel.js");
  assert.match(p, /<textarea rows="2" data-obrigatorio="summary" aria-required="true" aria-invalid=\$\{this\._falta === "summary" \? "true" : "false"\}/);
  assert.match(p, /if \(!summary\) return this\._recusar\("summary"\);/);
  assert.match(p, /@input=\$\{\(e\) => \(\(this\._falta = ""\), this\._setForm\(\{ summary: e\.target\.value \}\)\)\}/, "escrever tira o vermelho");
  assert.match(p, /this\._form = form;\s+this\._falta = "";/, "uma janela nova começa sem o vermelho");
  assert.match(regra(css, '.field input[aria-required="true"]'), /border-color: color-mix\(in srgb, var\(--rv-accent\) 55%, var\(--rv-line-strong\)\)/);
  assert.match(css, /\.field input\[aria-invalid="true"\]:focus \{\s*border-color: var\(--rv-late\);/);
  // o vermelho vale também com o foco: a mesma força do [aria-required]:focus, e depois dele
  assert.ok(css.indexOf('.field textarea[aria-invalid="true"]:focus') > css.indexOf('.field input[aria-required="true"]:focus'));
  assert.doesNotMatch(regra(css, '.field input[aria-required="true"]'), /border-width|border:/, "a mesma espessura");
});

test("2.123.0: campoRecusado: o foco só no computador; no celular, só a rolagem, e só fora da tela", () => {
  const campo = (top, bottom) => {
    const feito = [];
    return { feito, focus: (o) => feito.push(["foco", o]), scrollIntoView: (o) => feito.push(["rolou", o]), getBoundingClientRect: () => ({ top, bottom }) };
  };
  const win = (fino) => ({ innerHeight: 800, matchMedia: (q) => ({ matches: q === "(hover: hover) and (pointer: fine)" && fino }) });
  const pc = campo(100, 150);
  assert.equal(campoRecusado(pc, win(true)), "foco");
  assert.deepEqual(pc.feito, [["foco", { preventScroll: true }], ["rolou", { block: "center" }]]);
  const cel = campo(100, 150);
  assert.equal(campoRecusado(cel, win(false)), "");
  assert.deepEqual(cel.feito, [], "à vista no celular: nada, nem o foco");
  for (const [t, b] of [[900, 950], [-80, -30]]) {
    const fora = campo(t, b);
    assert.equal(campoRecusado(fora, win(false)), "rolou");
    assert.deepEqual(fora.feito, [["rolou", { block: "center" }]], "fora da tela: rola, sem o foco");
  }
  assert.equal(campoRecusado(null, win(true)), "");
});

test("2.123.0: o Abrir tudo e o Fechar tudo ficam fora do Tab (dobrartudo.js, igual em todos os apps)", () => {
  const ctx = { window: {} };
  ctx.window.requestAnimationFrame = (f) => f();
  vm.runInNewContext(ler("frontend/src/dobrartudo.js"), ctx);
  const attrs = {};
  const b = {
    hidden: true,
    title: "",
    innerHTML: "",
    getAttribute: (k) => (k in attrs ? attrs[k] : null),
    setAttribute: (k, v) => (attrs[k] = String(v)),
    hasAttribute: (k) => k in attrs,
    getRootNode: () => raiz,
  };
  const h = { getAttribute: () => "true", hasAttribute: () => true, getClientRects: () => [1] };
  const raiz = { querySelectorAll: (sel) => (sel === ".dobrar-tudo" ? [b] : [h, h]) };
  ctx.window.dobrarTudo.rotular(raiz);
  assert.equal(attrs.tabindex, "-1");
  assert.equal(b.hidden, false);
  assert.match(b.innerHTML, /Fechar tudo/);
  // o botão que o arquivo põe nas janelas também
  assert.match(ler("frontend/src/dobrartudo.js"), /b\.className = "dobrar-tudo";\s+b\.tabIndex = -1;/);
});

test("2.123.0: o X da janela, a alça de arrastar e a lixeira de uma linha ficam fora do Tab", () => {
  let x = 0;
  for (const f of SRC) {
    const s = ler(`frontend/src/${f}`);
    // o X de toda janela (o .sheet-head; o Esc fecha)
    for (const m of s.matchAll(/<div class="sheet-head">([\s\S]*?)<\/div>/g))
      for (const bt of m[1].matchAll(/<button\b(?:=>|[^>])*?aria-label="Fechar"/g)) {
        x++;
        assert.match(bt[0], /tabindex="-1"/, `${f}: ${bt[0]}`);
      }
    for (const g of s.matchAll(/<button class="grip"(?:=>|[^>])*>/g)) assert.match(g[0], /tabindex="-1"/, `${f}: ${g[0]}`);
  }
  assert.ok(x >= 9, `os X das janelas (${x})`);
  assert.match(ler("frontend/src/chat.js"), /class="icon-btn" tabindex="-1" aria-label="Fechar"/, "a Conversa");
  assert.match(ler("frontend/src/memoria-ia.js"), /<button class="mem-del" tabindex="-1" aria-label="Apagar"/, "a lixeira de uma frase da Memória da IA");
  assert.match(ler("frontend/src/selectsheet.js"), /class="ss-x" tabindex="-1" aria-label="Fechar"/, "as caixas de seleção");
  assert.match(ler("frontend/src/suggest.js"), /<button class="grip" tabindex="-1"/, "a Ordem dos cards");
  assert.match(ler("frontend/src/resolvia-panel.js"), /<button class="grip" tabindex="-1"/, "os itens de uma lista");
});
