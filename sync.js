// ===== Sincronização pelo GitHub Pages =====
// Notebook (modo "edit"): publica o progresso em progresso.json no repositório e envia as fotos das provas.
// Celular (modo "view"): ao abrir, carrega o progresso.json publicado e as fotos do repositório.
const SYNC_KEY="sync_cfg_v1";
const onWeb=/^https?:$/.test(location.protocol);
function syncCfg(){const c=JSON.parse(localStorage.getItem(SYNC_KEY)||"{}");
  if(location.hostname.endsWith("github.io")){c.owner=c.owner||location.hostname.split(".")[0];c.repo=c.repo||location.pathname.split("/").filter(Boolean)[0]||c.owner+".github.io"}
  c.branch=c.branch||"main";c.mode=c.mode||(c.token?"edit":"view");return c}
const saveCfg=c=>localStorage.setItem(SYNC_KEY,JSON.stringify(c));
const b64=str=>btoa(unescape(encodeURIComponent(str)));
const blob64=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(String(f.result).split(",")[1]);f.readAsDataURL(b)});
async function gh(c,path,opt={}){
  const u=`https://api.github.com/repos/${c.owner}/${c.repo}/contents/${path}`;
  return fetch(opt.method==="PUT"?u:u+`?ref=${c.branch}`,{...opt,headers:{"Authorization":"Bearer "+c.token,"Accept":"application/vnd.github+json",...(opt.headers||{})}});
}
async function ghPut(c,path,content64,msg){
  let sha;const g=await gh(c,path);if(g.ok)sha=(await g.json()).sha;else if(g.status!==404)throw new Error("GitHub respondeu "+g.status+" ao ler "+path);
  const r=await gh(c,path,{method:"PUT",body:JSON.stringify({message:msg,content:content64,branch:c.branch,...(sha?{sha}:{})})});
  if(!r.ok){const t=await r.text();throw new Error(r.status===401||r.status===403?"Token sem permissão (precisa de Contents: Read and write neste repositório).":"Erro "+r.status+": "+t.slice(0,140))}
}

// ---------- status no botão ----------
let pubTimer=null,applyingRemote=false;
function setSyncLabel(t){const b=$("sync");if(b)b.textContent=t;const s=$("syncSt");if(s)s.textContent=t==="☁ Sincronizar"?"":t}
async function publish(manual){
  const c=syncCfg();if(c.mode!=="edit"||!c.token||!c.owner||!c.repo){if(manual)openSync();return}
  setSyncLabel("☁ Publicando…");
  try{await ghPut(c,"progresso.json",b64(JSON.stringify(S)),"Atualiza progresso "+new Date().toLocaleString("pt-BR"));
    c.last=Date.now();saveCfg(c);setSyncLabel("☁ Publicado "+new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}));
    if(manual)modal(`<h3>✓ Progresso publicado</h3><p>O celular vai mostrar a versão nova ao abrir o site (o GitHub leva cerca de 1 minuto para atualizar).</p><div class="mact"><button class="btn primary" data-close>OK</button></div>`)}
  catch(e){setSyncLabel("☁ Erro ao publicar");if(manual)modal(`<h3>Não consegui publicar</h3><p>${e.message}</p><div class="mact"><button class="btn" data-close>Fechar</button></div>`)}
}
window.onSaved=()=>{if(applyingRemote)return;const c=syncCfg();if(c.mode!=="edit"||!c.token)return;
  setSyncLabel("☁ Alterações não publicadas");clearTimeout(pubTimer);pubTimer=setTimeout(()=>publish(false),20000)};

// ---------- carregar o progresso publicado ----------
async function loadRemote(){
  if(!onWeb)return;const c=syncCfg();
  try{const r=await fetch("progresso.json?t="+Date.now(),{cache:"no-store"});if(!r.ok)return;const n=await r.json();if(!n||!n.items)return;
    const newer=(n.savedAt||0)>(S.savedAt||0);
    if(c.mode==="view"||newer){applyingRemote=true;S={items:{},days:{},sims:[],simEdit:{},metas:S.metas,...n};ITEMS.forEach(i=>st(i.id));
      localStorage.setItem(KEY,JSON.stringify(S));applyingRemote=false;renderAll()}
    const when=n.savedAt?new Date(n.savedAt).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}):"—";
    if(c.mode==="view"){const bn=document.createElement("div");bn.className="viewbar";bn.innerHTML=`👁 Modo visualização · progresso do notebook de <b>${when}</b> <button class="tolv" id="vbReload">atualizar</button>`;
      document.querySelector(".top").after(bn);$("vbReload").onclick=()=>location.reload();setSyncLabel("👁 Só visualização")}
  }catch(_){}
}

