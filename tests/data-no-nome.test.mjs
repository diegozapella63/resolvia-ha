// 2.186.0 (a ideia RE-N03, «A data escrita no nome»): o que é prazo, o que é do nome, e o Novo item que segue o que a pessoa
// escreve (frontend/src/data-no-nome.js, igual no CronologIA). O dia dos testes: sábado, 26/12/2026, 9h.
import "./_lit.mjs";
import { describe, it, mock } from "node:test";
import assert from "node:assert/strict";
import { html } from "../frontend/vendor/lit-all.min.js";
import { achaData, fundoMarcado, rolaFundo, estilosMarca } from "../frontend/src/data-no-nome.js";
import { render, text } from "./_lit.mjs";
import { painel } from "./_painel.mjs";
import { local } from "./_helpers.mjs";

const now = local(2026, 12, 26, 9);
const acha = (t, o = {}) => achaData(t, { now, ...o });

const SIM = [
  ["Ligar para o dentista sexta às 10h", "2027-01-01", "10:00", "Ligar para o dentista"],
  ["Pagar o boleto até sexta", "2027-01-01", null, "Pagar o boleto"],
  ["Amanhã ligar para a Ana", "2026-12-27", null, "Ligar para a Ana"],
  ["Comprar pão amanhã cedo", "2026-12-27", null, "Comprar pão cedo"],
  ["Buscar o Davi hoje às 18:30", "2026-12-26", "18:30", "Buscar o Davi"],
  ["Buscar o Davi às 18h30 hoje", "2026-12-26", "18:30", "Buscar o Davi"],
  ["Reunião na segunda com o Beto", "2026-12-28", null, "Reunião com o Beto"],
  ["Segunda-feira levar o carro", "2026-12-28", null, "Levar o carro"],
  ["Sexta: ligar para o banco", "2027-01-01", null, "Ligar para o banco"],
  ["Entregar o relatório dia 15", "2027-01-15", null, "Entregar o relatório"],
  ["Entregar o relatório até o dia 28", "2026-12-28", null, "Entregar o relatório"],
  ["Pagar o IPTU 15/01", "2027-01-15", null, "Pagar o IPTU"],
  ["Pagar o IPTU em 5/2", "2027-02-05", null, "Pagar o IPTU"],
  ["Pagar o IPTU 15/01/2027", "2027-01-15", null, "Pagar o IPTU"],
  ["Festa da Ana 15 de fevereiro às 3 da tarde", "2027-02-15", "15:00", "Festa da Ana"],
  ["Festa da Ana 1º de março", "2027-03-01", null, "Festa da Ana"],
  ["Trocar o filtro daqui a 2 semanas", "2027-01-09", null, "Trocar o filtro"],
  ["Trocar o filtro daqui a três dias", "2026-12-29", null, "Trocar o filtro"],
  ["Ver o seguro na semana que vem", "2026-12-28", null, "Ver o seguro"],
  ["Ver o seguro mês que vem", "2027-01-01", null, "Ver o seguro"],
  ["Lavar o carro no fim de semana", "2026-12-26", null, "Lavar o carro"],
  ["Fechar as contas até o fim do mês", "2026-12-31", null, "Fechar as contas"],
  ["Tomar o remédio às 8 da noite", "2026-12-26", "20:00", "Tomar o remédio"],
  ["Tomar o remédio às 8h", "2026-12-27", "08:00", "Tomar o remédio"],
  ["Almoço com a Carla domingo ao meio-dia", "2026-12-27", "12:00", "Almoço com a Carla"],
  ["Comprar gelo sábado que vem", "2027-01-02", null, "Comprar gelo"],
  ["Dentista terça, 14h", "2026-12-29", "14:00", "Dentista"],
  ["Dentista terça às 14", "2026-12-29", "14:00", "Dentista"],
  ["Dentista quarta de manhã", "2026-12-30", null, "Dentista de manhã"],
  ["Dentista quarta à noite às 8h", "2026-12-30", "20:00", "Dentista"],
  ["Ligar para a escola depois de amanhã", "2026-12-28", null, "Ligar para a escola"],
  ["Levar o Davi na quinta para a escola", "2026-12-31", null, "Levar o Davi para a escola"],
  ["Reservar o hotel para o próximo sábado", "2027-01-02", null, "Reservar o hotel"],
  ["Consulta às 10h de quinta", "2026-12-31", "10:00", "Consulta"],
  ["Pagar a luz, amanhã.", "2026-12-27", null, "Pagar a luz."],
];
const NAO = [
  "Pão de segunda",
  "Segunda via do boleto",
  "Pagar a segunda parcela",
  "Conferir a reunião de sexta",
  "Regar as plantas toda sexta",
  "Colocar 1/2 xícara de açúcar",
  "Comprar tubo de 3/4 de polegada",
  "Comprar cano 3/4",
  "Ver a nota fiscal de 10/11/2026",
  "Fazer o almoço de amanhã",
  "Hoje",
  "Amanhã às 10h",
  "Ligar hoje ou amanhã",
  "Abrir das 8h às 18h",
  "Comprar 10 ovos",
  "Buscar as 3 caixas",
  "Comprar 2h de estacionamento",
  "Terça parte da herança",
  "Quinta da Ana",
  "Sexta edição do livro",
  "Trocar a quarta lâmpada",
  "Férias de 10/01 a 20/01",
  "Férias dia 10 a 20",
  "Rever o que faço hoje em dia",
  "Ler Uma sexta-feira muito louca",
  "Comprar 24/7",
  "Hotel a 2h de São Paulo",
  "Pagar o IPTU 15/01/2020",
  "Conta do dia 15",
  "Todo dia 5 pagar a luz",
  "Pôr na segunda gaveta",
  "Consertar a 2ª porta"
];

