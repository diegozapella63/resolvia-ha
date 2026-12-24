// Recompensas: tasks worth points in the CronologIA scoreboard. Turned on in
// Mais › Configurações › Integrações; each task's points are set in its sheet; completing a task
// here gives them to whoever did it (asks when this user isn't in the scoreboard).
// Mixed into <resolvia-panel>.
import { html, nothing, unsafeSVG } from "../vendor/lit-all.min.js";
import { ICONS } from "./icons.js";
import { plural, clip, taskKey, soNumero, colorById, colorVars, naoSalvou, naoDeu, comPorque } from "./util.js";
import { corDaPessoa } from "../../resolvia/rootfs/app/lib/cor-pessoas.js";

const icon = (name, cls = "") =>
  html`<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${unsafeSVG(ICONS[name] || ICONS["list-checks"])}</svg>`;

export const POINT_PICKS = [5, 10, 20, 30, 50];
// the CronologIA marks the tasks it keeps here with "[cr:<tag>]" in the notes
export const stripMark = (s) => String(s || "").replace(/\s*\[cr:[0-9a-f]{8}\]\s*$/, "").replace(/\s*\[cr:[0-9a-f]{8}\]/g, "");
export const markOf = (s) => {
  const m = /\[cr:[0-9a-f]{8}\]/.exec(String(s || ""));
  return m ? m[0] : "";
};
const PERIOD = { semana: "toda semana", quinzena: "a cada 15 dias", mes: "todo mês" };

