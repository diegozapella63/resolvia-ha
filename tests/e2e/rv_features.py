# ResolvIA shows only what each list supports: all (local), reorder without dates (Lista de compras), date without time (Google Tasks), add/edit/delete (Alexa), read only, no new items, unavailable; importing into such lists and a missing list.
import os as _os
CRONOLOGIA = _os.environ.get("E2E_CRONOLOGIA", "")
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
GERENCIA = _os.environ.get("E2E_GERENCIA", "")
INVENTARIA = _os.environ.get("E2E_INVENTARIA", "")
import asyncio, subprocess, os, json, time, shutil
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo
from playwright.async_api import async_playwright
SP = _os.environ["E2E_TMP"]
REPO = RESOLVIA
HA_PORT = _os.environ.get("E2E_HA_PORT", "8123")
APP_PORT = _os.environ.get("E2E_APP_PORT", "8099")
TZ = "America/Sao_Paulo"
DATA, SHARE = f"{SP}/rvf-data", f"{SP}/rvf-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True)
# FAKE_HA_EXTRA=1: five more lists, each allowing less (dev/fake-ha.mjs)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT=HA_PORT, FAKE_HA_EXTRA="1", TZ=TZ), stdout=open(f"{SP}/rvf_fake.log", "w"), stderr=subprocess.STDOUT)
time.sleep(0.6)
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ=TZ, RESOLVIA_DEV="1", HA_WS_URL=f"ws://127.0.0.1:{HA_PORT}/api/websocket", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT=APP_PORT), stdout=open(f"{SP}/rvf_app.log", "w"), stderr=subprocess.STDOUT)
time.sleep(1.0)
URL = f"http://127.0.0.1:{APP_PORT}/"
LISTAS = URL + "?aba=listas"  # 2.48.0: the app opens on Sugestões; these checks start on Listas
CASA, ALEXA, COMPRAS, GOOGLE, AVISOS, CHAMADOS, CALDAV = "todo.casa", "todo.notas_e_rotinas_do_alexa_shopping_list", "todo.shopping_list", "todo.google_tasks", "todo.avisos", "todo.sem_novos", "todo.caldav"
passed, failed = 0, []
def check(c, label):
    global passed
    label = label.replace("\n", " ")
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: passed += 1
    else: failed.append(label)
