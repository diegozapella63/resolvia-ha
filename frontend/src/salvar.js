// 2.175.0 (a revisão de 23/12/2026): o adicionar, o salvar, o mover e o apagar dos itens, e as janelas que salvam. Antes, a
// janela fechava no toque e o pedido ia depois: sem conexão, o que a pessoa escreveu se perdia; com o mesmo item aberto em
// dois celulares, o último apagava o que o outro escreveu; o Salvar de um item já apagado fechava como se tivesse dado certo;
// e o Desfazer do Apagar trazia o item sem a repetição, os pontos, o cômodo e os anexos. Agora:
// - a janela espera o sim do servidor, com o botão girando (f.busy); sem dar certo, fica como estava, com o motivo em cima
//   dos botões (f.erro), e outro toque tenta de novo sem pôr em dobro o que já entrou (f.tentou); o item que entrou sem o
//   resto (os pontos, os anexos) vira o Editar dele, e o Salvar manda o que faltou;
// - o Salvar manda só o que a pessoa mudou; o que também mudou em outro aparelho é dito antes de ir por cima (f.aviso);
// - o item apagado em outro aparelho deixa a janela aberta, com o Adicionar de novo (f.sumiu);
// - quem apaga guarda tudo o que o item tinha, e o Desfazer põe de volta.
// Mixed into <resolvia-panel>.
import { html, nothing, unsafeSVG } from "../vendor/lit-all.min.js";
import { ICONS } from "./icons.js";
import { F, has, clip, plural, parseDue, dueInfo, porque, naoSalvou, taskKey, keyOf, isDone, numero, NAO_DEU, SEM_CONEXAO } from "./util.js";
import { stripMark, markOf } from "./points.js";
import { rotulo } from "../../resolvia/rootfs/app/lib/repete.js";
import { juntaPassos, passosOk } from "./passos.js";

const icon = (name, cls = "") =>
  html`<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${unsafeSVG(ICONS[name] || ICONS["list-checks"])}</svg>`;

