// ===== Simulados e Análise =====
const charts={};
const chartColors=()=>{const v=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  return {card:v("--card"),muted:v("--muted"),soft:v("--soft"),ink:v("--ink"),line:v("--line2"),grid:v("--grid"),blue:v("--blue"),dim:v("--dim")}};
const dBR=d=>d?d.split("-").reverse().join("/"):"—";
function repSims(){
  return Object.entries(EXAMS).map(([k,e])=>{
    const it=ITEMS.filter(i=>i.prova===k);
    const acRev=it.filter(i=>i.gab0==="Acerto").length;
    return {id:k,src:"rel",nm:e.nm,area:e.area,ano:e.ano,tri:e.tri,data:(S.simEdit[k]&&S.simEdit[k].data!==undefined)?S.simEdit[k].data:e.data,
      acertos:e.dom+acRev,total:e.parcial?e.dom+it.length:45,parcial:!!e.parcial,rev:it.length,
      ilus:it.filter(i=>i.gab0==="Erro"&&i.conf0==="Certeza").length,chutes:it.filter(i=>i.conf0==="Chute").length,obs:e.parcial?"Extrato parcial do relatório":""};
  });
}
function allSims(){return [...repSims(),...S.sims.map(s=>({...s,src:"man",nm:AREAS[s.area].nm.replace("Ciências da ","").replace("Ciências ","")+" "+s.ano,total:45}))]}
const simOrder=(a,b)=>(a.ano-b.ano)||((a.data||"").localeCompare(b.data||""));
const meta=a=>S.metas[a]===""||S.metas[a]==null?null:+S.metas[a];
function areaStats(a){
  const s=allSims().filter(x=>x.area===a&&x.tri!=null&&x.tri!=="");
  const tris=s.map(x=>+x.tri);const avg=tris.length?tris.reduce((p,c)=>p+c,0)/tris.length:null;
  const dated=s.filter(x=>x.data).sort((x,y)=>x.data.localeCompare(y.data));
  const last=dated.length?dated[dated.length-1]:(s.length?[...s].sort(simOrder)[s.length-1]:null);
  const bestSim=s.length?s.reduce((p,c)=>+c.tri>+p.tri?c:p):null;
  return {n:s.length,avg,best:tris.length?Math.max(...tris):null,worst:tris.length?Math.min(...tris):null,last,bestSim,meta:meta(a)};
}

