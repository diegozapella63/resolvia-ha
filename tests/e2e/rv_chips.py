# ResolvIA 2.20.1: the choices of the item forms (Prazo, Repete, Lista) are buttons of the same width, like the EconomIA.
# 2.175.0 (RE-T21, o dono: "botões devem ocupar a largura inteira da tela"): the same width in each line, and every line ends at
# the edge: the ones left over in the last line share it (it ended with a gap).
import os as _os
CRONOLOGIA = _os.environ.get("E2E_CRONOLOGIA", "")
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
GERENCIA = _os.environ.get("E2E_GERENCIA", "")
INVENTARIA = _os.environ.get("E2E_INVENTARIA", "")
FIX = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "fixtures")
import asyncio, subprocess, os, json, time, shutil, urllib.request, urllib.error
from playwright.async_api import async_playwright
SP = _os.environ["E2E_TMP"]
REPO = RESOLVIA
DATA, SHARE = f"{SP}/rvc-data", f"{SP}/rvc-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True)
os.makedirs(SHARE)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT="8123"), stdout=open(f"{SP}/rvc_fake.log", "w"), stderr=subprocess.STDOUT)
time.sleep(0.6)
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ="America/Sao_Paulo", RESOLVIA_DEV="1", HA_WS_URL="ws://127.0.0.1:8123/api/websocket", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT="8099"), stdout=open(f"{SP}/rvc_app.log", "w"), stderr=subprocess.STDOUT)
time.sleep(1.2)
passed, failed = 0, []
def check(c, label):
    global passed
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: passed += 1
    else: failed.append(label)
def stored(): return json.load(open(f"{DATA}/resolvia.json"))
def extract():
    try:
        urllib.request.urlopen(urllib.request.Request("http://127.0.0.1:8099/api/extract", data=json.dumps({"text": "leite, ovos"}).encode(), method="POST", headers={"content-type": "application/json"}))
        return 200
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read() or b"{}").get("code")
async def wait_for(fn, label, tries=40):
    for _ in range(tries):
        try:
            if (await fn()) if asyncio.iscoroutinefunction(fn) else fn(): return check(True, label)
        except Exception: pass
        await asyncio.sleep(0.25)
    check(False, label)
async def lines(row, sel):
    """The widths of the buttons of each line, and the ones that end far from the edge of the row."""
    return await row.evaluate("""(g, sel) => { const dir = g.getBoundingClientRect().right, ls = new Map(); for (const e of g.querySelectorAll(sel)) { const r = e.getBoundingClientRect(), k = Math.round(r.top); ls.set(k, [...(ls.get(k) || []), r]); }
      return [[...ls.values()].map((l) => l.map((r) => Math.round(r.width))), [...ls.values()].filter((l) => Math.abs(dir - l.at(-1).right) > 1.5).length]; }""", sel)
def iguais(ls): return len(ls) > 0 and all(len(set(l)) == 1 for l in ls) and len({l[0] for l in ls[:-1]}) <= 1 and all(l[0] >= ls[0][0] for l in ls)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2, color_scheme="dark")
        await pg.add_init_script("try{localStorage.setItem('resolvia-mais-detalhes','true')}catch(e){}")  # 2.183.0: o Novo item com o Mais detalhes aberto
        pg.set_default_timeout(8000)
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://127.0.0.1:8099/?aba=listas"); await pg.wait_for_timeout(1500)
        await pg.locator(".tab.fab").click(); await pg.wait_for_timeout(700)
        sh = pg.locator(".sheet")
        rows = sh.locator(".chip-row.grid")
        n = await rows.count()
        check(n >= 2, f"Adicionar: the choices are grids ({n})")
        for i in range(n):
            w, gaps = await lines(rows.nth(i), ".pick")
            check(iguais(w) and max(len(l) for l in w) <= 3 and gaps == 0, f"row {i}: buttons of the same width in each line, up to the edge ({w}, {gaps})")
        await pg.screenshot(path=f"{SP}/shots/rvc-add.png", full_page=True)
        await sh.locator(".icon-btn[aria-label='Fechar']").first.click(); await pg.wait_for_timeout(400)
        # Editar item: Lista (2.69.0: sem o "(mover)")
        await pg.locator(".list-card", has_text="Casa").click(); await pg.wait_for_timeout(600)
        await pg.locator(".item .it-body").first.click(); await pg.wait_for_timeout(700)
        lst = sh.locator(".chip-row.grid").last
        w, gaps = await lines(lst, ".pick.list")
        check(sum(map(len, w)) >= 2 and iguais(w) and gaps == 0, f"Editar: Lista buttons of the same width in each line, up to the edge ({w}, {gaps})")
        await pg.screenshot(path=f"{SP}/shots/rvc-edit.png")
        check(not errs, f"no page errors {errs}")
        await b.close()
try:
    asyncio.run(main())
finally:
    app.terminate(); fake.terminate()
print(f"{passed} checks passed" if not failed else f"{len(failed)} FAILED, {passed} passed")
