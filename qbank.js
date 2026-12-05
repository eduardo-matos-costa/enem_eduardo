// ===== Banco de questões: todas as provas do ENEM (fotos das páginas guardadas no navegador) =====
const QB_YEARS=[];for(let y=2025;y>=2009;y--)QB_YEARS.push(y);
const AREA_PREF={CH:"CH",CN:"CN",LC:"LC",MT:"MAT"};
function mkProva(y,d){
  const old=y<=2016,q0=d===1?1:91;
  const area=q=>d===1?(old?(q<=45?"CH":"CN"):(q<=45?"LC":"CH")):(old?(q<=135?"LC":"MT"):(q<=135?"CN":"MT"));
  const sub=d===1?(old?"Humanas (1–45) e Natureza (46–90)":"Linguagens (1–45) e Humanas (46–90)"):(old?"Linguagens (91–135) e Matemática (136–180)":"Natureza (91–135) e Matemática (136–180)");
  return {id:y+"-D"+d,y,d,nm:`ENEM ${y} · ${d}º dia`,sub,q0,q1:q0+89,area};
}
const PROVAS={};QB_YEARS.forEach(y=>[1,2].forEach(d=>{const p=mkProva(y,d);PROVAS[p.id]=p}));
// mapas já conferidos por mim (arquivo da foto → 1ª questão da página)
const PRESET={
 "2016-D1":{"0002":1,"0003":3,"0004":7,"0005":11,"0006":15,"0007":18,"0008":21,"0009":24,"0010":27,"0011":31,"0012":33,"0013":37,"0014":40,"0015":42,
   "0016":46,"0017":48,"0018":52,"0019":55,"0020":58,"0021":61,"0022":63,"0023":67,"0024":69,"0025":71,"0026":75,"0027":78,"0028":81,"0029":83,"0030":87,"0031":89},
 // [1ª, última] quando há páginas faltando no meio
 "2016-D2":{"0006":[96,99],"0007":[100,103],"0008":[104,106],"0009":[107,109],"0010":[110,113],"0011":[114,116],"0012":[117,120],"0013":[121,124],"0014":[125,128],"0015":[129,132],
   "0016":[133,135],"0017":[136,138],"0018":[139,139],"0019":[140,142],"0020":[143,146],"0022":[150,151],"0023":[152,154],"0024":[155,158],"0025":[159,160],
   "0026":[161,164],"0027":[165,167],"0028":[168,171],"0029":[172,174],"0030":[175,177],"0031":[178,180]},
 "2017-D2":{"0002":[91,94],"0003":[95,98],"0004":[99,101],"0005":[102,103],"0006":[104,105],"0007":[106,109],"0008":[110,113],"0009":[114,116],"0010":[117,117],
   "0011":[118,121],"0012":[122,124],"0013":[125,129],"0014":[130,131],"0015":[132,135],"0016":[136,139],"0017":[140,143],"0018":[144,146],"0019":[147,148],"0020":[149,152],
   "0021":[153,155],"0022":[156,156],"0023":[157,159],"0024":[160,162],"0025":[163,165],"0026":[166,168],"0027":[169,172],"0028":[173,173],"0029":[174,175],"0030":[176,177],"0031":[178,180]}
};
// páginas das questões de língua estrangeira, separadas por língua
const PRESET_LANG={
 "2016-D2":{ING:{91:"0003",92:"0003",93:"0003",94:"0003",95:"0004"},ESP:{91:"0004",92:"0004",93:"0005",94:"0005",95:"0005"}}
};
// gabaritos oficiais INEP, caderno AMARELO (1º dia = caderno 2, 2º dia = caderno 5)
// g = 90 letras na ordem das questões (nas de língua estrangeira, a letra é do Inglês); esp = Espanhol nas 5 de língua; X = anulada
const GAB={
// blocos de 10 questões (1º dia: 1–10, 11–20… · 2º dia: 91–100, 101–110…)
"2016-D1":{g:"EEBCBCEDDB DDACCCBCAD ADBAADEDDA DCECAECBBB ADCECDBDCC ACADBADBCA BDEBEECECD DBCADCCBEB BEDBEAEACA"},
"2016-D2":{g:"DECEADADEB ABEAAEDCBC ABDCEBADCE BAAECBBCBD ABEBBCBAAC CEABDDCDBD DCEAECADBE CEBACBDABD BEBCDADCEE",esp:"CCEBB"},
"2017-D1":{g:"EDDCDCCEBD AEDAEDAABE DBBADEDEDD ABAABBDCBE ABBCCCDEAE ECAEBDBDBB AECDAEBCCC DAEBEABDBE DAADBCDDEC",esp:"BEEDE"},
"2017-D2":{g:"BCBBEBAAED DCBDADEEBA DECDCBCDAA EABCEEAAEC DCCDACCECE ECDADBBDBB DBAEBDDABE CBDCCDEDBB ACAEADAEAC"},
"2018-D1":{g:"BBEDCBBEAD ECACEDBEAD ABEDBABAEC CBEABDDBAC DCECBAEECD ECBEBDCACD EDEEDBDDEB CECDECAABE DBEBBEBECC",esp:"CBBDB"},
"2018-D2":{g:"BCACEEBBBD ACEDECAADD DABDBCCACD CBCEDEDABE BEAEAADAED ABBCAADBEX EBBDEEADCC CCDACEDDAB CBCAAEBBDD"},
"2019-D1":{g:"BBEDACBABA ECBBCCADCE BDBBCDDEEA AADDBECDEC AAECDCBABA DBBCEEEBCB ADCBEEDBBE ADBBACDBBA CCCCADACAC",esp:"BDACA"},
"2019-D2":{g:"BEEAAEBEEB ADEADDADAE ABCEDDDBCB CBCCACBCDA DCCEBBEDEE EAADBEBACA BCDBABECEC ACADCBDCCE DCDABECDDD"},
"2020-D1":{g:"CDEAABEBAD ADAAAAACBA EBDEADACDB BDBACECAAA DEBBEBDECB CCDEDDAEBD CDDCBBEDAB CCBACDBDEE CCADEDBECE",esp:"CAEEE"},
"2020-D2":{g:"CEDBDDDCAC CBDAEBADCB DCDXAAECED DDECDDCBDD AEDCCAEBCC XCCCACCDAB CCABCABCBA ECEDBBDBEE EDBBACCDAC"},
"2021-D1":{g:"ABBCADDCAC DCADABBBBD EBBACEADCE BDDACEEDDD BCDBDBBBAA EECBBABEEC EBAAEADBCA CAEABEDDEB BBADBCBADC",esp:"EAACA"},
"2021-D2":{g:"ADCDCDBBBE CDCCDCBCBD ABCAADCBEB ABEEBBBCAB EDEDEDDCAB DCCAEDCEBB DBDAEEBADC AECDBCCCCD DCEEBABXEE"},
"2022-D1":{g:"DECDBDDBCA BEDCAAADCC ECEEBABEEA AABDBCCCAB EECBBECBAB CDDAAECBCB ECAEBAEACD EEDABBCDDE ABCEDAAADB",esp:"DCEAA"},
"2022-D2":{g:"EACDDEBEAC CCDABCEECB BCCAEBEDAB EADBADDCBD DAAEBDBAAA CEBEDAECCB ECDEECBDCA BECBEABDDC CDBDXCBAAC"},
"2023-D1":{g:"BBBDACCEEE DEACBCACAA CAACAAAECB BEDBCCADBD EDDACDBAAD EADCDCABAB CDDEBAEABA ECABAACECD AECBDAABCD",esp:"ABAEA"},
"2023-D2":{g:"CAAADCCCCD DDABDCACDB EEEDCEDAEE CCDBEABDBA BBAEBDCECA CCBDECBEEA BEABDDAADD ABBBCCBCCD DAEBDAXEEB"},
"2024-D1":{g:"AACEADADEC BBDBEEBDDE CCBEDDCADB BDEBCEBDCE CEDDCDADAB CDCECEDEBB BEBCDBADAC BCADCEBEAD BAECAECEDA",esp:"DDDAC"},
"2024-D2":{g:"CAEDAACCAE EXCBBAEDBB CAACDEDCBC EECAAEDDDE BBDDBCECEB EDADCAADEC DBBCEBDCCC ACABBABBAD DDCEADBBCE"},
"2025-D1":{g:"AEDDDCECED AECAEBCBEB CECBDEBCED BABABCDDCC AABBACADED EADBDECEED CCDDECCBCE ABBACABACE EDDBBADABB",esp:"DBACD"},
"2025-D2":{g:"CBDDCDAEAA AECBBCEAEE BDEEXABBBD XCDCBBBDCE ADDCDCECCA DDBEBCACEC BDDDBADEEA BBECCDABEA DDEBEAAXCC"}
};
Object.values(GAB).forEach(v=>v.g=v.g.replace(/\s/g,""));
const isLang=(p,q)=>{const P=PROVAS[p];return P.y<=2016?(P.d===2&&q>=91&&q<=95):(P.d===1&&q>=1&&q<=5)};
function gabOf(p,q){
  const o=(S.qbgab||{})[qk(p,q)];if(o)return o;
  const G=GAB[p];if(!G)return "";const i=q-PROVAS[p].q0;
  if(isLang(p,q)&&(S.lingua||"ING")==="ESP"&&G.esp){const e=G.esp[i]||"";return e==="X"?"ANULADA":e}
  const c=G.g[i]||"";return c==="X"?"ANULADA":c;
}
const isRight=(p,q,a)=>{const g=gabOf(p,q);return g==="ANULADA"||a===g};
const QB={prova:"2016-D1",q:1,area:"",so:"",urls:{},have:{},mapping:false};
const qk=(p,q)=>p+"-Q"+q;
const qs=(p,q)=>{S.qb=S.qb||{};return S.qb[qk(p,q)]||{}};
const revItem=(p,q)=>{const P=PROVAS[p];return ITEMS.find(i=>i.id===AREA_PREF[P.area(q)]+String(P.y).slice(2)+"-Q"+q)};
const filesOf=p=>Object.keys(QB.have).filter(k=>k.startsWith(p+"/")).map(k=>k.slice(p.length+1)).sort();
const mapOf=p=>{S.qbmap=S.qbmap||{};return S.qbmap[p]||PRESET[p]||{}};
function pagesOf(p){
  const P=PROVAS[p],m=mapOf(p);
  const files=[...new Set([...filesOf(p),...Object.keys(m)])].filter(f=>m[f]!=null&&m[f]!=="");
  const arr=files.map(f=>{const v=m[f];return Array.isArray(v)?[f,+v[0],+v[1]]:[f,+v,null]}).sort((a,b)=>a[1]-b[1]||a[0].localeCompare(b[0]));
  return arr.map((x,i)=>{if(x[2]!=null)return x;const nx=arr.slice(i+1).find(y=>y[1]>x[1]);return [x[0],x[1],nx?nx[1]-1:P.q1]});
}
function pageOf(p,q){
  const L=PRESET_LANG[p];
  if(L&&isLang(p,q)){const f=(L[S.lingua||"ING"]||{})[q];if(f){const qsOn=Object.entries(L[S.lingua||"ING"]).filter(([,v])=>v===f).map(([k])=>+k);return [f,Math.min(...qsOn),Math.max(...qsOn)]}}
  return pagesOf(p).find(x=>q>=x[1]&&q<=x[2]);
}

