# ResolvIA 2.126.0, o Adicionar do CorrerIA (o dono, no CorrerIA: "não queria escrever as telas do zero no correria para
# inserir, ele deveria abrir a tela do próprio app"; à janela do próprio app por cima do CorrerIA: "pode criar"). Uma página
# da mesma origem faz o papel do CorrerIA: abre <tela>/?novo=item&janela=1 num quadro (iframe), ouve os avisos e manda a
# ordem de fechar. Confere: só a janela de cadastro, na página toda; o pronto, o salvo (salvando de verdade no Home
# Assistant) e o fechou; a ordem fechar sem e com mudança («Salvar as mudanças?»); nenhuma entrada no histórico (nem com a
# janela de dentro, nem com a caixa do Outro horário); um tipo que o app não tem; e o /novo/item pelo painel do Home
# Assistant (o app normal, com a janela aberta e a entrada de sempre). 2.128.0 (o dono, no CorrerIA: "a parte do resolvia
# coloca para adicionar categorias também, alem do item"): a Lista, ?novo=lista&janela=1 (a janela Nova lista), salvando
# de verdade; o nome repetido; quem não administra o Home Assistant (a página em volta com o hass do Beto).
import os as _os
CRONOLOGIA = _os.environ.get("E2E_CRONOLOGIA", "")
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
GERENCIA = _os.environ.get("E2E_GERENCIA", "")
INVENTARIA = _os.environ.get("E2E_INVENTARIA", "")
import asyncio, json, os, subprocess, time, shutil, urllib.parse
from playwright.async_api import async_playwright
SP = _os.environ["E2E_TMP"]; REPO = RESOLVIA
APP_PORT = _os.environ.get("E2E_APP_PORT", "8099"); HA_PORT = _os.environ.get("E2E_HA_PORT", "8123")
DATA, SHARE = f"{SP}/rvjan-data", f"{SP}/rvjan-share"
SHOTS = f"{SP}/shots"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True)
os.makedirs(SHOTS, exist_ok=True)
ORIGEM = f"http://127.0.0.1:{APP_PORT}"
n_ok, failed = 0, []
def check(c, label):
    global n_ok
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: n_ok += 1
    else: failed.append(label)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT=HA_PORT, TZ="America/Sao_Paulo"), stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
time.sleep(0.6)
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ="America/Sao_Paulo", RESOLVIA_DEV="1", HA_WS_URL=f"ws://127.0.0.1:{HA_PORT}/api/websocket", HA_REST_URL=f"http://127.0.0.1:{HA_PORT}/api", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, PORT=APP_PORT), stdout=open(f"{SP}/rvjan_app.log", "w"), stderr=subprocess.STDOUT)
time.sleep(1.2)

# a página em volta (o CorrerIA): o quadro, os avisos que chegam e, como o painel do Home Assistant, o resto do endereço
MOLDURA = """<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0">%ANTES%<iframe id="q" title="ResolvIA" style="display:block;border:0;width:100vw;height:100vh" src="%SRC%"></iframe>
<script>
window.msgs = [];
const q = document.getElementById("q");
addEventListener("message", (e) => {
  if (e.data && e.data.type === "home-assistant/subscribe-properties") {
    if (%ROTA%) e.source.postMessage({ type: "home-assistant/properties", route: { path: %ROTA% } }, "*");
    return;
  }
  msgs.push({ data: e.data, origin: e.origin, doQuadro: e.source === q.contentWindow });
});
window.fechar = () => q.contentWindow.postMessage({ novo: "fechar" }, location.origin);
</script></body></html>"""

async def moldura(route):
    u = urllib.parse.urlparse(route.request.url)
    qs = urllib.parse.parse_qs(u.query)
    # 2.128.0: beto=1, a página em volta com um <home-assistant> de quem não administra (o parentHass do app-hass.js)
    antes = "<script>const h = document.createElement('home-assistant'); h.hass = { user: { name: 'Beto', is_admin: false } }; document.body.appendChild(h);</script>" if qs.get("beto") else ""
    html = MOLDURA.replace("%SRC%", qs.get("src", ["/"])[0]).replace("%ROTA%", json.dumps(qs.get("rota", [""])[0])).replace("%ANTES%", antes)
    await route.fulfill(status=200, content_type="text/html; charset=utf-8", body=html)

