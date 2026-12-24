// ResolvIA 2.177.0: o que os outros apps acharam e o que faltava da revisão, sem abrir a tela (com ela aberta, tests/e2e): a
// letra clara demais, o cursor que chega atrasado e as medidas.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { PALETTE, colorVars } from "../frontend/src/util.js";

const ler = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8").replace(/\r\n/g, "\n");
const semNotas = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "");
const FONTES = readdirSync(new URL("../frontend/src/", import.meta.url)).filter((f) => f.endsWith(".js"));
/** As regras de um CSS: [seletor, corpo], sem os comentários. */
const regras = (s) => [...semNotas(s).matchAll(/([^{}]*)\{([^{}]*)\}/g)].map((m) => [m[1].replace(/\s+/g, " ").trim(), m[2].replace(/\s+/g, " ").trim()]);

describe("2.177.0: nenhuma letra clara demais", () => {
  const cor = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mistura = (a, b, k) => a.map((x, i) => x * k + b[i] * (1 - k));
  const luz = (c) => c.map((x) => ((x /= 255) <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)).reduce((s, x, i) => s + x * [0.2126, 0.7152, 0.0722][i], 0);
  const contraste = (a, b) => (Math.max(luz(a), luz(b)) + 0.05) / (Math.min(luz(a), luz(b)) + 0.05);

  it("o cinza mais claro (--rv-faint, 2,6:1) fica só nos ícones: o Procurar e o Novo item vazios usam o que se lê", () => {
    let icones = 0;
    for (const f of FONTES)
      for (const [sel, corpo] of regras(ler(`frontend/src/${f}`)))
        if (/(?:^|; ?)color: ?var\(--rv-faint\)/.test(corpo)) {
          icones++;
          assert.match(sel, /(\.i|\.grip|\.icon-btn\.mini)$/, `${f}: ${sel}`);
        }
    assert.equal(icones, 3);
  });

  it("as 12 cores das listas, na etiqueta e no texto: 4,5:1 nos dois temas", () => {
    for (const [escuro, papel] of [[false, "#ffffff"], [true, "#1c1c1c"]])
      for (const c of PALETTE) {
        const v = colorVars(c, escuro);
        const tinta = cor(/--ci:(#\w{6})/.exec(v)[1]);
        const [r, g, b, a] = /--cs:rgba\((.+?)\)/.exec(v)[1].split(",").map(Number);
        const x = contraste(tinta, mistura([r, g, b], cor(papel), a));
        assert.ok(x >= 4.5, `${c.label}, ${escuro ? "escuro" : "claro"}: ${x.toFixed(2)}`);
      }
  });
});

describe("2.177.0: o cursor não chega atrasado", () => {
  /** O que está entre os parênteses que abrem em i. */
  const dentro = (s, i) => {
    let n = 0;
    for (let k = i; k < s.length; k++) {
      if (s[k] === "(") n++;
      else if (s[k] === ")" && !--n) return s.slice(i + 1, k);
    }
    return "";
  };
  it("nenhum relógio põe o cursor num campo: a pessoa já podia estar em outro, e o que ela digita iria para lá", () => {
    let relogios = 0;
    for (const f of FONTES) {
      const s = ler(`frontend/src/${f}`);
      for (const m of s.matchAll(/(?:setTimeout|requestAnimationFrame)\(/g)) {
        relogios++;
        const corpo = dentro(s, m.index + m[0].length - 1);
        // a janela das opções de uma caixa: o cursor vai para a opção escolhida, e escrever já procura
        if (/\.focus\(/.test(corpo)) assert.equal(f, "selectsheet.js", `${f}: ${corpo.slice(0, 120)}`);
      }
    }
    assert.ok(relogios > 20, `${relogios}`);
    // o Procurar de uma aba (teclas.js) espera a tela chegar, e olha antes se a pessoa já está em outro lugar
    assert.match(ler("frontend/src/teclas.js"), /a pessoa já está em outro lugar[^\n]*\n\s*if \(a && a !== document\.body && a !== aba /);
    // as janelas põem o cursor assim que ficam prontas, sem relógio
    assert.match(ler("frontend/src/resolvia-panel.js"), /this\.updateComplete\.then\(\(\) => \{\s*const ta = this\.renderRoot\.querySelector\("\.sheet textarea"\);\s*if \(ta\) ta\.focus\(/);
  });
});
