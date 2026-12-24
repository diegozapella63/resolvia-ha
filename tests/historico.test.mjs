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
    // the deadline of the app goes with the completion (dropDues): the one it had while pending counts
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
