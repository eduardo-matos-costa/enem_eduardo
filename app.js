// ===== Estado, Painel e Revisão =====
const $=id=>document.getElementById(id);
const KEY="base_chutes_erros_v2", OLD="base_chutes_erros_v1";
const fresh=it=>({gab:it.gab0,conf:it.conf0,falha:"",anki:false,T:false,Q:false,A:false,ok:false});
let S=JSON.parse(localStorage.getItem(KEY)||"null");
if(!S){
  S={items:{},days:{}};
  const o=JSON.parse(localStorage.getItem(OLD)||"null");
  if(o){
    const MAP={"CN19-Q127":"CN19-Q98","CN19-Q94":"CN19-Q127","CN19-Q98":"CN19-Q94","CN19-Q110":"CN19-Q97","CN19-Q113":"CN19-Q117","CN19-Q112":"CN19-Q91","CN19-Q117":"CN19-Q114"};
    Object.entries(o.items||{}).forEach(([id,v])=>{const nid=MAP[id]||id,it=ITEMS.find(x=>x.id===nid);if(!it)return;const n=fresh(it);S.items[nid]={...n,...v,gab:v.gab||n.gab,conf:v.conf||n.conf}});
    S.days=o.days||{};
  }
}
S.items=S.items||{};S.days=S.days||{};S.sims=S.sims||[];S.simEdit=S.simEdit||{};S.metas=S.metas||{CN:750,MT:820,LC:"",CH:""};
function st(id){if(!S.items[id])S.items[id]=fresh(ITEMS.find(x=>x.id===id));return S.items[id]}
ITEMS.forEach(i=>st(i.id));
const save=()=>{S.savedAt=Date.now();localStorage.setItem(KEY,JSON.stringify(S));if(window.onSaved)window.onSaved()};localStorage.setItem(KEY,JSON.stringify(S));
const dkey=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const fmt=n=>n==null||n===""||isNaN(n)?"—":Number(n).toLocaleString("pt-BR",{minimumFractionDigits:1,maximumFractionDigits:1});
const COG={"Acerto|Certeza":["Acerto com certeza","#5fae5a"],"Acerto|Incerteza":["Acerto com incerteza","#d4a23a"],"Acerto|Chute":["Acerto no chute (sorte)","#e0954a"],
  "Erro|Certeza":["Erro com certeza (ilusão)","#9d7be0"],"Erro|Incerteza":["Erro com incerteza","#e5604b"],"Erro|Chute":["Erro no chute","#e5604b"]};
const cog=s=>s.gab&&s.conf?COG[s.gab+"|"+s.conf]:null;
function score(it){const s=st(it.id),c=cog(s);return PRI[it.pri].w+(it.dif==="Fácil"?1:0)+(c&&c[0].startsWith("Erro com certeza")?1.5:0)+(s.conf==="Chute"?.5:0)+(it.rec-1)*.5}
const exOrder=Object.keys(EXAMS);
const byTRI=(a,b)=>PRI[a.pri].o-PRI[b.pri].o||DIFO[a.dif]-DIFO[b.dif]||b.rec-a.rec||exOrder.indexOf(a.prova)-exOrder.indexOf(b.prova)||a.q-b.q;
const byPlano=(a,b)=>score(b)-score(a)||byTRI(a,b);

// ---------- abas ----------
let TAB="painel";
function showTab(t){TAB=t;document.querySelectorAll("#tabs button").forEach(b=>b.classList.toggle("on",b.dataset.t===t));
  document.querySelectorAll(".tab").forEach(s=>s.classList.toggle("on",s.id==="tab-"+t));window.scrollTo({top:0});renderAll()}
$("tabs").querySelectorAll("button").forEach(b=>b.onclick=()=>showTab(b.dataset.t));

