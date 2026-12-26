// 2.159.0 (o dono: «gráficos que realmente importam, que tragam coisas boas ou ruins»): o que os gráficos de tendência
// leem. O Home Assistant não guarda quando um item foi concluído nem por quem, e as listas só dizem o agora; o app anota,
// pelo mesmo todo/item/subscribe que já acompanha (nada de perguntar ao Home Assistant de tempos em tempos):
// - historico_dias.json: o retrato de cada dia, por lista {p pendentes, a atrasadas, h para hoje, c criadas, f concluídas}
//   e por pessoa {p, a (pelo De quem é), f (quem concluiu)}; 400 dias.
// - historico_itens.json: o que o app já viu em cada lista (vistos: uid -> 1 concluída, 0 pendente ou o prazo da
//   pendente) e cada conclusão (feitas: {em, l, u, q? quem, r? a repetição, n? o nome dela, ok? no prazo}); 400 dias.
// A criada em de cada pendente fica no idades.json (lib/ages.js). Os dois arquivos com permissão 600, gravados de uma vez
// (tmp e rename), 3 s depois da última mudança; um que não abre vai para o lado (.ilegivel-<data>) e começa outro.
// 2.176.0: os dias e as conclusões vão no Exportar e no backup (copia), saem no Começar do zero (zerar) e voltam no Importar
// e no Restaurar (restaurar).
import fs from "node:fs";
import path from "node:path";

export const DIA = 86400000;
export const GUARDA_DIAS = 400;
const DESFEITA_MS = 30 * 60000; // concluída e reaberta antes disso: foi engano (o Desfazer), a conclusão sai
const QUEM_MS = 2 * 60000; // quem fez, dito antes de a conclusão chegar, vale por 2 minutos
const PESSOA_MS = 20000; // quem mexeu na lista (o contexto do Home Assistant) vale para a conclusão desses 20 s
const TROCA_MS = 2 * DIA; // o Foi Beto e os pontos de depois acham a conclusão desses 2 dias
const pad = (n) => String(n).padStart(2, "0");
/** O dia local de um instante: "2026-12-13". */
export const ymd = (ms) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
const stamp = (d = new Date()) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
const corta = (s, n) => String(s || "").trim().slice(0, n);
const obj = (x) => x && typeof x === "object" && !Array.isArray(x);
const DIA_RE = /^\d{4}-\d{2}-\d{2}$/;
const TODO_RE = /^todo\.[a-z0-9_]+$/;
const num = (x) => (Number.isFinite(x) && x >= 0 ? Math.round(x) : 0);
/** {id: n} só com os ids que valem (os do InventarIA) e os números maiores que zero, até 300. */
const ids = (m) => Object.fromEntries(Object.entries(m).filter(([k, n]) => /^[A-Za-z0-9_-]{1,64}$/.test(k) && num(n) > 0).slice(0, 300).map(([k, n]) => [k, num(n)]));

/** O mapa de um dia com as listas trocadas (novo: id → id): duas que viram a mesma se juntam, e a do próprio id manda. */
function porLista(m, novo, junta) {
  const out = {};
  for (const [id, v] of Object.entries(m)) {
    const k = novo(id);
    out[k] = !out[k] ? v : k === id ? junta(out[k], v) : junta(v, out[k]);
  }
  return out;
}
/** Duas listas numa, no mesmo dia: os contadores (c, f) somam, e o retrato é o da segunda. */
const somaListas = (a, b) => ({ ...a, ...b, ...(a.c || b.c ? { c: (a.c || 0) + (b.c || 0) } : {}), ...(a.f || b.f ? { f: (a.f || 0) + (b.f || 0) } : {}) });

