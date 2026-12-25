# ResolvIA 2.45.0: Mais › Relatório. A row of the menu opens a page of the server, in the theme and
# the color of the app: a header (the icon and the name of the app, what the report is, when, which lists), the
# counts, a section per marked list with its open tasks (late first, in red) and what is on (points, repeat); the
# list can be changed there (one list; 2.46: never a hidden one); Voltar returns to the app.
# 2.45.1: Baixar PDF in place of Imprimir (the app Home Assistant on the phone doesn't print a page): the PDF downloads.
# 2.47.1: in a frame (as in Home Assistant), the download goes through the top page.
# 2.124.0 (o dono: "pq o relatório do inventaria trás e deixa o menu lateral…"; "Igual ao InventarIA"): a screen of the
# app (/relatorio), with the top of every screen (‹ Mais) and the side bar on the computer; the report is the part the
# server makes (relatorio?parte=1) in the <rel-corpo>; the list and Baixar PDF on top; Voltar returns to where it was.
# The page of the server stays (the frame check below).
# 2.159.0: the charts of the history first, the same as in Mais › Gráficos (an invented history, historico_lib.py): the
# line of the late ones, created × done per week, the age, who did them and the repeated ones; in the PDF too.
# 2.185.0 (o dono: «RELATORIOS DEIXAR TER ORDEM DOS CARTÕES EM TODOS OS APPS»): Ordem dos cartões at the end of the report, the
# sheet of Agora and of the Gráficos: dragging and Mostrar change the screen and the PDF, for everyone at home.
import os as _os
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
import asyncio, os, subprocess, time, shutil, re
from playwright.async_api import async_playwright
from historico_lib import semear
SP = _os.environ["E2E_TMP"]; REPO = RESOLVIA
HA_PORT = _os.environ.get("E2E_HA_PORT", "8123")
APP_PORT = _os.environ.get("E2E_APP_PORT", "8099")
URL = f"http://127.0.0.1:{APP_PORT}/"
LISTAS = URL + "?aba=listas"  # 2.48.0: the app opens on Sugestões; these checks start on Listas
DATA, SHARE = f"{SP}/rvrp-data", f"{SP}/rvrp-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
semear(DATA)
os.makedirs(f"{SP}/shots", exist_ok=True)
n_ok, failed = 0, []
def check(c, label):
    global n_ok
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: n_ok += 1
    else: failed.append(label)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT=HA_PORT, TZ="America/Sao_Paulo"), stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
time.sleep(0.6)
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ="America/Sao_Paulo", RESOLVIA_DEV="1", RESOLVIA_DEV_USER_ID="u-ana", HA_WS_URL=f"ws://127.0.0.1:{HA_PORT}/api/websocket", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT=APP_PORT), stdout=open(f"{SP}/rvrp_app.log", "w"), stderr=subprocess.STDOUT)
time.sleep(1.2)


