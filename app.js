"use strict";
/* MakkiDesk AI v0.2.0. Created by MD Omar Makki, maintained by Tech Makki. AGPL-3.0. */
const KEY = "makkidesk_v1";
const $ = (s, el) => (el || document).querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

/* Official brand icons saved locally in assets/icons (Simple Icons CDN + official site favicons). Nominative use only. */
const ICON_FILES = {
  Muse: "assets/icons/metaai.png",
  ChatGPT: "assets/icons/chatgpt.png",
  Gemini: "assets/icons/googlegemini.svg",
  Claude: "assets/icons/claude.svg",
  DeepSeek: "assets/icons/deepseek.svg",
  Grok: "assets/icons/grok.png",
  Perplexity: "assets/icons/perplexity.svg",
  Custom: "assets/icons/meta.svg"
};
const PROVIDERS = {
  Muse:    { url: "https://muse.ai", tile: "#e75480", card: "#fdeef3", bar: "#e75480" },
  ChatGPT:  { url: "https://chatgpt.com", tile: "#10a37f", card: "#e7f6ef", bar: "#159a6c" },
  Gemini:   { url: "https://gemini.google.com", tile: "#3b6fe0", card: "#e8effe", bar: "#3b6fe0" },
  Claude:   { url: "https://claude.ai", tile: "#d97757", card: "#fdeedd", bar: "#d97757" },
  DeepSeek: { url: "https://chat.deepseek.com", tile: "#4d6bfe", card: "#e9edff", bar: "#4d6bfe" },
  Grok:     { url: "https://grok.com", tile: "#22222a", card: "#ececf0", bar: "#33333d" },
  Perplexity:{ url: "https://www.perplexity.ai", tile: "#20808d", card: "#e2f2f3", bar: "#20808d" },
  Custom:   { url: "", tile: "#6d0f2b", card: "#f9e8ee", bar: "#6d0f2b" }
};
const TASKS = [["coding","Coding"],["writing","Writing"],["research","Research"],["image","Image prompt"],["bangla","Bangla content"],["default","Default AI"]];

function seed() {
  const mk = (provider, limit, status) => ({ id: uid() + provider, name: provider, provider, url: PROVIDERS[provider].url, category: "General", notes: "", status: status || "Ready", limit });
  return {
    accounts: [mk("Muse",82), mk("ChatGPT",64), mk("Gemini",91), mk("Claude",38,"Limit soon"), mk("DeepSeek",76), mk("Grok",58), mk("Perplexity",88)],
    router: { mode: "auto", map: { coding: "Claude", writing: "ChatGPT", research: "Perplexity", image: "Gemini", bangla: "Gemini", default: "Muse" }, backup: "Gemini" },
    prompts: [
      { id: uid()+"p1", title: "7 day content plan", category: "Content", text: "Plan a 7 day content series for my channel with hooks, titles and captions." },
      { id: uid()+"p2", title: "Debug my code", category: "Coding", text: "Find the bug in this code, explain it simply, then give the fixed version." },
      { id: uid()+"p3", title: "Bangla caption writer", category: "Bangla", text: "Ei topic niye ekta sundor Bangla caption lekho, emoji shoho." }
    ],
    projects: [
      { id: uid()+"j1", name: "Omar Makki channel", notes: "Weekly Shorts and one long video.", status: "Active" },
      { id: uid()+"j2", name: "MakkiDesk AI launch", notes: "Landing on omarmakki.com, GitHub release.", status: "Active" }
    ],
    routed: 0, pinHash: ""
  };
}
let db;
try { db = JSON.parse(localStorage.getItem(KEY)) || seed(); } catch (e) { db = seed(); }
if (!db.accounts) db = seed();
const save = () => localStorage.setItem(KEY, JSON.stringify(db));
save();

