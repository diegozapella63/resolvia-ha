// lib/historico.js (2.159.0): the snapshot of each day and each completion (when, who, on time), for the trend charts.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Historico, atrasou, ymd, DIA, GUARDA_DIAS } from "../resolvia/rootfs/app/lib/historico.js";
import { Ages } from "../resolvia/rootfs/app/lib/ages.js";
import { tmpDir, fakeLog, local } from "./_helpers.mjs";

const T0 = local(2026, 12, 10, 10, 0).getTime(); // a Thursday morning
const MIN = 60000;
const p = (uid, extra = {}) => ({ uid, summary: uid, status: "needs_action", ...extra });
const f = (uid, extra = {}) => p(uid, { status: "completed", ...extra });

function hist(t, { dias, itens } = {}) {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const dir = tmpDir("resolvia-hist-");
  if (dias !== undefined) fs.writeFileSync(path.join(dir, "historico_dias.json"), typeof dias === "string" ? dias : JSON.stringify(dias));
  if (itens !== undefined) fs.writeFileSync(path.join(dir, "historico_itens.json"), typeof itens === "string" ? itens : JSON.stringify(itens));
  const clock = { now: T0 };
  const log = fakeLog();
  const h = new Historico({ dir, log, now: () => clock.now });
  const disk = (k) => JSON.parse(fs.readFileSync(path.join(dir, `historico_${k}.json`), "utf8"));
  return { h, dir, log, clock, disk };
}

describe("historico: the helpers", () => {
  it("ymd: the local day; atrasou: by the day, null without a deadline", () => {
    assert.equal(ymd(local(2026, 1, 5, 23, 59).getTime()), "2026-01-05");
    assert.equal(atrasou("2026-12-10", T0), false, "on the day: on time");
    assert.equal(atrasou("2026-12-11", T0), false);
    assert.equal(atrasou("2026-12-09", T0), true);
    assert.equal(atrasou("2026-12-09T15:00:00-03:00", T0), true, "a time: its day");
    assert.equal(atrasou("2026-12-10T08:00:00-03:00", T0), false, "later the same day still on time");
    assert.equal(atrasou(null, T0), null);
    assert.equal(atrasou("amanhã", T0), null);
  });
});

