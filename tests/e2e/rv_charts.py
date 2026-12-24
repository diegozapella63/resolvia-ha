# ResolvIA 2.39.0: Mais › Gráficos, where the pending items are: by list (a split bar and a bar per list, the 6 with
# the most and "+2 listas"), by room and by equipment (only with Usar cômodos and Usar equipamentos on; a task with two
# equipments counts for both, and for both rooms), by deadline (only with Controlar prazos on) and Quem faz (Nós mesmos ×
# Serviço externo). A tap on a list opens it; on a room, an equipment or Serviço externo, Buscar with it; on a deadline,
# Prazos. Hidden lists and completed items out. Light and dark, 320 px to the computer, nothing past the edge.
# A real InventarIA runs beside (rooms and items).
# 2.159.0 (o dono: «gráficos que realmente importam, que tragam coisas boas ou ruins»): first the trend, from an invented
# history (historico_lib.py): the late ones over time (a line, green when going down), created × done per week, the age
# of the pending ones; after Por prazo, who did them and the repeated ones on time × late. Por lista with the late ones
# and the change in 7 days. The Resumo: the done of the last 7 days, no ring.
import os as _os
CRONOLOGIA = _os.environ.get("E2E_CRONOLOGIA", "")
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
GERENCIA = _os.environ.get("E2E_GERENCIA", "")
INVENTARIA = _os.environ.get("E2E_INVENTARIA", "")
import asyncio, json, os, subprocess, time, tempfile
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo
from playwright.async_api import async_playwright
from historico_lib import semear
SP = _os.environ["E2E_TMP"]; REPO = RESOLVIA; INV = INVENTARIA + "/inventario"
TZ = "America/Sao_Paulo"
T = tempfile.mkdtemp(prefix="rvg-", dir=SP)
DATA, SHARE, INVDATA = f"{T}/data", f"{T}/share", f"{T}/invdata"
for d in (DATA, SHARE, INVDATA): os.makedirs(d)
json.dump({"format": "inventario-casa", "schema": 1, "rev": 1, "items": [
    {"id": "sal-001", "room": "sala", "seq": 1, "zone": "Parede", "name": "Ar-condicionado", "details": "", "cat": "eletronicos", "qty": "1", "value": None, "photos": []},
    {"id": "coz-001", "room": "cozinha", "seq": 1, "zone": "", "name": "Geladeira", "details": "", "cat": "eletronicos", "qty": "1", "value": None, "photos": []},
    {"id": "coz-002", "room": "cozinha", "seq": 2, "zone": "", "name": "Fogão", "details": "", "cat": "eletronicos", "qty": "1", "value": None, "photos": []},
    {"id": "ban-001", "room": "banheiro", "seq": 1, "zone": "", "name": "Chuveiro", "details": "", "cat": "utilidades", "qty": "1", "value": None, "photos": []}], "rooms": [
    {"id": "cozinha", "code": "COZ", "name": "Cozinha", "order": 1, "cover": 0, "photos": []},
    {"id": "sala", "code": "SAL", "name": "Sala", "order": 2, "cover": 0, "photos": []},
    {"id": "banheiro", "code": "BAN", "name": "Banheiro", "order": 3, "cover": 0, "photos": []}]}, open(f"{INVDATA}/inventario.json", "w"))
# cômodos and equipamentos on (the tasks get their rooms, equipments and who does them below, as the item sheet saves them)
CASA = "todo.casa"
json.dump({"version": 1, "prefs": {"lists": {}, "app": {"rooms_on": True, "equips_on": True, "repeat_on": True}}}, open(f"{DATA}/resolvia.json", "w"))
# 2.162.0: the rooms and the equipments 7 days ago (Cozinha 1 → 3 today; Chuveiro 3 → 1)
semear(DATA, lugares7={"rc": {"cozinha": 1, "sala": 2, "banheiro": 1}, "ec": {"coz-001": 2, "sal-001": 1, "ban-001": 3}})
n_ok, failed = 0, []
def check(c, label):
    global n_ok
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: n_ok += 1
    else: failed.append(label)
procs = []
procs.append(subprocess.Popen(["python3", f"{INV}/app/server.py"], env=dict(os.environ, INV_DATA=INVDATA, INV_SHARE=f"{SHARE}/inventario", INV_SEED=f"{INV}/seed", INV_WEB=f"{INV}/app/web", INV_PORT="8097", INV_ALLOW="10.9.9.9", INV_URL_INTERNA="http://127.0.0.1:8097"), stdout=open(f"{T}/inv.log", "w"), stderr=subprocess.STDOUT))
procs.append(subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT="8123", FAKE_HA_EXTRA="1", TZ=TZ), stdout=open(f"{T}/fake.log", "w"), stderr=subprocess.STDOUT))
# the InventarIA (python) can take more than a second on a busy machine: the ResolvIA reads it once at the start
import urllib.request
for _ in range(100):
    try:
        urllib.request.urlopen("http://127.0.0.1:8097/", timeout=1); break
    except Exception as e:
        if getattr(e, "code", None): break  # it answered (even 403/404): it is up
        time.sleep(0.1)
