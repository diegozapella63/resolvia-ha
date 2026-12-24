// lib/tendencias.js (2.159.0): the trend charts from the history, the same on the screen, in the report and in the
// indicadores tool of the CorrerIA.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { tendencias, mensal, sinais, indicadores, graficosCompactos, curto, FAIXAS, MIN_LINHA, MIN_SEMANAS, paradasDe, coresDosNomes } from "../resolvia/rootfs/app/lib/tendencias.js";
import { CORES_PESSOAS } from "../resolvia/rootfs/app/lib/cor-pessoas.js";
import { ymd, DIA } from "../resolvia/rootfs/app/lib/historico.js";
import { local } from "./_helpers.mjs";

const NOW = local(2026, 12, 13, 15, 0).getTime(); // a Sunday afternoon
const dia = (n) => ymd(NOW + n * DIA); // n days from today
const IDS = ["todo.casa", "todo.mercado"];

/** A history: each day back from today with the late ones of casa (and mercado), created and done. */
function historia(n, fn) {
  const dias = {};
  for (let k = n - 1; k >= 0; k--) dias[dia(-k)] = fn(k);
  return { inicio: dia(-(n - 1)), dias, feitas: [] };
}

describe("tendencias: the late ones over time", () => {
  it("one point per day with a snapshot (the lists asked for), the last 60; growing is bad", () => {
    const h = historia(70, (k) => ({ l: { "todo.casa": { p: 10, a: 10 - Math.min(k, 9), h: 0 }, "todo.mercado": { p: 1, a: 1 }, "todo.oculta": { p: 9, a: 9 } }, q: {} }));
    h.dias[dia(-3)] = { l: { "todo.casa": { c: 2 } }, q: {} }; // no snapshot that day (the app was off): no point
    const t = tendencias({ hist: h, ids: IDS, now: NOW });
    assert.equal(t.atrasadas.serie.length, 59);
    assert.deepEqual(t.atrasadas.serie.at(-1), { dia: dia(0), n: 11 });
    assert.equal(t.atrasadas.serie[0].dia, dia(-59));
    assert.deepEqual([t.atrasadas.agora, t.atrasadas.antes, t.atrasadas.sinal, t.atrasadas.pronto], [11, 4, "ruim", true]);
    assert.equal(t.atrasadas.frase, "Crescendo: 11 hoje, 4 há 7 dias");
    assert.equal(t.historico, 70);
  });

  it("fewer than 7 days: not ready; without one of 7 days ago, neutral; less is good, none is good, the same is neutral", () => {
    const pouco = tendencias({ hist: historia(3, () => ({ l: { "todo.casa": { p: 2, a: 2 } }, q: {} })), ids: IDS, now: NOW });
    assert.deepEqual([pouco.atrasadas.pronto, pouco.atrasadas.antes, pouco.atrasadas.sinal, pouco.atrasadas.frase], [false, null, "neutro", "2 atrasados hoje"]);
    assert.equal(MIN_LINHA, 7);
    const um = tendencias({ hist: historia(1, () => ({ l: { "todo.casa": { p: 1, a: 1 } }, q: {} })), ids: IDS, now: NOW });
    assert.equal(um.atrasadas.frase, "1 atrasado hoje");
    const caindo = tendencias({ hist: historia(10, (k) => ({ l: { "todo.casa": { p: 9, a: k } }, q: {} })), ids: IDS, now: NOW });
    assert.deepEqual([caindo.atrasadas.sinal, caindo.atrasadas.frase], ["bom", "Diminuindo: 0 hoje, 7 há 7 dias"]);
    const igual = tendencias({ hist: historia(10, () => ({ l: { "todo.casa": { p: 9, a: 3 } }, q: {} })), ids: IDS, now: NOW });
    assert.deepEqual([igual.atrasadas.sinal, igual.atrasadas.frase], ["neutro", "Iguais: 3 hoje e há 7 dias"]);
    const zero = tendencias({ hist: historia(10, () => ({ l: { "todo.casa": { p: 9, a: 0 } }, q: {} })), ids: IDS, now: NOW });
    assert.deepEqual([zero.atrasadas.sinal, zero.atrasadas.frase], ["bom", "Nada atrasado"]);
    const nada = tendencias({ hist: null, now: NOW });
    assert.deepEqual([nada.atrasadas.serie, nada.inicio, nada.historico, nada.hojeTem], [[], dia(0), 1, null]);
  });
});

