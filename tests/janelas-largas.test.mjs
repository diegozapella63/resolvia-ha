// 2.151.0 (o dono: "em telas maiores essas telas de adicionar de todos os apps poderiam ter largura pelo menos o dobro
// maior, até para ter mais espaço para os botões, isso vale para TODOS os APPS"): as janelas de adicionar e de editar
// com o dobro da largura no computador; as confirmações, as listas curtas e a Conversa como estão.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const ler = (f) => readFileSync(new URL(`../frontend/src/${f}`, import.meta.url), "utf8").replace(/\s+/g, " ");

describe("2.151.0: as janelas largas", () => {
  it("as de adicionar e de editar com o .larga; as outras, não", () => {
    const app = ler("resolvia-panel.js");
    const lista = app.match(/export const JANELAS_LARGAS = new Set\((\[[^\]]*\])\);/);
    const largas = new Set(JSON.parse(lista[1]));
    for (const s of ["item", "customize", "bulk", "lista", "import"]) assert.ok(largas.has(s), s);
    for (const s of ["confirm", "backups", "versions", "who", "move", "chat", "cards"]) assert.ok(!largas.has(s), s);
    assert.match(app, /<div class="sheet \$\{JANELAS_LARGAS\.has\(this\._sheet\) && !falar \? "larga" : ""\} \$\{falar \? "falar" : ""\}/);
  });
  it("no computador, até 1280 px com 24 px de folga; no celular, como antes", () => {
    const st = ler("styles.js");
    const desk = st.slice(st.indexOf("the sheets become a window in the middle of the screen"));
    assert.match(desk, /\.sheet\.larga \{ max-width: min\(1280px, calc\(100vw - var\(--rv-side-w\) - 48px\)\); \}/);
    assert.match(st, /\.sheet \{ position: fixed; left: 0; right: 0; bottom: 0; z-index: 21; max-width: 640px;/);
  });
  // o dono: "a tela do falar pode ficar bem menor, para todos os apps"
  it("o Falar (e o Transcrevendo… depois dele) numa janela pequena, até 440 px, sem o .larga; nos outros passos, a de sempre", () => {
    const app = readFileSync(new URL("../frontend/src/resolvia-panel.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
    const i = app.indexOf("  _passoFalar() {\n");
    const passoFalar = new Function(app.slice(app.indexOf("{", i) + 1, app.indexOf("\n  }\n", i)));
    const de = (sheet, form) => passoFalar.call({ _sheet: sheet, _form: form });
    assert.equal(de("import", { step: "voice" }), true);
    assert.equal(de("import", { step: "loading", prevStep: "voice" }), true, "transcrevendo: ainda pequena");
    for (const f of [{ step: "pick" }, { step: "text" }, { step: "review" }, { step: "loading", prevStep: "text" }, undefined]) assert.equal(de("import", f), false, JSON.stringify(f));
    assert.equal(de("chat", { step: "voice" }), false, "outra janela");
    assert.match(app, /const falar = this\._passoFalar\(\);\n    return html`/);
    assert.match(ler("styles.js"), /\.sheet\.falar \{ max-width: 440px; \}/);
  });
});
