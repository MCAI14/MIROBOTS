/* MIROBOTS PWA: register the service worker + install button (PT/EN). */
(function () {
  "use strict";
  var pt = (document.documentElement.lang || navigator.language || "en").toLowerCase().indexOf("pt") === 0;
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () { /* offline is a bonus, never break the page */ });
    });
  }
  var deferred = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferred = e;
    if (document.getElementById("miro-install")) return;
    var btn = document.createElement("button");
    btn.id = "miro-install";
    btn.type = "button";
    btn.textContent = pt ? "📲 Instalar app MIROBOTS" : "📲 Install MIROBOTS app";
    btn.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:9999;background:#2563eb;color:#fff;border:0;border-radius:999px;padding:12px 18px;font:700 15px system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.45);cursor:pointer";
    btn.addEventListener("click", function () {
      if (!deferred) return;
      deferred.prompt();
      deferred.userChoice.then(function () { deferred = null; btn.remove(); });
    });
    document.body.appendChild(btn);
  });
  window.addEventListener("appinstalled", function () {
    var b = document.getElementById("miro-install");
    if (b) b.remove();
  });
  function netBanner() {
    var old = document.getElementById("miro-offline");
    if (navigator.onLine) { if (old) old.remove(); return; }
    if (old) return;
    var bar = document.createElement("div");
    bar.id = "miro-offline";
    bar.textContent = pt ? "Sem ligação — estás a ver a versão guardada." : "You are offline — showing the saved version.";
    bar.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:9998;background:#7c2d12;color:#fff;text-align:center;padding:8px;font:600 14px system-ui,sans-serif";
    document.body.appendChild(bar);
  }
  window.addEventListener("online", netBanner);
  window.addEventListener("offline", netBanner);
  if (document.readyState !== "loading") netBanner();
  else document.addEventListener("DOMContentLoaded", netBanner);
})();
