// frontend/src/photos.js, 2.161.0 (Anexos; o dono: «Pode fazer conforme todas suas sugestões»): each attachment in a row
// with its name, type, size and date; Baixar; Apagar, confirmed; Ler com a IA (suggestions the person uses one by one);
// Mandar ao Gemini Notebook, only while the CorrerIA is connected to it. Invented files only.
import "./_lit.mjs";
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { text, click, render, fakeHass, hostOf, controls } from "./_lit.mjs";
import { PhotosMixin, tamanho, dataDe, MAX_ANEXO } from "../frontend/src/photos.js";

const P = "0123456789abcdef.pdf";
const J = "fedcba9876543210.jpg";
const EM = new Date(2026, 11, 13, 10).getTime();
const Panel = hostOf(PhotosMixin);
const painel = (answers = {}) => {
  const p = new Panel(fakeHass(answers));
  p._photos = {};
  p.hass.resolvia = { photoUrl: (f) => `api/photo/${f}` };
  p._anexoInfo = { [P]: { nome: "conta-de-luz.pdf", tipo: "PDF", tam: 120 * 1024, em: EM }, [J]: { nome: "", tipo: "JPG", tam: 2.5 * 1024 * 1024, em: EM } };
  p._form = { summary: "Pagar a luz", photos: [P, J], photosOrig: [P], photosAt: { list: "todo.casa", summary: "Pagar a luz" } };
  return p;
};
const row = (p, file) => p._renderAnexo(p._form, file, p._form.photos.indexOf(file));

describe("anexos: the row", () => {
  it("the name, type · size · date; the PDF opens in a new tab, the photo big; Baixar with the name", () => {
    const p = painel();
    assert.match(text(row(p, P)), /^conta-de-luz\.pdf PDF · 120 KB · 13\/12\/2026 Baixar Ler com a IA Apagar$/);
    assert.match(text(row(p, J)), /^Foto 2 JPG · 2,5 MB · 13\/12\/2026 Baixar/);
    const html = render(row(p, P)).html;
    assert.match(html, /href="api\/photo\/0123456789abcdef\.pdf" target="_blank"/);
    assert.match(html, /href="api\/photo\/0123456789abcdef\.pdf\?baixar=1" download="conta-de-luz\.pdf"/);
    click(row(p, J), "Abrir a foto 2");
    assert.equal(p._photoView, J);
    // unknown (a photo of before 2.161.0): by the file; the preview (a blob): Baixar the blob, no Ler com a IA
    p._anexoInfo = {};
    assert.match(text(row(p, P)), /^PDF 1 PDF Baixar/);
    p._form.photos = ["blob:x"];
    assert.match(render(row(p, "blob:x")).html, /href="blob:x" download="Foto 1"/);
    assert.doesNotMatch(text(row(p, "blob:x")), /Ler com a IA/);
    p.hass.resolvia = {};
    assert.doesNotMatch(text(p._renderAnexo(p._form, P, 0)), /Baixar/, "no address: no Baixar");
  });

  it("Ler com a IA only with Usar IA on; Mandar ao Gemini Notebook only connected, and only a saved one; its state", () => {
    const p = painel();
    p._app_.ai_off = true;
    assert.doesNotMatch(text(row(p, P)), /Ler com a IA/);
    p._app_.ai_off = false;
    p._nb = { conectado: true, anexos: { [P]: { estado: "enviado", texto: "Enviado ao Gemini Notebook em 13/12" }, [J]: { estado: "erro", texto: "Não foi enviado: cota" } } };
    assert.match(text(row(p, P)), /Enviado ao Gemini Notebook em 13\/12 Baixar Ler com a IA Mandar ao Gemini Notebook Apagar/);
    assert.doesNotMatch(text(row(p, J)), /Mandar ao Gemini Notebook/, "not saved yet");
    assert.match(render(row(p, J)).html, /class="anexo-nb erro"/);
    p._nb = { conectado: false, anexos: {} };
    assert.doesNotMatch(text(row(p, P)), /Mandar/);
  });

  it("the helpers: size and date", () => {
    assert.deepEqual([tamanho(0), tamanho(10), tamanho(1536), tamanho(1024 * 1024 * 15)], ["", "1 KB", "2 KB", "15,0 MB"]);
    assert.deepEqual([dataDe(0), dataDe(EM)], ["", "13/12/2026"]);
  });
});

