// ===== Livros FB: sumário por módulo (a partir do seu mapa de livros) =====
// [disciplina, módulo, conteúdos, volume, regex p/ ligar aos itens da revisão]
const LIVROS=[
["Matemática","Matemática Básica","Razão, Proporção, Regra de 3, Porcentagem","Vol 1 (Livro 1)","Matemática Básica"],
["Matemática","Geometria Plana","Ângulos, Triângulos, Áreas, Polígonos","Vol 1 (Livro 1)","Geometria Plana"],
["Matemática","Contagem","Fatorial, Princípio Fundamental da Contagem","Vol 1 (Livro 1)","Contagem"],
["Matemática","Funções I","Conjuntos, Função Afim (1º Grau)","Vol 2 (Livro 2)","Funções I(?!I)"],
["Matemática","Trigonometria","Ciclo Trigonométrico, Seno, Cosseno","Vol 2 (Livro 2)","Trigonometria"],
["Matemática","Combinatória","Arranjos, Combinações, Probabilidade","Vol 2 (Livro 2)","Combinatória"],
["Matemática","Funções II","Função Quadrática (2º Grau), Logaritmos","Vol 3 (Livro 2)","Funções II"],
["Matemática","Estatística","Média, Moda, Mediana, Desvio Padrão","Vol 3 (Livro 2)","Estatística"],
["Matemática","Geometria Espacial","Prismas, Cilindros, Pirâmides, Esferas","Vol 3 e 4 (Livro 2)","Geometria Espacial"],
["Matemática","Geometria Analítica","Ponto, Reta, Circunferência, Cônicas","Vol 4 (Livro 2)","Geometria Analítica"],
["Matemática","Álgebra Linear","Matrizes, Determinantes, Sistemas Lineares","Vol 4 (Livro 2)",""],
["Matemática","Tópicos Avançados","Números Complexos, Polinômios","Vol 4 (Livro 2)",""],
["Física","Mecânica I (Cinemática)","MRU, MRUV, Queda Livre","Vol 1 (Livro 1)","Mecânica I(?!I)"],
["Física","Eletrostática","Carga, Força Coulomb, Campo Elétrico","Vol 1 (Livro 1)","Eletrostática"],
["Física","Termologia I","Termometria, Dilatação Térmica","Vol 1 (Livro 1)","Termologia I(?!I)"],
["Física","Óptica I","Espelhos Planos","Vol 1 (Livro 1)","Óptica I(?!I)"],
["Física","Mecânica II (Dinâmica)","Leis de Newton, Vetores, Forças","Vol 2 (Livro 2)","Mecânica II(?!I)"],
["Física","Eletrodinâmica I","Corrente, Tensão, Leis de Ohm","Vol 2 (Livro 2)","Eletrodinâmica I(?!I)"],
["Física","Termologia II","Calorimetria, Gases, Termodinâmica","Vol 2 (Livro 2)","Termologia II"],
["Física","Óptica II","Espelhos Esféricos, Refração","Vol 2 (Livro 2)","Óptica II(?!I)"],
["Física","Mecânica III (Energia)","Trabalho, Energia, Impulso, Atrito","Vol 3 (Livro 2)","Mecânica III"],
["Física","Eletrodinâmica II","Circuitos, Geradores, Capacitores","Vol 3 (Livro 2)","Eletrodinâmica II|Eletrodinâmica I e II"],
["Física","Óptica III","Lentes, Óptica da Visão","Vol 3 (Livro 2)","Óptica III"],
["Física","Ondulatória","Som, Ondas, Acústica","Vol 4 (Livro 2)","Ondulatória"],
["Física","Magnetismo","Campo Magnético, Indução","Vol 4 (Livro 2)","Magnetismo"],
["Física","Hidrostática","Pressão, Empuxo, Densidade","Vol 4 (Livro 2)","Hidrostática"],
["Química","Geral I","Atomística, Tabela Periódica, Separação","Vol 1 (Livro 1)","Química Geral I(?!I)"],
["Química","Físico-Química I","Termoquímica (Entalpia, Lei de Hess)","Vol 1 (Livro 1)","Físico-Química I(?![IV])"],
["Química","Orgânica I","Hidrocarbonetos, Petróleo","Vol 1 (Livro 1)","Orgânica I(?![IV])"],
["Química","Geral II","Ligações, Ácidos, Bases, Sais, Óxidos","Vol 2 (Livro 2)","Química Geral II(?!I)"],
["Química","Físico-Química II","Soluções, Concentração","Vol 2 (Livro 2)","Físico-Química II(?!I)"],
["Química","Orgânica II","Funções Oxigenadas e Nitrogenadas","Vol 2 (Livro 2)","Orgânica II(?!I)"],
["Química","Geral III","Estequiometria (Cálculos), Radioatividade","Vol 3 (Livro 2)","Química Geral III"],
["Química","Físico-Química III","Cinética, Equilíbrio Químico","Vol 3 (Livro 2)","Físico-Química III"],
["Química","Orgânica III","Isomeria Plana e Espacial","Vol 3 (Livro 2)","Orgânica III"],
["Química","Físico-Química IV","Eletroquímica (Pilhas, Eletrólise), pH","Vol 4 (Livro 2)","Físico-Química IV"],
["Química","Orgânica IV","Reações Orgânicas, Polímeros","Vol 4 (Livro 2)","Orgânica IV"],
["Biologia","Microbiologia","Vírus, Bactérias, Doenças","Vol 1 (Livro 1)",""],
["Biologia","Genética Básica","DNA/RNA, Síntese Proteica, Mendel","Vol 1 (Livro 1)","Genética"],
["Biologia","Evolução","Origem da Vida, Darwinismo","Vol 1 (Livro 1)","Evolução"],
["Biologia","Citologia","Organelas, Divisão Celular","Vol 2 (Livro 2)",""],
["Biologia","Histologia/Embrio","Tecidos, Embriologia","Vol 2 (Livro 2)",""],
["Biologia","Zoologia I","Invertebrados (Poríferos a Moluscos)","Vol 2 (Livro 2)",""],
["Biologia","Fisiologia Humana","Digestão, Respiração, Circulação, Nervoso","Vol 3 (Livro 2)","Fisiologia Humana"],
["Biologia","Botânica","Grupos Vegetais, Fisiologia das Plantas","Vol 3 (Livro 2)","Botânica"],
["Biologia","Zoologia II","Artrópodes e Vertebrados","Vol 3 e 4 (Livro 2)",""],
["Biologia","Ecologia","Cadeias, Ciclos, Poluição","Vol 4 (Livro 2)","Ecologia"],
["Biologia","Bioenergética","Fotossíntese, Respiração Celular","Vol 4 (Livro 2)","Bioenergética"],
["História","Brasil Colônia","Açúcar, Ouro, Escravidão","Vol 1 (Livro 1)","Brasil Colônia"],
["História","Geral Antiga","Grécia, Roma","Vol 1 (Livro 1)","Geral Antiga"],
["História","Brasil Império","Independência, 1º e 2º Reinado","Vol 2 (Livro 1)",""],
["História","Geral Medieval/Moderna","Feudalismo, Absolutismo, Renascimento","Vol 2 (Livro 1)","Medieval"],
["História","Brasil República","Velha, Vargas, Ditadura, Nova República","Vol 3 e 4 (Livro 1)","Brasil República"],
["História","Geral Contemporânea","Guerras Mundiais, Guerra Fria, Nazifascismo","Vol 3 e 4 (Livro 1)","Geral Contemporânea"],
["Geografia","Física","Cartografia, Relevo, Solo, Hidrografia","Vol 1 e 3 (Livro 1)","Geografia Física"],
["Geografia","Humana","Demografia, Urbanização, Migrações","Vol 2 e 3 (Livro 1)","Geografia Humana"],
["Geografia","Econômica","Agricultura, Indústria, Energia","Vol 4 (Livro 1)","Geografia Econômica"],
["Geografia","Geopolítica","Globalização, Blocos, Conflitos","Vol 4 (Livro 1)","Geopolítica"],
["Linguagens","Literatura I","Quinhentismo, Barroco, Arcadismo","Vol 1 e 2 (Livro 1)","Literatura I(?!I)"],
["Linguagens","Literatura II","Romantismo, Realismo, Naturalismo","Vol 2 (Livro 1)","Literatura II(?!I)"],
["Linguagens","Literatura III","Pré-Modernismo e Modernismo","Vol 3 e 4 (Livro 1)","Literatura III"],
["Linguagens","Gramática (Morfologia)","Classes de Palavras, Verbos, Pronomes","Vol 1 e 2 (Livro 1)","Morfologia"],
["Linguagens","Gramática (Sintaxe)","Orações, Crase, Regência, Concordância","Vol 3 e 4 (Livro 1)","Sintaxe"],
["Filosofia","Introdução e Antiga","Pré-Socráticos, Sofistas","Vol Único (Aula 01)","Aula 01"],
["Filosofia","Clássica","Sócrates, Platão, Aristóteles","Vol Único (Aula 02-03)","Aula 02-03"],
["Filosofia","Medieval","Patrística (Agostinho), Escolástica (Aquino)","Vol Único (Aula 05)",""],
["Filosofia","Moderna (Conhecimento)","Descartes (Racionalismo), Locke/Hume (Empirismo)","Vol Único (Aula 06)","Aula 06"],
["Filosofia","Moderna (Crítica)","Kant (Criticismo)","Vol Único (Aula 07)","Aula 07"],
["Filosofia","Política","Contratualistas (Hobbes, Locke, Rousseau)","Vol Único (Aula 10-12)","Aula 10-12"],
["Filosofia","Contemporânea","Nietzsche, Sartre (Existencialismo), Frankfurt","Vol Único (Aula 08-09)","Aula 08-09"],
["Filosofia","Eixos Temáticos","Ética, Moral, Liberdade, Estética","Vol Único (Aula 13-15)","Aula 13-15"],
["Sociologia","Clássicos I","Durkheim (Fato Social), Comte (Positivismo)","Vol Único (Aula 01)",""],
["Sociologia","Clássicos II","Marx (Classes), Weber (Ação Social)","Vol Único (Aula 02-03)",""],
["Sociologia","Brasil","Identidade, Gilberto Freyre, Sérgio B. Holanda","Vol Único (Aula 04-05)","Aula 04-05"],
["Sociologia","Instituições","Família, Escola, Religião, Estado","Vol Único (Aula 06-07)",""],
["Sociologia","Política","Cidadania, Direitos, Movimentos Sociais","Vol Único (Aula 10-12)","Aula 10-12"],
["Sociologia","Estratificação","Desigualdade, Pobreza","Vol Único (Aula 12-13)",""],
["Sociologia","Cultura","Diversidade, Indústria Cultural","Vol Único (Aula 14-15)","Aula 14-15"],
["Sociologia","Trabalho","Fordismo, Taylorismo, Toyotismo","Vol Único (Aula 03/11)","Aula 03/11"]
];
const DISC_COR={"Matemática":"#3b82f6","Física":"#22c55e","Química":"#22c55e","Biologia":"#22c55e","História":"#f97316","Geografia":"#f97316","Filosofia":"#f97316","Sociologia":"#f97316","Linguagens":"#eab308"};
const STRICT=["Filosofia","Sociologia"];
const splitTop=s=>{const out=[];let d=0,cur="";for(const ch of s){if(ch==="(")d++;if(ch===")")d--;if(ch===","&&d===0){out.push(cur.trim());cur=""}else cur+=ch}if(cur.trim())out.push(cur.trim());return out};
const MODS=LIVROS.map((r,i)=>{const id="L"+i+"-"+r[0].slice(0,3)+r[1].replace(/\W/g,"").slice(0,10);
  const rx=r[4]?new RegExp(r[4]):null;
  const itens=rx?ITEMS.filter(it=>rx.test(it.livro)&&(!STRICT.includes(r[0])||it.disc===r[0])):[];
  return {id,disc:r[0],nome:r[1],topicos:splitTop(r[2]),vol:r[3],itens}});
