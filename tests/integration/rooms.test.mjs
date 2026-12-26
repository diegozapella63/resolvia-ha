// Cômodos e equipamentos do InventarIA: a stub InventarIA (local HTTP server) found
// through share/inventario/integracao.json, the links of each task, the event of the
// CronologIA, the integration file and the AI reading with rooms and equipment.
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Stack, waitFor } from "./_harness.mjs";
import { httpServer, json } from "../_helpers.mjs";

const CASA = "todo.casa";
const SHOP = "todo.notas_e_rotinas_do_alexa_shopping_list";
const KEY = "chave-do-inventaria";
// 2.169.0: a cor de cada cômodo, a do InventarIA (o Banheiro de um InventarIA antigo, sem ela)
const COMODOS = [
  { id: "cozinha", nome: "Cozinha", itens: 3, cor: "laranja" },
  { id: "banheiro", nome: "Banheiro", itens: 1 },
  { id: "quarto", nome: "Quarto", itens: 2, cor: "azul" },
];
const ITENS = [
  { id: "pia_1", nome: "Pia", comodo: "cozinha", zona: "Bancada" },
  { id: "geladeira_1", nome: "Geladeira", comodo: "cozinha" },
  { id: "chuveiro_1", nome: "Chuveiro", comodo: "banheiro", zona: "Box" },
  { id: "ar_1", nome: "Ar-condicionado", comodo: "quarto" },
];

let stack;
let inv;
let c;
let mode = "ok"; // ok | old (no items route) | down
before(async () => {
  inv = await httpServer((req, res) => {
    if (req.headers.authorization !== `Bearer ${KEY}`) return json(res, 401, { error: "Chave inválida" });
    if (mode === "down") return json(res, 503, { error: "InventarIA reiniciando" });
    if (req.url === "/api/integracao/comodos") return json(res, 200, { versao: "1.15.0", comodos: COMODOS });
    if (req.url === "/api/integracao/itens" && mode === "ok") return json(res, 200, { itens: ITENS });
    json(res, 404, { error: "Not found" });
  });
  stack = new Stack();
  stack.writeShare("inventario/integracao.json", { url: inv.url, chave: KEY, versao: "1.15.0" });
  await stack.start();
  c = await stack.client();
});
after(async () => {
  if (stack) await stack.stop();
  if (inv) await inv.close();
});

const rooms = () => c.call("resolvia/rooms/get");
const extract = async (body) => {
  const res = await fetch(`${stack.appUrl}/api/extract`, { method: "POST", body: JSON.stringify(body) });
  return { status: res.status, body: await res.json() };
};

describe("off (the default)", () => {
  it("says the InventarIA is there, reads nothing, refuses links", async () => {
    const r = await rooms();
    assert.deepEqual(r, { on: false, equips_on: false, bens_on: false, encontrado: true, comodos: [], itens: [], erro: null, versao: null, at: null, map: {}, emap: {} });
    assert.equal(inv.requests.length, 0, "nothing asked while off");
    await assert.rejects(c.call("resolvia/rooms/set", { entity_id: CASA, summary: "x", room: "cozinha" }), { code: "rooms_off" });
    await assert.rejects(c.call("resolvia/equips/set", { entity_id: CASA, summary: "x", equip: "pia_1" }), { code: "equips_off" });
  });
});