// ---------- IndexedDB para as imagens ----------
let _db=null;
function idb(){if(_db)return Promise.resolve(_db);return new Promise((res,rej)=>{const r=indexedDB.open("enem_qbank",1);
  r.onupgradeneeded=()=>r.result.createObjectStore("img");r.onsuccess=()=>{_db=r.result;res(_db)};r.onerror=()=>rej(r.error)})}
const idbOp=(mode,fn)=>idb().then(db=>new Promise((res,rej)=>{const t=db.transaction("img",mode),st=t.objectStore("img"),r=fn(st);t.oncomplete=()=>res(r&&r.result);t.onerror=()=>rej(t.error)}));
const idbPut=(k,b)=>idbOp("readwrite",s=>s.put(b,k));
const idbGet=k=>idbOp("readonly",s=>s.get(k));
const idbDel=k=>idbOp("readwrite",s=>s.delete(k));
const idbKeys=()=>idbOp("readonly",s=>s.getAllKeys());
async function refreshHave(){try{const ks=await idbKeys();ks.forEach(k=>QB.have[k]=true)}catch(_){}}
async function imgURL(p,file){const k=p+"/"+file;if(QB.urls[k])return QB.urls[k];
  try{const b=await idbGet(k);if(b){QB.urls[k]=URL.createObjectURL(b);return QB.urls[k]}}catch(_){}
  return null}
