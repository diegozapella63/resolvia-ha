// A Conversa do ResolvIA (frontend/src/chat-panel.js e a janela, frontend/src/chat.js): o que cada botão da janela faz
// no painel, onde a pessoa está dito para a IA em cada tela, o que vai para a IA de cada lista e os casos de borda de
// mandar, dos cartões, do microfone e dos arquivos (fora o que o frontend-chat-context.test.mjs e o frontend-chat.test.mjs
// já conferem).
import "./_lit.mjs";
import { describe, it, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { fakeHass, hostOf, click, fire, labels, render, text } from "./_lit.mjs";
import { ChatMixin } from "../frontend/src/chat-panel.js";
import { renderChat, chatFiles, chatAberto, chatFresh } from "../frontend/src/chat.js";
import { F } from "../frontend/src/util.js";

const { html, nothing } = await import("../frontend/vendor/lit-all.min.js");

const CASA = () => ({ id: "todo.casa", name: "Casa", features: F.CREATE | F.DUE_DATE, items: [
  { uid: "1", summary: "Regar as plantas", status: "needs_action", due: "2020-03-02" },
  { uid: "2", summary: "Trocar a lâmpada", status: "needs_action" },
  { uid: "3", status: "completed" },
] });

const Panel = hostOf(ChatMixin);
function panel({ view = { name: "home" }, lists = [CASA()], answers = {} } = {}) {
  const p = new Panel(fakeHass(answers));
  p._view = () => view;
  p._visible = () => lists.filter((l) => !l.hidden);
  p._list = (id) => lists.find((l) => l.id === id) || null;
  p._roomIdsOf = () => [];
  p._roomName = () => "";
  p._equipIdsOf = () => [];
  p._equipOf = () => null;
  p._externalOf = () => null;
  p._isHaAndroid = () => false;
  return p;
}

let kept;
beforeEach(() => {
  kept = {};
  globalThis.sessionStorage = { getItem: (k) => (k in kept ? kept[k] : null), setItem: (k, v) => (kept[k] = v) };
  globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
  chatFresh();
});

describe("Conversa: onde a pessoa está, dito para a IA", () => {
  it("cada tela com as suas palavras", () => {
    const tela = (view, more = {}) => Object.assign(panel({ view }), more)._chatScreen();
    assert.equal(tela({ name: "list", id: "todo.casa" }), 'a lista "Casa"');
    assert.equal(tela({ name: "list", id: "todo.sumiu" }), "uma lista", "a lista que saiu enquanto a tela estava aberta");
    assert.equal(tela({ name: "search" }), "Tarefas");
    assert.equal(tela({ name: "search" }, { _query: "lâmpada" }), 'Tarefas, procurando "lâmpada"');
    assert.match(tela({ name: "lists" }), /^Listas \(todas as listas/);
    assert.match(tela({ name: "more" }), /^Mais \(o menu: Listas, Gráficos, Relatório, Configurações e Sobre\)/);
    assert.match(tela({ name: "sobre" }), /^Mais › Sobre \(CorrerIA Code/);
    assert.match(tela({ name: "listas" }), /^Mais › Listas \(nome, cor, ícone/);
    assert.equal(tela({ name: "graficos" }, { _chartsLine: () => "Itens pendentes por lista." }), "Mais › Gráficos (gráficos dos itens pendentes por lista)");
    assert.match(tela({ name: "relatorio" }), /^Mais › Relatório \(o que falta fazer nas listas/, "2.185.0: não é mais o Agora");
    assert.match(tela({ name: "config" }), /^Mais › Configurações \(integrações, dados, aparência/);
    assert.match(tela({ name: "home" }), /o que está atrasado, o que vence hoje/);
    const semPrazos = panel();
    semPrazos._app_.due_off = true;
    assert.equal(semPrazos._chatScreen(), "Agora, o início (por onde começar)", "sem Controlar prazos, nada de atrasado");
  });
});

describe("Conversa: o que vai para a IA de cada item", () => {
  it("o item sem nome, a lista sem itens, o equipamento que saiu, o serviço externo marcado só como sim e a repetição de cada jeito", () => {
    const vazia = { id: "todo.vazia", name: "Vazia", features: F.CREATE };
    const p = panel({ lists: [CASA(), vazia] });
    p._pointsOf = () => undefined;
    p._equipIdsOf = (_l, s) => (s === "Trocar a lâmpada" ? ["e1", "e2"] : []);
    p._equipOf = (id) => (id === "e1" ? { nome: "Lustre" } : null);
    p._externalOf = (_l, s) => (s === "Trocar a lâmpada" ? true : null);
    p._ruleFor = (_l, i) => (i.uid === "1" ? { tipo: "semana", dias: [1] } : i.uid === "2" ? { days: 1 } : null);
    const c = p._chatContext();
    const [casa, v] = c.listas;
    assert.equal(c.eu, "", "sem placar nem login: ninguém");
    assert.deepEqual(casa.concluidas_itens, [], "a concluída sem nome não vai");
    assert.deepEqual(casa.itens.map((i) => [i.texto, i.pontos, i.equipamento, i.externo, i.repete]), [
      ["Regar as plantas", 0, "", "", "repete toda segunda"],
      ["Trocar a lâmpada", 0, "Lustre", "sim", "volta 1 dia depois de concluída"],
    ]);
    assert.deepEqual([v.nome, v.pendentes, v.concluidas, v.itens], ["Vazia", 0, 0, []]);
    const semPontos = panel();
    assert.equal(semPontos._chatContext().listas[0].itens[0].pontos, 0, "sem o mixin dos pontos: 0");
  });
});

describe("Conversa: os botões da janela fazem o que dizem no painel", () => {
  it("Nova conversa, Fechar, escrever, Enter, Fazer, Tentar de novo, Fazer todas, o clipe e o X de um arquivo", () => {
    const p = panel();
    const did = [];
    p._chatSend = (t) => did.push(["enviar", t]);
    p._chatDo = (k, j) => did.push(["fazer", k, j]);
    p._chatDoAll = (k) => did.push(["todas", k]);
    p._chatAttach = (kind) => did.push(["anexar", kind]);
    p._chat = { messages: [{ role: "user", text: "o que falta?" }, { role: "ia", text: "Isto:", actions: [
      { label: 'Adicionar "Pão" em Casa', icon: "nao-existe", state: "todo" },
      { label: 'Concluir "Regar as plantas" em Casa', icon: "check", state: "failed", note: "Não deu certo." },
    ] }], draft: "", busy: false, error: "", rec: null };
    p._sheet = "chat";
    let v = p._renderChatSheet();
    assert.match(text(v), /Fazer todas \(2\)/);
    assert.match(text(v), /Não deu certo\./);
    fire(v, "Mensagem para a IA", "input", { target: { value: "e a lâmpada?" } });
    assert.equal(p._chatState().draft, "e a lâmpada?");
    v = p._renderChatSheet();
    fire(v, "Mensagem para a IA", "keydown", { key: "Enter" });
    click(v, "Fazer");
    click(v, "Tentar de novo");
    click(v, "Fazer todas (2)");
    assert.deepEqual(did, [["enviar", "e a lâmpada?"], ["fazer", 1, 0], ["fazer", 1, 1], ["todas", 1]]);
    // o clipe: o menu abre (a tela é desenhada de novo) e cada escolha vai para o painel
    const antes = p.updates;
    click(v, "Anexar");
    assert.ok(p.updates > antes, "o painel desenha a janela de novo");
    assert.equal(chatAberto(), true, "o menu do clipe aberto: o Voltar fecha ele primeiro");
    click(p._renderChatSheet(), "Tirar foto");
    assert.equal(chatAberto(), false);
    click(p._renderChatSheet(), "Anexar");
    click(p._renderChatSheet(), "Escolher fotos");
    click(p._renderChatSheet(), "Anexar");
    click(p._renderChatSheet(), "Escolher arquivo");
    assert.deepEqual(did.slice(4), [["anexar", "camera"], ["anexar", "fotos"], ["anexar", "arquivo"]]);
    // um arquivo escolhido, numa conversa guardada de antes (sem a lista dos arquivos): o X tira
    p._chat = { ...p._chat, files: undefined };
    assert.doesNotThrow(() => p._renderChatSheet());
    p._chat.files = [{ nome: "nota.pdf", pdf: true }];
    click(p._renderChatSheet(), "Tirar nota.pdf");
    assert.deepEqual(p._chatState().files, []);
    click(p._renderChatSheet(), "Nova conversa");
    assert.deepEqual([p._chatState().messages, p._chatState().error], [[], ""]);
    p._sheet = "chat";
    click(p._renderChatSheet(), "Fechar");
    assert.equal(p._sheet, null);
  });

  it("o microfone: Falar começa a ouvir; ouvindo, o Pronto e o Cancelar (sem o clipe)", () => {
    const desc = Object.getOwnPropertyDescriptor(globalThis.navigator, "mediaDevices");
    Object.defineProperty(globalThis.navigator, "mediaDevices", { value: { getUserMedia() {} }, configurable: true });
    try {
      const p = panel();
      const did = [];
      p._chatMic = () => did.push("mic");
      p._chatMicCancel = () => did.push("cancelar");
      p._voice = { ready: true };
      let v = p._renderChatSheet();
      click(v, "Falar");
      p._chat = { ...p._chatState(), rec: "on" };
      v = p._renderChatSheet();
      assert.ok(!labels(v).includes("Anexar"), "ouvindo, o clipe dá lugar ao Cancelar");
      click(v, "Pronto: enviar o que falei");
      click(v, "Cancelar: não enviar o que falei");
      assert.deepEqual(did, ["mic", "mic", "cancelar"]);
    } finally {
      if (desc) Object.defineProperty(globalThis.navigator, "mediaDevices", desc);
      else delete globalThis.navigator.mediaDevices;
    }
    assert.equal(panel()._micOk(), false, "sem microfone (http): não");
  });
});

describe("Conversa: mandar, os cartões e o microfone, nos casos de borda", () => {
  let revoked;
  const urlRevoke = URL.revokeObjectURL;
  beforeEach(() => {
    revoked = [];
    URL.revokeObjectURL = (u) => revoked.push(u);
  });
  afterEach(() => {
    URL.revokeObjectURL = urlRevoke;
  });

  it("pensando, um segundo envio não sai", async () => {
    const p = panel({ answers: { "resolvia/ai/chat": () => ({ reply: "x" }) } });
    p._chat = { ...p._chatState(), busy: true };
    await p._chatSend("de novo");
    assert.equal(p.hass.calls.length, 0);
  });

  it("a foto enviada libera a prévia; a resposta sem texto nem cartões; os cartões de antes vão como texto para a IA", async () => {
    const p = panel({ answers: { "resolvia/ai/chat": () => ({}) } });
    const got = [];
    p.hass.resolvia.chat = async (b) => (got.push(b), { reply: "Vi." });
    p._chat = { messages: [{ role: "ia", actions: [{ label: "Adicionar Pão" }, { label: "Concluir Regar" }] }, { role: "ia" }], draft: "", busy: false, error: "", rec: null };
    await p._chatSend("e agora?");
    assert.equal(got.length, 0, "sem arquivos, pelo WebSocket");
    assert.deepEqual(p.hass.calls[0].messages.slice(0, 2), [{ role: "ia", text: "Adicionar Pão; Concluir Regar" }, { role: "ia", text: "" }]);
    const ia = p._chatState().messages.at(-1);
    assert.deepEqual([ia.role, ia.text, ia.actions], ["ia", "", []], "a resposta vazia: um balão sem texto nem cartões");
    p._chat = { ...p._chatState(), files: [{ nome: "Foto 1.jpg", data: "QUJD", mime: "image/jpeg", url: "blob:1" }, { nome: "nota.pdf", data: "UERG", mime: "application/pdf", url: "" }] };
    await p._chatSend("e esta foto?");
    assert.deepEqual(revoked, ["blob:1"], "só a foto tinha prévia");
    assert.deepEqual(got[0].files.map((f) => f.nome), ["Foto 1.jpg", "nota.pdf"]);
    assert.equal(p._chatState().messages.at(-1).text, "Vi.");
  });

  it("o cartão sem prazo; o Adicionar que falha diz que não deu certo; a lista sem itens; uma mensagem que não existe", async () => {
    const p = panel({ lists: [CASA(), { id: "todo.nova", name: "Nova", features: F.CREATE }] });
    assert.equal(p._chatLabel({ tipo: "adicionar", item: "Pão", nome: "Casa" }), 'Adicionar "Pão" em Casa');
    const adds = [];
    p._addFull = async (l, f) => (adds.push([l.id, f.summary, f.date]), false);
    p._chat = { messages: [{ role: "user", text: "oi" }, { role: "ia", text: "", actions: [
      { tipo: "adicionar", lista: "todo.casa", item: "Pão", state: "todo" },
      { tipo: "concluir", lista: "todo.nova", item: "Algo", state: "todo" },
    ] }], draft: "", busy: false, error: "", rec: null, files: [] };
    await p._chatDoAll(1);
    assert.deepEqual(adds, [["todo.casa", "Pão", null]], "sem prazo: sem data");
    assert.deepEqual(p._chatState().messages[1].actions.map((a) => [a.state, a.note]), [["failed", "Não deu certo."], ["failed", "Esse item não está mais pendente."]]);
    assert.deepEqual(p._chatState().messages[0], { role: "user", text: "oi" }, "as outras mensagens ficam como estavam");
    await p._chatDoAll(7);
    p._chat.messages[1].actions[0].state = "doing";
    await p._chatDo(1, 0);
    assert.equal(adds.length, 1, "o cartão que já está fazendo não faz de novo");
  });

  it("o microfone que falha sem motivo diz que não transcreveu; a fala vazia não manda nada", async () => {
    const p = panel();
    p.hass.resolvia.voiceText = async () => {
      throw new Error("");
    };
    p._chatRec = { stop: () => new Int16Array(16000) };
    p._chat = { ...p._chatState(), rec: "on" };
    await p._chatMic();
    assert.equal(p._chatState().error, "Não consegui transcrever. Tente de novo.");
    p.hass.resolvia.voiceText = async () => null;
    p._chatRec = { stop: () => new Int16Array(16000) };
    p._chat = { ...p._chatState(), rec: "on", error: "" };
    await p._chatMic();
    assert.deepEqual([p._chatState().busy, p._chatState().messages.length], [false, 0]);
    p._chat = { ...p._chatState(), rec: "starting" };
    await p._chatMic();
    assert.equal(p._chatState().rec, "starting", "abrindo o microfone, outro toque não faz nada");
  });

  it("os arquivos numa conversa guardada sem a lista deles; a foto da câmera com a Conversa já aberta", async () => {
    const p = panel();
    p._chat = { messages: [], draft: "", busy: false, error: "", rec: null };
    await p._chatAddFiles([{ name: "planilha.ods", type: "application/vnd.oasis.opendocument.spreadsheet" }]);
    assert.deepEqual(p._chatState().files, []);
    p._chat = { messages: [], draft: "", busy: false, error: "", rec: null };
    p._sheet = "chat";
    let opened = 0;
    p._openChat = () => opened++;
    p._chatAddShots([{ data: "QQ", url: "blob:a", mime: "image/png" }]);
    assert.deepEqual(p._chatState().files.map((f) => [f.nome, f.mime]), [["Foto 1.jpg", "image/png"]]);
    assert.equal(opened, 0, "a Conversa já estava aberta");
  });

  it("depois de desenhar: fora da Conversa nada rola; sem o histórico na tela, nada quebra", () => {
    const p = panel();
    const log = { scrollTop: 0, scrollHeight: 500 };
    p.renderRoot = { querySelector: () => log };
    p._chatScroll = true;
    p._sheet = "item";
    p._chatAfterRender();
    assert.deepEqual([log.scrollTop, p._chatScroll], [0, true]);
    p._sheet = "chat";
    p.renderRoot = { querySelector: () => null };
    assert.doesNotThrow(() => p._chatAfterRender());
    assert.equal(p._chatScroll, false);
  });
});

describe("Conversa, a janela (chat.js): os casos de borda", () => {
  const icon = (n) => html`<svg data-ic=${n}></svg>`;
  const base = (over = {}) => ({ lit: { html, nothing }, icon, onDraft() {}, onSend() {}, onMic() {}, onMicCancel() {}, onAction() {}, onAll() {}, onClear() {}, onClose() {}, ...over });

  it("sem o onRedraw nem o onFileRemove do app, os toques não quebram", () => {
    const v = renderChat(base({ messages: [{ role: "user", text: "oi" }], onAttach: () => {}, files: [{ nome: "a.jpg", url: "blob:a" }] }));
    assert.doesNotThrow(() => click(v, "Anexar"));
    assert.doesNotThrow(() => click(v, "Tirar a.jpg"));
    chatFresh();
  });

  it("sem perguntas nem app, a conversa vazia fica vazia; o cartão sem estado é um a fazer; uma mensagem só com cartões", () => {
    const vazia = render(renderChat(base())).html;
    assert.ok(!/chat-empty|chat-ex/.test(vazia), "nada no meio");
    const v = renderChat(base({ messages: [{ role: "ia", actions: [{ label: "Adicionar Pão", icon: "plus" }, { label: "Feito já", state: "done" }] }] }));
    assert.match(render(v).html, /class="chat-act todo"/);
    assert.ok(!labels(v).some((l) => /^Fazer todas/.test(l)), "um só a fazer: sem o Fazer todas");
    assert.ok(!/chat-bubble/.test(render(v).html), "sem texto, sem balão");
  });

  it("Editar perguntas: o Adicionar pelo botão limpa o campo; a nova escrita e não adicionada entra no Pronto", () => {
    const saved = new Map();
    globalThis.localStorage = { getItem: (k) => (saved.has(k) ? saved.get(k) : null), setItem: (k, v) => saved.set(k, v), removeItem: (k) => saved.delete(k) };
    const props = base({ app: "cob", examples: ["Uma?"], models: [], onRedraw: () => {} });
    click(renderChat(props), "Editar perguntas");
    let v = renderChat(props);
    fire(v, "Nova pergunta", "input", { target: { value: "Duas?" } });
    const campo = { value: "Duas?" };
    click(v, "Adicionar", { currentTarget: { closest: () => ({ querySelector: () => campo }) } });
    assert.equal(campo.value, "", "o campo fica vazio para a próxima");
    v = renderChat(props);
    fire(v, "Nova pergunta", "input", { target: { value: "  Três?  " } });
    click(v, "Adicionar", { currentTarget: { closest: () => null } });
    v = renderChat(props);
    fire(v, "Nova pergunta", "input", { target: { value: "Quatro?" } });
    click(v, "Pronto");
    assert.deepEqual(JSON.parse(saved.get("cob-perguntas")), ["Uma?", "Duas?", "Três?", "Quatro?"]);
  });

  it("o aparelho sem armazenamento (modo privado): Editar perguntas e as dobras seguem até fechar", () => {
    globalThis.localStorage = { getItem: () => "{não é json", setItem() { throw new Error("privado"); }, removeItem() { throw new Error("privado"); } };
    const props = base({ app: "cob", examples: ["Uma?"], models: ["Outra?"], onRedraw: () => {} });
    click(renderChat(props), "Editar perguntas");
    let v = renderChat(props);
    assert.match(render(v).html, /data-dobra="prontas" aria-expanded="true"/, "sem o que o aparelho guardou: abertas");
    assert.doesNotThrow(() => click(v, "Mais perguntas (1)"));
    v = renderChat(props);
    assert.doesNotThrow(() => click(v, "Padrão"));
    assert.doesNotThrow(() => click(renderChat(props), "Pronto"));
    globalThis.localStorage = { getItem: (k) => (k === "cob-perguntas-fechadas" ? '{"x":1}' : null), setItem() {}, removeItem() {} };
    click(renderChat(props), "Editar perguntas");
    assert.match(render(renderChat(props)).html, /data-dobra="mais" aria-expanded="true"/, "o que não é uma lista: nenhuma fechada");
    chatFresh();
  });

  it("chatFiles: sem lista, nada; o PDF sem nome; a foto sem nome; a leitura que falha", async () => {
    assert.deepEqual(await chatFiles(null), { files: [], error: "" });
    const FR = globalThis.FileReader;
    const cib = globalThis.createImageBitmap;
    const doc = globalThis.document;
    const cou = URL.createObjectURL;
    try {
      let falha = false;
      globalThis.FileReader = class {
        readAsDataURL() {
          setTimeout(() => {
            if (falha) {
              this.error = new Error("ilegível");
              this.onerror();
            } else {
              this.result = "data:x";
              this.onload();
            }
          });
        }
      };
      const pdf = await chatFiles([{ type: "application/pdf", size: 10 }]);
      assert.deepEqual(pdf.files.map((f) => [f.nome, f.data]), [["arquivo.pdf", ""]], "sem a vírgula do data: URL, dado vazio");
      globalThis.createImageBitmap = async () => ({ width: 800, height: 600 });
      globalThis.document = { ...doc, createElement: () => ({ getContext: () => ({ fillRect() {}, drawImage() {} }), toBlob: (ok) => ok({}) }) };
      URL.createObjectURL = () => "blob:f";
      const foto = await chatFiles([{ type: "image/png" }]);
      assert.deepEqual(foto.files.map((f) => f.nome), ["Foto 1.jpg"]);
      falha = true;
      await assert.rejects(chatFiles([{ type: "application/pdf", size: 10 }]), /ilegível/);
    } finally {
      globalThis.FileReader = FR;
      globalThis.createImageBitmap = cib;
      globalThis.document = doc;
      URL.createObjectURL = cou;
    }
  });
});