describe("rooms", () => {
  it("turning them on reads the rooms with the key", async () => {
    await c.call("resolvia/prefs/set_app", { prefs: { rooms_on: true } });
    const r = await waitFor(async () => {
      const x = await rooms();
      return x.comodos.length ? x : null;
    }, { what: "rooms read" });
    assert.equal(r.on, true);
    assert.deepEqual(r.comodos, COMODOS);
    assert.equal(r.versao, "1.15.0");
    assert.deepEqual(r.itens, []);
    assert.equal(inv.requests.at(-1).headers["x-app"], "ResolvIA");
    assert.ok(!inv.requests.some((q) => q.url === "/api/integracao/itens"), "no items while the equipment is off");
  });

  it("sets, renames and clears the room of a task (by its folded name)", async () => {
    let r = await c.call("resolvia/rooms/set", { entity_id: CASA, summary: "Trocar filtro do ar", room: "quarto" });
    assert.deepEqual(r.map, { [CASA]: { "trocar filtro do ar": "quarto" } });
    r = await c.call("resolvia/rooms/set", { entity_id: CASA, summary: "Trocar o filtro do Ar", room: "quarto", previous_summary: "Trocar filtro do ar" });
    assert.deepEqual(r.map, { [CASA]: { "trocar o filtro do ar": "quarto" } });
    await c.call("resolvia/rooms/set", { entity_id: CASA, summary: "Lavar a louça", room: "cozinha" });
    r = await c.call("resolvia/rooms/set", { entity_id: CASA, summary: "LAVAR A LOUCA", room: null });
    assert.deepEqual(r.map, { [CASA]: { "trocar o filtro do ar": "quarto" } });
    await assert.rejects(c.call("resolvia/rooms/set", { entity_id: CASA, summary: "x", room: "sala de estar" }), { code: "failed", message: "Não deu certo. Tente de novo." });
    await assert.rejects(c.call("resolvia/rooms/set", { entity_id: CASA, summary: "", room: "sala" }), { code: "failed", message: "Não deu certo. Tente de novo." });
  });

  it("the integration file shares the rooms and the room of each task", async () => {
    const p = await waitFor(() => stack.presence().comodos, { what: "comodos in the file" });
    assert.deepEqual(p.lista, COMODOS.map(({ id, nome, cor }) => ({ id, nome, ...(cor ? { cor } : {}) })), "2.169.0: com a cor, para a CronologIA");
    assert.deepEqual(p.tarefas, { [CASA]: { "trocar o filtro do ar": "quarto" } });
  });
});

