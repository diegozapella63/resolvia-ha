import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { Placar, ChavesDadas, DESFAZER_MS, SAIU_MS } from "../resolvia/rootfs/app/lib/placar.js";
import { tmpDir } from "./_helpers.mjs";

const NOW = Date.UTC(2026, 10, 2, 15, 0, 0);
const HOUR = 3_600_000;

function file(over = {}) {
  return {
    app: "CronologIA",
    versao: "1.40.0",
    gravado_em: new Date(NOW - 10 * 60_000).toISOString(),
    placar: { ativo: true, periodo: "quinzena", participantes: ["Ana", "José", "  ", 3, "P".repeat(50)], usuarios: { "user-ana": "Ana", "user-jose": "José", "user-x": "Fulano", "user-y": 7 } },
    espelho: {
      "todo.casa": { "uid-1": { pontos: 10, tipo: "rotina" }, "uid-2": { pontos: 5000, tipo: "outro" }, "uid-3": { pontos: -3 }, "uid-4": "x", ["u".repeat(400)]: { pontos: "7" } },
      "light.x": { a: { pontos: 1 } },
      "todo.Bad": { a: { pontos: 1 } },
    },
    ...over,
  };
}

function placar(content) {
  const dir = tmpDir("resolvia-share-");
  const write = (c) => {
    fs.mkdirSync(path.join(dir, "cronologia"), { recursive: true });
    fs.writeFileSync(path.join(dir, "cronologia", "integracao.json"), typeof c === "string" ? c : JSON.stringify(c));
  };
  if (content !== null) write(content);
  return { p: new Placar({ shareDir: dir }), write };
}

