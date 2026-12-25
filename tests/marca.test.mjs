// tests: ResolvIA 2.130.0, o ícone do app leva ao início (o PADROES.md, «O alto das telas»; o dono: "quando eu clicar no
// ícone (vale para todos apps) ir para a janela inicial").
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const ler = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const src = ler("frontend/src/resolvia-panel.js");

describe("2.130.0: the icon of the app goes to the Agora", () => {
  it("the top and the sidebar draw the icon and the name as the button, never as plain text", () => {
    assert.match(src, /<p class="eyebrow">\$\{this\._marca\("brand"\)\}/);
    assert.match(src, /\$\{this\._marca\("side-brand", this\._ladoCurto\)\}/);
    assert.doesNotMatch(src, /<span class="brand">\$\{appIcon\(\)\}/);
    assert.doesNotMatch(src, /<div class="side-brand">/);
  });
  it("the button: out of the Tab, named for the screen reader, and the tap is the tab of the Agora", () => {
    const m = /_marca\(cls, so = false\) \{\s*return html`([^`]*)`/.exec(src);
    assert.ok(m, "the _marca");
    assert.match(m[1], /^<button type="button" class="\$\{cls\} marca" tabindex="-1" aria-label="Ir para o Agora"/);
    assert.match(m[1], /@click=\$\{\(\) => this\._goTab\(""\)\}/);
    assert.match(ler("frontend/src/styles.js"), /button\.marca \{\s*background: none;\s*border: 0;\s*cursor: pointer;/);
  });
});
