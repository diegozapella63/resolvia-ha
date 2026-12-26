import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Store, normalize, taskKey, datesInfo, photoList, anexoNome } from "../resolvia/rootfs/app/lib/store.js";
import { tmpDir, fakeLog, local } from "./_helpers.mjs";

const EMPTY = { version: 1, prefs: { lists: {}, app: {} }, rules: {}, points: {}, rooms: {}, equips: {}, ext: {}, photos: {}, anexos: {}, dues: {}, notas: {}, passos: {} };

/** A store in a fresh temp dir, with its timers and clock under the test's control. */
function newStore(t, { now = local(2026, 11, 2, 9, 0, 0), file, versoes } = {}) {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: now.getTime() });
  const dir = tmpDir("resolvia-store-");
  if (file !== undefined) fs.writeFileSync(path.join(dir, "resolvia.json"), typeof file === "string" ? file : JSON.stringify(file));
  if (versoes) fs.mkdirSync(path.join(dir, "versoes"));
  for (const [nome, texto] of Object.entries(versoes || {})) fs.writeFileSync(path.join(dir, "versoes", nome), texto);
  const log = fakeLog();
  const store = new Store(dir, log);
  return { store, dir, log, onDisk: () => JSON.parse(fs.readFileSync(path.join(dir, "resolvia.json"), "utf8")), versions: () => (fs.existsSync(path.join(dir, "versoes")) ? fs.readdirSync(path.join(dir, "versoes")).sort() : []) };
}

describe("taskKey", () => {
  it("folds accents and case, collapses and trims spaces", () => {
    assert.equal(taskKey("  Lavar   a\tLOUÇA \n"), "lavar a louca");
    assert.equal(taskKey("Pão de Açúcar"), "pao de acucar");
    assert.equal(taskKey("Ação Já"), "acao ja");
  });

  it("treats a decomposed (NFD) name the same as the composed one", () => {
    assert.equal(taskKey("Pão"), taskKey("Pão"));
  });

  it("returns '' for empty values and stringifies others", () => {
    assert.equal(taskKey(null), "");
    assert.equal(taskKey(undefined), "");
    assert.equal(taskKey(""), "");
    assert.equal(taskKey("   "), "");
    assert.equal(taskKey(42), "42");
  });

  it("is limited to 255 characters, counted after trimming", () => {
    assert.equal(taskKey("x".repeat(300)).length, 255);
    assert.equal(taskKey("   " + "y".repeat(300)), "y".repeat(255));
  });

  it("is idempotent", () => {
    for (const s of ["Trocar o filtro do AR", "  Café   com  leite ", "Ç"]) assert.equal(taskKey(taskKey(s)), taskKey(s));
  });
});

describe("datesInfo", () => {
  it("is true for a list that cannot set due dates", () => {
    assert.equal(datesInfo(undefined, 0), true);
    assert.equal(datesInfo(null, undefined), true);
    assert.equal(datesInfo({}, 1 | 2 | 4 | 8 | 64), true);
  });

  it("is false when the list accepts a due date or a due datetime", () => {
    assert.equal(datesInfo({}, 16), false);
    assert.equal(datesInfo({}, 32), false);
    assert.equal(datesInfo(undefined, 127), false);
  });

  it("is true when the user marked the dates as information (only the boolean true counts)", () => {
    assert.equal(datesInfo({ dates_info: true }, 127), true);
    assert.equal(datesInfo({ dates_info: "true" }, 127), false);
    assert.equal(datesInfo({ dates_info: false }, 127), false);
  });
});

describe("normalize", () => {
  it("returns an empty skeleton for anything that is not an object", () => {
    for (const raw of [null, undefined, 3, "x", [], [{ prefs: {} }]]) assert.deepEqual(normalize(raw), EMPTY);
    assert.deepEqual(normalize({}), EMPTY);
  });

  it("(own file) keeps list prefs of valid to-do ids as they are, drops the rest", () => {
    const d = normalize({ prefs: { lists: { "todo.casa": { name: "Casa", extra: 1 }, "todo.Casa": { name: "x" }, "light.sala": { name: "y" }, "todo.bad": "nope" } } });
    assert.deepEqual(d.prefs.lists, { "todo.casa": { name: "Casa", extra: 1 } });
  });

  it("(own file) keeps app prefs and rules as stored", () => {
    const d = normalize({ prefs: { app: { accent: "rosa", future_field: 1 } }, rules: { a: { entity_id: "todo.x", days: 2 }, b: "broken" } });
    assert.deepEqual(d.prefs.app, { accent: "rosa", future_field: 1 });
    assert.deepEqual(d.rules, { a: { entity_id: "todo.x", days: 2 } });
  });

  describe("strict (imports and restores)", () => {
    it("cleans list prefs to the known fields and limits", () => {
      const d = normalize(
        { prefs: { lists: { "todo.a": { name: "  Mercado  ", color: "rosa", icon: "shopping-cart", hidden: 1, dates_info: 0, junk: "x" }, "todo.b": { name: "n".repeat(100) } } } },
        true,
      );
      assert.deepEqual(d.prefs.lists["todo.a"], { name: "Mercado", color: "rosa", icon: "shopping-cart", hidden: true, dates_info: false });
      assert.equal(d.prefs.lists["todo.b"].name.length, 80);
    });

    it("drops a list whose prefs end up empty, and a list with a broken field", () => {
      const d = normalize({ prefs: { lists: { "todo.empty": { name: "", color: null, junk: 1 }, "todo.broken": { name: 5, color: "rosa" }, "todo.ok": { color: "azul" } } } }, true);
      assert.deepEqual(d.prefs.lists, { "todo.ok": { color: "azul" } });
    });

    it("cleans app prefs field by field (a broken field does not lose the others)", () => {
      const d = normalize(
        {
          prefs: {
            app: {
              accent: "menta",
              show_done: "yes",
              list_order: ["todo.a", "todo.b"],
              group_by_device: false,
              rooms_on: true,
              equips_on: 1,
              points_on: true,
              accent_extra: "x",
              voice_engine: "stt.faster_whisper",
              ai_entity: "ai_task.google_ai_task",
              due_off: true,
              repeat_on: false,
              sensors_on: false,
              ai_off: false,
            },
          },
        },
        true,
      );
      assert.deepEqual(d.prefs.app, {
        accent: "menta",
        show_done: true,
        list_order: ["todo.a", "todo.b"],
        group_by_device: false,
        rooms_on: true,
        equips_on: true,
        points_on: true,
        voice_engine: "stt.faster_whisper",
        ai_entity: "ai_task.google_ai_task",
        due_off: true,
        repeat_on: false,
        sensors_on: false,
        ai_off: false,
      });
    });

    it("skips app fields of the wrong type and invalid entity ids", () => {
      const d = normalize({ prefs: { app: { accent: 7, list_order: "todo.a", rooms_on: true, ai_entity: "conversation.x", voice_engine: "STT Cloud!" } } }, true);
      assert.deepEqual(d.prefs.app, { rooms_on: true });
    });

    it("limits list_order to 200 entries of 255 characters", () => {
      const d = normalize({ prefs: { app: { list_order: Array.from({ length: 250 }, (_, i) => `todo.l${i}${"z".repeat(300)}`) } } }, true);
      assert.equal(d.prefs.app.list_order.length, 200);
      assert.ok(d.prefs.app.list_order.every((x) => x.length === 255));
    });

    it("drops empty strings and nulls from the app prefs", () => {
      const d = normalize({ prefs: { app: { accent: "", ai_entity: null, voice_engine: "   " } } }, true);
      assert.deepEqual(d.prefs.app, {});
    });
  });

  describe("strict rules", () => {
    const base = { entity_id: "todo.casa", summary: "Regar as plantas", days: 3 };

    it("keeps a valid rule with only the known fields", (t) => {
      t.mock.timers.enable({ apis: ["Date"], now: 1_700_000_000_000 });
      const d = normalize({ rules: { r1: { ...base, uid: "u1", description: "Na varanda", junk: 1, retry_at: 5, created_at: 123 } } }, true);
      assert.deepEqual(d.rules, {
        r1: { id: "r1", entity_id: "todo.casa", uid: "u1", match: null, summary: "Regar as plantas", description: "Na varanda", days: 3, completed_at: null, reopen_at: null, due_time: null, created_at: 123 },
      });
    });

    it("binds by name (match) when there is no uid, and fills created_at with now", (t) => {
      t.mock.timers.enable({ apis: ["Date"], now: 1_700_000_000_000 });
      const d = normalize({ rules: { r1: base } }, true);
      assert.equal(d.rules.r1.uid, null);
      assert.equal(d.rules.r1.match, "Regar as plantas");
      assert.equal(d.rules.r1.created_at, 1_700_000_000_000);
    });

    it("takes the summary from match when the summary is missing", () => {
      const d = normalize({ rules: { r1: { entity_id: "todo.casa", match: "Varrer", days: 1 } } }, true);
      assert.equal(d.rules.r1.summary, "Varrer");
      assert.equal(d.rules.r1.match, "Varrer");
    });

    it("accepts days as a numeric string, rejects out-of-range or fractional days", () => {
      assert.equal(normalize({ rules: { r: { ...base, days: "7" } } }, true).rules.r.days, 7);
      for (const days of [0, -1, 366, 1.5, "x", null, undefined]) {
        assert.deepEqual(normalize({ rules: { r: { ...base, days } } }, true).rules, {}, `days=${days}`);
      }
      assert.equal(normalize({ rules: { r: { ...base, days: 365 } } }, true).rules.r.days, 365);
    });

    it("rejects rules of invalid lists or without any name", () => {
      for (const r of [{ ...base, entity_id: "light.sala" }, { ...base, entity_id: "todo.Casa" }, { ...base, entity_id: 5 }, { ...base, summary: "   " }, "rule", null]) {
        assert.deepEqual(normalize({ rules: { r: r } }, true).rules, {});
      }
    });

    it("keeps reopen_at only for a completed rule", () => {
      const done = normalize({ rules: { r: { ...base, uid: "u", completed_at: 100, reopen_at: 200 } } }, true).rules.r;
      assert.equal(done.reopen_at, 200);
      const pending = normalize({ rules: { r: { ...base, uid: "u", completed_at: null, reopen_at: 200 } } }, true).rules.r;
      assert.equal(pending.reopen_at, null);
      assert.equal(normalize({ rules: { r: { ...base, completed_at: "100", reopen_at: 200 } } }, true).rules.r.completed_at, null);
    });

    it("limits the summary to 255 and the description to 4000 characters", () => {
      const r = normalize({ rules: { r: { ...base, summary: "s".repeat(300), description: "d".repeat(5000) } } }, true).rules.r;
      assert.equal(r.summary.length, 255);
      assert.equal(r.match.length, 255);
      assert.equal(r.description.length, 4000);
    });

    it("gives a new id to a rule with an unsafe id; the first of two equal ids wins", () => {
      const d = normalize({ rules: [{ ...base, id: "../../etc" }, { ...base, id: "dup", summary: "Primeira" }, { ...base, id: "dup", summary: "Segunda" }] }, true);
      const ids = Object.keys(d.rules);
      assert.equal(ids.length, 2);
      assert.equal(d.rules.dup.summary, "Primeira");
      const other = ids.find((i) => i !== "dup");
      assert.match(other, /^[0-9a-f]{12}$/);
      assert.equal(d.rules[other].id, other);
    });

    it("reads rules given as an array (id inside) or as an object (id as key)", () => {
      assert.ok(normalize({ rules: [{ ...base, id: "abc" }] }, true).rules.abc);
      assert.ok(normalize({ rules: { xyz: base } }, true).rules.xyz);
    });
  });

  describe("points, rooms and equipment (always checked)", () => {
    for (const strict of [false, true]) {
      it(`points: folded keys, whole numbers from 1 to 1000 (strict=${strict})`, () => {
        const d = normalize({ points: { "todo.casa": { "Lavar Louça": 10, "Varrer ": "5", "Zero": 0, "Big": 1001, "Neg": -3, "Frac": 2.6, "Txt": "dez", "": 4 }, "todo.Bad": { a: 1 }, "todo.x": "no" } }, strict);
        assert.deepEqual(d.points, { "todo.casa": { "lavar louca": 10, varrer: 5, frac: 3 } });
      });

      it(`rooms and equips: folded keys, ids of the InventarIA only (strict=${strict})`, () => {
        const raw = { "todo.casa": { "Limpar o Fogão": "cozinha_1", "Bad id": "a b", "Num": 5, "Long": "x".repeat(65), "Ok-dash": "A-b_9" }, "sensor.x": { a: "b" } };
        const d = normalize({ rooms: raw, equips: raw }, strict);
        const want = { "todo.casa": { "limpar o fogao": "cozinha_1", "ok-dash": "A-b_9" } };
        assert.deepEqual(d.rooms, want);
        assert.deepEqual(d.equips, want);
      });
    }

    it("rooms and equips: several ids per task (2.31): a list, each once, at most 10; one stays a plain id", () => {
      const raw = { "todo.casa": { Dois: ["pia_1", "ar_1", "pia_1"], Um: ["pia_1"], Nada: [], Ruim: ["a b", 5], Meio: ["ok_1", "a b"], Muitos: Array.from({ length: 12 }, (_, i) => `i${i}`) } };
      const d = normalize({ rooms: raw, equips: raw });
      const want = { "todo.casa": { dois: ["pia_1", "ar_1"], um: "pia_1", meio: "ok_1", muitos: Array.from({ length: 10 }, (_, i) => `i${i}`) } };
      assert.deepEqual(d.equips, want);
      assert.deepEqual(d.rooms, want);
    });

    it("drops a list whose every entry is invalid", () => {
      assert.deepEqual(normalize({ rooms: { "todo.casa": { a: "" } }, points: { "todo.casa": { a: 0 } } }).rooms, {});
      assert.deepEqual(normalize({ points: { "todo.casa": { a: 0 } } }).points, {});
    });

    it("two names that fold to the same key keep the last value", () => {
      const d = normalize({ points: { "todo.casa": { "Lavar Louça": 10, "lavar louca": 20 } } });
      assert.deepEqual(d.points, { "todo.casa": { "lavar louca": 20 } });
    });
  });
});

