// 2.159.0: os gráficos de tendência, do histórico (lib/historico.js) e das idades (lib/ages.js), os mesmos nos Gráficos
// (resolvia/historico/get), no Relatório (a página e o PDF) e na ferramenta indicadores do CorrerIA. Só conta: nada aqui
// lê arquivo nem relógio (o agora vem de fora).
import { DIA, ymd } from "./historico.js";
import { CORES_PESSOAS, corDaPessoa } from "./cor-pessoas.js";

/** O dia de "2026-12-13" ao meio-dia (sem pular nem repetir dia no horário de verão). */
const meioDia = (dia) => {
  const [y, m, d] = dia.split("-").map(Number);
  return new Date(y, m - 1, d, 12).getTime();
};
const somaDias = (dia, n) => ymd(meioDia(dia) + n * DIA);
const mapa = (x) => (x && typeof x === "object" && !Array.isArray(x) ? x : null);
const entre = (a, b) => Math.round((meioDia(b) - meioDia(a)) / DIA);
/** "13/12". */
export const curto = (dia) => `${Number(dia.slice(8, 10))}/${Number(dia.slice(5, 7))}`;
const umDois = (n, um, muitos) => `${n} ${n === 1 ? um : muitos}`;

/** Os dias de pelo menos 7 dias de histórico para a linha, e 14 para as semanas. */
export const MIN_LINHA = 7;
export const MIN_SEMANAS = 14;
export const SEMANAS = 8;
export const PESSOAS_DIAS = 28;
export const FEITAS_DIAS = 30; // 2.162.0: o feitas_30_dias de cada pessoa (a Carga por pessoa do CorrerIA)
export const REPETIDAS_DIAS = 90;
export const FAIXAS = [
  { key: "novas", nome: "Até 7 dias", ate: 7 },
  { key: "meio", nome: "De 8 a 30 dias", ate: 30 },
  { key: "late", nome: "Mais de 30 dias", ate: Infinity },
];

/**
 * 2.175.0 (FA-X09; o dono: "também termos cores para as pessoas e pets … em todos os apps"): a cor de cada nome de Concluídas
 * por pessoa, a da família no CronologIA (daCasa: [{nome, cor}]). Quem não tem uma fica com a primeira livre da paleta, pela
 * ordem dos nomes (passar na frente no gráfico não troca a cor de ninguém). Map nome → id da paleta.
 */
export function coresDosNomes(nomes, daCasa = []) {
  const cores = new Map(nomes.map((n) => [n, corDaPessoa(daCasa, n)]));
  const usadas = new Set([...daCasa.map((p) => p.cor), ...cores.values()]);
  let k = 0;
  for (const n of [...nomes].sort((a, b) => a.localeCompare(b, "pt-BR"))) {
    if (cores.get(n)) continue;
    const cor = CORES_PESSOAS.find((c) => !usadas.has(c)) || CORES_PESSOAS[k++ % CORES_PESSOAS.length];
    usadas.add(cor);
    cores.set(n, cor);
  }
  return cores;
}

/** As listas de ids num dia: {p, a, h, c, f, retrato (alguma tem o retrato)}. */
function doDia(d, ids) {
  const out = { p: 0, a: 0, h: 0, c: 0, f: 0, retrato: false };
  if (!d) return out;
  for (const id of ids) {
    const v = d.l[id];
    if (!v) continue;
    if (Number.isFinite(v.p)) {
      out.retrato = true;
      out.p += v.p;
      out.a += v.a || 0;
      out.h += v.h || 0;
    }
    out.c += v.c || 0;
    out.f += v.f || 0;
  }
  return out;
}

/**
 * Tudo o que os gráficos de tendência mostram, das listas ids: hist {inicio, dias, feitas}; idades {todo.x: {uid: ms}}
 * e idadesInicio (ms: desde quando o app anota as idades); repete: a repetição ligada; pessoas: as da casa, com a cor
 * [{nome, cor}]. Devolve {hoje, inicio, historico (os dias de histórico), atrasadas, semanas, idades, pessoas, repetidas, listas, feitas7, criadas7}.
 */