let view = "home";
const NAV = [["home","⌂","Home"],["accounts","◎","AI Accounts"],["group","💬","Group Chat"],["router","⇄","Smart Router"],["prompts","▤","Prompt Library"],["projects","▦","Projects"],["team","✦","Agent Team"],["compare","⚖","Compare"],["settings","⚙","Settings"]];
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); setTimeout(() => t.classList.remove("on"), 3400); }
function acctByName(n) { return db.accounts.find(a => a.name === n) || db.accounts[0]; }
function iconFor(a) { const f = ICON_FILES[a.provider] || ICON_FILES.Custom; return `<img class="ai-icon" src="${f}" alt="${esc(a.provider)} icon">`; }
function styleFor(a) { return PROVIDERS[a.provider] || PROVIDERS.Custom; }

function renderNav() {
  $("#nav").innerHTML = NAV.map(([v, ic, label]) =>
    `<button data-view="${v}" class="${view===v?"active":""}"><span>${ic}</span>${label}${v==="accounts"?`<span class="count">${db.accounts.length}</span>`:""}</button>`).join("");
  document.querySelectorAll("#nav button").forEach(b => b.onclick = () => go(b.dataset.view));
}
function go(v) {
  view = v; renderNav();
  document.querySelectorAll(".view").forEach(s => s.classList.remove("on"));
  $("#view-" + v).classList.add("on");
  ({ home: renderHome, accounts: renderAccounts, group: renderGroup, router: renderRouter, prompts: renderPrompts, projects: renderProjects, team: renderTeam, compare: renderCompare, settings: renderSettings })[v]();
  window.scrollTo(0, 0);
}
function acctCard(a, compact) {
  const s = styleFor(a);
  const badge = a.status === "Ready" ? "badge" : (a.status === "Limit soon" ? "badge warn" : "badge off");
  return `<div class="acct" style="background:${s.card}">
    <div class="tile" style="background:#fff">${iconFor(a)}</div>
    <div style="flex:1;min-width:0"><b>${esc(a.name)}</b>
      <div class="meta">${a.limit}% limit left · ${esc(a.category || "General")}</div>
      <div class="bar"><i style="width:${a.limit}%;background:${s.bar}"></i></div>
      ${compact ? "" : `<div class="actions"><button class="mini" onclick="openAcct('${a.id}')">Open</button><button class="mini light" onclick="editAcct('${a.id}')">Edit</button><button class="mini light" onclick="delAcct('${a.id}')">Delete</button></div>`}
    </div><span class="${badge}">${esc(a.status)}</span></div>`;
}
function routerPanel() {
  const r = db.router;
  const opts = sel => db.accounts.map(a => `<option ${a.name===sel?"selected":""}>${esc(a.name)}</option>`).join("");
  return `<div class="toggle">
      <button class="${r.mode==="auto"?"on":""}" onclick="setMode('auto')">Auto mode</button>
      <button class="${r.mode==="manual"?"on":""}" onclick="setMode('manual')">Manual mode</button></div>
    <div class="router-grid">${TASKS.map(([k,label]) =>
      `<div class="field"><label>${label}</label><select onchange="setRoute('${k}',this.value)">${opts(r.map[k])}</select></div>`).join("")}</div>
    <div class="field" style="margin-top:12px"><label>Backup AI (when limit finishes)</label>
      <select onchange="db.router.backup=this.value;save();toast('Backup AI saved: '+this.value)">${opts(r.backup)}</select></div>
    <p class="note">You select the best AI for each kind of work. Limit finished? MakkiDesk suggests your backup AI and switches with your approval.</p>`;
}
window.setMode = m => { db.router.mode = m; save(); go(view); toast(m === "auto" ? "Auto mode on: prompt dekhe AI select hobe." : "Manual mode on: nije task select koro."); };
window.setRoute = (k, v) => { db.router.map[k] = v; save(); toast("Saved: " + k + " → " + v); };

