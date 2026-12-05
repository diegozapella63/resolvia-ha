// 2.139.1 (o dono: "pq o gráfico mostra o mais, se ele não veio da sessão mais? veja se tem mais casos assim"; "os
// relatórios também não mostram o titulo, devem mostrar igual as outras abas"): os Gráficos e o Relatório, que estão na
// barra lateral, escondem o ‹ Mais com ela à vista; o Relatório tem o título com o ícone, como as outras telas.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const ler = (f) => readFileSync(new URL(`../frontend/src/${f}`, import.meta.url), "utf8");
const app = ler("resolvia-panel.js"), charts = ler("charts.js");
const css = ler("styles.js").replace(/\s+/g, " ");

describe("as telas da barra lateral sem o ‹ Mais", () => {
  it("os Gráficos e o Relatório pedem o ‹ Mais da lateral", () => {
    assert.match(charts, /_renderPageHead\("Gráficos", status, "lateral"\)/);
    assert.match(app, /_renderPageHead\("Relatório", null, "lateral"\)/);
    assert.match(app, /class="uplink \$\{up === "lateral" \? "na-lateral" : ""\}"/);
  });
  it("o CSS esconde esse ‹ Mais a partir de 1000 px, com a barra lateral", () => {
    const i = css.indexOf(".uplink.na-lateral { display: none; }");
    assert.ok(i > 0);
    const m = css.lastIndexOf("@media", i);
    assert.match(css.slice(m, m + 40), /min-width: 1000px/);
  });
  it("o Relatório com o título e o ícone", () => {
    assert.match(app, /"Relatório": "clipboard-list"/);
    const r = app.slice(app.indexOf("  _renderReport() {"));
    assert.doesNotMatch(r.slice(0, r.indexOf("\n  }\n")), /<button class="uplink"/);
  });
});
