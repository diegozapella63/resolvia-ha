// 2.119.0 (o dono: "implementa esse tipo de repetição fixa no resolvia"): a repetição fixa no calendário (lib/repete.js),
// como o Recurring a usa e como o arquivo a guarda.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { fixa, proxima, primeira, seguinte, rotulo, intervalo, diaDaSemana, diasEntre, diaUtilDesde, voltaDepois } from "../resolvia/rootfs/app/lib/repete.js";
import { Recurring } from "../resolvia/rootfs/app/lib/recurring.js";
import { normalize } from "../resolvia/rootfs/app/lib/store.js";
import { fakeLog, local, flushPromises } from "./_helpers.mjs";

const F = { CREATE: 1, DELETE: 2, UPDATE: 4, DUE_DATE: 16, DUE_DATETIME: 32, DESCRIPTION: 64 };
const SEG = { tipo: "semana", dias: [1] };

describe("repete: os dias de uma regra fixa", () => {
  it("fixa: a semana e o mês, com o que vale", () => {
    for (const t of [undefined, null, "", "depois"]) assert.equal(fixa(t), null);
    assert.deepEqual(fixa("semana", [4, 1, "segunda"]), { tipo: "semana", dias: [1, 4] });
    assert.deepEqual(fixa("semana", ["sábado", "Domingo", "terça-feira"]), { tipo: "semana", dias: [0, 2, 6] });
    assert.deepEqual(fixa("mes", undefined, "5"), { tipo: "mes", dia: 5 });
    assert.throws(() => fixa("semana", []), /dias/);
    assert.throws(() => fixa("semana", [7]), /dias/);
    assert.throws(() => fixa("semana", ["feriado"]), /dias/);
    assert.throws(() => fixa("semana", "segunda"), /dias/);
    assert.throws(() => fixa("mes", null, 32), /dia: de 1 a 31/);
    assert.throws(() => fixa("mes", null, 0), /dia: de 1 a 31/);
    assert.throws(() => fixa("quinzena"), /tipo: depois, semana, mes, ano ou meses/);
  });

  it("diaDaSemana: pelo número ou pelo nome, também abreviado", () => {
    assert.deepEqual(["dom", "seg", "ter", "qua", "qui", "sex", "sab", "Sábado", "quinta-feira", 3, "6"].map(diaDaSemana), [0, 1, 2, 3, 4, 5, 6, 6, 4, 3, 6]);
    assert.deepEqual(["se", "", 9, -1, 2.5, "feriado"].map(diaDaSemana), [-1, -1, -1, -1, -1, -1]);
  });

  it("proxima, na semana: o próximo dia marcado, nunca o mesmo dia", () => {
    // 2026-11-02 é uma segunda
    assert.equal(proxima(SEG, "2026-11-02"), "2026-11-09");
    assert.equal(proxima(SEG, "2026-11-01"), "2026-11-02");
    const segQui = { tipo: "semana", dias: [1, 4] };
    assert.equal(proxima(segQui, "2026-11-02"), "2026-11-05");
    assert.equal(proxima(segQui, "2026-11-05"), "2026-11-09");
    assert.equal(proxima({ tipo: "semana", dias: [5] }, "2026-12-30"), "2027-01-01", "a virada do ano");
  });

  it("proxima, no mês: o dia do mês; num mês curto, o último dia dele", () => {
    const d5 = { tipo: "mes", dia: 5 };
    assert.equal(proxima(d5, "2026-11-04"), "2026-11-05");
    assert.equal(proxima(d5, "2026-11-05"), "2026-12-05");
    assert.equal(proxima(d5, "2026-12-20"), "2027-01-05");
    const d31 = { tipo: "mes", dia: 31 };
    assert.equal(proxima(d31, "2026-11-01"), "2026-11-30");
    assert.equal(proxima(d31, "2026-11-30"), "2026-12-31");
    assert.equal(proxima(d31, "2027-01-31"), "2027-02-28");
    assert.equal(proxima(d31, "2027-02-28"), "2027-03-31");
    assert.equal(proxima(d31, "2028-01-31"), "2028-02-29", "o ano bissexto");
    assert.equal(proxima({ tipo: "mes", dia: 30 }, "2027-01-30"), "2027-02-28");
    assert.equal(proxima({ days: 3 }, "2026-11-01"), null, "a que volta N dias depois não é fixa");
  });

  it("primeira: o primeiro dia a partir de uma data, ela inclusive", () => {
    assert.equal(primeira(SEG, "2026-11-02"), "2026-11-02");
    assert.equal(primeira(SEG, "2026-11-03"), "2026-11-09");
    assert.equal(primeira({ tipo: "mes", dia: 5 }, "2026-11-06"), "2026-12-05");
    assert.equal(primeira({ tipo: "mes", dia: 1 }, "2027-01-01"), "2027-01-01");
  });

  // 2.175.0 (RE-F13): feita com muito atraso, ela voltava já atrasada, uma vez para cada dia da regra que passou
  it("2.175.0: seguinte: depois do prazo e depois de hoje; quem faz antes continua contando do prazo", () => {
    const quinta = { tipo: "semana", dias: [4] };
    assert.equal(seguinte(quinta, "2027-02-18", "2027-03-10"), "2027-03-11", "20 dias de atraso: a próxima quinta");
    assert.equal(seguinte(quinta, "2027-02-18", "2027-03-11"), "2027-03-18", "feita numa quinta: a outra");
    assert.equal(seguinte({ tipo: "mes", dia: 31 }, "2027-01-31", "2027-03-12"), "2027-03-31", "40 dias de atraso, no mês");
    assert.equal(seguinte({ tipo: "mes", dia: 10 }, "2026-11-10", "2026-11-02"), "2026-12-10", "feita antes: conta do prazo");
    assert.equal(seguinte(quinta, "2027-02-18", "2027-02-18"), "2027-02-25", "feita no dia");
    assert.equal(seguinte(quinta, null, "2027-02-17"), "2027-02-18", "sem prazo: conta de hoje");
    assert.equal(seguinte({ days: 3 }, "2027-02-18", "2027-02-18"), null, "a de N dias não é fixa");
  });

  it("diasEntre, rotulo e intervalo", () => {
    assert.equal(diasEntre("2026-11-02", "2026-11-09"), 7);
    assert.equal(diasEntre("2026-12-31", "2027-01-01"), 1);
    assert.equal(diasEntre("2026-11-09", "2026-11-02"), -7);
    assert.deepEqual(
      [{ days: 1 }, { days: 3 }, { days: 7 }, SEG, { tipo: "semana", dias: [6] }, { tipo: "semana", dias: [1, 4] }, { tipo: "semana", dias: [1, 3, 5] }, { tipo: "semana", dias: [0, 1, 2, 3, 4, 5, 6] }, { tipo: "mes", dia: 5 }, null].map(rotulo),
      ["todo dia", "a cada 3 dias", "toda semana", "toda segunda", "todo sábado", "segunda e quinta", "segunda, quarta e sexta", "todo dia", "todo dia 5", ""],
    );
    assert.deepEqual([SEG, { tipo: "semana", dias: [1, 4] }, { tipo: "semana", dias: [0, 1, 2, 3, 4, 5, 6] }, { tipo: "mes", dia: 5 }, { days: 3 }, null].map(intervalo), [7, 4, 1, 30, 3, 0]);
  });
});

