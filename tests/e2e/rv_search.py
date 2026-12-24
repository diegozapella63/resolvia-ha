# ResolvIA Buscar: results across lists with the count and highlight, accents, notes, Incluir concluídos, nothing found, clearing, opening and completing an item from a result, Incluir › De quem é (2.68.0), Back.
import os as _os
CRONOLOGIA = _os.environ.get("E2E_CRONOLOGIA", "")
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
GERENCIA = _os.environ.get("E2E_GERENCIA", "")
INVENTARIA = _os.environ.get("E2E_INVENTARIA", "")
import asyncio, subprocess, os, json, time, shutil
from playwright.async_api import async_playwright
SP = _os.environ["E2E_TMP"]
REPO = RESOLVIA
HA_PORT = _os.environ.get("E2E_HA_PORT", "8123")
APP_PORT = _os.environ.get("E2E_APP_PORT", "8099")
TZ = "America/Sao_Paulo"
DATA, SHARE = f"{SP}/rvs-data", f"{SP}/rvs-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT=HA_PORT, TZ=TZ), stdout=open(f"{SP}/rvs_fake.log", "w"), stderr=subprocess.STDOUT)
time.sleep(0.6)
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ=TZ, RESOLVIA_DEV="1", RESOLVIA_DEV_USER_NAME="Beto Teste", HA_WS_URL=f"ws://127.0.0.1:{HA_PORT}/api/websocket", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT=APP_PORT), stdout=open(f"{SP}/rvs_app.log", "w"), stderr=subprocess.STDOUT)
time.sleep(1.0)
URL = f"http://127.0.0.1:{APP_PORT}/"
LISTAS = URL + "?aba=listas"  # 2.48.0: the app opens on Sugestões; these checks start on Listas
CASA, SHOP = "todo.casa", "todo.notas_e_rotinas_do_alexa_shopping_list"
passed, failed = 0, []
def check(c, label):
    global passed
    label = label.replace("\n", " ")
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: passed += 1
    else: failed.append(label)
