# 2.175.0: the Catálogo, a list and Tarefas: the app keeps its color inside a list (RE-T08), one Selecionar for both (RE-T13), of which list each row is (RE-T14), the card of a list (RE-T16), Concluídos as the last group (RE-T22), each person in their color in Gráficos (FA-X09) and the house without lists (RE-T04).
import os as _os
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
import asyncio, datetime, json, os, shutil, subprocess, time, urllib.request
from playwright.async_api import async_playwright
SP = _os.environ["E2E_TMP"]
REPO = RESOLVIA
HA_PORT = _os.environ.get("E2E_HA_PORT", "8123")
APP_PORT = _os.environ.get("E2E_APP_PORT", "8099")
TZ = "America/Sao_Paulo"
DATA, SHARE = f"{SP}/rvt-data", f"{SP}/rvt-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True)
os.makedirs(f"{SHARE}/cronologia"); os.makedirs(f"{SP}/shots", exist_ok=True)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT=HA_PORT, FAKE_HA_EXTRA="1", TZ=TZ), stdout=open(f"{SP}/rvt_fake.log", "a"), stderr=subprocess.STDOUT)
time.sleep(0.6)
# a routine of the CronologIA in Casa (the row with the lock) and the people with their colors
js = """const ws = new WebSocket('ws://127.0.0.1:%s/api/websocket'); ws.onmessage = (e) => { const m = JSON.parse(e.data);
 if (m.type === 'auth_required') ws.send(JSON.stringify({type:'auth', access_token:'test'}));
 else if (m.type === 'auth_ok') ws.send(JSON.stringify({id:1, type:'todo/item/list', entity_id:'todo.casa'}));
 else if (m.id === 1) { console.log(JSON.stringify(m.result.items)); ws.close(); } };""" % HA_PORT
CASA = json.loads(subprocess.check_output(["node", "-e", js]).decode())
uid = lambda nome: next(i["uid"] for i in CASA if i["summary"] == nome)
json.dump({"app": "CronologIA", "versao": "1.221.0", "gravado_em": datetime.datetime.now(datetime.timezone.utc).isoformat().replace("+00:00", "Z"), "placar": {"ativo": True, "periodo": "semana", "participantes": ["Ana", "Beto"], "usuarios": {"u-ana": "Ana", "u-beto": "Beto"}},
           "espelho": {"todo.casa": {uid("Passar pano na casa"): {"pontos": 10, "tipo": "rotina"}}}, "pessoas": [{"nome": "Ana", "pet": False, "cor": "menta"}, {"nome": "Beto", "pet": False, "cor": "lilas"}]}, open(f"{SHARE}/cronologia/integracao.json", "w"))
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ=TZ, RESOLVIA_DEV="1", RESOLVIA_DEV_USER_ID="u-ana", HA_WS_URL=f"ws://127.0.0.1:{HA_PORT}/api/websocket", HA_REST_URL=f"http://127.0.0.1:{HA_PORT}/api", HA_TOKEN="test", BRASILAPI_URL="http://127.0.0.1:9", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT=APP_PORT), stdout=open(f"{SP}/rvt_app.log", "a"), stderr=subprocess.STDOUT)
time.sleep(1.0)
URL = f"http://127.0.0.1:{APP_PORT}/"
def dev(method, path, body=None):
    req = urllib.request.Request(f"http://127.0.0.1:{HA_PORT}{path}", method=method, data=json.dumps(body).encode() if body is not None else None)
    return urllib.request.urlopen(req).status
hoje = datetime.date.today()
dia = lambda n: (hoje + datetime.timedelta(days=n)).isoformat()
LONGO = "Manutenção do apartamento da praia, da garagem e do depósito"
dev("POST", "/dev/list", {"entity_id": "todo.praia", "name": LONGO, "features": 127, "items": ["Trocar a fechadura", "Pintar a grade"]})
passed, failed = 0, []
def check(c, label):
    global passed
    label = label.replace("\n", " ")
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: passed += 1
    else: failed.append(label)