/** A Recurring with one list (todo.casa) and a clock the test moves. */
function setup({ rules = {}, features = 127, now = local(2026, 11, 2, 10, 0), prazos } = {}) {
  const clock = { t: now.getTime() };
  const calls = [];
  const store = { rules, saves: 0, save() { this.saves++; } };
  const ha = { ready: true, async send(m) { calls.push(m); return {}; } };
  const states = new Map([["todo.casa", { entity_id: "todo.casa", state: "1", attributes: { supported_features: features } }]]);
  const rec = new Recurring({ ha, store, log: fakeLog(), states, now: () => clock.t, ...(prazos ? { prazos } : {}) });
  return { rec, store, calls, clock };
}
const fixaRegra = (o = {}) => ({ id: "r1", entity_id: "todo.casa", uid: "u1", match: null, summary: "Lixo reciclável", description: null, days: null, ...SEG, completed_at: null, reopen_at: null, created_at: 0, ...o });
const item = (o = {}) => ({ uid: "u1", summary: "Lixo reciclável", status: "needs_action", ...o });

describe("Recurring com a repetição fixa", () => {
  it("com prazos: volta no dia seguinte, já com o próximo dia marcado como prazo", async () => {
    const r = fixaRegra();
    const { rec, calls, clock } = setup({ rules: { r1: r } });
    rec.process("todo.casa", [item({ status: "completed", due: "2026-11-02" })]);
    assert.equal(r.next_due, "2026-11-09");
    assert.equal(r.reopen_at, local(2026, 11, 3).getTime());
    clock.t = r.reopen_at + 1000;
    rec.items.set("todo.casa", [item({ status: "completed", due: "2026-11-02" })]);
    rec.tick();
    await flushPromises();
    assert.deepEqual(calls.map((c) => c.service_data), [{ item: "u1", status: "needs_action", due_date: "2026-11-09" }]);
    assert.equal(r.next_due, undefined, "de volta: o próximo dia sai da regra");
    assert.equal(r.reopen_at, null);
  });

  it("sem prazos: volta só no próprio dia", () => {
    const r = fixaRegra();
    const { rec } = setup({ rules: { r1: r }, features: F.UPDATE });
    rec.process("todo.casa", [item({ status: "completed" })]);
    assert.equal(r.next_due, "2026-11-09");
    assert.equal(r.reopen_at, local(2026, 11, 9).getTime());
  });

  it("o servidor diz se a lista mostra prazos (Controlar prazos, datas que são só informação)", () => {
    const r = fixaRegra();
    const { rec } = setup({ rules: { r1: r }, prazos: () => false });
    rec.process("todo.casa", [item({ status: "completed" })]);
    assert.equal(r.reopen_at, local(2026, 11, 9).getTime());
  });

  it("concluída antes do prazo: o próximo conta do prazo, não do dia em que foi feita", async () => {
    const r = fixaRegra({ tipo: "mes", dia: 10, dias: undefined, summary: "Pagar a luz" });
    delete r.dias;
    const { rec, calls, clock } = setup({ rules: { r1: r } });
    rec.process("todo.casa", [item({ summary: "Pagar a luz", status: "completed", due: "2026-11-10" })]);
    assert.equal(r.next_due, "2026-12-10");
    clock.t = r.reopen_at;
    rec.items.set("todo.casa", [item({ summary: "Pagar a luz", status: "completed", due: "2026-11-10" })]);
    rec.tick();
    await flushPromises();
    assert.equal(calls[0].service_data.due_date, "2026-12-10");
  });

  it("o prazo com horário continua com o horário", async () => {
    const r = fixaRegra();
    const { rec, calls, clock } = setup({ rules: { r1: r }, features: F.UPDATE | F.DUE_DATETIME });
    rec.process("todo.casa", [item({ status: "completed", due: "2026-11-02T08:00:00-03:00" })]);
    clock.t = r.reopen_at;
    rec.tick();
    await flushPromises();
    assert.equal(calls[0].service_data.due_datetime, "2026-11-09 08:00:00");
  });

  it("desmarcada antes de voltar: a regra fica pendente de novo", () => {
    const r = fixaRegra();
    const { rec } = setup({ rules: { r1: r } });
    rec.process("todo.casa", [item({ status: "completed", due: "2026-11-02" })]);
    assert.equal(r.feita_prazo, "2026-11-02");
    rec.process("todo.casa", [item()]);
    assert.deepEqual([r.completed_at, r.reopen_at, r.next_due, r.feita_prazo], [null, null, undefined, undefined]);
  });

  it("2.175.0: feita com 3 semanas de atraso, volta com a próxima segunda, não com uma que já passou", () => {
    const r = fixaRegra();
    const { rec } = setup({ rules: { r1: r }, now: local(2026, 11, 24, 10, 0) });
    rec.process("todo.casa", [item({ status: "completed", due: "2026-11-02" })]);
    assert.equal(r.next_due, "2026-11-30");
    assert.equal(r.reopen_at, local(2026, 11, 25).getTime());
  });

  // 2.175.0 (RE-F03): a lista que não aceita data (a Alexa, a Lista de compras): o prazo é do app, e o item concluído
  // chega sem ele; quem chama diz o que ela tinha
  it("2.175.0: o prazo guardado no app conta como o do item, também ao trocar a repetição de uma já feita", () => {
    const r = fixaRegra();
    const { rec } = setup({ rules: { r1: r }, now: local(2026, 11, 4, 10, 0) });
    rec.process("todo.casa", [item({ status: "completed" })], { "lixo reciclavel": "2026-11-09T08:00:00" });
    assert.equal(r.next_due, "2026-11-16", "feita na quarta, o prazo era a segunda: a outra segunda");
    assert.equal(r.due_time, "2026-11-09T08:00:00", "o horário também fica");
    rec.setRule({ entity_id: "todo.casa", uid: "u1", summary: "Lixo reciclável", tipo: "semana", dias: ["sexta"] });
    assert.equal(r.next_due, "2026-11-13", "a primeira sexta depois do prazo que ela tinha");
  });

  it("setRule: cria a fixa, troca de tipo e tira", () => {
    const { rec, store } = setup();
    const a = rec.setRule({ entity_id: "todo.casa", uid: "u1", summary: "Lixo reciclável", tipo: "semana", dias: ["segunda", "quinta"] });
    assert.deepEqual([a.tipo, a.dias, a.days, "dia" in a], ["semana", [1, 4], null, false]);
    rec.setRule({ entity_id: "todo.casa", uid: "u1", summary: "Lixo reciclável", days: 3 });
    assert.deepEqual([a.tipo, a.dias, a.days], [undefined, undefined, 3]);
    rec.setRule({ entity_id: "todo.casa", uid: "u1", summary: "Lixo reciclável", tipo: "mes", dia: 5 });
    assert.deepEqual([a.tipo, a.dia, a.days, "dias" in a], ["mes", 5, null, false]);
    assert.throws(() => rec.setRule({ entity_id: "todo.casa", uid: "u1", summary: "x", tipo: "semana", dias: [] }), /dias/);
    assert.throws(() => rec.setRule({ entity_id: "todo.casa", uid: "u1", summary: "x", tipo: "mes", dia: 40 }), /dia/);
    assert.equal(rec.setRule({ entity_id: "todo.casa", uid: "u1", summary: "Lixo reciclável", days: 0 }), null);
    assert.deepEqual(store.rules, {});
  });

  it("setRule numa concluída: a volta segue o tipo novo", () => {
    const r = { id: "r1", entity_id: "todo.casa", uid: "u1", match: null, summary: "Pagar a luz", description: null, days: 3, completed_at: local(2026, 11, 2, 9).getTime(), reopen_at: local(2026, 11, 5).getTime(), created_at: 0 };
    const { rec } = setup({ rules: { r1: r }, features: F.UPDATE });
    rec.items.set("todo.casa", [item({ summary: "Pagar a luz", status: "completed" })]);
    rec.setRule({ entity_id: "todo.casa", uid: "u1", summary: "Pagar a luz", tipo: "mes", dia: 20 });
    assert.equal(r.next_due, "2026-11-20");
    assert.equal(r.reopen_at, local(2026, 11, 20).getTime());
    rec.setRule({ entity_id: "todo.casa", uid: "u1", summary: "Pagar a luz", days: 1 });
    assert.equal(r.next_due, undefined);
    assert.equal(r.reopen_at, local(2026, 11, 3).getTime());
  });
});

