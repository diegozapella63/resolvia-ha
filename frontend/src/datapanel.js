// Mais › Configurações › Dados: exports (ZIP, CSV, JSON), backups in share/resolvia, imports
// and automatic versions, like the other apps. Mixed into <resolvia-panel>.
// Only in the app (hass.resolvia.data); the preview fakes it.
import { html, nothing, unsafeSVG } from "../vendor/lit-all.min.js";
import { ICONS } from "./icons.js";
import { plural, clip } from "./util.js";

const icon = (name, cls = "") =>
  html`<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${unsafeSVG(ICONS[name] || ICONS["list-checks"])}</svg>`;

const size = (n) => (n > 1048576 ? `${(n / 1048576).toFixed(1).replace(".", ",")} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
/** 2.175.0: the biggest file Importar takes (the server has the same one, and says the same). */
export const MAX_IMPORT = 500 * 1024 * 1024;
const WHY = { "antes-de-importar": "antes de importar", "antes-de-restaurar": "antes de restaurar", "antes-de-apagar": "antes de começar do zero" };

export const DataMixin = (Base) =>
  class extends Base {
    _data() {
      return (this.hass && this.hass.resolvia && this.hass.resolvia.data) || null;
    }

    _dateTime(ms) {
      const d = new Date(ms);
      const p = (n) => String(n).padStart(2, "0");
      return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} às ${p(d.getHours())}:${p(d.getMinutes())}`;
    }

    async _loadBackups() {
      const api = this._data();
      if (!api) return;
      try {
        this._backups = await api.backups();
      } catch (err) {
        this._backups = { available: false, error: err.message, backups: [] };
      }
      this.requestUpdate();
    }

    async _createBackup() {
      this._dataBusy = "backup";
      this.requestUpdate();
      try {
        const out = await this._data().createBackup();
        this._showToast("Backup criado");
        this._haptic("success");
        await this._loadBackups();
      } catch (err) {
        this._showToast(`Não consegui criar o backup. ${err.message}`);
      }
      this._dataBusy = null;
      this.requestUpdate();
    }

    _exportData(fmt, ev) {
      const api = this._data();
      if (!api || !api.url(fmt)) {
        ev.preventDefault();
        this._showToast("Na prévia os arquivos não são baixados.");
      }
    }

    /** What came back, in one line. */
    _restoredText(n, what) {
      let t =
        n.added || n.added === 0
          ? `${what}: ${n.added ? plural(n.added, "item voltou", "itens voltaram") + " para as listas" : "nenhum item faltava nas listas"}, ${plural(n.rules, "repetição", "repetições")}`
          : `${what}: ${plural(n.rules, "repetição", "repetições")}`;
      if (n.missing && n.missing.length) t += `. ${n.missing.length === 1 ? "Lista não encontrada" : "Listas não encontradas"}: ${n.missing.join(", ")}`;
      if (n.unsupported) t += `. ${plural(n.unsupported, "item ficou", "itens ficaram")} de fora (a lista não aceita itens novos)`;
      if (n.failed) t += `. ${plural(n.failed, "item falhou", "itens falharam")}`;
      return t;
    }

    _pickDataImport() {
      const input = this.renderRoot.querySelector("#rv-data-import");
      if (!input) return;
      input.value = "";
      input.click();
    }

    _onDataImport(ev) {
      const file = ev.target.files && ev.target.files[0];
      ev.target.value = "";
      if (!file) return;
      if (file.size > MAX_IMPORT) return this._showToast("O arquivo passa de 500 MB, o máximo para importar. Copie o .zip para a pasta share/resolvia do Home Assistant e use Ver backups.");
      this._openSheet("confirm", {
        title: "Importar arquivo?",
        text: `Os nomes, as cores e os ícones das listas e as repetições passam a ser os de “${clip(file.name, 40)}”. Os itens pendentes que faltarem voltam, sem duplicar. Antes, o app guarda uma cópia de hoje em Versões anteriores.`,
        label: "Importar",
        run: async () => {
          this._closeSheet();
          this._showToast("Importando…");
          try {
            const n = await this._data().import(file);
            await this._loadPrefs();
            this._haptic("success");
            this._showToast(this._restoredText(n, "Importado"));
          } catch (err) {
            this._showToast(`Não consegui importar. ${err.message}`);
          }
        },
      });
    }

    _confirmRestoreBackup(b) {
      this._openSheet("confirm", {
        title: "Restaurar este backup?",
        text: `Os ajustes do app voltam a ser os do backup de ${this._dateTime(b.date)}. Os itens pendentes que faltarem voltam, sem duplicar. Antes, o app guarda uma cópia de hoje.`,
        label: "Restaurar",
        run: async () => {
          this._closeSheet();
          this._showToast("Restaurando…");
          try {
            const n = await this._data().restoreBackup(b.name);
            await this._loadPrefs();
            this._haptic("success");
            this._showToast(this._restoredText(n, "Backup restaurado"));
          } catch (err) {
            this._showToast(err.message);
          }
        },
      });
    }

    /** Começar do zero: asks first; then what the app keeps of the tasks goes (the lists and the settings stay). */
    _confirmErase() {
      this._openSheet("confirm", {
        title: "Começar do zero?",
        text: "Apaga os itens das listas ligadas aqui e o que o app guarda deles: repetições, pontos, cômodos, equipamentos e quem faz. As configurações continuam. Antes, o app guarda uma cópia em Versões anteriores, e restaurar traz os itens de volta.",
        label: "Apagar tudo",
        run: async () => {
          this._closeSheet();
          try {
            await this._data().erase();
            await this._loadPrefs();
            this._haptic("warning");
            this._showToast("Pronto: começando do zero. A cópia está em Versões anteriores.");
          } catch (err) {
            // sem a cópia, o servidor não apaga nada e diz por quê (no_copy)
            this._showToast(err.code === "no_copy" ? err.message : `Não consegui apagar. ${err.message}`);
          }
        },
      });
    }

    async _openVersions() {
      this._openSheet("versions", { list: null, error: null });
      try {
        const list = await this._data().versions();
        if (this._sheet === "versions") this._form = { ...this._form, list };
      } catch (err) {
        if (this._sheet === "versions") this._form = { ...this._form, error: err.message };
      }
    }

    _confirmRestoreVersion(v) {
      this._openSheet("confirm", {
        title: "Restaurar esta versão?",
        text: v.items != null
          ? `Os ajustes do app e as repetições voltam a ser os de ${this._dateTime(v.when)}. Os itens pendentes que faltarem voltam, sem duplicar. Antes, o app guarda uma cópia de hoje.`
          : `Os ajustes do app e as repetições voltam a ser os de ${this._dateTime(v.when)}. Os itens das listas não mudam. Antes, o app guarda uma cópia de hoje.`,
        label: "Restaurar",
        run: async () => {
          this._closeSheet();
          try {
            const n = await this._data().restoreVersion(v.name);
            await this._loadPrefs();
            this._haptic("success");
            this._showToast(v.items != null ? this._restoredText(n, "Versão restaurada") : "Versão restaurada");
          } catch (err) {
            this._showToast(err.message);
          }
        },
      });
    }

    /** 2.107.0 (PADROES.md: "o restaurar backup deve estar dentro de um botão de backups, igual o ver versões"): the backups in a window. */
    async _openBackups() {
      this._openSheet("backups", {});
      await this._loadBackups();
      if (this._sheet === "backups") this.requestUpdate();
    }

    _renderBackups() {
      const b = this._backups;
      return html`
        <div class="sheet-head">
          <h3 class="display">${icon("archive", "sh-ic")}Backups</h3>
          <button class="icon-btn" tabindex="-1" @click=${() => this._fechar()} aria-label="Fechar">${icon("x")}</button>
        </div>
        ${!b
          ? html`<div class="imp-loading"><span class="spin">${icon("loader-circle")}</span><span>Carregando…</span></div>`
          : b.available === false
            ? html`<div class="imp-error">${icon("circle-alert")}<span>O app não consegue gravar na pasta do Home Assistant onde ficam os backups. Confira se há espaço livre e reinicie o ResolvIA em Configurações › Aplicativos do Home Assistant.</span></div>`
            : !b.backups || !b.backups.length
              ? html`<p class="sheet-note top">Nenhum backup. Toque em Criar backup.</p>`
              : html`<div class="data-list">
                  ${b.backups.slice(0, 10).map(
                    (x) => html`<div class="data-item">
                      <div><b>${this._dateTime(x.date)}</b><span title=${x.name}>${size(x.size)} · ${x.name}</span></div>
                      <button class="btn outline sm" @click=${() => this._confirmRestoreBackup(x)}>${icon("archive-restore")}Restaurar</button>
                    </div>`,
                  )}
                </div>`}
      `;
    }

    _renderVersions() {
      const f = this._form;
      return html`
        <div class="sheet-head">
          <h3 class="display">${icon("archive-restore", "sh-ic")}Versões anteriores</h3>
          <button class="icon-btn" tabindex="-1" @click=${() => this._fechar()} aria-label="Fechar">${icon("x")}</button>
        </div>
        ${f.error
          ? html`<div class="imp-error">${icon("circle-alert")}<span>${f.error}</span></div>`
          : f.list == null
            ? html`<div class="imp-loading"><span class="spin">${icon("loader-circle")}</span><span>Carregando…</span></div>`
            : !f.list.length
              ? html`<p class="sheet-note top">Nenhuma versão anterior. A primeira aparece depois que você mudar alguma coisa.</p>`
              : html`<div class="data-list">
                  ${f.list.map(
                    (v) => html`<div class="data-item">
                      <div><b>${this._dateTime(v.when)}</b><span>${v.items != null ? `${plural(v.items, "item", "itens")} · ` : ""}${plural(v.lists, "lista personalizada", "listas personalizadas")} · ${plural(v.rules, "repetição", "repetições")} · ${WHY[v.reason] || "automática"}</span></div>
                      <button class="btn outline sm" @click=${() => this._confirmRestoreVersion(v)}>${icon("archive-restore")}Restaurar</button>
                    </div>`,
                  )}
                </div>`}
      `;
    }

    _renderDataPanel() {
      const api = this._data();
      if (!api) return nothing;
      const b = this._backups;
      // Exportar like the InventarIA: one line per file, what it is and its button, a border between them
      // 2.102.0 (o PADROES.md, A aba Dados): cada formato com o ícone pequeno antes do nome
      const EXP_IC = { csv: "sheet", json: "braces", zip: "archive" };
      const naoAbriu = this._dadosNaoAbriu();
      const exp = (fmt, title, text, label) => html`<li>
        <div class="ot"><b>${icon(EXP_IC[fmt], "lbl-ic")}${title}</b><span>${text}</span></div>
        ${naoAbriu
          ? html`<button class="btn outline sm" disabled>${icon("download")}${label}</button>`
          : html`<a class="btn outline sm" href=${api.url(fmt) || "#"} download @click=${(e) => this._exportData(fmt, e)}>${icon("download")}${label}</a>`}
      </li>`;
      return html`<div id="dados" class="cfg-junto">
        ${this._dadosCard(true)}
        <div class="panel">
          ${this._secHead("download", "Exportar")}
          <ul class="opts">
            ${exp("csv", "Planilha (CSV)", "Abre no Excel e no Google Planilhas, com um item por linha.", "Baixar CSV")}
            ${exp("json", "Dados completos (JSON)", "Todos os campos, para backup ou para outro sistema.", "Baixar JSON")}
            ${exp("zip", "Tudo (ZIP)", "As listas com todos os itens, até os concluídos, a planilha e os ajustes do app num arquivo só.", "Baixar ZIP")}
          </ul>
        </div>
        <div class="panel">
          ${this._secHead("archive", "Backup na pasta share", "Uma cópia completa do app, para restaurar quando precisar.")}
          <div class="btn-row sec-actions two">
            <button class="btn primary sm" ?disabled=${naoAbriu || this._dataBusy === "backup" || (b && b.available === false)} @click=${() => this._createBackup()}>${icon("archive")}${this._dataBusy === "backup" ? "Criando…" : "Criar backup"}</button>
            <button class="btn outline sm" @click=${() => this._openBackups()}>${icon("archive-restore")}Ver backups</button>
          </div>
          ${b && b.available === false ? html`<p class="data-note">O app não consegue gravar na pasta do Home Assistant onde ficam os backups. Confira se há espaço livre e reinicie o ResolvIA em Configurações › Aplicativos do Home Assistant.</p>` : nothing}
        </div>
        <div class="panel">
          ${this._secHead("upload", "Importar", "Um .zip ou .json exportado pelo ResolvIA, sem duplicar.")}
          <div class="btn-row sec-actions"><button class="btn outline sm" @click=${() => this._pickDataImport()}>${icon("upload")}Escolher arquivo</button></div>
        </div>
        <div class="panel">
          ${this._secHead("archive-restore", "Versões anteriores", "O app guarda uma cópia sozinho enquanto você usa e antes de importar, restaurar ou começar do zero.")}
          <div class="btn-row sec-actions"><button class="btn outline sm" @click=${() => this._openVersions()}>${icon("archive-restore")}Ver versões</button></div>
        </div>
        <div class="panel">
          ${this._secHead("database", "Onde ficam os dados", "Os backups do Home Assistant guardam os itens e os ajustes.")}
        </div>
        <div class="panel" id="zerar">
          ${this._secHead("trash", "Começar do zero", "Apaga os itens das listas ligadas aqui, as repetições, os pontos, os cômodos, os equipamentos e quem faz. As configurações ficam. Antes, o app guarda uma cópia em Versões anteriores.")}
          <div class="btn-row sec-actions"><button class="btn danger sm" @click=${() => this._confirmErase()}>${icon("trash")}Apagar tudo</button></div>
        </div>
        <input id="rv-data-import" class="sr" type="file" accept=".zip,.json,application/zip,application/json" tabindex="-1" aria-hidden="true" @change=${(e) => this._onDataImport(e)} />
      </div>`;
    }
  };
