// SoccerGame — ranking de clubes (coeficiente UEFA) e de seleções (pontos estilo Fifa), atualizados no início
// de cada temporada, e a Bola de Ouro (cerimônia anual em outubro, com animação e top 5).
// 2026/27 começa com dados reais: coeficiente UEFA de clubes (nov/2026) e ranking Fifa (julho/2026, após a Copa).
const RK_CLUB_2026=[['BAY',133.5],['ARS',132],['RMA',128.5],['PSG',127],['INT',119],['MCI',110.5],['BAR',110.25],['LIV',109],['BVB',102.75],['B04',97],['AVL',95],['ATM',94.75],['ROM',83.75],['BRU',80.25],['SCP',80],['FCP',78.75],['SLB',78],['TOT',77],['FIO',76.25],['BET',75.5],['CHE',74.25],['ATA',71],['PSV',70.25],['MUN',68.5],['FEN',62.75]];
const RK_NAT_2026=['ESP','ARG','FRA','ING','BRA','MAR','POR','BEL','HOL','MEX','COL','ALE','CRO','SUI','ITA','EUA','JAP','SEN','NOR','URU','DIN','IRA','AUT','EGI','EQU','NIG','TUR','AUS','ALG','CAN'];
// Bola de Ouro 2026 (cerimônia real em Londres, outubro de 2026): ordem real do top 5
const BDO_2026=['Harry Kane','Kylian Mbappé','Lamine Yamal','Rodri','Lionel Messi'];
const BDO_EXT={'Lionel Messi':{club:'Inter Miami',nat:'ARG'},'Rodri':{nat:'ESP'}};
const normN=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();

/* ---------- clubes ---------- */
function rkClubInit(w){const P={},real=new Map(RK_CLUB_2026.map(([c,p])=>[CODE2T[c],p]));
 for(const i of ALLC){P[i]=real.has(i)?real.get(i):Math.round(clamp((clubStr(w,i)-62)*2.4,2,60)*100)/100}return P}
// pontos da temporada nas competições europeias (vitória 2, empate 1, bônus por fase), Europa e Conference valem menos
function rkSeasonPts(L){const S={},add=(i,v)=>{S[i]=(S[i]||0)+v};
 for(const[k,f,part]of[['cl',1,6],['el',.7,3],['ecl',.45,2]]){const C=k==='cl'?L.cl:L[k];if(!C)continue;
  for(const i of C.teams)add(i,part*f);
  const res=r=>{if(!r)return;if(r.ga>r.gb)add(r.a,2*f);else if(r.gb>r.ga)add(r.b,2*f);else{add(r.a,f);add(r.b,f)}};
  for(const md of C.lr||[])for(const r of md)res(r);
  for(const rd of['po','r16','qf','sf','f']){for(const tt of C.ko[rd]||[]){res(tt.l1);res(tt.l2);if(rd!=='po'){add(tt.s,1.5*f);add(tt.u,1.5*f)}}}
  if(C.ch!=null)add(C.ch,3*f)}
 return S}
/* ---------- seleções (Elo como o ranking Fifa) ---------- */
function rkNatInit(w){const P={},ord=SEL.slice().sort((a,b)=>{const ra=RK_NAT_2026.indexOf(TEAMS[a].s),rb=RK_NAT_2026.indexOf(TEAMS[b].s);
  if(ra>=0||rb>=0)return(ra<0?99:ra)-(rb<0?99:rb);return(TEAMS[b].r||0)-(TEAMS[a].r||0)});
 ord.forEach((i,k)=>{P[i]=Math.round((1880-k*13.5)*100)/100});return P}
