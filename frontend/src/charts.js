// Mais › Gráficos: where the pending items are. By list (always); by room and by equipment only with
// Usar cômodos and Usar equipamentos on; by deadline with Controlar prazos on; and who does it
// (Nós mesmos × Serviço externo) when some task is done by someone from outside.
// Drawn by hand like the Divisão of the GerencIA (a split bar on top, then a row per part with its bar)
// and the Uso da IA: no chart library. summarize() counts (pure, tested); ChartsMixin draws it into
// <resolvia-panel>. A tap on a list opens it; on a room, an equipment or Serviço externo, Buscar with
// the word; on a deadline, Prazos.
// 2.159.0: and the ones of the history the server keeps (lib/historico.js, lib/tendencias.js): the late ones over time,
// created × done per week, the age of the pending ones, who did them and the repeated ones on time × late.
import { html, svg, nothing, unsafeSVG } from "../vendor/lit-all.min.js";
import { ICONS } from "./icons.js";
import { plural, colorVars, colorById, dueInfo, fold } from "./util.js";
import { deNovo, naoVeio } from "./busca.js";
import { porcentos, subLugar, somaD7, sinalLugares, sinalPrazo, sinalQuemFaz } from "../../resolvia/rootfs/app/lib/sinal-graficos.js";

const icon = (name, cls = "") =>
  html`<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${unsafeSVG(ICONS[name] || ICONS["list-checks"])}</svg>`;

/** Rows shown before "+N"; it only folds when that hides two or more. */
export const TOP = 6;

/** The parts of Por prazo, in order (like the groups of Prazos). */
export const DUE_PARTS = [
  { key: "late", label: "Atrasados", icon: "circle-alert" },
  { key: "today", label: "Hoje", icon: "clock" },
  { key: "week", label: "Próximos 7 dias", icon: "calendar-days" },
  { key: "later", label: "Mais adiante", icon: "calendar" },
  { key: "none", label: "Sem prazo", icon: "calendar-off" },
];

/**
 * 2.165.0 (o dono: «em todos os apps na parte de gráficos ter a opção de ordem dos cards»; «no mesmo padrão do agora do
 * correria»): os cartões dos Gráficos, na ordem de sempre, com o ícone e o nome da linha da Ordem dos cartões
 * (2.165.2: o botão no fim dos Gráficos). A ordem e os escondidos ficam nos ajustes do app (charts_order, charts_hidden):
 * os mesmos no celular e no computador.
 */
export const CHART_CARDS = [
  { id: "resumo", ic: "chart-column", name: "Resumo" },
  { id: "atrasadas-tempo", ic: "activity", name: "Atrasados ao longo do tempo" },
  { id: "semanas", ic: "chart-column", name: "Criados × concluídos por semana" },
  { id: "idades", ic: "hourglass", name: "Idade dos itens pendentes" },
  { id: "listas", ic: "list-checks", name: "Por lista" },
  { id: "rooms", ic: "door-open", name: "Por cômodo" },
  { id: "equips", ic: "package", name: "Por equipamento" },
  { id: "prazos", ic: "calendar-clock", name: "Por prazo" },
  { id: "pessoas", ic: "users", name: "Concluídos por pessoa" },
  { id: "repetidas", ic: "repeat", name: "Repetidos: em dia × atrasados" },
  { id: "quem", ic: "hard-hat", name: "Quem faz" },
];
/** Os que saem do histórico do servidor. */
const DO_SERVIDOR = ["atrasadas-tempo", "semanas", "idades", "pessoas", "repetidas"];

/** A ordem guardada primeiro (sem repetir e sem os que não existem mais); um cartão que ela não tem, um novo, no fim. */
export function chartOrder(saved, all = CHART_CARDS.map((c) => c.id)) {
  const keep = (Array.isArray(saved) ? saved : []).filter((id, i, a) => all.includes(id) && a.indexOf(id) === i);
  return [...keep, ...all.filter((id) => !keep.includes(id))];
}

/** O cartão solto no lugar de outro, na ordem inteira (os que estão fora da lista, sem o recurso ligado, não saem do lugar). */
export function chartMove(order, id, to) {
  const ids = [...order];
  const i = ids.indexOf(id);
  const j = ids.indexOf(to);
  if (i < 0 || j < 0 || i === j) return ids;
  ids.splice(i, 1);
  ids.splice(j, 0, id);
  return ids;
}

const isDone = (i) => i.status === "completed";
/** "2026-12-13" -> the number of the day (the x of the line). */
const dayNum = (dia) => Math.round(Date.UTC(+dia.slice(0, 4), +dia.slice(5, 7) - 1, +dia.slice(8, 10)) / 86400000);
/** "2026-12-13" -> "13/12". */
export const curto = (dia) => `${Number(dia.slice(8, 10))}/${Number(dia.slice(5, 7))}`;

/** Most first; ties keep the order given (Mais › Listas, the InventarIA); the ones at zero go out. */
export function rank(rows) {
  return rows
    .map((r, k) => [r, k])
    .filter(([r]) => r.n > 0)
    .sort((a, b) => b[0].n - a[0].n || a[1] - b[1])
    .map(([r]) => r);
}

/** The first `top` rows and, folded, how many more and their pending (nothing folded when open). */
export function foldTop(rows, open = false, top = TOP) {
  if (open || rows.length <= top + 1) return { shown: rows, more: 0, moreN: 0 };
  const rest = rows.slice(top);
  return { shown: rows.slice(0, top), more: rest.length, moreN: rest.reduce((n, r) => n + r.n, 0) };
}

/** The part of Por prazo of a pending item: late, today, week (the next 7 days), later or none. */
export function dueKey(due, now = new Date()) {
  const d = dueInfo(due, now);
  if (!d) return "none";
  if (d.overdue) return "late";
  if (d.diff === 0) return "today";
  return d.diff < 7 ? "week" : "later";
}

/** 0–100, at least 1 when there is something (a sliver of bar, "1%"). */
const share = (n, of) => (n && of ? Math.max(1, Math.round((n / of) * 100)) : 0);

