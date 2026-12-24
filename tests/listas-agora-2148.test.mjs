import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const appSrc = fs.readFileSync(path.join(root, "frontend/src/resolvia-panel.js"), "utf8");
const cssSrc = fs.readFileSync(path.join(root, "frontend/src/styles.js"), "utf8");

test("Minhas listas não renderiza seção Inativas (que fica só em Mais › Listas)", () => {
  const fn = appSrc.slice(appSrc.indexOf("_renderLists() {"), appSrc.indexOf("_renderListCard("));
  assert.doesNotMatch(fn, /inact-grp/);
  assert.match(fn, /listasGrupos\(lists,\s*\[\],\s*how\)/);
});

test("Cartão do Agora expande sem max-width fixo e janelas têm divisória de campos fixos", () => {
  const bloco = /\.home-top > \.hero \{[^}]*\}/.exec(cssSrc)[0]; // 2.177.0: a folha direto na grade do alto, da altura do Resumo
  assert.doesNotMatch(bloco, /max-width/);
  assert.match(cssSrc, /\.sheet\s+\.field:not\(\.dobravel\):has\(\+\s*\.field\.dobravel\)/);
  assert.match(cssSrc, /\.sheet\s+\.field\.dobravel\s*\+\s*\.field:not\(\.dobravel\)/);
});