describe("Store: loading", () => {
  it("starts empty when there is no file, without complaining", (t) => {
    const { store, log } = newStore(t);
    assert.deepEqual(store.data, EMPTY);
    assert.deepEqual(log.lines, []);
  });

  it("creates its directory", (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    const dir = path.join(tmpDir(), "nested", "data");
    new Store(dir, fakeLog());
    assert.ok(fs.statSync(dir).isDirectory());
  });

  it("warns about an unreadable file and starts empty", (t) => {
    const { store, log } = newStore(t, { file: "{not json" });
    assert.deepEqual(store.data, EMPTY);
    assert.equal(log.of("warn").length, 1);
    assert.match(log.of("warn")[0], /^Não consegui ler /);
  });

  it("loads and normalizes the saved file (an old file without rooms/equips gets empty maps)", (t) => {
    const { store } = newStore(t, { file: { prefs: { lists: { "todo.casa": { name: "Casa" } }, app: { rooms_on: true } }, points: { "todo.casa": { "Varrer": 5 } } } });
    assert.equal(store.prefs.lists["todo.casa"].name, "Casa");
    assert.equal(store.prefs.app.rooms_on, true);
    assert.equal(store.pointsFor("todo.casa", "VARRER"), 5);
    assert.deepEqual(store.rooms, {});
    assert.deepEqual(store.equips, {});
  });

  it("rooms/equips getters tolerate data without those maps", (t) => {
    const { store } = newStore(t);
    delete store.data.rooms;
    delete store.data.equips;
    assert.deepEqual(store.rooms, {});
    assert.deepEqual(store.equips, {});
    assert.equal(store.roomFor("todo.casa", "x"), null);
  });
});

describe("Store: points", () => {
  it("sets and reads points by the folded task name", (t) => {
    const { store } = newStore(t);
    const all = store.setPoints("todo.casa", "Lavar a Louça", 10);
    assert.deepEqual(all, { "todo.casa": { "lavar a louca": 10 } });
    assert.equal(store.pointsFor("todo.casa", "  lavar A LOUCA "), 10);
    assert.equal(store.pointsFor("todo.outra", "Lavar a Louça"), 0);
    assert.equal(store.pointsFor("todo.casa", "Outra"), 0);
  });

  it("rounds, accepts numeric strings, and 0 / empty removes", (t) => {
    const { store } = newStore(t);
    store.setPoints("todo.casa", "A", "15");
    store.setPoints("todo.casa", "B", 2.6);
    assert.equal(store.pointsFor("todo.casa", "a"), 15);
    assert.equal(store.pointsFor("todo.casa", "b"), 3);
    store.setPoints("todo.casa", "A", 0);
    store.setPoints("todo.casa", "B", null);
    assert.deepEqual(store.points, {}, "the list entry goes away with its last task");
  });

  it("refuses points outside 0..1000, other entities and nameless tasks", (t) => {
    const { store } = newStore(t);
    assert.throws(() => store.setPoints("todo.casa", "A", 1001), { code: "invalid_format", message: "Os pontos vão de 0 a 1000." });
    assert.throws(() => store.setPoints("todo.casa", "A", -1), /de 0 a 1000/);
    assert.throws(() => store.setPoints("light.sala", "A", 1), /Not a to-do entity/);
    assert.throws(() => store.setPoints("todo.Casa", "A", 1), /Not a to-do entity/);
    assert.throws(() => store.setPoints(null, "A", 1), /Not a to-do entity/);
    assert.throws(() => store.setPoints("todo.casa", "   ", 1), /Task name required/);
    assert.equal(store.setPoints("todo.casa", "A", 1000)["todo.casa"].a, 1000);
  });

  it("moves the points when the task is renamed (previous)", (t) => {
    const { store } = newStore(t);
    store.setPoints("todo.casa", "Varrer", 5);
    store.setPoints("todo.casa", "Varrer a sala", 5, "Varrer");
    assert.deepEqual(store.points, { "todo.casa": { "varrer a sala": 5 } });
  });

  it("a rename that only changes case or accents keeps the points", (t) => {
    const { store } = newStore(t);
    store.setPoints("todo.casa", "Varrer", 5);
    store.setPoints("todo.casa", "VARRER", 7, "Varrer");
    assert.deepEqual(store.points, { "todo.casa": { varrer: 7 } });
  });

  it("does not mutate the map it returned before", (t) => {
    const { store } = newStore(t);
    const first = store.setPoints("todo.casa", "A", 1);
    store.setPoints("todo.casa", "B", 2);
    assert.deepEqual(first, { "todo.casa": { a: 1 } });
  });

  it("keeps the points of other lists apart", (t) => {
    const { store } = newStore(t);
    store.setPoints("todo.casa", "Varrer", 5);
    store.setPoints("todo.mercado", "Varrer", 9);
    store.setPoints("todo.casa", "Varrer", 0);
    assert.deepEqual(store.points, { "todo.mercado": { varrer: 9 } });
  });
});

