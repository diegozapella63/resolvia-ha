// 2.166.0 (o dono: "compras e tarefas gerais desativa o Notas ali, não deve, devo conseguir também preencher"): Notas no
// ResolvIA. A list whose integration takes no notes (here the Alexa Shopping list of the fake Home Assistant: create,
// delete, update) gets notes kept by the app, by the name of the task, like the deadlines (appdue.test.mjs): the screen
// sees the notes feature on, the text never reaches Home Assistant (which refuses it), the items come with it (the done
// ones too), a rename and a move take it along, a deleted task loses it, and the tools of the CorrerIA write and read it.
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Stack, waitFor, items } from "./_harness.mjs";

const SHOP = "todo.notas_e_rotinas_do_alexa_shopping_list";
const CASA = "todo.casa";
const ROUTE = "/api/integracao/ferramentas";
const svc = (service, service_data, entity_id = SHOP) => ({ domain: "todo", service, service_data, target: { entity_id } });

let stack;
let c;
before(async () => {
  stack = await new Stack().start();
  c = await stack.client({ "x-remote-user-id": "user-ana", "x-remote-user-display-name": "Ana Souza" });
});
after(() => stack && stack.stop());

const byName = async (summary, id = SHOP) => (await items(c, id)).find((i) => i.summary === summary);
// what the app saved (it writes a moment after a change)
const saved = () => {
  try {
    return JSON.parse(fs.readFileSync(path.join(stack.dirs.data, "resolvia.json"), "utf8")).notas || {};
  } catch {
    return {};
  }
};
const savedIs = (want, what) => waitFor(() => JSON.stringify(saved()[SHOP]) === JSON.stringify(want), { what });
const conn = () => JSON.parse(fs.readFileSync(path.join(stack.dirs.share, "resolvia", "correria.json"), "utf8"));
async function tool(nome, argumentos) {
  const res = await fetch(`${stack.appUrl}${ROUTE}`, {
    method: "POST",
    headers: { authorization: `Bearer ${conn().chave}`, "x-app": "CorrerIA", "content-type": "application/json" },
    body: JSON.stringify({ nome, argumentos, pessoa: { id: "person.ana", nome: "Ana" }, cliente: "Claude" }),
  });
  const body = await res.json();
  assert.equal(res.status, 200, JSON.stringify(body));
  return body.texto;
}

