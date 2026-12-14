// 2.161.0 (Anexos; o dono: «Pode fazer conforme todas suas sugestões»): «Mandar ao Gemini Notebook» de um anexo de uma
// tarefa. O ResolvIA não guarda nenhuma chave do Google: ele põe uma cópia do arquivo na pasta de entrada dele no share (o
// contrato da pasta, no CONTRATO.md do CorrerIA) e o CorrerIA, conectado ao Gemini Notebook, manda cada arquivo, apaga o que
// mandou e diz como foi no share/correria/notebook/estado.json ({conectado, ultimo: {"resolvia/<slug>": {estado, em, motivo}}}).
// - share/resolvia/notebook/entrada/<slug>.<pdf|jpg|png>, com <slug> = o nome do arquivo no app (16 letras e números, sem
//   nada do que a pessoa escreveu) e o dia (<arquivo>-<aaaammdd>);
// - o <slug>.json ao lado: {titulo: "<tarefa> — <nome do anexo>", app: "resolvia", pedido_em};
// - /data/notebook.json (600): o último envio de cada anexo (o slug e quando), para o status na tela.
// Um erro ao ler o estado só deixa o Gemini Notebook desconectado aqui; nunca derruba um pedido.
import fs from "node:fs";
import path from "node:path";
import { localIso } from "./correria.js";

const ARQ = "notebook.json";
const ANEXO_RE = /^([a-f0-9]{16})\.(jpg|png|pdf)$/;