/** Um dia de uma cópia (um arquivo que veio de fora), conferido: só as listas, as pessoas e os números. */
function diaDaCopia(v, para) {
  const so = (x, campos) => Object.fromEntries(campos.filter((k) => Number.isFinite(x[k])).map((k) => [k, num(x[k])]));
  const l = Object.entries(obj(v.l) ? v.l : {})
    .filter(([id, x]) => TODO_RE.test(id) && obj(x))
    .map(([id, x]) => [id, { ...so(x, ["p", "a", "h", "c", "f"]), ...(obj(x.rc) ? { rc: ids(x.rc) } : {}), ...(obj(x.ec) ? { ec: ids(x.ec) } : {}) }]);
  const q = Object.entries(obj(v.q) ? v.q : {}).filter(([nome, x]) => corta(nome, 40) && obj(x)).map(([nome, x]) => [corta(nome, 40), so(x, ["p", "a", "f"])]);
  return { l: porLista(Object.fromEntries(l), para, somaListas), q: Object.fromEntries(q) };
}
/** Uma conclusão de uma cópia, conferida. */
const feitaDaCopia = (e, para) => ({
  em: e.em,
  l: para(e.l),
  u: corta(e.u, 255),
  ...(corta(e.q, 40) ? { q: corta(e.q, 40) } : {}),
  ...(corta(e.r, 64) ? { r: corta(e.r, 64), n: corta(e.n, 80) } : {}),
  ...(typeof e.ok === "boolean" ? { ok: e.ok } : {}),
});
const ehFeita = (e) => obj(e) && Number.isFinite(e.em) && typeof e.l === "string" && typeof e.u === "string";

/** Atrasada ao concluir? Pelo dia: no dia do prazo ou antes, em dia. null sem prazo. */
export function atrasou(due, emMs) {
  const dia = /^\d{4}-\d{2}-\d{2}/.exec(String(due || ""));
  return dia ? ymd(emMs) > dia[0] : null;
}
/** O prazo a vem depois do b? Pelo dia, quando só um dos dois tem a hora. */
const depois = (a, b) => (a.length === b.length ? a > b : a.slice(0, 10) > b.slice(0, 10));

export class Historico {
  constructor({ dir, log, now = () => Date.now() }) {
    this.log = log;
    this.now = now;
    this.fDias = path.join(dir, "historico_dias.json");
    this.fItens = path.join(dir, "historico_itens.json");
    this.dias = {}; // "2026-12-13" -> {l: {todo.x: {p, a, h, c, f}}, q: {Ana: {p, a, f}}}
    this.inicio = "";
    this.vistos = {}; // todo.x -> {uid: 1 | 0 | "2026-12-10"}
    this.feitas = [];
    this.dicas = new Map(); // "todo.x|uid" -> {q, at}: quem fez, dito antes da conclusão
    this.mexeu = new Map(); // todo.x -> {q, at}: quem mexeu na lista agora
    this.recentes = new Map(); // "todo.x|uid" -> {em, due, voltou?}: a concluída há menos de meia hora, o prazo dela e quando voltou para a vez seguinte
    this.sujo = { dias: false, itens: false };
    this.timer = null;
    const d = this._ler(this.fDias, (raw) => obj(raw) && obj(raw.dias));
    if (d) {
      for (const [dia, v] of Object.entries(d.dias)) if (DIA_RE.test(dia) && obj(v)) this.dias[dia] = { l: obj(v.l) ? v.l : {}, q: obj(v.q) ? v.q : {} };
      if (DIA_RE.test(d.inicio || "")) this.inicio = d.inicio;
    }
    const i = this._ler(this.fItens, (raw) => obj(raw) && obj(raw.vistos) && Array.isArray(raw.feitas));
    if (i) {
      for (const [id, m] of Object.entries(i.vistos)) if (TODO_RE.test(id) && obj(m)) this.vistos[id] = m;
      this.feitas = i.feitas.filter(ehFeita);
    }
    if (!this.inicio) {
      this.inicio = ymd(this.now());
      this.sujo.dias = true;
    }
  }

