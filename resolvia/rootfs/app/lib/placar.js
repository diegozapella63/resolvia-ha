// The CronologIA scoreboard (Recompensas), read from share/cronologia/integracao.json.
// The CronologIA rewrites that file when the scoreboard or the people change and
// every 15 minutes; an old file means it was stopped or removed. Points go back
// to it as the cronologia_pontos event.
// 2.185.5: a CronologIA that takes, when it opens, what was sent to it closed (recados: true; lib/recados.js) is still there for 2
// days: the tasks it keeps here stay its own, and the points wait for it. After 2 hours, both were lost.
import fs from "node:fs";
import path from "node:path";
import { pessoasDaCronologia } from "./cor-pessoas.js";

const HORA = 3600 * 1000;
export const SAIU_MS = 30 * 60 * 1000; // por quanto tempo a que saiu da lista continua sendo do CronologIA (o mesmo de lá: mirror.js)
const fold = (s) =>
  String(s || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();

export class Placar {
  constructor({ shareDir }) {
    this.file = path.join(shareDir, "cronologia", "integracao.json");
    this.cache = null;
    this.espelho = {}; // o último lido
    this.sairam = new Map(); // "lista|uid" -> {e, em}: as que saíram dele
  }

  /**
   * {versao, ativo, desligado, periodo, cada, participantes, usuarios, espelho} or null (no CronologIA).
   * cada (CronologIA 1.219.0+): the Outro of O placar fecha, in words («10 dias»), with periodo "outro".
   * desligado: the CronologIA turned its ResolvIA integration off (1.16.0+), so no points and nothing kept here.
   */
  read(now = Date.now()) {
    if (this.cache && now - this.cache.at < 15000) return this.cache.value;
    let value = null;
    try {
      const j = JSON.parse(fs.readFileSync(this.file, "utf8"));
      const t = Date.parse(j && j.gravado_em);
      if (j && (j.app === "cronologia" || j.app === "CronologIA") && Number.isFinite(t) && now - t < (j.recados === true ? 48 : 2) * HORA) { // the id, or the name of before
        const p = (j.placar && typeof j.placar === "object") ? j.placar : {};
        const participantes = Array.isArray(p.participantes) ? p.participantes.filter((x) => typeof x === "string" && x.trim()).map((x) => x.slice(0, 40)) : [];
        const usuarios = {};
        for (const [u, who] of Object.entries(p.usuarios && typeof p.usuarios === "object" ? p.usuarios : {})) if (typeof who === "string" && participantes.includes(who)) usuarios[u] = who;
        // espelho: the maintenance and routines the CronologIA keeps as tasks here ({list: {uid: {pontos, tipo}}});
        // 2.153.0 (the CronologIA 1.183.0): with the calendar and the uid of the event there (cal, ev), to open its Editar
        const espelho = {};
        for (const [list, map] of Object.entries(j.espelho && typeof j.espelho === "object" ? j.espelho : {})) {
          if (!/^todo\.[a-z0-9_]+$/.test(list) || !map || typeof map !== "object") continue;
          for (const [uid, v] of Object.entries(map)) {
            if (!v || typeof v !== "object") continue;
            const ev = typeof v.ev === "string" ? v.ev.trim().slice(0, 300) : "";
            const onde = typeof v.cal === "string" && /^calendar\.[a-z0-9_]+$/.test(v.cal) && ev ? { cal: v.cal, ev } : {};
            (espelho[list] || (espelho[list] = {}))[String(uid).slice(0, 300)] = { pontos: Math.max(0, Math.min(1000, Math.round(Number(v.pontos) || 0))), tipo: v.tipo === "rotina" ? "rotina" : "manutencao", ...onde };
          }
        }
        // 2.153.0: the address of the screen of the CronologIA in the browser (1.95.0), only the one of the ingress
        const tela = typeof j.tela === "string" && /^\/api\/hassio_ingress\/[A-Za-z0-9_-]+$/.test(j.tela) ? j.tela : "";
        const desligado = j.resolvia === false;
        // donos_listas (1.53.0+): whose each list was there (De quem é), taken here once
        const donos = j.donos_listas && typeof j.donos_listas === "object" && !Array.isArray(j.donos_listas) ? j.donos_listas : null;
        // pessoas (CronologIA 1.213.0+): cada pessoa e pet de lá com a sua cor (Mais › Família), para os botões daqui
        const pessoas = pessoasDaCronologia(j);
        value = { versao: String(j.versao || "").slice(0, 20), ativo: !desligado && !!p.ativo && participantes.length > 0, desligado, periodo: String(p.periodo || "semana"), ...(typeof p.cada === "string" && p.cada.trim() ? { cada: p.cada.trim().slice(0, 30) } : {}), participantes, usuarios, espelho: desligado ? {} : espelho, donos, tela, pessoas };
      }
    } catch (e) {
      /* no CronologIA here */
    }
    this.lembrarSaidas(value, now);
    this.cache = { at: now, value };
    return value;
  }

  /**
   * 2.185.5: a rotina de só uma vez, concluída, sai da lista e do espelho em segundos, e o «Quem fez?» pode ser respondido depois: sem
   * isto, ela já não era do CronologIA, e a resposta não dava os pontos.
   */
  lembrarSaidas(value, now) {
    for (const [k, x] of this.sairam) if (now - x.em >= SAIU_MS) this.sairam.delete(k);
    if (!value) return; // o arquivo não abriu: o que se sabia fica
    if (value.desligado) this.sairam.clear();
    else for (const [list, map] of Object.entries(this.espelho)) for (const [uid, e] of Object.entries(map)) if (!(value.espelho[list] || {})[uid]) this.sairam.set(`${list}|${uid}`, { e, em: now });
    this.espelho = value.espelho;
  }

  /** A task the CronologIA keeps here (a maintenance or a routine), or null. */
  mirrored(list, uid) {
    const p = this.read();
    return (p && p.espelho[list] && p.espelho[list][uid]) || null;
  }

  /** O mesmo, para os pontos: também a que saiu da lista há pouco. */
  doCronologia(list, uid) {
    const saiu = !this.mirrored(list, uid) && this.sairam.get(`${list}|${uid}`);
    return saiu && Date.now() - saiu.em < SAIU_MS ? saiu.e : this.mirrored(list, uid);
  }

  /** What the screen needs: the scoreboard and who this user is in it. */
  view(userId) {
    const p = this.read();
    if (!p) return null;
    const { usuarios, espelho, donos, ...rest } = p;
    return { ...rest, eu: (userId && usuarios[userId]) || null };
  }

  /** A participant by name (any case/accents), or null. */
  participant(name) {
    const p = this.read();
    if (!p || !p.ativo || !name) return null;
    return p.participantes.find((x) => fold(x) === fold(name)) || null;
  }
}

// A revisão: concluir às 23h50 e desfazer às 00h10. A chave dos pontos leva o dia (resolvia|lista|uid|dia), e a de hoje
// já não é a que a conclusão deu ontem: por uma hora, desfazer usa a chave dada (depois, a de hoje, como sempre).
export const DESFAZER_MS = 60 * 60 * 1000;

/** As chaves que as conclusões deram (por tarefa, "todo.x|uid"), na memória, por DESFAZER_MS. */
export class ChavesDadas {
  constructor(now = () => Date.now()) {
    this.now = now;
    this.dadas = new Map();
  }

  /** A conclusão da tarefa deu os pontos com `chave` (as velhas saem aqui). */
  dar(tarefa, chave) {
    const t = this.now();
    for (const [k, v] of this.dadas) if (t - v.em >= DESFAZER_MS) this.dadas.delete(k);
    this.dadas.set(tarefa, { chave, em: t });
  }

  /** A chave a desfazer: a da conclusão de há menos de uma hora; senão `hoje`, a de sempre. */
  desfazer(tarefa, hoje) {
    const d = this.dadas.get(tarefa);
    this.dadas.delete(tarefa);
    return d && this.now() - d.em < DESFAZER_MS ? d.chave : hoje;
  }
}
