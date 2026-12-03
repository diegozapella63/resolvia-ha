// tests: ResolvIA 2.129.0, as escolhas em botões do PADROES.md (o dono, na CronologIA: "colocar os botões no modelo padrão…
// esse jeito sem borda não fica bom"; à pergunta, "Em todo lugar"): a barra .seg feita de botões com a borda do .pick, a
// marcada cheia na cor do app, e as grades de escolhas esticando até a borda (auto-fit).
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const ler = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const css = ler("frontend/src/styles.js");
function regra(sel) {
  const re = new RegExp(`^(\\s*)${sel.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\{([^}]*)\\}`, "m");
  const m = re.exec(css);
  assert.ok(m, `the rule ${sel}`);
  return m[2];
}

describe("2.129.0: the choices as buttons with a border", () => {
  it("the bar has no grey background nor padding: the buttons side by side, 8 px apart", () => {
    const seg = regra(".seg");
    assert.doesNotMatch(seg, /background|padding/);
    assert.match(seg, /gap: 8px/);
  });
  it("each button with the border of the .pick; the marked one filled in the colour of the app", () => {
    assert.match(regra(".pick"), /border: 1\.5px solid var\(--rv-line-strong\)/);
    assert.match(regra(".seg button"), /border: 1\.5px solid var\(--rv-line-strong\)/);
    const on = regra(".seg button.on");
    assert.match(on, /background: var\(--rv-accent\)/);
    assert.match(on, /color: var\(--rv-on-accent\)/);
    assert.doesNotMatch(css, /:host\(\[dark\]\) \.seg button\.on \{/);
  });
  it("the Tema: the icon of the marked one follows the text", () => {
    assert.match(ler("frontend/src/look.js"), /\.seg\.themes button\.on \.i \{ color: inherit; \}/);
  });
  it("the grids of choices stretch to the edge (auto-fit) and the tabs fade into the page", () => {
    assert.doesNotMatch(css, /\.chip-row[^{]*\{[^}]*repeat\(auto-fill/);
    assert.match(regra(".chip-row.grid"), /repeat\(auto-fit, minmax\(min\(100%, 9\.5em\), 1fr\)\)/);
    assert.match(regra(".chip-row.grid.pts-row"), /repeat\(auto-fit/);
    assert.match(regra(".tabs-fim.dir"), /var\(--rv-bg\) 62%/);
  });
});
