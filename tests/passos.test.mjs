// 2.188.0 (a ideia RE-N02; o dono: "começa por todas do resolvia"): os passos dentro da tarefa. O que o servidor guarda (store.js),
// a lista colada, o que outro aparelho mudou no meio e a tela (passos.js). Tarefas inventadas.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { render, text } from "./_lit.mjs"; // antes da tela: o Lit pede um HTMLElement
import { Store, normalize, passosList, MAX_PASSOS } from "../resolvia/rootfs/app/lib/store.js";
import { leLista, passosOk, juntaPassos, quantosPassos } from "../frontend/src/passos.js";
import { telaDe } from "./_painel.mjs";
import { tmpDir, fakeLog } from "./_helpers.mjs";

const CASA = "todo.casa";
const p = (t, f = false) => ({ t, f });
const nova = () => new Store(tmpDir("resolvia-passos-"), fakeLog());

describe("o que o servidor guarda", () => {
  it("cada passo com o texto limpo, sem os vazios nem os repetidos, até o limite", () => {
    assert.deepEqual(passosList(["  Comprar  a tinta ", "", "COMPRAR A TINTA", { t: "Lixar", f: true }, { t: "Pintar", f: 1 }, null, 7]), [p("Comprar a tinta"), p("Lixar", true), p("Pintar"), p("7")]);
    assert.deepEqual(passosList("Comprar"), []);
    assert.equal(passosList(Array.from({ length: 90 }, (_, i) => `Passo ${i}`)).length, MAX_PASSOS);
    assert.equal(passosList(["x".repeat(500)])[0].t.length, 200);
  });

  it("põe, risca, volta e tira; com outro nome, vão junto", () => {
    const s = nova();
    s.setPassos(CASA, "Pintar o quarto", ["Comprar a tinta", "Lixar"]);
    assert.deepEqual(s.marcaPasso(CASA, "pintar o QUARTO", "lixar", true), [p("Comprar a tinta"), p("Lixar", true)]);
    assert.deepEqual(s.marcaPasso(CASA, "Pintar o quarto", "Lixar", true), [p("Comprar a tinta"), p("Lixar", true)], "já estava");
    assert.equal(s.marcaPasso(CASA, "Pintar o quarto", "Envernizar", true), null);
    s.setPassos(CASA, "Pintar a sala", s.passosFor(CASA, "Pintar o quarto"), "Pintar o quarto");
    assert.deepEqual([s.passosFor(CASA, "Pintar o quarto"), s.passosFor(CASA, "Pintar a sala").length], [[], 2]);
    assert.equal(s.limpaPassos(CASA, "Pintar a sala"), true, "a que se repete volta com eles por fazer");
    assert.equal(s.limpaPassos(CASA, "Pintar a sala"), false, "nada feito: nada a mudar");
    s.setPassos(CASA, "Pintar a sala", []);
    assert.deepEqual(s.passos, {});
    assert.throws(() => s.setPassos("light.sala", "x", ["y"]), /to-do/);
    assert.throws(() => s.setPassos(CASA, " ", ["y"]), /name/);
  });

  it("a tarefa apagada, a lista que trocou de id e o Começar do zero", () => {
    const s = nova();
    s.setPassos(CASA, "Pintar", ["Lixar"]);
    s.setPassos(CASA, "Regar", ["Encher o regador"]);
    s.forgetTask(CASA, "pintar");
    assert.deepEqual(Object.keys(s.passos[CASA]), ["regar"]);
    s.renameLists({ [CASA]: "todo.lar" });
    assert.deepEqual(s.passosFor("todo.lar", "Regar"), [p("Encher o regador")]);
    assert.equal(s.erase().passos, 1);
    assert.deepEqual(s.passos, {});
  });

  it("um arquivo com qualquer coisa no lugar deles", () => {
    assert.deepEqual(normalize({ passos: { [CASA]: { Pintar: ["Lixar", { t: "Pintar", f: true }], vazio: [], ruim: "x" }, "light.y": { a: ["b"] }, "todo.x": null } }).passos, { [CASA]: { pintar: [p("Lixar"), p("Pintar", true)] } });
    assert.deepEqual(normalize({ passos: [1] }).passos, {});
  });
});