// ---------- configuração ----------
function openSync(){
  const c=syncCfg();
  const w=modal(`<h3>☁ Sincronizar notebook → celular</h3>
    <p class="hint">No <b>notebook</b>, use "Notebook (eu marco aqui)" e cole o token. No <b>celular</b>, deixe "Celular (só ver)": ele carrega sozinho o que o notebook publicou.</p>
    <div class="syncgrid">
      <label class="mlab">Este aparelho é<select id="sMode"><option value="edit">Notebook (eu marco aqui)</option><option value="view">Celular (só ver)</option></select></label>
      <label class="mlab">Usuário do GitHub<input class="minp" id="sOwner" value="${c.owner||""}" placeholder="seu-usuario"></label>
      <label class="mlab">Repositório<input class="minp" id="sRepo" value="${c.repo||""}" placeholder="enem"></label>
      <label class="mlab">Branch<input class="minp" id="sBranch" value="${c.branch||"main"}"></label>
      <label class="mlab" id="sTokL" style="grid-column:1/-1">Token do GitHub (só no notebook)<input class="minp" id="sTok" type="password" value="${c.token||""}" placeholder="github_pat_…"></label>
    </div>
    <p class="hint">${!onWeb?"⚠ Aqui dentro do Dia a sincronização não funciona; ela funciona no site publicado no GitHub Pages.":c.last?"Última publicação: "+new Date(c.last).toLocaleString("pt-BR"):"Ainda não publicado deste aparelho."}</p>
    <div class="mact"><button class="btn primary" id="sSave">Salvar</button><button class="btn" id="sPub">☁ Publicar agora</button><button class="btn" data-close>Fechar</button></div>`);
  const m=w.querySelector("#sMode");m.value=c.mode;const tg=()=>w.querySelector("#sTokL").style.display=m.value==="edit"?"":"none";tg();m.onchange=tg;
  const read=()=>({...c,mode:m.value,owner:w.querySelector("#sOwner").value.trim(),repo:w.querySelector("#sRepo").value.trim(),branch:w.querySelector("#sBranch").value.trim()||"main",token:w.querySelector("#sTok").value.trim()});
  w.querySelector("#sSave").onclick=()=>{saveCfg(read());w.remove();location.reload()};
  w.querySelector("#sPub").onclick=()=>{saveCfg(read());w.remove();publish(true)};
}

// ---------- enviar fotos da prova atual ----------
window.uploadPhotos=async()=>{
  const c=syncCfg(),p=QB.prova;
  if(c.mode!=="edit"||!c.token){openSync();return}
  const files=filesOf(p);if(!files.length){modal(`<p>Importe primeiro as fotos de <b>${PROVAS[p].nm}</b>.</p><div class="mact"><button class="btn" data-close>OK</button></div>`);return}
  const w=modal(`<h3>☁ Enviando fotos de ${PROVAS[p].nm}</h3><p id="upSt">Preparando…</p><div class="pbar" style="--c:var(--blue)"><i id="upBar"></i></div><p class="hint">Pode levar 1–2 minutos. Não feche a página.</p>`);
  let ok=0,skip=0,err="";
  for(const [i,f] of files.entries()){
    w.querySelector("#upSt").textContent=`Página ${f} (${i+1}/${files.length})`;w.querySelector("#upBar").style.width=((i+1)/files.length*100)+"%";
    try{const path=`provas/${p}/${f}.jpg`;const g=await gh(c,path);if(g.ok){skip++;continue}
      const b=await idbGet(p+"/"+f);if(!b)continue;await ghPut(c,path,await blob64(b),`Foto ${p} ${f}`);ok++}
    catch(e){err=e.message;break}}
  await publish(false);
  w.querySelector(".mbox").innerHTML=err?`<h3>Parou com erro</h3><p>${err}</p><p>${ok} fotos enviadas antes do erro.</p><div class="mact"><button class="btn" data-close>Fechar</button></div>`
    :`<h3>✓ Fotos no GitHub</h3><p>${ok} enviadas${skip?`, ${skip} já estavam lá`:""}. No celular, ${PROVAS[p].nm} já abre com as páginas.</p><div class="mact"><button class="btn primary" data-close>OK</button></div>`;
};

window.addEventListener("load",()=>{
  const b=$("sync");if(b)b.onclick=()=>openSync();
  const g=$("goCfg");if(g)g.onclick=()=>{const f=$("cfg");f.scrollIntoView({behavior:"smooth",block:"center"});f.classList.add("flash");setTimeout(()=>f.classList.remove("flash"),1200)};
  const c=syncCfg();setSyncLabel(c.mode==="edit"&&c.token?(c.last?"☁ Publicado "+new Date(c.last).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"☁ Sincronizar"):"☁ Sincronizar");
  loadRemote();
});
