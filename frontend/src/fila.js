// 2.184.0 (RE-R03; o dono: "Agora pode fazer todos do resolvia"; a ideia dizia: "No mercado o sinal cai. A tarefa anotada ou
// marcada não pode se perder"): a fila de quem está sem conexão. O item novo e o que foi marcado ficam guardados no aparelho
// (o localStorage, resolvia-fila), aparecem no cartão «Vai quando a conexão voltar» e são mandados uma vez só:
// - o item novo leva o número do pedido (lib/uma-vez.js, no servidor) e o que a lista tinha antes (o tentou do salvar.js): a
//   resposta que se perdeu no caminho não põe em dobro;
// - o marcado só vai se o item continua na lista e do jeito que estava: o que repete e já voltou com outro prazo não é
//   concluído outra vez;
// - o que não foi aceito (a lista saiu, o Home Assistant recusou) fica no cartão, com o motivo, até a pessoa resolver.
// Com o app aberto em duas telas do aparelho, uma só manda (resolvia-fila-vez). A janela aberta por outro app (janela.js) não
// usa a fila: quem a abriu espera a resposta. O Editar, o Apagar e o Mover continuam esperando com a janela aberta.
// Mixed into <resolvia-panel>.
import { html, nothing, repeat, unsafeSVG } from "../vendor/lit-all.min.js";
import { ICONS } from "./icons.js";
import { F, has, clip, plural, dueInfo, colorVars, keyOf, isDone, porque, comPorque, deRede, numero, NAO_DEU } from "./util.js";
import { passosOk } from "./passos.js";

const icon = (name, cls = "") =>
  html`<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${unsafeSVG(ICONS[name] || ICONS["list-checks"])}</svg>`;

const FILA_KEY = "resolvia-fila";
const VEZ_KEY = "resolvia-fila-vez";
/** Quem está mandando avisa a cada item; parado por este tempo (a tela fechou no meio), a outra tela pode mandar. */
const VEZ_MS = 60000;
const DE_NOVO_MS = 15000;
/** A lista que não aparece (o Home Assistant acabou de voltar e a integração dela ainda abre): 5 minutos até dizer. */
const VEZES = 20;

const le = (chave) => {
  try {
    return JSON.parse(globalThis.localStorage.getItem(chave));
  } catch (e) {
    return null;
  }
};
const grava = (chave, v) => {
  try {
    globalThis.localStorage.setItem(chave, JSON.stringify(v));
    return true;
  } catch (e) {
    return false; // a aba anônima, ou o aparelho cheio: a tela faz como antes, e diz que não foi
  }
};
const guardada = () => {
  const xs = le(FILA_KEY);
  return Array.isArray(xs) ? xs.filter((e) => e && e.id && e.lista) : [];
};