describe("Store: Serviço externo", () => {
  it("true or who (cleaned, up to 60 characters), by the folded name; null or false removes", (t) => {
    const { store, onDisk } = newStore(t);
    store.setExternal("todo.casa", "Trocar a Resistência", "  Eletricista   João  ");
    store.setExternal("todo.casa", "Consertar portão", true);
    assert.equal(store.externalFor("todo.casa", "trocar a resistencia"), "Eletricista João");
    assert.equal(store.externalFor("todo.casa", "Consertar Portão"), true);
    assert.equal(store.externalFor("todo.casa", "Lavar"), null);
    store.setExternal("todo.casa", "x", "y".repeat(80));
    assert.equal(store.externalFor("todo.casa", "x").length, 60);
    store.setExternal("todo.casa", "x", false);
    store.setExternal("todo.casa", "Consertar portão", null);
    store.setExternal("todo.casa", "Trocar a resistência", "   ");
    assert.deepEqual(store.external, {}, "an empty who removes too; the list entry goes with the last one");
    store.flush();
    assert.deepEqual(onDisk().ext, {});
  });
  it("a rename moves it; bad lists or names are refused", (t) => {
    const { store } = newStore(t);
    store.setExternal("todo.casa", "Trocar", "Eletricista");
    store.setExternal("todo.casa", "Trocar a resistência", "Eletricista", "Trocar");
    assert.deepEqual(store.external, { "todo.casa": { "trocar a resistencia": "Eletricista" } });
    assert.throws(() => store.setExternal("light.x", "a", true), /Not a to-do entity/);
    assert.throws(() => store.setExternal("todo.casa", "  ", true), /Task name required/);
  });
  it("normalize keeps only true or who for valid lists", () => {
    const d = normalize({ ext: { "todo.casa": { "A": true, "B": " Diarista ", "C": "", "D": 5, "E": false }, "light.x": { a: true }, "todo.y": "no" } });
    assert.deepEqual(d.ext, { "todo.casa": { a: true, b: "Diarista" } });
  });
});

describe("Store: rooms and equipment", () => {
  it("sets a room and finds it by the folded name", (t) => {
    const { store } = newStore(t);
    const all = store.setRoom("todo.casa", "Limpar o Fogão", "cozinha");
    assert.deepEqual(all, { "todo.casa": { "limpar o fogao": "cozinha" } });
    assert.equal(store.roomFor("todo.casa", "limpar o fogao"), "cozinha");
    assert.equal(store.roomFor("todo.casa", "Outra"), null);
    assert.equal(store.roomFor("todo.outra", "Limpar o Fogão"), null);
  });

  it("null or '' removes the room, and the list entry with the last one", (t) => {
    const { store } = newStore(t);
    store.setRoom("todo.casa", "A", "sala");
    store.setRoom("todo.casa", "B", "quarto");
    store.setRoom("todo.casa", "A", null);
    assert.deepEqual(store.rooms, { "todo.casa": { b: "quarto" } });
    store.setRoom("todo.casa", "B", "");
    assert.deepEqual(store.rooms, {});
  });

  it("moves the room when the task is renamed, and can change it at the same time", (t) => {
    const { store } = newStore(t);
    store.setRoom("todo.casa", "Limpar pia", "cozinha");
    store.setRoom("todo.casa", "Limpar a pia do banheiro", "banheiro", "Limpar pia");
    assert.deepEqual(store.rooms, { "todo.casa": { "limpar a pia do banheiro": "banheiro" } });
  });

  it("a rename with no room clears both names", (t) => {
    const { store } = newStore(t);
    store.setRoom("todo.casa", "Velho", "sala");
    store.setRoom("todo.casa", "Novo", "sala");
    store.setRoom("todo.casa", "Novo", null, "Velho");
    assert.deepEqual(store.rooms, {});
  });

  it("refuses ids that are not InventarIA ids, with a message for each kind", (t) => {
    const { store } = newStore(t);
    assert.throws(() => store.setRoom("todo.casa", "A", "sala de estar"), /Cômodo inválido/);
    assert.throws(() => store.setRoom("todo.casa", "A", "x".repeat(65)), /Cômodo inválido/);
    assert.throws(() => store.setEquip("todo.casa", "A", "../etc"), /Equipamento inválido/);
    assert.throws(() => store.setRoom("sensor.x", "A", "sala"), /Not a to-do entity/);
    assert.throws(() => store.setEquip("todo.casa", "", "geladeira"), /Task name required/);
    assert.deepEqual(store.rooms, {});
    assert.deepEqual(store.equips, {});
  });

  it("keeps rooms and equipment independent", (t) => {
    const { store } = newStore(t);
    store.setRoom("todo.casa", "Trocar filtro", "cozinha");
    store.setEquip("todo.casa", "Trocar filtro", "purificador_1");
    store.setRoom("todo.casa", "Trocar filtro", null);
    assert.deepEqual(store.rooms, {});
    assert.deepEqual(store.equips, { "todo.casa": { "trocar filtro": "purificador_1" } });
  });

  it("moves the equipment on rename", (t) => {
    const { store } = newStore(t);
    store.setEquip("todo.casa", "Trocar filtro", "ar_1");
    store.setEquip("todo.casa", "Trocar o filtro do ar", "ar_1", "Trocar filtro");
    assert.deepEqual(store.equips, { "todo.casa": { "trocar o filtro do ar": "ar_1" } });
  });

  it("survives a restart (flush + new Store)", (t) => {
    const { store, dir } = newStore(t);
    store.setRoom("todo.casa", "Limpar o Fogão", "cozinha");
    store.setEquip("todo.casa", "Limpar o Fogão", "fogao_1");
    store.setPoints("todo.casa", "Limpar o Fogão", 20);
    store.flush();
    const again = new Store(dir, fakeLog());
    assert.equal(again.roomFor("todo.casa", "LIMPAR O FOGAO"), "cozinha");
    assert.deepEqual(again.equips, { "todo.casa": { "limpar o fogao": "fogao_1" } });
    assert.equal(again.pointsFor("todo.casa", "limpar o fogão"), 20);
  });
});

