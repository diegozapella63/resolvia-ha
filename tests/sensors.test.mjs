// Sensores no Home Assistant (2.64.0): atrasados, vence hoje e compras (lib/sensors.js).
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { sensorStates, isShopping, TaskSensors, SENSOR_IDS } from "../resolvia/rootfs/app/lib/sensors.js";

const NOW = new Date(2026, 10, 6, 8, 30); // Fri 6/11/2026 08:30, local
const F_DUE = 16;
const L = (name, extra = {}) => ({ name, features: F_DUE | 1, prefs: {}, ...extra });
const item = (summary, due, status = "needs_action") => ({ uid: summary, summary, due, status });

const LISTS = new Map([
  ["todo.casa", L("Casa")],
  ["todo.mercado", L("Mercado")],
  ["todo.shopping_list", L("Shopping list")],
  ["todo.escondida", L("Escondida", { prefs: { hidden: true } })],
  ["todo.info", L("Problemas", { features: 0 })],
  ["todo.feira_fina", L("Coisas", { prefs: { icon: "shopping-cart" } })],
  ["todo.compras_velhas", L("Compras velhas", { prefs: { icon: "house" } })],
]);
const ITEMS = new Map([
  ["todo.casa", [item("Pagar a luz", "2026-11-04"), item("Trocar o filtro", "2026-11-06T15:00:00"), item("Varrer", "2026-11-06"), item("Feito", "2026-11-01", "completed"), item("Sem prazo")]],
  ["todo.mercado", [item("Leite"), item("Pão", "2026-11-05"), item("Ovos", null, "completed")]],
  ["todo.shopping_list", [item("Pilhas")]],
  ["todo.escondida", [item("Escondido", "2026-11-01")]],
  ["todo.info", [item("Aparelho fora do ar", "2026-10-01")]],
  ["todo.feira_fina", [item("Alface")]],
  ["todo.compras_velhas", [item("Algo")]],
]);

