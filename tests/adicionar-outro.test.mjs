// ResolvIA 2.156.0 (o dono, com o print do Novo investimento do GerencIA: "Esse adicionar e abrir outro é muito legal, faz para
// todos os apps"): na janela da tarefa nova, o Adicionar e abrir outro (com contorno, ao lado do Adicionar) adiciona e deixa a
// mesma janela aberta, limpa, na mesma lista, no mesmo cômodo e com os mesmos equipamentos; sem fechar, o Voltar continua
// certo. Na janela aberta por outro app (o Adicionar do CorrerIA), não aparece: ela fecha ao salvar. Tarefas inventadas.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { painel, doPainel } from "./_painel.mjs"; // 2.175.0: as funções de verdade (salvar.js), e não o código tirado do painel

const src = readFileSync(new URL("../frontend/src/resolvia-panel.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");

/** A tela com a lista Casa e um Home Assistant de mentira, que aceita (ok) ou não o que se manda; feito: o que foi mandado. */
function tela(ok = true) {
  const t = painel();
  t.feito = [];
  const manda = (x) => {
    t.feito.push(x);
    if (!ok) throw new Error("Não foi desta vez");
  };
  t._rooms = { on: true, equips_on: true, comodos: [{ id: "sala", nome: "Sala" }], itens: [{ id: "e1", nome: "Ar", comodo: "sala" }], map: {}, emap: {} };
  t.hass = {
    states: { "todo.casa": { state: "0", attributes: { friendly_name: "Casa", supported_features: 127 } } },
    entities: {},
    devices: {},
    resolvia: {},
    callWS: async (m) => {
      if (m.type === "resolvia/prefs/get") return { lists: {}, app: {} };
      manda([m.type, m.summary || m.name]);
      return t._rooms;
    },
    callService: async (_, s, d) => manda([s, d.item]),
  };
  t._items.set("todo.casa", []);
  return t;
}

describe("2.156.0: Adicionar e abrir outro", () => {
  it("adiciona e abre a janela de novo, limpa, na mesma lista e com o mesmo cômodo, sem fechar", async () => {
    const t = tela();
    t._openAdd("todo.casa", { summary: "  Trocar a lâmpada ", room: "sala", equips: ["e1"] });
    t._closeSheet = () => assert.fail("fechou");
    await t._saveItem(true);
    assert.deepEqual(t.feito, [["add_item", "Trocar a lâmpada"], ["resolvia/rooms/set", "Trocar a lâmpada"], ["resolvia/equips/set", "Trocar a lâmpada"]]);
    assert.deepEqual([t._sheet, t._form.summary, t._form.target, t._form.room, t._form.equips], ["item", "", "todo.casa", "sala", ["e1"]]);
    assert.deepEqual([t.janela, t.toasts], [["adicionado: Trocar a lâmpada"], ["Adicionado. Pode adicionar o próximo."]]);
  });

  it("sem dar certo, sem o aviso, e a janela fica com o que foi escrito (2.175.0); o Adicionar de sempre fecha a janela", async () => {
    let t = tela(false);
    t._openAdd("todo.casa", { summary: "Trocar a lâmpada" });
    await t._saveItem(true);
    assert.deepEqual([t.feito, t.toasts, t.janela.includes("adicionado: Trocar a lâmpada")], [[["add_item", "Trocar a lâmpada"]], [], false]);
    assert.deepEqual([t._sheet, t._form.summary, t.aviso], ["item", "Trocar a lâmpada", "Não foi desta vez"]);
    t = tela();
    t._openAdd("todo.casa", { summary: "Trocar a lâmpada" });
    await t._saveItem();
    assert.deepEqual([t._sheet, t.janela], [null, ["salvando", "salvo: Trocar a lâmpada"]]);
  });

  it("o botão só ao adicionar (2.157.0: também na janela de outro app), com contorno, antes do Adicionar", () => {
    assert.match(src, /\$\{f\.mode === "add"\n\s+\? html`<button class="btn outline outro" \?disabled=\$\{!!f\.busy\} @click=\$\{\(\) => this\._saveItem\(true\)\}>\$\{this\._icSalva\(f, "outro", "plus"\)\}Adicionar e abrir outro<\/button>`\n\s+: nothing\}\n\s+<button class="btn primary" \?disabled=\$\{!!f\.busy\} @click=\$\{\(\) => this\._saveItem\(\)\}>/);
  });
});

/** A mesma tela com a Nova lista aberta (a cor que menos listas usam é a verde). */
function telaDaLista(ok = true) {
  const t = tela(ok);
  t._corMenosUsada = () => "verde";
  t._openSheet("lista", { name: " Mercado ", color: "azul" });
  return t;
}

describe("2.157.0: Adicionar e abrir outro também na Nova lista e na janela do CorrerIA", () => {
  // o dono: "Cadê os adicionar e abrir outra? Tem um monte de lugar faltando"
  it("cria a lista e a janela fica, limpa, com a próxima cor livre; na janela do CorrerIA, o adicionado", async () => {
    const t = telaDaLista();
    t._closeSheet = () => assert.fail("fechou");
    await t._saveNovaLista(true);
    assert.deepEqual([t.feito, t.janela, t.toasts], [[["resolvia/lists/create", "Mercado"]], ["adicionado: Mercado"], ["Adicionado. Pode adicionar o próximo."]]);
    assert.deepEqual([t._sheet, t._form.name, t._form.color], ["lista", "", "verde"]);
  });

  it("sem dar certo, a janela fica com o que estava; o Adicionar de sempre fecha", async () => {
    let t = telaDaLista(false);
    await t._saveNovaLista(true);
    assert.deepEqual([t._sheet, t._form.name, t._form.color, t.aviso], ["lista", " Mercado ", "azul", "Não foi desta vez"]);
    assert.ok(!t.janela.includes("adicionado: Mercado"));
    t = telaDaLista();
    await t._saveNovaLista();
    assert.deepEqual([t._sheet, t.janela, t.toasts], [null, ["salvando", "salvo: Mercado"], ["Lista criada: Mercado"]]);
  });

  it("o botão da Nova lista, com contorno, antes do Adicionar; o adicionado na janela", () => {
    assert.match(src, /<button class="btn outline outro" \?disabled=\$\{!!f\.busy\} @click=\$\{\(\) => this\._saveNovaLista\(true\)\}>\$\{this\._icSalva\(f, "outro", "plus"\)\}Adicionar e abrir outro<\/button>\n\s+<button class="btn primary" \?disabled=\$\{!!f\.busy\} @click=\$\{\(\) => this\._saveNovaLista\(\)\}>/);
    const jan = readFileSync(new URL("../frontend/src/janela.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
    assert.match(jan, /_janelaAdicionou\(nome\) \{\n\s+const j = this\._janela;\n\s+if \(!j\) return;\n\s+this\._janelaAvisa\(nome \? \{ novo: "adicionado", tipo: j\.tipo, nome \}/);
  });
});

describe("2.157.0: o Abrir tudo também com um grupo só (o Agrupar por Nenhum)", () => {
  // o dono: "Abrir e fechar tudo deve sempre aparecer, mesmo quando marcado nenhum, padrão, todos os apps"
  it("o data-min é 1 de início, também nas Configurações", () => {
    assert.match(src, /_dobrarTudo\(cabecas, linha = true, min = 1, todas = false\)/);
    assert.match(src, /this\._dobrarTudo\("\.panel > \.mais-head", false, 1, true\)/);
    assert.doesNotMatch(src, /_dobrarTudo\([^)]*, 2[,)]/);
  });
});

describe("2.157.3: Adicionar e abrir outro também no que a IA leu", () => {
  // o dono: "Já falei 200x que vale pra tudo"
  function leu(parent = null) {
    const t = tela();
    t._openSheet("import", { step: "review", target: "todo.casa", text: "pilhas e lâmpada", images: [{}], items: [{ text: "Comprar pilhas", on: true }, { text: "Trocar a lâmpada", on: true }, { text: "Outra", on: false }] });
    t._parentSheet = parent;
    t._releaseImages = () => t.feito.push("solta");
    return t;
  }

  it("adiciona as marcadas e volta para as opções, limpo, na mesma lista; a janela não fecha", async () => {
    const t = leu();
    t._closeSheet = () => assert.fail("fechou");
    await t._importAdd(true);
    assert.deepEqual([t.feito, t.janela, t.toasts], [[["add_item", "Comprar pilhas"], ["add_item", "Trocar a lâmpada"], "solta"], ["adicionado: 2 itens"], ["Adicionado. Pode adicionar o próximo."]]);
    assert.deepEqual([t._form.step, t._form.text, t._form.items, t._form.target], ["pick", "", [], "todo.casa"]);
  });

  it("aberta de dentro de outra janela, ou o Adicionar de sempre: fecha como antes", async () => {
    const t = leu({ sheet: "item" });
    await t._importAdd(true);
    assert.deepEqual([t._sheet, t.janela, t.toasts], [null, ["salvando", "salvo: 2 itens"], ["2 itens adicionados em Casa"]]);
  });

  it("o botão com contorno, antes do Adicionar, fora da janela aberta de dentro de outra", () => {
    assert.match(src, /\$\{this\._parentSheet \? nothing : html`<button class="btn outline outro" \?disabled=\$\{!chosen \|\| !!f\.busy\} @click=\$\{\(\) => this\._importAdd\(true\)\}>\$\{this\._icSalva\(f, "outro", "plus"\)\}Adicionar e abrir outro<\/button>`\}\n\s+<button class="btn primary" \?disabled=\$\{!chosen \|\| !!f\.busy\} @click=\$\{\(\) => this\._importAdd\(\)\}>/);
  });
});

describe("2.185.6: a janela aberta na ficha de um item do InventarIA", () => {
  const pronta = async (equip, { rooms, le = {} } = {}) => {
    const t = tela();
    const pronto = new Function(`return { ${doPainel("_novoPronto")} }`)()._novoPronto;
    Object.assign(t, { _janela: { equip }, lidas: [], _loadRooms: async (tipo) => (t.lidas.push(tipo), Object.assign(t._rooms, le)) });
    if (rooms !== undefined) t._rooms = rooms;
    await pronto.call(t);
    return t;
  };
  it("um item que ela não conhece: lê o InventarIA de novo antes de abrir, e ele vem escolhido", async () => {
    const t = await pronta("e2", { le: { itens: [{ id: "e2", nome: "Cafeteira", comodo: "sala" }] } });
    assert.deepEqual([t.lidas, t._equipOf("e2").nome], [["resolvia/rooms/refresh"], "Cafeteira"]);
  });
  it("também sem item nenhum na última leitura; com o que ela conhece, ou com a opção desligada, não lê", async () => {
    assert.equal((await pronta("e2", { rooms: { on: true, equips_on: true, comodos: [], itens: [] } })).lidas.length, 1);
    assert.equal((await pronta("e1")).lidas.length, 0);
    assert.equal((await pronta("e1", { rooms: { on: true, equips_on: false, comodos: [], itens: [] } })).lidas.length, 0);
  });
});