describe("a lista colada e o que outro aparelho mudou", () => {
  it("uma linha por passo, sem o tracinho, o número e a caixinha; a marcada fica feita", () => {
    assert.deepEqual(leLista("- Comprar a tinta\n2) Lixar\r\n\n• [x] Tirar os móveis\n[ ] Pintar\n☑ Forrar o chão\n3 demãos de tinta\n1.5 litro de tinta"), [
      p("Comprar a tinta"), p("Lixar"), p("Tirar os móveis", true), p("Pintar"), p("Forrar o chão", true), p("3 demãos de tinta"), p("1.5 litro de tinta"),
    ]);
    assert.equal(quantosPassos([p("a", true), p("b")]), "1 de 2");
    assert.deepEqual(passosOk(null), []);
  });

  it("ao salvar: o que o outro riscou, pôs ou tirou vale; onde os dois mexeram, vale o daqui", () => {
    const antes = [p("A"), p("B"), p("C"), p("D")];
    // daqui: tirou o C, riscou o D, pôs o E; de lá: riscou o A, tirou o B e o D, pôs o F
    assert.deepEqual(juntaPassos(antes, [p("A"), p("B"), p("D", true), p("E")], [p("A", true), p("C"), p("F")]), [p("A", true), p("D", true), p("E"), p("F")]);
    assert.deepEqual(juntaPassos(antes, antes, antes), antes);
    assert.deepEqual(juntaPassos([], [p("A")], []), [p("A")]);
  });
});