const lv=id=>{S.livros=S.livros||{};return S.livros[id]||(S.livros[id]={done:{},extra:[]})};
const modTotal=m=>m.topicos.length+lv(m.id).extra.length;
const modDone=m=>{const s=lv(m.id);return m.topicos.filter((_,i)=>s.done[i]).length+s.extra.filter(e=>e.done).length};
const LF={disc:"",vol:"",q:"",pend:false,erros:false};

function renderLivros(){
  const box=$("tab-livros");
  if(!box.dataset.built){
    box.dataset.built=1;
    box.innerHTML=`<div class="panel mb"><div class="ph"><h3>Progresso nos livros do Farias Brito</h3><span id="lvTot"></span></div><div class="bars" id="lvBars"></div>
      <p class="hint">Os módulos e conteúdos vêm do seu mapa de livros FB. Para deixar igual ao sumário impresso, use "+ tópico" em cada módulo e escreva os capítulos do livro.</p></div>
      <div class="filters" style="top:66px"><div class="frow">
        <div class="search"><input id="lvQ" type="search" placeholder="Buscar módulo ou conteúdo (ex.: Hess, Vargas, Vol 3)"></div>
        <select id="lvDisc"><option value="">Disciplina: todas</option>${[...new Set(LIVROS.map(r=>r[0]))].map(d=>`<option>${d}</option>`).join("")}</select>
        <select id="lvVol"><option value="">Volume: todos</option>${["Vol 1","Vol 2","Vol 3","Vol 4","Vol Único"].map(v=>`<option>${v}</option>`).join("")}</select>
        <label class="chip" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="lvPend" style="accent-color:var(--blue)"> Só incompletos</label>
        <label class="chip" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="lvErr" style="accent-color:var(--blue)"> Só com erros meus</label>
        <span class="count" id="lvCount"></span></div></div>
      <div class="mods" id="lvList"></div>`;
    $("lvQ").oninput=()=>{LF.q=$("lvQ").value.toLowerCase().trim();drawMods()};
    $("lvDisc").onchange=()=>{LF.disc=$("lvDisc").value;drawMods()};
    $("lvVol").onchange=()=>{LF.vol=$("lvVol").value;drawMods()};
    $("lvPend").onchange=()=>{LF.pend=$("lvPend").checked;drawMods()};
    $("lvErr").onchange=()=>{LF.erros=$("lvErr").checked;drawMods()};
    $("lvList").addEventListener("change",e=>{const c=e.target;if(!c.dataset.m)return;const s=lv(c.dataset.m);
      if(c.dataset.x!==undefined)s.extra[+c.dataset.x].done=c.checked;else if(c.dataset.all!==undefined){const m=MODS.find(x=>x.id===c.dataset.m);m.topicos.forEach((_,i)=>s.done[i]=c.checked);s.extra.forEach(x=>x.done=c.checked)}else s.done[+c.dataset.t]=c.checked;
      if(c.checked)S.days[dkey(new Date())]=true;save();drawSummary();drawMods()});
    $("lvList").addEventListener("click",e=>{
      const a=e.target.closest("[data-add]");if(a){const inp=a.previousElementSibling,t=inp.value.trim();if(!t)return;lv(a.dataset.add).extra.push({t,done:false});save();drawSummary();drawMods();return}
      const d=e.target.closest("[data-delx]");if(d){lv(d.dataset.m).extra.splice(+d.dataset.delx,1);save();drawSummary();drawMods();return}
      const g=e.target.closest("[data-erros]");if(g){const m=MODS.find(x=>x.id===g.dataset.erros);openRevisao({mod:m.itens.map(i=>i.id),modNm:m.disc+" · "+m.nome})}});
    $("lvList").addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.classList.contains("addin")){e.preventDefault();e.target.nextElementSibling.click()}});
  }
  drawSummary();drawMods();
}
function drawSummary(){
  const discs=[...new Set(LIVROS.map(r=>r[0]))];
  const tot=MODS.reduce((p,m)=>p+modTotal(m),0),dn=MODS.reduce((p,m)=>p+modDone(m),0);
  $("lvTot").textContent=`${dn}/${tot} conteúdos estudados · ${MODS.filter(m=>modDone(m)===modTotal(m)).length}/${MODS.length} módulos completos`;
  $("lvBars").innerHTML=discs.map(d=>{const ms=MODS.filter(m=>m.disc===d),t=ms.reduce((p,m)=>p+modTotal(m),0),k=ms.reduce((p,m)=>p+modDone(m),0);
    return `<div class="bar" style="--c:${DISC_COR[d]}"><span>${d}</span><div class="tr"><i style="width:${t?k/t*100:0}%"></i></div><span class="v">${t?Math.round(k/t*100):0}%</span></div>`}).join("");
}
function drawMods(){
  const ms=MODS.filter(m=>{
    if(LF.disc&&m.disc!==LF.disc)return false;
    if(LF.vol&&!m.vol.startsWith(LF.vol))return false;
    if(LF.pend&&modDone(m)===modTotal(m))return false;
    if(LF.erros&&!m.itens.some(i=>!st(i.id).ok))return false;
    if(LF.q){const h=(m.disc+" "+m.nome+" "+m.vol+" "+m.topicos.join(" ")+" "+lv(m.id).extra.map(x=>x.t).join(" ")).toLowerCase();if(!h.includes(LF.q))return false}
    return true});
  $("lvCount").textContent=`${ms.length} de ${MODS.length} módulos`;
  if(!ms.length){$("lvList").innerHTML=`<div class="empty">Nenhum módulo com esses filtros.</div>`;return}
  let last="";
  $("lvList").innerHTML=ms.map(m=>{const s=lv(m.id),t=modTotal(m),k=modDone(m),pe=m.itens.filter(i=>!st(i.id).ok).length;
    const head=m.disc!==last?`<div class="grouph" style="--c:${DISC_COR[m.disc]};grid-column:1/-1"><i></i>${m.disc}</div>`:"";last=m.disc;
    return head+`<div class="mod ${k===t?'full':''}" id="mod-${m.id}" style="--c:${DISC_COR[m.disc]}">
      <div class="mh"><label class="mt"><input type="checkbox" class="ck" data-m="${m.id}" data-all ${k===t?'checked':''} title="Marcar módulo inteiro"><span><b>${m.nome}</b><small>📘 ${m.vol}</small></span></label><span class="mp">${k}/${t}</span></div>
      <div class="pbar"><i style="width:${t?k/t*100:0}%"></i></div>
      <ul class="tops">${m.topicos.map((tp,i)=>`<li><label><input type="checkbox" data-m="${m.id}" data-t="${i}" ${s.done[i]?'checked':''}><span>${tp}</span></label></li>`).join("")}
        ${s.extra.map((x,i)=>`<li class="ex"><label><input type="checkbox" data-m="${m.id}" data-x="${i}" ${x.done?'checked':''}><span>${x.t}</span></label><button data-m="${m.id}" data-delx="${i}" title="Remover">✕</button></li>`).join("")}</ul>
      <div class="add"><input class="addin" placeholder="+ tópico do sumário"><button data-add="${m.id}">Adicionar</button></div>
      ${m.itens.length?`<button class="errlink ${pe?'':'ok'}" data-erros="${m.id}">${pe?`⚠ ${pe} ${pe===1?'item':'itens'} dos seus erros neste módulo`:`✓ ${m.itens.length} ${m.itens.length===1?'item':'itens'} de erro já revisados`}</button>`:""}
    </div>`}).join("");
}
window.renderLivros=renderLivros;

