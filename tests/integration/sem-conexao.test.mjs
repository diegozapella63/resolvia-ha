// 2.175.0 (RE-T01 e RE-F06): a janela só fecha depois do sim do servidor. Sem conexão (ou com o Home Assistant fora), ela fica
// aberta com tudo o que a pessoa escreveu e o motivo; outro toque tenta de novo, sem pôr em dobro o que já entrou. Vale para o
// Adicionar, o Adicionar e abrir outro, o Salvar, o Mover, o Revisar itens, o Alterar, a Nova lista e o Personalizar; e para o
// Apagar e o Desfazer. Com as funções de verdade da tela (salvar.js) e do servidor. Tarefas inventadas.
import { describe, it, before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Stack, waitFor } from "./_harness.mjs";
import { httpServer, json } from "../_helpers.mjs";
import { celular, desliga } from "../_painel.mjs";
import { SEM_CONEXAO, SEM_RESPOSTA, parseDue } from "../../frontend/src/util.js";

const CASA = "todo.casa";
const GOOGLE = "todo.google_tasks";
const JPG = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(300, 9), Buffer.from([0xff, 0xd9])]);
const semRede = () => Object.assign(new Error(SEM_CONEXAO), { code: "disconnected" });
const recusado = () => new Error("Não foi desta vez");
/** Só estes pedidos caem (a vez conta a partir de 1; sem ela, todos). */
const cai = (tipo, erro = semRede, vez = 0) => {
  let k = 0;
  return (x) => (x === tipo && (!vez || ++k === vez) ? (erro === "perdeu" ? erro : erro()) : null);
};

