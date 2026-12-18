"use strict";
(() => {
  const installButton = document.getElementById("installBtn");
  let installPrompt = null;
  const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

  if ("serviceWorker" in navigator && window.isSecureContext) {
    const hadController = Boolean(navigator.serviceWorker.controller);
    let reloadingForController = false;

    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (hadController && !reloadingForController) {
        reloadingForController = true;
        window.location.reload();
      }
    });

    window.addEventListener("load", async () => {
      try {
        const registration = await navigator.serviceWorker.register("./service-worker.js", {
          updateViaCache: "none"
        });
        await registration.update();
      } catch (_) {
        // Keep the locally installed app usable if an update check is unavailable.
      }
    });
  }

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installPrompt = event;
    if (installButton && !isStandalone) installButton.hidden = false;
  });

  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    if (installButton) {
      installButton.hidden = true;
      installButton.textContent = "AWE installed";
      installButton.disabled = true;
    }
  });

  if (installButton) installButton.addEventListener("click", async () => {
    if (!installPrompt) {
      installButton.textContent = "Use browser menu to install";
      return;
    }
    installButton.disabled = true;
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    installButton.hidden = true;
    installButton.disabled = false;
  });
})();