async def wait_for(fn, label, tries=40):
    for _ in range(tries):
        try:
            if await fn(): return check(True, label)
        except Exception: pass
        await asyncio.sleep(0.25)
    check(False, label)

async def abrir(pg, src, rota="", beto=False):
    await pg.goto(f"{ORIGEM}/moldura?" + urllib.parse.urlencode({"src": src, "rota": rota, **({"beto": "1"} if beto else {})}))
    el = await pg.locator("#q").element_handle()
    fr = await el.content_frame()
    await fr.wait_for_load_state()
    return fr

avisos = lambda pg: pg.evaluate("() => msgs.filter((m) => m.data && m.data.novo).map((m) => m.data)")
HIST = "() => history.length"
TEM_ITEM = """(t) => { const el = document.querySelector('resolvia-panel'); return !!el && el._L.some((l) => (l.items || []).some((i) => i.summary === t)); }"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, color_scheme="light")
        await ctx.add_init_script("try{localStorage.setItem('resolvia-mais-detalhes','true')}catch(e){}")  # 2.183.0: o Novo item com o Mais detalhes aberto
        ctx.set_default_timeout(8000)
        await ctx.route(f"{ORIGEM}/moldura*", moldura)
        pg = await ctx.new_page()
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        # --- só a janela, o pronto, nada no histórico
        fr = await abrir(pg, "/?novo=item&janela=1")
        await wait_for(lambda: _tem(pg, {"novo": "pronto", "tipo": "item"}), "pronto: a janela desenhada")
        msgs = await pg.evaluate("() => msgs")
        check([m for m in msgs if m["data"].get("novo")] == [{"data": {"novo": "pronto", "tipo": "item"}, "origin": ORIGEM, "doQuadro": True}], f"um pronto só, do quadro, com a origem da página ({msgs})")
        sheet = fr.locator(".sheet")
        check(await sheet.count() == 1 and "Novo item" in await fr.locator(".sheet h3").first.inner_text(), "a janela do Novo item, a mesma do +")
        sobra = await fr.evaluate("() => { const r = document.querySelector('resolvia-panel').shadowRoot; return ['nav', '.side', '.topbar', 'main', '.app'].filter((s) => r.querySelector(s)); }")
        check(sobra == [], f"sem a barra de baixo, a lateral, o alto e a tela do app atrás ({sobra})")
        check(not await fr.locator(".scrim").is_visible(), "sem a sombra escura da janela")
        box = await sheet.bounding_box()
        check(box and abs(box["x"]) < 1 and abs(box["y"]) < 1 and abs(box["width"] - 390) < 1 and abs(box["height"] - 844) < 1, f"a janela na página toda ({box})")
        look = await sheet.evaluate("(s) => { const c = getComputedStyle(s); return [c.boxShadow, c.borderTopLeftRadius, c.backgroundColor]; }")
        check(look[0] == "none" and look[1] == "0px" and look[2] == "rgb(255, 255, 255)", f"o fundo do cartão, sem sombra nem cantos ({look})")
        await pg.screenshot(path=f"{SHOTS}/rv_janela_celular.png")
        h_quadro, h_alto = await fr.evaluate(HIST), await pg.evaluate(HIST)
        # a janela de dentro (Colar mensagem) abre e volta pelo botão dela
        await fr.locator(".sheet .imp-acts .pick", has_text="Colar mensagem").click(); await pg.wait_for_timeout(400)
        check("Colar mensagem" in await fr.locator(".sheet h3").first.inner_text(), "o Colar mensagem por cima do Novo item")
        await fr.locator(".sheet .icon-btn.back").click(); await pg.wait_for_timeout(400)
        check("Novo item" in await fr.locator(".sheet h3").first.inner_text(), "a seta volta para o Novo item")
        # a lista Casa, amanhã e o Outro horário (a caixa do selectsheet.js, que no app de sempre põe uma entrada)
        await fr.locator(".sheet .pick.list", has_text="Casa").click(); await pg.wait_for_timeout(200)
        await fr.locator(".sheet .pick", has_text="Amanhã").click(); await pg.wait_for_timeout(200)
        await fr.locator(".sheet .pick", has_text="Outro horário").click(); await pg.wait_for_timeout(700)
        ss = fr.locator(".ss-wrap.in .ss-sheet")
        check(await ss.count() == 1, "o Outro horário abre a caixa do app")
        await ss.locator(".ss-opt", has_text="14:30").click(); await pg.wait_for_timeout(700)
        check(await fr.locator(".ss-wrap.in").count() == 0 and await fr.locator(".sheet .pick.on", has_text="14:30").count() == 1, "14:30 escolhido, a caixa fechou e a janela ficou")
        check([await fr.evaluate(HIST), await pg.evaluate(HIST)] == [h_quadro, h_alto], f"nenhuma entrada no histórico (no quadro e na página) ({h_quadro}, {h_alto})")
        real = await fr.evaluate("() => Object.getOwnPropertyDescriptor(History.prototype, 'state').get.call(history)")
        check(real is None, f"o state do navegador no quadro como estava (nenhum replaceState) ({real})")
        # --- a ordem fechar com mudança: a pergunta; de novo, fecha sem salvar
        await pg.evaluate("fechar()"); await pg.wait_for_timeout(500)
        check(await fr.locator(".sair-caixa").is_visible() and "Salvar as mudanças?" in await fr.locator(".sair-caixa").inner_text(), "fechar com mudança: «Salvar as mudanças?»")
        check(await sheet.count() == 1 and await avisos(pg) == [{"novo": "pronto", "tipo": "item"}], "a janela fica, sem aviso")
        await pg.evaluate("fechar()"); await pg.wait_for_timeout(500)
        check(await sheet.count() == 0 and await avisos(pg) == [{"novo": "pronto", "tipo": "item"}, {"novo": "fechou", "tipo": "item"}], f"fechar de novo: fecha sem salvar, e o fechou ({await avisos(pg)})")
        check([await fr.evaluate(HIST), await pg.evaluate(HIST)] == [h_quadro, h_alto], "nenhuma entrada no histórico depois de fechar")
        await pg.evaluate("fechar()"); await pg.wait_for_timeout(300)
        check((await avisos(pg))[-1] == {"novo": "fechou", "tipo": "item"}, "fechar depois de fechada: o fechou de novo")
        # --- a ordem fechar sem mudança: fecha direto
        fr = await abrir(pg, "/?novo=item&janela=1")
        await wait_for(lambda: _tem(pg, {"novo": "pronto", "tipo": "item"}), "pronto de novo")
        await pg.evaluate("fechar()"); await pg.wait_for_timeout(500)
        check(await fr.locator(".sheet").count() == 0 and await avisos(pg) == [{"novo": "pronto", "tipo": "item"}, {"novo": "fechou", "tipo": "item"}], "fechar sem mudança: fecha direto, com o fechou")
        # --- salvar de verdade: o salvo com o nome, e o item no Home Assistant
        fr = await abrir(pg, "/?novo=item&janela=1")
        await wait_for(lambda: _tem(pg, {"novo": "pronto", "tipo": "item"}), "pronto para salvar")
        h_quadro, h_alto = await fr.evaluate(HIST), await pg.evaluate(HIST)
        await fr.locator(".sheet .pick.list", has_text="Casa").click()
        await fr.locator(".sheet textarea[data-obrigatorio]").fill("Comprar pilhas AA")
        await fr.locator(".sheet .sheet-actions .btn.primary").click()
        await wait_for(lambda: _tem(pg, {"novo": "salvo", "tipo": "item", "nome": "Comprar pilhas AA"}), "salvo, com o nome do item")
        check(await avisos(pg) == [{"novo": "pronto", "tipo": "item"}, {"novo": "salvo", "tipo": "item", "nome": "Comprar pilhas AA"}], f"sem o fechou ({await avisos(pg)})")
        await wait_for(lambda: fr.evaluate(TEM_ITEM, "Comprar pilhas AA"), "o item está na lista do Home Assistant")
        check([await fr.evaluate(HIST), await pg.evaluate(HIST)] == [h_quadro, h_alto], "salvar: nenhuma entrada no histórico")
        # o Salvar com o Item vazio: recusa (a borda vermelha), sem aviso
        fr = await abrir(pg, "/?novo=item&janela=1")
        await wait_for(lambda: _tem(pg, {"novo": "pronto", "tipo": "item"}), "pronto (Item vazio)")
        await fr.locator(".sheet .sheet-actions .btn.primary").click(); await pg.wait_for_timeout(300)
        check(await fr.locator(".sheet textarea[aria-invalid=true]").count() == 1 and await avisos(pg) == [{"novo": "pronto", "tipo": "item"}], "Item vazio: recusado, a janela fica")
        # o X: fechou
        await fr.locator(".sheet-head .icon-btn[aria-label=Fechar]").click(); await pg.wait_for_timeout(400)
        check((await avisos(pg))[-1] == {"novo": "fechou", "tipo": "item"}, "o X: fechou")
        # --- um tipo que o app não tem
        fr = await abrir(pg, "/?novo=bem&janela=1")
        await wait_for(lambda: _tem(pg, {"novo": "fechou", "tipo": "bem", "erro": "tipo"}), "um tipo que o app não tem: fechou com o erro")
        check(await fr.locator(".sheet").count() == 0 and len(await avisos(pg)) == 1, "nada aberto, nenhum pronto")
        # --- 2.128.0: a Lista (a janela Nova lista), salvando de verdade no Home Assistant
        fr = await abrir(pg, "/?novo=lista&janela=1")
        await wait_for(lambda: _tem(pg, {"novo": "pronto", "tipo": "lista"}), "lista: pronto")
        check("Nova lista" in await fr.locator(".sheet h3").first.inner_text(), "a janela Nova lista")
        check(await fr.locator(".sheet .tag-swatches .tsw.on").count() == 1, "a cor já escolhida (a menos usada)")
        h_quadro, h_alto = await fr.evaluate(HIST), await pg.evaluate(HIST)
        await fr.locator(".sheet .sheet-actions .btn.primary").click(); await pg.wait_for_timeout(300)
        check(await fr.locator(".sheet textarea[aria-invalid=true]").count() == 1 and await avisos(pg) == [{"novo": "pronto", "tipo": "lista"}], "Nome vazio: recusado, a janela fica")
        await fr.locator(".sheet textarea[data-obrigatorio=name]").fill("Viagem de Exemplo")
        await fr.locator(".sheet").get_by_role("radio", name="Turquesa", exact=True).click()
        await pg.screenshot(path=f"{SHOTS}/rv_janela_lista.png")
        await fr.locator(".sheet .sheet-actions .btn.primary").click()
        await wait_for(lambda: _tem(pg, {"novo": "salvo", "tipo": "lista", "nome": "Viagem de Exemplo"}), "lista: salvo, com o nome")
        check(await avisos(pg) == [{"novo": "pronto", "tipo": "lista"}, {"novo": "salvo", "tipo": "lista", "nome": "Viagem de Exemplo"}], f"lista: sem o fechou ({await avisos(pg)})")
        await wait_for(lambda: fr.evaluate("() => document.querySelector('resolvia-panel')._L.some((l) => l.id === 'todo.viagem_de_exemplo' && l.color && l.color.id === 'turquesa')"), "a lista nova no app, em turquesa")
        check([await fr.evaluate(HIST), await pg.evaluate(HIST)] == [h_quadro, h_alto], "lista: nenhuma entrada no histórico")
        # o nome repetido: o aviso e a janela de novo, com o que estava
        fr = await abrir(pg, "/?novo=lista&janela=1")
        await wait_for(lambda: _tem(pg, {"novo": "pronto", "tipo": "lista"}), "lista: pronto (nome repetido)")
        await fr.locator(".sheet textarea[data-obrigatorio=name]").fill("viagem de exemplo")
        await fr.locator(".sheet .sheet-actions .btn.primary").click()
        await wait_for(lambda: _repetida(fr), "nome repetido: a janela de novo, com o nome")
        check(await avisos(pg) == [{"novo": "pronto", "tipo": "lista"}], f"nome repetido: sem salvo nem fechou ({await avisos(pg)})")
        # quem não administra o Home Assistant: a janela sozinha diz o porquê
        fr = await abrir(pg, "/?novo=lista&janela=1", beto=True)
        await wait_for(lambda: _tem(pg, {"novo": "pronto", "tipo": "lista"}), "Beto: pronto")
        txt = await fr.locator(".janela-vazia").inner_text()
        check("Nova lista" in txt and "Só quem administra o Home Assistant cria listas." in txt and await fr.locator(".sheet").count() == 0, f"Beto: sem a janela, com o porquê ({txt!r})")
        # --- computador e escuro
        await pg.set_viewport_size({"width": 1280, "height": 860})
        await pg.emulate_media(color_scheme="dark")
        fr = await abrir(pg, "/?novo=item&janela=1")
        await wait_for(lambda: _tem(pg, {"novo": "pronto", "tipo": "item"}), "computador: pronto")
        box = await fr.locator(".sheet").bounding_box()
        check(box and abs(box["x"]) < 1 and abs(box["y"]) < 1 and abs(box["width"] - 1280) < 1 and abs(box["height"] - 860) < 1, f"computador: a janela na página toda, sem a barra lateral ({box})")
        w = await fr.evaluate("() => [document.documentElement.scrollWidth, innerWidth]")
        check(w[0] <= w[1], f"nada mais largo que a página {w}")
        await pg.screenshot(path=f"{SHOTS}/rv_janela_computador_escuro.png")
        # --- /novo/item pelo painel do Home Assistant: o app normal, com a janela aberta e a entrada de sempre
        await pg.set_viewport_size({"width": 390, "height": 844})
        await pg.emulate_media(color_scheme="light")
        fr = await abrir(pg, "/", "/novo/item")
        await wait_for(lambda: fr.locator(".sheet h3", has_text="Novo item").count(), "/novo/item: a janela aberta")
        check(await fr.locator("nav .tab.fab").count() == 1, "o app normal atrás (a barra de baixo)")
        check(await fr.evaluate("() => !!(history.state && history.state.rvSheet)"), "com a entrada no histórico de sempre")
        check(await avisos(pg) == [], "sem avisos (não é a janela sozinha)")
        await pg.screenshot(path=f"{SHOTS}/rv_janela_caminho.png")
        await fr.evaluate("() => history.back()"); await pg.wait_for_timeout(500)
        check(await fr.locator(".sheet").count() == 0 and await fr.locator("nav .tab.fab").count() == 1, "o Voltar fecha a janela e fica no app")
        check(not errs, f"no page errors {errs[:2]}")
        await b.close()

async def _tem(pg, aviso):
    return aviso in await avisos(pg)

async def _repetida(fr):
    campo = fr.locator(".sheet textarea[data-obrigatorio=name]")
    return await campo.count() == 1 and await campo.input_value() == "viagem de exemplo" and "Já existe a lista" in await fr.locator("body").evaluate("() => document.querySelector('resolvia-panel').shadowRoot.textContent")

try: asyncio.run(main())
finally:
    app.terminate(); fake.terminate()
print(f"{n_ok} checks passed" + (f", FAILED: {failed}" if failed else ""))