  /** Um arquivo do histórico: o conteúdo, null sem ele; o que não abre vai para o lado (nunca se grava por cima). */
  _ler(file, valido) {
    let why = "";
    try {
      const raw = JSON.parse(fs.readFileSync(file, "utf8"));
      if (valido(raw)) return raw;
      why = "não é o arquivo do histórico";
    } catch (err) {
      if (err.code === "ENOENT") return null;
      why = err.message;
    }
    let nome = `${file}.ilegivel-${stamp()}`;
    for (let n = 2; fs.existsSync(nome); n++) nome = `${file}.ilegivel-${stamp()}-${n}`;
    try {
      fs.renameSync(file, nome);
      this.log.warn(`Não consegui ler ${file}: ${why}. Ele ficou guardado em ${path.basename(nome)}.`);
    } catch (e) {
      this.log.warn(`Não consegui ler ${file}: ${why}. Não deu para guardar uma cópia dele: o histórico começa de novo.`);
    }
    return null;
  }

  _dia(ms) {
    const k = ymd(ms);
    if (!this.dias[k]) this.dias[k] = { l: {}, q: {} };
    return this.dias[k];
  }

  /** Soma n ao contador k (c, f) do dia de ms: na lista e, com quem, na pessoa. */
  _conta(ms, lista, k, n, quem = "") {
    const d = this._dia(ms);
    const l = (d.l[lista] = d.l[lista] || {});
    l[k] = Math.max(0, (l[k] || 0) + n);
    if (quem && k === "f") this._pessoa(ms, quem, n);
    this.sujo.dias = true;
  }

  /** As concluídas de uma pessoa no dia de ms. */
  _pessoa(ms, quem, n) {
    const d = this._dia(ms);
    const p = (d.q[quem] = d.q[quem] || {});
    p.f = Math.max(0, (p.f || 0) + n);
    this.sujo.dias = true;
  }

  /**
   * Os itens de agora de uma lista (o todo/item/subscribe, já com os prazos do app). prazos: as datas dela são prazo;
   * regra(item): a repetição dele ({id, summary}) ou null. A primeira vez que o app vê uma lista, o que está nela já
   * existia: nada conta. Uma lista que volta vazia é um soluço (como o seguirDues): nada muda. voltaram (2.176.0): os uids
   * dos itens de uma cópia que o Restaurar pôs de volta: não são itens criados agora. sozinha(item) (2.185.5): sem os prazos
   * para comparar, quem o reabriu foi a repetição ou o CronologIA (a vez seguinte), e não uma pessoa (o Desfazer).
   */
  observar(lista, items, { prazos = true, regra = () => null, voltaram = null, sozinha = () => false } = {}) {
    const now = this.now();
    const antes = this.vistos[lista];
    const agora = {};
    for (const i of items || []) if (i && i.uid) agora[i.uid] = i.status === "completed" ? 1 : prazos && i.due ? String(i.due) : 0;
    if (!antes) {
      this.vistos[lista] = agora;
      this.sujo.itens = true;
      return this._gravar();
    }
    if (!Object.keys(agora).length && Object.keys(antes).length) return;
    let mudou = Object.keys(antes).length !== Object.keys(agora).length;
    for (const i of items) {
      if (!i || !i.uid) continue;
      const era = antes[i.uid];
      const e = agora[i.uid];
      if (era === e) continue;
      mudou = true;
      if (e === 1) {
        if (era === undefined) continue;
        const due = i.due || (typeof era === "string" ? era : null);
        this._feita(lista, i, now, prazos ? due : null, regra(i));
        this._recente(lista, i.uid, now, due);
      } else if (era === undefined || era === 1) {
        if (era === 1 && !this._voltou(lista, i, now, sozinha) && this._desfeita(lista, i.uid, now)) continue;
        if (voltaram && voltaram.has(i.uid)) continue;
        this._conta(now, lista, "c", 1);
      } else {
        const r = this.recentes.get(`${lista}|${i.uid}`);
        if (r && r.voltou && r.due && i.due && !depois(String(i.due), r.due)) this.desfez(lista, i.uid);
      }
    }
    if (!mudou) return;
    this.vistos[lista] = agora;
    this.sujo.itens = true;
    this._gravar();
  }