describe("Store: list and app prefs", () => {
  it("merges list prefs; null or '' removes a field; empty prefs remove the list", (t) => {
    const { store } = newStore(t);
    store.setListPrefs("todo.casa", { name: " Casa ", color: "rosa" });
    assert.deepEqual(store.prefs.lists["todo.casa"], { name: "Casa", color: "rosa" });
    store.setListPrefs("todo.casa", { color: null, hidden: true });
    assert.deepEqual(store.prefs.lists["todo.casa"], { name: "Casa", hidden: true });
    store.setListPrefs("todo.casa", { name: "", hidden: null });
    assert.equal("todo.casa" in store.prefs.lists, false);
  });

  it("ignores unknown fields and rejects wrong types", (t) => {
    const { store } = newStore(t);
    store.setListPrefs("todo.casa", { name: "Casa", dono: "x" });
    assert.deepEqual(store.prefs.lists["todo.casa"], { name: "Casa" });
    assert.throws(() => store.setListPrefs("todo.casa", { name: 3 }), /name must be text/);
    assert.throws(() => store.setListPrefs("todo.casa", "x"), /prefs must be an object/);
    assert.throws(() => store.setListPrefs("todo.casa", ["x"]), /prefs must be an object/);
    assert.throws(() => store.setListPrefs("light.sala", { name: "x" }), /Not a to-do entity/);
    assert.throws(() => store.setListPrefs("todo." + "x".repeat(260), { name: "x" }), /Not a to-do entity/);
  });

  it("stops at 500 customized lists, but still updates the existing ones", (t) => {
    const { store } = newStore(t);
    for (let i = 0; i < 500; i++) store.setListPrefs(`todo.l${i}`, { hidden: true });
    assert.throws(() => store.setListPrefs("todo.one_more", { hidden: true }), /Too many lists/);
    store.setListPrefs("todo.l7", { name: "Sete" });
    assert.equal(store.prefs.lists["todo.l7"].name, "Sete");
  });

  it("app prefs: rooms_on, equips_on and the voice engine", (t) => {
    const { store } = newStore(t);
    store.setAppPrefs({ rooms_on: true, equips_on: true, voice_engine: "stt.home_assistant_cloud" });
    assert.deepEqual(store.prefs.app, { rooms_on: true, equips_on: true, voice_engine: "stt.home_assistant_cloud" });
    store.setAppPrefs({ equips_on: false, voice_engine: null });
    assert.deepEqual(store.prefs.app, { rooms_on: true, equips_on: false });
  });

  it("app prefs: Serviços externos and Notas (on by default; true turns them off, null back on), the kept tasks stay", (t) => {
    const { store } = newStore(t);
    store.setExternal("todo.casa", "Trocar resistência", "Eletricista");
    store.setAppPrefs({ ext_off: true, notes_off: true });
    assert.deepEqual(store.prefs.app, { ext_off: true, notes_off: true });
    assert.equal(store.externalFor("todo.casa", "trocar resistencia"), "Eletricista", "turning it off keeps who does each task");
    store.setAppPrefs({ ext_off: "sim", notes_off: 1 });
    assert.deepEqual(store.prefs.app, { ext_off: true, notes_off: true }, "only booleans");
    store.setAppPrefs({ ext_off: null, notes_off: null });
    assert.deepEqual(store.prefs.app, {});
  });

  it("2.60.0: app prefs: Agora › Ordem dos cartões, each person their order (short ids, no repeats; empty or null = unset)", (t) => {
    const { store } = newStore(t);
    store.setAppPrefs({ now_order: { "u-ana": ["start", "late", "start"], "u-beto": [], "u-caio": ["Bad Id"], "": ["shopping"] } });
    assert.deepEqual(store.prefs.app, { now_order: { "u-ana": ["start", "late"], "": ["shopping"] } });
    assert.throws(() => store.setAppPrefs({ now_order: ["late"] }), /now_order must be an object/);
    store.setAppPrefs({ now_order: { "u-beto": [] } });
    assert.deepEqual(store.prefs.app, {}, "nothing left: unset");
    store.setAppPrefs({ now_order: { "u-ana": ["late"] } });
    store.setAppPrefs({ now_order: null });
    // 2.165.3: the hidden cards of Agora, the same way
    store.setAppPrefs({ now_hidden: { "u-ana": ["late", "late", "week"], "u-beto": [], "u-caio": ["Bad Id"] } });
    assert.deepEqual(store.prefs.app.now_hidden, { "u-ana": ["late", "week"] });
    assert.throws(() => store.setAppPrefs({ now_hidden: ["late"] }), /now_hidden must be an object/);
    store.setAppPrefs({ now_hidden: null });
    assert.deepEqual(store.prefs.app, {});
  });

  it("app prefs: Cor do dia (on by default; false turns it off, null back on)", (t) => {
    const { store } = newStore(t);
    store.setAppPrefs({ accent: "azul", accent_daily: false });
    assert.deepEqual(store.prefs.app, { accent: "azul", accent_daily: false });
    store.setAppPrefs({ accent_daily: null });
    assert.deepEqual(store.prefs.app, { accent: "azul" });
  });

  it("app prefs: an invalid AI or voice engine falls back to the default (removed)", (t) => {
    const { store } = newStore(t);
    store.setAppPrefs({ ai_entity: "ai_task.google_ai_task", voice_engine: "stt.faster_whisper" });
    store.setAppPrefs({ ai_entity: "conversation.openai", voice_engine: "STT Bad" });
    assert.equal("ai_entity" in store.prefs.app, false);
    assert.equal("voice_engine" in store.prefs.app, false);
  });

  it("app prefs: list_order must be a list of text", (t) => {
    const { store } = newStore(t);
    store.setAppPrefs({ list_order: ["todo.b", "todo.a"] });
    assert.deepEqual(store.prefs.app.list_order, ["todo.b", "todo.a"]);
    assert.throws(() => store.setAppPrefs({ list_order: ["todo.a", 3] }), /list of text/);
    assert.throws(() => store.setAppPrefs({ list_order: "todo.a" }), /list of text/);
  });

  it("Store.clean keeps null (meaning: remove) and coerces booleans", () => {
    assert.deepEqual(Store.clean({ hidden: null, dates_info: "x", name: null }, { hidden: ["boolean"], dates_info: ["boolean"], name: ["string", 5] }), { hidden: null, dates_info: true, name: null });
    assert.deepEqual(Store.clean({ name: "  abcdefgh " }, { name: ["string", 5] }), { name: "abcde" });
  });

  it("Store.merge removes null and '' but keeps false and 0", () => {
    assert.deepEqual(Store.merge({ a: 1, b: 2, c: 3 }, { a: null, b: "", d: false, e: 0 }), { c: 3, d: false, e: 0 });
  });
});

