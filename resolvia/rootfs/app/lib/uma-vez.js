// 2.184.0 (RE-R03): o mesmo pedido mandado duas vezes vale uma. A resposta de um item novo pode se perder no caminho (o
// celular sem sinal), e a tela manda de novo com o mesmo número: quem já entrou não entra em dobro, e a tela ouve a mesma
// resposta. O que não deu certo sai da conta: o pedido de novo tenta de verdade. Só na memória, os últimos 500.
const NUMERO = /^[a-z0-9]{8,40}$/;

export class UmaVez {
  constructor(max = 500) {
    this.max = max;
    this.feitos = new Map();
  }

  /** Faz fn() uma vez para cada número (sem um número, sempre). Devolve o que ela devolveu. */
  faz(numero, fn) {
    if (typeof numero !== "string" || !NUMERO.test(numero)) return fn();
    if (!this.feitos.has(numero)) {
      const vai = Promise.resolve().then(fn);
      this.feitos.set(numero, vai);
      vai.catch(() => this.feitos.delete(numero));
      if (this.feitos.size > this.max) this.feitos.delete(this.feitos.keys().next().value);
    }
    return this.feitos.get(numero);
  }
}
