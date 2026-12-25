// Mais › Relatório: the open tasks of the lists, to see, print or save as PDF (like the report of
// the GerencIA). All the marked lists (the ones on the start screen) or the one chosen on the page; each task with
// its deadline (late in red), and what is on in the app: repeat, points, rooms, equipment, Serviço externo.
// The page has Baixar PDF (2.45.1): the app Home Assistant on the phone doesn't print a page, a PDF it opens.
// 2.47.0: the charts of Mais › Gráficos (by list, by deadline, by room, by equipment, who does it), on the page and in
// the PDF, and at the end the mark of CorrerIA Code as in Mais › Sobre; the header without the name of the house.
// 2.159.0: the charts of the history too (lib/tendencias.js, rep.tend): the late ones over time (a line), created × done
// per week (columns), the age of the pending ones, who did them and the repeated ones on time × late.
// 2.185.0: the cards in the order of the house and without the hidden ones (Ordem dos cartões), on the page and in the PDF.
import { Pdf, wrap, textWidth } from "./pdf.js";
import { curto } from "./tendencias.js";
import { porcentos, subLugar, somaD7, sinalLugares, sinalPrazo, sinalQuemFaz } from "./sinal-graficos.js";

// The colors of the lists, the same as frontend/src/util.js (PALETTE and AUTO_COLORS): a list without a chosen
// color takes the warm ones in turn, in the order of the app (by device, then by name).
const PALETTE = {
  vermelho: "#FF5A4F", coral: "#FF8A65", laranja: "#FFA23E", ouro: "#F2C14E", verde: "#8BD45F", menta: "#4ED3A6",
  turquesa: "#3CCBDA", azul: "#62B5FF", indigo: "#8F9BFF", lilas: "#B99BFF", rosa: "#FF77A9", grafite: "#B5B9C2",
  // saved before 2.53.0, out of the palette now: the nearest one (as colorById in the app)
  framboesa: "#FF77A9",
};
const AUTO_COLORS = ["vermelho", "coral", "rosa", "laranja", "lilas", "ouro"];

/**
 * The name and the color of each list as the app shows them (listMeta and _computeLists in the app): the name without
 * the device in front ("Notas e Rotinas do Alexa Shopping list" → "Shopping list"), the color chosen or the one of its
 * turn. states: Map id -> state (all the todo of Home Assistant); entities: [{ei, di}] (list_for_display);
 * devices: [{id, name, name_by_user}]; prefs: the prefs of the lists. Returns Map id -> {name, color}.
 */
export function listLooks({ states = new Map(), entities = [], devices = [], prefs = {} } = {}) {
  const devById = new Map((devices || []).map((d) => [d.id, d]));
  const devOf = new Map((entities || []).filter((e) => e && e.di).map((e) => [e.ei, devById.get(e.di)]));
  const rows = [...states.keys()]
    .filter((id) => id.startsWith("todo."))
    .map((id) => {
      const st = states.get(id) || {};
      const friendly = (st.attributes && st.attributes.friendly_name) || id.split(".")[1].replace(/_/g, " ");
      const dev = devOf.get(id);
      const devName = dev ? dev.name_by_user || dev.name : "";
      let name = friendly;
      if (devName && friendly.toLowerCase().startsWith(`${devName.toLowerCase()} `)) name = friendly.slice(devName.length + 1);
      return { id, name: name.charAt(0).toUpperCase() + name.slice(1), group: devName || "" };
    })
    .sort((a, b) => a.group.localeCompare(b.group, "pt-BR") || a.name.localeCompare(b.name, "pt-BR"));
  return new Map(
    rows.map((l, k) => {
      const p = prefs[l.id] || {};
      // 2.70.0: Sem cor ("sem") goes without a color (the report's own)
      return [l.id, { name: p.name || l.name, color: p.color === "sem" ? "" : PALETTE[p.color] || PALETTE[AUTO_COLORS[k % AUTO_COLORS.length]] }];
    }),
  );
}

const DAY = 86400000;
const pad = (n) => String(n).padStart(2, "0");
const WEEK = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

const dayStart = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
/** The time of a deadline: a day (local midnight) or a moment. */
const dueMs = (due) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(due || "");
  return m ? new Date(+m[1], +m[2] - 1, +m[3]).getTime() : Date.parse(due);
};

/** "Atrasado há 3 dias", "Hoje", "Amanhã", "sex, 14 nov" (+ the time when it has one). tarefa: the words of the tools of the CorrerIA, that speak of tarefas ("Atrasada há 3 dias"). */
export function dueText(due, now, tarefa = false) {
  const at = dueMs(due);
  if (!Number.isFinite(at)) return { text: "", late: false };
  const d = new Date(at);
  const days = Math.round((dayStart(d) - dayStart(new Date(now))) / DAY);
  const timed = String(due).length > 10;
  const time = timed ? ` às ${pad(d.getHours())}:${pad(d.getMinutes())}` : "";
  const late = timed ? at < now : days < 0;
  const atrasado = tarefa ? "Atrasada" : "Atrasado";
  if (late) return { text: days < 0 ? (days === -1 ? `${atrasado} desde ontem` : `${atrasado} há ${-days} dias`) : `${atrasado} (hoje${time})`, late: true, days };
  if (days === 0) return { text: `Hoje${time}`, late: false, days };
  if (days === 1) return { text: `Amanhã${time}`, late: false, days };
  return { text: `${WEEK[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}${d.getFullYear() !== new Date(now).getFullYear() ? ` ${d.getFullYear()}` : ""}${time}`, late: false, days };
}

// repeat: the days, or already the words of the rule (the fixed ones: «toda segunda», «todo dia 5»)
const every = (days) => (typeof days === "string" ? days : days === 1 ? "todo dia" : days === 7 ? "toda semana" : days === 14 ? "a cada 2 semanas" : days === 30 ? "todo mês" : `a cada ${days} dias`);

/**
 * What is pending. lists: [{id, name, owner, hidden, due, color}] (due: its dates are deadlines), all of them;
 * items: Map list id -> HA items; pick: a marked list id (a hidden one is not offered), or "" for all the marked ones; extra(listId, item):
 * {repeat (days or words), points, rooms, equips, external}, only what is on.
 */
export function pendencias({ lists = [], items = new Map(), pick = "", now = Date.now(), extra = () => ({}) }) {
  const marked = lists.filter((l) => !l.hidden);
  const chosen = pick && marked.some((l) => l.id === pick) ? marked.filter((l) => l.id === pick) : marked;
  const sections = [];
  let late = 0;
  let today = 0;
  let undated = 0;
  for (const l of chosen) {
    const rows = [];
    for (const i of items.get(l.id) || []) {
      if (!i || i.status === "completed" || !String(i.summary || "").trim()) continue;
      const d = l.due && i.due ? dueText(i.due, now) : null;
      const x = extra(l.id, i) || {};
      const tags = [x.repeat ? `repete ${every(x.repeat)}` : "", x.external ? (x.external === true ? "serviço externo" : `serviço externo: ${x.external}`) : "", ...(x.rooms || []), ...(x.equips || [])].filter(Boolean);
      rows.push({
        title: String(i.summary).trim(), due: d, at: d ? dueMs(i.due) : Infinity, tags, points: x.points || 0,
        rooms: x.rooms || [], equips: x.equips || [], external: x.external || null,
        // 2.162.0: os ids, ao lado dos nomes (a mudança em 7 dias de Por cômodo e Por bens é pelos ids)
        roomIds: x.roomIds || [], equipIds: x.equipIds || [],
        // its part in Por prazo: the same as the counts above (a list whose dates are no deadlines: sem prazo)
        part: !d ? "none" : d.late ? "late" : d.days === 0 ? "today" : d.days < 7 ? "week" : "later",
      });
      if (!d) undated++;
      else if (d.late) late++;
      else if (d.days === 0) today++;
    }
    // late first, then by deadline, the ones without one last (by name)
    rows.sort((a, b) => a.at - b.at || a.title.localeCompare(b.title, "pt-BR", { numeric: true }));
    sections.push({ id: l.id, name: l.name, owner: l.owner || "", color: l.color || "", due: !!l.due, rows, late: rows.filter((r) => r.due && r.due.late).length });
  }
  const total = sections.reduce((n, s) => n + s.rows.length, 0);
  return { at: now, pick: chosen.length === 1 && pick ? pick : "", lists, sections, total, late, today, undated, dueOn: lists.some((l) => l.due) };
}

/** The parts of Por prazo, in order (the groups of Prazos and of Mais › Gráficos). */
export const DUE_PARTS = [
  ["late", "Atrasados"],
  ["today", "Hoje"],
  ["week", "Próximos 7 dias"],
  ["later", "Mais adiante"],
  ["none", "Sem prazo"],
];
/** Rows shown before "+N" (as in Mais › Gráficos); it only folds when that hides two or more. */
const TOP = 6;
/** Most first; ties keep the order given; the ones at zero go out. */
const rank = (rows) =>
  rows
    .map((r, k) => [r, k])
    .filter(([r]) => r.n > 0)
    .sort((a, b) => b[0].n - a[0].n || a[1] - b[1])
    .map(([r]) => r);