describe("historico: what happens in the lists", () => {
  it("a list seen for the first time: what is there already existed (nothing counts)", (t) => {
    const { h } = hist(t);
    h.observar("todo.casa", [p("a"), f("b")]);
    assert.deepEqual(h.dias, {});
    assert.deepEqual(h.feitas, []);
    assert.deepEqual(h.vistos, { "todo.casa": { a: 0, b: 1 } });
    assert.equal(h.inicio, "2026-12-10");
  });

  it("new items count as created; done ones as done, with the deadline they had; a deleted one, nothing", (t) => {
    const { h, clock } = hist(t);
    h.observar("todo.casa", [p("a", { due: "2026-12-09" }), p("b"), p("x")]);
    clock.now += MIN;
    h.observar("todo.casa", [p("a", { due: "2026-12-09" }), p("b"), p("c"), p("x")]);
    // the deadline of the app goes with the completion (seguirDues): the one it had while pending counts
    h.observar("todo.casa", [f("a"), p("b"), p("c"), p("x")], { prazos: true });
    h.observar("todo.casa", [f("a"), p("b"), p("c")]);
    assert.deepEqual(h.dias["2026-12-10"].l["todo.casa"], { c: 1, f: 1 });
    assert.deepEqual(h.feitas, [{ em: T0 + MIN, l: "todo.casa", u: "a", ok: false }]);
    assert.deepEqual(h.vistos["todo.casa"], { a: 1, b: 0, c: 0 });
  });

  it("a list whose dates are no deadlines: no deadline kept, no on time; a new one already done, nothing", (t) => {
    const { h } = hist(t);
    h.observar("todo.info", [p("a", { due: "2026-12-01" })], { prazos: false });
    assert.deepEqual(h.vistos["todo.info"], { a: 0 });
    h.observar("todo.info", [f("a", { due: "2026-12-01" }), f("z")], { prazos: false });
    assert.deepEqual(h.feitas, [{ em: T0, l: "todo.info", u: "a" }], "no ok without deadlines; z came done: nothing");
  });

  it("an empty list after one with items is a glitch: nothing changes; the same items, nothing saved", (t) => {
    const { h } = hist(t);
    h.observar("todo.casa", [p("a")]);
    h.flush();
    h.observar("todo.casa", []);
    assert.deepEqual(h.vistos["todo.casa"], { a: 0 });
    h.observar("todo.casa", [p("a"), null, { summary: "sem uid" }]);
    assert.deepEqual(h.sujo, { dias: false, itens: false });
  });

  it("a repeated task: its rule, its name and on time; undone within 30 min, the completion goes; later, it came back (created)", (t) => {
    const { h, clock } = hist(t);
    const regra = (i) => (i.uid === "r" ? { id: "rg1", summary: "Regar as plantas" } : null);
    h.observar("todo.casa", [p("r", { due: "2026-12-10" })]);
    h.observar("todo.casa", [f("r")], { regra });
    assert.deepEqual(h.feitas, [{ em: T0, l: "todo.casa", u: "r", ok: true, r: "rg1", n: "Regar as plantas" }]);
    clock.now += 5 * MIN;
    h.observar("todo.casa", [p("r", { due: "2026-12-10" })], { regra });
    assert.deepEqual(h.feitas, [], "Desfazer: no completion");
    assert.deepEqual(h.dias["2026-12-10"].l["todo.casa"], { f: 0 });
    h.observar("todo.casa", [f("r")], { regra: () => ({ id: "rg1" }) });
    assert.equal(h.feitas[0].n, "r", "the item's name when the rule has none");
    clock.now += 2 * DIA;
    h.observar("todo.casa", [p("r", { due: "2026-12-12" })], { regra });
    assert.equal(h.feitas.length, 1, "two days later: it came back, the completion stays");
    assert.deepEqual(h.dias["2026-12-12"].l["todo.casa"], { c: 1 });
  });

  it("2.185.5: back in seconds for its next time (the CronologIA, the repetition at midnight): the completion stays, and who did it", (t) => {
    const { h, clock } = hist(t);
    const casa = (i) => h.observar("todo.casa", [i, p("x")]);
    const hoje = () => h.dias["2026-12-10"].l["todo.casa"];
    casa(p("r", { due: "2026-12-10" }));
    casa(f("r", { due: "2026-12-10" }));
    casa(p("r", { due: "2026-12-11" }));
    assert.deepEqual([h.feitas.length, h.feitas[0].ok, hoje()], [1, true, { f: 1, c: 1 }]);
    clock.now += MIN;
    h.quem("todo.casa", "r", "Ana"); // said after it came back
    assert.equal(h.feitas[0].q, "Ana");
    assert.deepEqual(h.dias["2026-12-10"].q, { Ana: { f: 1 } });
    // undone in the CronologIA: the task goes back to the day it had
    casa(p("r", { due: "2026-12-10" }));
    assert.deepEqual([h.feitas, hoje(), h.dias["2026-12-10"].q], [[], { f: 0, c: 0 }, { Ana: { f: 0 } }]);
    // done again, and then its date is only changed: nothing is undone
    casa(f("r", { due: "2026-12-10" }));
    casa(p("r", { due: "2026-12-10T18:00:00-03:00" }));
    assert.deepEqual(h.feitas, [], "the same day, now with a time: it is the Desfazer");
    casa(f("r", { due: "2026-12-10T18:00:00-03:00" }));
    casa(p("r", { due: "2026-12-11T18:00:00-03:00" }));
    casa(p("r", { due: "2026-12-15" }));
    assert.equal(h.feitas.length, 1);
    clock.now += 31 * MIN;
    casa(p("r", { due: "2026-12-09" }));
    assert.equal(h.feitas.length, 1, "half an hour later, a date of before is just a date");
  });

  it("2.185.5: without dates to compare, it asks who reopened it; the Desfazer of the ResolvIA takes the completion out", (t) => {
    const { h, clock } = hist(t);
    const casa = (i, sozinha) => h.observar("todo.casa", [i, p("x")], { sozinha: () => sozinha });
    casa(p("r"), true);
    casa(f("r"), true);
    casa(p("r"), false);
    assert.deepEqual(h.feitas, [], "a person");
    casa(f("r"), true);
    h.desfez("todo.casa", "r");
    assert.equal(h.feitas.length, 1, "still done in the list: reopening it is what undoes it");
    casa(p("r"), true);
    assert.deepEqual([h.feitas.length, h.dias["2026-12-10"].l["todo.casa"]], [1, { f: 1, c: 1 }]);
    h.desfez("todo.casa", "r");
    h.desfez("todo.casa", "r");
    assert.deepEqual([h.feitas, h.dias["2026-12-10"].l["todo.casa"]], [[], { f: 0, c: 0 }]);
    casa(f("r"), true);
    casa(p("r"), true);
    clock.now += 31 * MIN;
    h.desfez("todo.casa", "r");
    assert.equal(h.feitas.length, 1, "too late to be the Desfazer of that one");
    casa(f("r"), true);
    casa(p("r"), true);
    h.zerar();
    h.desfez("todo.casa", "r");
    assert.deepEqual([h.feitas, h.dias], [[], {}]);
  });
});

