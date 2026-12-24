// 2.175.0: dois celulares na mesma casa, com as funções de verdade da tela (salvar.js) e do servidor. RE-F01: o Salvar manda só
// o que a pessoa mudou (as notas da Ana sumiam quando o Beto, com a mesma tarefa aberta, mudava o prazo); o mesmo campo mudado
// dos dois lados é dito antes de ir por cima. RE-F07: a tarefa apagada em outro aparelho deixa a janela aberta. RE-F04 e
// RE-F08: o Desfazer do Apagar devolve tudo o que a tarefa tinha. RE-F09: dois com o mesmo nome numa lista sem data. Pessoas
// e tarefas inventadas.
import { describe, it, before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { Stack, waitFor } from "./_harness.mjs";
import { httpServer, json } from "../_helpers.mjs";
import { celular, desliga } from "../_painel.mjs";

const CASA = "todo.casa";
const GOOGLE = "todo.google_tasks"; // prazo sem horário
const COMPRAS = "todo.shopping_list"; // sem data e sem notas: o app guarda os dois
const ALEXA = "todo.notas_e_rotinas_do_alexa_to_do_list";
const JPG = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(300, 9), Buffer.from([0xff, 0xd9])]);
const COMODOS = [{ id: "sala", nome: "Sala", cor: "azul" }, { id: "cozinha", nome: "Cozinha" }, { id: "quarto", nome: "Quarto" }];
const ITENS = [{ id: "tv_1", nome: "TV da sala", comodo: "sala" }, { id: "pia_1", nome: "Pia", comodo: "cozinha" }];
const CHAVE = "chave-inventada";