describe("sensors: what they say", () => {
  it("a shopping list: the icon chosen, or the name", () => {
    assert.equal(isShopping("todo.mercado", L("Mercado")), true);
    assert.equal(isShopping("todo.x", L("Coisas", { prefs: { icon: "shopping-cart" } })), true);
    assert.equal(isShopping("todo.compras", L("Compras", { prefs: { icon: "house" } })), false, "the icon chosen wins");
    assert.equal(isShopping("todo.casa", L("Casa")), false);
    assert.equal(isShopping("todo.compras", L("Compras", { prefs: { icon: "sem" } })), true, "Sem ícone goes by the name");
  });
  it("atrasados and vence hoje: the visible lists with deadlines; the dates that are information stay out", () => {
    const s = sensorStates(LISTS, ITEMS, { now: NOW });
    const late = s["sensor.resolvia_atrasados"];
    assert.equal(late.state, 2);
    assert.deepEqual(late.attributes.tarefas, [{ tarefa: "Pagar a luz", lista: "Casa", prazo: "2026-11-04" }, { tarefa: "Pão", lista: "Mercado", prazo: "2026-11-05" }]);
    assert.equal(late.attributes.unit_of_measurement, "tarefas");
    const today = s["sensor.resolvia_vence_hoje"];
    assert.equal(today.state, 2);
    assert.deepEqual(today.attributes.tarefas, [{ tarefa: "Trocar o filtro", lista: "Casa", horario: "15:00" }, { tarefa: "Varrer", lista: "Casa", horario: null }]);
  });
  it("compras: on with something to buy in a shopping list, the items in the attributes", () => {
    const c = sensorStates(LISTS, ITEMS, { now: NOW })["binary_sensor.resolvia_compras"];
    assert.equal(c.state, "on");
    assert.deepEqual(c.attributes.listas, ["Mercado", "Shopping list", "Coisas"]);
    assert.deepEqual(c.attributes.itens.map((i) => i.item), ["Leite", "Pão", "Pilhas", "Alface"]);
    assert.equal(c.attributes.quantidade, 4);
    const none = sensorStates(new Map([["todo.mercado", L("Mercado")]]), new Map([["todo.mercado", [item("Ovos", null, "completed")]]]), { now: NOW })["binary_sensor.resolvia_compras"];
    assert.deepEqual([none.state, none.attributes.icon], ["off", "mdi:cart-outline"]);
  });
  // 2.164.0 (sensores.md, o dono: «pode seguir em todas sim»): SE-VA1, o histórico longo do Home Assistant nas contagens
  it("2.164.0: the counts with state_class measurement; the binary sensor without it", () => {
    const s = sensorStates(LISTS, ITEMS, { now: NOW, idades: {} });
    for (const id of ["sensor.resolvia_atrasados", "sensor.resolvia_vence_hoje", "sensor.resolvia_paradas"]) assert.equal(s[id].attributes.state_class, "measurement", id);
    assert.equal(s["binary_sensor.resolvia_compras"].attributes.state_class, undefined);
    assert.equal(sensorStates(LISTS, ITEMS, { now: NOW })["sensor.resolvia_paradas"], undefined, "without the ages: no sensor of paradas");
  });
  // SE-RE1: com o De quem é, de quem é cada tarefa e quantas atrasadas cada um tem (as das listas de todos, sem dono)
  it("2.164.0: De quem é on: quem in each task and por_pessoa in the late ones; off: neither", () => {
    const donos = new Map([...LISTS].map(([id, l]) => [id, id === "todo.casa" ? { ...l, prefs: { owner: " Ana " } } : l]));
    const s = sensorStates(donos, ITEMS, { now: NOW, ownersOn: true });
    assert.deepEqual(s["sensor.resolvia_atrasados"].attributes.tarefas, [{ tarefa: "Pagar a luz", lista: "Casa", prazo: "2026-11-04", quem: "Ana" }, { tarefa: "Pão", lista: "Mercado", prazo: "2026-11-05", quem: null }]);
    assert.deepEqual(s["sensor.resolvia_atrasados"].attributes.por_pessoa, { Ana: 1 });
    assert.deepEqual(s["sensor.resolvia_vence_hoje"].attributes.tarefas.map((t) => t.quem), ["Ana", "Ana"]);
    const off = sensorStates(donos, ITEMS, { now: NOW });
    assert.equal(off["sensor.resolvia_atrasados"].attributes.por_pessoa, undefined);
    assert.ok(off["sensor.resolvia_atrasados"].attributes.tarefas.every((t) => !("quem" in t)));
  });
  // SE-RE2: as paradas há mais de 30 dias (as dos Gráficos), da mais velha; as escondidas e as feitas ficam de fora
  it("2.164.0: paradas: pending for more than 30 days, the oldest first, also with Controlar prazos off", () => {
    const dias = (n) => NOW.getTime() - n * 86400000;
    const idades = { "todo.casa": { "Pagar a luz": dias(31), Varrer: dias(45), "Sem prazo": dias(30), Feito: dias(90) }, "todo.mercado": { Leite: dias(200) }, "todo.escondida": { Escondido: dias(99) } };
    const p = sensorStates(LISTS, ITEMS, { now: NOW, idades })["sensor.resolvia_paradas"];
    assert.equal(p.state, 3);
    assert.deepEqual(p.attributes.itens, [
      { tarefa: "Leite", lista: "Mercado", desde: "2026-04-20" },
      { tarefa: "Varrer", lista: "Casa", desde: "2026-09-22" },
      { tarefa: "Pagar a luz", lista: "Casa", desde: "2026-10-06" },
    ]);
    assert.deepEqual([p.attributes.unit_of_measurement, p.attributes.friendly_name], ["tarefas", "ResolvIA: paradas"]);
    assert.deepEqual(Object.keys(sensorStates(LISTS, ITEMS, { now: NOW, idades, dueOn: false })), ["sensor.resolvia_paradas", "binary_sensor.resolvia_compras"]);
  });
  // 2.160.0 (o dono, na revisão das configurações: «Sim, todos»): desligado, o sensor sai, não fica em 0
  it("Controlar prazos off: no sensor of deadlines (the shopping stays)", () => {
    const s = sensorStates(LISTS, ITEMS, { now: NOW, dueOn: false });
    assert.deepEqual(Object.keys(s), ["binary_sensor.resolvia_compras"]);
    assert.equal(s["binary_sensor.resolvia_compras"].state, "on");
  });
});

