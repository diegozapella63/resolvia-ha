// Integração (2.185.5): o que este app e o CronologIA mandam um ao outro com o outro fechado (lib/recados.js), no servidor de verdade
// contra o Home Assistant de mentira. O CronologIA aqui são os arquivos dele em share (o placar e recados.json) e os eventos dele.
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Stack, waitFor, items } from "./_harness.mjs";

const CASA = "todo.casa";
const SHOP = "todo.notas_e_rotinas_do_alexa_shopping_list"; // sem prazo no Home Assistant: o app guarda
const pad = (n) => String(n).padStart(2, "0");
const daqui = (n) => {
  const d = new Date();
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  return `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}`;
};
let stack;
let c;
let n = 0;
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const arq = (app) => path.join(stack.dirs.share, app, "recados.json");
const dado = (nome) => path.join(stack.dirs.data, nome);
const ler = (f) => JSON.parse(fs.readFileSync(f, "utf8"));
/** O CronologIA guarda um recado (há `min` minutos) e devolve os dados do evento dele. */
function agendaGuarda(evento, dados, min = 0) {
  const { recados = [] } = fs.existsSync(arq("cronologia")) ? ler(arq("cronologia")) : {};
  const id = `${Date.now().toString(36)}-${String(++n).padStart(8, "0")}`;
  stack.writeShare("cronologia/recados.json", { app: "cronologia", recados: [...recados, { id, em: Date.now() - min * 60000, evento, dados }] });
  return { ...dados, recado: id };
}
/** Fecha o ResolvIA, faz mudar() e o abre de novo. Esta versão já estava aqui há uma hora (o teste acabou de instalar). */
async function reabrir(mudar = null) {
  await stack.restartApp(async () => {
    fs.writeFileSync(dado("recados.json"), JSON.stringify({ ...ler(dado("recados.json")), desde: Date.now() - 3600000 }));
    if (mudar) await mudar();
  });
  c = await stack.client({ "x-remote-user-id": "user-ana" });
}
const tarefa = async (lista, summary) => (await items(c, lista)).find((i) => i.summary === summary);
const pontos = async () => (await c.call("resolvia/points/get")).points[CASA] || {};
const repeticoes = async () => {
  const { events } = await c.subscribe("resolvia/recurring/subscribe");
  return (await waitFor(() => events[0], { what: "as repetições" })).rules.map((r) => r.summary);
};
const servico = (service, service_data, entity_id) => c.call("call_service", { domain: "todo", service, service_data, target: { entity_id } });

before(async () => {
  stack = new Stack();
  stack.writeShare("cronologia/integracao.json", {
    app: "CronologIA",
    versao: "1.232.4",
    recados: true,
    // fechado há 20 horas: com os recados, os pontos esperam por ele
    gravado_em: new Date(Date.now() - 20 * 3600000).toISOString(),
    placar: { ativo: true, periodo: "semana", participantes: ["Ana", "Beto"], usuarios: { "user-ana": "Ana" } },
    espelho: { [CASA]: { "cr-1": { pontos: 7, tipo: "rotina" } } },
  });
  await stack.start();
  c = await stack.client({ "x-remote-user-id": "user-ana" });
  await c.call("resolvia/prefs/set_app", { prefs: { points_on: true, repeat_on: true, rooms_on: true } });
  for (const [summary, points] of [["Passar pano na casa", 10], ["Trocar filtro do ar", 5]]) await c.call("resolvia/points/set", { entity_id: CASA, summary, points });
});
after(() => stack && stack.stop());

describe("os pontos com o CronologIA fechado", () => {
  it("esperam em share/resolvia/recados.json, e o evento leva o id do recado, para ele não contar duas vezes", async () => {
    const { key } = await c.call("resolvia/points/done", { entity_id: CASA, uid: "u9", summary: "Passar pano na casa", done: true });
    await c.call("resolvia/points/done", { entity_id: CASA, uid: "cr-1", summary: "Lavar a louça", done: true });
    await c.call("resolvia/points/reassign", { key: `espelho|${CASA}|cr-1`, quem: "Beto" });
    await c.call("resolvia/points/done", { entity_id: CASA, uid: "u9", summary: "Passar pano na casa", done: false });
    const { app, recados } = ler(arq("resolvia"));
    assert.equal(app, "resolvia");
    assert.deepEqual(recados.map((r) => [r.evento, r.dados.acao, r.dados.chave, r.dados.quem]), [
      ["cronologia_pontos", "somar", key, "Ana"],
      ["cronologia_pontos", "somar", `espelho|${CASA}|cr-1`, "Ana"],
      ["cronologia_pontos", "trocar", `espelho|${CASA}|cr-1`, "Beto"],
      ["cronologia_pontos", "desfazer", key, undefined],
    ]);
    const eventos = await waitFor(async () => ((await stack.firedEvents("cronologia_pontos")).length === 4 ? stack.firedEvents("cronologia_pontos") : null), { what: "os 4 eventos" });
    assert.deepEqual(eventos.map((e) => e.data), recados.map((r) => ({ ...r.dados, recado: r.id })));
  });
});