async function importFiles(files){
  const p=QB.prova;let n=0;
  for(const f of files){const m=f.name.match(/(\d+)\.(jpe?g|png|webp)$/i);if(!m)continue;
    const file=m[1].slice(-4).padStart(4,"0"),k=p+"/"+file;
    try{await idbPut(k,f)}catch(_){}QB.urls[k]=URL.createObjectURL(f);QB.have[k]=true;n++}
  const msg=t=>modal(`<p>${t}</p><div class="mact"><button class="btn primary" data-close>OK</button></div>`);
  if(!n){msg("Nenhuma foto com número no nome foi encontrada (ex.: 0001.jpg).");return}
  const pend=filesOf(p).filter(f=>mapOf(p)[f]==null).length;
  QB.mapping=pend>0&&!PRESET[p];
  drawTop();drawGrid();QB.mapping?drawMap():openQ(QB.q);
  msg(`✓ ${n} fotos importadas para <b>${PROVAS[p].nm}</b>.`+(QB.mapping?" Agora diga qual é a 1ª questão de cada página (leva 1 minuto).":""));
}
async function clearProva(){const p=QB.prova;const w=modal(`<h3>Apagar as fotos de ${PROVAS[p].nm}?</h3><p>Só as fotos saem deste navegador. Suas respostas e o mapa ficam.</p><div class="mact"><button class="btn danger" data-ok>Apagar fotos</button><button class="btn" data-close>Cancelar</button></div>`);
  w.querySelector("[data-ok]").onclick=async()=>{w.remove();
  for(const f of filesOf(p)){try{await idbDel(p+"/"+f)}catch(_){}delete QB.have[p+"/"+f];delete QB.urls[p+"/"+f]}drawTop();drawGrid();openQ(QB.q)}}

