// frontend/src/rooms.js, os cômodos e os equipamentos do InventarIA na tela: o que o Salvar do item guarda (só o que
// mudou, ou tudo ao renomear), a busca e o Outro equipamento do campo, o Onde que troca de lado, o cartão do InventarIA
// (desligar cada chave, o Usar bens preso) e as falhas sem motivo (fora o frontend-rooms.test.mjs).
import "./_lit.mjs";
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { text, click, fire, labels, render, fakeHass, hostOf } from "./_lit.mjs";
import { RoomsMixin } from "../frontend/src/rooms.js";

const Panel = hostOf(RoomsMixin);
const QUARTOS = () => ({
  on: true,
  equips_on: true,
  encontrado: true,
  comodos: [{ id: "sala", nome: "Sala" }, { id: "cozinha", nome: "Cozinha" }, { id: "bens", nome: "Bens", tipo: "bens" }],
  itens: [{ id: "sofa", nome: "Sofá", comodo: "sala" }, { id: "fogao", nome: "Fogão", comodo: "cozinha" }, { id: "carro", nome: "Carro", comodo: "bens" }],
  map: {},
  emap: {},
});
const painel = (r = QUARTOS(), answers = {}) => {
  const p = new Panel(fakeHass({ "resolvia/rooms/set": () => QUARTOS(), "resolvia/equips/set": () => QUARTOS(), "resolvia/place/move": () => QUARTOS(), ...answers }));
  p._rooms = r;
  p.hass.resolvia = {};
  return p;
};
const pedidos = (p) => p.hass.calls.map((c) => [c.type, c.rooms || c.equips || [c.entity_id, c.summary, c.to_entity_id, c.to_summary]]);

describe("cômodos: o que o Salvar do item guarda", () => {
  it("só o que mudou: o cômodo escolhido; os equipamentos (e o cômodo deles); nada quando nada mudou", async () => {
    const p = painel();
    await p._saveTaskPlace("todo.casa", "Varrer", { rooms: ["sala"], roomsOrig: [], equips: [], equipsOrig: [] });
    assert.deepEqual(pedidos(p), [["resolvia/rooms/set", ["sala"]]]);
    const q = painel();
    await q._saveTaskPlace("todo.casa", "Limpar o fogão", { equips: ["fogao"], equipsOrig: [], roomsOrig: [] });
    assert.deepEqual(pedidos(q), [["resolvia/rooms/set", ["cozinha"]], ["resolvia/equips/set", ["fogao"]]]);
    assert.ok(q.updates >= 2, "a tela desenha de novo com o que o servidor guardou");
    const r = painel();
    await r._saveTaskPlace("todo.casa", "Varrer", { rooms: ["sala"], roomsOrig: ["sala"], equips: [], equipsOrig: [] });
    await r._saveTaskPlace("todo.casa", "Varrer", { room: "sala", roomsOrig: "sala" });
    assert.deepEqual(r.hass.calls, []);
  });

  it("renomeada ou em outra lista: o servidor leva o cômodo e os equipamentos; depois, só o que mudou", async () => {
    const p = painel();
    await p._saveTaskPlace("todo.casa", "Limpar o fogão a gás", { equips: ["fogao"], equipsOrig: ["fogao"], roomsOrig: ["cozinha"] }, { list: "todo.casa", summary: "Limpar o fogão" });
    assert.deepEqual(pedidos(p), [["resolvia/place/move", ["todo.casa", "Limpar o fogão", "todo.casa", "Limpar o fogão a gás"]]]);
    const q = painel();
    await q._saveTaskPlace("todo.sitio", "Varrer", { rooms: ["cozinha"], roomsOrig: ["sala"] }, { list: "todo.casa", summary: "Varrer" });
    assert.deepEqual(pedidos(q), [["resolvia/place/move", ["todo.casa", "Varrer", "todo.sitio", "Varrer"]], ["resolvia/rooms/set", ["cozinha"]]]);
  });

  it("sem a lista de cômodos (o InventarIA não respondeu) ou com a opção desligada: o que está guardado vai junto", async () => {
    for (const r of [{ ...QUARTOS(), comodos: [], itens: [] }, { ...QUARTOS(), on: false, equips_on: false }]) {
      const p = painel(r);
      await p._saveTaskPlace("todo.casa", "Trocar o filtro", { rooms: [], roomsOrig: [], equips: [], equipsOrig: [] }, { list: "todo.casa", summary: "Trocar filtro" });
      assert.deepEqual(pedidos(p), [["resolvia/place/move", ["todo.casa", "Trocar filtro", "todo.casa", "Trocar o filtro"]]]);
    }
  });

  it("sem os cômodos nem os equipamentos ligados, nada é guardado", async () => {
    const p = painel({ ...QUARTOS(), on: false, equips_on: false });
    await p._saveTaskPlace("todo.casa", "Varrer", { rooms: ["sala"], equips: ["sofa"] });
    assert.deepEqual(p.hass.calls, []);
  });

  it("o servidor recusa sem dizer o motivo: o aviso de sempre", async () => {
    const p = painel(QUARTOS(), { "resolvia/rooms/set": new Error(""), "resolvia/equips/set": new Error("") });
    await p._setTaskRoom("todo.casa", "Varrer", "sala");
    await p._setTaskEquip("todo.casa", "Varrer", ["sofa"]);
    assert.deepEqual(p.toasts, ["Não consegui guardar o cômodo. Tente de novo.", "Não consegui guardar o equipamento. Tente de novo."]);
    const q = painel(QUARTOS(), { "resolvia/place/move": new Error("") });
    await q._moveTaskPlace("todo.casa", "Varrer", "todo.casa", "Varrer a sala");
    assert.deepEqual(q.toasts, ["Não consegui guardar o cômodo. Tente de novo."]);
  });
});