describe("Store: saving and versions", () => {
  it("saves 400 ms after the last change (debounced), atomically", (t) => {
    const { store, dir } = newStore(t);
    const flush = t.mock.method(store, "flush");
    store.setPoints("todo.casa", "A", 1);
    t.mock.timers.tick(300);
    store.setPoints("todo.casa", "B", 2);
    t.mock.timers.tick(399);
    assert.equal(flush.mock.callCount(), 0);
    t.mock.timers.tick(1);
    assert.equal(flush.mock.callCount(), 1);
    const disk = JSON.parse(fs.readFileSync(path.join(dir, "resolvia.json"), "utf8"));
    assert.deepEqual(disk.points, { "todo.casa": { a: 1, b: 2 } });
    assert.equal(fs.existsSync(path.join(dir, "resolvia.json.tmp")), false);
  });

  it("the first save makes no version (nothing on disk yet); later saves keep a copy at most every 10 minutes", (t) => {
    const { store, versions, dir } = newStore(t, { now: local(2026, 11, 2, 9, 0, 0) });
    store.setPoints("todo.casa", "A", 1);
    store.flush();
    assert.deepEqual(versions(), []);
    t.mock.timers.tick(60_000);
    store.setPoints("todo.casa", "B", 2);
    store.flush();
    assert.deepEqual(versions(), ["resolvia-20261102-090100000-auto.json"]);
    // the copy is the file as it was before this save
    assert.deepEqual(JSON.parse(fs.readFileSync(path.join(dir, "versoes", versions()[0]), "utf8")).points, { "todo.casa": { a: 1 } });
    t.mock.timers.tick(9 * 60_000);
    store.flush();
    assert.equal(versions().length, 1, "less than 10 minutes since the last copy");
    t.mock.timers.tick(60_000);
    store.flush();
    assert.deepEqual(versions(), ["resolvia-20261102-090100000-auto.json", "resolvia-20261102-091100000-auto.json"]);
  });

  it("version names use the local time (TZ) and the reason", (t) => {
    const { store, versions } = newStore(t, { now: new Date(Date.UTC(2026, 0, 1, 2, 3, 4)) });
    store.flush();
    assert.equal(store.version("teste", true), "resolvia-20251231-230304000-teste.json");
    assert.deepEqual(versions(), ["resolvia-20251231-230304000-teste.json"]);
  });

  it("keeps only the 3 newest versions and leaves other files alone", (t) => {
    const { store, versions, dir } = newStore(t, { now: local(2026, 11, 2, 8, 0, 0) });
    store.flush();
    fs.mkdirSync(path.join(dir, "versoes"), { recursive: true });
    fs.writeFileSync(path.join(dir, "versoes", "LEIA.txt"), "x");
    for (let i = 0; i < 5; i++) {
      t.mock.timers.tick(1000);
      store.version("manual", true);
    }
    assert.deepEqual(versions(), ["LEIA.txt", "resolvia-20261102-080003000-manual.json", "resolvia-20261102-080004000-manual.json", "resolvia-20261102-080005000-manual.json"]);
  });

  it("2.148.14: the automatic copies and the ones from before a change count apart (3 of each)", (t) => {
    const { store, versions } = newStore(t, { now: local(2026, 11, 2, 8, 0, 0) });
    store.flush();
    for (const r of ["antes-de-importar", "antes-de-restaurar", "antes-de-apagar", "antes-de-importar"]) {
      t.mock.timers.tick(1000);
      store.version(r, true);
    }
    for (let i = 0; i < 5; i++) {
      t.mock.timers.tick(1000);
      store.version("auto", true);
    }
    const v = versions();
    assert.deepEqual(
      v.filter((n) => n.endsWith("-auto.json")),
      ["resolvia-20261102-080007000-auto.json", "resolvia-20261102-080008000-auto.json", "resolvia-20261102-080009000-auto.json"],
    );
    assert.deepEqual(
      v.filter((n) => !n.endsWith("-auto.json")),
      ["resolvia-20261102-080002000-antes-de-restaurar.json", "resolvia-20261102-080003000-antes-de-apagar.json", "resolvia-20261102-080004000-antes-de-importar.json"],
      "an automatic copy never removes one from before",
    );
  });

  it(
    "two safety copies in the same second do not overwrite each other (a double-clicked 'Restaurar')",
    (t) => {
      const { store, dir, versions } = newStore(t, { now: local(2026, 11, 2, 10, 0, 0) });
      store.setListPrefs("todo.casa", { name: "Original" });
      store.flush();
      store.replaceAll({ prefs: { lists: { "todo.casa": { name: "Do backup" } } } }, "antes-de-restaurar");
      t.mock.timers.tick(200);
      store.replaceAll({ prefs: { lists: { "todo.casa": { name: "Do backup" } } } }, "antes-de-restaurar");
      const names = versions();
      assert.equal(names.length, 2, names.join(", "));
      const contents = names.map((n) => JSON.parse(fs.readFileSync(path.join(dir, "versoes", n), "utf8")).prefs.lists["todo.casa"].name);
      assert.ok(contents.includes("Original"), "the copy of the original data survives");
    },
  );

  it("two copies in the very same millisecond: the second one is named a millisecond later, none is lost", (t) => {
    const { store, versions } = newStore(t, { now: local(2026, 11, 2, 10, 0, 0) });
    store.flush();
    assert.equal(store.version("antes-de-restaurar", true), "resolvia-20261102-100000000-antes-de-restaurar.json");
    assert.equal(store.version("antes-de-restaurar", true), "resolvia-20261102-100000001-antes-de-restaurar.json");
    assert.equal(store.version("antes-de-restaurar", true), "resolvia-20261102-100000002-antes-de-restaurar.json");
    assert.equal(versions().length, 3);
  });

  it("version() without a file returns null", (t) => {
    const { store } = newStore(t);
    assert.equal(store.version("x", true), null);
  });

  it("logs (and survives) a version that cannot be written", (t) => {
    const { store, dir, log } = newStore(t);
    store.flush();
    fs.writeFileSync(path.join(dir, "versoes"), "a file where the folder should be");
    assert.equal(store.version("x", true), null);
    assert.match(log.of("warn")[0], /Não consegui guardar uma versão/);
  });

  it("logs (and survives) a file that cannot be saved, and tries again by itself in 30 s", (t) => {
    const { store, dir, log, onDisk } = newStore(t);
    fs.mkdirSync(path.join(dir, "resolvia.json.tmp"));
    store.setPoints("todo.casa", "Varrer", 5);
    store.flush();
    assert.equal(log.of("error").length, 1);
    assert.match(log.of("error")[0], /^Não consegui salvar .*resolvia\.json: .*Tento de novo a cada 30 segundos\.$/);
    fs.rmdirSync(path.join(dir, "resolvia.json.tmp"));
    t.mock.timers.tick(30000);
    assert.deepEqual(onDisk().points, { "todo.casa": { varrer: 5 } });
  });

  it("replaceAll: keeps a copy of what was there (pending changes included) and saves the cleaned data", (t) => {
    const { store, versions, dir, onDisk } = newStore(t, { now: local(2026, 11, 2, 10, 0, 0) });
    store.setPoints("todo.casa", "A", 1);
    store.flush();
    store.setRoom("todo.casa", "A", "sala"); // still waiting for the 400 ms
    const out = store.replaceAll({ prefs: { lists: { "todo.novo": { name: " Novo ", junk: 1 } } }, rooms: { "todo.novo": { "Tarefa X": "quarto" } }, equips: { "todo.novo": { "Tarefa X": "cama_1" } } }, "antes-de-importar");
    assert.deepEqual(out.prefs.lists, { "todo.novo": { name: "Novo" } });
    assert.deepEqual(versions(), ["resolvia-20261102-100000000-antes-de-importar.json"]);
    const before = JSON.parse(fs.readFileSync(path.join(dir, "versoes", versions()[0]), "utf8"));
    assert.deepEqual(before.rooms, { "todo.casa": { a: "sala" } }, "the copy has the change that was not saved yet");
    const disk = onDisk();
    assert.deepEqual(disk.points, {});
    assert.deepEqual(disk.rooms, { "todo.novo": { "tarefa x": "quarto" } });
    assert.deepEqual(disk.equips, { "todo.novo": { "tarefa x": "cama_1" } });
    assert.equal(store.timer, null);
  });

  it("replaceAll on a fresh install works without a previous file", (t) => {
    const { store, versions, onDisk } = newStore(t);
    store.replaceAll({ points: { "todo.casa": { X: 3 } } }, "antes-de-restaurar");
    assert.deepEqual(versions(), []);
    assert.deepEqual(onDisk().points, { "todo.casa": { x: 3 } });
  });

  it("trimVersions without a versions folder does nothing", (t) => {
    const { store } = newStore(t);
    assert.doesNotThrow(() => store.trimVersions());
  });
});

describe("Store: Começar do zero (2.53.0)", () => {
  it("what the app keeps of the tasks goes; the settings stay; a copy first, in Versões anteriores", (t) => {
    const { store, onDisk, versions, dir } = newStore(t, { now: local(2026, 11, 9, 10, 0, 0) });
    store.setListPrefs("todo.casa", { name: "Casa da Ana", color: "menta" });
    store.setAppPrefs({ accent: "rosa", points_on: true });
    store.setPoints("todo.casa", "Lavar a louça", 10);
    store.setPoints("todo.casa", "Varrer", 5);
    store.setRoom("todo.casa", "Varrer", "sala");
    store.setEquip("todo.casa", "Trocar filtro", ["filtro_1"]);
    store.setExternal("todo.casa", "Pintar a parede", "Pintor");
    store.data.rules.r1 = { id: "r1", entity_id: "todo.casa", summary: "Varrer", days: 7 };
    store.flush();
    const out = store.erase();
    assert.deepEqual(out, { rules: 1, points: 2, rooms: 1, equips: 1, ext: 1, dues: 0, notas: 0, passos: 0 });
    const d = onDisk();
    assert.deepEqual([d.rules, d.points, d.rooms, d.equips, d.ext], [{}, {}, {}, {}, {}]);
    assert.equal(d.prefs.lists["todo.casa"].name, "Casa da Ana");
    assert.equal(d.prefs.app.accent, "rosa");
    assert.deepEqual([store.rules, store.points], [{}, {}]);
    const v = versions();
    assert.deepEqual(v, ["resolvia-20261109-100000000-antes-de-apagar.json"]);
    const copy = JSON.parse(fs.readFileSync(path.join(dir, "versoes", v[0]), "utf8"));
    assert.equal(copy.points["todo.casa"]["lavar a louca"], 10, "the copy has what was erased");
    assert.deepEqual(store.erase(), { rules: 0, points: 0, rooms: 0, equips: 0, ext: 0, dues: 0, notas: 0, passos: 0 }, "nothing more to erase");
  });

  it("revisão: without the copy (versoes/ not writable), nothing goes and it says why (no_copy)", (t) => {
    const { store, onDisk, dir, log } = newStore(t, { now: local(2026, 11, 9, 10, 0, 0) });
    store.setPoints("todo.casa", "Varrer", 5);
    store.setRoom("todo.casa", "Varrer", "sala");
    store.flush();
    fs.writeFileSync(path.join(dir, "versoes"), "não é uma pasta");
    const extra = { lists: [{ entity_id: "todo.casa", items: [{ uid: "u1", summary: "Varrer" }] }] };
    assert.throws(() => store.erase(extra), { code: "no_copy", message: "Não consegui guardar a cópia em Versões anteriores. Nada foi apagado." });
    assert.deepEqual([store.points, store.rooms], [{ "todo.casa": { varrer: 5 } }, { "todo.casa": { varrer: "sala" } }], "nada mudou aqui");
    assert.deepEqual(onDisk().points, { "todo.casa": { varrer: 5 } }, "nem no arquivo");
    assert.match(log.of("warn").at(-1), /^Não consegui guardar uma versão: /);
    // the file that doesn't parse any more: the copy with the items can't be made either
    fs.rmSync(path.join(dir, "versoes"));
    fs.writeFileSync(path.join(dir, "resolvia.json"), "{ cortado");
    assert.throws(() => store.erase(extra), { code: "no_copy" });
    assert.deepEqual(store.points, { "todo.casa": { varrer: 5 } });
  });

  it("revisão: a house that never saved writes its file first, so the copy is there", (t) => {
    const { store, versions, dir } = newStore(t, { now: local(2026, 11, 9, 10, 0, 0) });
    store.data.points = { "todo.casa": { varrer: 5 } }; // nothing on disk yet
    assert.equal(fs.existsSync(path.join(dir, "resolvia.json")), false);
    assert.deepEqual(store.erase(), { rules: 0, points: 1, rooms: 0, equips: 0, ext: 0, dues: 0, notas: 0, passos: 0 });
    const v = versions();
    assert.deepEqual(v, ["resolvia-20261109-100000000-antes-de-apagar.json"]);
    assert.deepEqual(JSON.parse(fs.readFileSync(path.join(dir, "versoes", v[0]), "utf8")).points, { "todo.casa": { varrer: 5 } });
  });
});

