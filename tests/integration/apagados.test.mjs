// 2.183.0 (as ideias RE-R43 e RE-R44): o item apagado pelo app fica 30 dias nos Apagados, com o que era dele, e sai de lá
// quando volta; mudar de lista não apaga nada; o Criar backup sozinho, ligado de início (2.185.0), cria um por semana.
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

  it("Começar do zero esvazia os Apagados", async () => {
    const uid = await nova("Lavar o carro");
    await c.call("call_service", svc("remove_item", { item: [uid] }));
    assert.deepEqual(await apagados(), ["Lavar o carro"]);
    await c.call("resolvia/data/erase");
    assert.deepEqual(await apagados(), []);
  });
});

describe("2.185.0: Criar backup sozinho, ligado de início", () => {
  const zips = (s) => {
    const pasta = path.join(s.dirs.share, "resolvia");
    return fs.existsSync(pasta) ? fs.readdirSync(pasta).filter((f) => f.endsWith(".zip")) : [];
  };
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  const poe = (c, backup_auto) => c.call("resolvia/prefs/set_app", { prefs: { backup_auto } });

  it("sem ninguém mexer, sai um, e só um na semana; desligado, nenhum; ligado de novo, na hora", async () => {
    const s = await new Stack({ appEnv: { RESOLVIA_BACKUP_MS: "150" } }).start(); // olha a cada 150 ms, e não de hora em hora
    try {
      await waitFor(() => zips(s).length === 1, { what: "o backup da semana" });
      await espera(600);
      assert.equal(zips(s).length, 1);
      const c = await s.client();
      assert.equal("backup_auto" in (await c.call("resolvia/prefs/get")).app, false, "nada guardado: é como ele começa");
      assert.equal((await poe(c, false)).app.backup_auto, false);
      fs.rmSync(path.join(s.dirs.share, "resolvia", zips(s)[0]));
      await espera(600);
      assert.equal(zips(s).length, 0);
      assert.equal("backup_auto" in (await poe(c, null)).app, false);
      await waitFor(() => zips(s).length === 1, { what: "o backup, ao ligar" });
    } finally {
      await s.stop();
    }
  });

  it("com menos de 2 GB livres na pasta share, espera e diz por quê; o Criar backup do botão vale", async () => {
    const s = await new Stack({ appEnv: { RESOLVIA_BACKUP_MS: "150", RESOLVIA_LIVRE: "1.9e9" } }).start();
    try {
      const aviso = /WARN.* Backup sozinho: há menos de 2 GB livres na pasta share/;
      await s.app.waitLine(aviso);
      await waitFor(() => s.app.count(aviso) > 2, { what: "olhar de novo, para quando houver espaço" });
      const c = await s.client();
      const lista = await c.call("resolvia/backups/list");
      assert.deepEqual([lista.available, lista.sem_espaco, lista.backups, zips(s)], [true, true, [], []]);
      await c.call("resolvia/backups/create");
      assert.equal(zips(s).length, 1);
    } finally {
      await s.stop();
    }
  });

  it("com a casa vazia, nenhum; com o primeiro item, sim", async () => {
    const s = await new Stack().start();
    try {
      const c = await s.client();
      for (const id of [CASA, "todo.notas_e_rotinas_do_alexa_shopping_list", "todo.notas_e_rotinas_do_alexa_to_do_list", "todo.analise_dos_dispositivos_problem_list"]) {
        const uids = (await items(c, id)).map((i) => i.uid);
        if (uids.length) await c.call("call_service", svc("remove_item", { item: uids }, id));
      }
      await poe(c, null);
      await espera(500);
      assert.deepEqual(zips(s), []);
      await c.call("call_service", svc("add_item", { item: "Comprar pão" }));
      await poe(c, null);
      await waitFor(() => zips(s).length === 1, { what: "o primeiro backup" });
    } finally {
      await s.stop();
    }
  });
});
