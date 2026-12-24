// 2.176.0 (RE-T36): o que a pessoa lê quando um pedido não dá certo. A frase que o app escreveu para ela vem com um code (o
// lib/ai.js, o lib/voice.js, o lib/data.js…) ou é de uma ferramenta (status 400). A mensagem do Home Assistant, quase sempre
// em inglês, e a de um erro do próprio programa vão para o registro, e a tela diz o que houve e o que fazer.
import { AsyncLocalStorage } from "node:async_hooks";
import { HAClient, pedidoDaTela } from "./ha.js";

export const HA_RECUSOU = "O Home Assistant recusou o pedido. Tente de novo.";
export const NAO_DEU = "Não deu certo. Tente de novo.";
/** Os erros do lib/ha.js que já vêm com a frase da família. */
const COM_FRASE = ["ha_fora", "disconnected", "timeout"];

/** O que muda algo no Home Assistant (o serviço que devolve uma resposta, como o da IA, não muda nada). */
const grava = (m) => m.type === "todo/item/move" || (m.type === "call_service" && !m.return_response);
/** O pedido de uma tela que chegou com o Home Assistant fora, enquanto não tem resposta. */
const chegouSemHA = new AsyncLocalStorage();

/** A conexão com o Home Assistant, com uma marca (doHA) no que ele recusa: a mensagem é dele, e não do app. */
export class HomeAssistant extends HAClient {
  /**
   * 2.177.0: o pedido de uma tela que chega com o Home Assistant fora não grava quando ele volta: falha na hora. Antes ele
   * esperava até 8 s: quem lia «Salvando…», fechava a janela e punha de novo via os dois entrarem na volta. O que só lê espera
   * um pouco (pedidoDaTela, no lib/ha.js), e o que o app faz sozinho espera o quanto for preciso.
   */
  pedido(fn) {
    const p = { aberto: !this.ready };
    return chegouSemHA.run(p, () => pedidoDaTela(fn)).finally(() => (p.aberto = false));
  }

  send(msg, timeout) {
    return !this.ready && grava(msg) && (chegouSemHA.getStore() || {}).aberto ? this.sendNow(msg, timeout) : super.send(msg, timeout);
  }

  _raw(msg, timeout) {
    const { id, promise } = super._raw(msg, timeout);
    return {
      id,
      promise: promise.catch((err) => {
        throw COM_FRASE.includes(err.code) ? err : Object.assign(err, { doHA: true });
      }),
    };
  }
}

/** O que mandar para a tela: {code, message}; crua: a mensagem para o registro ("" quando a frase já é do app). */
export function paraTela(err) {
  const e = err || {};
  const code = typeof e.code === "string" && /^[a-z_]+$/.test(e.code) ? e.code : ""; // os do sistema: ENOENT, ERR_…
  if (!e.doHA && (code || e.status === 400)) return { code: code || "failed", message: e.message, crua: "" };
  return { code: code || "failed", message: e.doHA ? HA_RECUSOU : NAO_DEU, crua: String(e.message || err) };
}
