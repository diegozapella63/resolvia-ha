# Testes do ResolvIA

Três camadas, todas rodando a cada push no GitHub (aba Actions):

| Camada | Onde | Como rodar | O que confere |
|---|---|---|---|
| Unitários | `tests/*.test.mjs` | `npm run test:unit` | cada parte do servidor (`resolvia/rootfs/app/lib`) e as partes puras da tela, sem Home Assistant |
| Integração | `tests/integration/*.test.mjs` | `npm run test:integration` | o servidor de verdade contra o Home Assistant simulado (`dev/fake-ha.mjs`), pelo WebSocket e pelo HTTP: listas, pontos, cômodos e equipamentos (com um InventarIA simulado), IA, Falar, exportar e restaurar, as ferramentas do CorrerIA, segurança |
| Visuais | `tests/e2e/*.py` | `tests/e2e/run.sh` | as telas no Chromium (Playwright): clica, digita, confere o que aparece e grava capturas de tela |

Os visuais cobrem: itens (adicionar, colar várias linhas, editar, prazo e horário: **Outra data** no mês do app e **Outro horário** na caixa do app, sem janela do celular, concluir, Desfazer, apagar, reordenar, mover, Limpar concluídos: `rv_items`), o que cada tipo de lista permite (`rv_features`), Buscar (`rv_search`), Buscar › Selecionar e Alterar em lote (`rv_bulk`), Prazos (`rv_due`), o menu Mais, suas telas e Configurações em 320 px, 390 px e computador, claro e escuro (`rv_menu`), Mais › Gráficos (`rv_charts`), Mais › Listas (`rv_lists`), as listas ocultas no fim, recolhidas em Inativas, em Mais › Listas e na aba Listas (`rv_inactive`), Integrações › CorrerIA (`rv_correria`), queda e volta da conexão (`rv_reconnect`), o que se anota e se marca sem conexão (`rv_fila`), salvar com o servidor parado e em dois celulares (`rv_salvar`), o Catálogo, uma lista e Tarefas no mesmo jeito (`rv_telas`), as medidas, as cores e os nomes em 320, 360, 390, 1000 e 1280 px (`rv_medidas`), repetição (`rv_e2e`, `rv_repeat`), e cada recurso nos demais `rv_*.py` (dados, IA, Falar, pontos, cômodos, sugestões, computador, aparência). Os scripts novos leem as portas de `E2E_HA_PORT` e `E2E_APP_PORT` (padrão 8123 e 8099).

`tests/run.sh` (ou `npm test`) roda as duas primeiras (só Node 22, sem instalar nada; uns 30 segundos); `tests/run.sh tests/store.test.mjs` roda só um arquivo. `tests/version.test.mjs` confere que a versão está escrita só no `resolvia/config.yaml` e que o build a levou ao servidor (`lib/version.js`), à tela e à prévia. Os visuais precisam de `python3` e `pip install playwright && playwright install chromium`, e dos outros apps da família ao lado deste repositório (`../cronologia-ha`, `../inventario-ha`, `../gerencia-ha`) ou nas variáveis `E2E_*`; um teste que precisa de um app que não está lá é pulado. As capturas ficam em `$E2E_TMP/shots`: sem `E2E_TMP`, numa pasta nova (`mktemp -d`) que sai quando tudo passa e fica, com o caminho no fim da saída, quando algo falha. Os testes não deixam nada na pasta temporária do sistema: as pastas deles saem no fim, também com falha (o `tmpDir` do `tests/_helpers.mjs`).

Um clique ou uma leitura que não acha o que procura desiste em 8 s (o `set_default_timeout(8000)` de cada página ou contexto; o padrão do Playwright é 30 s); um download espera até 30 s, com o motivo ao lado. No GitHub, os visuais rodam em 4 máquinas ao mesmo tempo: `E2E_PARTE=k E2E_PARTES=n tests/e2e/run.sh` roda um script a cada n, a partir do k-ésimo.

`npm run test:coverage` mostra quanto do código os testes percorrem.

## Peças que ajudam

- `tests/_lit.mjs`: deixa testar no Node os mixins da tela (Lit) sem navegador. Importe antes do módulo da tela; `text(view)` lê o que a pessoa veria, `click(view, "rótulo")` e `fire(view, rótulo, "change", ev)` rodam o que o botão faz, e `hostOf(Mixin)` dá um painel de mentira (toasts, janelas, preferências salvas) com `fakeHass({tipo: resposta})`.
- `FAKE_FAIL=get_config,todo/item/subscribe` no `dev/fake-ha.mjs`: esses comandos do Home Assistant respondem com erro (ver `tests/integration/resilience.test.mjs`).
