// lib/sinal-graficos.js (2.162.0; o dono, na rodada de melhorias: «pode fazer o 1, 2, 3, 4, 5, 6»; o 5, gráficos que
// importam): o sinal e a frase do alto de Por lista, Por cômodo, Por bens, Por prazo e Quem faz, os mesmos na tela e no Relatório.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { porcentos, subLugar, somaD7, sinalLugares, sinalPrazo, sinalQuemFaz } from "../resolvia/rootfs/app/lib/sinal-graficos.js";

describe("sinal-graficos (2.162.0)", () => {
  it("beside the name: the room, the late ones and the change in 7 days", () => {
    assert.equal(subLugar(2, 3, "Cozinha"), "Cozinha · 2 atrasados · 3 a mais em 7 dias");
    assert.equal(subLugar(1, -1), "1 atrasado · 1 a menos em 7 dias");
    assert.equal(subLugar(0, 0), "");
    assert.deepEqual([somaD7(null), somaD7({}), somaD7({ a: 2, b: -5, c: "x" })], [null, null, -3]);
  });

  it("Por lista and the places: growing is bad, going down is good, the same is neutral; no history, no phrase", () => {
    const rows = [{ name: "Cozinha", d7: 2 }, { name: "Sala", d7: 4 }, { name: "Banheiro", d7: 1 }, { name: "Quarto", d7: 1 }, { name: "Área", d7: -1 }];
    assert.deepEqual(sinalLugares(rows, 7), { sinal: "ruim", frase: "Crescendo em 7 dias: Sala +4, Cozinha +2, Banheiro +1 e mais 1" });
    assert.deepEqual(sinalLugares(rows, -2), { sinal: "bom", frase: "Diminuindo em 7 dias: Área −1" });
    assert.deepEqual(sinalLugares([{ name: "Sala", d7: 1 }], -2), { sinal: "bom", frase: "Diminuindo em 7 dias" }, "the room that went down is empty now");
    assert.deepEqual(sinalLugares([{ name: "Sala", d7: 0 }], 2), { sinal: "neutro", frase: "" }, "grew only where nothing is left (a snapshot of minutes before)");
    assert.deepEqual(sinalLugares(rows, 0), { sinal: "neutro", frase: "Igual a 7 dias atrás" });
    assert.deepEqual(sinalLugares([{ name: "Sala", late: 3 }], null), { sinal: "neutro", frase: "" });
  });

  it("Por prazo: late ones and their share of the ones with a deadline; none late, good", () => {
    assert.deepEqual(sinalPrazo([{ key: "late", n: 1 }, { key: "week", n: 300 }, { key: "none", n: 9 }]), { sinal: "ruim", frase: "1 atrasado: 1% dos que têm prazo" });
    assert.deepEqual(sinalPrazo([{ key: "late", n: 2 }, { key: "today", n: 2 }]), { sinal: "ruim", frase: "2 atrasados: 50% dos que têm prazo" });
    assert.deepEqual(sinalPrazo([{ key: "today", n: 1 }, { key: "week", n: 2 }, { key: "none", n: 4 }]), { sinal: "bom", frase: "Nada atrasado; 3 vencem nos próximos 7 dias" });
    assert.deepEqual(sinalPrazo([{ key: "later", n: 1 }, { key: "none", n: 4 }]), { sinal: "bom", frase: "Nada atrasado" });
  });

  it("2.177.0 (RE-T37): as partes em % somam 100, e o que existe nunca é 0%", () => {
    assert.deepEqual(porcentos([37, 3]), [93, 7], "92,5 e 7,5 davam 93% e 8%: 101%");
    assert.deepEqual(porcentos([1, 1, 1]), [34, 33, 33], "davam 99%");
    assert.deepEqual(porcentos([500, 1]), [99, 1]);
    assert.deepEqual(porcentos([0, 4, 0]), [0, 100, 0], "o que não existe fica em 0%");
    assert.deepEqual([porcentos([]), porcentos([0, 0])], [[], [0, 0]], "nada pendente");
    let k = 7;
    const n = (ate) => (k = (k * 1103515245 + 12345) % 2147483648) % ate;
    for (let vez = 0; vez < 400; vez++) {
      const ns = Array.from({ length: 1 + n(9) }, () => n(vez % 3 ? 12 : 900));
      if (!ns.some(Boolean)) continue;
      const p = porcentos(ns);
      assert.equal(p.reduce((s, x) => s + x, 0), 100, `${ns}: ${p}`);
      ns.forEach((x, i) => assert.ok(x ? p[i] >= 1 : p[i] === 0, `${ns}: ${p}`));
    }
  });

  it("Quem faz: the services from outside that are late; without deadlines, nothing to say", () => {
    assert.deepEqual(sinalQuemFaz(2), { sinal: "ruim", frase: "2 serviços externos atrasados" });
    assert.deepEqual(sinalQuemFaz(0, true), { sinal: "bom", frase: "Nenhum serviço externo atrasado" });
    assert.deepEqual(sinalQuemFaz(0, false), { sinal: "neutro", frase: "" });
  });
});