describe("Store: revisão, o arquivo que não abre", () => {
  /** The files of the folder, with the resolvia.json.ilegivel-<data> as «ilegivel». */
  const arquivos = (dir) => fs.readdirSync(dir).map((f) => (/^resolvia\.json\.ilegivel-\d{8}-\d{6}$/.test(f) ? "ilegivel" : f)).sort();
  const casa = (n) => JSON.stringify({ prefs: { lists: {}, app: { accent: "rosa" } }, points: { "todo.casa": { varrer: n } } });

  it("without any previous version: the house opens empty and nothing is written over it until someone chooses", (t) => {
    const { store, dir, log, onDisk } = newStore(t, { file: '{"points": {"todo.casa": {"varrer": 5' });
    assert.deepEqual(store.data, EMPTY);
    assert.match(log.of("warn")[0], /^Não consegui ler .*resolvia\.json: .*Nenhuma versão anterior abre: nada é gravado por cima até restaurar um backup, importar ou começar do zero\.$/);
    store.setPoints("todo.casa", "Varrer", 9);
    t.mock.timers.tick(60000);
    assert.deepEqual(arquivos(dir), ["resolvia.json"]);
    assert.equal(fs.readFileSync(path.join(dir, "resolvia.json"), "utf8"), '{"points": {"todo.casa": {"varrer": 5', "inteiro");
    // Restaurar um backup: a casa dele entra, e o arquivo ruim fica guardado ao lado
    store.replaceAll(JSON.parse(casa(3)), "antes-de-restaurar");
    assert.deepEqual(arquivos(dir), ["ilegivel", "resolvia.json"], "nem virou versão");
    const guardado = fs.readdirSync(dir).find((f) => f.startsWith("resolvia.json.ilegivel-"));
    assert.equal(fs.readFileSync(path.join(dir, guardado), "utf8"), '{"points": {"todo.casa": {"varrer": 5', "inteiro");
    assert.deepEqual(onDisk().points, { "todo.casa": { varrer: 3 } });
    const log2 = fakeLog();
    assert.deepEqual(new Store(dir, log2).points, { "todo.casa": { varrer: 3 } });
    assert.deepEqual(log2.lines, [], "aberto de novo, sem aviso");
  });

  it("opens with the newest previous version that opens (not the bad file, not one without prefs)", (t) => {
    const { dir, log, store, onDisk } = newStore(t, {
      file: "",
      versoes: {
        "resolvia-20261101-100000000-auto.json": casa(1),
        "resolvia-20261101-110000-auto.json": casa(2), // the old name, without the ms
        "resolvia-20261101-120000000-auto.json": "{ estragada",
        "resolvia-20261101-130000000-auto.json": "{}",
      },
    });
    assert.match(log.of("warn")[0], /Ele ficou guardado em resolvia\.json\.ilegivel-20261102-090000\. Abri a versão anterior resolvia-20261101-110000-auto\.json\.$/);
    assert.deepEqual([store.points, store.prefs.app.accent], [{ "todo.casa": { varrer: 2 } }, "rosa"]);
    assert.equal(store.timer, null, "salva já");
    assert.deepEqual(onDisk().points, { "todo.casa": { varrer: 2 } });
    assert.equal(fs.readdirSync(path.join(dir, "versoes")).length, 4, "o arquivo ruim não virou versão (tiraria uma boa)");
  });

  it("no previous version opens, or the file is not an object of the ResolvIA: empty, and the file stays", (t) => {
    const { log, store } = newStore(t, { file: "{", versoes: { "resolvia-20261101-120000000-auto.json": "{ estragada", "resolvia-20261101-130000000-auto.json": '{"points": {}}' } });
    assert.match(log.of("warn")[0], /Nenhuma versão anterior abre: /);
    assert.deepEqual(store.data, EMPTY);
    for (const ruim of ["null", "42", "[1, 2]"]) {
      t.mock.timers.reset();
      const outro = newStore(t, { file: ruim });
      assert.match(outro.log.of("warn")[0], /: não é um arquivo do ResolvIA\./, ruim);
      assert.deepEqual(outro.store.data, EMPTY, ruim);
      assert.deepEqual(arquivos(outro.dir), ["resolvia.json"], ruim);
    }
  });

  it("Começar do zero on it: the app starts over and saves again, with the bad file kept beside", (t) => {
    const { store, dir, versions, onDisk } = newStore(t, { file: "{ estragado" });
    assert.deepEqual(store.erase(), { rules: 0, points: 0, rooms: 0, equips: 0, ext: 0, dues: 0, notas: 0, passos: 0 });
    assert.deepEqual(versions(), ["resolvia-20261102-090000000-antes-de-apagar.json"]);
    assert.deepEqual(arquivos(dir), ["ilegivel", "resolvia.json", "versoes"]);
    store.setPoints("todo.casa", "Varrer", 9);
    store.flush();
    assert.deepEqual(onDisk().points, { "todo.casa": { varrer: 9 } });
  });

  it("without keeping it, nothing is saved over it, no version, no Começar do zero (and it tries again by itself)", (t) => {
    const copia = fs.copyFileSync;
    const move = fs.renameSync;
    fs.copyFileSync = () => {
      throw Object.assign(new Error("sem permissão"), { code: "EACCES" });
    };
    fs.renameSync = (a, b) => {
      if (String(a).endsWith("resolvia.json")) throw Object.assign(new Error("ocupado"), { code: "EBUSY" });
      return move(a, b);
    };
    let s;
    let dir;
    try {
      const made = newStore(t, { file: "{ estragado", versoes: { "resolvia-20261101-100000000-auto.json": casa(1) } });
      s = made.store;
      dir = made.dir;
      assert.match(made.log.of("warn")[0], /Não deu para guardar uma cópia dele: nada é salvo por cima\. Abri a versão anterior /);
      assert.match(made.log.of("error")[0], /^Não consegui salvar .*resolvia\.json: o arquivo que não abre ainda não foi guardado\. Tento de novo a cada 30 segundos\.$/);
      s.setPoints("todo.casa", "Varrer", 5);
      s.flush();
      assert.equal(fs.readFileSync(path.join(dir, "resolvia.json"), "utf8"), "{ estragado", "o ruim continua lá, inteiro");
      assert.equal(s.version("teste", true), null, "nem vira versão");
      assert.throws(() => s.erase(), { code: "no_copy" });
      assert.deepEqual(s.points, { "todo.casa": { varrer: 5 } });
    } finally {
      fs.copyFileSync = copia;
      fs.renameSync = move;
    }
    t.mock.timers.tick(30000);
    assert.deepEqual(arquivos(dir), ["ilegivel", "resolvia.json", "versoes", "voltou.json"]);
    assert.deepEqual(JSON.parse(fs.readFileSync(path.join(dir, "resolvia.json"), "utf8")).points, { "todo.casa": { varrer: 5 } });
  });

  it("can't copy it but can move it: moved beside, and then saved as usual", (t) => {
    const copia = fs.copyFileSync;
    fs.copyFileSync = () => {
      throw Object.assign(new Error("sem permissão de leitura"), { code: "EACCES" });
    };
    try {
      const { dir, store, log } = newStore(t, { file: "{ estragado", versoes: { "resolvia-20261101-100000000-auto.json": casa(1) } });
      assert.match(log.of("warn")[0], /Ele ficou guardado em resolvia\.json\.ilegivel-/);
      assert.deepEqual([store.arquivo.ruim, store.arquivo.guardado], [false, true]);
      assert.deepEqual(arquivos(dir), ["ilegivel", "resolvia.json", "versoes", "voltou.json"]);
      // two bad files in the same second: the second one gets -2
      fs.writeFileSync(path.join(dir, "resolvia.json"), "{ de novo");
      new Store(dir, fakeLog());
      assert.ok(fs.existsSync(path.join(dir, "resolvia.json.ilegivel-20261102-090000-2")));
    } finally {
      fs.copyFileSync = copia;
    }
  });
});