let stack, inv, ana, beto;
let n = 0;
const nome = (x) => `${x} ${++n}`; // cada teste com a sua tarefa
const data = (dias) => {
  const d = new Date();
  d.setDate(d.getDate() + dias);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const foto = async () => (await (await fetch(`${stack.appUrl}/api/photo`, { method: "POST", body: JPG, headers: { "content-type": "image/jpeg" } })).json()).file;
/** Os dois celulares veem o item, com o que o app guarda dele. */
const veem = async (lista, summary, vale = () => true) => {
  for (const c of [ana, beto]) await waitFor(() => c.item(lista, summary) && vale(c.item(lista, summary)), { what: `${summary} à vista` });
  await Promise.all([ana.leTudo(), beto.leTudo()]);
};
const some = (lista, summary) => waitFor(() => !ana.item(lista, summary) && !beto.item(lista, summary), { what: `${summary} some` });
/** Põe uma tarefa pela janela do Novo item. */
const nova = async (c, lista, summary, campos = {}) => {
  c._openAdd(lista);
  c._setForm({ summary, ...campos });
  await c._saveItem();
  assert.equal(c._sheet, null, c.aviso);
  await veem(lista, summary);
};
const guardado = (c, lista, summary) => ({ pontos: c._rawPoints(lista, summary), comodos: c._roomIdsOf(lista, summary), equips: c._equipIdsOf(lista, summary), quem: c._externalRaw(lista, summary), fotos: c._photosOf(lista, summary), regra: c._ruleFor(lista, c.item(lista, summary)) && c._ruleSpec(c._ruleFor(lista, c.item(lista, summary))) });
const limpa = (c) => {
  c.pedidos.length = 0;
  c.toasts.length = 0;
  c.undos.length = 0;
  c.janela.length = 0;
};
const mandou = (c) => c.pedidos.map(([t]) => t).filter((t) => !/\/(get|list)$/.test(t));

before(async () => {
  inv = await httpServer((req, res) => {
    if (req.url === "/api/integracao/comodos") return json(res, 200, { versao: "1.15.0", comodos: COMODOS });
    if (req.url === "/api/integracao/itens") return json(res, 200, { itens: ITENS });
    json(res, 404, { error: "Not found" });
  });
  stack = new Stack({ fakeEnv: { FAKE_HA_EXTRA: "1" } });
  stack.writeShare("inventario/integracao.json", { url: inv.url, chave: CHAVE, versao: "1.15.0" });
  await stack.start();
  const c = await stack.client();
  await c.call("resolvia/prefs/set_app", { prefs: { points_on: true, rooms_on: true, equips_on: true, ext_on: true, repeat_on: true } });
  await waitFor(async () => ((await c.call("resolvia/rooms/get")).itens || []).length, { what: "os cômodos do InventarIA" });
  const listas = [CASA, GOOGLE, COMPRAS, ALEXA, "todo.sem_novos"];
  [ana, beto] = [await celular(stack.appUrl, listas), await celular(stack.appUrl, listas)];
  await waitFor(() => ana.item(CASA, "Passar pano na casa") && beto.item(COMPRAS, "Pão"), { what: "as listas nos dois" });
});
after(async () => {
  desliga();
  if (stack) await stack.stop();
  if (inv) await inv.close();
});
beforeEach(() => {
  for (const c of [ana, beto]) {
    c._sheet = null;
    c._form = null;
    c._sel = null;
    c.recusa = null;
    c._movendo = null;
    limpa(c);
  }
});

describe("2.175.0: a mesma tarefa aberta em dois celulares (RE-F01)", () => {
  it("as notas de um e o prazo do outro: ficam os dois, e só vai o que cada um mudou", async () => {
    const t = nome("Chamar o encanador");
    await nova(ana, CASA, t, { description: "O da rua de baixo" });
    for (const c of [ana, beto]) c.edita(CASA, t);
    ana._setForm({ description: "O da rua de baixo. 99999-0000, depois das 14h" });
    await ana._saveItem();
    assert.equal(ana._sheet, null);
    beto._setForm({ date: data(3) });
    limpa(beto);
    await beto._saveItem();
    assert.equal(beto._sheet, null, beto.aviso);
    assert.deepEqual(beto.pedidos.filter(([s]) => s === "update_item").map(([, d]) => Object.keys(d).sort()), [["due_date", "item"]], "só o prazo");
    await veem(CASA, t, (i) => i.due === data(3));
    assert.equal(ana.item(CASA, t).description, "O da rua de baixo. 99999-0000, depois das 14h", "o telefone que a Ana escreveu fica");
  });

  it("o mesmo campo mudou dos dois lados: a janela diz o que há lá e nada vai; o outro toque grava o seu", async () => {
    const t = nome("Regar a horta");
    await nova(ana, CASA, t, { description: "De manhã" });
    for (const c of [ana, beto]) c.edita(CASA, t);
    ana._setForm({ description: "Só de noite" });
    await ana._saveItem();
    await veem(CASA, t, (i) => i.description === "Só de noite");
    beto._setForm({ description: "Dia sim, dia não" });
    limpa(beto);
    await beto._saveItem();
    assert.equal(beto._sheet, "item", "a janela continua aberta");
    assert.equal(beto.aviso, "Também mudou em outro aparelho. Observações: “Só de noite”. Para ficar com o seu, salve de novo.");
    assert.equal(beto._form.description, "Dia sim, dia não");
    assert.deepEqual(mandou(beto), [], "nada foi gravado");
    await beto._saveItem();
    assert.equal(beto._sheet, null);
    await veem(CASA, t, (i) => i.description === "Dia sim, dia não");
  });

  it("cada campo diz o que mudou no outro aparelho: o nome, o prazo, a repetição, os pontos, o cômodo, o equipamento e quem faz", async () => {
    const t = nome("Limpar a cozinha");
    await nova(ana, CASA, t);
    ana.edita(CASA, t);
    beto.edita(CASA, t);
    ana._setForm({ date: data(1), rmodo: "semana", rdias: [1], points: 10, rooms: ["cozinha"], ext: "Eletricista" });
    await ana._saveItem();
    assert.equal(ana._sheet, null, ana.aviso);
    await veem(CASA, t, (i) => i.due);
    beto._setForm({ date: data(5), rmodo: "mes", rdia: 5, points: 20, rooms: ["quarto"], ext: true, description: "Com calma" });
    await beto._saveItem();
    const diz = beto.aviso;
    assert.match(diz, /^Também mudou em outro aparelho\. Prazo: Amanhã[^;]*; Repete: toda segunda; Pontos: 10; Cômodo: Cozinha; Quem faz: Eletricista\. Para ficar com o seu, salve de novo\.$/);
    await beto._saveItem();
    assert.equal(beto._sheet, null, beto.aviso);
    await veem(CASA, t, (i) => i.due === data(5));
    assert.deepEqual(guardado(ana, CASA, t), { pontos: 20, comodos: ["quarto"], equips: [], quem: true, fotos: [], regra: { tipo: "mes", dia: 5 } });
    // tirado lá: «nenhum», «sem prazo», «não», «Nós mesmos»; o equipamento escolhido lá é dito no lugar do cômodo
    ana.edita(CASA, t);
    beto.edita(CASA, t);
    ana._setForm({ summary: `${t} toda`, date: null, rmodo: "nao", points: 0, ext: null, rooms: [], equips: ["pia_1"] });
    await ana._saveItem();
    assert.equal(ana._sheet, null, ana.aviso);
    await veem(CASA, `${t} toda`, (i) => !i.due);
    beto._setForm({ summary: `${t} e a sala`, date: data(2), rmodo: "depois", repeat: 7, points: 5, ext: "Ana", rooms: ["sala"] });
    await beto._saveItem();
    assert.equal(beto.aviso, `Também mudou em outro aparelho. Item: “${t} toda”; Prazo: sem prazo; Repete: não; Pontos: nenhum; Equipamento: Pia; Quem faz: Nós mesmos. Para ficar com o seu, salve de novo.`);
    // mudou de novo enquanto ele lia: é dito de novo
    ana.edita(CASA, `${t} toda`);
    ana._setForm({ points: 30 });
    await ana._saveItem();
    await beto._saveItem();
    assert.match(beto.aviso, /Pontos: 30/);
    await beto._saveItem();
    assert.equal(beto._sheet, null, beto.aviso);
    await veem(CASA, `${t} e a sala`);
    assert.deepEqual(guardado(ana, CASA, `${t} e a sala`), { pontos: 5, comodos: ["sala"], equips: [], quem: "Ana", fotos: [], regra: { days: 7 } });
  });

  it("renomeada num, mudada no outro: o que o app guarda pelo nome vai para o nome que ficou", async () => {
    const t = nome("Podar a roseira");
    await nova(ana, CASA, t, { points: 5, rooms: ["sala"] });
    for (const c of [ana, beto]) c.edita(CASA, t);
    ana._setForm({ summary: `${t} do quintal` });
    await ana._saveItem();
    await veem(CASA, `${t} do quintal`);
    beto._setForm({ points: 15 });
    await beto._saveItem();
    assert.equal(beto._sheet, null, beto.aviso);
    await veem(CASA, `${t} do quintal`);
    assert.deepEqual(guardado(ana, CASA, `${t} do quintal`), { pontos: 15, comodos: ["sala"], equips: [], quem: null, fotos: [], regra: null });
    assert.equal(ana._rawPoints(CASA, t), 0, "nada fica com o nome de antes");
  });

  it("os anexos se somam: o que cada um pôs fica, o que um tirou não volta", async () => {
    const t = nome("Consertar o portão");
    const [a, b, c1, d] = [await foto(), await foto(), await foto(), await foto()];
    await nova(ana, CASA, t, { photos: [a, b] });
    for (const c of [ana, beto]) c.edita(CASA, t);
    ana._setForm({ photos: [b, c1] }); // tirou o primeiro, pôs um
    await ana._saveItem();
    beto._setForm({ photos: [a, b, d] });
    await beto._saveItem();
    assert.equal(beto._sheet, null, beto.aviso);
    await ana.leTudo();
    assert.deepEqual([...guardado(ana, CASA, t).fotos].sort(), [b, c1, d].sort());
  });

  it("nada mudou: fecha sem mandar nada", async () => {
    beto.edita(CASA, "Passar pano na casa");
    await beto._saveItem();
    assert.equal(beto._sheet, null);
    assert.deepEqual(mandou(beto), []);
    assert.deepEqual(beto.toasts, []);
  });
});

describe("2.175.0: a tarefa que outro aparelho apagou (RE-F07)", () => {
  it("a janela fica aberta com tudo o que foi escrito, e o Adicionar de novo põe a tarefa com isso", async () => {
    const t = nome("Pintar a parede");
    await nova(ana, CASA, t, { points: 5 });
    beto.edita(CASA, t);
    beto._setForm({ description: "Tinta azul", date: data(4) });
    ana.edita(CASA, t);
    await ana._deleteItem();
    await some(CASA, t);
    await beto._saveItem();
    assert.equal(beto._sheet, "item");
    assert.equal(beto._form.sumiu, "item");
    assert.deepEqual([beto._form.summary, beto._form.description, beto._form.date, beto._form.points], [t, "Tinta azul", data(4), 5]);
    await beto._saveItem();
    assert.equal(beto._sheet, null, beto.aviso);
    await veem(CASA, t, (i) => i.description === "Tinta azul" && i.due === data(4));
    assert.equal(guardado(ana, CASA, t).pontos, 5);
  });

  it("apagada e desfeita no outro (a chave é outra): o Salvar acha pelo nome", async () => {
    const t = nome("Lavar o tapete");
    await nova(ana, CASA, t);
    beto.edita(CASA, t);
    const antes = beto._form.key;
    ana.edita(CASA, t);
    await ana._deleteItem();
    await some(CASA, t);
    await ana.undos.at(-1).run();
    await veem(CASA, t);
    assert.notEqual(beto.item(CASA, t).uid, antes);
    beto._setForm({ description: "Com sabão neutro" });
    await beto._saveItem();
    assert.equal(beto._sheet, null, beto.aviso);
    await veem(CASA, t, (i) => i.description === "Com sabão neutro");
  });

  it("a lista saiu do Home Assistant: a janela diz, e o item vai para outra lista", async () => {
    await stack.addList({ entity_id: "todo.viagem", name: "Viagem", features: 127, items: ["Fazer as malas"] });
    await waitFor(() => beto._list("todo.viagem"), { what: "a lista nova" });
    await beto.hass.connection.subscribeMessage((m) => beto._setItems("todo.viagem", (m && m.items) || []), { type: "todo/item/subscribe", entity_id: "todo.viagem" });
    await waitFor(() => beto.item("todo.viagem", "Fazer as malas"), { what: "o item da lista nova" });
    beto.edita("todo.viagem", "Fazer as malas");
    beto._setForm({ description: "Levar o casaco" });
    await stack.removeList("todo.viagem");
    await waitFor(() => !beto._list("todo.viagem"), { what: "a lista sai" });
    await beto._saveItem();
    assert.equal(beto._form.sumiu, "lista");
    assert.notEqual(beto._form.target, "todo.viagem");
    beto._setForm({ target: CASA });
    await beto._saveItem();
    assert.equal(beto._sheet, null, beto.aviso);
    await veem(CASA, "Fazer as malas", (i) => i.description === "Levar o casaco");
  });
});

describe("2.175.0: o Desfazer do Apagar devolve tudo (RE-F04 e RE-F08)", () => {
  const completa = async (t) => {
    const file = await foto();
    await nova(ana, CASA, t, { description: "De tarde", date: data(2), rmodo: "depois", repeat: 3, points: 10, equips: ["tv_1"], ext: "Eletricista", photos: [file] });
    return { pontos: 10, comodos: ["sala"], equips: ["tv_1"], quem: "Eletricista", fotos: [file], regra: { days: 3 } };
  };

  it("uma: a repetição, os pontos, o equipamento, quem faz, o anexo, as notas e o prazo voltam", async () => {
    const t = nome("Regar as plantas");
    const tudo = await completa(t);
    assert.deepEqual(guardado(beto, CASA, t), tudo);
    beto.edita(CASA, t);
    await beto._deleteItem();
    assert.deepEqual([beto._sheet, beto.toasts.at(-1), beto.undos.at(-1).label], [null, "Item apagado", "Desfazer"]);
    await some(CASA, t);
    // no servidor não fica nada (a próxima com o mesmo nome nasce sem os pontos e a foto desta)
    await waitFor(async () => (await ana.leTudo(), !ana._photosOf(CASA, t).length), { what: "o que era dela sai" });
    assert.equal(ana._rawPoints(CASA, t), 0);
    assert.ok(!ana._rules.some((r) => r.summary === t), "a repetição também sai");
    await beto.undos.at(-1).run();
    await veem(CASA, t);
    await waitFor(() => ana._ruleFor(CASA, ana.item(CASA, t)), { what: "a repetição de volta" });
    assert.deepEqual(guardado(ana, CASA, t), tudo);
    assert.deepEqual([ana.item(CASA, t).description, ana.item(CASA, t).due], ["De tarde", data(2)]);
  });

  it("várias, de duas listas: todas voltam com o que tinham; a concluída volta concluída", async () => {
    const [a, b, c1] = [nome("Trocar a lâmpada"), nome("Pagar o condomínio"), nome("Lavar o carro")];
    const tudo = await completa(a);
    await nova(ana, GOOGLE, b, { points: 5 });
    await nova(ana, CASA, c1);
    const feito = beto.item(CASA, c1);
    await beto._toggle(beto._list(CASA), feito);
    await waitFor(() => !beto.item(CASA, c1), { what: "concluída" });
    const linhas = [[CASA, a], [GOOGLE, b]].map(([l, s]) => ({ l: beto._list(l), i: beto.item(l, s) }));
    linhas.push({ l: beto._list(CASA), i: beto._items.get(CASA).find((i) => i.uid === feito.uid) });
    beto._bsel = { keys: new Set() };
    await beto._apagarSel(linhas);
    assert.deepEqual([beto.toasts.at(-1), beto._bsel], ["3 itens apagados", null]);
    await some(CASA, a);
    await beto.undos.at(-1).run();
    await veem(CASA, a);
    await veem(GOOGLE, b);
    assert.deepEqual(guardado(ana, CASA, a), tudo);
    assert.equal(guardado(ana, GOOGLE, b).pontos, 5);
    await waitFor(() => beto._items.get(CASA).some((i) => i.summary === c1 && i.status === "completed"), { what: "a concluída volta concluída" });
  });
});

describe("2.175.0: dois com o mesmo nome numa lista sem data (RE-F09)", () => {
  it("o Adicionar diz que os dois dividem o prazo e as observações, e o outro toque adiciona assim mesmo", async () => {
    const t = nome("Pão integral");
    await nova(ana, COMPRAS, t, { description: "um", date: data(1) });
    beto._openAdd(COMPRAS);
    beto._setForm({ summary: t.toUpperCase(), description: "dois", date: data(7) });
    limpa(beto);
    await beto._saveItem();
    assert.equal(beto.aviso, `Já há “${t}” em Lista de compras, e dois com o mesmo nome dividem o prazo e as observações. Mude o nome ou toque em Adicionar de novo.`);
    assert.deepEqual([beto._sheet, mandou(beto)], ["item", []]);
    await beto._saveItem();
    assert.equal(beto._sheet, null, beto.aviso);
  });

  it("sem prazo nem notas em nenhum dos dois, ou numa lista que guarda os dela: nada a dizer", async () => {
    beto._openAdd(COMPRAS);
    beto._setForm({ summary: "Pão" });
    await beto._saveItem();
    assert.equal(beto._sheet, null, beto.aviso);
    beto._openAdd(CASA);
    beto._setForm({ summary: "Passar pano na casa", description: "a sala", date: data(1) });
    await beto._saveItem();
    assert.equal(beto._sheet, null, beto.aviso);
  });

  it("no Editar, o nome que já existe também; o Mover diz o da lista para onde vai", async () => {
    const [a, b] = [nome("Queijo minas"), nome("Queijo prato")];
    await nova(ana, COMPRAS, a, { date: data(1) });
    await nova(ana, COMPRAS, b);
    beto.edita(COMPRAS, b);
    beto._setForm({ summary: a });
    await beto._saveItem();
    assert.equal(beto.aviso, `Já há “${a}” em Lista de compras, e dois com o mesmo nome dividem o prazo. Mude o nome ou toque em Salvar de novo.`);
    beto._closeSheet();
    await nova(ana, CASA, a, { description: "meia cura" });
    beto.edita(CASA, a);
    beto._setForm({ target: COMPRAS });
    await beto._saveItem();
    assert.match(beto.aviso, /dividem o prazo e as observações\. Mude o nome ou toque em Mover de novo\.$/);
    await beto._saveItem();
    assert.equal(beto._sheet, null, beto.aviso);
    assert.equal(beto.toasts.at(-1), "Movido para Lista de compras");
  });
});

describe("2.175.0: mover leva tudo", () => {
  it("pelo Editar: para outra lista, com a repetição, os pontos, o equipamento, quem faz e o anexo", async () => {
    const t = nome("Comprar tinta");
    const file = await foto();
    await nova(ana, CASA, t, { description: "Branca", date: data(2), time: "10:00", rmodo: "depois", repeat: 7, points: 10, equips: ["tv_1"], ext: true, photos: [file] });
    beto.edita(CASA, t);
    beto._setForm({ target: GOOGLE, description: "Branca, fosca" });
    await beto._saveItem();
    assert.equal(beto._sheet, null, beto.aviso);
    assert.equal(beto.toasts.at(-1), "Movido para Google Tasks");
    await some(CASA, t);
    await veem(GOOGLE, t, (i) => i.description === "Branca, fosca" && i.due === data(2));
    await waitFor(() => ana._ruleFor(GOOGLE, ana.item(GOOGLE, t)), { what: "a repetição lá" });
    assert.deepEqual(guardado(ana, GOOGLE, t), { pontos: 10, comodos: ["sala"], equips: ["tv_1"], quem: true, fotos: [file], regra: { days: 7 } });
  });

  it("vários pelo Selecionar; sem conexão no meio, o aviso diz quantos foram e o outro Mover completa sem pôr em dobro", async () => {
    const [a, b, c1] = [nome("Separar o lixo"), nome("Lavar a louça"), nome("Dobrar a roupa")];
    for (const t of [a, b, c1]) await nova(ana, CASA, t, { points: 5 });
    const escolhe = () => (beto._sel = { listId: CASA, keys: new Set([a, b, c1].map((t) => beto.item(CASA, t)).filter(Boolean).map((i) => i.uid)) });
    escolhe();
    let vez = 0;
    beto.recusa = (tipo) => (tipo === "add_item" && ++vez === 2 ? "perdeu" : null); // o segundo entra, e a resposta se perde
    await beto._moveSelected(GOOGLE);
    assert.match(beto.toasts.at(-1), /^Movidos 1 de 3 para Google Tasks\. O Home Assistant não respondeu/);
    beto.recusa = null;
    await some(CASA, a);
    await waitFor(() => beto.item(GOOGLE, b), { what: "o que entrou sem a resposta" });
    escolhe();
    await beto._moveSelected(GOOGLE);
    assert.equal(beto.toasts.at(-1), "2 itens movidos para Google Tasks");
    for (const t of [a, b, c1]) await veem(GOOGLE, t);
    await some(CASA, c1);
    for (const t of [a, b, c1]) {
      assert.equal(ana._items.get(GOOGLE).filter((i) => i.summary === t).length, 1, `${t} uma vez só`);
      assert.equal(guardado(ana, GOOGLE, t).pontos, 5);
    }
  });
});
