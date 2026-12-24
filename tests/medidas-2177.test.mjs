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
const CSS = ler("frontend/src/styles.js");
const REGRAS = regras(CSS);
/** O valor de uma propriedade num seletor (a última regra que diz é a que vale). */
const valor = (sel, prop) => {
  const r = REGRAS.filter(([s]) => s.split(",").some((x) => x.trim() === sel)).map(([, c]) => new RegExp(`(?:^|; )${prop}: ([^;]+);`).exec(`${c};`)).filter(Boolean);
  return r.length ? r.at(-1)[1] : undefined;
};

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

describe("2.177.0 (RE-T26): 44 px de toque", () => {
  const px = (v) => parseFloat(v);
  /** A largura que se toca: a caixa, por dentro da borda, mais o que o ::after passa dela dos dois lados. */
  const toque = (sel, borda = "0") => px(valor(sel, "width")) - 2 * px(borda) - 2 * px(valor(`${sel}::after`, "inset"));

  it("o círculo de concluir, a alça de arrastar e os botões pequenos das linhas", () => {
    assert.ok(toque(".check", valor(".check", "border")) >= 44, `${toque(".check", valor(".check", "border"))}: eram 39,6`);
    assert.equal(toque(".imp-row .check", valor(".imp-row .check", "border-width")), 44, "o do Revisar itens");
    assert.equal(toque(".grip"), 44);
    assert.equal(toque(".icon-btn.mini"), 44);
    for (const s of [".grip", ".icon-btn.mini", ".check"]) assert.equal(valor(s, "position"), "relative", `${s}: o ::after conta dele`);
  });

  it("Revisar itens: o círculo do Selecionar, e as etiquetas com 8 px a mais em cima e embaixo", () => {
    const marca = Object.fromEntries(regras(ler("frontend/src/busca.js")).filter(([s]) => s === ".sel-mark").flatMap(([, c]) => c.split("; ").map((x) => x.replace(/;$/, "").split(": "))));
    assert.deepEqual([valor(".imp-row .check", "width"), valor(".imp-row .check", "border-radius")], [marca.width, marca["border-radius"]], "escolher é o mesmo desenho em toda tela");
    assert.equal(px(valor(".imp-dest", "min-height")) + 16, 44);
    assert.equal(valor(".imp-dest select", "inset"), "-8px 0");
    assert.equal(valor(".imp-dest select", "height"), "calc(100% + 16px)", "a janela das opções acha a caixa pelo tamanho dela");
    assert.deepEqual([valor(".imp-dest::before", "inset"), valor(".imp-dest::before", "content")], ["-8px 0", '""'], "antes da caixa: ela é a que fica por cima");
    // a fileira passa por cima do respiro de baixo do texto: ali o toque é da etiqueta, e o teclado não abre
    assert.deepEqual([valor(".imp-chips", "position"), valor(".imp-chips", "margin-top"), valor(".imp-chips", "padding")], ["relative", "-8px", "8px 0 0 36px"]);
    assert.deepEqual([valor(".imp-chips", "pointer-events"), valor(".imp-chips > *", "pointer-events")], ["none", "auto"], "e o vazio dela não tira o toque do círculo nem do X");
  });
});