describe("Notas no ResolvIA: the lists that take no notes", () => {
  it("the screen sees the notes feature on, only in those lists", async () => {
    const b = await c.call("resolvia/bootstrap");
    const shop = b.states[SHOP].attributes;
    assert.equal(shop.supported_features & 64, 64, "notes");
    assert.equal(shop.resolvia_notas, true);
    assert.equal(b.states[CASA].attributes.resolvia_notas, undefined, "a list with notes of its own: as it is");
    assert.equal(b.states[CASA].attributes.supported_features, 127);
  });

  it("a new task with notes: Home Assistant gets it without them (it refuses them), the app keeps them", async () => {
    const sub = await c.subscribe("todo/item/subscribe", { entity_id: SHOP });
    await c.call("call_service", svc("add_item", { item: "Pilhas AA", description: "  As de sempre\r\nDuas cartelas  " }));
    const it = await waitFor(() => byName("Pilhas AA"), { what: "the new item" });
    assert.equal(it.description, "As de sempre\nDuas cartelas", "the item comes with the notes of the app");
    await savedIs({ "pilhas aa": "As de sempre\nDuas cartelas" }, "saved by the app");
    await waitFor(() => (stack.presence().notas_app[SHOP] || {})["pilhas aa"] === "As de sempre\nDuas cartelas", { what: "2.185.6: no arquivo, para o Trazer do CronologIA" });
    assert.equal(stack.presence().notas_app[CASA], undefined);
    await waitFor(() => sub.events.some((e) => (e.items || []).some((i) => i.summary === "Pilhas AA" && i.description === "As de sempre\nDuas cartelas")), { what: "the screen sees them" });
  });

  it("only the notes change (no call to Home Assistant); a rename takes them along; empty clears them", async () => {
    const it = await byName("Pilhas AA");
    await c.call("call_service", svc("update_item", { item: it.uid, description: "Três cartelas" }));
    assert.equal((await byName("Pilhas AA")).description, "Três cartelas");
    await c.call("call_service", svc("update_item", { item: it.uid, rename: "Pilhas AAA" }));
    await waitFor(async () => (await byName("Pilhas AAA")) && true, { what: "renamed" });
    assert.equal((await byName("Pilhas AAA")).description, "Três cartelas");
    await savedIs({ "pilhas aaa": "Três cartelas" }, "saved with the new name");
    await c.call("call_service", svc("update_item", { item: it.uid, description: null }));
    assert.equal((await byName("Pilhas AAA")).description, undefined, "no notes");
    await waitFor(() => !saved()[SHOP], { what: "out of the file" });
    await c.call("call_service", svc("update_item", { item: it.uid, description: "Três cartelas" }));
    await savedIs({ "pilhas aaa": "Três cartelas" }, "again");
  });

  it("a task done keeps its notes (the Concluídos shows them); deleted, they go", async () => {
    const it = await byName("Pilhas AAA");
    await c.call("call_service", svc("update_item", { item: it.uid, status: "completed" }));
    await new Promise((r) => setTimeout(r, 300));
    assert.equal((await byName("Pilhas AAA")).description, "Três cartelas", "done, with its notes");
    assert.deepEqual(saved()[SHOP], { "pilhas aaa": "Três cartelas" });
    await c.call("call_service", svc("remove_item", { item: [it.uid] }));
    await waitFor(() => !saved()[SHOP], { what: "the notes go with the task" });
    // a new task with the same name doesn't come with old notes
    await c.call("call_service", svc("add_item", { item: "Pilhas AAA" }));
    assert.equal((await waitFor(() => byName("Pilhas AAA"), { what: "the new one" })).description, undefined);
  });

  it("the tools of the CorrerIA write, find and move them (to a list with notes, they go to Home Assistant)", async () => {
    await c.call("resolvia/prefs/set_app", { prefs: { correria_on: true } });
    await waitFor(() => fs.existsSync(path.join(stack.dirs.share, "resolvia", "correria.json")), { what: "correria.json" });
    assert.match(await tool("criar_tarefa", { lista: SHOP, texto: "Sabão em pó", notas: "O de coco" }), /Sabão em pó/);
    await savedIs({ "sabao em po": "O de coco" }, "saved by the app");
    assert.match(await tool("tarefas", { lista: SHOP, busca: "coco" }), /O de coco/, "found by the notes");
    await tool("editar_tarefa", { id: "Sabão em pó", lista: SHOP, notas: "O de coco, 1 kg" });
    await savedIs({ "sabao em po": "O de coco, 1 kg" }, "changed by the tool");
    await tool("editar_tarefa", { id: "Sabão em pó", lista: SHOP, mover_para: CASA });
    assert.equal((await waitFor(() => byName("Sabão em pó", CASA), { what: "moved" })).description, "O de coco, 1 kg", "in Home Assistant now");
    await waitFor(() => !saved()[SHOP], { what: "out of the app" });
    await tool("editar_tarefa", { id: "Sabão em pó", lista: CASA, mover_para: SHOP });
    assert.equal((await waitFor(() => byName("Sabão em pó"), { what: "back" })).description, "O de coco, 1 kg");
    await savedIs({ "sabao em po": "O de coco, 1 kg" }, "kept by the app again");
  });

  it("the notes survive a restart, go in the backup, go with Começar do zero and come back with the restore", async () => {
    await stack.restartApp();
    c = await stack.client({ "x-remote-user-id": "u-ana" }); // administra: apaga tudo e restaura
    assert.equal((await waitFor(() => byName("Sabão em pó"), { what: "after the restart" })).description, "O de coco, 1 kg");
    const backup = await c.call("resolvia/backups/create");
    const out = await c.call("resolvia/data/erase", { confirm: true });
    assert.equal(out.notas, 1, "Sabão em pó");
    await waitFor(async () => !(await byName("Sabão em pó")), { what: "the item gone with its notes" });
    assert.equal(saved()[SHOP], undefined);
    await c.call("resolvia/backups/restore", { name: backup.name });
    assert.equal((await waitFor(() => byName("Sabão em pó"), { what: "restored" })).description, "O de coco, 1 kg");
    await savedIs({ "sabao em po": "O de coco, 1 kg" }, "kept by the app after the restore");
  });
});
