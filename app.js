(()=>{
const P=window.KA_PHOTOS,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),pad=n=>String(n).padStart(2,'0');
const CEN={ig:'Igreja e capela',pr:'Praia',es:'Sítio e espaço',na:'Cânion e dunas','in':'Estúdio e interior'};
const TIPO={c:'Casamento',p:'Pré-wedding',n:'Retrato de noiva'};
const LUZ={do:'dourado',no:'noite',su:'suave',pb:'preto e branco'};
const WA='https://wa.me/5586994996594?text=';
const byF=f=>P.find(p=>p.f===f);
const fig=(p,cls='',sizes='(max-width:480px) 90vw,420px',lazy=true)=>`<figure class="fig ${cls}" data-id="${p.id}"><img src="img/p${pad(p.id)}m.webp" srcset="img/p${pad(p.id)}s.webp 420w,img/p${pad(p.id)}m.webp 840w" sizes="${sizes}" alt="${p.alt}" width="${p.w}" height="${p.h}" ${lazy?'loading="lazy"':''} decoding="async" style="background-image:url(${p.lq})"></figure>`;
const imgOnly=(p,sizes='(max-width:480px) 90vw,420px',lazy=true)=>`<img src="img/p${pad(p.id)}m.webp" srcset="img/p${pad(p.id)}s.webp 420w,img/p${pad(p.id)}m.webp 840w" sizes="${sizes}" alt="${p.alt}" width="${p.w}" height="${p.h}" ${lazy?'loading="lazy"':''} decoding="async" style="background-image:url(${p.lq})">`;
/* favoritos */
let favs=new Set();try{favs=new Set(JSON.parse(localStorage.getItem('ka_fav')||'[]'))}catch(e){}
const saveFav=()=>{try{localStorage.setItem('ka_fav',JSON.stringify([...favs]))}catch(e){}};
function markFavs(){$$('figure[data-id]').forEach(f=>f.classList.toggle('isfav',favs.has(+f.dataset.id)));$$('.fr[data-id]').forEach(f=>f.classList.toggle('fav',favs.has(+f.dataset.id)))}
function toggleFav(id){favs.has(id)?favs.delete(id):favs.add(id);saveFav();markFavs();buildMsg()}
const st=document.createElement('style');st.textContent='figure.isfav{position:relative}figure.isfav::after{content:"";position:absolute;right:8px;top:8px;width:14px;height:14px;border-radius:50%;background:#C08552;animation:pulse 2.4s ease-in-out infinite;pointer-events:none}.mesa figure.isfav::after{right:12px;top:12px}#lb{position:fixed;inset:0;z-index:150;background:rgba(10,8,7,.94);display:none;flex-direction:column;align-items:center;justify-content:center;padding:18px;gap:14px}#lb.on{display:flex}#lb img{max-width:100%;max-height:78vh;width:auto;height:auto;object-fit:contain;border-radius:4px}#lb .r{display:flex;gap:10px}#lb .chip{background:rgba(239,231,223,.16);color:#EFE7DF}.mesa figure.held{outline:2px solid #C08552;outline-offset:2px;touch-action:none}';document.head.appendChild(st);
/* reveal */
const rvIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');rvIO.unobserve(e.target)}}),{threshold:.12});
function rv(root=document){$$('.rv',root).forEach(e=>{if(RM)e.classList.add('on');else rvIO.observe(e)})}
/* ---------- ABERTURA ---------- */
const op=$('#open'),dot=$('#odot');let q=0,done=false;
function setQ(v){q=clamp(v);op.style.setProperty('--p',q);const H=innerHeight;dot.style.top=(88-q*20)+'%';const s=1+q*.55;dot.style.transform=`scale(${s})`;dot.setAttribute('aria-valuenow',Math.round(q*100));op.classList.toggle('up',q>.42);$('.mono',op).style.opacity=.55+q*.45}
let dragging=false,y0=0,q0=0;
dot.addEventListener('pointerdown',e=>{if(done)return;dragging=true;op.classList.add('drag');y0=e.clientY;q0=q;dot.style.animation='none';e.preventDefault()});
addEventListener('pointermove',e=>{if(!dragging)return;setQ(q0+(y0-e.clientY)/(innerHeight*.58))});
const end=()=>{if(!dragging)return;dragging=false;op.classList.remove('drag');if(q>.55)dawn();else spring()};
addEventListener('pointerup',end);addEventListener('pointercancel',end);
dot.addEventListener('keydown',e=>{if(e.key==='ArrowUp'||e.key==='Enter'){setQ(q+.25);if(q>.55)dawn()}});
function spring(){const t0=performance.now(),s=q;(function f(t){const k=clamp((t-t0)/500);setQ(s*(1-k*k));if(k<1&&!dragging)requestAnimationFrame(f);else dot.style.animation=''})(t0)}
function dawn(){if(done)return;done=true;const s=q,t0=performance.now();(function f(t){const k=clamp((t-t0)/900);setQ(s+(1-s)*k);if(k<1)requestAnimationFrame(f)})(t0);$('#oc').textContent='Amanheceu. Bem-vindo ao portfólio.';$('#skip').textContent='Entrar';dot.style.pointerEvents='none';$('.hz',op).style.opacity='0'}
$('#skip').addEventListener('click',enter);
function enter(){op.classList.add('out');document.body.classList.remove('lock');setTimeout(()=>{$('#menu').classList.add('show');onScroll()},300);setTimeout(()=>op.remove(),1000)}
setQ(0);
/* ---------- CATEGORIAS ---------- */
const head=(n,t,b,sub)=>`<div class="cat-head"><div class="num">${n}</div><div class="eyebrow">${sub}</div><h2 class="hd rv"><span class="t">${t}</span> <span class="b">${b}</span></h2></div>`;
const G={
 ig:P.filter(p=>p.c==='ig'&&p.t==='c').slice(0,12),
 pr:P.filter(p=>p.c==='pr'),
 no:P.filter(p=>p.t==='n'&&p.m==='no').slice(0,10),
 na:P.filter(p=>p.c==='na'),
 es:P.filter(p=>p.c==='es'&&p.m!=='fe'&&p.m!=='de'&&p.t!=='n').slice(0,12),
 fe:[...P.filter(p=>p.m==='fe'),...P.filter(p=>p.l==='no'&&p.m!=='fe'&&p.c!=='in')].slice(0,8),
 de:P.filter(p=>p.m==='de')
};
function buildCats(){
 let h=head('01','Igreja e','capela','Cerimônia')+`<p class="lead">Role devagar e atravesse a nave.</p><div class="nave" id="nave"><div class="st"><div class="hz"></div>${G.ig.map(p=>fig(p,'',  '(max-width:480px) 74vw,340px')).join('')}<div class="cnt" id="nave-c"></div></div></div>`;
 $('#c-ig').innerHTML=h;
 $('#c-pr').innerHTML=head('02','Praia e','pré-wedding','Horizonte')+`<p class="lead">O horizonte é a linha dourada. Arraste o sol e percorra a faixa.</p><div class="strip"><div class="sc" id="sc-pr">${G.pr.map(p=>fig(p,'','60vw')).join('')}</div><div class="line"></div></div><div class="scrub" id="scrub"><div class="tr"></div><div class="kn" id="kn"></div></div>`;
 $('#c-no').innerHTML=head('03','Noivas,','uma por vez','Retratos')+`<p class="lead">Cada retrato abre como uma janela.</p><div class="jan" id="jan"><div class="st">${G.no.map(p=>fig(p,'','100vw')).join('')}<div class="cnt" id="jan-c"></div></div></div>`;
 const cols=[[],[],[]];G.na.forEach((p,i)=>cols[i%3].push(p));
 $('#c-na').innerHTML=head('04','Cânion','e dunas','Paisagem')+`<p class="lead">Camadas que se movem em velocidades diferentes, como o chão de pedra.</p><div style="overflow:hidden;border-radius:18px;padding:30px 0"><div class="par" id="par">${cols.map(c=>`<div class="col">${c.map(p=>fig(p,'','33vw')).join('')}</div>`).join('')}</div></div>`;
 $('#c-es').innerHTML=head('05','Sítio e','espaços','Mesa de fotos')+`<p class="lead">Fotos jogadas na mesa. Arraste uma, ou arrume tudo.</p><div class="mesa-act"><button class="chip on" data-f="mesa">Na mesa</button><button class="chip" data-f="grade">Arrumar</button></div><div class="mesa" id="mesa">${G.es.map(p=>fig(p,'','42vw')).join('')}</div>`;
 $('#c-fe').innerHTML=head('06','Festa e','noite','Pista')+`<p class="lead">Toque no escuro para acender cada foto.</p><div class="flash" id="flash">${G.fe.map((p,i)=>`<button class="fl" data-i="${i}" aria-label="Acender foto ${i+1}"><span class="nt">toque</span>${imgOnly(p,'46vw')}</button>`).join('')}</div><div class="mesa-act"><button class="chip" id="allon">Acender todas</button></div>`;
 $('#c-de').innerHTML=head('07','Os','detalhes','Filme')+`<p class="lead">Um rolo de filme com o que passa batido. Arraste de lado.</p><div class="film"><div class="sc">${G.de.map(p=>fig(p,'','60vw')).join('')}</div></div>`;
 rv($('#portfolio'))
}
buildCats();
/* nave */
const nave=$('#nave'),naveF=$$('figure',nave);
function updNave(){const r=nave.getBoundingClientRect(),pr=clamp(-r.top/(r.height-innerHeight)),n=naveF.length,pos=pr*(n-1);naveF.forEach((f,i)=>{const d=i-pos;let o,z=-d*430,x=0;if(d>3.6){o=0}else if(d>=0){o=d>2.6?clamp(3.6-d):1;x=(i%2?-1:1)*Math.min(d,3)*16}else{o=clamp(1+d*3.2)}f.style.transform=`translate3d(${x}%,${d>0?-d*1.5:0}%,${z}px)`;f.style.opacity=o;f.style.filter=d>0?`brightness(${(1-Math.min(d,3)*.1).toFixed(2)})`:'none';f.style.zIndex=1000-Math.round(d*10)});$('#nave-c').textContent=pad(clamp(Math.round(pos)+1,1,n))+' / '+pad(n)}
/* praia */
const sc=$('#sc-pr'),kn=$('#kn'),scrub=$('#scrub');
function syncKn(){const m=sc.scrollWidth-sc.clientWidth,k=m?sc.scrollLeft/m:0;kn.style.left=(k*100)+'%'}
sc.addEventListener('scroll',syncKn,{passive:true});
let sd=false;const mvK=e=>{const r=scrub.getBoundingClientRect(),k=clamp((e.clientX-r.left)/r.width);sc.scrollLeft=k*(sc.scrollWidth-sc.clientWidth)};
scrub.addEventListener('pointerdown',e=>{sd=true;scrub.setPointerCapture(e.pointerId);mvK(e)});scrub.addEventListener('pointermove',e=>{if(sd)mvK(e)});scrub.addEventListener('pointerup',()=>sd=false);scrub.addEventListener('pointercancel',()=>sd=false);
/* janela */
const jan=$('#jan'),janF=$$('figure',jan);janF.forEach(f=>{const p=P[f.dataset.id-1];f.style.setProperty('--w',p.w);f.style.setProperty('--h',p.h);f.style.setProperty('--hw',p.h/p.w)});
function updJan(){const r=jan.getBoundingClientRect(),pr=clamp(-r.top/(r.height-innerHeight)),n=janF.length,pos=pr*(n-1);janF.forEach((f,i)=>{const d=i-pos;f.style.zIndex=i+1;if(d>1){f.style.clipPath='inset(50% 50% 50% 50% round 30px)';f.style.opacity=0}else if(d>0){const v=d*50;f.style.clipPath=`inset(${v}% ${v*.6}% ${v}% ${v*.6}% round ${30+d*0}px)`;f.style.opacity=1}else{f.style.clipPath='inset(0 0 0 0 round 30px)';f.style.opacity=d<=-1?0:1}});$('#jan-c').textContent=pad(clamp(Math.round(pos)+1,1,n))+' / '+pad(n)}
/* camadas */
const cols=$$('#par .col'),spd=[-.07,.1,-.16];
function updPar(){const r=$('#par').getBoundingClientRect(),off=r.top+r.height/2-innerHeight/2;cols.forEach((c,i)=>c.style.transform=`translateY(${(off*spd[i]).toFixed(1)}px)`)}
/* mesa */
const mesa=$('#mesa'),mF=$$('figure',mesa);let form='mesa';
const rnd=(i,k)=>{const x=Math.sin(i*12.9898+k*78.233)*43758.5453;return x-Math.floor(x)};
function layout(){const W=mesa.clientWidth;mesa.style.height=(W*1.72)+'px';mF.forEach((f,i)=>{let l,t,r;if(form==='mesa'){l=rnd(i,1)*58;t=rnd(i,2)*62;r=(rnd(i,3)-.5)*18}else{l=1+(i%3)*33;t=Math.floor(i/3)*(100/4.1);r=0;f.style.width='31%'}if(form==='mesa')f.style.width='42%';f.style.left=l+'%';f.style.top=t+'%';f.style.transform=`rotate(${r}deg)`;f.style.zIndex=i+1;f.dataset.r=r})}
$$('.chip[data-f]',$('#c-es')).forEach(b=>b.addEventListener('click',()=>{form=b.dataset.f;$$('.chip[data-f]',$('#c-es')).forEach(x=>x.classList.toggle('on',x===b));layout()}));
let z=100;mF.forEach(f=>{let sx,sy,ol,ot,mv=0;f.style.touchAction='pan-y';f.addEventListener('pointerdown',e=>{f.setPointerCapture(e.pointerId);f.classList.add('drag');sx=e.clientX;sy=e.clientY;ol=parseFloat(f.style.left);ot=parseFloat(f.style.top);mv=0;f.style.zIndex=++z});f.addEventListener('pointermove',e=>{if(!f.classList.contains('drag'))return;const dx=e.clientX-sx,dy=e.clientY-sy;mv+=Math.abs(dx)+Math.abs(dy);if(e.pointerType==='touch'&&!f.classList.contains('held')&&Math.abs(dy)>Math.abs(dx))return;f.style.left=(ol+dx/mesa.clientWidth*100)+'%';f.style.top=(ot+(f.classList.contains('held')||e.pointerType!=='touch'?dy:0)/mesa.clientHeight*100)+'%'});const up=()=>{if(f.classList.contains('drag')&&mv<6){const h=f.classList.contains('held');mF.forEach(x=>x.classList.remove('held'));if(!h)f.classList.add('held')}f.classList.remove('drag')};f.addEventListener('pointerup',up);f.addEventListener('pointercancel',()=>f.classList.remove('drag'))});
layout();addEventListener('resize',layout);
/* festa */
$$('.fl').forEach(b=>b.addEventListener('click',()=>{if(b.classList.contains('on'))return;b.classList.add('pop','on');setTimeout(()=>b.classList.remove('pop'),800)}));
$('#allon').addEventListener('click',()=>$$('.fl').forEach((b,i)=>setTimeout(()=>{b.classList.add('pop','on');setTimeout(()=>b.classList.remove('pop'),800)},i*160)));
/* ---------- TRIAGEM ---------- */
const R=[
 {q:['Que tipo de','dia é o seu?'],names:['Casamento','Casamento','Pré-wedding','Pré-wedding','Retrato de noiva','Retrato de noiva'],f:['DK-R_LVPJpF_01','DYNKXYrjkKB_01','DZVKwHGDqNb_03','DYctpBdkUuX_01','DenBF9RICf7_02','DfZqgVRIOiG_01'],k:'t'},
 {q:['E o cenário','dos sonhos?'],names:['Igreja','Praia','Sítio','Cânion','Interior','Festa'],f:['DfAodlJINPv_01','DZVKwHGDqNb_04','DYNKXYrjkKB_03','DbYyPAjIMh3_06','Df5Ih5VEkvu_01','DeKmbQgoOWb_05'],k:'c'},
 {q:['Qual é o','clima da luz?'],names:['Dourado','Noite','Suave','Preto e branco'],f:['DZVKwHGDqNb_08','DUG4vntklf2_01','DYNKXYrjkKB_05','DcPQ5n2oNfW_01'],k:'l'}
];
let step=0,sel=[new Set(),new Set(),new Set()],result=[];
const box=$('#tri-box'),steps=$$('.tri-steps i');
function renderStep(){steps.forEach((s,i)=>s.classList.toggle('on',i<step||(step===3)));
 if(step>2)return renderRes();
 const r=R[step],ps=r.f.map(byF);
 box.innerHTML=`<div class="tri-q hd">${r.q[0]} <b>${r.q[1]}</b></div><div class="tri-grid">${ps.map((p,i)=>`<button class="pick ${sel[step].has(i)?'sel':''}" data-i="${i}" aria-pressed="${sel[step].has(i)}" aria-label="${r.names[i]}">${imgOnly(p,'45vw',false)}<span class="nm">${r.names[i]}</span><span class="ck"><svg viewBox="0 0 16 16"><path d="M3 8.5l3.2 3L13 4.5"/></svg></span></button>`).join('')}</div><div class="tri-act"><button class="btn" id="tri-next"><span class="tx">${step<2?'Continuar':'Ver fotos parecidas'}</span></button><button class="skip" id="tri-skip">Pular</button></div>`;
 $$('.pick',box).forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.i;sel[step].has(i)?sel[step].delete(i):sel[step].add(i);b.classList.toggle('sel');b.setAttribute('aria-pressed',b.classList.contains('sel'))}));
 $('#tri-next').onclick=()=>{step++;renderStep()};$('#tri-skip').onclick=()=>{sel[step].clear();step++;renderStep()}}