describe("historico: who did it", () => {
  it("said before the completion (the points, the CorrerIA): it goes with it, for 2 minutes", (t) => {
    const { h, clock } = hist(t);
    h.observar("todo.casa", [p("a"), p("b")]);
    h.quem("todo.casa", "a", "Ana");
    h.quem("todo.casa", "b", "Beto");
    h.quem("todo.casa", "", "Carla");
    h.quem("todo.casa", "a", "  ");
    clock.now += 3 * MIN;
    h.observar("todo.casa", [f("a"), p("b")]);
    assert.equal(h.feitas[0].q, undefined, "3 minutes later: no longer");
    h.quem("todo.casa", "b", "Beto");
    h.observar("todo.casa", [f("a"), f("b")]);
    assert.equal(h.feitas[1].q, "Beto");
    assert.deepEqual(h.dias["2026-12-10"].q, { Beto: { f: 1 } });
  });

  it("said after (Foi Beto, the points): the completion of up to 2 days changes hands; the same, nothing", (t) => {
    const { h, clock } = hist(t);
    h.observar("todo.casa", [p("a"), p("b")]);
    h.observar("todo.casa", [f("a"), f("b")]);
    h.quem("todo.casa", "a", "Ana");
    assert.equal(h.feitas[0].q, "Ana");
    h.quem("todo.casa", "a", "Ana");
    h.quem("todo.casa", "a", "Beto");
    assert.equal(h.feitas[0].q, "Beto");
    assert.deepEqual(h.dias["2026-12-10"].q, { Ana: { f: 0 }, Beto: { f: 1 } });
    assert.deepEqual(h.dias["2026-12-10"].l["todo.casa"], { f: 2 }, "the list counts the same");
    clock.now += 3 * DIA;
    h.quem("todo.casa", "b", "Carla");
    assert.equal(h.feitas[1].q, undefined, "older than 2 days: not found");
    assert.ok(h.dicas.has("todo.casa|b"));
  });

  it("a repeated task back to pending: who is said goes to the next completion, not to the one of yesterday", (t) => {
    const { h, clock } = hist(t);
    h.observar("todo.casa", [p("r")]);
    h.observar("todo.casa", [f("r")]);
    h.quem("todo.casa", "r", "Ana");
    clock.now += DIA;
    h.observar("todo.casa", [p("r")]);
    h.quem("todo.casa", "r", "Beto");
    assert.equal(h.feitas[0].q, "Ana");
    h.observar("todo.casa", [f("r")]);
    assert.deepEqual(h.feitas.map((e) => e.q), ["Ana", "Beto"]);
  });

  it("who changed the list in Home Assistant: the completions of those 20 s without who, and the next one", (t) => {
    const { h, clock } = hist(t);
    h.observar("todo.casa", [p("a"), p("b"), p("c")]);
    h.observar("todo.outra", [p("z")]);
    h.observar("todo.casa", [f("a"), p("b"), p("c")]);
    h.observar("todo.outra", [f("z")]);
    h.mexeuNa("todo.casa", "Ana");
    assert.equal(h.feitas[0].q, "Ana");
    assert.equal(h.feitas[1].q, undefined, "another list");
    h.mexeuNa("todo.casa", "");
    h.mexeuNa("todo.casa", "Beto");
    assert.equal(h.feitas[0].q, "Ana", "who is already known stays");
    clock.now += 5000;
    h.observar("todo.casa", [f("a"), f("b"), p("c")]);
    assert.equal(h.feitas[2].q, "Beto", "the change that comes after the state");
    clock.now += 60000;
    h.observar("todo.casa", [f("a"), f("b"), f("c")]);
    assert.equal(h.feitas[3].q, undefined, "a minute later: someone else may have done it");
    clock.now += 60000;
    h.mexeuNa("todo.casa", "Carla");
    assert.equal(h.feitas[3].q, undefined, "an old one is not taken");
    assert.deepEqual(h.dias["2026-12-10"].q, { Ana: { f: 1 }, Beto: { f: 1 } });
  });
});