// ---------- SIMULADOS ----------
const KPI_KEY="sim_kpi_modo";
function renderSim(){
  // KPIs: última nota ou maior nota (botão alterna)
  const modo=localStorage.getItem(KPI_KEY)||"ultima";
  let tg=$("kpiToggle");
  if(!tg){tg=document.createElement("div");tg.id="kpiToggle";tg.className="themebtn kpitoggle";$("simKpis").before(tg)}
  tg.innerHTML=`<button data-v="ultima" class="${modo==="ultima"?"on":""}">🕒 Última nota</button><button data-v="maior" class="${modo==="maior"?"on":""}">🏆 Maior nota</button>`;
  tg.querySelectorAll("button").forEach(b=>b.onclick=()=>{localStorage.setItem(KPI_KEY,b.dataset.v);renderSim()});
  $("simKpis").innerHTML=Object.entries(AREAS).map(([k,a])=>{const s=areaStats(k);
    const sim=modo==="maior"?s.bestSim:s.last,val=sim?+sim.tri:null;
    const gap=val!=null&&s.meta!=null?val-s.meta:null;
    const quando=sim?(sim.data?dBR(sim.data):"ENEM "+sim.ano):"";
    const outro=modo==="maior"?(s.last?`última ${fmt(+s.last.tri)}`:""):(s.best!=null?`maior ${fmt(s.best)}`:"");
    return `<div class="kpi" style="--c:${a.c}"><div class="l"><i></i>${a.nm} · ${modo==="maior"?"maior":"última"} TRI</div><div class="n">${fmt(val)}</div>
      <div class="s">${sim?`${sim.nm} · ${quando}`:"Nenhum simulado"}${outro?` · ${outro}`:""}${gap!=null?` · <span class="${gap>=0?'up':'down'}">${gap>=0?'+':''}${fmt(gap)} da meta</span>`:(sim?" · defina uma meta":"")}</div></div>`}).join("");
  // metas
  $("metas").innerHTML=Object.entries(AREAS).map(([k,a])=>`<label>${a.nm}<input type="number" step="1" min="0" max="1000" data-meta="${k}" value="${S.metas[k]??""}" placeholder="sem meta" style="--c:${a.c}"></label>`).join("");
  $("metas").querySelectorAll("input").forEach(i=>i.onchange=()=>{S.metas[i.dataset.meta]=i.value;save();renderSim()});
  // gráficos (pequenos múltiplos, um por área)
  $("charts").innerHTML=Object.entries(AREAS).map(([k,a])=>`<div class="chartcard" style="--c:${a.c}"><h4><i></i>${a.nm}</h4><div class="sub" id="sub-${k}"></div><div class="chartbox"><canvas id="ch-${k}"></canvas></div></div>`).join("");
  Object.entries(AREAS).forEach(([k,a])=>{
    const sims=allSims().filter(x=>x.area===k&&x.tri!=="").sort(simOrder);
    const seen={};const labels=sims.map(x=>{const b=String(x.ano);seen[b]=(seen[b]||0)+1;return seen[b]>1||x.src==="man"?`${b} (${x.data?dBR(x.data).slice(0,5):"novo"})`:b});
    $("sub-"+k).textContent=sims.length?`${sims.length} simulados, por edição do ENEM`:"Nenhum simulado registrado ainda";
    if(charts[k])charts[k].destroy();
    if(!window.Chart||!sims.length)return;
    const m=meta(k),C=chartColors();
    const ds=[{label:"TRI",data:sims.map(x=>+x.tri),borderColor:a.c,backgroundColor:a.c,borderWidth:2,pointRadius:4,pointHoverRadius:6,pointBorderColor:C.card,pointBorderWidth:2,tension:.25}];
    if(m!=null)ds.push({label:"Meta",data:sims.map(()=>m),borderColor:C.muted,borderDash:[6,5],borderWidth:1.5,pointRadius:0,pointHoverRadius:0,fill:false});
    const vals=sims.map(x=>+x.tri).concat(m!=null?[m]:[]);
    charts[k]=new Chart($("ch-"+k),{type:"line",data:{labels,datasets:ds},options:{responsive:true,maintainAspectRatio:false,animation:{duration:300},
      interaction:{mode:"index",intersect:false},
      plugins:{legend:{display:m!=null,position:"bottom",labels:{color:C.soft,boxWidth:14,boxHeight:2,font:{size:11}}},
        tooltip:{backgroundColor:C.card,borderColor:C.line,borderWidth:1,titleColor:C.ink,bodyColor:C.soft,padding:10,
          callbacks:{title:t=>sims[t[0].dataIndex].nm+(sims[t[0].dataIndex].data?" · "+dBR(sims[t[0].dataIndex].data):""),
            label:c=>c.dataset.label==="Meta"?`Meta: ${fmt(c.raw)}`:`TRI: ${fmt(c.raw)} · acertos ${sims[c.dataIndex].acertos??"—"}/${sims[c.dataIndex].total}${sims[c.dataIndex].parcial?"*":""}`}}},
      scales:{x:{grid:{display:false},ticks:{color:C.muted,font:{size:11}},border:{color:C.line}},
        y:{suggestedMin:Math.floor((Math.min(...vals)-30)/50)*50,suggestedMax:Math.ceil((Math.max(...vals)+30)/50)*50,grid:{color:C.grid},ticks:{color:C.muted,font:{size:11},maxTicksLimit:5},border:{display:false}}}}});
  });
  // tabela
  const rows=allSims().sort((a,b)=>Object.keys(AREAS).indexOf(a.area)-Object.keys(AREAS).indexOf(b.area)||simOrder(a,b));
  $("simCount").textContent=`${rows.length} simulados`;
  $("simTable").innerHTML=`<thead><tr><th>Simulado</th><th>Data de realização</th><th class="num">Acertos</th><th class="num">% acerto</th><th class="num">TRI</th><th class="num">Meta</th><th class="num">Itens p/ revisar</th><th class="num">Ilusões</th><th class="num">Chutes</th><th>Origem</th><th></th></tr></thead><tbody>`+
   rows.map(r=>{const m=meta(r.area),pct=r.acertos!=null&&r.acertos!==""?r.acertos/r.total*100:null;
    return `<tr><td><span class="pill" style="--c:${AREAS[r.area].c}"><i></i>${r.nm}</span>${r.obs?`<div class="hint" style="margin:2px 0 0">${r.obs}</div>`:""}</td>
     <td><input type="date" value="${r.data||""}" data-sim="${r.id}" data-src="${r.src}"></td>
     <td class="num">${r.acertos??"—"}/${r.total}${r.parcial?"*":""}</td><td class="num">${pct==null?"—":fmt(pct)+"%"}</td>
     <td class="num"><b>${fmt(r.tri)}</b></td><td class="num ${m==null?'':(+r.tri>=m?'up':'down')}">${m==null?"—":(+r.tri>=m?"✓ ":"")+fmt(+r.tri-m)}</td>
     <td class="num">${r.src==="rel"?r.rev:"—"}</td><td class="num">${r.src==="rel"?r.ilus:"—"}</td><td class="num">${r.src==="rel"?r.chutes:"—"}</td>
     <td><span class="src">${r.src==="rel"?"Relatório":"Manual"}</span></td>
     <td>${r.src==="man"?`<button class="x" data-del="${r.id}" title="Excluir">✕</button>`:""}</td></tr>`}).join("")+"</tbody>";
  $("simTable").querySelectorAll("input[type=date]").forEach(i=>i.onchange=()=>{
    if(i.dataset.src==="rel"){S.simEdit[i.dataset.sim]={data:i.value}}else{const s=S.sims.find(x=>x.id===i.dataset.sim);if(s)s.data=i.value}
    save();renderSim()});
  $("simTable").querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{const w=modal(`<h3>Excluir este simulado?</h3><p>Ele sai do histórico e dos gráficos.</p><div class="mact"><button class="btn danger" data-ok>Excluir</button><button class="btn" data-close>Cancelar</button></div>`);
    w.querySelector("[data-ok]").onclick=()=>{S.sims=S.sims.filter(x=>x.id!==b.dataset.del);save();renderSim();w.remove()}});
}
$("sArea").innerHTML=Object.entries(AREAS).map(([k,a])=>`<option value="${k}">${a.nm}</option>`).join("");
$("sData").valueAsDate=new Date();
$("simForm").onsubmit=e=>{e.preventDefault();
  S.sims.push({id:"M"+Date.now(),data:$("sData").value,ano:+$("sAno").value,area:$("sArea").value,acertos:$("sAc").value===""?null:+$("sAc").value,tri:+$("sTri").value,obs:$("sObs").value.trim()});
  save();["sAno","sAc","sTri","sObs"].forEach(id=>$(id).value="");renderSim();
};
window.renderSim=renderSim;