describe("a tela", () => {
  const LISTAS = () => ({ [CASA]: { nome: "Casa", itens: [{ summary: "Pintar o quarto" }, { summary: "Regar" }] } });
  const tela = (passos = { [CASA]: { "pintar o quarto": [p("Comprar a tinta", true), p("Lixar"), p("Pintar")] } }, mais = []) => {
    const t = telaDe(LISTAS(), { mais: ["_notesOn", "_renderItemSheet", "_renderDetalhes", "_detalhesDiz", ...mais] });
    const pedidos = [];
    let no = structuredClone(passos);
    Object.assign(t, { _passos: structuredClone(passos), _haptic() {}, _canImport: () => false, _oQueFalta: () => null, _timeBox: () => null, toasts: [], _showToast: (x) => t.toasts.push(x), _openSheet: (n, f) => ((t._sheet = n), (t._form = f)), _fechar: () => t._closeSheet() });
    t.hass = {
      ...t.hass,
      callWS: async (m) => {
        pedidos.push(m);
        if (t.cai) throw t.cai;
        if (m.type === "resolvia/passos/marcar") no[m.entity_id][m.summary.toLowerCase()].find((x) => x.t === m.passo).f = m.feito;
        if (m.type === "resolvia/passos/set") no = { [m.entity_id]: { [m.summary.toLowerCase()]: m.passos } };
        return { passos: structuredClone(no) };
      },
    };
    t.mandou = pedidos;
    return t;
  };
  const casa = (t) => t._list(CASA);

  it("na lista: «1 de 3» na tarefa, e o toque abre a janela Passos; a sem passos abre o Editar", () => {
    const t = tela();
    const linha = render(t._renderItem(casa(t), t.item(CASA, "Pintar o quarto")));
    assert.match(linha.html, /tag passos/);
    assert.match(text(t._renderItem(casa(t), t.item(CASA, "Pintar o quarto"))), /1 de 3/);
    assert.doesNotMatch(text(t._renderItem(casa(t), t.item(CASA, "Regar"))), / de /);
    t._abreTarefa(casa(t), t.item(CASA, "Pintar o quarto"));
    assert.deepEqual([t._sheet, t._form.nome], ["passos", "Pintar o quarto"]);
    t._abreTarefa(casa(t), t.item(CASA, "Regar"));
    assert.deepEqual([t._sheet, t._form.mode, t._form.passos], ["item", "edit", []]);
    t._abreTarefa(casa(t), { ...t.item(CASA, "Pintar o quarto"), status: "completed" });
    assert.equal(t._sheet, "item", "a concluída abre o Editar");
  });

  it("a janela: cada toque risca na hora e grava; sem conexão, volta como estava, com o motivo", async () => {
    const t = tela();
    t._abreTarefa(casa(t), t.item(CASA, "Pintar o quarto"));
    assert.match(text(t._renderPassos()), /Passos Pintar o quarto 1 de 3 Comprar a tinta Lixar Pintar Editar item Concluir/);
    await t._marcaPasso(casa(t), "Pintar o quarto", t._passosOf(CASA, "Pintar o quarto")[1]);
    assert.deepEqual(t.mandou.at(-1), { type: "resolvia/passos/marcar", entity_id: CASA, summary: "Pintar o quarto", passo: "Lixar", feito: true });
    assert.match(text(t._renderPassos()), /2 de 3/);
    t.cai = Object.assign(new Error("x"), { code: "disconnected" });
    await t._marcaPasso(casa(t), "Pintar o quarto", t._passosOf(CASA, "Pintar o quarto")[1]);
    assert.match(text(t._renderPassos()), /2 de 3/);
    assert.equal(t.toasts.length, 1);
    t.cai = Object.assign(new Error("Este passo não está mais na tarefa."), { code: "gone" });
    const n = t.mandou.length;
    await t._marcaPasso(casa(t), "Pintar o quarto", t._passosOf(CASA, "Pintar o quarto")[2]);
    await new Promise((r) => setImmediate(r));
    assert.deepEqual(t.mandou.slice(n).map((m) => m.type), ["resolvia/passos/marcar", "resolvia/passos/get"], "saiu em outro aparelho: lê de novo");
    t._items.set(CASA, []);
    assert.doesNotMatch(text(t._renderPassos()), /Concluir/, "a tarefa saiu da lista");
  });

  it("o Concluir da janela conclui a tarefa; o Editar item abre com os passos", async () => {
    const t = tela();
    const item = t.item(CASA, "Pintar o quarto");
    const feitos = [];
    t._toggle = (l, i) => feitos.push([l.id, i.summary]);
    t._abreTarefa(casa(t), item);
    await t._concluiDosPassos(casa(t), item);
    assert.deepEqual([t._sheet, feitos], [null, [[CASA, "Pintar o quarto"]]]);
    t._openEdit(casa(t), item);
    assert.equal(t._form.passos.length, 3);
    assert.match(render(t._renderItemSheet()).html, /passos-campo[\s\S]*· 1 de 3/);
  });

  it("o campo: o Enter põe a linha de baixo, o Backspace tira a vazia, a lista colada vira uma linha para cada", async () => {
    const t = tela();
    const focos = [];
    t._focaPasso = (i, teclado) => focos.push([i, teclado]);
    t._openAdd(CASA);
    assert.match(text(t._renderPassosField(t._form)), /Passos · Nenhum Adicionar passo/);
    t._novoPasso(0);
    t._novoPasso(1);
    assert.deepEqual([t._form.passos, focos.splice(0)], [[p("")], [[0, false], [0, false]]], "uma linha vazia só");
    const tecla = (key, i, mais = {}) => {
      const e = { key, ...mais, parou: 0, preventDefault: () => e.parou++ };
      t._teclaPasso(e, i);
      return e.parou;
    };
    assert.equal(tecla("Enter", 0), 1);
    assert.equal(t._form.passos.length, 1, "vazia, o Enter não põe outra");
    t._setForm({ passos: [p("Lixar"), p("Pintar")] });
    assert.equal(tecla("Enter", 0), 1);
    assert.deepEqual([t._form.passos.map((x) => x.t), focos.splice(0)], [["Lixar", "", "Pintar"], [[1, true]]]);
    assert.equal(tecla("Backspace", 1), 1);
    assert.deepEqual([t._form.passos.map((x) => x.t), focos.splice(0)], [["Lixar", "Pintar"], [[0, true]]]);
    assert.equal(tecla("Backspace", 1) + tecla("a", 0) + tecla("Enter", 0, { isComposing: true }) + tecla("Enter", 0, { shiftKey: true }), 0);
    const cola = (s, i) => {
      const e = { clipboardData: { getData: () => s }, parou: 0, preventDefault: () => e.parou++ };
      t._colaPassos(e, i);
      return e.parou;
    };
    assert.equal(cola("uma linha só", 0), 0, "entra no texto, como sempre");
    assert.equal(cola("- Forrar o chão\n- Lixar\n- Limpar", 0), 1);
    assert.deepEqual(t._form.passos.map((x) => x.t), ["Lixar", "Forrar o chão", "Limpar", "Pintar"]);
    assert.match(text(t._renderPassosField(t._form)), /· 4 /);
    assert.match(t._detalhesDiz(t._form), /4 passos/);
  });

  it("gravar: só quando mudou, ou com outro nome; recusado, o aviso diz o quê", async () => {
    const t = tela();
    const era = t._passosOf(CASA, "Pintar o quarto");
    await t._saveTaskPassos(CASA, "Pintar o quarto", { passos: era, passosOrig: era });
    assert.equal(t.mandou.length, 0);
    await t._saveTaskPassos(CASA, "Pintar a sala", { passos: era, passosOrig: era }, "Pintar o quarto");
    assert.equal(t.mandou[0].previous_summary, "Pintar o quarto");
    t.cai = Object.assign(new Error("Não deu."), { code: "x" });
    await t._setTaskPassos(CASA, "Pintar a sala", []);
    assert.match(t.toasts[0], /Não consegui guardar os passos/);
    await t._loadPassos();
    assert.equal(t._passosOf(CASA, "Pintar a sala").length, 3, "sem resposta, ficam os de antes");
    t.hass = { ...t.hass, resolvia: undefined };
    await t._loadPassos();
    await t._setTaskPassos(CASA, "x", []);
    assert.equal(t.mandou.length, 3);
  });
});
