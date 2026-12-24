// ResolvIA 2.175.0 (o dono: "Tudo que é big e padrão pode ajustar"): as medidas e os nomes, sem abrir a tela (com ela aberta,
// tests/e2e/rv_medidas.py): nenhuma fileira de escolhas com vão (RE-T21), o que cabe em 320 px (RE-T19), o contraste do texto
// pequeno (RE-T25), as letras e os ícones da tabela (RE-T27), as fotos do Novo item (RE-T28) e um nome só para cada coisa
// (RE-T29).
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { telaDe } from "./_painel.mjs";
import { render } from "./_lit.mjs";
import { emColunas, ESCOLHAS_CSS, PALETTE } from "../frontend/src/util.js";
import { CHART_CARDS } from "../frontend/src/charts.js";
import { tintaDe } from "../resolvia/rootfs/app/lib/report.js";

const ler = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8").replace(/\r\n/g, "\n");
const semNotas = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "");
const css = ler("frontend/src/styles.js");
/** As regras de um CSS: [seletor, corpo], sem os comentários. */
const regras = (s) => [...semNotas(s).matchAll(/([^{}]*)\{([^{}]*)\}/g)].map((m) => [m[1].replace(/\s+/g, " ").trim(), m[2].replace(/\s+/g, " ").trim()]);
const REGRAS = regras(css);
/** O valor de uma propriedade num seletor (a última regra que diz é a que vale). */
const valor = (sel, prop) => {
  const r = REGRAS.filter(([s]) => s.split(",").some((x) => x.trim() === sel)).map(([, c]) => new RegExp(`(?:^|; )${prop}: ([^;]+);`).exec(`${c};`)).filter(Boolean);
  return r.length ? r.at(-1)[1] : undefined;
};

