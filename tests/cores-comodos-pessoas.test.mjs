// ResolvIA 2.169.0: a cor de cada cômodo, a do InventarIA (o dono: "no cadastro de comodos também temos que ter o recurso
// de informar uma cor, igual as categorias, e essa cor deve refletir nos botões dos comodos em todos os apps"; "colocar tipo
// em lugares assim a cor do comodo, igual a lista ao lado"), e de cada pessoa e pet, a da CronologIA ("também termos cores
// para as pessoas e pets e os botões se entenderem nessas cores em todos os apps"): o pontinho na cor, marcado o fundo
// tingido e a borda, a etiqueta como a da lista; o resto da tela na cor do app. O tests/e2e/rv_cores.py confere na tela.
import "./_lit.mjs";
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { render, click, labels, fakeHass, hostOf } from "./_lit.mjs";
import { RoomsMixin } from "../frontend/src/rooms.js";
import { PointsMixin } from "../frontend/src/points.js";
import { colorById, colorVars, PALETTE } from "../frontend/src/util.js";
import { CORES_PESSOAS, pessoasDaCronologia, pessoaPorNome, corDaPessoa } from "../resolvia/rootfs/app/lib/cor-pessoas.js";

const cor = (id, dark = false) => colorVars(colorById(id), dark);
const SVG = String.raw`<svg[^>]*><svg\/><\/svg>`; // um ícone, como o render dos testes o escreve
const Panel = hostOf(RoomsMixin, PointsMixin);
const panel = ({ dark = false, pessoas = [{ nome: "Ana Souza", pet: false, cor: "rosa" }, { nome: "Rex", pet: true, cor: "ouro" }] } = {}) => {
  const p = new Panel(fakeHass());
  p.hass.resolvia = {};
  p._dark = dark;
  p._rooms = {
    on: true,
    equips_on: false,
    encontrado: true,
    comodos: [
      { id: "cozinha", nome: "Cozinha", cor: "laranja" },
      { id: "quarto", nome: "Quarto" }, // um InventarIA antigo: sem cor
      { id: "escritorio", nome: "Escritório", cor: "azul" },
    ],
    itens: [],
    map: { "todo.casa": { "lavar a louca": "cozinha", "arrumar a cama": "quarto", "tirar o po": ["cozinha", "quarto", "escritorio"] } },
    emap: {},
  };
  p._pts = { on: false, points: {}, placar: { ativo: false, participantes: [], pessoas }, espelho: {} };
  return p;
};
const src = readFileSync(new URL("../frontend/src/resolvia-panel.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
const css = readFileSync(new URL("../frontend/src/styles.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");

describe("2.169.0: a cor dos cômodos", () => {
  it("a cor do cômodo vem do InventarIA; sem ela, nada (neutro)", () => {
    const p = panel();
    assert.equal(p._comodoCor("cozinha"), cor("laranja"));
    assert.equal(panel({ dark: true })._comodoCor("cozinha"), cor("laranja", true), "no escuro, a tinta clara");
    assert.equal(p._comodoCor("quarto"), "");
    assert.equal(p._comodoCor("porao"), "");
    assert.equal(p._comodoCor(null), "");
    p._rooms = null;
    assert.equal(p._comodoCor("cozinha"), "", "sem o InventarIA lido");
  });

  it("a etiqueta do cômodo na tarefa: na cor dele, como a da lista ao lado; sem cor e com vários, neutra", () => {
    const p = panel();
    const tag = (s) => render(p._renderRoomTag("todo.casa", { summary: s })).html;
    assert.match(tag("Lavar a louca"), new RegExp(`^<span class="tag room cor" style="${cor("laranja").replace(/[()]/g, "\\$&")}">${SVG}Cozinha</span>$`));
    assert.match(tag("Arrumar a cama"), new RegExp(`^<span class="tag room " style="">${SVG}Quarto</span>$`));
    assert.match(tag("Tirar o po"), new RegExp(`^<span class="tag room" title="[^"]*">${SVG}Todos os cômodos</span>$`), "a casa toda: uma etiqueta neutra");
    assert.equal(tag("Outra"), "");
  });

  it("o Cômodo do item: o botão com cor tem o pontinho e, marcado, o fundo tingido (pick list); o sem cor, a porta", () => {
    const p = panel();
    p._form = { room: "cozinha", rooms: ["cozinha"], equips: [] };
    const f = p._renderRoomField(p._form);
    assert.deepEqual(labels(f), ["Nenhum", "Todos", "Cozinha", "Quarto", "Escritório"]);
    const h = render(f).html;
    assert.ok(h.includes(`<button class="pick room list on" style="${cor("laranja")}" aria-pressed="true"`), h);
    assert.match(h, /<span class="dot"><\/span><span>Cozinha<\/span>/);
    assert.ok(h.includes(`<button class="pick room list " style="${cor("azul")}" aria-pressed="false"`), "Escritório: a cor, desmarcado");
    assert.match(h, new RegExp(`<button class="pick room  " style="" aria-pressed="false" +data-on-click="\\d+">${SVG}<span>Quarto</span>`), "Quarto, sem cor: neutro, com a porta");
    click(f, "Quarto");
    assert.deepEqual(p._form.rooms, ["cozinha", "quarto"]);
  });

  it("Alterar N itens, os grupos de Agrupar por › Cômodo e Fotos e mensagens usam a mesma cor", () => {
    assert.ok(src.includes("${this._houseRooms().map((c) => this._roomPick(c, (f.setRooms || locked) && rooms.includes(c.id), locked, () => toggleRoom(c.id)))}"), "Alterar N itens › Cômodo");
    assert.equal(src.split("icon: this._comodoIc(id), tile: this._comodoCor(id), rows: by.get(id)").length - 1, 2, "os grupos da lista e de Tarefas");
    assert.equal(src.split('<span class="tile" style=${g.tile || ""}>${icon(g.icon)}</span>').length - 1, 2, "o ícone do grupo com a cor dele");
    assert.ok(src.includes('<label class="imp-dest imp-room ${it.room ? "" : "none"}" style=${this._comodoCor(it.room)}>'), "Fotos e mensagens: o cômodo de cada item");
    assert.ok(src.includes('${icon(this._comodoIc(it.room))}<span class="dname">'), "2.177.0 (RE-T30): com o ícone do lugar, como na etiqueta do item");
    assert.match(css, /\.tag\.room\.cor \{\n {4}border-color: transparent;\n {4}background: var\(--cs\);\n {4}color: var\(--ci\);\n {2}\}/);
    assert.match(css, /\.panel\.search-list > \.grp-h \.tile\[style\*="--cs"\] \{\n {4}background: var\(--cs\);\n {4}color: var\(--ci\);/);
  });
});

describe("2.169.0: a cor das pessoas e pets (a da CronologIA)", () => {
  it("pelo nome inteiro ou pelo primeiro, de uma pessoa só; sem a CronologIA, neutro", () => {
    const p = panel();
    assert.equal(p._pessoaCor("Ana Souza"), cor("rosa"));
    assert.equal(p._pessoaCor("ana"), cor("rosa"), "o primeiro nome");
    assert.equal(p._pessoaCor("REX"), cor("ouro"), "o pet");
    assert.equal(p._pessoaCor("Beto"), "");
    p._pts = { on: false, placar: null };
    assert.equal(p._pessoaCor("Ana Souza"), "", "sem a CronologIA");
    p._pts = null;
    assert.equal(p._pessoaCor("Ana Souza"), "");
  });

  it("Quem fez?: o avatar de cada um na cor dele", () => {
    const p = panel();
    p._form = { title: "Lavar a louça", points: 5, participantes: ["Ana Souza", "Beto"], run: () => {} };
    const h = render(p._renderWhoSheet()).html;
    assert.ok(h.includes(`<button class="who-btn" style="${cor("rosa")}"`), h);
    assert.match(h, /<button class="who-btn" style="" data-on-click="\d+"><span class="who-av">B<\/span><b>Beto<\/b>/);
    assert.match(css, /\.who-btn\[style\*="--cs"\] \.who-av \{\n {4}background: var\(--cs\);\n {4}color: var\(--ci\);/);
  });

  it("De quem é (Personalizar e Tarefas › Filtros), Quem recebe e Agrupar por › De quem é", () => {
    const pick = 'class="pick ${cor ? "list" : ""} ${on ? "on" : ""}" style=${cor} role="radio" aria-checked=${on ? "true" : "false"}';
    assert.equal(src.split(pick).length - 1, 3, "os dois De quem é e, no mesmo desenho, a Lista do Relatório (2.182.1)");
    assert.equal(src.split('const cor = n ? this._pessoaCor(n) : "";').length - 1, 2, "Todos fica neutro");
    assert.equal(src.split('${cor ? html`<span class="dot"></span>` : icon(n ? "user-round" : "users")}').length - 1, 2, "o pontinho no lugar do ícone");
    assert.ok(src.includes('class="dw ${isOn(p) ? "on" : ""} ${p.phone ? "" : "off"} ${this._pessoaCor(p.name) ? "cor" : ""}" style=${this._pessoaCor(p.name)}'), "Quem recebe");
    assert.ok(src.includes('gruposDeQuem(results).map((g) => (g.id === "quem:" ? g : { ...g, tile: this._pessoaCor(g.name) }))'), "o grupo de cada pessoa; De todos neutro");
    assert.match(css, /\.due-who \.dw\.cor\.on \{\n {4}border-color: var\(--c\);\n {4}background: var\(--cs\);/);
  });
});

describe("2.169.0: lib/cor-pessoas.js (igual na CronologIA e no MemorIA)", () => {
  it("a lista limpa do integracao.json da CronologIA e a cor pelo nome", () => {
    assert.deepEqual(CORES_PESSOAS, PALETTE.map((c) => c.id), "a paleta da tela");
    const j = { pessoas: [{ nome: " Ana ", pet: false, cor: "rosa" }, { nome: "Rex", pet: true, cor: "ouro" }, { nome: "ana", cor: "azul" }, { nome: "Zé", cor: "roxo" }, { nome: "", cor: "rosa" }, null, { nome: 3, cor: "rosa" }, { nome: "Beto", pet: "sim", cor: "menta" }] };
    assert.deepEqual(pessoasDaCronologia(j), [{ nome: "Ana", pet: false, cor: "rosa" }, { nome: "Rex", pet: true, cor: "ouro" }, { nome: "Beto", pet: false, cor: "menta" }]);
    assert.deepEqual(pessoasDaCronologia({}), []);
    assert.deepEqual(pessoasDaCronologia(null), []);
    assert.equal(pessoasDaCronologia({ pessoas: Array.from({ length: 90 }, (_, i) => ({ nome: `P${i}`, cor: "rosa" })) }).length, 80, "até 80");
    assert.equal(pessoasDaCronologia({ pessoas: [{ nome: "x".repeat(60), cor: "rosa" }] })[0].nome.length, 40);
    const lista = pessoasDaCronologia(j);
    assert.equal(corDaPessoa(lista, "ANA"), "rosa");
    assert.equal(corDaPessoa(lista, "Zé"), "", "sem achar: neutro");
    assert.equal(corDaPessoa([{ nome: "Lia", cor: "nada" }], "Lia"), "", "uma cor fora da paleta: neutro");
  });

  it("acha a pessoa pelo nome inteiro sem acento; senão pelo primeiro nome, se for um só", () => {
    const lista = [{ nome: "Ana Souza", cor: "azul" }, { nome: "Beto", cor: "verde" }, { nome: "Beto Lima", cor: "rosa" }, { name: "Rex", cor: "ouro" }];
    assert.equal(pessoaPorNome(lista, "Ána SOUZA").cor, "azul");
    assert.equal(pessoaPorNome(lista, "ana").cor, "azul");
    assert.equal(pessoaPorNome(lista, "Beto").cor, "verde", "o nome inteiro vem antes");
    assert.equal(pessoaPorNome(lista, "Beto Silva"), null, "dois Betos: neutro");
    assert.equal(pessoaPorNome(lista, " rex ").cor, "ouro");
    assert.equal(pessoaPorNome(lista, ""), null);
    assert.equal(pessoaPorNome(null, "Ana"), null);
    assert.equal(pessoaPorNome([null, { nome: "Ana" }], "Ana").nome, "Ana");
  });
});
