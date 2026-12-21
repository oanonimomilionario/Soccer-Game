/* ================= SEGUNDAS DIVISÕES: acesso, rebaixamento e playoffs com as regras de cada país ================= */
K('lgDiv1','1ª divisão','1st division','1ª división','1re division','Serie A/1ª','1. Liga');
K('lgDiv2','2ª divisão','2nd division','2ª división','2e division','2ª divisione','2. Liga');
K('prUp','Sobe','Promoted','Asciende','Promu','Promossa','Aufstieg');
K('prDown','Cai','Relegated','Desciende','Relégué','Retrocessa','Abstieg');
K('prPo','Playoff','Play-off','Playoff','Barrage','Playoff','Relegation');
K('prTitle','Acessos e rebaixamentos','Promotion and relegation','Ascensos y descensos','Montées et descentes','Promozioni e retrocessioni','Auf- und Abstieg');
K('prMeUp','Acesso! {0} vai jogar a {1} na próxima temporada','Promoted! {0} will play in the {1} next season','¡Ascenso! {0} jugará en {1} la próxima temporada','Promu ! {0} jouera en {1} la saison prochaine','Promozione! {0} giocherà in {1} la prossima stagione','Aufstieg! {0} spielt nächste Saison in der {1}');
K('prMeDown','Rebaixado: {0} vai disputar a {1} na próxima temporada','Relegated: {0} will play in the {1} next season','Descenso: {0} jugará en {1} la próxima temporada','Relégué : {0} jouera en {1} la saison prochaine','Retrocessione: {0} giocherà in {1} la prossima stagione','Abstieg: {0} spielt nächste Saison in der {1}');
K('prMeStay','{0} continua na {1}','{0} stays in the {1}','{0} sigue en {1}','{0} reste en {1}','{0} resta in {1}','{0} bleibt in der {1}');
K('nPromo','{0}: sobem {1} · caem {2}','{0}: up {1} · down {2}','{0}: suben {1} · bajan {2}','{0} : montent {1} · descendent {2}','{0}: salgono {1} · scendono {2}','{0}: hoch {1} · runter {2}');
K('nPoWin','Playoff da {0}: {1} vence {2} na final ({3})','{0} play-off: {1} beat {2} in the final ({3})','Playoff de {0}: {1} gana a {2} en la final ({3})','Barrage {0} : {1} bat {2} en finale ({3})','Playoff di {0}: {1} batte {2} in finale ({3})','{0}-Playoff: {1} schlägt {2} im Finale ({3})');
K('prPens','pên.','pens','pen.','t.a.b.','rig.','i.E.');
K('prSeed','melhor campanha','better league position','mejor clasificado','mieux classé','miglior piazzamento','bessere Platzierung');
K('prZones','Zonas: {0}','Zones: {0}','Zonas: {0}','Zones : {0}','Zone: {0}','Zonen: {0}');

// cores do tema por liga e copa nacional de cada segunda divisão
Object.assign(LG_TH,{ch:'#b8963e',ll2:'#00b9c9',de2:'#d20515',l2:'#c49a45',it2:'#2e9c4a',nl2:'#e30613'});
for(const k of L2_KEYS)if(!CUP_INFO[k])CUP_INFO[k]=CUP_INFO[L2_UP[k]];

/* ---------- divisões de cada save ---------- */
const DIV_KEYS=[...LG_KEYS,...L2_KEYS],DIV0={};for(const k of DIV_KEYS)DIV0[k]=LEAGUES[k].ids.slice();
let DIV_ON=null;
function divClone(d){const o={};for(const k of DIV_KEYS)o[k]=(d&&d[k]?d[k]:DIV0[k]).slice();return o}
function applyDiv(d){if(!d||DIV_ON===d)return;for(const k of DIV_KEYS){const a=LEAGUES[k].ids,src=d[k]||DIV0[k];a.length=0;a.push(...src);for(const i of a)TEAMS[i].g=k}DIV_ON=d}
function divOf(w){if(!w)return null;if(!w.div)w.div=divClone(DIV0);return w.div}
function isL2(k){return L2_KEYS.includes(k)}
{const _h=hctx;hctx=function(...a){const C=_h(...a);try{if(C&&C.w)applyDiv(divOf(C.w))}catch(e){}return C}}