describe("cômodos: o campo dos equipamentos", () => {
  it("a busca escreve no formulário; o Outro equipamento abre a busca de novo", () => {
    const p = painel();
    p._form = { where: "casa", room: "sala", rooms: ["sala"] };
    fire(p._renderEquipField(p._form), "Procurar em Sala", "input", { target: { value: "sof" } });
    assert.deepEqual([p._form.equipQ, p._form.equipMore], ["sof", false]);
    p._setForm({ equips: ["sofa"] });
    const v = p._renderEquipField(p._form);
    assert.match(text(v), /^Equipamento Sofá Sala Outro equipamento$/);
    click(v, "Outro equipamento");
    assert.deepEqual([p._form.equipAdding, p._form.equipQ], [true, ""]);
  });

  it("nos Bens: o título diz Bem; tirar o último fica nos Bens", () => {
    const p = painel();
    p._form = { where: "bens", equips: ["carro"] };
    const v = p._renderEquipField(p._form);
    assert.match(text(v), /^Bem Carro/);
    assert.match(text(v), /Outro bem$/);
    click(v, "Tirar Carro");
    assert.deepEqual([p._form.equips, p._form.where, p._form.rooms], [[], "bens", ["bens"]], "a tarefa continua num bem");
    const r = QUARTOS();
    r.itens.push({ id: "moto", nome: "Moto", comodo: "bens" });
    const q = painel(r);
    assert.match(text(q._renderEquipField({ where: "bens", equips: ["carro", "moto"] })), /^Bens Carro/, "dois bens: Bens");
    assert.match(text(q._renderEquipField({ where: "casa", equips: ["sofa", "fogao"] })), /^Equipamentos Sofá/, "dois equipamentos: Equipamentos");
  });

  it("tirar o último equipamento sem cômodo: o cômodo volta a ser o escolhido antes", () => {
    const r = QUARTOS();
    r.itens.push({ id: "escada", nome: "Escada", comodo: "" });
    const p = painel(r);
    p._form = { where: "casa", equips: ["escada"], room: "sala" };
    click(p._renderEquipField(p._form), "Tirar Escada");
    assert.deepEqual([p._form.equips, p._form.room, p._form.rooms], [[], "sala", ["sala"]]);
    p._form = { where: "casa", equips: ["escada"] };
    click(p._renderEquipField(p._form), "Tirar Escada");
    assert.deepEqual([p._form.room, p._form.rooms], [null, []], "sem cômodo antes: nenhum");
  });

  it("sem os cômodos (só os equipamentos), a busca é na casa toda", () => {
    const p = painel({ ...QUARTOS(), on: false });
    p._form = { where: "casa" };
    const v = p._renderEquipField(p._form);
    assert.ok(labels(v, "input").includes("Procurar equipamento"));
  });
});

