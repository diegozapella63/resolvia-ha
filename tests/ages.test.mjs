import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Ages } from "../resolvia/rootfs/app/lib/ages.js";
import { tmpDir, fakeLog } from "./_helpers.mjs";

const T0 = Date.UTC(2026, 10, 1, 12, 0, 0);
const DAY = 86_400_000;
const pending = (uid, summary = uid) => ({ uid, summary, status: "needs_action" });

function ages(t, file) {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const dir = tmpDir("resolvia-ages-");
  if (file !== undefined) fs.writeFileSync(path.join(dir, "idades.json"), typeof file === "string" ? file : JSON.stringify(file));
  const log = fakeLog();
  return { a: new Ages({ dir, log }), dir, log, disk: () => JSON.parse(fs.readFileSync(path.join(dir, "idades.json"), "utf8")) };
}

describe("Ages: since when each pending item is on its list", () => {
  it("notes the first time it sees each pending item", (t) => {
    const { a } = ages(t);
    a.track("todo.casa", [pending("u1"), pending("u2")], T0);
    a.track("todo.casa", [pending("u1"), pending("u2"), pending("u3")], T0 + DAY);
    assert.deepEqual(a.all(), { "todo.casa": { u1: T0, u2: T0, u3: T0 + DAY } });
  });

  it("forgets completed and removed items; one that comes back counts again from then", (t) => {
    const { a } = ages(t);
    a.track("todo.casa", [pending("u1"), pending("u2")], T0);
    a.track("todo.casa", [{ ...pending("u1"), status: "completed" }, pending("u2")], T0 + DAY);
    assert.deepEqual(a.all(), { "todo.casa": { u2: T0 } });
    a.track("todo.casa", [pending("u1"), pending("u2")], T0 + 5 * DAY);
    assert.deepEqual(a.all(), { "todo.casa": { u1: T0 + 5 * DAY, u2: T0 } });
  });

  it("drops the list when nothing is pending, and ignores items without uid", (t) => {
    const { a } = ages(t);
    a.track("todo.casa", [pending("u1")], T0);
    a.track("todo.casa", [null, { summary: "sem uid", status: "needs_action" }], T0 + DAY);
    assert.deepEqual(a.all(), {});
    a.track("todo.casa", undefined, T0);
    assert.deepEqual(a.all(), {});
  });

  it("keeps lists apart", (t) => {
    const { a } = ages(t);
    a.track("todo.a", [pending("x")], T0);
    a.track("todo.b", [pending("x")], T0 + DAY);
    a.track("todo.a", [], T0 + 2 * DAY);
    assert.deepEqual(a.all(), { "todo.b": { x: T0 + DAY } });
  });

  it("saves 2 s after the last change, and not at all when nothing changed", (t) => {
    const { a, dir, disk } = ages(t);
    const flush = t.mock.method(a, "flush");
    a.track("todo.casa", [pending("u1")], T0);
    t.mock.timers.tick(1999);
    assert.equal(flush.mock.callCount(), 0);
    t.mock.timers.tick(1);
    assert.equal(flush.mock.callCount(), 1);
    assert.deepEqual(disk(), { versao: 1, inicio: T0, itens: { "todo.casa": { u1: T0 } } });
    a.track("todo.casa", [pending("u1")], T0 + DAY);
    t.mock.timers.tick(5000);
    assert.equal(flush.mock.callCount(), 1, "the same items: nothing to save");
    assert.equal(fs.existsSync(path.join(dir, "idades.json.tmp")), false);
  });

  it("reads the file back on start, cleaning what is not valid", (t) => {
    const { a } = ages(t, { versao: 1, itens: { "todo.casa": { u1: T0, u2: "ontem", u3: null, u4: Infinity }, "light.x": { u: 1 }, "todo.Bad": { u: 1 }, "todo.vazio": 5 } });
    assert.deepEqual(a.all(), { "todo.casa": { u1: T0 } });
    a.track("todo.casa", [pending("u1")], T0 + 10 * DAY);
    assert.deepEqual(a.all(), { "todo.casa": { u1: T0 } }, "the first sighting survives a restart");
  });

  it("starts empty with a broken or odd file", (t) => {
    for (const file of ["{broken", "[]", '{"itens": 5}', "null"]) {
      t.mock.timers.reset();
      assert.deepEqual(ages(t, file).a.all(), {}, file);
    }
  });

  it("revisão: a file that doesn't open goes beside, intact, before the first save puts another one there", (t) => {
    const { a, dir, log, disk } = ages(t, '{"versao": 1, "itens": {"todo.casa": {"u1": 17');
    const guardado = fs.readdirSync(dir).filter((f) => f.startsWith("idades.json.ilegivel-"));
    assert.equal(guardado.length, 1);
    assert.match(guardado[0], /^idades\.json\.ilegivel-\d{8}-\d{6}$/);
    assert.equal(fs.readFileSync(path.join(dir, guardado[0]), "utf8"), '{"versao": 1, "itens": {"todo.casa": {"u1": 17', "inteiro");
    assert.match(log.of("warn")[0], /^Não consegui ler .*idades\.json: .*Ele ficou guardado em idades\.json\.ilegivel-\d{8}-\d{6}\.$/);
    a.track("todo.casa", [pending("u1")], T0);
    a.flush();
    assert.deepEqual(disk(), { versao: 1, inicio: T0, itens: { "todo.casa": { u1: T0 } } });
    // another bad one in the same second: -2
    fs.writeFileSync(path.join(dir, "idades.json"), "[]");
    const b = new Ages({ dir, log: fakeLog() });
    assert.equal(b.bad, false);
    assert.equal(fs.readdirSync(dir).filter((f) => f.startsWith("idades.json.ilegivel-")).length, 2);
  });

  it("revisão: without moving it aside, nothing is saved over it (and it tries again each time)", (t) => {
    const move = fs.renameSync;
    fs.renameSync = (a, b) => {
      if (String(a).endsWith("idades.json")) throw Object.assign(new Error("ocupado"), { code: "EBUSY" });
      return move(a, b);
    };
    let x;
    try {
      x = ages(t, "{ cortado");
      assert.match(x.log.of("warn")[0], /^Não consegui ler .*idades\.json: .*Não deu para guardar uma cópia dele: nada é salvo por cima\.$/);
      x.a.track("todo.casa", [pending("u1")], T0);
      x.a.flush();
      assert.equal(fs.readFileSync(path.join(x.dir, "idades.json"), "utf8"), "{ cortado", "o ruim continua lá");
      assert.match(x.log.of("warn").at(-1), /^Não gravei .*idades\.json: o arquivo que não abre ainda não foi guardado\.$/);
    } finally {
      fs.renameSync = move;
    }
    x.a.flush();
    assert.deepEqual(x.disk(), { versao: 1, inicio: T0, itens: { "todo.casa": { u1: T0 } } });
  });

  it("warns when it cannot write", (t) => {
    const { a, dir, log } = ages(t);
    fs.mkdirSync(path.join(dir, "idades.json.tmp"));
    a.track("todo.casa", [pending("u1")], T0);
    a.flush();
    assert.match(log.of("warn")[0], /Não consegui gravar/);
  });
});