// ---------- ligações com Revisão e Painel ----------
const MOD_OF={};MODS.forEach(m=>m.itens.forEach(i=>{if(!MOD_OF[i.id])MOD_OF[i.id]=m}));
function modOf(id){return MOD_OF[id]||null}
window.goToMod=id=>{const m=MODS.find(x=>x.id===id);if(!m)return;
  Object.assign(LF,{disc:"",vol:"",q:"",pend:false,erros:false});showTab("livros");
  ["lvQ","lvDisc","lvVol"].forEach(k=>$(k).value="");$("lvPend").checked=$("lvErr").checked=false;drawMods();
  setTimeout(()=>{const el=$("mod-"+id);if(!el)return;el.scrollIntoView({behavior:"smooth",block:"center"});el.classList.add("flash");setTimeout(()=>el.classList.remove("flash"),1800)},80)};
window.renderLvPainel=()=>{
  const tot=MODS.reduce((p,m)=>p+modTotal(m),0),dn=MODS.reduce((p,m)=>p+modDone(m),0);
  const top=MODS.map(m=>[m,m.itens.filter(i=>!st(i.id).ok).length]).filter(([m,n])=>n&&modDone(m)<modTotal(m)).sort((a,b)=>b[1]-a[1]).slice(0,6);
  $("lvPainel").innerHTML=`<div class="ph"><h3>📚 Livros FB: o que ler primeiro</h3><span>${dn}/${tot} conteúdos estudados (${tot?Math.round(dn/tot*100):0}%) · módulos com mais erros seus ainda pendentes</span></div>
    <div class="next">${top.length?top.map(([m,n])=>`<button class="nx" data-mod="${m.id}" style="--c:${DISC_COR[m.disc]}"><span class="b">${n}</span><span>${m.disc} · ${m.nome}</span><small>📘 ${m.vol} · ${modDone(m)}/${modTotal(m)} lidos</small></button>`).join(""):`<div class="empty" style="padding:14px">Nenhum módulo com erros pendentes. 🎉</div>`}</div>
    <p class="hint">O número à esquerda é quantos itens da sua revisão dependem daquele módulo. Ler a teoria dele adianta o passo <b>T</b> de todos de uma vez.</p>`;
  $("lvPainel").querySelectorAll("[data-mod]").forEach(b=>b.onclick=()=>window.goToMod(b.dataset.mod));
};
