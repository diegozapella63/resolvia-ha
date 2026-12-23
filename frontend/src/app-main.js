// Entry point of the UI served by the ResolvIA app.
import "./selectsheet.js"; // first: its Back comes before the app's
import "./hatema.js"; // the background and the cards of the Home Assistant theme (the same file in all the apps)
import { tecladoCalmo } from "./teclado.js"; // the keyboard of the phone does not leave the pages around the app scrolled
import "./textareas.js"; // the text fields keep the size the person left them (the same file in all the apps)
import "./resolvia-panel.js";
import { createAppHass, appEnv } from "./app-hass.js";

tecladoCalmo();

const root = document.getElementById("app");
const el = document.createElement("resolvia-panel");
el.env = appEnv();
el.narrow = window.innerWidth < 870;
window.addEventListener("resize", () => (el.narrow = window.innerWidth < 870));

createAppHass(
  (hass) => {
    el.hass = hass;
  },
  // Home Assistant away before the screen is there: what it waits for
  (up) => (document.getElementById("boot").textContent = up ? "Carregando ResolvIA…" : "Sem conexão com o Home Assistant. Reconectando…"),
)
  .then((hass) => {
    el.hass = hass;
    root.replaceChildren(el);
  })
  .catch((err) => {
    root.replaceChildren();
    const box = document.createElement("div");
    box.id = "boot";
    box.textContent = `Não consegui iniciar o ResolvIA: ${err.message}. Recarregue a página.`;
    root.appendChild(box);
  });