PANEL = "document.querySelector('resolvia-panel')"
VIEW = f"{PANEL}._view().name"


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--lang=pt-BR"])
        for scheme in ("light", "dark"):
            ctx = await b.new_context(viewport={"width": 390, "height": 844}, color_scheme=scheme, locale="pt-BR", timezone_id="America/Sao_Paulo", device_scale_factor=2, accept_downloads=True)
            ctx.set_default_timeout(8000)
            pg = await ctx.new_page(); errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            await pg.goto(LISTAS); await pg.wait_for_timeout(1800)
            a = pg.locator("resolvia-panel")
            if scheme == "light":
                # the points on, so the report shows them
                await a.evaluate("(el) => el._saveAppPrefs({ points_on: true })"); await pg.wait_for_timeout(600)
            await a.locator("nav .tab", has_text="Mais").click(); await pg.wait_for_timeout(500)
            row = a.locator(".more-row", has_text="Relatório")
            check(await row.count() == 1 and "O que falta fazer, para imprimir ou salvar em PDF." in await row.inner_text(), f"{scheme}: the row in Mais")
            url0 = pg.url
            await row.click(); await pg.wait_for_timeout(300)
            # 2.124.0 (o dono: "pq o relatório do inventaria trás e deixa o menu lateral…"; "Igual ao InventarIA"): a screen
            # of the app, without leaving it nor loading the page again
            await pg.wait_for_selector("rel-corpo header.cab", timeout=8000)
            check(pg.url == url0 and await pg.evaluate(VIEW) == "relatorio", f"{scheme}: a screen of the app, the same page ({pg.url})")
            check(await a.locator(".brand-head .uplink", has_text="Mais").count() == 1 and await a.locator(".brand-head .head-row .eyebrow").count() == 1, f"{scheme}: the top of every screen, with ‹ Mais")
            head = await pg.locator("rel-corpo header.cab").inner_text()
            check("ResolvIA" in head.replace("\n", "") and "Relatório" in head and "O que falta fazer" in head and re.search(r"\d\d/\d\d/\d{4} às \d\d:\d\d", head), f"{scheme}: the header ({head!r})")
            check(await pg.locator("rel-corpo header.cab svg.ic").count() == 1, f"{scheme}: the icon of the app")
            tiles = [t.replace("\n", " ") for t in await pg.locator("rel-corpo .resumo div").all_inner_texts()]
            check(tiles and tiles[0].startswith("Pendentes"), f"{scheme}: the counts ({tiles})")
            # 2.149.0 (o dono: "no relatório do resolvia criar opção para mostrar itens, desmarcado por padrão"): de início,
            # sem a parte de cada lista; o PDF igual; ligado, as listas, e o aparelho lembra
            # 2.177.1 (o dono: "cade opção de retrair? só dos filtros no caso dos relatórios"; "e o baixar pdf deve estar fora do
            # retrair"): the choices in Filtros, folded the first time on the phone with what is on; Baixar PDF stays in sight
            fl = a.locator(".rep-tools .filters-label")
            check(await fl.get_attribute("aria-expanded") == "false" and " ".join((await fl.inner_text()).split()) == "Filtros · Todas as listas marcadas"
                  and not await a.locator(".rep-tools .rep-sw").is_visible() and await a.locator(".rep-tools a.btn").is_visible(), f"{scheme}: Filtros folded, Baixar PDF in sight ({await fl.inner_text()!r})")
            await pg.screenshot(path=f"{SP}/shots/rvrp-{scheme}-fechado.png")
            await fl.click(); await pg.wait_for_timeout(300)
            check(await fl.get_attribute("aria-expanded") == "true" and await pg.evaluate("localStorage.getItem('resolvia-relatorio-filtros-fechado')") == "false", f"{scheme}: open, and the device keeps it")
            sw = a.locator(".rep-tools .rep-sw input[role=switch]")
            check(await sw.count() == 1 and not await sw.is_checked() and "Mostrar itens" in await a.locator(".rep-tools .rep-sw").inner_text(), f"{scheme}: Mostrar itens, off at first")
            check(await pg.locator("rel-corpo main > section").count() == 0 and await pg.locator("rel-corpo .graficos").count() == 1, f"{scheme}: off, the counts and the charts without the lists")
            check("itens=0" in (await a.locator(".rep-tools a.btn").get_attribute("href")), f"{scheme}: off, the PDF without the items")
            await a.locator(".rep-tools .rep-sw").click(); await pg.wait_for_timeout(1200)
            check(await sw.is_checked() and "itens=1" in (await a.locator(".rep-tools a.btn").get_attribute("href")), f"{scheme}: on, the PDF with the items")
            check(await pg.evaluate("localStorage.getItem('resolvia.relatorioItens')") == "true", f"{scheme}: the device keeps it")
            secs = [s.strip() for s in await pg.locator("rel-corpo main > section h2 span").all_inner_texts()]
            check(len(secs) >= 2, f"{scheme}: a section per marked list ({secs})")
            card = await pg.evaluate("getComputedStyle(document.querySelector('resolvia-panel').renderRoot.querySelector('rel-corpo').shadowRoot.querySelector('.cab')).backgroundColor")
            lum = sum(int(x) for x in re.findall(r"\d+", card)[:3])
            check(lum < 200 if scheme == "dark" else lum > 600, f"{scheme}: the theme of the app ({card})")
            bx = [await a.locator(sel).bounding_box() for sel in (".rep-fil .chip-row", ".rep-tools .rep-sw", ".rep-tools a.btn")]
            # 2.182.1 (o dono, com o print da caixa fechada: "deveria aparecer todas na tela, conforme padrão"): um botão por lista
            pk = await a.locator(".rep-fil .pick").evaluate_all("(x) => x.map((b) => { const r = b.getBoundingClientRect(); return [Math.round(r.height), Math.round(r.width), Math.round(r.left), b.scrollWidth <= b.clientWidth, !!b.querySelector('.dot, .i')]; })")
            fim = await a.evaluate("(el) => { const g = el.renderRoot.querySelector('.rep-fil .chip-row').getBoundingClientRect(), l = {}; el.renderRoot.querySelectorAll('.rep-fil .pick').forEach((b) => { const r = b.getBoundingClientRect(); l[Math.round(r.top)] = Math.round(g.right - r.right); }); return Object.values(l); }")
            check(all(x[0] == pk[0][0] and x[3] and x[4] for x in pk) and pk[0][0] >= 44 and all(abs(f) <= 1 for f in fim), f"{scheme}: the lists in buttons of one height, whole names, each line up to the edge ({pk} {fim})")
            card = await a.locator(".rep-tools > .panel").bounding_box()
            check(abs(bx[0]["width"] - bx[1]["width"]) < 1.5 and all(abs(x["height"] - 50) < 1.5 for x in bx[1:]) and bx[1]["y"] > bx[0]["y"] + bx[0]["height"]
                  and abs(bx[2]["y"] - card["y"] - card["height"] - 18) < 1.5 and abs(bx[2]["width"] - card["width"]) < 1.5, f"{scheme}: on the phone, the list and Mostrar itens one under the other in the card; Baixar PDF 18 px below it, as wide ({bx} {card})")
            check((await a.locator(".rep-tools a.btn").inner_text()).strip() == "Baixar PDF", f"{scheme}: Baixar PDF above the report")
            async with pg.expect_download(timeout=30000) as dl:  # um download: o arquivo é feito no servidor e pode passar dos 8 s
                await a.locator(".rep-tools a.btn").click()
            d = await dl.value
            path = await d.path()
            head = open(path, "rb").read(8)
            check(d.suggested_filename.startswith("pendencias-") and d.suggested_filename.endswith(".pdf") and head.startswith(b"%PDF-"), f"{scheme}: the PDF downloads ({d.suggested_filename}, {head})")
            # 2.47: the charts of Mais › Gráficos and, at the end, the mark of CorrerIA Code (as in Mais › Sobre)
            titles = [t.strip() for t in await pg.locator("rel-corpo .graficos .g h3").all_inner_texts()]
            check(titles == ["Atrasados ao longo do tempo", "Criados × concluídos por semana", "Idade dos itens pendentes", "Por lista", "Por prazo", "Concluídos por pessoa", "Quem faz"][:len(titles)] and len(titles) >= 6, f"{scheme}: the trend first, then by list and by deadline, as in Gráficos ({titles})")
            sinal = pg.locator("rel-corpo .graficos .sinal").first
            check((await sinal.inner_text()).strip() == "Diminuindo: 1 hoje, 2 há 7 dias" and "bom" in await sinal.get_attribute("class"), f"{scheme}: the late ones going down, in green ({await sinal.inner_text()!r})")
            check(await pg.locator("rel-corpo .graficos .linha polyline").count() == 1 and await pg.locator("rel-corpo .graficos .cols .col").count() >= 5, f"{scheme}: the line and the columns")
            quem = [t.strip() for t in await pg.locator("rel-corpo .graficos .g", has_text="Concluídos por pessoa").locator(".nm b").all_inner_texts()]
            check(quem == ["Ana", "Beto", "Carla"], f"{scheme}: who did them ({quem})")
            await pg.locator("rel-corpo .graficos .g").first.screenshot(path=f"{SP}/shots/rvrp-atrasadas-{scheme}.png")
            lista = pg.locator("rel-corpo .graficos .g", has_text="Por lista")
            bars = await lista.locator(".gl .bar i").evaluate_all("(l) => l.map(i => getComputedStyle(i).backgroundColor)")
            check(len(bars) >= 2 and len(set(bars)) == len(bars), f"{scheme}: each list in its color ({bars})")
            names = [t.strip() for t in await lista.locator(".gl .nm b").all_inner_texts()]
            check("Shopping list" in names and not any(n.startswith("Notas e Rotinas") for n in names), f"{scheme}: the names of the app ({names})")
            # 2.162.0: Por prazo with its signal, as in Gráficos
            ps = pg.locator("rel-corpo .graficos .g", has_text="Por prazo").locator(".sinal")
            pst = (await ps.inner_text()).strip() if await ps.count() else ""
            check(pst.endswith("dos que têm prazo") and "ruim" in (await ps.get_attribute("class") or ""), f"{scheme}: Por prazo says the late ones, in red ({pst!r})")
            box = await pg.locator("rel-corpo .graficos").bounding_box()
            check(box["width"] <= 360, f"{scheme}: the charts one under the other on the phone ({box['width']:.0f} px)")
            marca = pg.locator("rel-corpo footer.marca")
            check(await marca.count() == 1 and " ".join((await marca.inner_text()).split()) == "CorrerIA Code DESENVOLVIMENTO DE SOFTWARES", f"{scheme}: at the end, CorrerIA Code ({await marca.inner_text()!r})")
            ia = await pg.locator("rel-corpo .marca .nome i").evaluate("(i) => { const r = i.getRootNode(); return [getComputedStyle(i).color, getComputedStyle(r.querySelector('.cab .wm b')).color, getComputedStyle(r.querySelector('.raio')).transform, r.querySelector('main').lastElementChild.className]; }")
            check(ia[0] == ia[1] and ia[2] != "none", f"{scheme}: the IA in the color of the app, the lightning tilted ({ia})")
            check(ia[3] == "marca", f"{scheme}: the mark is the last thing ({ia[3]})")
            app_line = " ".join((await pg.locator("rel-corpo .cab .app").inner_text()).split())
            check(app_line == "ResolvIA · listas de tarefas", f"{scheme}: the app and what it is, no name of the house ({app_line!r})")
            over = await pg.evaluate("document.documentElement.scrollWidth > innerWidth")
            check(not over, f"{scheme}: nothing past the edge at 390 px")
            await pg.screenshot(path=f"{SP}/shots/rvrp-{scheme}.png", full_page=True)
            # one list: the screen asks for it again
            opts = [x.strip() for x in await a.locator(".rep-fil .pick").all_inner_texts()]
            check(opts[0] == "Todas" and len(opts) >= 3 and await a.locator(".rep-tools select").count() == 0, f"{scheme}: Todas and every list on the screen ({opts})")
            await a.locator(".rep-fil .pick").nth(1).click(); await pg.wait_for_timeout(1200)
            on = [x.strip() for x in await a.locator('.rep-fil .pick.on[aria-checked="true"]').all_inner_texts()]
            check(on == [opts[1]], f"{scheme}: only the one chosen is marked ({on})")
            one = await pg.locator("rel-corpo main > section").count()
            check(one == 1 and "na lista" in await pg.locator("rel-corpo header.cab").inner_text(), f"{scheme}: one list ({one})")
            href = await a.locator(".rep-tools a.btn").get_attribute("href")
            check("/relatorio.pdf?" in href and "lista=todo." in href and "cor=%23" in href, f"{scheme}: the PDF of that list, in the color of the app ({href})")
            # Voltar: back to the menu Mais, where the report was opened
            await pg.go_back(); await pg.wait_for_timeout(700)
            titulo = await pg.evaluate("(() => { const p = document.querySelector('resolvia-panel'); const h = p && p.renderRoot.querySelector('h1'); return h ? h.textContent.trim() : ''; })()")
            check(pg.url == url0 and titulo == "Mais", f"{scheme}: Voltar goes back to the menu Mais ({titulo!r})")
            check(not errs, f"{scheme}: no page errors {errs}")
            await ctx.close()
        # 2.124.0: on the computer, the report keeps the side bar (Relatório marked) and Voltar goes back to where it was
        ctx = await b.new_context(viewport={"width": 1280, "height": 900}, locale="pt-BR", timezone_id="America/Sao_Paulo")
        ctx.set_default_timeout(8000)
        pg = await ctx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(1800)
        a = pg.locator("resolvia-panel")
        await a.locator(".side .side-link", has_text="Relatório").click()
        await pg.wait_for_selector("rel-corpo header.cab", timeout=8000)
        cur = await a.locator('.side .side-link[aria-current="page"]').inner_text()
        check(await a.locator(".side").is_visible() and cur.strip() == "Relatório", f"computer: the side bar stays, with Relatório marked ({cur!r})")
        check(await a.locator(".more-menu").count() == 0 and await pg.locator("rel-corpo .graficos").count() == 1, "computer: the report on the screen")
        bx = [await a.locator(sel).bounding_box() for sel in (".rep-fil .chip-row", ".rep-tools .rep-sw", ".rep-tools a.btn")]
        card = await a.locator(".rep-tools > .panel").bounding_box()
        check(abs(bx[0]["width"] - bx[1]["width"]) < 1.5 and abs(bx[1]["y"] - bx[0]["y"] - bx[0]["height"] - 18) < 1.5 and bx[0]["width"] > 280, f"computer: the lists and, 18 px below, Mostrar itens, the width of the card ({bx})")
        check(abs(bx[2]["width"] - 280) < 1.5 and abs(bx[2]["x"] + bx[2]["width"] - card["x"] - card["width"]) < 1.5 and abs(bx[2]["y"] - card["y"] - card["height"] - 18) < 1.5, f"computer: Baixar PDF below the card, on the right, 280 px ({bx[2]} {card})")
        # the focus: a click on Baixar PDF leaves no outline; the Tab draws it
        await pg.locator("rel-corpo header.cab").click(); await a.evaluate("(el) => el.renderRoot.querySelector('.rep-tools a.btn').focus()"); await pg.wait_for_timeout(300)
        foco = await pg.evaluate("(() => { let x = document.activeElement; while (x && x.shadowRoot && x.shadowRoot.activeElement) x = x.shadowRoot.activeElement; return [x && x.tagName, x && getComputedStyle(x).outlineStyle, document.querySelector('resolvia-panel').getAttribute('data-foco')]; })()")
        check(foco[1] == "none" and foco[2] == "ponteiro", f"computer: after a click, no outline ({foco})")
        await pg.keyboard.press("Shift+Tab"); await pg.wait_for_timeout(300)  # 2.149.0: o Mostrar itens, o contorno na chave
        foco = await pg.evaluate("(() => { let x = document.activeElement; while (x && x.shadowRoot && x.shadowRoot.activeElement) x = x.shadowRoot.activeElement; const t = x.nextElementSibling; return [x.tagName, x.getAttribute('aria-label'), t && getComputedStyle(t).outlineStyle]; })()")
        check(foco == ["INPUT", "Mostrar itens", "solid"], f"computer: the Tab stops on Mostrar itens, with the outline ({foco})")
        await pg.keyboard.press("Shift+Tab"); await pg.keyboard.press("Shift+Tab"); await pg.wait_for_timeout(500)  # as listas (uma parada só do Tab) e o de antes delas (2.139.1: sem o ‹ Mais no computador)
        foco = await pg.evaluate("(() => { let x = document.activeElement; while (x && x.shadowRoot && x.shadowRoot.activeElement) x = x.shadowRoot.activeElement; const s = getComputedStyle(x); return [s.outlineStyle, s.outlineWidth, document.querySelector('resolvia-panel').getAttribute('data-foco'), x.tagName + '.' + x.className]; })()")
        check(foco[:3] == ["solid", "2px", "teclado"] and "uplink" not in foco[3], f"computer: with the Tab, the outline ({foco})")
        await pg.screenshot(path=f"{SP}/shots/rvrp-computador.png")
        await pg.go_back(); await pg.wait_for_timeout(700)
        check(await pg.evaluate(VIEW) == "home", f"computer: Voltar goes back to Agora ({await pg.evaluate(VIEW)})")
        check(not errs, f"computer: no page errors {errs}")
        await ctx.close()

        # 2.185.0: Ordem dos cartões
        ctx = await b.new_context(viewport={"width": 390, "height": 844}, locale="pt-BR", timezone_id="America/Sao_Paulo", device_scale_factor=2, accept_downloads=True)
        ctx.set_default_timeout(8000)
        pg = await ctx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(1500)
        a = pg.locator("resolvia-panel")
        # what the report shows, in order: the counts, the charts, the lists
        ORDEM = """(el) => { const so = (e) => [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim();
          return [...el.renderRoot.querySelector('rel-corpo').shadowRoot.querySelectorAll('.resumo, .graficos .g h3, main > section h2, .vazio')]
            .map((x) => (x.matches('.resumo') ? 'Resumo' : so(x.matches('h2') ? x.firstElementChild : x))); }"""
        async def abre():
            await a.evaluate("(el) => el._go('/relatorio')"); await pg.wait_for_selector("rel-corpo header.cab", timeout=8000); await pg.wait_for_timeout(500)
        ver = lambda: a.evaluate(ORDEM)
        await a.evaluate("(el) => el._setRepItens(false)"); await abre()
        sempre = await ver()
        check(sempre[0] == "Resumo" and sempre.index("Por lista") > 1, f"the order of always ({sempre})")
        fim = await a.evaluate("(el) => { const p = el.renderRoot.querySelector('.page'), l = p.lastElementChild, c = p.querySelector('rel-corpo').getBoundingClientRect(), r = l.getBoundingClientRect(); return [l.className, Math.round(r.top - c.bottom), Math.round(r.height)]; }")
        check("now-order" in fim[0] and fim[1] == 18 and fim[2] >= 50, f"Ordem dos cartões, the last thing of the screen, 18 px below the mark ({fim})")
        await a.locator(".page .now-order").click(); await pg.wait_for_timeout(700)
        box = a.locator(".sheet")
        nomes = lambda: box.locator(".nc-row .label").evaluate_all("(xs) => xs.map((x) => x.textContent.trim())")
        check("A ordem do Relatório e do PDF e quais cartões aparecem, para todos da casa." in await box.inner_text() and (await nomes())[0] == "Resumo" and "Shopping list" not in await nomes()
              and await box.locator(".now-reset:disabled").count() == 1, f"the sheet: the line, the cards of the report, no list with Mostrar itens off ({await nomes()})")
        async def pega(de):
            await box.locator(f".nc-row[data-card='{de}']").evaluate("(r) => r.scrollIntoView({ block: 'center' })"); await pg.wait_for_timeout(250)
            g = await box.locator(f".nc-row[data-card='{de}'] .grip").bounding_box()
            await pg.mouse.move(g["x"] + g["width"] / 2, g["y"] + g["height"] / 2); await pg.mouse.down()
            return g["x"] + g["width"] / 2
        async def arrasta(de, para):  # in one go: held under the title, the window scrolls by itself until the place shows up
            x, cab, y = await pega(de), await box.locator(".sheet-head").bounding_box(), 0
            topo = cab["y"] + cab["height"] + 6
            for _ in range(100):
                alvo = 4 + await box.locator(f".nc-row[data-card='{para}']").evaluate("(r) => { const s = r.closest('.sheet'); return s.getBoundingClientRect().top + r.offsetTop - s.scrollTop; }")
                if alvo >= topo and abs(alvo - y) < 1: break
                y = max(alvo, topo); await pg.mouse.move(x, y, steps=4); await pg.wait_for_timeout(60)
            await pg.mouse.up(); await pg.wait_for_timeout(900)
        await arrasta("listas", "resumo")
        await box.locator("input[aria-label='Mostrar Idade dos itens pendentes']").uncheck(); await pg.wait_for_timeout(900)
        check((await nomes())[:2] == ["Por lista", "Resumo"] and await box.locator(".nc-row.off[data-card=idades]").count() == 1 and await box.locator(".now-reset:enabled").count() == 1, f"dragged to the top, and one hidden ({(await nomes())[:3]})")
        await pg.screenshot(path=f"{SP}/shots/rvrp-ordem-390.png")
        agora = await ver()
        check(agora[:2] == ["Por lista", "Resumo"] and "Idade dos itens pendentes" not in agora and len(agora) == len(sempre) - 1, f"the report behind already follows ({agora})")
        await box.locator(".icon-btn[aria-label='Fechar']").click(); await pg.wait_for_timeout(500)
        # with the items: one row per marked list; Shopping list above everything
        await a.evaluate("(el) => el._setRepItens(true)"); await pg.wait_for_timeout(1200)
        await a.locator(".page .now-order").click(); await pg.wait_for_timeout(700)
        ns = await nomes(); lista = await a.evaluate("(el) => el._L.find((l) => l.name === 'Shopping list').id")
        check("Shopping list" in ns and "Casa" in ns and min(ns.index("Shopping list"), ns.index("Casa")) > ns.index("Quem faz"), f"with Mostrar itens, a row per marked list, after the charts ({ns})")
        await arrasta(lista, "listas")
        await box.locator(".icon-btn[aria-label='Fechar']").click(); await pg.wait_for_timeout(500)
        com = await ver()
        check(com[:3] == ["Shopping list", "Por lista", "Resumo"] and "Casa" in com[3:], f"the list on top of the report ({com[:4]})")
        await pg.screenshot(path=f"{SP}/shots/rvrp-ordem-tela-390.png", full_page=True)
        async with pg.expect_download(timeout=30000) as dl:
            await a.locator(".rep-tools a.btn").click()
        pdf = open(await (await dl.value).path(), "rb").read()
        onde = [pdf.find(b"(%s) Tj" % x) for x in (b"Shopping list", b"Por lista", b"Pendentes", b"Por prazo")]
        check(all(i > 0 for i in onde) and onde == sorted(onde) and b"(Idade dos itens pendentes) Tj" not in pdf, f"the PDF in the same order, without the hidden one ({onde})")
        # another device, opened before: the change of this one gets there by itself
        pg2 = await ctx.new_page(); await pg2.goto(URL); await pg2.wait_for_timeout(1500)
        b2 = pg2.locator("resolvia-panel")
        await b2.evaluate("(el) => el._go('/relatorio')"); await pg2.wait_for_selector("rel-corpo header.cab", timeout=8000); await pg2.wait_for_timeout(500)
        check((await b2.evaluate(ORDEM))[:3] == com[:3], "another device: the same order, kept in the server")
        await pg2.close()
        # everything hidden: the phrase in their place, Baixar PDF off, and the button stays
        await a.evaluate("(el) => el._saveRep({ relatorio_ocultos: el._repCards().ordem })"); await pg.wait_for_timeout(1200)
        check(await ver() == ["Todos os cartões estão escondidos. Mostre algum em Ordem dos cartões."] and await a.locator(".rep-tools button.btn[disabled]", has_text="Baixar PDF").count() == 1
              and await a.locator(".page .now-order").is_visible(), f"everything hidden ({await ver()})")
        await pg.screenshot(path=f"{SP}/shots/rvrp-ordem-nada-390.png")
        await a.evaluate("(el) => el._saveRep({ relatorio_ocultos: null })"); await pg.wait_for_timeout(600)
        await a.locator(".page .now-order").click(); await pg.wait_for_timeout(700)
        # held over the button of the foot: the window goes to its end, and dropping there is the last place, not a touch on the button
        await pega("resumo"); pe, antes = await box.locator(".now-reset").bounding_box(), -1
        await pg.mouse.move(pe["x"] + pe["width"] / 2, pe["y"] + pe["height"] / 2, steps=10)
        while (rolou := await box.evaluate("(s) => s.scrollTop")) != antes:
            antes = rolou; await pg.wait_for_timeout(200)
        await pg.mouse.up(); await pg.wait_for_timeout(900)
        ns = await nomes()
        check(rolou > 100 and ns[:2] == ["Shopping list", "Por lista"] and ns[-1] == "Resumo" and await box.locator(".now-reset:enabled").count() == 1, f"dropped over the foot: the last one ({rolou}, {ns})")
        check(await box.evaluate("(s) => s.scrollTop <= s.scrollHeight - s.clientHeight + 1") and await box.evaluate("(s) => { const u = [...s.querySelectorAll('.nc-row')].at(-1).getBoundingClientRect(), p = s.querySelector('.sheet-actions').getBoundingClientRect(); return u.bottom <= p.top; }"), "and in sight, above the button")
        await box.locator(".now-reset").click(); await pg.wait_for_timeout(1000)
        await box.locator(".icon-btn[aria-label='Fechar']").click(); await pg.wait_for_timeout(500)
        await a.evaluate("(el) => el._setRepItens(false)"); await pg.wait_for_timeout(1000)
        check(await ver() == sempre and await a.evaluate("(el) => !('relatorio_ordem' in el._prefs.app) && !('relatorio_ocultos' in el._prefs.app)"), f"Voltar à ordem de sempre: as it was, nothing kept ({await ver()})")
        for w in (320, 1280):
            await pg.set_viewport_size({"width": w, "height": 568 if w < 1000 else 800}); await a.locator(".page .now-order").click(); await pg.wait_for_timeout(700)
            over = await a.evaluate("(el) => { const s = el.renderRoot.querySelector('.sheet'); return [document.documentElement.scrollWidth <= innerWidth, s.scrollWidth <= s.clientWidth + 1, [...s.querySelectorAll('.nc-row .label')].every((x) => x.scrollWidth <= x.clientWidth + 1)]; }")
            check(all(over), f"{w} px: the sheet fits, the names whole ({over})")
            await pg.screenshot(path=f"{SP}/shots/rvrp-ordem-{w}.png")
            await box.locator(".icon-btn[aria-label='Fechar']").click(); await pg.wait_for_timeout(500)
        check(not errs, f"Ordem dos cartões: no page errors {errs}")
        await ctx.close()
        ctx = await b.new_context(viewport={"width": 390, "height": 844}, locale="pt-BR", timezone_id="America/Sao_Paulo", accept_downloads=True)
        ctx.set_default_timeout(8000)
        pg = await ctx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(LISTAS); await pg.wait_for_timeout(800)
        await pg.evaluate("""() => { document.body.innerHTML = '<iframe id="ha" src="relatorio?tema=claro" style="width:390px;height:800px;border:0"></iframe>';
          document.addEventListener('click', (e) => { if (e.target.download) window.__top = [e.target.href, e.target.download, e.target.target]; }, true); }""")
        await pg.wait_for_timeout(1200)
        fr = pg.frame_locator("#ha")
        async with pg.expect_download(timeout=30000) as dl:  # um download: o arquivo é feito no servidor e pode passar dos 8 s
            await fr.locator(".barra a.pdf").click()
        d = await dl.value
        top = await pg.evaluate("window.__top")
        check(top and "/relatorio.pdf?" in top[0] and top[1].startswith("pendencias-") and top[2] == "_blank", f"in a frame: the link goes to the top page ({top})")
        check(d.suggested_filename.startswith("pendencias-") and open(await d.path(), "rb").read(5) == b"%PDF-", f"in a frame: the PDF downloads ({d.suggested_filename})")
        check((await fr.locator(".barra a.pdf").inner_text()).strip() == "Baixando…", "it says it is downloading")
        check(await pg.locator("a[download]").count() == 0, "the link of the top page goes away")
        check(not errs, f"in a frame: no page errors {errs}")
        await ctx.close()
        await b.close()

try: asyncio.run(main())
finally:
    app.kill(); fake.kill()
print(f"{n_ok} checks passed" if not failed else f"{len(failed)} FAILED, {n_ok} passed")
