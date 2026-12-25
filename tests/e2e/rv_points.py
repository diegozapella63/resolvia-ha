# ResolvIA 2.8.0: tasks worth points in the CronologIA scoreboard.
import os as _os
CRONOLOGIA = _os.environ.get("E2E_CRONOLOGIA", "")
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
GERENCIA = _os.environ.get("E2E_GERENCIA", "")
INVENTARIA = _os.environ.get("E2E_INVENTARIA", "")
FIX = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "fixtures")
import asyncio, subprocess, os, json, time, shutil, datetime, urllib.request
from playwright.async_api import async_playwright
SP = _os.environ["E2E_TMP"]
REPO = RESOLVIA
DATA, SHARE = f"{SP}/rvp-data", f"{SP}/rvp-share"
for d in (DATA, SHARE):
    shutil.rmtree(d, ignore_errors=True)
os.makedirs(f"{SHARE}/cronologia")
now_z = datetime.datetime.now(datetime.timezone.utc).isoformat().replace("+00:00", "Z")
json.dump({"app": "CronologIA", "versao": "1.6.0", "gravado_em": now_z, "placar": {"ativo": True, "periodo": "semana", "participantes": ["Davi", "Aurora"], "usuarios": {"u-davi": "Davi", "u-aurora": "Aurora"}}}, open(f"{SHARE}/cronologia/integracao.json", "w"))
env = dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT="8123", TZ="America/Sao_Paulo")
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=env, stdout=open(f"{SP}/rvp_fake.log", "w"), stderr=subprocess.STDOUT)
time.sleep(0.6)
appenv = dict(os.environ, TZ="America/Sao_Paulo", RESOLVIA_DEV="1", HA_WS_URL="ws://127.0.0.1:8123/api/websocket", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT="8099")
procs = {}
def start_app(user=None):
    if "app" in procs:
        procs["app"].terminate(); procs["app"].wait()
    e = dict(appenv, **({"RESOLVIA_DEV_USER_ID": user} if user else {}))
    procs["app"] = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=e, stdout=open(f"{SP}/rvp_app.log", "a"), stderr=subprocess.STDOUT)
    time.sleep(1.0)
start_app("u-davi")
URL = "http://127.0.0.1:8099/"
LISTAS = URL + "?aba=listas"  # 2.48.0: the app opens on Sugestões; these checks start on Listas
passed, failed = 0, []
def check(c, label):
    global passed
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: passed += 1
    else: failed.append(label)