export function tendencias({ hist, idades = {}, idadesInicio = 0, ids = [], now = Date.now(), repete = true, pessoas: daCasa = [] }) {
  const hoje = ymd(now);
  const dias = (hist && hist.dias) || {};
  const inicio = (hist && hist.inicio) || hoje;
  const historico = Math.max(1, entre(inicio, hoje) + 1);
  const so = new Set(ids);

  // as atrasadas de cada dia com o retrato, dos últimos 60
  const serie = [];
  for (let k = 59; k >= 0; k--) {
    const dia = somaDias(hoje, -k);
    const x = doDia(dias[dia], ids);
    if (x.retrato) serie.push({ dia, n: x.a });
  }
  const agoraA = serie.length ? serie[serie.length - 1].n : 0;
  const ha7 = somaDias(hoje, -7);
  const antesPt = [...serie].reverse().find((p) => p.dia <= ha7);
  const antes = antesPt ? antesPt.n : null;
  const sinalA = antes === null ? "neutro" : agoraA > antes ? "ruim" : agoraA < antes || !agoraA ? "bom" : "neutro";
  // a frase do alto do gráfico (a mesma na tela, no relatório e no PDF)
  const fraseA =
    antes === null
      ? `${umDois(agoraA, "atrasado", "atrasados")} hoje`
      : agoraA > antes
        ? `Crescendo: ${agoraA} hoje, ${antes} há 7 dias`
        : agoraA < antes
          ? `Diminuindo: ${agoraA} hoje, ${antes} há 7 dias`
          : agoraA
            ? `Iguais: ${agoraA} hoje e há 7 dias`
            : "Nada atrasado";
  const atrasadas = { serie, agora: agoraA, antes, sinal: sinalA, frase: fraseA, pronto: serie.length >= MIN_LINHA, falta: MIN_LINHA };

  // criadas × concluídas, de 7 em 7 dias até hoje
  const sem = [];
  for (let k = SEMANAS - 1; k >= 0; k--) {
    const ate = somaDias(hoje, -7 * k);
    const de = somaDias(ate, -6);
    if (ate < inicio) continue;
    let c = 0;
    let f = 0;
    for (let j = 0; j < 7; j++) {
      const x = doDia(dias[somaDias(de, j)], ids);
      c += x.c;
      f += x.f;
    }
    sem.push({ de, ate, criadas: c, feitas: f });
  }
  const ultimas = sem.slice(-4);
  const saldo = ultimas.reduce((n, s) => n + s.feitas - s.criadas, 0);
  const em = ultimas.length === 1 ? "na semana" : `em ${ultimas.length} semanas`;
  const fraseS = saldo > 0 ? `A fila diminuiu: ${saldo} a menos ${em}` : saldo < 0 ? `A fila cresceu: ${-saldo} a mais ${em}` : `A fila ficou igual ${em}`;
  const semanas = { serie: sem, saldo, sinal: saldo > 0 ? "bom" : saldo < 0 ? "ruim" : "neutro", frase: fraseS, pronto: historico >= MIN_SEMANAS, falta: MIN_SEMANAS };

  // a idade de cada pendente; as que já estavam quando o app começou a anotar contam desde então
  const faixas = FAIXAS.map((f) => ({ key: f.key, nome: f.nome, n: 0 }));
  let desde = 0;
  for (const id of ids) {
    for (const visto of Object.values(idades[id] || {})) {
      if (!Number.isFinite(visto)) continue;
      const d = Math.max(0, Math.floor((now - visto) / DIA));
      faixas[FAIXAS.findIndex((f) => d <= f.ate)].n++;
      if (idadesInicio && visto - idadesInicio < 3600000) desde++;
    }
  }
  const velhas = faixas[2].n;
  // 2.177.0 (RE-T37): nada passou de 30 dias, mas alguns já estavam lá quando a contagem começou: ainda não dá para saber
  const naoSei = !velhas && desde > 0;
  const idadesOut = {
    faixas,
    total: faixas.reduce((n, f) => n + f.n, 0),
    paradas: velhas,
    desde: desde && idadesInicio ? { dia: ymd(idadesInicio), n: desde } : null,
    sinal: velhas ? "ruim" : naoSei || !(faixas[0].n + faixas[1].n) ? "neutro" : "bom",
    frase: velhas ? `${umDois(velhas, "parado", "parados")} há mais de 30 dias` : naoSei ? "" : "Nada parado há mais de 30 dias",
  };

  // quem concluiu (4 semanas) e as repetidas (90 dias), das conclusões das listas
  const feitas = ((hist && hist.feitas) || []).filter((e) => so.has(e.l));
  const p28 = now - PESSOAS_DIAS * DIA;
  const p30 = now - FEITAS_DIAS * DIA;
  const p7 = ymd(now - 6 * DIA);
  const quem = new Map();
  const feitas30 = {};
  let semQuem = 0;
  for (const e of feitas) {
    if (e.q && e.em >= p30) feitas30[e.q] = (feitas30[e.q] || 0) + 1;
    if (e.em < p28) continue;
    if (!e.q) {
      semQuem++;
      continue;
    }
    const p = quem.get(e.q) || { nome: e.q, n: 0, semana: 0 };
    p.n++;
    if (ymd(e.em) >= p7) p.semana++;
    quem.set(e.q, p);
  }
  const cores = coresDosNomes([...quem.keys()], daCasa);
  const pessoas = {
    linhas: [...quem.values()].map((p) => ({ ...p, cor: cores.get(p.nome) })).sort((a, b) => b.n - a.n || a.nome.localeCompare(b.nome, "pt-BR")),
    sem: semQuem,
    dias: PESSOAS_DIAS,
    feitas30,
  };

  let repetidas = null;
  if (repete) {
    const r90 = now - REPETIDAS_DIAS * DIA;
    const por = new Map();
    for (const e of feitas) {
      if (!e.r || e.em < r90) continue;
      const r = por.get(e.r) || { id: e.r, nome: e.n || "Item", ok: 0, late: 0, sem: 0 };
      r.nome = e.n || r.nome;
      if (e.ok === true) r.ok++;
      else if (e.ok === false) r.late++;
      else r.sem++;
      por.set(e.r, r);
    }
    const linhas = [...por.values()].sort((a, b) => b.late - a.late || b.ok + b.late + b.sem - (a.ok + a.late + a.sem) || a.nome.localeCompare(b.nome, "pt-BR"));
    const late = linhas.reduce((n, r) => n + r.late, 0);
    const ok = linhas.reduce((n, r) => n + r.ok, 0);
    const frase = late ? `${umDois(late, "atrasado", "atrasados")} e ${ok} em dia` : ok ? `Todos em dia: ${ok}` : "Sem prazo para comparar";
    repetidas = { linhas, ok, late, dias: REPETIDAS_DIAS, sinal: late ? "ruim" : ok ? "bom" : "neutro", frase };
  }

  // cada lista: quanto as pendentes mudaram em 7 dias (com o retrato de lá)
  const listas = {};
  const hojeD = dias[hoje];
  const antesD = dias[ha7];
  for (const id of ids) {
    const a = hojeD && hojeD.l[id];
    const b = antesD && antesD.l[id];
    if (a && b && Number.isFinite(a.p) && Number.isFinite(b.p)) listas[id] = { d7: a.p - b.p };
  }
  // 2.162.0: cada cômodo (rc) e cada equipamento ou bem (ec): quanto as pendentes mudaram em 7 dias, das listas com o
  // retrato dos lugares nos dois dias (desde a 2.162.0); sem ele, null (Por cômodo e Por bens ficam sem a tendência)
  const lugar = (k) => {
    let out = null;
    for (const id of ids) {
      const a = hojeD && hojeD.l[id] && mapa(hojeD.l[id][k]);
      const b = antesD && antesD.l[id] && mapa(antesD.l[id][k]);
      if (!a || !b) continue;
      out = out || {};
      for (const [x, n] of Object.entries(a)) out[x] = (out[x] || 0) + (Number(n) || 0);
      for (const [x, n] of Object.entries(b)) out[x] = (out[x] || 0) - (Number(n) || 0);
    }
    return out;
  };
  const lugares = { comodos: lugar("rc"), equipamentos: lugar("ec") };

  // as concluídas e as criadas dos últimos 7 dias (hoje incluído) e dos 7 de antes
  const conta = (de, n) => {
    const out = { c: 0, f: 0 };
    for (let j = 0; j < n; j++) {
      const x = doDia(dias[somaDias(de, j)], ids);
      out.c += x.c;
      out.f += x.f;
    }
    return out;
  };
  const s7 = conta(p7, 7);
  const s14 = conta(somaDias(p7, -7), 7);
  const hj = doDia(hojeD, ids);
  return {
    hoje,
    inicio,
    historico,
    atrasadas,
    semanas,
    idades: idadesOut,
    pessoas,
    repetidas,
    listas,
    lugares,
    feitas7: s7.f,
    criadas7: s7.c,
    feitasAntes: s14.f,
    criadasAntes: s14.c,
    hojeTem: hj.retrato ? { p: hj.p, a: hj.a, h: hj.h } : null,
  };
}