function score(){const w=[0,1,2].map(s=>{const k=R[s].k;return [...sel[s]].map(i=>{const p=byF(R[s].f[i]);return{k,v:p[k],fe:R[s].names[i]==='Festa'}})}).flat();
 return P.map(p=>{let sc=0;w.forEach(a=>{if(a.fe){if(p.m==='fe')sc+=3}else if(p[a.k]===a.v)sc+=a.k==='l'?2:3});return[p,sc+rnd(p.id,9)*.5]}).sort((a,b)=>b[1]-a[1]).slice(0,12).map(a=>a[0])}
function renderRes(){result=score();
 box.innerHTML=`<div class="tri-q hd">Fotos que <b>combinam</b></div><div class="sheet"><div class="hdr"><span>Folha de contato</span><span>KA · 2027</span></div><div class="frames" id="frames">${result.map((p,i)=>`<div class="fr ${favs.has(p.id)?'fav':''}" data-id="${p.id}"><span class="n">${pad(i+1)}</span>${imgOnly(p,'30vw',false).replace('<img ','<img style="" ')}<span class="lk"></span></div>`).join('')}</div><p class="tip">Toque para ampliar. Toque duas vezes para favoritar: a bolinha dourada acende e a foto vai na mensagem.</p></div><div class="tri-act"><button class="btn" id="tri-go"><svg><use href="#wa"/></svg><span class="tx">Pedir orçamento assim</span></button><button class="skip" id="tri-redo">Refazer</button></div>`;
 $$('.fr',box).forEach((f,i)=>setTimeout(()=>f.classList.add('dev'),RM?0:350+i*170));
 $('#tri-redo').onclick=()=>{step=0;sel=[new Set(),new Set(),new Set()];renderStep()};
 $('#tri-go').onclick=()=>{applySel();go('contato')};applySel()}
