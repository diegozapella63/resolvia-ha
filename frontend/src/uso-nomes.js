// Uso da IA: o nome de cada tipo que o servidor deste app grava (lib/ai.js: extract, suggest, chat, lerAnexo), dito pelo que é e de onde vem, nos Últimos pedidos
// (o dono: "tudo que chama a IA precisa ter um nome claro do que é"; "sugestões do que? é as
// sugestões do Agora, do comece por aqui? precisa indicar corretamente em todos os cenários e apps com uso de IA"; "IA é
// custo, quando o custo ficar alto precisaremos saber o que mais gera custo"). O usage-panel.js (igual nos apps em Lit)
// recebe este mapa no kinds.
export const USO_NOMES = {
  mensagem: "Ler mensagem colada", // Colar mensagem
  fotos: "Ler fotos e PDF", // Escolher fotos, Digitalizar
  anexo: "Ler anexo da tarefa", // Anexos › Ler com a IA
  arquivo: "Ler arquivo pelo CorrerIA", // a ferramenta resolvia_ler_arquivo
  sugestao: "Sugestões de tarefas para começar", // Agora › Sugerir com IA
  voz: "Passar a fala para texto", // Falar, com o Gemini (pelo CorrerIA)
  conversa: "Conversa por chat", // a tela Conversa (o dono: "tudo é conversado por chat")
};
