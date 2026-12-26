// tests: ResolvIA 2.148.14 (a revisão completa de 9/12): uma ferramenta do CorrerIA que grava (as opções, os pontos, o
// cômodo, as fotos) avisa as telas abertas pelo resolvia/data/subscribe, e a tela lê de novo o que guarda, uma vez,
// 300 ms depois do último aviso (antes, só ao abrir o app).
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../frontend/src/resolvia-panel.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
const corpo = (nome) => {
  const m = new RegExp(String.raw`\n  ${nome}\(\) \{([\s\S]*?)\n  \}`).exec(src);
  assert.ok(m, nome);
  return new Function(m[1]);
};

describe("2.148.14: a tela aberta lê de novo quando o CorrerIA grava", () => {
  it("assina o resolvia/data/subscribe e lê tudo uma vez, 300 ms depois do último aviso", (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    const assinar = corpo("_subscribeData");
    const mudaram = corpo("_dadosMudaram");
    const lidos = [];
    let avisa;
    let pedido;
    const app = {
      hass: {
        connection: {
          subscribeMessage: (f, m) => {
            avisa = f;
            pedido = m;
            return Promise.resolve(() => {});
          },
        },
      },
      _dadosMudaram() {
        return mudaram.call(this);
      },
      _loadPrefs: () => lidos.push("prefs"),
      _loadPoints: () => lidos.push("pontos"),
      _loadRooms: () => lidos.push("cômodos"),
      _loadExternal: () => lidos.push("quem faz"),
      _loadPassos: () => lidos.push("passos"),
      _loadPhotos: () => lidos.push("fotos"),
    };
    assinar.call(app);
    assert.deepEqual(pedido, { type: "resolvia/data/subscribe" });
    assert.ok(app._dataUnsub instanceof Promise);
    avisa({ ferramenta: "editar_lista" });
    t.mock.timers.tick(200);
    avisa({ ferramenta: "mudar_opcoes" });
    t.mock.timers.tick(299);
    assert.deepEqual(lidos, [], "ainda chegando avisos: espera");
    t.mock.timers.tick(1);
    assert.deepEqual(lidos, ["prefs", "pontos", "cômodos", "quem faz", "passos", "fotos"], "uma vez só");
  });

  it("sem a conexão, nada; o servidor que não conhece o pedido dá null", async () => {
    const assinar = corpo("_subscribeData");
    const sem = {};
    assinar.call(sem);
    assert.equal(sem._dataUnsub, undefined);
    const velho = { hass: { connection: { subscribeMessage: () => Promise.reject(new Error("unknown_command")) } } };
    assinar.call(velho);
    assert.equal(await velho._dataUnsub, null);
  });

  it("o painel assina junto com as repetições e desfaz ao sair", () => {
    assert.match(src, /if \(!this\._dataUnsub && this\.isConnected\) this\._subscribeData\(\);/);
    assert.match(src, /if \(this\._dataUnsub\) this\._dataUnsub\.then\(\(f\) => f && f\(\)\)\.catch\(\(\) => \{\}\);/);
    assert.match(src, /clearTimeout\(this\._dadosTimer\);\n  \}/);
  });
});