/* ---------- datas: a Championship tem 46 rodadas (jogos no meio de semana) ---------- */
function divDates(season,n){const D=seasonDates(season);if(n<=D.length)return Array.from({length:n},(_,i)=>D[Math.round(i*(D.length-1)/Math.max(1,n-1))]);
 // semanas seguidas (7 dias) recebem uma rodada na terça-feira
 const gaps=[];for(let i=0;i<D.length-1;i++){const a=pDate(D[i]),b=pDate(D[i+1]);if((b-a)/864e5===7)gaps.push(i)}
 const need=n-D.length,pick=new Set();for(let j=0;j<need&&gaps.length;j++)pick.add(gaps[Math.min(gaps.length-1,Math.round((j+.5)*gaps.length/need))]);
 const out=[];D.forEach((d,i)=>{out.push(d);if(pick.has(i))out.push(isoAdd(d,3))});
 let i=0;while(out.length<n){out.push(isoAdd(D[D.length-1],3+7*i));i++}
 return out.slice(0,n)}

/* ---------- nova temporada: aplica as divisões e cria as tabelas das segundas divisões ---------- */
{const _nl=newLeague;newLeague=function(team,season=2026,hist=[],w,oxh){
 let d;if(!w){d=divClone(DIV0);applyDiv(d)}else{if(w.divNext&&w.divNext.s===season){w.div=w.divNext.div;w.divLog=w.divNext.log;delete w.divNext}d=divOf(w);DIV_ON=null;applyDiv(d)}
 const nlg=lgOf(team);let h=hist,ox=oxh?{...oxh}:{};
 // o clube mudou de divisão: a história de cada liga continua no lugar certo
 if(w&&w._lgPrev&&w._lgPrev!==nlg){ox[w._lgPrev]=hist||[];h=(oxh&&oxh[nlg])||[];delete ox[nlg]}
 const L=_nl(team,season,h,w,ox);if(!w)L.w.div=d;delete L.w._lgPrev;
 for(const k of DIV_KEYS)if(k!==L.lg&&!L.ox[k])L.ox[k]=newOx(k,ox[k]);
 if(L.dates.length<L.rounds.length||L.dates.some(x=>!x))L.dates=divDates(season,L.rounds.length);
 return L}}
{const _e=ensureLeagues;ensureLeagues=function(L){if(L&&L.w)applyDiv(divOf(L.w));_e(L);if(!L||L.mode!=='liga')return;
 for(const k of DIV_KEYS){if(k===L.lg||L.ox[k])continue;const O=L.ox[k]=newOx(k),tg=Math.min(O.rounds.length,Math.round(L.round*O.rounds.length/Math.max(1,L.rounds.length)));
  while(O.res.length<tg)O.res.push(O.rounds[O.res.length].map(p=>{const m=simDetailed(L.w,p[0],p[1]);return{a:m.a,b:m.b,ga:m.ga,gb:m.gb}}))}}}