// ---------- filtros ----------
const F={prova:"",area:"",disc:"",dif:"",pri:"",vol:"",rec:"",gab:"",conf:"",cog:"",falha:"",anki:"",status:"",q:"",tema:"",mod:"",modNm:""};
const opt=(el,label,vals)=>{el.innerHTML=`<option value="">${label}</option>`+vals.map(v=>Array.isArray(v)?`<option value="${v[0]}">${v[1]}</option>`:`<option>${v}</option>`).join("")};
opt($("fProva"),"Prova: todas",Object.entries(EXAMS).map(([k,v])=>[k,v.nm]));
opt($("fArea"),"Área: todas",Object.entries(AREAS).map(([k,v])=>[k,v.nm]));
opt($("fDisc"),"Disciplina: todas",[...new Set(ITEMS.map(i=>i.disc))].sort((a,b)=>a.localeCompare(b,"pt")));
opt($("fPri"),"Prioridade: todas",["Máxima","Alta","Média"]);
opt($("fDif"),"Dificuldade: todas",["Fácil","Média","Difícil"]);
opt($("fVol"),"Livro FB: todos",["Vol 1","Vol 2","Vol 3","Vol 4","Vol Único","Apostila",["_nm","Fora do mapa de livros"]]);
opt($("fRec"),"Recorrência: todas",[["2","Caiu 2+ vezes"],["3","Caiu 3+ vezes"],["1","Caiu só 1 vez"]]);
opt($("fGab"),"Gabarito: todos",["Acerto","Erro",["_","Sem registro"]]);
opt($("fConf"),"Confiança: todas",["Certeza","Incerteza","Chute",["_","Sem registro"]]);
opt($("fCog"),"Diagnóstico: todos",Object.values(COG).map(c=>c[0]));
opt($("fFalha"),"Tipo de falha: todos",["Conceito","Leitura/Interpretação","Atenção","TRI",["_","Sem registro"]]);
opt($("fAnki"),"Anki: todos",[["sim","Card criado"],["nao","Sem card"]]);
const SEL={prova:"fProva",area:"fArea",disc:"fDisc",pri:"fPri",dif:"fDif",vol:"fVol",rec:"fRec",gab:"fGab",conf:"fConf",cog:"fCog",falha:"fFalha",anki:"fAnki"};
Object.entries(SEL).forEach(([k,id])=>$(id).onchange=()=>{F[k]=$(id).value;syncSel();renderAll()});
function syncSel(){
  Object.entries(SEL).forEach(([k,id])=>{$(id).value=F[k];$(id).classList.toggle("set",!!F[k])});
  const at=$("activeTema"),lb=F.tema?`Assunto: ${F.tema}`:F.mod?`📘 ${F.modNm}`:"";at.classList.toggle("on",!!lb);at.innerHTML=lb?`${lb} <button title="Remover">✕</button>`:"";
  if(lb)at.querySelector("button").onclick=()=>{F.tema="";F.mod="";F.modNm="";syncSel();renderAll()};
  const n=["dif","vol","rec","gab","conf","cog","falha","anki"].filter(k=>F[k]).length;
  $("moreBtn").textContent=($("more").classList.contains("open")?"− Menos filtros":"+ Mais filtros")+(n?` (${n})`:"");
}
$("moreBtn").onclick=()=>{$("more").classList.toggle("open");syncSel()};
$("q").oninput=()=>{F.q=$("q").value.toLowerCase().trim();renderList()};
$("sort").onchange=renderList;$("group").onchange=renderList;
$("stChips").querySelectorAll(".chip").forEach(b=>b.onclick=()=>{F.status=b.dataset.v;$("stChips").querySelectorAll(".chip").forEach(x=>x.classList.toggle("on",x===b));renderList()});
function clearAll(){Object.keys(F).forEach(k=>F[k]="");$("q").value="";$("stChips").querySelectorAll(".chip").forEach((x,i)=>x.classList.toggle("on",i===0));syncSel()}
$("clear").onclick=()=>{clearAll();renderAll()};
function openRevisao(patch){clearAll();Object.assign(F,patch);syncSel();showTab("revisao")}