describe("equipment", () => {
  it("turning it on also reads the items", async () => {
    await c.call("resolvia/prefs/set_app", { prefs: { equips_on: true } });
    const r = await waitFor(async () => {
      const x = await rooms();
      return x.itens.length ? x : null;
    }, { what: "items read" });
    assert.equal(r.equips_on, true);
    assert.deepEqual(r.itens, [
      { id: "pia_1", nome: "Pia", comodo: "cozinha", zona: "Bancada" },
      { id: "geladeira_1", nome: "Geladeira", comodo: "cozinha", zona: "" },
      { id: "chuveiro_1", nome: "Chuveiro", comodo: "banheiro", zona: "Box" },
      { id: "ar_1", nome: "Ar-condicionado", comodo: "quarto", zona: "" },
    ]);
  });

  it("sets and renames the equipment of a task; its room comes from it", async () => {
    let r = await c.call("resolvia/equips/set", { entity_id: CASA, summary: "Trocar o filtro do ar", equip: "ar_1" });
    assert.deepEqual(r.emap, { [CASA]: { "trocar o filtro do ar": "ar_1" } });
    r = await c.call("resolvia/equips/set", { entity_id: CASA, summary: "Limpar o filtro do ar", equip: "ar_1", previous_summary: "Trocar o filtro do ar" });
    assert.deepEqual(r.emap, { [CASA]: { "limpar o filtro do ar": "ar_1" } });
    assert.equal(r.map[CASA]["limpar o filtro do ar"], "quarto", "the room of the equipment");
    await assert.rejects(c.call("resolvia/equips/set", { entity_id: CASA, summary: "x", equip: "a b" }), { code: "failed", message: "Não deu certo. Tente de novo." });
  });

  it("several items (2.31): a list, and the rooms of all of them; [] removes the items, the room stays", async () => {
    let r = await c.call("resolvia/equips/set", { entity_id: CASA, summary: "Limpeza geral", equips: ["pia_1", "ar_1", "pia_1"] });
    assert.deepEqual(r.emap[CASA]["limpeza geral"], ["pia_1", "ar_1"]);
    assert.deepEqual(r.map[CASA]["limpeza geral"], ["cozinha", "quarto"]);
    r = await c.call("resolvia/equips/set", { entity_id: CASA, summary: "Limpeza geral", equips: ["geladeira_1"] });
    assert.equal(r.emap[CASA]["limpeza geral"], "geladeira_1", "one stays a plain id (older CronologIA reads it)");
    assert.equal(r.map[CASA]["limpeza geral"], "cozinha");
    r = await c.call("resolvia/equips/set", { entity_id: CASA, summary: "Limpeza geral", equips: [] });
    assert.equal(r.emap[CASA]["limpeza geral"], undefined);
    assert.equal(r.map[CASA]["limpeza geral"], "cozinha");
    r = await c.call("resolvia/rooms/set", { entity_id: CASA, summary: "Limpeza geral", rooms: [] });
    assert.equal(r.map[CASA]["limpeza geral"], undefined);
    await assert.rejects(c.call("resolvia/equips/set", { entity_id: CASA, summary: "x", equips: ["ok_1", "a b"] }), { code: "failed", message: "Não deu certo. Tente de novo." });
  });

  // 2.162.0 (o dono: «pode fazer o 1, 2, 3, 4, 5, 6»; o 5, gráficos que importam): Por cômodo e Por bens com a mudança em 7 dias
  it("2.162.0: the snapshot of the day has the pending ones of each room and equipment (by id); the Relatório, their names", async () => {
    await c.call("resolvia/equips/set", { entity_id: CASA, summary: "Passar pano na casa", equips: ["pia_1", "geladeira_1"] });
    await c.call("resolvia/rooms/set", { entity_id: CASA, summary: "Pagar conta de luz", rooms: ["quarto", "nao_existe"] });
    await c.call("resolvia/historico/get", {});
    const arq = path.join(stack.dirs.data, "historico_dias.json");
    const dia = await waitFor(() => {
      const d = fs.existsSync(arq) && JSON.parse(fs.readFileSync(arq, "utf8"));
      const l = d && Object.values(d.dias).at(-1).l[CASA];
      return l && l.ec && l.ec.pia_1 ? l : null;
    }, { what: "the places in historico_dias.json", timeout: 8000 });
    assert.deepEqual([dia.rc.cozinha, dia.rc.quarto, dia.rc.nao_existe, dia.ec.pia_1, dia.ec.geladeira_1], [1, 1, undefined, 1, 1], "the room of the two equipments once; a room the InventarIA does not have, out");
    const page = await (await fetch(`${stack.appUrl}/relatorio?itens=0`)).text();
    assert.match(page, /Por cômodo/);
    assert.match(page, /<b>Cozinha<\/b>/);
    // as the other tests found it
    await c.call("resolvia/equips/set", { entity_id: CASA, summary: "Passar pano na casa", equips: [] });
    for (const s of ["Passar pano na casa", "Pagar conta de luz"]) await c.call("resolvia/rooms/set", { entity_id: CASA, summary: s, rooms: [] });
  });

  it("the integration file lists the items with their room name", async () => {
    const p = await waitFor(() => stack.presence().equipamentos, { what: "equipamentos in the file" });
    assert.deepEqual(p.lista, [
      { id: "pia_1", nome: "Pia", comodo: "Cozinha" },
      { id: "geladeira_1", nome: "Geladeira", comodo: "Cozinha" },
      { id: "chuveiro_1", nome: "Chuveiro", comodo: "Banheiro" },
      { id: "ar_1", nome: "Ar-condicionado", comodo: "Quarto" },
    ]);
    assert.deepEqual(p.tarefas, { [CASA]: { "limpar o filtro do ar": "ar_1" } });
  });
});