/** Os meses do histórico (até 12): o último retrato de cada um e as criadas e concluídas por semana (a média do mês). */
export function mensal(hist, ids, now = Date.now()) {
  const dias = (hist && hist.dias) || {};
  const meses = new Map();
  for (const dia of Object.keys(dias).sort()) {
    const x = doDia(dias[dia], ids);
    const mes = dia.slice(0, 7);
    const m = meses.get(mes) || { mes, dias: 0, c: 0, f: 0, ret: null };
    m.dias++;
    m.c += x.c;
    m.f += x.f;
    if (x.retrato) m.ret = x;
    meses.set(mes, m);
  }
  const hoje = ymd(now).slice(0, 7);
  const por = (n, d) => Math.round(((n * 7) / d) * 10) / 10;
  return [...meses.values()]
    .filter((m) => m.mes <= hoje)
    .slice(-12)
    .map((m) => ({ mes: m.mes, ...(m.ret ? { atrasados: m.ret.a, pendentes: m.ret.p } : {}), criadas_semana: por(m.c, m.dias), concluidas_semana: por(m.f, m.dias) }));
}

/**
 * 2.163.2: os nomes das paradas há mais de 30 dias (das listas ids), da mais velha para a mais nova: idades {todo.x: {uid:
 * ms}} e nomes {todo.x: {uid: o nome da tarefa pendente}}; sem o nome (a tarefa saiu ou foi concluída), fica de fora.
 */