/** The first rows and, folded, how many more and their pending. */
export const foldTop = (rows) => (rows.length <= TOP + 1 ? { shown: rows, more: 0, moreN: 0 } : { shown: rows.slice(0, TOP), more: rows.length - TOP, moreN: rows.slice(TOP).reduce((n, r) => n + r.n, 0) });
/** 0–100, at least 1 when there is something. */
const share = (n, of) => (n && of ? Math.max(1, Math.round((n / of) * 100)) : 0);

/**
 * The charts of the report, the same as Mais › Gráficos, of what is in it: by list (two or more lists with something),
 * by deadline (with Controlar prazos on and two parts or more; the same parts as the counts above: a task of a list
 * whose dates are no deadlines is sem prazo), by room and by equipment (when some task has one; a task in two
 * counts in both), who does it (when some task is a Serviço externo). Returns {lists, due, rooms, equips, who}, each
 * a chart {title, rows: [{name, n, sub?, key?, color?}], max, total, pct, split (the whole split on top, not in the
 * places, like the app), none?, unit} or null.
 */
export function graficos(rep) {
  const rows = rep.sections.flatMap((s) => s.rows);
  const total = rows.length;
  const hist = tendencia(rep);
  if (!total) return { lists: null, due: null, rooms: null, equips: null, who: null, ...hist };
  const t = rep.tend || null;
  const d7 = (id) => (t && t.listas[id] ? t.listas[id].d7 : 0);
  // 2.159.0 (o dono: «Por lista só se mostrar uma tendência ou um problema»): as atrasadas e quanto mudou em 7 dias;
  // 2.162.0: e o sinal do alto (lib/sinal-graficos.js), o mesmo da tela
  const lists = rank(rep.sections.map((s) => ({ name: s.name, n: s.rows.length, color: s.color, late: s.late, d7: d7(s.id), sub: subLugar(s.late, d7(s.id)) })));
  const parts = Object.fromEntries(DUE_PARTS.map(([k]) => [k, 0]));
  for (const r of rows) parts[r.part]++;
  const due = DUE_PARTS.map(([key, name]) => ({ key, name, n: parts[key] })).filter((p) => p.n);
  // 2.162.0: cada lugar com a mudança em 7 dias (mudou, o mapa {id: d7} do histórico: a soma dos ids com o mesmo nome);
  // 2.177.0 (RE-T37): e com a cor dele (cores: {id: cor}), a mesma dos Gráficos
  const places = (get, getIds, mudou, cores = {}) => {
    const m = new Map();
    const late = new Map();
    const deIds = new Map();
    let none = 0;
    for (const r of rows) {
      const xs = [...new Set(get(r))];
      if (!xs.length) none++;
      for (const x of xs) {
        m.set(x, (m.get(x) || 0) + 1);
        if (r.part === "late") late.set(x, (late.get(x) || 0) + 1);
      }
      const nomes = get(r);
      getIds(r).forEach((id, k) => deIds.set(nomes[k], (deIds.get(nomes[k]) || new Set()).add(id)));
    }
    const d7De = (name) => (mudou ? [...(deIds.get(name) || [])].reduce((n, id) => n + (mudou[id] || 0), 0) : 0);
    const corDe = (name) => PALETTE[[...(deIds.get(name) || [])].map((id) => cores[id]).find(Boolean)] || "";
    const rs = rank([...m].map(([name, n]) => ({ name, n, color: corDe(name), late: late.get(name) || 0, d7: d7De(name), sub: subLugar(late.get(name) || 0, d7De(name)) })));
    return { rows: rs, none, ...sinalLugares(rs, somaD7(mudou)) };
  };
  const chart = (title, rs, extra = {}) => ({ title, rows: rs, max: Math.max(0, ...rs.map((x) => x.n)), total: rs.reduce((n, x) => n + x.n, 0), pct: false, split: true, ...extra });
  const ext = rows.filter((r) => r.external);
  const who = rank(ext.filter((r) => typeof r.external === "string").reduce((acc, r) => {
    const k = r.external.trim().toLowerCase();
    const w = acc.find((x) => x.k === k);
    if (w) w.n++;
    else acc.push({ k, name: r.external.trim(), n: 1 });
    return acc;
  }, []));
  const lug = (t && t.lugares) || {};
  const rooms = rows.some((r) => r.rooms.length) ? places((r) => r.rooms, (r) => r.roomIds, lug.comodos, rep.coresComodos) : null;
  const equips = rows.some((r) => r.equips.length) ? places((r) => r.equips, (r) => r.equipIds, lug.equipamentos) : null;
  const sinal = (x) => ({ sinal: x.sinal, ...(x.frase ? { frase: x.frase } : {}) });
  const D7 = (mapa) => somaD7(mapa && Object.fromEntries(Object.entries(mapa).map(([k, v]) => [k, v.d7])));
  return {
    lists: lists.length > 1 ? chart("Por lista", lists, { unit: ["lista", "listas"], ...sinal(sinalLugares(lists, t ? D7(t.listas) : null)) }) : null,
    due: rep.dueOn && due.length > 1 ? chart("Por prazo", due, { pct: true, ...sinal(sinalPrazo(due)) }) : null,
    rooms: rooms ? chart("Por cômodo", rooms.rows, { none: rooms.none, noneLabel: "Sem cômodo", unit: ["cômodo", "cômodos"], split: false, ...sinal(rooms) }) : null,
    // 2.104.0 (o dono: "deveria ter ali por bens"): só com o Usar bens (sem os equipamentos), os itens são bens
    equips: equips
      ? rep.soBens
        ? chart("Por bens", equips.rows, { none: equips.none, noneLabel: "Sem bem", unit: ["bem", "bens"], split: false, ...sinal(equips) })
        : chart("Por equipamento", equips.rows, { none: equips.none, noneLabel: "Sem equipamento", unit: ["equipamento", "equipamentos"], split: false, ...sinal(equips) })
      : null,
    who: ext.length
      ? chart(
          "Quem faz",
          [
            { key: "house", name: "Nós mesmos", n: total - ext.length },
            { key: "ext", name: "Serviço externo", n: ext.length, sub: who.length ? who[0].name + (who.length > 1 ? ` +${who.length - 1}` : "") : "" },
          ].filter((p) => p.n),
          { pct: true, ...sinal(sinalQuemFaz(ext.filter((r) => r.part === "late").length, rep.sections.some((s) => s.due && s.rows.length))) },
        )
      : null,
    ...hist,
  };
}


/** As frases de quando ainda não há histórico bastante (o gráfico não aparece vazio nem reto). */
export const AINDA = {
  linha: "Ainda juntando dados: o gráfico aparece com 1 semana de histórico.",
  semanas: "Ainda juntando dados: o gráfico aparece com 2 semanas de histórico.",
  pessoas: "Ainda juntando dados: o gráfico aparece quando o app souber quem concluiu um item.",
  repetidas: "Ainda juntando dados: o gráfico aparece quando um item que se repete for concluído.",
};

/**
 * 2.159.0: os gráficos do histórico, os mesmos de Mais › Gráficos (rep.tend: tendencias() das listas do relatório):
 * {atrasadas (com o Controlar prazos), semanas, idades (com pendentes), pessoas, repetidas (com a repetição)}. Cada um com
 * kind (linha, colunas, duo; sem ele, as linhas de sempre), a frase do sinal e, sem histórico bastante, ainda.
 */
function tendencia(rep) {
  const t = rep.tend;
  if (!t) return { atrasadas: null, semanas: null, idades: null, pessoas: null, repetidas: null };
  const { atrasadas: a, semanas: w, idades: d, pessoas: p, repetidas: r } = t;
  const faixas = d.faixas.filter((f) => f.n).map((f) => ({ key: f.key, name: f.nome, n: f.n }));
  return {
    atrasadas: rep.dueOn ? { kind: "linha", title: "Atrasados ao longo do tempo", sinal: a.sinal, frase: a.frase, serie: a.serie, ainda: a.pronto ? "" : AINDA.linha } : null,
    semanas: { kind: "colunas", title: "Criados × concluídos por semana", sinal: w.sinal, frase: w.frase, serie: w.serie, ainda: w.pronto ? "" : AINDA.semanas, foot: "Criados conta também os repetidos que voltaram." },
    idades: faixas.length
      ? { title: "Idade dos itens pendentes", rows: faixas, max: Math.max(...faixas.map((f) => f.n)), total: d.total, pct: true, split: false, unit: ["faixa", "faixas"], sinal: d.sinal, frase: d.frase, foot: d.desde ? `Desde ${curto(d.desde.dia)}: ${d.desde.n} já estavam nas listas quando o app começou a contar.` : "" }
      : null,
    pessoas: p.linhas.length
      ? { title: "Concluídos por pessoa", rows: p.linhas.map((x) => ({ name: x.nome, n: x.n, color: PALETTE[x.cor] || "" })), max: p.linhas[0].n, total: 0, pct: false, split: false, unit: ["pessoa", "pessoas"], lead: "Nas últimas 4 semanas.", none: p.sem, noneLabel: "Sem saber quem" }
      : { title: "Concluídos por pessoa", ainda: AINDA.pessoas },
    repetidas: !r
      ? null
      : r.linhas.length
        ? {
            kind: "duo",
            title: "Repetidos: em dia × atrasados",
            rows: r.linhas.map((x) => ({ name: x.nome, n: x.ok + x.late + x.sem, ok: x.ok, late: x.late, sub: [x.ok ? `${x.ok} em dia` : "", x.late ? plural(x.late, "atrasado", "atrasados") : "", x.sem ? `${x.sem} sem prazo` : ""].filter(Boolean).join(" · ") })),
            unit: ["item", "itens"],
            sinal: r.sinal,
            frase: r.frase,
            foot: "Nos últimos 90 dias.",
          }
        : { title: "Repetidos: em dia × atrasados", ainda: AINDA.repetidas },
  };
}