describe("2.177.0 (RE-T32, RE-T33, RE-T34 e RE-T38): o que estava fora do lugar", () => {
  it("o mesmo vão e a mesma borda: os cartões do Agora, os Gráficos, o Atalho e o link no nome", () => {
    assert.equal(valor(".now-cards", "padding"), "0", "na linha da busca e do Resumo");
    assert.equal(valor(".it-text .lnk", "margin"), "-1px 0", "o link não aumenta a linha do nome");
    assert.equal(valor(".shortcut .field", "margin-bottom"), "12px", "o Copiar a 18 px da borda");
    assert.equal(REGRAS.find(([s]) => s === ".fact-row")[1].match(/padding: ([^;]+);/)[1], "9px 0", "no computador, o ícone de cada linha do Resumo embaixo do ícone do título");
    const g = regras(ler("frontend/src/charts.js")).filter(([s]) => s === ".g-grid").map(([, c]) => c).join(" ");
    assert.match(g, /gap: 18px;/);
    assert.match(g, /margin-bottom: 18px;/);
    assert.match(g, /align-items: stretch;/);
    assert.doesNotMatch(CSS, /fold-over/, "a sobra do Buscar antigo");
  });

  it("o balanço das linhas só no título da tela e no da janela: num cartão, ele quebrava com espaço livre", () => {
    const quem = REGRAS.filter(([, c]) => /text-wrap: balance/.test(c)).flatMap(([s]) => s.split(", "));
    assert.ok(quem.includes("h1") && quem.includes("h3.display"), `${quem}`);
    assert.deepEqual(quem.filter((s) => /^h\d$/.test(s)), ["h1"], "o h2 e o h3 dos cartões, não");
  });

  it("no computador, a pergunta e as caixas de escolha no mesmo meio das janelas: ao lado da barra", () => {
    const larga = semNotas(CSS).split("@media (min-width: 1000px) {").slice(1).join("");
    assert.match(larga, /\.root:not\(\.janela\) \.sair-fundo \{\s*padding-left: calc\(var\(--rv-side-w\) \+ 20px\);/);
    const pagina = semNotas(ler("resolvia/rootfs/app/www/index.html"));
    const m = /@media \(min-width: 1000px\) \{\s*html:not\(\[data-janela\]\) \.ss-wrap \{ padding-left: (\d+px); \}/.exec(pagina);
    assert.ok(m, "as caixas de escolha abrem fora do app: o estilo é o da página");
    assert.equal(m[1], /--rv-side-w: (\d+px);/.exec(CSS)[1], "a mesma largura da barra");
  });

  it("a foto grande cabe inteira, em pé também, e o aviso do lugar dela se lê no escuro", () => {
    assert.match(CSS, /\.photo-view img \{[^}]*max-height: calc\(100vh - 24px\);\s*max-height: calc\(100dvh - 24px\);/, "e o navegador antigo com o 100vh");
    assert.equal(valor(".photo-falta", "color"), "#fff");
  });
});

describe("2.177.0: o conserto no arquivo certo, o que é igual nos três apps", () => {
  it("o cartão do que não chegou, com 18 px dos quatro lados; dentro de uma janela, sem outra moldura", () => {
    const r = regras(/buscaStyles = (?:css)?`([\s\S]*?)`/.exec(ler("frontend/src/busca.js"))[1]).filter(([s]) => /nao-veio/.test(s));
    const diz = (sel) => r.filter(([s]) => s === sel).map(([, c]) => c).join(" ");
    assert.match(diz(".panel.nao-veio"), /padding-bottom: 18px;/);
    assert.match(diz(".panel.nao-veio > p:first-child"), /margin-top: 12px;/, "com os 6 px do cartão, 18");
    assert.match(diz(".sheet .panel.nao-veio"), /background: none; border: 0; padding: 0;/);
    assert.doesNotMatch(CSS, /\.nao-veio/, "e não por fora dele");
  });
});

describe("2.177.0: o nome principal de uma linha sai inteiro", () => {
  it("«…» e limite de linhas só no texto de apoio, nas etiquetas, no valor de um campo e nos botões (o semcorte.js cuida deles)", () => {
    const corta = [];
    for (const f of [...FONTES.map((x) => `frontend/src/${x}`), "resolvia/rootfs/app/lib/report.js"])
      for (const [sel, corpo] of regras(ler(f))) if (/text-overflow: ?ellipsis|line-clamp: ?\d/.test(corpo)) corta.push(`${f.split("/").at(-1)} ${sel.split(" ").slice(-2).join(" ")}`);
    assert.deepEqual(corta.sort(), [
      "busca.js .busca-linha input",
      "chat.js .chat-file-n",
      "chat.js .chat-input textarea::placeholder",
      "equip-picker.js .eq-tx small",
      "memoria-ia.js .mem-ia textarea::placeholder",
      "report.js .barra select",
      "selectsheet.js .ss-head b",
      "styles.js .anexo-nome",
      "styles.js .data-item span",
      "styles.js .filters-label .filters-val",
      "styles.js .it-desc",
      "styles.js .lnk span",
      "styles.js .row .hint",
      "styles.js .select",
      "styles.js .toast span",
      "styles.js .topbar .title",
      "styles.js > .flabel[data-val]::before",
      "styles.js > .tag",
      "styles.js > span",
      "styles.js > span",
    ]);
  });

  it("o valor ao lado (os pontos, a contagem, os botões do título) desce quando a palavra mais comprida do nome não cabe com ele", () => {
    for (const sel of [".item", ".grp-t", ".detail-head"]) assert.equal(valor(sel, "flex-wrap"), "wrap", sel);
    for (const sel of [".it-body", ".grp-t > b", ".grp-t > h2", ".detail-head .dh-text"]) assert.equal(valor(sel, "flex-basis"), "min-content", sel);
    for (const sel of [".it-text", ".grp-t > b", ".detail-head h1", ".sl-name", ".lnk span"]) assert.equal(valor(sel, "overflow-wrap"), "break-word", sel);
    assert.equal(valor(".filters .pick", "padding-left"), "10px", "«Equipamentos» inteiro nos Filtros, em 360 px");
  });
});

describe("2.177.0 (FA-V06): nenhuma letra com menos de 12 px", () => {
  it("fora a marca do rodapé (Sobre e Relatório) e as datas embaixo das colunas do Relatório", () => {
    const miudas = [];
    for (const f of [...FONTES.map((x) => `frontend/src/${x}`), ...["report", "pdf"].map((x) => `resolvia/rootfs/app/lib/${x}.js`), "resolvia/rootfs/app/www/index.html"])
      for (const [sel, corpo] of regras(ler(f)))
        for (const m of corpo.matchAll(/(?:font-size: ?|font: ?(?:\d+ )?)([\d.]+)px/g)) if (+m[1] < 12) miudas.push(`${f.split("/").at(-1)} ${sel.split(" ").slice(-2).join(" ")}`);
    assert.deepEqual(miudas.sort(), ["about.js .ab-what", "report.js .col small", "report.js .marca small"]);
  });
});
