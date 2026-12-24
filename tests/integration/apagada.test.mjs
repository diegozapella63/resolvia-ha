// 2.175.0 (RE-F08): o que o app guarda pelo nome da tarefa (pontos, cômodo, equipamento, quem faz, fotos) sai quando ela é
// apagada pelo app e não sobra outra com esse nome: a nova nascia com a foto e o «Loja X» da velha. Concluir e limpar os
// Concluídos não tiram nada, e a que se repete continua com o que é dela.
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Stack, waitFor, items } from "./_harness.mjs";

const CASA = "todo.casa";
const svc = (service, service_data, entity_id = CASA) => ({ domain: "todo", service, service_data, target: { entity_id } });
const JPG = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(300, 9), Buffer.from([0xff, 0xd9])]);
const pausa = (ms) => new Promise((r) => setTimeout(r, ms));

/** O que o app guarda de uma tarefa (a chave é o nome dela, sem acento). */
async function guardado(c, id, key) {
  const [pts, rooms, ext, fotos] = await Promise.all([c.call("resolvia/points/get"), c.call("resolvia/rooms/get"), c.call("resolvia/external/get"), c.call("resolvia/photos/get")]);
  const de = (m) => ((m || {})[id] || {})[key];
  return { pontos: de(pts.points), comodo: de(rooms.map), equipamento: de(rooms.emap), quem: de(ext.ext), fotos: de(fotos.photos) };
}
const NADA = { pontos: undefined, comodo: undefined, equipamento: undefined, quem: undefined, fotos: undefined };