/** The icons of the page (Lucide, the same as the app): each chart, each list, Voltar and Baixar PDF. */
const IC = {
  "list-todo": '<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><rect x="3" y="4" width="6" height="6" rx="1"/>',
  "calendar-clock": '<path d="M16 14v2.2l1.6 1"/><path d="M16 2v3"/><path d="M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338"/><path d="M3 9h5.859"/><path d="M8 2v3"/><circle cx="16" cy="16" r="6"/>',
  "door-open": '<path d="M11 20H2"/><path d="M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"/><path d="M11 4H8a2 2 0 0 0-2 2v14"/><path d="M14 12h.01"/><path d="M22 20h-3"/>',
  car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  package: '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><polyline points="3.29 7 12 12 20.71 7"/><path d="m7.5 4.27 9 5.15"/>',
  "hard-hat": '<path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M14 6a6 6 0 0 1 6 6v3"/><path d="M4 15v-3a6 6 0 0 1 6-6"/><rect x="2" y="15" width="20" height="4" rx="1"/>',
  "chevron-left": '<path d="m15 18-6-6 6-6"/>',
  download: '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
  "triangle-alert": '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  activity: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
  "chart-column": '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  hourglass: '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',
  repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  "calendar-off": '<path d="M4.2 4.2A2 2 0 0 0 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.82-1.18"/><path d="M21 15.5V6a2 2 0 0 0-2-2H9.5"/><path d="M16 2v4"/><path d="M3 10h7"/><path d="M21 10h-5.5"/><path d="m2 2 20 20"/>',
};
const svg = (name) => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[name] || IC["list-todo"]}</svg>`;
/** A color mixed with white (k: how much of the color stays), as #rrggbb: the light fill of the icon squares in the PDF. */
export const mixWhite = (hex, k) => {
  const c = /^#[0-9a-f]{6}$/i.test(hex || "") ? hex : "#ff8a65";
  return `#${[1, 3, 5].map((i) => Math.round(255 - (255 - parseInt(c.slice(i, i + 2), 16)) * k).toString(16).padStart(2, "0")).join("")}`;
};
/**
 * 2.175.0 (RE-T25; o --at da GerencIA): a cor do app como letra no papel claro, com 4,5:1 (a de encher, o laranja, tem 2,3).
 */
export const tintaDe = (hex) => {
  const c = /^#[0-9a-f]{6}$/i.test(hex || "") ? hex : "#ff8a65";
  return `#${[1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * 0.55).toString(16).padStart(2, "0")).join("")}`;
};
/** The icon of each chart, as in Mais › Gráficos. */
const CHART_IC = {
  "Atrasados ao longo do tempo": "activity",
  "Criados × concluídos por semana": "chart-column",
  "Idade dos itens pendentes": "hourglass",
  "Concluídos por pessoa": "users",
  "Repetidos: em dia × atrasados": "repeat",
  "Por lista": "list-todo", "Por prazo": "calendar-clock", "Por cômodo": "door-open", "Por equipamento": "package", "Por bens": "car", "Quem faz": "hard-hat" };

/**
 * The charts in the order of always (2.159.0: the ones of the history first), each with the id it has in Mais › Gráficos (the
 * CHART_CARDS of charts.js) and its name in graficos().
 */
const GRAFICOS = [["atrasadas-tempo", "atrasadas"], ["semanas", "semanas"], ["idades", "idades"], ["listas", "lists"], ["rooms", "rooms"], ["equips", "equips"], ["prazos", "due"], ["pessoas", "pessoas"], ["repetidas", "repetidas"], ["quem", "who"]];
/** What the page and the PDF say with every card hidden (the same as Mais › Gráficos). */
export const SEM_CARTOES = "Todos os cartões estão escondidos. Mostre algum em Ordem dos cartões.";

/**
 * 2.185.0 (o dono: «RELATORIOS DEIXAR TER ORDEM DOS CARTÕES EM TODOS OS APPS»): what goes below the header, in the order of the
 * house (ordem: ids, relatorio_ordem; one it does not have goes after them, in the order of always) and without the hidden ones
 * (ocultos, relatorio_ocultos): the counts ("resumo"), each chart and, with itens, each list (its entity_id). The charts that
 * come one after another make a single block, side by side. Returns {blocos: [{resumo: true} | {graficos: [chart]} | {lista:
 * section}], escondidos: true when there was something and all of it is hidden}.
 */
export function cartoes(rep, { itens = true, ordem = null, ocultos = null } = {}) {
  const g = graficos(rep);
  const todos = [
    ...(rep.total ? [{ id: "resumo", resumo: true }] : []),
    ...GRAFICOS.filter(([, k]) => g[k]).map(([id, k]) => ({ id, grafico: g[k] })),
    ...(itens ? rep.sections.map((s) => ({ id: s.id, lista: s })) : []),
  ];
  const salva = ordem || [];
  const lugar = (x) => (salva.includes(x.id) ? salva.indexOf(x.id) : salva.length);
  const vistos = todos.filter((x) => !(ocultos || []).includes(x.id)).sort((a, b) => lugar(a) - lugar(b));
  const blocos = [];
  for (const x of vistos) {
    if (!x.grafico) blocos.push(x);
    else if (blocos.length && blocos.at(-1).graficos) blocos.at(-1).graficos.push(x.grafico);
    else blocos.push({ graficos: [x.grafico] });
  }
  return { blocos, escondidos: todos.length > 0 && !vistos.length };
}
/** "2026-12-13" -> the number of the day (the x of the line). */
const diaNum = (dia) => Math.round(Date.UTC(+dia.slice(0, 4), +dia.slice(5, 7) - 1, +dia.slice(8, 10)) / DAY);
/** The points of the line of the late ones in a box w × h (the most on top, a bit inside). */
function pontosLinha(serie, w, h) {
  const top = Math.max(1, ...serie.map((p) => p.n));
  const d0 = diaNum(serie[0].dia);
  const span = Math.max(1, diaNum(serie[serie.length - 1].dia) - d0);
  return { top, pts: serie.map((p) => [((diaNum(p.dia) - d0) / span) * w, h - (p.n / top) * (h - 6) - 3]) };
}
/** The height of a column of created × done (0–100, at least 4 when there is something). */
const altura = (n, top) => (n ? Math.max(4, Math.round((n / top) * 100)) : 0);

/** The lightning of CorrerIA Code (Lucide zap), in a box of 24. */
const ZAP = [[13, 2], [3, 14], [12, 14], [11, 22], [21, 10], [12, 10]];

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

/** The icon of the app (the block with the check), in the color of the app. */
const ICON = (cor) => `<svg class="ic" viewBox="0 0 32 32" aria-hidden="true">
<path d="M8 6h16a5 5 0 0 1 5 5v12.5L22.5 30H8a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5z" fill="${cor}"/>
<path d="M3 14.2h26M3 19h26M3 23.8h19" stroke="#000" stroke-opacity=".13" stroke-width="1"/>
<path d="M22.5 30v-4.6a1.9 1.9 0 0 1 1.9-1.9H29z" fill="#000" fill-opacity=".28"/>
<path d="M9.6 18.6l4.3 4.3 8.6-9" fill="none" stroke="#2a1614" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9.5 2.8v6.4M16 2.8v6.4M22.5 2.8v6.4" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>`;

/**
 * Baixar PDF (2.47.1): the page is in the frame of the app in Home Assistant, and the app Home Assistant on Android
 * only downloads what the page of Home Assistant itself asks for (a frame's link does nothing there). So the link goes
 * to the top page, as Home Assistant downloads its backups: a link there with download, clicked. The same origin
 * (ingress) lets it; without it (another origin, no frame), the link downloads as always.
 */
export const BAIXAR =
  "try{var d=window.top.document,a=d.createElement('a');a.href=this.href;a.download=this.getAttribute('download')||'';a.target='_blank';a.style.display='none';" +
  "d.body.appendChild(a);a.dispatchEvent(new MouseEvent('click'));d.body.removeChild(a);var b=this.querySelector('span')||this;b.textContent='Baixando…';" +
  "setTimeout(function(){b.textContent='Baixar PDF'},4000);return false}catch(e){return true}";

/** The colors of the parts of the charts (lists bring their own): late red, today amber, then greys going quiet. */
const PART = { late: "var(--late)", today: "var(--today)", week: "var(--g1)", later: "var(--g2)", none: "var(--g3)", house: "var(--g2)", ext: "var(--ext)", rest: "var(--g2)", novas: "var(--g2)", meio: "var(--today)" };
const partColor = (x) => x.color || PART[x.key] || "var(--a)";