/**
 * The pending items of the lists on screen (the hidden ones are not passed in), counted:
 * lists [{id, name, color, icon, items, pending, noDue}]; due: Controlar prazos on;
 * rooms [{id, nome}] / equips [{id, nome, comodo, room}] (null when off); roomsOf, equipsOf and extOf
 * read a task (listId, summary). A task with several equipments counts for each one, and for each of
 * their rooms (once per room). Returns {pending, done, lists, rooms, equips, due, ext}: null for a chart that
 * is off or has nothing to show.
 */
export function summarize({ lists = [], due = true, rooms = null, equips = null, roomsOf = () => [], equipsOf = () => [], extOf = () => null, now = new Date() } = {}) {
  const roomIds = new Set((rooms || []).map((r) => r.id));
  const equipById = new Map((equips || []).map((e) => [e.id, e]));
  const perRoom = new Map();
  const perEquip = new Map();
  const lateRoom = new Map();
  const lateEquip = new Map();
  const who = new Map();
  const parts = Object.fromEntries(DUE_PARTS.map((p) => [p.key, 0]));
  const add = (m, k) => m.set(k, (m.get(k) || 0) + 1);
  let pending = 0;
  let done = 0;
  let noRoom = 0;
  let noEquip = 0;
  let house = 0;
  let ext = 0;
  let extLate = 0;
  let dated = false;
  const perList = lists.map((l) => {
    const open = (l.items || []).filter((i) => !isDone(i));
    const n = l.items ? open.length : Number(l.pending) || 0;
    pending += n;
    done += (l.items || []).length - open.length;
    const withDue = due && !l.noDue;
    if (withDue && open.length) dated = true;
    let late = 0;
    for (const i of open) {
      // 2.159.0: the late ones of each list, room and equipment (the problem beside the count)
      const atrasada = withDue && dueKey(i.due, now) === "late";
      if (atrasada) late++;
      const es = equips ? [...new Set(equipsOf(l.id, i.summary))].filter((id) => equipById.has(id)) : [];
      if (equips) {
        for (const id of es) {
          add(perEquip, id);
          if (atrasada) add(lateEquip, id);
        }
        if (!es.length) noEquip++;
      }
      if (rooms) {
        const rs = new Set([...roomsOf(l.id, i.summary), ...es.map((id) => equipById.get(id).comodo)].filter((id) => roomIds.has(id)));
        for (const id of rs) {
          add(perRoom, id);
          if (atrasada) add(lateRoom, id);
        }
        if (!rs.size) noRoom++;
      }
      const e = extOf(l.id, i.summary);
      if (!e) house++;
      else {
        ext++;
        if (atrasada) extLate++;
        if (typeof e === "string") {
          const w = who.get(fold(e)) || { name: e, n: 0 };
          w.n++;
          who.set(fold(e), w);
        }
      }
      // 2.175.0 (RE-T06): a data que não é prazo (a lista sem prazos, a da integração) conta em Sem prazo, como no Relatório
      // (lib/report.js): a soma fecha com as pendentes
      if (due) parts[withDue ? dueKey(i.due, now) : "none"]++;
    }
    return { id: l.id, name: l.name, color: l.color, icon: l.icon, n, late };
  });
  return {
    pending,
    done,
    lists: rank(perList),
    rooms: rooms ? { rows: rank(rooms.map((r) => ({ id: r.id, name: r.nome, n: perRoom.get(r.id) || 0, late: lateRoom.get(r.id) || 0 }))), none: noRoom } : null,
    equips: equips ? { rows: rank(equips.map((e) => ({ id: e.id, name: e.nome, room: e.room || "", n: perEquip.get(e.id) || 0, late: lateEquip.get(e.id) || 0 }))), none: noEquip } : null,
    due: dated ? DUE_PARTS.map((p) => ({ ...p, n: parts[p.key] })).filter((p) => p.n) : null,
    // 2.162.0: late, os serviços externos atrasados; prazos, alguma lista com prazo (o sinal de Quem faz)
    ext: ext ? { house, ext, late: extLate, prazos: dated, who: rank([...who.values()]) } : null,
  };
}

/** "lista", "lista e prazo", "lista, cômodo e prazo". */
const joinWords = (w) => (w.length > 1 ? `${w.slice(0, -1).join(", ")} e ${w[w.length - 1]}` : w[0]);