describe("historico: the snapshot of the day", () => {
  it("each list and each person; one that went keeps only its counters; nothing new, nothing saved", (t) => {
    const { h, clock } = hist(t);
    h.observar("todo.casa", [p("a")]);
    h.observar("todo.casa", [p("a"), p("b")]);
    h.retrato({ "todo.casa": { p: 2, a: 1, h: 0 }, "todo.mercado": { p: 3, a: -1, h: 1.6 } }, { Ana: { p: 2, a: 1 }, Beto: { p: 1, a: 0 } });
    assert.deepEqual(h.dias["2026-12-10"], {
      l: { "todo.casa": { c: 1, p: 2, a: 1, h: 0 }, "todo.mercado": { p: 3, a: 0, h: 2 } },
      q: { Ana: { p: 2, a: 1 }, Beto: { p: 1, a: 0 } },
    });
    h.flush();
    h.retrato({ "todo.casa": { p: 2, a: 1, h: 0 }, "todo.mercado": { p: 3, a: 0, h: 2 } }, { Ana: { p: 2, a: 1 }, Beto: { p: 1, a: 0 } });
    assert.equal(h.sujo.dias, false, "the same: not saved again");
    h.quem("todo.casa", "x", "Carla");
    h.retrato({ "todo.mercado": { p: 3 } }, {});
    assert.deepEqual(h.dias["2026-12-10"], { l: { "todo.casa": { c: 1 }, "todo.mercado": { p: 3, a: 0, h: 0 } }, q: {} });
    h.observar("todo.casa", [p("a"), f("b")]);
    h.retrato({}, {});
    assert.deepEqual(h.dias["2026-12-10"].l, { "todo.casa": { c: 1, f: 1 } });
    clock.now += DIA;
    h.retrato({ "todo.casa": { p: 1 } });
    assert.deepEqual(Object.keys(h.dias), ["2026-12-10", "2026-12-11"]);
    assert.deepEqual(h.ler(), { inicio: "2026-12-10", dias: h.dias, feitas: h.feitas });
  });
  // 2.162.0: o retrato dos lugares (Por cômodo e Por bens com a mudança em 7 dias)
  it("2.162.0: the rooms and equipments of each list, by id; without them, the ones of before in the day stay", (t) => {
    const { h } = hist(t);
    h.retrato({ "todo.casa": { p: 3, a: 0, h: 0, rc: { cozinha: 2, sala: 1.4, "x y": 1, zero: 0 }, ec: { geladeira: 1, "": 2 } } });
    assert.deepEqual(h.dias["2026-12-10"].l["todo.casa"], { p: 3, a: 0, h: 0, rc: { cozinha: 2, sala: 1 }, ec: { geladeira: 1 } }, "only valid ids and counts");
    h.retrato({ "todo.casa": { p: 4, a: 0, h: 0 } });
    assert.deepEqual(h.dias["2026-12-10"].l["todo.casa"], { p: 4, a: 0, h: 0, rc: { cozinha: 2, sala: 1 }, ec: { geladeira: 1 } }, "the InventarIA not read yet: the places of before stay");
    h.retrato({ "todo.casa": { p: 4, a: 0, h: 0, rc: {}, ec: [] } });
    assert.deepEqual(h.dias["2026-12-10"].l["todo.casa"], { p: 4, a: 0, h: 0, rc: {}, ec: { geladeira: 1 } }, "an empty map: nothing in any room");
    h.retrato({});
    assert.equal(h.dias["2026-12-10"].l["todo.casa"], undefined, "the list went: its places too");
    const muitos = Object.fromEntries(Array.from({ length: 400 }, (_, k) => [`c${k}`, 1]));
    h.retrato({ "todo.casa": { p: 1, a: 0, h: 0, rc: muitos } });
    assert.equal(Object.keys(h.dias["2026-12-10"].l["todo.casa"].rc).length, 300);
  });
});

