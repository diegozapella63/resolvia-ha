# ResolvIA 2.161.0 (Anexos; o dono: «Pode fazer conforme todas suas sugestões»): o campo Anexos do Editar item, a 390 px
# (escuro) e a 1280 px (claro): um PDF inventado (feito aqui) vai como está, com o nome, o tipo, o tamanho e a data; Baixar
# com o nome; Ler com a IA sugere o Item e o Prazo (sem o IMEI e o CPF que a IA de teste manda), e cada Usar põe no campo;
# Mandar ao Gemini Notebook só com o estado.json do CorrerIA dizendo conectado, e a cópia na pasta de entrada; Apagar
# pergunta antes. Um texto com nome de PDF é recusado.
import os as _os
RESOLVIA = _os.environ.get("E2E_RESOLVIA", "")
import asyncio, json, os, subprocess, time, shutil
from playwright.async_api import async_playwright
SP = _os.environ["E2E_TMP"]; REPO = RESOLVIA
DATA, SHARE = f"{SP}/rva-data", f"{SP}/rva-share"
for d in (DATA, SHARE): shutil.rmtree(d, ignore_errors=True)
os.makedirs(SHARE); os.makedirs(DATA)
PDF, FALSO = f"{SP}/conta-de-luz.pdf", f"{SP}/falso.pdf"
open(PDF, "wb").write(b"%PDF-1.4\n1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n2 0 obj << /Type /Pages /Kids [] /Count 0 >> endobj\n% Conta de luz inventada do Banco Sol, vence 10/01/2027\ntrailer << /Root 1 0 R >>\n%%EOF\n" + b"%" * 1500 + b"\n")
open(FALSO, "w").write("isto é um texto com nome de PDF, comprido o bastante para passar do mínimo de cem bytes do servidor do app......")
NB = f"{SHARE}/correria/notebook"
def estado(e):
    os.makedirs(NB, exist_ok=True)
    json.dump(e, open(f"{NB}/estado.json", "w"))
    t = time.time() + 5
    os.utime(f"{NB}/estado.json", (t, t))
n_ok, failed = 0, []
def check(c, label):
    global n_ok
    print(("PASS " if c else "FAIL ") + label, flush=True)
    if c: n_ok += 1
    else: failed.append(label)