function rkNatMatch(w,a,b,ga,gb,I){if(!w.natp)w.natp=rkNatInit(w);const P=w.natp,pa=P[a]??1400,pb=P[b]??1400,we=1/(10**(-(pa-pb)/600)+1),W=ga>gb?1:ga<gb?0:.5;
 P[a]=Math.round((pa+I*(W-we))*100)/100;P[b]=Math.round((pb-I*(W-we))*100)/100}
{const _nf=natForm;natForm=function(L,ev,xis,rt){_nf(L,ev,xis,rt);try{rkNatMatch(L.w,ev.a,ev.b,ev.res.ga,ev.res.gb,10)}catch(e){}}}
{const _ws=wcSim;wcSim=function(C,w,a,b,knock){const r=_ws(C,w,a,b,knock);try{const ga=r.ga!=null?r.ga:r[0],gb=r.gb!=null?r.gb:r[1];if(ga!=null)rkNatMatch(w,a,b,ga,gb,knock?60:50)}catch(e){}return r}}
/* ---------- atualização no início da temporada ---------- */
function rkUpdate(L){const w=L.w,s=L.season;if(w.rk&&w.rk.s===s)return;const prev=w.rk;
 if(!w.clubp)w.clubp=rkClubInit(w);if(!w.natp)w.natp=rkNatInit(w);
 if(w.rkPend&&w.rkPend.s===s-1){const S=w.rkPend.pts;for(const i of ALLC)w.clubp[i]=Math.round(((w.clubp[i]||0)*.8+(S[i]||0))*100)/100;w.rkPend=null}
 const cl=ALLC.map(i=>({i,p:w.clubp[i]||0})).sort((a,b)=>b.p-a.p),na=SEL.map(i=>({i,p:w.natp[i]??1400})).sort((a,b)=>b.p-a.p);
 const pos=a=>Object.fromEntries((a||[]).map((r,k)=>[r.i,k+1]));
 w.rk={s,cl,na,pcl:prev?pos(prev.cl):null,pna:prev?pos(prev.na):null};addNews(L,'nRkNew',TEAMS[cl[0].i].n,TEAMS[na[0].i].n)}
{const _nl=newLeague;newLeague=function(...a){const L=_nl(...a);try{if(L&&L.mode==='liga')rkUpdate(L)}catch(e){console.error(e)}return L}}
{const _en=ensureLeagues;ensureLeagues=function(L){const r=_en(L);try{if(L&&L.mode==='liga'&&L.w&&!L.w.rk)rkUpdate(L)}catch(e){}return r}}
// fim da temporada: guarda os pontos europeus e os candidatos à próxima Bola de Ouro
{const _cf=clFinish;clFinish=function(L){const done=L&&L.cl&&L.cl.fin;_cf(L);if(done||!L||L.mode!=='liga')return;try{L.w.rkPend={s:L.season,pts:rkSeasonPts(L)};L.w.bdoPend={y:L.season+1,c:bdoCands(L)}}catch(e){console.error(e)}}}

/* ---------- aba de rankings: clubes e seleções ---------- */
{const _rk=TABF.rank;TABF.rank=C=>{const w=C.w,v=HB.rk;
 const extra=`<button class="${v==='clb'?'sel':''}" data-act="hrk" data-v="clb">${t('rk_clb')}</button><button class="${v==='sel'?'sel':''}" data-act="hrk" data-v="sel">${t('rk_sel')}</button>`;
 if(v!=='clb'&&v!=='sel'){const r=_rk(C);return{...r,b:r.b.replace(/(<div class="seg">[\s\S]*?)(<\/div>)/,`$1${extra}$2`)}}
 if(!w.rk)rkUpdate(C.L);const R=w.rk,list=v==='clb'?R.cl:R.na,pv=v==='clb'?R.pcl:R.pna;
 const items=list.slice(0,100).map((r,k)=>{const p0=pv&&pv[r.i],d=p0?p0-(k+1):0,mv=!pv?'':d>0?`<em class="rku">▲${d}</em>`:d<0?`<em class="rkd">▼${-d}</em>`:'<em class="rk0">–</em>';
  return lrow([k+1,`${chip(TEAMS[r.i])}${tn(r.i)}`,mv,`<b>${v==='clb'?r.p.toFixed(2):Math.round(r.p)}</b>`],{cls:r.i===C.club||(v==='sel'&&TEAMS[r.i].s===pbase(w,C.k==='pc'?'me':-1)?.nat)?'me':''})});
 const kinds=['g','a','cs','ga','rt'];
 const seg=`<div class="seg">${kinds.map(x=>`<button data-act="hrk" data-v="${x}">${t('rk_'+x)}</button>`).join('')}${extra}</div>`;
 return{b:pnl(null,`<div class="row rkh">${seg}${pgc('rkw')}</div><p class="note cp-hide">${t(v==='clb'?'rkNote_clb':'rkNote_sel',seasonLbl(R.s))}</p>`+pgList('rkw',items,{col:true,c2:true,cls:'c2s'}).replace('class="pgb"','class="pgb" style="--gc:30px minmax(0,1fr) 40px 64px"'),{cls:'grow'})}}}