describe("sensors: publishing", () => {
  const fakeFetch = (calls, ok = true) => async (url, opts) => {
    calls.push([opts.method, url.split("/states/")[1], opts.body ? JSON.parse(opts.body).state : null]);
    if (!ok) throw new Error("offline");
    return { ok: true, status: 200 };
  };
  const make = (over = {}) => {
    const warns = [];
    const s = new TaskSensors({ rest: "http://ha/api", token: "t", log: { warn: (m) => warns.push(m) }, enabled: () => true, lists: () => LISTS, items: ITEMS, dueOn: () => true, idades: () => ({}), ...over });
    return { s, warns };
  };
  it("sends the four, then only what changed; off: nothing; remove: the four go", async () => {
    const calls = [];
    const orig = globalThis.fetch;
    globalThis.fetch = fakeFetch(calls);
    try {
      const { s } = make();
      await s.publish(NOW);
      assert.deepEqual(calls.map((c) => c.slice(0, 2)), SENSOR_IDS.map((id) => ["POST", id]));
      await s.publish(NOW);
      assert.equal(calls.length, 4, "nothing changed: nothing sent");
      ITEMS.get("todo.casa").push(item("Nova", "2026-11-06"));
      await s.publish(NOW);
      assert.deepEqual(calls.slice(4).map((c) => [c[1], c[2]]), [["sensor.resolvia_vence_hoje", 3]]);
      ITEMS.get("todo.casa").pop();
      await s.remove();
      assert.deepEqual(calls.slice(-4).map((c) => c.slice(0, 2)), SENSOR_IDS.map((id) => ["DELETE", id]));
      const off = make({ enabled: () => false }).s;
      const n = calls.length;
      await off.publish(NOW);
      off.schedule();
      assert.equal(calls.length, n, "Sensores off: nothing");
    } finally {
      globalThis.fetch = orig;
    }
  });
  it("2.160.0: Controlar prazos off: the two of the deadlines are deleted once; back on, sent again", async () => {
    const calls = [];
    const orig = globalThis.fetch;
    globalThis.fetch = fakeFetch(calls);
    try {
      let due = true;
      const { s } = make({ dueOn: () => due });
      await s.publish(NOW);
      due = false;
      await s.publish(NOW);
      assert.deepEqual(calls.slice(4).map((c) => c.slice(0, 2)), [["DELETE", "sensor.resolvia_atrasados"], ["DELETE", "sensor.resolvia_vence_hoje"]]);
      await s.publish(NOW);
      assert.equal(calls.length, 6, "deleted: not again");
      due = true;
      await s.publish(NOW);
      assert.deepEqual(calls.slice(6).map((c) => c.slice(0, 2)), [["POST", "sensor.resolvia_atrasados"], ["POST", "sensor.resolvia_vence_hoje"]]);
    } finally {
      globalThis.fetch = orig;
    }
  });
  it("2.160.0: a delete that fails (offline) is tried again", async () => {
    const calls = [];
    const orig = globalThis.fetch;
    globalThis.fetch = fakeFetch(calls, false);
    try {
      const { s } = make({ dueOn: () => false });
      await s.publish(NOW);
      await s.publish(NOW);
      assert.equal(calls.filter((c) => c[0] === "DELETE").length, 4);
    } finally {
      globalThis.fetch = orig;
    }
  });
  it("offline: one warning, and it tries again next time", async () => {
    const calls = [];
    const orig = globalThis.fetch;
    globalThis.fetch = fakeFetch(calls, false);
    try {
      const { s, warns } = make();
      await s.publish(NOW);
      await s.publish(NOW);
      assert.equal(warns.length, 1);
      assert.equal(calls.length, 8, "nothing was kept as sent");
    } finally {
      globalThis.fetch = orig;
    }
  });
  // 2.164.0 (sensores.md, SE-VA2): o Home Assistant reiniciou e esqueceu os sensores: um GET com 404 manda todos de novo
  it("2.164.0: check: a sensor gone (404) sends them all again; there (200), offline or nothing sent yet: nothing", async () => {
    const calls = [];
    let status = 200;
    let offline = false;
    const orig = globalThis.fetch;
    globalThis.fetch = async (url, opts) => {
      calls.push([opts.method || "GET", url.split("/states/")[1]]);
      if (offline) throw new Error("offline");
      return opts.method ? { ok: true, status: 200 } : { ok: status === 200, status };
    };
    try {
      const { s } = make();
      assert.equal(await s.check(), false, "nothing sent yet: nothing to check");
      assert.equal(calls.length, 0);
      await s.publish(NOW);
      calls.length = 0;
      assert.equal(await s.check(), false);
      assert.deepEqual(calls, [["GET", "binary_sensor.resolvia_compras"]], "the first one sent, in order");
      offline = true;
      assert.equal(await s.check(), false, "offline: the next round sees");
      offline = false;
      status = 404;
      calls.length = 0;
      assert.equal(await s.check(), true);
      assert.deepEqual(calls, [["GET", "binary_sensor.resolvia_compras"], ...SENSOR_IDS.map((id) => ["POST", id])], "all of them again, at once");
      assert.equal(await make({ enabled: () => false }).s.check(), false, "Sensores off: nothing");
    } finally {
      globalThis.fetch = orig;
    }
  });
  it("schedule: one publish a second after a change", async (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    const { s } = make();
    let n = 0;
    s.publish = async () => n++;
    s.schedule();
    s.schedule();
    t.mock.timers.tick(1000);
    assert.equal(n, 1);
  });
});
