// Agora (Sugestões up to 2.59): the first tab and the start of the app (2.48.0), to open it and know what to do. With
// Controlar prazos on, what is late and for today first (then Comece por aqui, then tomorrow, the next
// 7 days, later on and what comes back by itself: what the Prazos tab had up to 2.47). Comece por aqui
// is what to resolve now, from the lists: what has been there longest, what closes a list, what is
// worth points, what came back (repeats), what the CronologIA dated for today (without the ones
// already in a group of what is due). Shopping lists go apart (you resolve them at the store). With
// Usar IA on, Sugerir com IA lets the AI pick the Comece por aqui instead, each with why (only when
// asked; kept until asked again or Voltar ao automático). Ordem dos cartões (2.60.0, like the CronologIA): each
// person puts the cards in their order.
// Mixed into <resolvia-panel>.
import { html, nothing, repeat, unsafeSVG } from "../vendor/lit-all.min.js";
import { ICONS } from "./icons.js";
import { comeco } from "./comeco.js"; // o «Vamos começar» da casa nova
import { F, has, plural, parseDue, dayDiff, dueInfo, colorVars, porque } from "./util.js";
import { intervalo } from "../../resolvia/rootfs/app/lib/repete.js";

const icon = (name, cls = "") =>
  html`<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${unsafeSVG(ICONS[name] || ICONS["list-checks"])}</svg>`;

/** 2.185.0: com todos os cartões escondidos na Ordem dos cartões, a frase dos outros apps (no Relatório, a do lib/report.js). */
export const semCartoes = () => html`<div class="panel"><div class="empty"><p>Todos os cartões estão escondidos. Mostre algum em Ordem dos cartões.</p></div></div>`;

const DAY = 86400000;
const FALTAM_2 = "Faltam 2 para zerar a lista";
const TOP = 5;
const PER_LIST = 2; // a long list doesn't take the whole top (while other lists have something to show)

/** 4 dias · 2 semanas · 3 meses */
export function ageText(days) {
  if (days < 14) return plural(days, "dia", "dias");
  if (days < 60) return plural(Math.floor(days / 7), "semana", "semanas");
  if (days < 730) return plural(Math.floor(days / 30), "mês", "meses");
  return plural(Math.floor(days / 365), "ano", "anos");
}

/** The groups of what is due, each a card of Agora with its icon (the first one that fits takes the task). */
export const DUE_GROUPS = [
  { id: "late", title: "Atrasados", icon: "triangle-alert", test: (d) => d.overdue },
  { id: "today", title: "Hoje", icon: "calendar", test: (d) => d.diff === 0 },
  { id: "tomorrow", title: "Amanhã", icon: "sunrise", test: (d) => d.diff === 1 },
  { id: "week", title: "Próximos 7 dias", icon: "calendar-days", test: (d) => d.diff > 1 && d.diff < 7 },
  { id: "later", title: "Mais adiante", icon: "hourglass", test: () => true },
];

// Agora › Ordem dos cartões (2.60.0): the cards of Agora, in the order they come by default. Each person chooses theirs
// (app.now_order: {user of Home Assistant or "": [ids]}); every card is in it, also the ones with nothing now or with
// Controlar prazos off. One missing from a saved order (new in a later version) goes after the one before it by default.
// 2.106.0 (o dono: "essa parte de compras pode tirar do agora"; "para o resolvia a lista de compras é só uma lista
// normal"): no card Compras; the items of a shopping list go to Comece por aqui like the others. A "shopping" saved in an
// order is dropped by nowOrder.
export const NOW_CARDS = ["late", "today", "start", "tomorrow", "week", "later", "coming"];
export function nowOrder(saved) {
  const ids = (Array.isArray(saved) ? saved : []).filter((x, i, a) => NOW_CARDS.includes(x) && a.indexOf(x) === i);
  for (const id of NOW_CARDS) {
    if (ids.includes(id)) continue;
    const prev = NOW_CARDS.slice(0, NOW_CARDS.indexOf(id)).reverse().find((x) => ids.includes(x));
    ids.splice(prev ? ids.indexOf(prev) + 1 : 0, 0, id);
  }
  return ids;
}
const CARD_INFO = {
  late: ["triangle-alert", "Atrasados"],
  today: ["calendar", "Hoje"],
  start: ["flag", "Comece por aqui"],
  tomorrow: ["sunrise", "Amanhã"],
  week: ["calendar-days", "Próximos 7 dias"],
  later: ["hourglass", "Mais adiante"],
  coming: ["repeat", "Voltam sozinhas"],
};