export const ChartsMixin = (Base) =>
  class extends Base {
    /** What the charts are of (the line of the menu Mais, and what the Conversa is told). */
    _chartsLine() {
      return `Itens pendentes por ${joinWords(["lista", this._roomsOn() && "cômodo", this._equipsOn() && "equipamento", this._dueOn() && "prazo"].filter(Boolean))}.`;
    }

    _chartsData(now = new Date()) {
      const roomsOn = this._roomsOn();
      return summarize({
        lists: this._visible(),
        due: this._dueOn(),
        rooms: roomsOn ? this._roomList() : null,
        equips: this._equipsOn() ? this._equipList().map((e) => ({ ...e, room: (roomsOn && this._roomName(e.comodo)) || "" })) : null,
        roomsOf: (l, s) => this._roomIdsOf(l, s),
        equipsOf: (l, s) => this._equipIdsOf(l, s),
        extOf: (l, s) => this._externalOf(l, s),
        now,
      });
    }

    /** A room, an equipment or Serviço externo: Buscar with the word, the pending ones, found by it. */
    _chartsSearch(word, by) {
      this._haptic("light");
      this._query = word;
      this._searchDone = false;
      if (by === "rooms") this._searchRooms = true;
      if (by === "equips") this._searchEquips = true;
      if (by === "ext") this._searchExt = true;
      this._go("/buscar");
    }

    _chartsOpen(key) {
      return !!(this._chartsFolds && this._chartsFolds[key]);
    }

    _chartsToggle(key) {
      this._chartsFolds = { ...(this._chartsFolds || {}), [key]: !this._chartsOpen(key) };
      this.requestUpdate();
    }

    /** 2.165.0: os ajustes do app (charts_order, charts_hidden); sem eles, a ordem de sempre e todos à vista. */
    _chartsPref(key) {
      const v = this._app ? this._app(key, null) : null;
      return Array.isArray(v) ? v : null;
    }
    _chartsHidden() {
      return new Set(this._chartsPref("charts_hidden") || []);
    }
    /** Os cartões que a Ordem dos cartões mostra: os de um recurso desligado ficam de fora (e no lugar deles). */
    _chartsAvail(id) {
      if (id === "atrasadas-tempo" || id === "prazos") return this._dueOn();
      if (id === "rooms") return this._roomsOn();
      if (id === "equips") return this._equipsOn();
      if (id === "repetidas") return !this._repeatOn || this._repeatOn();
      if (id === "quem") return !this._extOn || this._extOn();
      return true;
    }
    _dropChartCard(id, to) {
      this._saveAppPrefs({ charts_order: chartMove(chartOrder(this._chartsPref("charts_order")), id, to) });
    }
    _showChartCard(id, on) {
      const h = [...this._chartsHidden()].filter((x) => x !== id);
      if (!on) h.push(id);
      this._saveAppPrefs({ charts_hidden: h.length ? h : null });
    }
    /**
     * Gráficos › Ordem dos cartões (2.165.2; o dono: «falei para você fazer a ordem dos cards igual do resolvia que fica
     * direto na aba lá embaixo num botão ordem dos cards»; «E você tá jogando isso para dentro das configs?»): a janela do
     * Agora (o _renderOrderSheet), com a chave Mostrar de cada cartão; os de um recurso desligado ficam de fora.
     */
    _renderChartsSheet() {
      const hidden = this._chartsHidden();
      const order = chartOrder(this._chartsPref("charts_order"));
      const info = (id) => {
        const c = CHART_CARDS.find((x) => x.id === id);
        return id === "equips" && this._soBens && this._soBens() ? { ...c, ic: "car", name: "Por bens" } : c;
      };
      return this._renderOrderSheet({
        note: "A ordem dos Gráficos e quais cartões aparecem, para todos da casa.",
        rows: order.filter((id) => this._chartsAvail(id)).map((id) => ({ ...info(id), off: hidden.has(id) })),
        drop: (id, to) => this._dropChartCard(id, to),
        reset: order.join() !== CHART_CARDS.map((c) => c.id).join() ? () => this._saveAppPrefs({ charts_order: null }) : null,
        show: (id, on) => this._showChartCard(id, on),
      });
    }

    /** A chart: the icon in the soft square and its title, like the sections of Mais. */
    _gPanel(key, ic, title, body) {
      return html`<div class="panel g-panel" id="g-${key}">
        <div class="mais-head"><span class="mais-ic" aria-hidden="true">${icon(ic)}</span><h2>${title}</h2></div>
        ${body}
      </div>`;
    }

    /**
     * 2.150.0 (o dono, com o print dos Gráficos: "no gráfico do resolvia faltou um resumo, igual dos outros apps"): o cartão
     * Resumo no alto, na largura toda, com os números (os .g-kpis da CronologIA e do MemorIA): as pendentes, as concluídas e,
     * com o Controlar prazos, as atrasadas e as de hoje; sem ele, as listas e, havendo, o Serviço externo.
     */
    _gResumo(s, h = this._hist) {
      const parte = (k) => ((s.due || []).find((p) => p.key === k) || { n: 0 }).n;
      const listas = this._visible().length;
      // 2.151.0 (o dono: "faltou uns icones nesses cards de resumo, de todos os apps")
      // 2.159.0: as Concluídas eram as marcadas que ainda estavam nas listas (um % que não dizia nada): agora, as dos
      // últimos 7 dias, do histórico, com as criadas ao lado (verde quando a fila anda)
      const feitas = h ? h.feitas7 : null;
      const kpis = [
        { ic: "list-todo", n: s.pending, t: s.pending === 1 ? "Pendente" : "Pendentes", sub: `em ${plural(s.lists.length, "lista", "listas")}` },
        {
          ic: "circle-check",
          n: h ? feitas : "–",
          t: feitas === 1 ? "Concluído" : "Concluídos",
          sub: !h ? "em 7 dias" : h.historico < 7 ? `desde ${curto(h.inicio)}` : `em 7 dias · ${plural(h.criadas7, "criado", "criados").replace(" ", "\u00a0")}`,
          cls: h && feitas && feitas >= h.criadas7 ? "bom" : "",
        },
        ...(this._dueOn()
          ? [
              { ic: "triangle-alert", n: parte("late"), t: parte("late") === 1 ? "Atrasado" : "Atrasados", cls: parte("late") ? "late" : "" },
              { ic: "calendar-clock", n: parte("today"), t: "Para hoje" },
            ]
          : [
              { ic: "layout-list", n: listas, t: listas === 1 ? "Lista" : "Listas" },
              ...(s.ext ? [{ ic: "hard-hat", n: s.ext.ext, t: "Serviço externo" }] : []),
            ]),
      ];
      return html`<div class="panel g-panel g-full" id="g-resumo">
        <div class="mais-head"><span class="mais-ic" aria-hidden="true">${icon("chart-column")}</span><h2>Resumo</h2></div>
        <div class="g-kpis" style="--k:${kpis.length}">
          ${kpis.map(
            (k) => html`<div class="g-kpi ${k.cls || ""}"><span class="g-kpi-ic">${icon(k.ic)}</span><b>${k.n}</b><span class="g-kpi-t">${k.t}</span>${k.sub ? html`<small>${k.sub}</small>` : nothing}</div>`,
          )}
        </div>
      </div>`;
    }

    /** The whole split in parts, by size (no text: the rows below carry the names and numbers). */
    _gSplit(label, parts) {
      if (parts.length < 2) return nothing;
      return html`<div class="g-split" role="img" aria-label="${label}: ${parts.map((p) => `${p.name} ${p.n}`).join(", ")}">
        ${parts.map((p) => html`<i class=${p.cls || ""} style="flex:${p.n} 1 0;${p.style || ""}" title="${p.name}: ${p.n}"></i>`)}
      </div>`;
    }

    /** A row: its tile (optional), the name (and a word beside it), the number (and the share) and its bar. */
    _gRow({ name, sub = "", n, max, pct = null, tile = "", cls = "", style = "", go = null, label = "" }) {
      const body = html`${tile ? html`<span class="g-tile">${icon(tile)}</span>` : nothing}
        <span class="g-name"><b>${name}</b>${sub ? html`<small>${sub}</small>` : nothing}</span>
        <span class="g-n">${n}</span>
        <span class="g-bar"><i style="width:${share(n, max)}%"></i></span>
        ${pct != null ? html`<span class="g-pct">${pct}%</span>` : nothing}`;
      const c = `g-row ${tile ? "" : "bare"} ${pct != null ? "with-pct" : ""} ${cls}`;
      return go ? html`<button class=${c} style=${style} aria-label=${label || name} @click=${go}>${body}</button>` : html`<div class=${c} style=${style}>${body}</div>`;
    }

    /** "+3 listas" under the first rows (opens the others), and "Ver menos" when open. */
    _gMore(key, rows, f, unit) {
      if (rows.length <= TOP + 1) return nothing;
      const open = this._chartsOpen(key);
      return html`<button class="g-more ${open ? "open" : ""}" aria-expanded=${open ? "true" : "false"} @click=${() => this._chartsToggle(key)}>
        <span class="g-more-t">${open ? "Ver menos" : `+${plural(f.more, unit[0], unit[1])}`}</span>${open ? nothing : html`<span class="g-n">${f.moreN}</span>`}${icon("chevron-down", "chev")}
      </button>`;
    }

    /**
     * Por lista: as pendentes de cada lista e, ao lado, o que importa: as atrasadas e quanto mudou em 7 dias (2.159.0, do
     * histórico; o dono: «Por lista só se mostrar uma tendência ou um problema»).
     */
    _gLists(rows, h = this._hist) {
      const f = foldTop(rows, this._chartsOpen("lists"));
      const tone = (l) => colorVars(l.color, this._dark);
      const d7 = (l) => (h && h.listas && h.listas[l.id] ? h.listas[l.id].d7 : 0);
      const sub = (l) => subLugar(l.late, d7(l));
      // 2.162.0: o sinal do alto (lib/sinal-graficos.js), o mesmo do Relatório
      const s = sinalLugares(rows.map((l) => ({ ...l, d7: d7(l) })), h && h.listas ? somaD7(Object.fromEntries(Object.entries(h.listas).map(([k, v]) => [k, v.d7]))) : null);
      const split = [...f.shown.map((l) => ({ name: l.name, n: l.n, style: tone(l) })), ...(f.more ? [{ name: `+${plural(f.more, "lista", "listas")}`, n: f.moreN, cls: "k-rest" }] : [])];
      return this._gPanel(
        "listas",
        "list-checks",
        "Por lista",
        html`${s.frase ? this._gSinal(s.sinal, s.frase) : nothing}${this._gSplit("Pendentes por lista", split)}
          ${f.shown.map((l) => this._gRow({ name: l.name, sub: sub(l), n: l.n, max: rows[0].n, tile: l.icon, style: tone(l), cls: l.late ? "tem-late" : "", go: () => this._go(`/lista/${l.id}`), label: `${l.name}: ${plural(l.n, "pendente", "pendentes")}` }))}
          ${this._gMore("lists", rows, f, ["lista", "listas"])}`,
      );
    }

    /**
     * Por cômodo and Por equipamento: the most pending first (a task in two counts in both); a tap searches it. 2.162.0:
     * beside each, the late ones and the change in 7 days (h.lugares, by id, from the history), and the signal on top.
     */
    _gPlaces(key, ic, title, data, words, h = this._hist) {
      const [none, empty, unit] = words;
      if (!data.rows.length) return this._gPanel(key, ic, title, html`<p class="panel-lead g-empty">${empty}</p>`);
      const f = foldTop(data.rows, this._chartsOpen(key));
      const mudou = h && h.lugares ? h.lugares[key === "rooms" ? "comodos" : "equipamentos"] : null;
      const d7 = (r) => (mudou ? mudou[r.id] || 0 : 0);
      const s = sinalLugares(data.rows.map((r) => ({ ...r, d7: d7(r) })), somaD7(mudou));
      return this._gPanel(
        key,
        ic,
        title,
        html`${s.frase ? this._gSinal(s.sinal, s.frase) : nothing}${f.shown.map((r) => this._gRow({ name: r.name, sub: subLugar(r.late, d7(r), r.room || ""), n: r.n, max: data.rows[0].n, cls: r.late ? "tem-late" : "", style: key === "rooms" ? this._comodoCor(r.id) : "", go: () => this._chartsSearch(r.name, key), label: `${r.name}: ${plural(r.n, "pendente", "pendentes")}` }))}
          ${this._gMore(key, data.rows, f, unit)}
          ${data.none ? html`<p class="g-foot">${none}: <b>${data.none}</b></p>` : nothing}`,
      );
    }

    /** Por prazo: the parts of all the pending ones, in the colors of Prazos (late red, today amber, the rest grey). */
    _gDue(parts) {
      const pct = porcentos(parts.map((p) => p.n));
      const max = Math.max(...parts.map((p) => p.n));
      // 2.162.0: o sinal: as atrasadas e a parte delas nas que têm prazo, ou Nada atrasado
      const s = sinalPrazo(parts);
      return this._gPanel(
        "prazos",
        "calendar-clock",
        "Por prazo",
        html`${this._gSinal(s.sinal, s.frase)}${this._gSplit("Pendentes por prazo", parts.map((p) => ({ name: p.label, n: p.n, cls: `k-${p.key}` })))}
          ${parts.map((p, i) =>
            this._gRow({ name: p.label, n: p.n, max, pct: pct[i], tile: p.icon, cls: `k-${p.key}`, go: p.key === "none" ? null : () => this._go(""), label: `${p.label}: ${plural(p.n, "pendente", "pendentes")}` }),
          )}`,
      );
    }

    /** Quem faz: Nós mesmos × Serviço externo (with who, when said); Serviço externo opens Buscar with it. */
    _gWho(x) {
      // who: the one with the most, and how many others ("Eletricista +1")
      const names = x.who.length ? x.who[0].name + (x.who.length > 1 ? ` +${x.who.length - 1}` : "") : "";
      const parts = [
        { key: "house", name: "Nós mesmos", n: x.house, icon: "house" },
        { key: "ext", name: "Serviço externo", n: x.ext, icon: "hard-hat", sub: names, go: () => this._chartsSearch("Serviço externo", "ext") },
      ].filter((p) => p.n);
      const pct = porcentos(parts.map((p) => p.n));
      // 2.162.0: o sinal: os serviços externos atrasados (sem o Controlar prazos, sem frase)
      const s = sinalQuemFaz(x.late || 0, !!x.prazos);
      return this._gPanel(
        "quem",
        "hard-hat",
        "Quem faz",
        html`${s.frase ? this._gSinal(s.sinal, s.frase) : nothing}${this._gSplit("Quem faz", parts.map((p) => ({ name: p.name, n: p.n, cls: `k-${p.key}` })))}
          ${parts.map((p, i) => this._gRow({ name: p.name, sub: p.sub, n: p.n, max: Math.max(x.house, x.ext), pct: pct[i], tile: p.icon, cls: `k-${p.key}`, go: p.go, label: `${p.name}: ${plural(p.n, "pendente", "pendentes")}` }))}`,
      );
    }

    // ---------------------------------------------------------------- 2.159.0: os de tendência, do histórico do servidor

    /**
     * 2.159.0 (o dono: «gráficos que realmente importam, que tragam coisas boas ou ruins»): os gráficos de tendência vêm
     * do servidor (resolvia/historico/get, das listas da tela), de novo a cada minuto com a tela aberta; enquanto isso, o
     * que já está na tela fica (o PADROES.md, «Trocar o filtro não pisca»). 2.174.0: o que não veio espera o mesmo minuto
     * (antes, sem nenhum histórico, pedia outra vez a cada desenho da tela), o Tentar de novo ou a volta da conexão.
     */
    _histLoad(now = Date.now()) {
      const ids = this._visible().map((l) => l.id);
      const key = ids.join(",");
      if (this._histBusy || (this._histIds === key && now - this._histAt < 60000)) return;
      this._histBusy = true;
      this.hass
        .callWS({ type: "resolvia/historico/get", ids })
        .then((h) => {
          this._hist = h;
          this._histErro = "";
        })
        .catch((e) => {
          this._histErro = naoVeio(e, "ResolvIA");
        })
        .finally(() => {
          this._histBusy = false;
          this._histAt = Date.now();
          this._histIds = key;
          this.requestUpdate();
        });
    }

    _histDeNovo() {
      this._histErro = "";
      this._histAt = 0;
      this.requestUpdate();
    }

    /** Ainda sem o bastante: a frase de juntando dados, nunca um gráfico vazio ou reto. */
    _gAinda(texto) {
      return html`<p class="panel-lead g-empty g-ainda">${icon("hourglass")}<span>${texto}</span></p>`;
    }

    /** A frase do sinal, no alto do gráfico: verde o que está bom, vermelho o que está ruim. */
    _gSinal(sinal, texto) {
      return html`<p class="g-sinal ${sinal}">${icon(sinal === "ruim" ? "triangle-alert" : sinal === "bom" ? "circle-check" : "activity")}<span>${texto}</span></p>`;
    }

    /** Atrasados ao longo do tempo: uma linha, do retrato de cada dia; vermelha quando cresce. */
    _gAtrasadasTempo(h) {
      const a = h.atrasadas;
      if (!a.pronto) return this._gPanel("atrasadas-tempo", "activity", "Atrasados ao longo do tempo", this._gAinda(`Ainda juntando dados: o gráfico aparece com 1 semana de histórico.`));
      const s = a.serie;
      const W = 300;
      const H = 90;
      const top = Math.max(1, ...s.map((p) => p.n));
      const dia0 = dayNum(s[0].dia);
      const span = Math.max(1, dayNum(s[s.length - 1].dia) - dia0);
      const pts = s.map((p) => [((dayNum(p.dia) - dia0) / span) * W, H - (p.n / top) * (H - 6) - 3]);
      const line = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
      return this._gPanel(
        "atrasadas-tempo",
        "activity",
        "Atrasados ao longo do tempo",
        html`${this._gSinal(a.sinal, a.frase)}
          <div class="g-linha ${a.sinal}" role="img" aria-label="Atrasados por dia: ${s.map((p) => `${curto(p.dia)} ${p.n}`).join(", ")}">
            <span class="g-max">${top}</span>
            <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
              ${svg`<polygon class="g-area" points="0,${H} ${line} ${W},${H}"></polygon><polyline class="g-traco" points=${line}></polyline>`}
            </svg>
          </div>
          <div class="g-eixo"><span>${curto(s[0].dia)}</span><span>Hoje</span></div>`,
      );
    }

    /** Criados × concluídos, de 7 em 7 dias: duas colunas por semana; o saldo das últimas 4 diz se a fila diminui. */
    _gSemanas(h) {
      const w = h.semanas;
      if (!w.pronto) return this._gPanel("semanas", "chart-column", "Criados × concluídos por semana", this._gAinda(`Ainda juntando dados: o gráfico aparece com 2 semanas de histórico.`));
      const top = Math.max(1, ...w.serie.map((x) => Math.max(x.criadas, x.feitas)));
      const alt = (n) => (n ? Math.max(4, Math.round((n / top) * 100)) : 0);
      const c = w.serie.reduce((n, x) => n + x.criadas, 0);
      const f = w.serie.reduce((n, x) => n + x.feitas, 0);
      return this._gPanel(
        "semanas",
        "chart-column",
        "Criados × concluídos por semana",
        html`${this._gSinal(w.sinal, w.frase)}
          <div class="g-cols" role="img" aria-label="Por semana: ${w.serie.map((x) => `até ${curto(x.ate)} ${x.criadas} criados e ${x.feitas} concluídos`).join("; ")}">
            ${w.serie.map(
              (x) => html`<div class="g-col">
                <div class="g-col-bars"><i class="k-criadas" style="height:${alt(x.criadas)}%"></i><i class="k-feitas" style="height:${alt(x.feitas)}%"></i></div>
                <small>${curto(x.de)}</small>
              </div>`,
            )}
          </div>
          <div class="g-leg"><span><i class="k-criadas"></i>Criados <b>${c}</b></span><span><i class="k-feitas"></i>Concluídos <b>${f}</b></span></div>
          <p class="g-foot">Criados conta também os repetidos que voltaram.</p>`,
      );
    }

    /** Idade dos itens pendentes: há quanto tempo cada um está na lista; Mais de 30 dias em vermelho. */
    _gIdades(h) {
      const d = h.idades;
      const parts = d.faixas.filter((f) => f.n);
      if (!parts.length) return nothing;
      const max = Math.max(...parts.map((f) => f.n));
      const pct = porcentos(parts.map((f) => f.n));
      return this._gPanel(
        "idades",
        "hourglass",
        "Idade dos itens pendentes",
        html`${d.frase ? this._gSinal(d.sinal, d.frase) : nothing}
          ${parts.map((f, i) => this._gRow({ name: f.nome, n: f.n, max, pct: pct[i], cls: `k-${f.key}` }))}
          ${d.desde ? html`<p class="g-foot">Desde ${curto(d.desde.dia)}: <b>${d.desde.n}</b> já estavam nas listas quando o app começou a contar.</p>` : nothing}`,
      );
    }

    /** Concluídos por pessoa, nas últimas 4 semanas: quem concluiu (pela tela, pelos pontos, pelo CorrerIA). */
    _gPessoas(h) {
      const p = h.pessoas;
      const rows = p.linhas.map((x) => ({ name: x.nome, n: x.n, style: x.cor ? colorVars(colorById(x.cor), this._dark) : "" })); // 2.175.0 (FA-X09): cada pessoa na cor dela
      if (!rows.length) return this._gPanel("pessoas", "users", "Concluídos por pessoa", this._gAinda("Ainda juntando dados: o gráfico aparece quando o app souber quem concluiu um item."));
      const f = foldTop(rows, this._chartsOpen("pessoas"));
      return this._gPanel(
        "pessoas",
        "users",
        "Concluídos por pessoa",
        html`<p class="g-lead">Nas últimas 4 semanas.</p>
          ${f.shown.map((x) => this._gRow({ ...x, max: rows[0].n }))}
          ${this._gMore("pessoas", rows, f, ["pessoa", "pessoas"])}
          ${p.sem ? html`<p class="g-foot">Sem saber quem: <b>${p.sem}</b></p>` : nothing}`,
      );
    }

    /** Repetidos: em dia × atrasados, por item que se repete (90 dias); os que mais atrasam primeiro. */
    _gRepetidas(h) {
      const r = h.repetidas;
      if (!r.linhas.length) return this._gPanel("repetidas", "repeat", "Repetidos: em dia × atrasados", this._gAinda("Ainda juntando dados: o gráfico aparece quando um item que se repete for concluído."));
      const rows = r.linhas.map((x) => ({ ...x, n: x.ok + x.late + x.sem }));
      const f = foldTop(rows, this._chartsOpen("repetidas"));
      return this._gPanel(
        "repetidas",
        "repeat",
        "Repetidos: em dia × atrasados",
        html`${this._gSinal(r.sinal, r.frase)}
          ${f.shown.map(
            (x) => html`<div class="g-row bare duo">
              <span class="g-name"><b>${x.nome}</b><small>${[x.ok ? `${x.ok} em dia` : "", x.late ? `${x.late} ${x.late === 1 ? "atrasado" : "atrasados"}` : "", x.sem ? `${x.sem} sem prazo` : ""].filter(Boolean).join(" · ")}</small></span>
              <span class="g-n">${x.n}</span>
              <span class="g-bar"><i class="k-feitas" style="width:${share(x.ok, x.n)}%"></i><i class="k-late" style="width:${share(x.late, x.n)}%"></i></span>
            </div>`,
          )}
          ${this._gMore("repetidas", rows, f, ["item", "itens"])}
          <p class="g-foot">Nos últimos 90 dias.</p>`,
      );
    }

    /** Mais › Gráficos. */
    _renderCharts() {
      const sem = this._semLista("chart-column");
      if (sem) return html`<section class="page">${this._renderPageHead("Gráficos", null, "lateral")}${sem}</section>`;
      const s = this._chartsData();
      const h = this._hist;
      const status = { text: s.pending ? `${plural(s.pending, "pendente", "pendentes")} em ${plural(s.lists.length, "lista", "listas")}` : "Nada pendente" };
      // 2.159.0: os de tendência primeiro (o que piorou ou melhorou), depois onde estão as pendências; 2.165.0: na ordem e
      // sem os escondidos da Ordem dos cartões (cada um segue a regra dele quando não tem o que mostrar)
      const draw = {
        resumo: () => (s.pending ? this._gResumo(s) : nothing),
        "atrasadas-tempo": () => (h && this._dueOn() ? this._gAtrasadasTempo(h) : nothing),
        semanas: () => (h ? this._gSemanas(h) : nothing),
        idades: () => (h && s.pending ? this._gIdades(h) : nothing),
        listas: () => (s.pending ? this._gLists(s.lists) : nothing),
        rooms: () => (s.pending && s.rooms ? this._gPlaces("rooms", "door-open", "Por cômodo", s.rooms, ["Sem cômodo", "Nenhum item pendente com cômodo.", ["cômodo", "cômodos"]]) : nothing),
        equips: () =>
          s.pending && s.equips
            ? this._soBens()
              ? this._gPlaces("equips", "car", "Por bens", s.equips, ["Sem bem", "Nenhum item pendente com bem.", ["bem", "bens"]])
              : this._gPlaces("equips", "package", "Por equipamento", s.equips, ["Sem equipamento", "Nenhum item pendente com equipamento.", ["equipamento", "equipamentos"]])
            : nothing,
        prazos: () => (s.pending && s.due ? this._gDue(s.due) : nothing),
        pessoas: () => (h ? this._gPessoas(h) : nothing),
        repetidas: () => (h && h.repetidas ? this._gRepetidas(h) : nothing),
        quem: () => (s.pending && s.ext ? this._gWho(s.ext) : nothing),
      };
      const hidden = this._chartsHidden();
      const cards = chartOrder(this._chartsPref("charts_order")).filter((id) => !hidden.has(id)).map((id) => draw[id]());
      // 2.174.0: os que vêm do servidor não vieram (sem conexão): a frase e o Tentar de novo, no alto dos outros
      const falta = !h && this._histErro && DO_SERVIDOR.some((id) => !hidden.has(id));
      return html`<section class="page">
        ${this._renderPageHead("Gráficos", status, "lateral")}
        ${falta ? deNovo(`Alguns gráficos não abriram. ${this._histErro}`, () => this._histDeNovo()) : nothing}
        ${s.pending
          ? html`${this._dobrarTudo(".g-grid > .panel > .mais-head")}<div class="g-grid">${cards}</div>`
          : html`<div class="panel">
                <div class="empty">
                  <div class="em-icon">${icon("chart-column")}</div>
                  <h3>Nada pendente</h3>
                </div>
              </div>
              ${h ? html`<div class="g-grid">${cards}</div>` : nothing}`}
        ${/* 2.165.2: no fim da aba, como no Agora */ ""}
        ${s.pending || h ? html`<button class="add-line now-order" @click=${() => this._openSheet("graficos")}>${icon("sliders-horizontal")}Ordem dos cartões</button>` : nothing}
      </section>`;
    }
  };