describe("historico: the files", () => {
  it("saved 3 s after the last change, as 600, both files; read back on start", (t) => {
    const { h, dir, disk } = hist(t);
    h.observar("todo.casa", [p("a")]);
    h.observar("todo.casa", [f("a")]);
    t.mock.timers.tick(2999);
    assert.equal(fs.existsSync(path.join(dir, "historico_itens.json")), false);
    t.mock.timers.tick(1);
    assert.deepEqual(disk("itens"), { versao: 1, vistos: { "todo.casa": { a: 1 } }, feitas: [{ em: T0, l: "todo.casa", u: "a" }] });
    assert.deepEqual(disk("dias"), { versao: 1, inicio: "2026-12-10", dias: { "2026-12-10": { l: { "todo.casa": { f: 1 } }, q: {} } } });
    if (process.platform !== "win32") assert.equal(fs.statSync(path.join(dir, "historico_itens.json")).mode & 0o777, 0o600);
    assert.equal(fs.existsSync(path.join(dir, "historico_itens.json.tmp")), false);
    const again = new Historico({ dir, log: fakeLog(), now: () => T0 });
    assert.deepEqual(again.ler(), h.ler());
    assert.deepEqual(again.vistos, h.vistos);
  });

  it("keeps 400 days: older days and completions go when it saves", (t) => {
    const velho = ymd(T0 - (GUARDA_DIAS + 1) * DIA);
    const { h, disk } = hist(t, {
      dias: { versao: 1, inicio: velho, dias: { [velho]: { l: {}, q: {} }, "2026-12-01": { l: { "todo.casa": { p: 1 } } }, ruim: {}, "2026-12-02": 5 } },
      itens: { versao: 1, vistos: { "todo.casa": { a: 0 }, "light.x": {}, "todo.y": 3 }, feitas: [{ em: T0 - (GUARDA_DIAS + 2) * DIA, l: "todo.casa", u: "x" }, { em: T0 - DIA, l: "todo.casa", u: "y" }, { em: "ontem" }, null] },
    });
    assert.equal(h.inicio, velho);
    assert.deepEqual(Object.keys(h.vistos), ["todo.casa"]);
    assert.equal(h.feitas.length, 2);
    assert.deepEqual(h.dias["2026-12-01"], { l: { "todo.casa": { p: 1 } }, q: {} });
    h.flush();
    assert.deepEqual(Object.keys(disk("dias").dias), ["2026-12-01"]);
    assert.deepEqual(disk("itens").feitas.map((e) => e.u), ["y"]);
    h.flush();
  });

  it("a file that doesn't open goes beside (and the history starts again); without moving it, it says so", (t) => {
    const { h, dir, log } = hist(t, { dias: "{ cortado", itens: "[]" });
    const lado = fs.readdirSync(dir).filter((x) => x.includes(".ilegivel-")).sort();
    assert.equal(lado.length, 2);
    assert.match(lado[0], /^historico_dias\.json\.ilegivel-\d{8}-\d{6}$/);
    assert.equal(fs.readFileSync(path.join(dir, lado[0]), "utf8"), "{ cortado");
    assert.match(log.of("warn")[1], /historico_itens\.json: não é o arquivo do histórico\. Ele ficou guardado em/);
    assert.deepEqual(h.dias, {});
    // the same second, another bad one: -2
    fs.writeFileSync(path.join(dir, "historico_dias.json"), "null");
    new Historico({ dir, log: fakeLog(), now: () => T0 });
    assert.equal(fs.readdirSync(dir).filter((x) => x.startsWith("historico_dias.json.ilegivel-")).length, 2);
    const move = fs.renameSync;
    fs.renameSync = () => {
      throw Object.assign(new Error("ocupado"), { code: "EBUSY" });
    };
    try {
      fs.writeFileSync(path.join(dir, "historico_dias.json"), "{ ruim");
      const l2 = fakeLog();
      new Historico({ dir, log: l2, now: () => T0 });
      assert.match(l2.of("warn")[0], /Não deu para guardar uma cópia dele: o histórico começa de novo\.$/);
      // saving fails too: it says so and tries again on the next change
      h.observar("todo.casa", [p("a")]);
      h.flush();
      assert.match(log.of("warn").at(-1), /^Não consegui gravar .*historico_itens\.json: ocupado$/);
      assert.equal(h.sujo.itens, true);
    } finally {
      fs.renameSync = move;
    }
  });
});