  _feita(lista, i, now, due, r) {
    const ev = { em: now, l: lista, u: String(i.uid) };
    const dica = this.dicas.get(`${lista}|${ev.u}`);
    const mexeu = this.mexeu.get(lista);
    if (dica && now - dica.at < QUEM_MS) ev.q = dica.q;
    else if (mexeu && now - mexeu.at < PESSOA_MS) ev.q = mexeu.q;
    this.dicas.delete(`${lista}|${ev.u}`);
    const ok = atrasou(due, now);
    if (ok !== null) ev.ok = !ok;
    if (r && r.id) {
      ev.r = String(r.id);
      ev.n = corta(r.summary || i.summary, 80);
    }
    this.feitas.push(ev);
    this._conta(now, lista, "f", 1, ev.q || "");
  }

  _recente(lista, uid, now, due) {
    for (const [k, r] of this.recentes) if (now - r.em >= DESFEITA_MS) this.recentes.delete(k);
    this.recentes.set(`${lista}|${uid}`, { em: now, due: String(due || "") });
  }

  /**
   * 2.185.5: a concluída que reabriu foi para a vez seguinte? O CronologIA reabre em segundos a rotina que ele leva, e a
   * repetição feita às 23h50 volta à meia-noite: nenhuma das duas foi desfeita, e a conclusão saía dos gráficos.
   */
  _voltou(lista, i, now, sozinha) {
    const r = this.recentes.get(`${lista}|${i.uid}`);
    const sim = r && r.due && i.due ? depois(String(i.due), r.due) : !!sozinha(i);
    if (sim && r) r.voltou = now;
    return sim;
  }

  /** 2.185.5: desfeita depois de já ter ido para a vez seguinte (o Desfazer daqui ou o do CronologIA): a conclusão e a volta saem. */
  desfez(lista, uid) {
    const k = `${lista}|${uid}`;
    const r = this.recentes.get(k);
    if (!r || !r.voltou) return;
    this.recentes.delete(k);
    if (!this._desfeita(lista, String(uid), this.now())) return;
    this._conta(r.voltou, lista, "c", -1);
    this._gravar();
  }

  /** Reaberta logo depois de concluída: a conclusão sai (com o que ela somou no dia). */
  _desfeita(lista, uid, now) {
    for (let k = this.feitas.length - 1; k >= 0; k--) {
      const e = this.feitas[k];
      if (e.l !== lista || e.u !== uid) continue;
      if (now - e.em >= DESFEITA_MS) return false;
      this.feitas.splice(k, 1);
      this._conta(e.em, lista, "f", -1, e.q || "");
      this.sujo.itens = true;
      return true;
    }
    return false;
  }

  /** Quem fez (o placar, a ferramenta do CorrerIA, o Foi Beto): a conclusão de agora ou a que vem a seguir. */
  quem(lista, uid, nome) {
    const q = corta(nome, 40);
    if (!q || !uid) return;
    const now = this.now();
    // só troca uma conclusão se o item ainda está concluído, ou se acabou de voltar para a vez seguinte (2.185.5); pendente há
    // mais tempo (a repetição voltou), vale para a próxima
    const r = this.recentes.get(`${lista}|${uid}`);
    const ate = (this.vistos[lista] || {})[String(uid)] === 1 ? TROCA_MS : r && r.voltou ? DESFEITA_MS : -1;
    for (let k = this.feitas.length - 1; k >= 0; k--) {
      const e = this.feitas[k];
      if (now - e.em > ate) break;
      if (e.l !== lista || e.u !== String(uid)) continue;
      if (e.q === q) return;
      if (e.q) this._pessoa(e.em, e.q, -1);
      e.q = q;
      this._pessoa(e.em, q, 1);
      this.sujo.itens = true;
      return this._gravar();
    }
    this.dicas.set(`${lista}|${uid}`, { q, at: now });
  }