TAMANHOS = [(390, 844, "light"), (390, 844, "dark"), (320, 700, "light"), (320, 700, "dark"), (1000, 800, "light"), (1000, 800, "dark"), (1280, 860, "light"), (1280, 860, "dark")]
COR = "(el) => getComputedStyle(el.renderRoot.querySelector('.root, .app, main') || el).getPropertyValue('--rv-accent').trim()"
FORA = "() => document.documentElement.scrollWidth > innerWidth"

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        errs = []
        async def abre(w=390, h=844, cor="light"):
            ctx = await b.new_context(viewport={"width": w, "height": h}, device_scale_factor=2, color_scheme=cor, has_touch=w < 1000, timezone_id=TZ)
            await ctx.add_init_script("try{localStorage.setItem('resolvia-mais-detalhes','true')}catch(e){}")  # 2.183.0: o Novo item com o Mais detalhes aberto
            ctx.set_default_timeout(9000)
            # 2.173.0: na primeira vez, no celular, os Filtros e o Agrupar por começam fechados: aqui, abertos
            await ctx.add_init_script("try{for(const k of ['incluir','agrupar','lista-agrupar','listas-agrupar'])if(localStorage.getItem(`resolvia-${k}-fechado`)===null)localStorage.setItem(`resolvia-${k}-fechado`,'false')}catch(e){}")
            pg = await ctx.new_page()
            pg.on("pageerror", lambda e: errs.append(str(e)))
            await pg.goto(URL); await pg.locator("resolvia-panel .page-title").wait_for()
            return pg
        pg = await abre()
        a = pg.locator("resolvia-panel")
        async def go(path):
            await a.evaluate("(el, p) => el._go(p)", path); await pg.wait_for_timeout(500)
        async def fotos(nome, tamanhos=TAMANHOS, inteira=False):
            for w, h, cor in tamanhos:
                await pg.emulate_media(color_scheme=cor); await pg.set_viewport_size({"width": w, "height": h}); await pg.wait_for_timeout(400)
                check(not await pg.evaluate(FORA), f"{nome} {w} px {cor}: nothing wider than the screen")
                await pg.screenshot(path=f"{SP}/shots/rvt-{nome}-{w}-{'claro' if cor == 'light' else 'escuro'}.png", full_page=inteira)
            await pg.emulate_media(color_scheme="light"); await pg.set_viewport_size({"width": 390, "height": 844}); await pg.wait_for_timeout(300)
        ws = lambda *msgs: pg.evaluate("""(msgs) => new Promise((res) => { const ws = new WebSocket(location.origin.replace('http','ws') + '/ws'); let n = 0; ws.onopen = () => msgs.forEach((m, k) => ws.send(JSON.stringify({id: k + 1, ...m}))); ws.onmessage = (e) => { if (JSON.parse(e.data).type === 'result' && ++n === msgs.length) { ws.close(); res(); } }; })""", list(msgs))
        muda = lambda eid, item, **k: {"type": "call_service", "domain": "todo", "service": "update_item", "service_data": {"item": item, **k}, "target": {"entity_id": eid}}
        por = lambda eid, item, **k: {"type": "call_service", "domain": "todo", "service": "add_item", "service_data": {"item": item, **k}, "target": {"entity_id": eid}}
        await ws({"type": "resolvia/prefs/set_app", "prefs": {"points_on": True}}, {"type": "resolvia/prefs/set_list", "entity_id": "todo.casa", "prefs": {"color": "azul"}},
                 por("todo.casa", "Podar a jabuticabeira", due_date=dia(-3), description="A tesoura está no depósito"), por("todo.casa", "Lavar as janelas", due_date=dia(0)), por("todo.praia", "Conferir o gás", due_date=dia(-1)), por("todo.praia", "Pagar o condomínio", due_date=dia(0)), por("todo.casa", "Comprar o presente da Ana"), por("todo.casa", "Regar as plantas"))
        await pg.wait_for_timeout(1200)  # the history has to see them pending first
        uids = await pg.evaluate("""() => new Promise((res) => { const ws = new WebSocket(location.origin.replace('http','ws') + '/ws'); ws.onopen = () => ws.send(JSON.stringify({id: 1, type: 'todo/item/list', entity_id: 'todo.casa'})); ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.type === 'result') { ws.close(); res(Object.fromEntries(m.result.items.map((i) => [i.summary, i.uid]))); } }; })""")
        await ws(muda("todo.casa", uids["Comprar o presente da Ana"], status="completed"), muda("todo.casa", uids["Regar as plantas"], status="completed"))  # by the uid, as the screen
        await pg.reload(); await a.locator(".page-title").wait_for(); await pg.wait_for_timeout(900)

        # ---- the Catálogo: the whole name, the pending ones only in the number, no dot alone at the end of a line
        await go("/minhas-listas")
        nomes = await a.locator(".list-card .lc-title").evaluate_all("(els) => els.map((e) => [e.textContent, e.scrollWidth <= e.clientWidth + 1 && getComputedStyle(e).textOverflow !== 'ellipsis'])")
        check(LONGO in [n for n, _ in nomes] and all(ok for _, ok in nomes), f"every name whole ({[n for n, ok in nomes if not ok]})")
        praia = a.locator(".list-card", has_text=LONGO)
        check((await praia.locator(".lc-num").inner_text()).strip() == "4" and "pendente" not in await praia.inner_text(), "the pending ones only in the number")
        check([x.strip() for x in await praia.locator(".tag").all_inner_texts()] == ["1 atrasado", "1 hoje"], f"late and today in words ({await praia.locator('.tag').all_inner_texts()})")
        fora = a.locator(".list-card", has_text="CalDAV")
        check((await fora.locator(".lc-num").inner_text()).strip() == "–" and await fora.locator(".lc-main").evaluate("(e) => getComputedStyle(e.closest('.list-card')).opacity") == "1", "a list that does not answer: a dash, and its words not faded")
        await fotos("catalogo", inteira=True)

        # ---- inside a list, the app keeps its color
        await go("/agora")
        cor = await a.evaluate(COR)
        await go("/lista/todo.casa")
        check(cor and await a.evaluate(COR) == cor, f"the color of the app inside a list ({cor}, {await a.evaluate(COR)})")
        ic = await a.locator(".detail-head .page-ic").evaluate("(e) => getComputedStyle(e).getPropertyValue('--c').trim()")
        check(ic.lower() == "#62b5ff" and await a.locator(".progress .bar > i").evaluate("(e) => getComputedStyle(e).backgroundColor") == "rgb(98, 181, 255)", f"the color of the list in its icon and in the line of the progress ({ic})")
        check(await a.locator(".grp-h .tile").first.evaluate("(e) => getComputedStyle(e).getPropertyValue('--c').trim().toLowerCase()") != "#62b5ff", "the groups are not in the color of the list")
        # ---- Concluídos: the last group
        feitos = a.locator(".feitos > .grp-h")
        check((await feitos.inner_text()).split() == ["Concluídos", "2", "itens"] and await a.locator(".list-grp").last.evaluate("(e) => e.classList.contains('feitos')"), f"Concluídos is the last group ({await feitos.inner_text()!r})")
        par = await a.evaluate("(el) => { const [x, y] = [el.renderRoot.querySelector('.list-grp:not(.feitos) .grp-h'), el.renderRoot.querySelector('.feitos .grp-h')].map((h) => { const c = h.closest('.panel').getBoundingClientRect(), t = h.querySelector('.tile').getBoundingClientRect(), b = getComputedStyle(h.querySelector('b')); return [Math.round(t.left - c.left), Math.round(t.width), b.fontSize, b.fontWeight, getComputedStyle(h.closest('.panel')).marginTop]; }); return JSON.stringify([x, y]); }")
        x, y = json.loads(par)
        check(x[:4] == y[:4], f"with the same head as the others ({x}, {y})")
        await fotos("lista", inteira=True)
        await feitos.click(); await pg.wait_for_timeout(300)
        check(await a.locator(".feitos .item.done").count() == 2 and await a.locator(".feitos .limpar").count() == 1, "open: the two done ones, and Limpar at the end")
        vao = await a.evaluate("(el) => { const f = el.renderRoot.querySelector('.feitos'), l = f.querySelector('.limpar').getBoundingClientRect(), c = f.getBoundingClientRect(), i = [...f.querySelectorAll('.item')].pop().getBoundingClientRect(); return [Math.round(l.top - i.bottom), Math.round(c.bottom - l.bottom), Math.round(l.left - c.left), Math.round(c.right - l.right)]; }")
        check(8 <= vao[0] <= 20 and 14 <= vao[1] <= 22 and abs(vao[2] - vao[3]) <= 1, f"Limpar the whole width, with room around ({vao})")
        await a.locator(".feitos").scroll_into_view_if_needed()
        await fotos("concluidos", [(390, 844, "light"), (320, 700, "dark"), (1000, 800, "light"), (1280, 860, "dark")], inteira=True)
        await feitos.click(); await pg.wait_for_timeout(200)

        # ---- Selecionar in the list: the same page, the routine of the CronologIA with the lock and out of Todos
        await a.locator(".res-head .text-btn", has_text="Selecionar").click(); await pg.wait_for_timeout(300)
        linhas = a.locator(".item.selecting")
        check(await linhas.count() == 5 and await a.locator(".item.selecting.locked", has_text="Passar pano").count() == 1, f"five pending, the routine of the CronologIA locked ({await linhas.count()})")
        await a.locator(".sel-head .text-btn", has_text="Todos").click(); await pg.wait_for_timeout(200)
        check((await a.locator(".sel-head .res-n").inner_text()).strip() == "4 selecionados" and await a.locator(".item.selecting.locked.picked").count() == 0, f"Todos: four ({await a.locator('.sel-head .res-n').inner_text()})")
        await a.locator(".item.selecting.locked").evaluate("(e) => e.scrollIntoView({ block: 'center', behavior: 'instant' })")  # fora de baixo da barra
        await a.locator(".item.selecting.locked").click(force=True); await pg.wait_for_timeout(200)  # aria-disabled
        check("Vem do CronologIA" in await a.locator(".toast").inner_text() and await a.locator(".item.selecting.locked.picked").count() == 0, "a tap on it says why")
        barra = await a.locator(".sel-bar .btn").evaluate_all("(els) => els.map((e) => { const r = e.getBoundingClientRect(); return [e.textContent.trim(), Math.round(r.width), Math.round(r.height), Math.round(r.top)]; })")
        check([x[0] for x in barra] == ["Apagar", "Mover", "Alterar"] and len({x[3] for x in barra}) == 1 and max(x[1] for x in barra) - min(x[1] for x in barra) <= 1, f"Apagar, Mover and Alterar, the same size ({barra})")
        await pg.wait_for_timeout(4200)
        await fotos("selecionar")
        await a.locator(".sel-head .icon-btn").click(); await pg.wait_for_timeout(300)
        check(await a.locator(".item.selecting").count() == 0 and await feitos.count() == 1, "× leaves: Concluídos are back")

        # ---- Tarefas by Prazo: each row says its list
        await go("/buscar")
        await a.locator(".agrupar-seg button", has_text="Prazo").click(); await pg.wait_for_timeout(400)
        semlista = await a.locator(".search-list .item").evaluate_all("(els) => els.filter((e) => !e.querySelector('.tag.list')).map((e) => e.textContent.trim())")
        check(await a.locator(".search-list .item").count() > 8 and not semlista, f"each row with its list ({semlista})")
        n = lambda t: int(t.split()[0])
        atras = n(await a.locator('.search-list[data-group="prazo:late"] .grp-n').inner_text())
        await fotos("tarefas-prazo", [(390, 844, "light"), (320, 700, "dark"), (1000, 800, "dark"), (1280, 860, "light")])
        await a.locator(".agrupar-seg button", has_text="Lista").click(); await pg.wait_for_timeout(300)
        check(await a.locator(".search-list .tag.list").count() == 0, "by Lista the group already says it")
        await go("/agora")
        check(n((await a.locator('[data-card="late"] .mh-count').inner_text())) == atras, f"the same late ones as in the Agora ({atras})")

        # ---- Gráficos: each person in their color (Ana on the screen of the app, Beto on the one of Home Assistant)
        dev("POST", "/dev/item", {"entity_id": "todo.casa", "uid": uid("Pagar conta de luz"), "status": "completed", "user_id": "u-beto"})
        await pg.wait_for_timeout(900)
        await go("/graficos"); await pg.wait_for_timeout(700)
        cores = await a.locator("#g-pessoas .g-row").evaluate_all("(els) => els.map((e) => [e.querySelector('b').textContent.trim(), getComputedStyle(e.querySelector('.g-bar i')).backgroundColor])")
        check(dict(cores) == {"Ana": "rgb(78, 211, 166)", "Beto": "rgb(185, 155, 255)"}, f"Ana in mint and Beto in lilac, as in the CronologIA ({cores})")
        prazo = await a.locator("#g-prazos .g-row .g-n").all_inner_texts()
        pend = await a.evaluate("(el) => el._visible().reduce((n, l) => n + l.pending, 0)")
        check(sum(int(x) for x in prazo) == pend, f"Por prazo adds up to the pending ones ({prazo}, {pend})")
        await a.locator("#g-pessoas").scroll_into_view_if_needed()
        await fotos("graficos", [(390, 844, "light"), (1280, 860, "dark")])

        # ---- every list off: where to turn them on
        ids = await a.evaluate("(el) => el._L.map((l) => l.id)")
        await ws(*[{"type": "resolvia/prefs/set_list", "entity_id": i, "prefs": {"hidden": True}} for i in ids])
        await pg.reload(); await a.locator(".page-title").wait_for(); await go("/agora")
        check("Nenhuma lista ativa" in await a.locator(".sem-lista").inner_text(), "every list off: it says so")
        await fotos("desligadas", [(390, 844, "light")])
        await a.locator(".sem-lista .btn").click(); await pg.wait_for_timeout(400)
        check(await a.locator(".page-title").inner_text() == "Listas", "and goes to Mais › Listas")
        # ---- the house without lists
        for i in ids: dev("DELETE", f"/dev/list/{i}")
        await pg.wait_for_timeout(900)
        for tela, titulo in (("/agora", "Agora"), ("/buscar", "Tarefas"), ("/minhas-listas", "Catálogo")):
            await go(tela)
            t = " ".join((await a.locator(".page").inner_text()).split())
            # 2.179.0: no Agora, o «Vamos começar» igual nos 8 apps
            diz = "Vamos começar Crie a primeira lista da casa. Nova lista" if titulo == "Agora" else "Crie a primeira lista Nova lista"
            check(diz in t and "Tudo em dia" not in t, f"{titulo} without lists ({t})")
            await fotos(f"semlista-{titulo.lower().replace('á', 'a')}", TAMANHOS if titulo == "Agora" else [(390, 844, "dark"), (1280, 860, "light")])
        for tela, nome in (("/graficos", "graficos"), ("/relatorio", "relatorio")):
            await go(tela)
            check("Os números aparecem com a primeira lista." in await a.locator(".page").inner_text() and await a.locator(".rep-tools").count() == 0, f"{nome} without lists says when they come")
            await fotos(f"semlista-{nome}", [(390, 844, "light"), (1280, 860, "dark")])
        await go("/agora")
        await a.locator(".tab.fab").click(); await pg.wait_for_timeout(400)
        check("Nova lista" in await a.locator(".sheet .sheet-head h3").inner_text(), "the + creates the list")
        await a.locator(".sheet textarea, .sheet input").first.fill("Casa nova"); await a.locator(".sheet .btn.primary").click(); await pg.wait_for_timeout(1500)
        check(await a.locator(".sheet").count() == 0 and await a.evaluate("(el) => el._L.map((l) => l.name)") == ["Casa nova"], f"and it is there ({await a.evaluate('(el) => el._L.map((l) => l.name)')})")
        # ---- who does not administer Home Assistant
        dev("DELETE", f"/dev/list/{await a.evaluate('(el) => el._L[0].id')}")
        await asyncio.sleep(1.2)
        moldura = "<!doctype html><meta name='viewport' content='width=device-width'><body style='margin:0'><script>const h = document.createElement('home-assistant'); h.hass = { user: { name: 'Beto', is_admin: false } }; document.body.appendChild(h);</script><iframe id='q' src='/' style='border:0;width:100vw;height:100vh;display:block'></iframe>"
        await pg.route("**/moldura", lambda rota: rota.fulfill(status=200, content_type="text/html; charset=utf-8", body=moldura))
        await pg.goto(URL + "moldura")
        q = pg.frame_locator("#q").locator("resolvia-panel")
        await q.locator(".page-title").wait_for(); await pg.wait_for_timeout(500)
        t = " ".join((await q.locator(".page").inner_text()).split())
        check("Crie a primeira lista Quem administra o Home Assistant pode criar." in t and await q.locator(".sem-lista .btn").count() == 0, f"who does not administer knows who creates it ({t})")
        await fotos("semlista-beto", [(390, 844, "light")])
        check(not errs, f"no page errors {errs[:3]}")
        await b.close()
try:
    asyncio.run(main())
finally:
    for x in (app, fake): x.terminate()
print(f"{passed} checks passed" if not failed else f"{len(failed)} FAILED, {passed} passed")
import sys; sys.exit(1 if failed else 0)
