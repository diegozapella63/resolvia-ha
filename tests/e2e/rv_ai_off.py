# ResolvIA 2.10.0: Mais › Integrações › Usar IA.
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
DATA, SHARE = f"{SP}/rva-data", f"{SP}/rva-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True)
os.makedirs(SHARE)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT="8123"), stdout=open(f"{SP}/rva_fake.log", "w"), stderr=subprocess.STDOUT)
time.sleep(0.6)
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ="America/Sao_Paulo", RESOLVIA_DEV="1", HA_WS_URL="ws://127.0.0.1:8123/api/websocket", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT="8099"), stdout=open(f"{SP}/rva_app.log", "w"), stderr=subprocess.STDOUT)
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
# the text of the chosen option and the room for it in the closed box (without the padding and the arrow), in px
CABE = """(s) => { const cs = getComputedStyle(s); const c = document.createElement("canvas").getContext("2d");
  c.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  return [Math.ceil(c.measureText(s.options[s.selectedIndex].textContent.trim()).width), s.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)]; }"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 412, "height": 892}, device_scale_factor=2, color_scheme="dark")
        await pg.add_init_script("try{localStorage.setItem('resolvia-mais-detalhes','true')}catch(e){}")  # 2.183.0: o Novo item com o Mais detalhes aberto
        pg.set_default_timeout(8000)
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://127.0.0.1:8099/?aba=listas"); await pg.wait_for_timeout(1200)
        heads = [t.strip() for t in await pg.locator(".grp-head:not(.desk-only) h2").all_inner_texts()]
        check(len(heads) >= 2, f"the group headings are there ({heads})")
        print("groups:", heads)
        check("LISTAS LOCAIS" in [h.upper() for h in heads] and not any(h.upper() == "LISTAS" for h in heads), f"the group without a name is Listas locais ({heads})")
        check("oculta" not in await pg.locator(".page").first.inner_text(), "no 'lista oculta' line on the home")
        check(await pg.locator(".mic-top:not(.chat-top):visible").count() == 1, "AI on: Falar at the top")
        await pg.locator(".list-card", has_text="Casa").click(); await pg.wait_for_timeout(500)
        check(await pg.locator(".mic-top:not(.chat-top):visible").count() == 1, "AI on: Falar in the list")
        await pg.locator(".tab", has_text="Mais").click(); await pg.wait_for_timeout(300)
        await pg.locator(".more-row", has_text="Configurações").click(); await pg.wait_for_timeout(400)
        await pg.get_by_role("tab", name="Integrações", exact=True).click(); await pg.wait_for_timeout(400)
        await pg.locator("input[aria-label='Usar IA']").uncheck()
        await wait_for(lambda: stored()["prefs"]["app"].get("ai_off") is True, "Usar IA off saved")
        txt = await pg.locator("#leitura-ia").inner_text()
        check("A IA lê fotos e mensagens" in txt and "Home Assistant lê" not in txt and "Desligado" not in txt and await pg.locator("#leitura-ia select").count() == 0, "off: AI panel shows only the switch")
        await pg.screenshot(path=f"{SP}/shots/rva-off.png")
        check(extract() == (409, "ai_off"), "off: the server refuses to read with AI")
        await pg.locator(".tab.fab").click(); await pg.wait_for_timeout(500)
        check(await pg.locator(".sheet .imp-field").count() == 0 and await pg.locator(".sheet .ai-box").count() == 0 and await pg.locator(".sheet .photos-field .pick").count() == 2, "off: Novo item without the Fotos e mensagens; the Anexos stay")
        await pg.locator(".sheet .icon-btn[aria-label='Fechar']").click(); await pg.wait_for_timeout(300)
        for _ in range(3):
            if await pg.locator(".list-card", has_text="Casa").count(): break
            await pg.locator(".tab", has_text="Catálogo").click(); await pg.wait_for_timeout(400)
        await pg.locator(".list-card", has_text="Casa").click(); await pg.wait_for_timeout(500)
        check(await pg.locator(".mic-top:not(.chat-top):visible").count() == 0, "off: no Falar in the list")
        await pg.locator(".tab", has_text="Catálogo").click(); await pg.wait_for_timeout(500)
        check(await pg.locator(".mic-top:not(.chat-top):visible").count() == 0, "off: no Falar at the top")
        await pg.locator(".tab", has_text="Mais").click(); await pg.wait_for_timeout(300)
        await pg.locator(".more-row", has_text="Configurações").click(); await pg.wait_for_timeout(400)
        await pg.get_by_role("tab", name="Integrações", exact=True).click(); await pg.wait_for_timeout(400)
        await pg.locator("input[aria-label='Usar IA']").check()
        await wait_for(lambda: "ai_off" not in stored()["prefs"]["app"], "back on")
        # 2.73.0: the IA card: one AI for conversing and one for photos and PDFs (none: the same)
        await pg.wait_for_timeout(800)
        fotos = pg.locator("#leitura-ia select[aria-label='IA para ler fotos e PDFs']")
        check(await pg.locator("#leitura-ia select[aria-label='IA para conversar']").count() == 1 and await fotos.count() == 1, "on: Para conversar and Para ler fotos e PDFs")
        opts = await fotos.evaluate("(s) => [...s.options].map((o) => [o.value, o.textContent.trim()])")
        check(opts[0] == ["", "Igual à de conversar"] and len(opts) > 1, f"photos: the same of conversing by default ({opts})")
        await fotos.select_option(opts[1][0])
        await wait_for(lambda: stored()["prefs"]["app"].get("ai_photos") == opts[1][0], "the AI for photos saved")
        await fotos.select_option("")
        await wait_for(lambda: not stored()["prefs"]["app"].get("ai_photos"), "back to the same of conversing")
        check(extract() != (409, "ai_off"), "on: the server reads again")
        # 2.163.0: com o CorrerIA ligado e a chave lá (share/correria/central.json), o Claude e o Gemini do CorrerIA na caixa
        os.makedirs(f"{SHARE}/correria", exist_ok=True)
        json.dump({"versao": 1, "url": "http://127.0.0.1:9", "ip_url": None, "gerar": {"rota": "/api/central/gerar"}, "ia": [{"id": "correria.claude", "nome": "Claude (pelo CorrerIA)", "modelo": "x"}, {"id": "correria.gemini", "nome": "Gemini (pelo CorrerIA)", "modelo": "y"}], "gravado_em": "2026-12-14T08:00:00-03:00"}, open(f"{SHARE}/correria/central.json", "w"))
        conversar = pg.locator("#leitura-ia select[aria-label='IA para conversar']")
        nomes = lambda s: s.evaluate("(s) => [...s.options].map((o) => o.textContent.trim())")
        check(not any("CorrerIA" in o for o in await nomes(conversar)), "CorrerIA off: only the AIs of Home Assistant")
        await pg.locator("input[aria-label='Usar com o CorrerIA']").check()
        await wait_for(lambda: stored()["prefs"]["app"].get("correria_on") is True, "CorrerIA on")
        async def tem_central():
            o = await nomes(conversar)
            return "Claude (pelo CorrerIA)" in o and "Gemini (pelo CorrerIA)" in o
        await wait_for(tem_central, "the Claude and the Gemini of the CorrerIA in the select")
        check("Gemini (pelo CorrerIA)" in await nomes(fotos), "and in the one for photos and PDFs")
        await conversar.select_option("correria.claude")
        await wait_for(lambda: stored()["prefs"]["app"].get("ai_entity") == "correria.claude", "Claude pelo CorrerIA saved")
        await pg.locator("#leitura-ia").screenshot(path=f"{SP}/rva_central.png")
        # a chave saiu do CorrerIA: o cartão diz, e a escolha fica (sem trocar de IA sozinho)
        os.remove(f"{SHARE}/correria/central.json")
        await pg.locator("#leitura-ia button", has_text="Verificar de novo").click()
        async def diz_que_saiu():
            return "O Claude pelo CorrerIA não está mais disponível" in await pg.locator("#leitura-ia").inner_text()
        await wait_for(diz_que_saiu, "gone: the card says it")
        check("Claude pelo CorrerIA" in await nomes(conversar), "the choice stays, named")
        check(stored()["prefs"]["app"].get("ai_entity") == "correria.claude", "never another AI in its place")
        # 2.163.1: no celular (390 px) o nome cabe na caixa fechada (antes, «Claude pelo CorrerIA (não encontrada)» era
        # cortado); o porquê fica no alto do cartão
        await pg.set_viewport_size({"width": 390, "height": 844}); await pg.wait_for_timeout(400)
        cabe = await conversar.evaluate(CABE)
        check(cabe[0] <= cabe[1], f"390 px: the name of the AI that left fits in the closed box ({cabe})")
        await pg.locator("#leitura-ia").screenshot(path=f"{SP}/shots/rva-central-saiu.png")
        # 2.172.1: sem IA nenhuma, o cartão manda aos passos de baixo (antes, mandava para a própria tela)
        await pg.evaluate("async () => { const el = document.querySelector('resolvia-panel'); await el._saveAppPrefs({ ai_entity: null }); }"); await pg.wait_for_timeout(800)
        await pg.evaluate("() => { const el = document.querySelector('resolvia-panel'); el._aiState = { ready: false, images: false, sem_ia: true, reason: 'Sem IA configurada.', entities: [] }; el._aiChecking = false; el.requestUpdate(); }"); await pg.wait_for_timeout(200)
        estado = " ".join((await pg.locator("#leitura-ia .ai-state").inner_text()).split())
        check(estado == "Não configurada Nenhuma IA no Home Assistant. Siga os passos abaixo.", f"no AI: the card points to the steps below ({estado})")
        check(await pg.locator("#leitura-ia .steps li").count() == 4, "and the steps are there")
        check(not errs, f"no page errors {errs}")
        await b.close()
try:
    asyncio.run(main())
finally:
    app.terminate(); fake.terminate()
print(f"{passed} checks passed" if not failed else f"{len(failed)} FAILED, {passed} passed")
