# ResolvIA 2.149.0 (o dono: "alguns lugares não mostram o botão de voltar quando baixa do scroll: relatório do resolvia,
# configurações, parece que nada do resolvia tem"): the panel draws nothing before it has the Home Assistant connection,
# so the teclas.js found no <main> when it started and the «Ir para o começo» (PADROES.md) was never made. Now the
# teclas.js follows the <main> of now: after scrolling, in the Configurações and in the Relatório, the round button
# (44 px, «Ir para o começo») shows at the bottom right; the tap goes back to the top. The F1 puts the focus on the
# Procurar of the screen (the Configurações have one).
import os as _os
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
import asyncio, os, subprocess, time, shutil
from playwright.async_api import async_playwright
SP = _os.environ["E2E_TMP"]; REPO = RESOLVIA
HA_PORT = _os.environ.get("E2E_HA_PORT", "8123")
APP_PORT = _os.environ.get("E2E_APP_PORT", "8099")
URL = f"http://127.0.0.1:{APP_PORT}/"
DATA, SHARE = f"{SP}/rvrl-data", f"{SP}/rvrl-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
os.makedirs(f"{SP}/shots", exist_ok=True)
n_ok, failed = 0, []
def check(c, label):
    global n_ok
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: n_ok += 1
    else: failed.append(label)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT=HA_PORT, TZ="America/Sao_Paulo"), stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
time.sleep(0.6)
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ="America/Sao_Paulo", RESOLVIA_DEV="1", RESOLVIA_DEV_USER_ID="u-ana", HA_WS_URL=f"ws://127.0.0.1:{HA_PORT}/api/websocket", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT=APP_PORT), stdout=open(f"{SP}/rvrl_app.log", "w"), stderr=subprocess.STDOUT)
time.sleep(1.2)