/* ---------- Bola de Ouro ---------- */
const BDO_DATE=y=>`${y}-10-26`;
function seasonTot(d){const T=[0,0,0,0,0,0];for(const k of['s','cs','es','us','ks']){const s=d[k];if(!s)continue;for(let i=0;i<6;i++)T[i]+=s[i]||0}return T}
function bdoCands(L){const w=L.w,champ=new Set(),bonus={};
 const lgCh=[];if(L.lg){const tb=table(L);if(tb[0])lgCh.push(tb[0].i)}for(const k in L.ox||{}){const tb=table(L.ox[k]);if(tb[0])lgCh.push(tb[0].i)}
 for(const c of lgCh)bonus[c]=(bonus[c]||0)+14;
 for(const[k,b]of[['cl',22],['el',8],['ecl',4]]){const C=k==='cl'?L.cl:L[k];if(C&&C.ch!=null)bonus[C.ch]=(bonus[C.ch]||0)+b}
 for(const k of LG_KEYS){const C=L['cup_'+k];if(C&&C.ch!=null)bonus[C.ch]=(bonus[C.ch]||0)+4}
 const rows=[];for(const id in w.pl){const d=w.pl[id];if(d.c<0)continue;const T=seasonTot(d);if(T[0]<12)continue;const key=id==='me'?'me':+id,pos=pbase(w,key).pos;
  const rt=T[5]/T[0],gk=pos==='GK';let sc=T[1]*1.1+T[2]*.65+(rt-6.6)*T[0]*.9+(d.o-80)*1.6+(bonus[d.c]||0);if(gk)sc+=T[3]*.8;
  rows.push({id:key,sc,g:T[1],a:T[2],c:d.c})}
 rows.sort((a,b)=>b.sc-a.sc);return rows.slice(0,40)}
function bdoVotes(rows){const P=[15,12,10,8,7,5,4,3,2,1],tot={};for(let j=0;j<100;j++){const o=rows.map(r=>({r,s:r.sc*(1+gauss()*.15)})).sort((a,b)=>b.s-a.s);o.slice(0,10).forEach((x,k)=>{tot[x.r.key]=(tot[x.r.key]||0)+P[k]})}
 return rows.map(r=>({...r,v:tot[r.key]||0})).sort((a,b)=>b.v-a.v)}
function bdoFind(n){const N=normN(n);const p=PDB.find(q=>normN(q.n)===N);return p?p.id:null}
function bdoRun(L){const w=L.w,y=+hubToday(L).slice(0,4);let top;
 if(y===2026){const rows=BDO_2026.map((n,k)=>{const id=bdoFind(n);return{key:n,id:id!=null&&w.pl[id]?id:null,n,sc:100-k*6.5}});
  const v=bdoVotes(rows).map(x=>x.v).sort((a,b)=>b-a);top=rows.map((r,k)=>({...r,v:v[k]}))}
 else{let c=(w.bdoPend&&w.bdoPend.y===y?w.bdoPend.c:bdoCands(L)).map(r=>({...r,key:String(r.id)}));
  const W=w.wcLast&&w.wcLast.y===y?w.wcLast.C:null;
  if(W){c=c.map(r=>{const nat=pbase(w,r.id).nat,ni=natIdx(nat);let b=0;if(ni===W.ch)b+=25;b+=(W.sc[r.id]||0)*3;return{...r,sc:r.sc+b}})}
  top=bdoVotes(c.slice(0,30)).slice(0,5)}
 const res={y,top:top.slice(0,5).map(r=>({id:r.id,n:r.id!=null?pbase(w,r.id).n:r.n,v:r.v,c:r.id!=null?w.pl[r.id].c:null,ext:BDO_EXT[r.n]||null}))};
 (w.bdoH=w.bdoH||[]).push(res);w.bdoDone=y;const wn=res.top[0];addNews(L,'nBdo',esc(wn.n),y);
 if(wn.id==='me'&&typeof pc!=='undefined'&&pc){pc.trophies=pc.trophies||[];pc.trophies.push({k:'bdo',y})}return res}