/** A chart of the page: the whole split in parts, then a row per part (name, number, bar; the share in Por prazo). */
function chartHtml(c) {
  const head = `<h3><span class="hic">${svg(CHART_IC[c.title])}</span>${esc(c.title)}</h3>`;
  if (c.ainda) return `<section class="g">${head}<p class="ainda">${esc(c.ainda)}</p></section>`;
  const sinal = c.frase ? `<p class="sinal ${c.sinal}">${esc(c.frase)}</p>` : "";
  const foot = c.foot ? `<p class="gpe">${esc(c.foot)}</p>` : "";
  if (c.kind === "linha") {
    const { top, pts } = pontosLinha(c.serie, 300, 90);
    const line = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
    return `<section class="g">${head}${sinal}<div class="linha ${c.sinal}" role="img" aria-label="Atrasados por dia: ${esc(c.serie.map((p) => `${curto(p.dia)} ${p.n}`).join(", "))}"><span class="max">${top}</span>` +
      `<svg viewBox="0 0 300 90" preserveAspectRatio="none" aria-hidden="true"><polygon class="area" points="0,90 ${line} 300,90"/><polyline class="traco" points="${line}"/></svg></div>` +
      `<div class="eixo"><span>${curto(c.serie[0].dia)}</span><span>Hoje</span></div>${foot}</section>`;
  }
  if (c.kind === "colunas") {
    const top = Math.max(1, ...c.serie.map((x) => Math.max(x.criadas, x.feitas)));
    const cols = c.serie.map((x) => `<div class="col"><div class="cb"><i style="height:${altura(x.criadas, top)}%;background:var(--g2)"></i><i style="height:${altura(x.feitas, top)}%;background:var(--ok)"></i></div><small>${curto(x.de)}</small></div>`).join("");
    const soma = (k) => c.serie.reduce((n, x) => n + x[k], 0);
    return `<section class="g">${head}${sinal}<div class="cols" role="img" aria-label="Por semana: ${esc(c.serie.map((x) => `até ${curto(x.ate)} ${x.criadas} criados e ${x.feitas} concluídos`).join("; "))}">${cols}</div>` +
      `<div class="leg"><span><i style="background:var(--g2)"></i>Criados <b>${soma("criadas")}</b></span><span><i style="background:var(--ok)"></i>Concluídos <b>${soma("feitas")}</b></span></div>${foot}</section>`;
  }
  const f = foldTop(c.rows);
  const split = [...f.shown, ...(f.more ? [{ key: "rest", name: `+${plural(f.more, c.unit[0], c.unit[1])}`, n: f.moreN }] : [])];
  const bar = c.split && split.length > 1 ? `<div class="split" role="img" aria-label="${esc(c.title)}: ${esc(split.map((x) => `${x.name} ${x.n}`).join(", "))}">${split.map((x) => `<i style="flex:${x.n} 1 0;background:${partColor(x)}"></i>`).join("")}</div>` : "";
  // duo (as repetidas): a barra em dia (verde) e atrasada (vermelha)
  const barra = (x) => (c.kind === "duo" ? `<span class="bar duo"><i style="width:${share(x.ok, x.n)}%;background:var(--ok)"></i><i style="width:${share(x.late, x.n)}%;background:var(--late)"></i></span>` : `<span class="bar"><i style="width:${share(x.n, c.max)}%;background:${partColor(x)}"></i></span>`);
  const pct = c.pct ? porcentos(f.shown.map((x) => x.n)) : [];
  const rows = f.shown
    .map((x, i) => `<div class="gl${c.pct ? " pct" : ""}${x.late && c.kind !== "duo" ? " late" : ""}"><span class="nm"><b>${esc(x.name)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ""}</span><span class="v">${x.n}</span>` +
      `${barra(x)}${c.pct ? `<span class="p">${pct[i]}%</span>` : ""}</div>`)
    .join("");
  const more = f.more ? `<p class="gpe">+${plural(f.more, c.unit[0], c.unit[1])}: <b>${f.moreN}</b></p>` : "";
  const none = c.none ? `<p class="gpe">${esc(c.noneLabel)}: <b>${c.none}</b></p>` : "";
  const lead = c.lead ? `<p class="gpe lead">${esc(c.lead)}</p>` : "";
  return `<section class="g">${head}${sinal}${lead}${bar}${rows}${more}${none}${foot}</section>`;
}

/** The mark of CorrerIA Code (as in Mais › Sobre): the lightning in the tilted square, the name and what it does. */
const MARCA = `<footer class="marca"><span class="raio" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M${ZAP.map((p) => p.join(" ")).join("L")}Z"/></svg></span>` +
  `<span><b class="nome">Correr<i>IA</i> Code</b><small>desenvolvimento de softwares</small></span></footer>`;

/**
 * 2.172.1: inside the app, the report has the letters of the app, by the name it loads them (frontend/src/fonts.js: with
 * the name of the page, the titles and the numbers came out in the wide letter of the system), and its text and its grays.
 */
const letraDoApp = (css) => css.replaceAll('"Barlow Condensed",Barlow', '"RV Barlow Condensed","RV Barlow"').replaceAll(" Barlow,sans-serif", ' "RV Barlow",sans-serif');
const DO_APP = "--bg:var(--rv-bg);--card:var(--rv-surface);--fg:var(--rv-text);--mut:var(--rv-muted);--linha:var(--rv-line);--linha2:var(--rv-surface-2);--borda:var(--rv-line-strong);--late:var(--rv-late);--late-t:var(--rv-late-ink);--at:var(--rv-accent-ink)";

/** The look of the report (the header, the counts, the charts, the lists and the mark), the same on the page and on the
 * screen of the app (2.124.0: the report is a screen of the app, the part of the page inside it). 2.138.0 (o dono, com o
 * print do Relatório: "Os espaçamentos não estão no padrão"): 18 px entre os blocos, como em toda tela (o PADROES.md,
 * «Espaçamentos»). 2.175.0: os quatro números numa linha só ou dois e dois, nunca três e um sozinho (654 px = 4 × 150 +
 * 3 × 18; abaixo disso, a coluna vale metade). */
