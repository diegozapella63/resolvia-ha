// 2.175.0 (RE-F12): o id de uma lista mudou no Home Assistant (Configurações › Entidades): o nome, a cor, de quem é, os
// pontos, a repetição e o resto vão para o id novo; antes, a lista abria zerada e as que se repetem não voltavam mais.
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Stack, waitFor, items } from "./_harness.mjs";

const CASA = "todo.casa";
const NOVA = "todo.tarefas_da_casa";
const SHOP = "todo.notas_e_rotinas_do_alexa_shopping_list";
const svc = (service, service_data, entity_id = CASA) => ({ domain: "todo", service, service_data, target: { entity_id } });

let stack;
let c;
before(async () => {
  stack = await new Stack().start();
  c = await stack.client({ "x-remote-user-id": "user-ana" });
  await c.call("resolvia/prefs/set_list", { entity_id: CASA, prefs: { name: "Minha Casa", color: "menta", owner: "Ana" } });
  await c.call("resolvia/prefs/set_app", { prefs: { points_on: true, rooms_on: true, owners_on: true, list_order: [SHOP, CASA], relatorio_ordem: [CASA, "resumo"], relatorio_ocultos: [SHOP] } });
  await c.call("resolvia/points/set", { entity_id: CASA, summary: "Passar pano na casa", points: 10 });
  await c.call("resolvia/rooms/set", { entity_id: CASA, summary: "Passar pano na casa", room: "sala" });
  await c.call("resolvia/external/set", { entity_id: CASA, summary: "Passar pano na casa", value: "Beto" });
  await c.call("call_service", svc("add_item", { item: "Pilhas", due_date: "2099-01-05", description: "As de sempre" }, SHOP));
  const [task] = (await items(c, CASA)).filter((i) => i.summary === "Passar pano na casa");
  await c.call("resolvia/recurring/set", { entity_id: CASA, uid: task.uid, summary: task.summary, days: 7 });
});
after(() => stack && stack.stop());

const guardado = async () => JSON.parse(await (await fetch(`${stack.appUrl}/api/export/json`)).text());

describe("2.175.0: o id da lista mudou no Home Assistant", () => {
  it("com o app aberto: tudo vai para o id novo, na hora, e as telas ficam sabendo", async () => {
    const regras = await c.subscribe("resolvia/recurring/subscribe");
    const dados = await c.subscribe("resolvia/data/subscribe");
    const antes = await guardado();
    await stack.renameList(CASA, NOVA);
    await waitFor(async () => ((await c.call("resolvia/prefs/get")).lists[NOVA] || {}).name === "Minha Casa", { what: "o nome no id novo" });
    const depois = await guardado();
    assert.deepEqual(depois.prefs.lists, { [NOVA]: { name: "Minha Casa", color: "menta", owner: "Ana" } });
    assert.deepEqual(depois.prefs.app.list_order, [SHOP, NOVA], "na mesma ordem");
    assert.deepEqual([depois.prefs.app.relatorio_ordem, depois.prefs.app.relatorio_ocultos], [[NOVA, "resumo"], [SHOP]], "2.185.0: e no lugar dela do Relatório");
    assert.deepEqual([depois.points, depois.rooms, depois.ext], [{ [NOVA]: antes.points[CASA] }, { [NOVA]: antes.rooms[CASA] }, { [NOVA]: antes.ext[CASA] }]);
    await waitFor(() => regras.events.at(-1).rules.some((r) => r.entity_id === NOVA && r.summary === "Passar pano na casa" && r.days === 7), { what: "a repetição no id novo" });
    await waitFor(() => dados.events.length > 0, { what: "as telas leem de novo" });
    // e ela continua valendo: concluída, marca a volta
    const [task] = (await items(c, NOVA)).filter((i) => i.summary === "Passar pano na casa");
    await c.call("call_service", svc("update_item", { item: task.uid, status: "completed" }, NOVA));
    await waitFor(() => regras.events.at(-1).rules.some((r) => r.entity_id === NOVA && r.reopen_at), { what: "a volta marcada" });
    await stack.app.waitLine(/A lista todo\.casa agora é todo\.tarefas_da_casa/);
  });

  it("com o app parado: na volta, ele vê pelo registro do Home Assistant, também o prazo e as notas que guarda", async () => {
    await waitFor(() => fs.existsSync(path.join(stack.dirs.data, "resolvia.json")) && JSON.parse(fs.readFileSync(path.join(stack.dirs.data, "resolvia.json"), "utf8")).ids, { what: "os ids do registro guardados" });
    for (const x of stack.clients.splice(0)) x.close();
    if (process.platform === "win32") await new Promise((r) => setTimeout(r, 2500));
    await stack.app.stop();
    const COMPRAS = "todo.compras";
    await stack.renameList(SHOP, COMPRAS);
    await stack.startApp();
    c = await stack.client({ "x-remote-user-id": "u-ana" }); // administra: restaura
    const it1 = await waitFor(async () => { const x = (await items(c, COMPRAS)).find((i) => i.summary === "Pilhas"); return x && x.due && x; }, { what: "o prazo do app no id novo" });
    assert.deepEqual([it1.due, it1.description], ["2099-01-05", "As de sempre"]);
    const s = await guardado();
    assert.deepEqual(s.prefs.app.list_order, [COMPRAS, NOVA]);
    assert.equal(s.dues[SHOP], undefined);
    assert.equal("ids" in s, false, "o registro é desta casa: não vai no arquivo");
    // uma versão de antes da troca: volta na lista de agora, pelo mesmo registro
    // (ela sai na primeira gravação da volta; num computador lento, a lista já traz uma do meio do preparo, sem as notas)
    const temAntes = ({ name }) => { const d = JSON.parse(fs.readFileSync(path.join(stack.dirs.data, "versoes", name), "utf8")); return d.notas && d.notas[SHOP] && d.ids; };
    const velha = await waitFor(async () => (await c.call("resolvia/versions/list")).find(temAntes), { what: "uma versão com o id de antes" });
    await c.call("resolvia/versions/restore", { name: velha.name });
    const v = await guardado();
    assert.deepEqual([v.notas[COMPRAS], v.notas[SHOP], v.prefs.app.list_order], [{ pilhas: "As de sempre" }, undefined, [COMPRAS, NOVA]]);
  });

  it("uma lista apagada e outra criada não trocam os dados", async () => {
    await stack.removeList(NOVA);
    await stack.addList({ entity_id: "todo.viagem", name: "Viagem", features: 127 });
    await waitFor(async () => (await c.call("resolvia/bootstrap")).states["todo.viagem"], { what: "a lista nova" });
    await new Promise((r) => setTimeout(r, 1500));
    const p = await c.call("resolvia/prefs/get");
    assert.equal(p.lists["todo.viagem"], undefined);
    assert.equal(p.lists[NOVA].name, "Minha Casa", "o que era da apagada fica guardado");
  });
});
