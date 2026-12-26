// 2.159.0 (o dono: «gráficos que realmente importam, que tragam coisas boas ou ruins»): the history of the lists (the
// snapshot of each day, each completion and who did it) through the real server and the fake Home Assistant: the
// trend charts (resolvia/historico/get), the Relatório and the indicadores tool of the CorrerIA.
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Stack, waitFor, items } from "./_harness.mjs";

const CASA = "todo.casa";
let stack;
let c;
let beto;

before(async () => {
  stack = new Stack();
  // 2.175.0 (FA-X09): as pessoas da CronologIA, com a cor de Mais › Família (o placar dela desligado)
  stack.writeShare("cronologia/integracao.json", { app: "CronologIA", versao: "1.221.0", gravado_em: new Date().toISOString(), placar: { ativo: false, participantes: [] }, pessoas: [{ nome: "Beto Souza", pet: false, cor: "indigo" }] });
  await stack.start();
  c = await stack.client();
  beto = await stack.client({ "x-remote-user-id": "u-beto", "x-remote-user-name": "beto" });
});
after(() => stack && stack.stop());

const hist = (ids) => c.call("resolvia/historico/get", ids ? { ids } : {});
const dia = (n) => {
  const d = new Date();
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
};

describe("the history (2.159.0)", () => {
  it("the trend of the lists on screen: today's snapshot, nothing made up before it", async () => {
    const h = await hist();
    assert.equal(h.historico, 1);
    assert.equal(h.atrasadas.pronto, false);
    assert.equal(h.semanas.pronto, false);
    assert.ok(h.atrasadas.serie.length === 1 && h.atrasadas.serie[0].n >= 1, "Pagar conta de luz is late");
    assert.equal(h.pessoas.linhas.length, 0);
    assert.ok(h.idades.total >= 3);
    const so = await hist([CASA, "light.sala", 7]);
    assert.deepEqual(so.hojeTem, { p: 3, a: 1, h: 1 }, "only the lists asked for (what is not a list, out)");
  });

  it("done on the screen of the app: who opened it; the files of the history in the data folder", async () => {
    const pano = (await items(c, CASA)).find((i) => i.summary === "Passar pano na casa");
    await beto.call("call_service", { domain: "todo", service: "update_item", service_data: { item: pano.uid, status: "completed" }, target: { entity_id: CASA } });
    const h = await waitFor(async () => {
      const x = await hist();
      return x.pessoas.linhas.length ? x : null;
    }, { what: "the completion" });
    assert.deepEqual(h.pessoas.linhas, [{ nome: "Beto", n: 1, semana: 1, cor: "indigo" }]); // 2.175.0 (FA-X09): na cor dele
    assert.equal(h.feitas7, 1);
    const arq = path.join(stack.dirs.data, "historico_itens.json");
    const disco = await waitFor(() => fs.existsSync(arq) && JSON.parse(fs.readFileSync(arq, "utf8")), { what: "historico_itens.json", timeout: 8000 });
    assert.equal(disco.feitas[0].q, "Beto");
    assert.equal(disco.feitas[0].u, pano.uid);
    assert.ok(!JSON.stringify(disco).includes("Passar pano"), "no text of the tasks, only their ids");
    await waitFor(() => fs.existsSync(path.join(stack.dirs.data, "historico_dias.json")), { what: "historico_dias.json", timeout: 8000 });
  });

  it("done on Home Assistant's own screen: the person of the user who changed the list", async () => {
    const luz = (await items(c, CASA)).find((i) => i.summary === "Pagar conta de luz");
    const res = await fetch(`${stack.haUrl}/dev/item`, { method: "POST", body: JSON.stringify({ entity_id: CASA, uid: luz.uid, status: "completed", user_id: "u-ana" }) });
    assert.equal(res.status, 200);
    const h = await waitFor(async () => {
      const x = await hist();
      return x.pessoas.linhas.length > 1 ? x : null;
    }, { what: "Ana's completion" });
    assert.deepEqual(h.pessoas.linhas.map((p) => [p.nome, p.n]), [["Ana", 1], ["Beto", 1]]);
    assert.equal(h.feitas7, 2);
  });

  it("the Relatório has the same charts", async () => {
    const res = await fetch(`${stack.appUrl}/relatorio?itens=0`);
    const page = await res.text();
    assert.match(page, /Atrasados ao longo do tempo/);
    assert.match(page, /<b>Beto<\/b>[\s\S]{0,120}background:#8F9BFF/, "2.175.0 (FA-X09): Beto in his color");
    assert.match(page, /<b>Ana<\/b>[\s\S]{0,120}background:#FF5A4F/, "Ana, who has none: the first free");
    assert.match(page, /O gráfico aparece com 1 semana de histórico\./);
    assert.match(page, /Concluídos por pessoa/);
    assert.match(page, /<b>Beto<\/b>/);
  });

  it("the indicadores tool of the CorrerIA: the numbers, and the series of the charts when asked", async () => {
    await c.call("resolvia/prefs/set_app", { prefs: { correria_on: true } });
    const conn = JSON.parse(fs.readFileSync(path.join(stack.dirs.share, "resolvia", "correria.json"), "utf8"));
    const call = async (argumentos) => {
      const res = await fetch(`${stack.appUrl}/api/integracao/ferramentas`, {
        method: "POST",
        headers: { authorization: `Bearer ${conn.chave}`, "x-app": "CorrerIA", "content-type": "application/json" },
        body: JSON.stringify({ nome: "indicadores", argumentos, pessoa: { id: "person.ana", nome: "Ana" }, cliente: "Claude" }),
      });
      assert.equal(res.status, 200);
      return JSON.parse((await res.json()).texto);
    };
    const r = await call({});
    assert.equal(r.app, "resolvia");
    assert.deepEqual(r.itens.map((i) => i.id), ["pendentes", "atrasados", "vencem_hoje", "paradas_30d", "criadas_semana", "concluidas_semana"]);
    assert.equal(r.itens.find((i) => i.id === "concluidas_semana").valor, 2);
    // 2.162.0: a Carga por pessoa do CorrerIA: feitas_30_dias (e, com o De quem é, abertas e atrasadas)
    assert.deepEqual(r.pessoas, { Ana: { feitas_30_dias: 1, concluidas_semana: 1 }, Beto: { feitas_30_dias: 1, concluidas_semana: 1 } });
    assert.equal(r.graficos, undefined);
    const g = await call({ graficos: true });
    assert.ok(g.graficos.some((x) => x.id === "concluidas_pessoa" && x.serie.map((s) => s.nome).join() === "Ana,Beto"));
    assert.ok(g.graficos.some((x) => x.id === "por_lista"));
    assert.ok(JSON.stringify(g).length < 6000, "small");
  });

  // 2.185.5 (com os 8 servidores ligados entre si): o CronologIA reabre a rotina levada em segundos, com a data seguinte, e a conclusão
  // saía dos gráficos, como se alguém tivesse desfeito
  for (const [onde, lista, comPrazo] of [["a list with dates", CASA, true], ["a list without dates (the app keeps them)", "todo.notas_e_rotinas_do_alexa_shopping_list", false]])
    it(`a routine the CronologIA keeps here, in ${onde}: done counts, though it comes back at once; undone there, it does not`, async () => {
      const acha = async () => (await items(c, lista)).find((i) => i.summary === "Lavar a caixa");
      const servico = (service, data, quem = c) => quem.call("call_service", { domain: "todo", service, service_data: data, target: { entity_id: lista } });
      const agenda = async (quando, data) => {
        if (!comPrazo) await stack.fire("resolvia_comodo", { entity_id: lista, tarefa: "Lavar a caixa", prazo: quando, origem: "CronologIA" });
        await servico(data.item === "Lavar a caixa" ? "add_item" : "update_item", { ...data, ...(comPrazo ? { due_date: quando } : {}), description: "Rotina da casa do CronologIA [cr:0a1b2c3d]" });
        await waitFor(async () => ((await acha()) || {}).due === quando && (await acha()).status === "needs_action", { what: `a tarefa para ${quando}` });
      };
      const doBeto = async () => ((await hist()).pessoas.linhas.find((p) => p.nome === "Beto") || {}).n;
      const antes = await doBeto();
      await agenda(dia(0), { item: "Lavar a caixa" });
      const { uid } = await acha();
      await servico("update_item", { item: uid, status: "completed" }, beto);
      await waitFor(async () => (await doBeto()) === antes + 1, { what: "a conclusão do Beto" });
      await agenda(dia(1), { item: uid, status: "needs_action" });
      assert.equal(await doBeto(), antes + 1, "the next time is not the Desfazer");
      await agenda(dia(0), { item: uid, status: "needs_action" });
      await waitFor(async () => (await doBeto()) === antes, { what: "a conclusão desfeita" });
    });
});