export const FilaMixin = (Base) =>
  class extends Base {
    connectedCallback() {
      super.connectedCallback();
      this._filaOuve = (ev) => {
        if (ev.type === "online") return this._filaDepois(1000);
        if (ev.key !== FILA_KEY) return;
        this._fila = null; // a outra tela do aparelho mexeu
        this.requestUpdate();
      };
      for (const t of ["storage", "online"]) window.addEventListener(t, this._filaOuve);
      if (this.hass) this._filaDepois(1500);
    }

    disconnectedCallback() {
      super.disconnectedCallback();
      for (const t of ["storage", "online"]) window.removeEventListener(t, this._filaOuve);
      clearTimeout(this._filaT);
      clearTimeout(this._perguntaT);
    }

    // ------------------------------------------------------------ o que está guardado no aparelho

    _usaFila() {
      return !this._janela;
    }

    /** O app ou o Home Assistant fora, como a tela sabe. */
    _semRede() {
      return !!this.hass && (this.hass.connected === false || this.hass.ha === false);
    }

    /** O celular sem sinal: a conexão leva um tempo para cair, e o aparelho já sabe (não espera a resposta que não vem). */
    _semSinal() {
      return this._semRede() || (typeof navigator !== "undefined" && navigator.onLine === false);
    }

    /** De quem é: num tablet da casa, o que a Ana marcou não vai com o nome do Beto. */
    _filaDe() {
      const u = this.hass && this.hass.user;
      return (u && (u.id || u.name)) || "";
    }

    /** O que espera, de quem está usando o app. */
    _aFila() {
      if (!this._fila) this._fila = guardada();
      const eu = this._filaDe();
      return this._fila.filter((e) => e.quem === eu);
    }

    _naFila(id) {
      return this._aFila().find((e) => e.id === id) || null;
    }

    /** Muda a fila a partir do que está guardado agora. False: o aparelho não guarda. */
    _mexeNaFila(fn) {
      const xs = fn(guardada());
      if (!grava(FILA_KEY, xs)) return false;
      this._fila = xs;
      this.requestUpdate();
      return true;
    }

    /** Põe na fila; null: este aparelho não guarda. */
    _poeNaFila(dados) {
      const e = { id: numero(), quem: this._filaDe(), ...dados };
      if (!this._mexeNaFila((xs) => [...xs.filter((x) => x.id !== e.id), e])) return null;
      this._filaDepois(1000); // o aparelho pode ter dito «sem sinal» com a casa ao alcance
      return e;
    }

    _mudaNaFila(id, mais) {
      return this._mexeNaFila((xs) => xs.map((x) => (x.id === id ? { ...x, ...mais } : x)));
    }

    _saiDaFila(id) {
      return this._mexeNaFila((xs) => xs.filter((x) => x.id !== id));
    }

    // ------------------------------------------------------------ o item novo

    /**
     * O Adicionar sem conexão: o item fica na fila com tudo o que a pessoa escolheu, e a janela segue como se tivesse ido (outro:
     * limpa, para o próximo). False: não é caso de fila, e a janela fica aberta com o motivo.
     */
    _guardaNovo(s, f, list, novo, t, outro) {
      if (!this._usaFila() || f.photosBusy > 0 || s.faltou.some((x) => !x.rede)) return false;
      const rooms = this._formRooms(f);
      const dados = { points: f.points || 0, room: rooms[0] || null, rooms, equips: this._equipsOn() ? f.equips || [] : [], ext: f.ext || null, photos: f.photos || [], passos: passosOk(f.passos) };
      const e = this._poeNaFila({ tipo: "novo", lista: list.id, nomeLista: list.name, nome: novo.summary, novo, tentou: t.tentou, pedido: t.pedido, regra: this._repSpec(f), dados });
      if (!e) return false;
      if (f.daFila) this._saiDaFila(f.daFila);
      this._salvaFim(s);
      this._ultimaLista(list.id);
      const aqui = this._salvaAqui(s);
      if (aqui && outro) this._abreOutro(() => this._openAdd(list.id, { room: f.room || null, rooms: this._pickedRooms(f), equips: f.equips || [] }));
      else if (aqui) this._closeSheet();
      this._showToast(`Vai quando a conexão voltar${aqui && outro ? ". Pode adicionar o próximo." : ""}`);
      return true;
    }

    /** O toque num item novo da fila: a janela dele, para mudar antes de ir ou, no recusado, escolher outra lista. */
    _abreDaFila(e) {
      if (this._mandandoId === e.id) return;
      const { summary, description, date, time } = e.novo;
      this._openAdd(e.lista, { summary, description, date, time, ...this._repForm(e.regra), ...e.dados, tentou: e.tentou, pedido: e.pedido, daFila: e.id });
    }

    // ------------------------------------------------------------ o que foi marcado

    /** Antes de marcar ou desmarcar: o que esperava deste item dá lugar ao toque de agora. Devolve o que havia. */
    _tiraMarca(listId, key) {
      const e = this._aFila().find((x) => x.tipo === "feito" && x.lista === listId && x.key === key);
      if (e) this._saiDaFila(e.id);
      return e || null;
    }

    /** Marcado sem conexão (antes: o que o _tiraMarca devolveu; tentou: foi mandado, e a resposta não veio). */
    _marcaNaFila(list, item, status, antes = null, tentou = false) {
      if (!this._usaFila()) return false;
      const era = antes && !antes.posto ? antes.era : isDone(item) ? "completed" : "needs_action";
      if (era === status && !tentou && !(antes && antes.tentou)) return true; // desmarcou o que não tinha ido: nada a mandar
      const e = this._poeNaFila({
        tipo: "feito",
        lista: list.id,
        nomeLista: list.name,
        nome: item.summary || "",
        key: keyOf(item),
        uid: item.uid || null,
        due: item.due || null,
        volta: !!(this._ruleFor(list.id, item) || this._mirrored(list.id, item.uid)),
        status,
        era,
        tentou: tentou || !!(antes && antes.tentou),
      });
      if (!e) return false;
      this._showToast("Vai quando a conexão voltar", status === "completed" ? { label: "Desfazer", run: () => this._desmarca(e, list, item) } : null);
      return true;
    }

    /** O Desfazer de uma marca: o que não foi sai da fila; o que já foi é desmarcado como sempre. */
    _desmarca(e, list, item) {
      const ainda = this._naFila(e.id);
      if (!ainda || ainda.posto || ainda.tentou || this._mandandoId === e.id) return this._toggle(list, { ...item, status: e.status });
      this._saiDaFila(e.id);
      this._patchItem(e.lista, e.key, { status: e.era });
    }

    /** O que repete e já voltou com o próximo prazo: alguém fez, e o de agora é outra vez. */
    _jaVoltou(e, item) {
      return !!e.volta && (item.due || null) !== e.due;
    }

    /** O que a pessoa marcou e não foi continua marcado por cima do que o servidor manda. */
    _pintaFila(listId, items) {
      const meus = this._aFila().filter((e) => e.tipo === "feito" && e.lista === listId && !e.erro);
      if (!meus.length) return items;
      return items.map((i) => {
        const e = meus.find((x) => x.key === keyOf(i));
        return e && !this._jaVoltou(e, i) ? { ...i, status: e.status } : i;
      });
    }

    // ------------------------------------------------------------ mandar

    /** Daqui a ms, manda o que espera (nada esperando: nada). */
    _filaDepois(ms = DE_NOVO_MS) {
      clearTimeout(this._filaT);
      if (this._usaFila() && this._aFila().some((e) => !e.erro)) this._filaT = setTimeout(() => this._mandaFila(), ms);
    }

    /** Com o app aberto em duas telas deste aparelho, uma só manda. */
    async _pegaVez() {
      this._filaEu = this._filaEu || numero();
      const v = le(VEZ_KEY);
      if (v && v.p !== this._filaEu && v.ate > Date.now()) return false;
      this._guardaVez();
      await new Promise((r) => setTimeout(r, 60)); // as duas pegaram juntas: vale a última que gravou
      return (le(VEZ_KEY) || {}).p === this._filaEu;
    }

    _guardaVez() {
      grava(VEZ_KEY, { p: this._filaEu, ate: Date.now() + VEZ_MS });
    }

    async _mandaFila() {
      if (this._mandando || !this._usaFila() || this._semRede()) return; // de volta, o _voltou chama de novo
      this._mandando = true;
      const foram = [];
      const recusados = [];
      const vistos = new Set();
      try {
        while (await this._pegaVez()) {
          this._fila = null; // a outra tela pode ter mexido
          const aberto = this._sheet && this._form ? this._form.daFila : ""; // o que a pessoa está mudando não vai
          const e = this._aFila().find((x) => !x.erro && !vistos.has(x.id) && x.id !== aberto);
          if (!e) break;
          vistos.add(e.id);
          this._mandandoId = e.id;
          const r = await this._mandaUm(e);
          if (r.rede) break; // caiu de novo: o resto espera
          if (r.erro) recusados.push({ ...e, erro: r.erro });
          else if (r.texto) foram.push(r.texto);
        }
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error("ResolvIA:", err);
      } finally {
        this._mandando = false;
        this._mandandoId = "";
        if ((le(VEZ_KEY) || {}).p === this._filaEu) grava(VEZ_KEY, null);
        this.requestUpdate();
      }
      this._filaDiz(foram, recusados);
      this._perguntaFila();
      this._filaDepois();
    }

    /** Um só. {texto}: foi, e o que dizer; {}: não havia nada a mandar, ou fica para a próxima; {rede}: caiu; {erro}: recusado. */
    async _mandaUm(e) {
      const l = this._list(e.lista);
      if (!l || l.unavailable) {
        const vezes = (e.vezes || 0) + 1;
        if (vezes >= VEZES) return this._recusado(e, l ? "A lista não está disponível agora." : "A lista não existe mais.");
        this._mudaNaFila(e.id, { vezes });
        return {};
      }
      if (!l.items && !e.posto) return {}; // os itens dela ainda estão chegando
      return e.tipo === "novo" ? this._mandaNovo(e, l) : this._mandaFeito(e, l);
    }

    /** Recusado: fica no cartão com o motivo, e o marcado volta a ser como o servidor diz. */
    _recusado(e, erro) {
      this._mudaNaFila(e.id, { erro, vezes: 0 });
      if (e.tipo === "feito") this._fetchItems(e.lista);
      return { erro };
    }

    /**
     * Os pedidos da fila têm a conta deles (s): o que não for não entra na da janela que a pessoa estiver salvando ao mesmo
     * tempo, nem vira um aviso solto. O resto é o próprio painel.
     */
    _comConta(s) {
      return new Proxy(this, {
        get: (eu, k) => (k === "_salvando" ? s : k === "requestUpdate" ? () => eu.requestUpdate() : eu[k]),
        set: (eu, k, v) => {
          if (k !== "_salvando") eu[k] = v;
          return true;
        },
      });
    }

    _naoFoi(e, s) {
      return s.faltou.some((x) => x.rede) ? { rede: true } : this._recusado(e, (s.faltou[0] || {}).porque || NAO_DEU);
    }

    async _mandaNovo(e, l) {
      const s = { faltou: [] };
      const eu = this._comConta(s);
      if (!e.posto) {
        if (!has(l.features, F.CREATE)) return this._recusado(e, "Esta lista não aceita itens novos.");
        const t = { tentou: e.tentou, pedido: e.pedido, guarda: () => this._mudaNaFila(e.id, { tentou: t.tentou, pedido: t.pedido }) };
        if (!(await eu._poe(t, l, e.novo))) return this._naoFoi(e, s);
        this._mudaNaFila(e.id, { posto: true }); // o item já está na lista: a próxima vez manda só o que faltar
      }
      const d = e.dados;
      if (e.regra) await eu._setRule(l.id, { summary: e.nome, ...e.regra });
      if (d.points) await eu._setTaskPoints(l.id, e.nome, d.points);
      if (d.rooms.length) await eu._setTaskRoom(l.id, e.nome, d.rooms);
      if (d.equips.length) await eu._setTaskEquip(l.id, e.nome, d.equips);
      if (d.ext) await eu._setTaskExternal(l.id, e.nome, d.ext);
      if ((d.passos || []).length) await eu._setTaskPassos(l.id, e.nome, d.passos);
      if (d.photos.length) await eu._setTaskPhotos(l.id, e.nome, d.photos);
      if (s.faltou.some((x) => x.rede)) return { rede: true };
      this._saiDaFila(e.id);
      const falta = s.faltou.map((x) => x.oque).filter(Boolean).join(", ");
      return { texto: falta ? `“${clip(e.nome, 28)}” foi adicionado. Faltou salvar ${falta}. ${s.faltou[0].porque}` : `Adicionado em ${clip(l.name, 28)}` };
    }

    async _mandaFeito(e, l) {
      const s = { faltou: [] };
      if (!e.posto) {
        let items;
        try {
          items = ((await this.hass.callWS({ type: "todo/item/list", entity_id: l.id })) || {}).items || [];
        } catch (err) {
          return deRede(err) ? { rede: true } : this._recusado(e, porque(err));
        }
        const i = items.find((x) => keyOf(x) === e.key);
        const pronto = !i || (isDone(i) ? "completed" : "needs_action") === e.status || this._jaVoltou(e, i);
        if (pronto && !(i && e.tentou)) {
          // apagado, ou outra pessoa fez antes: nada a mandar
          this._saiDaFila(e.id);
          this._setItems(l.id, items);
          return {};
        }
        if (!pronto) {
          this._mudaNaFila(e.id, { tentou: true }); // sem a resposta, da outra vez se sabe que foi daqui
          if (!(await this._comConta(s)._call("update_item", { item: e.key, status: e.status }, l.id))) return this._naoFoi(e, s);
        }
        if (!this._naFila(e.id)) return {}; // a pessoa desmarcou no meio
        this._mudaNaFila(e.id, { posto: true });
      }
      return this._mandaPontos(e, l);
    }

    /** Os pontos do que foi concluído sem conexão, como no toque (o _toggle). */
    async _mandaPontos(e, l) {
      const item = { uid: e.uid, summary: e.nome };
      const antes = this._pts;
      await this._loadPoints();
      if (!this._pts) this._pts = antes;
      const pontos = this._pointsOf(l.id, e.nome, e.uid);
      if (e.status !== "completed") {
        if (pontos || this._mirrored(l.id, e.uid)) this._takePoints(l, item);
        this._saiDaFila(e.id);
        return { texto: `Pendente: ${clip(e.nome, 30)}` };
      }
      let texto = `Concluído: ${clip(e.nome, 30)}`;
      if (pontos) {
        try {
          const r = await this.hass.callWS({ type: "resolvia/points/done", entity_id: l.id, uid: e.uid, summary: e.nome, done: true });
          if (r && r.ask) (this._perguntas = this._perguntas || []).push({ l, item, texto });
          else if (r && r.points) texto = `Concluído por ${r.who} · +${r.points}`;
        } catch (err) {
          if (deRede(err)) return { rede: true };
          texto = `${texto}. ${comPorque("Os pontos não foram.", err)}`;
        }
      }
      this._saiDaFila(e.id);
      return { texto };
    }

    /** Um aviso só para tudo o que foi e o que não foi. */
    _filaDiz(foram, recusados) {
      const foi = foram.length > 1 ? `${plural(foram.length, "item enviado", "itens enviados")}` : foram[0] || "";
      const nao = !recusados.length ? "" : recusados.length > 1 ? `Não deu para mandar ${recusados.length} itens. O motivo está no Agora.` : `Não deu para mandar “${clip(recusados[0].nome, 28)}”. ${recusados[0].erro}`;
      const texto = [foi && nao ? `${foi}.` : foi, nao].filter(Boolean).join(" ");
      if (texto) this._showToast(texto);
    }

    /** O «Quem fez?» do que foi concluído sem conexão: um por vez, e nunca por cima de uma janela aberta. */
    _perguntaFila() {
      clearTimeout(this._perguntaT);
      const ps = this._perguntas || [];
      if (ps.length && !this._sheet) {
        const { l, item, texto } = ps.shift();
        this._givePoints(l, item, texto, null);
      }
      if (ps.length) this._perguntaT = setTimeout(() => this._perguntaFila(), 1500);
    }

    // ------------------------------------------------------------ o cartão

    /** Quantos pedem uma ação da pessoa (o número em vermelho do Agora). */
    _filaParados() {
      return this._usaFila() ? this._aFila().filter((e) => e.erro).length : 0;
    }

    /** O Tentar de novo do cartão. */
    _filaDeNovo() {
      this._haptic("light");
      const eu = this._filaDe();
      const listas = new Set(this._aFila().filter((e) => e.erro && e.tipo === "feito").map((e) => e.lista));
      this._mexeNaFila((xs) => xs.map((x) => (x.quem === eu && x.erro ? { ...x, erro: "" } : x)));
      for (const id of listas) this._setItems(id, this._items.get(id) || []); // marcado de novo na tela
      this._filaDepois(0);
    }

    /** O X da linha: o item novo não vai (com o Desfazer); o marcado volta a ser como era. */
    _apagaDaFila(e) {
      if (this._mandandoId === e.id) return;
      this._haptic("light");
      this._saiDaFila(e.id);
      if (e.tipo === "novo") return this._showToast("Item apagado", { label: "Desfazer", run: () => this._poeNaFila(e) });
      if (!e.erro) this._patchItem(e.lista, e.key, { status: e.era });
    }

    /** O que espera a conexão: no Agora e em Tarefas, tudo; na tela de uma lista, o dela. */
    _renderFila(listId = "") {
      const xs = this._usaFila() ? this._aFila().filter((e) => !e.posto && (!listId || e.lista === listId)) : [];
      if (!xs.length) return nothing;
      const parados = xs.filter((e) => e.erro).length;
      const so = parados === xs.length;
      return html`<div class="panel items fila" data-card="fila">
        <div class="mais-head"><span class="mais-ic ${so ? "late" : ""}" aria-hidden="true">${icon(so ? "circle-alert" : "wifi-off")}</span><h2>${so ? "Não deu para mandar" : "Vai quando a conexão voltar"}</h2><small class="mh-count">${xs.length}</small></div>
        ${repeat(xs, (e) => e.id, (e) => this._renderDaFila(e, !listId))}
        ${parados ? html`<div class="btn-row sec-actions"><button class="btn outline sm" @click=${() => this._filaDeNovo()}>${icon("rotate-ccw")}Tentar de novo</button></div>` : nothing}
      </div>`;
    }

    _renderDaFila(e, comLista) {
      const l = this._list(e.lista);
      const novo = e.tipo === "novo";
      const feito = e.status === "completed";
      const due = novo && e.novo.date && this._dueOn() ? dueInfo(e.novo.time ? `${e.novo.date}T${e.novo.time}:00` : e.novo.date) : null;
      const abre = novo ? () => this._abreDaFila(e) : null;
      return html`<div class="item" data-key=${e.id} style=${comLista && l ? colorVars(l.color, this._dark) : ""}>
        <span class="fila-ic" aria-hidden="true">${icon(novo ? "plus" : feito ? "check" : "rotate-ccw")}</span>
        <div class="it-body" @click=${() => abre && abre()}>
          <div class="it-text" ?data-abre=${novo} role=${novo ? "button" : nothing} tabindex=${novo ? "0" : nothing} @keydown=${(ev) => abre && this._tecla(ev, abre)}>${e.nome}</div>
          ${e.erro ? html`<div class="it-why">${icon("circle-alert")}<span>${e.erro}</span></div>` : nothing}
          <div class="chips">
            ${comLista ? html`<span class="tag ${l ? "list" : ""}">${icon((l && l.icon) || "list-checks")}${l ? l.name : e.nomeLista}</span>` : nothing}
            <span class="tag">${icon(novo ? "list-plus" : feito ? "circle-check" : "rotate-ccw")}${novo ? "Novo" : feito ? "Concluído" : "Pendente"}</span>
            ${due ? html`<span class="tag ${due.tone === "late" || due.tone === "today" ? due.tone : ""}">${icon(due.time ? "clock" : "calendar")}${due.text}</span>` : nothing}
          </div>
        </div>
        <button type="button" class="icon-btn" ?disabled=${this._mandandoId === e.id} aria-label=${novo ? `Apagar ${e.nome}` : `Não mandar ${e.nome}`} @click=${() => this._apagaDaFila(e)}>${icon("x")}</button>
      </div>`;
    }
  };