const igual = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
/** «a, b e c» */
const junta = (xs) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} e ${xs.at(-1)}`);
const dia = (date, time) => (date ? `${date}${time ? ` ${time}` : ""}` : "");
/** Um item que acabou de entrar não tem nada guardado: tudo o que o formulário diz é novo. */
/** O prazo como o Home Assistant o guarda: o dia, ou o dia e a hora. */
const dueDe = ({ date, time }) => (time ? `${date}T${time}:00` : date);
const NOVO = { pointsOrig: 0, roomsOrig: [], equipsOrig: [], extOrig: null, photosOrig: [], passosOrig: [] };
const OUTRA_LISTA = "Escolha uma lista que aceite itens novos.";

export const SalvarMixin = (Base) =>
  class extends Base {
    // ------------------------------------------------------------ a janela que espera o sim

    /** Começa a salvar: o botão tocado (qual) gira, os outros esperam. Devolve a conta deste salvar: o que não foi fica nela. */
    _salvaComeca(qual = "", fora = "") {
      const s = { faltou: [], fora, vez: (this._salvaVez = (this._salvaVez || 0) + 1) };
      this._salvando = s;
      if (qual) this._setForm({ busy: qual, vez: s.vez, erro: "", aviso: "" });
      return s;
    }

    /** A janela deste salvar ainda é a que está aberta (a pessoa não fechou nem abriu outra no meio). */
    _salvaAqui(s) {
      return !!(this._sheet && this._form && this._form.vez === s.vez);
    }

    /** Um erro do próprio app no meio de um salvar: o botão não fica girando para sempre. */
    async _salvaCerto(fn) {
      try {
        return await fn();
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error("ResolvIA:", e);
        if (this._salvando) this._salvaParou(this._salvando, NAO_DEU);
      }
    }

    /** Acabou: null, ou o que faltou («os pontos e os anexos») e o porquê. */
    _salvaFim(s) {
      if (this._salvando === s) this._salvando = null;
      if (!s.faltou.length) return null;
      return { oque: junta([...new Set(s.faltou.map((x) => x.oque).filter(Boolean))]), porque: s.faltou[0].porque };
    }

    /** Não foi: a janela continua aberta, com tudo o que a pessoa escreveu e o motivo. Quem já fechou ouve pelo aviso de baixo. */
    _salvaParou(s, texto = "", mais = {}) {
      const falta = this._salvaFim(s) || { oque: "", porque: "" };
      const motivo = [texto, falta.oque && `Faltou salvar ${falta.oque}.`, falta.porque].filter(Boolean).join(" ") || NAO_DEU;
      this._salvaVolta(s, { ...mais, erro: motivo }, motivo);
    }

    /** O botão para de girar e a janela mostra o que há a dizer (mais: o que muda no formulário). */
    _salvaVolta(s, mais, texto = "") {
      this._salvaFim(s);
      if (this._salvaAqui(s)) {
        this._setForm({ ...mais, busy: "" });
        this._mostraAviso();
      } else this._showToast([s.fora, texto].filter(Boolean).join(" "));
      this._janelaSalvou(false, "", () => {}); // na janela aberta por outro app: ela continua
    }

    /** Antes de mandar, o que falta escolher ou saber (o próximo toque resolve). */
    _salvaDiz(mais) {
      this._setForm({ erro: "", aviso: "", ...mais });
      this._mostraAviso();
    }

    /** O aviso à vista, com os botões (que ele empurra para baixo): quem salvou pelo Enter, no alto da janela, não os via. */
    _mostraAviso() {
      if (!this.updateComplete) return;
      this.updateComplete.then(() => {
        const el = this.renderRoot && this.renderRoot.querySelector(".sheet .salva-aviso");
        if (el) for (const x of [el.nextElementSibling, el]) x.scrollIntoView({ block: "nearest" });
      });
    }

    /** Em cima dos botões da janela: o que não deu certo, ou o que a pessoa precisa saber antes de salvar. */
    _avisoSalvar(f) {
      const texto = f.erro || f.aviso || (f.sumiu ? `${f.sumiu === "lista" ? "A lista desse item não existe mais." : "Esse item foi apagado em outro aparelho."} O que você escreveu está aqui.` : "");
      return texto ? html`<div class="imp-error salva-aviso ${f.erro ? "" : "soft"}" role="alert">${icon("circle-alert")}<span>${texto}</span></div>` : nothing;
    }

    /** O ícone de um botão que salva: girando enquanto o servidor não responde. */
    _icSalva(f, qual, ic) {
      return f.busy === qual ? icon("loader-circle", "ai-spin") : icon(ic);
    }

    // ------------------------------------------------------------ os pedidos

    /**
     * solta: um toque da lista (concluir), que não é do salvar que estiver andando: o que não deu certo é dito na hora. 2.184.0:
     * uma função recebe o erro antes, e o true dela diz que o toque foi guardado (a fila do fila.js), sem aviso.
     */
    async _call(service, data, entityId, solta = false, mais = null) {
      try {
        await this.hass.callService("todo", service, data, { entity_id: entityId }, ...(mais ? [mais] : []));
        return true;
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error("ResolvIA:", service, err);
        if (typeof solta === "function" && solta(err)) return false;
        if (this._salvando && !solta) naoSalvou(this, err);
        else if (!this._inHA()) this._showToast(porque(err)); // dentro do Home Assistant, quem diz é o aviso dele
        return false;
      }
    }

    _dueFields(list, date, time, clearing) {
      const f = list.features;
      if (!date) {
        if (!clearing) return {};
        if (has(f, F.DUE_DATE)) return { due_date: null };
        if (has(f, F.DUE_DATETIME)) return { due_datetime: null };
        return {};
      }
      if (time && has(f, F.DUE_DATETIME)) return { due_datetime: `${date} ${time}:00` };
      if (has(f, F.DUE_DATE)) return { due_date: date };
      if (has(f, F.DUE_DATETIME)) return { due_datetime: `${date} ${time || "09:00"}:00` };
      return {};
    }

    async _addFull(list, { summary, description, date, time }, pedido = "") {
      const data = { item: summary, ...this._dueFields(list, date, time, false) };
      if (description && has(list.features, F.DESCRIPTION)) data.description = description;
      return this._call("add_item", data, list.id, false, pedido ? { pedido } : null);
    }

    /**
     * 2.177.0: o mesmo item ainda está indo (quem fechou a janela no meio do salvar e o pôs de novo): a resposta dele vale
     * para os dois, e ele entra uma vez só.
     */
    async _poe(t, list, novo) {
      const k = JSON.stringify([list.id, novo]);
      const indo = (this._indo = this._indo || new Map());
      if (!indo.has(k)) indo.set(k, this._poeUm(t, list, novo).finally(() => indo.delete(k)));
      return indo.get(k);
    }

    /**
     * Põe um item na lista. t.tentou: as chaves que ela tinha antes da primeira tentativa ({"todo.casa|Comprar gás": [...]}).
     * Sem resposta da outra vez, o item pode ter entrado assim mesmo: a lista é perguntada antes de mandar de novo, e o que já
     * está lá não vai em dobro. 2.184.0: t.pedido, o número de cada um, também para o servidor (lib/uma-vez.js); t.guarda: quem
     * guarda os dois fora da tela (a fila do fila.js), antes de mandar.
     */
    async _poeUm(t, list, novo) {
      const k = `${list.id}|${novo.summary}`;
      const antes = (t.tentou || {})[k];
      if (antes) {
        try {
          const r = await this.hass.callWS({ type: "todo/item/list", entity_id: list.id });
          if (((r && r.items) || []).some((i) => !isDone(i) && i.summary === novo.summary && !antes.includes(keyOf(i)))) return true;
        } catch (e) {
          naoSalvou(this, e);
          return false;
        }
      }
      t.tentou = { ...t.tentou, [k]: antes || (((this._list(list.id) || list).items || []).map(keyOf)) };
      const n = JSON.stringify([list.id, novo]);
      t.pedido = { ...t.pedido, [n]: (t.pedido || {})[n] || numero() };
      if (t.guarda) t.guarda();
      const foi = await this._addFull(list, novo, t.pedido[n]);
      if (foi) {
        delete t.tentou[k];
        delete t.pedido[n];
      }
      return foi;
    }

    /** Os anexos que ainda estão indo para o servidor vão junto (o que não tinha chegado se perdia). False: algum não foi. */
    async _esperaFotos(s) {
      while (this._salvaAqui(s) && this._form.photosBusy > 0 && this.hass.connected !== false) await new Promise((r) => setTimeout(r, 120));
      return !s.faltou.length;
    }

    // ------------------------------------------------------------ o que o app guarda pelo nome do item

    /** Lê de novo os pontos, os cômodos, quem faz, os passos e os anexos: outro aparelho pode ter mudado. */
    async _relerDados() {
      if (this.hass && this.hass.connected === false) return;
      const pts = this._pts;
      await Promise.all([this._loadPoints(), this._loadRooms(), this._loadExternal(), this._loadPassos(), this._loadPhotos()]);
      if (!this._pts) this._pts = pts; // sem resposta: os de antes
    }

    /** O que o app guarda de um item, na forma do formulário (o que é e o que era). */
    _dadosDe(listId, summary) {
      const points = this._rawPoints(listId, summary);
      const rooms = this._roomIdsOf(listId, summary);
      const equips = this._equipIdsOf(listId, summary);
      const ext = this._externalRaw(listId, summary);
      const photos = this._photosOf(listId, summary);
      const passos = this._passosOf(listId, summary);
      return { points, pointsOrig: points, room: rooms[0] || null, rooms, roomsOrig: rooms, equips, equipsOrig: equips, ext, extOrig: ext, photos, photosOrig: photos, passos, passosOrig: passos };
    }

    /** Tudo o que se perde com o item apagado: a repetição e o que o app guarda dele. */
    _oQueTinha(listId, item) {
      const rule = this._ruleFor(listId, item);
      return { ...this._dadosDe(listId, item.summary), regra: rule ? this._ruleSpec(rule) : null };
    }

    /** Grava o que mudou (g: o que é e o que era); de: {list, summary}, onde estava: com outro nome ou em outra lista, tudo vai junto. */
    async _gravaDados(listId, summary, g, de = null) {
      const antes = de && de.list === listId ? de.summary : null; // só o nome mudou: o servidor leva
      const outra = !!de && antes == null;
      const era = outra ? { ...g, extOrig: null, photosOrig: [], passosOrig: [], pointsOrig: 0 } : g;
      if ((era.points || 0) !== (era.pointsOrig || 0) || (antes != null && era.points)) await this._setTaskPoints(listId, summary, era.points || 0, antes);
      await this._saveTaskPlace(listId, summary, g, de);
      await this._saveTaskExternal(listId, summary, era, antes);
      await this._saveTaskPassos(listId, summary, era, antes);
      await this._saveTaskPhotos(listId, summary, era, antes);
    }

    // ------------------------------------------------------------ Novo item

    /**
     * 2.156.0 (o dono, com o Adicionar e abrir outro do GerencIA: "faz para todos os apps"): outro adiciona e deixa a mesma
     * janela aberta, limpa, na mesma lista, no mesmo cômodo e com os mesmos equipamentos (sem fechar: o Voltar continua certo).
     */
    async _saveItem(outro = false) {
      const f = this._form;
      if (!f || f.busy) return; // o segundo toque não manda de novo
      // 2.186.0: a data escrita no nome já é o prazo, e sai do nome (data-no-nome.js)
      const frase = this._fraseDe(f);
      const summary = (frase ? frase.nome : f.summary || "").trim();
      if (!summary) return this._recusar("summary");
      return this._salvaCerto(() => (f.mode === "add" || f.sumiu ? this._adicionaItem(f, summary, outro) : this._salvaItem(f, summary)));
    }

    /**
     * Uma lista que não guarda prazo nem notas (a Alexa, a Lista de compras): o app guarda os dois pelo nome, e dois itens com
     * o mesmo nome dividem o que está escrito. Dito antes, uma vez: true quando é preciso esperar o outro toque (no botão).
     * chave: a do próprio item, no Editar.
     */
    _nomeRepetido(list, summary, f, botao, chave = "") {
      if (!list.appDue && !list.appNotas) return false;
      const k = taskKey(summary);
      const outro = (list.items || []).find((i) => !isDone(i) && taskKey(i.summary) === k && keyOf(i) !== chave);
      const divide = !outro ? [] : [list.appDue && (f.date || outro.due) && "o prazo", list.appNotas && ((f.description || "").trim() || stripMark(outro.description).trim()) && "as observações"].filter(Boolean);
      const sinal = `${list.id}|${k}`;
      if (!divide.length || f.passouNome === sinal) return false;
      this._salvaDiz({ passouNome: sinal, aviso: `Já há “${clip(outro.summary, 40)}” em ${clip(list.name, 28)}, e dois com o mesmo nome dividem ${junta(divide)}. Mude o nome ou toque em ${botao} de novo.` });
      return true;
    }

    async _adicionaItem(f, summary, outro) {
      const target = this._list(f.target);
      if (!target || !has(target.features, F.CREATE)) return this._salvaDiz({ erro: OUTRA_LISTA });
      if (this._nomeRepetido(target, summary, f, f.sumiu ? "Adicionar de novo" : "Adicionar")) return;
      const s = this._salvaComeca(outro ? "outro" : "salvar", `“${clip(summary, 28)}” não foi adicionado.`);
      if (!outro) this._janelaSalva(); // 2.126.0: na janela do CorrerIA, o salvo vem depois (sem o fechou)
      this._haptic("light");
      if (!(await this._esperaFotos(s))) return this._salvaParou(s);
      if (this._salvaAqui(s)) f = this._form;
      const novo = { summary, description: (f.description || "").trim(), date: f.date || null, time: f.time || null };
      const t = { tentou: f.tentou, pedido: f.pedido };
      const iguais = (t.tentou || {})[`${target.id}|${summary}`] || (target.items || []).map(keyOf);
      // 2.184.0 (RE-R03): sem conexão, o item fica guardado no aparelho e vai quando ela voltar (fila.js)
      const foi = !(this._usaFila() && this._semSinal()) && (await this._poe(t, target, novo));
      if (!foi) return this._guardaNovo(s, f, target, novo, t, outro) || this._salvaParou(s, s.faltou.length ? "" : SEM_CONEXAO, t);
      if (f.daFila) this._saiDaFila(f.daFila); // o que esperava a conexão, mudado na janela
      this._ultimaLista(target.id);
      const rep = this._repSpec(f);
      if (rep) await this._setRule(target.id, { summary, ...rep });
      await this._gravaDados(target.id, summary, { ...f, ...NOVO });
      if (s.faltou.length) {
        // o item já está na lista, sem o resto: a janela passa a ser a dele, e o Salvar manda só o que faltou
        s.fora = "";
        const de = { ...novo, iguais };
        return this._salvaParou(s, `“${clip(summary, 28)}” foi adicionado.`, { ...NOVO, mode: "edit", sumiu: "", listId: target.id, target: target.id, key: "", de, repeatOrig: "null", hadNotes: !!novo.description, tentou: null, pedido: null, daFila: "", passou: "*" });
      }
      this._salvaFim(s);
      const aqui = this._salvaAqui(s);
      if (aqui && outro) this._abreOutro(() => this._openAdd(target.id, { room: f.room || null, rooms: this._pickedRooms(f), equips: f.equips || [] }));
      else if (aqui) this._closeSheet();
      if (outro) this._janelaAdicionou(summary); // 2.157.0: na janela do CorrerIA, o adicionado (a janela fica)
      else if (this._janelaSalvou(true, summary, () => {})) return;
      if (aqui && outro) this._showToast("Adicionado. Pode adicionar o próximo.");
      else if (!aqui || this._view().id !== target.id) this._showToast(`Adicionado em ${clip(target.name, 28)}`);
    }

    /** Adicionar e abrir outro: a mesma janela, limpa e no alto. */
    _abreOutro(abre) {
      abre();
      const sh = this.renderRoot && this.renderRoot.querySelector(".sheet");
      if (sh) sh.scrollTop = 0;
    }

    // ------------------------------------------------------------ Editar item

    /** O item da janela: pela chave. Apagado e posto de volta em outro aparelho (o Desfazer), a chave é outra: pelo nome. */
    _oItem(f, list) {
      const items = (list && list.items) || [];
      const de = f.de;
      return items.find((i) => keyOf(i) === f.key) || (de && items.find((i) => !isDone(i) && i.summary === de.summary && !(de.iguais || []).includes(keyOf(i)))) || null;
    }

    /**
     * Campo por campo: o que a pessoa mudou (mudei), o que também mudou em outro aparelho (outro: agora está diferente dos
     * dois) e o que fica: o da pessoa, onde ela mudou; o de agora, no resto.
     */
    _mudancas(f, list, item, summary) {
      const de = f.de || {};
      const onde = f.dadosEm || item.summary; // onde está o que o app guarda pelo nome
      const due = parseDue(item.due);
      const rule = this._ruleFor(list.id, item);
      const agora = this._dadosDe(list.id, onde);
      const campo = (oque, antes, meu, atual, diz) => {
        const mudei = !igual(meu, antes);
        return { oque, mudei, outro: mudei && !igual(atual, antes) && !igual(atual, meu), fica: mudei ? meu : atual, agora: atual, diz };
      };
      const nomes = (ids, de) => ids.map(de).filter(Boolean).join(", ");
      const meuLugar = { rooms: this._formRooms(f), equips: this._equipsOn() ? f.equips || [] : [] };
      const lugar = { rooms: agora.rooms, equips: agora.equips };
      const porEquip = !igual(lugar.equips, f.equipsOrig || []);
      const notas = stripMark(item.description).trim();
      // os anexos de cada lado se somam: o que chegou depois fica, o que saiu lá não volta
      const eram = f.photosOrig || [];
      const meus = f.photos || [];
      const photos = [...meus.filter((x) => !eram.includes(x) || agora.photos.includes(x)), ...agora.photos.filter((x) => !eram.includes(x) && !meus.includes(x))];
      return {
        nome: campo("Item", de.summary, summary, item.summary, `“${clip(item.summary || "", 60)}”`),
        notas: campo("Observações", (de.description || "").trim(), (f.description || "").trim(), notas, notas ? `“${clip(notas, 120)}”` : "nenhuma"),
        prazo: campo("Prazo", dia(de.date, de.time), dia(f.date, f.time), due ? dia(due.date, due.time) : "", due ? dueInfo(item.due).text : "sem prazo"),
        repetir: campo("Repete", f.repeatOrig || "null", this._repKey(f), rule ? this._repKey(this._repForm(rule)) : "null", rule ? rotulo(rule) : "não"),
        pontos: campo("Pontos", f.pointsOrig || 0, f.points || 0, agora.points, String(agora.points || "nenhum")),
        lugar: campo(porEquip ? "Equipamento" : "Cômodo", { rooms: f.roomsOrig || [], equips: f.equipsOrig || [] }, meuLugar, lugar, (porEquip ? nomes(lugar.equips, (id) => (this._equipOf(id) || {}).nome) : nomes(lugar.rooms, (id) => this._roomName(id))) || "nenhum"),
        quem: campo("Quem faz", f.extOrig, f.ext, agora.ext, agora.ext ? (agora.ext === true ? "Serviço externo" : agora.ext) : "Nós mesmos"),
        anexos: { mudei: !igual(meus, eram), outro: false, fica: photos, agora: agora.photos },
        // 2.188.0: passo por passo, com o que outro aparelho riscou, pôs ou tirou enquanto a janela estava aberta
        passos: { mudei: !igual(passosOk(f.passos), passosOk(f.passosOrig)), outro: false, fica: juntaPassos(passosOk(f.passosOrig), passosOk(f.passos), agora.passos), agora: agora.passos },
      };
    }

    async _salvaItem(f, summary) {
      const s = this._salvaComeca("salvar", `“${clip(summary, 28)}” não foi salvo.`);
      this._janelaSalva(); // 2.140.0: na janela do InventarIA, o salvo vem depois de gravar (sem o fechou)
      if (!(await this._esperaFotos(s))) return this._salvaParou(s);
      if (this._salvaAqui(s)) f = this._form;
      let list = this._list(f.listId);
      let item = this._oItem(f, list);
      if (!item) return this._sumiu(s, f, list);
      let m = this._mudancas(f, list, item, summary);
      const target = this._list(f.target) || list;
      const sai = target.id !== list.id;
      const divide = sai || m.nome.mudei || m.prazo.mudei || m.notas.mudei;
      if (divide && this._nomeRepetido(target, m.nome.fica, f, sai ? "Mover" : "Salvar", sai ? "" : keyOf(item))) return this._salvaVolta(s, {});
      if (sai || m.nome.mudei || m.pontos.mudei || m.lugar.mudei || m.quem.mudei || m.anexos.mudei || m.passos.mudei) {
        await this._relerDados();
        list = this._list(f.listId) || list;
        item = this._oItem(f, list);
        if (!item) return this._sumiu(s, f, list);
        m = this._mudancas(f, list, item, summary);
      }
      // o mesmo campo mudou dos dois lados: dito uma vez, antes de gravar por cima
      const dois = Object.values(m).filter((x) => x.outro);
      const sinal = JSON.stringify(dois.map((x) => [x.oque, x.agora]));
      if (dois.length && f.passou !== sinal && f.passou !== "*") {
        const texto = `Também mudou em outro aparelho. ${dois.map((x) => `${x.oque}: ${x.diz}`).join("; ")}. Para ficar com o seu, salve de novo.`;
        return this._salvaVolta(s, { passou: sinal, erro: "", aviso: texto }, texto);
      }
      const nome = m.nome.fica;
      const onde = f.dadosEm || item.summary;
      const g = {
        points: m.pontos.fica, pointsOrig: m.pontos.agora,
        room: m.lugar.fica.rooms[0] || null, rooms: m.lugar.fica.rooms, roomsOrig: m.lugar.agora.rooms,
        equips: m.lugar.fica.equips, equipsOrig: m.lugar.agora.equips,
        ext: m.quem.fica, extOrig: m.quem.agora, photos: m.anexos.fica, photosOrig: m.anexos.agora,
        passos: m.passos.fica, passosOrig: m.passos.agora,
      };
      const rule = this._ruleFor(list.id, item);
      const regra = m.repetir.mudei ? this._repSpec(f) : rule ? this._ruleSpec(rule) : null;
      if (sai) {
        const due = m.prazo.mudei ? f : parseDue(item.due) || {};
        const t = { tentou: f.tentou, movidos: f.movidos };
        const foi = await this._leva(list, item, target, { summary: nome, description: m.notas.fica, date: due.date || null, time: due.time || null, regra, dados: g, onde }, t);
        // o que o app guarda dele não foi inteiro: não sai daqui, e o Mover de novo completa
        if (!foi || s.faltou.length || !(await this._tiraDaLista(list, [item], true))) return this._salvaParou(s, foi ? `O item já está em ${clip(target.name, 28)}, mas não saiu daqui.` : "", { ...t, passou: "*" });
      } else {
        const data = { item: keyOf(item) };
        if (nome !== item.summary) data.rename = nome;
        if (has(list.features, F.DESCRIPTION) && m.notas.mudei) {
          // keep the CronologIA marker on its tasks
          const mark = markOf(item.description);
          data.description = mark ? `${m.notas.fica}${m.notas.fica ? " " : ""}${mark}` : m.notas.fica || null;
        }
        if (m.prazo.mudei) Object.assign(data, this._dueFields(list, f.date, f.time, true));
        if (Object.keys(data).length > 1) {
          if (!(await this._call("update_item", data, list.id))) {
            // recusado: o item pode ter saído da lista sem a tela saber ainda
            const saiu = !s.faltou.some((x) => x.rede) && (await this._saiuDaLista(f, list));
            return saiu ? this._sumiu(s, f, list) : this._salvaParou(s);
          }
          if (data.rename) this._patchItem(list.id, keyOf(item), { summary: nome });
        }
        await this._gravaDados(list.id, nome, g, onde !== nome ? { list: list.id, summary: onde } : null);
        if (m.repetir.mudei) await this._setRule(list.id, { uid: item.uid, summary: nome, ...(regra || { days: null }) });
        // o nome, as notas e o prazo já foram: outro Salvar manda só o resto
        if (s.faltou.length) return this._salvaParou(s, "", { key: item.uid || nome, dadosEm: onde, passou: "*", de: { ...f.de, summary, description: (f.description || "").trim(), date: f.date, time: f.time } });
      }
      this._salvaFim(s);
      const aqui = this._salvaAqui(s);
      if (aqui) this._closeSheet();
      if (this._janelaSalvou(true, nome, () => {})) return;
      if (sai) this._showToast(`Movido para ${clip(target.name, 28)}`);
      else if (m.repetir.mudei && regra) this._showToast(`Repete ${rotulo(regra)}${regra.tipo ? "" : " depois de concluir"}`);
      else if (!aqui) this._showToast(`Salvo: ${clip(nome, 28)}`);
    }

    async _saiuDaLista(f, list) {
      try {
        const r = await this.hass.callWS({ type: "todo/item/list", entity_id: list.id });
        return !!(r && r.items) && !this._oItem(f, r);
      } catch (e) {
        return false;
      }
    }

    /** O item saiu da lista em outro aparelho: a janela fica, com tudo o que foi escrito, e o botão passa a ser Adicionar de novo. */
    _sumiu(s, f, list) {
      // a lista que não respondeu (ou que ainda não mostra o que acabou de entrar) não é um item apagado
      if (!f.key || (list && (list.unavailable || !list.items))) return this._salvaParou(s, "Essa lista não respondeu. Espere um pouco e tente de novo.");
      this._salvaVolta(s, { ...NOVO, photosAt: null, sumiu: list ? "item" : "lista", target: this._listaPraNovo(f.target) || f.target }, list ? "Esse item foi apagado em outro aparelho." : "A lista desse item não existe mais.");
    }

    // ------------------------------------------------------------ mover e apagar

    /**
     * Um item para outra lista (n: como ele fica lá), com a repetição e tudo o que o app guarda dele. Daqui quem tira é o
     * _tiraDaLista, depois. t ({tentou, movidos}): o que já foi, para o outro toque não pôr em dobro.
     */
    async _leva(list, item, target, n, t = {}) {
      const eu = `${list.id}|${keyOf(item)}|${target.id}|${n.summary}`;
      const la = ((this._list(target.id) || target).items || []).some((i) => !isDone(i) && i.summary === n.summary);
      if (!la || !(t.movidos || []).includes(eu)) {
        if (!(await this._poe(t, target, n))) return false;
        t.movidos = [...(t.movidos || []), eu];
      }
      if (n.regra) await this._setRule(target.id, { summary: n.summary, ...n.regra });
      await this._gravaDados(target.id, n.summary, n.dados, { list: list.id, summary: n.onde || item.summary });
      return true;
    }

    /** One item to another list as it is, with its repetition and all the app keeps of it. newDue: the deadline chosen in
     *  Alterar ({date, time}; date null = Sem prazo), or null to keep it. It is removed from here by the caller. */
    async _moveItem(list, item, target, newDue = null, t = {}) {
      const due = (newDue ? (newDue.date ? newDue : null) : parseDue(item.due)) || {};
      const { regra, ...dados } = this._oQueTinha(list.id, item);
      return this._leva(list, item, target, { summary: item.summary || "", description: stripMark(item.description), date: due.date || null, time: due.time || null, regra, dados }, t);
    }

    /** Tira os itens da lista (num pedido só), com a repetição de cada um (a de um concluído ficava, e o apagado voltava).
     *  fica (2.183.0): já estão em outra lista, e não vão para os Apagados. */
    async _tiraDaLista(list, itens, fica = false) {
      const regras = itens.map((i) => this._ruleFor(list.id, i)).filter(Boolean);
      if (!(await this._call("remove_item", { item: itens.map(keyOf) }, list.id, false, fica ? { fica } : null))) return false;
      for (const r of regras) await this._setRule(list.id, { uid: r.uid, summary: r.match || r.summary, days: null });
      return true;
    }

    /** Mover: every selected item to the list chosen, then out of this one (in one go). */
    async _moveSelected(targetId) {
      const list = this._list(this._sel.listId);
      const target = this._list(targetId);
      if (!list || !target) return;
      const items = this._bulkRows().map((r) => r.i); // sem as que vêm do CronologIA, como no Apagar e no Alterar
      this._closeSheet();
      this._endSelect();
      const s = this._salvaComeca();
      await this._relerDados();
      const t = this._movendo || {}; // o que já foi da outra vez e não saiu daqui
      const foram = [];
      for (const it of items) {
        const antes = s.faltou.length;
        if ((await this._moveItem(list, it, target, null, t)) && s.faltou.length === antes) foram.push(it);
        else if (s.faltou.some((x) => x.rede)) break; // sem conexão: os outros também não vão
      }
      const n = foram.length;
      const saiu = !n || (await this._tiraDaLista(list, foram, true));
      this._movendo = saiu && n === items.length ? null : t;
      const falta = this._salvaFim(s) || { porque: "" };
      this._haptic("light");
      const lugar = clip(target.name, 28);
      if (!saiu) this._showToast(`${n === 1 ? "O item já está" : "Os itens já estão"} em ${lugar}, mas não ${n === 1 ? "saiu" : "saíram"} daqui. ${falta.porque}`);
      else if (n < items.length) this._showToast(`${n ? `Movidos ${n} de ${items.length} para ${lugar}. ` : ""}${falta.porque || NAO_DEU}`);
      else this._showToast(`${n} ${n === 1 ? "item movido" : "itens movidos"} para ${lugar}`);
    }

    async _deleteItem() {
      const f = this._form;
      if (f.busy) return;
      const list = this._list(f.listId);
      const item = this._oItem(f, list);
      if (list && item) this._janelaSalva(); // 2.140.0: na janela do InventarIA, o salvo depois de apagar
      this._closeSheet();
      if (!list || !item) return;
      this._haptic("warning");
      const [tinha] = await this._apaga(list, [item]);
      if (!tinha) return this._janelaSalvou(false, "", () => this._openEdit(list, item));
      if (this._janelaSalvou(true, item.summary)) return;
      // Desfazer adds it again: only where the list takes new items
      this._showToast("Item apagado", has(list.features, F.CREATE) ? this._desfazer([{ l: list, item, tinha }]) : null);
    }

    /** Some da tela já e sai da lista; sem dar certo, volta. Devolve o que cada um tinha, para o Desfazer ([] quando não foi). */
    async _apaga(list, itens) {
      const keys = new Set(itens.map(keyOf));
      this._setItems(list.id, (list.items || []).filter((i) => !keys.has(keyOf(i))));
      await this._relerDados();
      const tinham = itens.map((i) => this._oQueTinha(list.id, i));
      if (await this._tiraDaLista(list, itens)) return tinham;
      this._setItems(list.id, list.items);
      return [];
    }

    /** Each list once, the repetition of each goes too; the Desfazer adds them again with all they had. */
    async _apagarSel(rows) {
      this._closeSheet();
      if (this._bsel) this._endBulk();
      else this._endSelect();
      this._haptic("warning");
      const porLista = new Map();
      for (const { l, i } of rows) {
        const g = porLista.get(l.id) || { l, itens: [] };
        g.itens.push(i);
        porLista.set(l.id, g);
      }
      const feitos = [];
      for (const { l, itens } of porLista.values()) {
        const tinham = await this._apaga(l, itens);
        tinham.forEach((tinha, k) => feitos.push({ l, item: itens[k], tinha }));
      }
      if (!feitos.length) return;
      const voltam = feitos.filter(({ l }) => has(l.features, F.CREATE));
      this._showToast(feitos.length === rows.length ? plural(feitos.length, "item apagado", "itens apagados") : `Apagados ${feitos.length} de ${rows.length}`, voltam.length ? this._desfazer(voltam) : null);
    }

    /** O Desfazer do Apagar: cada item volta com a repetição, os pontos, o cômodo, o equipamento, quem faz e os anexos. */
    _desfazer(quais) {
      return {
        label: "Desfazer",
        run: async () => {
          const s = this._salvaComeca();
          const ficaram = [];
          for (const x of quais) if (ficaram.length || !(await this._devolve(x))) ficaram.push(x);
          const falta = this._salvaFim(s);
          if (!falta) return;
          if (!ficaram.length) return this._showToast(`${quais.length === 1 ? `“${clip(quais[0].item.summary, 28)}” voltou` : "Os itens voltaram"}, mas faltou salvar ${falta.oque}.`);
          const n = quais.length - ficaram.length;
          // o que não voltou, no mesmo botão
          this._showToast(`${n ? `Voltaram ${n} de ${quais.length}. ` : ""}${falta.porque}`, this._desfazer(ficaram));
        },
      };
    }

    async _devolve(x) {
      const { l, item, tinha } = x;
      const list = this._list(l.id) || l;
      const due = parseDue(item.due) || {};
      if (!(await this._poe(x, list, { summary: item.summary, description: item.description, date: due.date || null, time: due.time || null }))) return false;
      if (tinha.regra) await this._setRule(list.id, { summary: item.summary, ...tinha.regra });
      await this._gravaDados(list.id, item.summary, { ...tinha, ...NOVO });
      // o concluído volta concluído (com outro do mesmo nome na lista, não: o Home Assistant marcaria o errado)
      if (isDone(item) && has(list.features, F.UPDATE) && !(l.items || []).some((i) => i !== item && i.summary === item.summary))
        await this.hass.callService("todo", "update_item", { item: item.summary, status: "completed" }, { entity_id: list.id }).catch(() => {});
      return true;
    }

    // ------------------------------------------------------------ 2.183.0: Agora › Atrasados › Adiar

    /** O prazo é daqui e a lista deixa mudar (o das tarefas da CronologIA muda lá). */
    _podeAdiar(l, item) {
      return this._dueOn() && has(l.features, F.UPDATE) && (has(l.features, F.DUE_DATE) || has(l.features, F.DUE_DATETIME)) && !this._mirrored(l.id, item.uid);
    }

    _openAdiar(l, item) {
      this._openSheet("adiar", { listId: l.id, key: keyOf(item), nome: item.summary, date: null, cal: null });
    }

    /** Só o prazo muda, na hora; o horário do item continua. */
    async _adia(date) {
      const { listId, key } = this._form;
      const list = this._list(listId);
      const item = ((list && list.items) || []).find((i) => keyOf(i) === key);
      this._closeSheet();
      if (!item) return this._showToast("Esse item não está mais na lista.");
      const era = parseDue(item.due) || {};
      const novo = { date, time: era.time || null };
      this._haptic("light");
      if (!(await this._poePrazo(list, key, novo, item.due))) return;
      const diz = dueInfo(dueDe(novo)).text;
      this._showToast(`Adiado para ${diz.charAt(0).toLowerCase()}${diz.slice(1)}`, { label: "Desfazer", run: () => this._poePrazo(list, key, era, dueDe(novo)) });
    }

    /** Já na tela; sem dar certo, volta o de antes. */
    async _poePrazo(list, key, quando, antes) {
      this._patchItem(list.id, key, { due: dueDe(quando) });
      const foi = await this._call("update_item", { item: key, ...this._dueFields(list, quando.date, quando.time, true) }, list.id, true);
      if (!foi) this._patchItem(list.id, key, { due: antes });
      return foi;
    }

    // ------------------------------------------------------------ Revisar itens, Alterar N itens, Nova lista e Personalizar

    /** 2.157.3 (o dono: "Já falei 200x que vale pra tudo"): o outro também no que a IA leu: adiciona e volta para as opções,
     *  limpo, na mesma lista (pelo Voltar da entrada do passo, como a seta); a janela não fecha. */
    async _importAdd(outro = false) {
      if (this._form.busy) return;
      return this._salvaCerto(() => this._adicionaItens(outro && !this._parentSheet));
    }

    async _adicionaItens(outro) {
      this._setForm({ items: this._form.items.map((i, k) => ({ ...i, k })) }); // para achar cada um depois
      const f = this._form;
      const items = f.items.filter((i) => i.on && i.text.trim()).map((i) => ({ ...i, nome: i.text.trim(), dest: this._importListOf(i) }));
      const target = this._list(f.target);
      if (!items.length) return;
      if (!target || items.some((i) => !this._list(i.dest))) return this._salvaDiz({ erro: OUTRA_LISTA });
      const s = this._salvaComeca(outro ? "outro" : "salvar", "Os itens não foram adicionados.");
      if (!outro) this._janelaSalva();
      this._ultimaLista(target.id);
      const t = { tentou: f.tentou };
      const foram = new Set();
      const used = new Set();
      for (const it of items) {
        if (!(await this._poe(t, this._list(it.dest), { summary: it.nome }))) break;
        foram.add(it.k);
        used.add(it.dest);
        if (it.room && this._roomsOn()) await this._setTaskRoom(it.dest, it.nome, it.room === "*" ? this._houseRooms().map((c) => c.id) : it.room);
        if (it.equip && this._equipsOn()) await this._setTaskEquip(it.dest, it.nome, it.equip);
      }
      const n = foram.size;
      if (n < items.length) {
        // os que já foram saem da revisão; os outros ficam, com o que a pessoa escreveu
        const items2 = ((this._salvaAqui(s) && this._form.items) || f.items).filter((i) => !foram.has(i.k));
        return this._salvaParou(s, n ? `${n} de ${items.length} já ${n === 1 ? "foi adicionado" : "foram adicionados"}.` : "", { ...t, items: items2, step: "review" });
      }
      const falta = this._salvaFim(s);
      this._haptic("success");
      this._releaseImages();
      const aqui = this._salvaAqui(s);
      if (aqui && outro) {
        this._importToken = 0;
        this._abreOutro(() => this._setForm({ step: "pick", rec: "off", text: "", images: [], items: [], provider: null, error: null, note: null, tentou: null, busy: "" }));
        if (this._passo && history.state && history.state.rvStep) history.go(history.state.rvOver ? -2 : -1);
      } else if (aqui) this._closeSheet();
      const nome = n === 1 ? items[0].nome : plural(n, "item", "itens");
      if (outro) this._janelaAdicionou(nome);
      else if (this._janelaSalvou(true, nome, () => {})) return;
      const one = used.size === 1 ? this._list([...used][0]) : null;
      if (falta) this._showToast(`${plural(n, "item adicionado", "itens adicionados")}, mas faltou salvar ${falta.oque}. Abra o item e salve de novo.`);
      else if (aqui && outro) this._showToast("Adicionado. Pode adicionar o próximo.");
      else this._showToast(`${plural(n, "item adicionado", "itens adicionados")} ${one ? `em ${clip(one.name, 24)}` : `em ${used.size} listas`}`);
    }

    /**
     * Aplicar: what was chosen goes to every selected item, with the same functions as the item sheet. What a list
     * can't take is left as it was: no deadline on a list without dates, no move out of a list that doesn't delete,
     * and, with equipment, the room stays the equipment's (as in the item sheet, where it is locked).
     */
    async _applyBulk() {
      if (this._form.busy) return;
      return this._salvaCerto(() => this._alteraItens(this._form));
    }

    async _alteraItens(f) {
      const rows = this._bulkRows();
      const daLista = !this._bsel && !!this._sel;
      const fecha = () => {
        this._closeSheet();
        if (daLista) this._endSelect();
        else this._endBulk();
      };
      if (!rows.length) return fecha();
      const s = this._salvaComeca("salvar", "Os itens não foram alterados.");
      const pts = f.setPts && this._ptsActive() ? Math.max(0, Math.min(1000, f.pts || 0)) : null;
      const target = f.target ? this._list(f.target) : null;
      const due = f.setDue && this._dueOn() ? { date: f.date || null, time: f.date ? f.time || null : null } : null;
      const eqOn = this._equipsOn();
      const equips = eqOn && f.setEquips ? f.equips || [] : null;
      const rooms = this._roomsOn() ? (equips && equips.length ? this._roomsOfEquips(equips) : f.setRooms ? f.rooms || [] : null) : null;
      const moved = new Map();
      const t = { tentou: f.tentou, movidos: f.movidos };
      const n = rows.length;
      let whole = 0;
      this._haptic("light");
      if (target) await this._relerDados();
      for (const { l, i } of rows) {
        const summary = i.summary || "";
        const antes = s.faltou.length;
        let skip = false;
        if (equips) await this._setTaskEquip(l.id, summary, equips);
        if (rooms) {
          const own = equips ? [] : this._equipIdsOf(l.id, summary);
          const theirs = this._roomsOfEquips(own);
          if (own.length && theirs.join("|") !== [...rooms].join("|")) skip = true;
          else await this._setTaskRoom(l.id, summary, rooms);
        }
        if (f.setExt && this._extOn()) await this._setTaskExternal(l.id, summary, f.ext || null);
        const canDue = has(l.features, F.DUE_DATE) || has(l.features, F.DUE_DATETIME);
        if (due && !canDue) skip = true;
        if (target && target.id !== l.id) {
          if (has(l.features, F.DELETE) && (await this._moveItem(l, i, target, due && canDue ? due : null, t)) && s.faltou.length === antes) {
            if (pts != null) await this._setTaskPoints(target.id, summary, pts);
            if (!moved.has(l.id)) moved.set(l.id, { l, itens: [] });
            moved.get(l.id).itens.push(i);
          } else skip = true;
        } else {
          if (pts != null && pts !== this._rawPoints(l.id, summary)) await this._setTaskPoints(l.id, summary, pts);
          if (due && canDue && has(l.features, F.UPDATE)) {
            const before = parseDue(i.due);
            const fields = dia(before && before.date, before && before.time) !== dia(due.date, due.time) ? this._dueFields(l, due.date, due.time, true) : {};
            if (Object.keys(fields).length) await this._call("update_item", { item: keyOf(i), ...fields }, l.id);
          }
        }
        if (s.faltou.length > antes) {
          skip = true;
          if (s.faltou.some((x) => x.rede)) break; // sem conexão: os outros também não vão
        }
        if (!skip) whole++;
      }
      for (const { l, itens } of moved.values()) if (!(await this._tiraDaLista(l, itens, true))) whole -= itens.length;
      // sem conexão no meio: a janela fica com as escolhas, e o Aplicar de novo completa
      if (s.faltou.some((x) => x.rede)) return this._salvaParou(s, whole > 0 ? `${whole} de ${n} já ${whole === 1 ? "foi alterado" : "foram alterados"}.` : "", t);
      this._salvaFim(s);
      if (this._salvaAqui(s)) fecha();
      this._showToast(whole === n ? `${n} ${n === 1 ? "item alterado" : "itens alterados"}` : `${whole} de ${n} itens alterados: o resto não aceita a mudança`);
    }

    async _saveNovaLista(outro = false) {
      const f = this._form;
      if (f.busy) return;
      const name = (f.name || "").trim();
      if (!name) return this._recusar("name");
      return this._salvaCerto(() => this._criaLista(f, name, outro));
    }

    async _criaLista(f, name, outro) {
      const s = this._salvaComeca(outro ? "outro" : "salvar", `A lista “${clip(name, 28)}” não foi criada.`);
      if (!outro) this._janelaSalva(); // na janela do CorrerIA, o salvo vem depois (sem o fechou)
      // sem resposta da outra vez, a lista pode ter sido criada assim mesmo
      const t = f.tentou && f.tentou.name === name ? f.tentou : { name, antes: this._L.map((l) => l.id) };
      const criada = t === f.tentou && this._L.some((l) => l.origName === name && !t.antes.includes(l.id));
      try {
        if (!criada) await this.hass.callWS({ type: "resolvia/lists/create", name, color: f.color || null });
      } catch (e) {
        naoSalvou(this, e);
        return this._salvaParou(s, "", { tentou: t });
      }
      await this._loadPrefs(); // a cor da lista nova, que o servidor guardou
      this._salvaFim(s);
      const aqui = this._salvaAqui(s);
      if (outro) {
        // 2.157.0 (o dono: "Cadê os adicionar e abrir outra? Tem um monte de lugar faltando"): a janela fica, limpa, com a cor
        // que menos listas usam
        if (aqui) this._abreOutro(() => this._openSheet("lista", { name: "", color: this._corMenosUsada() }));
        this._janelaAdicionou(name);
        this._showToast(aqui ? "Adicionado. Pode adicionar o próximo." : `Lista criada: ${clip(name, 28)}`);
        return;
      }
      if (aqui) this._closeSheet();
      if (this._janelaSalvou(true, name, () => {})) return; // na janela do CorrerIA: o salvo com o nome
      this._showToast(`Lista criada: ${clip(name, 28)}`);
    }

    async _saveCustomize() {
      if (this._form.busy) return;
      return this._salvaCerto(() => this._personaliza(this._form));
    }

    async _personaliza(f) {
      const l = this._list(f.listId);
      const s = this._salvaComeca("salvar", "A personalização não foi salva.");
      const foi = await this._saveListPrefs(f.listId, {
        name: (f.name || "").trim() || null,
        color: f.color || null,
        icon: f.icon || null,
        hidden: f.hidden ? true : null,
        dates_info: l && l.canDue && !f.deadlines ? true : null,
        // De quem é off: what was chosen before is kept as it was
        ...(this._ownersOn() ? { owner: (f.owner || "").trim() || null } : {}),
      });
      if (!foi) return this._salvaParou(s);
      this._salvaFim(s);
      if (this._salvaAqui(s)) this._closeSheet();
    }
  };
