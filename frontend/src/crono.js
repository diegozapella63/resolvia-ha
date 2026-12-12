// 2.153.0 (o dono, com a janela de uma tarefa da CronologIA no InventarIA: "ele poderia abrir o editar lá do cronologia
// quando é isso aqui, tanto no resolvia quanto no inventaria"): a rotina, a manutenção, o remédio ou a conta que a
// CronologIA guarda aqui (o espelho do placar, com o cal e o ev da CronologIA 1.183.0) abre, no toque, o Editar dela na
// própria CronologIA, num quadro da mesma origem: <tela>/?editar=<calendário>|<uid>&janela=1. É o caminho de volta do
// rvtodo da CronologIA 1.167.0: ela avisa pronto, salvo e fechou; o X, o toque fora, o Esc e o Voltar daqui pedem o fechar
// a ela (com uma mudança, ela pergunta se salva). Sem a tela da CronologIA, sem o cal e o ev (uma CronologIA de antes), ou
// sem o pronto em 10 s, a janela de só ver de sempre (o _renderMirroredSheet).
// Quem usa tem o _mirrored, o _pts (o placar com a tela), o _openSheet, o _closeSheet, o _sheet, o _showToast e o
// _openEdit(list, item, semCrono).
import { html, nothing, unsafeSVG } from "../vendor/lit-all.min.js";
import { ICONS } from "./icons.js";
import { clip, alturaDentro } from "./util.js";

const icon = (name, cls = "") =>
  html`<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${unsafeSVG(ICONS[name] || ICONS.star || "")}</svg>`;

/** O endereço do Editar de uma tarefa espelhada na CronologIA, ou "" sem como abrir. */
export function enderecoCrono(tela, m) {
  if (!tela || !m || !m.cal || !m.ev) return "";
  return `${tela}/?editar=${encodeURIComponent(`${m.cal}|${m.ev}`)}&janela=1`;
}

export const CronoMixin = (Base) =>
  class extends Base {
    /** O toque numa tarefa espelhada: o Editar na CronologIA; false sem como abrir (fica a janela de só ver). */
    _abrirCrono(list, item) {
      const m = this._mirrored(list.id, item.uid);
      const tela = this._pts && this._pts.placar && this._pts.placar.tela;
      const url = enderecoCrono(tela, m);
      if (!url || this._janela) return false;
      const q = { url, nome: item.summary, pronto: false, fim: false };
      this._cq = q;
      if (this._cqOuvir) window.removeEventListener("message", this._cqOuvir);
      this._cqOuvir = (e) => {
        const quadro = this.renderRoot && this.renderRoot.querySelector(".sheet-cr iframe");
        if (this._cq !== q || !quadro || e.source !== quadro.contentWindow || e.origin !== location.origin || !e.data || typeof e.data.novo !== "string") return;
        if (e.data.novo === "pronto") {
          q.pronto = true;
          this.requestUpdate();
          clearInterval(q.mede);
          q.mede = setInterval(() => this._cronoMedir(q), 250);
          this._cronoMedir(q);
        } else if (e.data.novo === "salvo") this._cronoFim(q, typeof e.data.nome === "string" ? e.data.nome.slice(0, 120) || item.summary : item.summary);
        else if (e.data.novo === "fechou") this._cronoFim(q, null);
      };
      window.addEventListener("message", this._cqOuvir);
      q.tempo = setTimeout(() => {
        if (q.pronto || q.fim) return;
        // fechada antes (o Voltar), não abre outra
        if (this._sheet !== "crono" || this._cq !== q) return void this._cronoFim(q, null);
        this._showToast("A CronologIA não abriu.");
        this._cronoFim(q, null).then(() => this._openEdit(list, item, true));
      }, 10000);
      this._openSheet("crono", null);
      return true;
    }

    /** O fim da janela da CronologIA: fecha aqui; salvo (o nome), o aviso. */
    _cronoFim(q, salvo) {
      if (q.fim) return Promise.resolve();
      q.fim = true;
      clearTimeout(q.tempo);
      clearInterval(q.mede);
      if (this._cqOuvir) window.removeEventListener("message", this._cqOuvir);
      this._cqOuvir = null;
      if (salvo) this._showToast(`Salvo na CronologIA: ${clip(salvo, 40)}`);
      return Promise.resolve(this._sheet === "crono" ? this._closeSheet() : undefined);
    }

    /** A altura de dentro da janela da CronologIA (o alturaDentro), a cada 250 ms depois do pronto. */
    _cronoMedir(q) {
      const quadro = this.renderRoot && this.renderRoot.querySelector(".sheet-cr iframe");
      const h = alturaDentro(quadro);
      if (h && h !== q.alt) {
        q.alt = h;
        this.requestUpdate();
      }
    }

    /** O X, o toque fora, o Esc e o Voltar: pede à janela da CronologIA (ela fecha e avisa); antes do pronto, fecha direto. */
    _cronoFechar() {
      const q = this._cq;
      if (!q || q.fim || !q.pronto) return this._cronoFim(q || { fim: false }, null);
      const quadro = this.renderRoot && this.renderRoot.querySelector(".sheet-cr iframe");
      if (!quadro || !quadro.contentWindow) return this._cronoFim(q, null);
      quadro.contentWindow.postMessage({ novo: "fechar" }, location.origin);
      return Promise.resolve();
    }

    /** O Voltar com a janela da CronologIA pronta: devolve a entrada dela e pede o fechar a ela (que pode perguntar). */
    _guardaPop() {
      const q = this._cq;
      if (this._sheet === "crono" && q && q.pronto && !q.fim && !this._guardaPula) {
        this._guardaPula = true;
        history.forward();
        this._cronoFechar();
        setTimeout(() => {
          if (this._guardaPula) {
            this._guardaPula = false;
            this.requestUpdate();
          }
        }, 800);
        return true;
      }
      return super._guardaPop();
    }

    /** O estilo da janela: a altura de dentro, depois de medida. */
    _cronoAltura() {
      return this._sheet === "crono" && this._cq && this._cq.alt ? `height:${this._cq.alt}px;` : "";
    }

    _renderCrono() {
      const q = this._cq;
      if (!q) return nothing;
      return html`<div class="cr-espera" aria-hidden="true">${icon("hourglass")}<span>Abrindo a CronologIA…</span></div><iframe title="Editar na CronologIA" src=${q.url}></iframe>`;
    }
  };

/** A janela do quadro da CronologIA: a janela de lá tem o título e o X; até o pronto, o «Abrindo a CronologIA…». */
export const cronoStyles = `
  .sheet.sheet-cr { height: min(860px, 94dvh); max-height: 94dvh; padding: 0; overflow: hidden; }
  .sheet.sheet-cr > .grab { display: none; }
  .sheet-cr > iframe { display: block; width: 100%; height: 100%; border: 0; background: transparent; opacity: 0; }
  .sheet-cr.pronto > iframe { opacity: 1; }
  .sheet-cr > .cr-espera { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; gap: 10px; color: var(--rv-muted); }
  .sheet-cr.pronto > .cr-espera { display: none; }
`;
