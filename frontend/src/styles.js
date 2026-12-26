import { css, unsafeCSS } from "../vendor/lit-all.min.js";
import { FONT_BODY, FONT_DISPLAY } from "./fonts.js";
import { ESCOLHAS_CSS } from "./util.js";

export const styles = css`
  :host {
    --rv-body: ${unsafeCSS(FONT_BODY)};
    --rv-display: ${unsafeCSS(FONT_DISPLAY)};
    /* 2.177.0: os mesmos cantos nos 8 apps: o cartão, e o botão, a escolha e o campo */
    --rv-r-card: 20px;
    --rv-r-ctl: 12px;
    /* the background and the cards are the ones of the Home Assistant theme (hatema.js, the same in all the apps); the
       grays come from them and the text, so every app of the family has the same background */
    --rv-bg: var(--ha-bg-light, #fafafa);
    --rv-surface: var(--ha-card-light, #ffffff);
    --rv-surface-2: color-mix(in srgb, var(--rv-surface) 95%, var(--rv-text));
    --rv-line: color-mix(in srgb, var(--rv-surface) 91%, var(--rv-text));
    --rv-line-strong: color-mix(in srgb, var(--rv-surface) 81%, var(--rv-text));
    --rv-text: #231a1b;
    --rv-text-2: #4a3f40;
    --rv-muted: #766869; /* 2.175.0 (RE-T25): 4,8:1 também sobre o --rv-surface-2 (era 4,47) */
    --rv-faint: #ab9c9d; /* só ícones: como letra não se lê (2,6:1) */
    --rv-nav: var(--rv-surface);
    --rv-scrim: rgba(35, 20, 22, 0.42);
    --rv-shadow: 0 18px 50px rgba(70, 25, 25, 0.18);
    --rv-on-accent: #1d0f10;
    --rv-late: #d92d20;
    --rv-on-late: #fff;
    --rv-late-ink: #b42318;
    --rv-late-soft: rgba(217, 45, 32, 0.1);
    --rv-today: #a84d08; /* 4,6:1 também na etiqueta dentro de um quadro (era 4,1) */
    --rv-today-soft: rgba(245, 158, 11, 0.14);
    /* Serviço externo: a color of its own (not the late red, the today amber, the points gold) */
    --rv-ext: #4f46e5;
    --rv-ext-soft: rgba(79, 70, 229, 0.12);
    --rv-skeleton: color-mix(in srgb, var(--rv-surface) 92%, var(--rv-text));
    --rv-header-bg: var(--app-header-background-color, var(--rv-bg));
    --rv-header-fg: var(--app-header-text-color, #231a1b);
    --rv-nav-h: 68px;
    --rv-side-w: 272px;
    color-scheme: light;
    display: block;
    height: 100%;
    position: relative;
    font-family: var(--rv-body);
    color: var(--rv-text);
    -webkit-tap-highlight-color: transparent;
    font-size: 16px;
    line-height: 1.5;
  }
  :host([dark]) {
    --rv-bg: var(--ha-bg-dark, #111111);
    --rv-surface: var(--ha-card-dark, #1c1c1c);
    --rv-text: #f5eeee;
    --rv-text-2: #dbd0d0;
    --rv-muted: #a59798;
    --rv-faint: #716465;
    --rv-scrim: rgba(0, 0, 0, 0.6);
    --rv-shadow: 0 18px 50px rgba(0, 0, 0, 0.55);
    --rv-late: #ff6b5e;
    --rv-on-late: #1a0806; /* branco sobre o coral claro dá 2,8:1 */
    --rv-late-ink: #ff6b5e;
    --rv-late-soft: rgba(255, 107, 94, 0.14);
    --rv-today: #ffb547;
    --rv-today-soft: rgba(255, 181, 71, 0.14);
    --rv-ext: #a5b4fc;
    --rv-ext-soft: rgba(129, 140, 248, 0.18);
    --rv-header-bg: var(--app-header-background-color, var(--rv-bg));
    --rv-header-fg: var(--app-header-text-color, #f5eeee);
    color-scheme: dark;
  }
  :host([vh]) {
    height: 100vh;
    height: 100dvh;
  }
  * {
    box-sizing: border-box;
  }
  button {
    font: inherit;
    color: inherit;
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
  }
  button:disabled {
    cursor: default;
  }
  input,
  textarea,
  select {
    font: inherit;
    color: inherit;
  }
  :focus-visible {
    outline: 2px solid var(--rv-accent-ink);
    outline-offset: 2px;
  }
  .i {
    width: 22px;
    height: 22px;
    flex: none;
    display: block;
  }
  .sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }

  /* 2.121.1 (o dono: "esses scrolls dos apps são muito feios, não tem como melhorar?"; o PADROES.md, «Rolagem fina»): no
     computador (o mouse), toda rolagem fina, sem as setas, a barra na cor do texto bem clara e o fundo transparente; no
     celular, a do aparelho. Nada de scrollbar-width fora do @supports: no Chrome, ele passa por cima destas e as setas
     voltam. O que rola sem barra de propósito (as abas) continua sem ela. */
  @media (hover: hover) and (pointer: fine) {
    *::-webkit-scrollbar {
      width: 10px;
      height: 10px;
    }
    *::-webkit-scrollbar-track,
    *::-webkit-scrollbar-corner {
      background: transparent;
    }
    *::-webkit-scrollbar-thumb {
      background: color-mix(in srgb, currentColor 22%, transparent);
      border: 3px solid transparent;
      border-radius: 99px;
      background-clip: padding-box;
    }
    *::-webkit-scrollbar-button {
      display: none;
    }
    @supports not selector(::-webkit-scrollbar) {
      * {
        scrollbar-width: thin;
        scrollbar-color: color-mix(in srgb, currentColor 25%, transparent) transparent;
      }
    }
  }

  /* ---------- shell ---------- */
  .root {
    display: contents;
  }
  .app {
    height: 100%;
    display: flex;
    flex-direction: column;
    background: var(--rv-bg);
    overflow: hidden;
  }
  .topbar {
    flex: none;
    height: var(--header-height, 56px);
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 0 8px 0 4px;
    background: var(--rv-header-bg);
    color: var(--rv-header-fg);
  }
  .topbar .title {
    font-size: 21px;
    font-weight: 600;
    letter-spacing: 0;
    margin-left: 12px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-family: var(--rv-display);
  }
  .topbar .title b {
    font-weight: 700;
  }
  .icon-btn {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    flex: none;
  }
  .icon-btn:active {
    background: rgba(127, 127, 127, 0.16);
  }
  main {
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
    overscroll-behavior: contain;
    scroll-behavior: smooth;
  }
  .page {
    max-width: 720px;
    margin: 0 auto;
    padding: 18px 18px 36px;
    animation: rv-in 0.28s ease both;
  }
  @keyframes rv-in {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
  }

  .display {
    font-family: var(--rv-display);
    font-weight: 700;
    letter-spacing: 0;
    line-height: 1.05;
    margin: 0;
  }
  .page-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin: 2px 2px 12px;
  }
  .page-head h1 {
    font-size: 21px;
    font-weight: 600;
    line-height: 1.2;
  }
  .page-sub {
    color: var(--rv-muted);
    font-size: 16px;
    line-height: 1.5;
    margin: -8px 2px 20px;
  }
  /* 2.167.0 (a skill padroes-tela, «Proibido» 1: nada de título em maiúsculas espaçadas): o título pequeno em cima do
     título grande (o nome da lista no Selecionar) tem a medida do título de campo */
  .overline {
    font-size: 14px;
    font-weight: 500;
    line-height: 1.3;
    color: var(--rv-text-2);
  }

  /* ---------- hero (spiral notebook page) ---------- */
  .hero {
    position: relative;
    margin: 28px 4px 30px;
    transform: rotate(-1.4deg);
  }
  .hero-card {
    position: relative;
    background-color: var(--rv-accent);
    background-image: repeating-linear-gradient(
      to bottom,
      transparent 0 33px,
      rgba(0, 0, 0, 0.075) 33px 34.5px
    );
    background-position: 0 30px;
    color: var(--rv-on-accent);
    border-radius: 8px 8px 8px 8px;
    padding: 36px 22px 20px 28px;
    clip-path: polygon(0 0, 100% 0, 100% calc(100% - 30px), calc(100% - 30px) 100%, 0 100%);
    min-height: 160px;
  }
  .hero-card::before {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 18px;
    width: 2px;
    background: rgba(0, 0, 0, 0.12);
  }
  .hero-fold {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 30px;
    height: 30px;
    background: linear-gradient(135deg, rgba(0, 0, 0, 0.28) 0 50%, transparent 50%);
    border-radius: 0 0 0 6px;
    filter: drop-shadow(-2px -2px 3px rgba(0, 0, 0, 0.12));
  }
  .rings {
    position: absolute;
    left: 26px;
    right: 26px;
    top: -14px;
    display: flex;
    justify-content: space-between;
    z-index: 2;
    pointer-events: none;
  }
  .ring {
    position: relative;
    width: 12px;
    height: 34px;
  }
  .ring::before {
    /* the hole punched in the page */
    content: "";
    position: absolute;
    left: 1px;
    top: 21px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--rv-bg);
    box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.35);
  }
  .ring::after {
    /* the wire loop */
    content: "";
    position: absolute;
    left: 2px;
    top: 0;
    width: 8px;
    height: 27px;
    border-radius: 6px;
    border: 2.5px solid var(--rv-text-2);
    border-bottom-color: transparent;
    opacity: 0.85;
  }
  .hero-kicker {
    font-weight: 500;
    font-size: 15px;
    opacity: 0.75;
    margin-bottom: 8px;
  }
  .hero-big {
    font-family: var(--rv-display);
    font-weight: 700;
    font-size: clamp(48px, 14vw, var(--alto, 76px));
    line-height: 0.95;
    letter-spacing: 0;
    display: flex;
    align-items: baseline;
    gap: 10px;
    flex-wrap: wrap;
    font-variant-numeric: tabular-nums;
  }
  .hero-big small {
    font-size: 25px;
    letter-spacing: 0;
    font-weight: 600;
  }
  .hero-sub {
    margin-top: 12px;
    font-size: 14px;
    font-weight: 500;
    opacity: 0.78;
  }
  .stamp {
    position: absolute;
    right: 20px;
    top: 40px;
    transform: rotate(9deg);
    border: 3.5px solid currentColor;
    border-radius: 10px;
    padding: 4px 10px 3px;
    font-family: var(--rv-display);
    font-weight: 700;
    font-size: 22px;
    letter-spacing: 1.5px;
    opacity: 0.32;
    color: var(--rv-on-accent);
    animation: rv-stamp 0.45s cubic-bezier(0.2, 1.6, 0.4, 1) both;
  }
  @keyframes rv-stamp {
    from {
      transform: rotate(9deg) scale(1.6);
      opacity: 0;
    }
  }

  /* ---------- cards / panels ---------- */
  /* 2.113.1 (o dono: "Apagar é vermelho"): o Limpar dos concluídos apaga, então é vermelho */
  .text-btn.perigo {
    color: var(--rv-late);
  }
  .text-btn {
    color: var(--rv-accent-ink);
    font-weight: 600;
    font-size: 14px;
    padding: 8px 4px;
  }
  .panel {
    background: var(--rv-surface);
    border: 1px solid var(--rv-line);
    border-radius: var(--rv-r-card);
    padding: 6px 18px;
    margin-bottom: 18px;
  }
  .panel > .overline {
    padding: 16px 0 6px;
  }
  /* the heading of a group of lists: on the phone, the small overline; the icon and count are for the computer */
  .grp-head {
    display: flex;
    align-items: center;
    padding: 16px 0 6px;
  }
  .grp-head.desk-only,
  .grp-head .sec-ic,
  .grp-head small {
    display: none;
  }
  .grp-head h2 {
    margin: 0;
  }
  .grp-head + .list-card {
    border-top: 0;
  }
  /* 2.115.0: o título do grupo de Minhas listas fecha e abre (o Abrir tudo e o Fechar tudo ao lado da busca), com a seta */
  button.grp-head {
    width: 100%;
    margin: 0;
    background: none;
    border: 0;
    text-align: left;
    color: inherit;
    font: inherit;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  button.grp-head::after {
    content: "";
    flex: none;
    width: 18px;
    height: 18px;
    margin-left: auto;
    background: var(--rv-muted);
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 18px no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 18px no-repeat;
    transition: transform 0.2s;
  }
  button.grp-head[aria-expanded="false"]::after {
    transform: rotate(-90deg);
  }
  .panel.grp.fechada > .grp-head {
    padding-bottom: 0;
    border-bottom: 0;
  }
  /* a busca de Minhas listas com o Abrir tudo e o Fechar tudo à direita (o busca.js põe o resto da .busca-linha) */
  .busca-linha.home-linha {
    margin: 0 0 16px;
  }
  .busca-linha.home-linha > .home-search {
    flex: 1;
    min-width: 0;
    margin: 0;
  }
  /* 2.136.0: o Abrir tudo e o Fechar tudo à direita de toda busca (o Agora, o Buscar) */
  .page .busca-linha > .search-box {
    flex: 1;
    min-width: 0;
    margin: 0;
  }
  .page .home-top > .agora-linha,
  .page .home-top > .home-search {
    margin: 0 0 18px;
  }
  /* computer only: the actions at the top right and the numbers beside the notebook */
  .top-acts,
  .facts,
  .home-top > .panel.home-resumo {
    display: none;
  }
  /* Mais: section headings like the InventarIA (icon in a soft square + big title) */
  .mais-head {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 0 10px;
  }
  .mais-head h2 {
    margin: 0;
    font-family: var(--rv-display);
    font-size: 23px;
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: 0.005em;
    color: var(--rv-text);
  }
  .mais-ic {
    display: grid;
    place-items: center;
    flex: none;
    width: 38px;
    height: 38px;
    border-radius: 11px;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
  }
  .mais-ic.late {
    background: var(--rv-late-soft);
    color: var(--rv-late);
  }
  /* Casa ou Bens (2.62.0): before the rooms of an item, two halves of the same size */
  /* 2.109.0 (o dono: "padronizar os botões, veja o quem faz e veja o fotos, o certo é o quem faz"): o Onde e as Fotos com os
     botões do Quem faz, do mesmo tamanho, na largura da linha */
  .chip-row.where,
  .chip-row.photo-acts {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr)); /* 2.79.0: Nenhum, Casa, Bens */
    gap: 8px;
  }
  .chip-row.photo-acts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .chip-row.where .pick,
  .chip-row.photo-acts .pick {
    justify-content: center;
    min-width: 0;
  }
  /* 2.102.0 (o dono: "se um item ao clicar nele abre outra tela, tem aquela linha", como no Android): numa linha que abre
     outra tela e também tem a chave, a linha fina em pé entre o que abre e a chave */
  .nova-fim {
    margin-top: 12px;
  }
  .nova-fim .btn {
    flex: 1;
  }
  .abre-sep {
    flex: none;
    align-self: center;
    width: 1px;
    height: 32px;
    margin: 0 4px 0 2px;
    background: var(--rv-line);
  }
  .chip-row.where.two {
    grid-template-columns: repeat(2, minmax(0, 1fr)); /* 2.102.0: só o Usar bens: Nenhum, Bens */
  }
  .chip-row.where button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-width: 0;
    padding-left: 4px;
    padding-right: 4px;
  }
  /* a site named in a text opens it (2.79.0) */
  a.site {
    color: var(--accent);
    font-weight: 600;
  }
  .chip-row.where .i {
    width: 18px;
    height: 18px;
  }
  /* Agora › Ordem dos cartões (2.60.0): the line at the end of Agora and the list in the sheet, like the CronologIA */
  .now-order {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    min-height: 50px; /* o PADROES.md: uma altura só */
    padding: 10px 4px 14px;
    color: var(--rv-muted);
    font-weight: 600;
    font-size: 14px;
  }
  .now-order .i {
    width: 18px;
    height: 18px;
  }
  .now-cards {
    list-style: none;
    margin: 0;
    padding: 0; /* 2.177.0 (RE-T33): os cartões na linha da busca e do Resumo (ficavam 2 px para dentro) */
  }
  .now-cards .row {
    gap: 12px;
    padding: 6px 0;
  }
  .now-cards .row:first-child {
    border-top: 0;
  }
  .now-cards .row.off .label {
    color: var(--rv-muted);
  }
  .now-cards .icon-btn:disabled {
    opacity: 0.3;
  }
  .mais-ic .i {
    width: 21px;
    height: 21px;
    stroke-width: 1.9;
  }
  /* every card with a heading folds: a tap on the heading, the arrow at the end (kept on the device) */
  .panel.dobra > .mais-head {
    cursor: pointer;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
  }
  .panel.dobra > .mais-head::after {
    content: "";
    flex: none;
    width: 20px;
    height: 20px;
    margin-left: auto;
    background: var(--rv-muted);
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 20px no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 20px no-repeat;
    transition: transform 0.2s;
  }
  .panel.dobra > .mais-head:has(> .mh-count)::after {
    margin-left: 0;
  }
  .panel.dobra.fechada > .mais-head::after {
    transform: rotate(-90deg);
  }
  .panel.dobra.fechada > :not(.mais-head) {
    display: none !important;
  }
  .panel.dobra.fechada > .mais-head {
    padding-bottom: 16px;
  }
  /* 2.170.0 (o dono, com os prints da CronologIA: "Cards fora do tamanho padrão, revisar todos os apps, os cards devem ter
     uma altura padrão em TODOS os APPS"): fechado, todo cartão com título tem a mesma altura nos 8 apps, 78 px por dentro,
     com o título no meio; antes, 74 px */
  .panel.dobra.fechada {
    padding-top: 0 !important;
    padding-bottom: 0 !important;
  }
  .panel.dobra.fechada > .mais-head {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    min-height: 78px;
    margin-top: 0 !important;
    margin-bottom: 0 !important;
    padding-top: 8px !important;
    padding-bottom: 8px !important;
  }
  /* 2.67.0: the fields of choices of a window fold with a tap on the title (the arrow at the end); closed, only the
     chosen chips (or the chosen equipment) show */
  .sheet .field.dobravel > .flabel {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
  }
  .sheet .field.dobravel > .flabel::after {
    content: "";
    flex: none;
    width: 18px;
    height: 18px;
    margin-left: auto;
    background: var(--rv-muted);
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 18px no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 18px no-repeat;
    transition: transform 0.2s;
  }
  .sheet .field.dobravel.shut > .flabel::after {
    transform: rotate(-90deg);
  }
  .sheet .field.dobravel.shut > :not(.flabel) {
    display: none !important;
  }
  /* 2.148.0 (padrão do GerencIA): linha fina separando campos fixos (como Tarefa/Nome) dos campos dobráveis */
  .sheet .field:not(.dobravel):has(+ .field.dobravel) {
    border-bottom: 1px solid var(--rv-line);
    padding-bottom: 18px;
  }
  .sheet .field.dobravel + .field:not(.dobravel) {
    border-top: 1px solid var(--rv-line);
    padding-top: 18px;
  }
  /* 2.92.0: closed, what is chosen or written comes after the title, in one line (campovalor.js: data-val) */
  .sheet .field.dobravel > .flabel::after {
    order: 2;
  }
  .sheet .field.dobravel.shut > .flabel[data-val]::before {
    content: "· " attr(data-val);
    order: 1;
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--rv-muted);
    font-weight: 500;
  }
  /* 2.188.0: o campo que diz o próprio resumo (os Passos: «3 de 7»), só fechado */
  .fl-val {
    display: none;
    order: 1;
    color: var(--rv-muted);
  }
  .sheet .field.dobravel.shut > .flabel > .fl-val {
    display: inline;
  }
  .passos-linhas.imp-list {
    margin-bottom: 0;
  }
  .passos-linhas > .add-row {
    width: 100%;
    justify-content: center;
  }
  /* 2.188.0: a janela Passos: uma linha para cada um, o círculo do Selecionar à esquerda, com 44 px de toque ou mais */
  .passos-n {
    margin: 0 0 8px;
    color: var(--rv-muted);
    font-size: 15px;
    font-variant-numeric: tabular-nums;
  }
  .passos-lista {
    margin-bottom: 18px;
  }
  .passo-l {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    min-height: 50px;
    padding: 10px 0;
    border: 0;
    border-bottom: 1px solid var(--rv-line);
    background: none;
    color: var(--rv-text);
    font: inherit;
    font-size: 16px;
    line-height: 1.35;
    text-align: left;
    cursor: pointer;
    overflow-wrap: anywhere;
  }
  .passo-l.feito > span:last-child {
    color: var(--rv-muted);
    text-decoration: line-through;
  }
  .sheet .field.dobravel > .flabel:focus-visible {
    outline: 2px solid var(--rv-accent);
    outline-offset: 2px;
    border-radius: 8px;
  }
  .panel.dobra > .mais-head:focus-visible {
    outline: 2px solid var(--rv-accent);
    outline-offset: 2px;
    border-radius: 10px;
  }
  .mais-head .mh-count {
    margin-left: auto;
    font-size: 14px;
    color: var(--rv-muted);
    font-variant-numeric: tabular-nums;
  }
  .mais-head + .item,
  .mais-head + .list-card {
    border-top: 0;
  }
  .mais-head + .panel-lead {
    margin-top: 0;
  }
  /* Mais: the menu (Listas, Configurações), like the InventarIA */
  .more-menu ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .more-row {
    display: flex;
    align-items: center;
    gap: 14px;
    width: 100%;
    min-height: 76px;
    padding: 12px 0;
    border-top: 1px solid var(--rv-line);
    text-align: left;
  }
  .more-menu li:first-child .more-row {
    border-top: 0;
  }
  .more-row .mb {
    flex: 1;
    min-width: 0;
    display: grid;
    gap: 2px;
  }
  .more-row b {
    font-size: 17px;
    font-weight: 600;
    line-height: 1.25;
  }
  .more-row .mb span {
    color: var(--rv-muted);
    font-size: 14px;
    line-height: 1.35;
  }
  .more-row .chev {
    width: 20px;
    height: 20px;
    color: var(--rv-muted);
  }
  /* a screen of Mais: "‹ Mais" above the title, back to the menu */
  .uplink {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    min-height: 40px;
    margin: 12px 0 0 -6px;
    padding: 6px 10px 6px 4px;
    border-radius: 10px;
    color: var(--rv-text-2);
    font-weight: 500;
  }
  .uplink .i {
    width: 18px;
    height: 18px;
  }
  .uplink:active {
    background: var(--rv-surface-2);
  }
  /* Mais › Listas: the line about tapping goes above the lists */
  .lists-panel > .panel-lead:first-child {
    margin: 14px 0 4px;
  }
  .sec-actions {
    padding-bottom: 16px;
  }
  .panel > .panel-lead:last-child {
    margin-bottom: 18px;
  }
  .list-card {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 13px;
    padding: 14px 0;
    text-align: left;
    border-top: 1px solid var(--rv-line);
  }
  .panel > .overline + .list-card,
  .panel > .list-card:first-child {
    border-top: 0;
  }
  /* 2.175.0 (RE-T25): a lista que não responde, apagada só no ícone; o texto continua legível */
  .list-card.off .tile {
    opacity: 0.5;
  }
  .list-card.off .lc-title,
  .list-card.off .lc-num {
    color: var(--rv-muted);
  }
  .tile {
    width: 42px;
    height: 42px;
    border-radius: 14px;
    display: grid;
    place-items: center;
    background: var(--cs);
    color: var(--ci);
    flex: none;
  }
  .tile .i {
    width: 21px;
    height: 21px;
  }
  .lc-main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .lc-title {
    font-size: 16px;
    font-weight: 600;
    line-height: 1.25;
    overflow-wrap: anywhere;
  }
  .lc-meta {
    font-size: 14px;
    color: var(--rv-muted);
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .bar {
    height: 5px;
    border-radius: 3px;
    background: var(--rv-surface-2);
    overflow: hidden;
    margin-top: 4px;
  }
  .bar > i {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--c, var(--rv-accent));
    transition: width 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
  }
  .lc-num {
    font-family: var(--rv-display);
    font-weight: 600;
    font-size: 19px;
    line-height: 1;
    min-width: 26px;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
  .lc-num.zero {
    color: var(--ci);
  }
  .lc-num .i {
    width: 20px;
    height: 20px;
    margin-left: auto;
  }

  .tag {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    border: 1px solid var(--rv-line-strong);
    border-radius: 8px;
    padding: 2px 8px;
    font-size: 12px;
    font-weight: 600;
    color: var(--rv-text-2);
    white-space: nowrap;
  }
  .tag .i {
    width: 13px;
    height: 13px;
  }
  /* 2.93.0 (o dono: "os botões das infos em tamanho fixo, 2 por linha, e com ... se cortar"): na linha de um item, as
     etiquetas numa grade de duas colunas iguais; a que não cabe corta no fim, com reticências */
  .item .it-body > .chips {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    max-width: 440px;
  }
  .item .it-body > .chips > .tag {
    display: block;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .item .it-body > .chips > .tag > .i {
    display: inline-block;
    margin-right: 5px;
    vertical-align: -2px;
  }
  .tag.late {
    border-color: transparent;
    background: var(--rv-late-soft);
    color: var(--rv-late-ink, var(--rv-late));
  }
  .tag.today {
    border-color: transparent;
    background: var(--rv-today-soft);
    color: var(--rv-today);
  }
  .tag.pts {
    border-color: transparent;
    background: color-mix(in srgb, #e0a100 18%, transparent);
    color: #7d5600;
    font-variant-numeric: tabular-nums;
  }
  :host([dark]) .tag.pts {
    color: #f2c14e;
  }
  /* 2.125.1 (o dono: "se eu coloco os pontos, deve mostrar do lado +5 +150… igual o cronologia e o correria mostram"): na
     linha da tarefa, à direita do nome e antes da alça, o +N dourado da CronologIA; nunca encolhe (o nome quebra a linha) */
  .item > .pts {
    flex: none;
    min-width: 46px;
    padding: 1px 8px;
    border-radius: 10px;
    text-align: center;
    font-family: var(--rv-display);
    font-weight: 700;
    font-size: 15px;
    line-height: 20px;
    background: color-mix(in srgb, #e0a100 18%, transparent);
    color: #7d5600;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  :host([dark]) .item > .pts {
    color: #f2c14e;
  }
  /* 2.183.0: Agora › Atrasados › Adiar: pequeno, na linha do item, com 44 px de toque (como a alça) */
  .item > .adiar {
    position: relative;
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 36px;
    margin: -6px 0;
    padding: 0 10px;
    border: 1.5px solid var(--rv-line-strong);
    border-radius: 12px;
    color: var(--rv-text-2);
    font-size: 14px;
    font-weight: 500;
  }
  .item > .adiar::after {
    content: "";
    position: absolute;
    inset: -5.5px;
  }
  .item > .adiar .i {
    width: 17px;
    height: 17px;
  }
  /* no celular estreito, só o ícone: o lugar é da lista e do prazo do item */
  @media (max-width: 374px) {
    .item > .adiar {
      padding: 0 8px;
    }
    .item > .adiar span {
      display: none;
    }
  }
  /* 2.175.0 (RE-T25: 4,5:1 em todo texto): o concluído e o que não dá para marcar no Selecionar, os pontos no cinza do app,
     sem a transparência que apagava o número */
  .item.done > .pts,
  .item.selecting.locked > .pts {
    background: var(--rv-surface-2);
    color: var(--rv-muted);
  }
  /* 2.167.0 (a skill padroes-tela, «Proibido» 4: o vão vem da classe, não do style="…px"): o Ninguém do placar embaixo
     da grade de pessoas, na largura toda, 18 px abaixo (o vão antes do botão de baixo) */
  .who-grid + .btn {
    width: 100%;
    margin-top: 18px;
  }
  /* o campo logo depois do estado da IA (Falar e IA): 14 px abaixo do estado, 18 px entre um campo e outro */
  .ai-state + .field {
    margin: 14px 0 0;
  }
  .ai-state + .field + .field {
    margin: 18px 0 0;
  }
  /* o X que limpa o Procurar, 40 px */
  .search-box > .icon-btn {
    width: 40px;
    height: 40px;
  }
  .who-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 10px;
  }
  .who-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 16px 10px;
    border-radius: var(--rv-r-ctl);
    background: var(--rv-surface-2);
    font-size: 16px;
  }
  .who-btn:active {
    transform: scale(0.97);
  }
  /* 2.169.0: a pessoa com a cor da CronologIA */
  .who-btn[style*="--cs"] .who-av {
    background: var(--cs);
    color: var(--ci);
  }
  .who-av {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
    font-family: var(--rv-display, inherit);
    font-weight: 700;
    font-size: 22px;
  }
  .tag.info {
    border-color: transparent;
    background: var(--rv-surface-2);
    color: var(--rv-muted);
  }
  .tag.rep {
    border-color: transparent;
    background: var(--rv-surface-2);
    color: var(--rv-text-2);
  }
  .item.done .tag.rep {
    background: var(--cs, var(--rv-accent-soft));
    color: var(--ci, var(--rv-accent-ink));
  }
  .field-hint {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    font-size: 13px;
    line-height: 1.45;
    color: var(--rv-muted);
    margin-top: 2px;
  }
  .field-hint .i {
    width: 17px;
    height: 17px;
    margin-top: 1px;
    color: var(--rv-accent-ink);
  }
  .offline {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 9px 16px;
    font-size: 15px;
    font-weight: 500;
    background: var(--rv-late-soft);
    color: var(--rv-late-ink);
  }
  .offline .i {
    width: 17px;
    height: 17px;
  }
  .tag.room {
    background: color-mix(in srgb, var(--rv-muted) 14%, transparent);
    color: var(--rv-text-2);
  }
  /* Serviço externo: someone from outside does it; its own color, so it stands out from the room and the items */
  .tag.ext {
    background: var(--rv-ext-soft);
    color: var(--rv-ext);
    border-color: color-mix(in srgb, var(--rv-ext) 35%, transparent);
  }
  .chip-row.ext-row {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr)); /* 2.175.0 (RE-T19): em 320 px, o «Serviço externo» saía da margem */
  }
  .chip-row.ext-row .pick {
    justify-content: center;
  }
  .ext-who {
    width: 100%;
    margin-top: 10px;
  }
  .tag.list {
    border-color: transparent;
    background: var(--cs);
    color: var(--ci);
  }
  /* 2.169.0 (o dono: "colocar tipo em lugares assim a cor do comodo, igual a lista ao lado"): o cômodo com a cor do
     InventarIA, como a lista */
  .tag.room.cor {
    border-color: transparent;
    background: var(--cs);
    color: var(--ci);
  }

  /* ---------- list detail ---------- */
  /* 2.177.0 (o nome principal sai inteiro): no celular estreito, quando uma palavra do nome não cabe ao lado da seta e do
     ícone, o nome vai para a linha de baixo, na largura toda; ela não parte no meio */
  .detail-head {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 6px;
    margin: -6px -8px 6px 0;
  }
  .detail-head > .icon-btn:first-child {
    margin-left: -12px;
  }
  .detail-head .dh-text {
    flex: 1;
    flex-basis: min-content;
    min-width: 0;
    max-width: 100%;
    padding-top: 6px;
  }
  .detail-head h1 {
    font-size: 34px;
    overflow-wrap: break-word;
    font-weight: 700;
    line-height: 1;
  }
  .detail-head .overline {
    margin-bottom: 6px;
  }
  .progress {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 8px 2px 16px;
    font-size: 14px;
    color: var(--rv-muted);
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }
  .progress .bar {
    flex: 1;
    margin: 0;
    height: 6px;
  }

  .quick {
    position: sticky;
    top: 0;
    z-index: 3;
    margin: 0 -18px 14px;
    padding: 6px 18px 10px;
    background: linear-gradient(var(--rv-bg) 78%, transparent);
  }
  .quick form {
    display: flex;
    align-items: center;
    gap: 8px;
    background: var(--rv-surface);
    border: 1.5px solid var(--rv-line-strong);
    border-radius: var(--rv-r-ctl);
    padding: 6px 6px 6px 16px;
    transition: border-color 0.15s;
  }
  .quick form:focus-within {
    border-color: var(--rv-accent);
  }
  .quick input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    background: none;
    font-size: 16px;
    padding: 10px 0;
  }
  .quick input::placeholder {
    color: var(--rv-muted);
    opacity: 1;
  }
  .add-btn {
    width: 42px;
    height: 42px;
    border-radius: var(--rv-r-ctl);
    background: var(--rv-accent);
    color: var(--rv-on-accent);
    display: grid;
    place-items: center;
    flex: none;
    transition: transform 0.12s;
  }
  .add-btn:active {
    transform: scale(0.92);
  }

  .panel.items {
    padding-top: 2px;
    padding-bottom: 2px;
  }
  /* ---------- Sugestões ---------- */
  .it-why {
    display: flex;
    gap: 6px;
    align-items: flex-start;
    margin-top: 4px;
    font-size: 13.5px;
    line-height: 1.35;
    color: var(--rv-text);
  }
  .it-why .i {
    width: 15px;
    height: 15px;
    flex: none;
    margin-top: 1px;
    color: var(--rv-accent-ink);
  }
  /* 2.184.0 (RE-R03): o que espera a conexão (fila.js): a linha do item, com o que é no lugar do círculo e o X no fim */
  .fila > .item {
    flex-wrap: nowrap;
  }
  .fila-ic {
    display: grid;
    place-items: center;
    flex: none;
    width: 24px;
    height: 24px;
    margin-top: -1px;
    color: var(--rv-muted);
  }
  .fila-ic .i {
    width: 18px;
    height: 18px;
  }
  .fila > .item > .icon-btn {
    margin: -9px -10px -9px -4px;
  }
  .fila .it-why .i {
    color: var(--rv-late);
  }
  .suggest-ai,
  .panel.start {
    padding-bottom: 14px;
  }
  /* 2.138.2 (o dono: "a borda de baixo… menor que a borda de cima"; "coloca como padrão isso e revisa todos os apps"): fechado,
     o mesmo respiro em cima e embaixo do título */
  .panel.start.dobra.fechada {
    padding-bottom: 2px;
  }
  /* Comece por aqui chosen by the AI: who chose it and when */
  .start-by {
    display: flex;
    gap: 8px;
    align-items: flex-start;
    margin: -2px 0 6px;
    font-size: 13.5px;
    line-height: 1.45;
    color: var(--rv-text-2);
  }
  .start-by .i {
    width: 16px;
    height: 16px;
    flex: none;
    margin-top: 2px;
    color: var(--rv-accent-ink);
  }
  /* the same size, side by side when they fit, one under the other on the phone */
  .ai-actions.start-acts {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 13em), 1fr));
    gap: 8px;
  }
  .start-acts .btn {
    width: 100%;
  }
  .ai-note {
    font-size: 13px;
    color: var(--rv-muted);
    margin: 10px 0 0;
    line-height: 1.4;
  }
  .ai-note.err {
    color: var(--rv-late);
  }
  .ai-actions {
    display: flex;
    padding-top: 12px;
  }
  /* 2.175.0: embaixo do quadro recuado (o Verificar de novo da IA), o vão dos outros apps (o do quadro já conta) */
  .sub-op + .ai-actions {
    padding-top: 0;
  }
  .ai-actions .btn {
    flex: 1;
  }
  .ai-spin {
    animation: rv-spin 0.9s linear infinite;
  }
  .suggest-foot {
    display: flex;
    gap: 8px;
    margin: -4px 6px 16px;
    font-size: 13px;
    line-height: 1.45;
    color: var(--rv-muted);
  }
  .suggest-foot .i {
    width: 15px;
    height: 15px;
    flex: none;
    margin-top: 1px;
  }
  .item {
    position: relative;
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: flex-end;
    gap: 4px 12px;
    padding: 13px 0;
    border-top: 1px solid var(--rv-line);
  }
  .items > .item:first-child,
  .panel > .overline + .item {
    border-top: 0;
  }
  .items > .item:not(.dragging):nth-child(n + 13) {
    content-visibility: auto;
    contain-intrinsic-size: auto none auto 64px;
  }
  .item.dragging {
    z-index: 2;
    background: var(--rv-surface);
    border-radius: 14px;
    box-shadow: var(--rv-shadow), 0 0 0 10px var(--rv-surface);
    border-top-color: transparent;
    transition: none !important;
  }
  .item.shifting {
    transition: transform 0.18s ease;
  }
  .check {
    width: 24px;
    height: 24px;
    margin-top: -1px;
    border-radius: 9px;
    border: 2.2px solid var(--rv-line-strong);
    display: grid;
    place-items: center;
    flex: none;
    color: transparent;
    position: relative;
    transition: background 0.18s, border-color 0.18s, transform 0.12s;
  }
  .check::after {
    /* bigger touch target: 44 px (the inset counts from inside the border) */
    content: "";
    position: absolute;
    inset: -12.2px;
  }
  .check .i {
    width: 16px;
    height: 16px;
    stroke-width: 3.2;
  }
  .check:active {
    transform: scale(0.88);
  }
  .check.on {
    background: var(--c, var(--rv-accent));
    border-color: var(--c, var(--rv-accent));
    color: var(--rv-on-accent);
    animation: rv-pop 0.32s cubic-bezier(0.2, 1.8, 0.4, 1);
  }
  @keyframes rv-pop {
    40% {
      transform: scale(1.18);
    }
  }
  /* Selecionar (a marca e a barra: busca.js): a linha marcada tem o fundo suave, de cantos redondos, 10 px além do texto;
     nas duas colunas do computador, ele para antes da linha em pé (--sel-e e --sel-d) */
  .item.selecting {
    isolation: isolate;
    cursor: pointer;
    -webkit-user-select: none;
    user-select: none;
  }
  .item.selecting > .sel-mark {
    margin: -2px 0;
  }
  .item.selecting.picked {
    border-top-color: transparent;
  }
  .item.selecting.picked::before {
    content: "";
    position: absolute;
    z-index: -1;
    inset: 0 var(--sel-d, -10px) 0 var(--sel-e, -10px);
    border-radius: 14px;
    background: var(--rv-accent-soft);
  }
  @media (max-width: 999px) {
    .item.selecting.picked + .item {
      border-top-color: transparent;
    }
  }
  /* o cadeado de quem não entra na seleção (a lista não deixa mudar) */
  .item.selecting.locked > .sel-mark {
    border-color: transparent;
    color: var(--rv-muted);
  }
  /* Buscar: how many, and Selecionar (2.51.0); selecting: X, how many, Todos/Nenhum */
  /* 2.97.0 (PADROES.md): a contagem à esquerda, em 15 px, cinza; o Selecionar à direita, na cor do app */
  .res-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin: 4px 2px 12px;
    min-height: 40px;
  }
  .res-head .page-sub {
    margin: 0;
    font-size: 15px;
  }
  .res-head .text-btn {
    font-size: 15px;
    font-weight: 600;
  }
  .res-head .text-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
  }
  .res-head .text-btn .i {
    width: 18px;
    height: 18px;
  }
  .res-head.sel-head {
    justify-content: flex-start;
  }
  .res-head .res-n {
    flex: 1;
    min-width: 0;
    font-size: 15px; /* 2.175.0 (RE-T27): a medida de toda contagem */
  }
  .item.selecting.locked {
    cursor: default;
  }
  .item.selecting.locked .it-text {
    color: var(--rv-muted);
  }
  .chip-row.ext-row.bulk-ext .keep {
    grid-column: 1 / -1;
  }
  .chip-row.ext-row.bulk-ext.sc-linha .keep {
    grid-column: auto; /* 2.175.0 (RE-T21): no computador, os três numa linha só (o semcorte.js), sem sobrar um vão */
  }
  /* 2.177.0 (o nome principal sai inteiro): quando uma palavra do nome não cabe ao lado dos pontos e da alça (no celular
     estreito), são eles que descem, à direita; ela não parte no meio. Só o nome conta: a nota e as etiquetas, não */
  .it-body {
    flex: 1;
    flex-basis: min-content;
    min-width: 0;
    max-width: calc(100% - 36px);
    cursor: pointer;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .item.selecting > .it-body {
    max-width: calc(100% - 38px);
  }
  .it-body > :not(.it-text) {
    contain: inline-size;
  }
  .it-text {
    font-size: 16px;
    font-weight: 500;
    line-height: 1.4;
    overflow-wrap: break-word;
    transition: color 0.2s;
  }
  .item.done .it-text {
    color: var(--rv-muted);
    text-decoration: line-through;
    text-decoration-thickness: 1.5px;
  }
  .it-desc {
    font-size: 14px;
    color: var(--rv-muted);
    line-height: 1.45;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    overflow-wrap: anywhere;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .lnk {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 100%;
    vertical-align: bottom;
    color: var(--ci, var(--rv-accent-ink));
    font-weight: 600;
    text-decoration: none;
    background: var(--cs, var(--rv-accent-soft));
    border-radius: 8px;
    padding: 1px 8px 1px 6px;
    margin: 1px 0;
  }
  /* 2.177.0 (RE-T33): no nome, o link não aumenta a linha (o círculo ficava acima do nome) */
  .it-text .lnk {
    margin: -1px 0;
  }
  .lnk span {
    min-width: 0;
    overflow-wrap: break-word;
  }
  .it-desc .lnk span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .lnk .i {
    width: 14px;
    height: 14px;
  }
  .item.done .lnk {
    color: var(--rv-muted);
    background: var(--rv-surface-2);
  }
  mark {
    background: var(--rv-accent-soft);
    color: inherit;
    border-radius: 4px;
    padding: 0 1px;
  }
  .grip {
    position: relative;
    width: 36px;
    height: 36px;
    margin: -5px -8px -5px 0;
    display: grid;
    place-items: center;
    color: var(--rv-faint);
    touch-action: none;
    cursor: grab;
    flex: none;
  }
  /* 2.177.0 (RE-T26): 44 px de toque, como o .check */
  .grip::after,
  .icon-btn.mini::after {
    content: "";
    position: absolute;
    inset: -4px;
  }
  /* 2.117.0: a Ordem dos cartões também pela alça (o mesmo .grip dos itens) */
  .nc-row.dragging {
    position: relative;
    z-index: 5;
    background: var(--rv-surface);
    border-radius: 12px;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.18);
  }
  .nc-row.shifting {
    transition: transform 0.16s ease;
  }
  .grip:active {
    cursor: grabbing;
  }

  /* 2.175.0 (RE-T22): o Limpar, no fim do cartão dos Concluídos aberto */
  .panel.items > .limpar {
    display: flex;
    width: 100%;
    margin: 12px 0 18px;
  }

  .empty {
    text-align: center;
    padding: 34px 20px 30px;
    color: var(--rv-muted);
  }
  /* 2.175.0 (RE-T04): a casa sem nenhuma lista: o botão logo embaixo do texto, no mesmo cartão */
  .sem-lista .empty:not(:last-child) {
    padding-bottom: 18px;
  }
  .sem-lista .btn-row {
    margin: 0;
  }
  .empty .big-stamp {
    display: inline-block;
    transform: rotate(-6deg);
    border: 4px solid var(--rv-accent-ink);
    color: var(--rv-accent-ink);
    border-radius: 12px;
    padding: 6px 16px 4px;
    font-family: var(--rv-display);
    font-weight: 700;
    font-size: 22px; /* a do carimbo do Agora (.stamp) */
    letter-spacing: 2px;
    margin-bottom: 16px;
    animation: rv-stamp2 0.5s cubic-bezier(0.2, 1.6, 0.4, 1) both;
  }
  @keyframes rv-stamp2 {
    from {
      transform: rotate(-6deg) scale(1.7);
      opacity: 0;
    }
  }
  .empty .em-icon {
    width: 50px;
    height: 50px;
    border-radius: 18px;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
    display: grid;
    place-items: center;
    margin: 0 auto 14px;
  }
  .empty h3 {
    color: var(--rv-text);
    font-family: var(--rv-display);
    font-size: 22px;
    font-weight: 600;
    margin: 0 0 6px;
    line-height: 1.1;
  }
  .empty p {
    margin: 0 auto;
    max-width: 340px;
    line-height: 1.5;
    font-size: 16px;
  }

  .skeleton {
    height: 18px;
    border-radius: 6px;
    margin: 20px 0;
    background: linear-gradient(90deg, var(--rv-skeleton), var(--rv-surface-2), var(--rv-skeleton));
    background-size: 200% 100%;
    animation: rv-shimmer 1.2s linear infinite;
  }
  @keyframes rv-shimmer {
    to {
      background-position: -200% 0;
    }
  }

  /* ---------- search ---------- */
  /* 2.123.0 (o PADROES.md, «Toda busca igual»; o dono: "o buscar deve ser aquele com fundo mais cinza, isso vale para todos
     os apps"): a busca do Buscar e a de Minhas listas com o visual do Procurar das Configurações (o .busca-rapida do
     busca.js): o fundo cinza, a borda fina, os cantos de 12 px, 50 px e a lupa dentro, à esquerda */
  .search-box {
    display: flex;
    align-items: center;
    gap: 10px;
    box-sizing: border-box;
    min-height: 50px;
    background: var(--rv-surface-2);
    border: 1px solid var(--rv-line-strong);
    border-radius: 12px;
    padding: 0 4px 0 14px;
    margin-bottom: 14px;
    color: var(--rv-muted);
  }
  .search-box > .i {
    width: 18px;
    height: 18px;
    flex: none;
  }
  .search-box:focus-within {
    border-color: var(--rv-accent);
  }
  .search-box input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    background: none;
    font-size: 16px;
    padding: 12px 0;
    color: var(--rv-text);
  }
  /* O X no fim de toda busca (o dono: "Cadê o x no final das buscas… quando eu começo a digitar?"; o PADROES.md): o do próprio
     campo, à vista com algo escrito, também com o teclado fechado; onde o app desenha o X dele, o do campo fica escondido */
  input[type="search"]::-webkit-search-decoration { -webkit-appearance: none; appearance: none; }
  input[type="search"]::-webkit-search-cancel-button { -webkit-appearance: none; appearance: none; flex: none; width: 36px; height: 36px; margin: -8px -10px -8px 4px; opacity: 1; pointer-events: auto; cursor: pointer; background: var(--rv-muted); -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M18 6 6 18M6 6l12 12'/%3E%3C/svg%3E") center / 18px 18px no-repeat; mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M18 6 6 18M6 6l12 12'/%3E%3C/svg%3E") center / 18px 18px no-repeat; }
  .search-box input::-webkit-search-cancel-button {
    display: none;
  }
  /* the box of the home (like the InventarIA): typing opens Buscar */
  .home-search {
    margin: 0 0 16px;
  }
  kbd {
    flex: none;
    font-size: 12px;
    font-weight: 500;
    line-height: 1;
    color: var(--rv-muted);
    border: 1px solid var(--rv-line-strong);
    border-bottom-width: 2px;
    border-radius: 5px;
    padding: 3px 6px;
    background: var(--rv-surface);
  }
  .home-search kbd {
    margin-right: 10px;
  }
  .side-link kbd {
    margin-left: auto;
  }
  @media (pointer: coarse) {
    kbd {
      display: none;
    }
  }
  /* Buscar › Incluir: buttons of the same width, two by row */
  /* 2.97.0 (PADROES.md, "O alto das listas"): o Filtros e o Agrupar por, uma linha cada, iguais nos apps: o ícone na cor do
     app, 15 px, peso 500, na cor do texto; um embaixo do outro, sem vão; o conteúdo aberto logo abaixo */
  .filters-label {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    min-height: 40px;
    padding: 0 2px;
    background: none;
    border: 0;
    text-align: left;
    font-size: 15px;
    font-weight: 500;
    color: var(--rv-text);
    margin: 0;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  /* 2.117.0 (PADROES.md, «O alto das listas»; o dono: "colocar os filtros e o agrupar por dentro de algum card para ficar
     com as bordas padrões dos apps"): o Filtros e o Agrupar por num cartão só, o .panel, com o que abrem dentro dele */
  .panel.alto-lista > .incluir > :last-child {
    margin-bottom: 0; /* 2.174.0: o último bloco aberto sem o vão dele: embaixo sobrava o triplo do respiro de cima */
  }
  /* 2.117.0: o Procurar das listas da barra lateral (o dono: "um botão procurar aqui igual no correria") */
  /* 2.123.0 («Toda busca igual»): o fundo cinza, a borda e os cantos do Procurar das Configurações */
  .side-busca {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0 4px 8px;
    padding: 0 10px;
    min-height: 40px;
    border: 1px solid var(--rv-line-strong);
    border-radius: 12px;
    background: var(--rv-surface-2);
    color: var(--rv-muted);
  }
  .side-busca:focus-within {
    border-color: var(--rv-accent);
  }
  .side-busca .i {
    width: 18px;
    height: 18px;
    flex: none;
  }
  .side-busca input {
    flex: 1;
    min-width: 0;
    border: 0;
    background: none;
    font: inherit;
    font-size: 14px;
    color: var(--rv-text);
    outline: none;
  }
  .side-vazio {
    margin: 0;
    padding: 6px 10px;
    color: var(--rv-muted);
    font-size: 14px;
  }
  .filters-label > .lbl-ic {
    flex: none;
    width: 18px;
    height: 18px;
    color: var(--rv-accent-ink);
  }
  .incluir:not(.shut) {
    margin: 4px 0 8px;
  }
  /* 2.67.0: Incluir folds with a tap (the arrow at the end); closed, only the ones on; open again on each visit */
  .filters-label::after {
    content: "";
    flex: none;
    width: 18px;
    height: 18px;
    margin-left: auto;
    background: var(--rv-muted);
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 18px no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 18px no-repeat;
    transition: transform 0.2s;
  }
  .filters-label[aria-expanded="false"]::after {
    transform: rotate(-90deg);
  }
  .filters.shut,
  .incluir.shut {
    display: none;
  }
  /* 2.94.0: o Agrupar por fechado mostra o escolhido ao lado do título */
  /* 2.97.1 (o dono: "ali dos filtros não criar segunda linha, colocar ... no final se não couber") */
  .filters-label .filters-val {
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    color: var(--rv-muted);
    font-weight: 500;
  }
  /* 2.68.0: Incluir › De quem é, a person's lists (with the ones of everyone) */
  .filters-sub {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: -6px 0 8px;
    font-size: 13px;
    font-weight: 500;
    color: var(--rv-text-2);
  }
  .filters {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin: 0 0 18px;
  }
  .filters .pick {
    justify-content: center;
    min-width: 0;
    min-height: 42px;
    padding-left: 10px; /* 2.177.0: o respiro das escolhas das janelas; com 13, em 360 px o «Equipamentos» perdia o fim */
    padding-right: 10px;
    white-space: normal;
    text-align: center;
    line-height: 1.2;
  }
  /* 2.85.0: Buscar › Agrupar por; 2.95.0, no padrão da família (o dos Consumíveis do InventarIA): as escolhas numa barra só,
     do mesmo tamanho, e cada grupo com o ícone, o nome, quantos e a seta */
  .seg.agrupar-seg {
    display: grid;
    grid-template-columns: repeat(var(--n, 3), minmax(0, 1fr));
    margin: 0 0 18px;
  }
  .seg.agrupar-seg button {
    min-width: 0;
    padding-left: 6px;
    padding-right: 6px;
  }
  .seg.agrupar-seg button > span {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  /* 2.175.0 (RE-T19): em 320 px, com três escolhas, o «Cômodo» perdia a última letra (o semcorte.js aceita 1 px) */
  @media (max-width: 360px) {
    .seg.agrupar-seg button {
      gap: 4px;
      padding-left: 3px;
      padding-right: 3px;
    }
  }
  .panel.search-list > .grp-h {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    padding: 12px 0;
    margin: 0;
    background: none;
    border: 0;
    text-align: left;
    color: inherit;
    font: inherit;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .panel.search-list > .grp-h .tile {
    width: 36px;
    height: 36px;
    border-radius: 11px;
  }
  /* sem a cor de uma lista (Prazo, Cômodo): o ícone na cor do app */
  .panel.search-list:not([style*="--cs"]) > .grp-h .tile {
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
  }
  /* 2.169.0: o grupo de um cômodo ou de uma pessoa com cor: o ícone na cor dele */
  .panel.search-list > .grp-h .tile[style*="--cs"] {
    background: var(--cs);
    color: var(--ci);
  }
  .panel.search-list > .grp-h .tile .i {
    width: 18px;
    height: 18px;
  }
  /* 2.177.0 (o nome principal sai inteiro): o nome do grupo e quantos, ao lado. O nome comprido passa para a linha de baixo;
     quantos só desce para baixo dele quando uma palavra não cabe ao lado (o celular estreito) */
  .grp-t {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0 12px;
  }
  .grp-t > b,
  .grp-t > h2 {
    flex: 1;
    flex-basis: min-content;
    min-width: 0;
    max-width: 100%;
    overflow-wrap: break-word;
  }
  .grp-h .grp-t > b {
    font-family: var(--rv-display);
    font-size: 20px;
    font-weight: 600;
    line-height: 1.2;
  }
  .grp-h .grp-n {
    flex: none;
    color: var(--rv-muted);
    font-size: 14px;
  }
  .panel.search-list > .grp-h::after {
    content: "";
    flex: none;
    width: 18px;
    height: 18px;
    background: var(--rv-muted);
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 18px no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / 18px no-repeat;
    transition: transform 0.2s;
  }
  /* 2.95.1 (o dono: "aumentar um pouco a borda dos itens… ficou colado com os textos"): o mesmo respiro em cima e embaixo,
     aberto ou fechado */
  .panel.search-list > .grp-h[aria-expanded="false"] {
    padding: 12px 0;
  }
  .panel.search-list > .grp-h[aria-expanded="false"]::after {
    transform: rotate(-90deg);
  }
  /* an odd one at the end (only Cômodos or only Equipamentos on) takes the whole row */
  .filters .pick:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }
  /* 2.165.10 (o dono, com o print do Buscar › Filtros › De quem é numa tela larga: "ficou errado aqui, tinha espaço pro
     [outro] do lado e do nada jogou em linha debaixo"): com lugar, todas as escolhas numa linha só, do mesmo tamanho, como o
     Agrupar por (o --n no style); no celular estreito, como antes: duas por linha e o ímpar do fim na linha toda */
  .incluir {
    container-type: inline-size;
  }
  @container (min-width: 560px) {
    .filters[style*="--n"] {
      grid-template-columns: repeat(var(--n), minmax(0, 1fr));
    }
    .filters[style*="--n"] .pick:last-child:nth-child(odd) {
      grid-column: auto;
    }
  }

  /* Opções › Prazos › Avisar o que vence hoje, the piece of every app of the family (the model is the GerencIA):
     the time in a box of the app (half to half an hour, no AM/PM) in the first of two equal halves (the second is for
     "A cada", where an app has it), a button for each person of the house (the same size, side by side) and Testar no
     meu celular with the whole width under them */
  .due-alert {
    padding: 4px 0 6px;
  }
  .due-alert .field {
    margin: 10px 0 0;
  }
  .alert-when {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
  .alert-when > * {
    min-width: 0;
  }
  /* o Horário sozinho (sem o A cada) na largura dos outros botões do quadro (o dono: "deixa a hora na largura padrão") */
  .alert-when > :only-child {
    grid-column: 1 / -1;
  }
  .due-alert .remind-test {
    width: 100%;
    margin-top: 14px;
  }
  .sheet .btn.lembrar {
    width: 100%;
    margin-bottom: 10px;
  }
  .due-who {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
  .due-who .dw {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    min-width: 0;
    min-height: 50px;
    padding: 6px 12px;
    border-radius: 12px;
    border: 1.5px solid var(--rv-line-strong);
    background: var(--rv-surface-2);
    color: var(--rv-text);
    font-size: 14px;
    text-align: center;
  }
  .due-who .dw .i {
    width: 17px;
    height: 17px;
    flex: none;
    color: var(--rv-muted);
  }
  .due-who .dw b {
    min-width: 0;
    line-height: 1.2;
    overflow-wrap: break-word;
    font-weight: 600;
  }
  .due-who .dw span {
    color: var(--rv-muted);
    font-size: 13px;
    white-space: nowrap;
  }
  .due-who .dw.on {
    border-color: var(--rv-accent);
    background: color-mix(in srgb, var(--rv-accent) 16%, var(--rv-surface-2));
  }
  .due-who .dw.on .i {
    color: var(--rv-accent-ink);
  }
  .due-who .dw.off b {
    color: var(--rv-muted);
  }
  /* 2.169.0: a pessoa com a cor da CronologIA: o ícone na cor; marcada, o fundo tingido e a borda */
  .due-who .dw.cor .i {
    color: var(--ci);
  }
  .due-who .dw.cor.on {
    border-color: var(--c);
    background: var(--cs);
  }

  /* ---------- chips / pickers ---------- */
  .pick {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    border: 1.5px solid var(--rv-line-strong);
    border-radius: 12px;
    padding: 8px 13px;
    font-size: 14px;
    font-weight: 500;
    color: var(--rv-text-2);
    white-space: nowrap;
    max-width: 100%;
    position: relative;
  }
  .pick > span {
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .pick .i {
    width: 17px;
    height: 17px;
  }
  .pick.on {
    background: var(--rv-accent);
    border-color: var(--rv-accent);
    color: var(--rv-on-accent);
    font-weight: 600;
  }
  .pick.list .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--c);
    flex: none;
  }
  .pick.list.on {
    background: var(--cs);
    border-color: var(--c);
    color: var(--rv-text);
  }
  .pick.ghost {
    border-style: dashed;
  }
  .chip-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  /* the choices of a form (Prazo, Repete, Lista): buttons of the same width, like the EconomIA */
  /* Cômodo locked by the equipment: the rooms of the items stay marked, the others fade */
  .pick:disabled {
    cursor: default;
    opacity: 0.5; /* como o .btn:disabled */
  }
  .chip-row.locked .pick:disabled {
    cursor: default;
    opacity: 0.4;
  }
  .chip-row.locked .pick.on:disabled {
    opacity: 1;
  }
  .chip-row.grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 9.5em), 1fr));
    gap: 8px;
  }
  /* 2.80.0: Pontos para quem concluir: os botões na mesma grade, três por linha no celular */
  .chip-row.grid.pts-row {
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 6.6em), 1fr));
  }
  /* 2.175.0 (RE-T21; o dono: "botões devem ocupar a largura inteira da tela"): as colunas saem da largura do campo, e nenhuma
     linha termina com vão (o emColunas, no util.js). Sem as @container, ficam as regras de cima */
  .field:has(> .chip-row.grid) {
    container: escolhas / inline-size;
  }
  ${unsafeCSS(ESCOLHAS_CSS)}
  /* no computador, a fileira que o semcorte.js pôs numa linha só */
  .chip-row.grid.sc-linha > .pick {
    grid-column: auto !important;
  }
  .chip-row.grid .pick {
    justify-content: center;
    min-height: 44px;
    padding: 8px 10px;
    text-align: center;
    white-space: normal;
    line-height: 1.2;
    min-width: 0;
  }
  .chip-row.grid .pick > span {
    overflow: visible;
    text-overflow: clip;
  }

  /* Outro horário: the box of the times, out of sight (the button opens it in the sheet of selectsheet.js) */
  .time-box {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
    overflow: hidden;
    clip-path: inset(50%);
    pointer-events: none;
  }

  /* ---------- settings ---------- */
  .row {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 13px 0;
    border-top: 1px solid var(--rv-line);
    width: 100%;
    text-align: left;
    min-height: 54px;
  }
  .panel > .overline + .row,
  .panel > .row:first-child {
    border-top: 0;
  }
  .row.col {
    flex-direction: column;
    align-items: stretch;
  }
  .row .grow {
    flex: 1;
    min-width: 0;
  }
  .row .label {
    font-size: 16px;
    font-weight: 500;
  }
  .row .hint {
    font-size: 14px;
    color: var(--rv-muted);
    margin-top: 2px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .row .tile {
    width: 40px;
    height: 40px;
    border-radius: 12px;
  }
  .row .tile .i {
    width: 20px;
    height: 20px;
  }
  /* 2.129.0 (o dono, na CronologIA, com o print do O placar fecha: "colocar os botões no modelo padrão, isso tem que estar
     no nosso padroes.md, esse jeito sem borda não fica bom"; à pergunta, "Em todo lugar"): a barra de escolhas é feita dos
     mesmos botões das escolhas (o .pick), com a borda, do mesmo tamanho, lado a lado; a marcada cheia na cor do app.
     Nunca a barra cinza com a escolhida em branco. */
  .seg {
    display: flex;
    gap: 8px;
  }
  .seg button {
    flex: 1;
    padding: 9px 6px;
    border: 1.5px solid var(--rv-line-strong);
    border-radius: 12px;
    font-weight: 500;
    font-size: 14px;
    color: var(--rv-text-2);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
  }
  .seg button .i {
    width: 17px;
    height: 17px;
  }
  .seg button.on {
    background: var(--rv-accent);
    border-color: var(--rv-accent);
    color: var(--rv-on-accent);
    font-weight: 600;
  }
  .switch {
    position: relative;
    width: 50px;
    height: 30px;
    flex: none;
  }
  .switch input {
    position: absolute;
    inset: 0;
    opacity: 0;
    margin: 0;
    cursor: pointer;
    z-index: 1;
  }
  .switch .track {
    position: absolute;
    inset: 0;
    border-radius: 15px;
    background: var(--rv-line-strong);
    transition: background 0.18s;
  }
  .switch .track::after {
    content: "";
    position: absolute;
    top: 3px;
    left: 3px;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    transition: transform 0.2s cubic-bezier(0.3, 1.4, 0.5, 1);
  }
  .switch input:checked + .track {
    background: var(--rv-accent);
  }
  .switch input:checked + .track::after {
    transform: translateX(20px);
  }
  .switch input:focus-visible + .track {
    outline: 2px solid var(--rv-accent-ink);
    outline-offset: 2px;
  }
  .icon-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(46px, 1fr));
    gap: 8px;
  }
  .ig {
    aspect-ratio: 1;
    border-radius: var(--rv-r-ctl);
    display: grid;
    place-items: center;
    color: var(--rv-muted);
    background: var(--rv-surface-2);
  }
  .ig.on {
    background: var(--cs);
    color: var(--ci);
    box-shadow: inset 0 0 0 2px var(--c);
  }
  .side-tile.sem {
    background: none;
  }
  .row .tile.sem {
    background: var(--rv-surface-2);
    box-shadow: inset 0 0 0 1.5px var(--rv-line-strong);
  }
  .foot {
    text-align: center;
    color: var(--rv-muted);
    font-size: 13px;
    margin: 26px 0 8px;
    line-height: 1.6;
  }
  .foot b {
    font-family: var(--rv-display);
    font-size: 19px;
    color: var(--rv-muted);
    letter-spacing: 0.3px;
    font-weight: 600;
  }
  /* 2.165.2 (o dono: «O nome resolvia lá embaixo deve ficar com ia colorido igual o correria, vale para todos os apps»): o
     «IA» do nome na cor do «IA» da marca do alto (o .brand span) */
  .foot b .ia {
    color: var(--rv-accent-ink);
  }

  /* ---------- bottom nav ---------- */
  nav {
    flex: none;
    background: var(--rv-nav);
    border-top: 1px solid var(--rv-line);
    padding-bottom: env(safe-area-inset-bottom, 0px);
  }
  nav .tabs {
    max-width: 600px;
    margin: 0 auto;
    height: var(--rv-nav-h);
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    align-items: center;
  }
  .tab {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    font-weight: 500;
    color: var(--rv-muted);
    padding: 8px 0;
    position: relative;
  }
  .tab .i {
    width: 23px;
    height: 23px;
  }
  .tab.on {
    color: var(--rv-text);
    font-weight: 600;
  }
  .tab.on .i {
    color: var(--rv-accent-ink);
  }
  .tab .badge {
    position: absolute;
    top: 0;
    left: calc(50% + 5px);
    min-width: 22px;
    height: 20px;
    padding: 0 6px;
    border-radius: 11px;
    background: var(--rv-late);
    color: var(--rv-on-late);
    font-family: var(--rv-display);
    font-size: 13px;
    font-weight: 600;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0 0 2px var(--rv-nav);
    box-sizing: border-box;
  }
  /* Adicionar: only the + (2.61.0, every app of the family): the button stands out already, no text under it */
  .tab.fab {
    color: var(--rv-text);
    font-weight: 600;
    justify-content: center;
  }
  .tab.fab .pill {
    width: 62px;
    height: 44px;
    border-radius: 15px;
    background: var(--rv-accent);
    color: var(--rv-on-accent);
    display: grid;
    place-items: center;
    transition: transform 0.12s;
  }
  .tab.fab:active .pill {
    transform: scale(0.92);
  }
  .tab.fab .pill .i {
    width: 24px;
    height: 24px;
    stroke-width: 2.4;
  }

  /* ---------- sheet ---------- */
  .scrim {
    position: fixed;
    inset: 0;
    background: var(--rv-scrim);
    z-index: 20;
    overflow: hidden;
    overscroll-behavior: contain;
    animation: rv-fade 0.2s ease both;
  }
  @keyframes rv-fade {
    from {
      opacity: 0;
    }
  }
  .sheet {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 21;
    max-width: 640px;
    margin: 0 auto;
    max-height: 90%;
    overflow-y: auto;
    overscroll-behavior: contain;
    background: var(--rv-surface);
    border-radius: 28px 28px 0 0;
    /* 2.185.0: a folga de baixo, uma só para a janela e para o pé preso */
    --pe-baixo: calc(22px + env(safe-area-inset-bottom, 0px));
    padding: 10px 20px var(--pe-baixo);
    scroll-padding-top: 76px;
    scroll-padding-bottom: 96px; /* o pé preso */
    box-shadow: var(--rv-shadow);
    animation: rv-up 0.3s cubic-bezier(0.2, 0.9, 0.25, 1) both;
  }
  @keyframes rv-up {
    from {
      transform: translateY(100%);
    }
  }
  .sheet-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 14px;
  }
  /* a janela com o acabamento dos outros apps (a revisão da primeira versão; o dono: "Tudo que é big e padrão pode ajustar"):
     a linha embaixo do título, de borda a borda, e nenhuma alça (a janela não arrasta); o título e o X ficam à vista
     enquanto ela rola */
  .sheet > .sheet-head {
    position: sticky;
    top: -10px; /* o respiro de cima da janela: o grudado conta a partir dele */
    z-index: 3;
    margin: -10px -20px 18px;
    padding: 14px 20px 12px;
    background: var(--rv-surface);
    border-bottom: 1px solid var(--rv-line);
  }
  .sheet-head h3 {
    font-size: 22px;
    font-weight: 600;
    line-height: 1.15;
  }
  .sheet-head .icon-btn {
    width: 42px;
    height: 42px;
    margin-right: -8px;
    color: var(--rv-muted);
  }
  .field {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 18px;
  }
  .field > .flabel {
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0;
    text-transform: none;
    color: var(--rv-text-2);
  }
  .field textarea,
  .field input[type="text"] {
    width: 100%;
    border: 1.5px solid var(--rv-line-strong);
    background: var(--rv-bg);
    border-radius: var(--rv-r-ctl);
    padding: 12px 14px;
    font-size: 16px;
    outline: 0;
    resize: none;
    line-height: 1.4;
  }
  /* 2.167.0 (a skill padroes-tela, «Proibido» 5; o dono: "campo de parcelas totalmente fora do padrão dos apps"): o campo
     de número é um campo de texto com inputmode="numeric", sem as setas do navegador, com a medida dos outros campos;
     só mais estreito (o padding do campo também dentro da linha do Outro, que tem o seu) */
  .field input.num,
  .field .time-row input.num {
    width: 84px;
    padding: 12px 14px;
    text-align: center;
  }
  .field textarea:focus,
  .field input:focus {
    border-color: var(--rv-accent);
  }
  /* 2.123.0 (o PADROES.md, «Campo obrigatório»; o dono: "campos obrigatórios deve ter talvez uma borda diferente"): o
     campo que o Salvar recusa vazio tem a borda na cor do app, com a mesma espessura; recusado (aria-invalid), a borda
     vermelha, a do Apagar, até a pessoa escrever */
  .field textarea[aria-required="true"],
  .field input[aria-required="true"] {
    border-color: color-mix(in srgb, var(--rv-accent) 55%, var(--rv-line-strong));
  }
  .field textarea[aria-required="true"]:focus,
  .field input[aria-required="true"]:focus {
    border-color: var(--rv-accent);
  }
  .field textarea[aria-invalid="true"],
  .field input[aria-invalid="true"],
  .field textarea[aria-invalid="true"]:focus,
  .field input[aria-invalid="true"]:focus {
    border-color: var(--rv-late);
  }
  /* 2.176.0 (RE-T24): o que falta escrever, embaixo do campo recusado */
  .field [aria-invalid="true"] ~ .field-hint,
  .field .com-marca:has([aria-invalid="true"]) ~ .field-hint {
    color: var(--rv-late);
  }
  .field .time-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 4px;
  }
  /* 2.183.0: Repete › Todo ano: o mês ao lado do dia */
  .field .time-row .rep-mes {
    flex: 1;
    max-width: 220px;
    min-width: 0;
  }
  @media (max-width: 374px) {
    .field .rep-modos ~ .time-row {
      gap: 8px;
    }
    .field .rep-modos ~ .time-row input.num {
      width: 54px;
      padding: 12px 4px;
    }
    .field .rep-modos ~ .time-row .tl {
      white-space: nowrap;
    }
    .field .rep-modos ~ .time-row .rep-mes {
      padding-left: 10px;
    }
  }
  .field .time-row input {
    width: auto;
    padding: 9px 12px;
    font-size: 16px;
  }
  .field .time-row .tl {
    color: var(--rv-muted);
    font-weight: 500;
    font-size: 14px;
  }
  .sheet-actions {
    display: flex;
    gap: 10px;
    margin-top: 8px;
  }
  /* 2.183.0 (a ideia «Salvar sempre à vista»): o pé da janela fica preso embaixo, com o fundo dela, e o que rola passa por
     trás. A folga de baixo da janela (os 22 px e a borda do aparelho) vai para dentro dele: o grudado conta a partir dela,
     como no título */
  .sheet > .sheet-actions {
    position: sticky;
    bottom: calc(-1 * var(--pe-baixo));
    z-index: 3;
    margin: 8px -20px calc(-1 * var(--pe-baixo));
    padding: 0 20px var(--pe-baixo);
    background: var(--rv-surface);
    /* o respiro em cima dos botões é uma sombra: o vão até o último campo continua o de sempre (18 px) */
    --pe-alto: -12px;
    box-shadow: 0 var(--pe-alto) 0 var(--rv-surface), 0 calc(var(--pe-alto) - 1px) 0 transparent;
  }
  /* a linha em cima do pé, como a do título, só enquanto há mais coisa para baixo (onde o navegador sabe contar a rolagem) */
  @supports (animation-timeline: scroll()) {
    .sheet > .sheet-actions {
      animation: pe-linha linear both;
      animation-timeline: scroll(nearest block);
    }
    @keyframes pe-linha {
      0%,
      97% {
        box-shadow: 0 var(--pe-alto) 0 var(--rv-surface), 0 calc(var(--pe-alto) - 1px) 0 var(--rv-line);
      }
      100% {
        box-shadow: 0 var(--pe-alto) 0 var(--rv-surface), 0 calc(var(--pe-alto) - 1px) 0 transparent;
      }
    }
  }
  /* 2.185.0: depois de uma nota, de um aviso, da lista da revisão, dos cartões da Ordem dos cartões ou do Falar, os mesmos 18 px de
     depois de um campo; depois do Mais detalhes fechado, o respiro acaba na linha dele */
  .sheet > :is(.sheet-note, .imp-error, .imp-loading, .imp-list, .now-cards, .mais-fotos, .voice) + .sheet-actions {
    margin-top: 18px;
  }
  .det-campos[hidden] + .sheet-actions {
    --pe-alto: -8px;
  }
  /* com o teclado aberto numa tela baixa, o pé deixa o lugar para o que se escreve */
  @media (max-height: 420px) {
    .sheet > .sheet-actions {
      position: static;
    }
  }
  /* 2.183.0: Novo item › Mais detalhes, a linha que dobra (o mesmo .agrupar-l) entre os campos e os botões */
  .sheet > .det-linha {
    margin: -8px 0 8px;
    padding: 0; /* o ícone e a seta na linha dos outros campos */
  }
  .det-campos[hidden] {
    display: none;
  }
  /* o Adicionar e abrir outro (PADROES.md): o nome em duas linhas justas cabe nos 50 px da família, com o ícone (o dono:
     "Botões devem ter ícone"; onde nem assim cabe, o semcorte.js diminui a letra antes de tirar o ícone) */
  .sheet-actions > .btn.outro,
  .sheet-actions > .btn.outro ~ .btn.primary {
    white-space: normal;
    line-height: 1.12;
    padding-top: 3px;
    padding-bottom: 3px;
    text-wrap: balance;
  }
  /* no celular estreito, o respiro de dentro menor: o nome em duas linhas cabe nos 50 px com o ícone (o dono: "Todo. Botões devem ter ícone"; em 320 px ia para três linhas, 58 px) */
  @media (max-width: 380px) {
    .sheet-actions > .btn.outro,
    .sheet-actions > .btn.outro ~ .btn.primary {
      padding-left: 10px;
      padding-right: 10px;
      gap: 5px;
    }
  }
  .btn {
    flex: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 50px;
    border-radius: var(--rv-r-ctl);
    font-weight: 500;
    font-size: 15px;
    padding: 0 18px;
    transition: transform 0.12s;
  }
  .btn > .i {
    width: 18px; /* 2.175.0 (RE-T27): eram 22 px, o ícone solto */
    height: 18px;
    flex: none;
  }
  .btn:active {
    transform: scale(0.97);
  }
  /* PADROES.md (o dono: "os botões de adicionar/salvar devem ficar com outra cor, verde talvez… um verde padrão que não tenha nas cores dos temas"): a ação principal em verde, as escolhas na cor do app */
  .btn.primary {
    background: var(--acao, #1a7f37);
    color: #fff;
    font-weight: 600;
  }
  /* PADROES.md (o dono: "Em todas as telas de configurações, algum atalho para expandir e retrair TUDO"): o Abrir tudo e o
     Fechar tudo (o dobrartudo.js), na cor do app, sem caixa, à direita */
  .dobrar-tudo {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 40px;
    padding: 0 2px;
    background: none;
    border: 0;
    color: var(--rv-accent-ink);
    font: inherit;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .dobrar-tudo[hidden] {
    display: none;
  }
  /* PADROES.md (o dono: "não deixa ele avulso, coloca uma linha e na direita coloca a opção"): sem a busca ao lado, no fim
     de uma linha fina; escondido o botão, a linha some junto */
  .dobrar-linha {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 0 0 10px;
  }
  .dobrar-linha::before {
    content: "";
    flex: 1;
    height: 1px;
    background: var(--rv-line);
  }
  .dobrar-linha:has(> .dobrar-tudo[hidden]) {
    display: none;
  }
  /* 2.115.0: nas janelas, logo depois do título (o dobrartudo.js põe) */
  .sheet .dobrar-linha.dt-janela {
    margin: -6px 0 8px;
  }
  /* o Abrir tudo e o Fechar tudo da janela no cabeçalho, antes do X (o dono, com as duas linhas no alto: "gostei da ideia 1,
     pode seguir"); numa tela estreita, só o ícone */
  .sheet-head > .dobrar-tudo.dt-cab {
    flex: none;
    margin-left: auto;
  }
  @media (max-width: 420px) {
    .sheet-head > .dobrar-tudo.dt-cab .dt-l {
      display: none;
    }
  }
  .res-head .dobrar-tudo {
    margin-left: auto;
  }
  .res-head .dobrar-tudo:not([hidden]) + .text-btn {
    margin-left: 18px;
  }
  /* PADROES.md (o dono: "Botões de novo/adicionar xxxxx deve ter uma cor fixa entre os apps, pode ser cor laranja que não
     temos em nossos temas"): o Nova <coisa> e o Adicionar <coisa> das telas em laranja, #c83c0a, fora da paleta */
  .btn.nova {
    background: var(--nova, #c83c0a);
    border-color: transparent;
    color: #fff;
    font-weight: 600;
  }
  .btn.outline {
    border: 1.5px solid var(--rv-line-strong);
  }
  /* PADROES.md: Apagar sempre em vermelho, o contorno e o texto */
  .btn.danger {
    flex: none;
    color: var(--rv-late);
    border: 1.5px solid color-mix(in srgb, var(--rv-late) 55%, transparent);
  }
  /* PADROES.md: botões lado a lado têm o mesmo tamanho; na confirmação, metade para cada um */
  .confirm-text + .sheet-actions > .btn {
    flex: 1 1 0;
    min-width: 0;
    padding-inline: 10px; /* em 320 px, mais lugar para o nome */
  }
  .menu-row {
    display: flex;
    align-items: center;
    gap: 14px;
    width: 100%;
    padding: 13px 4px;
    font-size: 16px;
    font-weight: 500;
    text-align: left;
    border-top: 1px solid var(--rv-line);
  }
  .menu-row:first-of-type {
    border-top: 0;
  }
  .menu-row .i {
    color: var(--rv-muted);
  }
  .menu-row.danger,
  .menu-row.danger .i {
    color: var(--rv-late);
  }
  .menu-row .sub {
    margin-left: auto;
    color: var(--rv-muted);
    font-weight: 400;
    font-size: 14px;
  }
  .confirm-text {
    color: var(--rv-text-2);
    font-size: 16px;
    line-height: 1.5;
    margin: -4px 0 20px;
  }

  /* ---------- import ---------- */
  /* 2.175.0 (RE-T28; o PADROES.md, «O ícone ao lado do texto»): Colar mensagem, Escolher fotos ou PDF e Digitalizar com IA são
     as escolhas de sempre (.chip-row.grid). Sem câmera (o http), o Digitalizar diz por quê embaixo do nome */
  .pick.no-cam {
    border-style: dashed;
  }
  .pick.no-cam small {
    display: block;
    font-size: 12px;
    font-weight: 500;
    color: var(--rv-late-ink);
  }
  /* 2.165.9 (PADROES.md: Faixa de alerta e alerta retrátil) */
  .ai-box {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    padding: 11px 13px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--rv-warn, #b45309) 12%, var(--rv-surface));
    border: 1px solid color-mix(in srgb, var(--rv-warn, #b45309) 32%, transparent);
    font-size: 14px;
    line-height: 1.45;
    color: var(--rv-text-2);
    margin-bottom: 18px;
  }
  .ai-box .i {
    flex: none;
    width: 18px;
    height: 18px;
    margin-top: 1px;
    color: var(--rv-warn, #b45309);
  }
  .aviso-det {
    background: color-mix(in srgb, var(--rv-warn, #b45309) 12%, var(--rv-surface));
    border: 1px solid color-mix(in srgb, var(--rv-warn, #b45309) 32%, transparent);
    border-radius: 12px;
    overflow: hidden;
  }
  .aviso-det > summary {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 11px 13px;
    cursor: pointer;
    list-style: none;
    font-size: 14px;
    font-weight: 650;
    color: var(--rv-warn, #b45309);
    -webkit-tap-highlight-color: transparent;
  }
  .aviso-det > summary::-webkit-details-marker { display: none; }
  .aviso-det > summary .av-t { flex: 1 1 auto; min-width: 0; }
  .aviso-det > summary .av-n {
    font-size: 13px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--rv-warn, #b45309) 14%, transparent);
    color: var(--rv-warn, #b45309);
    white-space: nowrap;
  }
  .aviso-det > summary .av-ch { width: 16px; height: 16px; flex: none; transition: transform .15s; }
  .aviso-det[open] > summary .av-ch { transform: rotate(180deg); }
  .aviso-det .av-lista {
    list-style: none;
    margin: 0;
    padding: 0 13px 10px;
    border-top: 1px solid color-mix(in srgb, var(--rv-warn, #b45309) 18%, transparent);
  }
  .aviso-det .av-lista li {
    padding: 7px 0;
    font-size: 13.5px;
    color: var(--rv-text);
    border-top: 1px solid color-mix(in srgb, var(--rv-warn, #b45309) 14%, transparent);
  }
  .aviso-det .av-lista li:first-child { border-top: 0; padding-top: 9px; }
  .sheet-lead {
    margin: -4px 2px 16px;
    font-size: 15px;
    line-height: 1.5;
    color: var(--rv-muted);
  }
  /* 2.175.0 (RE-T25): parado, o texto no cinza do app (legível) e só o ícone apagado */
  .panel.paused .row:not(.switch-row) :is(.label, .hint),
  .sub-box.paused .row :is(.label, .hint) {
    color: var(--rv-muted);
  }
  .panel.paused .row:not(.switch-row) .tile,
  .sub-box.paused .row .tile {
    opacity: 0.55;
  }
  .imp-error {
    display: flex;
    gap: 9px;
    align-items: flex-start;
    padding: 11px 13px;
    border-radius: 13px;
    background: var(--rv-late-soft);
    color: var(--rv-late-ink);
    font-size: 13px;
    line-height: 1.45;
    margin-bottom: 14px;
  }
  .imp-error.soft {
    background: var(--rv-surface-2);
    color: var(--rv-text-2);
  }
  /* o Ver IA numa linha só dele, embaixo do aviso */
  .imp-error.soft .text-btn.inline {
    display: flex;
    padding: 6px 0 0;
  }
  .imp-error .i {
    width: 17px;
    height: 17px;
    margin-top: 1px;
    flex: none;
  }
  .imp-error.soft .i {
    color: var(--rv-accent-ink);
  }
  .thumbs {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    margin: -2px 0 14px;
    padding-bottom: 2px;
  }
  .thumbs img {
    width: 64px;
    height: 64px;
    object-fit: cover;
    border-radius: 12px;
    flex: none;
    border: 1px solid var(--rv-line);
  }
  /* 2.71.0: o PDF lido (Escolher fotos ou PDF) */
  .thumbs .thumb-pdf {
    width: 64px;
    height: 64px;
    border-radius: 12px;
    flex: none;
    display: grid;
    place-items: center;
    border: 1px solid var(--rv-line);
    color: var(--rv-accent-ink, var(--rv-accent));
  }
  .imp-loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    padding: 26px 0 30px;
    color: var(--rv-muted);
    font-weight: 500;
    font-size: 15px;
  }
  .spin {
    color: var(--rv-accent-ink);
    animation: rv-spin 0.9s linear infinite;
  }
  .spin .i {
    width: 34px;
    height: 34px;
  }
  @keyframes rv-spin {
    to {
      transform: rotate(360deg);
    }
  }
  .imp-list {
    border: 1px solid var(--rv-line);
    border-radius: 16px;
    padding: 4px 6px 10px 12px;
    margin-bottom: 18px;
  }
  .imp-row {
    display: flex;
    align-items: center;
    gap: 10px;
    border-bottom: 1px solid var(--rv-line);
    padding: 4px 0;
  }
  /* 2.177.0 (RE-T26): escolher é o círculo do Selecionar (a .sel-mark do busca.js), com 44 px de toque */
  .imp-row .check {
    width: 26px;
    height: 26px;
    border-width: 2px;
    border-radius: 50%;
    margin: 0;
  }
  .imp-row .check::after {
    inset: -11px;
  }
  .imp-row .check .i {
    width: 15px;
    height: 15px;
    stroke-width: 3;
  }
  /* the text of each item: all of it, growing with the text (2.63.0: was one line, cut) */
  .imp-row .imp-text {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    background: none;
    font: inherit;
    font-size: 16px;
    line-height: 1.35;
    color: var(--rv-text);
    min-height: 0; /* 2.188.0: a altura do texto, no meio da linha com o círculo e o X */
    padding: 10px 0;
    resize: none;
    field-sizing: content;
  }
  .imp-row.off .imp-text {
    color: var(--rv-muted);
    text-decoration: line-through;
  }
  /* the list, the room and the equipment of each item: chips under the text, a native picker over them */
  .imp-row.has-dest {
    flex-wrap: wrap;
    row-gap: 0;
    padding-bottom: 10px;
  }
  .imp-dest {
    position: relative;
    flex: 0 1 auto;
    display: flex;
    align-items: center;
    gap: 6px;
    max-width: 100%;
    min-height: 28px;
    padding: 4px 10px;
    border-radius: 14px;
    background: var(--cs);
    color: var(--ci);
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    box-sizing: border-box;
  }
  .imp-dest .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--c);
    flex: none;
  }
  .imp-dest .dname {
    min-width: 0;
    line-height: 1.25;
    text-align: left;
    overflow-wrap: break-word;
  }
  .imp-dest .i {
    width: 14px;
    height: 14px;
    flex: none;
  }
  /* 2.177.0 (RE-T26): 44 px de toque, 8 a mais em cima e embaixo da etiqueta (a caixa de escolha fica por cima) */
  .imp-dest::before,
  .imp-dest select {
    position: absolute;
    inset: -8px 0;
  }
  .imp-dest::before {
    content: "";
  }
  .imp-dest select {
    width: 100%;
    height: calc(100% + 16px);
    opacity: 0;
    cursor: pointer;
    font-size: 16px;
  }
  .imp-dest:focus-within {
    outline: 2px solid var(--c);
    outline-offset: 1px;
  }
  /* the room chip: neutral, beside the list chip */
  .imp-dest.imp-room {
    --c: var(--rv-muted);
    --cs: color-mix(in srgb, var(--rv-muted) 14%, transparent);
    --ci: var(--rv-text-2);
  }
  /* list, room and equipment under the text: they wrap, all with the indent of the text */
  .imp-chips {
    /* por cima do respiro de baixo do texto: o toque perto da etiqueta é dela, sem abrir o teclado; o resto da fileira não
       tira nada do toque do círculo nem do X */
    position: relative;
    pointer-events: none;
    flex-basis: 100%;
    display: flex;
    flex-wrap: wrap;
    gap: 10px 6px;
    margin-top: -8px;
    padding: 8px 0 0 36px;
    box-sizing: border-box;
    min-width: 0;
  }
  .imp-chips > * {
    pointer-events: auto;
  }
  /* the equipment of a row: the search opens under it */
  .imp-eq {
    flex-basis: 100%;
    padding: 10px 0 2px 36px;
    box-sizing: border-box;
    display: grid;
    gap: 6px;
  }
  button.imp-dest {
    font: inherit;
    font-size: 13px;
    font-weight: 600;
    border: 0;
  }
  .imp-dest.open {
    outline: 2px solid var(--c);
    outline-offset: 1px;
  }
  .imp-dest.imp-room.none,
  .imp-row.off .imp-dest {
    --c: var(--rv-muted);
    --cs: var(--rv-surface-2);
    --ci: var(--rv-muted);
  }
  .icon-btn.mini {
    position: relative;
    width: 36px;
    height: 36px;
    color: var(--rv-faint);
  }
  .icon-btn.mini .i {
    width: 18px;
    height: 18px;
  }
  .imp-list .add-row {
    width: 100%;
    justify-content: center;
    margin-top: 10px;
  }
  .sheet-note {
    color: var(--rv-muted);
    font-size: 13px;
    line-height: 1.5;
    margin: 12px 2px 0;
  }
  .sheet-note.with-icon {
    display: flex;
    gap: 8px;
    align-items: flex-start;
  }
  .sheet-note.with-icon .i {
    flex: none;
    width: 16px;
    height: 16px;
    margin-top: 2px;
  }
  .sheet-note.top {
    margin: -6px 2px 14px;
  }
  .ro-item {
    border: 1px solid var(--rv-line);
    background: var(--rv-surface-2);
    border-radius: 14px;
    padding: 14px;
    display: grid;
    gap: 8px;
  }
  .ro-item b {
    font-size: 17px;
    line-height: 1.35;
    color: var(--rv-text);
    overflow-wrap: anywhere;
  }
  .ro-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .ro-tags .tag {
    max-width: 100%;
    white-space: normal;
  }
  .ro-item p {
    margin: 0;
    font-size: 14px;
    line-height: 1.45;
    color: var(--rv-muted);
    white-space: pre-line;
    overflow-wrap: anywhere;
  }
  .sheet-head .back {
    width: 40px;
    height: 40px;
    margin-left: -10px;
    margin-right: -6px;
    color: var(--rv-text);
  }
  .sheet-head h3 {
    flex: 1;
  }
  .btn:disabled {
    opacity: 0.5;
  }

  /* ---------- page header (same values as EconomIA / InventarIA) ---------- */
  .brand-head {
    margin: 2px 2px 18px;
  }
  .eyebrow {
    margin: 0;
    font-size: 12px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--rv-muted);
    font-weight: 600;
  }
  .brand {
    font-family: var(--rv-display);
    font-size: 21px;
    font-weight: 600;
    letter-spacing: 0;
    text-transform: none;
    color: var(--rv-text);
  }
  .brand span {
    color: var(--rv-accent-ink);
  }
  /* the icon of the app before its name */
  .app-ic {
    display: inline-block;
    width: 1.15em;
    height: 1.15em;
    margin-right: 0.28em;
    vertical-align: -0.2em;
    color: var(--rv-text);
    overflow: visible;
  }
  .page-title {
    font-family: var(--rv-display);
    font-size: 34px;
    font-weight: 700;
    line-height: 1.02;
    margin: 4px 0 0;
    text-wrap: balance;
  }

  /* ---------- camera ("Digitalizar com IA") ---------- */
  .cam {
    position: fixed;
    inset: 0;
    z-index: 40;
    background: #000;
    color: #fff;
    display: flex;
    flex-direction: column;
    animation: rv-fade 0.2s ease both;
  }
  .cam video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .cam-flash {
    position: absolute;
    inset: 0;
    background: #fff;
    animation: rv-flash 0.35s ease-out both;
    pointer-events: none;
  }
  @keyframes rv-flash {
    from {
      opacity: 0.85;
    }
    to {
      opacity: 0;
    }
  }
  .cam-top {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: calc(10px + env(safe-area-inset-top, 0px)) 12px 10px;
    background: linear-gradient(rgba(0, 0, 0, 0.55), transparent);
  }
  .cam-title {
    font-family: var(--rv-display);
    font-weight: 600;
    font-size: 21px;
  }
  .cam-btn {
    width: 46px;
    height: 46px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: rgba(0, 0, 0, 0.35);
    color: #fff;
  }
  .cam-btn.on {
    background: #ffd54a;
    color: #1d0f10;
  }
  .cam-btn.ghost {
    background: none;
  }
  .cam-frame {
    position: relative;
    flex: 1;
    margin: 18px 26px 6px;
    pointer-events: none;
  }
  .cam-frame i {
    position: absolute;
    width: 38px;
    height: 38px;
    border: 4px solid rgba(255, 255, 255, 0.92);
    filter: drop-shadow(0 1px 3px rgba(0, 0, 0, 0.5));
  }
  .cam-frame i:nth-child(1) {
    top: 0;
    left: 0;
    border-right: 0;
    border-bottom: 0;
    border-radius: 14px 0 0 0;
  }
  .cam-frame i:nth-child(2) {
    top: 0;
    right: 0;
    border-left: 0;
    border-bottom: 0;
    border-radius: 0 14px 0 0;
  }
  .cam-frame i:nth-child(3) {
    bottom: 0;
    left: 0;
    border-right: 0;
    border-top: 0;
    border-radius: 0 0 0 14px;
  }
  .cam-frame i:nth-child(4) {
    bottom: 0;
    right: 0;
    border-left: 0;
    border-top: 0;
    border-radius: 0 0 14px 0;
  }
  .cam-hint {
    position: relative;
    text-align: center;
    margin: 6px 24px 10px;
    font-size: 15px;
    font-weight: 500;
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.7);
  }
  .cam-msg {
    position: relative;
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
    padding: 0 32px;
    text-align: center;
    font-size: 16px;
    line-height: 1.5;
  }
  .cam-msg > .i {
    width: 44px;
    height: 44px;
    opacity: 0.8;
  }
  .cam-msg .btn {
    flex: none;
  }
  .cam-bottom {
    position: relative;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 12px;
    padding: 18px 20px calc(22px + env(safe-area-inset-bottom, 0px));
    background: linear-gradient(transparent, rgba(0, 0, 0, 0.6));
  }
  .cam-shots {
    display: flex;
    align-items: center;
  }
  .cam-shots img {
    width: 44px;
    height: 56px;
    object-fit: cover;
    border-radius: 8px;
    border: 2px solid #fff;
    margin-right: -18px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
  }
  .cam-shots span {
    margin-left: 24px;
    font-weight: 600;
    font-size: 14px;
  }
  .cam-shutter {
    width: 76px;
    height: 76px;
    border-radius: 50%;
    border: 4px solid #fff;
    display: grid;
    place-items: center;
  }
  .cam-shutter span {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: var(--rv-accent);
    transition: transform 0.1s;
  }
  .cam-shutter:active span {
    transform: scale(0.88);
  }
  .cam-shutter:disabled {
    opacity: 0.4;
  }
  .cam-done {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    justify-self: end;
    padding: 12px 16px;
    border-radius: var(--rv-r-ctl);
    background: var(--rv-accent);
    color: var(--rv-on-accent);
    font-weight: 600;
    font-size: 15px;
  }
  .cam-done:disabled {
    background: rgba(255, 255, 255, 0.18);
    color: rgba(255, 255, 255, 0.6);
  }
  /* the Mais fotos and the Digitalizar mais of Ler com IA. 2.125.1: era .more-row, o nome das linhas do Mais, e esta regra
     (que vinha depois) passava por cima delas: a margem de -6 px em cima e 18 px embaixo deixava o conteúdo no alto */
  .mais-fotos {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin: -6px 0 18px;
  }

  /* ---------- toast ---------- */
  .toast {
    position: fixed;
    left: 50%;
    bottom: calc(var(--rv-nav-h) + 16px + env(safe-area-inset-bottom, 0px));
    transform: translateX(-50%);
    z-index: 30;
    display: flex;
    align-items: center;
    gap: 14px;
    max-width: min(560px, calc(100% - 28px));
    width: max-content;
    padding: 12px 12px 12px 18px;
    border-radius: 16px;
    background: #2b2223;
    color: #f5eeee;
    font-size: 15px;
    font-weight: 500;
    box-shadow: 0 12px 34px rgba(0, 0, 0, 0.35);
    animation: rv-toast 0.28s cubic-bezier(0.2, 1.3, 0.4, 1) both;
  }
  :host([dark]) .toast {
    background: #f5eeee;
    color: #231a1b;
  }
  @keyframes rv-toast {
    from {
      opacity: 0;
      transform: translate(-50%, 14px);
    }
  }
  .toast span {
    min-width: 0;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    line-height: 1.35;
  }
  .toast button {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: var(--rv-accent);
    font-weight: 600;
    padding: 6px 8px;
    border-radius: 8px;
  }
  :host([dark]) .toast button {
    color: var(--rv-accent-ink-light);
  }
  .toast button .i,
  .cam-done .i {
    width: 18px;
    height: 18px;
  }
  /* with a sheet open, the bottom is the sheet's buttons (Salvar, Limpar…): the toast goes to the top */
  .toast.has-sheet {
    top: calc(16px + env(safe-area-inset-top, 0px));
    bottom: auto;
  }
  /* 2.126.0 (o Adicionar do CorrerIA, ?novo=item&janela=1): a página é a janela (o CorrerIA põe a moldura): na página toda,
     com o fundo do cartão, sem a sombra escura atrás */
  .root.janela .scrim {
    display: none;
  }
  .root.janela .sheet,
  .root.janela .janela-vazia {
    position: fixed;
    inset: 0;
    max-width: none;
    max-height: none;
    height: auto;
    margin: 0;
    overflow-y: auto;
    background: var(--rv-surface);
    border-radius: 0;
    box-shadow: none;
    animation: none;
    --pe-baixo: calc(22px + env(safe-area-inset-bottom, 0px));
    padding: 10px 20px var(--pe-baixo);
  }
  /* 2.185.0: a janela é a página toda: o aviso, no alto, em qualquer largura */
  .root.janela .toast,
  .root.janela .toast.has-sheet {
    left: 50%;
    top: calc(16px + env(safe-area-inset-top, 0px));
    bottom: auto;
  }

  @media (min-width: 700px) {
    .page {
      padding-top: 30px;
    }
    .hero {
      margin-left: 10px;
      margin-right: 10px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation: none !important;
      transition: none !important;
    }
  }
  /* ---------- IA do Home Assistant ---------- */
  /* Opções › Atalho no celular: the steps and the path with Copiar beside it */
  .shortcut .steps {
    margin: 0 0 14px;
    padding-left: 22px;
    color: var(--rv-text-2);
    font-size: 14px;
    line-height: 1.5;
  }
  .shortcut .steps b {
    color: var(--rv-text);
    font-weight: 600;
  }
  .shortcut .field {
    margin-bottom: 12px; /* 2.177.0 (RE-T33): o Copiar a 18 px da borda, como no resto */
  }
  /* the path on the whole width (never cut, also at 320 px), Copiar under it */
  .copy-row {
    display: grid;
    gap: 8px;
  }
  .copy-row input[type="text"] {
    min-width: 0;
    font-family: ui-monospace, monospace;
    font-size: 14px;
  }
  .panel-lead {
    margin: 0 0 14px;
    font-size: 14px;
    line-height: 1.5;
    color: var(--rv-muted);
  }
  .ai-state {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    padding: 12px 14px;
    border-radius: 14px;
    background: var(--rv-surface-2);
  }
  .ai-state .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    margin-top: 6px;
    flex: none;
    background: var(--rv-faint);
  }
  .ai-state.ok .dot {
    background: #2fb67c;
    box-shadow: 0 0 0 3px rgba(47, 182, 124, 0.2);
  }
  .ai-state.warn .dot {
    background: #e8a317;
    box-shadow: 0 0 0 3px rgba(232, 163, 23, 0.2);
  }
  .ai-state.bad .dot {
    background: var(--rv-late);
    box-shadow: 0 0 0 3px var(--rv-late-soft);
  }
  .ai-state b {
    display: block;
    font-weight: 600;
  }
  .ai-state span {
    display: block;
    font-size: 14px;
    color: var(--rv-muted);
    line-height: 1.45;
  }
  /* the boxes open the sheet of selectsheet.js, never the window of the phone */
  select:not([multiple]) {
    pointer-events: none;
  }
  .select {
    width: 100%;
    font: inherit;
    font-size: 16px;
    color: var(--rv-text);
    background-color: var(--rv-surface-2);
    border: 1.5px solid var(--rv-line-strong);
    border-radius: var(--rv-r-ctl);
    padding: 12px 40px 12px 14px;
    appearance: none;
    -webkit-appearance: none;
    /* a long name ends in "…" before the arrow (the whole name is in the sheet) */
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    background-image: linear-gradient(45deg, transparent 50%, var(--rv-muted) 50%), linear-gradient(135deg, var(--rv-muted) 50%, transparent 50%);
    background-position: calc(100% - 20px) 52%, calc(100% - 14px) 52%;
    background-size: 6px 6px;
    background-repeat: no-repeat;
  }
  .select:focus {
    outline: 0;
    border-color: var(--rv-accent);
  }
  .ai-actions {
    display: flex;
    margin: 14px 0 6px;
  }
  /* Verificar de novo (IA, Falar, InventarIA): the width of the card on the phone, like the buttons of Dados (2.60.0) */
  .ai-actions:not(.start-acts) .btn {
    flex: 1 1 100%;
    width: 100%;
    min-height: 50px;
  }
  /* 2.109.0 (o PADROES.md; o dono: "em nova linha mas à direita, gostei, faz assim"; "segue o padrão do adicionar na memória
     que ficou bom, o tamanho dele e na direita"): no computador, o botão numa linha embaixo do texto, à direita, com 280 px */
  @media (min-width: 1000px) {
    .ai-actions:not(.start-acts) {
      justify-content: flex-end;
    }
    .ai-actions:not(.start-acts) .btn {
      flex: none;
      width: 280px;
      max-width: 100%; /* 2.175.0: com 1000 px, o cartão de meia largura é mais estreito, e o botão saía do quadro */
    }
  }
  .steps-box {
    margin: 10px 0 14px;
    font-size: 14px;
  }
  .steps {
    margin: 6px 0 0;
    padding-left: 20px;
    color: var(--rv-text-2);
    line-height: 1.5;
  }
  .steps li + li {
    margin-top: 4px;
  }
  .text-btn.inline {
    display: inline;
    padding: 0 0 0 4px;
    font-size: inherit;
  }
  .data-row {
    padding: 14px 0;
    border-top: 1px solid var(--rv-line);
  }
  .data-row > b {
    display: block;
    font-weight: 600;
  }
  .data-row > p {
    margin: 2px 0 10px;
    font-size: 14px;
    line-height: 1.45;
    color: var(--rv-muted);
  }
  .btn-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .btn.sm {
    flex: none;
    min-height: 40px;
    font-size: 14px;
    padding: 0 14px;
    border-radius: 12px;
    gap: 6px;
    text-decoration: none;
    color: var(--rv-text);
  }
  .btn.sm .i {
    width: 18px;
    height: 18px;
  }
  .btn.primary.sm {
    color: #fff;
  }
  /* Exportar: one line per file (as in the GerencIA: no line between the options of a card) */
  .opts {
    list-style: none;
    margin: 0 0 4px;
    padding: 0;
  }
  .opts > li {
    display: flex;
    align-items: center;
    gap: 10px 14px;
    padding: 10px 0;
  }
  .opts .ot {
    flex: 1;
    min-width: min(100%, 13em);
  }
  .opts .ot b {
    display: block;
    font-weight: 600;
    font-size: 15px;
  }
  /* 2.102.0: o formato do Exportar com o ícone pequeno antes do nome, e a frase embaixo dele */
  .opts .ot b:has(> .lbl-ic) {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .opts .ot:has(> b > .lbl-ic) > span {
    padding-left: 26px;
  }
  .opts .ot span {
    display: block;
    margin-top: 2px;
    font-size: 13.5px;
    line-height: 1.4;
    color: var(--rv-muted);
  }
  /* 2.80.0: Onde na alteração em lote: Manter, Nenhum, Casa, Bens */
  .chip-row.where.four {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @media (min-width: 600px) {
    .chip-row.where.four {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }
  /* 2.119.0: Repete: o jeito (Não, Depois de concluir, Dias da semana, Todo mês) e, embaixo, o que vale dele; os dias da
     semana em bolinhas D S T Q Q S S, como na CronologIA */
  .chip-row.grid.rep-modos {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .chip-row.grid.rep-sub,
  .field .wdp-row,
  .field .rep-modos + .time-row {
    margin-top: 10px;
  }
  .field .wdp-row {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 44px));
    justify-content: space-between;
    gap: 4px;
  }
  .field .wdp {
    aspect-ratio: 1;
    width: 100%;
    max-width: 44px;
    border-radius: 50%;
    border: 1.5px solid var(--rv-line-strong);
    background: transparent;
    font: inherit;
    font-size: 15px;
    font-weight: 700;
    color: var(--rv-text-2);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .field .wdp.on {
    background: var(--rv-accent);
    border-color: var(--rv-accent);
    color: var(--rv-on-accent);
  }
  /* 2.80.0: Personalizar › Opções: as chaves com a letra dos títulos de cima (Cor, Ícone) */
  /* 2.103.0 (o PADROES.md, Itens dentro de um campo; o dono escolheu o quadro recuado): os itens das Opções num quadro,
     recuado até depois do ícone do título, com a linha fina entre eles */
  .sheet .opt-rows {
    margin-left: 26px;
    padding: 2px 12px;
    border: 1px solid var(--rv-line);
    border-radius: 14px;
    background: var(--rv-surface-2);
  }
  .sheet .opt-rows .row {
    padding: 8px 0;
    border: 0;
  }
  .sheet .opt-rows .row + .row {
    border-top: 1px solid var(--rv-line);
  }
  .sheet .opt-rows .row .label {
    font-size: 14px;
    font-weight: 500;
    color: var(--rv-text-2);
  }
  /* 2.81.0: as fotos de uma tarefa: Tirar foto e Escolher fotos lado a lado, as fotos em quadrados embaixo */
  .photo-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(84px, 1fr));
    gap: 8px;
    margin-top: 10px;
  }
  .photo {
    position: relative;
    aspect-ratio: 1;
    border-radius: 12px;
    overflow: hidden;
    background: var(--rv-bg);
    border: 1px solid var(--rv-line);
  }
  .photo.busy {
    display: grid;
    place-items: center;
    color: var(--rv-muted);
  }
  .photo-open {
    display: block;
    width: 100%;
    height: 100%;
    padding: 0;
  }
  .photo-open img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .photo-x {
    position: absolute;
    top: 4px;
    right: 4px;
    width: 28px;
    height: 28px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.62);
    color: #fff;
  }
  .photo-x .i {
    width: 16px;
    height: 16px;
  }
  /* 2.161.0: Anexos: cada anexo numa linha (a foto pequena ou o PDF, o nome, tipo · tamanho · data e o que fazer) */
  .anexo-list {
    display: grid;
    gap: 8px;
    margin-top: 10px;
  }
  .anexo {
    display: grid;
    grid-template-columns: 56px minmax(0, 1fr);
    gap: 4px 12px;
    align-items: center;
    padding: 8px;
    border: 1px solid var(--rv-line);
    border-radius: 14px;
    background: var(--rv-surface);
  }
  .anexo.busy {
    grid-template-columns: auto 1fr;
    color: var(--rv-muted);
    min-height: 40px;
  }
  .anexo-thumb {
    width: 56px;
    height: 56px;
    border-radius: 10px;
    overflow: hidden;
    display: grid;
    place-items: center;
    padding: 0;
    background: var(--rv-bg);
    border: 1px solid var(--rv-line);
    color: var(--rv-text-2);
  }
  .anexo-thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .anexo-thumb.pdf .i {
    width: 26px;
    height: 26px;
  }
  .anexo-txt {
    display: grid;
    min-width: 0;
    gap: 2px;
  }
  .anexo-nome {
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .anexo-meta,
  .anexo-nb {
    font-size: 13px;
    color: var(--rv-muted);
  }
  .anexo-nb.erro {
    color: var(--rv-late-ink);
  }
  .anexo-acts,
  .anexo-confirma,
  .anexo-sug {
    grid-column: 1 / -1;
  }
  .anexo-acts {
    display: flex;
    flex-wrap: wrap;
    gap: 0 14px;
  }
  .anexo-acts .text-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 40px;
    text-decoration: none;
  }
  .anexo-acts .text-btn .i {
    width: 18px;
    height: 18px;
  }
  .anexo-confirma,
  .anexo-sug {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    padding: 10px;
    border-radius: 10px;
    background: var(--rv-bg);
  }
  .anexo-confirma > span {
    flex: 1 1 100%;
  }
  .anexo-sug {
    display: grid;
  }
  .anexo-sug-t {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-weight: 600;
  }
  .anexo-sug-t .i {
    width: 18px;
    height: 18px;
  }
  .anexo-sug-l {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .anexo-sug-l > span {
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .anexo-sug > .text-btn {
    justify-self: start;
  }
  /* 2.163.4 (o dono, primeiro no InventarIA: «em telas grandes, deixa os botoes ali na mesma linha do nome do arquivo
     alinhados na direita»; e, com o print de uma linha estreita numa tela grande: «em telas grandes aqui deixar os botões
     em 2 linhas»): pela largura da lista, não da tela (a mesma linha fica na ficha, na janela e no celular). De 720 px:
     uma linha só, a foto, o nome (com o tipo embaixo) e os botões na direita; de 480 a 719: os botões embaixo, dois por
     linha e da mesma largura (um que não cabe na metade vai sozinho; o último, sozinho, fica na metade); abaixo de 480,
     como era */
  .anexo-list {
    container: anexos / inline-size;
  }
  @container anexos (min-width: 480px) and (max-width: 719.98px) {
    .anexo > .anexo-acts:has(> :nth-child(2)) > * {
      flex: 0 0 calc(50% - 7.5px);
      min-width: max-content;
      white-space: nowrap;
    }
  }
  @container anexos (min-width: 720px) {
    .anexo {
      grid-template-columns: 56px minmax(0, 1fr) auto;
    }
    .anexo > .anexo-acts {
      grid-column: 3;
      flex-wrap: nowrap;
      white-space: nowrap;
    }
  }
  .photo-view {
    position: fixed;
    inset: 0;
    z-index: 60;
    display: grid;
    place-items: center;
    background: rgba(0, 0, 0, 0.9);
    padding: 12px;
  }
  /* 2.177.0 (RE-T38): a foto em pé inteira na tela (os 100% do max-height não valiam numa grade sem altura) */
  .photo-view img {
    max-width: 100%;
    max-height: calc(100vh - 24px);
    max-height: calc(100dvh - 24px);
    object-fit: contain;
    border-radius: 8px;
  }
  .photo-falta {
    margin: 0;
    color: #fff;
    font-size: 15px;
    text-align: center;
  }
  .photo-view .photo-close {
    position: absolute;
    top: 12px;
    right: 12px;
    background: rgba(0, 0, 0, 0.6);
    color: #fff;
  }
  .row.inact .label {
    color: var(--rv-text-2);
  }
  /* Dados: every button the same width; on the phone it goes under its text, all lined up */
  .opts > li {
    flex-wrap: wrap;
  }
  /* Dados: the buttons of the family (the GerencIA is the model): the width of the card on the phone (250 px from
     1000 px on), the same height, the icon beside the text; Criar backup full, the others with a border, Apagar tudo red */
  .opts .btn,
  .fila > .sec-actions .btn,
  #dados .opts .btn,
  #dados .sec-actions .btn {
    flex: 1 1 100%;
    width: 100%;
    min-height: 50px;
    font-size: 15px;
    padding: 0 18px;
    justify-content: center;
    white-space: nowrap;
  }
  @media (min-width: 1000px) {
    .opts .btn,
    .fila > .sec-actions .btn,
    #dados .opts .btn,
    #dados .sec-actions .btn {
      flex: none;
      width: 280px;
      max-width: 100%;
    }
    .fila > .sec-actions,
    #dados .sec-actions:not(.two) {
      display: flex;
      justify-content: flex-end;
    }
  }
  #dados .sec-actions .btn.danger {
    color: var(--rv-late);
    border-color: color-mix(in srgb, var(--rv-late) 55%, transparent);
  }
  /* 2.107.0: Criar backup and Ver backups side by side, dividing the line on the phone; 2.107.1: a grid of two equal
     columns (with flex, the two texts gave 153 and 155 px), 250 px each from 1000 px on; no icon where it does not fit */
  #dados .sec-actions.two {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
  #dados .sec-actions.two .btn {
    width: auto;
    min-width: 0;
    padding: 0 10px;
  }
  /* 2.157.0 (o dono: "Botões devem ter ícone"): o ícone do Criar backup e do Ver backups fica; o semcorte.js quebra o nome antes */
  @media (min-width: 1000px) {
    #dados .sec-actions.two {
      grid-template-columns: 280px 280px;
      justify-content: end;
    }
    #dados .sec-actions.two .btn {
      width: 280px;
    }
  }
  /* 2.155.0 (o dono: "amei a ideia de duas colunas nas config. faz em TODOS os apps na config."): nas linhas de dois das
     Configurações o cartão tem meia largura; os dois botões dividem a linha até 280 px cada, sem sair do cartão, e o
     Baixar de cada formato fica à direita da linha */
  @media (min-width: 1000px) {
    .cfg-pares #dados .sec-actions.two {
      grid-template-columns: repeat(2, minmax(0, 280px));
    }
    .cfg-pares #dados .sec-actions.two .btn {
      width: auto;
    }
    .cfg-pares #dados .opts .btn {
      margin-left: auto;
      max-width: 100%;
    }
  }
  /* Sensores no Home Assistant: the entities, one per line */
  .sensor-list {
    display: grid;
    gap: 2px;
    padding: 4px 0 14px;
  }
  .sensor-row {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 2px 10px;
    padding: 8px 0;
    border-top: 1px solid var(--rv-line);
    font-size: 13.5px;
    color: var(--rv-muted);
  }
  .sensor-row code {
    font-size: 13px;
    padding: 1px 6px;
    border-radius: 6px;
    background: var(--rv-surface-2);
    color: var(--rv-text);
  }
  .data-note {
    margin: 8px 0 0;
    font-size: 13px;
    color: var(--rv-late);
  }
  .data-list {
    margin-top: 10px;
  }
  .data-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 0;
    border-top: 1px solid var(--rv-line);
  }
  .data-item > div {
    flex: 1;
    min-width: 0;
  }
  .data-item b {
    display: block;
    font-weight: 600;
    font-size: 15px;
    font-variant-numeric: tabular-nums;
  }
  .data-item span {
    display: block;
    font-size: 13px;
    color: var(--rv-muted);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .sheet .data-item span {
    white-space: normal;
  }
  .sheet .data-item:first-child {
    border-top: 0;
  }
  /* 2.183.0 (Apagados, como no MemorIA): o ícone ao lado do nome, e a linha de baixo alinhada a ele */
  .data-item b:has(> .lbl-ic) {
    display: flex;
    gap: 8px;
    overflow-wrap: anywhere;
  }
  .data-item b > .lbl-ic {
    margin-top: 2px;
  }
  .data-item > div:has(> b > .lbl-ic) > span {
    padding-left: 26px;
    margin-top: 2px;
  }
  /* no celular, o botão embaixo, na largura toda */
  @media (max-width: 599px) {
    .data-list.apagados .data-item {
      flex-wrap: wrap;
    }
    .data-list.apagados .btn {
      flex: 1 0 100%;
      margin-bottom: 4px;
    }
  }
  .data-row code {
    font-size: 13px;
    padding: 1px 5px;
    border-radius: 6px;
    background: var(--rv-line);
  }

  /* ---------- Mais › Configurações: tabs at the top (same as the CronologIA) ---------- */
  .seg.compact button {
    font-size: 14px;
    gap: 5px;
  }
  .seg.compact .i {
    width: 16px;
    height: 16px;
  }
  .tabs-wrap {
    position: sticky;
    top: 0;
    z-index: 4;
    margin: 0 0 14px;
  }
  .more-tabs {
    position: relative;
    margin: 0;
    box-shadow: 0 0 0 6px var(--rv-bg);
  }
  .tabs-fim {
    position: absolute;
    top: 1px;
    bottom: 1px;
    z-index: 1;
    width: 48px;
    display: none;
    align-items: center;
    pointer-events: none;
    color: var(--rv-text);
  }
  .tabs-fim.dir {
    right: 1px;
    justify-content: flex-end;
    padding-right: 6px;
    border-radius: 0 12px 12px 0;
    background: linear-gradient(to right, transparent, var(--rv-bg) 62%);
  }
  .tabs-fim.esq {
    left: 1px;
    padding-left: 6px;
    border-radius: 12px 0 0 12px;
    background: linear-gradient(to left, transparent, var(--rv-bg) 62%);
  }
  .tabs-fim .i {
    width: 18px;
    height: 18px;
  }
  .tabs-wrap.tem-dir > .tabs-fim.dir,
  .tabs-wrap.tem-esq > .tabs-fim.esq {
    display: flex;
  }

  /* 2.135.1 (o dono, com o print das abas das Configurações: "Pq os botões ali da aba do Resolvia ficaram tão feios?
     Padronizar em todos os apps da tela de config o padrão ali do correria"): as abas são uma barra, como no CorrerIA, e
     não escolhas em botões: o fundo cinza com a borda fina e a escolhida um tom acima, sem a cor do app */
  .tabs-wrap > .seg.compact.more-tabs {
    display: flex;
    gap: 2px;
    padding: 4px;
    min-height: 50px;
    align-items: center;
    border: 1px solid var(--rv-line);
    border-radius: 14px;
    background: var(--rv-surface-2);
  }
  .tabs-wrap > .seg.compact.more-tabs > button {
    flex: 1 0 auto;
    height: 40px;
    min-height: 0;
    padding: 0 10px;
    border: 0;
    border-radius: 10px;
    background: none;
    color: var(--rv-muted);
    font-size: 15px;
    font-weight: 500;
    gap: 6px;
  }
  .tabs-wrap > .seg.compact.more-tabs > button.on {
    background: var(--rv-surface);
    color: var(--rv-text);
    font-weight: 600;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
  }
  :host([dark]) .tabs-wrap > .seg.compact.more-tabs > button.on {
    background: color-mix(in srgb, var(--rv-surface) 84%, var(--rv-text));
  }
  .tabs-wrap > .tabs-fim.dir {
    border-radius: 0 13px 13px 0;
    background: linear-gradient(to right, transparent, var(--rv-surface-2) 62%);
  }
  .tabs-wrap > .tabs-fim.esq {
    border-radius: 13px 0 0 13px;
    background: linear-gradient(to left, transparent, var(--rv-surface-2) 62%);
  }
  @media (max-width: 400px) {
    .tabs-wrap > .seg.compact.more-tabs > button {
      padding: 0 6px;
      font-size: 14px;
    }
  }
  @media (max-width: 360px) {
    .tabs-wrap > .seg.compact.more-tabs {
      gap: 0;
      padding: 3px;
    }
    .tabs-wrap > .seg.compact.more-tabs > button {
      padding: 0 4px;
      font-size: 13.5px;
    }
  }
  /* the tabs keep their width and the bar scrolls sideways when the screen is too narrow */
  .more-tabs {
    overflow-x: auto;
    scrollbar-width: none;
    overscroll-behavior-x: contain;
  }
  .more-tabs::-webkit-scrollbar {
    display: none;
  }
  .more-tabs button {
    flex: 1 0 auto;
    padding-left: 6px;
    padding-right: 6px;
    white-space: nowrap;
  }
  /* the icons only where there is room for them */
  @media (max-width: 600px) {
    .more-tabs .i {
      display: none;
    }
  }
  /* phones: smaller so the four fit (below ~340 px the bar scrolls sideways) */
  @media (max-width: 440px) {
    .more-tabs {
      gap: 1px;
    }
    .more-tabs button {
      font-size: 13px;
      padding-left: 4px;
      padding-right: 4px;
    }
  }

  /* ---------- computador (1000 px ou mais): barra lateral no lugar das abas, como no InventarIA ---------- */
  .side {
    display: none;
  }
  .side-brand {
    font-family: var(--rv-display);
    font-size: 25px;
    font-weight: 700;
    line-height: 1;
    padding: 4px 10px 18px;
    color: var(--rv-text);
  }
  .side-brand span {
    color: var(--rv-accent-ink);
  }
  /* 2.130.0: o ícone e o nome do app são um botão que leva ao Agora */
  button.marca {
    background: none;
    border: 0;
    cursor: pointer;
    text-align: left;
    -webkit-tap-highlight-color: transparent;
  }
  button.brand.marca {
    padding: 0;
  }
  button.side-brand.marca {
    display: block;
  }
  .side-add {
    flex: none;
    width: 100%;
    height: 46px;
    margin: 0 0 14px;
  }
  .side-nav,
  .side-lists {
    display: grid;
    grid-template-columns: minmax(0, 1fr); /* um nome comprido termina em «…» e o número fica na barra */
    gap: 2px;
  }
  .side-link,
  .side-list,
  .side-cal {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    min-height: 40px;
    padding: 8px 10px;
    border-radius: 10px;
    text-align: left;
    color: var(--rv-text);
    font-weight: 500;
  }
  .side-link .i {
    width: 20px;
    height: 20px;
    flex: none;
    color: var(--rv-muted);
  }
  .side-link:hover,
  .side-list:hover,
  .side-cal:hover {
    background: var(--rv-surface-2);
  }
  .side-link[aria-current="page"],
  .side-list[aria-current="page"] {
    background: var(--rv-surface);
    box-shadow: inset 3px 0 0 var(--rv-accent);
    font-weight: 600;
  }
  .side-link[aria-current="page"] .i {
    color: var(--rv-accent-ink);
  }
  .side-badge {
    margin-left: auto;
    min-width: 22px;
    height: 20px;
    padding: 0 6px;
    border-radius: 11px;
    background: var(--rv-late);
    color: var(--rv-on-late);
    font-family: var(--rv-display);
    font-size: 13px;
    font-weight: 600;
    line-height: 20px;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }
  .side-h {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    padding: 22px 10px 8px;
  }
  .side-h span {
    font-family: var(--rv-display);
    font-size: 17px;
    font-weight: 600;
    color: var(--rv-text);
  }
  .side-h small {
    font-size: 13px;
    color: var(--rv-muted);
  }
  .side-list,
  .side-cal {
    min-height: 38px;
    padding: 5px 10px;
    font-weight: 400;
  }
  .side-tile {
    width: 26px;
    height: 26px;
    border-radius: 8px;
    display: grid;
    place-items: center;
    flex: none;
    background: var(--cs);
    color: var(--ci);
  }
  .side-tile .i {
    width: 15px;
    height: 15px;
  }
  .sl-name {
    flex: 1;
    min-width: 0;
    line-height: 1.25;
    overflow-wrap: break-word;
  }
  .sl-num {
    font-family: var(--rv-display);
    font-size: 15px;
    font-weight: 500;
    color: var(--rv-muted);
    font-variant-numeric: tabular-nums;
  }
  .side-foot {
    margin-top: auto;
    padding: 18px 10px 0;
    font-size: 13px;
    color: var(--rv-muted);
  }
  /* 2.178.0 (o dono: "os menus dos 8 apps com opção de retrair o menu da direita quando aberto em tela grande"): o nome do app e o
     botão que recolhe a barra do lado. Recolhida (.lado-curto, só no computador), ficam os ícones, com o nome da tela na dica, e o
     número no canto do ícone; as listas, o Procurar e a versão voltam com a barra aberta */
  .side-alto {
    display: flex;
    align-items: center;
    gap: 4px;
    padding-bottom: 8px;
  }
  .side-alto > .side-brand {
    flex: 1;
    min-width: 0;
    padding: 4px 10px;
  }
  .side-dobra {
    display: grid;
    place-items: center;
    flex: none;
    width: 40px;
    height: 40px;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
    border-radius: 10px;
    color: var(--rv-muted);
  }
  .side-dobra .i {
    width: 20px;
    height: 20px;
  }
  @media (min-width: 1000px) {
    :host([lado-curto]) {
      --rv-side-w: 72px;
    }
    :host([lado-curto]) .side {
      padding-left: 14px;
      padding-right: 13px;
    }
    :host([lado-curto]) .side > :not(.side-alto, .side-nav) {
      display: none;
    }
    :host([lado-curto]) .side-alto {
      flex-direction: column;
    }
    :host([lado-curto]) .side-alto > .side-brand {
      flex: none;
      width: auto;
      padding: 4px 0;
    }
    :host([lado-curto]) .side-brand .app-ic {
      display: block;
      margin: 0;
    }
    :host([lado-curto]) .side-link {
      position: relative;
      justify-content: center;
      padding: 8px 0;
    }
    :host([lado-curto]) .side-link kbd {
      display: none;
    }
    :host([lado-curto]) .side-link > span:not(.side-badge) {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
    :host([lado-curto]) .side-link > .side-badge {
      position: absolute;
      top: 0;
      left: calc(50% + 2px);
      margin: 0;
      box-shadow: 0 0 0 2px var(--rv-bg);
    }
  }
  @media (min-width: 1000px) {
    .app {
      position: relative;
      padding-left: var(--rv-side-w);
    }
    .side {
      position: absolute;
      inset: 0 auto 0 0;
      width: var(--rv-side-w);
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: 22px 14px 18px;
      overflow-y: auto;
      border-right: 1px solid var(--rv-line);
      background: var(--rv-bg);
    }
    nav {
      display: none;
    }
    .page {
      max-width: 880px;
      padding: 30px 40px 56px;
    }
    /* the app name is on the sidebar: the header keeps "Olá, Davi" */
    .eyebrow .brand,
    .eyebrow .sep {
      display: none;
    }
    /* outside Home Assistant: the name is already on the sidebar */
    .topbar {
      display: none;
    }
    /* the sheets become a window in the middle of the screen */
    .sheet {
      left: var(--rv-side-w);
      top: 0;
      bottom: 0;
      height: fit-content;
      max-height: min(86%, calc(100% - 120px)); /* 2.185.0: numa tela baixa, 60 px livres embaixo: o aviso de duas linhas não cobre os botões */
      margin: auto;
      border-radius: 24px;
      --pe-baixo: 22px;
      animation-name: rv-pop;
    }
    /* 2.177.0 (RE-T32): a pergunta «Salvar as mudanças?» (guarda.js) no mesmo meio das outras, ao lado da barra; a página que
       é só a janela não tem barra (as caixas de escolha, que abrem fora do app: www/index.html) */
    .root:not(.janela) .sair-fundo {
      padding-left: calc(var(--rv-side-w) + 20px);
    }
    /* 2.151.0: as janelas de adicionar e de editar com o dobro da largura (até 1280 px), 24 px de folga de cada lado */
    .sheet.larga {
      max-width: min(1280px, calc(100vw - var(--rv-side-w) - 48px));
    }
    .toast,
    .toast.has-sheet {
      left: calc(50% + var(--rv-side-w) / 2);
      top: auto;
      bottom: 24px;
    }
    /* embaixo da janela, sem cobrir os botões do pé dela */
    .toast.has-sheet {
      bottom: 12px;
    }
  }
  @keyframes rv-pop {
    from {
      opacity: 0;
      transform: translateY(14px) scale(0.98);
    }
  }
  /*
   * Computador, like the InventarIA: wider, sections on the page instead of cards (a big title with
   * its icon and lines between the rows), the notebook with the numbers beside it, two groups side by side
   * and the actions at the top right.
   */
  @media (min-width: 1000px) {
    /* 2.109.0 (o dono: "em telas grandes, 2 colunas"): os cards do Agora lado a lado, na ordem escolhida. 2.165.2: só os da
       tela (o div); a lista da janela Ordem dos cartões (o ol) fica uma linha por cartão, para arrastar */
    div.now-cards {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 18px;
      /* 2.110.5 (o dono: "a borda do card da direita do mesmo tamanho do da esquerda… respeitando quem é maior"): os dois
         de uma linha com a altura do maior; um fechado fica só com o título */
      align-items: stretch;
      margin-bottom: 18px;
    }
    .now-cards > .panel {
      margin: 0;
    }
    .now-cards > .panel.fechada {
      align-self: start;
    }
    .now-cards > .panel:only-of-type {
      grid-column: 1 / -1;
    }
    /* 2.110.0 (o dono: "não falei para fazer 2 colunas com cada lista, a lista é uma coluna só, o que é duas colunas é os
       itens dentro de cada lista"): no Buscar, cada grupo na largura toda, com os itens dele em duas colunas. 2.111.0 (o
       dono: "aqui também considerar 2 colunas"): também na tela de uma lista (os grupos, os concluídos), no Comece por aqui
       e nos outros cards do Agora quando estão sozinhos na linha, e nas listas de Minhas listas */
    .grp-cols > .panel.search-list,
    .page > .panel.items,
    .now-cards > .panel.items:only-of-type,
    .panel.grp {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      column-gap: 28px;
      align-content: start;
    }
    .grp-cols > .panel.search-list > :not(.item),
    .page > .panel.items > :not(.item),
    .now-cards > .panel.items:only-of-type > :not(.item),
    .panel.grp > :not(.list-card) {
      grid-column: 1 / -1;
    }
    /* a primeira linha igual nas duas colunas: sem a linha em cima, ou com ela embaixo do título do grupo */
    .page > .panel.items:not(.search-list) > .item:nth-child(-n + 2 of .item),
    .now-cards > .panel.items:only-of-type > .item:nth-child(-n + 2 of .item) {
      border-top: 0;
    }
    /* 2.117.0 (o dono, com o print de um grupo com um item só: a linha embaixo do título ia só até o meio): a linha
       embaixo do título do grupo aberto é dele, na largura toda; os dois primeiros itens ficam sem a linha em cima */
    .panel.search-list > .grp-h[aria-expanded="true"] {
      border-bottom: 1px solid var(--rv-line);
    }
    .panel.search-list > .item:nth-child(-n + 2 of .item) {
      border-top: 0;
    }
    .panel.grp > .list-card {
      border-top: 1px solid var(--rv-line);
      border-bottom: 0;
    }
    .panel.grp > .list-card:nth-child(-n + 2 of .list-card) {
      border-top: 0;
    }
    /* 2.112.0 (o dono: "Faltou uma linha divisora entre as colunas"): a linha fina em pé entre as duas colunas, com metade
       do vão de cada lado */
    .grp-cols > .panel.search-list,
    .page > .panel.items,
    .now-cards > .panel.items:only-of-type,
    .panel.grp {
      column-gap: 0;
    }
    /* 2.115.0 (o dono: "alguns casos estão ficando sem a linha de separação do meio"): a linha vai no da esquerda, e o
       último sozinho na linha também a tem (antes ia no da direita, e a última linha com um só ficava sem); um item
       sozinho na lista, não */
    .grp-cols > .panel.search-list > .item:nth-child(odd of .item),
    .page > .panel.items > .item:nth-child(odd of .item),
    .now-cards > .panel.items:only-of-type > .item:nth-child(odd of .item),
    .panel.grp > .list-card:nth-child(odd of .list-card) {
      padding-right: 14px;
      box-shadow: inset -1px 0 0 var(--rv-line);
    }
    .grp-cols > .panel.search-list > .item:nth-child(1 of .item):nth-last-child(1 of .item),
    .page > .panel.items > .item:nth-child(1 of .item):nth-last-child(1 of .item),
    .now-cards > .panel.items:only-of-type > .item:nth-child(1 of .item):nth-last-child(1 of .item),
    .panel.grp > .list-card:nth-child(1 of .list-card):nth-last-child(1 of .list-card) {
      box-shadow: none;
    }
    .grp-cols > .panel.search-list > .item:nth-child(even of .item),
    .page > .panel.items > .item:nth-child(even of .item),
    .now-cards > .panel.items:only-of-type > .item:nth-child(even of .item),
    .panel.grp > .list-card:nth-child(even of .list-card) {
      padding-left: 14px;
    }
    /* no Selecionar, o fundo da linha marcada para antes da linha em pé */
    .item.selecting:nth-child(odd of .item) {
      --sel-d: 3px;
    }
    .item.selecting:nth-child(even of .item) {
      --sel-e: 3px;
    }
    /* 2.121.0 (o dono, com o print de uma lista: "ali no ultimo item a linha deveria ir até o final, mesmo não tendo"; e no
       Agora: "veja no agora também"): o último item sozinho na linha, a linha de cima vai também por cima da coluna vazia */
    .grp-cols > .panel.search-list > .item:nth-child(odd of .item):nth-last-child(1 of .item):not(:nth-child(1 of .item))::after,
    .page > .panel.items > .item:nth-child(odd of .item):nth-last-child(1 of .item):not(:nth-child(1 of .item))::after,
    .now-cards > .panel.items:only-of-type > .item:nth-child(odd of .item):nth-last-child(1 of .item):not(:nth-child(1 of .item))::after,
    .panel.grp > .list-card:nth-child(odd of .list-card):nth-last-child(1 of .list-card):not(:nth-child(1 of .list-card))::after {
      content: "";
      position: absolute;
      top: -1px;
      left: 100%;
      width: 100%;
      border-top: 1px solid var(--rv-line);
      pointer-events: none;
    }
    /* 2.153.0 (o dono, com o print de Minhas listas: "faltou as linhas divisoras aqui igual os outros padroes"): as listas
       em duas colunas com as linhas, como os itens (a deitada entre uma linha e outra, a em pé entre as colunas e, na
       última sozinha, a de cima até o fim); a 2.121.0 tinha tirado */
    .panel.grp > .list-card {
      position: relative;
    }
    /* 2.134.0 (o dono: "quero que a tela inteira se adeque a tela do notebook, igual o correria faz"; "os outros ficam presos e sobram os lados"): a tela na largura toda, ao lado da barra lateral, como a Conversa do CorrerIA */
    .page {
      max-width: none;
      padding: 28px 40px 72px;
    }
    .head-row {
      min-height: 44px;
    }
    .page > .brand-head {
      margin-bottom: 18px;
    }
    /* 2.133.0 (o dono: "deixar o cabeçalho dos outros apps igual do correria, onde ele se adequa ao tamanho da tela, do
       zoom"): como o alto do CorrerIA, o Olá e o título numa coluna, do tamanho deles, e os botões no resto, à direita, da
       altura dos dois. Sem lugar para os nomes (a tela estreita, o zoom), os botões ficam só com o ícone; sem lugar nem
       assim, vão para a linha de baixo. Nunca por cima do título. */
    .brand-head {
      display: grid;
      /* os botões ficam com o lugar deles só com o ícone (256 px): um título comprido quebra a linha */
      grid-template-columns: minmax(0, max-content) minmax(256px, 1fr);
      column-gap: 20px;
      align-items: start;
    }
    .brand-head > *,
    .brand-head > .head-row > * {
      grid-column: 1;
    }
    .brand-head > .head-row {
      display: contents;
    }
    .brand-head > .head-row > .top-acts {
      grid-column: 2;
      grid-row: 1 / span 4;
      justify-self: stretch;
      flex-wrap: wrap;
      justify-content: flex-end;
      align-content: flex-start;
      min-width: 0;
      container-type: inline-size;
    }
    @container (max-width: 380px) {
      .head-row > .top-acts .mic-top .top-lbl {
        display: none;
      }
      .head-row > .top-acts .mic-top {
        width: 44px;
        padding: 0;
        justify-content: center;
        border-radius: 50%;
      }
    }
    .top-acts {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: none;
    }
    .top-acts .btn {
      min-height: 40px;
      border-radius: var(--rv-r-ctl);
      padding: 0 16px;
    }
    .mic-top {
      margin: 0;
      width: 40px;
      height: 40px;
    }
    /* 2.109.0 (o PADROES.md; o dono: "quando aberto em tela grande os botões lá de cima pode deixar com labels e não só o
       ícone, vale para todos os apps"): o Conversar e o Falar com o nome */
    .top-acts .mic-top {
      display: inline-flex;
      align-items: center;
      margin: 0;
      height: 44px;
      width: auto;
      padding: 0 16px 0 12px;
      border-radius: var(--rv-r-ctl);
      gap: 8px;
      font: 600 14px/1 var(--rv-font, inherit);
      color: var(--rv-accent-ink, var(--rv-accent));
    }
    .top-acts .mic-top .top-lbl {
      display: inline;
    }
    /* the microphone goes with the actions (the one by the title is for the phone) */
    .head-row > .mic-top {
      display: none;
    }
    /* 2.108.3 (o PADROES.md: "cada seção principal é um cartão"; o dono: "no resolvia está sem bordas nas configs, o
       correria está excelente"): no computador também, cada seção é um cartão (antes, as seções ficavam soltas na página) */
    /* the small headings of the sections become titles */
    .page .panel > .overline {
      padding: 14px 0 10px;
      font-family: var(--rv-display);
      font-size: 22px;
      font-weight: 600;
      line-height: 1.15;
      letter-spacing: 0.005em;
      text-transform: none;
      color: var(--rv-text);
    }
    .grp-head,
    .grp-head.desk-only {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 0 12px; /* 2.121.0 (o dono: "os textos de cima estão muito perto das bordas") */
      border-bottom: 1px solid var(--rv-line);
    }
    .panel.grp.fechada > .grp-head {
      padding-bottom: 10px;
    }
    .grp-head .sec-ic {
      display: grid;
    }
    .grp-head h2 {
      flex: 1;
      min-width: 0;
      font-family: var(--rv-display);
      font-size: 20px;
      font-weight: 600;
      line-height: 1.2;
      letter-spacing: 0;
      text-transform: none;
      color: var(--rv-text);
    }
    .grp-head small {
      display: block;
      color: var(--rv-muted);
      font-size: 14px;
    }
    .sec-ic {
      place-items: center;
      flex: none;
      width: 38px;
      height: 38px;
      border-radius: 11px;
      background: var(--rv-accent-soft);
      color: var(--rv-accent-ink);
    }
    .sec-ic .i {
      width: 21px;
      height: 21px;
    }
    .list-card {
      padding: 13px 8px 14px;
      border-top: 0;
      border-bottom: 1px solid var(--rv-line);
      border-radius: 0;
      transition: background 0.15s;
    }
    .lc-title {
      font-size: 17px;
      font-weight: 500;
    }
    /* 2.111.0: os grupos um embaixo do outro, cada um com as listas em duas colunas (como os grupos do Buscar) */
    .groups.two {
      display: grid;
      gap: 18px;
    }
    .groups.two > .panel {
      margin: 0;
    }
    /* the notebook and, beside it, the numbers. 2.125.0 (o dono: "essas infos devem aparecer do lado do card bonitão ali no
       agora, igual o inventaria faz"): no Agora, o resumo numa coluna só, uma linha por fato. 2.177.0 (a revisão final dos 8
       apps, como no CronologIA, no GerencIA e no InventarIA): o Procurar e o Abrir/Fechar tudo numa linha inteira no alto;
       embaixo, a folha e o Resumo nas colunas dos cartões, os dois com a mesma altura */
    .home-top {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 18px;
      margin: 0 0 18px;
    }
    .page .home-top > .agora-linha,
    .page .home-top > .home-search {
      order: -1;
      grid-column: 1 / -1;
      margin: 0;
    }
    /* a folha inclinada não passa da coluna: os anéis no alto do Resumo, o canto de baixo no fim dele */
    .home-top > .hero {
      display: grid;
      margin: 20px 4px 6px;
    }
    .home-top > .hero > .hero-card {
      display: grid;
      align-content: center;
    }
    /* o número da folha cresce com ela, como no InventarIA */
    .home-top .hero-big {
      --alto: clamp(76px, 8vw, 104px);
    }
    /* 2.152.0: o resumo no cartão Resumo, sem a linha de cima (o título separa) nem a do fim */
    .home-top > .panel.home-resumo {
      display: block;
      margin: 0;
    }
    .home-top > .panel.home-resumo.fechada {
      align-self: start;
    }
    .home-resumo > .facts {
      margin: 0;
      border-top: 0;
    }
    .home-resumo .fact-row:last-child {
      border-bottom: 0;
    }
    .facts {
      display: grid;
      border-top: 1px solid var(--rv-line);
      container-type: inline-size;
    }
    .fact-row {
      display: grid;
      grid-template-columns: 150px minmax(0, 1fr) auto;
      gap: 12px;
      align-items: center;
      padding: 9px 0; /* o ícone de cada linha embaixo do ícone do título */
      border-bottom: 1px solid var(--rv-line);
    }
    .fact-row.go {
      cursor: pointer;
    }
    .fact-row dt {
      display: flex;
      align-items: center;
      gap: 12px;
      color: var(--rv-muted);
      font-size: 14px;
    }
    .fact-row .sec-ic {
      display: grid;
      width: 32px;
      height: 32px;
      border-radius: 9px;
    }
    .fact-row .sec-ic .i {
      width: 18px;
      height: 18px;
    }
    .fact-row .sec-ic.late {
      background: var(--rv-late-soft);
      color: var(--rv-late);
    }
    .fact-row .sec-ic.today {
      background: var(--rv-today-soft);
      color: var(--rv-today);
    }
    .fact-row dd {
      margin: 0;
      min-width: 0;
      overflow-wrap: break-word;
      font-weight: 500;
    }
    .fact-row .fv {
      font-family: var(--rv-display);
      font-size: 19px;
      font-weight: 600;
      text-align: right;
      white-space: nowrap;
    }
    .fact-row .fv.late {
      color: var(--rv-late);
    }
    /* estreito (perto de 1000 px): o que é vai na linha de baixo, embaixo do nome, para não virar «Le…» */
    @container (max-width: 420px) {
      .fact-row {
        grid-template-columns: minmax(0, 1fr) auto;
        row-gap: 0;
      }
      .fact-row dd:not(.fv) {
        grid-row: 2;
        grid-column: 1 / -1;
        padding-left: 44px;
      }
    }
    .page .home-search {
      margin-top: 22px;
      margin-bottom: 40px;
    }
    /* 2.115.0: a busca com o Abrir tudo e o Fechar tudo; com o Agrupar por embaixo, mais perto dele */
    .page .busca-linha.home-linha {
      margin: 22px 0 40px;
    }
    .page .busca-linha.home-linha:has(+ .alto-lista) {
      margin-bottom: 18px;
    }
    .panel.alto-lista + .groups {
      margin-top: 8px;
    }
    /* 2.117.0 (o dono: "se as opções aparecem na barra lateral na tela, não faz sentido aparecer no mais"): com a barra
       lateral à vista, os Gráficos e o Relatório só nela */
    .more-menu li.na-lateral {
      display: none;
    }
    /* 2.139.1: e o ‹ Mais dos Gráficos e do Relatório (abertos pela barra lateral, não pelo Mais) */
    .uplink.na-lateral {
      display: none;
    }
  }
  /* Falar: the microphone, with a ring that follows the voice */
  .voice {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 18px 8px 8px;
    text-align: center;
  }
  .voice-mic {
    position: relative;
    width: 96px;
    height: 96px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--rv-accent);
    color: var(--rv-on-accent);
    box-shadow: 0 6px 22px var(--rv-accent-soft);
  }
  .voice-mic .i {
    position: relative;
    width: 40px;
    height: 40px;
  }
  .voice-ring {
    position: absolute;
    inset: -10px;
    border-radius: 50%;
    background: var(--rv-accent-soft);
    transform: scale(calc(0.85 + var(--lvl, 0) * 0.45));
    transition: transform 0.12s ease-out;
  }
  .voice.on .voice-ring {
    animation: rv-breathe 1.6s ease-in-out infinite;
  }
  @keyframes rv-breathe {
    50% {
      opacity: 0.6;
    }
  }
  .voice-state {
    font-family: var(--rv-display);
    font-size: 21px;
    font-weight: 600;
    margin-top: 6px;
  }
  .voice-time {
    color: var(--rv-muted);
    font-variant-numeric: tabular-nums;
  }
  .voice-hint {
    margin: 0;
    max-width: 34ch;
    color: var(--rv-muted);
    font-size: 14px;
    line-height: 1.45;
  }
  /* o dono: "a tela do falar pode ficar bem menor, para todos os apps": a janela do Falar (o _passoFalar) até 440 px,
     no meio, também quando é um passo da janela larga de adicionar (lá, sem o .larga); no celular, como antes */
  .sheet.falar {
    max-width: 440px;
  }
  /* the review after Falar: what was heard */
  .heard {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    margin: 4px 0 10px;
    padding: 10px 12px;
    border-radius: 12px;
    background: var(--rv-surface-2);
    font-size: 15px;
    line-height: 1.4;
  }
  .heard .i {
    flex: none;
    width: 17px;
    height: 17px;
    margin-top: 2px;
    color: var(--rv-accent-ink);
  }

  /* Falar: the microphone at the top right of every screen */
  .head-row {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 26px;
  }
  .head-row .eyebrow {
    flex: 1;
    min-width: 0;
  }
  .top-lbl {
    display: none;
  }
  .mic-top {
    flex: none;
    width: 44px;
    height: 44px;
    margin: -6px -2px -6px 0;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
  }
  .mic-top .i {
    width: 22px;
    height: 22px;
  }
  .mic-top:active {
    transform: scale(0.94);
  }

  /* Falar: the microphone at the top right of every screen */
  .head-row {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 26px;
  }
  .head-row .eyebrow {
    flex: 1;
    min-width: 0;
  }
  .mic-top {
    flex: none;
    width: 44px;
    height: 44px;
    margin: -6px -2px -6px 0;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
  }
  .mic-top .i {
    width: 22px;
    height: 22px;
  }
  .mic-top:active {
    transform: scale(0.94);
  }

  /* the box of Agora: typing opens the search (Calendário › Lista) */
  .home-search {
    margin: 0 0 16px;
  }
  kbd {
    flex: none;
    font-size: 12px;
    font-weight: 500;
    line-height: 1;
    color: var(--rv-muted);
    border: 1px solid var(--rv-line-strong);
    border-bottom-width: 2px;
    border-radius: 5px;
    padding: 3px 6px;
    background: var(--rv-surface);
  }
  .home-search kbd {
    margin-right: 10px;
  }
  .side-link kbd {
    margin-left: auto;
  }
  @media (pointer: coarse) {
    kbd {
      display: none;
    }
  }
  .detail-head .mic-top {
    margin: 0;
  }
  /* ---------- one height, the same in every app of the family (50 px): buttons, fields, boxes of choice and the
     choices in buttons (the tabs of Configurações, Tema, the Prazo and the filters). Out of it: the buttons with only
     an icon, the tiles of the AI, the rows of the lists, the switches and the colors. */
  .btn,
  .btn.sm {
    min-height: 50px;
  }
  .select,
  .field textarea,
  .field input[type="text"],
  .field input.num,
  .search-box {
    min-height: 50px;
  }
  .seg {
    min-height: 50px;
    align-items: stretch;
  }
  .seg button {
    padding-top: 0;
    padding-bottom: 0;
  }
  .pick,
  .chip-row.grid .pick,
  .filters .pick {
    min-height: 50px;
  }
  .chip-row.grid .pick,
  .filters .pick {
    padding-top: 6px;
    padding-bottom: 6px;
  }
  /* Adicionar item…: the box of 50, with the + inside */
  .quick form {
    min-height: 50px;
    padding: 3px 4px 3px 16px;
  }
  .quick input {
    padding: 0;
    align-self: stretch;
  }
  .quick .add-btn {
    width: 40px;
    height: 40px;
    border-radius: 12px;
  }

  /* 2.65.0 (padrão da família): toda linha com título tem o ícone antes dele; entre as opções de uma seção não há linha
     (o ícone marca onde cada uma começa); as listas de dados (com o quadradinho do ícone) continuam com a linha */
  .label:has(> .lbl-ic), .flabel:has(> .lbl-ic) {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .lbl-ic {
    flex: none;
    width: 18px;
    height: 18px;
    color: var(--rv-accent-ink, var(--rv-accent));
  }
  .row .grow:has(> .label > .lbl-ic) > .hint {
    padding-left: 26px;
    white-space: normal;
  }
  .panel > .row:not(:has(> .tile)):not(:has(> .em-icon)) {
    border-top: 0;
  }
  /* as sub-opções (o estado das Recompensas, a IA do Usar IA, o Horário, o Quem recebe e o Testar do Avisar no
     celular): num quadro recuado, logo abaixo da chave, para ver de qual opção são */
  .sub-op {
    padding: 0 0 14px 26px;
  }
  .sub-box {
    padding: 12px 14px 14px;
    border: 1px solid var(--rv-line);
    border-radius: 14px;
    background: var(--rv-surface-2);
  }
  .sub-box > .ai-state {
    padding: 0;
    background: none;
  }
  .sub-box > .field:first-child,
  .sub-box > .alert-when:first-child .field {
    margin-top: 0;
  }
  .sub-box .steps-box {
    margin-top: 14px;
  }
  @media (max-width: 360px) {
    .sub-op {
      padding-left: 10px;
    }
    .sub-box {
      padding: 10px;
    }
  }
  /* o título de cada tela e de cada janela com o ícone */
  .page-title:has(> .page-ic) {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .page-title > .page-ic,
  .detail-head > .page-ic {
    flex: none;
    width: 44px;
    height: 44px;
    border-radius: 12px;
  }
  /* 2.107.5 (PADROES.md, «O alto das telas»): a tela de uma lista com a linha do app no alto e o ícone dela num quadrado */
  .detail-head > .page-ic {
    margin: 2px 4px 0 0;
    background: var(--cs);
    color: var(--ci);
  }
  .detail-head > .page-ic .i {
    width: 23px;
    height: 23px;
  }
  .brand-head.list-brand {
    margin-bottom: 10px;
  }
  .page-title > .page-ic .i {
    width: 23px;
    height: 23px;
  }
  .sheet-head h3:has(> .sh-ic) {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .sh-ic {
    flex: none;
    width: 32px;
    height: 32px;
    padding: 7px;
    border-radius: 9px;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink, var(--rv-accent));
  }
  /* os botões de texto (Limpar, Todos, Nenhum, Ver IA…) com o ícone antes */
  .text-btn:has(> .i) {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .text-btn > .i {
    width: 18px;
    height: 18px;
    flex: none;
  }
  .text-btn.inline:has(> .i) {
    display: inline-flex;
    vertical-align: middle;
  }
  .pick > .i + span {
    min-width: 0;
  }
  .sub-box.sensor-list {
    padding: 4px 14px;
  }
  .sub-box.sensor-list > .sensor-row:first-child {
    border-top: 0;
  }
  .sub-box .sensor-row code {
    background: var(--rv-bg);
    overflow-wrap: anywhere;
  }
  .sub-box > .ai-actions {
    margin-top: 12px;
  }
  /* Opções › Repetição: as tarefas que se repetem no quadro da chave (2.94.1) */
  .sub-box.rep-list {
    padding: 4px 14px;
  }
  .sub-tit {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 0 8px;
    font-size: 15px;
    font-weight: 600;
  }
  .sub-tit > span {
    flex: 1;
    min-width: 0;
  }
  .sub-tit > small {
    font-size: 13px;
    font-weight: 600;
    color: var(--rv-muted);
  }
  .sub-tit + .row,
  .sub-tit + [data-resultados] > .row:first-child,
  .sub-tit + .panel-lead {
    border-top: 0;
  }
  .sub-box.rep-list > .panel-lead {
    margin: 0 0 10px;
  }
  .sub-box.rep-list .row {
    gap: 12px;
  }
  .sub-box.rep-list .row .tile {
    width: 34px;
    height: 34px;
    border-radius: 10px;
  }
  .sub-box.rep-list .row .tile .i {
    width: 18px;
    height: 18px;
  }
  .sub-box.rep-list .row .hint {
    white-space: normal;
  }

  /* 2.110.0: no computador, o foco do teclado aparece nas escolhas das janelas (as setas andam entre elas) */
  .sheet:focus {
    outline: none;
  }
  .sheet button:focus-visible,
  .sheet [role="radio"]:focus-visible {
    outline: 2px solid var(--rv-accent);
    outline-offset: 2px;
  }

  /* 2.124.0 (o PADROES.md, «O contorno do foco só com o teclado»; o dono: "percebi que o foco em vários campos fica muito
     estranho"): o contorno só com o teclado (o data-foco="teclado" que o teclas.js põe no host), na cor do app, 2 px, com os
     cantos do próprio elemento; nas linhas de lista, por dentro. Com o mouse e o dedo, e no foco que o app põe de volta
     depois de desenhar a tela, nada (o campo de texto fica com a borda dele). */
  .more-row:focus-visible,
  .list-card:focus-visible,
  .side-link:focus-visible,
  .side-list:focus-visible,
  .eq-row:focus-visible,
  .item.selecting:focus-visible,
  .grp-h:focus-visible {
    outline-offset: -2px;
  }
  .it-text:focus-visible {
    outline-offset: 4px;
    border-radius: 6px;
  }
  :host(:not([data-foco="teclado"])) :focus-visible,
  :host(:not([data-foco="teclado"])) .switch input:focus-visible + .track {
    outline: none !important;
  }

  /* 2.124.0 (o dono: "pq o relatório do inventaria trás e deixa o menu lateral…"; "Igual ao InventarIA"): a tela do
     Relatório, como a do InventarIA: a lista e o Baixar PDF lado a lado, e o relatório embaixo (o <rel-corpo>) */
  /* 2.150.0 (o dono, com os prints do Relatório daqui e do CorrerIA: "veja o relatório do correria os campos se expandem na
     largura… faz igual do correria que ficou top"): as escolhas num cartão (.panel.rep-tools), na largura toda dele, sem o
     limite de 280 px de cada uma */
  /* 2.177.1: o que se escolhe no cartão do Filtros (.panel.alto-lista) e, embaixo, o Baixar PDF: a largura toda no celular,
     280 px à direita no computador */
  .rep-tools {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
    margin: 0;
  }
  .rep-tools > .panel.alto-lista {
    margin-bottom: 0;
  }
  .rep-fil {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
  }
  .rep-fil > .field {
    margin-bottom: 0;
  }
  /* 2.176.0: o cartão que vem no lugar do relatório (não carregou, os dados não abriram) */
  .rep-tools + .panel {
    margin-top: 18px;
  }
  .rep-tools .btn {
    justify-content: center;
    min-width: 0;
    text-decoration: none;
  }
  /* 2.149.0: o Mostrar itens (o do InventarIA): um botão com contorno, o nome à esquerda e a chave à direita; ao lado do
     Baixar PDF, embaixo da lista; no computador, os três numa linha, do mesmo tamanho, até 280 px cada (o PADROES.md).
     2.182.1: embaixo dos botões das listas, na largura do cartão */
  .rep-tools .btn.rep-sw {
    justify-content: space-between;
    gap: 10px;
    padding: 0 12px 0 14px;
    cursor: pointer;
  }
  .rep-sw-l {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  @media (min-width: 1000px) {
    .rep-tools > .btn {
      justify-self: end;
      width: 280px;
    }
  }
  rel-corpo {
    display: block;
    margin-top: 18px;
  }
  rel-corpo + .now-order {
    margin-top: 18px; /* 2.185.0: a 18 px da marca do fim, como do último cartão no Agora e nos Gráficos */
  }

  /* 2.134.1 (o dono, com o print do alto: "os botoes tem tamanhos diferentes (altura diferente)"): no computador, o
     Conversar, o Falar e os outros botões redondos do alto com 50 px, a altura do Adicionar (o PADROES.md, «uma altura
     só»); sem o nome, o círculo também com 50. O nome de todos com a mesma letra (14 px, peso 600) e, no Adicionar, o texto
     branco no laranja (o .btn.sm, que vem depois do .btn.nova, deixava o texto escuro) */
  @media (min-width: 1000px) {
    .top-acts .mic-top {
      height: 50px;
      min-width: 50px;
      font-size: 14px;
      font-weight: 600;
      line-height: 1;
    }
  }
  .btn.nova.sm {
    color: #fff;
  }
  /* 2.137.0 (o PADROES.md, «Espaçamentos»; o dono: "espaçamentos devem ter um padrão"): entre dois blocos de uma tela, 18 px
     (a busca, o cartão do Filtros e do Agrupar por, as abas, cada cartão); a linha sem cartão (a da contagem com o
     Selecionar, a do Abrir tudo sozinha), a 8 px do bloco de cima e do de baixo, porque os botões dela já têm o respiro */
  .panel.alto-lista {
    margin-bottom: 18px;
  }
  .panel.alto-lista + .groups {
    margin-top: 0;
  }
  .page > .res-head {
    margin: -10px 2px 8px;
  }
  .page > .dobrar-linha {
    margin: -10px 0 8px;
  }
  .tabs-wrap {
    margin-bottom: 18px;
  }
  .page > .progress {
    margin-bottom: 18px;
  }
  @media (max-width: 999px) {
    .hero {
      margin-bottom: 24px;  /* a folha inclinada: o canto mais baixo fica a 18 px da busca */
    }
  }

  /* 2.138.0 (o dono, com o print da tela de uma lista: "Gostei dessa linha abaixo do título principal lá em cima, só pode
     tirar aquele texto onde 4 resolvidos, coloca esse divisor do título em todos os apps"; o PADROES.md, «O alto das
     telas»): embaixo do título, a linha de 6 px, com os cantos redondos, no cinza dos campos, na largura toda; na tela de
     uma lista, ela é a barra do que já foi resolvido. */
  .page > .brand-head:not(.list-brand)::after {
    content: "";
    display: block;
    grid-column: 1 / -1;
    height: 6px;
    margin-top: 14px;
    border-radius: 3px;
    background: var(--rv-surface-2);
  }
  .page > .progress {
    display: block;
    margin: 14px 0 18px;
  }
  .page > .progress .bar {
    display: block;
    height: 6px;
    margin: 0;
    border-radius: 3px;
  }

  /* 2.138.0 (o dono, com o print de Minhas listas: "Cards feios ali e com espaçamentos errados"): o título de cada grupo
     de Minhas listas igual ao dos grupos de Tarefas (o PADROES.md, «Cada grupo é um cartão»): o ícone num quadrado de 36 px
     na cor do app, o nome em 20 px condensado, quantas listas e a seta, também no celular; fechado, o mesmo respiro em cima
     e embaixo. */
  .panel.grp > .grp-head,
  .panel.grp > .grp-head.desk-only {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 0;
    border-bottom: 1px solid var(--rv-line);
  }
  .panel.grp.fechada > .grp-head {
    padding: 12px 0;
    border-bottom: 0;
  }
  .panel.grp > .grp-head .sec-ic {
    display: grid;
    place-items: center;
    flex: none;
    width: 36px;
    height: 36px;
    border-radius: 11px;
    background: var(--rv-accent-soft);
    color: var(--rv-accent-ink);
  }
  .panel.grp > .grp-head .sec-ic .i {
    width: 18px;
    height: 18px;
  }
  .panel.grp > .grp-head h2 {
    flex: 1;
    min-width: 0;
    margin: 0;
    font-family: var(--rv-display);
    font-size: 20px;
    font-weight: 600;
    line-height: 1.2;
    letter-spacing: 0;
    text-transform: none;
    color: var(--rv-text);
  }
  .panel.grp > .grp-head small {
    display: block;
    flex: none;
    color: var(--rv-muted);
    font-size: 14px;
  }
  .panel.grp > .grp-head::after {
    margin-left: 0;
  }

  :host {
    accent-color: var(--rv-accent, #FF5A4F);
  }
  @media (prefers-reduced-motion: no-preference) {
    :host { interpolate-size: allow-keywords; }
    .toast { transition: opacity 0.16s ease-out, translate 0.16s ease-out; }
    @starting-style { .toast { opacity: 0; translate: 0 8px; } }
  }
  :is(input, select, textarea):focus-visible { scroll-margin-top: 20px; }
  /* 2.177.0 (RE-T34): só o título da tela e o da janela; num cartão, ele quebrava com um terço da linha livre */
  h1, h3.display { text-wrap: balance; }
  p, .lead, .help, .hint, .g-empty { text-wrap: pretty; }
  :is(.badge, .g-n) { text-box: trim-both cap alphabetic; }
  @supports (container-type: scroll-state) {
    .tabs-wrap { container-type: scroll-state; container-name: sticky-bar; }
    @container sticky-bar scroll-state(stuck: top) {
      .more-tabs { box-shadow: 0 6px 18px color-mix(in srgb, #000 20%, transparent); }
    }
  }
  .sr-only { position: absolute !important; width: 1px !important; height: 1px !important; margin: -1px !important; overflow: hidden !important; clip-path: inset(50%) !important; white-space: nowrap !important; border: 0 !important; }
  .skeleton[aria-busy="true"] {
    --skeleton-tone: color-mix(in oklab, var(--rv-surface) 86%, var(--rv-text));
    --skeleton-highlight: color-mix(in oklab, var(--rv-surface) 74%, var(--rv-text));
  }
  .skeleton[aria-busy="true"] .skel-bar {
    border-radius: 10px;
    background: linear-gradient(90deg, var(--skeleton-tone) 25%, var(--skeleton-highlight) 50%, var(--skeleton-tone) 75%);
    background-size: 200% 100%;
    animation: skel-shimmer 1.4s ease-in-out infinite;
  }
  .skeleton[aria-busy="true"] .skel-bar { height: 14px; margin: 10px 0; }
  @keyframes skel-shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }
  @media (prefers-reduced-motion: reduce) {
    .skeleton[aria-busy="true"] .skel-bar { animation: none; background: var(--skeleton-tone); }
  }
  @media (forced-colors: active) {
    :focus-visible { outline: 2px solid Highlight !important; outline-offset: 2px; }
    .btn, .panel, .chip, .tab { border: 1px solid ButtonBorder; }
    .tab.on, .chip.on, .btn.pri { border: 2px solid Highlight; }
    .skeleton[aria-busy="true"] { --skeleton-tone: GrayText; --skeleton-highlight: GrayText; }
    .skeleton[aria-busy="true"] .skel-bar { forced-color-adjust: none; }
  }
  input[type="checkbox"][switch] { accent-color: var(--rv-accent); }
  input[type="checkbox"][switch]:focus-visible { outline: 3px solid var(--rv-accent); outline-offset: 3px; }
  .g-svg, .g-bars, .chart-svg { content-visibility: auto; contain-intrinsic-size: auto none auto 220px; }
  [data-offscreen="true"], [data-offscreen="true"] * { animation-play-state: paused !important; }
  /* A janela aberta não rola a tela de trás */
  dialog:modal { overscroll-behavior: contain; }
  dialog::backdrop { overflow: hidden; overscroll-behavior: contain; }
  
  /* 40 px para o dedo (o tests/regua.py confere): a área do toque cresce em volta do que é pequeno, sem mudar o desenho */
  @media (max-width: 999.98px), (pointer: coarse) {
    :where(.brand.marca, .pick, .chat-ed-open, .uso-ult > summary, .uso-onde > summary, .ronda-ult > summary, .text-btn, .row > button.grow, .dobrar-tudo.dt-cab) { position: relative; }
    :where(.brand.marca, .pick, .chat-ed-open, .uso-ult > summary, .uso-onde > summary, .ronda-ult > summary, .text-btn, .row > button.grow, .dobrar-tudo.dt-cab)::before { content: ""; position: absolute; left: 50%; top: 50%; width: max(100%, 40px); height: max(100%, 40px); transform: translate(-50%, -50%); }
    .field.dobravel > .flabel { padding-block: 10px; margin-block: -10px; }
  }
`;