  /** Quem mexeu na lista agora (o usuário do Home Assistant da mudança): as conclusões sem quem desses 20 s são dele. */
  mexeuNa(lista, nome) {
    const q = corta(nome, 40);
    if (!q) return;
    const now = this.now();
    this.mexeu.set(lista, { q, at: now });
    let achou = false;
    for (let k = this.feitas.length - 1; k >= 0; k--) {
      const e = this.feitas[k];
      if (now - e.em > PESSOA_MS) break;
      if (e.l !== lista || e.q) continue;
      e.q = q;
      this._pessoa(e.em, q, 1);
      achou = true;
    }
    if (!achou) return;
    this.sujo.itens = true;
    this._gravar();
  }

  /** O retrato de agora: listas {todo.x: {p, a, h}} (todas) e pessoas {Ana: {p, a}} (pelo De quem é); grava só o que muda. */
  retrato(listas, pessoas = {}) {
    const d = this._dia(this.now());
    const era = JSON.stringify(d);
    for (const [id, l] of Object.entries(d.l)) {
      if (listas[id]) continue;
      delete l.p;
      delete l.a;
      delete l.h;
      delete l.rc;
      delete l.ec;
      if (!Object.keys(l).length) delete d.l[id];
    }
    // 2.162.0: rc e ec, as pendentes de cada cômodo e de cada equipamento ou bem (só os ids); sem eles (o InventarIA ainda
    // não respondeu), fica o retrato de antes do dia
    for (const [id, v] of Object.entries(listas)) d.l[id] = { ...(d.l[id] || {}), p: num(v.p), a: num(v.a), h: num(v.h), ...(obj(v.rc) ? { rc: ids(v.rc) } : {}), ...(obj(v.ec) ? { ec: ids(v.ec) } : {}) };
    for (const [q, p] of Object.entries(d.q)) {
      if (pessoas[q]) continue;
      delete p.p;
      delete p.a;
      if (!Object.keys(p).length) delete d.q[q];
    }
    for (const [q, v] of Object.entries(pessoas)) d.q[q] = { ...(d.q[q] || {}), p: num(v.p), a: num(v.a) };
    if (JSON.stringify(d) === era) return;
    this.sujo.dias = true;
    this._gravar();
  }

  /**
   * 2.175.0: listas com outro id no Home Assistant ({de: para}): os dias, as conclusões e o que o app já viu vão junto. O
   * que o id novo já tem no mesmo dia (o app reabriu antes de saber da troca) soma nos contadores (c, f) e vale no retrato.
   */
  renameLists(troca) {
    const novo = (id) => (Object.hasOwn(troca, id) ? troca[id] : id);
    const mapa = (m, junta) => (Object.keys(m).some((id) => novo(id) !== id) ? porLista(m, novo, junta) : null);
    for (const d of Object.values(this.dias)) {
      const l = mapa(d.l, somaListas);
      if (!l) continue;
      d.l = l;
      this.sujo.dias = true;
    }
    const vistos = mapa(this.vistos, (a, b) => ({ ...a, ...b }));
    if (vistos) this.vistos = vistos;
    for (const e of this.feitas) {
      if (novo(e.l) === e.l) continue;
      e.l = novo(e.l);
      this.sujo.itens = true;
    }
    if (vistos) this.sujo.itens = true;
    if (this.sujo.dias || this.sujo.itens) this._gravar();
  }

  /** Para os gráficos: {inicio, dias, feitas}. */
  ler() {
    return { inicio: this.inicio, dias: this.dias, feitas: this.feitas };
  }

  /** 2.176.0: o que uma cópia leva (o Exportar, o backup, a versão de antes), com o momento dela (em). */
  copia() {
    return { em: this.now(), ...this.ler() };
  }

  /** 2.176.0: Começar do zero: os dias e as conclusões saem. O que o app já viu em cada lista fica: o que sobrar nela não é criado agora. */
  zerar() {
    this.dias = {};
    this.feitas = [];
    this.inicio = ymd(this.now());
    this.dicas.clear();
    this.mexeu.clear();
    this.recentes.clear();
    this.sujo = { dias: true, itens: true };
    this.flush();
  }