function detectTask(text) {
  const t = " " + text.toLowerCase() + " ";
  if (/[\u0980-\u09FF]/.test(text) || /\bbangla\b|\bbanglish\b/.test(t)) return "bangla";
  if (/\b(code|coding|bug|debug|function|javascript|python|php|html|css|api|error|script|program|website ban|app ban)\b/.test(t)) return "coding";
  if (/\b(image|photo|picture|logo|thumbnail|design|draw|poster|banner)\b/.test(t)) return "image";
  if (/\b(research|search|latest|news|compare|price|market|data|report|analy)/.test(t)) return "research";
  if (/\b(write|writing|blog|caption|script|post|email|letter|story|title|description)\b/.test(t)) return "writing";
  return "default";
}
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; }
  catch (e) { const ta = document.createElement("textarea"); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (_) {} ta.remove(); return true; }
}
window.routePrompt = async (boxId, taskSelId) => {
  const text = $("#" + boxId).value.trim();
  if (!text) { toast("Age prompt lekho, tarpor route koro."); return; }
  const task = db.router.mode === "manual" && taskSelId ? $("#" + taskSelId).value : detectTask(text);
  let acct = acctByName(db.router.map[task]);
  if (acct && acct.limit <= 5) { acct = acctByName(db.router.backup); toast("Limit sesh, backup AI " + acct.name + " te pathano hocche."); }
  await copyText(text);
  db.routed++; save();
  if (acct && acct.url) window.open(acct.url, "_blank");
  toast("Prompt copied. " + acct.name + " khula hoyeche, paste kore dao. Task: " + task);
};
window.openAcct = id => { const a = db.accounts.find(x => x.id === id); if (a && a.url) window.open(a.url, "_blank"); else toast("Ei account er URL nai, edit kore URL dao."); };

function renderHome() {
  const q = ($("#globalSearch").value || "").toLowerCase();
  const accts = db.accounts.filter(a => !q || (a.name + a.category).toLowerCase().includes(q));
  $("#view-home").innerHTML = `
  <div class="stats">
    <div class="stat"><b>${db.accounts.length}</b><span>AI accounts connected</span></div>
    <div class="stat"><b>${db.routed}</b><span>Prompts routed</span></div>
    <div class="stat"><b>${db.prompts.length}</b><span>Saved prompts</span></div>
    <div class="stat"><b>${db.projects.filter(p=>p.status==="Active").length}</b><span>Active projects</span></div>
  </div>
  <div class="card"><h2>Ask once, Smart Router sends it to the right AI</h2>
    <p class="sub">Prompt lekho, MakkiDesk kaj bujhe tomar select kora AI te pathabe. Prompt clipboard e copy hobe, AI tab khulbe, paste korei kaj shuru.</p>
    <textarea class="promptbox" id="homePrompt" placeholder="Example: Fix this JavaScript bug... or, Write a caption for my video..."></textarea>
    <div class="row" style="margin-top:12px">
      <button class="btn" onclick="routePrompt('homePrompt','homeTask')">Route my prompt</button>
      <span class="field" style="min-width:180px"><select id="homeTask">${TASKS.map(([k,l])=>`<option value="${k}">${l}</option>`).join("")}</select></span>
      <span class="note" style="margin:0">${db.router.mode === "auto" ? "Auto mode: task nijei bujhe nibe." : "Manual mode: pasher list theke task select koro."}</span>
    </div></div>
  <div class="grid2">
    <div class="card"><h2>AI Accounts</h2><p class="sub">Isolated sessions, limit tracking, one click switch.</p>
      <div class="accounts">${accts.map(a => acctCard(a, true)).join("") || '<p class="note">No account found.</p>'}</div>
      <div class="row" style="margin-top:14px"><button class="btn small" onclick="go('accounts')">Manage accounts</button></div></div>
    <div class="card"><h2>Smart Router</h2><p class="sub">You select the best AI for each kind of work.</p>${routerPanel()}</div>
  </div>
  <div class="card"><h2>Group Chat preview</h2><p class="sub">One prompt, your whole AI team answers together.</p>
    <div class="row"><button class="btn small" onclick="go('group')">Open Group Chat</button>
    <button class="btn small ghost" onclick="go('compare')">Compare answers</button>
    <button class="btn small ghost" onclick="go('prompts')">Prompt Library</button></div></div>`;
}
function renderAccounts() {
  $("#view-accounts").innerHTML = `<div class="card"><div class="row"><div style="flex:1"><h2>AI Accounts</h2><p class="sub">Add, edit or delete accounts. Open opens the AI site in a new tab, you log in there yourself. Passwords are never saved here.</p></div>
    <button class="btn" onclick="editAcct('')">+ Add account</button></div>
    <div class="accounts">${db.accounts.map(a => acctCard(a)).join("")}</div></div>`;
}
function modal(html) { $("#modalBox").innerHTML = html; $("#modalBg").classList.add("on"); }
window.closeModal = () => $("#modalBg").classList.remove("on");
$("#modalBg").addEventListener("click", e => { if (e.target.id === "modalBg") closeModal(); });

