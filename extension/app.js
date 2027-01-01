const AIS=[
{id:"muse",name:"Muse",url:"https://muse.ai",icon:"assets/icons/metaai.png",note:"Meta AI"},
{id:"chatgpt",name:"ChatGPT",url:"https://chatgpt.com",icon:"assets/icons/chatgpt.png",note:"OpenAI"},
{id:"gemini",name:"Gemini",url:"https://gemini.google.com",icon:"assets/icons/googlegemini.svg",note:"Google"},
{id:"claude",name:"Claude",url:"https://claude.ai",icon:"assets/icons/claude.svg",note:"Anthropic"},
{id:"deepseek",name:"DeepSeek",url:"https://chat.deepseek.com",icon:"assets/icons/deepseek.svg",note:"DeepSeek"},
{id:"grok",name:"Grok",url:"https://grok.com",icon:"assets/icons/grok.png",note:"xAI"},
{id:"perplexity",name:"Perplexity",url:"https://www.perplexity.ai",icon:"assets/icons/perplexity.svg",note:"Search AI"}];
const TASKS=[["coding","Coding"],["writing","Writing"],["research","Research"],["image","Image prompt"],["bangla","Bangla content"],["default","Default AI"]];
const DEFAULTS={coding:"claude",writing:"chatgpt",research:"perplexity",image:"gemini",bangla:"chatgpt",default:"muse",mode:"auto"};
const store={
 async get(){try{if(typeof chrome!=="undefined"&&chrome.storage){const r=await chrome.storage.local.get("router");return{...DEFAULTS,...(r.router||{})}}}catch(e){} return{...DEFAULTS,...JSON.parse(localStorage.getItem("router")||"{}")}},
 async set(v){try{if(typeof chrome!=="undefined"&&chrome.storage){await chrome.storage.local.set({router:v});return}}catch(e){} localStorage.setItem("router",JSON.stringify(v))}};
let router={...DEFAULTS};
function toast(m){const t=document.getElementById("toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function detect(p){p=p.toLowerCase();
 if(/code|bug|function|api|python|javascript|error|debug/.test(p))return"coding";
 if(/image|photo|logo|design|thumbnail|poster/.test(p))return"image";
 if(/research|source|latest|news|compare|fact/.test(p))return"research";
 if(/bangla|বাংলা|bengali/.test(p))return"bangla";
 if(/write|essay|caption|script|email|blog/.test(p))return"writing";
 return"default"}
async function openAI(id,prompt){
 const ai=AIS.find(a=>a.id===id)||AIS[0];
 if(prompt){try{await navigator.clipboard.writeText(prompt);toast("Prompt copied, paste in "+ai.name)}catch(e){toast("Opening "+ai.name)}}
 if(typeof chrome!=="undefined"&&chrome.tabs)chrome.tabs.create({url:ai.url});else window.open(ai.url,"_blank")}
function render(){
 document.getElementById("grid").innerHTML=AIS.map(a=>`<button class="ai" data-id="${a.id}"><img src="${a.icon}" alt=""><span><b>${a.name}</b><span>${a.note}</span></span></button>`).join("");
 document.querySelectorAll(".ai").forEach(b=>b.onclick=()=>openAI(b.dataset.id,document.getElementById("prompt").value.trim()));
 document.getElementById("routes").innerHTML=TASKS.map(([k,label])=>`<label>${label}</label><select data-task="${k}">${AIS.map(a=>`<option value="${a.id}" ${router[k]===a.id?"selected":""}>${a.name}</option>`).join("")}</select>`).join("");
 document.querySelectorAll("[data-task]").forEach(s=>s.onchange=async()=>{router[s.dataset.task]=s.value;await store.set(router);toast("Smart Router saved")});
 const mode=document.getElementById("mode");mode.value=router.mode;
 mode.onchange=async()=>{router.mode=mode.value;await store.set(router)}}
document.getElementById("routeBtn").onclick=()=>{
 const p=document.getElementById("prompt").value.trim();
 const task=router.mode==="auto"?detect(p):document.getElementById("manualTask").value;
 openAI(router[task],p)};
const panelBtn=document.getElementById("panelBtn");
if(panelBtn)panelBtn.onclick=async()=>{
 try{const w=await chrome.windows.getCurrent();await chrome.sidePanel.open({windowId:w.id});window.close()}
 catch(e){toast("Side panel unavailable here")}};
store.get().then(r=>{router=r;render()});