describe("the CronologIA creates a task with a room and an equipment (resolvia_comodo)", () => {
  it("keeps both links", async () => {
    await stack.fire("resolvia_comodo", { entity_id: CASA, tarefa: "Desentupir a pia", comodo: "cozinha", equipamento: "pia_1", origem: "CronologIA" });
    const r = await waitFor(async () => {
      const x = await rooms();
      return x.map[CASA]["desentupir a pia"] ? x : null;
    }, { what: "room from the event" });
    assert.equal(r.map[CASA]["desentupir a pia"], "cozinha");
    assert.equal(r.emap[CASA]["desentupir a pia"], "pia_1");
  });

  it("several rooms come as a list (CronologIA 1.49) and are kept as a list", async () => {
    await stack.fire("resolvia_comodo", { entity_id: CASA, tarefa: "Encerar o chão", comodo: ["cozinha", "quarto"], origem: "CronologIA" });
    const r = await waitFor(async () => {
      const x = await rooms();
      return x.map[CASA]["encerar o chao"] ? x : null;
    }, { what: "rooms from the event" });
    assert.deepEqual(r.map[CASA]["encerar o chao"], ["cozinha", "quarto"]);
  });

  it("an empty room or equipment removes the link; a missing field leaves it", async () => {
    await stack.fire("resolvia_comodo", { entity_id: CASA, tarefa: "Desentupir a pia", comodo: "" });
    const r = await waitFor(async () => {
      const x = await rooms();
      return !x.map[CASA]["desentupir a pia"] ? x : null;
    }, { what: "room removed" });
    assert.equal(r.emap[CASA]["desentupir a pia"], "pia_1", "no 'equipamento' field: kept");
  });

  it("ignores events of other entities or without a task, and logs invalid ids", async () => {
    await stack.fire("resolvia_comodo", { entity_id: "light.sala", tarefa: "x", comodo: "cozinha" });
    await stack.fire("resolvia_comodo", { entity_id: CASA, comodo: "cozinha" });
    await stack.fire("resolvia_comodo", { entity_id: CASA, tarefa: "Algo", comodo: "não vale", origem: "Teste" });
    await stack.app.waitLine(/Cômodo vindo do Teste: Cômodo inválido/);
    const r = await rooms();
    assert.equal(r.map["light.sala"], undefined);
    assert.equal(r.map[CASA].algo, undefined);
  });

  it("taken over by the CronologIA (resolvia_esquecer): the room and the equipment go too", async () => {
    await stack.fire("resolvia_comodo", { entity_id: CASA, tarefa: "Limpar o ralo", comodo: "cozinha", equipamento: "pia_1", origem: "CronologIA" });
    await waitFor(async () => ((await rooms()).emap[CASA] || {})["limpar o ralo"], { what: "links of the new task" });
    await stack.fire("resolvia_esquecer", { entity_id: CASA, uids: [], tarefas: ["Limpar o ralo"], origem: "CronologIA" });
    const r = await waitFor(async () => {
      const x = await rooms();
      return !(x.map[CASA] || {})["limpar o ralo"] && !(x.emap[CASA] || {})["limpar o ralo"] ? x : null;
    }, { what: "links removed" });
    assert.equal((r.map[CASA] || {})["limpar o ralo"], undefined);
    assert.equal((r.emap[CASA] || {})["limpar o ralo"], undefined);
  });
});

describe("AI reading with lists, rooms and equipment", () => {
  it("each item comes with its list, room and equipment (as ids)", async () => {
    const { status, body } = await extract({
      text: "Desentupir a pia\nTrocar a resistência do chuveiro\nComprar leite",
      list_name: "Casa",
      lists: [
        { id: CASA, name: "Casa" },
        { id: SHOP, name: "Shopping list" },
        { id: "light.x", name: "Não é lista" },
      ],
    });
    assert.equal(status, 200);
    assert.deepEqual(body.items, ["Desentupir a pia", "Trocar a resistência do chuveiro", "Comprar leite"]);
    assert.deepEqual(body.lists, [CASA, CASA, SHOP]);
    assert.deepEqual(body.rooms, ["cozinha", null, null]);
    assert.deepEqual(body.equips, ["pia_1", "chuveiro_1", null]);
    assert.equal(body.provider, "Google AI Task");
    assert.equal(body.entity, "ai_task.google_ai_task");
  });

  it("without rooms and equipment turned on, the answer has neither", async () => {
    await c.call("resolvia/prefs/set_app", { prefs: { rooms_on: false, equips_on: false } });
    const { body } = await extract({ text: "Desentupir a pia", lists: [{ id: CASA, name: "Casa" }] });
    assert.deepEqual(body.items, ["Desentupir a pia"]);
    assert.equal("rooms" in body, false);
    assert.equal("equips" in body, false);
  });

  it("turned off, the links are hidden but kept; back on, they return", async () => {
    let r = await rooms();
    assert.deepEqual([r.map, r.emap], [{}, {}]);
    await waitFor(() => !stack.presence().comodos && !stack.presence().equipamentos, { what: "file without rooms" });
    await c.call("resolvia/prefs/set_app", { prefs: { rooms_on: true, equips_on: true } });
    r = await waitFor(async () => {
      const x = await rooms();
      return x.itens.length ? x : null;
    }, { what: "back on" });
    assert.equal(r.map[CASA]["trocar o filtro do ar"], "quarto");
    assert.equal(r.emap[CASA]["limpar o filtro do ar"], "ar_1");
  });
});

