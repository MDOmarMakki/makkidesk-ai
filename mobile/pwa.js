// MakkiDesk AI mobile: service worker, install prompt, bottom navigation
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
let deferredPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  document.getElementById("installBar")?.classList.add("show");
});
document.addEventListener("DOMContentLoaded", () => {
  const bar = document.createElement("div");
  bar.className = "install-bar";
  bar.id = "installBar";
  bar.innerHTML = "<span>Install MakkiDesk AI on your phone</span><button type=\"button\">Install</button>";
  bar.querySelector("button").addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    bar.classList.remove("show");
  });
  document.body.appendChild(bar);

  const views = [["home","Home"],["accounts","Accounts"],["router","Router"],["group","Group"],["prompts","Prompts"],["projects","Projects"],["compare","Compare"],["settings","Settings"]];
  const nav = document.createElement("nav");
  nav.className = "bottom-nav";
  nav.setAttribute("aria-label", "MakkiDesk sections");
  views.forEach(([view, label], i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    if (i === 0) b.classList.add("active");
    b.addEventListener("click", () => {
      nav.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      const side = document.querySelector(`#nav [data-view="${view}"]`);
      if (side) side.click();
      history.replaceState(null, "", "#" + view);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    nav.appendChild(b);
  });
  document.body.appendChild(nav);
  const start = location.hash.replace("#", "");
  const idx = views.findIndex(([v]) => v === start);
  if (idx > 0) nav.children[idx].click();
});