// ---------- ANÁLISE ----------
function renderAnalise(){
  const all=ITEMS.map(i=>({i,s:st(i.id),c:cog(st(i.id))}));
  const cnt=(g,c)=>all.filter(x=>x.s.gab===g&&x.s.conf===c).length;
  const erros=all.filter(x=>x.s.gab==="Erro"),errosConf=erros.filter(x=>x.s.conf);
  const ilus=cnt("Erro","Certeza"),sorte=cnt("Acerto","Chute"),fragil=cnt("Acerto","Incerteza");
  const semConf=all.filter(x=>!x.s.conf).length;
  const pend=all.filter(x=>!x.s.ok);
  // resumo executivo
  const AS=Object.fromEntries(Object.keys(AREAS).map(k=>[k,areaStats(k)]));
  const comMeta=Object.entries(AS).filter(([,v])=>v.meta!=null&&v.avg!=null).map(([k,v])=>[k,v.avg-v.meta]).sort((a,b)=>a[1]-b[1]);
  const porArea=Object.keys(AREAS).map(k=>[k,pend.filter(x=>x.i.area===k).length]).sort((a,b)=>b[1]-a[1]);
  const disc={};pend.forEach(x=>disc[x.i.disc]=(disc[x.i.disc]||0)+1);const topDisc=Object.entries(disc).sort((a,b)=>b[1]-a[1]).slice(0,3);
  const faceis=pend.filter(x=>x.i.dif==="Fácil");
  const topRec=Object.entries(TEMAS).map(([t,v])=>[t,v.filter(i=>!st(i.id).ok).length,v.length]).filter(x=>x[1]>=2).sort((a,b)=>b[1]-a[1]).slice(0,3);
  const li=[];
  comMeta.forEach(([k,g])=>li.push(`<b>${AREAS[k].nm}:</b> média TRI ${fmt(AS[k].avg)} em ${AS[k].n} simulados, ${g>=0?`<span class="up">${fmt(g)} acima</span>`:`<span class="down">${fmt(-g)} abaixo</span>`} da meta de ${fmt(AS[k].meta)}.`));
  Object.entries(AS).filter(([,v])=>v.meta==null&&v.avg!=null).forEach(([k,v])=>li.push(`<b>${AREAS[k].nm}:</b> média TRI ${fmt(v.avg)} em ${v.n} simulados. Defina uma meta na aba Simulados para medir a distância.`));
  li.push(`<b>Onde está o volume:</b> ${AREAS[porArea[0][0]].nm} concentra ${porArea[0][1]} dos ${pend.length} itens pendentes. As disciplinas com mais itens são ${topDisc.map(([d,n])=>`${d} (${n})`).join(", ")}.`);
  if(errosConf.length)li.push(`<b>Ilusão de competência:</b> ${ilus} erros foram marcados com certeza, ${Math.round(ilus/errosConf.length*100)}% dos erros com confiança registrada. Nesses casos o conceito está errado na sua cabeça, então refazer questões sem rever a teoria tende a repetir o erro.`);
  li.push(`<b>Conhecimento frágil:</b> ${sorte} acertos foram no chute e ${fragil} com incerteza. Eles contam como acerto no gabarito, mas não são garantidos na próxima prova.`);
  if(faceis.length)li.push(`<b>Régua TRI:</b> ${faceis.length} ${faceis.length===1?"questão fácil continua":"questões fáceis continuam"} pendentes (${faceis.map(x=>x.i.assunto).slice(0,4).join(", ")}${faceis.length>4?"…":""}). Errar fácil pesa mais na TRI do que errar difícil.`);
  if(topRec.length)li.push(`<b>Assuntos que mais se repetem e ainda estão pendentes:</b> ${topRec.map(([t,n])=>`${t} (${n})`).join(", ")}. Estudar um deles resolve várias questões de uma vez.`);
  if(semConf)li.push(`<b>Dado faltando:</b> ${semConf} itens estão sem a confiança registrada, então os números de calibração acima ainda não contam esses itens.`);
  $("resumo").innerHTML=`<h3>Resumo executivo</h3><ul>${li.map(x=>`<li>${x}</li>`).join("")}</ul>`;
  // calibração
  const tot=all.filter(x=>x.s.gab&&x.s.conf).length||1;
  const cell=(g,c,col,lab)=>{const n=cnt(g,c);return `<div class="cell" style="--c:${col};--a:${Math.round(8+n/tot*120)}%"><b>${n}</b><small>${lab}</small></div>`};
  $("calib").innerHTML=`<div class="calib"><div></div><div class="h">Certeza</div><div class="h">Incerteza</div><div class="h">Chute</div>
    <div class="rh">Acerto</div>${cell("Acerto","Certeza","#22c55e","Domínio")}${cell("Acerto","Incerteza","#eab308","Frágil")}${cell("Acerto","Chute","#f97316","Sorte")}
    <div class="rh">Erro</div>${cell("Erro","Certeza","#a78bfa","Ilusão")}${cell("Erro","Incerteza","#ef4444","Lacuna")}${cell("Erro","Chute","#ef4444","Não sabia")}</div>
    <div class="calnote">Contagem dos ${tot} itens com gabarito e confiança registrados. <b>Ilusão</b> pede revisão de teoria antes de questões. <b>Frágil</b> e <b>Sorte</b> pedem só a bateria de 15 questões para confirmar. <b>Lacuna</b> e <b>Não sabia</b> pedem o ciclo completo T → Q → A.</div>`;
  // disciplinas
  const dl=[...new Set(ITEMS.map(i=>i.disc))].map(d=>[d,ITEMS.filter(i=>i.disc===d&&st(i.id).ok).length,ITEMS.filter(i=>i.disc===d&&!st(i.id).ok).length]).sort((a,b)=>(b[1]+b[2])-(a[1]+a[2]));
  if(charts.disc)charts.disc.destroy();const C=chartColors();
  if(window.Chart)charts.disc=new Chart($("discChart"),{type:"bar",data:{labels:dl.map(x=>x[0]),datasets:[
      {label:"Pendentes",data:dl.map(x=>x[2]),backgroundColor:C.blue,borderRadius:4,borderSkipped:false,barThickness:12},
      {label:"Concluídos",data:dl.map(x=>x[1]),backgroundColor:C.dim,borderRadius:4,borderSkipped:false,barThickness:12}]},
    options:{indexAxis:"y",responsive:true,maintainAspectRatio:false,animation:{duration:300},
      plugins:{legend:{position:"bottom",labels:{color:C.soft,boxWidth:12,font:{size:11}}},tooltip:{backgroundColor:C.card,borderColor:C.line,borderWidth:1,titleColor:C.ink,bodyColor:C.soft}},
      scales:{x:{stacked:true,grid:{color:C.grid},ticks:{color:C.muted,precision:0},border:{display:false}},y:{stacked:true,grid:{display:false},ticks:{color:C.soft,font:{size:11.5}},border:{color:C.line}}}}});
  // raio-x por área
  $("areaTable").innerHTML=`<thead><tr><th>Área</th><th class="num">Simulados</th><th class="num">TRI média</th><th class="num">Melhor</th><th class="num">Meta</th><th class="num">Distância</th><th class="num">Itens</th><th class="num">Pendentes</th><th class="num">Ilusões</th><th class="num">Frágeis + sorte</th><th class="num">Fáceis pend.</th></tr></thead><tbody>`+
    Object.entries(AREAS).map(([k,a])=>{const s=AS[k],it=all.filter(x=>x.i.area===k),g=s.avg!=null&&s.meta!=null?s.avg-s.meta:null;
      return `<tr><td><span class="pill" style="--c:${a.c}"><i></i>${a.nm}</span></td><td class="num">${s.n}</td><td class="num"><b>${fmt(s.avg)}</b></td><td class="num">${fmt(s.best)}</td><td class="num">${s.meta==null?"—":fmt(s.meta)}</td>
      <td class="num ${g==null?'':g>=0?'up':'down'}">${g==null?"—":(g>=0?"+":"")+fmt(g)}</td><td class="num">${it.length}</td><td class="num">${it.filter(x=>!x.s.ok).length}</td>
      <td class="num">${it.filter(x=>x.s.gab==="Erro"&&x.s.conf==="Certeza").length}</td><td class="num">${it.filter(x=>x.s.gab==="Acerto"&&(x.s.conf==="Chute"||x.s.conf==="Incerteza")).length}</td><td class="num">${it.filter(x=>!x.s.ok&&x.i.dif==="Fácil").length}</td></tr>`}).join("")+"</tbody>";
  // plano
  const top=ITEMS.filter(i=>!st(i.id).ok).sort(byPlano).slice(0,10);
  $("plano").innerHTML=top.length?`<div class="next">${top.map((i,n)=>{const s=st(i.id),c=cog(s),why=[i.pri,i.dif==="Fácil"?"fácil":"",c&&c[0].startsWith("Erro com certeza")?"ilusão":"",s.conf==="Chute"?"chute":"",i.rec>1?`caiu ${i.rec}×`:""].filter(Boolean).join(" · ");
    return `<button class="nx" data-go="${i.id}" style="--c:${PRI[i.pri].c}"><span class="b">${score(i).toFixed(1)}</span><span>${n+1}. ${i.assunto}</span><small>${EXAMS[i.prova].nm} Q${i.q} · ${why}</small></button>`}).join("")}</div>`:`<div class="empty">Nada pendente 🎉</div>`;
  $("plano").querySelectorAll(".nx").forEach(b=>b.onclick=()=>goTo(b.dataset.go));
  // falhas
  const tipos=["Conceito","Leitura/Interpretação","Atenção","TRI"],fc=tipos.map(t=>[t,all.filter(x=>x.s.falha===t).length]),mx=Math.max(1,...fc.map(x=>x[1])),tf=fc.reduce((p,c)=>p+c[1],0);
  $("falhas").innerHTML=tf?`<div class="bars">${fc.map(([t,n])=>`<div class="bar" style="--c:#3b82f6"><span>${t}</span><div class="tr"><i style="width:${n/mx*100}%"></i></div><span class="v">${n}</span></div>`).join("")}</div>
    <div class="calnote">${tf} itens com tipo de falha registrado. ${fc.sort((a,b)=>b[1]-a[1])[0][1]?`O tipo mais comum é <b>${fc[0][0]}</b>.`:""} Conceito pede teoria. Leitura pede treino de interpretação com tempo. Atenção pede revisão do gabarito antes de marcar. TRI indica fácil errada por pressa.</div>`
    :`<div class="empty" style="padding:16px">Você ainda não registrou nenhum tipo de falha. Ao revisar cada item, escolha "Tipo de falha" no card para este gráfico aparecer.</div>`;
}
window.renderAnalise=renderAnalise;