describe("a volta de uma tarefa já feita", () => {
  it("o dia vai no integracao.json (volta), para a rotina que o CronologIA cria no lugar dela", async () => {
    const [pano, conta] = await Promise.all(["Passar pano na casa", "Pagar conta de luz"].map((s) => tarefa(CASA, s)));
    await c.call("resolvia/recurring/set", { entity_id: CASA, uid: pano.uid, summary: pano.summary, days: 7 });
    await c.call("resolvia/recurring/set", { entity_id: CASA, uid: conta.uid, summary: conta.summary, tipo: "mes", dia: 5 });
    assert.equal(stack.presence().volta[CASA], undefined, "por fazer: o prazo dela diz");
    for (const t of [pano, conta]) await servico("update_item", { item: t.uid, status: "completed" }, CASA);
    const volta = await waitFor(() => Object.keys(stack.presence().volta[CASA] || {}).length === 2 && stack.presence().volta[CASA], { what: "a volta das duas" });
    assert.equal(volta[pano.uid], daqui(7));
    const regra = await waitFor(() => Object.values(ler(dado("resolvia.json")).rules || {}).find((r) => r.uid === conta.uid && r.next_due), { what: "a repetição gravada" });
    assert.deepEqual([volta[conta.uid], volta[conta.uid].slice(8)], [regra.next_due, "05"]);
    await servico("update_item", { item: conta.uid, status: "needs_action" }, CASA);
    await waitFor(() => !(conta.uid in stack.presence().volta[CASA]), { what: "reaberta: sai" });
  });
});