let stack, inv, c;
let n = 0;
const nome = (x) => `${x} ${++n}`;
const data = (dias) => {
  const d = new Date();
  d.setDate(d.getDate() + dias);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const foto = async () => (await (await fetch(`${stack.appUrl}/api/photo`, { method: "POST", body: JPG, headers: { "content-type": "image/jpeg" } })).json()).file;
const vezes = (lista, t) => c._items.get(lista).filter((i) => i.summary === t).length;
const vem = (lista, t) => waitFor(() => c.item(lista, t), { what: `${t} à vista` });
const pausa = (ms) => new Promise((r) => setTimeout(r, ms));
const nova = async (lista, summary, campos = {}) => {
  c._openAdd(lista);
  c._setForm({ summary, ...campos });
  await c._saveItem();
  assert.equal(c._sheet, null, c.aviso);
  await vem(lista, summary);
};
const mandou = (tipo) => c.pedidos.filter(([x]) => x === tipo).map(([, d]) => d);

const erro = console.error;
before(async () => {
  console.error = () => {}; // o console da tela, com cada pedido que este teste derruba
  inv = await httpServer((req, res) => {
    if (req.url === "/api/integracao/comodos") return json(res, 200, { versao: "1.15.0", comodos: [{ id: "sala", nome: "Sala" }, { id: "cozinha", nome: "Cozinha" }] });
    if (req.url === "/api/integracao/itens") return json(res, 200, { itens: [{ id: "tv_1", nome: "TV da sala", comodo: "sala" }] });
    json(res, 404, { error: "Not found" });
  });
  stack = new Stack({ fakeEnv: { FAKE_HA_EXTRA: "1" } });
  stack.writeShare("inventario/integracao.json", { url: inv.url, chave: "chave-inventada", versao: "1.15.0" });
  stack.writeShare("cronologia/integracao.json", { app: "CronologIA", versao: "1.40.0", gravado_em: new Date().toISOString(), placar: { ativo: true, periodo: "semana", participantes: ["Ana", "Beto"], usuarios: { "user-ana": "Ana" } } }); // os pontos ligados
  await stack.start();
  const x = await stack.client();
  await x.call("resolvia/prefs/set_app", { prefs: { points_on: true, rooms_on: true, equips_on: true, ext_on: true, repeat_on: true, correria_on: true } });
  await waitFor(async () => ((await x.call("resolvia/rooms/get")).itens || []).length, { what: "os cômodos do InventarIA" });
  c = await celular(stack.appUrl, [CASA, GOOGLE, "todo.notas_e_rotinas_do_alexa_shopping_list"]);
  await vem(CASA, "Passar pano na casa");
});
after(async () => {
  console.error = erro;
  desliga();
  if (stack) await stack.stop();
  if (inv) await inv.close();
});
beforeEach(() => {
  Object.assign(c, { _sheet: null, _form: null, _sel: null, _bsel: null, _movendo: null, recusa: null, tela: "", recusado: null });
  for (const k of ["pedidos", "toasts", "undos", "janela", "sheets"]) c[k].length = 0;
});

describe("2.175.0: o Adicionar espera o sim do servidor (RE-T01)", () => {
  it("enquanto o pedido anda, o botão gira e o segundo toque não manda de novo; só depois a janela fecha", async () => {
    const t = nome("Teste com rede");
    let viu = null;
    c.recusa = (tipo) => {
      if (tipo === "add_item") {
        viu = [c._sheet, c._form.busy, c._form.summary];
        c._saveItem(); // o segundo toque
      }
      return null;
    };
    await nova(CASA, t, { description: "com as notas" });
    assert.deepEqual(viu, ["item", "salvar", t]);
    await pausa(150);
    assert.equal(vezes(CASA, t), 1);
    assert.deepEqual(c.janela, ["salvando", `salvo: ${t}`]);
    assert.deepEqual(c.toasts, ["Adicionado em Casa"], "quem está noutra tela ouve onde entrou");
  });

  it("sem conexão, tudo o que foi escrito fica, com o motivo; de novo, o item entra uma vez só, com tudo", async () => {
    const t = nome("Teste sem rede");
    const file = await foto();
    const campos = { summary: t, description: "O telefone é 99999-0000", date: data(2), time: "14:00", points: 10, rooms: ["sala"], equips: ["tv_1"], ext: "Eletricista", photos: [file], rmodo: "depois", repeat: 7 };
    c._openAdd(CASA);
    c._setForm(campos);
    c.recusa = cai("add_item");
    await c._saveItem();
    assert.equal(c._sheet, "item");
    assert.equal(c.aviso, SEM_CONEXAO);
    for (const [k, v] of Object.entries(campos)) assert.deepEqual(c._form[k], v, k);
    assert.equal(c._form.busy, "", "o botão para de girar");
    assert.deepEqual(c.toasts, [], "o aviso é o de dentro da janela");
    assert.equal(c.janela.at(-1), "não foi");
    c.recusa = null;
    await c._saveItem();
    assert.equal(c._sheet, null, c.aviso);
    await vem(CASA, t);
    assert.equal(vezes(CASA, t), 1);
    const due = parseDue(c.item(CASA, t).due);
    assert.deepEqual([due.date, due.time], [data(2), "14:00"]);
    assert.deepEqual([c._rawPoints(CASA, t), c._equipIdsOf(CASA, t), c._externalRaw(CASA, t), c._photosOf(CASA, t)], [10, ["tv_1"], "Eletricista", [file]]);
    await waitFor(() => c._ruleFor(CASA, c.item(CASA, t)), { what: "a repetição" });
  });

  it("o item entrou e a resposta se perdeu: o outro toque não põe em dobro", async () => {
    const t = nome("Comprar gás");
    c._openAdd(CASA);
    c._setForm({ summary: t, points: 5 });
    c.recusa = cai("add_item", "perdeu");
    await c._saveItem();
    assert.deepEqual([c._sheet, c.aviso], ["item", SEM_RESPOSTA]);
    // ainda sem conexão: a pergunta «já entrou?» também não vai, e nada é mandado no escuro
    c.recusa = (tipo) => (["add_item", "todo/item/list"].includes(tipo) ? semRede() : null);
    await c._saveItem();
    assert.deepEqual([c._sheet, c.aviso], ["item", SEM_CONEXAO]);
    c.recusa = null;
    c.pedidos.length = 0;
    await c._saveItem();
    assert.equal(c._sheet, null, c.aviso);
    assert.deepEqual(mandou("add_item"), [], "já estava lá");
    await vem(CASA, t);
    assert.deepEqual([vezes(CASA, t), c._rawPoints(CASA, t)], [1, 5]);
  });

  it("quem fechou a janela no meio ouve pelo aviso de baixo, com o nome do item", async () => {
    const t = nome("Ligar para o Beto");
    c._openAdd(CASA);
    c._setForm({ summary: t });
    c.recusa = (tipo) => {
      if (tipo !== "add_item") return null;
      c._closeSheet();
      return semRede();
    };
    await c._saveItem();
    assert.deepEqual(c.toasts, [`“${t}” não foi adicionado. ${SEM_CONEXAO}`]);
    // e quando dá certo, onde entrou; a janela que abriu depois não é mexida
    c._openAdd(CASA);
    c._setForm({ summary: t });
    c.recusa = (tipo) => {
      if (tipo === "add_item") c._openAdd(GOOGLE, { summary: "outro" });
      return null;
    };
    await c._saveItem();
    assert.deepEqual([c.toasts.at(-1), c._form.summary, c._form.target], ["Adicionado em Casa", "outro", GOOGLE]);
  });

  it("o item entrou, os pontos e o anexo não: a janela passa a ser a dele e o Salvar manda só o que faltou", async () => {
    const t = nome("Trocar o filtro");
    const file = await foto();
    c._openAdd(CASA);
    c._setForm({ summary: t, description: "o de carvão", date: data(1), points: 5, photos: [file], rooms: ["sala"] });
    c.recusa = (tipo) => (["resolvia/points/set", "resolvia/photos/set"].includes(tipo) ? recusado() : null);
    await c._saveItem();
    assert.deepEqual([c._sheet, c._form.mode], ["item", "edit"]);
    assert.equal(c.aviso, `“${t}” foi adicionado. Faltou salvar os pontos e os anexos. Não foi desta vez`);
    await vem(CASA, t);
    c.recusa = null;
    c.pedidos.length = 0;
    await c._saveItem();
    assert.equal(c._sheet, null, c.aviso);
    assert.deepEqual([mandou("add_item").length, mandou("update_item").length, mandou("resolvia/rooms/set").length], [0, 0, 0]);
    assert.deepEqual([vezes(CASA, t), c._rawPoints(CASA, t), c._photosOf(CASA, t)], [1, 5, [file]]);
  });

  it("o anexo que ainda está indo é esperado; o que não foi segura a janela", async () => {
    const t = nome("Guardar o recibo");
    const file = await foto();
    c._openAdd(CASA);
    c._setForm({ summary: t, photosBusy: 1 });
    setTimeout(() => c._setForm({ photos: [file], photosBusy: 0 }), 200);
    await c._saveItem();
    assert.equal(c._sheet, null, c.aviso);
    await vem(CASA, t);
    assert.deepEqual(c._photosOf(CASA, t), [file]);
    c._openAdd(CASA);
    c._setForm({ summary: `${t} b`, photosBusy: 1 });
    setTimeout(() => {
      c._salvando.faltou.push({ oque: "um anexo", porque: "O arquivo é grande demais (até 15 MB)." });
      c._setForm({ photosBusy: 0 });
    }, 100);
    await c._saveItem();
    assert.equal(c.aviso, "Faltou salvar um anexo. O arquivo é grande demais (até 15 MB).");
    assert.equal(vezes(CASA, `${t} b`), 0, "nada foi adicionado");
  });

  it("Adicionar e abrir outro: a janela fica, limpa, na mesma lista, no mesmo cômodo e com o mesmo equipamento", async () => {
    const t = nome("Lavar o vidro");
    c._openAdd(CASA);
    c._setForm({ summary: t, description: "por dentro", points: 5, rooms: ["sala"], equips: ["tv_1"], photos: [await foto()] });
    await c._saveItem(true);
    const f = c._form;
    assert.deepEqual([c._sheet, f.mode, f.target, f.summary, f.description, f.points, f.photos, f.rooms, f.equips, f.busy], ["item", "add", CASA, "", "", 0, [], ["sala"], ["tv_1"], undefined]);
    assert.deepEqual([c.toasts, c.janela], [["Adicionado. Pode adicionar o próximo."], [`adicionado: ${t}`]]);
    await vem(CASA, t);
    // sem dar certo, ela não limpa
    c._setForm({ summary: `${t} b` });
    c.recusa = cai("add_item");
    await c._saveItem(true);
    assert.deepEqual([c._form.summary, c.aviso], [`${t} b`, SEM_CONEXAO]);
  });

  it("sem o nome, ou sem uma lista que aceite itens novos: nada vai", async () => {
    c._openAdd(CASA);
    await c._saveItem();
    assert.equal(c.recusado, "summary");
    c._setForm({ summary: "Assembleia", target: "todo.avisos" });
    await c._saveItem();
    assert.equal(c.aviso, "Escolha uma lista que aceite itens novos.");
    assert.deepEqual(mandou("add_item"), []);
  });

  it("um erro do próprio app no meio não deixa o botão girando", async () => {
    try {
      c._openAdd(CASA);
      c._setForm({ summary: "Qualquer coisa" });
      c._poe = async () => {
        throw new RangeError("quebrou");
      };
      await c._saveItem();
      assert.deepEqual([c._sheet, c._form.busy, c.aviso], ["item", "", "Não deu certo. Tente de novo."]);
    } finally {
      delete c._poe;
    }
  });
});

describe("2.175.0: o Salvar, o Mover e o Apagar também", () => {
  it("o Salvar sem conexão deixa a janela com o que foi escrito; de novo, salva", async () => {
    const t = nome("Pagar a internet");
    await nova(CASA, t);
    c.edita(CASA, t);
    c._setForm({ description: "Vence dia 10", date: data(3) });
    c.recusa = cai("update_item");
    await c._saveItem();
    assert.deepEqual([c._sheet, c._form.description, c.aviso, c._form.busy], ["item", "Vence dia 10", SEM_CONEXAO, ""]);
    c.recusa = null;
    await c._saveItem();
    assert.equal(c._sheet, null, c.aviso);
    await waitFor(() => c.item(CASA, t).description === "Vence dia 10", { what: "as notas" });
  });

  it("recusado pelo Home Assistant porque o item já saiu da lista: a janela diz que foi apagado", async () => {
    const t = nome("Devolver o livro");
    await nova(CASA, t);
    c.edita(CASA, t);
    c._setForm({ description: "na biblioteca" });
    const x = await stack.client();
    const uid = c._form.key;
    const lista = c._items.get(CASA);
    await x.call("call_service", { domain: "todo", service: "remove_item", service_data: { item: [uid] }, target: { entity_id: CASA } });
    await waitFor(() => !c.item(CASA, t), { what: "sai da lista" });
    c._setItems(CASA, lista); // a tela ainda não sabia
    c.recusa = cai("update_item", () => new Error("Unable to find to-do list item"));
    await c._saveItem();
    assert.deepEqual([c._sheet, c._form.sumiu], ["item", "item"]);
  });

  it("renomeada, com os pontos que não foram: o outro Salvar completa, e nada fica com o nome de antes", async () => {
    const t = nome("Vacinar o gato");
    await nova(CASA, t, { points: 5, rooms: ["sala"] });
    c.edita(CASA, t);
    c._setForm({ summary: `${t} e o cão`, points: 15 });
    c.recusa = (tipo) => (["resolvia/points/set", "resolvia/place/move"].includes(tipo) ? recusado() : null);
    await c._saveItem();
    assert.equal(c.aviso, "Faltou salvar os pontos e o cômodo. Não foi desta vez");
    await vem(CASA, `${t} e o cão`);
    c.recusa = null;
    c.pedidos.length = 0;
    await c._saveItem();
    assert.equal(c._sheet, null, c.aviso);
    assert.deepEqual(mandou("update_item"), [], "o nome já tinha ido");
    await c.leTudo();
    assert.deepEqual([c._rawPoints(CASA, `${t} e o cão`), c._roomIdsOf(CASA, `${t} e o cão`), c._rawPoints(CASA, t), c._roomIdsOf(CASA, t)], [15, ["sala"], 0, []]);
  });

  it("o Mover que não tirou daqui: a janela diz, e o outro toque completa sem pôr em dobro lá", async () => {
    const t = nome("Renovar o seguro");
    await nova(CASA, t, { points: 5 });
    c.edita(CASA, t);
    c._setForm({ target: GOOGLE });
    c.recusa = cai("remove_item");
    await c._saveItem();
    assert.equal(c.aviso, `O item já está em Google Tasks, mas não saiu daqui. ${SEM_CONEXAO}`);
    await vem(GOOGLE, t);
    c.recusa = null;
    c.pedidos.length = 0;
    await c._saveItem();
    assert.equal(c._sheet, null, c.aviso);
    assert.deepEqual(mandou("add_item"), []);
    await waitFor(() => !c.item(CASA, t), { what: "sai de cá" });
    assert.deepEqual([vezes(GOOGLE, t), c._rawPoints(GOOGLE, t)], [1, 5]);
  });

  it("o Mover vários que não tirou daqui; e o que não moveu nenhum diz só o motivo", async () => {
    const [a, b] = [nome("Varrer a calçada"), nome("Podar a cerca")];
    for (const t of [a, b]) await nova(CASA, t);
    const escolhe = (...ts) => (c._sel = { listId: CASA, keys: new Set(ts.map((t) => c.item(CASA, t).uid)) });
    escolhe(a, b);
    c.recusa = cai("add_item");
    await c._moveSelected(GOOGLE);
    assert.deepEqual([c.toasts.at(-1), c._sel], [SEM_CONEXAO, null]);
    escolhe(a);
    c.recusa = cai("remove_item");
    await c._moveSelected(GOOGLE);
    assert.equal(c.toasts.at(-1), `O item já está em Google Tasks, mas não saiu daqui. ${SEM_CONEXAO}`);
    await vem(GOOGLE, a);
    c.recusa = null;
    escolhe(a, b);
    await c._moveSelected(GOOGLE);
    assert.equal(c.toasts.at(-1), "2 itens movidos para Google Tasks");
    await vem(GOOGLE, b);
    assert.deepEqual([vezes(GOOGLE, a), vezes(GOOGLE, b)], [1, 1]);
    // a lista escolhida não existe mais: nada
    c._sel = { listId: CASA, keys: new Set() };
    await c._moveSelected("todo.sumiu");
    assert.ok(c._sel);
  });

  it("o Apagar sem conexão: o item volta para a tela, com o motivo", async () => {
    const t = nome("Jogar fora o sofá");
    await nova(CASA, t);
    c.edita(CASA, t);
    c.recusa = cai("remove_item");
    await c._deleteItem();
    assert.deepEqual([c.toasts.at(-1), c.janela.at(-1)], [SEM_CONEXAO, "não foi"]);
    assert.ok(c.item(CASA, t), "volta para a lista");
    // a que já não está mais lá: fecha
    c.edita(CASA, t);
    c._form.key = "outra";
    c._form.de = null;
    await c._deleteItem();
    assert.equal(c._sheet, null);
  });

  it("o Desfazer sem conexão continua à mão, e o outro toque devolve sem pôr em dobro", async () => {
    const [a, b] = [nome("Limpar a calha"), nome("Trocar a torneira")];
    await nova(CASA, a, { points: 5 });
    await nova(CASA, b, { points: 10 });
    const linhas = [a, b].map((t) => ({ l: c._list(CASA), i: c.item(CASA, t) }));
    c._sel = { listId: CASA, keys: new Set(linhas.map((x) => x.i.uid)) };
    await c._apagarSel(linhas);
    assert.deepEqual([c.toasts.at(-1), c._sel], ["2 itens apagados", null]);
    await waitFor(() => !c.item(CASA, a) && !c.item(CASA, b), { what: "saem" });
    c.recusa = cai("add_item", "perdeu", 2);
    await c.undos.at(-1).run();
    assert.deepEqual([c.toasts.at(-1), c.undos.at(-1).label], [`Voltaram 1 de 2. ${SEM_RESPOSTA}`, "Desfazer"]);
    c.recusa = null;
    await vem(CASA, b);
    const avisos = c.toasts.length;
    await c.undos.at(-1).run();
    assert.equal(c.toasts.length, avisos, "deu certo: nada mais a dizer");
    assert.deepEqual([vezes(CASA, a), vezes(CASA, b), c._rawPoints(CASA, a), c._rawPoints(CASA, b)], [1, 1, 5, 10]);
    // voltou, mas os pontos não: é dito
    c.edita(CASA, a);
    await c._deleteItem();
    await waitFor(() => !c.item(CASA, a), { what: "sai de novo" });
    c.recusa = cai("resolvia/points/set", recusado);
    await c.undos.at(-1).run();
    assert.equal(c.toasts.at(-1), `“${a}” voltou, mas faltou salvar os pontos.`);
  });
});

describe("2.175.0: as outras janelas que salvam", () => {
  const revisar = (textos, extra = {}) => {
    c._openSheet("import", { step: "review", target: CASA, text: "", images: [], items: textos.map((text) => ({ text, on: true })), ...extra });
  };

  it("Revisar itens: os que já entraram saem da revisão, os outros ficam com o que foi escrito; de novo, só eles", async () => {
    const ts = [nome("Pilhas"), nome("Lâmpada"), nome("Fita")];
    revisar([...ts, " "]);
    c._setForm({ items: c._form.items.map((i, k) => (k === 0 ? { ...i, room: "sala", equip: "tv_1" } : i)) });
    c.recusa = cai("add_item", semRede, 2);
    await c._importAdd();
    assert.deepEqual([c._sheet, c._form.step, c._form.busy], ["import", "review", ""]);
    assert.equal(c.aviso, `1 de 3 já foi adicionado. ${SEM_CONEXAO}`);
    assert.deepEqual(c._form.items.map((i) => i.text), [ts[1], ts[2], " "]);
    c.recusa = null;
    await c._importAdd();
    assert.equal(c._sheet, null, c.aviso);
    assert.equal(c.toasts.at(-1), "2 itens adicionados em Casa");
    for (const t of ts) await vem(CASA, t);
    assert.deepEqual(ts.map((t) => vezes(CASA, t)), [1, 1, 1]);
    assert.deepEqual(c._equipIdsOf(CASA, ts[0]), ["tv_1"]);
  });

  it("Revisar itens: em duas listas, o cômodo que não foi é dito; o segundo toque não manda de novo", async () => {
    const [a, b] = [nome("Sabão"), nome("Esponja")];
    revisar([a, b]);
    c._setForm({ items: c._form.items.map((i, k) => (k ? { ...i, list: GOOGLE } : { ...i, room: "*" })) });
    c.recusa = (tipo) => {
      if (tipo === "add_item") c._importAdd();
      return tipo === "resolvia/rooms/set" ? recusado() : null;
    };
    await c._importAdd();
    assert.equal(c.toasts.at(-1), "2 itens adicionados, mas faltou salvar o cômodo. Abra o item e salve de novo.");
    await vem(CASA, a);
    await vem(GOOGLE, b);
    assert.deepEqual([vezes(CASA, a), vezes(GOOGLE, b)], [1, 1]);
    revisar([nome("Balde"), nome("Rodo")]);
    c._setForm({ items: c._form.items.map((i, k) => (k ? { ...i, list: GOOGLE } : i)) });
    c.recusa = null;
    await c._importAdd();
    assert.equal(c.toasts.at(-1), "2 itens adicionados em 2 listas");
  });

  it("Revisar itens › Adicionar e abrir outro: a janela volta para o começo, limpa; aberta de outra janela, fecha", async () => {
    globalThis.history = { state: { rvStep: true, rvOver: true }, go: (k) => (c.voltou = k) };
    try {
      const t = nome("Vela");
      revisar([t], { text: "vela" });
      c._passo = true;
      await c._importAdd(true);
      assert.deepEqual([c._sheet, c._form.step, c._form.text, c._form.items, c._form.target, c._form.busy, c.voltou], ["import", "pick", "", [], CASA, "", -2]);
      assert.deepEqual([c.toasts.at(-1), c.janela.at(-1)], ["Adicionado. Pode adicionar o próximo.", `adicionado: ${t}`]);
      history.state.rvOver = false;
      revisar([nome("Fósforo")]);
      await c._importAdd(true);
      assert.equal(c.voltou, -1);
      c._parentSheet = { sheet: "item" };
      revisar([nome("Isqueiro")]);
      await c._importAdd(true);
      assert.equal(c._sheet, null);
    } finally {
      c._parentSheet = null;
      c._passo = false;
      delete globalThis.history;
    }
    // nada marcado, ou uma lista que não existe mais
    revisar([]);
    await c._importAdd();
    assert.equal(c._form.busy, undefined);
    revisar(["Algo"], { target: "todo.sumiu" });
    await c._importAdd();
    assert.equal(c.aviso, "Escolha uma lista que aceite itens novos.");
  });

  it("Alterar N itens: sem conexão no meio, a janela fica com as escolhas; o outro Aplicar completa", async () => {
    const [a, b] = [nome("Passar a roupa"), nome("Guardar a roupa")];
    for (const t of [a, b]) await nova(CASA, t);
    const abre = (f) => {
      c._bsel = { keys: new Set([a, b].map((t) => `${CASA}|${c.item(CASA, t).uid}`)) };
      c._openSheet("bulk", f);
    };
    abre({ setPts: true, pts: 20, setDue: true, date: data(2), time: null, setExt: true, ext: "Beto", setRooms: true, rooms: ["cozinha"] });
    c.recusa = cai("update_item", semRede, 2);
    await c._applyBulk();
    assert.deepEqual([c._sheet, c._form.pts, c.aviso], ["bulk", 20, `1 de 2 já foi alterado. ${SEM_CONEXAO}`]);
    assert.ok(c._bsel, "a seleção continua");
    c.recusa = null;
    await c._applyBulk();
    assert.deepEqual([c._sheet, c._bsel, c.toasts.at(-1)], [null, null, "2 itens alterados"]);
    await waitFor(() => c.item(CASA, b).due === data(2), { what: "o prazo" });
    for (const t of [a, b]) assert.deepEqual([c._rawPoints(CASA, t), c._externalRaw(CASA, t), c._roomIdsOf(CASA, t)], [20, "Beto", ["cozinha"]]);
    // para outra lista, com os pontos e o prazo escolhidos; o que tem equipamento de outro cômodo não muda de cômodo
    await c._setTaskEquip(CASA, a, ["tv_1"]);
    abre({ target: GOOGLE, setPts: true, pts: 5, setDue: true, date: null, setRooms: true, rooms: ["cozinha"] });
    await c._applyBulk();
    assert.equal(c.toasts.at(-1), "1 de 2 itens alterados: o resto não aceita a mudança");
    for (const t of [a, b]) await vem(GOOGLE, t);
    assert.deepEqual([c._rawPoints(GOOGLE, a), c.item(GOOGLE, a).due], [5, undefined]);
    // o que não saiu daqui não conta; sem nada selecionado, fecha
    await waitFor(() => !c.item(CASA, a) && !c.item(CASA, b), { what: "saem daqui" });
    const d = nome("Engomar");
    await nova(CASA, d);
    c._sel = { listId: CASA, keys: new Set([c.item(CASA, d).uid]) };
    c._openSheet("bulk", { target: GOOGLE });
    c.recusa = cai("remove_item", recusado);
    await c._applyBulk();
    assert.deepEqual([c.toasts.at(-1), c._sel], ["0 de 1 itens alterados: o resto não aceita a mudança", null]);
    c.recusa = null;
    c._openSheet("bulk", {});
    await c._applyBulk();
    assert.equal(c._sheet, null);
  });

  it("Alterar numa lista sem data: o prazo não vai, e isso é dito", async () => {
    c._sel = { listId: "todo.analise_dos_dispositivos_problem_list", keys: new Set() };
    const l = c._list(CASA);
    const t = nome("Sem data");
    await nova(CASA, t);
    c._bulkRows = () => [{ l: { ...l, features: 7 }, i: c.item(CASA, t) }];
    try {
      c._openSheet("bulk", { setDue: true, date: data(1), setEquips: true, equips: ["tv_1"] });
      await c._applyBulk();
      assert.equal(c.toasts.at(-1), "0 de 1 itens alterados: o resto não aceita a mudança");
      assert.deepEqual([c._equipIdsOf(CASA, t), c._roomIdsOf(CASA, t)], [["tv_1"], ["sala"]]);
    } finally {
      delete c._bulkRows;
    }
  });

  it("Nova lista: sem conexão, a janela fica com o nome e a cor; a que foi criada sem a resposta não é criada em dobro", async () => {
    const t = nome("Mercado");
    c._openSheet("lista", { name: "", color: "verde" });
    await c._saveNovaLista();
    assert.equal(c.recusado, "name");
    c._setForm({ name: ` ${t} ` });
    c.recusa = cai("resolvia/lists/create");
    await c._saveNovaLista();
    assert.deepEqual([c._sheet, c._form.name, c._form.color, c.aviso], ["lista", ` ${t} `, "verde", SEM_CONEXAO]);
    c.recusa = (tipo) => {
      if (tipo === "resolvia/lists/create") c._saveNovaLista(); // o segundo toque
      return tipo === "resolvia/lists/create" ? "perdeu" : null;
    };
    await c._saveNovaLista();
    assert.equal(c.aviso, SEM_RESPOSTA);
    await waitFor(() => c._L.some((l) => l.origName === t), { what: "a lista criada" });
    c.recusa = null;
    await c._saveNovaLista();
    assert.deepEqual([c._sheet, c.toasts.at(-1)], [null, `Lista criada: ${t}`]);
    assert.equal(c._L.filter((l) => l.origName === t).length, 1);
    // Adicionar e abrir outro: a janela fica, limpa, com a cor que menos listas usam
    const t2 = nome("Farmácia");
    c._openSheet("lista", { name: t2, color: "azul" });
    await c._saveNovaLista(true);
    assert.deepEqual([c._sheet, c._form.name, c.toasts.at(-1), c.janela.at(-1)], ["lista", "", "Adicionado. Pode adicionar o próximo.", `adicionado: ${t2}`]);
    const t3 = nome("Padaria");
    c._setForm({ name: t3 });
    c.recusa = (tipo) => (tipo === "resolvia/lists/create" && c._closeSheet(), null);
    await c._saveNovaLista(true);
    assert.equal(c.toasts.at(-1), `Lista criada: ${t3}`);
  });

  it("Personalizar: sem conexão, a janela fica e a tela volta ao que era; de novo, salva", async () => {
    const abre = () => c._openSheet("customize", { listId: CASA, name: "Nossa casa", color: "azul", icon: "house", hidden: false, deadlines: false, owner: "" });
    abre();
    c.recusa = cai("resolvia/prefs/set_list");
    await c._saveCustomize();
    assert.deepEqual([c._sheet, c._form.name, c.aviso, c._list(CASA).name], ["customize", "Nossa casa", SEM_CONEXAO, "Casa"]);
    c.recusa = (tipo) => (tipo === "resolvia/prefs/set_list" && c._saveCustomize(), null);
    await c._saveCustomize();
    assert.deepEqual([c._sheet, c._list(CASA).name, c._list(CASA).noDue], [null, "Nossa casa", true]);
    assert.equal(mandou("resolvia/prefs/set_list").length, 2);
    c.recusa = null;
    c._openSheet("customize", { listId: CASA, name: "", color: null, icon: null, hidden: true, deadlines: true, owner: "" });
    await c._saveCustomize();
    assert.deepEqual([c._list(CASA).name, c._list(CASA).hidden, c._list(CASA).noDue], ["Casa", true, false]);
    await c._saveListPrefs(CASA, { hidden: null });
  });
});

describe("2.177.0: o mesmo item posto de novo enquanto o primeiro ainda está indo", () => {
  it("entra uma vez só; com outra nota, é outro item", async () => {
    const t = nome("Comprar café");
    const adiciona = (campos = {}) => {
      c._openAdd(CASA);
      c._setForm({ summary: t, ...campos });
      return c._saveItem();
    };
    const um = adiciona();
    c._closeSheet(); // a pessoa fecha no «Salvando…» e põe de novo
    const dois = adiciona();
    await Promise.all([um, dois]);
    await vem(CASA, t);
    assert.deepEqual([c._sheet, vezes(CASA, t), mandou("add_item").filter((d) => d.item === t).length], [null, 1, 1]);
    await Promise.all([adiciona({ description: "Em grãos" }), (c._closeSheet(), adiciona())]);
    await waitFor(() => vezes(CASA, t) === 3, { what: "os outros dois" });
  });
});

describe("2.175.0: com o Home Assistant fora, ninguém espera sem fim (RE-F06)", () => {
  it("o Adicionar diz em alguns segundos, com a janela aberta; na volta, nada entra sozinho, e de novo entra uma vez só", { timeout: 60_000 }, async () => {
    const quedas = stack.app.count(/Disconnected from Home Assistant/);
    await stack.fake.stop();
    await waitFor(() => stack.app.count(/Disconnected from Home Assistant/) > quedas, { what: "o app vê a queda" });
    const t = nome("Comprar gás");
    c._openAdd(CASA);
    c._setForm({ summary: t, description: "O de 13 kg" });
    const de = Date.now();
    const x = await stack.client();
    const chave = JSON.parse(fs.readFileSync(path.join(stack.dirs.share, "resolvia", "correria.json"), "utf8")).chave;
    const ferramenta = fetch(`${stack.appUrl}/api/integracao/ferramentas`, { method: "POST", headers: { authorization: `Bearer ${chave}`, "x-app": "CorrerIA" }, body: JSON.stringify({ ferramenta: "criar_tarefa", entrada: { titulo: t, lista: "Casa" } }) }).then(async (r) => [r.status, await r.json()]);
    const backup = x.call("resolvia/backups/create").then((r) => ({ ok: r }), (e) => ({ erro: e.message }));
    await c._saveItem();
    assert.ok(Date.now() - de < 12_000, "uns 8 s, e não sem fim");
    assert.deepEqual([c._sheet, c._form.summary, c._form.description, c.aviso], ["item", t, "O de 13 kg", SEM_CONEXAO]);
    // o Criar backup e uma ferramenta do CorrerIA também respondem
    const [status, corpo] = await ferramenta;
    assert.ok(status >= 400 || corpo.erro || /não respondeu/.test(JSON.stringify(corpo)), JSON.stringify([status, corpo]));
    const b = await backup;
    assert.ok(b.ok || b.erro, JSON.stringify(b));
    assert.ok(Date.now() - de < 20_000);
    const lidas = stack.app.count(/listas de tarefas encontradas/);
    await stack.startFake();
    await waitFor(() => stack.app.count(/listas de tarefas encontradas/) > lidas, { what: "o app lê as listas de novo", timeout: 20_000 });
    await pausa(500);
    const la = async () => (await x.call("todo/item/list", { entity_id: CASA })).items.filter((i) => i.summary === t).length;
    assert.equal(await la(), 0, "o que a tela já ouviu como falha não vai depois");
    await c._saveItem();
    assert.equal(c._sheet, null, c.aviso);
    assert.equal(await la(), 1);
  });

  it("2.177.0: dois Salvar com ele fora não viram dois itens quando ele volta: cada um diz na hora que não foi", { timeout: 60_000 }, async () => {
    const x = await stack.client();
    const queda = async () => {
      const quedas = stack.app.count(/Disconnected from Home Assistant/);
      await stack.fake.stop();
      await waitFor(() => stack.app.count(/Disconnected from Home Assistant/) > quedas, { what: "o app vê a queda" });
    };
    const volta = async () => {
      const lidas = stack.app.count(/listas de tarefas encontradas/);
      await stack.startFake();
      await waitFor(() => stack.app.count(/listas de tarefas encontradas/) > lidas, { what: "o app lê as listas de novo", timeout: 20_000 });
      await pausa(500);
    };
    const t = nome("Comprar gás");
    const la = async () => (await x.call("todo/item/list", { entity_id: CASA })).items.filter((i) => i.summary === t).length;
    await queda();
    // a pessoa lê «Salvando…», fecha a janela e põe de novo, antes dos 8 s
    const adiciona = () => {
      c._openAdd(CASA);
      c._setForm({ summary: t });
      return c._saveItem();
    };
    const um = adiciona();
    c._closeSheet();
    const dois = adiciona();
    await volta();
    await Promise.all([um, dois]);
    assert.equal(await la(), 0, "nada entra sozinho na volta");
    assert.deepEqual([c._sheet, c._form.summary, c.aviso], ["item", t, SEM_CONEXAO]);
    await c._saveItem();
    assert.deepEqual([c._sheet, await la()], [null, 1]);

    // o concluir, o apagar e o mudar de lugar também dizem na hora; a leitura espera a volta
    const { uid } = (await x.call("todo/item/list", { entity_id: CASA })).items.find((i) => i.summary === t);
    await queda();
    const de = Date.now();
    const alvo = { domain: "todo", target: { entity_id: [CASA] } };
    for (const [tipo, d] of [
      ["call_service", { ...alvo, service: "update_item", service_data: { item: uid, status: "completed" } }],
      ["call_service", { ...alvo, service: "remove_item", service_data: { item: [uid] } }],
      ["todo/item/move", { entity_id: CASA, uid }],
    ])
      await assert.rejects(x.call(tipo, d), { code: "disconnected" }, tipo);
    assert.ok(Date.now() - de < 2000, "na hora");
    const leitura = x.call("todo/item/list", { entity_id: CASA });
    await volta();
    assert.ok(Array.isArray((await leitura).items));
  });
});