describe("anexos: Apagar, confirmed", () => {
  it("first the question; Cancelar keeps it; a saved one leaves the task now", async () => {
    const p = painel({ "resolvia/photos/set": (m) => ({ photos: { [m.entity_id]: { "pagar a luz": m.photos } }, info: {}, notebook: { conectado: false, anexos: {} } }) });
    click(row(p, P), "Apagar o anexo 1");
    assert.equal(p._form.anexoApagar, P);
    assert.match(text(row(p, P)), /Apagar conta-de-luz\.pdf\? O anexo sai do item agora\. Cancelar Apagar$/);
    click(row(p, P), "Cancelar");
    assert.equal(p._form.anexoApagar, null);
    p._form.anexoApagar = P;
    p._form.anexoSug = { file: P, titulo: "X" };
    const confirma = controls(row(p, P)).filter((c) => /btn danger/.test(c.attrs));
    assert.equal(confirma.length, 1);
    await p._apagarAnexo(P);
    assert.deepEqual([p._form.photos, p._form.photosOrig, p._form.anexoSug], [[J], [], null]);
    assert.deepEqual(p.hass.calls.pop(), { type: "resolvia/photos/set", entity_id: "todo.casa", summary: "Pagar a luz", photos: [], antes: [P] });
    assert.deepEqual(p.toasts, ["Anexo apagado"]);
  });

  it("one not saved yet goes from the server now; one only of this screen, nothing to ask; a refusal is left to the sweep", async () => {
    const p = painel({ "resolvia/anexos/apagar": null });
    p._form.anexoApagar = J;
    assert.match(text(row(p, J)), /O anexo ainda não foi salvo/);
    await p._apagarAnexo(J);
    assert.deepEqual(p.hass.calls.pop(), { type: "resolvia/anexos/apagar", file: J });
    assert.deepEqual(p._form.photos, [P]);
    const q = painel();
    q._form.photos = ["blob:x"];
    await q._apagarAnexo("blob:x");
    assert.equal(q.hass.calls.length, 0);
    const r = painel({ "resolvia/anexos/apagar": new Error("caiu") });
    await r._apagarAnexo(J);
    assert.deepEqual(r.toasts, ["Anexo apagado"]);
    r._form = null;
    await r._apagarAnexo(J);
  });
});

