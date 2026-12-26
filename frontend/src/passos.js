// 2.188.0 (a ideia RE-N02): os passos dentro da tarefa. Em Editar item e no Novo item, o campo Passos: uma linha para cada um, ou
// a lista colada de uma vez. Na lista, a tarefa diz «3 de 7», e o toque nela abre a janela Passos, para riscar um por um. O
// servidor guarda pelo nome da tarefa (lib/store.js); o Home Assistant e a Alexa mostram só a tarefa. A que se repete volta com
// eles por fazer. Mixed into <resolvia-panel>.
import { html, nothing, unsafeSVG } from "../vendor/lit-all.min.js";
import { ICONS } from "./icons.js";
import { isDone, keyOf, naoDeu, naoSalvou } from "./util.js";
import { campoRecusado } from "./teclado.js";
import { taskKey } from "./rooms.js";

const icon = (name, cls = "") =>
  html`<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${unsafeSVG(ICONS[name] || ICONS["list-checks"])}</svg>`;

export const MAX_PASSOS = 60; // os mesmos do servidor (lib/store.js)
const MAX_PASSO = 200;
const MARCA = /^\s*(?:(?:[-*•–·]|\d{1,3}[.)])\s+)?(?:\[( |x|X|✓|✔)\]|([☐☑✅✔]))?\s*/u;

/** Um texto colado, uma linha por passo, sem o tracinho, o número e a caixinha da frente (a marcada fica feita). */
export function leLista(texto) {
  return passosOk(
    String(texto || "").split(/\r?\n/).map((l) => {
      const [tudo, dentro, solta] = MARCA.exec(l);
      return { t: l.slice(tudo.length), f: /[xX✓✔]/.test(dentro || "") || /[☑✅✔]/u.test(solta || "") };
    }),
  );
}

/** Como o servidor guarda: sem os vazios nem os repetidos, no máximo 60. */
export function passosOk(lista) {
  const vistos = new Set();
  const out = [];
  for (const p of lista || []) {
    const t = String(p.t || "").replace(/\s+/g, " ").trim().slice(0, MAX_PASSO);
    const k = taskKey(t);
    if (!k || vistos.has(k) || out.length >= MAX_PASSOS) continue;
    vistos.add(k);
    out.push({ t, f: p.f === true });
  }
  return out;
}

/**
 * Os passos ao salvar, com o que outro aparelho mudou enquanto a janela estava aberta: o que ele riscou, pôs ou tirou vale,
 * menos no passo em que a pessoa daqui também mexeu. antes: como estavam ao abrir; meus: os da janela; agora: os do servidor.
 */
export function juntaPassos(antes, meus, agora) {
  const por = (l) => new Map(l.map((p) => [taskKey(p.t), p]));
  const [a, m, g] = [por(antes), por(meus), por(agora)];
  const out = [];
  for (const [k, p] of m) {
    const era = a.get(k);
    const la = g.get(k);
    if (era && !la && era.f === p.f) continue; // saiu lá, e daqui ninguém mexeu nele
    out.push({ t: p.t, f: era && la && era.f === p.f ? la.f : p.f });
  }
  for (const [k, p] of g) if (!a.has(k) && !m.has(k)) out.push(p);
  return passosOk(out);
}

/** «3 de 7» */
export const quantosPassos = (lista) => `${lista.filter((p) => p.f).length} de ${lista.length}`;

