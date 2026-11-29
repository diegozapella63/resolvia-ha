// 2.118.0 (o dono, com o print da barra da Conversa larga: "em modo tela cheia pode colocar os labels nos botões, isso vale
// para todos os apps"): no chat.js (igual na CronologIA e no MemorIA), cada botão da barra leva o nome (.cb-n), que só
// aparece com a barra larga (600 px ou mais, pelo @container); estreita, o ícone sozinho, como antes.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const chat = readFileSync(new URL("../frontend/src/chat.js", import.meta.url), "utf8");

describe("a barra da Conversa com os nomes, quando larga", () => {
  it("cada botão da barra com o nome", () => {
    for (const nome of ["Anexar", "Cancelar", "Perguntas prontas", "Enviar"]) assert.ok(chat.includes(`<span class="cb-n">${nome}</span>`), nome);
    assert.ok(chat.includes('<span class="cb-n">${rec ? "Pronto" : "Falar"}</span>'), "o microfone: Falar, e Pronto ouvindo");
  });
  it("o nome só com a barra larga; estreita, só o ícone", () => {
    assert.match(chat, /\.chat-input \{ container-type: inline-size; \}/);
    assert.match(chat, /\.chat-input \.cb-n \{ display: none; \}/);
    assert.match(chat, /@container \(min-width: 600px\) \{[\s\S]*?\.chat-input \.cb-n \{ display: inline; \}/);
  });
});