const CSS = `.cab{display:flex;gap:14px;align-items:center;background:var(--card);border:1px solid var(--linha);border-left:6px solid var(--a);border-radius:16px;padding:16px 18px;margin-bottom:18px}
.cab .ic{width:52px;height:52px;flex:none;color:var(--fg)}
.cab .app{font:600 13.5px/1.2 Barlow,sans-serif;color:var(--mut)}
.cab .app .wm{font:700 19px/1 "Barlow Condensed",Barlow,sans-serif;color:var(--fg);letter-spacing:.01em}
.cab .app .wm b{color:var(--at)}
.cab h1{font:700 34px/1.05 "Barlow Condensed",Barlow,sans-serif;margin:4px 0 4px;letter-spacing:-.01em}
.cab p{margin:0;color:var(--mut);font-size:13.5px}
.resumo{display:grid;grid-template-columns:repeat(auto-fit,minmax(clamp(150px,(654px - 100%)*999,50% - 9px),1fr));gap:18px;margin-top:18px}
.resumo div{display:grid;grid-template-columns:30px minmax(0,1fr);gap:6px 10px;align-items:center;background:var(--card);border:1px solid var(--linha);border-radius:12px;padding:10px 12px}
.resumo b{grid-column:1/-1;display:block;font:700 26px/1.1 "Barlow Condensed",Barlow,sans-serif;font-variant-numeric:tabular-nums}
.resumo .late b{color:var(--late)}
.resumo .late .hic{--c:var(--late)}
.resumo .rt{min-width:0;font-size:14px;font-weight:600;line-height:1.2;color:var(--fg);overflow-wrap:anywhere}
section{background:var(--card);border:1px solid var(--linha);border-radius:16px;padding:6px 16px 10px;margin-top:18px}
h2{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 12px;border-bottom:2px solid var(--a);padding:8px 0 6px;margin:0 0 4px}
h2 span{font:700 20px/1.2 "Barlow Condensed",Barlow,sans-serif}
h2 small{color:var(--mut);font-size:13px;font-weight:400}
table{width:100%;border-collapse:collapse;font-size:15px}
td{padding:9px 6px;border-bottom:1px solid var(--linha2);vertical-align:top;overflow-wrap:anywhere}
tr:last-child td{border-bottom:0}
td small{display:block;color:var(--mut);font-size:13px}
.ck{width:26px;padding-right:0}
.ck::before{content:"";display:block;width:16px;height:16px;margin-top:2px;border:2px solid var(--borda);border-radius:5px}
.n{text-align:right;white-space:nowrap;font-size:13.5px}
.n.late{color:var(--late);font-weight:600}
.pts{color:var(--pts)!important;font-weight:600}
/* 2.177.0 (o nome principal sai inteiro): no celular, o prazo fica ao lado do nome quando cabe; senão, desce, à direita (um link no nome punha os prazos para fora da tela) */
@media (max-width:480px){table,tbody{display:block}tr{display:flex;flex-wrap:wrap;justify-content:flex-end;row-gap:2px;padding:9px 0;border-bottom:1px solid var(--linha2)}tr:last-child{border-bottom:0}td{display:block;padding:0 6px;border-bottom:0}.ck{flex:none}td:nth-child(2){flex:1;flex-basis:min-content;min-width:0;max-width:calc(100% - 26px);overflow-wrap:break-word}td:nth-child(2) small{contain:inline-size}}
.mut,.vazio{color:var(--mut)}
.vazio{margin:10px 0}
.graficos{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:18px;margin-top:18px;align-items:stretch}
.graficos section{margin:0;padding:12px 16px}
.g h3{display:flex;align-items:center;gap:10px;font:700 20px/1.2 "Barlow Condensed",Barlow,sans-serif;margin:2px 0 10px}
.hic{display:inline-grid;place-items:center;flex:none;width:30px;height:30px;border-radius:9px;background:color-mix(in srgb,var(--c,var(--a)) 22%,transparent);color:var(--fg)}
.hic .i{width:17px;height:17px}
h2 > span:first-child{display:inline-flex;align-items:center;gap:10px}
.split{display:flex;gap:2px;height:10px;margin:0 0 8px}
.split i{display:block;min-width:4px}
.split i:first-child{border-radius:5px 0 0 5px}
.split i:last-child{border-radius:0 5px 5px 0}
.gl{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:12px;row-gap:6px;align-items:center;padding:7px 0}
/* 2.177.0 (o nome principal sai inteiro): o nome comprido passa para a linha de baixo, e o que vem ao lado desce inteiro */
.nm{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:8px;min-width:0}
.nm b{max-width:100%;min-width:0;font-size:15px;font-weight:600;overflow-wrap:break-word}
.nm small{max-width:100%;min-width:0;color:var(--mut);font-size:13px}
.v{font:700 19px/1 "Barlow Condensed",Barlow,sans-serif;text-align:right;font-variant-numeric:tabular-nums}
.bar{grid-column:1/-1;height:7px;border-radius:4px;background:var(--linha2);overflow:hidden}
.gl.pct .bar{grid-column:1/2}
.bar i{display:block;height:100%;border-radius:4px}
.p{font-size:12px;line-height:1;color:var(--mut);text-align:right;font-variant-numeric:tabular-nums}
.gpe{margin:6px 0 2px;font-size:13px;color:var(--mut)}
.gpe b{color:var(--fg);font-weight:600}
.gpe.lead{margin:0 0 4px}
.gl.late small{color:var(--late)}
.sinal{margin:0 0 10px;padding:7px 10px;border-radius:10px;font-size:13.5px;font-weight:600;line-height:1.35;background:var(--linha2);color:var(--mut)}
.sinal.ruim{background:color-mix(in srgb,var(--late) 12%,transparent);color:var(--late-t)}
.sinal.bom{background:color-mix(in srgb,var(--ok) 12%,transparent);color:var(--ok-t)}
.ainda{margin:4px 0 8px;color:var(--mut);font-size:14px}
.bar.duo{display:flex}
.bar.duo i{border-radius:0}
.linha{position:relative;height:110px;padding-top:16px;border-bottom:1px solid var(--linha);--c:var(--g1)}
.linha.ruim{--c:var(--late)}
.linha.bom{--c:var(--ok)}
.linha svg{display:block;width:100%;height:100%;overflow:visible}
.linha .traco{fill:none;stroke:var(--c);stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}
.linha .area{fill:var(--c);opacity:.12}
.linha .max{position:absolute;top:0;left:0;font-size:12px;line-height:16px;color:var(--mut)}
.eixo{display:flex;justify-content:space-between;margin:6px 0 2px;font-size:12px;color:var(--mut)}
.cols{display:flex;gap:6px;height:120px;border-bottom:1px solid var(--linha);margin-bottom:26px}
.col{flex:1 1 0;min-width:0;display:flex;flex-direction:column}
.cb{flex:1;display:flex;align-items:flex-end;justify-content:center;gap:2px}
.cb i{display:block;flex:0 1 12px;min-width:4px;border-radius:4px 4px 0 0}
.col small{margin:0 -3px -21px;padding-top:5px;font-size:11px;line-height:16px;color:var(--mut);text-align:center;white-space:nowrap}
.leg{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:13px;color:var(--mut)}
.leg span{display:inline-flex;align-items:center;gap:6px}
.leg i{display:block;width:10px;height:10px;border-radius:3px}
.leg b{color:var(--fg)}
.marca{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:28px;padding-top:20px;border-top:1px solid var(--linha)}
.raio{display:grid;place-items:center;width:34px;height:34px;flex:none;border-radius:11px;background:var(--a);transform:rotate(-8deg);box-shadow:0 8px 18px -10px var(--a)}
.raio svg{width:19px;height:19px;fill:#1a1210}
.marca .nome{display:block;font:700 20px/1 "Barlow Condensed",Barlow,sans-serif;color:var(--fg)}
.marca .nome i{font-style:normal;color:var(--at)}
.marca small{display:block;margin-top:4px;color:var(--mut);font-size:10.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase}`;

/**
 * The page (HTML): a header with the app, what the report is, when and which lists; the choice of the lists
 * and Baixar PDF (not on paper); the counts, the charts and a section per list; at the end, the mark of CorrerIA
 * Code. tema: "claro" | "escuro" (the one of the app; none: the one of the device); cor: the color of the app
 * (#rrggbb). On paper it is always light. itens: false leaves out the part of each list (2.149.0: the Mostrar itens of the
 * screen, off by default there): the header, the counts and the charts stay. ordem, ocultos: the Ordem dos cartões of the
 * house (2.185.0, cartoes()).
 */
