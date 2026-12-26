// Mais › Configurações › Dados: exports (ZIP, CSV, JSON), backups in share/resolvia, imports
// and automatic versions, like the other apps. Mixed into <resolvia-panel>.
// Only in the app (hass.resolvia.data); the preview fakes it.
import { html, nothing, unsafeSVG } from "../vendor/lit-all.min.js";
import { ICONS } from "./icons.js";
import { deNovo, naoVeio } from "./busca.js";
import { plural, clip, naoDeu, has, F, NAO_DEU } from "./util.js";

const icon = (name, cls = "") =>
  html`<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${unsafeSVG(ICONS[name] || ICONS["list-checks"])}</svg>`;

const size = (n) => (n > 1048576 ? `${(n / 1048576).toFixed(1).replace(".", ",")} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
/** 2.175.0: the biggest file Importar takes (the server has the same one, and says the same). */
export const MAX_IMPORT = 500 * 1024 * 1024;
/** Chamados; Chamados e Avisos; Chamados, Avisos e mais 3 listas. */
const juntas = (nomes) => (nomes.length > 3 ? [nomes.slice(0, 2).join(", "), `mais ${nomes.length - 2} listas`] : [nomes.slice(0, -1).join(", "), nomes.at(-1)]).filter(Boolean).join(" e ");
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

    /** 2.176.0: os dados da casa trocaram de uma vez (importar, restaurar, começar do zero): a tela lê tudo de novo, também
     *  o histórico dos Gráficos. */
    async _dadosTrocados() {
      this._hist = null;
      this._histAt = 0;
      await this._loadPrefs();
    }

    async _loadBackups() {
      const api = this._data();
      if (!api) return;
      try {
        this._backups = await api.backups();
      } catch (err) {
        this._backups = { error: naoVeio(err, "ResolvIA"), backups: [] }; // 2.176.0: dizia que a pasta não deixa gravar
      }
      this.requestUpdate();
    }

    _backupsDeNovo() {
      this._backups = null;
      this.requestUpdate();
      return this._loadBackups();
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
        this._showToast(naoDeu("Não consegui criar o backup.", err));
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
            await this._dadosTrocados();
            this._haptic("success");
            this._showToast(this._restoredText(n, "Importado"));
          } catch (err) {
            this._showToast(naoDeu("Não consegui importar.", err));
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
            await this._dadosTrocados();
            this._haptic("success");
            this._showToast(this._restoredText(n, "Backup restaurado"));
          } catch (err) {
            this._showToast(naoDeu("Não consegui restaurar.", err));
          }
        },
      });
    }

    /** 2.176.0: as listas ligadas cujos itens o Começar do zero deixa como estão (a mesma conta do servidor): as que não
     *  deixam apagar ou não aceitam itens novos, para onde o Restaurar não teria como devolver. */
    _ficamNoZerar() {
      return (this._L || []).filter((l) => !l.hidden && !l.unavailable && l.items && l.items.length && !has(l.features, F.CREATE | F.DELETE)).map((l) => l.name);
    }

    /** Começar do zero: asks first; then what the app keeps of the tasks goes (the lists and the settings stay). */
    _confirmErase() {
      const ficam = this._ficamNoZerar();
      const fica = ficam.length ? ` Os itens de ${juntas(ficam)} ficam: ${ficam.length > 1 ? "essas listas não deixam" : "essa lista não deixa"} o app apagar e devolver.` : "";
      this._openSheet("confirm", {
        title: "Começar do zero?",
        text: `Apaga os itens das listas ligadas aqui e o que o app guarda deles: repetições, pontos, cômodos, equipamentos, quem faz, passos e o histórico dos Gráficos.${fica} As configurações continuam. Antes, o app guarda uma cópia em Versões anteriores, e restaurar traz de volta os itens pendentes.`,
        label: "Apagar tudo",
        run: async () => {
          this._closeSheet();
          try {
            await this._data().erase();
            await this._dadosTrocados();
            this._haptic("warning");
            this._showToast("Pronto: começando do zero. A cópia está em Versões anteriores.");
          } catch (err) {
            this._showToast(naoDeu("Não consegui apagar.", err)); // sem a cópia, o servidor não apaga nada e diz por quê (no_copy)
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
        if (this._sheet === "versions") this._form = { ...this._form, error: naoVeio(err, "ResolvIA") };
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
            await this._dadosTrocados();
            this._haptic("success");
            this._showToast(v.items != null ? this._restoredText(n, "Versão restaurada") : "Versão restaurada");
          } catch (err) {
            this._showToast(naoDeu("Não consegui restaurar.", err));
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
          : b.error
          ? deNovo(b.error, () => this._backupsDeNovo())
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

    /** O que uma versão tem, sem o que é zero (2.176.0, RE-T35), e por que ela foi guardada. */
    _oQueTem(v) {
      const t = [v.items && plural(v.items, "item", "itens"), v.lists && plural(v.lists, "lista personalizada", "listas personalizadas"), v.rules && plural(v.rules, "repetição", "repetições"), WHY[v.reason] || "automática"].filter(Boolean).join(" · ");
      return t.charAt(0).toUpperCase() + t.slice(1);
    }

    _renderVersions() {
      const f = this._form;
      return html`
        <div class="sheet-head">
          <h3 class="display">${icon("archive-restore", "sh-ic")}Versões anteriores</h3>
          <button class="icon-btn" tabindex="-1" @click=${() => this._fechar()} aria-label="Fechar">${icon("x")}</button>
        </div>
        ${f.error
          ? deNovo(f.error, () => this._openVersions())
          : f.list == null
            ? html`<div class="imp-loading"><span class="spin">${icon("loader-circle")}</span><span>Carregando…</span></div>`
            : !f.list.length
              ? html`<p class="sheet-note top">Nenhuma versão anterior. A primeira aparece depois que você mudar alguma coisa.</p>`
              : html`<div class="data-list">
                  ${f.list.map(
                    (v) => html`<div class="data-item">
                      <div><b>${this._dateTime(v.when)}</b><span>${this._oQueTem(v)}</span></div>
                      <button class="btn outline sm" @click=${() => this._confirmRestoreVersion(v)}>${icon("archive-restore")}Restaurar</button>
                    </div>`,
                  )}
                </div>`}
      `;
    }

    // ---------- 2.183.0: Apagados (os mesmos nomes do MemorIA)

    async _openApagados() {
      this._openSheet("apagados", { list: null, error: null });
      await this._lerApagados();
    }

    async _lerApagados() {
      try {
        const list = (await this._data().apagados()).map((x) => ({ ...x, tinha: { ...x.tinha, room: (x.tinha.rooms || [])[0] || null } }));
        if (this._sheet === "apagados") this._setForm({ list, error: null });
      } catch (err) {
        if (this._sheet === "apagados") this._setForm({ error: naoVeio(err, "ResolvIA") });
      }
    }

    /** Volta para a lista dele com tudo o que tinha, como no Desfazer; o servidor o tira dos Apagados quando ele entra. */
    async _trazDeVolta(x) {
      if (this._form.busy) return;
      const s = this._salvaComeca(x.id);
      x.l = this._list(x.lista);
      const foi = await this._devolve(x);
      const falta = this._salvaFim(s);
      if (this._salvaAqui(s)) this._setForm({ busy: "" });
      if (foi) this._haptic("success");
      this._showToast(!foi ? (falta && falta.porque) || NAO_DEU : falta ? `“${clip(x.item.summary, 28)}” voltou, mas faltou salvar ${falta.oque}.` : `De volta em ${clip(x.l.name, 28)}`);
      if (this._sheet === "apagados") await this._lerApagados();
    }

    _renderApagados() {
      const f = this._form;
      const volta = (x) => {
        const l = this._list(x.lista);
        return !!l && !l.unavailable && has(l.features, F.CREATE);
      };
      return html`
        <div class="sheet-head">
          <h3 class="display">${icon("rotate-ccw", "sh-ic")}Apagados</h3>
          <button class="icon-btn" tabindex="-1" @click=${() => this._fechar()} aria-label="Fechar">${icon("x")}</button>
        </div>
        ${f.error
          ? deNovo(f.error, () => this._openApagados())
          : f.list == null
            ? html`<div class="imp-loading"><span class="spin">${icon("loader-circle")}</span><span>Carregando…</span></div>`
            : !f.list.length
              ? html`<p class="sheet-note top">Nada apagado nos últimos 30 dias.</p>`
              : html`<div class="data-list apagados">
                  ${f.list.map(
                    (x) => html`<div class="data-item">
                      <div><b>${icon("square-check-big", "lbl-ic")}${x.item.summary}</b><span>${volta(x) ? (this._list(x.lista) || {}).name : `A lista ${x.nome} não está mais aqui`} · ${this._dateTime(x.em)}</span></div>
                      ${volta(x) ? html`<button class="btn outline sm" aria-label="Trazer de volta: ${x.item.summary}" ?disabled=${!!f.busy} @click=${() => this._trazDeVolta(x)}>${this._icSalva(f, x.id, "rotate-ccw")}Trazer de volta</button>` : nothing}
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
      // 2.176.0 (o dono, 24/12: «sim para todos»): o que importa, restaura ou apaga tudo, só para quem administra
      const pode = this._administra();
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
          <div class="btn-row sec-actions ${pode ? "two" : ""}">
            <button class="btn primary sm" ?disabled=${naoAbriu || this._dataBusy === "backup" || (b && b.available === false)} @click=${() => this._createBackup()}>${icon("archive")}${this._dataBusy === "backup" ? "Criando…" : "Criar backup"}</button>
            ${pode ? html`<button class="btn outline sm" @click=${() => this._openBackups()}>${icon("archive-restore")}Ver backups</button>` : nothing}
          </div>
          ${b && b.available === false ? html`<p class="data-note">O app não consegue gravar na pasta do Home Assistant onde ficam os backups. Confira se há espaço livre e reinicie o ResolvIA em Configurações › Aplicativos do Home Assistant.</p>` : nothing}
          ${b && b.sem_espaco && this._app("backup_auto", true) !== false ? html`<p class="data-note">O backup sozinho está parado: há menos de 2 GB livres no Home Assistant. Libere espaço.</p>` : nothing}
          <div class="row switch-row">
            <div class="grow"><div class="label">${icon("calendar-clock", "lbl-ic")}Criar backup sozinho</div><div class="hint" style="white-space:normal">Um por semana. Ficam os 10 últimos.</div></div>
            <label class="switch"><input type="checkbox" switch role="switch" .checked=${this._app("backup_auto", true) !== false} @change=${(e) => this._saveAppPrefs({ backup_auto: e.target.checked ? null : false })} aria-label="Criar backup sozinho" /><span class="track"></span></label>
          </div>
        </div>
        <div class="panel" id="apagados">
          ${this._secHead("rotate-ccw", "Apagados", "Os itens apagados ficam aqui por 30 dias.")}
          <div class="btn-row sec-actions"><button class="btn outline sm" @click=${() => this._openApagados()}>${icon("rotate-ccw")}Ver apagados</button></div>
        </div>
        ${pode
          ? html`<div class="panel">
                ${this._secHead("upload", "Importar", "Um .zip ou .json exportado pelo ResolvIA, sem duplicar.")}
                <div class="btn-row sec-actions"><button class="btn outline sm" @click=${() => this._pickDataImport()}>${icon("upload")}Escolher arquivo</button></div>
              </div>
              <div class="panel">
                ${this._secHead("archive-restore", "Versões anteriores", "O app guarda uma cópia sozinho enquanto você usa e antes de importar, restaurar ou começar do zero.")}
                <div class="btn-row sec-actions"><button class="btn outline sm" @click=${() => this._openVersions()}>${icon("archive-restore")}Ver versões</button></div>
              </div>`
          : nothing}
        <div class="panel">
          ${this._secHead("database", "Onde ficam os dados", "Os backups do Home Assistant guardam os itens e os ajustes.")}
        </div>
        ${pode
          ? html`<div class="panel" id="zerar">
                ${this._secHead("trash", "Começar do zero", "Apaga os itens das listas ligadas aqui, as repetições, os pontos, os cômodos, os equipamentos, quem faz, os passos e o histórico dos Gráficos. As configurações ficam. Antes, o app guarda uma cópia em Versões anteriores.")}
                <div class="btn-row sec-actions"><button class="btn danger sm" @click=${() => this._confirmErase()}>${icon("trash")}Apagar tudo</button></div>
              </div>
              <input id="rv-data-import" class="sr" type="file" accept=".zip,.json,application/zip,application/json" tabindex="-1" aria-hidden="true" @change=${(e) => this._onDataImport(e)} />`
          : nothing}
      </div>`;
    }
  };
