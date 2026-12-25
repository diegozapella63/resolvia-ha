# ResolvIA 2.16.0: on the computer (1000 px or more), the sidebar takes the place of the bottom tabs.
import os as _os
CRONOLOGIA = _os.environ.get("E2E_CRONOLOGIA", "")
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
GERENCIA = _os.environ.get("E2E_GERENCIA", "")
INVENTARIA = _os.environ.get("E2E_INVENTARIA", "")
FIX = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "fixtures")
import asyncio, subprocess, os, json, time, shutil
from playwright.async_api import async_playwright
SP = _os.environ["E2E_TMP"]; REPO = RESOLVIA
DATA, SHARE = f"{SP}/rvdk-data", f"{SP}/rvdk-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True)
os.makedirs(SHARE); os.makedirs(DATA)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT="8123", TZ="America/Sao_Paulo"), stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
time.sleep(0.6)
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ="America/Sao_Paulo", RESOLVIA_DEV="1", HA_WS_URL="ws://127.0.0.1:8123/api/websocket", HA_REST_URL="http://127.0.0.1:8123/api", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT="8099"), stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
time.sleep(1.2)
n_ok, failed = 0, []
def check(c, label):
    global n_ok
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: n_ok += 1
    else: failed.append(label)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1200, "height": 800})
        await pg.add_init_script("try{localStorage.setItem('resolvia-mais-detalhes','true')}catch(e){}")  # 2.183.0: o Novo item com o Mais detalhes aberto
        pg.set_default_timeout(8000)
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://127.0.0.1:8099/?aba=listas"); await pg.wait_for_timeout(1800)
        a = pg.locator("resolvia-panel"); side = a.locator("aside.side")
        check(await side.is_visible() and not await a.locator("nav .tabs").is_visible(), "1200 px: sidebar, no bottom tabs")
        links = [t.strip() for t in await side.locator(".side-link > span:not(.side-badge)").all_inner_texts()]
        check(links == ["Agora", "Tarefas", "Catálogo", "Gráficos", "Relatório", "Mais"], f"the sections, Sugestões first and Buscar by it (2.50.0); Gráficos and Relatório (2.109.0); Minhas listas (2.112.0) ({links})")
        badge = side.locator(".side-link", has_text="Agora").locator(".side-badge")
        check(await badge.count() == 1 and int(await badge.inner_text()) > 0, "Sugestões with the badge of late and today")
        names = [t.strip() for t in await side.locator(".side-list .sl-name").all_inner_texts()]
        home_names = [t.strip() for t in await a.locator(".list-card .lc-title").all_inner_texts()]
        check(names and sorted(names) == sorted(home_names), f"the lists, as on the home ({names})")
        nums = [t.strip() for t in await side.locator(".side-list .sl-num").all_inner_texts()]
        check(all(n.isdigit() or n == "" for n in nums), f"each with what is left ({nums})")
        # 2.177.0: um nome comprido aparece inteiro, em mais linhas, e o número continua na barra
        await a.evaluate("el => { const v = el._visible.bind(el); el._visible = () => v().map((l, i) => i ? l : { ...l, name: 'Compras da casa de praia da família para o verão inteiro', pending: 12 }); el.requestUpdate(); }"); await pg.wait_for_timeout(300)
        fim = await side.evaluate("s => { const l = s.querySelector('.side-list'), n = l.querySelector('.sl-num'), t = l.querySelector('.sl-name'); return [l.getBoundingClientRect().right, n.getBoundingClientRect().right, s.getBoundingClientRect().right, t.scrollWidth <= t.clientWidth && t.scrollHeight <= t.clientHeight && t.clientHeight > 1.5 * parseFloat(getComputedStyle(t).lineHeight), n.textContent.trim()]; }")
        check(fim[0] <= fim[2] and fim[1] <= fim[2] - 8 and fim[3] and fim[4] == "12", f"a long name is whole, in more lines, and the number stays on the bar ({fim})")
        await a.evaluate("el => { delete el._visible; el.requestUpdate(); }"); await pg.wait_for_timeout(300)
        # 2.120.0 (o dono: "se ter só uma lista o procurar vai ficar visivel? se não, pode alterar e deixar visivel"): o
        # Procurar à vista, também quando só uma lista aparece
        check(await side.locator(".side-busca input").is_visible(), "the Procurar of the lists")
        await a.evaluate("el => { const v = el._visible.bind(el); el._visible = () => v().slice(0, 1); el.requestUpdate(); }"); await pg.wait_for_timeout(300)
        check(await side.locator(".side-list").count() == 1 and await side.locator(".side-busca input").is_visible(), "one list: the Procurar still there")
        await a.evaluate("el => { delete el._visible; el.requestUpdate(); }"); await pg.wait_for_timeout(300)
        check(not await a.locator(".eyebrow .brand").first.is_visible(), "the page header leaves the name to the sidebar")
        # a list
        first = side.locator(".side-list").first
        await first.click(); await pg.wait_for_timeout(700)
        check(await first.get_attribute("aria-current") == "page" and await side.locator(".side-link[aria-current='page']").count() == 0, "the list is the current one")
        check(names[0] in await a.locator(".page h1").first.inner_text(), "and it opens")
        # 2.111.0 (o dono: "aqui também considerar 2 colunas"): os itens da lista em duas colunas
        cols = await a.locator(".page > .panel.items").first.evaluate("e => getComputedStyle(e).gridTemplateColumns")
        check(len(cols.split()) == 2, f"the items of the list in two columns ({cols})")
        # in a list, the box at the top adds to it
        await a.evaluate("(el, t) => el._call('add_item', { item: t }, el._view().id)", "Comprar lâmpada"); await pg.wait_for_timeout(1000)
        check("Comprar lâmpada" in await a.locator(".page").first.inner_text(), "the item goes to the list")
        # Adicionar item at the top right (like the InventarIA): a window in the middle
        check(await side.locator(".side-add").count() == 0, "no Adicionar on the sidebar: it is at the top right")
        await side.locator(".side-link", has_text="Catálogo").click(); await pg.wait_for_timeout(600)
        # 2.112.0: o Adicionar é o laranja (.btn.nova); 2.149.0 (o dono: "lá em cima chamar só de adicionar")
        await a.locator(".top-acts .btn.nova").click(); await pg.wait_for_timeout(600)
        check("Novo item" in await a.locator(".sheet h3").first.inner_text(), "in Minhas listas, Adicionar opens the Novo item")
        sh = await a.locator(".sheet").bounding_box()
        check(sh and sh["y"] > 10 and abs((sh["x"] + sh["width"] / 2) - (272 + (1200 - 272) / 2)) < 4, f"Adicionar opens in the middle ({sh})")
        await a.locator(".sheet .icon-btn[aria-label='Fechar']").first.click(); await pg.wait_for_timeout(400)
        # 2.97.0: the notebook page went to Agora; 2.125.0 (o dono: "essas infos devem aparecer do lado do card bonitão ali no
        # agora, igual o inventaria faz"): the summary too, beside it; Minhas listas without them
        check(await a.locator(".hero").count() == 0, "Listas: no notebook page")
        check(await a.locator(".facts").count() == 0 and await a.locator(".home-top").count() == 0, "Listas: no summary (it went to Agora, 2.125.0)")
        bg = await a.locator(".panel.grp").first.evaluate("e => getComputedStyle(e).backgroundColor")
        bd = await a.locator(".panel.grp").first.evaluate("e => getComputedStyle(e).borderTopWidth")
        check(bg not in ("rgba(0, 0, 0, 0)", "transparent") and bd == "1px", f"2.109.0 (o PADROES.md): each section a card on the computer too ({bg}, {bd})")
        # 2.138.0 (o PADROES.md, «Cada grupo é um cartão»): o título do grupo em 20 px, como os de Tarefas
        check(await a.locator(".grp-head h2").first.evaluate("e => parseFloat(getComputedStyle(e).fontSize)") == 20, "group titles in 20 px")
        # 2.111.0 (o dono: "aqui nas listas também"): os grupos um embaixo do outro, as listas em duas colunas
        g = await a.locator(".panel.grp").first.evaluate("e => getComputedStyle(e).gridTemplateColumns")
        check(len(g.split()) == 2, f"each group with its lists in two columns ({g})")
        acts = [t.strip() for t in await a.locator(".top-acts .btn").all_inner_texts()]
        check(acts[-1] == "Adicionar" and await a.locator(".top-acts .mic-top:not(.chat-top)").count() == 1, f"top right: Falar and the actions ({acts})")
        # 2.121.0 (o dono: "pode tirar o botão ler com IA, o adicionar item já tem o mesmo recurso")
        check(not any("Ler com IA" in t for t in acts), f"no Ler com IA at the top ({acts})")
        # 2.149.0 (o dono: "quando estou focado aqui, o adicionar lá de cima deve adicionar categoria"): em Mais › Listas, o
        # Adicionar do alto abre a Nova lista, e a lista não tem mais o Nova lista no fim
        await a.evaluate("(el) => el._go('/listas')"); await pg.wait_for_timeout(600)
        check(await a.locator(".lists-panel .nova-fim").count() == 0, "Mais › Listas: no Nova lista at the end")
        await a.locator(".top-acts .btn.nova").click(); await pg.wait_for_timeout(600)
        check("Nova lista" in await a.locator(".sheet h3").first.inner_text(), "Mais › Listas: Adicionar opens the Nova lista")
        await a.locator(".sheet .icon-btn[aria-label='Fechar']").first.click(); await pg.wait_for_timeout(400)
        # 2.163.4 (o dono: «na verdade em todos os apps o botão de adicionar lá do topo não pode ficar sendo renomeado, deve
        # sempre se chamar Adicionar»): em toda tela com o botão do alto, o texto é só Adicionar; o nome começa por ele
        nomes = {}
        for path in ("/", "/buscar", "/minhas-listas", "/lista/todo.casa", "/listas", "/mais", "/graficos", "/relatorio", "/config", "/config/opcoes", "/sobre"):
            await a.evaluate(f"(el) => el._go({path!r})"); await pg.wait_for_timeout(450)
            bt = a.locator(".top-acts .btn.nova")
            if await bt.count(): nomes[path] = [(await bt.inner_text()).strip(), await bt.get_attribute("aria-label")]
        check(len(nomes) >= 8 and all(n[0] == "Adicionar" and n[1].startswith("Adicionar: ") for n in nomes.values()) and nomes.get("/listas", [0, 0])[1] == "Adicionar: nova lista",
              f"1280 px: o botão do alto sempre Adicionar, em toda tela ({nomes})")
        await side.locator(".side-link", has_text="Catálogo").click(); await pg.wait_for_timeout(600)
        await pg.screenshot(path=f"{SP}/shots/rvdk-home.png")
        # 2.125.0: Agora, like the Início of the InventarIA: the notebook page and, beside it, the summary in one column (a
        # fact a row). 2.177.0 (the final review of the 8 apps): the Procurar and the Abrir tudo alone on top, from edge to
        # edge; under it the page and the Resumo, in the columns of the cards, with the same height
        await side.locator(".side-link", has_text="Agora").click(); await pg.wait_for_timeout(800)
        hero = await a.locator(".home-top > .hero").bounding_box()
        facts = await a.locator(".home-top > .home-resumo > .facts").bounding_box()  # 2.152.0: no cartão Resumo
        check(hero and facts and facts["x"] >= hero["x"] + hero["width"] + 18, f"Agora: the summary beside the notebook page ({hero}, {facts})")
        ALTO = """(e) => { const b = (s) => { const x = e.renderRoot.querySelector(s); if (!x || !x.getClientRects().length) return null; const r = x.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map((v) => Math.round(v * 10) / 10); };
          const aneis = [...e.renderRoot.querySelectorAll('.home-top .ring')].map((x) => x.getBoundingClientRect().top), c = [...e.renderRoot.querySelectorAll('.now-cards > .panel')].map((x) => x.getBoundingClientRect());
          return { busca: b('.home-top > .agora-linha'), folha: b('.home-top .hero-card'), aneis: Math.min(...aneis), resumo: b('.home-top > .home-resumo'), grade: b('.now-cards'), dois: [c[0].right, c[1].left] }; }"""
        for w in (1280, 1000):
            await pg.set_viewport_size({"width": w, "height": 900}); await pg.wait_for_timeout(500)
            m = await a.evaluate(ALTO); bu, fo, re_, gr = m["busca"], m["folha"], m["resumo"], m["grade"]
            check(abs(bu[0] - gr[0]) <= 1 and abs(bu[2] - gr[2]) <= 1 and bu[3] < min(m["aneis"], re_[1]), f"Agora {w} px: the Procurar alone on top, as wide as the cards ({m})")
            check(abs(m["aneis"] - re_[1]) <= 4 and abs(fo[3] - re_[3]) <= 4, f"Agora {w} px: the page and the Resumo start and end together ({m})")
            check(abs(re_[0] - m["dois"][1]) <= 1 and abs(re_[2] - gr[2]) <= 1 and fo[2] <= m["dois"][0] + 1, f"Agora {w} px: in the two columns of the cards ({m})")
            check(all(abs(x - 18) <= 1 for x in (re_[1] - bu[3], gr[1] - re_[3], m["dois"][1] - m["dois"][0])), f"Agora {w} px: 18 px between everything ({m})")
        await pg.set_viewport_size({"width": 1200, "height": 800}); await pg.wait_for_timeout(500)
        facts = await a.locator(".home-top > .home-resumo > .facts").bounding_box()
        rows = a.locator(".home-top .fact-row")
        boxes = [await rows.nth(k).bounding_box() for k in range(await rows.count())]
        check(len(boxes) == 4 and len({round(bx["x"]) for bx in boxes}) == 1 and all(boxes[k + 1]["y"] >= boxes[k]["y"] + boxes[k]["height"] - 1 for k in range(3)),
              f"Agora: one fact a row, one under the other ({[(round(bx['x']), round(bx['y'])) for bx in boxes]})")
        fnames = [t.strip() for t in await rows.locator("dt").all_inner_texts()]
        check(fnames == ["Atrasados", "Para hoje", "Próximo prazo", "Mais cheia"], f"Agora: the facts ({fnames})")
        late = await rows.filter(has_text="Atrasados").inner_text()
        check("Pagar conta de luz" in late, f"Atrasados names the first late item ({late.splitlines()})")
        main = await a.locator("main").bounding_box()
        wide = await pg.evaluate("() => document.documentElement.scrollWidth - innerWidth")
        check(facts["x"] + facts["width"] <= main["x"] + main["width"] and wide <= 0, f"Agora: nothing wider than the screen ({facts}, {main}, {wide})")
        await pg.screenshot(path=f"{SP}/shots/rvdk-agora.png")
        # Atrasados and Para hoje: their card on this screen, opened if it was closed, in view (not the Agora again)
        card = a.locator(".now-cards > .due-group[data-card='late']")
        await card.locator(".mais-head").click(); await pg.wait_for_timeout(300)
        check("fechada" in await card.get_attribute("class"), "the card Atrasados closed")
        before = (await card.bounding_box())["y"]
        await rows.filter(has_text="Atrasados").click(); await pg.wait_for_timeout(1000)
        after = (await card.bounding_box())["y"]
        check("fechada" not in await card.get_attribute("class"), "a tap on Atrasados opens its card")
        check(before > 300 and abs(after) <= 2, f"and scrolls to it ({before:.0f} → {after:.0f})")
        check("Agora" in await side.locator(".side-link[aria-current='page']").inner_text(), "still on Agora")
        # back to the top (the page scrolls inside the app, not the window)
        topo = "e => e.scrollIntoView({ block: 'end' })"
        await a.locator(".home-top").evaluate(topo); await pg.wait_for_timeout(400)
        today = a.locator(".now-cards > .due-group[data-card='today']")
        before = (await today.bounding_box())["y"]
        await rows.filter(has_text="Para hoje").press("Enter"); await pg.wait_for_timeout(1000)
        after = (await today.bounding_box())["y"]
        check(before > 300 and abs(after) <= 2 and "Trocar filtro do ar" in await rows.filter(has_text="Para hoje").inner_text(), f"Para hoje by the keyboard: its card in view ({before:.0f} → {after:.0f})")
        await a.locator(".home-top").evaluate(topo); await pg.wait_for_timeout(400)
        # the dark theme: the same, in the colors of the theme
        await pg.emulate_media(color_scheme="dark"); await pg.wait_for_timeout(500)
        ink = await rows.first.locator("dd").first.evaluate("e => getComputedStyle(e).color")
        check(sum(int(x) for x in ink[ink.index("(") + 1:ink.index(")")].split(",")[:3]) > 450, f"dark: the summary in light letters ({ink})")
        await pg.screenshot(path=f"{SP}/shots/rvdk-agora-dark.png")
        await pg.emulate_media(color_scheme="light"); await pg.wait_for_timeout(300)
        # sections
        await side.locator(".side-link", has_text="Tarefas").click(); await pg.wait_for_timeout(500)
        check("Tarefas" in await side.locator(".side-link[aria-current='page']").inner_text(), "Buscar")
        await side.locator(".side-link", has_text="Mais").click(); await pg.wait_for_timeout(500)
        check("Mais" in await side.locator(".side-link[aria-current='page']").inner_text(), "Mais")
        check((await side.locator(".side-foot").inner_text()).startswith("ResolvIA 2."), "the version at the bottom")
        # 2.155.0 (o dono: "amei a ideia de duas colunas nas config. faz em TODOS os apps na config."; "deixar os cards sempre
        # alinhados igual fizemos no ronda… eles sempre 'encerram' junto seus cards"): os cartões de cada aba das Configurações
        # em linhas de dois, os dois de uma linha terminando juntos
        mede = """(t) => { const g = document.querySelector('resolvia-panel').shadowRoot.querySelector('.config-page .cfg-pares'); if (!g) return null;
          const kids = [...g.children].flatMap(c => c.classList.contains('cfg-junto') ? [...c.children] : [c]).filter(c => c.getClientRects().length && !c.classList.contains('sr'));
          const cs = kids.map(c => ({r: c.getBoundingClientRect(), f: c.classList.contains('fechada')})), linhas = {};
          cs.forEach(c => (linhas[Math.round(c.r.top)] ||= []).push(c));
          const ls = Object.values(linhas), xs = new Set(cs.map(c => Math.round(c.r.left))).size;
          // no cartão de meia largura, nenhum botão passa da borda dele (o Criar backup, os Baixar)
          const fora = kids.flatMap(p => { const c = p.getBoundingClientRect();
            return [...p.querySelectorAll('.btn')].filter(b => b.getClientRects().length).map(b => b.getBoundingClientRect())
              .filter(r => r.left < c.left - 1 || r.right > c.right + 1).map(() => p.id || p.className); });
          // duas colunas, no máximo dois por linha, os dois abertos de uma linha terminando juntos e alguma linha com dois
          return [xs, ls.every(l => l.length <= 2), ls.every(l => l.length < 2 || l.some(c => c.f) || Math.abs(l[0].r.bottom - l[1].r.bottom) <= 1),
            ls.some(l => l.length === 2), fora]; }"""
        await a.locator(".more-row", has_text="Configurações").click(); await pg.wait_for_timeout(600)
        for aba, nome in (("dados", "Dados"), ("integracoes", "Integrações")):
            await a.locator(".more-tabs button", has_text=nome).click(); await pg.wait_for_timeout(1200)
            r = await pg.evaluate(mede, aba)
            check(r == [2, True, True, True, []], f"Configurações › {aba}: duas colunas, os dois de cada linha terminando juntos e os botões dentro do cartão ({r})")
            await pg.screenshot(path=f"{SP}/shots/rvdk-config-{aba}.png", full_page=True)
        await side.locator(".side-link", has_text="Mais").click(); await pg.wait_for_timeout(500)
        # the phone stays the same
        await pg.set_viewport_size({"width": 390, "height": 844}); await pg.wait_for_timeout(500)
        check(not await side.is_visible() and await a.locator("nav .tabs").is_visible(), "390 px: no sidebar, the bottom tabs")
        check((await a.locator("main").bounding_box())["x"] == 0, "390 px: the page uses the whole width")
        await a.locator(".tab", has_text="Agora").click(); await pg.wait_for_timeout(600)
        check(await a.locator(".home-top .hero").is_visible() and not await a.locator(".facts").is_visible() and not await a.locator(".top-acts").is_visible(), "390 px: the notebook page, without the summary beside it, no top actions")
        check(await a.locator(".head-row > .mic-top:not(.chat-top)").is_visible(), "390 px: Falar by the title, as before")
        bg = await a.locator(".panel").first.evaluate("e => getComputedStyle(e).backgroundColor")
        check(bg not in ("rgba(0, 0, 0, 0)", "transparent"), f"390 px: the cards, as before ({bg})")
        check(not errs, f"no page errors {errs}")
        await b.close()
try: asyncio.run(main())
finally:
    fake.kill(); app.kill()
print(f"{n_ok} checks passed" + (f", FAILED: {failed}" if failed else ""))
