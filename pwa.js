"use strict";
(() => {
  const installButton = document.getElementById("installBtn");
  let installPrompt = null;
  const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  if ("serviceWorker" in navigator && window.isSecureContext) {
    window.addEventListener("load", () => { navigator.serviceWorker.register("./service-worker.js").catch(() => {}); });
  }
  window.addEventListener("beforeinstallprompt", event => { event.preventDefault(); installPrompt = event; if (installButton && !isStandalone) installButton.hidden = false; });
  window.addEventListener("appinstalled", () => { installPrompt = null; if (installButton) { installButton.hidden = true; installButton.textContent = "AWE installed"; installButton.disabled = true; } });
  if (installButton) installButton.addEventListener("click", async () => { if (!installPrompt) { installButton.textContent = "Use browser menu to install"; return; } installButton.disabled = true; installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null; installButton.hidden = true; installButton.disabled = false; });
})();