describe("ages: since when it notes (2.159.0)", () => {
  it("a file of before takes its oldest; a new one, the first track; kept in the file", (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    const dir = tmpDir("resolvia-ages-ini-");
    fs.writeFileSync(path.join(dir, "idades.json"), JSON.stringify({ versao: 1, itens: { "todo.casa": { a: T0 + 5, b: T0 } } }));
    assert.equal(new Ages({ dir, log: fakeLog() }).inicio, T0);
    fs.writeFileSync(path.join(dir, "idades.json"), JSON.stringify({ versao: 1, inicio: T0 - DIA, itens: { "todo.casa": { a: T0 } } }));
    assert.equal(new Ages({ dir, log: fakeLog() }).inicio, T0 - DIA);
    const novo = new Ages({ dir: tmpDir("resolvia-ages-ini2-"), log: fakeLog() });
    assert.equal(novo.inicio, 0);
    novo.track("todo.casa", [p("a")], T0 + 7);
    assert.equal(novo.inicio, T0 + 7);
  });
});

describe("historico: uma lista com outro id no Home Assistant (2.175.0)", () => {
  it("os dias, as conclusões e o que já viu vão junto; no mesmo dia, o que foi feito nos dois soma", (t) => {
    const { h, disk } = hist(t);
    h.dias = {
      "2026-12-09": { l: { "todo.velha": { c: 2, f: 1, p: 4 }, "todo.casa": { f: 3 } } },
      "2026-12-10": { l: { "todo.velha": { c: 1, p: 5 }, "todo.nova": { c: 1, f: 2, p: 6 } } },
      "2026-12-08": { l: { "todo.nova": { f: 1 }, "todo.velha": { f: 1, p: 3 } } },
    };
    h.vistos = { "todo.velha": { a: 0, b: 1 }, "todo.nova": { a: 1 } };
    h.feitas = [{ em: T0, l: "todo.velha", u: "b" }, { em: T0, l: "todo.casa", u: "z" }];
    h.renameLists({ "todo.velha": "todo.nova" });
    assert.deepEqual(h.dias["2026-12-09"].l, { "todo.nova": { c: 2, f: 1, p: 4 }, "todo.casa": { f: 3 } });
    assert.deepEqual(h.dias["2026-12-10"].l, { "todo.nova": { c: 2, f: 2, p: 6 } }, "the snapshot is of the new one");
    assert.deepEqual(h.dias["2026-12-08"].l, { "todo.nova": { f: 2, p: 3 } }, "in any order");
    assert.deepEqual(h.vistos, { "todo.nova": { a: 1, b: 1 } });
    assert.deepEqual(h.feitas.map((e) => e.l), ["todo.nova", "todo.casa"]);
    h.flush();
    assert.equal(disk("dias").dias["2026-12-09"].l["todo.nova"].c, 2);
    assert.equal(disk("itens").feitas[0].l, "todo.nova");
  });
  it("a list that is not there changes nothing (and writes nothing)", (t) => {
    const { h } = hist(t);
    h.dias = { "2026-12-09": { l: { "todo.casa": { f: 3 } } } };
    h.feitas = [{ em: T0, l: "todo.casa", u: "z" }];
    h.sujo = {};
    h.renameLists({ "todo.x": "todo.y" });
    assert.deepEqual([h.dias["2026-12-09"].l, h.feitas[0].l, h.sujo], [{ "todo.casa": { f: 3 } }, "todo.casa", {}]);
  });
});