export function paradasDe({ idades = {}, ids = [], nomes = {}, now = Date.now() }) {
  const out = [];
  for (const id of ids) {
    for (const [uid, visto] of Object.entries(idades[id] || {})) {
      const nome = String(((nomes[id] || {})[uid]) || "").trim();
      if (nome && Number.isFinite(visto) && Math.floor((now - visto) / DIA) > FAIXAS[1].ate) out.push([visto, nome]);
    }
  }
  return out.sort((a, b) => a[0] - b[0] || a[1].localeCompare(b[1], "pt-BR")).map(([, nome]) => nome);
}

/**
 * Os sinais ruins de agora, para o Agora do CorrerIA e as rondas: [{id, texto, detalhe}]. paradas: os nomes delas (o
 * paradasDe): 2.163.2 (o dono: "detalhar aqui as paradas a mais de 30 dias"), o detalhe diz até 3, a mais velha primeiro,
 * inteiras, e «e mais N», como o InventarIA e a CronologIA; sem os nomes, «N tarefas».
 */
export function sinais(t, { due = true, paradas = [] } = {}) {
  const out = [];
  // 2.160.0: sem o Controlar prazos, nada de atrasadas
  if (due && t.atrasadas.antes !== null && t.atrasadas.agora > t.atrasadas.antes)
    out.push({ id: "atrasadas_crescendo", texto: "Atrasadas crescendo", detalhe: `${t.atrasadas.agora} agora, ${t.atrasadas.antes} há 7 dias` });
  const n = t.idades.paradas;
  if (n) {
    const ver = paradas.slice(0, 3);
    const detalhe = ver.length ? `${ver.join(", ")}${n > ver.length ? ` e mais ${n - ver.length}` : ""}` : umDois(n, "tarefa", "tarefas");
    out.push({ id: "paradas_30d", texto: "Paradas há mais de 30 dias", detalhe });
  }
  return out;
}