export function reportHtml(rep, { tema = null, cor = "#ff8a65", parte = false, itens = true, ordem = null, ocultos = null } = {}) {
  // the PDF of what is on screen (the same list, with or without the items), in the color of the app
  const pdfHref = `relatorio.pdf?${new URLSearchParams({ ...(rep.pick ? { lista: rep.pick } : {}), cor: /^#[0-9a-f]{6}$/i.test(cor || "") ? cor : "#ff8a65", ...(itens ? {} : { itens: "0" }) })}`;
  const attr = tema === "claro" ? ' data-theme="light"' : tema === "escuro" ? ' data-theme="dark"' : "";
  const accent = /^#[0-9a-f]{6}$/i.test(cor || "") ? cor : "#ff8a65";
  const d = new Date(rep.at);
  const when = `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} às ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const marked = rep.lists.filter((l) => !l.hidden);
  const which = rep.pick ? `na lista ${rep.sections[0].name}` : marked.length === rep.lists.length ? "em todas as listas" : marked.length === 1 ? `na lista ${marked[0].name}` : `nas ${marked.length} listas marcadas`;
  const options = [`<option value=""${rep.pick ? "" : " selected"}>Todas as listas marcadas</option>`]
    .concat(marked.map((l) => `<option value="${esc(l.id)}"${rep.pick === l.id ? " selected" : ""}>${esc(l.name)}</option>`))
    .join("");
  // 2.151.0 (o dono: "o mesmo vale para resumos dos relatórios, para todos os apps"): o ícone de cada número
  const tiles = [
    ["Pendentes", rep.total, "", "list-todo"],
    ...(rep.dueOn ? [["Atrasados", rep.late, rep.late ? "late" : "", "triangle-alert"], ["Para hoje", rep.today, "", "calendar-clock"]] : []),
    ["Sem prazo", rep.undated, "", "calendar-off"],
  ]
    .map(([t, n, c, ic]) => `<div class="${c}"><span class="hic">${svg(ic)}</span><span class="rt">${t}</span><b>${n}</b></div>`)
    .join("");
  const section = (s) => {
    const rows = s.rows
      .map(
        (r) => `<tr><td class="ck" aria-hidden="true"></td><td>${esc(r.title)}${r.tags.length ? `<small>${esc(r.tags.join(" · "))}</small>` : ""}</td>` +
          `<td class="n${r.due && r.due.late ? " late" : ""}">${r.due ? esc(r.due.text) : "<span class=mut>sem prazo</span>"}${r.points ? `<small class="pts">+${r.points} pontos</small>` : ""}</td></tr>`,
      )
      .join("");
    const sub = [s.owner ? `de ${s.owner}` : "", plural(s.rows.length, "pendente", "pendentes"), s.late ? `${s.late} ${s.late === 1 ? "atrasado" : "atrasados"}` : ""].filter(Boolean).join(" · ");
    return `<section><h2><span><span class="hic"${s.color ? ` style="--c:${esc(s.color)}"` : ""}>${svg("list-todo")}</span>${esc(s.name)}</span><small>${esc(sub)}</small></h2>${s.rows.length ? `<table><tbody>${rows}</tbody></table>` : `<p class="vazio">Nada pendente nesta lista.</p>`}</section>`;
  };
  const claro = "--bg:var(--ha-bg-light,#fafafa);--card:var(--ha-card-light,#fff);--fg:#141a22;--mut:#5b6573;--linha:#e3e7ec;--linha2:#eef1f4;--borda:#d6dbe2;--late:#d92d20;--late-t:#b42318;--pts:#7d5600;--today:#f59e0b;--ext:#4f46e5;--g1:#7b8590;--g2:#aab3bd;--g3:#d5dbe2;--ok:#1a7f37;--ok-t:#166c2f;--at:" + tintaDe(accent);
  const escuro = "--bg:var(--ha-bg-dark,#111111);--card:var(--ha-card-dark,#1c1c1c);--fg:#e8edf3;--mut:#9aa6b4;--linha:#2a3340;--linha2:#1f2732;--borda:#334051;--late:#ff6b5e;--late-t:#ff6b5e;--pts:#f5c451;--today:#ffb547;--ext:#a5b4fc;--g1:#9aa6b4;--g2:#66727f;--g3:#3a4552;--ok:#4ac26b;--ok-t:#4ac26b;--at:var(--a)";
  const { blocos, escondidos } = cartoes(rep, { itens, ordem, ocultos });
  const bloco = (b) => (b.resumo ? `<div class="resumo">${tiles}</div>` : b.graficos ? `<div class="graficos">${b.graficos.map(chartHtml).join("")}</div>` : section(b.lista));
  const conteudo = `<header class="cab">${ICON(accent)}<div><div class="app"><span class="wm">Resolv<b>IA</b></span> · listas de tarefas</div><h1>Relatório</h1><p>O que falta fazer ${esc(which)} · ${when}</p></div></header>
${blocos.map(bloco).join("\n")}
${!rep.sections.length ? `<p class="vazio">Nenhuma lista marcada.</p>` : escondidos ? `<section><p class="vazio">${SEM_CARTOES}</p></section>` : ""}
${MARCA}`;
  // 2.124.0 (o dono: "pq o relatório do inventaria trás e deixa o menu lateral…"; "Igual ao InventarIA"): the part that goes
  // inside the screen of the app (in a shadow root: its look stays its own), in the theme of the app; the app draws the
  // top of the screen, the choice of the lists and Baixar PDF
  if (parte) {
    return `<style>:host{display:block;--a:${accent};${tema === "escuro" ? escuro : claro};${DO_APP};color:var(--fg);font:15px/1.45 "RV Barlow",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
*{box-sizing:border-box}
main{display:block}
${letraDoApp(CSS)}</style><main class="relatorio">${conteudo}</main>`;
  }
  return `<!doctype html><html lang="pt-BR"${attr}><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>Relatório · ResolvIA</title>
<style>
@font-face{font-family:Barlow;font-weight:400;src:url(fonts/barlow-400.woff2) format("woff2")}
@font-face{font-family:Barlow;font-weight:600;src:url(fonts/barlow-600.woff2) format("woff2")}
@font-face{font-family:"Barlow Condensed";font-weight:700;src:url(fonts/barlow-condensed-700.woff2) format("woff2")}
:root{--a:${accent};${claro};color-scheme:light}
:root[data-theme="dark"]{${escuro};color-scheme:dark}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){${escuro};color-scheme:dark}}
*{box-sizing:border-box}
/* 2.121.1 (o PADROES.md, «Rolagem fina»): no computador, a rolagem fina, sem as setas, na cor do texto bem clara; no celular, a do aparelho */
@media (hover:hover) and (pointer:fine){*::-webkit-scrollbar{width:10px;height:10px}*::-webkit-scrollbar-track,*::-webkit-scrollbar-corner{background:transparent}*::-webkit-scrollbar-thumb{background:color-mix(in srgb,currentColor 22%,transparent);border:3px solid transparent;border-radius:99px;background-clip:padding-box}*::-webkit-scrollbar-button{display:none}@supports not selector(::-webkit-scrollbar){*{scrollbar-width:thin;scrollbar-color:color-mix(in srgb,currentColor 25%,transparent) transparent}}}
body{font:15px/1.45 Barlow,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--fg);background:var(--bg);margin:0;padding:20px 16px 48px}
main{max-width:860px;margin:0 auto}
.barra{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:18px}
.barra a,.barra button,.barra select{font:inherit;font-size:14px;font-weight:600;min-height:44px;padding:8px 10px;border-radius:12px;border:1px solid var(--borda);background:var(--card);color:var(--fg);text-decoration:none;cursor:pointer;text-align:center}
.barra a{display:flex;align-items:center;justify-content:center;gap:8px;line-height:1.2}
.barra .i{width:18px;height:18px;flex:none}
/* the box closed like the boxes of the app: its own arrow, never the one of the phone (it opens in selectsheet.js) */
.barra select{grid-column:1/-1;text-align:left;font-size:15px;padding:10px 40px 10px 14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;-webkit-appearance:none;appearance:none;background-image:linear-gradient(45deg,transparent 50%,var(--mut) 50%),linear-gradient(135deg,var(--mut) 50%,transparent 50%);background-position:calc(100% - 20px) 52%,calc(100% - 14px) 52%;background-size:6px 6px;background-repeat:no-repeat}
.barra .pdf{background:var(--a);border-color:transparent;color:#1a1210}
${CSS}
@media print{:root,:root[data-theme],:root:not([data-theme="light"]){${claro};--bg:#fff;color-scheme:light} .barra{display:none} body{padding:0} section,.marca{break-inside:avoid-page} .cab,section,.resumo div{border-color:#d6dbe2} .raio{box-shadow:none}}
</style><script src="selectsheet.js"></script><script src="hatema.js"></script></head><body><main>
<div class="barra">
<select aria-label="Listas" onchange="var u=new window.URL(window.location.href);if(this.value)u.searchParams.set('lista',this.value);else u.searchParams.delete('lista');location.replace(u.href)">${options}</select>
<a href="./" onclick="if(history.length>1){history.back();return false}">${svg("chevron-left")}<span>Voltar</span></a><a class="pdf" href="${esc(pdfHref)}" download="${esc(pdfName(rep))}" onclick="${BAIXAR}">${svg("download")}<span>Baixar PDF</span></a>
</div>
${conteudo}
</main></body></html>`;
}

/** The name of the PDF: pendencias-2026-11-07.pdf (pendencias-casa-2026-11-07.pdf for one list). */
export function pdfName(rep) {
  const d = new Date(rep.at);
  const day = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const list = rep.pick ? String(rep.pick).replace(/^todo\./, "").replace(/[^a-z0-9_]+/gi, "").replace(/_/g, "-").slice(0, 40) : "";
  return `pendencias-${list ? `${list}-` : ""}${day}.pdf`;
}

/** A square of side s with round corners (r), turned by deg around its center (cx, cy): points for Pdf.path. */
function tiltedSquare(cx, cy, s, r, deg) {
  const a = (deg * Math.PI) / 180;
  const h = s / 2 - r;
  const pts = [];
  for (const [ox, oy, start] of [[h, h, 0], [-h, h, 90], [-h, -h, 180], [h, -h, 270]]) {
    for (let k = 0; k <= 6; k++) {
      const t = ((start + k * 15) * Math.PI) / 180;
      pts.push([ox + r * Math.cos(t), oy + r * Math.sin(t)]);
    }
  }
  return pts.map(([x, y]) => [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)]);
}

/**
 * The report as a PDF (A4, always light): the same header (the icon and the name of the app, what it is, when and
 * which lists), the counts, the charts two by two and a part per list, a page after another; at the foot of each
 * page, the mark of CorrerIA Code and the page. itens: false, without the part of each list (2.149.0, as the page). ordem,
 * ocultos: the Ordem dos cartões of the house, the same as on the page (2.185.0).
 */
export function reportPdf(rep, { cor = "#ff8a65", itens = true, ordem = null, ocultos = null } = {}) {
  const A = /^#[0-9a-f]{6}$/i.test(cor || "") ? cor : "#ff8a65";
  const C = { fg: "#141a22", mut: "#5b6573", line: "#e3e7ec", line2: "#eef1f4", box: "#d6dbe2", late: "#d92d20", pts: "#7d5600", card: "#f6f7f9" };
  const AT = tintaDe(A);
  const OK = "#1a7f37";
  const PARTS = { late: C.late, today: "#f59e0b", week: "#7b8590", later: "#aab3bd", none: "#d5dbe2", house: "#aab3bd", ext: "#4f46e5", rest: "#aab3bd", novas: "#aab3bd", meio: "#f59e0b" };
  // the phrase of the signal: red what is bad, green what is good, grey the rest (as on the screen)
  const SIN = { ruim: ["#b42318", mixWhite(C.late, 0.12)], bom: ["#166c2f", mixWhite(OK, 0.12)], neutro: [C.mut, C.line2] };
  const pdf = new Pdf({ title: "Relatório · ResolvIA", producer: "ResolvIA" });
  const M = 40;
  const W = pdf.W - 2 * M;
  const BOTTOM = pdf.H - 64; // the foot: a line and the mark of CorrerIA Code
  const d = new Date(rep.at);
  const when = `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} às ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const marked = rep.lists.filter((l) => !l.hidden);
  const which = rep.pick ? `na lista ${rep.sections[0].name}` : marked.length === rep.lists.length ? "em todas as listas" : marked.length === 1 ? `na lista ${marked[0].name}` : `nas ${marked.length} listas marcadas`;
  let y = M;

  // the icon of the app: the block with the check and the rings
  const icon = (x, top, s) => {
    const u = s / 32;
    const P = (px, py) => [x + px * u, top + py * u];
    pdf.path([P(8, 6), P(24, 6), P(29, 11), P(29, 23.5), P(22.5, 30), P(8, 30), P(3, 25), P(3, 11)], { fill: A, close: true });
    pdf.path([P(22.5, 30), P(22.5, 25.4), P(24.4, 23.5), P(29, 23.5)], { fill: "#c9c9c9", close: true });
    pdf.path([P(9.6, 18.6), P(13.9, 22.9), P(22.5, 13.9)], { stroke: "#2a1614", width: 2.9 * u, round: true });
    for (const rx of [9.5, 16, 22.5]) pdf.line(...P(rx, 2.8), ...P(rx, 9.2), { color: C.fg, width: 2.1 * u, cap: 1 });
  };

  // the header
  const head = () => {
    const h = 88;
    pdf.rect(M, y, W, h, { fill: C.card, stroke: C.line, r: 10 });
    pdf.rect(M, y, 5, h, { fill: A });
    icon(M + 18, y + 18, 52);
    const tx = M + 84;
    pdf.text(tx, y + 24, "Resolv", { size: 15, bold: true, color: C.fg });
    const w1 = textWidth("Resolv", 15, true);
    pdf.text(tx + w1, y + 24, "IA", { size: 15, bold: true, color: AT });
    const w2 = textWidth("IA", 15, true);
    pdf.text(tx + w1 + w2 + 6, y + 24, "· listas de tarefas", { size: 10, color: C.mut });
    pdf.text(tx, y + 52, "Relatório", { size: 22, bold: true, color: C.fg });
    pdf.text(tx, y + 72, `O que falta fazer ${which} · ${when}`, { size: 10, color: C.mut });
    y += h + 14;
  };
  head();

  // the counts
  const drawResumo = () => {
    // the owner: "nos relatórios pdf não tem os icones, igual da tela mesmo": each count with the icon in a square (the late
    // one in red) and the name above, as on the screen
    const tiles = [["Pendentes", rep.total, C.fg, "list-todo"], ...(rep.dueOn ? [["Atrasados", rep.late, rep.late ? C.late : C.fg, "triangle-alert"], ["Para hoje", rep.today, C.fg, "calendar-clock"]] : []), ["Sem prazo", rep.undated, C.fg, "calendar-off"]];
    const gap = 10;
    const tw = (W - gap * (tiles.length - 1)) / tiles.length;
    if (y + 60 > BOTTOM) newPage();
    tiles.forEach(([label, num, color, ic], i) => {
      const x = M + i * (tw + gap);
      const late = color === C.late;
      pdf.rect(x, y, tw, 60, { stroke: C.line, r: 8 });
      pdf.iconBox(x + 10, y + 9, 17, IC[ic], { color: late ? C.late : A, fill: mixWhite(late ? C.late : A, 0.16) });
      pdf.text(x + 33, y + 21, label, { size: 9, color: C.mut });
      pdf.text(x + 12, y + 48, String(num), { size: 18, bold: true, color });
    });
    y += 74;
  };

  const newPage = () => {
    pdf.addPage();
    y = M;
    pdf.text(M, y + 10, "Relatório · ResolvIA", { size: 9, color: C.mut });
    y += 26;
  };

  // the charts, two by two, each in a card: the split, then a row per part (name, number, bar; the share in Por prazo);
  // 2.159.0: the phrase of the signal on top, the line, the columns and the bars on time × late, and the foot
  const ROW = 24;
  const fraseL = (c, iw) => (c.frase ? wrap(c.frase, iw - 16, 9.5, true) : []);
  const footL = (c, iw) => (c.foot ? wrap(c.foot, iw, 9) : []);
  // 2.177.0 (o nome principal sai inteiro): o nome comprido de uma linha passa para a linha de baixo (antes, só o começo dele ia
  // para o papel); o que vem ao lado (os números de um cômodo) fica na última linha do nome quando cabe, senão desce inteiro
  const NOME = 12;
  const nomeDe = (p, iw) => {
    const largo = iw - textWidth(String(p.n), 11, true) - 10;
    const nome = wrap(p.name, largo, 10);
    const resto = p.sub ? wrap(p.sub, largo, 8.5) : [];
    const x = textWidth(nome.at(-1), 10) + 6;
    const junto = resto.length === 1 && x + textWidth(resto[0], 8.5) <= largo;
    return { nome, resto, x: junto ? x : 0, desce: nome.length - (junto ? 1 : 0), mais: (nome.length - 1 + (junto ? 0 : resto.length)) * NOME };
  };
  const chartH = (c, w) => {
    const iw = w - 24;
    if (c.ainda) return 34 + wrap(c.ainda, iw, 10).length * 13 + 8;
    const fl = fraseL(c, iw).length;
    let h = 34 + (fl ? 16 + fl * 12 : 0) + footL(c, iw).length * 11 + 4;
    if (c.kind === "linha") return h + 114;
    if (c.kind === "colunas") return h + 132;
    const f = foldTop(c.rows);
    h += (c.lead ? 14 : 0) + (c.split && f.shown.length + (f.more ? 1 : 0) > 1 ? 16 : 0) + f.shown.reduce((n, p) => n + ROW + nomeDe(p, iw).mais, 0) + (f.more ? 15 : 0) + (c.none ? 15 : 0);
    return h;
  };
  const drawLinha = (c, ix, cy, iw) => {
    const H = 80;
    const y0 = cy + 14;
    const cor = c.sinal === "ruim" ? C.late : c.sinal === "bom" ? OK : "#7b8590";
    const { top, pts } = pontosLinha(c.serie, iw, H);
    const at = pts.map(([px, py]) => [ix + px, y0 + py]);
    pdf.text(ix, cy + 8, String(top), { size: 8, color: C.mut });
    pdf.path([[ix, y0 + H], ...at, [ix + iw, y0 + H]], { fill: mixWhite(cor, 0.15), close: true });
    pdf.path(at, { stroke: cor, width: 1.8, round: true });
    pdf.line(ix, y0 + H, ix + iw, y0 + H, { color: C.line });
    pdf.text(ix, y0 + H + 12, curto(c.serie[0].dia), { size: 8, color: C.mut });
    pdf.text(ix + iw, y0 + H + 12, "Hoje", { size: 8, color: C.mut, align: "right" });
    return y0 + H + 20;
  };
  const drawColunas = (c, ix, cy, iw) => {
    const H = 96;
    const gap = 6;
    const n = c.serie.length;
    const cw = (iw - gap * (n - 1)) / n;
    const bw = Math.min(10, (cw - 2) / 2);
    const top = Math.max(1, ...c.serie.map((x) => Math.max(x.criadas, x.feitas)));
    c.serie.forEach((x, k) => {
      const mx = ix + k * (cw + gap) + cw / 2;
      const hc = (altura(x.criadas, top) / 100) * H;
      const hf = (altura(x.feitas, top) / 100) * H;
      if (hc) pdf.rect(mx - bw - 1, cy + H - hc, bw, hc, { fill: "#aab3bd", r: 1.5 });
      if (hf) pdf.rect(mx + 1, cy + H - hf, bw, hf, { fill: OK, r: 1.5 });
      pdf.text(mx, cy + H + 11, curto(x.de), { size: 7.5, color: C.mut, align: "center" });
    });
    pdf.line(ix, cy + H, ix + iw, cy + H, { color: C.line });
    const ly = cy + H + 28;
    let lx = ix;
    for (const [nome, k, cor] of [["Criados", "criadas", "#aab3bd"], ["Concluídos", "feitas", OK]]) {
      const t = `${nome} ${c.serie.reduce((s, x) => s + x[k], 0)}`;
      pdf.rect(lx, ly - 7, 8, 8, { fill: cor, r: 2 });
      pdf.text(lx + 12, ly, t, { size: 9, color: C.fg });
      lx += 12 + textWidth(t, 9) + 14;
    }
    return ly + 8;
  };
  const drawChart = (c, x, top, w, h) => {
    pdf.rect(x, top, w, h, { stroke: C.line, r: 8 });
    const ix = x + 12;
    const iw = w - 24;
    pdf.iconBox(ix, top + 7, 17, IC[CHART_IC[c.title] || "list-todo"], { color: A, fill: mixWhite(A, 0.16) });
    pdf.text(ix + 24, top + 20, c.title, { size: 12.5, bold: true, color: C.fg });
    let cy = top + 30;
    if (c.ainda) {
      wrap(c.ainda, iw, 10).forEach((l, k) => pdf.text(ix, cy + 12 + k * 13, l, { size: 10, color: C.mut }));
      return;
    }
    const fl = fraseL(c, iw);
    if (fl.length) {
      const [cor, fundo] = SIN[c.sinal] || SIN.neutro;
      pdf.rect(ix, cy, iw, 10 + fl.length * 12, { fill: fundo, r: 5 });
      fl.forEach((l, k) => pdf.text(ix + 8, cy + 14 + k * 12, l, { size: 9.5, bold: true, color: cor }));
      cy += 16 + fl.length * 12;
    }
    if (c.kind === "linha") cy = drawLinha(c, ix, cy, iw);
    else if (c.kind === "colunas") cy = drawColunas(c, ix, cy, iw);
    else cy = drawRows(c, ix, cy, iw);
    footL(c, iw).forEach((l, k) => pdf.text(ix, cy + 9 + k * 11, l, { size: 9, color: C.mut }));
  };
  const drawRows = (c, ix, cy, iw) => {
    const f = foldTop(c.rows);
    if (c.lead) {
      pdf.text(ix, cy + 9, c.lead, { size: 9, color: C.mut });
      cy += 14;
    }
    const split = [...f.shown, ...(f.more ? [{ key: "rest", n: f.moreN }] : [])];
    if (c.split && split.length > 1) {
      const sum = split.reduce((n, p) => n + p.n, 0);
      const gap = 1.5;
      const room = iw - gap * (split.length - 1);
      let sx = ix;
      split.forEach((p) => {
        const pw = Math.max(3, (p.n / sum) * room);
        pdf.rect(sx, cy, pw, 7, { fill: p.color || PARTS[p.key] || A, r: 1.5 });
        sx += pw + gap;
      });
      cy += 16;
    }
    const pct = c.pct ? porcentos(f.shown.map((p) => p.n)) : [];
    for (const [i, p] of f.shown.entries()) {
      const pctW = c.pct ? 30 : 0;
      const l = nomeDe(p, iw);
      l.nome.forEach((t, k) => pdf.text(ix, cy + 10 + k * NOME, t, { size: 10, color: C.fg }));
      l.resto.forEach((t, k) => pdf.text(ix + l.x, cy + 10 + (l.desce + k) * NOME, t, { size: 8.5, color: p.late && c.kind !== "duo" ? C.late : C.mut }));
      pdf.text(ix + iw, cy + 10, String(p.n), { size: 11, bold: true, color: C.fg, align: "right" });
      cy += l.mais;
      pdf.rect(ix, cy + 15, iw - pctW, 4, { fill: C.line2, r: 2 });
      if (c.kind === "duo") {
        const wo = ((iw - pctW) * share(p.ok, p.n)) / 100;
        if (wo) pdf.rect(ix, cy + 15, wo, 4, { fill: OK, r: 2 });
        if (p.late) pdf.rect(ix + wo, cy + 15, ((iw - pctW) * share(p.late, p.n)) / 100, 4, { fill: C.late, r: 2 });
      } else pdf.rect(ix, cy + 15, Math.max(2, ((iw - pctW) * share(p.n, c.max)) / 100), 4, { fill: p.color || PARTS[p.key] || A, r: 2 });
      if (c.pct) pdf.text(ix + iw, cy + 19.5, `${pct[i]}%`, { size: 7.5, color: C.mut, align: "right" });
      cy += ROW;
    }
    if (f.more) {
      pdf.text(ix, cy + 9, `+${plural(f.more, c.unit[0], c.unit[1])}: ${f.moreN}`, { size: 9, color: C.mut });
      cy += 15;
    }
    if (c.none) {
      pdf.text(ix, cy + 9, `${c.noneLabel}: ${c.none}`, { size: 9, color: C.mut });
      cy += 15;
    }
    return cy;
  };
  const drawGraficos = (charts) => {
    const cw = charts.length > 1 ? (W - 12) / 2 : W; // one alone takes the whole line, as on the page
    for (let k = 0; k < charts.length; k += 2) {
      const pair = charts.slice(k, k + 2);
      const h = Math.max(...pair.map((c) => chartH(c, cw)));
      if (y + h > BOTTOM) newPage();
      pair.forEach((c, i) => drawChart(c, M + i * (cw + 12), y, cw, h));
      y += h + 12;
    }
    y += 6;
  };
  const metaDe = (s) => [s.owner ? `de ${s.owner}` : "", plural(s.rows.length, "pendente", "pendentes"), s.late ? `${s.late} ${s.late === 1 ? "atrasado" : "atrasados"}` : ""].filter(Boolean).join(" · ");
  const tituloDe = (s, cont) => wrap(`${s.name}${cont ? " (continuação)" : ""}`, W - 26 - 14 - textWidth(metaDe(s), 9), 14, true); // inteiro, também em mais linhas
  const sectionHead = (s, cont = false) => {
    const cor = /^#[0-9a-f]{6}$/i.test(s.color || "") ? s.color : A;  // the icon of the list in its color, as on the screen
    const nome = tituloDe(s, cont);
    pdf.iconBox(M, y + 1, 19, IC["list-todo"], { color: cor, fill: mixWhite(cor, 0.16) });
    nome.forEach((t, k) => pdf.text(M + 26, y + 14 + k * 17, t, { size: 14, bold: true, color: C.fg }));
    pdf.text(M + W, y + 14, metaDe(s), { size: 9, color: C.mut, align: "right" });
    y += (nome.length - 1) * 17;
    pdf.line(M, y + 21, M + W, y + 21, { color: A, width: 1.5 });
    y += 30;
  };

  const DUE_W = 120;
  const drawLista = (s) => {
    if (y + 60 + (tituloDe(s).length - 1) * 17 > BOTTOM) newPage();
    sectionHead(s);
    if (!s.rows.length) {
      pdf.text(M, y + 10, "Nada pendente nesta lista.", { size: 10, color: C.mut });
      y += 26;
      return;
    }
    s.rows.forEach((r, i) => {
      const lines = wrap(r.title, W - 22 - DUE_W, 11);
      const tags = r.tags.length ? wrap(r.tags.join(" · "), W - 22 - DUE_W, 8.5) : [];
      const h = 8 + lines.length * 14 + tags.length * 11 + 6;
      if (y + h > BOTTOM) {
        newPage();
        sectionHead(s, true);
      }
      pdf.rect(M + 2, y + 7, 9, 9, { stroke: C.box, width: 1, r: 2 });
      lines.forEach((t, k) => pdf.text(M + 20, y + 15 + k * 14, t, { size: 11, color: C.fg }));
      tags.forEach((t, k) => pdf.text(M + 20, y + 15 + lines.length * 14 - 2 + k * 11, t, { size: 8.5, color: C.mut }));
      if (r.due) pdf.text(M + W, y + 15, r.due.text, { size: 9.5, bold: r.due.late, color: r.due.late ? C.late : C.fg, align: "right" });
      else pdf.text(M + W, y + 15, "sem prazo", { size: 9.5, color: C.mut, align: "right" });
      if (r.points) pdf.text(M + W, y + 27, `+${r.points} pontos`, { size: 8.5, bold: true, color: C.pts, align: "right" });
      y += h;
      if (i < s.rows.length - 1) pdf.line(M + 20, y, M + W, y, { color: C.line2 });
    });
    y += 16;
  };
  const { blocos, escondidos } = cartoes(rep, { itens, ordem, ocultos });
  for (const b of blocos) b.resumo ? drawResumo() : b.graficos ? drawGraficos(b.graficos) : drawLista(b.lista);
  if (!rep.sections.length) pdf.text(M, y + 10, "Nenhuma lista marcada.", { size: 11, color: C.mut });
  else if (escondidos) pdf.text(M, y + 10, SEM_CARTOES, { size: 11, color: C.mut });

  // the foot of each page: the mark of CorrerIA Code (as in Mais › Sobre) and, with more than one, the page
  const total = pdf.pages.length;
  const what = "DESENVOLVIMENTO DE SOFTWARES";
  const nameW = textWidth("Correr", 10.5, true) + textWidth("IA", 10.5, true) + textWidth(" Code", 10.5, true);
  const blockW = 16 + 8 + Math.max(nameW, textWidth(what, 6, true, 0.9));
  pdf.pages.forEach((ops, i) => {
    pdf.ops = ops;
    const fy = pdf.H - 34;
    pdf.line(M, fy - 16, M + W, fy - 16, { color: C.line });
    const bx = pdf.W / 2 - blockW / 2;
    pdf.path(tiltedSquare(bx + 8, fy + 1, 16, 4, -8), { fill: A, close: true });
    pdf.path(ZAP.map(([zx, zy]) => [(zx - 12) * 0.46, (zy - 12) * 0.46]).map(([zx, zy]) => {
      const a = (-8 * Math.PI) / 180;
      return [bx + 8 + zx * Math.cos(a) - zy * Math.sin(a), fy + 1 + zx * Math.sin(a) + zy * Math.cos(a)];
    }), { fill: "#1a1210", close: true });
    const tx = bx + 24;
    pdf.text(tx, fy, "Correr", { size: 10.5, bold: true, color: C.fg });
    pdf.text(tx + textWidth("Correr", 10.5, true), fy, "IA", { size: 10.5, bold: true, color: AT });
    pdf.text(tx + textWidth("CorrerIA", 10.5, true), fy, " Code", { size: 10.5, bold: true, color: C.fg });
    pdf.text(tx, fy + 9, what, { size: 6, bold: true, color: C.mut, spacing: 0.9 });
    if (total > 1) pdf.text(M + W, fy + 4, `página ${i + 1} de ${total}`, { size: 8, color: C.mut, align: "right" });
  });
  return pdf.build();
}