time.sleep(1)
procs.append(subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ=TZ, RESOLVIA_DEV="1", HA_WS_URL="ws://127.0.0.1:8123/api/websocket", HA_REST_URL="http://127.0.0.1:8123/api", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT="8099"), stdout=open(f"{T}/app.log", "w"), stderr=subprocess.STDOUT))
time.sleep(1.5)
URL = "http://127.0.0.1:8099/"
LISTAS = URL + "?aba=listas"  # 2.48.0: the app opens on Sugestões; these checks start on Listas
WS = """(m) => new Promise((res) => { const ws = new WebSocket(location.origin.replace('http', 'ws') + '/ws'); ws.onopen = () => ws.send(JSON.stringify({ id: 1, ...m })); ws.onmessage = (e) => { const r = JSON.parse(e.data); if (r.id !== 1 || r.type !== 'result') return; ws.close(); res(r.success ? r.result : { __error: r.error }); }; })"""
day = lambda n: (datetime.now(ZoneInfo(TZ)) + timedelta(days=n)).strftime("%Y-%m-%d")
# what goes past the right edge of the screen
OVER = """(el) => {
  const W = window.innerWidth, bad = [];
  for (const e of el.renderRoot.querySelectorAll("main *")) {
    const r = e.getBoundingClientRect();
    if (r.width && r.right > W + 1) bad.push(e.tagName.toLowerCase() + "." + [...e.classList].join(".") + " " + Math.round(r.right));
  }
  if (document.documentElement.scrollWidth > W) bad.push("page " + document.documentElement.scrollWidth);
  return bad.slice(0, 4);
}"""
async def shot(pg, a, name):
    """The whole screen: the app scrolls inside <main>, so a viewport as tall as what it has."""
    vp = pg.viewport_size
    h = await a.evaluate("(el) => { const m = el.renderRoot.querySelector('main'); return m.scrollHeight + (window.innerHeight - m.clientHeight); }")
    await pg.set_viewport_size({"width": vp["width"], "height": max(vp["height"], h)}); await pg.wait_for_timeout(250)
    await pg.screenshot(path=f"{SP}/shots/{name}.png")
    await pg.set_viewport_size(vp); await pg.wait_for_timeout(150)
# the rows of a chart: [name, number, share, the word beside the name]
ROWS = """(el, id) => [...el.renderRoot.querySelectorAll(`#${id} .g-row`)].map((r) => [r.querySelector('.g-name b').textContent.trim(), +r.querySelector('.g-n').textContent,
  (r.querySelector('.g-pct') || {}).textContent || '', (r.querySelector('.g-name small') || {}).textContent || ''])"""