describe("a data escrita no nome", () => {
  for (const [t, date, time, nome] of SIM) {
    it(`«${t}»`, () => {
      const a = acha(t);
      assert.deepEqual(a && [a.date, a.time, a.nome], [date, time, nome]);
      assert.equal(t.slice(a.ini, a.fim), a.trecho, "o trecho marcado é o do texto da pessoa");
    });
  }
  it("o que é do nome fica no nome", () => {
    for (const t of NAO) assert.equal(acha(t), null, t);
  });
  it("na sexta, «sexta» é a da outra semana; a data que já passou é a do ano que vem", () => {
    const sexta = local(2027, 1, 1, 9);
    assert.equal(acha("Ligar sexta", { now: sexta }).date, "2027-01-08");
    assert.equal(acha("Ligar 20/12", { now: sexta }).date, "2027-12-20");
    assert.equal(acha("Festa 29/02", { now: sexta }).date, "2028-02-29");
    assert.equal(acha("Pagar dia 31", { now: local(2027, 2, 3) }).date, "2027-03-31", "o próximo mês que tem o dia 31");
    assert.equal(acha("Revisar daqui a um mês", { now: local(2027, 1, 31) }).date, "2027-02-28");
    assert.equal(acha("Lavar o carro no fim de semana", { now: local(2027, 1, 3) }).date, "2027-01-03", "no domingo, é hoje");
    for (const t of ["Ligar 31/02", "Ligar 10/13", "Ligar dia 45", "Ligar daqui a 0 dias"]) assert.equal(acha(t), null, t);
  });
  it("a hora: a de tarde sem dizer, a madrugada escrita, e o que não é hora", () => {
    const h = (t) => (acha(t) || {}).time;
    assert.deepEqual([h("Ligar hoje às 3"), h("Ligar hoje às 03:00"), h("Ligar hoje às 3 da manhã"), h("Ligar hoje às 9 e meia")], ["15:00", "03:00", "03:00", "09:30"]);
    assert.equal(acha("Ligar hoje às 27h").time, null);
    assert.equal(acha("Ligar às 25h"), null);
  });
  it("com duas datas, vale a última; uma lista sem hora fica com ela no nome", () => {
    assert.equal(acha("Amanhã confirmar o dentista para sexta").date, "2027-01-01");
    const a = acha("Dentista sexta às 10h", { hora: false });
    assert.deepEqual([a.date, a.time, a.nome], ["2027-01-01", null, "Dentista às 10h"]);
    assert.equal(acha("Remédio às 10h", { hora: false }), null);
  });
  it("o trecho desfeito não volta, nem mais comprido", () => {
    assert.equal(acha("Filme Sexta", { nao: "Sexta" }), null);
    assert.equal(acha("Filme Sexta às 10h", { nao: "Sexta" }), null);
    assert.equal(acha("Filme Sexta amanhã", { nao: "Sexta" }).date, "2026-12-27", "outra data, sim");
    for (const t of ["", null, undefined]) assert.equal(acha(t), null);
  });
  it("o fundo do campo: o mesmo texto, com o trecho pintado", () => {
    const t = "Ligar sexta às 10h";
    const v = render(fundoMarcado(html, t, acha(t))).html;
    assert.match(v, /Ligar <mark>sexta às 10h<\/mark>/);
    assert.equal(text(fundoMarcado(html, t, null)), "");
    const fundo = { scrollTop: 0 };
    rolaFundo({ target: { scrollTop: 12, previousElementSibling: fundo } });
    rolaFundo({ target: { scrollTop: 12, previousElementSibling: null } });
    assert.equal(fundo.scrollTop, 12);
    assert.match(estilosMarca({ cor: "red", fundo: "blue", canto: "3px" }), /mark \{[^}]*background: red/);
  });
});