window.editAcct = id => {
  const a = db.accounts.find(x => x.id === id) || { name: "", provider: "ChatGPT", url: "", category: "General", notes: "", status: "Ready", limit: 100 };
  modal(`<h3>${id ? "Edit" : "Add"} AI account</h3>
  <div class="field"><label>Name</label><input id="f_name" value="${esc(a.name)}" placeholder="Example: ChatGPT Work"></div>
  <div class="field"><label>Provider (icon)</label><select id="f_provider">${Object.keys(PROVIDERS).map(p=>`<option ${p===a.provider?"selected":""}>${p}</option>`).join("")}</select></div>
  <div class="field"><label>URL</label><input id="f_url" value="${esc(a.url)}" placeholder="https://..."></div>
  <div class="field"><label>Category</label><input id="f_cat" value="${esc(a.category)}"></div>
  <div class="field"><label>Status</label><select id="f_status">${["Ready","Limit soon","Paused"].map(s=>`<option ${s===a.status?"selected":""}>${s}</option>`).join("")}</select></div>
  <div class="field"><label>Limit left %</label><input id="f_limit" type="number" min="0" max="100" value="${a.limit}"></div>
  <div class="field"><label>Notes</label><textarea id="f_notes" rows="2">${esc(a.notes)}</textarea></div>
  <div class="row"><button class="btn" onclick="saveAcct('${id}')">Save account</button><button class="btn ghost" onclick="closeModal()">Cancel</button></div>`);
};
window.saveAcct = id => {
  const provider = $("#f_provider").value;
  const data = { name: $("#f_name").value.trim() || provider, provider,
    url: $("#f_url").value.trim() || PROVIDERS[provider].url, category: $("#f_cat").value.trim() || "General",
    status: $("#f_status").value, limit: Math.max(0, Math.min(100, +$("#f_limit").value || 0)), notes: $("#f_notes").value };
  if (id) Object.assign(db.accounts.find(x => x.id === id), data); else db.accounts.push({ id: uid(), ...data });
  save(); closeModal(); go(view); toast("Account saved: " + data.name);
};
window.delAcct = id => { const a = db.accounts.find(x => x.id === id); if (confirm("Delete account " + a.name + "?")) { db.accounts = db.accounts.filter(x => x.id !== id); save(); go(view); toast("Deleted: " + a.name); } };