describe("Placar.read: the CronologIA scoreboard", () => {
  it("reads and cleans a fresh file", () => {
    const v = placar(file()).p.read(NOW);
    assert.deepEqual(v.participantes, ["Ana", "José", "P".repeat(40)]);
    assert.deepEqual(v.usuarios, { "user-ana": "Ana", "user-jose": "José" });
    assert.deepEqual(v.espelho, {
      "todo.casa": { "uid-1": { pontos: 10, tipo: "rotina" }, "uid-2": { pontos: 1000, tipo: "manutencao" }, "uid-3": { pontos: 0, tipo: "manutencao" }, ["u".repeat(300)]: { pontos: 7, tipo: "manutencao" } },
    });
    assert.deepEqual([v.versao, v.ativo, v.desligado, v.periodo], ["1.40.0", true, false, "quinzena"]);
    assert.equal("cada" in v, false);
  });

  it("the app by its id too (the start of integracao.json the same in every app: app, nome, versao, gravado_em)", () => {
    assert.ok(placar(file({ app: "cronologia", nome: "CronologIA" })).p.read(NOW), "the id of the next versions");
    assert.ok(placar(file({ nome: "CronologIA" })).p.read(NOW), "the name of before");
    assert.equal(placar(file({ app: "resolvia" })).p.read(NOW), null, "another app");
  });
  it("2.173.0: cada, o Outro do O placar fecha (CronologIA 1.219.0+), em palavras; a tela recebe", (t) => {
    const com = (cada) => file({ placar: { ativo: true, periodo: "outro", cada, participantes: ["Ana"] } });
    assert.deepEqual([placar(com(" 10 dias ")).p.read(NOW).periodo, placar(com(" 10 dias ")).p.read(NOW).cada], ["outro", "10 dias"]);
    assert.equal(placar(com("x".repeat(90))).p.read(NOW).cada.length, 30);
    for (const c of [undefined, "", 10, {}]) assert.equal("cada" in placar(com(c)).p.read(NOW), false);
    t.mock.timers.enable({ apis: ["Date"], now: NOW });
    assert.equal(placar(com("10 dias")).p.view("user-ana").cada, "10 dias");
  });
  it("donos_listas (1.53.0+): whose each list was there; none before", () => {
    assert.deepEqual(placar(file({ donos_listas: { "todo.casa": "Ana" } })).p.read(NOW).donos, { "todo.casa": "Ana" });
    assert.equal(placar(file()).p.read(NOW).donos, null);
    assert.equal(placar(file({ donos_listas: ["x"] })).p.read(NOW).donos, null);
  });

  it("2.169.0: pessoas (CronologIA 1.213.0+), cada pessoa e pet com a sua cor, limpas (lib/cor-pessoas.js); a tela recebe", (t) => {
    const j = file({ pessoas: [{ nome: "Ana", pet: false, cor: "rosa" }, { nome: "Rex", pet: true, cor: "ouro" }, { nome: "Zé", cor: "roxo" }] });
    assert.deepEqual(placar(j).p.read(NOW).pessoas, [{ nome: "Ana", pet: false, cor: "rosa" }, { nome: "Rex", pet: true, cor: "ouro" }]);
    assert.deepEqual(placar(file()).p.read(NOW).pessoas, [], "uma CronologIA antiga: ninguém (os botões neutros)");
    assert.deepEqual(placar(file({ ...j, resolvia: false })).p.read(NOW).pessoas.length, 2, "com a integração desligada lá, as cores continuam");
    t.mock.timers.enable({ apis: ["Date"], now: NOW });
    assert.deepEqual(placar(j).p.view("user-ana").pessoas.map((p) => p.cor), ["rosa", "ouro"]);
  });

  it("no CronologIA: no file, broken file, another app, or a file older than 2 hours", () => {
    assert.equal(placar(null).p.read(NOW), null);
    assert.equal(placar("{broken").p.read(NOW), null);
    assert.equal(placar(file({ app: "EconomIA" })).p.read(NOW), null);
    assert.equal(placar(file({ gravado_em: "ontem" })).p.read(NOW), null);
    assert.equal(placar(file({ gravado_em: new Date(NOW - 2 * HOUR).toISOString() })).p.read(NOW), null);
    assert.ok(placar(file({ gravado_em: new Date(NOW - 2 * HOUR + 1000).toISOString() })).p.read(NOW));
  });
  it("2.185.5: a CronologIA that takes what waited for it (recados) is still there for 2 days: its tasks stay its own", () => {
    const fechada = (horas, recados) => {
      const { p } = placar(file({ gravado_em: new Date(NOW - horas * HOUR).toISOString(), recados }));
      const v = p.read(NOW);
      return v && [v.ativo, Object.keys(v.espelho).length > 0];
    };
    assert.deepEqual([fechada(5, true), fechada(47.9, true), fechada(48, true)], [[true, true], [true, true], null]);
    assert.deepEqual([fechada(5), fechada(5, "sim"), fechada(5, false)], [null, null, null], "one of before: 2 hours, as always");
  });

  it("active only with participants and the scoreboard on", () => {
    assert.equal(placar(file({ placar: { ativo: true, participantes: [] } })).p.read(NOW).ativo, false);
    assert.equal(placar(file({ placar: { ativo: false, participantes: ["Ana"] } })).p.read(NOW).ativo, false);
    const bare = placar(file({ placar: null, espelho: null, versao: undefined })).p.read(NOW);
    assert.deepEqual(bare, { versao: "", ativo: false, desligado: false, periodo: "semana", participantes: [], usuarios: {}, espelho: {}, donos: null, tela: "", pessoas: [] });
  });

  it("2.153.0: the calendar and the event of each mirrored task (cal, ev) and the screen of the CronologIA (tela)", () => {
    const esp = { "todo.casa": { a: { pontos: 5, tipo: "rotina", cal: "calendar.casa", ev: " uid-ev " }, b: { pontos: 1, cal: "calendar.Casa X", ev: "e" }, c: { pontos: 1, cal: "calendar.casa", ev: "  " }, d: { pontos: 1, cal: "calendar.casa", ev: 7 }, e: { pontos: 1, cal: "calendar.casa", ev: "v".repeat(400) } } };
    const v = placar(file({ espelho: esp, tela: "/api/hassio_ingress/AbC_12-x" })).p.read(NOW);
    assert.deepEqual(v.espelho["todo.casa"].a, { pontos: 5, tipo: "rotina", cal: "calendar.casa", ev: "uid-ev" });
    for (const k of ["b", "c", "d"]) assert.deepEqual(v.espelho["todo.casa"][k], { pontos: 1, tipo: "manutencao" }, `${k}: without a valid calendar and event, nothing to open`);
    assert.equal(v.espelho["todo.casa"].e.ev.length, 300);
    assert.equal(v.tela, "/api/hassio_ingress/AbC_12-x");
    for (const tela of ["https://outro/api/hassio_ingress/x", "/api/hassio_ingress/a/b", 7, "/app/cronologia"]) assert.equal(placar(file({ tela })).p.read(NOW).tela, "", String(tela));
    // the view (the screen) gets the tela of the CronologIA too
    const { p } = placar(file({ tela: "/api/hassio_ingress/AbC_12-x" }));
    p.read(NOW);
    p.cache.at = Date.now();
    assert.equal(p.view("user-ana").tela, "/api/hassio_ingress/AbC_12-x");
  });

  it("the CronologIA turned the ResolvIA off: no points and nothing mirrored", () => {
    const v = placar(file({ resolvia: false })).p.read(NOW);
    assert.equal(v.desligado, true);
    assert.equal(v.ativo, false);
    assert.deepEqual(v.espelho, {});
    assert.deepEqual(v.participantes, ["Ana", "José", "P".repeat(40)], "the people are still shown");
  });

  it("keeps what it read for 15 seconds", () => {
    const { p, write } = placar(file());
    assert.equal(p.read(NOW).periodo, "quinzena");
    write(file({ placar: { ativo: true, periodo: "mes", participantes: ["Ana"] } }));
    assert.equal(p.read(NOW + 14_999).periodo, "quinzena");
    assert.equal(p.read(NOW + 15_000).periodo, "mes");
  });

  it("caches 'no CronologIA' too, then notices it once installed", () => {
    const { p, write } = placar(null);
    assert.equal(p.read(NOW), null);
    write(file());
    assert.equal(p.read(NOW + 1000), null);
    assert.ok(p.read(NOW + 16_000));
  });
});

