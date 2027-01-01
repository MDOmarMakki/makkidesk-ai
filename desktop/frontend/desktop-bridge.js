// MakkiDesk AI desktop bridge.
// In the desktop app, opening an AI account goes through the Tauri
// open_account command, which gives that account an isolated webview
// with its own data directory. In a normal browser this file does nothing.
(function () {
  var invoke = window.__TAURI__ && window.__TAURI__.core && window.__TAURI__.core.invoke;
  if (!invoke) return;
  var nativeOpen = window.open.bind(window);
  window.open = function (url, target) {
    try {
      var u = new URL(url);
      if (u.protocol === "https:") {
        var id = u.hostname.replace(/^www\./, "").replace(/[^a-z0-9]+/gi, "-");
        invoke("open_account", { accountId: id, url: url }).catch(function () {
          nativeOpen(url, target || "_blank");
        });
        return null;
      }
    } catch (e) { /* fall through */ }
    return nativeOpen(url, target || "_blank");
  };
})();