function applySel(){const ev=new Set(),ce=new Set();[...sel[0]].forEach(i=>ev.add(R[0].names[i]==='Retrato de noiva'?'Ensaio de noiva':R[0].names[i]));[...sel[1]].forEach(i=>ce.add(R[1].names[i]));msg.ev=new Set([...msg.ev,...ev]);msg.ce=new Set([...msg.ce,...ce]);drawChips();buildMsg()}
/* toque duplo / lightbox */
const lb=document.createElement('div');lb.id='lb';lb.innerHTML='<img alt=""><div class="r"><button class="chip" id="lb-f">Favoritar</button><button class="chip" id="lb-x">Fechar</button></div>';document.body.appendChild(lb);let lbId=0;
function openLb(id){const p=P[id-1];lbId=id;const im=$('img',lb);im.src=`img/p${pad(id)}m.webp`;im.alt=p.alt;$('#lb-f').textContent=favs.has(id)?'Tirar dos favoritos':'Favoritar';lb.classList.add('on')}
$('#lb-x').onclick=()=>lb.classList.remove('on');$('#lb-f').onclick=()=>{toggleFav(lbId);$('#lb-f').textContent=favs.has(lbId)?'Tirar dos favoritos':'Favoritar'};
lb.addEventListener('click',e=>{if(e.target===lb)lb.classList.remove('on')});
let lt=0,ltT=0,lid=0;
document.addEventListener('click',e=>{const t=e.target.closest('.fr,figure[data-id]');if(!t||t.closest('#lb'))return;const id=+t.dataset.id,now=Date.now();if(lid===id&&now-lt<320){clearTimeout(ltT);toggleFav(id);lt=0;return}lid=id;lt=now;clearTimeout(ltT);ltT=setTimeout(()=>{if(t.closest('.film,.strip,.jan,.nave,.par,#frames'))openLb(id)},330)});
/* ---------- AGENDA ---------- */
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const cal=$('#cal');cal.innerHTML=MES.map((m,i)=>`<div class="leaf" style="z-index:${20-i}" data-i="${i}"><div class="top"><i></i><i></i><i></i></div><div><div class="m">${pad(i+1)}<b>${m}</b></div><div class="y">2027</div></div></div>`).join('');
let mi=0;const leaves=$$('.leaf',cal);
function calSet(){$('#cal-lbl').textContent='Quero '+MES[mi]+' de 2027';msg.mes=MES[mi];msg.mesSet=true;buildMsg()}
function tear(){if(mi>=11)return;leaves[mi].classList.add('gone');mi++;calSet()}
$('#cal-back').onclick=()=>{if(mi<=0)return;mi--;leaves[mi].classList.remove('gone');calSet()};
let cy=0,cm=false;cal.addEventListener('pointerdown',e=>{cy=e.clientY;cm=false;cal.setPointerCapture(e.pointerId)});cal.addEventListener('pointermove',e=>{if(!cm&&cy-e.clientY>36){cm=true;tear()}});cal.addEventListener('pointerup',e=>{if(!cm&&Math.abs(cy-e.clientY)<8)tear()});
/* ---------- MENSAGEM ---------- */
const msg={ev:new Set(),ce:new Set(),mes:'',mesSet:false};
const EV=['Casamento','Casamento civil','Pré-wedding','Ensaio de noiva'],CE=['Igreja ou capela','Praia','Cânion ou dunas','Sítio ou espaço','Interior ou estúdio'];
function drawChips(){$('#f-ev').innerHTML=EV.map(x=>`<button class="chip ${msg.ev.has(x)?'on':''}" data-v="${x}" data-k="ev" aria-pressed="${msg.ev.has(x)}">${x}</button>`).join('');
 const cs=[...msg.ce];$('#f-ce').innerHTML=CE.map(x=>{const on=cs.some(c=>x.toLowerCase().includes(c.toLowerCase().split(' ')[0])||c===x);return `<button class="chip ${on||msg.ce.has(x)?'on':''}" data-v="${x}" data-k="ce" aria-pressed="${on||msg.ce.has(x)}">${x}</button>`}).join('');
 $$('#f-ev .chip,#f-ce .chip').forEach(b=>b.addEventListener('click',()=>{const s=msg[b.dataset.k],v=b.dataset.v;if(b.dataset.k==='ce'){[...s].forEach(c=>{if(v.toLowerCase().includes(c.toLowerCase().split(' ')[0]))s.delete(c)})}s.has(v)?s.delete(v):s.add(v);if(b.classList.contains('on')&&!s.has(v)){}b.classList.toggle('on');b.setAttribute('aria-pressed',b.classList.contains('on'));buildMsg()}))}