const max24 = (xs) => xs.slice(-24);
const nm = (s) => String(s || "").slice(0, 40);

/**
 * A ferramenta indicadores do CorrerIA: {app, em, itens, mensal, pessoas?, graficos?}. t: tendencias(); agora: {p, a, h}
 * (as de agora, das listas que aparecem); due: Controlar prazos; mensal: mensal(); retratoPessoas: {Ana: {p, a}} (pelo De
 * quem é); fotos: os gráficos de agora do relatório (graficos() do report.js) ou null; comGraficos: graficos: true.
 */
export function indicadores({ t, agora, due = true, meses = [], retratoPessoas = {}, fotos = null, comGraficos = false }) {
  const itens = [];
  itens.push({ id: "pendentes", titulo: "Pendentes", valor: agora.p, unidade: "itens", sinal: "neutro" });
  if (due) {
    const a = t.atrasadas;
    // nenhuma, ou menos que há 7 dias: bom; as outras, ruim
    const menos = a.antes !== null && agora.a < a.antes;
    itens.push({ id: "atrasados", titulo: "Atrasadas", valor: agora.a, unidade: "itens", sinal: !agora.a || menos ? "bom" : "ruim", detalhe: a.antes !== null ? `${a.antes} há 7 dias` : "" });
    itens.push({ id: "vencem_hoje", titulo: "Vencem hoje", valor: agora.h, unidade: "itens", sinal: "neutro", detalhe: "" });
  }
  itens.push({ id: "paradas_30d", titulo: "Paradas há mais de 30 dias", valor: t.idades.paradas, unidade: "itens", sinal: t.idades.paradas ? "ruim" : t.idades.desde ? "neutro" : "bom", detalhe: t.idades.desde ? `${t.idades.desde.n} contadas desde ${curto(t.idades.desde.dia)}` : "" });
  itens.push({ id: "criadas_semana", titulo: "Criadas na semana", valor: t.criadas7, unidade: "itens", sinal: "neutro", detalhe: `${t.criadasAntes} na semana anterior` });
  itens.push({ id: "concluidas_semana", titulo: "Concluídas na semana", valor: t.feitas7, unidade: "itens", sinal: t.feitas7 > t.criadas7 ? "bom" : t.feitas7 < t.criadas7 ? "ruim" : "neutro", detalhe: `${t.feitasAntes} na semana anterior` });
  for (const i of itens) if (!i.detalhe) delete i.detalhe;
  const out = { app: "resolvia", em: t.hoje, itens, mensal: meses };
  // 2.162.0: as chaves da Carga por pessoa do CorrerIA: feitas_30_dias (quem concluiu), abertas e atrasadas (o De quem é)
  const pessoas = {};
  for (const [nome, n] of Object.entries(t.pessoas.feitas30 || {})) pessoas[nome] = { feitas_30_dias: n, concluidas_semana: 0 };
  for (const p of t.pessoas.linhas) pessoas[p.nome] = { feitas_30_dias: 0, ...(pessoas[p.nome] || {}), concluidas_semana: p.semana };
  for (const [nome, r] of Object.entries(retratoPessoas)) {
    pessoas[nome] = { feitas_30_dias: 0, concluidas_semana: 0, ...(pessoas[nome] || {}), abertas: r.p, ...(due ? { atrasadas: r.a } : {}) };
  }
  if (Object.keys(pessoas).length) out.pessoas = pessoas;
  if (comGraficos) out.graficos = graficosCompactos(t, fotos, due);
  return out;
}