describe("InventarIA problems", () => {
  it("an InventarIA 1.14 (no items route) asks for an update, keeping what was read", async () => {
    mode = "old";
    const r = await c.call("resolvia/rooms/refresh");
    assert.equal(r.erro, "Para os equipamentos, atualize o InventarIA (1.15.0 ou mais nova).");
    assert.equal(r.itens.length, 4);
    assert.equal(r.comodos.length, 3);
  });

  it("an InventarIA that is down keeps the rooms and says why", async () => {
    mode = "down";
    const r = await c.call("resolvia/rooms/refresh");
    assert.equal(r.erro, "InventarIA reiniciando");
    assert.equal(r.encontrado, true);
    assert.equal(r.comodos.length, 3);
    await stack.app.waitLine(/InventarIA: InventarIA reiniciando/);
    mode = "ok";
    assert.equal((await c.call("resolvia/rooms/refresh")).erro, null);
  });

  it("2.79.0: Usar bens: the area Bens of the InventarIA comes while on; off (the default, 2.80.0), it and its items stay out", async () => {
    COMODOS.push({ id: "bens", nome: "Bens", itens: 1, tipo: "bens" });
    ITENS.push({ id: "carro_1", nome: "Carro", comodo: "bens" });
    try {
      let r = await c.call("resolvia/rooms/refresh");
      assert.deepEqual([r.bens_on, r.bens, r.comodos.some((x) => x.id === "bens"), r.itens.some((i) => i.id === "carro_1")], [false, true, false, false], "2.80.0: off at first");
      await c.call("resolvia/prefs/set_app", { prefs: { bens_on: true } });
      r = await c.call("resolvia/rooms/refresh");
      assert.deepEqual([r.bens_on, r.bens, r.comodos.at(-1), r.itens.some((i) => i.id === "carro_1")], [true, true, { id: "bens", nome: "Bens", itens: 1, tipo: "bens" }, true]);
      await waitFor(() => (stack.presence().comodos.lista || []).some((x) => x.id === "bens"), { what: "Bens in the file of the CronologIA" });
      await c.call("resolvia/prefs/set_app", { prefs: { bens_on: null } });
      r = await waitFor(async () => {
        const x = await rooms();
        return x.comodos.some((y) => y.id === "bens") ? null : x;
      }, { what: "the area out" });
      assert.deepEqual([r.bens_on, r.bens, r.comodos.map((x) => x.id), r.itens.map((i) => i.id)], [false, true, ["cozinha", "banheiro", "quarto"], ["pia_1", "geladeira_1", "chuveiro_1", "ar_1"]], "off: out, and the InventarIA still has it (bens)");
      await waitFor(() => !(stack.presence().comodos.lista || []).some((x) => x.id === "bens") && !(stack.presence().equipamentos.lista || []).some((x) => x.id === "carro_1"), { what: "Bens out of the file" });
      await c.call("resolvia/prefs/set_app", { prefs: { bens_on: true } });
      r = await c.call("resolvia/rooms/refresh");
      assert.deepEqual([r.bens_on, r.comodos.length, r.itens.length], [true, 4, 5], "on again");
    } finally {
      COMODOS.pop();
      ITENS.pop();
    }
    const r = await c.call("resolvia/rooms/refresh");
    assert.deepEqual([r.bens, r.comodos.length], [undefined, 3], "an InventarIA without bens: no area, nothing to turn on");
  });

  it("2.102.0: Usar bens alone (no rooms, no equipment): only the bens come, and a task can have a bem", async () => {
    COMODOS.push({ id: "bens", nome: "Bens", itens: 1, tipo: "bens" });
    ITENS.push({ id: "carro_1", nome: "Carro", comodo: "bens" });
    const antes = await c.call("resolvia/rooms/get");
    try {
      await c.call("resolvia/prefs/set_app", { prefs: { rooms_on: null, equips_on: null, bens_on: true } });
      const r = await c.call("resolvia/rooms/refresh");
      assert.deepEqual([r.on, r.equips_on, r.bens_on, r.bens, r.itens.map((i) => i.id), r.comodos.at(-1).id], [false, false, true, true, ["carro_1"], "bens"]);
      await c.call("resolvia/equips/set", { entity_id: "todo.casa", summary: "Revisar o carro", equips: ["carro_1"] });
      const depois = await c.call("resolvia/rooms/get");
      assert.deepEqual(depois.emap["todo.casa"]["revisar o carro"], "carro_1", "the bem of the task is kept");
      await c.call("resolvia/equips/set", { entity_id: "todo.casa", summary: "Revisar o carro", equips: [] });
    } finally {
      COMODOS.pop();
      ITENS.pop();
      await c.call("resolvia/prefs/set_app", { prefs: { rooms_on: antes.on ? true : null, equips_on: antes.equips_on ? true : null, bens_on: antes.bens_on ? true : null } });
      await c.call("resolvia/rooms/refresh");
    }
  });

  it("2.185.5: an item that changes rooms in the InventarIA takes its tasks along; a task without items stays", async () => {
    await c.call("resolvia/equips/set", { entity_id: CASA, summary: "Descongelar", equips: ["geladeira_1"] });
    await c.call("resolvia/equips/set", { entity_id: CASA, summary: "Limpar os dois", equips: ["geladeira_1", "chuveiro_1"] });
    await c.call("resolvia/rooms/set", { entity_id: CASA, summary: "Varrer", room: "cozinha" });
    const geladeira = ITENS.find((i) => i.id === "geladeira_1");
    geladeira.comodo = "quarto";
    try {
      const mapa = (await c.call("resolvia/rooms/refresh")).map[CASA];
      assert.deepEqual([mapa.descongelar, mapa["limpar os dois"], mapa.varrer], ["quarto", ["quarto", "banheiro"], "cozinha"]);
      await waitFor(() => stack.presence().comodos.tarefas[CASA].descongelar === "quarto", { what: "the new room in the file of the other apps" });
      // out of the rooms the InventarIA lists: the room of before stays (one with a strange id stopped the file of the other apps)
      for (const comodo of ["", "Sala 2", "sumiu"]) {
        geladeira.comodo = comodo;
        const antes = stack.presence().gravado_em;
        assert.equal((await c.call("resolvia/rooms/refresh")).map[CASA].descongelar, "quarto", comodo);
        await waitFor(() => stack.presence().gravado_em !== antes, { what: "the file of the other apps written again" });
      }
    } finally {
      geladeira.comodo = "cozinha";
      for (const summary of ["Descongelar", "Limpar os dois"]) await c.call("resolvia/equips/set", { entity_id: CASA, summary, equips: [] });
      for (const summary of ["Descongelar", "Limpar os dois", "Varrer"]) await c.call("resolvia/rooms/set", { entity_id: CASA, summary, room: null });
      await c.call("resolvia/rooms/refresh");
    }
  });

  it("the links survive a restart", async () => {
    await stack.restartApp();
    c = await stack.client();
    const r = await waitFor(async () => {
      const x = await rooms();
      return x.comodos.length ? x : null;
    }, { what: "rooms after restart" });
    assert.equal(r.map[CASA]["trocar o filtro do ar"], "quarto");
    assert.equal(r.emap[CASA]["limpar o filtro do ar"], "ar_1");
  });
});

