// 2.119.0 (o dono: "repetição fixa no calendário, como «toda segunda» ou «todo dia 5»… para conta a pagar ou lixo
// reciclável"): os tipos de repetição de uma tarefa.
// - "depois" (sem tipo na regra, como sempre): volta `days` dias depois de concluída;
// - "semana": volta no próximo dia da semana marcado (`dias`: 0 domingo … 6 sábado);
// - "mes": volta no próximo dia `dia` do mês (1 a 31; num mês mais curto, o último dia dele).
// As fixas voltam no dia certo do calendário, não importa quando a tarefa foi concluída.
// 2.158.0 (o dono: «os prazos podem contar só os dias úteis»): `uteis` (Somente dias úteis) leva a volta que cai num
// fim de semana ou num feriado nacional (lib/feriados.js) para o dia útil seguinte.
import { diaUtil } from "./feriados.js";

const pad = (n) => String(n).padStart(2, "0");
export const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s) => {
  const [y, m, d] = String(s).split("-").map(Number);
  return new Date(y, m - 1, d);
};

export const DIAS_SEMANA = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
const SEM_ACENTO = ["domingo", "segunda", "terca", "quarta", "quinta", "sexta", "sabado"];
const fold = (s) =>
  String(s ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();

/** A day of the week by number (0–6) or name ("segunda", "segunda-feira", "sáb"), or -1. */
export function diaDaSemana(v) {
  if (typeof v === "number") return Number.isInteger(v) && v >= 0 && v <= 6 ? v : -1;
  const s = fold(v).replace(/-feira$/, "");
  if (/^[0-6]$/.test(s)) return Number(s);
  if (s.length < 3) return -1;
  return SEM_ACENTO.findIndex((n) => n.startsWith(s));
}

/**
 * The fixed part of a rule: {tipo: "semana", dias} or {tipo: "mes", dia}; null for "depois" (no tipo).
 * Throws an Error that says what is accepted.
 */
export function fixa(tipo, dias, dia) {
  if (tipo === undefined || tipo === null || tipo === "" || tipo === "depois") return null;
  if (tipo === "semana") {
    const list = Array.isArray(dias) ? dias : [];
    const out = list.map(diaDaSemana);
    if (!out.length || out.some((n) => n < 0)) throw new Error("dias: os dias da semana, de 0 (domingo) a 6 (sábado)");
    return { tipo, dias: [...new Set(out)].sort((a, b) => a - b) };
  }
  if (tipo === "mes") {
    const n = Number(dia);
    if (!Number.isInteger(n) || n < 1 || n > 31) throw new Error("dia: de 1 a 31");
    return { tipo, dia: n };
  }
  throw new Error("tipo: depois, semana ou mes");
}

/** The first business day (no weekend, no national holiday) on or after `d` (AAAA-MM-DD). */
export function diaUtilDesde(d) {
  let t = parse(d);
  for (let i = 0; i < 30 && !diaUtil(t); i++) t = new Date(t.getFullYear(), t.getMonth(), t.getDate() + 1);
  return ymd(t);
}

/** The day a rule of N days after done comes back, done on `hoje` (AAAA-MM-DD); with `uteis`, a business day. */
export function voltaDepois(rule, hoje) {
  const d = parse(hoje);
  const t = ymd(new Date(d.getFullYear(), d.getMonth(), d.getDate() + (Number(rule && rule.days) || 0)));
  return rule && rule.uteis ? diaUtilDesde(t) : t;
}

/** The first day of a fixed rule after `depoisDe` (AAAA-MM-DD), as AAAA-MM-DD; null for a rule that is not fixed. */
export function proxima(rule, depoisDe) {
  const t = proximaFixa(rule, depoisDe);
  return t && rule.uteis ? diaUtilDesde(t) : t;
}

function proximaFixa(rule, depoisDe) {
  const base = parse(depoisDe);
  if (rule && rule.tipo === "semana" && Array.isArray(rule.dias) && rule.dias.length) {
    for (let i = 1; i <= 7; i++) {
      const t = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
      if (rule.dias.includes(t.getDay())) return ymd(t);
    }
  }
  if (rule && rule.tipo === "mes" && rule.dia >= 1) {
    for (let k = 0; k <= 2; k++) {
      const last = new Date(base.getFullYear(), base.getMonth() + k + 1, 0).getDate();
      const t = ymd(new Date(base.getFullYear(), base.getMonth() + k, Math.min(rule.dia, last)));
      if (t > depoisDe) return t;
    }
  }
  return null;
}

/** The first day of a fixed rule on or after `aPartirDe` (AAAA-MM-DD). */
export function primeira(rule, aPartirDe) {
  const d = parse(aPartirDe);
  return proxima(rule, ymd(new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1)));
}

/**
 * 2.175.0: the next day of a fixed rule for a task done on `hoje` whose deadline was `prazo` (AAAA-MM-DD, or null without
 * one): the first day of the rule after the deadline that is still to come. Done before the deadline, it counts from the
 * deadline (the bill of the 10th paid on the 2nd: the 10th of the next month); done weeks late, the days that passed
 * meanwhile are skipped (before, it came back already late, once for each of them). null for a rule that is not fixed.
 */
export function seguinte(rule, prazo, hoje) {
  return proxima(rule, prazo && prazo > hoje ? prazo : hoje);
}

/** Whole days from one AAAA-MM-DD to another. */
export function diasEntre(de, ate) {
  const a = parse(de);
  const b = parse(ate);
  return Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 86400000);
}

const junta = (xs) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} e ${xs[xs.length - 1]}`);

/** How a rule repeats, said short: "todo dia", "a cada 3 dias", "toda segunda", "segunda e quinta", "todo dia 5". */
export function rotulo(rule) {
  if (!rule) return "";
  if (rule.uteis) {
    const r = rotulo({ ...rule, uteis: false });
    return r === "todo dia" ? "todo dia útil" : `${r}, em dia útil`;
  }
  if (rule.tipo === "semana") {
    const d = rule.dias || [];
    if (d.length === 7) return "todo dia";
    if (d.length === 1) return `${d[0] === 0 || d[0] === 6 ? "todo" : "toda"} ${DIAS_SEMANA[d[0]]}`;
    return junta(d.map((n) => DIAS_SEMANA[n]));
  }
  if (rule.tipo === "mes") return `todo dia ${rule.dia}`;
  const n = rule.days;
  return n === 1 ? "todo dia" : n === 7 ? "toda semana" : n === 14 ? "a cada 2 semanas" : n === 30 ? "todo mês" : `a cada ${n} dias`;
}

/** About how many days between two returns (for who wants a number: the CronologIA, the AI's ranking). */
export function intervalo(rule) {
  if (!rule) return 0;
  if (rule.tipo === "semana") return Math.max(1, Math.round(7 / ((rule.dias || []).length || 1)));
  if (rule.tipo === "mes") return 30;
  return Number(rule.days) || 0;
}