describe("o arquivo (importar, restaurar) guarda a fixa", () => {
  const base = { entity_id: "todo.casa", uid: "u1", summary: "Lixo reciclável" };
  it("semana e mês ficam; o que não vale sai", () => {
    const d = normalize(
      {
        rules: {
          a: { ...base, tipo: "semana", dias: [4, 1], days: 9 },
          b: { ...base, uid: "u2", tipo: "mes", dia: 5, completed_at: 10, reopen_at: 20, next_due: "2026-12-05" },
          c: { ...base, uid: "u3", tipo: "semana", dias: [] },
          d: { ...base, uid: "u4", tipo: "mes", dia: 0 },
          e: { ...base, uid: "u5", tipo: "mes", dia: 5, next_due: "2026-12-05" },
        },
      },
      true,
    );
    assert.deepEqual(Object.keys(d.rules), ["a", "b", "e"]);
    assert.deepEqual([d.rules.a.tipo, d.rules.a.dias, d.rules.a.days], ["semana", [1, 4], null]);
    assert.deepEqual([d.rules.b.dia, d.rules.b.next_due, d.rules.b.reopen_at], [5, "2026-12-05", 20]);
    assert.equal(d.rules.e.next_due, undefined, "sem estar concluída, o próximo dia não vale");
  });
});