/** As séries de cada gráfico, curtas (até 24 pontos), sem o texto das tarefas: só números, os nomes das pessoas, das listas e dos lugares. */
export function graficosCompactos(t, fotos, due = true) {
  const g = [];
  const pronto = (x, falta) => (x ? {} : { ainda: `juntando dados: aparece com ${falta} dias de histórico` });
  if (due) {
    g.push({ id: "atrasadas_tempo", titulo: "Atrasadas ao longo do tempo", pergunta: "As atrasadas estão crescendo?", sinal: t.atrasadas.sinal, serie: max24(t.atrasadas.serie), ...pronto(t.atrasadas.pronto, MIN_LINHA) });
  }
  g.push({ id: "criadas_concluidas", titulo: "Criadas × concluídas por semana", pergunta: "A fila está diminuindo?", sinal: t.semanas.sinal, serie: t.semanas.serie.map((s) => ({ ate: s.ate, criadas: s.criadas, concluidas: s.feitas })), ...pronto(t.semanas.pronto, MIN_SEMANAS) });
  g.push({ id: "idade_pendencias", titulo: "Idade das pendências", pergunta: "Tem coisa parada há muito tempo?", sinal: t.idades.sinal, serie: t.idades.faixas.map((f) => ({ faixa: f.nome, n: f.n })), ...(t.idades.desde ? { desde: t.idades.desde } : {}) });
  g.push({ id: "concluidas_pessoa", titulo: "Concluídas por pessoa", pergunta: "Quem mais concluiu nas últimas 4 semanas?", sinal: "neutro", serie: max24(t.pessoas.linhas.map((p) => ({ nome: nm(p.nome), n: p.n }))), sem_quem: t.pessoas.sem });
  if (t.repetidas) {
    g.push({ id: "repetidas", titulo: "Repetidas: em dia × atrasadas", pergunta: "As tarefas que se repetem são feitas no prazo?", sinal: t.repetidas.sinal, serie: t.repetidas.linhas.slice(0, 24).map((r) => ({ em_dia: r.ok, atrasadas: r.late })), em_dia: t.repetidas.ok, atrasadas: t.repetidas.late });
  }
  // 2.162.0: o sinal e a frase de cada um (lib/sinal-graficos.js) e, nos lugares, as atrasadas e a mudança em 7 dias
  const cada = (id, titulo, pergunta, c, fn) =>
    c && g.push({ id, titulo, pergunta, sinal: c.sinal || "neutro", ...(c.frase ? { nota: c.frase } : {}), serie: c.rows.slice(0, 24).map(fn), ...(c.none ? { sem: c.none } : {}) });
  const lugar = (r) => ({ nome: nm(r.name), n: r.n, ...(r.late ? { atrasadas: r.late } : {}), ...(r.d7 ? { d7: r.d7 } : {}) });
  if (fotos) {
    cada("por_lista", "Por lista", "Onde estão as pendências e as atrasadas?", fotos.lists, lugar);
    cada("por_prazo", "Por prazo", "Quanto já passou do prazo?", fotos.due, (r) => ({ nome: r.name, n: r.n }));
    cada("por_comodo", "Por cômodo", "Qual cômodo tem mais coisa para fazer?", fotos.rooms, lugar);
    cada("por_equipamento", fotos.equips ? fotos.equips.title : "Por equipamento", "Qual equipamento tem mais coisa para fazer?", fotos.equips, lugar);
    cada("quem_faz", "Quem faz", "Quanto é serviço externo?", fotos.who, (r) => ({ nome: nm(r.name), n: r.n }));
  }
  return g;
}

