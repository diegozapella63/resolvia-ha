// 2.162.0 (o dono, na rodada de melhorias: «pode fazer o 1, 2, 3, 4, 5, 6»; o 5, gráficos que importam, como na 2.159.0:
// «Por lista só se mostrar uma tendência ou um problema»): o sinal (bom, ruim ou neutro) e a frase do alto de Por lista,
// Por cômodo, Por bens (ou Por equipamento), Por prazo e Quem faz. Os mesmos na tela (frontend/src/charts.js), no
// Relatório (lib/report.js: a página e o PDF) e na ferramenta indicadores (lib/tendencias.js). Só conta: puro.

const umDois = (n, um, muitos) => `${n} ${n === 1 ? um : muitos}`;

/** "Cozinha · 2 atrasados · 3 a mais em 7 dias" (ao lado do nome, em Por lista e nos lugares; antes: o cômodo do equipamento). */
export const subLugar = (late, d7, antes = "") =>
  [antes, late ? umDois(late, "atrasado", "atrasados") : "", d7 ? `${Math.abs(d7)} a ${d7 > 0 ? "mais" : "menos"} em 7 dias` : ""].filter(Boolean).join(" · ");

/**
 * 2.177.0 (RE-T37): as partes de um todo em %, que juntas dão 100 (93% e 8% davam 101): cada uma sem a fração, e o que falta
 * vai para as de maior fração. O que existe nunca é 0%.
 */
export function porcentos(ns) {
  const todo = ns.reduce((s, n) => s + n, 0);
  if (!todo) return ns.map(() => 0);
  const cem = ns.map((n) => (n / todo) * 100);
  const out = cem.map((p) => (p ? Math.max(1, Math.floor(p)) : 0));
  const falta = 100 - out.reduce((s, p) => s + p, 0);
  const ordem = cem.map((p, i) => [p - out[i], i]).filter(([, i]) => out[i]).sort((a, b) => b[0] - a[0]);
  if (falta > 0) for (const [, i] of ordem.slice(0, falta)) out[i]++;
  else out[out.indexOf(Math.max(...out))] += falta; // muitas partes de 1%: elas saem da maior
  return out;
}

/** Quanto o todo mudou em 7 dias: a soma de um mapa {id: d7}; null sem o retrato de lá (sem tendência). */
export const somaD7 = (mapa) => (mapa && Object.keys(mapa).length ? Object.values(mapa).reduce((n, d) => n + (Number(d) || 0), 0) : null);

/** "Cozinha +2, Sala +1, Banheiro +1 e mais 2": os primeiros 3, do maior, com o número de cada um (uma tarefa em dois cômodos conta nos dois, por isso nada de somar). */
const quais = (rows) => {
  const rs = [...rows].sort((a, b) => Math.abs(b.d7) - Math.abs(a.d7));
  return rs.slice(0, 3).map((r) => `${r.name} ${r.d7 > 0 ? `+${r.d7}` : `−${-r.d7}`}`).join(", ") + (rs.length > 3 ? ` e mais ${rs.length - 3}` : "");
};

/**
 * Por lista e os lugares: rows [{name, d7?}] e d7, quanto o todo mudou em 7 dias (null sem o retrato de lá). Cresceu: ruim,
 * com onde cresceu; diminuiu: bom, com onde diminuiu; igual: neutro; sem histórico, sem frase (as atrasadas já ficam em
 * vermelho em cada linha, no Resumo e em Por prazo).
 */
export function sinalLugares(rows, d7) {
  // (o retrato de hoje pode ser de uns minutos antes: cresceu só onde ainda há pendência)
  const mais = rows.filter((r) => r.d7 > 0);
  if (d7 > 0 && mais.length) return { sinal: "ruim", frase: `Crescendo em 7 dias: ${quais(mais)}` };
  if (d7 < 0) {
    const menos = rows.filter((r) => r.d7 < 0);
    return { sinal: "bom", frase: `Diminuindo em 7 dias${menos.length ? `: ${quais(menos)}` : ""}` };
  }
  if (d7 === 0) return { sinal: "neutro", frase: "Igual a 7 dias atrás" };
  return { sinal: "neutro", frase: "" };
}

/** Por prazo: parts [{key, n}] (late, today, week, later, none). Alguma atrasada: ruim, com a parte das que têm prazo; nenhuma: bom. */
export function sinalPrazo(parts) {
  const n = (k) => (parts.find((p) => p.key === k) || { n: 0 }).n;
  const late = n("late");
  if (late) {
    const comPrazo = parts.reduce((s, p) => s + (p.key === "none" ? 0 : p.n), 0);
    return { sinal: "ruim", frase: `${umDois(late, "atrasado", "atrasados")}: ${Math.max(1, Math.round((late / comPrazo) * 100))}% dos que têm prazo` };
  }
  const logo = n("today") + n("week");
  return { sinal: "bom", frase: logo ? `Nada atrasado; ${logo} ${logo === 1 ? "vence" : "vencem"} nos próximos 7 dias` : "Nada atrasado" };
}

/** Quem faz: late, os serviços externos atrasados; prazos, o Controlar prazos (sem ele, não há atrasado: sem frase). */
export function sinalQuemFaz(late, prazos = true) {
  if (late) return { sinal: "ruim", frase: umDois(late, "serviço externo atrasado", "serviços externos atrasados") };
  if (prazos) return { sinal: "bom", frase: "Nenhum serviço externo atrasado" };
  return { sinal: "neutro", frase: "" };
}