# the button and the scroll of the <main>, in the Shadow DOM of the panel
ESTADO = """() => { const r = document.querySelector('resolvia-panel').renderRoot, m = r.querySelector('main'),
  b = m && m.querySelector(':scope > .mwg-topo'); if (!b) return null; const s = getComputedStyle(b), q = b.getBoundingClientRect();
  return {visivel: s.visibility === 'visible' && s.opacity === '1', nome: b.getAttribute('aria-label'), w: q.width, h: q.height,
          direita: innerWidth - q.right, fundo: innerHeight - q.bottom, barra: innerHeight - m.getBoundingClientRect().bottom, topo: m.scrollTop, alto: m.scrollHeight - m.clientHeight, botoes: r.querySelectorAll('.mwg-topo').length}; }"""


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--lang=pt-BR"])
        for w, h in ((390, 640), (1280, 640)):
            ctx = await b.new_context(viewport={"width": w, "height": h}, locale="pt-BR", timezone_id="America/Sao_Paulo")
            ctx.set_default_timeout(8000)
            pg = await ctx.new_page(); errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            await pg.goto(URL); await pg.wait_for_timeout(1800)
            a = pg.locator("resolvia-panel")
            e = await pg.evaluate(ESTADO)
            check(e is not None and e["botoes"] == 1, f"{w}: the button is in the <main> after the panel connects ({e})")
            for tela in ("Configurações", "Relatório de pendências"):
                await a.evaluate("(el) => el._go('/mais')"); await pg.wait_for_timeout(400)
                linha = a.locator(".more-row", has_text=tela).first
                if await linha.is_visible(): await linha.click()
                else: await a.evaluate("(el) => el._go('/relatorio')")  # no computador, só na barra lateral
                await pg.wait_for_timeout(900)
                e = await pg.evaluate(ESTADO)
                check(e and e["alto"] > 200, f"{w} › {tela}: the screen scrolls ({e and e['alto']})")
                check(e and not e["visivel"], f"{w} › {tela}: at the top, hidden")
                await pg.evaluate("() => { const m = document.querySelector('resolvia-panel').renderRoot.querySelector('main'); m.style.scrollBehavior = 'auto'; m.scrollTop = m.scrollHeight; }")
                await pg.wait_for_timeout(500)
                e = await pg.evaluate(ESTADO)
                check(e and e["visivel"] and e["nome"] == "Ir para o começo" and round(e["w"]) == 44 and round(e["h"]) == 44, f"{w} › {tela}: after scrolling, the «Ir para o começo» of 44 px ({e})")
                # 1.116.1 do CorrerIA (o dono: "O voltar proctop sempre deve ficar bem no finalzinho"): 12 px acima da barra
                # de baixo no celular; no computador, sem a barra embaixo, 24 px do fim
                quer = (e["barra"] + 12) if e and e["barra"] > 0 else 24
                check(e and abs(e["fundo"] - quer) <= 1, f"{w} › {tela}: right above the bottom bar ({e and e['fundo']} px from the end, the bar {e and e['barra']} px)")
                await pg.screenshot(path=f"{SP}/shots/rv_rolagem_{w}_{'cfg' if tela.startswith('C') else 'rel'}.png")
                await a.locator("main > .mwg-topo").click()
                try:  # a volta é suave (smooth): no GitHub, mais lenta que 900 ms
                    await pg.wait_for_function("() => document.querySelector('resolvia-panel').renderRoot.querySelector('main').scrollTop < 2", timeout=5000)
                except Exception:
                    pass
                e = await pg.evaluate(ESTADO)
                check(e and e["topo"] < 2, f"{w} › {tela}: the tap goes back to the top ({e and e['topo']})")
            # F1: the Procurar of the Configurações
            await a.evaluate("(el) => el._go('/mais')"); await pg.wait_for_timeout(300)
            await a.locator(".more-row", has_text="Configurações").first.click(); await pg.wait_for_timeout(700)
            await pg.keyboard.press("F1"); await pg.wait_for_timeout(200)
            foco = await pg.evaluate("() => { const f = document.querySelector('resolvia-panel').renderRoot.activeElement; return f && (f.getAttribute('placeholder') || f.tagName); }")
            check(foco == "Procurar", f"{w}: the F1 goes to the Procurar ({foco})")
            if w >= 1000:
                # F6, Ctrl+< and Ctrl+> (o dono: "o CTRL > e o CTRL < deve rapidamente acionar os botões de abrir tudo e
                # fechar tudo, o F6 também"): the cards of the Configurações
                ABERTOS = "() => [...document.querySelector('resolvia-panel').renderRoot.querySelectorAll('.panel > .mais-head[aria-expanded]')].filter(h => h.getClientRects().length).map(h => h.getAttribute('aria-expanded'))"
                await pg.keyboard.press("Control+Comma"); await pg.wait_for_timeout(500)
                hs = await pg.evaluate(ABERTOS)
                check(len(hs) > 1 and all(x == "false" for x in hs), f"{w}: the Ctrl+< closes every card ({hs})")
                await pg.keyboard.press("Control+Shift+Period"); await pg.wait_for_timeout(500)
                hs = await pg.evaluate(ABERTOS)
                check(hs and all(x == "true" for x in hs), f"{w}: the Ctrl+> opens every card ({hs})")
                await pg.keyboard.press("F6"); await pg.wait_for_timeout(500)
                hs = await pg.evaluate(ABERTOS)
                check(hs and all(x == "false" for x in hs), f"{w}: the F6 does what the button says (Fechar tudo) ({hs})")
                await pg.keyboard.press("F6"); await pg.wait_for_timeout(500)
                # the click on a tab of the side bar: the focus on the Procurar of the new screen (o dono: "no computador, ao
                # clicar nas abas com o campo procurar, já deve sempre estar focado no campo PROCURAR")
                await a.locator('.side [data-caminho="/buscar"]').first.click(); await pg.wait_for_timeout(600)
                foco = await pg.evaluate("() => { const f = document.querySelector('resolvia-panel').renderRoot.activeElement; return f ? (f.getAttribute('data-q') || f.getAttribute('aria-label') || f.tagName) : null; }")
                check(foco == "buscar", f"{w}: the click on Tarefas puts the focus on its Procurar ({foco})")
                # F3: the Conversar of the top, when the AI is on
                tem = await a.locator('button[aria-label="Conversar com a IA"]:visible').count()
                if tem:
                    await pg.keyboard.press("F3"); await pg.wait_for_timeout(600)
                    check(await a.locator(".sheet-chat").count() > 0, f"{w}: the F3 opens the Conversa")
                    # o dono: "quando aperto f3 de novo ele não fecha a conversa": o F3 de novo fecha (como o X dela)
                    await pg.keyboard.press("F3"); await pg.wait_for_timeout(600)
                    check(await a.locator(".sheet-chat").count() == 0, f"{w}: the F3 again closes the Conversa")
                    await pg.keyboard.press("F3"); await pg.wait_for_timeout(600)
                    check(await a.locator(".sheet-chat").count() > 0, f"{w}: and the F3 opens it again")
                    await pg.keyboard.press("F3"); await pg.wait_for_timeout(600)
                else:
                    print("(no Conversar here: the AI is off in this house)")
            check(not errs, f"{w}: no page errors {errs[:2]}")
            await ctx.close()
        await b.close()

try:
    asyncio.run(main())
finally:
    app.terminate(); fake.terminate()
print(f"{n_ok} ok, {len(failed)} falhas" + (": " + "; ".join(failed) if failed else ""))
if failed: raise SystemExit(1)