function pass(it){
  const s=st(it.id),c=cog(s);
  if(F.prova&&it.prova!==F.prova)return false; if(F.area&&it.area!==F.area)return false;
  if(F.disc&&it.disc!==F.disc)return false; if(F.dif&&it.dif!==F.dif)return false;
  if(F.pri&&it.pri!==F.pri)return false; if(F.tema&&it.tema!==F.tema)return false;
  if(F.mod&&!F.mod.includes(it.id))return false;
  if(F.vol){if(F.vol==="_nm"?!it.livro.includes("não consta"):!it.livro.startsWith(F.vol))return false}
  if(F.rec){if(F.rec==="1"?it.rec!==1:it.rec<+F.rec)return false}
  if(F.gab&&(F.gab==="_"?s.gab:s.gab!==F.gab))return false;
  if(F.conf&&(F.conf==="_"?s.conf:s.conf!==F.conf))return false;
  if(F.cog&&(!c||c[0]!==F.cog))return false;
  if(F.falha&&(F.falha==="_"?s.falha:s.falha!==F.falha))return false;
  if(F.anki==="sim"&&!s.anki)return false; if(F.anki==="nao"&&s.anki)return false;
  if(F.status==="todo"&&s.ok)return false; if(F.status==="done"&&!s.ok)return false;
  if(F.q){const h=(it.assunto+" q"+it.q+" "+it.q+" "+it.livro+" "+EXAMS[it.prova].nm+" "+it.disc).toLowerCase();if(!h.includes(F.q))return false}
  return true;
}

// ---------- painel ----------
function renderPainel(){
  const done=ITEMS.filter(i=>st(i.id).ok).length,tot=ITEMS.length;
  const ilus=ITEMS.filter(i=>{const c=cog(st(i.id));return c&&c[0].startsWith("Erro com certeza")}).length;
  const chutes=ITEMS.filter(i=>st(i.id).conf==="Chute").length, anki=ITEMS.filter(i=>st(i.id).anki).length;
  $("stats").innerHTML=`
   <div class="stat st-g"><div class="ic">✓</div><div class="l">Concluídos</div><div class="n">${done}</div><div class="s">de ${tot} itens de revisão</div></div>
   <div class="stat st-r"><div class="ic">✕</div><div class="l">Pendentes</div><div class="n">${tot-done}</div><div class="s">${ITEMS.filter(i=>i.pri==="Máxima"&&!st(i.id).ok).length} na Prioridade Máxima</div></div>
   <div class="stat st-b"><div class="ic">%</div><div class="l">Do caminho</div><div class="n">${Math.round(done/tot*100)}%</div><div class="s">${anki} cards no Anki</div></div>
   <div class="stat st-p"><div class="ic">!</div><div class="l">Ilusões · chutes</div><div class="n">${ilus} · ${chutes}</div><div class="s">erros com certeza · respostas no chute</div></div>`;
  let n=0,d=new Date();if(!S.days[dkey(d)])d.setDate(d.getDate()-1);while(S.days[dkey(d)]){n++;d.setDate(d.getDate()-1)}
  const L=["D","S","T","Q","Q","S","S"];let h="";
  for(let i=6;i>=0;i--){const x=new Date();x.setDate(x.getDate()-i);const on=S.days[dkey(x)];h+=`<div class="day ${on?'on':''} ${i===0&&!on?'today':''}"><i>${on?'🔥':''}</i>${i===0?'hoje':L[x.getDay()]}</div>`}
  $("streak").innerHTML=`<div><h3>🔥 ${n} ${n===1?'dia seguido':'dias seguidos'}</h3><p>${S.days[dkey(new Date())]?'Hoje já contou. Bora pro próximo item.':'Hoje ainda não contou. Concluir um item mantém a sequência.'}</p></div><div><div style="font-size:11px;color:var(--muted);letter-spacing:.08em;margin-bottom:6px">ÚLTIMOS 7 DIAS</div><div class="days">${h}</div></div>`;
  const pend=ITEMS.filter(i=>!st(i.id).ok).sort(byPlano).slice(0,6);
  $("next").innerHTML=pend.length?pend.map(i=>`<button class="nx" data-go="${i.id}" style="--c:${PRI[i.pri].c}"><span class="b">${score(i).toFixed(1)}</span><span>${i.assunto}</span><small>${EXAMS[i.prova].nm} · Q${i.q} · ${i.dif}</small></button>`).join(""):`<div class="empty">Tudo concluído. Parabéns! 🎉</div>`;
  $("next").querySelectorAll(".nx").forEach(b=>b.onclick=()=>goTo(b.dataset.go));
  const pa=ITEMS.filter(i=>!st(i.id).ok);$("areaTotal").textContent=`${pa.length} pendentes`;
  $("areas").innerHTML=Object.entries(AREAS).map(([k,a])=>{const p=pa.filter(i=>i.area===k).length,t=ITEMS.filter(i=>i.area===k).length;
    return `<button class="area" style="--c:${a.c}" data-a="${k}"><span class="dot">${a.i}</span><span><b>${a.nm}</b><small>${p?p+' pendentes de '+t:'Tudo revisado 🎉'}</small></span></button>`}).join("");
  $("areas").querySelectorAll(".area").forEach(b=>b.onclick=()=>openRevisao({area:b.dataset.a}));
  $("exams").innerHTML=Object.entries(EXAMS).map(([k,e])=>{const it=ITEMS.filter(i=>i.prova===k),dn=it.filter(i=>st(i.id).ok).length;
    return `<button class="exam" style="--c:${AREAS[e.area].c}" data-p="${k}"><div class="nm">${e.nm}</div><div class="tri">TRI ${fmt(e.tri)}</div><div class="pbar"><i style="width:${dn/it.length*100}%"></i></div><div class="pc">${dn}/${it.length} revisados</div></button>`}).join("");
  $("exams").querySelectorAll(".exam").forEach(b=>b.onclick=()=>openRevisao({prova:b.dataset.p}));
  const arr=Object.entries(TEMAS).filter(([,v])=>v.length>=2).sort((a,b)=>b[1].length-a[1].length||a[0].localeCompare(b[0],"pt"));
  $("recs").innerHTML=arr.map(([t,v])=>`<button class="rc ${v.every(i=>st(i.id).ok)?'done':''}" style="--c:${AREAS[v[0].area].c}" data-t="${t}"><b>${v.length}×</b>${t}</button>`).join("");
  $("recs").querySelectorAll(".rc").forEach(b=>b.onclick=()=>openRevisao({tema:b.dataset.t}));
}
function goTo(id){openRevisao({});setTimeout(()=>{const el=$("it-"+id);if(!el)return;el.scrollIntoView({behavior:"smooth",block:"center"});el.classList.add("flash");setTimeout(()=>el.classList.remove("flash"),1800)},80)}

