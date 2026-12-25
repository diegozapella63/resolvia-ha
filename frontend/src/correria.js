// Mais › Configurações › Integrações › CorrerIA: the app CorrerIA (the WhatsApp contact of CorrerIA Code, and the
// Claude and the Gemini connected to it) reads and changes the lists through the tools of the server
// (lib/ferramentas.js). Off by default, and it does not need Usar IA (who thinks is the AI of the CorrerIA).
// Mixed into <resolvia-panel>.
import { html, nothing, unsafeSVG } from "../vendor/lit-all.min.js";
import { ICONS } from "./icons.js";

const icon = (name, cls = "") =>
  html`<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${unsafeSVG(ICONS[name] || ICONS["list-checks"])}</svg>`;

const pad = (n) => String(n).padStart(2, "0");
const day = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

/** "Claude usou hoje às 09:41." (or ontem, or em 07/11) from the last use {cliente, em}. */
export function lastUse(u, now = new Date()) {
  const at = new Date(u && u.em);
  if (!u || Number.isNaN(at.getTime())) return "";
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  const when = day(at) === day(now) ? "hoje" : day(at) === day(yesterday) ? "ontem" : `em ${pad(at.getDate())}/${pad(at.getMonth() + 1)}`;
  return `${u.cliente} usou ${when} às ${pad(at.getHours())}:${pad(at.getMinutes())}.`;
}

export const CorreriaMixin = (Base) =>
  class extends Base {
    /** {on, ultimo: {cliente, em, nome}} from the server. */
    async _loadCorreria() {
      if (!this.hass || !this.hass.resolvia) return;
      try {
        this._correria = await this.hass.callWS({ type: "resolvia/correria/get" });
      } catch (e) {
        this._correria = null;
      }
      this.requestUpdate();
    }

    async _setCorreria(on) {
      this._haptic("light");
      await this._saveAppPrefs({ correria_on: on ? true : null });
      await this._loadCorreria();
      // 2.163.0: the Claude and the Gemini of the CorrerIA come and go in the AI selects with this option
      if (this._aiOn()) await Promise.all([this._refreshAi(), this._loadVoice()]); // 2.181.0: e o Gemini no Falar
    }

    _renderCorreriaPanel() {
      if (!this.hass.resolvia) return nothing;
      const on = this._app("correria_on", false) === true;
      const used = lastUse(this._correria && this._correria.ultimo);
      return html`<div class="panel" id="correria">
        ${this._secHead("zap", "CorrerIA")}
        <div class="row switch-row">
          <div class="grow"><div class="label">${icon("zap", "lbl-ic")}Usar com o CorrerIA</div><div class="hint" style="white-space:normal">Veja e mude as suas listas pela Conversa do CorrerIA, pelo WhatsApp ou por outra IA.</div></div>
          <label class="switch"><input type="checkbox" switch role="switch" .checked=${on} @change=${(e) => this._setCorreria(e.target.checked)} aria-label="Usar com o CorrerIA" /><span class="track"></span></label>
        </div>
        ${on
          ? html`<div class="sub-op"><div class="sub-box"><div class="ai-state ${used ? "ok" : ""}"><span class="dot"></span><div>${used ? html`<b>${used}</b>` : html`<b>Nenhum pedido</b><span>Faça um pedido na Conversa do CorrerIA.</span>`}</div></div></div></div>`
          : nothing}
      </div>`;
    }
  };
