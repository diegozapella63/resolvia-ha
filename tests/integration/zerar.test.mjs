// 2.176.0: Começar do zero e Restaurar combinam (RE-F14, RE-F15): o que a cópia guarda é o que volta. Antes, os Gráficos
// continuavam contando o que foi feito antes do Apagar tudo e o histórico não ia em cópia nenhuma; a lista que deixa apagar
// e não aceita itens novos perdia os dela para sempre; e a foto com mais de 30 dias saía do disco ao reiniciar, antes de
// alguém restaurar. O FAKE_HA_EXTRA põe na casa de mentira os Chamados (só mudar e apagar) e os Avisos (só ler).
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Stack, items, waitFor } from "./_harness.mjs";
import { readZip } from "../../resolvia/rootfs/app/lib/zip.js";

const CASA = "todo.casa";
const CHAMADOS = "todo.sem_novos";
const AVISOS = "todo.avisos";
const DIA = 86400000;
const JPG = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(200, 3), Buffer.from([0xff, 0xd9])]);
const ymd = (ms) => new Date(ms - new Date(ms).getTimezoneOffset() * 60000).toISOString().slice(0, 10);

describe("Começar do zero e Restaurar combinam", () => {
  let stack;
  let c;
  let foto;
  let velha; // a pendente com 40 dias na lista
  const arquivo = (nome) => path.join(stack.dirs.data, nome);
  const ler = (nome) => JSON.parse(fs.readFileSync(arquivo(nome), "utf8"));
  const graficos = () => c.call("resolvia/historico/get", {});
  const nomes = async (id) => (await items(c, id)).map((i) => i.summary).sort();
  const feito = (item, id = CASA) => c.call("call_service", { domain: "todo", service: "update_item", service_data: { item, status: "completed" }, target: { entity_id: id } });

  before(async () => {
    stack = await new Stack({ fakeEnv: { FAKE_HA_EXTRA: "1" } }).start();
    c = await stack.client({ "x-remote-user-id": "u-ana" });
    const abertas = (await items(c, CASA)).filter((i) => i.status === "needs_action");
    velha = abertas[0];
    foto = (await (await fetch(`${stack.appUrl}/api/photo`, { method: "POST", body: JPG, headers: { "content-type": "image/jpeg" } })).json()).file;
    await c.call("resolvia/photos/set", { entity_id: CASA, summary: velha.summary, photos: [foto] });
    for (const i of abertas.slice(1, 3)) await feito(i.uid);
    await waitFor(async () => (await graficos()).feitas7 === 2, { what: "as duas conclusões" });
    // a casa já usa o app há 40 dias: a pendente é de lá, há uma conclusão de 10 dias atrás, e a foto tem 60 dias
    await new Promise((ok) => setTimeout(ok, 3500));
    for (const x of stack.clients.splice(0)) x.close();
    await stack.app.stop();
    const idades = ler("idades.json");
    idades.inicio = Date.now() - 40 * DIA;
    idades.itens[CASA][velha.uid] = idades.inicio;
    fs.writeFileSync(arquivo("idades.json"), JSON.stringify(idades));
    const dias = ler("historico_dias.json");
    const ha10 = ymd(Date.now() - 10 * DIA);
    dias.inicio = ymd(Date.now() - 40 * DIA);
    dias.dias[ha10] = { l: { [CASA]: { p: 5, a: 2, h: 0, c: 1, f: 1 } }, q: { Ana: { p: 5, a: 2, f: 1 } } };
    fs.writeFileSync(arquivo("historico_dias.json"), JSON.stringify(dias));
    const itens = ler("historico_itens.json");
    itens.feitas.unshift({ em: Date.now() - 10 * DIA, l: CASA, u: "antiga", q: "Ana", ok: true });
    fs.writeFileSync(arquivo("historico_itens.json"), JSON.stringify(itens));
    const t60 = new Date(Date.now() - 60 * DIA);
    fs.utimesSync(arquivo(`fotos/${foto}`), t60, t60);
    const dados = ler("resolvia.json");
    dados.anexos = {}; // uma foto de antes de o app guardar o dia dela
    fs.writeFileSync(arquivo("resolvia.json"), JSON.stringify(dados));
    await stack.startApp();
    c = await stack.client({ "x-remote-user-id": "u-ana" });
  });
  after(() => stack && stack.stop());

  let antes;
  it("a cópia (Exportar, backup) leva o histórico dos Gráficos e desde quando cada pendente está na lista", async () => {
    antes = await graficos();
    assert.deepEqual([antes.historico, antes.feitas7, antes.idades.paradas, antes.pessoas.linhas.length], [41, 2, 1, 1], JSON.stringify(antes.pessoas));
    const snap = await (await fetch(`${stack.appUrl}/api/export/json`)).json();
    assert.equal(snap.historico.inicio, antes.inicio);
    assert.equal(snap.historico.feitas.length, 3);
    const l = snap.lists.find((x) => x.entity_id === CASA);
    assert.equal(ymd(Date.parse(l.items.find((i) => i.uid === velha.uid).desde)), ymd(Date.now() - 40 * DIA));
    const zip = readZip(Buffer.from(await (await fetch(`${stack.appUrl}/api/export/zip`)).arrayBuffer()));
    const texto = (nome) => zip.find((e) => e.name === nome).data.toString("utf8");
    assert.equal(JSON.parse(texto("resolvia.json")).historico.feitas.length, 3);
    assert.match(texto("LEIA-ME.txt"), /o histórico dos Gráficos/);
  });

  it("apagar tudo: os Gráficos começam do zero, e a lista que não aceita itens novos fica como está", async () => {
    const chamados = await nomes(CHAMADOS);
    const avisos = await nomes(AVISOS);
    assert.ok(chamados.length && avisos.length);
    await c.call("resolvia/data/erase");
    await waitFor(async () => !(await nomes(CASA)).length, { what: "a lista da casa vazia" });
    assert.deepEqual([await nomes(CHAMADOS), await nomes(AVISOS)], [chamados, avisos], "a cópia não teria como devolver os itens dessas");
    const g = await graficos();
    assert.deepEqual([g.historico, g.feitas7, g.criadas7, g.pessoas.linhas], [1, 0, 0, []], JSON.stringify(g));
    assert.deepEqual(ler("historico_itens.json").feitas, []);
    assert.deepEqual(Object.keys(ler("historico_dias.json").dias).filter((d) => d !== ymd(Date.now())), []);
  });

  it("a foto com mais de 30 dias espera mais 30 no disco, também depois de reiniciar", async () => {
    await stack.restartApp();
    c = await stack.client({ "x-remote-user-id": "u-ana" });
    assert.ok(fs.existsSync(arquivo(`fotos/${foto}`)));
  });

  it("restaurar devolve tudo: os itens com a idade, os Gráficos, a foto com o dia dela; nada fica de fora nem conta como criado agora", async () => {
    const v = (await c.call("resolvia/versions/list")).find((x) => x.reason === "antes-de-apagar");
    const back = await c.call("resolvia/versions/restore", { name: v.name });
    assert.deepEqual([back.unsupported, back.failed, back.missing], [0, 0, []]);
    assert.equal(back.added, v.items);
    await waitFor(async () => (await items(c, CASA)).some((i) => i.summary === velha.summary), { what: "os itens de volta" });
    const g = await waitFor(async () => {
      const x = await graficos();
      return x.idades.paradas === 1 && x;
    }, { what: "a idade da pendente antiga" });
    assert.deepEqual([g.historico, g.inicio, g.feitas7, g.criadas7], [antes.historico, antes.inicio, antes.feitas7, antes.criadas7]);
    assert.deepEqual(g.pessoas.linhas, antes.pessoas.linhas);
    assert.deepEqual(g.idades.desde, antes.idades.desde && { ...antes.idades.desde, n: 1 }, "só ela é de quando o app começou a anotar");
    const p = await c.call("resolvia/photos/get");
    assert.deepEqual(p.photos[CASA][Object.keys(p.photos[CASA])[0]], [foto]);
    assert.equal((await fetch(`${stack.appUrl}/api/photo/${foto}`)).status, 200);
    assert.equal(ymd(p.info[foto].em), ymd(Date.now() - 60 * DIA), "o dia em que ela entrou, não o de agora");
  });
});