describe("cômodos: o Onde e o Cômodo do item", () => {
  it("o Onde: Nenhum tira tudo; Casa guarda só os equipamentos da casa; o mesmo de agora não muda nada", () => {
    const p = painel();
    p._form = { where: "bens", equips: ["carro", "sofa"] };
    click(p._renderWhere(p._form), "Casa");
    assert.deepEqual([p._form.where, p._form.equips, p._form.room], ["casa", ["sofa"], null]);
    click(p._renderWhere(p._form), "Nenhum");
    assert.deepEqual([p._form.where, p._form.equips], ["nenhum", []]);
    const antes = { ...p._form };
    click(p._renderWhere(p._form), "Nenhum");
    assert.deepEqual(p._form, antes);
  });

  it("um item novo, sem nada escolhido: Nenhum; só os equipamentos ligados, o Onde segue os itens", () => {
    const p = painel({ ...QUARTOS(), on: false });
    assert.equal(p._whereOf({}), "nenhum");
    assert.equal(p._whereOf({ equips: ["carro"] }), "bens");
    p._form = {};
    click(p._renderWhere(p._form), "Bens");
    assert.deepEqual([p._form.where, p._form.equips, p._form.rooms], ["bens", [], ["bens"]]);
  });

  it("o Cômodo sem o Onde em cima (na janela do item ele vem antes do Prazo); com um cômodo só, sem o Todos", () => {
    const p = painel();
    const v = p._renderRoomField({ where: "casa", rooms: ["sala"] }, false);
    assert.ok(!labels(v).includes("Bens"), "sem o Onde");
    assert.deepEqual(labels(v), ["Nenhum", "Todos", "Sala", "Cozinha"]);
    const um = painel({ ...QUARTOS(), comodos: [{ id: "sala", nome: "Sala" }] });
    assert.deepEqual(labels(um._renderRoomField({ rooms: [] })), ["Nenhum", "Sala"]);
    assert.equal(um._allRooms(undefined), false);
  });

  it("a etiqueta de uma tarefa nos Bens tem o carro; ícone que não existe cai no da lista", () => {
    const p = painel({ ...QUARTOS(), map: { "todo.casa": { "lavar o carro": "bens" } } });
    assert.match(text(p._renderRoomTag("todo.casa", { summary: "Lavar o carro" })), /Bens/);
    assert.ok(render(p._renderRoomTag("todo.casa", { summary: "Lavar o carro" })).html.includes("<svg"));
  });
});

describe("cômodos: o cartão do InventarIA", () => {
  it("desligar cada chave grava o padrão (desligado) e lê o InventarIA de novo; ligar grava ligado", async () => {
    const p = painel({ ...QUARTOS(), bens: true }, { "resolvia/rooms/refresh": () => QUARTOS() });
    Object.assign(p._app_, { rooms_on: true, equips_on: true, bens_on: true });
    const v = p._renderRoomsPanel();
    for (const k of ["Usar cômodos", "Usar equipamentos", "Usar bens"]) await fire(v, k, "change", { target: { checked: false } });
    assert.deepEqual(p.prefs, [{ rooms_on: null }, { equips_on: null }, { bens_on: null }]);
    assert.equal(p.hass.calls.filter((c) => c.type === "resolvia/rooms/refresh").length, 3);
    p.prefs.length = 0;
    for (const k of ["Usar cômodos", "Usar equipamentos"]) await fire(p._renderRoomsPanel(), k, "change", { target: { checked: true } });
    assert.deepEqual(p.prefs, [{ rooms_on: true }, { equips_on: true }]);
  });

  it("o InventarIA sem a área Bens: o Usar bens preso, e tocar nele não faz nada", () => {
    const r = QUARTOS();
    const p = painel({ ...r, comodos: r.comodos.slice(0, 2) });
    p._app_.rooms_on = true;
    const v = p._renderRoomsPanel();
    assert.match(text(v), /O InventarIA não usa bens\./);
    fire(v, "Usar bens", "change", { target: { checked: true } });
    assert.deepEqual(p.prefs, []);
  });

  it("antes de ler o InventarIA (sem nada guardado), e com só o Usar bens: quantos bens", () => {
    const p = painel(null);
    assert.match(text(p._renderRoomsPanel()), /^InventarIA Para ligar um item/);
    const q = painel({ ...QUARTOS(), bens: true, equips_on: false, bens_on: true });
    q._app_.bens_on = true;
    assert.match(text(q._renderRoomsPanel()), /1 bem/);
  });
});
