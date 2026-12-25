# ResolvIA 2.28.0/2.29.0: Cômodos e equipamentos do InventarIA (a real InventarIA 1.14.0+ runs beside): a room per task, suggested by the AI.
import os as _os
CRONOLOGIA = _os.environ.get("E2E_CRONOLOGIA", "")
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
GERENCIA = _os.environ.get("E2E_GERENCIA", "")
INVENTARIA = _os.environ.get("E2E_INVENTARIA", "")
FIX = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "fixtures")
import asyncio, json, os, subprocess, time, tempfile, urllib.request
from playwright.async_api import async_playwright
SP = _os.environ["E2E_TMP"]; REPO = RESOLVIA; INV = INVENTARIA + "/inventario"
T = tempfile.mkdtemp(prefix="rvr-", dir=SP)
DATA, SHARE, INVDATA = f"{T}/data", f"{T}/share", f"{T}/invdata"
for d in (DATA, SHARE, INVDATA): os.makedirs(d)
json.dump({"format": "inventario-casa", "schema": 1, "rev": 1, "items": [
    {"id": "sal-001", "room": "sala", "seq": 1, "zone": "Parede", "name": "Ar-condicionado", "details": "", "cat": "eletronicos", "qty": "1", "value": None, "photos": []},
    {"id": "coz-001", "room": "cozinha", "seq": 1, "zone": "", "name": "Geladeira", "details": "", "cat": "eletronicos", "qty": "1", "value": None, "photos": []},
    {"id": "ban-001", "room": "banheiro", "seq": 1, "zone": "", "name": "Chuveiro", "details": "", "cat": "utilidades", "qty": "1", "value": None, "photos": []}], "rooms": [
    {"id": "cozinha", "code": "COZ", "name": "Cozinha", "order": 1, "cover": 0, "photos": []},
    {"id": "sala", "code": "SAL", "name": "Sala", "order": 2, "cover": 0, "photos": []},
    {"id": "banheiro", "code": "BAN", "name": "Banheiro", "order": 3, "cover": 0, "photos": []}]}, open(f"{INVDATA}/inventario.json", "w"))
n_ok, failed = 0, []
def check(c, label):
    global n_ok
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: n_ok += 1
    else: failed.append(label)
procs = []
procs.append(subprocess.Popen(["python3", f"{INV}/app/server.py"], env=dict(os.environ, INV_DATA=INVDATA, INV_SHARE=f"{SHARE}/inventario", INV_SEED=f"{INV}/seed", INV_WEB=f"{INV}/app/web", INV_PORT="8097", INV_ALLOW="10.9.9.9", INV_URL_INTERNA="http://127.0.0.1:8097"), stdout=open(f"{T}/inv.log", "w"), stderr=subprocess.STDOUT))
procs.append(subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT="8123", TZ="America/Sao_Paulo"), stdout=open(f"{T}/fake.log", "w"), stderr=subprocess.STDOUT))
time.sleep(1)
procs.append(subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ="America/Sao_Paulo", RESOLVIA_DEV="1", HA_WS_URL="ws://127.0.0.1:8123/api/websocket", HA_REST_URL="http://127.0.0.1:8123/api", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT="8099"), stdout=open(f"{T}/app.log", "w"), stderr=subprocess.STDOUT))
time.sleep(1.5)
def stored(): return json.load(open(f"{DATA}/resolvia.json"))
def presence(): return json.load(open(f"{SHARE}/resolvia/integracao.json"))
def fire(event_type, data):
    r = urllib.request.Request("http://127.0.0.1:8123/dev/fire", data=json.dumps({"event_type": event_type, "data": data}).encode(), method="POST", headers={"content-type": "application/json"})
    urllib.request.urlopen(r).read()