describe("tendencias: created × done per week", () => {
  it("7 days at a time up to today (8 at most, none before the start); the last 4 say if the queue shrinks", () => {
    const h = historia(70, (k) => ({ l: { "todo.casa": { c: 1, f: k < 28 ? 2 : 1 }, "todo.mercado": { c: 1 }, "todo.oculta": { c: 50 } }, q: {} }));
    const t = tendencias({ hist: h, ids: IDS, now: NOW });
    assert.equal(t.semanas.serie.length, 8);
    assert.deepEqual(t.semanas.serie.at(-1), { de: dia(-6), ate: dia(0), criadas: 14, feitas: 14 });
    assert.deepEqual(t.semanas.serie[0], { de: dia(-55), ate: dia(-49), criadas: 14, feitas: 7 });
    assert.deepEqual([t.semanas.saldo, t.semanas.sinal, t.semanas.pronto], [0, "neutro", true]);
    assert.equal(t.semanas.frase, "A fila ficou igual em 4 semanas");
    const menos = tendencias({ hist: historia(20, () => ({ l: { "todo.casa": { c: 1, f: 2 } }, q: {} })), ids: IDS, now: NOW });
    assert.equal(menos.semanas.serie.length, 3, "no week that ends before the start");
    assert.deepEqual([menos.semanas.sinal, menos.semanas.frase], ["bom", "A fila diminuiu: 20 a menos em 3 semanas"]);
    const mais = tendencias({ hist: historia(5, () => ({ l: { "todo.casa": { c: 3, f: 1 } }, q: {} })), ids: IDS, now: NOW });
    assert.deepEqual([mais.semanas.sinal, mais.semanas.frase, mais.semanas.pronto], ["ruim", "A fila cresceu: 10 a mais na semana", false]);
    assert.equal(MIN_SEMANAS, 14);
    assert.deepEqual([mais.feitas7, mais.criadas7, mais.feitasAntes, mais.criadasAntes], [5, 15, 0, 0]);
  });
});

describe("tendencias: the age of the pending ones", () => {
  it("up to 7, 8 to 30 and more than 30 days; the ones there when it started count «desde»", () => {
    const ini = NOW - 40 * DIA;
    const idades = {
      "todo.casa": { a: NOW - DIA, b: NOW - 7 * DIA - 1000, c: NOW - 8 * DIA, d: NOW - 30 * DIA, e: ini, f: ini + 1000, g: "x", h: NOW + DIA },
      "todo.oculta": { z: ini },
    };
    const t = tendencias({ hist: null, idades, idadesInicio: ini, ids: IDS, now: NOW });
    assert.deepEqual(t.idades.faixas.map((x) => [x.key, x.nome, x.n]), [["novas", "Até 7 dias", 3], ["meio", "De 8 a 30 dias", 2], ["late", "Mais de 30 dias", 2]]);
    assert.deepEqual([t.idades.total, t.idades.paradas, t.idades.sinal, t.idades.frase], [7, 2, "ruim", "2 parados há mais de 30 dias"]);
    assert.deepEqual(t.idades.desde, { dia: ymd(ini), n: 2 });
    assert.equal(FAIXAS.length, 3);
    const ok = tendencias({ hist: null, idades: { "todo.casa": { a: NOW } }, ids: IDS, now: NOW });
    assert.deepEqual([ok.idades.sinal, ok.idades.frase, ok.idades.desde], ["bom", "Nada parado há mais de 30 dias", null]);
    const uma = tendencias({ hist: null, idades: { "todo.casa": { a: NOW - 31 * DIA } }, ids: IDS, now: NOW });
    assert.equal(uma.idades.frase, "1 parado há mais de 30 dias");
    assert.equal(tendencias({ hist: null, now: NOW }).idades.sinal, "neutro");
  });

  it("2.177.0 (RE-T37): a contagem começou há menos de 30 dias e há itens de antes dela: ainda não dá para dizer que nada está parado", () => {
    const ini = NOW - 6 * DIA;
    const nova = tendencias({ hist: null, idades: { "todo.casa": { a: ini, b: ini, c: NOW - DIA } }, idadesInicio: ini, ids: IDS, now: NOW });
    assert.deepEqual([nova.idades.sinal, nova.idades.frase, nova.idades.desde], ["neutro", "", { dia: ymd(ini), n: 2 }], "sem a faixa verde: só a linha do Desde");
    const paradas = (t) => indicadores({ t, agora: { p: 3, a: 0, h: 0 } }).itens.find((i) => i.id === "paradas_30d").sinal;
    assert.equal(paradas(nova), "neutro", "e no resumo do CorrerIA também");
    const depois = tendencias({ hist: null, idades: { "todo.casa": { c: NOW - DIA } }, idadesInicio: ini, ids: IDS, now: NOW });
    assert.deepEqual([depois.idades.sinal, depois.idades.frase, paradas(depois)], ["bom", "Nada parado há mais de 30 dias", "bom"], "todos chegaram depois do começo: a conta vale");
  });
});