describe("RE-T21: nenhuma fileira de escolhas termina com vão", () => {
  /** Quantas trilhas ocupa a escolha i de t, pelas regras do emColunas (a grade do navegador, em conta). */
  const ocupa = (r, i, t) => {
    let v = 0;
    for (const [sels, corpo] of r) {
      const span = /grid-column: span (\d+)/.exec(corpo);
      if (!span) continue;
      for (const s of sels.split(", ")) {
        const m = /:nth-child\((\d+)n \+ (\d+)\):nth-last-child\((\d+)\)$/.exec(s);
        if (!m ? s.endsWith("> .pick") : i >= +m[2] && (i - m[2]) % m[1] === 0 && t - i + 1 === +m[3]) v = +span[1];
      }
    }
    return v;
  };

  it("de 1 a 20 escolhas, em 2 a 6 colunas: cada linha soma a largura toda", () => {
    for (let n = 2; n <= 6; n++) {
      const r = regras(emColunas(".x", n));
      const trilhas = +/repeat\((\d+), minmax\(0, 1fr\)\)/.exec(r[0][1])[1];
      for (let t = 1; t <= 20; t++) {
        const linhas = [0];
        for (let i = 1; i <= t; i++) {
          const v = ocupa(r, i, t);
          if (linhas.at(-1) + v > trilhas) linhas.push(0);
          linhas[linhas.length - 1] += v;
        }
        assert.ok(linhas.every((l) => l === trilhas), `${t} escolhas em ${n} colunas: ${linhas} de ${trilhas}`);
        assert.equal(linhas.length, Math.ceil(t / n), `${t} escolhas em ${n} colunas: nem uma linha a mais`);
      }
    }
  });

  it("uma largura, uma conta só: as faixas não se somam, e a dos pontos começa do zero", () => {
    const faixas = [...ESCOLHAS_CSS.matchAll(/@container escolhas \(min-width: ([\d.]+)px\)(?: and \(max-width: ([\d.]+)px\))? \{ (\S+)/g)].map((m) => ({ de: +m[1], ate: m[2] ? +m[2] : Infinity, sel: m[3] }));
    for (const sel of new Set(faixas.map((f) => f.sel))) {
      const f = faixas.filter((x) => x.sel === sel);
      assert.ok(f.length >= 3, `${sel}: ${f.length} faixas`);
      f.forEach((x, k) => k && assert.ok(f[k - 1].ate < x.de && x.de - f[k - 1].ate < 0.05, `${sel}: ${f[k - 1].ate} e ${x.de}`));
      assert.equal(f.at(-1).ate, Infinity, `${sel}: a última vai até o fim`);
    }
    assert.equal(faixas.find((f) => f.sel.includes(".pts-row") && !f.sel.includes(":not")).de, 0);
  });

  it("a conta entra no CSS da tela, depois da regra de base e com o campo como medida", () => {
    assert.match(css, /\.field:has\(> \.chip-row\.grid\) \{\s*container: escolhas \/ inline-size;/);
    const gerado = css.indexOf("${unsafeCSS(ESCOLHAS_CSS)}");
    assert.ok(gerado > css.indexOf(".chip-row.grid.pts-row {") && css.indexOf(".chip-row.grid.pts-row {") > 0, "a base dos pontos vem antes: depois, ela passaria por cima das larguras");
    // o Mover também é um campo: fora dele, a grade não teria medida
    assert.match(ler("frontend/src/resolvia-panel.js"), /<div class="field"><div class="chip-row grid">\$\{targets\.map/);
  });
});

describe("RE-T19: o que cabe num celular de 320 px", () => {
  const charts = ler("frontend/src/charts.js");
  it("o título do Resumo não termina em «…»: a caixinha é a medida, e na estreita ele vai para baixo do ícone", () => {
    const kpi = regras(charts).filter(([s]) => /\.g-kpi/.test(s));
    assert.ok(kpi.some(([, c]) => /container: kpi \/ inline-size/.test(c)));
    assert.match(charts, /@container kpi \(max-width: [\d.]+px\)/);
    for (const [s, c] of kpi) assert.doesNotMatch(c, /text-overflow: ellipsis/, s);
  });
  it("Uso da IA: em 320 px, menos respiro e a letra do dinheiro menor", () => {
    // 2.177.0: no arquivo do Uso da IA, igual nos três apps
    assert.match(ler("frontend/src/usage-panel.js"), /@media \(max-width: 360px\) \{\s*\.uso-tile \{ padding: 10px 8px; \}\s*\.uso-tile\.din \.v \{ font-size: 17px; \}/);
    assert.doesNotMatch(css, /\.uso-tile/, "e não por fora dele");
  });
});

describe("RE-T25: o texto pequeno com 4,5:1 ou mais", () => {
  const cor = (h) => (h.length === 4 ? [...h.slice(1)].map((c) => parseInt(c + c, 16)) : [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  const mistura = (a, b, k) => a.map((x, i) => x * k + b[i] * (1 - k));
  const luz = (c) => c.map((x) => ((x /= 255) <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)).reduce((s, x, i) => s + x * [0.2126, 0.7152, 0.0722][i], 0);
  const contraste = (a, b) => (Math.max(luz(a), luz(b)) + 0.05) / (Math.min(luz(a), luz(b)) + 0.05);
  const charts = ler("frontend/src/charts.js");
  /** O valor de uma variável no claro (a primeira vez) e no escuro (a segunda). */
  const tema = (nome, fonte = css) => {
    const v = [...semNotas(fonte).matchAll(new RegExp(`${nome}: (?:var\\([^,]+, )?(#[0-9a-f]{3,6}|rgba\\([^)]+\\))`, "gi"))].map((m) => m[1]);
    return (escuro) => v[escuro ? 1 : 0];
  };
  const rgba = (s) => /rgba\((\d+), (\d+), (\d+), ([\d.]+)\)/.exec(s).slice(1).map(Number);

  for (const escuro of [false, true]) {
    const v = (n, f) => tema(n, f)(escuro);
    const papel = cor(v("--rv-surface"));
    const quadro = mistura(papel, cor(v("--rv-text")), 0.95); // o --rv-surface-2
    const fundo = cor(v("--rv-bg"));
    const sobre = (soft, base) => {
      const [r, g, b, a] = rgba(soft);
      return mistura([r, g, b], base, a);
    };
    it(`no ${escuro ? "escuro" : "claro"}: o texto apagado, a etiqueta de hoje, a de atraso e a frase dos gráficos`, () => {
      const pares = {
        "apagado no papel": [cor(v("--rv-muted")), papel],
        "apagado no quadro": [cor(v("--rv-muted")), quadro],
        "apagado no fundo": [cor(v("--rv-muted")), fundo],
        "hoje, no papel": [cor(v("--rv-today")), sobre(v("--rv-today-soft"), papel)],
        "hoje, no quadro": [cor(v("--rv-today")), sobre(v("--rv-today-soft"), quadro)],
        "atraso, no papel": [cor(v("--rv-late-ink")), sobre(v("--rv-late-soft"), papel)],
        "a frase boa dos gráficos": [cor(v("--g-ok-ink", charts)), sobre(v("--g-ok-soft", charts), papel)],
      };
      for (const [n, [a, b]] of Object.entries(pares)) assert.ok(contraste(a, b) >= 4.5, `${n}: ${contraste(a, b).toFixed(2)}`);
    });
  }

  it("os pontos, no claro, e a cor de cada tema como letra no papel do relatório", () => {
    assert.ok(contraste(cor(valor(".tag.pts", "color")), mistura(cor("#e0a100"), [255, 255, 255], 0.18)) >= 4.5);
    for (const { label, fill } of PALETTE) assert.ok(contraste(cor(tintaDe(fill)), [255, 255, 255]) >= 4.5, `${label}: ${contraste(cor(tintaDe(fill)), [255, 255, 255]).toFixed(2)}`);
  });

  it("o que foi concluído, o travado e o parado perdem a cor, não a força da letra", () => {
    // a opacidade fica só no que não é para ler agora: o quadrinho com o ícone e o botão desligado
    const fracos = REGRAS.filter(([s, c]) => /(?:^|; )opacity: 0?\.\d/.test(c) && /\.(done|locked|paused|off|none)\b/.test(s)).map(([s]) => s);
    assert.deepEqual(fracos.filter((s) => !s.split(",").every((x) => / \.tile$|:disabled$/.test(x.trim()))), []);
    assert.equal(valor(".item.done .it-text", "color"), "var(--rv-muted)");
  });
});

describe("RE-T27: as letras, os botões e os ícones da tabela", () => {
  const ESCALA = new Set([34, 23, 22, 21, 20, 19, 17, 16, 15, 14, 13.5, 13, 12]);
  // de propósito: o caderno do Agora, a marca da barra lateral e o número de destaque (com tabular-nums); no relatório, as
  // datas embaixo das colunas e a linha do rodapé
  const FICAM = { "styles.js": [".hero-big small", ".side-brand"], "charts.js": [".g-kpi > b"], "report.js": [".resumo b", ".col small", ".marca small"] };

  for (const [arq, f] of [["styles.js", "frontend/src/styles.js"], ["charts.js", "frontend/src/charts.js"], ["report.js", "resolvia/rootfs/app/lib/report.js"]]) {
    it(`${arq}: só os tamanhos da escala`, () => {
      const fora = regras(ler(f))
        .filter(([, c]) => [...c.matchAll(/(?:font-size: ?|font: ?\d+ )([\d.]+)px/g)].some((m) => !ESCALA.has(+m[1])))
        .map(([s]) => s.split("\n").at(-1).trim());
      assert.deepEqual(fora.filter((s) => !FICAM[arq].some((x) => s.endsWith(x))), []);
      assert.equal(fora.length, FICAM[arq].length, `as que ficam: ${fora}`);
    });
  }

  it("o botão, a escolha e o campo com 50 px; o ícone com 18 no botão e 17 na escolha", () => {
    for (const s of [".btn", ".btn.sm", ".field textarea", ".due-who .dw"]) assert.equal(valor(s, "min-height"), "50px", s);
    for (const s of [".btn > .i", ".text-btn > .i"]) assert.deepEqual([valor(s, "width"), valor(s, "height")], ["18px", "18px"], s);
    assert.deepEqual([valor(".pick .i", "width"), valor(".pick .i", "height")], ["17px", "17px"]);
    assert.deepEqual([valor(".due-who .dw", "border-radius"), valor(".due-who .dw", "font-size")], ["12px", "14px"]);
  });
});

describe("RE-T28 e RE-T29: as fotos e os nomes", () => {
  it("Fotos e mensagens e Anexos: um título em cada, e os botões das escolhas", () => {
    const p = telaDe({ "todo.casa": { nome: "Casa", itens: [] } }, { mais: ["_renderImportTiles"] });
    Object.assign(p, { _aiInfo: () => ({ ready: true, images: true, entities: [] }), _camOk: () => true });
    const h = render(p._renderImportTiles({})).html + render(p._renderPhotosField({ mode: "add", photos: [] })).html;
    assert.deepEqual([...h.matchAll(/<span class="flabel">(?:<svg[\s\S]*?<\/svg>)?([^<]+)/g)].map((m) => m[1].trim()), ["Fotos e mensagens", "Anexos"]);
    const bts = [...h.matchAll(/<button[^>]*class="([^"]*)"[^>]*>(?:<svg[\s\S]*?<\/svg>)?\s*<span>([^<]+)/g)].map((m) => [m[1].split(" ")[0], m[2].replace(/\u00a0/g, " ")]);
    assert.deepEqual(bts, [["pick", "Colar mensagem"], ["pick", "Escolher fotos ou PDF"], ["pick", "Digitalizar com IA"], ["pick", "Tirar foto"], ["pick", "Escolher arquivo"]]);
    const saiu = /\.imp-tile|\.photo-tiles|\.imp-sub/;
    assert.doesNotMatch(css, saiu, "os quadros tracejados saíram do CSS");
    assert.doesNotMatch(ler("tools/prints_readme.py"), saiu, "e as fotos do README não procuram por eles");
  });

  it("os Gráficos: concluído, atrasado e pendente, sempre do item", () => {
    const nomes = CHART_CARDS.map((c) => c.name);
    assert.deepEqual(nomes.filter((n) => /Pendência|Atrasadas|Concluídas|Criadas|Repetidas|Resolvid/i.test(n)), []);
    for (const n of ["Atrasados ao longo do tempo", "Criados × concluídos por semana", "Idade dos itens pendentes", "Concluídos por pessoa", "Repetidos: em dia × atrasados"]) assert.ok(nomes.includes(n), n);
  });

  it("nos textos da tela e do relatório não sobrou nome velho", () => {
    const VELHO = /Pendências?\b|\bpendências\b|\b(?:Atrasadas|Concluídas?|Criadas|Repetidas|Resolvidas?)\b|Agrupar por aparelho|Anexar na tarefa|Resolvido(?::| por)/;
    const semComentario = (s) => semNotas(s).replace(/(^|[\s;,{}()])\/\/[^\n]*/g, "$1");
    const arqs = readdirSync(new URL("../frontend/src", import.meta.url)).filter((f) => f.endsWith(".js")).map((f) => `frontend/src/${f}`);
    // o lib/tendencias.js fica de fora: os títulos dele vão às ferramentas do CorrerIA, que conta por eles
    for (const f of [...arqs, "resolvia/rootfs/app/lib/report.js", "resolvia/rootfs/app/lib/sinal-graficos.js"]) {
      const sobra = semComentario(ler(f)).split("\n").filter((l) => VELHO.test(l)).map((l) => l.trim().slice(0, 160));
      assert.deepEqual(sobra, [], f);
    }
  });
});
