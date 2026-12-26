// Lembrar alguém (2.187.0, a ideia RE-N04): no Editar item, o botão abre as pessoas da casa por cima da janela; o toque numa
// manda «Ana lembrou» ao celular dela, com Concluir e Mais tarde (o servidor: lib/lembrar.js). Mixed into <resolvia-panel>.
import { html, nothing, unsafeSVG } from "../vendor/lit-all.min.js";
import { ICONS } from "./icons.js";
import { isDone, keyOf, porque } from "./util.js";

const icon = (name, cls = "") =>
  html`<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${unsafeSVG(ICONS[name] || ICONS["list-checks"])}</svg>`;
const junta = (nomes) => (nomes.length > 1 ? `${nomes.slice(0, -1).join(", ")} e ${nomes.at(-1)}` : nomes[0]);

export const LembrarMixin = (Base) =>
  class extends Base {
    /** O item aberto na janela, se ainda falta: só ele se lembra a alguém. */
    _itemDaJanela(f) {
      const l = f && f.mode === "edit" && this._list(f.listId);
      const i = l && (l.items || []).find((x) => keyOf(x) === f.key);
      return i && !isDone(i) && i.uid ? { l, i } : null;
    }

    /** O botão da janela do item: a largura toda, antes do Salvar. */
    _botaoLembrar(f) {
      if (!this._prefsRemote || !this._itemDaJanela(f)) return nothing;
      return html`<button type="button" class="btn outline lembrar" ?disabled=${!!f.busy} @click=${() => this._abreLembrar()}>${icon("bell")}Lembrar alguém</button>`;
    }

    _abreLembrar() {
      const x = this._itemDaJanela(this._form);
      if (!x) return;
      this._alertPeople = undefined; // um celular ligado agora à pessoa já aparece
      this._openSubSheet("lembrar", { listId: x.l.id, uid: x.i.uid, nome: x.i.summary, indo: "" });
      this._loadAlertPeople();
    }

    _renderLembrar() {
      const f = this._form;
      const todos = this._alertPeople;
      const com = (todos || []).filter((p) => p.phone);
      const sem = (todos || []).filter((p) => !p.phone).map((p) => p.name);
      return html`
        <div class="sheet-head">
          <h3 class="display">${icon("bell", "sh-ic")}Lembrar alguém</h3>
          <button class="icon-btn" tabindex="-1" @click=${() => this._fechar()} aria-label="Fechar">${icon("x")}</button>
        </div>
        <p class="confirm-text">${f.nome}</p>
        <div class="field">
          ${todos === undefined
            ? html`<p class="field-hint">Procurando as pessoas da casa…</p>`
            : todos === null
              ? html`<p class="field-hint">Não consegui ver as pessoas da casa.</p><button type="button" class="btn outline" @click=${() => ((this._alertPeople = undefined), this._loadAlertPeople())}>${icon("rotate-ccw")}Tentar de novo</button>`
              : com.length
                ? html`<div class="who-grid" role="group" aria-label="Quem recebe o lembrete">${com.map(
                    (p) => html`<button type="button" class="who-btn" style=${this._pessoaCor(p.name)} ?disabled=${!!f.indo} @click=${() => this._lembra(p)}><span class="who-av">${f.indo === p.id ? icon("loader-circle", "spin") : p.name.trim().charAt(0).toUpperCase()}</span><b>${p.name}</b></button>`
                  )}</div>`
                : html`<p class="field-hint">${icon("info")}<span>${sem.length ? "Ninguém da casa tem o celular ligado no Home Assistant." : "Nenhuma pessoa da casa no Home Assistant."}</span></p>`}
          ${com.length && sem.length ? html`<p class="field-hint">${icon("info")}<span>Sem celular para ${junta(sem)}: ligue o celular à pessoa no Home Assistant.</span></p>` : nothing}
          ${f.falhou ? html`<p class="field-hint" role="alert">${icon("circle-alert")}<span>${f.falhou}</span></p>` : nothing}
        </div>
      `;
    }

    async _lembra(p) {
      const f = this._form;
      if (f.indo) return;
      this._haptic("light");
      this._setForm({ indo: p.id, falhou: "" });
      try {
        await this.hass.callWS({ type: "resolvia/lembrar", entity_id: f.listId, uid: f.uid, para: p.id });
        this._showToast(p.me ? "O lembrete foi para o seu celular." : `O lembrete foi para o celular de ${p.name}.`);
        if (this._sheet === "lembrar") this._fechar();
      } catch (err) {
        if (this._sheet === "lembrar") this._setForm({ indo: "", falhou: porque(err) });
      }
    }
  };