// 2.176.0 (RE-F14): o Começar do zero deixava os Gráficos contando o que foi feito antes, e o histórico não ia no Exportar
// nem no backup. Agora ele sai, vai na cópia, e o Restaurar devolve o que ela tem.
describe("historico: o Começar do zero e as cópias (2.176.0)", () => {
  const dia = (n) => ymd(T0 - n * DIA);
  /** Uma casa com 3 dias de histórico: uma feita anteontem pelo Beto, uma hoje pela Ana, uma criada hoje. */
  const casa = (t) => {
    const x = hist(t, {
      dias: { versao: 1, inicio: dia(2), dias: { [dia(2)]: { l: { "todo.casa": { p: 3, a: 1, h: 0, c: 2, f: 1 } }, q: { Beto: { p: 1, a: 0, f: 1 } } }, [dia(0)]: { l: { "todo.casa": { p: 2, a: 0, h: 0, c: 1, f: 1 } }, q: { Ana: { f: 1 } } } } },
      itens: { versao: 1, vistos: { "todo.casa": { a: 1, b: 1, c: 0 } }, feitas: [{ em: T0 - 2 * DIA, l: "todo.casa", u: "a", q: "Beto", ok: true }, { em: T0 - MIN, l: "todo.casa", u: "b", q: "Ana" }] },
    });
    return x;
  };

  it("começar do zero: os dias e as conclusões saem, no arquivo também; o que sobrar numa lista não é criado agora", (t) => {
    const { h, clock, disk } = casa(t);
    h.quem("todo.casa", "c", "Ana"); // dito antes, e a conclusão não veio
    h.zerar();
    assert.deepEqual(h.ler(), { inicio: dia(0), dias: {}, feitas: [] });
    assert.deepEqual(disk("dias"), { versao: 1, inicio: dia(0), dias: {} });
    assert.deepEqual(disk("itens").feitas, []);
    clock.now += MIN;
    h.observar("todo.casa", [p("c")]); // a lista que não deixou apagar
    assert.deepEqual(h.dias, {});
    h.observar("todo.casa", [f("c"), p("d")]);
    assert.deepEqual(h.dias[dia(0)].l["todo.casa"], { c: 1, f: 1 }, "e o de agora em diante conta");
    assert.equal(h.feitas[0].q, undefined);
  });

  it("apagar tudo e restaurar no mesmo dia: volta tudo, e o que foi feito depois do Apagar também conta", (t) => {
    const { h, clock, disk } = casa(t);
    const copia = JSON.parse(JSON.stringify(h.copia())); // como fica no arquivo
    assert.equal(copia.em, T0);
    h.zerar();
    clock.now += 10 * MIN;
    h.observar("todo.casa", [p("n1")]);
    h.quem("todo.casa", "n1", "Ana");
    h.observar("todo.casa", [f("n1"), p("n2")]);
    clock.now += 10 * MIN;
    // os itens da cópia voltam com outro uid: não são criados agora
    assert.equal(h.restaurar(copia), true);
    h.observar("todo.casa", [f("n1"), p("n2"), p("volta")], { voltaram: new Map([["volta", 0]]) });
    assert.equal(h.inicio, dia(2));
    assert.deepEqual(h.dias[dia(2)], copia.dias[dia(2)]);
    assert.deepEqual(h.dias[dia(0)].l["todo.casa"], { p: 2, a: 0, h: 0, c: 2, f: 2 }, "a feita antes e a feita depois; criadas, as do maior pedaço");
    assert.deepEqual(h.dias[dia(0)].q, { Ana: { f: 2 } });
    assert.deepEqual(h.feitas.map((e) => e.u), ["a", "b", "n1"]);
    h.flush();
    assert.equal(disk("dias").inicio, dia(2));
    assert.equal(disk("itens").feitas.length, 3);
  });

  it("o backup da semana passada, na mesma casa, não tira a semana dos gráficos", (t) => {
    const { h, clock } = casa(t);
    const copia = JSON.parse(JSON.stringify(h.copia()));
    clock.now += MIN;
    h.observar("todo.casa", [p("c"), p("x")]);
    clock.now += 7 * DIA;
    h.observar("todo.casa", [f("c"), p("x")]);
    const antes = JSON.parse(JSON.stringify(h.ler()));
    h.restaurar(copia);
    assert.deepEqual(JSON.parse(JSON.stringify(h.ler())), antes);
  });

  it("um arquivo de outra casa troca o passado, com as listas daqui; a versão de antes desfaz tudo", (t) => {
    const { h, clock } = casa(t);
    clock.now += DIA;
    const antes = JSON.parse(JSON.stringify(h.copia()));
    const deLa = {
      em: T0 - DIA,
      inicio: dia(30),
      dias: { [dia(30)]: { l: { "todo.tarefas": { p: 9, c: 1, f: 1 }, "todo.casa_velha": { p: 1, f: 1 } }, q: { Caio: { f: 1 } } }, [dia(0)]: { l: { "todo.tarefas": { c: 99 } }, q: {} } },
      feitas: [{ em: T0 - 30 * DIA, l: "todo.tarefas", u: "z", q: "Caio", r: "r1", n: "Regar", ok: false }, { em: T0, l: "todo.tarefas", u: "depois da cópia" }],
    };
    h.restaurar(deLa, (id) => ({ "todo.tarefas": "todo.casa", "todo.casa_velha": "todo.casa" })[id] || id);
    assert.deepEqual(h.dias[dia(30)], { l: { "todo.casa": { p: 9, c: 1, f: 2 } }, q: { Caio: { f: 1 } } }, "duas listas de lá na mesma daqui: os contadores somam");
    assert.equal(h.dias[dia(2)], undefined, "o passado é o do arquivo…");
    assert.deepEqual(h.dias[dia(0)], antes.dias[dia(0)], "…e o de depois dele, o daqui");
    assert.deepEqual(h.feitas.map((e) => [e.u, e.l]), [["z", "todo.casa"], ["b", "todo.casa"]]);
    assert.deepEqual(h.feitas[0], { em: T0 - 30 * DIA, l: "todo.casa", u: "z", q: "Caio", r: "r1", n: "Regar", ok: false });
    assert.equal(h.inicio, dia(30));
    h.restaurar(antes);
    assert.deepEqual(JSON.parse(JSON.stringify(h.ler())), { inicio: antes.inicio, dias: antes.dias, feitas: antes.feitas });
  });

  it("um arquivo sem histórico, ou estragado, não muda nada; o que não é número, dia nem lista fica de fora", (t) => {
    const { h } = casa(t);
    const antes = JSON.stringify(h.ler());
    for (const x of [undefined, null, [], {}, { em: "ontem", dias: {}, feitas: [] }, { em: T0, dias: [], feitas: [] }, { em: T0, dias: {}, feitas: {} }]) assert.equal(h.restaurar(x), false);
    assert.equal(JSON.stringify(h.ler()), antes);
    h.restaurar({
      em: T0 - DIA,
      inicio: "ontem",
      dias: { [dia(3)]: { l: { "todo.casa": { p: "<b>", a: -1, c: 2.4, rc: { sala: 2, "x y": 1 }, ec: [] }, "light.x": { p: 1 }, "todo.b": 3 }, q: { " Ana ": { p: 1, f: "x" }, "": { p: 1 }, Beto: 2 } }, amanhã: { l: {} }, [dia(4)]: 7, [dia(5)]: {} },
      feitas: [{ em: T0 - 3 * DIA, l: "todo.casa", u: "u".repeat(300), q: "x".repeat(60), ok: "sim" }, { em: "x", l: "todo.casa", u: "a" }, 4],
    });
    assert.deepEqual(h.dias, { [dia(3)]: { l: { "todo.casa": { a: 0, c: 2, rc: { sala: 2 } } }, q: { Ana: { p: 1 } } }, [dia(5)]: { l: {}, q: {} }, [dia(0)]: JSON.parse(antes).dias[dia(0)] });
    assert.equal(h.inicio, dia(1), "sem o começo, o dia da cópia");
    assert.deepEqual(h.feitas.map((e) => [e.u.length, (e.q || "").length, e.ok]), [[255, 40, undefined], [1, 3, undefined]]);
  });

  it("no dia da cópia, a lista e a pessoa que só há num dos pedaços ficam", (t) => {
    const { h } = casa(t);
    h.restaurar({ em: T0 - MIN / 2, inicio: dia(0), dias: { [dia(0)]: { l: { "todo.mercado": { p: 4, f: 1 } }, q: { Caio: { p: 1 } } } }, feitas: [{ em: T0 - 2 * MIN, l: "todo.mercado", u: "m" }] });
    assert.deepEqual(h.dias, { [dia(0)]: { l: { "todo.mercado": { p: 4, f: 1 }, "todo.casa": { p: 2, a: 0, h: 0, c: 1, f: 0 } }, q: { Caio: { p: 1 }, Ana: { f: 0 } } } }, "a conclusão da Ana era de antes da cópia, e ela não a tem");
  });
});