// cerimônia: o calendário para no dia e a animação começa sozinha
{const _he=hubEvents;hubEvents=function(C){const out=_he(C);try{const L=C.L,w=L.w,y=+hubToday(L).slice(0,4),d=BDO_DATE(y);if(L.mode==='liga'&&w.bdoDone!==y&&d>hubToday(L)&&!L.done)out.push({d,k:'bdo'});out.sort((a,b)=>a.d<b.d?-1:1)}catch(e){}return out}}
{const _r=renderHub;renderHub=function(...a){const r=_r(...a);try{const C=hctx();if(C&&C.L&&C.L.mode==='liga'&&!ADV&&!ARR.on&&!$('bdo')){const L=C.L,y=+hubToday(L).slice(0,4);
  if(L.w.bdoDone!==y&&hubToday(L)>=BDO_DATE(y)){const res=bdoRun(L);persist();bdoShow(L.w,res)}}}catch(e){console.error(e)}return r}}

/* ---------- animação: vencedor de terno levantando a Bola de Ouro, cartinha no canto, depois o top 5 ---------- */
function bdoSuitSVG(b){const sk=SKIN[b.sk|0]||SKIN[1],head=headSVG(b,'f').replace('<svg ','<svg x="28" y="-4" width="64" height="84" ');
 return`<svg class="suit" viewBox="0 -40 120 240" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="gball" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#fff6c4"/><stop offset=".35" stop-color="#ffd23f"/><stop offset=".8" stop-color="#b8860b"/><stop offset="1" stop-color="#7a5600"/></radialGradient></defs>
  <path d="M40 60L30 30L36 2L44 4L44 32L50 58Z" fill="#14161c"/><path d="M80 60L90 30L84 2L76 4L76 32L70 58Z" fill="#14161c"/>
  <circle cx="40" cy="0" r="4.6" fill="${sk}"/><circle cx="80" cy="0" r="4.6" fill="${sk}"/>
  <g class="gball"><circle cx="60" cy="-14" r="17" fill="url(#gball)"/><path d="M48 -20Q60 -26 72 -20M45 -11Q60 -4 75 -11M60 -31V3" stroke="#9a7000" stroke-width="1" fill="none" opacity=".55"/><ellipse cx="54" cy="-22" rx="5" ry="3" fill="#fff" opacity=".55"/></g>
  <path d="M40 58Q60 52 80 58L84 120H36Z" fill="#171a21"/><path d="M52 56L60 86L68 56Z" fill="#f4f4f4"/><path d="M52 56L60 86L56 120M68 56L60 86L64 120" stroke="#0b0c10" stroke-width="1.6" fill="none"/>
  <path d="M55 62L60 64L65 62L65 67L60 65L55 67Z" fill="#0b0c10"/>
  <path d="M38 120H82L80 186H62L60 136L58 186H40Z" fill="#14161c"/><path d="M40 184H58L59 192H36Z" fill="#050505"/><path d="M62 184H80L84 192H61Z" fill="#050505"/>
  ${head}</svg>`}