describe("tendencias: who did them and the repeated ones", () => {
  const feitas = [
    { em: NOW - 40 * DIA, l: "todo.casa", u: "1", q: "Ana" },
    { em: NOW - 10 * DIA, l: "todo.casa", u: "2", q: "Ana" },
    { em: NOW - DIA, l: "todo.casa", u: "3", q: "Beto" },
    { em: NOW - 2 * DIA, l: "todo.mercado", u: "4", q: "Beto" },
    { em: NOW - 3 * DIA, l: "todo.casa", u: "5", q: "Ana" },
    { em: NOW - 3 * DIA, l: "todo.casa", u: "6" },
    { em: NOW, l: "todo.oculta", u: "7", q: "Carla" },
    { em: NOW - 100 * DIA, l: "todo.casa", u: "r", r: "rg1", n: "Regar", ok: false },
    { em: NOW - 20 * DIA, l: "todo.casa", u: "r", r: "rg1", n: "Regar as plantas", ok: true },
    { em: NOW - 13 * DIA, l: "todo.casa", u: "r", r: "rg1", ok: false },
    { em: NOW - 6 * DIA, l: "todo.casa", u: "s", r: "rg2", n: "Lixo", ok: true },
    { em: NOW - 5 * DIA, l: "todo.casa", u: "s", r: "rg2", n: "Lixo", ok: true },
    { em: NOW - 5 * DIA, l: "todo.casa", u: "t", r: "rg3", n: "Aspirar" },
  ];
  it("the last 4 weeks per person (the most first) and how many without who; this week apart", () => {
    const t = tendencias({ hist: { inicio: dia(-90), dias: {}, feitas }, ids: IDS, now: NOW });
    assert.deepEqual(t.pessoas.linhas, [
      { nome: "Ana", n: 2, semana: 1, cor: "vermelho" }, // 2.175.0 (FA-X09): sem a cor da CronologIA, a primeira livre
      { nome: "Beto", n: 2, semana: 2, cor: "coral" },
    ]);
    assert.equal(t.pessoas.sem, 6, "without who: the ones of the repeated tasks too (not the one of 100 days ago)");
  });
  it("2.175.0 (FA-X09): the color of each person is the one of the CronologIA; who has none, the first nobody uses, always the same", () => {
    const casa = [{ nome: "Ana Lima", pet: false, cor: "menta" }, { nome: "Rex", pet: true, cor: "vermelho" }];
    const t = tendencias({ hist: { inicio: dia(-90), dias: {}, feitas }, ids: IDS, now: NOW, pessoas: casa });
    assert.deepEqual(t.pessoas.linhas.map((x) => [x.nome, x.cor]), [["Ana", "menta"], ["Beto", "coral"]], "the red is Rex's");
    assert.deepEqual([...coresDosNomes(["Zeca", "Caio", "ana"], casa)], [["Zeca", "laranja"], ["Caio", "coral"], ["ana", "menta"]], "in the order of the names: passing ahead changes nobody's color");
    assert.deepEqual([...coresDosNomes(["Zeca", "Caio"])], [["Zeca", "coral"], ["Caio", "vermelho"]], "without the CronologIA");
    const muitos = Array.from({ length: 14 }, (_, k) => `P${String(k).padStart(2, "0")}`);
    assert.deepEqual([...coresDosNomes(muitos).values()], [...CORES_PESSOAS, ...CORES_PESSOAS.slice(0, 2)], "more people than colors: from the start again");
  });
  it("each repeated task of 90 days: on time × late, the most late first; the name of the last one", () => {
    const t = tendencias({ hist: { inicio: dia(-90), dias: {}, feitas }, ids: IDS, now: NOW });
    assert.deepEqual(t.repetidas.linhas, [
      { id: "rg1", nome: "Regar as plantas", ok: 1, late: 1, sem: 0 },
      { id: "rg2", nome: "Lixo", ok: 2, late: 0, sem: 0 },
      { id: "rg3", nome: "Aspirar", ok: 0, late: 0, sem: 1 },
    ]);
    assert.deepEqual([t.repetidas.ok, t.repetidas.late, t.repetidas.sinal, t.repetidas.frase], [3, 1, "ruim", "1 atrasado e 3 em dia"]);
    const so = tendencias({ hist: { feitas: feitas.filter((e) => e.r === "rg2") }, ids: IDS, now: NOW });
    assert.deepEqual([so.repetidas.sinal, so.repetidas.frase], ["bom", "Todos em dia: 2"]);
    const sem = tendencias({ hist: { feitas: [{ em: NOW, l: "todo.casa", u: "t", r: "rg3" }] }, ids: IDS, now: NOW });
    assert.deepEqual([sem.repetidas.sinal, sem.repetidas.frase, sem.repetidas.linhas[0].nome], ["neutro", "Sem prazo para comparar", "Item"]);
    assert.equal(tendencias({ hist: { feitas }, ids: IDS, now: NOW, repete: false }).repetidas, null, "Repetir off: no chart");
    const empate = tendencias({ hist: { feitas: [{ em: NOW, l: "todo.casa", u: "1", r: "b", n: "B", ok: true }, { em: NOW, l: "todo.casa", u: "2", r: "a", n: "A", ok: true }] }, ids: IDS, now: NOW });
    assert.deepEqual(empate.repetidas.linhas.map((x) => x.nome), ["A", "B"]);
  });
});