const pad = (n) => String(n).padStart(2, "0");
const ymd = (ms) => {
  const d = new Date(ms);
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
};
/** 13/12 */
const diaMes = (ms) => {
  const d = new Date(ms);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`;
};

/** O em do CorrerIA em ms: um número (ms ou segundos) ou uma data (ISO); o resto, null. */
export function quando(v) {
  if (typeof v === "number" && Number.isFinite(v) && v > 0) return v < 1e11 ? v * 1000 : v;
  if (typeof v !== "string") return null;
  const t = Date.parse(v);
  return Number.isFinite(t) ? t : null;
}

const TEXTO = {
  fila: () => "Na fila do CorrerIA",
  enviado: (s) => `Enviado ao Gemini Notebook em ${s.em ? diaMes(s.em) : "—"}`,
  repetido: () => "Já estava no Gemini Notebook",
  erro: (s) => `Não foi enviado: ${s.motivo || "o CorrerIA não disse o motivo"}`,
};

export class Notebook {
  /** shareRoot: a pasta share (a do CorrerIA fica em correria/notebook); appDir: a do app (share/resolvia); dataDir: /data. */
  constructor({ shareRoot, appDir, dataDir, log, agora = () => Date.now() }) {
    this.estadoArq = path.join(shareRoot, "correria", "notebook", "estado.json");
    this.entrada = path.join(appDir, "notebook", "entrada");
    this.arq = path.join(dataDir, ARQ);
    this.log = log;
    this.agora = agora;
    this._estado = { mtime: -1, valor: {} };
    this.reg = { versao: 1, anexos: {} };
    try {
      const raw = JSON.parse(fs.readFileSync(this.arq, "utf8"));
      if (raw && raw.anexos && typeof raw.anexos === "object" && !Array.isArray(raw.anexos)) this.reg.anexos = raw.anexos;
    } catch (err) {
      if (err.code !== "ENOENT") this.log.warn(`Gemini Notebook: não consegui ler ${ARQ}: ${err.message}`);
    }
  }

  /** O estado.json do CorrerIA, lido de novo só quando muda; sem ele (ou estragado), {}. */
  estado() {
    let st;
    try {
      st = fs.statSync(this.estadoArq);
    } catch (e) {
      this._estado = { mtime: -1, valor: {} };
      return this._estado.valor;
    }
    if (st.mtimeMs !== this._estado.mtime) {
      let valor = {};
      try {
        const raw = JSON.parse(fs.readFileSync(this.estadoArq, "utf8"));
        if (raw && typeof raw === "object" && !Array.isArray(raw)) valor = raw;
      } catch (e) {
        /* meio escrito: da próxima vez */
      }
      this._estado = { mtime: st.mtimeMs, valor };
    }
    return this._estado.valor;
  }

  conectado() {
    return this.estado().conectado === true;
  }

  _ultimo() {
    const u = this.estado().ultimo;
    return u && typeof u === "object" && !Array.isArray(u) ? u : {};
  }

  /** Põe a cópia do anexo (o arquivo do app e o conteúdo) na pasta de entrada, com o título. -> {slug}. */
  mandar(arquivo, dados, titulo) {
    const m = ANEXO_RE.exec(String(arquivo));
    if (!m || !Buffer.isBuffer(dados)) throw Object.assign(new Error("Esse anexo não existe mais."), { code: "not_found" });
    const agora = this.agora();
    const slug = `${m[1]}-${ymd(agora)}`;
    // o que o CorrerIA já dizia deste nome (o mesmo anexo, de novo no mesmo dia): só o que mudar depois vale
    const antes = this._ultimo()[`resolvia/${slug}`];
    fs.mkdirSync(this.entrada, { recursive: true });
    // o .json antes do arquivo: quando o arquivo aparece, o título já está lá; cada um de uma vez (tmp + rename)
    this._grava(`${slug}.json`, JSON.stringify({ titulo: String(titulo || "Anexo do ResolvIA").slice(0, 200), app: "resolvia", pedido_em: localIso(new Date(agora)) }));
    this._grava(`${slug}.${m[2]}`, dados);
    this.reg.anexos[arquivo] = { slug, em: agora, ...(antes ? { visto: JSON.stringify(antes) } : {}) };
    this._salva();
    return { slug };
  }

  _grava(nome, conteudo) {
    const alvo = path.join(this.entrada, nome);
    fs.writeFileSync(`${alvo}.tmp`, conteudo);
    fs.renameSync(`${alvo}.tmp`, alvo);
  }

  _salva() {
    try {
      fs.writeFileSync(`${this.arq}.tmp`, JSON.stringify(this.reg), { mode: 0o600 });
      fs.renameSync(`${this.arq}.tmp`, this.arq);
    } catch (err) {
      this.log.warn(`Gemini Notebook: não consegui gravar ${ARQ}: ${err.message}`);
    }
  }

  /** Como foi o último envio do anexo: {estado: fila|enviado|repetido|erro, em, motivo, texto}; null: nunca mandado. */
  status(arquivo) {
    const rec = this.reg.anexos[arquivo];
    if (!rec || typeof rec.slug !== "string") return null;
    const u = this._ultimo()[`resolvia/${rec.slug}`];
    let s;
    if (!u || typeof u !== "object" || !["enviado", "erro", "repetido"].includes(u.estado) || JSON.stringify(u) === rec.visto) s = { estado: "fila" };
    else s = { estado: u.estado, em: quando(u.em) || rec.em, motivo: typeof u.motivo === "string" ? u.motivo.slice(0, 200) : "" };
    return { ...s, texto: TEXTO[s.estado](s) };
  }

  /** O que a tela mostra: {conectado, anexos: {arquivo: {estado, texto}}} (só os anexos dados: os que estão em uso). */
  paraTela(emUso, conectado = this.conectado()) {
    const anexos = {};
    for (const f of Object.keys(this.reg.anexos)) {
      if (!emUso.has(f)) continue;
      const s = this.status(f);
      if (s) anexos[f] = { estado: s.estado, texto: s.texto };
    }
    return { conectado, anexos };
  }

  /** Os anexos que saíram das tarefas saem daqui também. */
  esquecer(arquivos) {
    const fora = (arquivos || []).filter((f) => this.reg.anexos[f]);
    if (!fora.length) return;
    for (const f of fora) delete this.reg.anexos[f];
    this._salva();
  }
}