describe("o que o CronologIA mandou com o ResolvIA fechado", () => {
  let pano;
  it("vale quando ele abre: o prazo, o cômodo e o fim da repetição de uma tarefa levada, que não nasce de novo", async () => {
    pano = await tarefa(CASA, "Passar pano na casa");
    const filtro = await tarefa(CASA, "Trocar filtro do ar");
    await reabrir(async () => {
      // Adicionar › Tarefa na agenda
      await stack.servico("add_item", { item: "Comprar ração" }, SHOP);
      agendaGuarda("resolvia_comodo", { entity_id: SHOP, tarefa: "Comprar ração", comodo: "sala", prazo: "2027-01-08", origem: "CronologIA" }, 6);
      agendaGuarda("resolvia_comodo", { entity_id: SHOP, tarefa: "Comprar ração", prazo: "2027-01-09", origem: "CronologIA" }, 5);
      // a que já saiu da lista: nada; a já feita: só o cômodo
      agendaGuarda("resolvia_comodo", { entity_id: SHOP, tarefa: "Buscar a encomenda", comodo: "sala", prazo: "2027-01-10", origem: "CronologIA" }, 12);
      agendaGuarda("resolvia_comodo", { entity_id: SHOP, tarefa: "Arroz", comodo: "cozinha", prazo: "2027-01-11", origem: "CronologIA" }, 5);
      // Trazer do ResolvIA: a já feita que se repete e uma com o nome de outra, criada depois
      await stack.servico("remove_item", { item: [pano.uid, filtro.uid] }, CASA);
      await stack.servico("add_item", { item: "Trocar filtro do ar" }, CASA);
      agendaGuarda("resolvia_esquecer", { entity_id: CASA, uids: [pano.uid, filtro.uid], tarefas: [pano.summary, filtro.summary], origem: "CronologIA" }, 4);
      // e o dia de ela voltar chegou
      const tudo = ler(dado("resolvia.json"));
      for (const r of Object.values(tudo.rules)) if (r.uid === pano.uid) r.reopen_at = Date.now() - 1000;
      fs.writeFileSync(dado("resolvia.json"), JSON.stringify(tudo));
    });
    await stack.app.waitLine(/Levadas para o CronologIA: 1 tarefas de todo\.casa$/); // a do nome repetido fica com o que é dela
    assert.equal((await waitFor(async () => (await tarefa(SHOP, "Comprar ração")).due && tarefa(SHOP, "Comprar ração"), { what: "o prazo" })).due, "2027-01-09");
    assert.deepEqual([Object.keys(stack.presence().prazos_app[SHOP]), (await tarefa(SHOP, "Arroz")).due], [["comprar racao"], undefined]);
    assert.deepEqual((await c.call("resolvia/rooms/get")).map[SHOP], { "comprar racao": "sala", arroz: "cozinha" });
    assert.deepEqual(await pontos(), { "trocar filtro do ar": 5 });
    assert.deepEqual(await repeticoes(), ["Pagar conta de luz"]);
    assert.equal(stack.app.count(/De volta: /), 0);
    assert.equal(await tarefa(CASA, "Passar pano na casa"), undefined);
  });

  it("uma vez só: nem pelo evento que chega depois, nem ao reabrir; o que a pessoa mudou fica", async () => {
    const racao = await tarefa(SHOP, "Comprar ração");
    await servico("update_item", { item: racao.uid, due_date: "2027-02-01" }, SHOP);
    await servico("add_item", { item: "Passar pano na casa" }, CASA);
    await c.call("resolvia/points/set", { entity_id: CASA, summary: "Passar pano na casa", points: 20 });
    const { recados } = ler(arq("cronologia"));
    for (const r of recados) await stack.fire(r.evento, { ...r.dados, recado: r.id });
    await reabrir();
    await espera(1500);
    assert.equal((await tarefa(SHOP, "Comprar ração")).due, "2027-02-01");
    assert.deepEqual(await pontos(), { "trocar filtro do ar": 5, "passar pano na casa": 20 });
    assert.equal(stack.app.count(/Levadas para/), 0);
  });

  it("com os dois abertos vale na hora: o de agora, com o recado, e o de um CronologIA de antes (ou do InventarIA), sem", async () => {
    const manda = (prazo, com) => stack.fire("resolvia_comodo", (com ? (d) => agendaGuarda("resolvia_comodo", d) : (d) => d)({ entity_id: SHOP, tarefa: "Leite", prazo, origem: "CronologIA" }));
    for (const [prazo, com] of [["2027-03-01", true], ["2027-03-02", false]]) {
      await manda(prazo, com);
      await waitFor(async () => (await tarefa(SHOP, "Leite")).due === prazo, { what: `o prazo ${prazo}` });
      // (o recado já conta como feito: se a luz cair agora, o prazo dele está gravado)
      assert.equal(ler(dado("resolvia.json")).dues[SHOP].leite, prazo);
    }
  });

  it("várias criadas em seguida: o recado da próxima, já no arquivo, espera a tarefa aparecer na lista, e nenhum prazo se perde", async () => {
    // (a lista avisa da primeira com os três recados já escritos; o segundo Arroz tem o nome de um já feito)
    const novas = [["Fubá", "2027-06-01"], ["Aveia", "2027-06-02"], ["Arroz", "2027-06-03"]];
    const eventos = novas.map(([tarefa, prazo]) => agendaGuarda("resolvia_comodo", { entity_id: SHOP, tarefa, comodo: "cozinha", prazo, origem: "CronologIA" }));
    for (const [i, [item, prazo]] of novas.entries()) {
      await stack.servico("add_item", { item }, SHOP);
      await stack.fire("resolvia_comodo", eventos[i]);
      const dela = async () => (await items(c, SHOP)).find((x) => x.summary === item && x.status === "needs_action") || {};
      await waitFor(async () => (await dela()).due === prazo, { what: `o prazo de ${item}` });
    }
    assert.equal((await c.call("resolvia/rooms/get")).map[SHOP].aveia, "cozinha");
  });

  it("espera a lista chegar: a que está vazia pode ser um soluço do Home Assistant", async () => {
    await stack.addList({ entity_id: "todo.feira", name: "Feira", features: 7, items: [] });
    await waitFor(async () => (await c.call("resolvia/bootstrap")).states["todo.feira"], { what: "a lista nova" });
    await stack.fire("resolvia_comodo", agendaGuarda("resolvia_comodo", { entity_id: "todo.feira", tarefa: "Banana", prazo: "2027-04-01", origem: "CronologIA" }, 3));
    await espera(300);
    assert.equal(stack.presence().prazos_app["todo.feira"], undefined);
    await stack.servico("add_item", { item: "Banana" }, "todo.feira");
    await waitFor(async () => ((await tarefa("todo.feira", "Banana")) || {}).due === "2027-04-01", { what: "o prazo da Banana" });
  });

  it("o Começar do zero tira o que esperava, nos dois sentidos", async () => {
    await c.call("resolvia/points/done", { entity_id: CASA, uid: "cr-1", summary: "Lavar a louça", done: true });
    assert.ok(ler(arq("resolvia")).recados.length > 0);
    // para uma lista que o Home Assistant só mostra depois
    agendaGuarda("resolvia_comodo", { entity_id: "todo.jardim", tarefa: "Regar", prazo: "2027-05-01", origem: "CronologIA" }, 2);
    await (await stack.client({ "x-remote-user-id": "u-ana" })).call("resolvia/data/erase");
    assert.deepEqual(ler(arq("resolvia")).recados, []);
    await stack.addList({ entity_id: "todo.jardim", name: "Jardim", features: 7, items: ["Regar"] });
    await waitFor(async () => (await c.call("resolvia/bootstrap")).states["todo.jardim"], { what: "a lista do jardim" });
    await stack.fire("resolvia_comodo", { entity_id: SHOP, tarefa: "Leite", prazo: "2027-03-03" }); // faz o app olhar os recados
    await espera(500);
    assert.equal((await tarefa("todo.jardim", "Regar")).due, undefined);
  });
});