describe("tendencias: each list in 7 days, today's numbers, the months", () => {
  it("the change of the pending ones of each list with a snapshot today and 7 days ago", () => {
    const h = historia(8, (k) => ({ l: { "todo.casa": { p: 10 - k, a: 1, h: 2 }, "todo.mercado": k === 7 ? { c: 1 } : { p: 1 } }, q: {} }));
    const t = tendencias({ hist: h, ids: IDS, now: NOW });
    assert.deepEqual(t.listas, { "todo.casa": { d7: 7 } });
    assert.deepEqual(t.hojeTem, { p: 11, a: 1, h: 2 });
    assert.deepEqual(t.lugares, { comodos: null, equipamentos: null }, "2.162.0: no snapshot of the places: no change");
  });
  // 2.162.0 (o dono: «pode fazer o 1, 2, 3, 4, 5, 6»; o 5, gráficos que importam): Por cômodo e Por bens com a tendência
  it("2.162.0: the change of each room and equipment (by id), from the lists with the places on both days", () => {
    const h = historia(8, (k) => ({
      l: {
        "todo.casa": k === 0 ? { p: 5, rc: { cozinha: 3, sala: 1 }, ec: { geladeira: 1 } } : k === 7 ? { p: 4, rc: { cozinha: 1, banheiro: 2 }, ec: {} } : { p: 4 },
        "todo.mercado": k === 0 ? { p: 1, rc: { cozinha: 9 } } : { p: 1 }, // no places 7 days ago: out
        "todo.oculta": { p: 1, rc: { cozinha: 50 } }, // not asked for
      },
      q: {},
    }));
    const t = tendencias({ hist: h, ids: IDS, now: NOW });
    assert.deepEqual(t.lugares, { comodos: { cozinha: 2, sala: 1, banheiro: -2 }, equipamentos: { geladeira: 1 } });
    h.dias[dia(-7)].l["todo.casa"].rc = ["cozinha"];
    assert.equal(tendencias({ hist: h, ids: IDS, now: NOW }).lugares.comodos, null, "not a map: as if there were none");
  });
  it("mensal: the last snapshot of each month and the created and done per week (the average), up to 12", () => {
    const dias = {};
    for (let m = 1; m <= 12; m++) dias[`2026-${String(m).padStart(2, "0")}-10`] = { l: { "todo.casa": { p: m, a: 1, c: 7, f: 14 } }, q: {} };
    dias["2025-12-31"] = { l: { "todo.casa": { p: 1, a: 0 } }, q: {} };
    dias["2026-12-11"] = { l: { "todo.casa": { c: 7 } }, q: {} };
    dias["2027-01-02"] = { l: { "todo.casa": { p: 1 } }, q: {} };
    const m = mensal({ dias }, IDS, NOW);
    assert.equal(m.length, 12);
    assert.deepEqual(m[0], { mes: "2026-01", atrasados: 1, pendentes: 1, criadas_semana: 49, concluidas_semana: 98 });
    assert.deepEqual(m.at(-1), { mes: "2026-12", atrasados: 1, pendentes: 12, criadas_semana: 49, concluidas_semana: 49 });
    assert.deepEqual(mensal({ dias: { "2026-12-01": { l: { "todo.casa": { c: 1 } }, q: {} } } }, IDS, NOW), [{ mes: "2026-12", criadas_semana: 7, concluidas_semana: 0 }], "no snapshot: no late");
    assert.deepEqual(mensal(null, IDS, NOW), []);
  });
});