// ---------- lista ----------
const seg=(id,f,vals,colors)=>`<div class="seg">${vals.map((v,i)=>`<button data-id="${id}" data-f="${f}" data-v="${v}" style="--sc:${colors[i]}" class="${st(id)[f]===v?'on':''}">${v}</button>`).join("")}</div>`;
function card(it){
  const s=st(it.id),c=cog(s),a=AREAS[it.area],p=PRI[it.pri];
  return `<div class="item ${s.ok?'done':''}" id="it-${it.id}" style="--c:${a.c}">
   <div class="stripe"></div>
   <input type="checkbox" class="ck" data-id="${it.id}" data-f="ok" ${s.ok?'checked':''} aria-label="Concluído">
   <div>
    <div class="ttl"><span class="q">Q.${it.q}</span>${it.assunto}</div>
    <div class="tags">
     <span class="tag c">${EXAMS[it.prova].nm}</span><span class="tag c" style="--c:${p.c}">${it.pri}</span>
     <span class="tag">${it.dif==="—"?"Dificuldade sem dado":it.dif}</span><span class="tag">${it.disc}</span>
     ${it.rec>1?`<button class="tag c" style="--c:var(--cyan)" data-tema="${it.tema}" title="Ver todas deste assunto">↻ caiu ${it.rec}×</button>`:""}
     ${c?`<span class="cog" style="color:${c[1]};background:color-mix(in srgb,${c[1]} 16%,transparent)">${c[0]}</span>`:""}
     ${!s.ok?`<span class="tag" title="Pontuação do plano de ataque">⚡ ${score(it).toFixed(1)}</span>`:""}
    </div>
    <div class="book">📘 ${it.livro}${typeof modOf==="function"&&modOf(it.id)?` <button class="tolv" data-lv="${modOf(it.id).id}">ver no sumário →</button>`:""}</div>
   </div>
   <div class="ctrl">
    <div class="r2">${seg(it.id,"gab",["Acerto","Erro"],["var(--green)","var(--red)"])}${seg(it.id,"conf",["Certeza","Incerteza","Chute"],["var(--green)","var(--yellow)","var(--orange)"])}</div>
    <div class="r2">
     <select data-id="${it.id}" data-f="falha" class="${s.falha?'set':''}"><option value="">Tipo de falha</option>${["Conceito","Leitura/Interpretação","Atenção","TRI"].map(v=>`<option ${s.falha===v?'selected':''}>${v}</option>`).join("")}</select>
     <span class="tqa">${["T","Q","A"].map(l=>`<button data-id="${it.id}" data-f="${l}" class="${s[l]?'on':''}" title="${{T:'Teoria no livro',Q:'Bateria de 15 questões',A:'Card no Anki'}[l]}">${l}</button>`).join("")}</span>
     <button class="anki ${s.anki?'on':''}" data-id="${it.id}" data-f="anki">${s.anki?'✓ Card':'+ Card'}</button>
    </div>
   </div>
  </div>`;
}
function sorter(a,b){
  const m=$("sort").value;
  if(m==="prova")return exOrder.indexOf(a.prova)-exOrder.indexOf(b.prova)||PRI[a.pri].o-PRI[b.pri].o||a.q-b.q;
  if(m==="disc")return a.disc.localeCompare(b.disc,"pt")||byPlano(a,b);
  if(m==="rec")return b.rec-a.rec||a.tema.localeCompare(b.tema,"pt")||byTRI(a,b);
  if(m==="dif")return DIFO[a.dif]-DIFO[b.dif]||PRI[a.pri].o-PRI[b.pri].o;
  if(m==="az")return a.assunto.localeCompare(b.assunto,"pt");
  if(m==="pri")return byTRI(a,b);
  return byPlano(a,b);
}
function renderList(){
  const its=ITEMS.filter(pass).sort(sorter);
  $("count").textContent=`${its.length} de ${ITEMS.length} itens`;
  $("tabCount").textContent=ITEMS.filter(i=>!st(i.id).ok).length||"";
  if(!its.length){$("list").innerHTML=`<div class="empty">Nenhum item com esses filtros.</div>`;return}
  const m=$("sort").value,keys={pri:i=>i.pri,prova:i=>i.prova,dif:i=>i.dif,disc:i=>i.disc,rec:i=>i.tema};
  if($("group").checked&&keys[m]){
    const key=keys[m],groups=[...new Set(its.map(key))];
    $("list").innerHTML=groups.map(g=>{const gi=its.filter(i=>key(i)===g),d=gi.filter(i=>st(i.id).ok).length;
      const c=m==="pri"?PRI[g].c:m==="prova"?AREAS[EXAMS[g].area].c:m==="dif"?"var(--blue)":AREAS[gi[0].area].c;
      const nm=m==="pri"?"Prioridade "+g:m==="prova"?EXAMS[g].nm+" · TRI "+fmt(EXAMS[g].tri):g==="—"?"Sem dado":g;
      return `<div class="grouph" style="--c:${c}"><i></i>${nm}<span>${d}/${gi.length} concluídos</span></div>`+gi.map(card).join("")}).join("");
  } else $("list").innerHTML=its.map(card).join("");
}
function markDay(){S.days[dkey(new Date())]=true}
$("list").addEventListener("click",e=>{
  const lvb=e.target.closest("button[data-lv]");if(lvb){window.goToMod(lvb.dataset.lv);return}
  const t=e.target.closest("button[data-tema]");if(t){F.tema=t.dataset.tema;syncSel();renderAll();window.scrollTo({top:0,behavior:"smooth"});return}
  const b=e.target.closest("button[data-f]");if(!b)return;
  const s=st(b.dataset.id),f=b.dataset.f;
  if(f==="gab"||f==="conf")s[f]=s[f]===b.dataset.v?"":b.dataset.v;
  else if(f==="anki"){s.anki=!s.anki;s.A=s.anki;if(!s.anki)s.ok=false;else if(s.T&&s.Q){if(!s.ok)markDay();s.ok=true}}
  else{s[f]=!s[f];if(f==="A")s.anki=s.A;if(s.T&&s.Q&&s.A){if(!s.ok)markDay();s.ok=true}else if(!s[f])s.ok=false}
  save();renderAll();
});
$("list").addEventListener("change",e=>{
  const el=e.target;if(!el.dataset||!el.dataset.f)return;const s=st(el.dataset.id);
  if(el.dataset.f==="ok"){s.ok=el.checked;if(el.checked){s.T=s.Q=s.A=true;s.anki=true;markDay()}else{s.T=s.Q=false}}else s[el.dataset.f]=el.value;
  save();renderAll();
});