export const PointsMixin = (Base) =>
  class extends Base {
    async _loadPoints() {
      if (!this.hass || !this.hass.resolvia) return;
      try {
        this._pts = await this.hass.callWS({ type: "resolvia/points/get" });
      } catch (e) {
        this._pts = null;
      }
      this.requestUpdate();
    }

    /**
     * 2.169.0 (o dono: "também termos cores para as pessoas e pets e os botões se entenderem nessas cores em todos os apps"):
     * a cor de uma pessoa, a da CronologIA (Mais › Família; o pessoas do integracao.json de lá, no placar daqui), como as
     * variáveis de uma lista (--c, --ci, --cs); sem a CronologIA ou sem a pessoa lá, "" (o botão neutro).
     */
    _pessoaCor(nome) {
      const pl = this._pts && this._pts.placar;
      const cor = colorById(corDaPessoa((pl && pl.pessoas) || [], nome));
      return cor ? colorVars(cor, this._dark) : "";
    }

    /** Points on and the scoreboard reachable: tasks show and give points. */
    _ptsActive() {
      const p = this._pts;
      return !!(p && p.on && p.placar && p.placar.ativo);
    }

    /** 2.127.0 (o dono: "nem deixar eu habilitar o uso de pontos no resolvia se a integração está desligada"): o placar do
     *  CronologIA recebe os pontos daqui (achado, a integração ligada lá e o placar ativo). */
    _ptsPode() {
      const pl = this._pts && this._pts.placar;
      return !!(pl && pl.ativo && !pl.desligado);
    }

    /** What a task is set to be worth (even with the scoreboard off). */
    _rawPoints(listId, summary) {
      const map = this._pts && this._pts.points && this._pts.points[listId];
      return (map && map[taskKey(summary)]) || 0;
    }

    /** A maintenance or routine the CronologIA keeps in this list ({pontos, tipo}), or null. */
    _mirrored(listId, uid) {
      const e = this._pts && this._pts.espelho && this._pts.espelho[listId];
      return (uid && e && e[uid]) || null;
    }

    /** What a task gives right now (0 when points are off). Tasks of the CronologIA bring their own points. */
    _pointsOf(listId, summary, uid = null) {
      const m = this._mirrored(listId, uid);
      if (m) return this._pts.on && this._pts.placar && this._pts.placar.ativo ? m.pontos || 0 : 0;
      return this._ptsActive() ? this._rawPoints(listId, summary) : 0;
    }

    async _setTaskPoints(listId, summary, points, previous = null) {
      try {
        this._pts = await this.hass.callWS({ type: "resolvia/points/set", entity_id: listId, summary, points: points || 0, ...(previous != null ? { previous_summary: previous } : {}) });
        this.requestUpdate();
      } catch (err) {
        naoSalvou(this, err, "os pontos", naoDeu("Não consegui salvar os pontos.", err));
      }
    }

    async _setPointsOn(on) {
      await this._saveAppPrefs({ points_on: on ? true : null });
      await this._loadPoints();
      this._haptic("light");
    }

    /**
     * After completing a task: its points go to whoever did it. `text` is the
     * usual "Resolvido: …" line and `undo` its Desfazer.
     */
    async _givePoints(list, item, text, undo, quem = null) {
      let r;
      try {
        r = await this.hass.callWS({ type: "resolvia/points/done", entity_id: list.id, uid: item.uid, summary: item.summary, done: true, ...(quem ? { quem } : {}) });
      } catch (err) {
        this._showToast(`${text}. ${comPorque("Os pontos não foram.", err)}`, undo);
        return;
      }
      if (r && r.ask) {
        this._openSheet("who", {
          title: item.summary,
          points: r.points,
          participantes: r.participantes,
          run: (who) => {
            this._closeSheet(true);
            if (who) this._givePoints(list, item, text, undo, who);
            else this._showToast(text, undo);
          },
        });
        return;
      }
      if (!r || !r.points) {
        this._showToast(text, undo);
        return;
      }
      const msg = `Concluído por ${r.who} · +${r.points}`;
      const others = (r.participantes || []).filter((p) => p !== r.who);
      if (others.length === 1) {
        const other = others[0];
        this._showToast(msg, {
          label: `Foi ${other}`,
          run: () =>
            this.hass
              .callWS({ type: "resolvia/points/reassign", key: r.key, quem: other })
              .then(() => this._showToast(`Pontos para ${other}`))
              .catch((err) => this._showToast(naoDeu("Os pontos não mudaram.", err))),
        });
      } else this._showToast(msg, undo);
    }

    /** A task reopened (or the completion undone): the points of today come off (and the CronologIA undoes its task). */
    _takePoints(list, item) {
      const mirrored = this._mirrored(list.id, item.uid);
      if (!mirrored && (!this._rawPoints(list.id, item.summary) || !(this._pts && this._pts.on))) return;
      this.hass.callWS({ type: "resolvia/points/done", entity_id: list.id, uid: item.uid, summary: item.summary, done: false }).catch(() => {});
    }

    // ---------------------------------------------------------------- render

    /** 2.125.1 (o dono: "se eu coloco os pontos, deve mostrar do lado +5 +150, etc... igual o cronologia e o correria
     *  mostram"): na linha da tarefa, à direita do nome e antes da alça, o +N dourado da CronologIA (o .pts); só quando a
     *  tarefa dá pontos agora (as Recompensas ligadas e o placar do CronologIA ativo). */
    _renderPointsTag(listId, item) {
      const n = this._pointsOf(listId, item.summary, item.uid);
      return n ? html`<span class="pts" title="${n} pontos para quem concluir" aria-label="${n} pontos">+${n}</span>` : nothing;
    }

    /** Item sheet: Pontos para quem concluir (when the points are on). */
    _renderPointsField(f) {
      if (f.mirrored) return nothing;
      // 2.127.0: só quando os pontos valem (as Recompensas ligadas e o placar do CronologIA recebendo); senão o campo some
      if (!this._ptsActive()) return nothing;
      const n = f.points || 0;
      const custom = f.pointsCustom || (n > 0 && !POINT_PICKS.includes(n));
      return html`<div class="field">
        <span class="flabel">${icon("trophy", "lbl-ic")}Pontos para quem concluir</span>
        <div class="chip-row grid pts-row">
          <button class="pick ${!n && !custom ? "on" : ""}" @click=${() => this._setForm({ points: 0, pointsCustom: false })}>${icon("x")}<span>Sem pontos</span></button>
          ${POINT_PICKS.map((v) => html`<button class="pick ${n === v && !custom ? "on" : ""}" @click=${() => this._setForm({ points: v, pointsCustom: false })}>${icon("trophy")}<span>+${v}</span></button>`)}
          <button class="pick ${custom ? "on" : ""}" @click=${() => this._setForm({ pointsCustom: true, points: n || 15 })}>${icon("trophy")}<span>Outro</span></button>
        </div>
        ${custom
          ? html`<div class="time-row">
              <input type="text" inputmode="numeric" maxlength="4" class="num" .value=${String(n || "")} @input=${(e) => this._setForm({ points: Math.max(0, Math.min(1000, parseInt(soNumero(e), 10) || 0)) })} />
              <span class="tl">pontos</span>
            </div>`
          : nothing}
        ${/* 2.138.0 (o dono, com o print do campo: "Tirar esse cara que eu selecionei"): sem a frase «Quem concluir ganha N
             pontos no placar do CronologIA», que repetia o botão marcado */ ""}
      </div>`;
    }

    /** Quem fez? when this Home Assistant user isn't in the scoreboard. */
    _renderWhoSheet() {
      const f = this._form;
      return html`
        <div class="sheet-head">
          <h3 class="display">${icon("trophy", "sh-ic")}Quem fez?</h3>
          <button class="icon-btn" tabindex="-1" @click=${() => f.run("")} aria-label="Fechar">${icon("x")}</button>
        </div>
        <p class="sheet-note top">${clip(f.title || "", 40)} · <b>+${f.points} pontos</b></p>
        <div class="who-grid">
          ${(f.participantes || []).map((p) => html`<button class="who-btn" style=${this._pessoaCor(p)} @click=${() => f.run(p)}><span class="who-av">${(p || "?").trim().charAt(0).toUpperCase()}</span><b>${p}</b></button>`)}
        </div>
        <button class="btn outline" @click=${() => f.run("")}>${icon("x")}Ninguém do placar (sem pontos)</button>
      `;
    }

    /** Mais › Configurações › Integrações › Recompensas. */
    _renderRewardsPanel() {
      const p = this._pts;
      if (!p) return nothing;
      const pl = p.placar;
      const on = !!p.on;
      const n = Object.values(p.points || {}).reduce((a, m) => a + Object.keys(m).length, 0);
      const sw = html`<div class="row switch-row">
          <div class="grow">
            <div class="label">${icon("trophy", "lbl-ic")}Usar recompensas</div>
            <div class="hint" style="white-space:normal">${on
              ? n
                ? `${plural(n, "item vale", "itens valem")} pontos.`
                : "Abra um item e escolha “Pontos para quem concluir”."
              : !this._ptsPode()
                ? !pl
                  ? "Precisa do CronologIA no mesmo Home Assistant, com o placar das Recompensas."
                  : pl.desligado
                    ? "Ligue antes em CronologIA › Mais › Configurações › Integrações › Tarefas do ResolvIA."
                    : "Ligue antes o placar em CronologIA › Recompensas."
                : "Cada item pode valer pontos para quem concluir."}</div>
          </div>
          <label class="switch"><input type="checkbox" switch role="switch" .checked=${on} ?disabled=${!on && !this._ptsPode()} @change=${(e) => this._setPointsOn(e.target.checked)} aria-label="Usar recompensas" /><span class="track"></span></label>
        </div>`;
      if (!on) {
        return html`<div class="panel" id="recompensas">
          ${this._secHead("trophy", "CronologIA", "Os pontos de quem conclui vão para as Recompensas do CronologIA.")}
          ${sw}
        </div>`;
      }
      const state = !pl
        ? { tone: "off", title: "CronologIA não encontrado", text: "Com o CronologIA no mesmo Home Assistant, os itens daqui podem valer pontos no placar das Recompensas." }
        : pl.desligado
          ? { tone: "warn", title: `Integração desligada no CronologIA ${pl.versao}`.trim(), text: "Ligue em CronologIA › Mais › Configurações › Integrações › Tarefas do ResolvIA › Usar a integração para os itens daqui valerem pontos." }
          : !pl.ativo
          ? { tone: "warn", title: `Placar desligado no CronologIA ${pl.versao}`.trim(), text: "Ligue o placar em CronologIA › Recompensas para os itens daqui valerem pontos." }
          : {
              tone: "ok",
              title: `Conectado ao placar do CronologIA ${pl.versao}`.trim(),
              text: `${pl.participantes.join(" × ")} · fecha ${PERIOD[pl.periodo] || (pl.cada ? `a cada ${pl.cada}` : "toda semana")}. ${pl.eu ? `Para você, os pontos vão para ${pl.eu}.` : "Você não está no placar: ao concluir, o app pergunta quem fez."}`,
            };
      return html`<div class="panel" id="recompensas">
        ${this._secHead("trophy", "CronologIA", "Os pontos de quem conclui vão para as Recompensas do CronologIA.")}
        ${sw}
        <div class="sub-op"><div class="sub-box"><div class="ai-state ${state.tone}"><span class="dot"></span><div><b>${state.title}</b><span>${state.text}</span></div></div></div></div>
      </div>`;
    }
  };