export const chartStyles = `
  .g-panel { padding-bottom: 12px; }
  .g-panel.fechada { padding-bottom: 6px; }
  /* 2.150.0: o Resumo, os números do alto (os .g-kpis da CronologIA e do MemorIA), 18 px até a borda de baixo */
  .g-kpis { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin: 0 0 6px; }
  /* 2.151.0: o ícone e o nome em cima, o número embaixo */
  .g-kpi { display: grid; grid-template-columns: 30px minmax(0, 1fr); align-items: center; align-content: start; column-gap: 10px; row-gap: 6px;
    padding: 12px 14px; border-radius: 14px; background: var(--rv-surface-2); border: 1px solid var(--rv-line); min-width: 0; container: kpi / inline-size; }
  .g-kpi-ic { grid-column: 1; grid-row: 1; width: 30px; height: 30px; border-radius: 9px; display: grid; place-items: center; background: var(--rv-accent-soft); color: var(--rv-accent-ink); }
  .g-kpi-ic .i { width: 18px; height: 18px; }
  .g-kpi > .g-kpi-t { grid-column: 2 / -1; grid-row: 1; min-width: 0; font-size: 14px; font-weight: 600; line-height: 1.2; }
  .g-kpi > b { grid-column: 1 / 3; grid-row: 2; min-width: 0; font-family: var(--rv-display); font-size: 26px; font-weight: 700; line-height: 1.05; font-variant-numeric: tabular-nums; }
  .g-kpi > small { grid-column: 1 / -1; grid-row: 3; margin-top: -4px; font-size: 13px; color: var(--rv-muted); }
  .g-kpi.late > b { color: var(--rv-late); }
  /* 2.175.0 (RE-T19; «nada corta em 320 px»): onde o nome não cabe ao lado do ícone, ele vai para a linha de baixo */
  @container kpi (max-width: 115.98px) {
    .g-kpi > .g-kpi-t { grid-column: 1 / -1; grid-row: 2; }
    .g-kpi > b { grid-row: 3; }
    .g-kpi > small { grid-row: 4; }
  }
  @media (min-width: 640px) {
    .g-kpis { grid-template-columns: repeat(var(--k, 4), minmax(0, 1fr)); }
  }
  .g-split { display: flex; gap: 2px; height: 12px; margin: 0 0 12px; }
  .g-split i { display: block; min-width: 4px; background: var(--c, var(--rv-accent)); }
  .g-split i:first-child { border-radius: 6px 0 0 6px; }
  .g-split i:last-child { border-radius: 0 6px 6px 0; }
  .g-split i:only-child { border-radius: 6px; }
  .g-row { display: grid; grid-template-columns: 34px minmax(0, 1fr) auto; grid-template-rows: auto auto; column-gap: 12px; row-gap: 7px; align-items: center;
    width: calc(100% + 16px); margin: 0 -8px; padding: 9px 8px; border-radius: 12px; text-align: left; color: var(--rv-text); }
  .g-row.bare { grid-template-columns: minmax(0, 1fr) auto; }
  .g-tile { grid-row: 1 / 3; width: 34px; height: 34px; border-radius: 11px; display: grid; place-items: center; background: var(--cs, var(--rv-surface-2)); color: var(--ci, var(--rv-text-2)); }
  .g-tile .i { width: 18px; height: 18px; }
  /* the word beside the name (the room of an equipment, who does it) shows whole or not at all: it wraps to a hidden line */
  .g-name { display: flex; flex-wrap: wrap; align-items: baseline; column-gap: 8px; min-width: 0; height: 20px; overflow: hidden; }
  .g-name b { flex: 0 1 auto; max-width: 100%; min-width: 0; font-size: 15px; font-weight: 600; line-height: 20px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .g-name small { flex: none; font-size: 13px; line-height: 20px; color: var(--rv-muted); white-space: nowrap; }
  .g-n { font-family: var(--rv-display); font-size: 20px; font-weight: 600; line-height: 1; text-align: right; font-variant-numeric: tabular-nums; }
  .g-bar { grid-column: 2 / -1; height: 8px; border-radius: 4px; background: var(--rv-surface-2); overflow: hidden; }
  .g-row.bare .g-bar { grid-column: 1 / -1; }
  .g-row.with-pct .g-bar { grid-column: 2 / 3; }
  .g-row.bare.with-pct .g-bar { grid-column: 1 / 2; }
  .g-bar i { display: block; height: 100%; border-radius: 4px; background: var(--c, var(--rv-accent)); }
  .g-pct { font-size: 13px; line-height: 1; color: var(--rv-muted); text-align: right; font-variant-numeric: tabular-nums; }
  button.g-row:active { background: var(--rv-surface-2); }
  button.g-row:active .g-bar { background: var(--rv-surface); }
  .g-more { display: flex; align-items: center; gap: 10px; width: calc(100% + 16px); min-height: 44px; margin: 0 -8px; padding: 8px; border-radius: 12px; color: var(--rv-accent-ink); font-size: 15px; font-weight: 600; }
  .g-more-t { flex: 1; text-align: left; }
  .g-more .g-n { color: var(--rv-muted); }
  .g-more .chev { width: 18px; height: 18px; color: var(--rv-muted); transition: transform 0.2s; }
  .g-more:not(.open) .chev { transform: rotate(-90deg); } /* PADROES.md: fechado, para o lado; aberto, para baixo */
  .g-more:active { background: var(--rv-surface-2); }
  .g-foot { margin: 4px 0 6px; font-size: 13.5px; color: var(--rv-muted); }
  .g-foot b { color: var(--rv-text); font-weight: 600; font-variant-numeric: tabular-nums; }
  .g-empty { margin: 0 0 8px; }
  /* the colors of Prazos (late red, today amber), then greys going quiet; never the accent (the Cor do dia can be red) */
  :host { --g-today: #f59e0b; --g-week: #7b6d6e; --g-later: #ab9c9d; --g-none: #d9cbc8; }
  :host([dark]) { --g-today: var(--rv-today); --g-week: #a59798; --g-later: #7d7071; --g-none: #594d4e; }
  .k-rest { --c: var(--g-later); }
  .k-late { --c: var(--rv-late); --cs: var(--rv-late-soft); --ci: var(--rv-late); }
  .k-today { --c: var(--g-today); --cs: var(--rv-today-soft); --ci: var(--rv-today); }
  .k-week { --c: var(--g-week); }
  .k-later { --c: var(--g-later); }
  .k-none { --c: var(--g-none); --ci: var(--rv-muted); }
  .k-house { --c: var(--g-later); }
  .k-ext { --c: var(--rv-ext); --cs: var(--rv-ext-soft); --ci: var(--rv-ext); }
  /* 2.159.0: os de tendência. Verde o que está bom, vermelho o que está ruim, cinza o resto (nunca a cor do app) */
  :host { --g-ok: #1a7f37; --g-ok-ink: #166c2f; --g-ok-soft: rgba(26, 127, 55, 0.12); } /* o --g-ok-ink: o texto em cima do --g-ok-soft (4,5:1) */
  :host([dark]) { --g-ok: #4ac26b; --g-ok-ink: #4ac26b; --g-ok-soft: rgba(74, 194, 107, 0.16); }
  .k-feitas { --c: var(--g-ok); }
  .k-criadas { --c: var(--g-later); }
  .k-novas { --c: var(--g-later); }
  .k-meio { --c: var(--g-today); }
  .g-kpi.bom > b { color: var(--g-ok); }
  .g-row.tem-late .g-name small { color: var(--rv-late); }
  .g-sinal { display: flex; align-items: flex-start; gap: 8px; margin: 0 0 12px; padding: 8px 12px; border-radius: 12px; font-size: 14px; font-weight: 600; line-height: 20px;
    background: var(--rv-surface-2); color: var(--rv-text-2); }
  .g-sinal .i { width: 18px; height: 18px; flex: none; margin-top: 1px; }
  .g-sinal.ruim { background: var(--rv-late-soft); color: var(--rv-late-ink); }
  .g-sinal.bom { background: var(--g-ok-soft); color: var(--g-ok-ink); }
  .g-ainda { display: flex; align-items: flex-start; gap: 8px; color: var(--rv-muted); }
  .g-ainda .i { width: 18px; height: 18px; flex: none; margin-top: 2px; }
  .g-lead { margin: 0 0 8px; font-size: 13.5px; color: var(--rv-muted); }
  .g-linha { position: relative; height: 120px; padding: 18px 0 0; border-bottom: 1px solid var(--rv-line); --c: var(--g-week); }
  .g-linha.ruim { --c: var(--rv-late); }
  .g-linha.bom { --c: var(--g-ok); }
  .g-linha svg { display: block; width: 100%; height: 100%; overflow: visible; }
  .g-traco { fill: none; stroke: var(--c); stroke-width: 2.5; stroke-linejoin: round; stroke-linecap: round; vector-effect: non-scaling-stroke; }
  .g-area { fill: var(--c); opacity: 0.12; stroke: none; }
  .g-max { position: absolute; top: 0; left: 0; font-size: 12px; line-height: 16px; color: var(--rv-muted); font-variant-numeric: tabular-nums; }
  .g-eixo { display: flex; justify-content: space-between; margin: 6px 0 4px; font-size: 13px; color: var(--rv-muted); }
  .g-cols { display: flex; align-items: stretch; gap: 6px; height: 130px; border-bottom: 1px solid var(--rv-line); }
  .g-col { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; }
  .g-col-bars { flex: 1; display: flex; align-items: flex-end; justify-content: center; gap: 2px; }
  .g-col-bars i { display: block; flex: 0 1 12px; min-width: 4px; border-radius: 4px 4px 0 0; background: var(--c); }
  .g-col small { margin: 0 -3px -22px; padding-top: 6px; font-size: 12px; line-height: 16px; color: var(--rv-muted); text-align: center; white-space: nowrap; }
  .g-cols + .g-leg { margin-top: 28px; }
  .g-leg { display: flex; flex-wrap: wrap; gap: 6px 16px; margin: 0 0 6px; font-size: 13.5px; color: var(--rv-text-2); }
  .g-leg span { display: inline-flex; align-items: center; gap: 6px; }
  .g-leg i { display: block; width: 10px; height: 10px; border-radius: 3px; background: var(--c); }
  .g-leg b { color: var(--rv-text); font-variant-numeric: tabular-nums; }
  .g-row.duo .g-bar { display: flex; }
  .g-row.duo .g-bar i { border-radius: 0; }
  .g-row.duo .g-bar i:first-child { border-radius: 4px 0 0 4px; }
  .g-row.duo .g-bar i:last-child { border-radius: 0 4px 4px 0; }
  @media (min-width: 1000px) {
    /* 2.121.0 (o dono: "igual fizemos no correria, deixar as bordas ficarem do mesmo tamanho e aumentar se precisar uma borda
       de um card para equalizar com o tamanho do outro"): duas colunas, na ordem, os dois de uma linha com a altura do maior;
       um fechado fica só com o título */
    .g-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; margin-bottom: 18px; align-items: stretch; }
    .g-grid > .g-panel { margin: 0; }
    .g-grid > .g-panel.fechada { align-self: start; }
    .g-grid > .g-panel.g-full { grid-column: 1 / -1; }
  }
`;