describe("2.158.0: Somente dias úteis (o dono: «os prazos podem contar só os dias úteis»)", () => {
  // 2026-11-02 (segunda) é Finados; 2026-11-15 (domingo), Proclamação da República; 2026-11-20 (sexta), Consciência negra
  it("diaUtilDesde, voltaDepois, proxima e primeira levam ao dia útil seguinte", () => {
    assert.equal(diaUtilDesde("2026-11-02"), "2026-11-03", "Finados");
    assert.equal(diaUtilDesde("2026-11-20"), "2026-11-23", "sexta de feriado, o fim de semana: segunda");
    assert.equal(diaUtilDesde("2026-11-04"), "2026-11-04");
    assert.equal(voltaDepois({ days: 1, uteis: true }, "2026-11-19"), "2026-11-23");
    assert.equal(voltaDepois({ days: 1 }, "2026-11-19"), "2026-11-20");
    assert.equal(voltaDepois(null, "2026-11-19"), "2026-11-19");
    assert.equal(proxima({ ...SEG, uteis: true }, "2026-10-28"), "2026-11-03", "a segunda de Finados: terça");
    assert.equal(proxima(SEG, "2026-10-28"), "2026-11-02");
    assert.equal(proxima({ tipo: "mes", dia: 15, uteis: true }, "2026-11-01"), "2026-11-16");
    assert.equal(primeira({ tipo: "mes", dia: 2, uteis: true }, "2026-11-01"), "2026-11-03");
    assert.equal(proxima({ days: 3, uteis: true }, "2026-11-01"), null, "a de N dias não é fixa");
  });
  it("rotulo diz", () => {
    assert.equal(rotulo({ days: 1, uteis: true }), "todo dia útil");
    assert.equal(rotulo({ days: 3, uteis: true }), "a cada 3 dias, em dia útil");
    assert.equal(rotulo({ tipo: "mes", dia: 5, uteis: true }), "todo dia 5, em dia útil");
  });
  it("Recurring: a de N dias volta no dia útil; a fixa, com o prazo no dia útil", () => {
    const r = fixaRegra({ tipo: undefined, dias: undefined, days: 1, uteis: true });
    delete r.tipo;
    delete r.dias;
    const { rec } = setup({ rules: { r1: r }, now: local(2026, 11, 19, 10, 0) });
    rec.process("todo.casa", [item({ status: "completed" })]);
    assert.equal(r.reopen_at, local(2026, 11, 23).getTime(), "quinta + 1 = sexta de feriado: segunda");
    const f = fixaRegra({ uteis: true });
    const s = setup({ rules: { r1: f }, now: local(2026, 10, 30, 10, 0) });
    s.rec.process("todo.casa", [item({ status: "completed", due: "2026-10-26" })]);
    assert.equal(f.next_due, "2026-11-03");
  });
  it("setRule: true liga, false desliga, sem dizer fica como estava", () => {
    const { rec, store } = setup();
    const r = rec.setRule({ entity_id: "todo.casa", summary: "Pão", days: 1, uteis: true });
    assert.equal(r.uteis, true);
    rec.setRule({ entity_id: "todo.casa", summary: "Pão", days: 2 });
    assert.equal(store.rules[r.id].uteis, true, "sem uteis: fica");
    rec.setRule({ entity_id: "todo.casa", summary: "Pão", days: 2, uteis: false });
    assert.equal(store.rules[r.id].uteis, undefined);
    rec.setRule({ entity_id: "todo.casa", summary: "Pão", days: 2, uteis: null });
    assert.equal(store.rules[r.id].uteis, undefined);
    assert.equal(rec.setRule({ entity_id: "todo.casa", summary: "Leite", days: 3, uteis: false }).uteis, undefined);
  });
});