describe("Ages: a list with another entity_id in Home Assistant (2.175.0)", () => {
  it("each item keeps the day it was first seen; seen already under the new id, the oldest counts", (t) => {
    const { a, disk } = ages(t);
    a.track("todo.velha", [pending("u1"), pending("u2")], T0);
    a.track("todo.nova", [pending("u1"), pending("u3")], T0 + DAY);
    a.renameLists({ "todo.outra": "todo.x" });
    assert.deepEqual(Object.keys(a.all()), ["todo.velha", "todo.nova"], "not one of ours: as it is");
    a.renameLists({ "todo.velha": "todo.nova" });
    assert.deepEqual(a.all(), { "todo.nova": { u1: T0, u2: T0, u3: T0 + DAY } });
    a.flush();
    assert.deepEqual(disk().itens, { "todo.nova": { u1: T0, u2: T0, u3: T0 + DAY } });
  });
  it("two lists that swapped ids", (t) => {
    const { a } = ages(t);
    a.track("todo.a", [pending("u1")], T0);
    a.track("todo.b", [pending("u2")], T0 + DAY);
    a.renameLists({ "todo.a": "todo.b", "todo.b": "todo.a" });
    assert.deepEqual(a.all(), { "todo.b": { u1: T0 }, "todo.a": { u2: T0 + DAY } });
  });
});

describe("Ages: the items Restaurar put back (2.176.0)", () => {
  it("each counts from the day the copy says; one the copy says nothing of, from now", (t) => {
    const { a, disk } = ages(t);
    a.track("todo.casa", [pending("u1")], T0);
    a.track("todo.casa", [], T0 + DAY); // Começar do zero
    a.track("todo.casa", [pending("n1"), pending("n2")], T0 + 2 * DAY, new Map([["n1", T0 - 40 * DAY], ["n2", 0]]));
    assert.deepEqual(a.all(), { "todo.casa": { n1: T0 - 40 * DAY, n2: T0 + 2 * DAY } });
    assert.equal(a.inicio, T0 - 40 * DAY, "it notes since then");
    a.track("todo.casa", [pending("n1"), pending("n2")], T0 + 3 * DAY, new Map([["n2", T0]]));
    assert.equal(a.all()["todo.casa"].n2, T0 + 2 * DAY, "one it already knows keeps its day");
    a.flush();
    assert.deepEqual(disk(), { versao: 1, inicio: T0 - 40 * DAY, itens: { "todo.casa": { n1: T0 - 40 * DAY, n2: T0 + 2 * DAY } } });
  });
});