function pickList(name) {
  return db.accounts.map(a => `<label class="check"><input type="checkbox" class="${name}" value="${a.id}">
    <span class="tile" style="width:30px;height:30px;border-radius:9px;background:#fff;display:grid;place-items:center;color:#fff"><span style="width:18px;height:18px;display:block">${iconFor(a)}</span></span>${esc(a.name)} <span class="tag">${a.limit}% left</span></label>`).join("");
}
async function broadcast(cls, boxId) {
  const text = $("#" + boxId).value.trim();
  if (!text) { toast("Age prompt lekho."); return; }
  const ids = [...document.querySelectorAll("." + cls + ":checked")].map(x => x.value);
  if (!ids.length) { toast("Kom pokkhe ekta AI select koro."); return; }
  await copyText(text); db.routed += ids.length; save();
  ids.forEach((id, i) => { const a = db.accounts.find(x => x.id === id); if (a && a.url) setTimeout(() => window.open(a.url, "_blank"), i * 450); });
  toast("Prompt copied. " + ids.length + " ta AI tab khulche, prottektay paste kore dao. Popup block hole browser e allow koro.");
}
window.broadcast = broadcast;
function renderGroup() {
  $("#view-group").innerHTML = `<div class="card"><h2>Group Chat: broadcast one prompt</h2>
  <p class="sub">Select your AI team, write one prompt, every selected AI opens with the prompt copied. Paste in each tab and collect answers.</p>
  ${pickList("grp")}
  <textarea class="promptbox" id="groupPrompt" placeholder="Plan a 7 day content series for my channel..." style="margin-top:12px"></textarea>
  <div class="row" style="margin-top:12px"><button class="btn" onclick="broadcast('grp','groupPrompt')">Send to group</button></div></div>`;
}
function renderCompare() {
  $("#view-compare").innerHTML = `<div class="card"><h2>Compare Mode</h2>
  <p class="sub">Same prompt, 2 or 3 AI side by side. Select, write, open, paste, then judge the best answer.</p>
  ${pickList("cmp")}
  <textarea class="promptbox" id="cmpPrompt" placeholder="Write a hook for a video about saving money..." style="margin-top:12px"></textarea>
  <div class="row" style="margin-top:12px"><button class="btn" onclick="broadcast('cmp','cmpPrompt')">Open compare tabs</button></div></div>`;
}
function renderRouter() {
  $("#view-router").innerHTML = `<div class="grid2">
  <div class="card"><h2>Smart Router settings</h2><p class="sub">Coding hole ekta AI, writing hole arekta. Tumi select koro, MakkiDesk mone rakhbe.</p>${routerPanel()}</div>
  <div class="card"><h2>Test your router</h2><p class="sub">Prompt likhe dekho kon AI te jabe.</p>
  <textarea class="promptbox" id="testPrompt" placeholder="Example: ei code ta debug koro..."></textarea>
  <div class="row" style="margin-top:12px"><button class="btn" onclick="routePrompt('testPrompt','testTask')">Route it</button>
  <span class="field" style="min-width:170px"><select id="testTask">${TASKS.map(([k,l])=>`<option value="${k}">${l}</option>`).join("")}</select></span></div>
  <p class="note">Honest note: MakkiDesk prompt copy kore sothik AI tab khule dey. Direct API chat desktop phase e asbe, ekhon fake kichu na.</p></div></div>`;
}
function renderPrompts() {
  const q = ($("#globalSearch").value || "").toLowerCase();
  const list = db.prompts.filter(p => !q || (p.title + p.category + p.text).toLowerCase().includes(q));
  $("#view-prompts").innerHTML = `<div class="card"><div class="row"><div style="flex:1"><h2>Prompt Library</h2><p class="sub">Save your best prompts, use in one click.</p></div>
  <button class="btn" onclick="editPrompt('')">+ New prompt</button></div>
  ${list.map(p => `<div class="list-item"><div style="flex:1"><b>${esc(p.title)} <span class="tag">${esc(p.category)}</span></b><span>${esc(p.text)}</span></div>
    <button class="mini" onclick="usePrompt('${p.id}')">Use</button><button class="mini light" onclick="editPrompt('${p.id}')">Edit</button><button class="mini light" onclick="delPrompt('${p.id}')">Delete</button></div>`).join("") || '<p class="note">No prompts yet.</p>'}</div>`;
}
window.usePrompt = async id => { const p = db.prompts.find(x => x.id === id); await copyText(p.text); toast("Prompt copied: " + p.title); };
window.editPrompt = id => { const p = db.prompts.find(x => x.id === id) || { title: "", category: "General", text: "" };
  modal(`<h3>${id ? "Edit" : "New"} prompt</h3>
  <div class="field"><label>Title</label><input id="p_title" value="${esc(p.title)}"></div>
  <div class="field"><label>Category</label><input id="p_cat" value="${esc(p.category)}"></div>
  <div class="field"><label>Prompt text</label><textarea id="p_text" rows="5">${esc(p.text)}</textarea></div>
  <div class="row"><button class="btn" onclick="savePrompt('${id}')">Save prompt</button><button class="btn ghost" onclick="closeModal()">Cancel</button></div>`); };