describe("Store: the deadlines of the app (2.58.0, the lists that take no date)", () => {
  it("by the name of the task; a rename takes it along; a task no longer open loses it; checked on loading", () => {
    const store = new Store(tmpDir(), fakeLog());
    const L = "todo.notas_e_rotinas_do_alexa_shopping_list";
    assert.equal(store.setDue(L, "  Pilhas AA ", "2026-12-01"), "2026-12-01");
    assert.equal(store.dueFor(L, "pilhas aa"), "2026-12-01");
    assert.equal(store.setDue(L, "Pilhas AA", "2026-12-02 15:00:00"), "2026-12-02T15:00:00", "with a time");
    store.renameDue(L, "Pilhas AA", "Pilhas AAA");
    assert.deepEqual(store.dues[L], { "pilhas aaa": "2026-12-02T15:00:00" });
    store.setDue(L, "Detergente", "2026-12-10");
    const detergente = { uid: "d", summary: "Detergente", status: "needs_action" };
    assert.deepEqual(store.seguirDues(L, [detergente]), { sairam: 1, voltaram: 0 }, "Pilhas AAA is gone");
    assert.deepEqual(store.dues[L], { detergente: "2026-12-10" });
    assert.deepEqual(store.seguirDues(L, [detergente]), { sairam: 0, voltaram: 0 });
    assert.deepEqual(store.seguirDues("todo.outra", []), { sairam: 0, voltaram: 0 });
    assert.equal(store.setDue(L, "Detergente", null), null);
    assert.deepEqual(store.dues, {}, "the last one gone: the list goes too");
    store.setDue(L, "Sabão", "nada");
    assert.deepEqual(store.dues, {}, "not a date: nothing");
    assert.throws(() => store.setDue("light.x", "Sabão", "2026-12-01"), /to-do/);
    assert.throws(() => store.setDue(L, "  ", "2026-12-01"), /name/);
    assert.deepEqual(normalize({ dues: { [L]: { "Sabão  em pó": "2026-12-01", x: "2026-02-31x", y: 3 }, "light.x": { a: "2026-12-01" }, "todo.z": "x" } }).dues, { [L]: { "sabao em po": "2026-12-01" } });
  });

  // 2.176.0: concluir e Desfazer perdia o prazo que o app guarda
  describe("2.176.0: the deadline of a task done waits for it", () => {
    const L = "todo.alexa";
    const p = (uid, summary) => ({ uid, summary, status: "needs_action" });
    const f = (uid, summary) => ({ uid, summary, status: "completed" });
    /** A list with its deadlines, and each new state of it. */
    const lista = (dues) => {
      const dir = tmpDir();
      const store = new Store(dir, fakeLog());
      for (const [nome, due] of Object.entries(dues)) store.setDue(L, nome, due);
      let antes = null;
      const vem = (...itens) => {
        const out = store.seguirDues(L, itens, antes);
        antes = itens;
        return out;
      };
      return { store, dir, vem };
    };

    it("done, it leaves; opened again, it comes back, also after a restart; deleted, it is gone for good", () => {
      const { store, dir, vem } = lista({ "Pilhas AA": "2026-12-01", Sabão: "2026-12-02T15:00:00" });
      vem(p("a", "Pilhas AA"), p("b", "Sabão"));
      assert.deepEqual(vem(f("a", "Pilhas AA"), p("b", "Sabão")), { sairam: 1, voltaram: 0 });
      assert.deepEqual(store.dues[L], { sabao: "2026-12-02T15:00:00" }, "a done one has no deadline on the screen");
      assert.deepEqual(vem(f("a", "Pilhas AA"), p("b", "Sabão")), { sairam: 0, voltaram: 0 }, "it keeps waiting");
      store.flush();
      const outro = new Store(dir, fakeLog());
      assert.deepEqual(outro.data.dues_feitas, { [L]: { a: "2026-12-01" } }, "kept in the file, by the uid");
      assert.deepEqual(outro.seguirDues(L, [p("a", "Pilhas AA"), p("b", "Sabão")], null), { sairam: 0, voltaram: 1 });
      assert.deepEqual(outro.dues[L], { sabao: "2026-12-02T15:00:00", "pilhas aa": "2026-12-01" });
      assert.deepEqual(outro.data.dues_feitas, {});
      vem(p("b", "Sabão")); // deleted while done
      assert.deepEqual(store.data.dues_feitas, {});
      assert.deepEqual(vem(p("a", "Pilhas AA"), p("b", "Sabão")), { sairam: 0, voltaram: 0 });
    });

    it("done while the app was closed: it waits too; renamed while done, it comes back with the new name", () => {
      const { store, vem } = lista({ Pilhas: "2026-12-01" });
      assert.deepEqual(vem(f("a", "Pilhas")), { sairam: 1, voltaram: 0 });
      vem(f("a", "Pilhas AA"));
      assert.deepEqual(vem(p("a", "Pilhas AA")), { sairam: 0, voltaram: 1 });
      assert.deepEqual(store.dues[L], { "pilhas aa": "2026-12-01" });
    });

    it("the same name: an old done one takes nothing, and a new open one is not born with the deadline of the done one", () => {
      const { store, vem } = lista({ Leite: "2026-12-01" });
      vem(f("velho", "Leite"), p("a", "Leite"));
      vem(f("velho", "Leite"), f("a", "Leite"));
      assert.deepEqual(store.data.dues_feitas, { [L]: { a: "2026-12-01" } }, "only the one just done");
      vem(f("a", "Leite"), p("novo", "Leite"));
      assert.equal(store.dueFor(L, "Leite"), null, "the new one has none");
      vem(p("a", "Leite"), p("novo", "Leite"));
      assert.equal(store.dueFor(L, "Leite"), null, "two open ones with the name: no way to tell them apart");
      // a deadline set since then is not changed by the old one
      const outra = lista({ Leite: "2026-12-01" });
      outra.vem(p("a", "Leite"));
      outra.vem(f("a", "Leite"));
      outra.store.setDue(L, "Leite", "2026-12-20");
      outra.vem(p("a", "Leite"));
      assert.equal(outra.store.dueFor(L, "Leite"), "2026-12-20");
    });

    it("goes along when the list changes its id; stays on a restore; goes with Começar do zero; checked on loading", () => {
      const { store, vem } = lista({ Pilhas: "2026-12-01" });
      vem(p("Aa", "Pilhas"));
      vem(f("Aa", "Pilhas"));
      store.renameLists({ [L]: "todo.nova" });
      assert.deepEqual(store.data.dues_feitas, { "todo.nova": { Aa: "2026-12-01" } });
      store.replaceAll({ prefs: {} }, "antes-de-restaurar");
      assert.deepEqual(store.data.dues_feitas, { "todo.nova": { Aa: "2026-12-01" } }, "by the uids of the lists of now");
      store.erase();
      assert.deepEqual(store.data.dues_feitas, {});
      assert.deepEqual(normalize({ dues_feitas: { [L]: { Aa: "2026-12-01", b: "nada" }, "light.x": { c: "2026-12-01" } } }).dues_feitas, { [L]: { Aa: "2026-12-01" } });
      assert.equal(normalize({}).dues_feitas, undefined);
    });
  });
});

// 2.166.0 (o dono: "compras e tarefas gerais desativa o Notas ali, não deve, devo conseguir também preencher")
describe("Store: the notes of the app (2.166.0, the lists that take no notes)", () => {
  it("by the name of the task; a rename takes them along; a task gone loses them (the done ones keep theirs); checked on loading", async () => {
    const { cleanNota, MAX_NOTA, MAX_NOTAS } = await import("../resolvia/rootfs/app/lib/store.js");
    assert.equal(cleanNota("  Duas\r\ncartelas  "), "Duas\ncartelas");
    assert.equal(cleanNota("   "), null);
    assert.equal(cleanNota(null), null);
    assert.equal(cleanNota({ a: 1 }), null, "not a text");
    assert.equal(cleanNota(12), "12");
    assert.equal(cleanNota("x".repeat(MAX_NOTA + 50)).length, MAX_NOTA);
    const store = new Store(tmpDir(), fakeLog());
    const L = "todo.notas_e_rotinas_do_alexa_shopping_list";
    assert.deepEqual(store.notas, {});
    assert.equal(store.setNota(L, "  Pilhas AA ", " As de sempre "), "As de sempre");
    assert.equal(store.notaFor(L, "pilhas  aa"), "As de sempre");
    assert.equal(store.notaFor(L, "Outra"), null);
    assert.equal(store.notaFor("todo.outra", "Pilhas AA"), null);
    store.renameNota(L, "Pilhas AA", "Pilhas AAA");
    assert.deepEqual(store.notas[L], { "pilhas aaa": "As de sempre" });
    store.renameNota(L, "Nenhuma", "Outra");
    store.setNota(L, "Sabão em pó", "O de coco");
    store.setNota(L, "Pilhas AAAA", "Quatro", "Pilhas AAA");
    assert.deepEqual(store.notas[L], { "pilhas aaaa": "Quatro", "sabao em po": "O de coco" }, "set with the old name: renamed");
    assert.equal(store.dropNotas(L, new Set(["sabao em po"]), new Set(["outra"])), 0, "only the ones the app deleted");
    assert.equal(store.dropNotas(L, new Set(["sabao em po"])), 1, "Pilhas AAAA is gone");
    assert.deepEqual(store.notas[L], { "sabao em po": "O de coco" });
    assert.equal(store.dropNotas(L, new Set(["sabao em po"])), 0);
    assert.equal(store.dropNotas("todo.outra", new Set()), 0);
    assert.equal(store.setNota(L, "Sabão em pó", ""), null, "empty clears");
    assert.deepEqual(store.notas, {}, "the last one gone: the list goes too");
    assert.throws(() => store.setNota("light.x", "Sabão", "x"), /to-do/);
    assert.throws(() => store.setNota(L, "  ", "x"), /name/);
    // the list full: a new one doesn't go in, the ones there still change
    store.data.notas = { [L]: Object.fromEntries(Array.from({ length: MAX_NOTAS }, (_, i) => [`t${i}`, "x"])) };
    assert.equal(store.setNota(L, "Nova", "y"), null);
    assert.equal(store.setNota(L, "t1", "z"), "z");
    assert.deepEqual(
      normalize({ notas: { [L]: { "Sabão  em pó": " O de coco ", x: "  ", y: 3, z: {} }, "light.x": { a: "b" }, "todo.z": "x" } }).notas,
      { [L]: { "sabao em po": "O de coco", y: "3" } },
    );
    assert.deepEqual(normalize({ notas: "x" }).notas, {});
  });
});