  /**
   * 2.176.0: o histórico de uma cópia volta (Importar, Restaurar): até o momento dela vale o da cópia; dali em diante, o
   * daqui. Assim o backup da semana passada não tira a semana dos gráficos, e a versão de antes de um arquivo errado desfaz
   * a troca inteira. para(id): a lista daqui que recebe a de lá. Uma cópia sem histórico (de antes da 2.176.0) não muda nada.
   */
  restaurar(copia, para = (id) => id) {
    if (!obj(copia) || !Number.isFinite(copia.em) || !obj(copia.dias) || !Array.isArray(copia.feitas)) return false;
    const dia = ymd(copia.em);
    const dias = {};
    for (const [k, v] of Object.entries(copia.dias)) if (DIA_RE.test(k) && k <= dia && obj(v)) dias[k] = diaDaCopia(v, para);
    const era = this.dias;
    for (const [k, v] of Object.entries(era)) if (k > dia) dias[k] = v;
    this.feitas = [...copia.feitas.filter((e) => ehFeita(e) && e.em <= copia.em).map((e) => feitaDaCopia(e, para)), ...this.feitas.filter((e) => e.em > copia.em)].sort((a, b) => a.em - b.em);
    // o dia da cópia tem os dois pedaços: o retrato é o mais novo, as criadas são as do maior, e as concluídas se contam
    if (dias[dia] || era[dia]) {
      const a = dias[dia] || { l: {}, q: {} };
      const b = era[dia] || { l: {}, q: {} };
      const d = (dias[dia] = { l: { ...a.l }, q: { ...a.q } });
      for (const [id, v] of Object.entries(b.l)) d.l[id] = { ...a.l[id], ...v, c: Math.max((a.l[id] || {}).c || 0, v.c || 0) };
      for (const [q, v] of Object.entries(b.q)) d.q[q] = { ...a.q[q], ...v };
      for (const v of [...Object.values(d.l), ...Object.values(d.q)]) if (v.f) v.f = 0;
      for (const e of this.feitas) {
        if (ymd(e.em) !== dia) continue;
        const l = (d.l[e.l] = d.l[e.l] || {});
        l.f = (l.f || 0) + 1;
        if (!e.q) continue;
        const q = (d.q[e.q] = d.q[e.q] || {});
        q.f = (q.f || 0) + 1;
      }
    }
    this.dias = dias;
    this.inicio = DIA_RE.test(copia.inicio || "") && copia.inicio <= dia ? copia.inicio : dia;
    this.sujo = { dias: true, itens: true };
    this.flush();
    return true;
  }

  _gravar() {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.flush(), 3000);
    if (this.timer.unref) this.timer.unref();
  }

  /** Os 400 dias e grava o que mudou. */
  flush() {
    clearTimeout(this.timer);
    this.timer = null;
    const corte = ymd(this.now() - GUARDA_DIAS * DIA);
    for (const k of Object.keys(this.dias)) if (k < corte) {
      delete this.dias[k];
      this.sujo.dias = true;
    }
    const cms = this.now() - GUARDA_DIAS * DIA;
    if (this.feitas.length && this.feitas[0].em < cms) {
      this.feitas = this.feitas.filter((e) => e.em >= cms);
      this.sujo.itens = true;
    }
    if (this.sujo.dias) this._escrever(this.fDias, { versao: 1, inicio: this.inicio, dias: this.dias }, "dias");
    if (this.sujo.itens) this._escrever(this.fItens, { versao: 1, vistos: this.vistos, feitas: this.feitas }, "itens");
  }

  _escrever(file, data, k) {
    try {
      const tmp = `${file}.tmp`;
      fs.writeFileSync(tmp, JSON.stringify(data), { mode: 0o600 });
      fs.chmodSync(tmp, 0o600);
      fs.renameSync(tmp, file);
      this.sujo[k] = false;
    } catch (err) {
      this.log.warn(`Não consegui gravar ${file}: ${err.message}`);
    }
  }
}