window.savePrompt = id => { const d = { title: $("#p_title").value.trim() || "Untitled", category: $("#p_cat").value.trim() || "General", text: $("#p_text").value };
  if (id) Object.assign(db.prompts.find(x => x.id === id), d); else db.prompts.unshift({ id: uid(), ...d });
  save(); closeModal(); go("prompts"); toast("Prompt saved."); };
window.delPrompt = id => { if (confirm("Delete this prompt?")) { db.prompts = db.prompts.filter(x => x.id !== id); save(); go("prompts"); } };

function renderProjects() {
  $("#view-projects").innerHTML = `<div class="card"><div class="row"><div style="flex:1"><h2>Projects</h2><p class="sub">Chat, prompt ar note ek jaygay sajano thakuk.</p></div>
  <button class="btn" onclick="editProject('')">+ New project</button></div>
  ${db.projects.map(p => `<div class="list-item"><div style="flex:1"><b>${esc(p.name)} <span class="tag">${esc(p.status)}</span></b><span>${esc(p.notes)}</span></div>
    <button class="mini light" onclick="editProject('${p.id}')">Edit</button><button class="mini light" onclick="delProject('${p.id}')">Delete</button></div>`).join("") || '<p class="note">No projects yet.</p>'}</div>`;
}
window.editProject = id => { const p = db.projects.find(x => x.id === id) || { name: "", notes: "", status: "Active" };
  modal(`<h3>${id ? "Edit" : "New"} project</h3>
  <div class="field"><label>Name</label><input id="j_name" value="${esc(p.name)}"></div>
  <div class="field"><label>Status</label><select id="j_status">${["Active","Paused","Done"].map(s=>`<option ${s===p.status?"selected":""}>${s}</option>`).join("")}</select></div>
  <div class="field"><label>Notes</label><textarea id="j_notes" rows="4">${esc(p.notes)}</textarea></div>
  <div class="row"><button class="btn" onclick="saveProject('${id}')">Save project</button><button class="btn ghost" onclick="closeModal()">Cancel</button></div>`); };
window.saveProject = id => { const d = { name: $("#j_name").value.trim() || "Untitled", status: $("#j_status").value, notes: $("#j_notes").value };
  if (id) Object.assign(db.projects.find(x => x.id === id), d); else db.projects.unshift({ id: uid(), ...d });
  save(); closeModal(); go("projects"); toast("Project saved."); };
window.delProject = id => { if (confirm("Delete this project?")) { db.projects = db.projects.filter(x => x.id !== id); save(); go("projects"); } };