export const PassosMixin = (Base) =>
  class extends Base {
    async _loadPassos() {
      if (!this.hass || !this.hass.resolvia) return;
      try {
        this._passos = (await this.hass.callWS({ type: "resolvia/passos/get" })).passos || {};
      } catch (e) {
        this._passos = this._passos || {};
      }
      this.requestUpdate();
    }

    _passosOf(listId, summary) {
      const map = this._passos && this._passos[listId];
      return passosOk(map && map[taskKey(summary)]);
    }

    /** Põe os passos de uma tarefa ([] tira); `previous`: o nome de antes. */
    async _setTaskPassos(listId, summary, passos, previous = null) {
      if (!this.hass || !this.hass.resolvia) return;
      try {
        this._passos = (await this.hass.callWS({ type: "resolvia/passos/set", entity_id: listId, summary, passos: passosOk(passos), ...(previous != null ? { previous_summary: previous } : {}) })).passos || {};
        this.requestUpdate();
      } catch (err) {
        naoSalvou(this, err, "os passos", naoDeu("Não consegui guardar os passos.", err));
      }
    }

    async _saveTaskPassos(listId, summary, g, previous = null) {
      const now = passosOk(g.passos);
      const before = passosOk(g.passosOrig);
      if (JSON.stringify(now) !== JSON.stringify(before) || (previous && before.length)) await this._setTaskPassos(listId, summary, now, previous);
    }

    /** A etiqueta «3 de 7» da linha. */
    _renderPassosTag(listId, item) {
      const p = this._passosOf(listId, item.summary);
      return p.length ? html`<span class="tag passos">${icon("list-checks")}${quantosPassos(p)}</span>` : nothing;
    }

    // ------------------------------------------------------------ a janela Passos, no toque da tarefa

    /** O toque numa tarefa com passos abre a janela deles; nas outras (e na concluída), o Editar item. */
    _abreTarefa(l, item) {
      if (isDone(item) || this._mirrored(l.id, item.uid) || !this._passosOf(l.id, item.summary).length) return this._openEdit(l, item);
      this._openSheet("passos", { listId: l.id, key: keyOf(item), nome: item.summary });
      this._loadPassos(); // outro aparelho pode ter riscado algum
    }

    _renderPassos() {
      const f = this._form;
      const l = this._list(f.listId);
      const item = l && (l.items || []).find((x) => keyOf(x) === f.key);
      const nome = item ? item.summary : f.nome;
      const passos = this._passosOf(f.listId, nome);
      return html`
        <div class="sheet-head">
          <h3 class="display">${icon("list-checks", "sh-ic")}Passos</h3>
          <button class="icon-btn" tabindex="-1" @click=${() => this._fechar()} aria-label="Fechar">${icon("x")}</button>
        </div>
        <p class="confirm-text">${nome}</p>
        <p class="passos-n">${passos.length ? quantosPassos(passos) : "Nenhum passo."}</p>
        <div class="passos-lista">
          ${passos.map(
            (p) => html`<button type="button" class="passo-l ${p.f ? "feito" : ""}" role="checkbox" aria-checked=${p.f ? "true" : "false"} @click=${() => this._marcaPasso(l, nome, p)}>
              <span class="sel-mark ${p.f ? "on" : ""}" aria-hidden="true">${icon("check")}</span><span>${p.t}</span>
            </button>`,
          )}
        </div>
        ${item
          ? html`<div class="sheet-actions">
              <button type="button" class="btn outline" @click=${() => this._openEdit(l, item)}>${icon("pencil")}Editar item</button>
              <button type="button" class="btn primary" @click=${() => this._concluiDosPassos(l, item)}>${icon("check")}Concluir</button>
            </div>`
          : nothing}
      `;
    }

    /** Risca (ou volta) já na tela; sem dar certo, fica como estava, com o motivo. */
    async _marcaPasso(l, nome, p) {
      const k = taskKey(nome);
      const poe = (f) => {
        const lista = this._passosOf(l.id, nome).map((x) => (taskKey(x.t) === taskKey(p.t) ? { ...x, f } : x));
        this._passos = { ...this._passos, [l.id]: { ...((this._passos || {})[l.id] || {}), [k]: lista } };
        this.requestUpdate();
      };
      this._haptic(p.f ? "light" : "success");
      poe(!p.f);
      try {
        this._passos = (await this.hass.callWS({ type: "resolvia/passos/marcar", entity_id: l.id, summary: nome, passo: p.t, feito: !p.f })).passos || {};
        this.requestUpdate();
      } catch (err) {
        poe(p.f);
        this._showToast(naoDeu("Não consegui marcar o passo.", err));
        if (err && err.code === "gone") this._loadPassos();
      }
    }

    async _concluiDosPassos(l, item) {
      this._closeSheet();
      await new Promise((r) => setTimeout(r, 60)); // o Voltar da janela sai do histórico antes de outra abrir (Quem fez?)
      this._toggle(l, item);
    }

    // ------------------------------------------------------------ o campo, no Editar item e no Novo item

    _renderPassosField(f) {
      const ps = f.passos || [];
      const muda = (i, x) => this._setForm({ passos: ps.map((p, j) => (j === i ? { ...p, ...x } : p)) });
      const cheios = passosOk(ps);
      const resumo = !cheios.length ? "Nenhum" : f.mode === "add" ? String(cheios.length) : quantosPassos(cheios);
      return html`<div class="field passos-campo">
        <span class="flabel">${icon("list-checks", "lbl-ic")}Passos<span class="fl-val">· ${resumo}</span></span>
        <div class="passos-linhas ${ps.length ? "imp-list" : ""}">
          ${ps.map(
            (p, i) => html`<div class="imp-row ${p.f ? "off" : ""}">
              ${f.mode === "add"
                ? nothing
                : html`<button type="button" class="check ${p.f ? "on" : ""}" role="checkbox" aria-checked=${p.f ? "true" : "false"} aria-label="Feito: ${p.t || "novo passo"}" @click=${() => muda(i, { f: !p.f })}>${icon("check")}</button>`}
              <textarea class="imp-text" rows="1" data-size="off" maxlength="200" .value=${p.t} placeholder="Escreva o passo ou cole a lista" aria-label="Passo ${i + 1}"
                @keydown=${(e) => this._teclaPasso(e, i)} @paste=${(e) => this._colaPassos(e, i)} @input=${(e) => muda(i, { t: e.target.value })}></textarea>
              <button type="button" class="icon-btn mini" aria-label="Tirar o passo" @click=${() => this._setForm({ passos: ps.filter((_, j) => j !== i) })}>${icon("x")}</button>
            </div>`,
          )}
          ${ps.length < MAX_PASSOS ? html`<button type="button" class="pick ghost add-row" @click=${() => this._novoPasso(ps.length)}>${icon("plus")}<span>Adicionar passo</span></button>` : nothing}
        </div>
      </div>`;
    }

    /** Uma linha vazia na posição i. teclado: a pessoa está escrevendo (o Enter), e o campo novo fica com o foco também no celular. */
    _novoPasso(i, teclado = false) {
      const ps = this._form.passos || [];
      const vazia = ps.findIndex((p) => !p.t.trim());
      if (vazia < 0) this._setForm({ passos: [...ps.slice(0, i), { t: "", f: false }, ...ps.slice(i)] });
      this._focaPasso(vazia < 0 ? i : vazia, teclado);
    }

    async _focaPasso(i, teclado) {
      await this.updateComplete;
      const campo = this.renderRoot && this.renderRoot.querySelectorAll(".passos-campo .imp-text")[i];
      if (campo && teclado) campo.focus();
      else campoRecusado(campo); // no computador, o foco; no celular, só a rolagem até ela
    }

    /** O Enter põe a linha seguinte; o Backspace numa linha vazia tira ela. */
    _teclaPasso(e, i) {
      if (e.isComposing || e.keyCode === 229) return;
      const ps = this._form.passos || [];
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        if (ps[i] && ps[i].t.trim() && ps.length < MAX_PASSOS) this._novoPasso(i + 1, true);
      } else if (e.key === "Backspace" && ps[i] && !ps[i].t && i > 0) {
        e.preventDefault();
        this._setForm({ passos: ps.filter((_, j) => j !== i) });
        this._focaPasso(i - 1, true);
      }
    }

    /** Uma lista colada vira uma linha para cada passo; uma linha só entra no texto, como sempre. */
    _colaPassos(e, i) {
      const texto = (e.clipboardData && e.clipboardData.getData("text")) || "";
      if (!/\n/.test(texto.trim())) return;
      e.preventDefault();
      const ps = this._form.passos || [];
      const [antes, depois] = [ps.slice(0, i), ps.slice(i + 1)];
      if (ps[i] && ps[i].t.trim()) antes.push(ps[i]);
      this._setForm({ passos: passosOk([...antes, ...leLista(texto), ...depois]) });
    }
  };