describe("2.172.1: an edit never loses the room of a task", () => {
  it("a new name takes the room and the items along, with the option on or off; nothing kept, nothing changes", async () => {
    await c.call("resolvia/prefs/set_app", { prefs: { rooms_on: true, equips_on: true, bens_on: false } });
    await c.call("resolvia/equips/set", { entity_id: CASA, summary: "Trocar o filtro da geladeira", equips: ["geladeira_1"] });
    let r = await rooms();
    assert.equal(r.map[CASA]["trocar o filtro da geladeira"], "cozinha", "the room of the item");
    await c.call("resolvia/prefs/set_app", { prefs: { rooms_on: false, equips_on: false } });
    r = await c.call("resolvia/place/move", { entity_id: CASA, summary: "Trocar o filtro da geladeira", to_entity_id: CASA, to_summary: "Trocar o filtro" });
    assert.deepEqual([r.map, r.emap], [{}, {}], "off: the screen does not see them");
    await c.call("resolvia/prefs/set_app", { prefs: { rooms_on: true, equips_on: true } });
    r = await waitFor(async () => {
      const x = await rooms();
      return x.itens.length ? x : null;
    }, { what: "the items read again" });
    assert.equal(r.map[CASA]["trocar o filtro"], "cozinha");
    assert.equal(r.emap[CASA]["trocar o filtro"], "geladeira_1");
    assert.equal(r.map[CASA]["trocar o filtro da geladeira"], undefined);
    const antes = JSON.stringify([r.map, r.emap]);
    r = await c.call("resolvia/place/move", { entity_id: CASA, summary: "Sem nada guardado", to_entity_id: CASA, to_summary: "Outro nome" });
    assert.equal(JSON.stringify([r.map, r.emap]), antes);
    r = await c.call("resolvia/place/move", { entity_id: CASA, summary: "Trocar o filtro", to_entity_id: SHOP, to_summary: "Trocar o filtro" });
    assert.equal(r.map[SHOP]["trocar o filtro"], "cozinha", "to another list");
    assert.equal((r.map[CASA] || {})["trocar o filtro"], undefined);
    await assert.rejects(c.call("resolvia/place/move", { entity_id: SHOP, summary: "Trocar o filtro", to_entity_id: "light.sala", to_summary: "x" }), { code: "failed", message: "Não deu certo. Tente de novo." });
    await c.call("resolvia/place/move", { entity_id: SHOP, summary: "Trocar o filtro", to_entity_id: SHOP, to_summary: "TROCAR O FILTRO" });
    assert.equal((await rooms()).map[SHOP]["trocar o filtro"], "cozinha", "the same name in capitals: it stays");
  });

  it("2.185.6: ligado com o InventarIA fechado, as ligações das tarefas vão no arquivo, sem os nomes", async () => {
    mode = "down";
    await c.call("resolvia/prefs/set_app", { prefs: { equips_on: false, rooms_on: false } });
    await waitFor(() => !stack.presence().equipamentos, { what: "desligado: nada no arquivo" });
    await c.call("resolvia/prefs/set_app", { prefs: { equips_on: true, rooms_on: true } });
    const e = await waitFor(() => stack.presence().equipamentos, { what: "as ligações no arquivo" });
    assert.deepEqual(e.lista, []);
    assert.ok(Object.keys(e.tarefas).length, "as tarefas de cada item");
    mode = "ok";
    await c.call("resolvia/rooms/refresh");
    await waitFor(() => stack.presence().equipamentos.lista.length === ITENS.length, { what: "com os nomes" });
  });

  it("the last reading failed: opening a screen asks the InventarIA again, and the open screens hear of it", async () => {
    mode = "down";
    let r = await c.call("resolvia/rooms/refresh");
    assert.equal(r.erro, "InventarIA reiniciando");
    const { events } = await c.subscribe("resolvia/data/subscribe");
    mode = "ok";
    await rooms();
    await waitFor(() => events.some((e) => e.comodos), { what: "the open screens hear of it" });
    r = await rooms();
    assert.deepEqual([r.erro, r.comodos.length], [null, 3]);
  });
});