fake = subprocess.Popen(["node", f"{REPO}/dev/fake-ha.mjs"], env=dict(os.environ, FAKE_HA_TOKEN="test", FAKE_HA_PORT="8123", FAKE_MEDIA_DIR=f"{SP}/rva-media", TZ="America/Sao_Paulo"), stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
time.sleep(0.6)
app = subprocess.Popen(["node", f"{REPO}/resolvia/rootfs/app/server.js"], env=dict(os.environ, TZ="America/Sao_Paulo", RESOLVIA_DEV="1", HA_WS_URL="ws://127.0.0.1:8123/api/websocket", HA_REST_URL="http://127.0.0.1:8123/api", HA_TOKEN="test", DATA_DIR=DATA, SHARE_DIR=SHARE, MEDIA_DIR=f"{SP}/rva-media", PORT="8099"), stdout=open(f"{SP}/rva_app.log", "w"), stderr=subprocess.STDOUT)
time.sleep(1.2)
def stored(): return json.load(open(f"{DATA}/resolvia.json"))
def arquivos(): return sorted(os.listdir(f"{DATA}/fotos")) if os.path.isdir(f"{DATA}/fotos") else []
TAREFA = "Pagar conta de luz"
# 2.163.4 (o dono: «em telas grandes, deixa os botoes ali na mesma linha do nome do arquivo alinhados na direita»; e
# «em telas grandes aqui deixar os botões em 2 linhas»): a linha do anexo pela largura da lista. De 720 px, numa linha só,
# os botões na direita; de 480 a 719 (a janela em 600 px, a lista com uns 560), os botões embaixo, dois por linha e da
# mesma largura; abaixo de 480, embaixo, como era. As capturas vão também para o E2E_PRINTS (o _revisao/prints).
PRINTS = os.environ.get("E2E_PRINTS", "")
GEO = """(l) => { const r = (el) => { const b = el.getBoundingClientRect(); return {x: b.left, y: b.top, r: b.right, b: b.bottom, w: b.width, h: b.height}; };
  const acts = l.querySelector(':scope > .anexo-acts'); const cs = getComputedStyle(l);
  return { lista: l.parentElement.getBoundingClientRect().width, txt: r(l.querySelector(':scope > .anexo-txt')), acts: r(acts), bts: [...acts.children].map(r),
    dentro: l.getBoundingClientRect().right - parseFloat(cs.paddingRight) - parseFloat(cs.borderRightWidth),
    quebra: [...acts.children].some((e) => e.offsetHeight > 48) }; }"""
async def linha_anexo(linha, tag, faixa):
    g = await linha.evaluate(GEO)
    bts, L = g["bts"], g["lista"]
    tops = sorted({round(b["y"]) for b in bts})
    t = f"{tag}: a lista com {L:.0f} px"
    check({"uma": L >= 720, "duas": 480 <= L < 720, "estreita": L < 480}[faixa], f"{t}: na faixa {faixa}")
    if L >= 720:
        check(len(tops) == 1 and g["acts"]["y"] < g["txt"]["b"] and g["acts"]["b"] > g["txt"]["y"] and abs(g["acts"]["r"] - g["dentro"]) <= 2,
              f"{t}: os botões na linha do nome, alinhados na direita ({tops}, {g['acts']['r']:.0f}/{g['dentro']:.0f})")
    elif L >= 480:
        ws = [b["w"] for b in bts]
        col2 = [b["x"] for i, b in enumerate(bts) if i % 2 == 1]
        check(len(tops) == (len(bts) + 1) // 2 and g["acts"]["y"] >= g["txt"]["b"] - 1 and max(ws) - min(ws) <= 2 and max(col2) - min(col2) <= 2
              and abs(ws[0] - (g["acts"]["w"] - 14) / 2) <= 2 and not g["quebra"], f"{t}: embaixo, dois por linha, da mesma largura ({tops}, {[round(x) for x in ws]})")
    else:
        check(g["acts"]["y"] >= g["txt"]["b"] - 1, f"{t}: os botões embaixo, como era ({g['acts']['y']:.0f}/{g['txt']['b']:.0f})")
    return L
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for w, h, scheme in ((390, 844, "dark"), (1280, 860, "light"), (600, 900, "light")):
            tag = f"{w}px"
            pg = await b.new_page(viewport={"width": w, "height": h}, device_scale_factor=2 if w < 500 else 1, color_scheme=scheme, accept_downloads=True)
            pg.set_default_timeout(8000)
            errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
            await pg.goto("http://127.0.0.1:8099/?aba=listas"); await pg.wait_for_timeout(1800)
            a = pg.locator("resolvia-panel"); sheet = a.locator(".sheet")
            async def editar(texto):
                await a.evaluate("(el) => el._go('/lista/todo.casa')"); await pg.wait_for_timeout(700)
                await a.locator(".item", has_text=texto).first.locator(".it-text").click(); await pg.wait_for_timeout(700)
            await editar(TAREFA)
            campo = sheet.locator(".photos-field")
            check((await campo.locator(":scope > .flabel").inner_text()).strip() == "Anexos", f"{tag}: o campo se chama Anexos")
            bts = [t.strip() for t in await campo.locator(".photo-acts .pick").all_inner_texts()]
            check(bts == ["Tirar foto", "Escolher arquivo"], f"{tag}: Tirar foto e Escolher arquivo ({bts})")
            # o texto com nome de PDF: recusado pelo começo do arquivo
            async with pg.expect_file_chooser() as fc:
                await campo.locator(".photo-acts .pick", has_text="Escolher arquivo").click()
            ch = await fc.value
            await ch.set_files([FALSO]); await pg.wait_for_timeout(900)
            check("não é uma foto (JPG ou PNG) nem um PDF" in (await a.locator(".toast").inner_text()), f"{tag}: um texto com nome de PDF é recusado")
            check(await campo.locator(".anexo").count() == 0, f"{tag}: e não entra")
            await pg.wait_for_timeout(3500)
            async with pg.expect_file_chooser() as fc:
                await campo.locator(".photo-acts .pick", has_text="Escolher arquivo").click()
            await (await fc.value).set_files([PDF]); await pg.wait_for_timeout(1200)
            linha = campo.locator(".anexo").first
            nome = (await linha.locator(".anexo-nome").inner_text()).strip()
            meta = (await linha.locator(".anexo-meta").inner_text()).strip()
            check(nome == "conta-de-luz.pdf" and meta.startswith("PDF · 2 KB · ") and meta.endswith(time.strftime("/%Y")), f"{tag}: o nome, o tipo, o tamanho e a data ({nome}; {meta})")
            check(await linha.locator(".anexo-thumb.pdf svg").count() == 1, f"{tag}: o PDF com o ícone de arquivo")
            fs = arquivos()
            check(len(fs) == 1 and fs[0].endswith(".pdf") and open(f"{DATA}/fotos/{fs[0]}", "rb").read() == open(PDF, "rb").read(), f"{tag}: o PDF guardado como veio ({fs})")
            acts = [t.strip() for t in await linha.locator(".anexo-acts > *").all_inner_texts()]
            check(acts == ["Baixar", "Ler com a IA", "Apagar"], f"{tag}: Baixar, Ler com a IA e Apagar; sem o Gemini Notebook desconectado ({acts})")
            async with pg.expect_download() as dl:
                await linha.locator(".anexo-acts a", has_text="Baixar").click()
            check((await dl.value).suggested_filename == "conta-de-luz.pdf", f"{tag}: Baixar com o nome que o arquivo tinha")
            # Ler com a IA: só sugestões; cada Usar põe no seu campo
            await linha.locator(".anexo-acts button", has_text="Ler com a IA").click(); await pg.wait_for_timeout(1500)
            sug = (await linha.locator(".anexo-sug").inner_text()).replace("\n", " ")
            check("Item: Pagar a conta de luz do Banco Sol" in sug and "Prazo: 10/01/2027" in sug and not any(x in sug for x in ("356938035643809", "123.456", "AB1234", "IMEI", "CPF")), f"{tag}: as sugestões, sem o IMEI, o CPF e a série ({sug})")
            check((await sheet.locator("textarea").first.input_value()) == TAREFA, f"{tag}: nada mudou sozinho")
            await pg.screenshot(path=f"{SP}/shots/rva-sugestoes-{tag}.png")
            # 2.165.5 (o dono: «nao temos algum padrão que todos os botões tem que ter icones?»): o Usar e o Fechar com o ícone
            sem = await linha.locator(".anexo-sug button").evaluate_all("(bs) => bs.filter(b => !b.querySelector('svg')).map(b => b.textContent.trim())")
            check(sem == [], f"{tag}: os botões das sugestões com o ícone ({sem})")
            await linha.locator("button[aria-label='Usar o item sugerido']").click(); await pg.wait_for_timeout(200)
            await linha.locator("button[aria-label='Usar o prazo sugerido']").click(); await pg.wait_for_timeout(200)
            f = await a.evaluate("(el) => [el._form.summary, el._form.date, el._form.anexoSug]")
            check(f == ["Pagar a conta de luz do Banco Sol", "2027-01-10", None], f"{tag}: Usar põe o item e o prazo, e as sugestões fecham ({f})")
            await sheet.locator(".btn.primary").last.click(); await pg.wait_for_timeout(1500)
            st = stored()
            novo = "pagar a conta de luz do banco sol"
            check(st["photos"].get("todo.casa", {}).get(novo) == fs and st["anexos"][fs[0]]["nome"] == "conta-de-luz.pdf", f"{tag}: salvo com a tarefa, com o nome ({st.get('anexos')})")
            # Mandar ao Gemini Notebook: só com o CorrerIA ligado aqui e conectado lá
            await a.evaluate("(el) => el.hass.callWS({ type: 'resolvia/prefs/set_app', prefs: { correria_on: true } })")
            estado({"conectado": True})
            await a.evaluate("(el) => el._loadPhotos()")
            await editar("Pagar a conta de luz do Banco Sol")
            linha = sheet.locator(".photos-field .anexo").first
            acts = [t.strip() for t in await linha.locator(".anexo-acts > *").all_inner_texts()]
            check(acts == ["Baixar", "Ler com a IA", "Mandar ao Gemini Notebook", "Apagar"], f"{tag}: conectado, o Mandar aparece ({acts})")
            await linha.locator(".anexo-acts button", has_text="Mandar ao Gemini Notebook").click(); await pg.wait_for_timeout(800)
            entrada = f"{SHARE}/resolvia/notebook/entrada"
            got = sorted(os.listdir(entrada)) if os.path.isdir(entrada) else []
            slug = got[0].rsplit(".", 1)[0] if got else ""
            check(len(got) == 2 and got[1].endswith(".pdf") and json.load(open(f"{entrada}/{slug}.json"))["titulo"] == "Pagar a conta de luz do Banco Sol — conta-de-luz.pdf", f"{tag}: a cópia e o título na pasta de entrada ({got})")
            check((await linha.locator(".anexo-nb").inner_text()).strip() == "Na fila do CorrerIA", f"{tag}: na fila")
            estado({"conectado": True, "ultimo": {f"resolvia/{slug}": {"estado": "enviado", "em": "2026-12-13T21:40:00-03:00", "fonte_id": "f1"}}})
            await a.evaluate("(el) => el._loadPhotos()"); await pg.wait_for_timeout(300)
            check((await linha.locator(".anexo-nb").inner_text()).strip() == "Enviado ao Gemini Notebook em 13/12", f"{tag}: o estado do CorrerIA")
            over = await a.evaluate("(el) => [...el.renderRoot.querySelectorAll('.sheet .photos-field *')].filter((e) => { const r = e.getBoundingClientRect(); const s = el.renderRoot.querySelector('.sheet').getBoundingClientRect(); return r.width && (r.right > s.right + 1 || r.right > innerWidth + 1); }).length")
            check(over == 0, f"{tag}: nada passa da largura")
            box = await linha.evaluate("(l) => { const r = l.getBoundingClientRect(); const t = l.querySelector('.anexo-thumb').getBoundingClientRect(); const n = l.querySelector('.anexo-nome').getBoundingClientRect(); return [Math.round(t.width), Math.round(t.height), Math.round(n.left - t.right), Math.round(r.width)]; }")
            check(box[0] == 56 and box[1] == 56 and 8 <= box[2] <= 16, f"{tag}: o ícone de 56 px e o nome ao lado ({box})")
            await campo.scroll_into_view_if_needed()
            await pg.screenshot(path=f"{SP}/shots/rva-editar-{tag}.png")
            await linha.screenshot(path=f"{SP}/shots/rva-linha-{tag}.png")
            L = await linha_anexo(linha, tag, {390: "estreita", 1280: "uma", 600: "duas"}[w])
            nome_print = f"resolvia-anexos-{560 if w == 600 else w}"
            if PRINTS: await campo.screenshot(path=f"{PRINTS}/{nome_print}.png")
            estado({"conectado": False})
            await a.evaluate("(el) => el._loadPhotos()"); await pg.wait_for_timeout(300)
            check(await linha.locator(".anexo-acts button", has_text="Mandar ao Gemini Notebook").count() == 0, f"{tag}: desconectado, o Mandar some")
            # Apagar: pergunta antes; Cancelar deixa; Apagar tira da tarefa e o arquivo sai
            await linha.locator(".anexo-acts .perigo").click(); await pg.wait_for_timeout(200)
            conf = (await linha.locator(".anexo-confirma").inner_text()).replace("\n", " ")
            check(conf.startswith("Apagar conta-de-luz.pdf? O anexo sai da tarefa agora."), f"{tag}: a pergunta ({conf})")
            sem = await linha.locator(".anexo-confirma button").evaluate_all("(bs) => bs.filter(b => !b.querySelector('svg')).map(b => b.textContent.trim())")
            check(sem == [], f"{tag}: o Cancelar e o Apagar com o ícone ({sem})")
            cf = await linha.locator(".anexo-confirma").evaluate("""(c) => { const s = c.querySelector('span'); const b = c.getBoundingClientRect();
              return { uma: s.offsetHeight <= parseFloat(getComputedStyle(s).fontSize) * 1.8, dentro: [...c.querySelectorAll('button')].every((x) => x.getBoundingClientRect().right <= b.right + 1) }; }""")
            check(cf["dentro"] and (cf["uma"] or L < 480), f"{tag}: a pergunta do Apagar inteira, {'numa linha, ' if L >= 480 else ''}com os botões dentro ({cf})")
            await linha_anexo(linha, f"{tag}, com a pergunta do Apagar", {390: "estreita", 1280: "uma", 600: "duas"}[w])
            if PRINTS: await campo.screenshot(path=f"{PRINTS}/{nome_print}-apagar.png")
            await pg.screenshot(path=f"{SP}/shots/rva-apagar-{tag}.png")
            await linha.locator(".anexo-confirma button", has_text="Cancelar").click(); await pg.wait_for_timeout(200)
            check(await sheet.locator(".anexo-confirma").count() == 0 and arquivos() == fs, f"{tag}: Cancelar deixa")
            await linha.locator(".anexo-acts .perigo").click(); await pg.wait_for_timeout(200)
            await sheet.locator(".anexo-confirma .btn.danger").click(); await pg.wait_for_timeout(900)
            check(arquivos() == [] and not stored()["photos"].get("todo.casa", {}).get(novo) and await sheet.locator(".anexo").count() == 0, f"{tag}: apagado, da tarefa e do disco ({arquivos()})")
            # de volta como estava, para a próxima largura
            await sheet.locator("textarea").first.fill(TAREFA)
            await sheet.locator(".btn.primary").last.click(); await pg.wait_for_timeout(1200)
            for x in os.listdir(entrada): os.remove(f"{entrada}/{x}")
            await a.evaluate("(el) => el.hass.callWS({ type: 'resolvia/prefs/set_app', prefs: { correria_on: null } })")
            check(not errs, f"{tag}: sem erros na página {errs[:2]}")
            await pg.close()
        await b.close()
try: asyncio.run(main())
finally:
    for pr in (app, fake): pr.terminate()
print(f"\n{n_ok} checks passed" + (f", {len(failed)} FAILED: {failed}" if failed else ""))
raise SystemExit(1 if failed else 0)