// 2.81.0: the photos of a task
describe("photos of a task", () => {
  const A = "0123456789abcdef.jpg";
  const B = "fedcba9876543210.jpg";
  const C = "00112233aabbccdd.jpg";
  it("kept by the name of the task, up to six, only file names of the app; a rename takes them along", async () => {
    const { photoList, MAX_PHOTOS, PHOTO_RE } = await import("../resolvia/rootfs/app/lib/store.js");
    assert.deepEqual(photoList([A, "../x.jpg", A, 7, "ABC.jpg", B]), [A, B]);
    assert.deepEqual(photoList("x"), []);
    assert.equal(photoList(Array.from({ length: 9 }, (_, i) => `${String(i).repeat(16)}.jpg`)).length, MAX_PHOTOS);
    assert.ok(PHOTO_RE.test(A) && !PHOTO_RE.test("a.jpg"));
    const store = new Store(tmpDir(), fakeLog());
    assert.deepEqual(store.photos, {});
    assert.deepEqual(store.setPhotos("todo.casa", "Trocar o chuveiro", [A, B]), [], "nothing left");
    assert.deepEqual(store.photosFor("todo.casa", "trocar  o Chuveiro"), [A, B]);
    assert.deepEqual(store.photosFor("todo.casa", "Outra"), []);
    assert.deepEqual([...store.photosInUse()].sort(), [A, B].sort());
    assert.deepEqual(store.setPhotos("todo.casa", "Trocar o chuveiro novo", [B, C], "Trocar o chuveiro"), [A], "renamed, and the one taken out is the file to delete");
    assert.deepEqual(store.photos, { "todo.casa": { "trocar o chuveiro novo": [B, C] } });
    store.setPhotos("todo.outra", "Outra", [C]);
    assert.deepEqual(store.setPhotos("todo.casa", "Trocar o chuveiro novo", []), [B], "cleared: C stays, another task has it");
    assert.deepEqual(store.photos, { "todo.outra": { outra: [C] } });
    assert.throws(() => store.setPhotos("light.x", "a", [A]), /Not a to-do entity/);
    assert.throws(() => store.setPhotos("todo.casa", "  ", [A]), /Task name required/);
    assert.deepEqual(normalize({ photos: { "todo.casa": { "Lavar  Louça": [A, "x"], vazio: [] }, "light.x": { a: [A] }, "todo.b": 3 } }).photos, { "todo.casa": { "lavar louca": [A] } });
  });
});

// 2.161.0 (Anexos; o dono: «Pode fazer conforme todas suas sugestões»): a PNG and a PDF on the same map; the name each one
// had (only for the screen) and when it came, in data.anexos, kept only while a task has the file
describe("2.161.0: Anexos", () => {
  const P = "0123456789abcdef.pdf";
  const J = "fedcba9876543210.jpg";
  it("a PDF and a PNG are attachments like a photo; any other kind is not", () => {
    assert.deepEqual(photoList([P, "fedcba9876543210.png", J, "0123456789abcdef.docx", "../x.pdf"]), [P, "fedcba9876543210.png", J]);
  });
  it("the name: no path, no control characters, up to 120 letters", () => {
    assert.equal(anexoNome("../boleto\u0000 de\tluz?.pdf"), ".. boleto de luz .pdf");
    assert.equal(anexoNome("x".repeat(300)).length, 120);
    assert.equal(anexoNome(42), "");
  });
  it("kept with the file; out when the file leaves the task; a file in no task is left out when it opens again", () => {
    const dir = tmpDir();
    const s = new Store(dir, fakeLog());
    s.setAnexoMeta(P, { nome: "conta-de-luz.pdf", em: 1000 });
    s.setAnexoMeta(J, { em: 2000 });
    s.setAnexoMeta("nada.exe", { nome: "x" });
    s.setPhotos("todo.casa", "Pagar a luz", [P, J]);
    assert.deepEqual(s.anexoMeta(P), { nome: "conta-de-luz.pdf", em: 1000 });
    assert.deepEqual(s.anexoMeta("nada.exe"), {});
    assert.deepEqual(s.setPhotos("todo.casa", "Pagar a luz", [J]), [P]);
    assert.deepEqual(s.anexos, { [J]: { em: 2000 } });
    s.setAnexoMeta(P, { nome: "outro.pdf", em: 3000 }); // came, but no task took it
    s.flush();
    const again = new Store(dir, fakeLog());
    assert.deepEqual(again.anexos, { [J]: { em: 2000 } });
    assert.deepEqual(normalize({ photos: { "todo.casa": { "pagar a luz": [J] } }, anexos: { [J]: { nome: 5, em: "x" }, [P]: "x" } }).anexos, {}, "nothing good: nothing");
  });
});

describe("Store: a list with another entity_id in Home Assistant (2.175.0)", () => {
  const cheia = (s) => {
    s.setListPrefs("todo.velha", { name: "Compras do mês", color: "verde" });
    s.setAppPrefs({ list_order: ["todo.velha", "todo.casa"] });
    s.setPoints("todo.velha", "Pão", 5);
    s.setNota("todo.velha", "Pão", "Integral");
    s.data.rules.r1 = { id: "r1", entity_id: "todo.velha", summary: "Pão", days: 7 };
  };
  it("everything the app keeps of it goes along: name, order, points, notes, repetition", (t) => {
    const { store: s } = newStore(t);
    cheia(s);
    assert.equal(s.renameLists({ "todo.nada": "todo.x" }), false);
    assert.equal(s.renameLists({ "todo.velha": "todo.nova" }), true);
    assert.deepEqual(s.prefs.lists, { "todo.nova": { name: "Compras do mês", color: "verde" } });
    assert.deepEqual(s.prefs.app.list_order, ["todo.nova", "todo.casa"]);
    assert.deepEqual([s.points, s.notas], [{ "todo.nova": { pao: 5 } }, { "todo.nova": { pao: "Integral" } }]);
    assert.deepEqual(Object.values(s.rules).map((r) => r.entity_id), ["todo.nova"]);
  });
  it("what was already put under the new id stays, in any order; two that swapped ids are not mixed", (t) => {
    const { store: s } = newStore(t);
    s.setPoints("todo.nova", "Pão", 9);
    s.setPoints("todo.velha", "Pão", 5);
    s.setPoints("todo.velha", "Leite", 2);
    s.renameLists({ "todo.velha": "todo.nova" });
    assert.deepEqual(s.points, { "todo.nova": { pao: 9, leite: 2 } });
    s.setPoints("todo.a", "Pão", 1);
    s.renameLists({ "todo.a": "todo.nova", "todo.nova": "todo.a" });
    assert.deepEqual(s.points, { "todo.a": { pao: 9, leite: 2 }, "todo.nova": { pao: 1 } });
  });
  it("setIds: the ids of the registry; one that left stays until another list takes its name; only written when it changes", (t) => {
    const { store: s } = newStore(t);
    s.setIds({ r1: "todo.casa", r2: "todo.velha" });
    s.setIds({ r1: "todo.casa" });
    assert.deepEqual(s.data.ids, { r1: "todo.casa", r2: "todo.velha" }, "Home Assistant still starting: not forgotten");
    s.flush();
    s.setIds({ r1: "todo.casa" });
    assert.equal(s.timer, null, "the same: nothing to save");
    s.setIds({ r1: "todo.casa", r3: "todo.velha" });
    assert.deepEqual(s.data.ids, { r1: "todo.casa", r3: "todo.velha" });
    assert.deepEqual(normalize({ ids: { r1: "todo.casa", "x y": "todo.casa", r4: "light.sala", r5: 3 } }).ids, { r1: "todo.casa" });
    assert.equal("ids" in normalize({ ids: { r4: "light.sala" } }), false);
  });
  it("forgetTask: only that task, of that list; nothing to take, nothing is written", (t) => {
    const { store: s } = newStore(t);
    cheia(s);
    s.setPoints("todo.velha", "Leite", 2);
    s.setRoom("todo.velha", "Pão", "cozinha");
    s.flush();
    assert.equal(s.forgetTask("todo.velha", "constructor"), 0);
    assert.equal(s.timer, null);
    assert.equal(s.forgetTask("todo.velha", "pao"), 2);
    assert.deepEqual([s.points, s.rooms], [{ "todo.velha": { leite: 2 } }, {}]);
  });
});