describe("Placar helpers (use the current time)", () => {
  it("view: the scoreboard without the user map and the mirror, plus who I am", (t) => {
    t.mock.timers.enable({ apis: ["Date"], now: NOW });
    const { p } = placar(file());
    const v = p.view("user-jose");
    assert.equal(v.eu, "José");
    assert.equal("usuarios" in v, false);
    assert.equal("espelho" in v, false);
    assert.equal("donos" in v, false);
    assert.equal(p.view("user-x").eu, null);
    assert.equal(p.view(null).eu, null);
    assert.equal(placar(null).p.view("user-ana"), null);
  });

  it("participant: finds a person ignoring case and accents", (t) => {
    t.mock.timers.enable({ apis: ["Date"], now: NOW });
    const { p } = placar(file());
    assert.equal(p.participant("jose"), "José");
    assert.equal(p.participant("  ANA "), "Ana");
    assert.equal(p.participant("Maria"), null);
    assert.equal(p.participant(""), null);
    assert.equal(placar(file({ placar: { ativo: false, participantes: ["Ana"] } })).p.participant("Ana"), null, "scoreboard off");
  });

  it("mirrored: a task the CronologIA keeps here", (t) => {
    t.mock.timers.enable({ apis: ["Date"], now: NOW });
    const { p } = placar(file());
    assert.deepEqual(p.mirrored("todo.casa", "uid-1"), { pontos: 10, tipo: "rotina" });
    assert.equal(p.mirrored("todo.casa", "nada"), null);
    assert.equal(p.mirrored("todo.outra", "uid-1"), null);
    assert.equal(placar(null).p.mirrored("todo.casa", "uid-1"), null);
  });

  it("2.185.5: doCronologia: a de só uma vez que saiu da lista ao ser feita vale por meia hora, para o «Quem fez?» respondido depois", (t) => {
    t.mock.timers.enable({ apis: ["Date"], now: NOW });
    const { p, write } = placar(file());
    const daUm = () => p.doCronologia("todo.casa", "uid-1");
    const passa = (ms) => t.mock.timers.setTime(Date.now() + ms);
    assert.deepEqual(daUm(), { pontos: 10, tipo: "rotina" });
    passa(16000);
    write(file({ espelho: {} }));
    assert.deepEqual([daUm(), p.mirrored("todo.casa", "uid-1"), p.doCronologia("todo.casa", "nada")], [{ pontos: 10, tipo: "rotina" }, null, null]);
    passa(16000);
    write("{"); // o arquivo pela metade: o que se sabia fica
    assert.deepEqual(daUm(), { pontos: 10, tipo: "rotina" });
    passa(SAIU_MS);
    write(file({ espelho: {}, gravado_em: new Date(Date.now()).toISOString() }));
    assert.equal(daUm(), null);
    // de volta à lista, vale a de agora; com a integração desligada lá, nenhuma
    const agora = (over) => (passa(16000), write(file({ gravado_em: new Date(Date.now()).toISOString(), ...over })));
    agora({ espelho: { "todo.casa": { "uid-1": { pontos: 5, tipo: "rotina" } } } });
    assert.deepEqual(daUm(), { pontos: 5, tipo: "rotina" });
    agora({ espelho: {} });
    assert.deepEqual(daUm(), { pontos: 5, tipo: "rotina" });
    agora({ resolvia: false });
    assert.equal(daUm(), null);
  });
});

describe("revisão: the key of the points to undo (concluir 23h50, desfazer 00h10)", () => {
  it("within an hour, the key the completion gave; after it, today's key, as always", () => {
    const relogio = { t: new Date(2026, 10, 2, 23, 50).getTime() };
    const c = new ChavesDadas(() => relogio.t);
    assert.equal(DESFAZER_MS, HOUR);
    c.dar("todo.casa|u1", "resolvia|todo.casa|u1|2026-11-02");
    relogio.t += 20 * 60_000; // 00h10 do dia 3
    assert.equal(c.desfazer("todo.casa|u1", "resolvia|todo.casa|u1|2026-11-03"), "resolvia|todo.casa|u1|2026-11-02");
    assert.equal(c.desfazer("todo.casa|u1", "resolvia|todo.casa|u1|2026-11-03"), "resolvia|todo.casa|u1|2026-11-03", "undone once: then today's");
    c.dar("todo.casa|u2", "resolvia|todo.casa|u2|2026-11-03");
    relogio.t += HOUR;
    assert.equal(c.desfazer("todo.casa|u2", "hoje"), "hoje", "an hour later: today's key");
    // the old ones go when another is given
    c.dar("todo.casa|u3", "k3");
    relogio.t += HOUR;
    c.dar("todo.casa|u4", "k4");
    assert.deepEqual([...c.dadas.keys()], ["todo.casa|u4"]);
    assert.equal(typeof new ChavesDadas().now(), "number");
  });
});