const CEF={ig:'Igreja ou capela',pr:'Praia',na:'Cânion ou dunas',es:'Sítio ou espaço','in':'Interior ou estúdio'};
function lines(){const ev=[...msg.ev].join(', ')||'ainda não definido';
 const ces=new Set();$$('#f-ce .chip.on').forEach(b=>ces.add(b.dataset.v));const ce=[...ces].join(', ')||'ainda não definido';
 const d=$('#f-dt').value,dt=d?d.split('-').reverse().join('/'):(msg.mesSet?`ainda não definida (pensando em ${msg.mes} de 2027)`:'ainda não definida');
 const ci=$('#f-ci').value.trim()||'ainda não definido',nm=$('#f-nm').value.trim()||'(escrevo ao enviar)';
 const fv=[...favs].map(id=>{const p=P[id-1];return `${CEN[p.c]} (foto ${pad(id)}) https://www.instagram.com/p/${p.ig}/`});
 return[['','Olá, Kirlan!'],['Evento',ev],['Cenário',ce],['Data',dt],['Cidade/local',ci],['Estilo que mais gostei',fv.length?'\n'+fv.map(x=>'• '+x).join('\n'):'ainda não escolhi'],['Meu nome',nm],['','Quero um orçamento.']]}
let bubbleBuilt=false;
function buildMsg(){const L=lines(),bub=$('#bubble');
 if(!bubbleBuilt){bub.innerHTML=L.map((l,i)=>`<span class="ln" data-i="${i}" style="animation-delay:${bubbleStart?0:99999}s"></span>`).join('');bubbleBuilt=true}
 const sp=$$('.ln',bub);L.forEach((l,i)=>{const [k,v]=l;const h=k?`<b>${k}:</b> ${esc(v).replace(/(https:\/\/[^\s]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>')}`:esc(v);if(sp[i].dataset.h!==h){sp[i].innerHTML=h;sp[i].dataset.h=h}});
 const text=L.map(([k,v])=>k?`${k}: ${v}`:v).join('\n');$('#send').href=WA+encodeURIComponent(text)}
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
let bubbleStart=false;
['#f-dt','#f-ci','#f-nm'].forEach(s=>$(s).addEventListener('input',buildMsg));
drawChips();buildMsg();
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){bubbleStart=true;$$('.ln').forEach((l,i)=>{l.style.animationDelay=(RM?0:i*.35)+'s'});o.disconnect()}},{threshold:.3}).observe($('#bubble'));
/* ---------- FAQ ---------- */
const FQ=[['Desde quando o Kirlan fotografa casamentos?','Desde 2016, com base em Teresina, no Piauí.'],['A agenda de 2027 está aberta?','Sim. Escolha o mês no calendário e envie a mensagem pelo WhatsApp para confirmar a disponibilidade da data.'],['Como peço um orçamento?','Pelo WhatsApp (86) 99499-6594. A página monta a mensagem com evento, cenário, data, cidade e as fotos de que você mais gostou.'],['Que tipos de trabalho aparecem aqui?','Casamentos em igreja, capela e sítio, pré-wedding na praia, no cânion e nas dunas, e retratos de noiva.'],['Como escolho o estilo de foto que quero?','Na triagem, toque nas fotos de que gosta. A página mostra fotos parecidas em uma folha de contato, e você favorita com dois toques.']];
$('#faq').innerHTML=FQ.map((f,i)=>`<div class="q rv"><button aria-expanded="false" aria-controls="a${i}"><span>${f[0]}</span><i></i></button><div class="a" id="a${i}"><div><p>${f[1]}</p></div></div></div>`).join('');
$$('.q>button').forEach(b=>b.addEventListener('click',()=>{const q=b.parentElement,o=!q.classList.contains('open');q.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}));
/* ---------- MENU / SCROLL ---------- */
function go(id){const el=id==='portfolio'?$('#c-ig'):$('#'+id);const y=el.getBoundingClientRect().top+scrollY-(id==='inicio'?0:76);scrollTo({top:y,behavior:RM?'auto':'smooth'})}
$$('[data-go]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();go(b.dataset.go)}));
const SEC=['inicio','triagem','portfolio','sobre','agenda','contato'].map(id=>[id,$('[data-sec="'+id+'"]')]);
const FA=document.getElementById('faq');
const STOPS=[[0,[239,231,223]],[.3,[232,205,174]],[.55,[192,133,82]],[.78,[58,42,32]],[1,[20,16,14]]];
function bgAt(p){for(let i=1;i<STOPS.length;i++){if(p<=STOPS[i][0]){const a=STOPS[i-1],b=STOPS[i],k=(p-a[0])/(b[0]-a[0]);return a[1].map((v,j)=>Math.round(v+(b[1][j]-v)*k))}}return STOPS[4][1]}
const sun=$('#sun');let tick=false;
function onScroll(){tick=false;const H=innerHeight,max=document.documentElement.scrollHeight-H,p=max>0?clamp(scrollY/max):0;
 const c=bgAt(p),lum=(.2126*c[0]+.7152*c[1]+.0722*c[2])/255,dark=lum<.3;
 const r=document.documentElement.style;r.setProperty('--bg',`rgb(${c})`);r.setProperty('--fg',dark?'#EFE7DF':'#14100E');r.setProperty('--fgr',dark?'239,231,223':'20,16,14');
 sun.style.transform=`translateY(${(14+p*(H-52)).toFixed(1)}px)`;
 let cur='inicio';const mid=H*.42;SEC.forEach(([id,el])=>{const b=el.getBoundingClientRect();if(b.top<=mid)cur=id});const fb=FA.getBoundingClientRect();if(fb.top<=mid)cur='contato';
 curSec=cur;$$('#menu button').forEach(b=>b.classList.toggle('on',b.dataset.go===cur));
 const vis=el=>{const b=el.getBoundingClientRect();return b.bottom>-200&&b.top<H+200};
 if(vis(nave))updNave();if(vis(jan))updJan();if(vis($('#par')))updPar()}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});addEventListener('resize',onScroll);
const MT={inicio:'Oi! Eu sou o KA.',triagem:'Toque nas fotos de que gosta.',portfolio:'Dois toques favorita uma foto.',sobre:'Piauí no olhar, desde 2016.',agenda:'2027 aberta. Qual mês?',contato:'A mensagem sai prontinha.'};
let curSec='inicio';const mas=$('#mas');
if(!RM)(function loop(){if(document.body.classList.contains('lock')){setTimeout(loop,1000);return}$('#mas-t').textContent=MT[curSec];mas.classList.add('in');setTimeout(()=>{mas.classList.remove('in');setTimeout(()=>{mas.className=mas.classList.contains('l')?'r':'l';loop()},1500)},4200)})();
rv();renderStep();markFavs();syncKn();onScroll();
window.__ka={enter,dawn,setQ,go};
})();