function renderTeam() {
  const roles = [["Researcher","research","Latest data, market, facts"],["Writer","writing","Script, caption, blog"],["Coder","coding","Code, debug, build"],["Designer","image","Image prompt, thumbnail idea"],["Bangla voice","bangla","Bangla content, caption"]];
  $("#view-team").innerHTML = `<div class="card"><h2>Agent Team</h2><p class="sub">Prottek role er jonno tomar Smart Router e select kora AI kaj korbe.</p>
  ${roles.map(([r,k,d]) => { const a = acctByName(db.router.map[k]); return `<div class="list-item">
    <span class="tile" style="width:38px;height:38px;border-radius:11px;background:#fff;display:grid;place-items:center;color:#fff"><span style="width:22px;height:22px;display:block">${iconFor(a)}</span></span>
    <div style="flex:1"><b>${r}: ${esc(a.name)}</b><span>${d}</span></div>
    <button class="mini" onclick="openAcct('${a.id}')">Open</button></div>`; }).join("")}
  <p class="note">Role bodlate Smart Router settings e giye AI select koro.</p></div>`;
}
async function hashPin(pin) {
  try { const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("makkidesk:" + pin));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join(""); }
  catch (e) { return "plain:" + pin; }
}
function renderSettings() {
  $("#view-settings").innerHTML = `<div class="grid2">
  <div class="card"><h2>Settings</h2><p class="sub">Shob data tomar browser ei thake, localStorage e. Kono server nai, tracking nai.</p>
    <div class="field"><label>${db.pinHash ? "Change PIN lock" : "Set PIN lock (optional)"}</label><input id="setPin" type="password" inputmode="numeric" maxlength="8" placeholder="4 to 8 digit PIN"></div>
    <div class="row" style="margin-top:12px"><button class="btn small" onclick="savePin()">Save PIN</button>
    ${db.pinHash ? '<button class="btn small ghost" onclick="removePin()">Remove PIN</button><button class="btn small ghost" onclick="lockNow()">Lock now</button>' : ""}</div>
    <p class="note">PIN bhule gele browser data clear korle reset hobe, backup age theke export kore rekho.</p></div>
  <div class="card"><h2>Backup</h2><p class="sub">Accounts, router, prompts, projects JSON file e export ba import koro.</p>
    <div class="row"><button class="btn small" onclick="exportJson()">Export backup</button>
    <label class="btn small ghost" style="cursor:pointer">Import backup<input type="file" accept=".json" style="display:none" onchange="importJson(this)"></label>
    <button class="btn small danger" onclick="resetAll()">Reset all data</button></div>
    <p class="note">Created by <a href="https://mdomarmakki.com" target="_blank" rel="noopener" style="color:var(--burgundy);font-weight:700">MD Omar Makki</a>, maintained by <a href="https://techmakki.com" target="_blank" rel="noopener" style="color:var(--burgundy);font-weight:700">Tech Makki</a>. Free and open source, AGPL-3.0. Landing page planned on omarmakki.com.</p></div></div>`;
}
window.savePin = async () => { const p = $("#setPin").value.trim(); if (p.length < 4) { toast("PIN kom pokkhe 4 digit hote hobe."); return; } db.pinHash = await hashPin(p); save(); go("settings"); toast("PIN lock saved."); };
window.removePin = () => { db.pinHash = ""; save(); go("settings"); toast("PIN removed."); };
window.lockNow = () => { $("#lockScreen").classList.add("on"); $("#pinInput").value = ""; $("#pinInput").focus(); };
window.exportJson = () => { const blob = new Blob([JSON.stringify(db, null, 2)], { type: "application/json" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "makkidesk-backup.json"; a.click(); toast("Backup downloaded."); };
window.importJson = input => { const f = input.files[0]; if (!f) return; const r = new FileReader();
  r.onload = () => { try { const d = JSON.parse(r.result); if (!d.accounts) throw 0; db = d; save(); go("home"); toast("Backup imported."); } catch (e) { toast("File ta thik backup mone hocche na."); } };
  r.readAsText(f); };
window.resetAll = () => { if (confirm("Shob data reset kore default e jabe. Sure?")) { db = seed(); save(); go("home"); toast("Reset done."); } };

$("#unlockBtn").onclick = async () => { if (await hashPin($("#pinInput").value.trim()) === db.pinHash) { $("#lockScreen").classList.remove("on"); toast("Welcome back, Omar Makki."); } else toast("PIN bhul, abar try koro."); };
$("#pinInput").addEventListener("keydown", e => { if (e.key === "Enter") $("#unlockBtn").click(); });
$("#newChatBtn").onclick = () => { go("home"); setTimeout(() => $("#homePrompt") && $("#homePrompt").focus(), 50); };
$("#globalSearch").addEventListener("input", () => { if (view === "home" || view === "prompts") go(view); });
(function init() {
  const h = new Date().getHours();
  $("#greeting").textContent = (h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening") + ", Omar Makki";
  go("home");
  if (db.pinHash) lockNow();
})();