WS = """(m) => new Promise((res) => { const ws = new WebSocket(location.origin.replace('http', 'ws') + '/ws'); ws.onopen = () => ws.send(JSON.stringify({ id: 1, ...m })); ws.onmessage = (e) => { const r = JSON.parse(e.data); if (r.id !== 1 || r.type !== 'result') return; ws.close(); res(r.success ? r.result : { __error: r.error }); }; })"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width": 412, "height": 892}, device_scale_factor=2, color_scheme="light", has_touch=True, is_mobile=True, timezone_id=TZ)
        ctx.set_default_timeout(8000)
        # 2.173.0: na primeira vez, no celular, os Filtros e o Agrupar por começam fechados: aqui, abertos
        await ctx.add_init_script("try{for(const k of ['incluir','agrupar','lista-agrupar','listas-agrupar'])if(localStorage.getItem(`resolvia-${k}-fechado`)===null)localStorage.setItem(`resolvia-${k}-fechado`,'false')}catch(e){}")
        pg = await ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        ws = lambda m: pg.evaluate(WS, m)
        async def item(eid, summary):
            return next((i for i in (await ws({"type": "todo/item/list", "entity_id": eid}))["items"] if i["summary"] == summary), None)
        box = pg.locator("input[data-q='buscar']")
        sub = lambda: pg.locator(".page .page-sub").inner_text()
        groups = lambda: pg.locator(".page .panel.search-list .grp-h b").all_text_contents()  # 2.95.0: o nome do grupo
        hits = lambda: pg.locator(".page .panel.items .item .it-text").all_inner_texts()
        async def search(q):
            await box.fill(q); await pg.wait_for_timeout(250)

        await pg.goto(URL); await pg.wait_for_timeout(1300)
        await pg.locator(".tab", has_text="Tarefas").click(); await pg.wait_for_timeout(400)
        # 2.108.2 e 2.110.0: sem a linha «Em 4 listas» embaixo do título (a .status só sem conexão)
        check(await pg.locator(".page-title").inner_text() == "Tarefas" and await pg.locator(".brand-head .status").count() == 0, "Buscar: no status line under the title")
        check(await sub() == "9 pendentes" and await pg.locator(".page .panel.items").count() == 4, f"empty: everything pending, by list, like the InventarIA (2.51.0) ({await sub()})")

        # one word, two lists; highlighted; the list names as headings
        await search("luz")
        check(await sub() == "2 resultados", f"two results ({await sub()})")
        g = await groups()
        check(sorted(g) == sorted(["Casa", "Problem List · Análise dos Dispositivos"]), f"grouped by list, with the device ({g})")
        marks = await pg.locator(".page .panel.items mark").all_inner_texts()
        check(sorted(marks) == ["Luz", "luz"], f"the word highlighted, as written ({marks})")
        await pg.screenshot(path=f"{SP}/shots/rvs-luz.png")
        # accents and case do not matter; the highlight keeps them
        await search("CAFE")
        check(await hits() == ["Café"] and await pg.locator(".page mark").inner_text() == "Café", "'CAFE' finds 'Café'")
        # the notes count too
        await search("yesterday")
        check(await hits() == ["Luz do Banheiro: unavailable"], "a word of the notes finds the item")
        check(await pg.locator(".page .it-desc mark").inner_text() == "yesterday", "highlighted in the notes")
        # 2.175.0: the words in any order, each one marked
        await search("luz conta")
        marks = await pg.locator(".page mark").all_inner_texts()
        check(await hits() == ["Pagar conta de luz"] and marks == ["conta", "luz"], f"the words in any order, each one marked ({await hits()}, {marks})")
        # a link inside an item is searched by its text
        await search("home-assistant.io")
        check(len(await hits()) == 1 and "Ver sobre" in (await hits())[0], "the text of a link is searched too")
        # done items only when asked
        await search("arroz")
        txt = await pg.locator(".page").inner_text()
        check("Nada com esse nome. Tente outra palavra." in txt, "a done item is not found by default")
        inc = pg.locator(".filters .pick", has_text="Concluídos")
        await inc.click(); await pg.wait_for_timeout(250)
        check("on" in await inc.get_attribute("class") and await hits() == ["Arroz"] and await pg.locator(".page .item.done").count() == 1, "Incluir concluídos: found, shown as done")
        await search("a")
        rows = await pg.locator(".page .panel.items", has_text="Shopping list").locator(".item").evaluate_all("(els) => els.map((e) => e.classList.contains('done'))")
        check(rows and rows[-1] is True and not any(rows[:-1]), f"in each list the pending ones first ({rows})")
        await inc.click(); await pg.wait_for_timeout(250)
        # nothing found; the × clears
        await search("xyzzy")
        check("Nada com esse nome. Tente outra palavra." in await pg.locator(".page").inner_text(), "nothing found")
        await pg.screenshot(path=f"{SP}/shots/rvs-nada.png")
        await pg.locator(".busca-nada .btn", has_text="Limpar").click(); await pg.wait_for_timeout(250)
        check(await box.input_value() == "" and await sub() == "9 pendentes", "Limpar clears the search: everything pending again")

        # open an item from a result and edit it
        await search("filtro")
        await pg.locator(".page .item", has_text="Trocar filtro do ar").locator(".it-body").click(); await pg.wait_for_timeout(350)
        check(await pg.locator(".sheet h3").inner_text() == "Editar item" and await pg.locator(".sheet textarea").first.input_value() == "Trocar filtro do ar", "a result opens the item")
        await pg.locator(".sheet textarea").first.fill("Trocar filtro do ar-condicionado")
        await pg.locator(".sheet .btn.primary").click(); await pg.wait_for_timeout(700)
        check(await item(CASA, "Trocar filtro do ar-condicionado"), "edited in Home Assistant")
        check(await hits() == ["Trocar filtro do ar-condicionado"] and await box.input_value() == "filtro", "the result follows, the search stays")
        # complete from a result
        await pg.locator(".page .item", has_text="Trocar filtro").locator(".check").click(); await pg.wait_for_timeout(500)
        check((await item(CASA, "Trocar filtro do ar-condicionado"))["status"] == "completed", "completed from the result")
        check((await pg.locator(".toast span").inner_text()).startswith("Concluído: Trocar filtro"), "with the toast")
        await pg.wait_for_timeout(1500)
        check("Nada com esse nome. Tente outra palavra." in await pg.locator(".page").inner_text(), "done: it leaves the results (Incluir concluídos is off)")
        # an item changed elsewhere shows up in the results live
        await search("pilhas")
        await ws({"type": "call_service", "domain": "todo", "service": "add_item", "service_data": {"item": "Comprar pilhas"}, "target": {"entity_id": SHOP}})
        await pg.wait_for_timeout(600)
        check(await hits() == ["Comprar pilhas"] and await groups() == ["Shopping list · Notas e Rotinas do Alexa"], "an item added elsewhere appears in the results")
        await pg.screenshot(path=f"{SP}/shots/rvs-live.png")
        # 2.68.0: Incluir › De quem é, only when a list has a person (Personalizar › De quem é): Todos, or a person, whose
        # lists show with the ones of everyone; the choice stays on the device
        await search("")
        check(await pg.locator(".who-filter").count() == 0, "no list with a person: no De quem é")
        for eid, quem in ((CASA, "Ana"), (SHOP, "Beto")):
            await ws({"type": "resolvia/prefs/set_list", "entity_id": eid, "prefs": {"owner": quem}})
        await pg.goto(URL); await pg.wait_for_timeout(1300)
        await pg.locator(".tab", has_text="Tarefas").click(); await pg.wait_for_timeout(400)
        # 2.79.0: De quem é is an option (Opções › Exibição, off until turned on): off, no filter, even with a list of a person
        check(await pg.locator(".who-filter").count() == 0, "2.79.0: De quem é off in Opções: no De quem é in Buscar, even with a list of a person")
        await ws({"type": "resolvia/prefs/set_app", "prefs": {"owners_on": True}})
        await pg.goto(URL); await pg.wait_for_timeout(1300)
        await pg.locator(".tab", has_text="Tarefas").click(); await pg.wait_for_timeout(400)
        who = pg.locator(".who-filter .pick")
        check([t.strip() for t in await who.all_inner_texts()] == ["Todos", "Ana", "Beto"] and (await pg.locator(".who-filter .pick.on").inner_text()).strip() == "Beto"
              and await pg.locator("#incluir-quem svg.lbl-ic").count() == 1, f"De quem é: Todos and each person, with its icon; 2.69.0: never chosen, it starts on who uses the app ({await who.all_inner_texts()})")
        # 2.165.10 (o dono, com o print do De quem é numa tela larga: "tinha espaço pro [outro] do lado e do nada jogou em linha
        # debaixo"): no celular, dois por linha e o ímpar do fim na linha toda; na tela larga, todos numa linha, do mesmo tamanho
        lado = lambda loc: loc.evaluate_all("(bs) => bs.map((b) => { const r = b.getBoundingClientRect(); return [Math.round(r.top), Math.round(r.width)]; })")
        r = await lado(who)
        check(len(r) == 3 and r[0][0] == r[1][0] and r[2][0] > r[0][0] and abs(r[0][1] - r[1][1]) <= 1 and r[2][1] > 1.8 * r[0][1],
              f"De quem é a 412 px: dois na primeira linha, o terceiro na linha toda ({r})")
        await pg.set_viewport_size({"width": 1280, "height": 900}); await pg.wait_for_timeout(500)
        r = await lado(who)
        check(len(r) == 3 and len({t for t, _ in r}) == 1 and max(w for _, w in r) - min(w for _, w in r) <= 1,
              f"De quem é a 1280 px: os três na mesma linha, da mesma largura ({r})")
        r = await lado(pg.locator(".filters[aria-labelledby=incluir] .pick"))
        check(len({t for t, _ in r}) == 1 and max(w for _, w in r) - min(w for _, w in r) <= 1, f"Filtros a 1280 px: numa linha só, da mesma largura ({r})")
        await pg.screenshot(path=f"{SP}/shots/rvs-quem-1280.png")
        await pg.set_viewport_size({"width": 412, "height": 892}); await pg.wait_for_timeout(500)
        await who.filter(has_text="Todos").click(); await pg.wait_for_timeout(300)
        n_all = len(await groups())
        await who.filter(has_text="Ana").click(); await pg.wait_for_timeout(300)
        g = [x.lower() for x in await groups()]
        # 2.108.2: sem a linha «Em N listas»; os grupos dizem quais listas
        check("casa" in g and not any("shopping list" in x for x in g) and len(g) == n_all - 1, f"Ana: her lists and everyone's, without Beto's ({g})")
        await pg.screenshot(path=f"{SP}/shots/rvs-quem.png")
        await who.filter(has_text="Beto").click(); await pg.wait_for_timeout(300)
        g = [x.lower() for x in await groups()]
        check("casa" not in g and any("shopping list" in x for x in g), f"Beto: his lists and everyone's ({g})")
        # 2.72.0: a choice lasts while the app is open; opening again, it starts on who uses the app
        await who.filter(has_text="Todos").click(); await pg.wait_for_timeout(300)
        check(len(await groups()) == n_all, "Todos: every list again")
        await pg.locator(".tab", has_text="Agora").click(); await pg.wait_for_timeout(400)
        await pg.locator(".tab", has_text="Tarefas").click(); await pg.wait_for_timeout(400)
        check((await pg.locator(".who-filter .pick.on").inner_text()).strip() == "Todos", "Todos lasts while the app is open")
        await pg.reload(); await pg.wait_for_timeout(1300)
        await pg.locator(".tab", has_text="Tarefas").click(); await pg.wait_for_timeout(400)
        check((await pg.locator(".who-filter .pick.on").inner_text()).strip() == "Beto" and "casa" not in [x.lower() for x in await groups()],
              "opening again: back on who uses the app (only his lists and everyone's)")
        check(await pg.evaluate("localStorage.getItem('resolvia-busca-quem')") in (None, "null"), "nothing kept on the device")
        await pg.locator(".tab", has_text="Agora").click(); await pg.wait_for_timeout(400)  # (the app reopens on the last tab)
        await pg.locator(".tab", has_text="Tarefas").click(); await pg.wait_for_timeout(400)
        # Back leaves Buscar
        await pg.go_back(); await pg.wait_for_timeout(500)
        check(await pg.locator(".page-title").inner_text() == "Agora", "Back goes to the start (Sugestões)")
        # 2.174.0 (o dono: "quando eu escrevo tipo balança e aperto para seta para baixo, deveria navegar entre os itens, o tab não
        # pode navegar dentro deles e sim somente ir para a próxima"): no computador, os resultados pelo teclado
        pc = await b.new_context(viewport={"width": 1280, "height": 900}, color_scheme="light", timezone_id=TZ)
        pc.set_default_timeout(8000)
        k = await pc.new_page()
        k.on("pageerror", lambda e: errs.append(str(e)))
        await k.goto(URL + "?aba=buscar"); await k.wait_for_timeout(1300)
        onde = lambda: k.evaluate("""() => { let a = document.activeElement;
          while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement;
          const it = a.closest('.item');
          return [a.matches('input[data-q="buscar"]') ? 'busca' : a.classList[0] || a.localName, it ? it.querySelector('.it-text').innerText : '']; }""")
        async def aperta(*teclas):
            for t in teclas: await k.keyboard.press(t); await k.wait_for_timeout(60)
            return await onde()
        await k.locator(".who-filter .pick", has_text="Todos").click(); await k.wait_for_timeout(200)
        await k.locator("input[data-q='buscar']").fill("luz"); await k.wait_for_timeout(300)
        nomes = await k.locator(".page .panel.items .item .it-text").all_inner_texts()
        check(await aperta("ArrowDown") == ["it-text", nomes[0]] and await aperta("ArrowDown") == ["it-text", nomes[1]], f"da busca, a seta para baixo passa pelos resultados, também de uma lista para a outra ({nomes})")
        check((await aperta("ArrowLeft"))[0] == "check" and await aperta("ArrowRight") == ["it-text", nomes[1]], "para o lado, o círculo de resolver da mesma tarefa, e de volta")
        await k.screenshot(path=f"{SP}/shots/rvs-setas.png")
        check(await aperta("ArrowUp", "ArrowUp") == ["busca", ""], "para cima no primeiro, a busca")
        depois = await aperta("Tab")
        check(depois[1] == "" and depois[0] != "busca", f"o Tab pula os resultados ({depois})")
        await k.locator("input[data-q='buscar']").focus()
        await aperta("ArrowDown", "Enter"); await k.wait_for_timeout(500)
        check(await k.locator(".sheet").count() == 1 and await k.locator(".sheet textarea").first.input_value() == nomes[0], "o Enter abre a tarefa")
        await k.keyboard.press("Escape"); await k.wait_for_timeout(500)
        check(await k.locator(".sheet").count() == 0, "o Esc fecha")
        await k.locator(".res-head .text-btn", has_text="Selecionar").click(); await k.wait_for_timeout(300)
        await k.locator("input[data-q='buscar']").focus()
        await aperta("ArrowDown", " ")
        check(await k.locator(".item.selecting.picked").count() == 1 and (await k.locator(".res-head .res-n").inner_text()).strip() == "1 selecionado", "no Selecionar, a seta e o Espaço marcam a linha")
        check(not errs, f"no page errors {errs[:3]}")
        await b.close()
try:
    asyncio.run(main())
finally:
    app.terminate(); fake.terminate()
print(f"{passed} checks passed" if not failed else f"{len(failed)} FAILED, {passed} passed")
