# ResolvIA 2.168.0 (o dono: "se eu clico em expandir, o scroll sobe e some o uso da ia, tendo que ir no scroll de novo, pq?
# parece um bug geral nos apps"): o título do cartão tocado fica no mesmo lugar da tela, no meio e no fim da página (o
# sempular.js, o mesmo do MemorIA e do EconomIA; o modelo é o cr_sempular da CronologIA). No fim da página, fechar encurta a
# página: a folga embaixo segura o título, e sai quando o cartão abre de novo. Computador e celular.
import os as _os
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
import asyncio, os, subprocess, time, shutil
from playwright.async_api import async_playwright
SP = _os.environ["E2E_TMP"]; REPO = RESOLVIA
HA_PORT = _os.environ.get("E2E_HA_PORT", "8123")
APP_PORT = _os.environ.get("E2E_APP_PORT", "8099")
URL = f"http://127.0.0.1:{APP_PORT}/"
DATA, SHARE = f"{SP}/rvsp-data", f"{SP}/rvsp-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
n_ok, failed = 0, []
def check(c, label):
    global n_ok
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: n_ok += 1
    else: failed.append(label)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT=HA_PORT, TZ="America/Sao_Paulo"), stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
time.sleep(0.6)
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ="America/Sao_Paulo", RESOLVIA_DEV="1", HA_WS_URL=f"ws://127.0.0.1:{HA_PORT}/api/websocket", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT=APP_PORT), stdout=open(f"{SP}/rvsp_app.log", "w"), stderr=subprocess.STDOUT)
time.sleep(1.2)

SEL = ".panel.dobra > .mais-head"
# a caixa que rola em volta dos cartões (a mesma conta do sempular.js), e os títulos à vista
JS = """window.__sp = { caixa(h) { for (let n = h; n; ) { n = n.parentElement || (n.parentNode && n.parentNode.host) || null;
    if (!n || n === document.body || n === document.documentElement) break; const o = getComputedStyle(n).overflowY;
    if ((o === 'auto' || o === 'scroll') && n.scrollHeight > n.clientHeight) return n; } return document.scrollingElement; },
  heads(el, sel) { return [...el.renderRoot.querySelectorAll(sel)].filter((h) => h.getBoundingClientRect().height > 0); },
  rola(el, sel) { const h = this.heads(el, sel)[0]; const p = this.caixa(h); return [Math.round(p.scrollTop), Math.round(p.scrollHeight - p.clientHeight)]; },
  calmo(el, sel) { return new Promise((ok) => { let ant = '', iguais = 0, n = 0; const olha = () => { const H = this.heads(el, sel);
    const p = H.length ? this.caixa(H[0]) : document.scrollingElement;
    const agora = p.scrollHeight + ':' + p.scrollTop + ':' + H.map((x) => Math.round(x.getBoundingClientRect().top)).join(',');
    iguais = agora === ant ? iguais + 1 : 0; ant = agora; if (iguais >= 4 || ++n > 80) ok(iguais >= 4); else setTimeout(olha, 120); }; olha(); }); } };"""