describe("anexos: Ler com a IA", () => {
  it("suggestions under the attachment; Usar puts each one in its field; Fechar", async () => {
    const p = painel({ "resolvia/anexos/ler": { sugestoes: { titulo: "Pagar a conta de luz", prazo: "2027-01-10" }, provider: "IA" } });
    const lendo = p._lerAnexo(P);
    assert.equal(p._form.anexoLendo, P);
    assert.match(text(row(p, P)), /Lendo…/);
    await p._lerAnexo(J); // one at a time
    await lendo;
    assert.deepEqual(p.hass.calls.map((c) => c.type), ["resolvia/anexos/ler"]);
    assert.match(text(row(p, P)), /Sugestões da IA Item: Pagar a conta de luz Usar Prazo: 10\/01\/2027 Usar Fechar$/);
    click(row(p, P), "Usar o item sugerido");
    assert.deepEqual([p._form.summary, p._form.anexoSug], ["Pagar a conta de luz", { file: P, prazo: "2027-01-10" }]);
    click(row(p, P), "Usar o prazo sugerido");
    assert.deepEqual([p._form.date, p._form.anexoSug], ["2027-01-10", null]);
    p._usarSugestao("titulo"); // nothing left: nothing happens
    p._form.anexoSug = { file: P, titulo: "X" };
    click(row(p, P), "Fechar");
    assert.equal(p._form.anexoSug, null);
  });

  it("Controlar prazos off: no prazo; nothing found: it says so; an error: it says it", async () => {
    const p = painel({ "resolvia/anexos/ler": { sugestoes: { prazo: "2027-01-10" } } });
    p._app_.due_off = true;
    await p._lerAnexo(P);
    assert.deepEqual([p._form.anexoSug, p._form.anexoLendo], [null, null]);
    assert.deepEqual(p.toasts, ["A IA não achou o nome nem o prazo nesse anexo"]);
    const q = painel({ "resolvia/anexos/ler": new Error("A IA está desligada. Ligue em Mais › Configurações › Integrações › Usar IA.") });
    await q._lerAnexo(P);
    assert.deepEqual([q.toasts, q._form.anexoLendo], [["A IA está desligada. Ligue em Mais › Configurações › Integrações › Usar IA."], null]);
    const r = painel({ "resolvia/anexos/ler": new Error("") });
    await r._lerAnexo(P);
    assert.deepEqual(r.toasts, ["A IA não conseguiu ler o anexo. Tente de novo."]);
    const s = painel({ "resolvia/anexos/ler": {} });
    s._form = null;
    await s._lerAnexo(P);
    assert.equal(s.hass.calls.length, 0);
  });
});

describe("anexos: Mandar ao Gemini Notebook", () => {
  it("goes with the name of the task; the state comes back; a refusal is said", async () => {
    const p = painel({ "resolvia/notebook/mandar": { notebook: { conectado: true, anexos: { [P]: { estado: "fila", texto: "Na fila do CorrerIA" } } } } });
    p._nb = { conectado: true, anexos: {} };
    click(row(p, P), "Mandar ao Gemini Notebook");
    await new Promise((r) => setTimeout(r, 0));
    assert.deepEqual(p.hass.calls.pop(), { type: "resolvia/notebook/mandar", file: P, titulo: "Pagar a luz" });
    assert.match(text(row(p, P)), /Na fila do CorrerIA/);
    assert.deepEqual(p.toasts, ["Na fila do CorrerIA para o Gemini Notebook"]);
    const q = painel({ "resolvia/notebook/mandar": new Error("") });
    q._form = null;
    await q._mandarAnexo(P);
    assert.deepEqual(q.hass.calls.pop(), { type: "resolvia/notebook/mandar", file: P, titulo: "" });
    assert.deepEqual(q.toasts, ["Não consegui mandar ao Gemini Notebook. Tente de novo."]);
    const r = painel({ "resolvia/notebook/mandar": {} });
    await r._mandarAnexo(P);
    assert.deepEqual(r.toasts, ["Na fila do CorrerIA para o Gemini Notebook"]);
  });
});

describe("anexos: sending a PDF and what the server says", () => {
  it("a PDF over 15 MB is refused before going; the info and the Gemini Notebook come with the photos", async () => {
    const p = painel({ "resolvia/photos/get": { photos: { "todo.casa": { "pagar a luz": [P] } }, info: { [P]: { nome: "x.pdf", tipo: "PDF", tam: 1, em: 1 } }, notebook: { conectado: true, anexos: {} } } });
    p.hass.resolvia.uploadPhoto = async () => P;
    p._form = { photos: [] };
    await p._addPhotoFiles([{ type: "application/pdf", name: "grande.pdf", size: MAX_ANEXO + 1 }]);
    assert.deepEqual([p._form.photos, p.toasts], [[], ["O arquivo é grande demais (até 15 MB)."]]);
    await p._loadPhotos();
    assert.deepEqual([p._photosOf("todo.casa", "Pagar a luz"), p._anexo(P).nome, p._nb.conectado], [[P], "x.pdf", true]);
    p._takePhotos(null);
    assert.deepEqual(p._photos, {});
    assert.equal(text(p._renderPhotoTag("todo.casa", { summary: "Pagar a luz" })), "");
  });
});