# the geometry of the rows of a chart: the left of the names, the left and right of the bars, the right of the numbers
GEO = """(el, id) => [...el.renderRoot.querySelectorAll(`#${id} .g-row`)].map((r) => { const b = r.querySelector('.g-bar').getBoundingClientRect(), n = r.querySelector('.g-name').getBoundingClientRect(), v = r.querySelector('.g-n').getBoundingClientRect();
  return [Math.round(n.left), Math.round(b.left), Math.round(b.right), Math.round(v.right), Math.round(r.querySelector('.g-bar i').getBoundingClientRect().width)]; })"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, color_scheme="dark", has_touch=True, timezone_id=TZ)
        ctx.set_default_timeout(8000)
        pg = await ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: m.type == "error" and errs.append(m.text))
        await pg.goto(LISTAS); await pg.wait_for_timeout(1500)
        ws = lambda m: pg.evaluate(WS, m)
        add = lambda summary, due=None: ws({"type": "call_service", "domain": "todo", "service": "add_item", "service_data": {"item": summary, **({"due_date": due} if due else {})}, "target": {"entity_id": CASA}})
        for s in ("Limpar a geladeira", "Limpar o filtro do ar", "Trocar a resistência do chuveiro", "Consertar a pia", "Trocar a lâmpada da sala"):
            await add(s)
        await add("Consertar o portão", day(10))
        await add("Levar o carro na revisão", day(3))
        # rooms; equipments (the server puts their rooms: two equipments, two rooms); who does it
        for s, rooms in (("Consertar a pia", ["cozinha"]), ("Trocar a lâmpada da sala", ["sala"])):
            await ws({"type": "resolvia/rooms/set", "entity_id": CASA, "summary": s, "rooms": rooms})
        for s, eq in (("Limpar a geladeira", ["coz-001"]), ("Limpar o filtro do ar", ["sal-001", "coz-001"]), ("Trocar a resistência do chuveiro", ["ban-001"])):
            r = await ws({"type": "resolvia/equips/set", "entity_id": CASA, "summary": s, "equips": eq})
        check(r.get("map", {}).get(CASA, {}).get("limpar o filtro do ar") == ["sala", "cozinha"], f"two equipments: their two rooms ({r.get('map')})")
        for s, who in (("Trocar a resistência do chuveiro", "Eletricista"), ("Consertar a pia", "Encanador"), ("Consertar o portão", True)):
            await ws({"type": "resolvia/external/set", "entity_id": CASA, "summary": s, "value": who})
        a = pg.locator("resolvia-panel")
        await a.evaluate("(el) => Promise.all([el._loadRooms(), el._loadExternal()])")
        await pg.wait_for_timeout(1200)
        view = lambda: a.evaluate("(el) => el._view().name")
        path = lambda: pg.evaluate("() => (history.state && history.state.rvPath) || ''")
        rows = lambda id: a.evaluate(ROWS, id)
        heads = lambda: a.locator(".g-panel .mais-head h2").all_inner_texts()
        async def menu():
            await a.evaluate("(el) => el._go('/mais')"); await pg.wait_for_timeout(450)
        async def charts():
            await menu()
            await a.locator(".more-row", has_text="Gráficos").click(); await pg.wait_for_timeout(600)

        # ---- the menu: Listas, Gráficos and, last, Configurações
        await menu()
        titles = [t.strip() for t in await a.locator(".more-row b").all_inner_texts()]
        check(titles == ["Listas", "Gráficos", "Relatório", "Configurações", "Sobre"], f"the menu: Listas, Gráficos, Relatório, Configurações and, last, Sobre ({titles})")
        line = (await a.locator(".more-row", has_text="Gráficos").locator(".mb > span").inner_text()).strip()
        check(line == "Itens pendentes por lista, cômodo, equipamento e prazo.", f"Gráficos: one line, with what is on ({line})")
        check(await a.locator(".more-row", has_text="Gráficos").locator(".mais-ic svg path").count() == 4, "Gráficos: the icon of bars")

        # ---- the screen
        await charts()
        check(await view() == "graficos" and await path() == "/graficos", f"Gráficos: its own screen ({await path()})")
        check((await a.locator(".page-title").inner_text()).strip() == "Gráficos" and (await a.locator(".brand-head .uplink").inner_text()).strip() == "Mais" and (await a.locator("nav .tab.on").inner_text()).strip() == "Mais", "title Gráficos, ‹ Mais at the top, Mais lit in the bar")
        check(await a.locator(".brand-head .status").count() == 0, "2.110.0: no line under the title")
        h = [x.strip() for x in await heads()]
        check(h == ["Resumo", "Atrasados ao longo do tempo", "Criados × concluídos por semana", "Idade dos itens pendentes", "Por lista", "Por cômodo", "Por equipamento", "Por prazo", "Concluídos por pessoa", "Repetidos: em dia × atrasados", "Quem faz"], f"the charts: the trend first ({h})")
        await pg.screenshot(path=f"{SP}/shots/rvg-top-dark.png")

        # ---- 2.159.0: the trend, from the history
        sinal = a.locator("#g-atrasadas-tempo .g-sinal")
        check((await sinal.inner_text()).strip() == "Diminuindo: 1 hoje, 2 há 7 dias" and "bom" in (await sinal.get_attribute("class")), f"Atrasados: going down, in green ({await sinal.inner_text()!r})")
        cor = await a.evaluate("(el) => [getComputedStyle(el.renderRoot.querySelector('#g-atrasadas-tempo .g-traco')).stroke, getComputedStyle(el.renderRoot.querySelector('#g-atrasadas-tempo .g-sinal')).color]")
        check(cor[0] == cor[1], f"the line in the color of its signal ({cor})")
        pts = await a.evaluate("(el) => el.renderRoot.querySelector('#g-atrasadas-tempo .g-traco').getAttribute('points').split(' ').length")
        check(pts == 36, f"a point a day: 35 days and today ({pts})")
        cols = await a.locator("#g-semanas .g-col").count()
        check(5 <= cols <= 8, f"Criados × concluídos: a pair of columns a week ({cols})")
        frase = (await a.locator("#g-semanas .g-sinal").inner_text()).strip()
        check(frase.startswith("A fila diminuiu:") and "bom" in (await a.locator("#g-semanas .g-sinal").get_attribute("class")), f"the queue shrinks, in green ({frase})")
        par = await a.evaluate("(el) => [...el.renderRoot.querySelectorAll('#g-semanas .g-col')].slice(-2, -1).map((c) => [...c.querySelectorAll('.g-col-bars i')].map((i) => getComputedStyle(i).backgroundColor))[0]")
        check(len(par) == 2 and par[0] != par[1], f"created and done in two colors ({par})")
        ir = await rows("g-idades")
        check(ir and ir[0][0] == "Até 7 dias", f"Idade dos itens pendentes: all new in the fake ({ir})")
        pr = await rows("g-pessoas")
        check([r[0] for r in pr] == ["Ana", "Beto", "Carla"] and pr[0][1] > pr[1][1], f"Concluídos por pessoa: the most first ({pr})")
        rp = await rows("g-repetidas")
        check([r[0] for r in rp] == ["Tirar o lixo", "Regar as plantas"] and rp[0][3] == "2 em dia · 2 atrasados", f"Repetidos: the most late first ({rp})")
        resumo = " ".join((await a.locator("#g-resumo .g-kpi").nth(1).inner_text()).split())
        check(resumo.split(" ", 1)[0].isdigit() and " em 7 dias · " in resumo, f"the Resumo: the done of 7 days, the created beside ({resumo})")
        check(await a.locator("#g-resumo .g-kpi-anel").count() == 0, "no ring in the Resumo")
        await a.locator("#g-atrasadas-tempo").screenshot(path=f"{SP}/shots/rvg-atrasadas-dark.png")
        await a.locator("#g-semanas").screenshot(path=f"{SP}/shots/rvg-semanas-dark.png")
        await a.locator("#g-repetidas").screenshot(path=f"{SP}/shots/rvg-repetidas-dark.png")

        # ---- Por lista: the 6 with the most, "+2 listas", a split bar in the colors of the lists
        lr = await rows("g-listas")
        check(len(lr) == 6 and lr[0][:2] == ["Casa", 10] and lr[1][:2] == ["Lista de compras", 3] and [r[1] for r in lr] == sorted([r[1] for r in lr], reverse=True), f"Por lista: the most first, 6 of them ({lr})")
        check(lr[0][3] == "1 atrasado · 2 a menos em 7 dias", f"Por lista: the late ones and the change in 7 days ({lr[0][3]})")
        # 2.162.0: the signal of each chart (o dono: «gráficos que importam»): what changed in 7 days, in its color
        async def faixa(id):
            s = a.locator(f"#{id} .g-sinal")
            return ((await s.inner_text()).strip(), (await s.get_attribute("class")).split()[-1]) if await s.count() else ("", "")
        fl = await faixa("g-listas")
        check(fl[0].startswith("Diminuindo em 7 dias: Casa −2") and fl[1] == "bom", f"Por lista: going down, in green ({fl})")
        more = a.locator("#g-listas .g-more")
        check((await more.locator(".g-more-t").inner_text()).strip() == "+2 listas" and (await more.locator(".g-n").inner_text()).strip() == "2", f"+2 listas, with their pending ({await more.inner_text()!r})")
        check(await a.locator("#g-listas .g-split i").count() == 7, "the split bar: the 6 lists and the rest")
        colors = await a.evaluate("(el) => [...el.renderRoot.querySelectorAll('#g-listas .g-row')].slice(0, 2).map((r) => [getComputedStyle(r.querySelector('.g-bar i')).backgroundColor, getComputedStyle(r.querySelector('.g-tile')).color])")
        seg = await a.evaluate("(el) => getComputedStyle(el.renderRoot.querySelector('#g-listas .g-split i')).backgroundColor")
        check(colors[0][0] != colors[1][0] and seg == colors[0][0], f"each list in its color, the same in the split bar ({colors}, {seg})")
        geo = await a.evaluate(GEO, "g-listas")
        check(len({g[0] for g in geo}) == 1 and len({g[1] for g in geo}) == 1 and len({g[2] for g in geo}) == 1 and len({g[3] for g in geo}) == 1, f"the names, the bars and the numbers lined up ({geo})")
        check(geo[0][4] > geo[1][4] > 0 and abs(geo[0][4] - (geo[0][2] - geo[0][1])) <= 1, f"the biggest fills its bar, the others in proportion ({[g[4] for g in geo]})")
        await more.click(); await pg.wait_for_timeout(300)
        check(len(await rows("g-listas")) == 8 and (await more.inner_text()).strip() == "Ver menos" and await more.get_attribute("aria-expanded") == "true", "+2 listas opens all 8; Ver menos")
        check(await a.locator("#g-listas .g-split i").count() == 8, "open: each list in the split bar")
        await more.click(); await pg.wait_for_timeout(300)
        check(len(await rows("g-listas")) == 6, "Ver menos: the 6 again")

        # ---- Por cômodo: from the rooms and the equipments (two equipments, two rooms); Sem cômodo below
        rr = await rows("g-rooms")
        check([r[:2] for r in rr] == [["Cozinha", 3], ["Sala", 2], ["Banheiro", 1]], f"Por cômodo: Cozinha 3 (pia, geladeira, filtro), Sala 2, Banheiro 1 ({rr})")
        check([r[3] for r in rr] == ["2 a mais em 7 dias", "", ""], f"Por cômodo: the change in 7 days beside the name, as in Por lista ({rr})")
        fr = await faixa("g-rooms")
        check(fr == ("Crescendo em 7 dias: Cozinha +2", "ruim"), f"Por cômodo: growing, in red ({fr})")
        foot = (await a.locator("#g-rooms .g-foot").inner_text()).strip()
        check(foot == "Sem cômodo: 17", f"Sem cômodo: the others ({foot})")
        # ---- Por equipamento: Fogão has nothing, so it is not there; the room beside the name
        er = await rows("g-equips")
        check([r[:2] for r in er] == [["Geladeira", 2], ["Ar-condicionado", 1], ["Chuveiro", 1]] and [r[3] for r in er] == ["Cozinha", "Sala", "Banheiro · 2 a menos em 7 dias"], f"Por equipamento: Geladeira 2, the tie in the order of the InventarIA, the room and the change beside ({er})")
        fe = await faixa("g-equips")
        check(fe == ("Diminuindo em 7 dias: Chuveiro −2", "bom"), f"Por equipamento: going down, in green ({fe})")
        check((await a.locator("#g-equips .g-foot").inner_text()).strip() == "Sem equipamento: 19", "Sem equipamento: the others")
        # ---- Por prazo: every pending item (2.175.0, RE-T06: the sum is the one of the Resumo, as in the Relatório; the items of
        # the lists without deadlines, as the Problem List, whose dates are information, are in Sem prazo; before, out)
        dr = await rows("g-prazos")
        check([r[:3] for r in dr] == [["Atrasados", 1, "5%"], ["Hoje", 1, "5%"], ["Próximos 7 dias", 2, "9%"], ["Mais adiante", 1, "4%"], ["Sem prazo", 17, "77%"]], f"Por prazo: late, today, 7 days, later, none, with the share, and the shares make 100 (2.177.0, RE-T37) ({dr})")
        pend = await a.evaluate("(el) => el._visible().reduce((n, l) => n + l.pending, 0)")
        check(sum(r[1] for r in dr) == pend, f"the sum: every pending item ({sum(r[1] for r in dr)}, {pend})")
        late = await a.evaluate("(el) => [getComputedStyle(el.renderRoot.querySelector('#g-prazos .g-row.k-late .g-bar i')).backgroundColor, getComputedStyle(el.renderRoot.querySelector('#g-prazos .g-row.k-today .g-bar i')).backgroundColor]")
        check(late[0] != late[1], f"late and today in their colors ({late})")
        check(await a.locator("#g-prazos div.g-row").count() == 1 and await a.locator("#g-prazos button.g-row").count() == 4, "Sem prazo is not a button (nothing to open)")
        fp = await faixa("g-prazos")
        check(fp == ("1 atrasado: 20% dos que têm prazo", "ruim"), f"Por prazo: the late ones, in red ({fp})")
        # ---- Quem faz
        wr = await rows("g-quem")
        check([r[:3] for r in wr] == [["Nós mesmos", 19, "86%"], ["Serviço externo", 3, "14%"]] and wr[1][3] == "Eletricista +1", f"Quem faz: Nós mesmos 19, Serviço externo 3 with who ({wr})")
        fq = await faixa("g-quem")
        check(fq == ("Nenhum serviço externo atrasado", "bom"), f"Quem faz: nobody from outside late, in green ({fq})")
        ext = await a.evaluate("(el) => getComputedStyle(el.renderRoot.querySelector('#g-quem .k-ext .g-bar i')).backgroundColor")
        tag = await a.evaluate("(el) => { const d = document.createElement('span'); d.className = 'tag ext'; el.renderRoot.querySelector('main').appendChild(d); const c = getComputedStyle(d).color; d.remove(); return c; }")
        check(ext == tag, f"Serviço externo in its color (the one of its tag) ({ext} {tag})")
        await a.locator("#g-rooms").screenshot(path=f"{SP}/shots/rvg-rooms-dark.png")
        await shot(pg, a, "rvg-390-dark")

        # ---- the AI knows the screen
        tela = await a.evaluate("(el) => el._chatScreen()")
        check(tela == "Mais › Gráficos (gráficos dos itens pendentes por lista, cômodo, equipamento e prazo)", f"the Conversa is told the screen ({tela})")

        # ---- a tap: a list opens it; a room, an equipment and Serviço externo open Buscar; a deadline, Prazos
        await a.locator("#g-listas .g-row", has_text="Casa").click(); await pg.wait_for_timeout(500)
        check(await view() == "list" and await a.evaluate("(el) => el._view().id") == CASA, "Casa: the list opens")
        await pg.go_back(); await pg.wait_for_timeout(450)
        check(await view() == "graficos", "Back: Gráficos again")
        await a.locator("#g-rooms .g-row", has_text="Cozinha").click(); await pg.wait_for_timeout(600)
        found = [t.split("\n")[0].strip() for t in await a.locator(".panel.items .item .it-text").all_inner_texts()]
        check(await view() == "search" and await a.locator("input[data-q='buscar']").input_value() == "Cozinha" and {"Consertar a pia", "Limpar a geladeira", "Limpar o filtro do ar"} <= set(found), f"Cozinha: Buscar with it, the tasks of the kitchen ({found})")
        await pg.go_back(); await pg.wait_for_timeout(450)
        await a.locator("#g-equips .g-row", has_text="Geladeira").click(); await pg.wait_for_timeout(600)
        found = [t.split("\n")[0].strip() for t in await a.locator(".panel.items .item .it-text").all_inner_texts()]
        check(await a.locator("input[data-q='buscar']").input_value() == "Geladeira" and {"Limpar a geladeira", "Limpar o filtro do ar"} <= set(found), f"Geladeira: Buscar with it ({found})")
        await pg.go_back(); await pg.wait_for_timeout(450)
        await a.locator("#g-quem .g-row", has_text="Serviço externo").click(); await pg.wait_for_timeout(600)
        found = sorted(t.split("\n")[0].strip() for t in await a.locator(".panel.items .item .it-text").all_inner_texts())
        check(found == ["Consertar a pia", "Consertar o portão", "Trocar a resistência do chuveiro"], f"Serviço externo: Buscar finds the 3 ({found})")
        await pg.go_back(); await pg.wait_for_timeout(450)
        await a.locator("#g-prazos .g-row", has_text="Atrasados").click(); await pg.wait_for_timeout(500)
        check(await view() == "home", "Atrasados: Sugestões, the start (2.48.0)")
        await pg.go_back(); await pg.wait_for_timeout(450)
        check(await view() == "graficos", "and Back: Gráficos")

        # ---- completed out: the sink is fixed
        pia = next(i for i in (await ws({"type": "todo/item/list", "entity_id": CASA}))["items"] if i["summary"] == "Consertar a pia")
        await ws({"type": "call_service", "domain": "todo", "service": "update_item", "service_data": {"item": pia["uid"], "status": "completed"}, "target": {"entity_id": CASA}})
        await pg.wait_for_timeout(900)
        rr = await rows("g-rooms")
        wr = await rows("g-quem")
        check(rr[0][:2] == ["Cozinha", 2] and wr[1][:2] == ["Serviço externo", 2], f"a task completed: out of the charts ({rr[0]}, {wr[1]})")
        # ---- a hidden list: out (7 lists, no "+")
        await a.evaluate("(el) => el._saveListPrefs('todo.avisos', { hidden: true })"); await pg.wait_for_timeout(800)
        lr = await rows("g-listas")
        check(len(lr) == 7 and "Avisos do condomínio" not in [r[0] for r in lr] and await a.locator("#g-listas .g-more").count() == 0, f"a hidden list is not counted; 7 lists, all shown ({[r[0] for r in lr]})")
        await pg.screenshot(path=f"{SP}/shots/rvg-hidden-dark.png")

        # ---- the options off: no chart of what is off (Usar cômodos, Usar equipamentos, Controlar prazos)
        await a.evaluate("(el) => el._go('/config')"); await pg.wait_for_timeout(700)
        await a.locator("#comodos input[aria-label='Usar cômodos']").uncheck(); await pg.wait_for_timeout(1500)
        await charts()
        h = [x.strip() for x in await heads()]
        check(h == ["Resumo", "Atrasados ao longo do tempo", "Criados × concluídos por semana", "Idade dos itens pendentes", "Por lista", "Por equipamento", "Por prazo", "Concluídos por pessoa", "Repetidos: em dia × atrasados", "Quem faz"], f"Usar cômodos off: no Por cômodo ({h})")
        er = await rows("g-equips")
        check([r[3] for r in er] == ["", "", "2 a menos em 7 dias"], f"... and no room beside the equipments (the change stays) ({er})")
        await menu()
        line = (await a.locator(".more-row", has_text="Gráficos").locator(".mb > span").inner_text()).strip()
        check(line == "Itens pendentes por lista, equipamento e prazo.", f"the line of the menu too ({line})")
        await a.evaluate("(el) => el._go('/config')"); await pg.wait_for_timeout(700)
        await a.locator("#comodos input[aria-label='Usar equipamentos']").uncheck(); await pg.wait_for_timeout(1500)
        await a.evaluate("(el) => el._go('/config/opcoes')"); await pg.wait_for_timeout(600)
        await a.locator("input[aria-label='Controlar prazos']").uncheck(); await pg.wait_for_timeout(800)
        await charts()
        h = [x.strip() for x in await heads()]
        check(h == ["Resumo", "Criados × concluídos por semana", "Idade dos itens pendentes", "Por lista", "Concluídos por pessoa", "Repetidos: em dia × atrasados", "Quem faz"], f"Usar equipamentos and Controlar prazos off: no line of the late ones, no Por prazo ({h})")
        await menu()
        line = (await a.locator(".more-row", has_text="Gráficos").locator(".mb > span").inner_text()).strip()
        check(line == "Itens pendentes por lista.", f"the menu: only by list ({line})")
        await charts()
        await shot(pg, a, "rvg-off-dark")
        # all on again for the sizes below
        await a.evaluate("(el) => el._saveAppPrefs({ due_off: null, rooms_on: true, equips_on: true })"); await pg.wait_for_timeout(400)
        await a.evaluate("(el) => el._refreshRooms()"); await pg.wait_for_timeout(1200)
        await a.evaluate("(el) => el._saveListPrefs('todo.avisos', { hidden: null })"); await pg.wait_for_timeout(600)

        # ---- 2.165.2 (o dono: «falei para você fazer a ordem dos cards igual do resolvia que fica direto na aba lá embaixo
        # num botão ordem dos cards»; «Tem que ficar na aba no botão lá debaixo»): o botão Ordem dos cartões no fim dos
        # Gráficos abre a janela do Agora, cada cartão com a alça e a chave Mostrar; arrastar o Por lista para o alto e
        # desligar a Idade dos itens pendentes; recarregada a página, os Gráficos seguem (o servidor guarda)
        await a.evaluate("(el) => el._go('/config/opcoes')"); await pg.wait_for_timeout(800)
        check(await a.locator("#graficos-ordem").count() == 0 and "Ordem dos cartões" not in await a.locator(".page").first.inner_text(), "Configurações › Opções: no Gráficos card any more")
        await a.evaluate("(el) => el._go('/graficos')"); await pg.wait_for_timeout(900)
        btn = a.locator(".page .now-order")
        last = await a.evaluate("(el) => { const p = el.shadowRoot.querySelector('.page'); return p.lastElementChild.className; }")
        check(await btn.count() == 1 and (await btn.inner_text()).strip() == "Ordem dos cartões" and "now-order" in last, f"Gráficos: the Ordem dos cartões button, the last thing of the tab ({last})")
        ag = await a.evaluate("(el) => { const b = el.shadowRoot.querySelector('.page .now-order'); const s = getComputedStyle(b); return [s.minHeight, s.fontWeight, s.fontSize, b.className].join('|'); }")
        await btn.scroll_into_view_if_needed(); await pg.screenshot(path=f"{SP}/shots/rvg-ordem-botao-390.png")
        await btn.click(); await pg.wait_for_timeout(700)
        box = a.locator(".sheet")
        check((await box.locator("h3").first.inner_text()).strip() == "Ordem dos cartões" and "A ordem dos Gráficos e quais cartões aparecem, para todos da casa." in await box.inner_text(), "the sheet of Agora: Ordem dos cartões and the line")
        names = [" ".join(t.split()) for t in await box.locator(".nc-row .label").all_inner_texts()]
        check(len(names) == 11 and names[:2] == ["Resumo", "Atrasados ao longo do tempo"] and await box.locator(".nc-row .grip").count() == 11 and await box.locator("input[aria-label='Mostrar Por lista']").count() == 1,
              f"the 11 cards, each with the grip and the switch ({names})")
        await box.locator(".nc-row").first.evaluate("(r) => r.scrollIntoView({ block: 'center' })"); await pg.wait_for_timeout(300)
        grip = await box.locator(".nc-row[data-card=listas] .grip").bounding_box()
        top = await box.locator(".nc-row").first.bounding_box()
        await pg.mouse.move(grip["x"] + grip["width"] / 2, grip["y"] + grip["height"] / 2); await pg.mouse.down()
        await pg.mouse.move(grip["x"] + grip["width"] / 2, top["y"] + 4, steps=14); await pg.mouse.up(); await pg.wait_for_timeout(900)
        names = [" ".join(t.split()) for t in await box.locator(".nc-row .label").all_inner_texts()]
        check(names[:2] == ["Por lista", "Resumo"], f"dragged by the grip: Por lista on top ({names[:3]})")
        await box.locator("input[aria-label='Mostrar Idade dos itens pendentes']").uncheck(); await pg.wait_for_timeout(900)
        check(await box.locator(".nc-row.off[data-card=idades]").count() == 1, "the hidden one dimmed")
        check(await box.locator(".now-reset:enabled").count() == 1, "an order of its own: Voltar à ordem de sempre can be pressed")
        await pg.screenshot(path=f"{SP}/shots/rvg-ordem-390.png")
        # the same button as the one at the end of Agora
        await a.locator(".sheet .icon-btn[aria-label='Fechar']").click(); await pg.wait_for_timeout(500)
        await a.evaluate("(el) => el._go('')"); await pg.wait_for_timeout(900)
        ag2 = await a.evaluate("(el) => { const b = el.shadowRoot.querySelector('.page .now-order'); if (!b) return ''; const s = getComputedStyle(b); return [s.minHeight, s.fontWeight, s.fontSize, b.className].join('|'); }")
        check(ag2 == ag, f"the same look as the one of Agora ({ag} / {ag2})")
        await pg.reload(); await pg.wait_for_timeout(2000)
        await a.evaluate("(el) => el._go('/graficos')"); await pg.wait_for_timeout(1000)
        h = [x.strip() for x in await heads()]
        check(h[:3] == ["Por lista", "Resumo", "Atrasados ao longo do tempo"] and "Idade dos itens pendentes" not in h and len(h) == 10, f"after a reload: Por lista first, no Idade dos itens pendentes ({h})")
        await a.evaluate("(el) => el._saveAppPrefs({ charts_order: null, charts_hidden: null })"); await pg.wait_for_timeout(600)
        await a.evaluate("(el) => el._go('/graficos')"); await pg.wait_for_timeout(700)
        h = [x.strip() for x in await heads()]
        check(h[:2] == ["Resumo", "Atrasados ao longo do tempo"] and len(h) == 11, f"back to the usual order ({h[:3]}, {len(h)})")

        # ---- light and dark, from 320 px to the computer: nothing wider than the screen
        await ctx.close()
        for scheme in ("light", "dark"):
            ctx = await b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, color_scheme=scheme, has_touch=True, timezone_id=TZ)
            ctx.set_default_timeout(8000)
            pg = await ctx.new_page()
            pg.on("pageerror", lambda e: errs.append(str(e)))
            await pg.goto(LISTAS); await pg.wait_for_timeout(1800)
            a = pg.locator("resolvia-panel")
            await a.evaluate("(el) => el._go('/graficos')"); await pg.wait_for_timeout(700)
            check(len(await a.locator(".g-panel:not(#g-resumo)").all()) == 10, f"{scheme}: the ten charts")
            # 2.151.0: o Resumo com um ícone em cada cartão (2.159.0: sem o anel, os Concluídos são os de 7 dias)
            kp = await a.evaluate("(el) => [...el.renderRoot.querySelectorAll('#g-resumo .g-kpi')].map((k) => !!k.querySelector('.g-kpi-ic svg'))")
            check(len(kp) == 4 and all(kp), f"{scheme}: the Resumo with an icon on each card ({kp})")
            for w in (320, 390, 1200):
                await pg.set_viewport_size({"width": w, "height": 844 if w < 1000 else 900}); await pg.wait_for_timeout(400)
                over = await a.evaluate(OVER)
                check(not over, f"{scheme} {w} px: nothing past the edge {over}")
                geo = await a.evaluate(GEO, "g-equips")
                check(len({g[1] for g in geo}) == 1 and len({g[2] for g in geo}) == 1 and len({g[3] for g in geo}) == 1, f"{scheme} {w} px: the bars and the numbers lined up ({geo})")
                # the word beside a name (the room of an equipment, who does it): whole, below the name when it does not fit (2.177.0)
                cut = await a.evaluate("(el) => [...el.renderRoot.querySelectorAll('.g-name small')].filter((s) => { const n = s.parentElement.getBoundingClientRect(), r = s.getBoundingClientRect(); return r.top < n.bottom - 1 && (r.right > n.right + 1 || s.scrollWidth > s.clientWidth + 1); }).map((s) => s.textContent)")
                check(not cut, f"{scheme} {w} px: the word beside a name never cut {cut}")
                if w >= 1000:
                    boxes = {i: await a.locator(f"#{i}").bounding_box() for i in ("g-atrasadas-tempo", "g-semanas", "g-idades", "g-listas", "g-rooms", "g-equips", "g-prazos", "g-pessoas", "g-repetidas", "g-quem")}
                    xs = sorted({round(bx["x"]) for bx in boxes.values()})
                    check(len(xs) == 2 and len({round(bx["width"]) for bx in boxes.values()}) == 1 and boxes["g-atrasadas-tempo"]["y"] == min(bx["y"] for bx in boxes.values()), f"{scheme} computer: two columns of the same width, the trend first ({boxes})")
                    lado = boxes["g-atrasadas-tempo"], boxes["g-semanas"]
                    check(abs(lado[0]["y"] - lado[1]["y"]) < 1 and abs(lado[0]["height"] - lado[1]["height"]) < 1, f"{scheme} computer: the line and the columns side by side, the same height ({lado})")
                    # 2.109.0: os Gráficos têm a linha deles na barra lateral (antes, o Mais)
                    cur = await a.locator(".side-link[aria-current='page']").inner_text()
                    check(cur.strip() == "Gráficos", f"{scheme} computer: Gráficos lit in the sidebar ({cur.strip()})")
                    # 2.165.2: a Ordem dos cartões no computador, um cartão por linha (como a do Agora)
                    await a.locator(".page .now-order").click(); await pg.wait_for_timeout(500)
                    xs2 = await a.evaluate("(el) => [...el.renderRoot.querySelectorAll('.sheet .nc-row')].map((r) => Math.round(r.getBoundingClientRect().x))")
                    check(len(xs2) == 11 and len(set(xs2)) == 1, f"{scheme} computer: Ordem dos cartões, one card per line ({sorted(set(xs2))}, {len(xs2)})")
                    await shot(pg, a, f"rvg-ordem-{w}-{scheme}")
                    await a.locator(".sheet .icon-btn[aria-label='Fechar']").click(); await pg.wait_for_timeout(400)
                await shot(pg, a, f"rvg-{w}-{scheme}")
            await ctx.close()
        check(not errs, f"no page errors {errs[:3]}")
        await b.close()
try: asyncio.run(main())
finally:
    for pr in procs: pr.kill()
print(f"{n_ok} checks passed" if not failed else f"{len(failed)} FAILED, {n_ok} passed")
