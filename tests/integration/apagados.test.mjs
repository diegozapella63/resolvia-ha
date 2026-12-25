// 2.183.0 (as ideias RE-R43 e RE-R44): o item apagado pelo app fica 30 dias nos Apagados, com o que era dele, e sai de lá
// quando volta; mudar de lista não apaga nada; a chave Criar backup sozinho cria o primeiro na hora.
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Stack, waitFor, items } from "./_harness.mjs";

const CASA = "todo.casa";
const svc = (service, service_data, entity_id = CASA) => ({ domain: "todo", service, service_data, target: { entity_id } });

describe("2.183.0: os Apagados e o backup sozinho", () => {
  let stack;
  let c;
  const acha = async (summary, id = CASA) => (await items(c, id)).find((i) => i.summary === summary);
  const apagados = async () => (await c.call("resolvia/apagados/list")).map((x) => x.item.summary);
  const nova = async (summary, extra = {}) => {
    await c.call("call_service", svc("add_item", { item: summary, ...extra }));
    return (await acha(summary)).uid;
  };

  before(async () => {
    stack = await new Stack().start();
    c = await stack.client({ "x-remote-user-id": "u-ana", "x-remote-user-display-name": "Ana" });
    await c.call("resolvia/prefs/set_app", { prefs: { points_on: true, rooms_on: true, equips_on: true, repeat_on: true } });
  });
  after(() => stack && stack.stop());

  it("apagado: guarda o prazo, os pontos, o cômodo, o equipamento, quem faz e a repetição; de volta, sai", async () => {
    const uid = await nova("Trocar o filtro", { due_date: "2027-01-10" });
    const de = { entity_id: CASA, summary: "Trocar o filtro" };
    await c.call("resolvia/points/set", { ...de, points: 5 });
    await c.call("resolvia/rooms/set", { ...de, room: "sala" });
    await c.call("resolvia/equips/set", { ...de, equip: "tv_1" });
    await c.call("resolvia/external/set", { ...de, value: "Loja X" });
    await c.call("resolvia/recurring/set", { ...de, uid, tipo: "meses", cada: 6, dia: 10, desde: "2027-01" });
    await c.call("call_service", svc("remove_item", { item: [uid] }));
    const [x] = await c.call("resolvia/apagados/list");
    assert.deepEqual([x.lista, x.nome, x.item.summary, x.item.due], [CASA, "Casa", "Trocar o filtro", "2027-01-10"]);
    assert.deepEqual([x.tinha.points, x.tinha.rooms, x.tinha.equips, x.tinha.ext], [5, ["sala"], ["tv_1"], "Loja X"]);
    assert.deepEqual([x.tinha.regra.tipo, x.tinha.regra.cada, x.tinha.regra.dia, x.tinha.regra.desde], ["meses", 6, 10, "2027-01"]);
    assert.equal(fs.existsSync(path.join(stack.dirs.data, "apagados.json")), true);
    await nova("Trocar o filtro");
    assert.deepEqual(await apagados(), []);
  });

  it("só mudou de lista: nada nos Apagados; a que não estava na lista também não", async () => {
    const uid = await nova("Levar o casaco");
    await c.call("call_service", { ...svc("remove_item", { item: [uid] }), fica: true });
    await waitFor(async () => !(await acha("Levar o casaco")), { what: "saiu da lista" });
    assert.deepEqual(await apagados(), []);
  });

  it("um pedido recusado pelo Home Assistant não guarda nada", async () => {
    await stack.addList({ entity_id: "todo.fixa", name: "Sem apagar", features: 5, items: ["Regar a horta"] });
    const { uid } = await waitFor(() => acha("Regar a horta", "todo.fixa").catch(() => null), { what: "a lista nova" });
    await assert.rejects(c.call("call_service", svc("remove_item", { item: [uid] }, "todo.fixa")));
    assert.deepEqual(await apagados(), []);
  });

  it("Criar backup sozinho: ligada, o primeiro sai na hora; ligada de novo na mesma semana, não repete", async () => {
    const pasta = path.join(stack.dirs.share, "resolvia");
    const zips = () => (fs.existsSync(pasta) ? fs.readdirSync(pasta).filter((f) => f.endsWith(".zip")) : []);
    assert.equal(zips().length, 0);
    await c.call("resolvia/prefs/set_app", { prefs: { backup_auto: true } });
    await waitFor(() => zips().length === 1, { what: "o primeiro backup" });
    await c.call("resolvia/prefs/set_app", { prefs: { backup_auto: null } });
    await c.call("resolvia/prefs/set_app", { prefs: { backup_auto: true } });
    await new Promise((r) => setTimeout(r, 400));
    assert.equal(zips().length, 1);
  });

  it("Começar do zero esvazia os Apagados", async () => {
    const uid = await nova("Lavar o carro");
    await c.call("call_service", svc("remove_item", { item: [uid] }));
    assert.deepEqual(await apagados(), ["Lavar o carro"]);
    await c.call("resolvia/data/erase");
    assert.deepEqual(await apagados(), []);
  });
});