describe("2.175.0: a tarefa apagada leva o que era dela", () => {
  let stack;
  let c;
  const foto = async (nome = "") => (await (await fetch(`${stack.appUrl}/api/photo`, { method: "POST", body: JPG, headers: { "content-type": "image/jpeg", ...(nome ? { "x-nome": encodeURIComponent(nome) } : {}) } })).json()).file;
  const acha = async (summary, id = CASA) => (await items(c, id)).filter((i) => i.summary === summary);
  /** Uma tarefa nova com tudo o que o app guarda. */
  const nova = async (summary, id = CASA) => {
    await c.call("call_service", svc("add_item", { item: summary }, id));
    const file = await foto("recibo.jpg");
    await c.call("resolvia/points/set", { entity_id: id, summary, points: 5 });
    await c.call("resolvia/rooms/set", { entity_id: id, summary, room: "sala" });
    await c.call("resolvia/equips/set", { entity_id: id, summary, equip: "tv_1" });
    await c.call("resolvia/external/set", { entity_id: id, summary, value: "Loja X" });
    await c.call("resolvia/photos/set", { entity_id: id, summary, photos: [file] });
    return { file, uid: (await acha(summary, id))[0].uid };
  };
  const TUDO = (file) => ({ pontos: 5, comodo: "sala", equipamento: "tv_1", quem: "Loja X", fotos: [file] });

  before(async () => {
    stack = await new Stack().start();
    c = await stack.client({ "x-remote-user-id": "user-ana", "x-remote-user-display-name": "Ana Souza" });
    await c.call("resolvia/prefs/set_app", { prefs: { points_on: true, rooms_on: true, equips_on: true, correria_on: true } });
  });
  after(() => stack && stack.stop());

  it("apagada: nada dela fica para a próxima com o mesmo nome, e as telas abertas ficam sabendo", async () => {
    const { file, uid } = await nova("Comprar presente");
    assert.deepEqual(await guardado(c, CASA, "comprar presente"), TUDO(file));
    const dados = await c.subscribe("resolvia/data/subscribe");
    await c.call("call_service", svc("remove_item", { item: [uid] }));
    await waitFor(async () => (await guardado(c, CASA, "comprar presente")).fotos === undefined, { what: "o que era dela sai" });
    assert.deepEqual(await guardado(c, CASA, "comprar presente"), NADA);
    await waitFor(() => dados.events.length > 0, { what: "as telas leem de novo" });
    await c.call("call_service", svc("add_item", { item: "Comprar presente" }));
    assert.deepEqual(await guardado(c, CASA, "comprar presente"), NADA, "a nova nasce sem nada");
    // o arquivo fica para o Desfazer e para uma versão anterior (a limpeza do começo o leva depois), com o nome que tinha
    assert.ok(fs.existsSync(path.join(stack.dirs.data, "fotos", file)));
    const volta = await c.call("resolvia/photos/set", { entity_id: CASA, summary: "Comprar presente", photos: [file] });
    assert.equal(volta.info[file].nome, "recibo.jpg");
    await c.call("call_service", svc("remove_item", { item: [(await acha("Comprar presente"))[0].uid] }));
  });

  it("com outra de mesmo nome na lista, tudo fica com ela; a última leva", async () => {
    const { file, uid } = await nova("Ligar para a mãe");
    await c.call("call_service", svc("add_item", { item: "Ligar para a Mãe" }));
    await c.call("call_service", svc("remove_item", { item: [uid] }));
    await waitFor(async () => (await acha("Ligar para a mãe")).length === 0, { what: "a primeira some" });
    await pausa(200);
    assert.deepEqual(await guardado(c, CASA, "ligar para a mae"), TUDO(file));
    await c.call("call_service", svc("remove_item", { item: [(await acha("Ligar para a Mãe"))[0].uid] }));
    await waitFor(async () => (await guardado(c, CASA, "ligar para a mae")).pontos === undefined, { what: "a última leva tudo" });
  });

  it("concluir e limpar os Concluídos não tiram nada: a que se escreve de novo toda semana continua valendo os pontos", async () => {
    const { file, uid } = await nova("Lavar a louça");
    await c.call("call_service", svc("update_item", { item: uid, status: "completed" }));
    await c.call("call_service", svc("remove_completed_items", {}));
    await waitFor(async () => (await acha("Lavar a louça")).length === 0, { what: "a lista limpa" });
    await pausa(200);
    assert.deepEqual(await guardado(c, CASA, "lavar a louca"), TUDO(file));
  });

  it("concluída e que se repete, apagada na tela: sai com a repetição", async () => {
    const { file, uid } = await nova("Regar as plantas");
    await c.call("resolvia/recurring/set", { entity_id: CASA, uid, summary: "Regar as plantas", days: 3 });
    await c.call("call_service", svc("update_item", { item: uid, status: "completed" }));
    await stack.app.waitLine(/"Regar as plantas" concluído, volta em/);
    await c.call("call_service", svc("remove_item", { item: [uid] }));
    await waitFor(async () => (await acha("Regar as plantas")).length === 0, { what: "fora da lista" });
    await pausa(200);
    assert.deepEqual(await guardado(c, CASA, "regar as plantas"), TUDO(file), "com a repetição, ela ainda volta");
    await c.call("resolvia/recurring/set", { entity_id: CASA, uid, summary: "Regar as plantas", days: null });
    await waitFor(async () => (await guardado(c, CASA, "regar as plantas")).pontos === undefined, { what: "sem a repetição, sai tudo" });
  });

  it("a lista que não deixa apagar: nada sai, nem quando a tarefa some por outro caminho", async () => {
    const FIXA = "todo.sem_apagar";
    await stack.addList({ entity_id: FIXA, name: "Sem apagar", features: 5 });
    const { file, uid } = await nova("Trocar a vela", FIXA);
    await assert.rejects(c.call("call_service", svc("remove_item", { item: [uid] }, FIXA)));
    await stack.addList({ entity_id: FIXA, name: "Sem apagar", features: 5, items: ["Outra"] }); // a tarefa some do lado de lá
    await waitFor(async () => (await acha("Outra", FIXA)).length === 1, { what: "a lista mudou" });
    await pausa(200);
    assert.deepEqual(await guardado(c, FIXA, "trocar a vela"), TUDO(file));
  });

  it("a ferramenta do CorrerIA que apaga e a que move: a apagada não deixa nada, a movida leva tudo", async () => {
    const conn = () => JSON.parse(fs.readFileSync(path.join(stack.dirs.share, "resolvia", "correria.json"), "utf8"));
    await waitFor(() => conn().chave, { what: "correria.json" });
    const tool = async (nome, argumentos) => {
      const res = await fetch(`${stack.appUrl}/api/integracao/ferramentas`, { method: "POST", headers: { authorization: `Bearer ${conn().chave}`, "x-app": "CorrerIA", "content-type": "application/json" }, body: JSON.stringify({ nome, argumentos, pessoa: { id: "person.ana", nome: "Ana" }, cliente: "Claude" }) });
      const body = await res.json();
      assert.equal(res.status, 200, JSON.stringify(body));
      return body.texto;
    };
    const SHOP = "todo.notas_e_rotinas_do_alexa_to_do_list";
    const { file } = await nova("Consertar a porta");
    await tool("editar_tarefa", { id: "Consertar a porta", lista: CASA, mover_para: SHOP });
    await pausa(200);
    assert.deepEqual(await guardado(c, SHOP, "consertar a porta"), TUDO(file), "movida: vai tudo");
    assert.deepEqual(await guardado(c, CASA, "consertar a porta"), NADA);
    assert.match(await tool("apagar_tarefa", { id: "Consertar a porta", lista: SHOP }), /^Apagada: /);
    await waitFor(async () => (await guardado(c, SHOP, "consertar a porta")).fotos === undefined, { what: "apagada pela ferramenta" });
    assert.deepEqual(await guardado(c, SHOP, "consertar a porta"), NADA);
  });

  it("levadas para o CronologIA (resolvia_esquecer): as fotos também saem", async () => {
    await nova("Trocar o filtro");
    await stack.fire("resolvia_esquecer", { entity_id: CASA, tarefas: ["Trocar o filtro"], uids: [], origem: "CronologIA" });
    await waitFor(async () => (await guardado(c, CASA, "trocar o filtro")).pontos === undefined, { what: "esquecida" });
    assert.deepEqual(await guardado(c, CASA, "trocar o filtro"), NADA);
  });

  it("a foto da apagada espera 30 dias no disco, também a tirada há meses: uma versão anterior pode querer ela de volta", async () => {
    const { file, uid } = await nova("Pagar o encanador");
    const full = path.join(stack.dirs.data, "fotos", file);
    const velha = new Date(Date.now() - 90 * 86400000);
    fs.utimesSync(full, velha, velha);
    await c.call("call_service", svc("remove_item", { item: [uid] }));
    await waitFor(async () => (await guardado(c, CASA, "pagar o encanador")).fotos === undefined, { what: "a foto sai da tarefa" });
    await stack.restartApp();
    c = await stack.client({ "x-remote-user-id": "user-ana", "x-remote-user-display-name": "Ana Souza" });
    assert.ok(fs.existsSync(full), "o arquivo continua lá depois de reiniciar");
  });
});