// ---------- tela ----------
function renderQB(){
  const box=$("tab-qb");
  if(!box.dataset.built){
    box.dataset.built=1;
    box.innerHTML=`<div class="panel mb qbtop">
      <div class="qbsel"><select id="qbProva"></select><small class="muted" id="qbSub"></small></div>
      <div class="qbimp"><span id="qbImgInfo"></span>
        <label class="btn">📁 Importar pasta<input type="file" id="qbDir" webkitdirectory multiple hidden></label>
        <label class="btn">🖼 Importar fotos<input type="file" id="qbFiles" accept="image/*" multiple hidden></label>
        <button class="btn" id="qbMapBtn">🗺 Mapear páginas</button>
        <button class="btn" id="qbUp" title="Envia as fotos desta prova ao GitHub para aparecerem no celular">☁ Enviar fotos</button>
        <select id="qbLing" title="Língua estrangeira usada na correção"><option value="ING">Inglês</option><option value="ESP">Espanhol</option></select></div></div>
      <div class="kpis mb" id="qbScore"></div>
      <div class="qbwrap">
        <aside class="panel qbside">
          <div class="frow" style="margin-bottom:8px"><select id="qbArea"></select>
            <select id="qbSo"><option value="">Todas as questões</option><option value="rev">Só da minha revisão</option><option value="nr">Ainda não respondidas</option></select></div>
          <div class="qgrid" id="qbGrid"></div>
          <p class="hint">● azul = respondida · borda vermelha = está na sua revisão (errou ou chutou no simulado)</p>
        </aside>
        <section class="panel qbview" id="qbView"></section>
      </div>`;
    $("qbDir").onchange=e=>{importFiles([...e.target.files]);e.target.value=""};
    $("qbFiles").onchange=e=>{importFiles([...e.target.files]);e.target.value=""};
    $("qbProva").onchange=()=>{QB.prova=$("qbProva").value;QB.q=PROVAS[QB.prova].q0;QB.area="";QB.mapping=false;drawTop();drawGrid();openQ(QB.q)};
    $("qbLing").value=S.lingua||"ING";
    $("qbLing").onchange=()=>{S.lingua=$("qbLing").value;save();drawTop();drawGrid();QB.mapping?drawMap():openQ(QB.q)};
    $("qbUp").onclick=()=>window.uploadPhotos&&window.uploadPhotos();
    $("qbMapBtn").onclick=()=>{QB.mapping=!QB.mapping;QB.mapping?drawMap():openQ(QB.q)};
    $("qbArea").onchange=()=>{QB.area=$("qbArea").value;drawGrid()};
    $("qbSo").onchange=()=>{QB.so=$("qbSo").value;drawGrid()};
    $("qbGrid").onclick=e=>{const b=e.target.closest("[data-q]");if(b){QB.mapping=false;openQ(+b.dataset.q)}};
    document.addEventListener("keydown",e=>{if(TAB!=="qb"||QB.mapping||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
      if(e.key==="ArrowRight")step(1);if(e.key==="ArrowLeft")step(-1);
      if(/^[a-e]$/i.test(e.key))answer(e.key.toUpperCase())});
    refreshHave().then(()=>{drawTop();drawGrid();openQ(QB.q)});
    return;
  }
  drawTop();drawGrid();QB.mapping?drawMap():openQ(QB.q);
}
function drawTop(){
  const P=PROVAS[QB.prova];
  $("qbProva").innerHTML=QB_YEARS.map(y=>`<optgroup label="ENEM ${y}">${[1,2].map(d=>{const id=y+"-D"+d,n=filesOf(id).length,a=Object.keys(S.qb||{}).filter(k=>k.startsWith(id+"-Q")&&S.qb[k].alt).length;
    return `<option value="${id}" ${id===QB.prova?"selected":""}>${PROVAS[id].nm}${n?" · 📷 "+n:""}${a?" · ✎ "+a:""}</option>`}).join("")}</optgroup>`).join("");
  $("qbSub").textContent=P.sub;
  const as=[...new Set(Array.from({length:90},(_,i)=>P.area(P.q0+i)))];
  $("qbArea").innerHTML=`<option value="">Área: todas</option>`+as.map(a=>`<option value="${a}" ${QB.area===a?"selected":""}>${AREAS[a].nm}</option>`).join("");
  const n=filesOf(QB.prova).length,pg=pagesOf(QB.prova).filter(x=>QB.have[QB.prova+"/"+x[0]]).length;
  $("qbImgInfo").innerHTML=!n?`<span class="muted">Sem fotos desta prova ainda</span>`:pg?`<span class="up">✓ ${n} fotos · ${pg} páginas mapeadas</span> <button class="tolv" id="qbClr">apagar fotos</button>`:`<span class="down">${n} fotos, falta mapear</span>`;
  const c=$("qbClr");if(c)c.onclick=clearProva;
  drawScore();
}
function drawScore(){
  const p=QB.prova,P=PROVAS[p],hasG=!!GAB[p];
  const as=[...new Set(Array.from({length:90},(_,i)=>P.area(P.q0+i)))];
  const st=a=>{let r=0,ok=0,ch=0,chok=0,cert=0,certbad=0;for(let q=P.q0;q<=P.q1;q++){if(a&&P.area(q)!==a)continue;const s=qs(p,q);if(!s.alt)continue;r++;
    const k=hasG&&isRight(p,q,s.alt);if(k)ok++;if(s.conf==="Chute"){ch++;if(k)chok++}if(s.conf==="Certeza"&&hasG&&!k)certbad++}return {r,ok,ch,chok,certbad}};
  const t=st("");
  $("qbScore").innerHTML=as.map(a=>{const x=st(a);return `<div class="kpi" style="--c:${AREAS[a].c}"><small>${AREAS[a].nm}</small><b>${hasG?x.ok:"—"}<span>/${x.r} respondidas</span></b><em>${hasG&&x.r?Math.round(x.ok/x.r*100)+"% de acerto":"de 45 questões"}</em></div>`}).join("")+
    (hasG?`<div class="kpi" style="--c:var(--red)"><small>Erro com certeza</small><b>${t.certbad}</b><em>ilusão de competência</em></div>
    <div class="kpi" style="--c:#a855f7"><small>Chutes certos</small><b>${t.chok}<span>/${t.ch}</span></b><em>acertos que foram sorte</em></div>`:
    `<div class="kpi"><small>Gabarito</small><b>—</b><em>não cadastrado para ${P.y}</em></div>`);
}
function visibleQs(){const P=PROVAS[QB.prova],out=[];
  for(let q=P.q0;q<=P.q1;q++){if(QB.area&&P.area(q)!==QB.area)continue;if(QB.so==="rev"&&!revItem(QB.prova,q))continue;if(QB.so==="nr"&&qs(QB.prova,q).alt)continue;out.push(q)}return out}
function drawGrid(){const P=PROVAS[QB.prova],v=visibleQs();
  $("qbGrid").innerHTML=v.map(q=>{const s=qs(QB.prova,q),r=revItem(QB.prova,q),g=gabOf(QB.prova,q);
    const cls=[s.alt?"ans":"",r?"rev":"",q===QB.q&&!QB.mapping?"cur":"",g&&s.alt?(isRight(QB.prova,q,s.alt)?"ok":"bad"):""].join(" ");
    return `<button data-q="${q}" class="${cls}" style="--c:${AREAS[P.area(q)].c}" title="${r?r.assunto:""}">${q}</button>`}).join("")||`<div class="empty">Nada com esse filtro.</div>`;
}
function step(d){const v=visibleQs();let i=v.indexOf(QB.q);if(i<0)i=0;const n=v[Math.min(v.length-1,Math.max(0,i+d))];if(n)openQ(n)}
function answer(a){const k=qk(QB.prova,QB.q);S.qb=S.qb||{};const s=S.qb[k]||(S.qb[k]={});s.alt=s.alt===a?"":a;s.t=Date.now();if(s.alt)S.days[dkey(new Date())]=true;save();drawGrid();drawPanel();drawScore()}
function conf(c){const k=qk(QB.prova,QB.q);S.qb=S.qb||{};const s=S.qb[k]||(S.qb[k]={});s.conf=s.conf===c?"":c;save();drawGrid();drawPanel();drawScore()}

// ---------- mapear páginas ----------
async function drawMap(){
  const p=QB.prova,P=PROVAS[p],files=filesOf(p),m=mapOf(p);
  drawGrid();
  if(!files.length){$("qbView").innerHTML=`<div class="empty">Importe primeiro as fotos de <b>${P.nm}</b> com <b>📁 Importar pasta</b>.</div>`;return}
  $("qbView").innerHTML=`<div class="ph"><h3>🗺 Mapear páginas · ${P.nm}</h3><span>${files.length} fotos</span></div>
    <p class="hint" style="margin:0 0 10px">Em cada página, digite o número da <b>primeira questão</b> que aparece nela (ex.: ${P.q0}, ${P.q0+2}, ${P.q0+6}…). Deixe em branco a capa, a folha de respostas e páginas sem questão. O site descobre sozinho até onde vai cada página.</p>
    <div class="mapgrid" id="mapGrid">${files.map(f=>`<label class="mapc"><img data-f="${f}" alt="Página ${f}"><span>Página ${f}</span><input type="number" min="${P.q0}" max="${P.q1}" data-f="${f}" value="${Array.isArray(m[f])?m[f][0]:(m[f]??"")}" placeholder="1ª questão"></label>`).join("")}</div>
    <div class="frow" style="margin-top:12px"><button class="btn primary" id="mapSave">Salvar mapa</button><button class="btn" id="mapCancel">Cancelar</button><span class="hint" style="margin:0">Depois dá para corrigir quando quiser em 🗺 Mapear páginas.</span></div>`;
  for(const img of $("mapGrid").querySelectorAll("img")){const u=await imgURL(p,img.dataset.f);if(u)img.src=u}
  $("mapSave").onclick=()=>{S.qbmap=S.qbmap||{};const nm={};$("mapGrid").querySelectorAll("input").forEach(i=>{if(i.value!==""){const o=m[i.dataset.f];nm[i.dataset.f]=Array.isArray(o)&&o[0]===+i.value?o:+i.value}});
    S.qbmap[p]=nm;save();QB.mapping=false;drawTop();drawGrid();const pg=pagesOf(p);openQ(pg.length?pg[0][1]:P.q0)};
  $("mapCancel").onclick=()=>{QB.mapping=false;openQ(QB.q)};
}

// ---------- ver questão ----------
async function openQ(q){
  QB.q=q;const p=QB.prova,P=PROVAS[p],pg=pageOf(p,q);let url=pg?await imgURL(p,pg[0]):null;
  const remote=!url&&pg&&/^https?:$/.test(location.protocol);if(remote)url=`provas/${p}/${pg[0]}.jpg`;
  if(QB.q!==q||QB.mapping)return;
  const others=[];if(pg)for(let i=pg[1];i<=pg[2];i++)others.push(i);
  const n=filesOf(p).length;
  const msg=!n?`Ainda não há fotos de <b>${P.nm}</b> neste navegador.<br>Clique em <b>📁 Importar pasta</b> e escolha a pasta com as páginas dessa prova (ex.: 0001.jpg, 0002.jpg…).`
    :!pg?`As fotos foram importadas, mas a questão ${q} ainda não está em nenhuma página do mapa.<br>Clique em <b>🗺 Mapear páginas</b> e informe a 1ª questão de cada página.`
    :`A foto da página <b>${pg[0]}.jpg</b> não foi importada.`;
  $("qbView").innerHTML=`<div class="qbhead">
      <button class="btn" id="qbPrev">←</button>
      <div><b>Questão ${q}</b> <span class="tag c" style="--c:${AREAS[P.area(q)].c}">${AREAS[P.area(q)].nm}</span> <span class="muted" style="font-size:12px">${P.nm}</span>
        <small class="muted">${pg?`Página ${pg[0]} · nesta página: ${others.map(i=>i===q?`<b>${i}</b>`:`<a href="#" data-jq="${i}">${i}</a>`).join(", ")}`:"&nbsp;"}</small></div>
      <button class="btn" id="qbNext">→</button></div>
    <div id="qbPanel"></div>
    <div class="qbimg">${url?`<img src="${url}" alt="Página ${pg[0]} de ${P.nm}, com as questões ${pg[1]} a ${pg[2]}">`:`<div class="empty">${msg}</div>`}</div>`;
  $("qbPrev").onclick=()=>step(-1);$("qbNext").onclick=()=>step(1);
  const im=$("qbView").querySelector(".qbimg img");if(im&&remote)im.onerror=()=>{im.parentElement.innerHTML=`<div class="empty">A foto da página <b>${pg[0]}</b> ainda não foi enviada ao GitHub.<br>No notebook, abra esta prova e clique em <b>☁ Enviar fotos</b>.</div>`};
  $("qbView").querySelectorAll("[data-jq]").forEach(a=>a.onclick=e=>{e.preventDefault();openQ(+a.dataset.jq)});
  drawGrid();drawPanel();
}
function drawPanel(){
  const p=QB.prova,q=QB.q,s=qs(p,q),r=revItem(p,q),g=gabOf(p,q),an=g==="ANULADA";
  const C3=[["Chute","☹","var(--red)"],["Dúvida","😐","var(--blue)"],["Certeza","🙂","var(--green)"]];
  $("qbPanel").innerHTML=`<div class="qbans">
      <div class="alts">${"ABCDE".split("").map(a=>`<button data-a="${a}" class="${s.alt===a?'on':''} ${g&&!an&&s.alt?(a===g?'right':s.alt===a?'wrong':''):''}">${a}</button>`).join("")}</div>
      <div class="confs">${C3.map(([c,i,col])=>`<button data-c="${c}" style="--sc:${col}" class="${s.conf===c?'on':''}">${i} ${c}</button>`).join("")}</div>
      <div class="res">${an?`<span class="muted">Questão anulada pelo INEP: conta como acerto para todos</span>`:g?(s.alt?(s.alt===g?`<span class="up">✓ Acertou (gabarito ${g})</span>`:`<span class="down">✕ Errou · gabarito ${g}</span>`):`<span class="muted">Responda para ver a correção</span>`):`<span class="muted">Gabarito desta prova ainda não cadastrado</span>`}</div>
    </div>
    ${isLang(p,q)?`<div class="hint" style="margin:-4px 0 10px">Língua estrangeira: corrigindo pelo gabarito de <b>${(S.lingua||"ING")==="ESP"?"Espanhol":"Inglês"}</b>. Troque no topo da aba.</div>`:""}
    ${r?`<div class="qbrev">⚠ Esta questão está na sua revisão: <b>${r.assunto}</b> · ${r.pri} · no simulado: ${r.gab0||"—"}${r.conf0?" com "+r.conf0.toLowerCase():""}
      <button class="tolv" data-go="${r.id}">abrir na Revisão →</button>${typeof modOf==="function"&&modOf(r.id)?`<button class="tolv" data-lv="${modOf(r.id).id}">📘 ${modOf(r.id).nome} →</button>`:""}</div>`:""}`;
  $("qbPanel").querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>answer(b.dataset.a));
  $("qbPanel").querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>conf(b.dataset.c));
  const go=$("qbPanel").querySelector("[data-go]");if(go)go.onclick=()=>goTo(go.dataset.go);
  const lvb=$("qbPanel").querySelector("[data-lv]");if(lvb)lvb.onclick=()=>window.goToMod(lvb.dataset.lv);
}
window.renderQB=renderQB;
// conferência automática dos gabaritos (aparece no rodapé)
window.addEventListener("load",()=>{const bad=Object.entries(GAB).filter(([k,v])=>v.g.length!==90||(v.esp&&v.esp.length!==5)||/[^A-EX]/.test(v.g)).map(([k,v])=>`${k}(${v.g.length})`);
  const d=document.createElement("div");d.className="note";d.id="gabCheck";
  d.textContent=bad.length?`⚠ Conferência dos gabaritos: tamanho errado em ${bad.join(", ")}`:`Gabaritos oficiais carregados: ${Object.keys(GAB).length} provas (2016–2025, caderno amarelo).`;
  document.querySelector(".wrap").appendChild(d)});