/* ---------- confrontos de playoff ---------- */
function poGame(w,a,b){const r=simDetailed(w,a,b);return{a,b,ga:r.ga,gb:r.gb}}
function poPens(w,a,b){const sa=clubStr(w,a),sb=clubStr(w,b),p=clamp(.5+(sa-sb)/60,.3,.7);return rnd()<p?a:b}
// hi = melhor colocado (joga a volta em casa); seed: empate classifica o melhor colocado (Espanha/Itália)
function poTie(w,hi,lo,{legs=2,seed=false,neutral=false}={}){const g=[];let wa=0,wb=0;
 if(legs===2){const m1=poGame(w,lo,hi),m2=poGame(w,hi,lo);g.push(m1,m2);wa=m1.gb+m2.ga;wb=m1.ga+m2.gb}else{const m=neutral&&rnd()<.5?poGame(w,lo,hi):poGame(w,hi,lo);g.push(m);wa=m.a===hi?m.ga:m.gb;wb=m.a===hi?m.gb:m.ga}
 let win,how='';if(wa!==wb)win=wa>wb?hi:lo;else{if(rnd()<.3){const x=rnd()<.5?hi:lo;win=x;x===hi?wa++:wb++;how=' (prorr.)'}else if(seed){win=hi;how=' ('+t('prSeed')+')'}else{win=poPens(w,hi,lo);how=' ('+t('prPens')+')'}}
 return{hi,lo,win,lose:win===hi?lo:hi,sc:`${wa}–${wb}`,how,g}}
function poTxt(x){return`${TEAMS[x.hi].s} ${x.sc} ${TEAMS[x.lo].s}${x.how}`}

/* ---------- regras de cada país ---------- */
function divRules(w,top,k2,T,S){const R={up:[],down:[],po:[],fin:null};const tl=T.map(r=>r.i),sl=S.map(r=>r.i),n=tl.length;
 const two=()=>{R.up.push(sl[0],sl[1])};
 if(top==='pl'){R.down.push(...tl.slice(-3));two();const s1=poTie(w,sl[2],sl[5]),s2=poTie(w,sl[3],sl[4]),f=poTie(w,s1.win,s2.win,{legs:1,neutral:true});R.po.push(s1,s2,f);R.up.push(f.win);R.fin=f}
 else if(top==='ll'){R.down.push(...tl.slice(-3));two();const s1=poTie(w,sl[2],sl[5],{seed:true}),s2=poTie(w,sl[3],sl[4],{seed:true});
  const [h,l]=sl.indexOf(s1.win)<sl.indexOf(s2.win)?[s1.win,s2.win]:[s2.win,s1.win],f=poTie(w,h,l,{seed:true});R.po.push(s1,s2,f);R.up.push(f.win);R.fin=f}
 else if(top==='de'){R.down.push(...tl.slice(-2));two();const f=poTie(w,tl[n-3],sl[2]);R.po.push(f);R.fin=f;if(f.win!==tl[n-3]){R.down.push(tl[n-3]);R.up.push(sl[2])}}
 else if(top==='l1'){R.down.push(...tl.slice(-2));two();const p1=poTie(w,sl[3],sl[4],{legs:1,seed:true}),p2=poTie(w,sl[2],p1.win,{legs:1,seed:true}),f=poTie(w,tl[n-3],p2.win);
  R.po.push(p1,p2,f);R.fin=f;if(f.win!==tl[n-3]){R.down.push(tl[n-3]);R.up.push(f.win)}}
 else if(top==='it'){R.down.push(...tl.slice(-3));two();
  if(S[2].p-S[3].p>=15){R.up.push(sl[2])}
  else{const q1=poTie(w,sl[4],sl[7],{legs:1,seed:true}),q2=poTie(w,sl[5],sl[6],{legs:1,seed:true});const ws=[q1.win,q2.win].sort((a,b)=>sl.indexOf(a)-sl.indexOf(b));
   const s1=poTie(w,sl[2],ws[1],{seed:true}),s2=poTie(w,sl[3],ws[0],{seed:true}),[h,l]=sl.indexOf(s1.win)<sl.indexOf(s2.win)?[s1.win,s2.win]:[s2.win,s1.win],f=poTie(w,h,l,{seed:true});
   R.po.push(q1,q2,s1,s2,f);R.up.push(f.win);R.fin=f}}
 else if(top==='nl'){R.down.push(tl[n-1]);two();const e=[tl[n-3],tl[n-2]];
  const q=[poTie(w,e[0],sl[7]),poTie(w,e[1],sl[6]),poTie(w,sl[2],sl[5]),poTie(w,sl[3],sl[4])];
  const rk=i=>e.includes(i)?e.indexOf(i)-10:sl.indexOf(i);const pair=(a,b)=>rk(a)<rk(b)?[a,b]:[b,a];
  const s1=poTie(w,...pair(q[0].win,q[3].win)),s2=poTie(w,...pair(q[1].win,q[2].win)),f=poTie(w,...pair(s1.win,s2.win));R.po.push(...q,s1,s2,f);R.fin=f;
  for(const x of e)if(x!==f.win)R.down.push(x);if(!e.includes(f.win))R.up.push(f.win)}
 return R}