describe("2.175.0: a que volta sozinha numa lista que não edita continua com o que é dela", () => {
  let stack;
  before(async () => {
    stack = await new Stack({ appEnv: { RESOLVIA_DAY_MS: "250" } }).start();
  });
  after(() => stack && stack.stop());

  it("a volta apaga a feita e cria outra com o mesmo nome: os pontos ficam", async () => {
    const LISTA = "todo.sem_editar";
    await stack.addList({ entity_id: LISTA, name: "Sem editar", features: 3, items: ["Dar o remédio"] });
    const c = await stack.client();
    await waitFor(async () => (await items(c, LISTA)).length === 1, { what: "a lista nova" });
    const [it0] = await items(c, LISTA);
    await c.call("resolvia/points/set", { entity_id: LISTA, summary: "Dar o remédio", points: 7 });
    await c.call("resolvia/recurring/set", { entity_id: LISTA, uid: it0.uid, summary: "Dar o remédio", days: 1 });
    await fetch(`${stack.haUrl}/dev/item`, { method: "POST", body: JSON.stringify({ entity_id: LISTA, uid: it0.uid, status: "completed" }) });
    await stack.app.waitLine(/De volta: "Dar o remédio"/);
    const [it1] = await waitFor(async () => { const x = await items(c, LISTA); return x.length === 1 && x[0].uid !== it0.uid && x; }, { what: "a nova" });
    assert.equal(it1.status, "needs_action");
    await pausa(200);
    assert.equal((await c.call("resolvia/points/get")).points[LISTA]["dar o remedio"], 7);
  });
});