// ---------- exportar / backup ----------
// janela própria (não depende de alert/confirm, que alguns navegadores bloqueiam aqui)
function modal(html){const w=document.createElement("div");w.className="mwrap";w.innerHTML=`<div class="mbox">${html}</div>`;
  w.addEventListener("click",e=>{if(e.target===w||e.target.closest("[data-close]"))w.remove()});document.body.appendChild(w);return w}
window.modal=modal;
function dl(blob,name){try{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);return true}catch(_){return false}}
// baixa o arquivo e, por garantia, mostra o conteúdo para copiar caso o download não aconteça
function exportBox(title,text,name,type,hint){
  const ok=dl(new Blob([text],{type}),name);
  const w=modal(`<h3>${title}</h3><p>${ok?`O download de <b>${name}</b> foi iniciado. Confira a pasta Downloads.`:"O navegador não deixou baixar o arquivo."}</p>
    <p class="hint">${hint} Se o arquivo não apareceu, use <b>Copiar</b> e cole num arquivo de texto ou numa planilha.</p>
    <textarea readonly class="mtext">${text.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</textarea>
    <div class="mact"><button class="btn primary" data-copy>📋 Copiar</button><button class="btn" data-dl>⬇ Baixar de novo</button><button class="btn" data-close>Fechar</button></div>`);
  w.querySelector("[data-copy]").onclick=async e=>{const ta=w.querySelector("textarea");try{await navigator.clipboard.writeText(text)}catch(_){ta.select();document.execCommand("copy")}e.target.textContent="✓ Copiado"};
  w.querySelector("[data-dl]").onclick=()=>dl(new Blob([text],{type}),name);
}
const today=()=>dkey(new Date());
$("csv").onclick=()=>{
  const H=["ID_Item","Prova_Edicao","Area_Conhecimento","Disciplina","Questao","Assunto_Topico","Recorrencia","Dificuldade_TRI","Status_Gabarito","Nivel_Confianca","Classificacao_Cognitiva","Prioridade_Ataque","Pontuacao_Plano","Livro_FB_Modulo","Tipo_Falha","Teoria","Questoes_15","Vacina_Anki","Concluido"];
  const sim=v=>v===true?"Sim":v===false?"Não":v;
  const rows=ITEMS.map(i=>{const s=st(i.id),c=cog(s);return [i.id,EXAMS[i.prova].nm,AREAS[i.area].nm,i.disc,i.q,i.assunto,i.rec,i.dif,s.gab,s.conf,c?c[0]:"",i.pri,score(i).toFixed(1).replace(".",","),i.livro,s.falha,sim(s.T),sim(s.Q),sim(s.anki),sim(s.ok)]});
  const txt="﻿"+[H,...rows].map(r=>r.map(v=>`"${String(v??"").replace(/"/g,'""')}"`).join(";")).join("\r\n");
  exportBox("⬇ CSV da revisão",txt.charCodeAt(0)===0xFEFF?txt:"﻿"+txt,`revisao_${today()}.csv`,"text/csv;charset=utf-8","É uma planilha com os 211 itens e tudo que você marcou. Abre no Excel ou no Google Planilhas.");
};
$("bkp").onclick=()=>exportBox("💾 Backup",JSON.stringify(S),`backup_ataque_erros_${today()}.json`,"application/json","Guarde este arquivo (ex.: no Drive). Para recuperar, use Restaurar. As fotos das provas não vão no backup.");
function applyRestore(t){try{const n=JSON.parse(t);if(!n||typeof n!=="object"||!n.items)throw 0;
    localStorage.setItem(KEY+"_antes_restaurar",JSON.stringify(S));
    S={items:{},days:{},sims:[],simEdit:{},metas:S.metas,...n};ITEMS.forEach(i=>st(i.id));save();renderAll();return true}catch(_){return false}}
