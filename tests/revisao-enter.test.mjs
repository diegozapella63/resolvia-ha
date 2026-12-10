// A revisão completa: o Enter de quem ainda compõe a palavra no teclado (o IME do celular, o acento no computador:
// isComposing, keyCode 229) não salva nem envia. O PADROES.md, item 9: «proteger ouvintes de Enter contra composição».
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const fonte = (f) => fs.readFileSync(new URL(`../frontend/src/${f}`, import.meta.url), "utf8").split(/\r?\n/);
const GUARDA = "!e.isComposing && e.keyCode !== 229";

describe("revisão: o Enter dos campos de texto espera a palavra composta", () => {
  it("as janelas do painel (Nova lista, o item, o item lido pela IA, o nome da lista) e a Conversa", () => {
    const painel = fonte("resolvia-panel.js").filter((l) => /<textarea|<input/.test(l) && l.includes('e.key === "Enter"'));
    assert.equal(painel.length, 4, "os quatro campos que salvam ou seguram o Enter");
    for (const l of painel) assert.ok(l.includes(`e.key === "Enter" && !e.shiftKey && ${GUARDA} && `), l.trim().slice(0, 80));
    const chat = fonte("chat.js").filter((l) => l.includes('e.key === "Enter"'));
    assert.equal(chat.length, 3, "Editar perguntas, Nova pergunta e a caixa da Conversa");
    for (const l of chat) assert.ok(l.includes(GUARDA), l.trim().slice(0, 80));
  });
});