TOPO = "(el, i) => Math.round(window.__sp.heads(el, '" + SEL + "')[i].getBoundingClientRect().top)"
FOLGA = "() => { const f = window.semPular._estado().folga; return f ? f.px : 0; }"

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        errs, folgas = [], []
        for w, h, path in ((1150, 800, "/config/integracoes"), (1150, 800, "/graficos"), (390, 844, "/config/integracoes")):
            ctx = await b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1, has_touch=w < 1000)
            ctx.set_default_timeout(8000)
            pg = await ctx.new_page()
            pg.on("pageerror", lambda e: errs.append(str(e)))
            await pg.goto(URL); await pg.wait_for_timeout(1500)
            a = pg.locator("resolvia-panel")
            await pg.evaluate(JS)
            await a.evaluate("(el, p) => el._go(p)", path)
            await a.evaluate("(el, s) => window.__sp.calmo(el, s)", SEL)
            nome = f"{path} {w}px"

            async def tocar(i):
                x, y = await a.evaluate("(el, [s, i]) => { const r = window.__sp.heads(el, s)[i].getBoundingClientRect(); return [r.left + 24, r.top + r.height / 2]; }", [SEL, i])
                alvo = await a.evaluate("(el, [s, i, x, y]) => { const t = el.renderRoot.elementFromPoint(x, y); return !!t && window.__sp.heads(el, s)[i].contains(t); }", [SEL, i, x, y])
                check(alvo, f"{nome}: o título {i} está à vista, nada por cima dele")
                await pg.mouse.click(x, y)
                await pg.wait_for_timeout(1100)  # o título fica preso por 1 s
                await a.evaluate("(el, s) => window.__sp.calmo(el, s)", SEL)

            n = await a.evaluate("(el, s) => window.__sp.heads(el, s).length", SEL)
            check(n >= 3, f"{nome}: cartões que fecham ({n})")
            # no meio da página: fechar e abrir não mexe o título
            i = n // 2
            await a.evaluate("(el, [s, i]) => window.__sp.heads(el, s)[i].scrollIntoView({ block: 'center' })", [SEL, i])
            await a.evaluate("(el, s) => window.__sp.calmo(el, s)", SEL)
            y0 = await a.evaluate(TOPO, i); await tocar(i)
            y1 = await a.evaluate(TOPO, i); await tocar(i)
            y2 = await a.evaluate(TOPO, i)
            check(abs(y1 - y0) < 2 and abs(y2 - y0) < 2, f"{nome}: no meio, fechar e abrir sem pular ({y0}, {y1}, {y2})")
            # no fim da página: o último cartão aberto à vista
            await a.evaluate("(el, s) => { const p = window.__sp.caixa(window.__sp.heads(el, s)[0]); p.scrollTop = p.scrollHeight; }", SEL)
            await a.evaluate("(el, s) => window.__sp.calmo(el, s)", SEL)
            r0 = await a.evaluate("(el, s) => window.__sp.rola(el, s)", SEL)
            vis = await a.evaluate("""(el, s) => window.__sp.heads(el, s).map((h, i) => [i, h.getBoundingClientRect(), h.parentElement.classList.contains('fechada')])
              .filter(([, r, f]) => !f && r.top > 60 && r.bottom < innerHeight - 40).map(([i]) => i)""", SEL)
            check(r0[0] >= r0[1] - 1 and bool(vis), f"{nome}: no fim da página ({r0}), um cartão aberto à vista ({vis})")
            if vis:
                k = vis[-1]
                y0 = await a.evaluate(TOPO, k); await tocar(k)
                y1 = await a.evaluate(TOPO, k); f1 = await pg.evaluate(FOLGA); r1 = await a.evaluate("(el, s) => window.__sp.rola(el, s)", SEL)
                await tocar(k)
                y2 = await a.evaluate(TOPO, k); f2 = await pg.evaluate(FOLGA)
                check(abs(y1 - y0) < 2 and abs(y2 - y0) < 2, f"{nome}: no fim, fechar e abrir sem pular ({y0}, {y1}, {y2})")
                # no computador, os cartões em duas colunas: fechar um nem sempre encurta a página (aí não precisa de folga)
                curta = r1[1] - f1 < r0[0] - 1
                folgas.append(f1)
                check((f1 > 0) == curta and f2 == 0, f"{nome}: a folga embaixo só quando a página encurta, e sai quando o cartão abre ({f1}, {f2}; {r0}, {r1})")
            await ctx.close()
        check(any(folgas), f"a folga segurou o título no fim da página em algum caso ({folgas})")
        check(not errs, f"no page errors {errs[:3]}")
        await b.close()
try: asyncio.run(main())
finally:
    app.kill(); fake.kill()
print(f"{n_ok} checks passed" if not failed else f"{len(failed)} FAILED, {n_ok} passed")