$("rst").onchange=e=>{const f=e.target.files[0];e.target.value="";if(!f)return;f.text().then(t=>{
  modal(applyRestore(t)?`<h3>✓ Backup restaurado</h3><p>Seu progresso foi trocado pelo do arquivo <b>${f.name}</b>.</p><div class="mact"><button class="btn primary" data-close>OK</button></div>`
    :`<h3>Arquivo inválido</h3><p>Esse arquivo não é um backup desta plataforma. Use o arquivo .json baixado pelo botão Backup.</p><div class="mact"><button class="btn" data-close>Fechar</button></div>`)})};

// ---------- zerar com trava ----------
$("reset").onclick=()=>{
  const done=ITEMS.filter(i=>st(i.id).ok).length;
  const w=modal(`<h3>⚠ Zerar o progresso da Revisão</h3>
    <p>Isso apaga as marcações dos <b>211 itens</b> (T, Q, A, concluído, gabarito, confiança e falhas)${done?`, incluindo os <b>${done} itens já concluídos</b>`:""}, e a sequência de dias.</p>
    <p class="hint">Continuam salvos: simulados, metas, livros FB e banco de questões. Antes de zerar, eu guardo uma cópia para você poder desfazer.</p>
    <label class="mlab">Para confirmar, digite <b>ZERAR</b>:<input class="minp" autocomplete="off" placeholder="ZERAR"></label>
    <div class="mact"><button class="btn danger" data-go disabled>Zerar agora</button><button class="btn primary" data-close>Cancelar</button></div>`);
  const inp=w.querySelector("input"),go=w.querySelector("[data-go]");inp.focus();
  inp.oninput=()=>go.disabled=inp.value.trim().toUpperCase()!=="ZERAR";
  go.onclick=()=>{localStorage.setItem(KEY+"_antes_zerar",JSON.stringify(S));S.items={};S.days={};ITEMS.forEach(i=>st(i.id));save();renderAll();w.remove();
    const u=modal(`<h3>Revisão zerada</h3><p>Se foi sem querer, ainda dá para desfazer.</p><div class="mact"><button class="btn primary" data-undo>↩ Desfazer</button><button class="btn" data-close>OK</button></div>`);
    u.querySelector("[data-undo]").onclick=()=>{undoReset();u.remove()}};
};
function undoReset(){const b=localStorage.getItem(KEY+"_antes_zerar");if(!b)return;S=JSON.parse(b);ITEMS.forEach(i=>st(i.id));save();renderAll()}