def events(): return [e for e in json.loads(urllib.request.urlopen("http://127.0.0.1:8123/dev/events").read()) if e["event_type"] == "cronologia_pontos"]
def stored(): return json.load(open(f"{DATA}/resolvia.json"))
def presence(): return json.load(open(f"{SHARE}/resolvia/integracao.json"))
today = datetime.date.today().isoformat()
async def wait_for(fn, label, tries=40):
    for _ in range(tries):
        try:
            if (await fn()) if asyncio.iscoroutinefunction(fn) else fn(): return check(True, label)
        except Exception: pass
        await asyncio.sleep(0.25)
    check(False, label)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctxA = await b.new_context(viewport={"width": 412, "height": 892}, device_scale_factor=2, color_scheme="dark")
        await ctxA.add_init_script("try{localStorage.setItem('resolvia-mais-detalhes','true')}catch(e){}")  # 2.183.0: o Novo item com o Mais detalhes aberto
        ctxA.set_default_timeout(8000)
        ctxB = await b.new_context(viewport={"width": 412, "height": 892}, device_scale_factor=2, color_scheme="dark")
        await ctxB.add_init_script("try{localStorage.setItem('resolvia-mais-detalhes','true')}catch(e){}")  # 2.183.0: o Novo item com o Mais detalhes aberto
        ctxB.set_default_timeout(8000)
        A = await ctxA.new_page(); B = await ctxB.new_page()
        errs = []
        for pg in (A, B): pg.on("pageerror", lambda e: errs.append(str(e)))
        await A.goto(LISTAS); await A.wait_for_timeout(1500)
        # Mais › Integrações
        await A.locator(".tab", has_text="Mais").click(); await A.wait_for_timeout(400)
        await A.locator(".more-row", has_text="Configurações").click(); await A.wait_for_timeout(400)
        tabs = [t.strip() for t in await A.locator(".more-tabs button").all_inner_texts()]
        check(tabs == ["Integrações", "Dados", "Aparência", "Opções"], f"Integrações tab in place of IA, in Configurações ({tabs})")
        await A.get_by_role("tab", name="Integrações", exact=True).click(); await A.wait_for_timeout(600)
        rp = await A.locator("#recompensas").inner_text()
        check("Usar recompensas" in rp and "Conectado" not in rp and "Cada item pode valer pontos para quem concluir." in rp, "Recompensas starts off: only the switch (ResolvIA 2.13.0)")
        check(await A.locator("#leitura-ia").count() == 1, "IA in the same tab")
        sw = A.locator("#recompensas .switch input")
        check(not await sw.is_checked(), "points start off")
        await sw.check(); await A.wait_for_timeout(700)
        rp = await A.locator("#recompensas").inner_text()
        check("Conectado ao placar do CronologIA 1.6.0" in rp and "Davi × Aurora" in rp and "os pontos vão para Davi" in rp, "on: Recompensas shows the CronologIA scoreboard and who you are")
        await sw.uncheck(); await A.wait_for_timeout(700)
        await A.screenshot(path=f"{SP}/shots/rvp-integracoes.png")
        # off: no field in the item sheet
        await A.goto(LISTAS); await A.wait_for_timeout(1000)
        await A.locator(".list-card", has_text="Casa").click(); await A.wait_for_timeout(500)
        await A.locator(".items .item .it-body", has_text="Passar pano").click(); await A.wait_for_timeout(300)
        check(await A.locator(".sheet .flabel", has_text="Pontos").count() == 0, "no points field while off")
        await A.locator(".sheet .icon-btn[aria-label=Fechar]").click(); await A.wait_for_timeout(300)
        # turn on
        await A.locator(".tab", has_text="Mais").click(); await A.wait_for_timeout(300)
        await A.locator(".more-row", has_text="Configurações").click(); await A.wait_for_timeout(400)
        await A.get_by_role("tab", name="Integrações", exact=True).click(); await A.wait_for_timeout(400)
        await A.locator("#recompensas .switch input").check(); await A.wait_for_timeout(700)
        check(stored()["prefs"]["app"].get("points_on") is True, "switch saved")
        await wait_for(lambda: presence().get("pontos") == {}, "ResolvIA tells the CronologIA (no points yet)")
        # set +10 on Passar pano
        await A.goto(LISTAS); await A.wait_for_timeout(1000)
        await A.locator(".list-card", has_text="Casa").click(); await A.wait_for_timeout(500)
        await A.locator(".items .item .it-body", has_text="Passar pano").click(); await A.wait_for_timeout(400)
        check(await A.locator(".sheet .flabel", has_text="Pontos para quem concluir").count() == 1, "points field in the item sheet")
        # 2.80.0: the buttons lined up: the same width and height, in rows; 2.175.0 (RE-T21): Outro, alone in the last one, takes it
        # whole (it ended with a gap)
        pk = await A.locator(".sheet .pts-row .pick").evaluate_all("(bs) => bs.map((b) => { const r = b.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height), Math.round(r.left), b.scrollWidth > b.clientWidth + 1]; })")
        seis, outro = pk[:6], pk[-1]
        check(len(pk) == 7 and max(x[0] for x in seis) - min(x[0] for x in seis) <= 1 and len({x[1] for x in pk}) == 1 and len({x[2] for x in seis}) == 3 and not any(x[3] for x in pk), f"the point buttons: same size, lined up, nothing cut ({pk})")
        check(outro[2] == seis[0][2] and abs(outro[2] + outro[0] - max(x[2] + x[0] for x in seis)) <= 1, f"and the last one, alone, takes its whole line ({outro})")
        await A.locator(".sheet .pick", has_text="+10").click(); await A.wait_for_timeout(150)
        await A.locator(".sheet .pts-row").scroll_into_view_if_needed()
        await A.screenshot(path=f"{SP}/shots/rvp-sheet.png")
        await A.locator(".sheet .btn.primary").click(); await A.wait_for_timeout(700)
        check(stored()["points"] == {"todo.casa": {"passar pano na casa": 10}}, f"points saved ({stored().get('points')})")
        check(presence()["pontos"] == {"todo.casa": {"passar pano na casa": 10}}, "and published for the CronologIA")
        row = A.locator(".items .item", has_text="Passar pano")
        # 2.177.0 (RE-T33): the handle is only there with another item to change places with
        check(await row.locator(".grip").count() == 0, "alone in its group: no handle")
        await A.locator("resolvia-panel").evaluate("(el) => el._call('add_item', { item: 'Regar as plantas' }, 'todo.casa')"); await A.wait_for_timeout(800)
        # 2.125.1 (o dono: "se eu coloco os pontos, deve mostrar do lado +5 +150, etc... igual o cronologia e o correria
        # mostram"): the golden +N to the right of the name, before the handle, on the line of the name; not among the tags
        check((await row.locator(":scope > .pts").inner_text()).strip() == "+10" and await row.locator(".chips .pts").count() == 0, "+10 beside the name of the task (2.125.1)")
        geo = await row.evaluate("(r) => { const b = (s) => r.querySelector(s).getBoundingClientRect(); const p = b(':scope > .pts'), t = b('.it-text'), g = b('.grip'); return { p: [p.left, p.right, p.top], t: [t.right, t.top], g: g.left }; }")
        check(geo["p"][0] >= geo["t"][0] and geo["p"][1] <= geo["g"] + 1 and abs(geo["p"][2] - geo["t"][1]) <= 4, f"right of the name, before the handle, on its line ({geo})")
        ink = await row.locator(":scope > .pts").evaluate("(e) => getComputedStyle(e).color")
        check(ink == "rgb(242, 193, 78)", f"golden, like the CronologIA (dark theme: {ink})")
        # complete as Davi
        await row.locator(".check").click()
        await wait_for(lambda: any(e["data"].get("acao") == "somar" and e["data"].get("quem") == "Davi" and e["data"].get("pontos") == 10 and e["data"]["chave"].startswith("resolvia|todo.casa|") and e["data"]["chave"].endswith(today) for e in events()), "completing sends +10 for Davi to the CronologIA")
        toast = await A.locator(".toast").inner_text()
        check("Concluído por Davi · +10" in toast and "Foi Aurora" in toast, f"toast ({toast.strip()})")
        await A.screenshot(path=f"{SP}/shots/rvp-toast.png")
        await A.locator(".toast button", has_text="Foi Aurora").click()
        await wait_for(lambda: any(e["data"].get("acao") == "trocar" and e["data"].get("quem") == "Aurora" for e in events()), "Foi Aurora moves the points")
        # reopen
        await A.locator(".feitos > .grp-h").click(); await A.wait_for_timeout(300)
        await A.locator(".items .item.done", has_text="Passar pano").locator(".check").click()
        await wait_for(lambda: any(e["data"].get("acao") == "desfazer" for e in events()), "reopening takes the points back")
        # unknown user: asks who (the app again, now without a known Home Assistant user)
        start_app(None)
        await B.goto(LISTAS); await B.wait_for_timeout(1500)
        await B.locator(".list-card", has_text="Casa").click(); await B.wait_for_timeout(500)
        await B.locator(".items .item:not(.done)", has_text="Passar pano").locator(".check").click(); await B.wait_for_timeout(700)
        check("Quem fez?" in await B.locator(".sheet").inner_text(), "unknown user: asks who did it")
        await B.screenshot(path=f"{SP}/shots/rvp-who.png")
        n0 = len(events())
        await B.locator(".sheet .who-btn", has_text="Aurora").click()
        await wait_for(lambda: any(e["data"].get("acao") == "somar" and e["data"].get("quem") == "Aurora" for e in events()[n0:]), "the chosen person gets the points")
        # rename keeps the points
        start_app("u-davi")
        await A.goto(LISTAS); await A.wait_for_timeout(1000)
        await A.locator(".list-card", has_text="Casa").click(); await A.wait_for_timeout(500)
        await A.locator(".items .item .it-body", has_text="Trocar filtro").click(); await A.wait_for_timeout(400)
        await A.locator(".sheet .pick", has_text="+20").click()
        await A.locator(".sheet textarea").first.fill("Trocar filtro do ar da sala")
        await A.locator(".sheet .btn.primary").click(); await A.wait_for_timeout(800)
        check(stored()["points"]["todo.casa"].get("trocar filtro do ar da sala") == 20, "points set together with a rename")
        await A.locator(".items .item .it-body", has_text="Trocar filtro do ar da sala").click(); await A.wait_for_timeout(400)
        await A.locator(".sheet textarea").first.fill("Trocar filtro do ar")
        await A.locator(".sheet .btn.primary").click(); await A.wait_for_timeout(800)
        pts = stored()["points"]["todo.casa"]
        check(pts.get("trocar filtro do ar") == 20 and "trocar filtro do ar da sala" not in pts, f"rename moves the points ({pts})")
        # new item with points
        await A.locator(".tab.fab").click(); await A.wait_for_timeout(300)
        await A.locator(".sheet textarea").first.fill("Lavar a louça")
        await A.locator(".sheet").get_by_role("button", name="+5", exact=True).click()
        await A.locator(".sheet .btn.primary").click(); await A.wait_for_timeout(900)
        check(stored()["points"]["todo.casa"].get("lavar a louca") == 5, "points on a new item")
        # 2.125.1: a long name on the phone: the name breaks the line, the +150 stays whole beside it (it never shrinks)
        longo = "Lavar o quintal inteiro, varrer as folhas e recolher os brinquedos do cachorro"
        el = A.locator("resolvia-panel")
        await el.evaluate("(el, t) => el._call('add_item', { item: t }, 'todo.casa')", longo); await A.wait_for_timeout(800)
        await el.evaluate("(el, t) => el._setTaskPoints('todo.casa', t, 150)", longo); await A.wait_for_timeout(800)
        lrow = A.locator(".items .item", has_text="Lavar o quintal")
        g = await lrow.evaluate("(r) => { const b = (s) => r.querySelector(s).getBoundingClientRect(); const p = b(':scope > .pts'), t = b('.it-text'); return { txt: r.querySelector(':scope > .pts').textContent.trim(), p: [p.left, p.right, p.width], t: [t.right, t.height], row: r.getBoundingClientRect().right, lh: parseFloat(getComputedStyle(r.querySelector('.it-text')).lineHeight), wide: document.documentElement.scrollWidth - innerWidth }; }")
        check(g["txt"] == "+150" and g["p"][2] >= 46 and g["p"][0] >= g["t"][0] and g["p"][1] <= g["row"] and g["t"][1] > g["lh"] * 1.5 and g["wide"] <= 0, f"412 px, a long name: it breaks the line and +150 stays whole beside it ({g})")
        await lrow.scroll_into_view_if_needed(); await A.screenshot(path=f"{SP}/shots/rvp-pontos-lado.png")
        # the same on Agora (the rows of Comece por aqui and of the deadlines)
        await A.locator(".tab", has_text="Agora").click(); await A.wait_for_timeout(700)
        now = [t.strip() for t in await A.locator(".now-cards .item > .pts").all_inner_texts()]
        check("+20" in now, f"Agora: the points beside the name too (Trocar filtro do ar, for today: {now})")
        # Dados: the points go in the export
        snap = json.loads(urllib.request.urlopen(URL + "api/export/json").read())
        check(snap.get("points", {}).get("todo.casa", {}).get("lavar a louca") == 5, "points in the JSON export")
        # off again: nothing sent
        await A.locator(".tab", has_text="Mais").click(); await A.wait_for_timeout(300)
        await A.locator(".more-row", has_text="Configurações").click(); await A.wait_for_timeout(400)
        await A.get_by_role("tab", name="Integrações", exact=True).click(); await A.wait_for_timeout(400)
        await A.locator("#recompensas .switch input").uncheck(); await A.wait_for_timeout(700)
        check(presence()["pontos"] == {}, "off: nothing published")
        await A.goto(LISTAS); await A.wait_for_timeout(1000)
        await A.locator(".list-card", has_text="Casa").click(); await A.wait_for_timeout(500)
        check(await A.locator(".item > .pts").count() == 0 and await A.locator(".tag.pts").count() == 0, "off: no points on the rows (2.125.1)")
        n0 = len(events())
        await A.locator(".items .item:not(.done)", has_text="Lavar a louça").locator(".check").click(); await A.wait_for_timeout(1000)
        check(len(events()) == n0, "off: completing sends nothing")
        check(not errs, f"no page errors {errs}")
        await b.close()
try:
    asyncio.run(main())
finally:
    procs["app"].terminate(); fake.terminate()
print(f"{passed} checks passed" if not failed else f"{len(failed)} FAILED, {passed} passed")