WS = """(m) => new Promise((res) => { const ws = new WebSocket(location.origin.replace('http', 'ws') + '/ws'); ws.onopen = () => ws.send(JSON.stringify({ id: 1, ...m })); ws.onmessage = (e) => { const r = JSON.parse(e.data); if (r.id !== 1 || r.type !== 'result') return; ws.close(); res(r.success ? r.result : { __error: r.error }); }; })"""
tomorrow = (datetime.now(ZoneInfo(TZ)) + timedelta(days=1)).strftime("%Y-%m-%d")

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width": 412, "height": 892}, device_scale_factor=2, color_scheme="dark", has_touch=True, timezone_id=TZ)
        await ctx.add_init_script("try{localStorage.setItem('resolvia-mais-detalhes','true')}catch(e){}")  # 2.183.0: o Novo item com o Mais detalhes aberto
        ctx.set_default_timeout(8000)
        pg = await ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        ws = lambda m: pg.evaluate(WS, m)
        async def items(eid):
            return (await ws({"type": "todo/item/list", "entity_id": eid}))["items"]
        async def item(eid, summary):
            return next((i for i in await items(eid) if i["summary"] == summary), None)
        async def home():
            await pg.locator(".tab", has_text="Catálogo").click(); await pg.wait_for_timeout(400)
            if await pg.locator(".detail-head").count():
                await pg.locator(".tab", has_text="Catálogo").click(); await pg.wait_for_timeout(400)
        async def open_list(name):
            await home()
            await pg.locator(".list-card", has=pg.locator(".lc-title", has_text=name)).click(); await pg.wait_for_timeout(500)
            return await pg.locator(".detail-head h1").inner_text()
        async def limpar():  # 2.175.0 (RE-T22): inside the Concluídos group, open
            g = pg.locator(".feitos > .grp-h")
            if not await g.count(): return 0
            fechado = await g.get_attribute("aria-expanded") == "false"
            if fechado: await g.click(); await pg.wait_for_timeout(150)
            n = await pg.locator(".feitos .limpar").count()
            if fechado: await g.click(); await pg.wait_for_timeout(150)
            return n
        async def facts():
            return {
                # 2.108.1: no field at the top any more; the list takes new items (the + of the bar adds to it)
                "quick": await pg.locator("resolvia-panel").evaluate("el => { const l = el._list(el._view().id); return l && (l.features & 1) && !l.unavailable ? 1 : 0; }"),
                "grips": await pg.locator(".panel.items .grip").count(),
                "rows": await pg.locator(".panel.items").first.locator(".item").count(),
                "disabled": await pg.locator(".panel.items .item .check[disabled]").count(),
                "limpar": await limpar(),
                "foot": " ".join(await pg.locator("p.foot").all_inner_texts()),
            }
        async def sheet_of(text):
            await pg.locator(".items .item", has_text=text).first.locator(".it-body").click(); await pg.wait_for_timeout(300)
            if not await pg.locator(".sheet").count(): return None
            return {"labels": [t.strip() for t in await pg.locator(".sheet .flabel").all_inner_texts()], "trash": await pg.locator(".sheet .btn.danger").count()}
        close = lambda: pg.locator(".sheet .icon-btn[aria-label='Fechar']").click()

        await pg.goto(LISTAS); await pg.wait_for_timeout(1500)
        # 2.96.1: a lista abre agrupada por Prazo (arrastar só no Sem prazo); por Quem faz, tudo em Nós mesmos, na ordem da lista
        await pg.evaluate("() => localStorage.setItem('resolvia-lista-agrupar', '\"quem\"')")
        names = await pg.locator(".list-card .lc-title").all_inner_texts()
        check(len(names) == 9 and {"Lista de compras", "Google Tasks", "Avisos do condomínio", "Chamados", "CalDAV"} <= set(names), f"nine lists on the home ({names})")
        cal = pg.locator(".list-card", has=pg.locator(".lc-title", has_text="CalDAV"))
        check("off" in await cal.get_attribute("class") and "Indisponível" in await cal.locator(".lc-meta").inner_text(), "CalDAV (not answering): 'Indisponível', dimmed")
        await pg.screenshot(path=f"{SP}/shots/rvf-home.png", full_page=True)

        # ---- the local list: everything
        await open_list("Casa")
        f = await facts()
        check(f["quick"] == 1 and f["grips"] == 3 and f["disabled"] == 0, f"Casa: add, reorder, complete ({f})")
        s = await sheet_of("Pagar conta de luz")
        check(s["labels"][:3] == ["Item", "Anexos", "Prazo"] and "Observações" in s["labels"] and s["trash"] == 1, f"Casa: notes, deadline, delete ({s})")
        # 2.78.0: Observações right above Lista (the last two), and it folds by its title like the other fields
        check(s["labels"][-2:] == ["Observações", "Lista"], f"Casa: Observações right above Lista ({s['labels']})")
        nf = pg.locator(".sheet .field.notes-field")
        await nf.locator("textarea").fill("Levar a conta\nsegunda linha"); await pg.wait_for_timeout(150)
        check("dobravel" in await nf.get_attribute("class") and await nf.locator(".flabel").get_attribute("aria-expanded") == "true" and await nf.locator("textarea").is_visible(), "Observações: open at first, with the arrow of the fields")
        await nf.locator(".flabel").click(); await pg.wait_for_timeout(250)
        check(await nf.locator(".flabel").get_attribute("aria-expanded") == "false" and not await nf.locator("textarea").is_visible(), "Observações: a tap on the title closes it")
        check(await nf.locator(".flabel").get_attribute("data-val") == "Levar a conta", "Observações closed: the first line of what is there, after the title (2.92.0)")
        # 2.92.0: every closed field says what is chosen after the title (Lista · Casa, Prazo · Sem prazo)
        others = await pg.evaluate("""() => { const r = document.querySelector('resolvia-panel').shadowRoot; return [...r.querySelectorAll('.sheet .field.dobravel > .flabel')].map(l => [l.textContent.trim(), l.getAttribute('data-val') || '']); }""")
        vals = dict(others)
        check(bool(vals.get("Lista")) and bool(vals.get("Quem faz", "x")), f"the other fields have what is chosen ready for when they close ({others})")
        check(await pg.evaluate("() => JSON.parse(localStorage.getItem('resolvia-campos') || '[]')") == ["Observaçõe"], "the device remembers it closed")
        await pg.screenshot(path=f"{SP}/shots/rvf-notas-fechada.png")
        await nf.locator(".flabel").click(); await pg.wait_for_timeout(250)
        check(await nf.locator("textarea").is_visible() and await nf.locator("textarea").input_value() == "Levar a conta\nsegunda linha", "Observações: another tap opens it, with what was written")
        await nf.locator("textarea").fill(""); await pg.wait_for_timeout(100)
        await pg.locator(".sheet .pick", has_text="Amanhã").click(); await pg.wait_for_timeout(150)
        check(await pg.locator(".sheet .field", has=pg.locator(".flabel", has_text="Horário")).count() == 1, "Casa: a deadline can have a time")
        # 2.108.0: com uma mudança (o prazo), o X pergunta «Salvar as mudanças?»; Descartar fecha sem salvar
        await close(); await pg.locator(".sair-descartar").click(); await pg.wait_for_timeout(300)

        # ---- Lista de compras: reorder, but no dates and no notes (the app keeps both)
        check(await open_list("Lista de compras") == "Lista de compras", "Lista de compras opens")
        f = await facts()
        check(f["quick"] == 1 and f["grips"] == 3 and f["limpar"] == 1, f"Lista de compras: add, reorder, clear done ({f})")
        s = await sheet_of("Manteiga")
        # 2.58.0: a list that takes no date gets a deadline kept by the app; 2.166.0 (o dono: "compras e tarefas gerais desativa
        # o Notas ali, não deve, devo conseguir também preencher"): and notes kept by the app
        check(s["labels"] == ["Item", "Anexos", "Prazo", "Quem faz", "Observações", "Lista"] and s["trash"] == 1, f"Lista de compras: notes and a deadline of the app ({s['labels']})")
        nt = pg.locator(".sheet .notes-field textarea")
        check(await nt.is_visible() and await nt.is_editable(), "Lista de compras: Observações can be filled")
        await nt.fill("A sem sal, 200 g")
        await pg.locator(".sheet .btn.primary").click(); await pg.wait_for_timeout(700)
        it = await item(COMPRAS, "Manteiga")
        notas = json.load(open(f"{DATA}/resolvia.json")).get("notas", {})
        check(it.get("description") == "A sem sal, 200 g" and notas.get(COMPRAS) == {"manteiga": "A sem sal, 200 g"}, f"Lista de compras: the notes kept by the app ({it}, {notas})")
        s = await sheet_of("Manteiga")
        check(await pg.locator(".sheet .notes-field textarea").input_value() == "A sem sal, 200 g", "Lista de compras: reopened, with the notes")
        await close(); await pg.wait_for_timeout(300)
        keys0 = await pg.locator(".panel.items .item[data-drag]").evaluate_all("(els) => els.map((e) => e.dataset.key)")
        grip = await pg.locator(f".item[data-key='{keys0[-1]}'] .grip").bounding_box()
        top = await pg.locator(f".item[data-key='{keys0[0]}']").bounding_box()
        await pg.mouse.move(grip["x"] + grip["width"] / 2, grip["y"] + grip["height"] / 2); await pg.mouse.down()
        await pg.mouse.move(grip["x"] + grip["width"] / 2, top["y"] + 4, steps=14); await pg.mouse.up(); await pg.wait_for_timeout(700)
        order = [i["summary"] for i in await items(COMPRAS) if i["status"] == "needs_action"]
        check(order == ["Queijo", "Pão", "Manteiga"], f"Lista de compras: reordered in Home Assistant ({order})")
        await pg.screenshot(path=f"{SP}/shots/rvf-compras.png")

        # ---- Google Tasks: a date, but no time
        await open_list("Google Tasks")
        f = await facts()
        check(f["quick"] == 1 and f["rows"] == 1 and f["grips"] == 0, f"Google Tasks: add; one item alone has no grip, there is nothing to reorder (2.177.0, {f})")
        outro = lambda s, i: ws({"type": "call_service", "domain": "todo", "service": s, "service_data": {"item": i}, "target": {"entity_id": GOOGLE}})
        await outro("add_item", "Pagar o seguro"); await pg.wait_for_timeout(500); f = await facts()
        check(f["rows"] == 2 and f["grips"] == 2, f"Google Tasks: with two, each one with its grip ({f})")
        await outro("remove_item", [(await item(GOOGLE, "Pagar o seguro"))["uid"]]); await pg.wait_for_timeout(500); f = await facts()
        check(f["rows"] == 1 and f["grips"] == 0, f"Google Tasks: one again, no grip ({f})")
        s = await sheet_of("Renovar passaporte")
        check(s["labels"][:3] == ["Item", "Anexos", "Prazo"] and "Observações" in s["labels"], f"Google Tasks: notes and deadline ({s['labels']})")
        await pg.locator(".sheet .pick", has_text="Amanhã").click(); await pg.wait_for_timeout(150)
        check(await pg.locator(".sheet .field", has=pg.locator(".flabel", has_text="Horário")).count() == 0, "Google Tasks: no time for the deadline")
        await pg.locator(".sheet textarea").nth(1).fill("Levar foto 3x4")
        await pg.locator(".sheet .btn.primary").click(); await pg.wait_for_timeout(700)
        it = await item(GOOGLE, "Renovar passaporte")
        check(it.get("due") == tomorrow and it.get("description") == "Levar foto 3x4", f"saved as a date, with the notes ({it})")
        await pg.locator(".tab", has_text="Agora").click(); await pg.wait_for_timeout(500)
        check("Renovar passaporte" in " ".join(await pg.locator(".page .panel.due-group").all_inner_texts()), "its deadline is in Sugestões")

        # ---- Alexa: add, edit, delete only
        await open_list("Shopping list")
        f = await facts()
        check(f["quick"] == 1 and f["grips"] == 0 and f["limpar"] == 1, f"Alexa: add and clear, no reorder ({f})")
        s = await sheet_of("Leite")
        check(s["labels"] == ["Item", "Anexos", "Prazo", "Quem faz", "Observações", "Lista"] and s["trash"] == 1, f"Alexa: notes and a deadline of the app ({s['labels']})")
        check(await pg.locator(".sheet .app-due").count() == 0, "Alexa: no hint before a date")
        # 2.69.0: Lista with the list where the item is marked (also when it takes no new item), without "(mover)"
        on = [t.strip() for t in await pg.locator(".sheet .pick.list.on").all_inner_texts()]
        check(len(on) == 1 and "Shopping list" in on[0], f"Alexa: the list of the item marked ({on})")
        await pg.locator(".sheet .pick", has_text="Amanhã").click(); await pg.wait_for_timeout(150)
        check(await pg.locator(".sheet .app-due").count() == 0, "Alexa: no hint with a date either (T12 da revisão dos textos: o prazo vale do mesmo jeito)")
        check(await pg.locator(".sheet .field", has=pg.locator(".flabel", has_text="Quem faz")).count() == 1, "Alexa: 2.84.0: Quem faz on every list")
        await pg.screenshot(path=f"{SP}/shots/rvf-alexa-prazo.png")
        await pg.locator(".sheet textarea").first.fill("Leite desnatado")
        await pg.locator(".sheet .btn.primary").click(); await pg.wait_for_timeout(600)
        it = await item(ALEXA, "Leite desnatado")
        check(it and it.get("due") == tomorrow, f"Alexa: renamed, with the deadline of the app ({it})")
        saved = json.load(open(f"{DATA}/resolvia.json")).get("dues", {})
        check(saved.get(ALEXA) == {"leite desnatado": tomorrow}, f"kept by the app, by the name ({saved})")
        await home()
        await pg.locator(".tab", has_text="Agora").click(); await pg.wait_for_timeout(500)
        check("Leite desnatado" in " ".join(await pg.locator(".page .panel.due-group").all_inner_texts()), "Alexa: its deadline is in Sugestões")
        await open_list("Shopping list")
        await pg.locator(".items .item", has_text="Leite desnatado").locator(".it-body").click(); await pg.wait_for_timeout(300)
        await pg.locator(".sheet .btn.danger").click(); await pg.wait_for_timeout(600)
        check(await item(ALEXA, "Leite desnatado") is None, "Alexa: deleted")
        check(await pg.locator(".toast span").inner_text() == "Item apagado" and await pg.locator(".toast button", has_text="Desfazer").count() == 1, "with Desfazer (the list takes it back)")
        await pg.screenshot(path=f"{SP}/shots/rvf-alexa.png")

        # ---- read only
        await open_list("Avisos do condomínio")
        f = await facts()
        check(f["quick"] == 0 and f["grips"] == 0 and f["disabled"] == f["rows"] == 1, f"read only: no field, the checks are off ({f})")
        check("Esta lista é só leitura" in f["foot"], "it says the list is read only")
        await pg.locator(".items .item", has_text="Assembleia").locator(".it-body").click(); await pg.wait_for_timeout(300)
        check(await pg.locator(".sheet").count() == 0, "tapping an item opens nothing")
        await pg.locator(".items .item", has_text="Assembleia").locator(".check").click(force=True); await pg.wait_for_timeout(400)
        check((await item(AVISOS, "Assembleia na quinta"))["status"] == "needs_action", "and it cannot be completed")
        await pg.locator(".feitos > .grp-h").click(); await pg.wait_for_timeout(200)
        check(await pg.locator(".feitos .limpar").count() == 0 and await pg.locator(".item.done", has_text="Dedetização").count() == 1, "its done items show, without Limpar")
        await pg.screenshot(path=f"{SP}/shots/rvf-readonly.png")

        # ---- no new items: complete, edit and delete, but no field
        await open_list("Chamados")
        f = await facts()
        check(f["quick"] == 0 and f["disabled"] == 0, f"no new items: no field, but it can be completed ({f})")
        s = await sheet_of("Ligar para o síndico")
        check(s and s["trash"] == 1 and "Lista" in s["labels"], f"its items can be edited, moved and deleted ({s})")
        await close(); await pg.wait_for_timeout(300)
        await pg.locator(".tab.fab").click(); await pg.wait_for_timeout(400)
        chosen = await pg.locator(".sheet .pick.list.on").inner_text()
        targets = [t.strip() for t in await pg.locator(".sheet .pick.list").all_inner_texts()]
        check(chosen != "Chamados" and "Chamados" not in targets, f"+ inside it adds to another list ({chosen})")
        check(sorted(targets) == sorted(["Shopping list", "To-do list", "Problem List", "Casa", "Lista de compras", "Google Tasks"]), f"+ offers only the lists that take new items and answer ({targets})")
        await close(); await pg.wait_for_timeout(300)
        await pg.locator(".items .item", has_text="Ligar para o síndico").locator(".check").click(); await pg.wait_for_timeout(500)
        check((await item(CHAMADOS, "Ligar para o síndico"))["status"] == "completed", "completed in Home Assistant")
        await pg.wait_for_timeout(1000)
        await pg.locator(".feitos > .grp-h").click(); await pg.wait_for_timeout(300)
        await pg.locator(".item.done", has_text="Ligar para o síndico").locator(".it-body").click(); await pg.wait_for_timeout(300)
        await pg.locator(".sheet .btn.danger").click(); await pg.wait_for_timeout(700)
        check(await item(CHAMADOS, "Ligar para o síndico") is None, "deleted in Home Assistant")
        check(await pg.locator(".toast span").inner_text() == "Item apagado" and await pg.locator(".toast button").count() == 0, "no Desfazer: the list could not take it back")
        txt = await pg.locator(".page").inner_text()
        check("Lista vazia" in txt and "Esta lista não aceita itens novos por aqui." in txt, "empty: it says it takes no new items here")
        await pg.screenshot(path=f"{SP}/shots/rvf-sem-novos.png")

        # ---- not answering
        await open_list("CalDAV")
        txt = await pg.locator(".page").inner_text()
        check("Lista indisponível" in txt and await pg.locator("#busca-itens").count() == 0, "unavailable: says so, no field")

        # ---- no list takes new items: + says so
        creat = [CASA, ALEXA, "todo.notas_e_rotinas_do_alexa_to_do_list", "todo.analise_dos_dispositivos_problem_list", COMPRAS, GOOGLE]
        for eid in creat: await ws({"type": "resolvia/prefs/set_list", "entity_id": eid, "prefs": {"hidden": True}})
        # (a reload opens where it was, the CalDAV list: 2.89.4; without the entry, on Agora)
        await pg.evaluate("() => history.replaceState(null, '')"); await pg.reload(); await pg.wait_for_timeout(1300)
        await pg.locator(".tab.fab").click(); await pg.wait_for_timeout(400)
        check(await pg.locator(".sheet").count() == 0 and await pg.locator(".toast span").inner_text() == "Nenhuma lista aceita itens novos", "+ with no list that takes items: a toast, no sheet")
        for eid in creat: await ws({"type": "resolvia/prefs/set_list", "entity_id": eid, "prefs": {"hidden": None}})

        # ---- importing a backup from another Home Assistant into these lists
        backup = {
            "app_name": "ResolvIA",
            "prefs": {"lists": {}, "app": {}},
            "rules": {},
            "lists": [
                {"entity_id": AVISOS, "name": "Avisos do condomínio", "items": [{"uid": "a", "summary": "Pintar a garagem", "status": "needs_action"}]},
                {"entity_id": "todo.outro_google", "name": "Google Tasks", "items": [{"uid": "g", "summary": "Consulta no dentista", "status": "needs_action", "due": f"{tomorrow}T15:30:00-03:00"}]},
                {"entity_id": "todo.mercado", "name": "Mercado", "items": [{"uid": "m", "summary": "Pão", "status": "needs_action"}]},
            ],
        }
        open(f"{SP}/rvf-outro.json", "w").write(json.dumps(backup))
        await pg.reload(); await pg.wait_for_timeout(1300)
        await pg.locator(".tab", has_text="Mais").click(); await pg.wait_for_timeout(300)
        await pg.locator(".more-row", has_text="Configurações").click(); await pg.wait_for_timeout(400)
        await pg.get_by_role("tab", name="Dados", exact=True).click(); await pg.wait_for_timeout(500)
        await pg.locator("#rv-data-import").set_input_files(f"{SP}/rvf-outro.json"); await pg.wait_for_timeout(300)
        await pg.locator(".sheet .btn.primary", has_text="Importar").click(); await pg.wait_for_timeout(1500)
        toast = await pg.locator(".toast span").inner_text()
        print("toast:", toast)
        check("Lista não encontrada: Mercado" in toast, "import: names the list that is not here")
        check("1 item ficou de fora (a lista não aceita itens novos)" in toast, "import: says what a list could not take")
        check("1 item voltou para as listas" in toast, "import: what came back")
        it = await item(GOOGLE, "Consulta no dentista")
        check(it and it.get("due") == tomorrow, f"a deadline with a time goes in as a date where the list takes no time ({it})")
        check(await item(AVISOS, "Pintar a garagem") is None, "nothing added to the read-only list")
        await pg.screenshot(path=f"{SP}/shots/rvf-import.png")
        open(f"{SP}/rvf-alheio.json", "w").write(json.dumps({"foo": 1}))
        await pg.locator("#rv-data-import").set_input_files(f"{SP}/rvf-alheio.json"); await pg.wait_for_timeout(300)
        await pg.locator(".sheet .btn.primary", has_text="Importar").click(); await pg.wait_for_timeout(1000)
        toast = await pg.locator(".toast span").inner_text()
        check(toast == "Não consegui importar. Este arquivo não é um backup do ResolvIA. Escolha o arquivo de um Exportar ou de um backup.", f"a file of something else: says so ({toast})")
        check(not errs, f"no page errors {errs[:3]}")
        await b.close()
try:
    asyncio.run(main())
finally:
    app.terminate(); fake.terminate()
print(f"{passed} checks passed" if not failed else f"{len(failed)} FAILED, {passed} passed")