async def wait_for(fn, label, tries=40):
    for _ in range(tries):
        try:
            if fn(): return check(True, label)
        except Exception: pass
        await asyncio.sleep(0.25)
    check(False, label)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2, color_scheme="dark")
        await pg.add_init_script("try{localStorage.setItem('resolvia-mais-detalhes','true')}catch(e){}")  # 2.183.0: o Novo item com o Mais detalhes aberto
        # 2.173.0: na primeira vez, no celular, os Filtros e o Agrupar por começam fechados: aqui, abertos
        await pg.add_init_script("try{for(const k of ['incluir','agrupar','lista-agrupar','listas-agrupar'])if(localStorage.getItem(`resolvia-${k}-fechado`)===null)localStorage.setItem(`resolvia-${k}-fechado`,'false')}catch(e){}")
        pg.set_default_timeout(8000)
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://127.0.0.1:8099/?aba=listas"); await pg.wait_for_timeout(2000)
        a = pg.locator("resolvia-panel"); sheet = a.locator(".sheet")
        # off by default: no room anywhere
        await a.evaluate("(el) => el._openAdd('todo.casa')"); await pg.wait_for_timeout(400)
        check(await sheet.locator(".flabel", has_text="Cômodo").count() == 0, "off by default: no Cômodo in the item")
        await a.evaluate("(el) => el._closeSheet()"); await pg.wait_for_timeout(300)
        await a.locator(".tab", has_text="Mais").click(); await pg.wait_for_timeout(300)
        await a.locator(".more-row", has_text="Configurações").click(); await pg.wait_for_timeout(400)
        await pg.get_by_role("tab", name="Integrações", exact=True).click(); await pg.wait_for_timeout(500)
        panel = a.locator("#comodos")
        check(await panel.count() == 1 and "InventarIA" in await panel.inner_text() and "Usar cômodos" in await panel.inner_text(), "Integrações: InventarIA (cômodos e equipamentos)")
        sw = panel.locator("input[aria-label='Usar cômodos']")
        check(not await sw.is_checked(), "off")
        await sw.check(); await pg.wait_for_timeout(1500)
        txt = await panel.inner_text(); print(txt)
        check("3 cômodos" in txt and "Cozinha, Sala, Banheiro" in txt, "on: the 3 rooms of the InventarIA")
        await panel.screenshot(path=f"{T}/panel.png")
        # an item with a room
        await a.evaluate("(el) => el._openAdd('todo.casa')"); await pg.wait_for_timeout(400)
        check(await sheet.locator(".flabel", has_text="Cômodo").count() == 1, "the item has Cômodo")
        await sheet.locator("textarea").first.fill("Arrumar a torneira")
        await sheet.locator(".pick.room", has_text="Cozinha").click(); await pg.wait_for_timeout(150)
        await sheet.locator(".btn.primary").last.click(); await pg.wait_for_timeout(1200)
        check(stored().get("rooms", {}).get("todo.casa", {}).get("arrumar a torneira") == "cozinha", f"saved: Cozinha ({stored().get('rooms')})")
        await a.evaluate("(el) => el._go('/lista/todo.casa')"); await pg.wait_for_timeout(700)
        row = a.locator(".item", has_text="Arrumar a torneira")
        check(await row.locator(".tag.room", has_text="Cozinha").count() == 1, "the task shows its room")
        # rename: the room follows
        await row.locator(".it-text").click(); await pg.wait_for_timeout(400)
        check(await sheet.locator(".pick.room.on", has_text="Cozinha").count() == 1, "the sheet shows the room")
        await sheet.locator("textarea").first.fill("Arrumar a torneira da pia")
        # several rooms (2.39.2): each chip turns on and off; Cozinha off, Banheiro on
        await sheet.locator(".pick.room", has_text="Banheiro").click(); await pg.wait_for_timeout(150)
        check(await sheet.locator(".pick.room.on").count() == 2, "a second room adds to the first")
        await sheet.locator(".pick.room", has_text="Cozinha").click(); await pg.wait_for_timeout(150)
        await sheet.locator(".btn.primary").last.click(); await pg.wait_for_timeout(1200)
        rooms = stored().get("rooms", {}).get("todo.casa", {})
        check(rooms.get("arrumar a torneira da pia") == "banheiro" and "arrumar a torneira" not in rooms, f"renamed and moved to Banheiro ({rooms})")
        await pg.screenshot(path=f"{T}/list.png")
        # Todos (2.40): right after Nenhum, every room of the house; the list shows one tag
        await a.evaluate("(el) => el._openAdd('todo.casa')"); await pg.wait_for_timeout(400)
        await sheet.locator("textarea").first.fill("Passar pano")
        picks = [t.strip() for t in await sheet.locator(".field:has(.flabel:text-matches('^Cômodos?$')) .pick").all_inner_texts()]
        check(picks[:2] == ["Nenhum", "Todos"], f"Todos right after Nenhum ({picks})")
        await sheet.locator(".pick.all-rooms").click(); await pg.wait_for_timeout(150)
        check(await sheet.locator(".pick.room.on").count() == 4 and await sheet.locator(".pick.all-rooms").get_attribute("aria-pressed") == "true", "Todos: every room lit (and Todos)")
        await sheet.locator(".pick.all-rooms").click(); await pg.wait_for_timeout(150)
        check(await sheet.locator(".pick.room.on").count() == 0, "Todos again: none")
        await sheet.locator(".pick.all-rooms").click(); await pg.wait_for_timeout(150)
        await sheet.locator(".btn.primary").last.click(); await pg.wait_for_timeout(1200)
        pano = stored().get("rooms", {}).get("todo.casa", {}).get("passar pano")
        check(sorted(pano or []) == ["banheiro", "cozinha", "sala"], f"saved with every room ({pano})")
        await a.evaluate("(el) => el._go('/lista/todo.casa')"); await pg.wait_for_timeout(700)
        tags = [t.strip() for t in await a.locator(".item", has_text="Passar pano").locator(".tag.room").all_inner_texts()]
        check(tags == ["Todos os cômodos"], f"the list: one tag, Todos os cômodos ({tags})")
        # reading with AI: the AI says the room of each item
        await a.evaluate("(el) => el._openImport('todo.casa', 'text')"); await pg.wait_for_timeout(400)
        await sheet.locator("textarea").fill("Trocar a lâmpada da sala, consertar a pia, comprar leite")
        await sheet.locator(".btn.primary", has_text="Separar itens").click()
        for _ in range(40):
            if "Revisar itens" in await sheet.inner_text(): break
            await asyncio.sleep(0.25)
        rr = await sheet.locator(".imp-row").evaluate_all("(els) => els.map((e) => [e.querySelector('.imp-text').value, (e.querySelector('.imp-room .dname') || {}).textContent || ''])")
        print("REVIEW:", rr)
        get = lambda w: next((r for t, r in rr if w in t.lower()), None)
        check(get("lâmpada") == "Sala" and get("pia") == "Cozinha" and get("leite") == "Cômodo", f"the AI picks the room (none for the milk) ({rr})")
        await sheet.screenshot(path=f"{T}/review.png")
        k = next(i for i, (t, _) in enumerate(rr) if "leite" in t.lower())
        opts = await sheet.locator(".imp-row").nth(k).locator(".imp-room select option").all_inner_texts()
        check(opts[:2] == ["Nenhum", "Todos os cômodos"], f"the review: Todos os cômodos too ({opts[:3]})")
        await sheet.locator(".imp-row").nth(k).locator(".imp-room select").select_option("*"); await pg.wait_for_timeout(200)
        check((await sheet.locator(".imp-row").nth(k).locator(".imp-room .dname").inner_text()).strip() == "Todos os cômodos", "the review: the milk in every room")
        await sheet.locator(".btn.primary").last.click(); await pg.wait_for_timeout(2000)
        allr = stored().get("rooms", {})
        flat = {k: v for m in allr.values() for k, v in m.items()}
        check(flat.get("trocar a lampada da sala") == "sala" and flat.get("consertar a pia") == "cozinha" and sorted(flat.get("comprar leite") or []) == ["banheiro", "cozinha", "sala"], f"the rooms saved with the items; Todos os cômodos: every room ({flat})")
        # the CronologIA sees them
        pr = presence()
        check(pr.get("comodos", {}).get("lista", [{}])[0].get("nome") == "Cozinha" and pr["comodos"]["tarefas"]["todo.casa"]["consertar a pia"] == "cozinha", "share/resolvia/integracao.json has the rooms for the CronologIA")
        # a task created in the CronologIA with a room
        fire("resolvia_comodo", {"entity_id": "todo.casa", "tarefa": "Pintar o rodapé", "comodo": "sala", "origem": "CronologIA"})
        await wait_for(lambda: stored().get("rooms", {}).get("todo.casa", {}).get("pintar o rodape") == "sala", "a room set by the CronologIA (resolvia_comodo)")
        # Usar equipamentos
        await a.locator(".tab", has_text="Mais").click(); await pg.wait_for_timeout(300)
        await a.locator(".more-row", has_text="Configurações").click(); await pg.wait_for_timeout(400)
        await pg.get_by_role("tab", name="Integrações", exact=True).click(); await pg.wait_for_timeout(400)
        await a.locator("#comodos input[aria-label='Usar equipamentos']").check(); await pg.wait_for_timeout(1500)
        txt = await a.locator("#comodos").inner_text()
        check("3 cômodos · 3 equipamentos" in txt, f"on: 3 rooms · 3 equipamentos ({txt[:160]!r})")
        await a.locator("#comodos").screenshot(path=f"{T}/panel2.png")
        # the item sheet: Equipamento, grouped by room; picking it fills the room
        await a.evaluate("(el) => el._openAdd('todo.casa')"); await pg.wait_for_timeout(400)
        eq = sheet.locator(".field:has(.flabel:text-is('Equipamento')), .field:has(.flabel:text-is('Equipamentos'))")
        # 2.123.0: toda busca diz só «Procurar»; o aria-label diz o quê
        check(await eq.locator("input[aria-label='Procurar equipamento']").count() == 1 and "busque entre 3 equipamentos" in await eq.inner_text(), "Equipamento: a search, and how many there are")
        # a room chosen: only its items
        await sheet.locator(".pick.room", has_text="Cozinha").click(); await pg.wait_for_timeout(200)
        names = [t.strip() for t in await eq.locator(".eq-row b").all_inner_texts()]
        check(names == ["Geladeira"] and await eq.locator("input").get_attribute("aria-label") == "Procurar em Cozinha", f"Cozinha: only its items ({names})")
        await eq.screenshot(path=f"{T}/picker-room.png")
        await eq.locator("input").fill("chuv"); await pg.wait_for_timeout(200)
        await eq.screenshot(path=f"{T}/picker-other.png")
        check("em outros cômodos" in (await eq.inner_text()).lower() and await eq.locator(".eq-row", has_text="Chuveiro").count() == 1 and "Banheiro" in await eq.locator(".eq-row", has_text="Chuveiro").inner_text(), "searching: what is in other rooms comes apart, with its room")
        await eq.locator("input").fill("ar co"); await pg.wait_for_timeout(200)
        check(await eq.locator(".eq-row mark").first.inner_text() == "Ar" if await eq.locator(".eq-row mark").count() else False, "the search words in bold")
        await eq.screenshot(path=f"{T}/picker.png")
        await sheet.locator("textarea").first.fill("Limpar o filtro")
        await eq.locator(".eq-row", has_text="Ar-condicionado").click(); await pg.wait_for_timeout(200)
        check(await sheet.locator(".pick.room.on", has_text="Sala").count() == 1, "the room of the equipment comes along")
        check("Ar-condicionado" in await eq.locator(".eq-sel").inner_text() and "Parede · Sala" in await eq.locator(".eq-sel").inner_text(), "the chosen one: a card with zone and room")
        # 2.31: with equipment the room is locked (it is the equipment's)
        room_field = sheet.locator(".field:has(.flabel:text-is('Cômodo')), .field:has(.flabel:text-is('Cômodos'))")
        check(await room_field.locator(".pick[disabled]").count() >= 3 and "Vem do equipamento." in await room_field.inner_text(), "the room is locked: it comes from the equipment")
        await eq.screenshot(path=f"{T}/picked.png")
        # another equipment, in another room: Outro equipamento, then both rooms
        check(await eq.locator("input").count() == 0 and await eq.locator(".eq-add", has_text="Outro equipamento").count() == 1, "with one chosen: Outro equipamento instead of the search")
        await eq.locator(".eq-add").click(); await pg.wait_for_timeout(200)
        await eq.locator("input").fill("gela"); await pg.wait_for_timeout(200)
        await eq.locator(".eq-row", has_text="Geladeira").click(); await pg.wait_for_timeout(200)
        cards = [t.split("\n")[0] for t in await eq.locator(".eq-sel .eq-tx b").all_inner_texts()]
        check(cards == ["Ar-condicionado", "Geladeira"] and await sheet.locator(".flabel", has_text="Equipamentos").count() == 1, f"two equipments ({cards})")
        # 2.94.0 (o dono: "quando eu retraio e tem só um equipamento, coloca do lado o equipamento; senão, «Vários equipamentos»")
        check(await eq.locator(":scope > .flabel").get_attribute("data-val") == "Vários equipamentos", "dois: «Vários equipamentos» ao lado do título")
        on = sorted(t.strip() for t in await room_field.locator(".pick.on").all_inner_texts())
        check(on == ["Cozinha", "Sala"] and "Vem dos equipamentos." in await room_field.inner_text() and await sheet.locator(".flabel", has_text="Cômodos").count() == 1, f"both rooms, locked ({on})")
        await sheet.screenshot(path=f"{T}/two-equips.png")
        # × on one: it goes; the other stays
        await eq.locator(".eq-sel", has_text="Geladeira").locator("button").click(); await pg.wait_for_timeout(200)
        check([t.split("\n")[0] for t in await eq.locator(".eq-sel .eq-tx b").all_inner_texts()] == ["Ar-condicionado"], "× takes that one out")
        await pg.wait_for_timeout(150)
        check(await eq.locator(":scope > .flabel").get_attribute("data-val") == "Ar-condicionado", "um: o nome dele ao lado do título")
        await eq.locator(".eq-add").click(); await pg.wait_for_timeout(200)
        await eq.locator("input").fill("gela"); await pg.wait_for_timeout(200)
        await eq.locator(".eq-row", has_text="Geladeira").click(); await pg.wait_for_timeout(200)
        await sheet.locator(".btn.primary").last.click(); await pg.wait_for_timeout(1200)
        st = stored()
        check(st.get("equips", {}).get("todo.casa", {}).get("limpar o filtro") == ["sal-001", "coz-001"] and st["rooms"]["todo.casa"].get("limpar o filtro") == ["sala", "cozinha"], f"saved: both equipments and their rooms ({st.get('equips')}, {st.get('rooms')})")
        await a.evaluate("(el) => el._go('/lista/todo.casa')"); await pg.wait_for_timeout(700)
        row = a.locator(".item", has_text="Limpar o filtro")
        tags = [" ".join(t.split()) for t in await row.locator(".tag.room").all_inner_texts()]
        check(tags == ["Vários equipamentos"], f"two equipments: one tag, Vários equipamentos (2.51.1), no rooms ({tags})")
        # 2.93.0: the tags of a row in two columns of the same width; one that does not fit ends in "…", nothing past the row
        grade = await a.evaluate("""(el) => [...el.shadowRoot.querySelectorAll('.item .it-body > .chips')].map((c) => { const cr = c.getBoundingClientRect();
          return [...c.children].map((t) => { const r = t.getBoundingClientRect(), cs = getComputedStyle(t); return [Math.round(r.width), Math.round(r.right - cr.right), cs.textOverflow, cs.whiteSpace]; }); })""")
        # 2.96.1: a lista abre por Prazo, e só o Sem prazo tem o puxador de arrastar: o mesmo tamanho dentro de cada linha
        larguras = [{w for (w, _, _, _) in linha} for linha in grade]
        check(grade and all(len(x) == 1 for x in larguras) and all(d <= 1 and o == "ellipsis" and ws == "nowrap" for linha in grade for (_, d, o, ws) in linha), f"the tags: two per line, the same width, with … ({grade[:3]})")
        await pg.screenshot(path=f"{T}/list2.png")
        # the AI picks the equipment too
        await a.evaluate("(el) => el._openImport('todo.casa', 'text')"); await pg.wait_for_timeout(400)
        await sheet.locator("textarea").fill("Trocar a resistência do chuveiro, limpar a geladeira, comprar pão")
        await sheet.locator(".btn.primary", has_text="Separar itens").click()
        for _ in range(40):
            if "Revisar itens" in await sheet.inner_text(): break
            await asyncio.sleep(0.25)
        rr = await sheet.locator(".imp-row").evaluate_all("(els) => els.map((e) => [e.querySelector('.imp-text').value, (e.querySelector('.imp-equip .dname') || {}).textContent || ''])")
        print("REVIEW2:", rr)
        get = lambda w: next((r for t, r in rr if w in t.lower()), None)
        check(get("chuveiro") == "Chuveiro" and get("geladeira") == "Geladeira" and get("pão") == "Equipamento", f"the AI picks the equipment ({rr})")
        rooms2 = await sheet.locator(".imp-row").evaluate_all("(els) => els.map((e) => (e.querySelector('.imp-room:not(.imp-equip) .dname') || {}).textContent || '')")
        check(rooms2[0] == "Banheiro", f"the room of the equipment comes along ({rooms2})")
        await sheet.screenshot(path=f"{T}/review2.png")
        # the bread: pick an equipment by searching under its row
        k = next(i for i, (t, _) in enumerate(rr) if "pão" in t.lower())
        await sheet.locator(".imp-row").nth(k).locator(".imp-equip").click(); await pg.wait_for_timeout(300)
        pick = sheet.locator(".imp-row").nth(k).locator(".imp-eq")
        check(await pick.count() == 1, "tapping the equipment chip opens the search under the row")
        await pick.locator("input").fill("gela"); await pg.wait_for_timeout(200)
        await pick.locator(".eq-row", has_text="Geladeira").click(); await pg.wait_for_timeout(300)
        d = await sheet.locator(".imp-row").nth(k).evaluate("(e) => [(e.querySelector('.imp-equip .dname') || {}).textContent, (e.querySelector('.imp-room:not(.imp-equip) .dname') || {}).textContent, !!e.querySelector('.imp-eq')]")
        check(d == ["Geladeira", "Cozinha", False], f"picked: the equipment and its room, the search closes ({d})")
        await sheet.screenshot(path=f"{T}/review3.png")
        await sheet.locator(".btn.primary").last.click(); await pg.wait_for_timeout(2000)
        flat = {k: v for m in stored().get("equips", {}).values() for k, v in m.items()}
        check(flat.get("trocar a resistencia do chuveiro") == "ban-001" and flat.get("limpar a geladeira") == "coz-001" and flat.get("comprar pao") == "coz-001", f"saved with the items ({flat})")
        pr = presence()
        check(any(x["id"] == "coz-001" and x["comodo"] == "Cozinha" for x in pr.get("equipamentos", {}).get("lista", [])) and pr["equipamentos"]["tarefas"]["todo.casa"]["limpar a geladeira"] == "coz-001", "share/resolvia/integracao.json has the equipment for the CronologIA")
        fire("resolvia_comodo", {"entity_id": "todo.casa", "tarefa": "Revisar o ar", "equipamento": "sal-001", "origem": "CronologIA"})
        await wait_for(lambda: stored().get("equips", {}).get("todo.casa", {}).get("revisar o ar") == "sal-001", "an equipment set by the CronologIA")
        # Buscar: by the room and by the equipment, each with its own switch
        await a.evaluate("(el) => el._go('/buscar')"); await pg.wait_for_timeout(600)
        box = a.locator("input[data-q='buscar']")
        res = lambda: a.locator(".panel.items .item").all_inner_texts()
        found = lambda txts, w: any(w in t for t in txts)
        fl = [t.strip() for t in await a.locator(".filters .pick").all_inner_texts()]
        check(fl == ["Concluídos", "Serviços externos", "Cômodos", "Equipamentos"] and (await a.locator("#incluir").inner_text()).strip() == "Filtros", f"Buscar › Incluir: the switches ({fl})")
        check(await a.locator(".filters .pick.on", has_text="Cômodos").count() == 1 and await a.locator(".filters .pick.on", has_text="Equipamentos").count() == 1, "both on by default")
        # 2.85.0: Agrupar por: with the rooms on, also Cômodo (the rooms in the order of the InventarIA, then Sem cômodo)
        ops = [t.strip() for t in await a.locator(".agrupar-seg button").all_inner_texts()]
        check(ops == ["Lista", "Prazo", "Cômodo"], f"Agrupar por: Lista, Prazo and Cômodo ({ops})")
        GR = "(el) => [...el.renderRoot.querySelectorAll('.search-list')].map((g) => [g.querySelector('.grp-h b').textContent.trim(), g.querySelectorAll('.item, .row').length, g.dataset.group])"
        n_lista = sum(x[1] for x in await a.evaluate(GR))
        await a.locator(".agrupar-seg button", has_text="Cômodo").click(); await pg.wait_for_timeout(350)
        gr = await a.evaluate(GR)
        check(all(g.startswith("comodo:") for _, _, g in gr) and gr[-1][0] == "Sem cômodo" and len(gr) >= 2 and sum(x[1] for x in gr) == n_lista, f"by room: the rooms, then Sem cômodo, the same items ({[(x[0], x[1]) for x in gr]})")
        coz = next((x for x in gr if x[0] == "Cozinha"), None)
        check(coz and coz[1] >= 1 and "Limpar a geladeira" in await a.evaluate("(el) => [...el.renderRoot.querySelectorAll('.search-list')].find((g) => g.querySelector('.grp-h b').textContent.trim() === 'Cozinha').innerText"), f"the task of the kitchen under Cozinha ({coz})")
        cx = await a.evaluate("(el) => [...el.renderRoot.querySelectorAll('.agrupar-seg button')].map((b) => { const r = b.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.top)]; })")
        check(len({tuple(c) for c in [(c[0], c[1]) for c in cx]} ) <= 3 and len({c[1] for c in cx}) == 1 and max(c[0] for c in cx) - min(c[0] for c in cx) <= 1, f"the three the same size, side by side ({cx})")
        await a.locator(".agrupar-seg").screenshot(path=f"{T}/agrupar.png")
        await a.locator(".agrupar-seg button", has_text="Lista").click(); await pg.wait_for_timeout(300)
        # 2.86.0: the link of a round of the CorrerIA: ?aba=buscar&comodo=<name> opens the Buscar by room, only that room open
        pg2 = await b.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2, color_scheme="dark")
        await pg2.add_init_script("try{localStorage.setItem('resolvia-mais-detalhes','true')}catch(e){}")  # 2.183.0: o Novo item com o Mais detalhes aberto
        await pg2.add_init_script("try{for(const k of ['incluir','agrupar','lista-agrupar','listas-agrupar'])if(localStorage.getItem(`resolvia-${k}-fechado`)===null)localStorage.setItem(`resolvia-${k}-fechado`,'false')}catch(e){}")
        pg2.set_default_timeout(8000)
        await pg2.goto("http://127.0.0.1:8099/?aba=buscar&comodo=cozinha"); await pg2.wait_for_timeout(2500)
        a2 = pg2.locator("resolvia-panel")
        estado = await a2.evaluate("(el) => [...el.renderRoot.querySelectorAll('.search-list')].map((g) => [g.querySelector('.grp-h b').textContent.trim(), !!g.querySelector('.grp-h[aria-expanded=\"true\"]')])")
        print("link:", estado, pg2.url, flush=True)
        check([n for n, _ in estado][:1] == ["Cozinha"], f"the link opens the Buscar grouped by room ({estado})")
        check([n for n, aberto in estado if aberto] == ["Cozinha"], f"only the room of the link open ({estado})")
        check("aba=" not in pg2.url and "comodo=" not in pg2.url, "the address is cleaned")
        await pg2.screenshot(path=f"{T}/link-comodo.png")
        await pg2.close()
        boxes = await a.locator(".filters .pick").evaluate_all("(els) => els.map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]; })")
        check(len({b[2] for b in boxes}) == 1 and boxes[0][1] == boxes[1][1] and boxes[2][1] == boxes[3][1] and boxes[0][0] == boxes[2][0] and boxes[1][0] == boxes[3][0], f"two by row, all the same width and aligned ({boxes})")
        await box.fill("ar-cond"); await pg.wait_for_timeout(300)
        t = await res(); check(found(t, "Limpar o filtro"), f"'ar-cond': the tasks of the Ar-condicionado ({[x[:30] for x in t]})")
        await pg.screenshot(path=f"{T}/search-equip.png")
        await box.fill("parede"); await pg.wait_for_timeout(300)
        t = await res(); check(found(t, "Limpar o filtro"), "by the zone of the equipment (Parede)")
        await box.fill("cozinha"); await pg.wait_for_timeout(300)
        t = await res(); check(found(t, "Limpar a geladeira") and found(t, "Comprar pão"), f"'cozinha': the tasks of the room ({[x[:30] for x in t]})")
        await box.fill("sala"); await pg.wait_for_timeout(300)
        t = await res(); check(found(t, "Limpar o filtro"), "'sala': by the room")
        await a.locator(".filters .pick", has_text="Cômodos").click(); await pg.wait_for_timeout(300)
        t = await res(); check(not found(t, "Limpar o filtro"), "Cômodos off: not by the room")
        await box.fill("ar-cond"); await pg.wait_for_timeout(300)
        await a.locator(".filters .pick", has_text="Equipamentos").click(); await pg.wait_for_timeout(300)
        t = await res(); check(not found(t, "Limpar o filtro"), "Equipamentos off: not by the equipment")
        await a.locator(".filters .pick", has_text="Cômodos").click(); await a.locator(".filters .pick", has_text="Equipamentos").click()
        # off: no room anywhere, and nothing goes to the CronologIA
        await a.locator(".tab", has_text="Mais").click(); await pg.wait_for_timeout(300)
        await a.locator(".more-row", has_text="Configurações").click(); await pg.wait_for_timeout(400)
        await pg.get_by_role("tab", name="Integrações", exact=True).click(); await pg.wait_for_timeout(400)
        await a.locator("#comodos input[aria-label='Usar cômodos']").uncheck(); await pg.wait_for_timeout(800)
        await a.evaluate("(el) => el._go('/buscar')"); await pg.wait_for_timeout(600)
        fl = [t.strip() for t in await a.locator(".filters .pick").all_inner_texts()]
        bx = await a.locator(".filters .pick").evaluate_all("(els) => els.map((e) => Math.round(e.getBoundingClientRect().width))")
        check(fl == ["Concluídos", "Serviços externos", "Equipamentos"] and bx[2] > bx[0] * 1.8, f"only Usar equipamentos on: Equipamentos alone, the whole row ({fl}, {bx})")
        await a.locator(".tab", has_text="Mais").click(); await pg.wait_for_timeout(300)
        await a.locator(".more-row", has_text="Configurações").click(); await pg.wait_for_timeout(400)
        await pg.get_by_role("tab", name="Integrações", exact=True).click(); await pg.wait_for_timeout(400)
        await a.locator("#comodos input[aria-label='Usar equipamentos']").uncheck(); await pg.wait_for_timeout(1200)
        await a.evaluate("(el) => el._go('/lista/todo.casa')"); await pg.wait_for_timeout(700)
        check(await a.locator(".tag.room").count() == 0, "off: no room or equipment tags")
        check("comodos" not in presence() and "equipamentos" not in presence(), "off: nothing for the CronologIA")
        await a.evaluate("(el) => el._go('/buscar')"); await pg.wait_for_timeout(600)
        fl = [t.strip() for t in await a.locator(".filters .pick").all_inner_texts()]
        check(fl == ["Concluídos", "Serviços externos"], f"off: no Cômodos nor Equipamentos in Incluir ({fl})")
        check([t.strip() for t in await a.locator(".agrupar-seg button").all_inner_texts()] == ["Lista", "Prazo"], "off: no Cômodo in Agrupar por")
        await box.fill("cozinha"); await pg.wait_for_timeout(300)
        t = await res(); check(not found(t, "Limpar a geladeira"), "off: not by the room")
        await a.locator(".filters").screenshot(path=f"{T}/search-off.png")
        check(not errs, f"no page errors {errs[:2]}")
        await b.close()
try: asyncio.run(main())
finally:
    for pr in procs: pr.kill()
print(f"{n_ok} checks passed" + (f", FAILED: {failed}" if failed else ""))