function renderAll(){
  if(TAB==="painel"){renderPainel();if(window.renderLvPainel)window.renderLvPainel()}
  if(TAB==="revisao")renderList();
  if(TAB==="sim"&&window.renderSim)window.renderSim();
  if(TAB==="analise"&&window.renderAnalise)window.renderAnalise();
  if(TAB==="livros"&&window.renderLivros)window.renderLivros();
  if(TAB==="qb"&&window.renderQB)window.renderQB();
  $("tabCount").textContent=ITEMS.filter(i=>!st(i.id).ok).length||"";
}
syncSel();
// ---------- tema claro / escuro ----------
const TEMA_KEY="tema_v1",mqLight=matchMedia("(prefers-color-scheme: light)");
const cv=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
window.cv=cv;
function applyTheme(){const t=localStorage.getItem(TEMA_KEY)||"auto",d=t==="auto"?(mqLight.matches?"light":"dark"):t;
  document.documentElement.dataset.theme=d;const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=d==="light"?"#f5f0e6":"#111214";
  document.querySelectorAll("#themeSel button").forEach(b=>b.classList.toggle("on",b.dataset.v===t));renderAll()}
document.querySelectorAll("#themeSel button").forEach(b=>b.onclick=()=>{localStorage.setItem(TEMA_KEY,b.dataset.v);applyTheme()});
(mqLight.addEventListener?mqLight.addEventListener("change",applyTheme):mqLight.addListener(applyTheme));
// várias abas abertas: quando outra aba salva, esta recarrega o estado em vez de sobrescrever
window.addEventListener("storage",e=>{if(e.key!==KEY||!e.newValue)return;try{const n=JSON.parse(e.newValue);
  S={items:{},days:{},sims:[],simEdit:{},metas:S.metas,livros:{},...n};ITEMS.forEach(i=>st(i.id));renderAll()}catch(_){}});
window.addEventListener("load",applyTheme);