function bdoShow(w,res){const wn=res.top[0],ov=document.createElement('div');ov.id='bdo';ov.className='bdo';
 const look=wn.id!=null?plook(w,wn.id):{sk:2,hc:0,hs:3,bd:1,ey:0},T=wn.c!=null?TEAMS[wn.c]:null;
 const card=wn.id!=null&&typeof fifaCard==='function'?`<div class="bdcard">${fifaCard(w,wn.id,{cls:'sm'})}</div>`:'';
 const sparks=Array.from({length:26},(_,i)=>`<i style="--x:${(i*37)%100}%;--d:${(i*0.23)%3}s;--s:${.6+(i%5)*.25}"></i>`).join('');
 const max=Math.max(1,...res.top.map(r=>r.v));
 const top=res.top.map((r,k)=>{const TT=r.c!=null?TEAMS[r.c]:null,lk=r.id!=null?plook(w,r.id):{sk:2,hc:0,hs:3,bd:1,ey:0};
   const kit=TT?{c1:TT.c1,c2:TT.c2,s:TT.s,logo:TT.logo,kit:TT.kit}:{c1:'#f7b5cd',c2:'#111111',s:'',logo:null,kit:null,nocrest:true};
   return`<div class="bdr ${k===0?'gold':''}" style="--i:${k}"><span class="bdp">${k+1}</span><span class="bdb">${bustSVG(lk,kit,44)}</span><div class="bdn"><b>${esc(r.n)}</b><small>${TT?chip(TT)+tn(r.c):esc((r.ext&&r.ext.club)||'')}</small></div><div class="bdv"><i style="width:${Math.round(r.v/max*100)}%"></i><em data-v="${r.v}">0</em></div></div>`}).join('');
 ov.innerHTML=`<div class="bd1"><div class="bdspot"></div><div class="bdsp">${sparks}</div><div class="bdtt"><small>${t('bdoT')}</small><b>${res.y}</b></div>
  <div class="bdfig">${bdoSuitSVG(look)}</div><div class="bdwin"><small>${t('bdoWin')}</small><b>${esc(wn.n)}</b><span>${T?chip(T)+tn(wn.c):esc((wn.ext&&wn.ext.club)||'')}</span></div>${card}</div>
  <div class="bd2"><h3>${t('bdoTop')} ${res.y}</h3><div class="bdl">${top}</div><button class="btn p" data-act="bdoClose">${t('continue')}</button></div>`;
 document.body.appendChild(ov);requestAnimationFrame(()=>ov.classList.add('on'));
 let step=0;const go2=()=>{if(step)return;step=1;ov.classList.add('dark');setTimeout(()=>{ov.querySelectorAll('.bdv em').forEach((e,k)=>{const v=+e.dataset.v,t0=performance.now()+k*250;const tick=n=>{const f=clamp((n-t0)/1300,0,1);e.textContent=Math.round(v*f)+' '+t('bdoPts');if(f<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)})},500)};
 ov.timer=setTimeout(go2,6500);ov.addEventListener('pointerdown',e=>{if(e.target.closest('[data-act=bdoClose]'))return;go2()})}
ACT.bdoClose=()=>{const o=$('bdo');if(o){clearTimeout(o.timer);o.remove()}};

K('rk_clb','Clubes','Clubs','Clubes','Clubs','Club','Vereine');
K('rk_sel','Seleções','Nations','Selecciones','Sélections','Nazionali','Nationen');
K('rkNote_clb','Ranking de clubes {0}: coeficiente europeu de 5 temporadas, atualizado no início de cada temporada.','Club ranking {0}: 5-season European coefficient, updated at the start of each season.','Ranking de clubes {0}: coeficiente europeo de 5 temporadas.','Classement des clubs {0} : coefficient européen sur 5 saisons.','Ranking club {0}: coefficiente europeo di 5 stagioni.','Vereinsrangliste {0}: Europapokal-Koeffizient über 5 Saisons.');
K('rkNote_sel','Ranking de seleções {0}: pontos de amistosos e Copa do Mundo, atualizado no início de cada temporada.','National ranking {0}: points from friendlies and the World Cup, updated each season.','Ranking de selecciones {0}: puntos de amistosos y Mundial.','Classement des sélections {0} : points des matchs amicaux et du Mondial.','Ranking nazionali {0}: punti da amichevoli e Mondiale.','Nationenrangliste {0}: Punkte aus Länderspielen und WM.');
K('nRkNew','Rankings atualizados: {0} lidera entre os clubes e {1} entre as seleções','Rankings updated: {0} top the clubs, {1} top the nations','Rankings actualizados: {0} lidera clubes y {1} selecciones','Classements à jour : {0} en tête des clubs, {1} des sélections','Ranking aggiornati: {0} primo tra i club, {1} tra le nazionali','Ranglisten aktualisiert: {0} führt bei Vereinen, {1} bei Nationen');
K('nBdo','{0} ganha a Bola de Ouro {1}!','{0} wins the {1} Ballon d’Or!','¡{0} gana el Balón de Oro {1}!','{0} remporte le Ballon d’Or {1} !','{0} vince il Pallone d’Oro {1}!','{0} gewinnt den Ballon d’Or {1}!');
K('bdoT','Bola de Ouro','Ballon d’Or','Balón de Oro','Ballon d’Or','Pallone d’Oro','Ballon d’Or');
K('bdoWin','Melhor jogador do mundo','Best player in the world','Mejor jugador del mundo','Meilleur joueur du monde','Miglior giocatore al mondo','Bester Spieler der Welt');
K('bdoTop','Top 5 da Bola de Ouro','Ballon d’Or top 5','Top 5 del Balón de Oro','Top 5 du Ballon d’Or','Top 5 del Pallone d’Oro','Ballon-d’Or-Top-5');
K('bdoPts','pts','pts','pts','pts','pt','Pkt.');
K('ev_bdo','Bola de Ouro','Ballon d’Or','Balón de Oro','Ballon d’Or','Pallone d’Oro','Ballon d’Or');
K('arr_bdo','Noite da Bola de Ouro!','Ballon d’Or night!','¡Noche del Balón de Oro!','Soirée du Ballon d’Or !','Notte del Pallone d’Oro!','Ballon-d’Or-Nacht!');