describe("tendencias: the signals and the indicadores tool", () => {
  const h = historia(20, (k) => ({ l: { "todo.casa": { p: 10, a: k < 7 ? 5 : 2, h: 1, c: 2, f: k < 7 ? 3 : 1 } }, q: { Ana: { p: 4, a: 1 } } }));
  h.feitas = [{ em: NOW - DIA, l: "todo.casa", u: "1", q: "Ana" }, { em: NOW - DIA, l: "todo.casa", u: "2", q: "Ana" }, { em: NOW - 12 * DIA, l: "todo.casa", u: "3", q: "Beto" }];
  const t = tendencias({ hist: h, idades: { "todo.casa": { a: NOW - 40 * DIA } }, idadesInicio: NOW - 40 * DIA, ids: IDS, now: NOW });

  it("sinais: the late ones growing and the ones stopped for 30 days", () => {
    assert.deepEqual(sinais(t), [
      { id: "atrasadas_crescendo", texto: "Atrasadas crescendo", detalhe: "5 agora, 2 há 7 dias" },
      { id: "paradas_30d", texto: "Paradas há mais de 30 dias", detalhe: "1 tarefa" },
    ]);
    const bom = tendencias({ hist: historia(3, () => ({ l: { "todo.casa": { p: 1, a: 0 } }, q: {} })), ids: IDS, now: NOW });
    assert.deepEqual(sinais(bom), []);
    assert.deepEqual(sinais(t, { due: false }).map((s) => s.id), ["paradas_30d"], "2.160.0: Controlar prazos off: no late ones");
    const duas = tendencias({ hist: null, idades: { "todo.casa": { a: NOW - 40 * DIA, b: NOW - 50 * DIA } }, ids: IDS, now: NOW });
    assert.equal(sinais(duas)[0].detalhe, "2 tarefas");
  });

  it("2.163.2: Paradas há mais de 30 dias diz quais (a mais velha primeiro, até 3, inteiras, e «e mais N»)", () => {
    // o dono, com o Hoje nos apps do CorrerIA: "detalhar aqui as paradas a mais de 30 dias"
    const idades = { "todo.casa": { f: NOW - 45 * DIA, p: NOW - 90 * DIA, c: NOW - 31 * DIA, l: NOW - 60 * DIA, n: NOW - 5 * DIA, s: NOW - 70 * DIA }, "todo.outra": { x: NOW - 200 * DIA } };
    const nomes = {
      "todo.casa": { f: "Trocar o filtro", p: "Pintar o portão", c: "Consertar a torneira do banheiro de cima, a que pinga de noite", l: "Limpar a calha", n: "Nova" },
      "todo.outra": { x: "De outra lista" },
    };
    const paradas = paradasDe({ idades, ids: IDS, nomes, now: NOW });
    assert.deepEqual(paradas, ["Pintar o portão", "Limpar a calha", "Trocar o filtro", "Consertar a torneira do banheiro de cima, a que pinga de noite"], "a mais velha primeiro; sem nome (s), a nova e a de outra lista ficam de fora");
    const t5 = tendencias({ hist: null, idades, ids: IDS, now: NOW });
    const s = sinais(t5, { paradas });
    assert.deepEqual(s, [{ id: "paradas_30d", texto: "Paradas há mais de 30 dias", detalhe: "Pintar o portão, Limpar a calha, Trocar o filtro e mais 2" }], "5 paradas: 3 nomes e mais 2 (a sem nome conta)");
    assert.doesNotMatch(s[0].detalhe, /…/);
    const t1 = tendencias({ hist: null, idades: { "todo.casa": { c: idades["todo.casa"].c } }, ids: IDS, now: NOW });
    assert.equal(sinais(t1, { paradas: paradasDe({ idades: { "todo.casa": { c: idades["todo.casa"].c } }, ids: IDS, nomes, now: NOW }) })[0].detalhe, "Consertar a torneira do banheiro de cima, a que pinga de noite", "uma só: o nome inteiro, sem «…»");
    assert.equal(sinais(t5)[0].detalhe, "5 tarefas", "sem os nomes: quantas");
    assert.deepEqual(paradasDe({ idades: { "todo.casa": { a: NaN, b: NOW - 40 * DIA } }, ids: IDS, nomes: { "todo.casa": { a: "A", b: "  " } }, now: NOW }), [], "sem data ou sem nome: fora");
    assert.deepEqual(paradasDe({ ids: IDS }), []);
    assert.deepEqual(paradasDe({ idades: { "todo.casa": { a: NOW - 40 * DIA, b: NOW - 40 * DIA } }, ids: IDS, nomes: { "todo.casa": { a: "Beto", b: "Ana" } }, now: NOW }), ["Ana", "Beto"], "a mesma idade: pelo nome");
  });

  it("the items with the signal, the months, the people (who did and who owns); graficos only when asked", () => {
    const out = indicadores({ t, agora: t.hojeTem, due: true, meses: mensal(h, IDS, NOW), retratoPessoas: { Ana: { p: 4, a: 1 }, Carla: { p: 2, a: 0 } } });
    assert.equal(out.app, "resolvia");
    assert.equal(out.em, dia(0));
    assert.deepEqual(out.itens, [
      { id: "pendentes", titulo: "Pendentes", valor: 10, unidade: "itens", sinal: "neutro" },
      { id: "atrasados", titulo: "Atrasadas", valor: 5, unidade: "itens", sinal: "ruim", detalhe: "2 há 7 dias" },
      { id: "vencem_hoje", titulo: "Vencem hoje", valor: 1, unidade: "itens", sinal: "neutro" },
      { id: "paradas_30d", titulo: "Paradas há mais de 30 dias", valor: 1, unidade: "itens", sinal: "ruim", detalhe: `1 contadas desde ${curto(dia(-40))}` },
      { id: "criadas_semana", titulo: "Criadas na semana", valor: 14, unidade: "itens", sinal: "neutro", detalhe: "14 na semana anterior" },
      { id: "concluidas_semana", titulo: "Concluídas na semana", valor: 21, unidade: "itens", sinal: "bom", detalhe: "7 na semana anterior" },
    ]);
    // 2.162.0: as chaves da Carga por pessoa do CorrerIA (feitas_30_dias, abertas e atrasadas)
    assert.deepEqual(out.pessoas, {
      Ana: { feitas_30_dias: 2, concluidas_semana: 2, abertas: 4, atrasadas: 1 },
      Beto: { feitas_30_dias: 1, concluidas_semana: 0 },
      Carla: { feitas_30_dias: 0, concluidas_semana: 0, abertas: 2, atrasadas: 0 },
    });
    const h29 = { ...h, feitas: [...h.feitas, { em: NOW - 29 * DIA, l: "todo.casa", u: "9", q: "Davi" }, { em: NOW - 31 * DIA, l: "todo.casa", u: "8", q: "Davi" }] };
    const t29 = tendencias({ hist: h29, ids: IDS, now: NOW });
    assert.ok(!t29.pessoas.linhas.some((p) => p.nome === "Davi"), "29 days: not in the 4 weeks of the chart");
    assert.deepEqual(indicadores({ t: t29, agora: t29.hojeTem, due: false, retratoPessoas: { Ana: { p: 4, a: 1 } } }).pessoas.Davi, { feitas_30_dias: 1, concluidas_semana: 0 });
    assert.deepEqual(indicadores({ t: t29, agora: t29.hojeTem, due: false, retratoPessoas: { Ana: { p: 4, a: 1 } } }).pessoas.Ana, { feitas_30_dias: 2, concluidas_semana: 2, abertas: 4 }, "Controlar prazos off: no atrasadas");
    const velho = { ...t, pessoas: { ...t.pessoas, feitas30: undefined } };
    assert.deepEqual(indicadores({ t: velho, agora: t.hojeTem }).pessoas.Ana, { feitas_30_dias: 0, concluidas_semana: 2 });
    assert.deepEqual(out.mensal, [{ mes: "2026-11", atrasados: 2, pendentes: 10, criadas_semana: 14, concluidas_semana: 7 }, { mes: "2026-12", atrasados: 5, pendentes: 10, criadas_semana: 14, concluidas_semana: 14.5 }]);
    assert.equal(out.graficos, undefined);
    assert.ok(JSON.stringify(out).length < 6000);
  });

  it("Controlar prazos off: no late ones; done less than created is bad; nobody: no pessoas", () => {
    const pouco = tendencias({ hist: historia(3, () => ({ l: { "todo.casa": { p: 1, c: 3, f: 1 } }, q: {} })), ids: IDS, now: NOW });
    const out = indicadores({ t: pouco, agora: { p: 1, a: 0, h: 0 }, due: false });
    assert.deepEqual(out.itens.map((i) => i.id), ["pendentes", "paradas_30d", "criadas_semana", "concluidas_semana"]);
    assert.equal(out.itens[3].sinal, "ruim");
    assert.equal(out.pessoas, undefined);
    assert.deepEqual(out.mensal, []);
    const igual = indicadores({ t: tendencias({ hist: null, ids: IDS, now: NOW }), agora: { p: 0, a: 0, h: 0 } });
    assert.deepEqual(igual.itens.map((i) => i.sinal), ["neutro", "bom", "neutro", "bom", "neutro", "neutro"]);
    const menos = tendencias({ hist: historia(10, (k) => ({ l: { "todo.casa": { p: 9, a: k } }, q: {} })), ids: IDS, now: NOW });
    assert.equal(indicadores({ t: menos, agora: { p: 9, a: 1, h: 0 } }).itens[1].sinal, "bom", "fewer than 7 days ago: good");
  });

  it("graficos: the series of each chart, short (24 at most), without the text of the tasks", () => {
    const fotos = {
      lists: { rows: [{ name: "Casa", n: 3, late: 1 }, { name: "Mercado", n: 1, late: 0 }] },
      due: { rows: [{ key: "late", name: "Atrasadas", n: 1 }] },
      rooms: { rows: [{ name: "Cozinha", n: 2, late: 1, d7: 2 }], none: 1, sinal: "ruim", frase: "Crescendo em 7 dias: Cozinha +2" },
      equips: { title: "Por bens", rows: [{ name: "Carro", n: 1 }] },
      who: null,
    };
    const longa = { ...t, atrasadas: { ...t.atrasadas, serie: Array.from({ length: 40 }, (_, k) => ({ dia: dia(-k), n: k })) }, repetidas: { linhas: [{ nome: "Regar o jardim da Ana", ok: 2, late: 1 }], ok: 2, late: 1, sinal: "ruim" } };
    const g = graficosCompactos(longa, fotos, true);
    assert.deepEqual(g.map((x) => x.id), ["atrasadas_tempo", "criadas_concluidas", "idade_pendencias", "concluidas_pessoa", "repetidas", "por_lista", "por_prazo", "por_comodo", "por_equipamento"]);
    assert.equal(g[0].serie.length, 24);
    assert.equal(g[0].ainda, undefined);
    assert.deepEqual(g[1].serie.at(-1), { ate: dia(0), concluidas: 21, criadas: 14 });
    assert.equal(g[1].ainda, undefined);
    assert.deepEqual(g[2].serie, [{ faixa: "Até 7 dias", n: 0 }, { faixa: "De 8 a 30 dias", n: 0 }, { faixa: "Mais de 30 dias", n: 1 }]);
    assert.deepEqual(g[2].desde, { dia: dia(-40), n: 1 });
    assert.deepEqual(g[3].serie, [{ nome: "Ana", n: 2 }, { nome: "Beto", n: 1 }]);
    assert.deepEqual(g[4].serie, [{ em_dia: 2, atrasadas: 1 }], "no task name");
    assert.doesNotMatch(JSON.stringify(g), /Regar/);
    assert.deepEqual(g[5].serie, [{ nome: "Casa", n: 3, atrasadas: 1 }, { nome: "Mercado", n: 1 }]);
    assert.deepEqual([g[7].sem, g[8].titulo], [1, "Por bens"]);
    // 2.162.0: o sinal e a frase de cada um e, nos lugares, as atrasadas e a mudança em 7 dias
    assert.deepEqual([g[7].sinal, g[7].nota, g[7].serie], ["ruim", "Crescendo em 7 dias: Cozinha +2", [{ nome: "Cozinha", n: 2, atrasadas: 1, d7: 2 }]]);
    assert.deepEqual([g[8].sinal, g[8].nota], ["neutro", undefined]);
    const sem = graficosCompactos({ ...pouco(), repetidas: null }, null, false);
    assert.deepEqual(sem.map((x) => [x.id, x.ainda || ""]), [["criadas_concluidas", "juntando dados: aparece com 14 dias de histórico"], ["idade_pendencias", ""], ["concluidas_pessoa", ""]]);
    const nova = graficosCompactos(pouco(), null, true);
    assert.equal(nova[0].ainda, "juntando dados: aparece com 7 dias de histórico");
    const out = indicadores({ t, agora: t.hojeTem, comGraficos: true, fotos });
    assert.ok(out.graficos.length > 5);
    assert.ok(JSON.stringify(out).length < 6000, "small");
    function pouco() {
      return tendencias({ hist: historia(2, () => ({ l: { "todo.casa": { p: 1 } }, q: {} })), ids: IDS, now: NOW });
    }
  });
});