function tblOf(L,k){if(k===L.lg)return table(L);const O=L.ox&&L.ox[k];return O&&O.res.length===O.rounds.length?table(O):null}
function divSeasonEnd(L){const w=L.w;if(!w||w.divNext&&w.divNext.s===L.season+1)return;const cur=divClone(divOf(w)),log=[];
 for(const k2 of L2_KEYS){const top=L2_UP[k2],T=tblOf(L,top),S=tblOf(L,k2);if(!T||!S)continue;
  const R=divRules(w,top,k2,T,S);
  cur[top]=cur[top].filter(i=>!R.down.includes(i)).concat(R.up);cur[k2]=cur[k2].filter(i=>!R.up.includes(i)).concat(R.down);
  log.push({top,k2,up:R.up,down:R.down,po:R.po.map(poTxt),fin:R.fin?{win:R.fin.win,lose:R.fin.lose,sc:R.fin.sc+R.fin.how}:null});
  addNews(L,'nPromo',LEAGUES[top].n,R.up.map(i=>TEAMS[i].s).join(', '),R.down.map(i=>TEAMS[i].s).join(', '));
  if(R.fin)addNews(L,'nPoWin',LEAGUES[k2].n,tn(R.fin.win),tn(R.fin.lose),R.fin.sc+R.fin.how)}
 w.divNext={s:L.season+1,div:cur,log};w._lgPrev=L.lg;
 const me=L.team,was=L.lg,now=DIV_KEYS.find(k=>cur[k].includes(me));L.divFate={was,now}}
{const _ar=advanceRound;advanceRound=function(L,...a){const r=_ar(L,...a);try{if(L&&L.mode==='liga'&&L.done&&!L._divDone){L._divDone=1;divSeasonEnd(L)}}catch(e){console.error(e)}return r}}

/* ---------- fim de temporada: mostra o destino do clube ---------- */
function divFateTxt(C){const L=C.L,w=C.w,nx=w&&w.divNext;if(!nx)return'';const club=C.club,now=DIV_KEYS.find(k=>nx.div[k].includes(club)),was=lgOf(club);if(!now)return'';
 const k=now!==was?(isL2(now)?'prMeDown':'prMeUp'):'prMeStay';return`<div class="tag divfate ${now!==was?(isL2(now)?'dn':'up'):''}"><img src="logos/${LEAGUES[now].logo}.png" alt="">${t(k,tn(club),LEAGUES[now].n)}</div>`}
{const _sp=seasonEndPanel;seasonEndPanel=function(C){let h=_sp(C);try{const f=divFateTxt(C);if(f)h=h.replace('<div class="mt-auto">',f+`<button class="btn sm" data-act="divShow">${t('prTitle')}</button><div class="mt-auto">`)}catch(e){}return h}}
ACT.divShow=()=>{const C=hctx(),w=C.w,lg=(w.divNext&&w.divNext.log)||w.divLog||[];const el=$('cfm')||document.body;
 const rows=lg.map(x=>`<section class="divrow"><header><img src="logos/${LEAGUES[x.top].logo}.png"><b>${LEAGUES[x.top].n}</b><span>⇅</span><img src="logos/${LEAGUES[x.k2].logo}.png"><b>${LEAGUES[x.k2].n}</b></header>
  <div class="divl"><span class="up">▲ ${t('prUp')}</span>${x.up.map(i=>chip(TEAMS[i])+`<i>${TEAMS[i].s}</i>`).join('')}</div>
  <div class="divl"><span class="dn">▼ ${t('prDown')}</span>${x.down.map(i=>chip(TEAMS[i])+`<i>${TEAMS[i].s}</i>`).join('')}</div>
  ${x.po.length?`<div class="divpo"><span>${t('prPo')}</span>${x.po.map(s=>`<small>${esc(s)}</small>`).join('')}</div>`:''}</section>`).join('');
 const ov=document.createElement('div');ov.id='divov';ov.innerHTML=`<div class="divbox"><h3>${t('prTitle')}</h3><div class="divsc">${rows||'—'}</div><button class="btn p" data-act="divClose">${t('continue')}</button></div>`;
 document.getElementById('divov')&&document.getElementById('divov').remove();document.body.appendChild(ov)};