export const SuggestMixin = (Base) =>
  class extends Base {
    /** Ages of the items (the server notes when it first saw each one) and the last AI pick. */
    async _loadSuggest() {
      this._suggestAt = Date.now();
      if (!this.hass || !this.hass.resolvia) return;
      try {
        const res = await this.hass.callWS({ type: "resolvia/suggest/get" });
        this._ages = res.ages || {};
        // the server keeps the pick (also after a restart); null = back to the automatic one
        if (!this._aiAsking) this._aiPick = res.ai || null;
        // asked on another screen (or before leaving this one): still thinking
        this._aiBusy = !!res.busy || !!this._aiAsking;
        clearTimeout(this._aiPoll);
        if (res.busy && !this._aiAsking) this._aiPoll = setTimeout(() => this._loadSuggest(), 3000);
      } catch (e) {
        this._ages = this._ages || {};
      }
      this.requestUpdate();
    }

    /** Whole days an item has been on its list (null = unknown). */
    _ageOf(l, item, now = new Date()) {
      if (this._sinceDate(l, item)) return Math.max(0, -dayDiff(parseDue(item.due).date, now));
      const at = this._ages && this._ages[l.id] && item.uid ? this._ages[l.id][item.uid] : null;
      return at ? Math.max(0, Math.floor((now.getTime() - at) / DAY)) : null;
    }

    /** A list that doesn't take deadlines: the date of an item is "since when" (ex.: unavailable since). */
    _sinceDate(l, item) {
      return !l.canDue && !!item.due && !!parseDue(item.due);
    }

    _suggestLists() {
      return this._visible().filter((l) => !l.unavailable && l.items && has(l.features, F.UPDATE));
    }

    /** {top: [{l, i, why}], pending, lists}; `skip`: the items already shown (what is due). */
    _suggestions(skip = new Set()) {
      const now = new Date();
      const rows = [];
      let pending = 0;
      let lists = 0;
      for (const l of this._suggestLists()) {
        const pend = l.items.filter((i) => i.status !== "completed");
        if (!pend.length) continue;
        pending += pend.length;
        lists++;
        pend.forEach((i, idx) => {
          if (skip.has(i)) return;
          const why = [];
          let score = 0;
          const age = this._ageOf(l, i, now);
          if (age != null && age >= 3) {
            score += Math.min(age, 60) / 3;
            why.push(this._sinceDate(l, i) ? `Assim há ${ageText(age)}` : `Na lista há ${ageText(age)}`);
          }
          if (pend.length === 1) {
            score += 8;
            why.push("É o último da lista");
          } else if (pend.length === 2) {
            score += 4;
            why.push(FALTAM_2);
          }
          const pts = this._pointsOf(l.id, i.summary, i.uid);
          if (pts) score += 3 + Math.min(pts, 50) / 10;
          if (this._ruleFor(l.id, i)) {
            score += 4;
            why.push("Voltou para fazer");
          }
          // a date is a reason only where it is a deadline (2.175.0, RE-T23; o PADROES.md, «Opção desligada some de tudo»):
          // com o Controlar prazos desligado, no app ou na lista, ela não aparece na frase nem muda a ordem
          const d = !l.noDue && l.canDue && i.due ? dueInfo(i.due, now) : null;
          if (d && d.diff <= 0) {
            score += d.diff < 0 ? 6 : 5;
            const m = this._mirrored(l.id, i.uid);
            why.push(m ? `${m.tipo === "rotina" ? "Rotina" : "Manutenção"} do CronologIA ${d.diff < 0 ? "atrasada" : "para hoje"}` : d.diff < 0 ? "A data já passou" : "Tem data para hoje");
          }
          if (idx === 0) score += 1.5; // the top of a list is what the family put first
          rows.push({ l, i, idx, score, why, resto: pts ? "Vale pontos" : idx === 0 ? "Primeiro da lista" : `${idx + 1}º da lista` });
        });
      }
      // the strongest reasons first; without one, the order of the list (what was put first)
      rows.sort((a, b) => b.score - a.score || a.idx - b.idx);
      const top = [];
      const per = new Map();
      for (const r of rows) {
        if (r.score <= 0) continue;
        const n = per.get(r.l.id) || 0;
        if (n >= PER_LIST) continue;
        per.set(r.l.id, n + 1);
        top.push(r);
        if (top.length >= TOP) break;
      }
      // new items (no age yet) or a single long list: complete the top in the order of the lists
      for (const r of rows) {
        if (top.length >= TOP) break;
        if (!top.includes(r)) top.push(r);
      }
      // 2.176.0 (RE-T35): o «Faltam 2 para zerar a lista» só na primeira; repetido em todas, não dizia nada
      const disse = top.find((r) => r.why.includes(FALTAM_2));
      return { top: top.map(({ resto, ...r }) => ({ ...r, why: r.why.filter((x) => x !== FALTAM_2 || r.i === disse.i).join(" · ") || resto })), pending, lists };
    }

    /** Sugestões › Pedir à IA: the pending items (of the lists on the start screen) go to the AI. */
    async _askAi() {
      if (this._aiBusy) return;
      const now = new Date();
      const items = [];
      for (const l of this._suggestLists()) {
        for (const i of l.items) {
          if (i.status === "completed" || !i.uid) continue;
          const rule = this._ruleFor(l.id, i);
          items.push({
            key: `${l.id}|${i.uid}`,
            lista: l.name,
            texto: i.summary || "",
            dias: this._ageOf(l, i, now),
            pontos: this._pointsOf(l.id, i.summary, i.uid) || 0,
            repete: rule ? intervalo(rule) : 0,
            comodo: this._roomIdsOf(l.id, i.summary).map((id) => this._roomName(id)).filter(Boolean).join(", "),
            equipamento: this._equipIdsOf(l.id, i.summary).map((id) => (this._equipOf(id) || {}).nome).filter(Boolean).join(", "),
            externo: ((e) => (e === true ? "sim" : e || ""))(this._externalOf(l.id, i.summary)),
            // 2.90.0: os dias até o prazo (0 hoje, negativo atrasado); sem prazo, nada
            prazo: !l.noDue && l.canDue && i.due && parseDue(i.due) ? dayDiff(parseDue(i.due).date, now) : null,
          });
        }
      }
      if (!items.length) return;
      this._aiBusy = true;
      this._aiAsking = true;
      this._aiErr = null;
      this.requestUpdate();
      try {
        this._aiPick = await this.hass.callWS({ type: "resolvia/ai/suggest", items: items.slice(0, 150) });
        this._haptic("light");
      } catch (err) {
        this._aiErr = porque(err, "Não consegui falar com a IA. Tente de novo.");
      }
      this._aiAsking = false;
      this._aiBusy = false;
      this.requestUpdate();
    }

    /** Comece por aqui › Voltar ao automático: forget the pick of the AI. */
    async _clearAi() {
      this._aiPick = null;
      this._aiErr = null;
      this.requestUpdate();
      try {
        await this.hass.callWS({ type: "resolvia/ai/suggest/clear" });
      } catch (e) {
        /* it comes back on the next load */
      }
    }

    /** The items the AI picked, still there (a just-resolved one stays until the screen changes). */
    _aiRows() {
      const pick = this._aiPick;
      const rows = [];
      for (const p of (pick && pick.picks) || []) {
        const at = p.key.indexOf("|");
        const l = this._list(p.key.slice(0, at));
        const i = l && l.items && l.items.find((x) => x.uid === p.key.slice(at + 1));
        if (l && i && !l.hidden && (i.status !== "completed" || this._recent.has(i.uid))) rows.push({ l, i, why: p.motivo || "Escolhido pela IA", ai: true });
      }
      return rows;
    }

    /** O que está no Comece por aqui: a escolha da IA, enquanto há algo dela na lista; senão, a automática. */
    _startRows(s) {
      const aiRows = this._aiOn() && this.hass.resolvia && this._aiPick ? this._aiRows() : [];
      return { byAi: aiRows.length > 0, rows: aiRows.length ? aiRows : s.top };
    }

    /**
     * O número em vermelho ao lado do Agora, na barra lateral e na de baixo: os atrasados e os de hoje. 2.173.0 (o dono:
     * "quando nada tem porazo, o agora do resolvia deve mostrar a quantidade do comece por aqui que tem disponivel lá
     * pendente, ou seja, 5"): sem nenhum deles, os pendentes do Comece por aqui. O cartão que a pessoa escondeu na Ordem
     * dos cartões não conta (o PADROES.md, **O número do Agora**). 2.184.0: mais o que foi recusado da fila (fila.js).
     */
    _agoraAtencao() {
      const fora = this._nowHidden();
      const lists = this._visible();
      const due = this._dueOn();
      const n = this._filaParados() + (due ? lists.reduce((k, l) => k + (fora.has("late") ? 0 : l.late || 0) + (fora.has("today") ? 0 : l.today || 0), 0) : 0);
      if (n || fora.has("start")) return n;
      const s = this._suggestions(new Set(due ? this._dueRows(lists).map((r) => r.i) : []));
      return this._startRows(s).rows.filter((r) => r.i.status !== "completed").length;
    }

    /** Comece por aqui: the automatic pick, or the one of the AI with why; Sugerir com IA at the bottom. */
    _renderStart(s) {
      const aiOn = this._aiOn() && !!this.hass.resolvia;
      const ai = aiOn ? this._aiInfo() : null;
      const pick = aiOn ? this._aiPick : null;
      const { byAi, rows } = this._startRows(s);
      if (!rows.length && !aiOn) return nothing;
      const busy = !!this._aiBusy;
      return html`<div class="panel items start ${byAi ? "by-ai" : ""}">
        <div class="mais-head"><span class="mais-ic" aria-hidden="true">${icon(byAi ? "sparkles" : "flag")}</span><h2>Comece por aqui</h2><small class="mh-count">${rows.length}</small></div>
        ${byAi
          ? html`<p class="start-by">${icon("sparkles")}<span>Escolhidos pela IA.</span></p>`
          : nothing}
        ${repeat(rows, (r) => r.l.id + (r.i.uid || r.i.summary), (r) => this._renderItem(r.l, r.i, { showList: true, why: r.why, whyIcon: r.ai ? "sparkles" : null }))}
        ${pick && !byAi ? html`<p class="ai-note">Tudo o que a IA sugeriu foi concluído.</p>` : nothing}
        ${aiOn && !ai.ready && ai.reason ? html`<p class="ai-note">${ai.reason}</p>` : nothing}
        ${this._aiErr ? html`<p class="ai-note err">${this._aiErr}</p>` : nothing}
        ${aiOn
          ? html`<div class="ai-actions start-acts">
              <button class="btn ${byAi ? "outline" : "primary"} sm ai-ask" ?disabled=${busy || !ai.ready} @click=${() => this._askAi()}>
                ${icon(busy ? "loader-circle" : "sparkles", busy ? "ai-spin" : "")}${busy ? "Pensando…" : byAi ? "Sugerir de novo" : "Sugerir com IA"}
              </button>
              ${pick && !busy ? html`<button class="btn outline sm" @click=${() => this._clearAi()}>${icon("rotate-ccw")}Voltar ao automático</button>` : nothing}
            </div>`
          : nothing}
      </div>`;
    }

    // ------------------------------------------------------------ Agora › Ordem dos cartões (2.60.0)
    // Each person their own order (app.now_order, by the user of Home Assistant; without one: "").
    _nowKey() {
      const u = this.hass && this.hass.user;
      return (u && (u.id || u.name)) || "";
    }
    _nowOrder() {
      return nowOrder((this._app("now_order", null) || {})[this._nowKey()]);
    }
    _saveNowOrder(ids) {
      const all = { ...(this._app("now_order", null) || {}) };
      if (ids && ids.join() !== NOW_CARDS.join()) all[this._nowKey()] = ids;
      else delete all[this._nowKey()];
      this._saveAppPrefs({ now_order: Object.keys(all).length ? all : null });
    }
    // 2.165.3 (o dono: «No resolvia também opção de inativar um card»): os cartões que a pessoa escondeu (app.now_hidden,
    // como o now_order: {usuário ou "": [ids]}). Saem do Agora e ficam na Ordem dos cartões com a chave Mostrar desligada.
    _nowHidden() {
      const ids = (this._app("now_hidden", null) || {})[this._nowKey()];
      return new Set(Array.isArray(ids) ? ids.filter((id) => NOW_CARDS.includes(id)) : []);
    }
    _showNowCard(id, on) {
      const h = [...this._nowHidden()].filter((x) => x !== id);
      if (!on) h.push(id);
      const all = { ...(this._app("now_hidden", null) || {}) };
      if (h.length) all[this._nowKey()] = h;
      else delete all[this._nowKey()];
      this._saveAppPrefs({ now_hidden: Object.keys(all).length ? all : null });
    }
    /** Swaps the card with the one next to it in the list on the screen (`to`: its id; a number, how many places). */
    _moveNowCard(id, to) {
      const ids = this._nowOrder();
      const i = ids.indexOf(id);
      const j = typeof to === "number" ? i + to : ids.indexOf(to);
      if (i < 0 || j < 0 || j >= ids.length) return;
      [ids[i], ids[j]] = [ids[j], ids[i]];
      this._saveNowOrder(ids);
    }
    /** 2.117.0: a card dropped where another one was (dragging): it goes to that place in the whole order. */
    _dropNowCard(id, to) {
      const ids = this._nowOrder();
      const i = ids.indexOf(id);
      const j = ids.indexOf(to);
      if (i < 0 || j < 0 || i === j) return;
      ids.splice(i, 1);
      ids.splice(j, 0, id);
      this._saveNowOrder(ids);
    }
    /** 2.117.0 (o dono: "essa opção de subir e descer é muito ruim, nossos apps tem o padrão de arrastar e soltar para que eu
     *  possa rapidamente trocar as ordens"): Ordem dos cartões pela alça, como os itens de uma lista (o _dragStart). 2.185.0:
     *  também como nos itens, perto da borda (aqui, o título e o pé, que ficam presos) a janela rola sozinha: com as listas do
     *  Relatório na ordem, a última linha não chegava ao alto. */
    _cardDragStart(ev, drop = (id, to) => this._dropNowCard(id, to)) {
      if (ev.button > 0) return;
      ev.preventDefault();
      const handle = ev.currentTarget;
      const row = handle.closest(".nc-row");
      const rows = [...row.parentElement.querySelectorAll(":scope > .nc-row")];
      const index = rows.indexOf(row);
      if (index < 0 || rows.length < 2) return;
      const sheet = row.closest(".sheet");
      const [head, foot] = [".sheet-head", ".sheet-actions"].map((q) => sheet.querySelector(`:scope > ${q}`));
      const from = sheet.scrollTop;
      const max = sheet.scrollHeight - sheet.clientHeight; // medido antes: a linha que passa do pé faria a janela crescer
      const rects = rows.map((r) => r.getBoundingClientRect());
      const mids = rects.map((r) => r.top + r.height / 2);
      const st = { y: ev.clientY, lastY: ev.clientY, target: index, raf: 0 };
      try {
        handle.setPointerCapture(ev.pointerId);
      } catch (e) {
        /* sem captura */
      }
      row.classList.add("dragging");
      rows.forEach((r, i) => i !== index && r.classList.add("shifting"));
      const layout = () => {
        const d = st.lastY - st.y + (sheet.scrollTop - from);
        row.style.transform = `translateY(${d}px)`;
        let t = 0;
        for (let i = 0; i < rows.length; i++) if (i !== index && mids[i] < mids[index] + d) t++;
        st.target = t;
        rows.forEach((r, i) => {
          if (i === index) return;
          const vai = index < t && i > index && i <= t ? -1 : t < index && i >= t && i < index ? 1 : 0;
          // 2.185.0: pela altura da linha levada (era a do vizinho: um nome de duas linhas encostava no de baixo)
          r.style.transform = vai ? `translateY(${vai * rects[index].height}px)` : "";
        });
      };
      const autoScroll = () => {
        const box = sheet.getBoundingClientRect();
        const edge = 48; // meia linha das mais altas: rola quando ela encosta no título ou no pé
        const top = Math.max(box.top, head.getBoundingClientRect().bottom) + edge;
        const bottom = Math.min(box.bottom, foot.getBoundingClientRect().top) - edge;
        // só para o lado em que a linha foi: pegar a que já está na borda não rola nada
        const over = st.lastY < Math.min(st.y, top) ? st.lastY - top : st.lastY > Math.max(st.y, bottom) ? st.lastY - bottom : 0;
        const to = Math.max(0, Math.min(max, sheet.scrollTop + Math.sign(over) * Math.min(10, Math.ceil(Math.abs(over) / 6))));
        if (over && to !== sheet.scrollTop) {
          sheet.scrollTop = to;
          layout();
        }
        st.raf = requestAnimationFrame(autoScroll);
      };
      st.raf = requestAnimationFrame(autoScroll);
      const move = (e) => {
        st.lastY = e.clientY;
        layout();
      };
      const end = () => {
        cancelAnimationFrame(st.raf);
        handle.removeEventListener("pointermove", move);
        handle.removeEventListener("pointerup", end);
        handle.removeEventListener("pointercancel", end);
        rows.forEach((r) => {
          r.style.transform = "";
          r.classList.remove("dragging", "shifting");
        });
        if (st.target !== index) drop(row.dataset.card, rows[st.target].dataset.card);
      };
      handle.addEventListener("pointermove", move);
      handle.addEventListener("pointerup", end);
      handle.addEventListener("pointercancel", end);
    }
    /**
     * A janela da Ordem dos cartões, a mesma no Agora (2.60.0), nos Gráficos (2.165.2; o dono: «Tem que ficar na aba no
     * botão lá debaixo»; «Igual o que falei do resolvia») e no Relatório (2.185.0): o título, a frase, uma linha por cartão
     * com o ícone, o nome e a alça (o _cardDragStart) e a chave Mostrar (nos Gráficos; no Agora desde a 2.165.3); no pé da
     * janela, preso como o Salvar (2.185.0; rolava com a lista), o Voltar à ordem de sempre, desativado na ordem de sempre.
     * rows: [{ id, ic, name, sub, late, off }]; drop(id, to); reset: a função ou null (desativado); show(id, on): só com a chave.
     */
    _renderOrderSheet({ note, rows, drop, reset = null, show = null }) {
      return html`
        <div class="sheet-head">
          <h3 class="display">${icon("grip-vertical", "sh-ic")}Ordem dos cartões</h3>
          <button class="icon-btn" tabindex="-1" @click=${() => this._fechar()} aria-label="Fechar">${icon("x")}</button>
        </div>
        <p class="sheet-note top">${note}</p>
        <ol class="now-cards">
          ${rows.map((r) => html`<li class="row nc-row ${r.sub || r.off ? "off" : ""}" data-card=${r.id}>
              <span class="mais-ic ${r.late ? "late" : ""}" aria-hidden="true">${icon(r.ic)}</span>
              <div class="grow"><div class="label">${r.name}</div>${r.sub ? html`<div class="hint">${r.sub}</div>` : nothing}</div>
              ${rows.length > 1 ? html`<button class="grip" tabindex="-1" aria-label="Arrastar ${r.name}" title="Arrastar para mudar a ordem" @pointerdown=${(e) => this._cardDragStart(e, drop)} @click=${(e) => e.preventDefault()}>${icon("grip-vertical")}</button>` : nothing}
              ${show
                ? html`<label class="switch"><input type="checkbox" switch role="switch" .checked=${!r.off} @change=${(e) => show(r.id, e.target.checked)} aria-label="Mostrar ${r.name}" /><span class="track"></span></label>`
                : nothing}
            </li>`)}
        </ol>
        ${/* 2.165.3 (o dono: «também deve ter o botão voltar ao original»); 2.185.0: no pé, sempre à vista */ ""}
        <div class="sheet-actions"><button class="btn outline now-reset" ?disabled=${!reset} @click=${() => reset && reset()}>${icon("rotate-ccw")}Voltar à ordem de sempre</button></div>
      `;
    }
    _renderCardsSheet() {
      const ids = this._nowOrder();
      const shown = this._nowShown || {};
      const dueOff = !this._dueOn();
      // 2.106.0 (o dono: "se tá desligado, ocultar esses que não faz sentido aparecer"): with Controlar prazos (or the
      // repetition) off, its cards are not in the list; the order of each stays saved for when it is on again
      const off = (id) => (dueOff && (id === "coming" || DUE_GROUPS.some((g) => g.id === id))) || (id === "coming" && this._repeatOn && !this._repeatOn());
      const custom = ids.join() !== NOW_CARDS.join();
      // 2.165.3: a chave Mostrar; o escondido fica apagado, sem o «Sem nada agora» (que é só dos ligados e vazios). O Voltar
      // à ordem de sempre volta só a ordem: o escondido segue escondido até a chave o trazer
      const hidden = this._nowHidden();
      return this._renderOrderSheet({
        note: "A ordem do Agora e quais cartões aparecem, só para você.",
        rows: ids
          .filter((id) => !off(id))
          .map((id) => ({ id, ic: CARD_INFO[id][0], name: CARD_INFO[id][1], sub: hidden.has(id) || shown[id] ? "" : "Sem nada agora", late: id === "late", off: hidden.has(id) })),
        drop: (id, to) => this._dropNowCard(id, to),
        reset: custom ? () => this._saveNowOrder(null) : null,
        show: (id, on) => this._showNowCard(id, on),
      });
    }

    /**
     * O resumo das listas (no computador, ao lado da folha do caderno, como os fatos do InventarIA): o que está atrasado,
     * para hoje, o próximo prazo e a lista mais cheia. 2.125.0 (o dono: "essas infos devem aparecer do lado do card
     * bonitão ali no agora, igual o inventaria faz"): saiu de Minhas listas e veio para o Agora; Atrasados e Para hoje
     * levam ao cartão deles na mesma tela (_toCard), o Próximo prazo e a Mais cheia abrem a lista.
     */
    _renderHomeFacts(lists) {
      const rows = this._dueOn() ? this._dueRows(lists) : [];
      const late = rows.filter((r) => r.d.overdue);
      const today = rows.filter((r) => !r.d.overdue && r.d.diff === 0);
      const next = rows.find((r) => !r.d.overdue && r.d.diff > 0);
      const full = [...lists].filter((l) => l.pending > 0).sort((a, b) => b.pending - a.pending)[0];
      const done = lists.reduce((n, l) => n + l.done, 0);
      const facts = [];
      const fact = (ic, tone, label, value, right, go) => facts.push({ ic, tone, label, value, right, go });
      const hidden = this._nowHidden(); // 2.165.3: o cartão escondido não está no Agora: o Atrasados e o Para hoje não levam a ele
      if (this._dueOn()) {
        fact("circle-alert", late.length ? "late" : "", "Atrasados", late.length ? late[0].i.summary : "Nada atrasado", late.length ? String(late.length) : "", late.length && !hidden.has("late") ? () => this._toCard("late") : null);
        fact("clock", today.length ? "today" : "", "Para hoje", today.length ? today[0].i.summary : "Nada para hoje", today.length ? String(today.length) : "", today.length && !hidden.has("today") ? () => this._toCard("today") : null);
        fact("calendar-clock", "", "Próximo prazo", next ? next.i.summary : "Sem prazos marcados", next ? next.d.text : "", next ? () => this._go(`/lista/${next.l.id}`) : null);
      }
      fact("list-checks", "", "Mais cheia", full ? full.name : "Nada pendente", full ? plural(full.pending, "pendente", "pendentes") : "", full ? () => this._go(`/lista/${full.id}`) : null);
      if (!this._dueOn()) fact("circle-check", "", "Concluídos", plural(done, "item", "itens"), "", null);
      // 2.152.0 (o dono: "colocar dentro de uma sessão resumo este cara do agora, igual fizemos no inventaria"): num cartão,
      // o Resumo (o #home-resumo do InventarIA), que fecha pelo título como os outros e entra no Abrir tudo
      return html`<section class="panel home-resumo" id="home-resumo">
        <div class="mais-head"><span class="mais-ic" aria-hidden="true">${icon("chart-pie")}</span><h2>Resumo</h2></div>
        <dl class="facts">
        ${facts.map(
          (f) => html`<div class="fact-row ${f.go ? "go" : ""}" role=${f.go ? "link" : "group"} tabindex=${f.go ? "0" : "-1"} @click=${f.go || (() => {})} @keydown=${(e) => f.go && e.key === "Enter" && f.go()}>
            <dt><span class="sec-ic ${f.tone}" aria-hidden="true">${icon(f.ic)}</span>${f.label}</dt>
            <dd>${f.value}</dd>
            <dd class="fv ${f.tone}">${f.right}</dd>
          </div>`,
        )}
      </dl>
      </section>`;
    }

    /** 2.125.0: um cartão do Agora (Atrasados, Hoje) pelo resumo: aberto, se estava fechado, e à vista. */
    _toCard(id) {
      const card = this.renderRoot && this.renderRoot.querySelector(`.now-cards > .due-group[data-card="${id}"]`);
      if (!card) return;
      const head = card.querySelector(":scope > .mais-head");
      if (head && card.classList.contains("fechada")) this._toggleFold(head);
      window.semPular?.solta(); // 2.168.0: aqui a tela vai até o cartão (o título não fica preso; o sempular.js vem com o painel)
      card.scrollIntoView({ block: "start", behavior: "smooth" });
    }

    /**
     * 2.175.0 (RE-T04): a casa sem nenhuma lista (o Agora dizia «Tudo em dia» e o + não levava a lugar nenhum): o mesmo
     * cartão no Agora, em Tarefas e no Catálogo, com o Nova lista; nos Gráficos e no Relatório (numeros: o ícone deles),
     * quando os números aparecem. Com todas desligadas, onde se ligam. Com alguma lista à vista: null.
     */
    _semLista(numeros = "") {
      if (this._visible().length) return null;
      const vazio = (ic, titulo, texto, botao = nothing) => html`<div class="panel sem-lista">
        <div class="empty"><div class="em-icon">${icon(ic)}</div><h3>${titulo}</h3>${texto ? html`<p>${texto}</p>` : nothing}</div>${botao}
      </div>`;
      if (this._L.length) return vazio("eye-off", "Nenhuma lista ativa", "Ligue as que você usa em Mais › Listas.", html`<div class="btn-row sec-actions"><button class="btn outline" @click=${() => this._go("/listas")}>${icon("list-checks")}Listas</button></div>`);
      if (this.hass.connected === false || this.hass.ha === false) return nothing; // as listas ainda não vieram: a faixa do alto já diz
      if (numeros) return vazio(numeros, "Nenhuma lista ainda", "Os números aparecem com a primeira lista.", this._renderNewList());
      return vazio("list-plus", "Crie a primeira lista", this._canNewList() ? "" : "Quem administra o Home Assistant pode criar.", this._renderNewList());
    }

    /** 2.179.0 (o começo igual nos 8 apps): a casa nova, no Agora. Sem lista, a primeira; com lista, a primeira tarefa. */
    _comecar() {
      if (this._L.length && !this._nuncaTeve()) return null;
      if (this.hass.connected === false || this.hass.ha === false || this._dadosNaoAbriu()) return null;
      const lista = (classe) => ["list-plus", "Nova lista", () => this._newList(), classe];
      const importar = this._administra() ? [["upload", "Importar backup", () => this._go("/config/dados")]] : [];
      if (!this._L.length) return this._canNewList() ? comeco("Crie a primeira lista da casa.", [lista("nova"), ...importar]) : null;
      return comeco("Escreva a primeira tarefa da casa.", [["plus", "Nova tarefa", () => this._openAdd(null), "nova"], ...(this._canNewList() ? [lista()] : []), ...importar]);
    }

    /** As listas sem item nenhum, nem no histórico: com tudo feito e limpo, a casa não é nova. */
    _nuncaTeve() {
      const ls = this._visible();
      if (!ls.length || !ls.every((l) => l.items && !l.items.length)) return false;
      this._histLoad();
      const h = this._hist;
      return !!h && !(h.feitas || []).length && !Object.values(h.dias || {}).some((d) => Object.values(d.l || {}).some((x) => x.p || x.c || x.f));
    }

    _renderSuggest() {
      const sem = this._comecar() || this._semLista();
      if (sem) return html`<section class="page">${this._renderPageHead("Agora", null)}${sem}</section>`;
      const due = this._dueSections();
      const s = this._suggestions(new Set(due.rows.map((r) => r.i)));
      const any = s.pending || due.comingN;
      // 2.97.0: a folha do caderno (o olá e quantos pendentes) no alto, no lugar da linha embaixo do título; tudo resolvido,
      // a própria folha diz. 2.125.0: no computador, o resumo das listas ao lado dela (no celular, o .facts fica escondido)
      const cards = due.cards || {};
      const parts = {
        ...cards,
        start: s.pending ? this._renderStart(s) : nothing,
        coming: due.coming || nothing,
      };
      // for Ordem dos cartões: which have something now
      this._nowShown = Object.fromEntries(NOW_CARDS.map((id) => [id, !!parts[id] && parts[id] !== nothing]));
      const hidden = this._nowHidden(); // 2.165.3: os que a pessoa escondeu na Ordem dos cartões
      const vistos = this._nowOrder().filter((id) => !hidden.has(id)).map((id) => parts[id] || nothing);
      const escondidos = vistos.every((c) => c === nothing) && [...hidden].some((id) => this._nowShown[id]); // 2.185.0
      const fila = this._renderFila(); // 2.184.0: o que espera a conexão, também sem mais nada na tela
      return html`
        <section class="page">
          ${this._renderPageHead("Agora", null, false, false)}
          ${/* 2.127.0 (o dono, com o print do Agora: "coloca o procurar aqui exatamente igual o inventaria faz"): o Procurar
            (o _renderHomeSearch das Listas, que leva ao Buscar) em cima do resumo, como o .homesearch do Início do InventarIA */ ""}
          ${/* 2.136.0 (o dono: "Em todos os buscar e selecionar que tem padroniza o fechar e abrir ao lado do campo procurar"):
            o Abrir tudo e o Fechar tudo dos cartões à direita do Procurar; sem o Procurar, no fim da linha fina */ ""}
          ${/* 2.177.0: no computador, essa linha é a primeira, na largura toda; embaixo, a folha e o Resumo lado a lado */ ""}
          <div class="home-top">${this._renderHero()}${any || fila !== nothing ? html`<div class="busca-linha agora-linha">${this._renderHomeSearch()}${this._dobrarTudo(".home-resumo > .mais-head, .fila > .mais-head, .now-cards .panel > .mais-head", false, 1)}</div>` : this._renderHomeSearch()}${this._renderHomeFacts(this._visible())}</div>
          ${fila}
          ${any
            ? html`${/* 2.120.0 (o dono, com o print do Agora com o Comece por aqui: "opção de abrir e fechar tudo aqui também"):
                 já com um cartão */ ""}${escondidos ? semCartoes() : html`<div class="now-cards">${vistos}</div>`}
                <button class="add-line now-order" @click=${() => this._openSheet("cards")}>${icon("sliders-horizontal")}Ordem dos cartões</button>`
            : nothing}
        </section>
      `;
    }
  };