describe("o Novo item com a data no nome", () => {
  const F = { CREATE: 1, UPDATE: 4, DATE: 16, TIME: 32 };
  const abre = (faz = F.CREATE | F.UPDATE | F.DATE | F.TIME, app = {}) => {
    const p = painel();
    p._sheet = "item";
    p._openSheet = (s, f) => Object.assign(p, { _sheet: s, _form: f });
    const postos = [];
    p.hass = {
      states: { "todo.casa": { entity_id: "todo.casa", state: "0", attributes: { friendly_name: "Casa", supported_features: faz } } },
      user: { name: "Ana", is_admin: true }, connected: true, resolvia: {},
      callWS: async () => ({}),
      callService: async (d, s, dados) => void postos.push([s, dados]),
    };
    p._prefs = { lists: {}, app };
    p._items.set("todo.casa", []);
    p._openAdd("todo.casa");
    p.escreve = (v) => p._setForm(p._dataDoNome(v));
    return Object.assign(p, { postos });
  };
  const relogio = (fn) => async () => {
    mock.timers.enable({ apis: ["Date"], now: now.getTime() });
    try { await fn(); } finally { mock.timers.reset(); }
  };
  const prazo = (p) => [p._form.date, p._form.time];

  it("escreveu, o prazo entra; apagou a data, ele sai", relogio(() => {
    const p = abre();
    p.escreve("Ligar para o dentista sexta");
    assert.deepEqual(prazo(p), ["2027-01-01", null]);
    p.escreve("Ligar para o dentista sexta às 10h");
    assert.deepEqual(prazo(p), ["2027-01-01", "10:00"]);
    assert.equal(p._fraseDe(p._form).diz, "sexta, 10:00 · Confraternização mundial");
    p.escreve("Ligar para o dentista");
    assert.deepEqual([...prazo(p), p._form.frase, p._fraseDe(p._form)], [null, null, null, null]);
  }));
  it("salva o nome sem a data, com o prazo", relogio(async () => {
    const p = abre();
    p.escreve("Ligar para o dentista sexta às 10h");
    await p._saveItem();
    const [, dados] = p.postos.find(([s]) => s === "add_item");
    assert.equal(dados.item, "Ligar para o dentista");
    assert.match(String(dados.due_datetime), /^2027-01-01[ T]10:00/);
  }));
  it("o dia trocado nos botões fica, com o resto do nome; Sem prazo devolve a data ao nome", relogio(async () => {
    const p = abre();
    p.escreve("Ligar para o dentista sexta");
    p._setForm({ date: "2026-12-28", cal: null });
    p.escreve("Ligar para o dentista da Ana sexta");
    assert.deepEqual(prazo(p), ["2026-12-28", null]);
    assert.equal(p._fraseDe(p._form).nome, "Ligar para o dentista da Ana");
    p._setForm({ date: null, time: null });
    assert.equal(p._fraseDe(p._form), null);
    await p._saveItem();
    assert.equal(p.postos.find(([s]) => s === "add_item")[1].item, "Ligar para o dentista da Ana sexta");
  }));
  it("o prazo já escolhido, Controlar prazos desligado e o Editar ficam como estão", relogio(() => {
    const p = abre();
    p._setForm({ date: "2026-12-30" });
    p.escreve("Ver Sexta em casa hoje");
    assert.deepEqual([...prazo(p), p._form.frase], ["2026-12-30", null, undefined]);
    const q = abre(undefined, { due_off: true });
    q.escreve("Ligar amanhã");
    assert.equal(q._form.date, null);
    const e = abre();
    e._setForm({ mode: "edit" });
    e.escreve("Ligar amanhã");
    assert.equal(e._form.date, null);
  }));
  it("a lista que só guarda o dia: a hora continua no nome", relogio(async () => {
    const p = abre(F.CREATE | F.DATE);
    p.escreve("Dentista sexta às 10h");
    assert.deepEqual(prazo(p), ["2027-01-01", null]);
    await p._saveItem();
    const [, dados] = p.postos.find(([s]) => s === "add_item");
    assert.deepEqual([dados.item, dados.due_date], ["Dentista às 10h", "2027-01-01"]);
  }));
});