ACT.divClose=()=>{const o=document.getElementById('divov');if(o)o.remove()};

/* ---------- copa nacional: entram os clubes da segunda divisão até completar 32 ---------- */
{const _mc=mkCup;mkCup=function(L,k){const k2=L2_DOWN[k];if(!k2)return _mc(L,k);const top=LEAGUES[k].ids,sec=LEAGUES[k2].ids.slice().sort((a,b)=>clubStr(L.w,b)-clubStr(L.w,a));
 const save=top.slice();top.push(...sec.slice(0,Math.max(0,32-top.length)));try{return _mc(L,k)}finally{top.length=0;top.push(...save)}}}

/* ---------- tabela: alterna entre 1ª e 2ª divisão ---------- */
{const _ls=lgSeg;lgSeg=function(L,sm){const cur=HB.lg&&LEAGUES[HB.lg]?HB.lg:L.lg||'pl';if(!isL2(cur))return _ls(L,sm).replace('</div>',`<button class="divtg" data-act="hdiv" title="${t('lgDiv2')}"><b>2</b></button></div>`);
 return`<div class="seg lgseg ${sm?'sm':''}">${L2_KEYS.map(k=>`<button class="${k===cur?'sel':''}" data-act="hlg" data-v="${k}" title="${LEAGUES[k].n}"><img src="logos/${LEAGUES[k].logo}.png" alt=""><span>${LEAGUES[k].n}</span></button>`).join('')}<button class="divtg on" data-act="hdiv" title="${t('lgDiv1')}"><b>1</b></button></div>`}}
ACT.hdiv=()=>{const C=hctx(),cur=HB.lg&&LEAGUES[HB.lg]?HB.lg:C.L.lg||'pl';HB.lg=isL2(cur)?L2_UP[cur]:L2_DOWN[cur]||'ch';PGS.tbl=0;PGS.rk=0;renderHub(true)};
// tabela da segunda divisão com as zonas (acesso direto, playoff)
function divZone(k,pos,n){const z={ch:[2,6],ll2:[2,6],de2:[2,3],l2:[2,5],it2:[2,8],nl2:[2,8]}[k];if(z){if(pos<=z[0])return'zup';if(pos<=z[1])return'zpo';return''}
 const d={pl:[3,0],ll:[3,0],de:[2,1],l1:[2,1],it:[3,0],nl:[1,2]}[k];if(!d)return'';if(pos>n-d[0])return'zdn';if(pos>n-d[0]-d[1])return'zpd';return''}
{const _tl=tableList;tableList=function(L,me,mode){const h=_tl(L,me,mode);if(mode==='mini'||!L||!L.teams)return h;const k=L.lg;if(!k||!LEAGUES[k])return h;const n=L.teams.length;let pos=0;
 // cada linha da tabela recebe a cor da zona de acordo com as regras do país
 return h.replace(/<div class="pi lr ([^"]*)"([^>]*)><span>(\d+)<\/span>/g,(m,c,at,p)=>{const z=divZone(k,+p,n);return`<div class="pi lr ${c.replace(/\bz[123]\b/g,'')} ${z}"${at}><span>${p}</span>`})}}
