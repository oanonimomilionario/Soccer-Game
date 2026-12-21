// SoccerGame — centro da temporada (liga, carreira de jogador e de técnico), criação de jogador, calendário, rankings, elenco, camisa, propostas
const fmtD=(iso,o)=>{try{return new Intl.DateTimeFormat(S.lang||'pt',o||{day:'numeric',month:'short'}).format(pDate(iso))}catch(e){return iso}};
function pcClub(){return pc.lg.w.pl.me.c}
const posS=p=>t('ps_'+p);
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const HB={k:'liga',tab:'home',cm:null,sel:null,rk:'g'};
const TABS={liga:['home','cal','table','rank','squad','market'],pc:['home','me','nat','cal','table','rank','squad','market','offers','hist','opts'],mc:['home','cal','table','rank','squad','market','tactic','board','hist','opts']};
function hctx(k=HB.k){if(k==='liga')return{k,L:camp,club:camp.team,w:camp.w};if(k==='pc')return{k,L:pc.lg,club:pcClub(),w:pc.lg.w};return{k,L:mc.lg,club:mc.lg.team,w:mc.lg.w}}
function addNews(L,k,...a){L.news=L.news||[];L.news.unshift({d:curDate(L),k,a});if(L.news.length>20)L.news.length=20}
// jogador recém-criado: uniforme padrão preto, números e letras brancos, sem escudo
const NOCLUB_KIT={c1:'#141414',c2:'#ffffff',s:'',logo:null,kit:null,shc:'#141414',so:'#141414',nocrest:true};
const kitOf=i=>({c1:TEAMS[i].c1,c2:TEAMS[i].c2,s:TEAMS[i].s,logo:TEAMS[i].logo,kit:TEAMS[i].kit});
function crx(i){return`<span class="crx">${chip(TEAMS[i])}</span>`}
function btn(label,act,o={}){return`<button class="btn ${o.cls||''}" data-act="${act}" ${o.v!=null?`data-v="${o.v}"`:''} ${o.dis?'disabled':''} ${o.af?'autofocus':''}>${o.ico?ico(o.ico):''}${o.pre||''}<span class="tx">${label}${o.sub?`<small>${o.sub}</small>`:''}</span>${o.chev?'<span class="chev">›</span>':''}</button>`}

/* ---------- entrada nos centros ---------- */
function hub(){if(!camp){menu();return}if(camp.mode==='liga')openHub('liga');else if(camp.mode==='ucl')uclHub();else if(camp.mode==='wc')wcHub();else cupHub()}
function pcHub(){if(!pc){pcEntry();return}openHub('pc')}
function mcHub(){if(!mc){mcNew();return}openHub('mc')}
ACT.hub=()=>hub();ACT.pcHub=()=>pcHub();ACT.mcHub=()=>mcHub();
function openHub(k,tab){if(HB.k!==k){HB.tab='home';HB.cm=null;HB.sel=null;HB.mk=null;HB.lg=null}HB.k=k;if(tab)HB.tab=tab;renderHub()}
ACT.htab=v=>{HB.tab=v;HB.sel=null;renderHub()};
const TICO={home:'home',me:'me',nat:'flag',cal:'cal',table:'table',rank:'rank',squad:'squad',market:'swap',offers:'offers',hist:'hist',opts:'opts',tactic:'tactic',board:'board'};
function renderHub(keep){RER=()=>renderHub(true);
 const C=hctx(),k=C.k,back=k==='liga'?'modes':'career';
 const tabs=TABS[k].map(x=>`<button class="${HB.tab===x?'sel':''}" data-act="htab" data-v="${x}" aria-label="${t('tab_'+x)}">${ico(TICO[x])}<span>${t('tab_'+x)}</span>${(x==='offers'&&pc&&pc.offers&&pc.offers.length)||(x==='nat'&&pc&&pc.nat&&pc.nat.called>=0)?'<i class="dot"></i>':''}</button>`).join('');
 const r=(TABF[HB.tab]||TABF.home)(C);
 scr(`<div class="scr hub"><div class="bar"><button class="back" data-act="${back}" aria-label="${t('back')}">‹</button><div class="hhead">${hhead(C)}</div></div><nav class="htabs ${TABS[k].length>7?'many':''}">${tabs}</nav><div class="stage ${r.st||''}">${r.b}</div></div>`,{cls:'sub',keep})}
function hhead(C){const{L,club,w,k}=C,tb=table(L),pos=tb.findIndex(r=>r.i===club)+1;
 const who=k==='pc'?`<span class="ovrchip">${Math.floor(w.pl.me.o)}</span>${esc(pc.name)}<small>#${w.pl.me.n} · ${posS(pbase(w,'me').pos)}</small>`:k==='mc'?`${esc(mc.name)}<small>${t('managerOf',tn(club))}</small>`:`${tn(club)}`;
 return`${crx(club)}<div class="hinfo"><b>${who}</b><small>${t('season')} ${seasonLbl(L.season)} · ${L.done?t('seasonEnd'):fmtD(curDate(L),{weekday:'short',day:'numeric',month:'short'})}${L.res.length?' · '+t('posN',pos):''}</small></div><img class="hpl" src="logos/${LEAGUES[L.lg||'pl'].logo}.png" alt="">`}

/* ---------- abas ---------- */
const TABF={};
TABF.home=C=>{const{k,L,club,w}=C;
 const nev=k==='pc'?myNatEv(L):null,nd=L.done?null:L.dates[L.round];
 const cm=typeof myClEv==='function'&&!(k==='mc'&&mc.fired)?myClEv(L):null,clFirst=cm&&(!nd||cm.e.d<nd)&&(!nev||cm.e.d<nev.d);
 const cd=typeof myClDraw==='function'&&!(k==='mc'&&mc.fired)?myClDraw(L):null,drFirst=cd&&(!nd||cd.d<nd)&&(!nev||cd.d<nev.d)&&(!cm||cd.d<=cm.e.d);
 const a=k==='mc'&&mc.fired?mcFiredPanel():drFirst?clDrawPanel(C,cd):clFirst?clMatchPanel(C,cm):nev&&(!nd||nev.d<nd)?natMatchPanel(C,nev):L.done?seasonEndPanel(C):nextMatchPanel(C);
 const tb=table(L),me=tb.find(r=>r.i===club),fm=`<div class="fm">${(me?me.fm.slice(-5):[]).map(x=>`<i class="f${x}">${t('fm'+x)}</i>`).join('')||`<small class="note">${t('noGames')}</small>`}</div>`;
 let b;
 if(L.done&&!(k==='mc'&&mc.fired))b=offersPanel(C);
 else if(k==='pc')b=pnl(t('tab_me'),proMini(w)+ccBar()+`<h3 class="ph xs-hide"><span>${t('form')}</span></h3><div class="xs-hide">${fm}</div>`,{cls:'grow'});
 else if(k==='mc')b=pnl(t('board'),boardMini()+`<h3 class="ph"><span>${t('form')}</span></h3>${fm}`);
 else b=pnl(t('form'),fm+tableList(L,club,'mini'),{cls:'grow'});
 const news=(L.news||[]).map(n=>lrow([fmtD(n.d,{day:'2-digit',month:'2-digit'}),t(n.k,...n.a.map(x=>typeof x==='string'?esc(x):x))]));
 const c=pnl(t('news'),news.length?pgList('news',news,{cls:'nws'}):`<p class="note">${t('noNews')}</p>`,{cls:'grow',right:pgc('news')});
 return{st:'g211',b:a+b+c}};
TABF.cal=C=>{const{L,club}=C,months=seasonMonths(L.season),cur=curDate(L);
 if(HB.cm==null){const d=pDate(cur);HB.cm=Math.max(0,months.findIndex(([y,m])=>y===d.getFullYear()&&m===d.getMonth()))}
 const[y,m]=months[HB.cm],first=new Date(y,m,1,12),days=new Date(y,m+1,0).getDate(),off=(first.getDay()+6)%7;
 const byDate={};L.dates.forEach((d,r)=>{const fx=L.rounds[r].find(p=>p.includes(club)),res=L.res[r]&&L.res[r].find(x=>x.a===club||x.b===club);byDate[d]={r,fx,res}});
 const myn=C.k==='pc'?pbase(C.w,'me').nat:null,mi=myn?natIdx(myn):-1,natD={};if(L.intl&&mi>=0)for(const e of L.intl.ev)if(e.a===mi||e.b===mi)natD[e.d]=e;
 const fifa=iso=>L.intl&&L.intl.wins.some(W=>iso>=W.s&&iso<=W.e),clc=clCalMap(L,club);
 const wk=[...Array(7)].map((_,i)=>fmtD(isoD(new Date(2026,7,24+i,12)),{weekday:'narrow'}));
 let cells='';for(let i=0;i<off;i++)cells+='<span></span>';
 for(let d=1;d<=days;d++){const iso=isoD(new Date(y,m,d,12)),e=byDate[iso],past=iso<cur,sel=HB.sel===iso,today=iso===cur,cx=clc[iso];let inner='';
  if(e){const opp=e.fx[0]===club?e.fx[1]:e.fx[0];
   if(e.res){const gf=e.res.a===club?e.res.ga:e.res.gb,ga=e.res.a===club?e.res.gb:e.res.ga,cl=gf>ga?'W':gf<ga?'L':'D';inner=`<em class="f${cl}">${gf}-${ga}</em>`}
   else inner=`${chip(TEAMS[opp])}<em class="h">${e.fx[0]===club?t('hShort'):t('aShort')}</em>`}
  const ne=natD[iso];if(!e&&ne&&(ne.res||(pc.nat&&pc.nat.called===ne.w))){const opp=ne.a===mi?ne.b:ne.a;if(ne.res){const gf=ne.a===mi?ne.res.ga:ne.res.gb,ga=ne.a===mi?ne.res.gb:ne.res.ga,cl=gf>ga?'W':gf<ga?'L':'D';inner=`<em class="f${cl}">${gf}-${ga}</em>`}else inner=`${chip(TEAMS[opp])}<em class="h">${TEAMS[mi].s}</em>`}
  if(!e&&!inner&&cx)inner=cx.html;
  cells+=`<button class="cd ${e||ne&&inner||cx?'mx':''} ${cx?'ucl '+(cx.draw?'drw':''):''} ${fifa(iso)?'fifa':''} ${past?'past':''} ${sel?'sel':''} ${today?'today':''}" ${past?'disabled':''} data-act="cday" data-v="${iso}"><b>${d}</b>${inner}</button>`}
 const n=HB.sel&&!L.done?L.dates.filter((d,r)=>r>=L.round&&d<HB.sel).length:0;
 const up=[];const nv=C.k==='pc'?myNatEv(L):null;if(nv){const o=nv.a===mi?nv.b:nv.a;up.push(lrow([fmtD(nv.d,{day:'numeric',month:'short'}),chip(TEAMS[o]),`${tn(o)} <small class="note">· ${TEAMS[mi].s}</small>`,t('fifaShort')]))}
 const ups=[];for(let r=L.round;r<L.rounds.length;r++){const fx=L.rounds[r].find(p=>p.includes(club)),opp=fx[0]===club?fx[1]:fx[0];ups.push([L.dates[r],lrow([fmtD(L.dates[r],{day:'numeric',month:'short'}),chip(TEAMS[opp]),tn(opp),fx[0]===club?t('hShort'):t('aShort')])])}
 for(const[iso,x]of Object.entries(clc))if(iso>=cur&&x.up)ups.push([iso,x.up]);ups.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);up.push(...ups.map(u=>u[1]));
 const left=pnl(null,`<div class="calh"><button class="spb" data-act="calm" data-v="-1" ${HB.cm?'':'disabled'} aria-label="‹">‹</button><b>${cap(fmtD(isoD(first),{month:'long',year:'numeric'}))}</b><button class="spb" data-act="calm" data-v="1" ${HB.cm<months.length-1?'':'disabled'} aria-label="›">›</button></div>
  <div class="calg">${wk.map(x=>`<i>${x}</i>`).join('')}${cells}</div>`,{cls:'grow'});
 const right=pnl(t('upcoming'),(up.length?pgList('up',up,{cls:'fx'}):`<p class="note">${t('seasonEnd')}</p>`)+
  (L.done?btn(t('nextSeason'),'htab',{v:'home',cls:'p w',sub:t('seasonEndGo'),chev:true}):btn(HB.sel?t('advTo',fmtD(HB.sel,{day:'numeric',month:'long'})):t('pickDate'),'hadv',{cls:'p w',dis:!n,sub:HB.sel?(n?t('simN',n):t('noSim')):t('calHint'),ico:'sim'})),{right:pgc('up'),cls:'grow'});
 return{st:'g21',b:left+right}};
function seasonMonths(season){const o=[];for(let i=0;i<11;i++){const d=new Date(season,7+i,1);o.push([d.getFullYear(),d.getMonth()])}return o}
ACT.calm=v=>{HB.cm=clamp(HB.cm+(+v),0,10);renderHub(true)};
ACT.cday=v=>{HB.sel=HB.sel===v?null:v;renderHub(true)};
ACT.hadv=()=>{if(!HB.sel)return;const out=advanceTo(HB.sel);HB.sel=null;simSummary(out)};
TABF.table=C=>{const lg=HB.lg&&LEAGUES[HB.lg]?HB.lg:C.L.lg||'pl',O=lg===(C.L.lg||'pl')?C.L:C.L.ox&&C.L.ox[lg];return{b:pnl(null,`<div class="row rkh">${lgSeg(C.L)}<span class="lgd cp-hide"><span style="--c:#3ecf6e">${t('ucl')}</span><span style="--c:#e04848">${t('releg')}</span></span>${pgc('tbl')}</div>`+(O?tableList(O,C.club):''),{cls:'grow'})}};
TABF._tbl=C=>({b:pnl(t('tab_table'),tableList(C.L,C.club),{cls:'grow',right:`<span class="lgd"><span style="--c:#3ecf6e">${t('ucl')}</span><span style="--c:#e04848">${t('releg')}</span></span>${pgc('tbl')}`})});
TABF.rank=C=>{const kinds=['g','a','cs','ga','rt'],lg=HB.lg&&LEAGUES[HB.lg]?HB.lg:C.L.lg||'pl',rows=topOf(C.L,HB.rk,30,lg);
 const items=rows.map((r,i)=>lrow([i+1,`${chip(TEAMS[r.c])}${esc(r.n)}`,r.ap,`<b>${HB.rk==='rt'?r.v.toFixed(2):r.v}</b>`],{cls:r.id==='me'?'me':''}));
 return{b:pnl(null,`<div class="row rkh">${lgSeg(C.L,true)}<div class="seg">${kinds.map(x=>`<button class="${HB.rk===x?'sel':''}" data-act="hrk" data-v="${x}">${t('rk_'+x)}</button>`).join('')}</div>${pgc('rk')}</div>
  <p class="note cp-hide">${t('rkNote_'+HB.rk)}</p>
  ${items.length?pgList('rk',items,{col:true,c2:true,cls:'c2s',head:lhead(['#',t('player'),t('thP'),t('rkv_'+HB.rk)],true)}).replace('class="pgb"','class="pgb" style="--gc:28px minmax(0,1fr) 34px 52px"').replace(/class="lhh"/,'class="lhh" style="--gc:28px minmax(0,1fr) 34px 52px"'):`<p class="note">${t('noGames')}</p>`}`,{cls:'grow'})}};
ACT.hrk=v=>{HB.rk=v;renderHub(true);PGS.rk=0;paginate()};
TABF.squad=C=>{const{w,club,k}=C,ids=clubIds(w,club);
 const auto=xiFor(k,w,club),xs=new Set(auto);
 const sel=k==='mc'&&mc.xi?new Set(mc.xi):xs;
 ids.sort((a,b)=>POS_LINE[pbase(w,a).pos]-POS_LINE[pbase(w,b).pos]||w.pl[b].o-w.pl[a].o);
 const items=ids.map(id=>{const b=pbase(w,id),d=w.pl[id],fr=d.l.length?d.l.reduce((x,y)=>x+y,0)/d.l.length:null;
  return lrow([`${sel.has(id)?'<i class="st">★</i>':''}${d.n}`,esc(b.n)+(d.ln?' <small class="note">⇄</small>':''),posS(b.pos),d.a,`<b>${Math.floor(d.o)}</b>${ovrArrow(d)}`,fr!=null?`<i class="fr ${fr>=7?'up':fr<6.3?'dn':''}">${fr.toFixed(1)}</i>`:'–',money(pvalue(w,id))],{cls:id==='me'?'me':'',act:k==='mc'?'xit':null,v:id})});
 const gc='--gc:38px minmax(0,1fr) 36px 34px 46px 40px 66px';
 const top=k==='mc'?`<div class="row xirow"><b style="font:800 20px 'Barlow Condensed',sans-serif">${t('starters',mc.xi?mc.xi.length:11)}</b><p class="note" style="flex:1">${mc.xi?t('xiManual'):t('xiAuto')}</p>${btn(t('xiAutoBtn'),'xiAuto',{cls:'ghost'})}${pgc('sq')}</div>`:`<div class="row sqh"><p class="note cp-hide" style="flex:1">${t('sqNote')}</p>${pgc('sq')}</div>`;
 return{b:pnl(null,top+pgList('sq',items,{col:true,c2:true,cls:'c2s',head:lhead(['#',t('player'),t('pos'),t('ageS'),'OVR',t('formS'),t('value')],true)}).replace('class="pgb"',`class="pgb sqg" style="${gc}"`).replace('class="lhh"',`class="lhh sqg" style="${gc}"`),{cls:'grow'})}};
ACT.xit=v=>{const w=mc.lg.w,id=v==='me'?'me':+v;if(!mc.xi)mc.xi=pickXI(w,mc.lg.team,mc.form);const i=mc.xi.indexOf(id);if(i>=0)mc.xi.splice(i,1);else if(mc.xi.length<11)mc.xi.push(id);else{toast(t('xiFull'));return}persist();renderHub(true)};
ACT.xiAuto=()=>{mc.xi=null;persist();renderHub(true)};
TABF.me=C=>{const w=C.w,d=w.pl.me;
 const left=pnl(t('tab_me'),proCard(w)+ccBar()+`<p class="note ccnote">${t('ccRule')}</p>`+statsRow(d.s),{cls:'grow'});
 const right=pnl(t('lastRatings'),`<div class="bars">${d.l.map(r=>`<i style="height:${clamp((r-3)/7*100,6,100)}%" class="${r>=7.5?'up':r<6?'dn':''}"><small>${r.toFixed(1)}</small></i>`).join('')||`<p class="note">${t('noGames')}</p>`}</div>
  <div class="bgrid st1">${btn(t('shirt')+' #'+d.n,'numPick',{sub:t('changeNum'),chev:true})}${btn(t('editPlayer'),'pcEdit',{sub:t('editSub'),chev:true})}</div>`,{cls:'grow'});
 return{st:'g2',b:left+right}};
TABF.offers=C=>{const o=pc.offers||[];
 const mv=pc.move?`<div class="pcard">${crx(pc.move.c)}<div class="pinfo"><b>${tn(pc.move.c)}</b><small class="up">${t('moveLater',fmtD(pc.move.eff,{day:'numeric',month:'long'}))}</small><small>${t('fee')} ${money(pc.move.fee)}</small></div></div>`:'';
 return{b:pnl(t('tab_offers'),mv+(o.length?`<div class="col">${o.map((x,i)=>btn(tn(x.c),'pcOffer',{v:i,pre:chip(TEAMS[x.c]),sub:t('fee')+' '+money(x.fee)+' · '+t('accept'),chev:true})).join('')}${btn(t('declineAll'),'pcDecline',{cls:'ghost'})}</div>`:`<p>${t('noOffers')}</p>`)+`<p class="note mt-auto">${t('offersNote')}</p>`,{cls:'grow'})}};
TABF.hist=C=>{const{k,L}=C,hs=k==='pc'?pc.hist:k==='mc'?mc.hist:(L.hist||[]);
 const tit=k==='pc'?pc.titles:k==='mc'?mc.titles:(L.hist||[]).filter(h=>h.ch===L.team).length;
 const st=[['titles',tit||0],k==='pc'?['heroics',pc.heroics||0]:['seasons',hs.length],k==='pc'?['sGoals',pc.car.g]:['sGames',k==='mc'?mc.car.reduce((a,b)=>a+b,0):L.res.length],k==='pc'?['sGames',pc.car.ap]:['thW',k==='mc'?mc.car[0]:0]];
 if(k==='pc'&&pc.nat)st.push(['natCaps',pc.nat.caps],['natGoals',pc.nat.g]);
 const rows=hs.slice().reverse().map(h=>lrow([seasonLbl(h.s),`${chip(TEAMS[h.club!=null?h.club:L.team])}${t('posN',h.pos)}`,h.gp!=null?`${h.gp} ${t('sGames').toLowerCase()} · ${h.g} ${t('sGoals').toLowerCase()} · ${h.a} ${t('sAssists').toLowerCase()} · ${h.avg}`:h.ok!=null?(h.ok?t('objMet'):t('objMissed')):h.ch!=null?`${t('champShort')}: ${tn(h.ch)}`:'']));
 return{st:'g12',b:pnl(t('tab_hist'),`<div class="stats" style="grid-template-columns:repeat(2,minmax(0,1fr))">${st.map(([a,b])=>`<div><b>${b}</b><small>${t(a)}</small></div>`).join('')}</div>`)+pnl(t('seasons'),rows.length?pgList('hist',rows,{}).replace('class="pgb"','class="pgb" style="--gc:56px 150px minmax(0,1fr)"'):`<p class="note">${t('noHist')}</p>`,{cls:'grow',right:pgc('hist')})}};
TABF.opts=C=>({st:'g2',b:pnl(t('oGame'),diffSpins()+`<p class="note">${t('d'+S.diff+'D')}</p>`)+pnl(t('career'),`${C.k==='pc'?btn(t('editPlayer'),'pcEdit',{sub:t('editSub'),chev:true,cls:'w'}):''}<div class="mt-auto">${btn(t('endCareer'),C.k==='pc'?'pcQuit':'mcQuit',{cls:'red w'})}</div>`)});
TABF.tactic=C=>{const{w,club}=C,xi=pickXI(w,club,mc.form,{manual:mc.xi}),F=FORMS[mc.form];
 const dots=F.map((f,i)=>{const id=xi[i],b=id!=null?pbase(w,id):null;return`<div class="pd" style="left:${(f[1]*100).toFixed(1)}%;top:${(96-f[2]*118).toFixed(1)}%"><i>${id!=null?w.pl[id].n:''}</i><small>${b?esc(b.n.split(' ').slice(-1)[0]):''}</small></div>`}).join('');
 return{st:'g2',b:pnl(t('formation'),`<div class="pitch">${dots}</div>`,{cls:'grow'})+pnl(null,`<h3 class="ph"><span>${t('formation')}</span></h3><div class="seg">${Object.keys(FORMS).map(f=>`<button class="${mc.form===f?'sel':''}" data-act="mcForm" data-v="${f}">${f}</button>`).join('')}</div>
  <h3 class="ph"><span>${t('style')}</span></h3><div class="seg g2b">${Object.keys(STYLES).map(s=>`<button class="${mc.style===s?'sel':''}" data-act="mcStyle" data-v="${s}">${t('sty_'+s)}</button>`).join('')}</div><p class="note xs-hide">${t('sty_'+mc.style+'D')}</p>`)}};
TABF.board=C=>{const cf=mc.conf,cc=cf>60?'#3ecf6e':cf>30?'#ffd23f':'#e04848',tb=table(C.L),pos=tb.findIndex(r=>r.i===C.club)+1;
 return{st:'g2',b:pnl(t('board'),`<div class="conf big"><div class="xp"><i style="width:${cf}%;background:${cc}"></i></div><b>${Math.round(cf)}%</b></div><p>${t(cf>70?'bd_hi':cf>40?'bd_mid':'bd_lo')}</p>`)+
  pnl(t('objective'),`<div class="kv"><span>${t('objective')}</span><b>${t('obj'+mc.obj)}</b><span>${t('nowPos')}</span><b>${C.L.res.length?t('posN',pos):'–'}</b><span>${t('record')}</span><b>${t('recLine',mc.rec[0],mc.rec[1],mc.rec[2])}</b><span>${t('clubStrength')}</span><b>${Math.round(clubStr(C.w,C.club))}</b></div>`)}};

/* ---------- seleção ---------- */
TABF.nat=C=>{const{w,L}=C,code=pbase(w,'me').nat;
 if(!code)return{b:pnl(t('tab_nat'),`<p>${t('noNat')}</p>${btn(t('editPlayer'),'pcEdit',{chev:true,cls:'w'})}`)};
 const mi=natIdx(code),N=pc.nat,I=L.intl,called=N.called>=0&&N.called===I.cw,nw=I.wins.find((W,wi)=>!I.cdone[wi]),cw=I.cw>=0?I.wins[I.cw]:null;
 const st=called?t('natCalled',fmtD(cw.s,{day:'numeric',month:'short'}),fmtD(cw.e,{day:'numeric',month:'short'})):I.cdone.some(Boolean)?t('natNot'):t('natWait');
 const avg=N.caps?(N.rs/N.caps).toFixed(1):'–';
 const left=pnl(t('tab_nat'),`<div class="pcard"><span class="crx" style="width:64px;height:64px">${chip(TEAMS[mi])}</span><div class="pinfo wrap"><b>${tn(mi)}</b><small class="${called?'up':''}">${st}</small><small>${nw?t('nextCall',fmtD(nw.call,{day:'numeric',month:'long'})):t('noMoreCalls')}</small></div><div class="ovr"><b>${called&&N.num!=null?N.num:'–'}</b><small>${t('shirtS')}</small></div></div>
  <div class="stats">${[['sGames',N.caps],['sGoals',N.g],['sAssists',N.a],['sRating',avg]].map(([k,x])=>`<div><b>${x}</b><small>${t(k)}</small></div>`).join('')}</div>
  <p class="note xs-hide">${t('natRule')}</p>${called?btn(t('changeNum'),'natNumPick',{chev:true,cls:'w',sub:t('natNumSub')}):''}`,{cls:'grow'});
 const sq=I.sq[code]||[],nums=I.num[code]||{},rows=sq.slice().sort((a,b)=>(nums[a]||99)-(nums[b]||99)).map(id=>{const b=pbase(w,id),d=w.pl[id];return lrow([nums[id]||'',esc(b.n),posS(b.pos),`<b>${Math.floor(d.o)}</b>`,d.c>=0?chip(TEAMS[d.c]):`<small class="note">${t('abroad')}</small>`],{cls:id==='me'?'me':''})});
 const gc='--gc:30px minmax(0,1fr) 36px 32px 60px';
 const right=pnl(sq.length?t('lastCall'):t('natSquad'),sq.length?pgList('nsq',rows,{col:true}).replace('class="pgb"',`class="pgb" style="${gc}"`):`<p class="note">${t('noCallYet')}</p>`,{cls:'grow',right:pgc('nsq')});
 return{st:'g2',b:left+right}};
function natMatchPanel(C,ev){const code=pbase(C.w,'me').nat,mi=natIdx(code),opp=ev.a===mi?ev.b:ev.a,n=C.L.intl.ev.filter(e=>e.w===ev.w&&(e.a===mi||e.b===mi)),k=n.indexOf(ev)+1;
 return pnl(t('natMatch'),`<div class="vsx fill"><div class="tmx">${crx(mi)}<b>${TEAMS[mi].s}</b></div><div class="mid x">x</div><div class="tmx">${crx(opp)}<b>${TEAMS[opp].s}</b></div></div>
  <div class="tag">${ev.a===mi?t('home'):t('away')} · ${fmtD(ev.d,{weekday:'short',day:'numeric',month:'short'})} · ${t('natShirt')} #${pc.nat.num}</div>
  <div class="row">${btn(t('play'),'natPlay',{cls:'p big',ico:'play',sub:`${t('d'+S.diff)} · ${S.dur} min`,af:true})}${btn(t('simulate'),'natSim',{ico:'sim',cls:'big simb'}).replace('class="btn big simb"','class="btn big simb" style="flex:.8" aria-label="'+t('simulate')+'" title="'+t('simulate')+'"')}</div>`,{right:`<span class="note">${t('fifaDate')} ${k}/${n.length}</span>`})}
function natExtra(L,rt,g,a){const d=L.w.pl.me,old=Math.floor(d.o);d.o=clamp(d.o+growth(d,(rt-6.4)*.12),45,95);
 return`<div class="pcard"><div class="ovr" style="background:${rtColor(rt)};color:#0b1220"><b>${rt.toFixed(1)}</b><small style="color:inherit">${t('sRating')}</small></div><div class="pinfo"><b>${esc(pc.name)}</b><small>${t('ratingLine',rt.toFixed(1),g,a)}</small><small>${t('natCaps')}: ${pc.nat.caps} · ${t('sGoals')}: ${pc.nat.g}</small>${Math.floor(d.o)>old?`<small class="up">${t('ovrUp',Math.floor(d.o))}</small>`:''}</div></div>`}
ACT.natPlay=()=>{const L=pc.lg,w=L.w,ev=myNatEv(L);if(!ev)return;const code=pbase(w,'me').nat,mi=natIdx(code),home=ev.a===mi,opp=home?ev.b:ev.a,oc=TEAMS[opp].s;
 const xi0=natXI(L,code,'me'),xi1=natXI(L,oc);RER=null;
 playMatch(mi,opp,{form0:NAT_FORM,form1:NAT_FORM,lu0:natCards(L,code,xi0),lu1:natCards(L,oc,xi1),proId:'me',pre:preFor(w,xi0,xi1,t('natMatch'),null,L.season)},r=>{
  const rt={};for(const[pid,tm,st]of r.pst)rt[pid]=rateFromStats(w,pid,st,tm===0?r.ga:r.gb,tm===0?r.gb:r.ga);if(r.prt)rt.me=r.prt.v;
  const evs=r.goals.map(g=>({t:(g.t===0)===home?0:1,p:g.pid,as:g.apid,m:g.m}));
  ev.res=home?{ga:r.ga,gb:r.gb,ev:evs}:{ga:r.gb,gb:r.ga,ev:evs};natForm(L,ev,home?[xi0,xi1]:[xi1,xi0],rt);
  addNews(L,'nRes',TEAMS[ev.a].s,ev.res.ga,ev.res.gb,TEAMS[ev.b].s);
  const ex=natExtra(L,rt.me!=null?rt.me:6.3,r.goals.filter(x=>x.pid==='me').length,r.goals.filter(x=>x.apid==='me').length)+(r.prt?rtSummary(r.prt.log):'');persist();resultScreen(r,null,()=>openHub('pc','home'),false,ex)});M.back=()=>openHub('pc')};
ACT.natSim=()=>{const L=pc.lg,ev=myNatEv(L);if(!ev)return;simNat(L,ev);addNews(L,'nRes',TEAMS[ev.a].s,ev.res.ga,ev.res.gb,TEAMS[ev.b].s);
 const v=natView(L,ev),rt=ev.res.rt&&ev.res.rt.me!=null?ev.res.rt.me:6.3,ex=natExtra(L,rt,ev.res.ev.filter(e=>e.p==='me').length,ev.res.ev.filter(e=>e.as==='me').length);persist();resultScreen(v,null,()=>openHub('pc','home'),true,ex)};
ACT.natNumPick=()=>{RER=ACT.natNumPick;const L=pc.lg,w=L.w,code=pbase(w,'me').nat,nums=L.intl.num[code]||{},tk={};for(const id in nums)if(id!=='me')tk[nums[id]]=id;const cur=nums.me,cells=[];
 for(let n=1;n<=26;n++){const who=tk[n],ok=natNumOk(n,w.pl.me),cls=n===cur?'cur':who!=null?'tk':!ok.ok?'lk':'ok',wid=who!=null?(who==='me'?'me':+who):null;
  cells.push(`<button class="pi nb ${cls} ${STAR_NUMS.includes(n)?'star':''}" ${cls==='ok'?`data-act="natNumSet" data-v="${n}"`:'disabled'} title="${wid!=null?esc(pname(w,wid)):ok.why||''}"><b>${n}</b><small>${wid!=null?esc(pname(w,wid).split(' ').slice(-1)[0]):cls==='lk'?'🔒':cls==='cur'?'✓':''}</small></button>`)}
 scr(layout({title:t('natShirt')+' · '+tn(natIdx(code)),back:'natNumBack',stage:'g12',body:pnl(t('shirtNow',cur),`<div class="lgd" style="flex-direction:column;gap:6px"><span style="--c:#ffd23f">${t('numFree')}</span><span style="--c:#55606e">${t('numTaken')}</span><span style="--c:#8a3b3b">${t('numLocked')}</span></div><p class="note">${t('natStarReq')}</p><p class="note">${t('natMidReq')}</p>`)+
  pnl(null,pgList('nnum',cells).replace('class="pgb"','class="pgb numg"'),{cls:'grow',right:pgc('nnum')})}),{cls:'sub'})};
ACT.natNumBack=()=>openHub('pc','nat');
ACT.natNumSet=v=>{const L=pc.lg,w=L.w,code=pbase(w,'me').nat;pc.nat.pick=+v;const sq=(L.intl.sq[code]||[]).map(id=>({id,s:natScore(w,id,L),l:POS_LINE[pbase(w,id).pos]}));L.intl.num[code]=natNums(w,sq,+v);pc.nat.num=L.intl.num[code].me;persist();toast(t('numChanged',pc.nat.num));RER=null;openHub('pc','nat')};

/* ---------- mercado ---------- */
TABF.market=C=>{const{L,w}=C,mk=w.mk||mkInit(w,L.season),x=curDate(L),W=winAt(L.season,x),nx=winNext(L.season,x),f={day:'numeric',month:'long'};
 if(!HB.mk||(HB.mk==='clubs'&&C.k!=='mc'))HB.mk=C.k==='mc'?'clubs':'done';
 const st=W?t('winOpen',fmtD(W.e,f)):nx?t('winClosed',fmtD(nx.s,f)):'';
 const pend=mk.deals.filter(d=>!d.done).slice().sort((a,b)=>a.eff<b.eff?-1:1);if(C.k==='pc'&&pc.move)pend.unshift({id:'me',from:pc.move.from,to:pc.move.c,fee:pc.move.fee,eff:pc.move.eff});
 const row=(d,date)=>lrow([fmtD(date,{day:'2-digit',month:'2-digit'}),esc(pname(w,d.id)),`${chip(TEAMS[d.from])}<span class="note">›</span>${chip(TEAMS[d.to])}`,d.loan?`<small class="note">${t('bidLoan')}</small>`:money(d.fee)],{cls:d.id==='me'||d.to===C.club||d.from===C.club?'me':''});
 const items=HB.mk==='done'?mk.log.map(e=>row(e,e.d)):pend.map(d=>row(d,d.eff));
 const gc='--gc:44px minmax(0,1fr) 62px 66px';
 const seg=`<div class="seg mkseg">${C.k==='mc'?`<button class="${HB.mk==='clubs'?'sel':''}" data-act="mkTab" data-v="clubs">${t('mkClubs')}</button>`:''}<button class="${HB.mk==='done'?'sel':''}" data-act="mkTab" data-v="done">${t('mkDone')} (${mk.log.length})</button><button class="${HB.mk==='pend'?'sel':''}" data-act="mkTab" data-v="pend">${t('mkPend')} (${pend.length})</button></div>`;
 const head=`<div class="row"><div class="mkst"><b class="${W?'val':''}" style="font:800 18px/1 'Barlow Condensed',sans-serif;text-transform:uppercase">${W?t('winIsOpen'):t('winIsClosed')}</b><span class="note">${C.k==='mc'?`${t('budget')}: <b class="val">${money(Math.max(0,mk.bud[C.club]||0))}</b> · `:''}${st}</span></div>${seg}${HB.mk==='clubs'?'':pgc('mk')}</div>`;
 if(HB.mk==='clubs'){const cl=CLUBS.map(c=>`<button class="pi ${c===C.club?'sel':''}" data-act="mkClub" data-v="${c}">${chip(TEAMS[c])}<span>${TEAMS[c].s}</span></button>`);
  return{b:pnl(null,head+`<p class="note xs-hide">${t('pickClubMk')}</p>`+pgList('mkc',cl).replace('class="pgb"','class="pgb cgrid"'),{cls:'grow'})}}
 return{b:pnl(null,head+`
  ${items.length?pgList('mk',items,{col:true,c2:true,cls:'c2s',head:lhead([t('date'),t('player'),t('mkMove'),t('fee')],true)}).replace('class="pgb"',`class="pgb" style="${gc}"`).replace('class="lhh"',`class="lhh" style="${gc}"`):`<p class="note">${HB.mk==='done'?t('mkNone'):t('mkNoPend')}</p><p class="note">${t('mkNote')}</p>`}`,{cls:'grow'})}};
ACT.mkTab=v=>{HB.mk=v;PGS.mk=0;renderHub(true);paginate()};

/* ---------- técnico: abrir um clube, ver o elenco e fazer propostas ---------- */
const CV={c:null,id:null,fee:null,msg:null,ok:null};
ACT.mkClub=v=>{if(!mc)return;CV.c=+v;CV.id=null;CV.fee=null;CV.msg=null;PGS.cv=0;clubScreen()};
ACT.mkcSpin=v=>{CV.c=cyc(CLUBS,CV.c,+v);CV.id=null;CV.fee=null;CV.msg=null;PGS.cv=0;clubScreen()};
ACT.mkPick=v=>{CV.id=v==='me'?'me':+v;CV.fee=null;CV.msg=null;clubScreen(true)};
ACT.mkBack=()=>openHub('mc','market');
function clubScreen(keep){RER=()=>clubScreen(true);const L=mc.lg,w=L.w,mk=w.mk,me=L.team,c=CV.c,T=TEAMS[c],mine=c===me,x=curDate(L),W=winAt(L.season,x);
 const ids=clubIds(w,c).sort((a,b)=>POS_LINE[pbase(w,a).pos]-POS_LINE[pbase(w,b).pos]||w.pl[b].o-w.pl[a].o);if(CV.id==null||!ids.includes(CV.id))CV.id=ids[0];
 const xi=new Set(mine?pickXI(w,c,mc.form,{manual:mc.xi}):pickXI(w,c,clubForm(c))),pend=new Map(mk.deals.filter(d=>!d.done).map(d=>[d.id,d]));
 const rows=ids.map(id=>{const b=pbase(w,id),d=w.pl[id],p=pend.get(id);return lrow([`${xi.has(id)?'<i class="st">★</i>':''}${d.n}`,`${esc(b.n)}${d.ln?` <small class="note">⇄</small>`:''}${p?` <small class="val">›${TEAMS[p.to].s}</small>`:''}`,posS(b.pos),d.a,`<b>${Math.floor(d.o)}</b>`,money(pvalue(w,id))],{cls:id===CV.id?'me':'',act:'mkPick',v:id})});
 const gc='--gc:38px minmax(0,1fr) 36px 30px 32px 64px';
 const left=pnl(null,`<div class="row cvh">${spin('',`${chip(T)}${tn(c)}`,'mkcSpin',{cls:'sm'})}${pgc('cv')}</div>`+pgList('cv',rows,{head:lhead(['#',t('player'),t('pos'),t('ageS'),'OVR',t('value')])}).replace('class="pgb"',`class="pgb" style="${gc}"`).replace('class="lhh"',`class="lhh" style="${gc}"`),{cls:'grow'});
 const id=CV.id,b=pbase(w,id),d=w.pl[id],v=pvalue(w,id),step=Math.max(5e5,Math.round(v*.05/5e5)*5e5);if(CV.fee==null)CV.fee=Math.max(5e5,Math.round(v/5e5)*5e5);
 const bud=Math.max(0,mk.bud[me]||0),p=pend.get(id);
 const card=`<div class="pcard"><div class="ovr"><b>${Math.floor(d.o)}</b><small>OVR</small></div><div class="pinfo"><b>${esc(b.n)} <span>#${d.n}</span></b><small>${posS(b.pos)} · ${t('age',d.a)}${b.nat?' · '+natLbl(b.nat).replace('width:24px;height:24px','width:16px;height:16px'):''}</small><small>${t('value')}: <b class="val">${money(v)}</b>${d.ln?` · ${t('onLoan')}`:''}</small></div></div>`;
 let act='';
 if(p)act=`<p class="note">${p.to===me?t('pendingIn',fmtD(p.eff,{day:'numeric',month:'short'})):t('pendingOut',fmtD(p.eff,{day:'numeric',month:'short'}))} · ${tn(p.to)}</p>`;
 else if(mine)act=btn(t('sellPl'),'mkSell',{cls:'red w',sub:t('sellSub'),chev:true});
 else act=`${spin(t('offerAmt'),money(CV.fee),'mkFee',{cls:'sm'})}<div class="bidr">${btn(t('bidBuy'),'mkBuy',{cls:'p bidb',sub:money(CV.fee)})}${btn(t('bidLoan'),'mkLoan',{cls:'ghost bidb',sub:money(loanFee(w,id))})}</div>`;
 const msg=CV.msg?`<div class="bidm ${CV.ok?'ok':'no'}">${CV.msg}</div>`:`<p class="note xs-hide">${W?t('winOpen',fmtD(W.e,{day:'numeric',month:'long'})):t('mkNote')}</p>`;
 const right=pnl(null,`<div class="cvb"><span>${t('budget')}: <b class="val">${money(bud)}</b></span><span title="${t('mySquadN',clubIds(w,me).length)}">${ico('squad','cvi')} ${clubIds(w,me).length}/34</span></div>${card}${msg}<div class="mt-auto col">${act}</div>`,{cls:'grow'});
 scr(layout({title:t('mkClubs'),back:'mkBack',stage:'g21',body:left+right}),{cls:'sub',keep:!!keep});CV.step=step}
ACT.mkFee=v=>{const w=mc.lg.w,s=CV.step||5e5;CV.fee=Math.max(5e5,CV.fee+(+v)*s);CV.msg=null;clubScreen(true)};
function bidMsg(r,L,id){return t(r.why,...(r.a||[]))}
ACT.mkBuy=()=>{const L=mc.lg,w=L.w,id=CV.id,from=w.pl[id].c,r=bidEval(L,id,L.team,CV.fee,false),nm=esc(pname(w,id));
 if(!r.ok){CV.ok=false;CV.msg=bidMsg(r);if(r.ask)CV.fee=r.ask;clubScreen(true);return}
 const res=myDeal(L,id,from,L.team,r.fee,false);CV.ok=true;CV.msg=res.now?t('bidOk',TEAMS[from].s,nm,money(r.fee)):t('bidOkLater',TEAMS[from].s,nm,fmtD(res.eff,{day:'numeric',month:'long'}));
 if(res.now){mc.xi=null;CV.c=L.team;CV.id=id}persist();clubScreen(true)};
ACT.mkLoan=()=>{const L=mc.lg,w=L.w,id=CV.id,from=w.pl[id].c,r=bidEval(L,id,L.team,0,true),nm=esc(pname(w,id));
 if(!r.ok){CV.ok=false;CV.msg=bidMsg(r);clubScreen(true);return}
 const res=myDeal(L,id,from,L.team,r.fee,true);CV.ok=true;CV.msg=res.now?t('loanOk',nm):t('loanOkLater',nm,fmtD(res.eff,{day:'numeric',month:'long'}));
 if(res.now){mc.xi=null;CV.c=L.team;CV.id=id}persist();clubScreen(true)};
ACT.mkSell=()=>{const L=mc.lg,w=L.w,id=CV.id,nm=esc(pname(w,id)),x=curDate(L);
 let o=CV.so&&CV.so.id===id&&CV.so.d===x?CV.so:null;if(!o){const r=sellOffer(L,id);if(!r.ok){CV.ok=false;CV.msg=t(r.why);clubScreen(true);return}o=CV.so={id,d:x,to:r.to,fee:r.fee}}
 confirmBox(t('sellQ',tn(o.to),money(o.fee),nm),()=>{const res=myDeal(L,id,L.team,o.to,o.fee,false);CV.so=null;CV.ok=true;CV.msg=res.now?t('sold',nm,tn(o.to),money(o.fee)):t('soldLater',nm,tn(o.to),fmtD(res.eff,{day:'numeric',month:'long'}));
  if(res.now){mc.xi=null;CV.id=null}persist();clubScreen()})};

/* ---------- painéis ---------- */
function nextMatchPanel(C){const{L,club}=C,fx=fixtureOf(L,club);if(!fx)return pnl(null,'');const opp=fx[0]===club?fx[1]:fx[0];
 return pnl(t('nextMatch'),`<div class="vsx fill"><div class="tmx">${crx(club)}<b>${TEAMS[club].s}</b></div><div class="mid x">x</div><div class="tmx">${crx(opp)}<b>${TEAMS[opp].s}</b></div></div>
  <div class="tag">${fx[0]===club?t('home'):t('away')} · ${fmtD(curDate(L),{weekday:'short',day:'numeric',month:'short'})} · ${t('strength')} ${Math.round(clubStr(C.w,club))}×${Math.round(clubStr(C.w,opp))}</div>
  ${C.k==='pc'&&ccStat()==='out'?`<div class="tag dn">${t('ccOutMsg')}</div>${btn(t('simRound'),'hsim',{cls:'p big w',ico:'sim',sub:t('ccOutSub'),af:true})}`:
  `<div class="row">${btn(t('play'),'hplay',{cls:'p big',ico:'play',sub:C.k==='pc'&&ccStat()==='sub'?t('ccSubSub'):`${t('d'+S.diff)} · ${S.dur} min`,af:true})}${btn(t('simulate'),'hsim',{ico:'sim',cls:'big simb'}).replace('class="btn big simb"','class="btn big simb" style="flex:.8" aria-label="'+t('simulate')+'" title="'+t('simulate')+'"')}</div>`}`,{right:`<span class="note">${t('roundOf',L.round+1,L.rounds.length)}</span>`})}
function proLook(w){const d=w.pl.me;return plook(w,'me')}
function proMini(w){const d=w.pl.me,b=d.b;return`<div class="pcard"><div class="ovr"><b>${Math.floor(d.o)}</b><small>OVR</small></div><div class="pinfo"><b>${esc(pc.name)}</b><small>${posS(b.pos)} · ${t('age',d.a)}</small><small>${t('value')}: <b class="val">${money(pvalue(w,'me'))}</b></small><div class="xp"><i style="width:${(d.o%1)*100}%"></i></div></div></div>`}
function proCard(w){const d=w.pl.me,b=d.b,v=pvalue(w,'me');
 return`<div class="pcard"><div class="ovr"><b>${Math.floor(d.o)}</b><small>OVR</small></div><div class="pinfo"><b>${esc(pc.name)} <span>#${d.n}</span></b>
  <small>${posS(b.pos)} · ${t('age',d.a)} · ${chip(TEAMS[d.c])}${tn(d.c)}</small><small>${t('value')}: <b class="val">${money(v)}</b> · ${t('formS')}: ${d.l.length?(d.l.reduce((x,y)=>x+y,0)/d.l.length).toFixed(1):'–'}</small>
  <div class="xp"><i style="width:${(d.o%1)*100}%"></i></div></div>${bustSVG(proLook(w),kitOf(d.c),86,d.n)}</div>`}
function statsRow(s){const avg=s[0]?(s[5]/s[0]).toFixed(2):'–';return`<div class="stats mt-auto">${[['sGames',s[0]],['sGoals',s[1]],['sAssists',s[2]],['sRating',avg]].map(([k,x])=>`<div><b>${x}</b><small>${t(k)}</small></div>`).join('')}</div>`}
function boardMini(){const cf=mc.conf,cc=cf>60?'#3ecf6e':cf>30?'#ffd23f':'#e04848';return`<div class="conf"><div class="xp"><i style="width:${cf}%;background:${cc}"></i></div><b>${Math.round(cf)}%</b></div><p class="note">${t('objective')}: ${t('obj'+mc.obj)}</p>`}
function tableList(L,me,mode){const tb=table(L),n=tb.length;
 if(mode==='mini'){const pos=tb.findIndex(r=>r.i===me);const pick=tb.map((r,k)=>({r,k})).filter(({k})=>k<3||Math.abs(k-pos)<=1);
  return`<div class="pgb" style="--gc:22px minmax(0,1fr) 30px 26px;flex:none">${pick.map(({r,k})=>lrow([k+1,`${chip(TEAMS[r.i])}${TEAMS[r.i].s}`,`<b>${r.p}</b>`,r.j],{cls:r.i===me?'me':''})).join('')}</div>`}
 const gc='--gc:24px minmax(0,1fr) 32px 26px 24px 24px 24px 32px';
 const items=tb.map((r,k)=>lrow([k+1,`${chip(TEAMS[r.i])}${tn(r.i)}`,`<b>${r.p}</b>`,r.j,r.v,r.e,r.d,r.gp-r.gc],{cls:`${r.i===me?'me':''} ${k<4?'z1':k>=n-3?'z3':''}`,act:HB.k==='mc'?'mkClub':null,v:r.i}));
 return pgList('tbl',items,{col:true,c2:true,cls:'c2s',head:lhead(['#',t('thTeam'),t('thPts'),t('thP'),t('thW'),t('thD'),t('thL'),t('thGD')],true)}).replace('class="pgb"',`class="pgb tbg" style="${gc}"`).replace('class="lhh"',`class="lhh tbg" style="${gc}"`)}
function mt(r,me){const w=r.ga!==r.gb||r.pa!==null?winnerOf(r):-1,pen=r.pa!==null;
 return`<div class="mt"><div class="${r.a===me?'me':''} ${w===r.a?'w':''}"><span>${TEAMS[r.a].s}</span><span>${r.ga}${pen?' ('+r.pa+')':''}</span></div><div class="${r.b===me?'me':''} ${w===r.b?'w':''}"><span>${TEAMS[r.b].s}</span><span>${r.gb}${pen?' ('+r.pb+')':''}</span></div></div>`}

/* ---------- jogar / simular ---------- */
const STYLE_MOD={def:-.4,bal:0,att:.6,hp:.4};
function xiFor(k,w,club){if(k==='pc'&&w.pl.me&&w.pl.me.c===club&&ccStat()!=='xi')return pickXI(w,club,clubForm(club),{ids:clubIds(w,club).filter(id=>id!=='me')});return k==='pc'?pickXI(w,club,clubForm(club),{force:'me'}):k==='mc'?pickXI(w,club,mc.form,{manual:mc.xi}):pickXI(w,club,clubForm(club))}
function roundCtx(C){return{club:C.club,xi:c=>xiFor(C.k,C.w,c),mod:C.k==='mc'?STYLE_MOD[mc.style]+(mc.form==='4-3-3'?.2:0):0}}
function rateFromStats(w,pid,st,gf,ga){const d=w.pl[pid];if(!d)return 6;const ln=POS_LINE[pbase(w,pid).pos];
 const r=6.2+Math.sign(gf-ga)*.45+st.g*1.05+st.a*.65+st.pc*.035+st.tk*.15+st.sot*.08+st.sv*.22-Math.max(0,st.pa-st.pc)*.06+(ln<=1?(ga===0?.6:-.2*Math.max(0,ga-1)):0)+(d.o-78)*.012;
 return Math.round(clamp(r,3,10)*10)/10}
function dispGoals(w,res,club){const home=res.a===club;return(res.ev||[]).map(e=>({t:(e.t===0)===home?0:1,m:e.m,nm:e.p!=null?pname(w,e.p):'',anm:e.as!=null?pname(w,e.as):''}))}
function clubView(w,res,club){const home=res.a===club;return{a:club,b:home?res.b:res.a,ga:home?res.ga:res.gb,gb:home?res.gb:res.ga,pa:res.pa==null?null:home?res.pa:res.pb,pb:res.pb==null?null:home?res.pb:res.pa,goals:dispGoals(w,res,club),motm:res.motm!=null?pname(w,res.motm)+' · '+res.rt[res.motm].toFixed(1):null}}
ACT.hplay=()=>{const C=hctx(),{k,L,club,w}=C,fx=fixtureOf(L,club);if(!fx)return;const home=fx[0]===club,opp=home?fx[1]:fx[0];
 const cs=k==='pc'?ccStat():null;if(cs==='out')return;
 const f0=k==='mc'?mc.form:clubForm(club),f1=clubForm(opp),xi0=xiFor(k,w,club),xi1=pickXI(w,opp,f1);RER=null;
 // reserva: o jogo é simulado até a substituição (60'–70') e você entra no lugar de quem joga na sua posição
 const lu0=xi0.map(id=>pcard(w,id));let xs0=xi0,start=null;if(cs==='sub'){const em=60+((rnd()*11)|0),si=subSlot(w,xi0,f0);lu0[si]=pcard(w,'me');xs0=[...xi0,'me'];start=preGoals(w,home,xi0,xi1,em)}
 const lgl=LEAGUES[L.lg||'pl'].n+' · '+t('roundOf',L.round+1,L.rounds.length),pre=preFor(w,xs0.filter(x=>lu0.some(c=>c.id===x)),xi1,lgl,[posTxt(L,club),posTxt(L,opp)],L.season);
 playMatch(club,opp,{form0:f0,form1:f1,style0:k==='mc'?mc.style:'bal',lu0,lu1:xi1.map(id=>pcard(w,id)),proId:k==='pc'?'me':null,start,pre},r=>{
  const rt={};for(const[pid,tm,st]of r.pst)rt[pid]=rateFromStats(w,pid,st,tm===0?r.ga:r.gb,tm===0?r.gb:r.ga);if(r.prt)rt.me=r.prt.v;
  const ev=r.goals.map(g=>({t:(g.t===0)===home?0:1,p:g.pid,as:g.apid,m:g.m}));
  const rr=home?{a:club,b:opp,ga:r.ga,gb:r.gb,pa:null,pb:null,ev}:{a:opp,b:club,ga:r.gb,gb:r.ga,pa:null,pb:null,ev};
  rr.cards=(r.cards||[]).map(c=>({t:(c.t===0)===home?0:1,p:c.pid,c:c.c,m:c.m}));applyResult(w,rr,home?[xs0,xi1]:[xi1,xs0],rt);advanceRound(L,rr,roundCtx(C));rr.prt=r.prt;rr.ccSt=cs;rr.subIn=r.subIn;
  const ex=afterMatch(C,rr,true);r.motm=rr.motm!=null?pname(w,rr.motm)+' · '+rr.rt[rr.motm].toFixed(1):null;
  persist();resultScreen(r,null,()=>openHub(k,'home'),false,ex)});M.back=()=>openHub(k)};
ACT.hsim=()=>{const C=hctx();const res=simUserRound(C);if(!res)return;const ex=afterMatch(C,res,false);persist();resultScreen(clubView(C.w,res,C.club),null,()=>openHub(C.k,'home'),true,ex)};
function simUserRound(C){const{L,club}=C;if(L.done)return null;const out=advanceRound(L,null,roundCtx(C));return out.find(x=>x.a===club||x.b===club)}

function advanceTo(iso){const out=[];let C=hctx();
 while(!C.L.done&&C.L.dates[C.L.round]<iso&&!(C.k==='mc'&&mc.fired)){if(C.L.cl){clTick(C.L,C.L.dates[C.L.round]);if(C.L._natOut){out.push(...C.L._natOut);C.L._natOut=null}if(clDrawDue(C.L,C.L.dates[C.L.round])||myClEv(C.L)&&myClEv(C.L).e.d<C.L.dates[C.L.round]&&false)break}const d=C.L.dates[C.L.round],res=simUserRound(C);if(C.L._natOut){out.push(...C.L._natOut);C.L._natOut=null}afterMatch(C,res,false);const v=clubView(C.w,res,C.club);v.d=d;out.push(v);C=hctx()}
 persist();return out}
function simSummary(out){if(!out.length){renderHub();return}RER=null;
 const W_=out.filter(r=>r.ga>r.gb).length,D_=out.filter(r=>r.ga===r.gb).length,L_=out.length-W_-D_;
 const rows=out.map(r=>{const cl=r.ga>r.gb?'W':r.ga<r.gb?'L':'D';return lrow([r.d?fmtD(r.d):'',`<i class="fm1 f${cl}">${t('fm'+cl)}</i>`,`${chip(TEAMS[r.b])}${tn(r.b)}${r.nat?` <small class="note">${TEAMS[r.a].s}</small>`:''}`,`<b>${r.ga}–${r.gb}</b>`])});
 scr(layout({title:t('simDone',out.length),back:'hback',body:pnl(`${t('recLine',W_,D_,L_)}`,pgList('sim',rows,{col:true,c2:true,cls:'c2s'}).replace('class="pgb"','class="pgb" style="--gc:78px 30px minmax(0,1fr) 46px"'),{cls:'fill',right:pgc('sim')}),foot:btn(t('continue'),'hback',{cls:'p big',chev:true,af:true})}),{cls:'sub'})}
ACT.hback=()=>{const C=hctx();if(C.L.done||(C.k==='mc'&&mc.fired))HB.tab='home';renderHub()};
// pós-jogo: notícias, carreira do jogador, diretoria, janela de transferências e títulos
function afterMatch(C,res,played){const{k,L,club,w}=C,home=res.a===club,gf=home?res.ga:res.gb,ga=home?res.gb:res.ga,opp=home?res.b:res.a;let ex='';
 addNews(L,'nRes',TEAMS[res.a].s,res.ga,res.gb,TEAMS[res.b].s);
 if(res.motm!=null&&w.pl[res.motm]&&w.pl[res.motm].c===club)addNews(L,'nMotm',pname(w,res.motm));
 if(k==='pc'){const cs=res.ccSt||ccStat(),d=w.pl.me,old=Math.floor(d.o);if(!played&&cs==='sub')simSubApp(w,res,home);
  const on=!!(res.rt&&res.rt.me!=null),rt=on?res.rt.me:null,g=(res.ev||[]).filter(e=>e.p==='me').length,a=(res.ev||[]).filter(e=>e.as==='me').length;
  if(on){d.o=clamp(d.o+growth(d,(rt-6.4)*(cs==='sub'?.14:.22)+(d.a<=23?.08:0)),45,95);pc.car.ap++;pc.car.g+=g;pc.car.a+=a;pc.last={rt,g,a}}else d.o=clamp(d.o+(d.a<=23?.05:.01),45,95);
  if(on&&(g>=3||rt>=9)){pc.heroics=(pc.heroics||0)+1;addNews(L,'nHero',esc(pc.name),g>=3?t('hatTrick'):rt.toFixed(1))}
  const cc=ccAfter(w,cs,rt);
  if([12,20,33].includes(L.round)&&!pc.offers&&!pc.move){const avg=d.l.length?d.l.reduce((x,y)=>x+y,0)/d.l.length:6;if(avg>=7&&rnd()<.75)makeOffers(w,avg)}
  const sub=res.subIn?`<small>${t('subInLine',res.subIn)}</small>`:'';
  ex=on?`<div class="pcard"><div class="ovr" style="background:${rtColor(rt)};color:#0b1220"><b>${rt.toFixed(1)}</b><small style="color:inherit">${t('sRating')}</small></div><div class="pinfo"><b>${esc(pc.name)}</b><small>${t('ratingLine',rt.toFixed(1),g,a)}</small>${sub}${Math.floor(d.o)>old?`<small class="up">${t('ovrUp',Math.floor(d.o))}</small>`:`<small>${t('value')}: ${money(pvalue(w,'me'))}</small>`}</div></div>`
   :`<div class="pcard"><div class="ovr"><b>–</b><small>${t('sRating')}</small></div><div class="pinfo"><b>${esc(pc.name)}</b><small class="dn">${t('notPlayed')}</small><small>${t('ccOutLine')}</small></div></div>`;
  ex+=ccLine(cc)+(res.prt?rtSummary(res.prt.log):'')}
 if(k==='mc'){const win=gf>ga,draw=gf===ga,dr=clubStr(w,club)-clubStr(w,opp);mc.rec[win?0:draw?1:2]++;mc.car[win?0:draw?1:2]++;
  const dc=win?(dr<-2?7:4):draw?(dr<0?1.5:-1):(dr>2?-7:-3.5);mc.conf=clamp(mc.conf+dc,0,100);
  ex=`<div class="conf"><span>${t('board')}</span><div class="xp"><i style="width:${mc.conf}%"></i></div><b>${Math.round(mc.conf)}% (${dc>0?'+':''}${dc})</b></div>`;
  if(mc.conf<=10&&!L.done){mc.fired=true;addNews(L,'nFired',esc(mc.name))}}
 if(L.done){const tb=table(L);if(tb[0].i===club){if(k==='pc')pc.titles=(pc.titles||0)+1;if(k==='mc')mc.titles=(mc.titles||0)+1;addNews(L,'nTitle',tn(club))}}
 return ex}
// evolução por jogo: quanto mais alto o overall, mais devagar ele sobe
const growth=(d,dv)=>dv>0?dv*clamp((93-d.o)/18,.12,1):dv;
// seta de evolução do overall desde o início da temporada
const ovrArrow=d=>{if(d.o0==null)return'';const k=Math.floor(d.o)-Math.floor(d.o0);return k?`<i class="oa ${k>0?'up':'dn'}">${k>0?'▲':'▼'}${Math.abs(k)}</i>`:''};
/* ---------- várias ligas ---------- */
// abas de liga para escolher clube (com logo e nome)
function lgPick(cur,act){return`<div class="seg lgseg lgpick">${LG_KEYS.map(k=>`<button class="${k===cur?'sel':''}" data-act="${act}" data-v="${k}"><img src="logos/${LEAGUES[k].logo}.png" alt=""><span>${LEAGUES[k].n}</span></button>`).join('')}</div>`}
// botões para trocar a liga exibida (classificação e rankings)
function lgSeg(L,sm){const cur=HB.lg&&LEAGUES[HB.lg]?HB.lg:L.lg||'pl';return`<div class="seg lgseg ${sm?'sm':''}">${LG_KEYS.map(k=>`<button class="${k===cur?'sel':''}" data-act="hlg" data-v="${k}" title="${LEAGUES[k].n}"><img src="logos/${LEAGUES[k].logo}.png" alt=""><span>${LEAGUES[k].n}</span></button>`).join('')}</div>`}
ACT.hlg=v=>{HB.lg=v;PGS.tbl=0;PGS.rk=0;renderHub(true)};
function oxHist(L){const o={};for(const k in L.ox||{})o[k]=L.ox[k].hist;return o}
/* ---------- confiança do técnico (carreira de jogador) ---------- */
// abaixo de 30%: fora dos relacionados · de 30% a 75%: reserva (entra após os 60') · acima de 75%: titular
const CC_OUT=30,CC_XI=75;
function ccStat(){const c=pc&&pc.cc!=null?pc.cc:80;return c<CC_OUT?'out':c<CC_XI?'sub':'xi'}
const ccCol=st=>st==='xi'?'#3ecf6e':st==='sub'?'#f2b33a':'#e04848';
function lineAvg(w,club){const ln=POS_LINE[pbase(w,'me').pos],xi=pickXI(w,club,clubForm(club),{ids:clubIds(w,club).filter(id=>id!=='me')}).filter(id=>id!=null&&POS_LINE[pbase(w,id).pos]===ln);return xi.length?xi.reduce((s,id)=>s+w.pl[id].o,0)/xi.length:w.pl.me.o}
// confiança inicial num clube: depende de onde você entra na disputa por posição
function ccInit(w,club){const d=w.pl.me;if(!d)return 60;const ln=POS_LINE[pbase(w,'me').pos],better=clubIds(w,club).filter(id=>id!=='me'&&POS_LINE[pbase(w,id).pos]===ln&&w.pl[id].o>d.o).length,slots=[1,4,4,2][ln];
 if(pickXI(w,club,clubForm(club),{ids:clubIds(w,club)}).includes('me'))return 78+rnd()*6;return better<=slots+1?58+rnd()*6:better<=slots+3?46+rnd()*6:38+rnd()*5}
// depois de cada rodada: a nota manda; quem fica de fora ganha um pouco nos treinos
function ccAfter(w,cs,rt){const d=w.pl.me,gap=d.o-lineAvg(w,d.c),old=pc.cc,o0=ccStat();
 let dv=rt==null?2+rnd()*2.5:cs==='sub'?(rt-6.1)*8:(rt-6.3)*7;dv=clamp(dv,-10,10)+clamp(gap*.08,-1,1);
 pc.cc=clamp(pc.cc+dv,0,100);const o1=ccStat();if(o1!==o0)addNews(pc.lg,o1==='xi'?'nCcXi':o1==='sub'?(o0==='xi'?'nCcSub':'nCcUp'):'nCcOut',esc(pc.name));
 return{old,dv:pc.cc-old,st:o1}}
function ccBar(){const c=pc.cc,st=ccStat(),col=ccCol(st);
 return`<div class="ccb"><div class="cch"><span>${t('coachConf')}</span><b style="color:${col}">${Math.round(c)}% · ${t('cc_'+st)}</b></div><div class="ccx"><i style="width:${c}%;background:${col}"></i><em style="left:30%"></em><em style="left:75%"></em></div></div>`}
const ccLine=cc=>`<div class="conf"><span>${t('coachConf')}</span><div class="xp"><i style="width:${pc.cc}%;background:${ccCol(cc.st)}"></i></div><b>${Math.round(pc.cc)}% (${cc.dv>=0?'+':''}${cc.dv.toFixed(1)})</b></div>`;
// reserva simulado: entra entre 60' e 70' e pode participar dos gols que saírem depois disso
function simSubApp(w,res,home){const d=w.pl.me,em=60+((rnd()*11)|0),side=home?0:1,gf=home?res.ga:res.gb,ga=home?res.gb:res.ga,ln=POS_LINE[pbase(w,'me').pos],pg=[0,.05,.16,.32][ln],pa=[0,.06,.2,.18][ln];let g=0,a=0;
 for(const e of res.ev||[]){if(e.t!==side||e.m<em)continue;
  if(e.p!=='me'&&rnd()<pg){if(w.pl[e.p])w.pl[e.p].s[1]--;if(e.as==='me')e.as=null;e.p='me';g++}
  else if(e.p!=='me'&&e.as!=='me'&&rnd()<pa){if(e.as!=null&&w.pl[e.as])w.pl[e.as].s[2]--;e.as='me';a++}}
 const rt=Math.round(clamp(6.25+Math.sign(gf-ga)*.2+g*.9+a*.5+gauss()*.33+(d.o-75)*.01,4,9.5)*10)/10;
 d.s[0]++;d.s[1]+=g;d.s[2]+=a;d.s[5]+=rt;d.l.push(rt);if(d.l.length>5)d.l.shift();d.f=d.f*.7+rt*.3;res.rt=res.rt||{};res.rt.me=rt;res.subIn=em}
// quem sai para você entrar: o titular da posição mais parecida com a sua (de preferência o mais fraco)
function subSlot(w,xi,form){const F=FORMS[form]||FORMS['4-4-2'],pos=pbase(w,'me').pos;let bi=10,bs=1e9;
 F.forEach((f,i)=>{if(!i||xi[i]==null)return;const s=fitPen(pos,slotPos(f))*10+w.pl[xi[i]].o*.1;if(s<bs){bs=s;bi=i}});return bi}
// placar até a substituição, com a força dos dois times
function preGoals(w,home,xu,xo,em){const ru=xiStr(w,xu),ro=xiStr(w,xo),k=em/90;
 const[g1_,g2_]=home?simGoals(ru,ro,true):simGoals(ro,ru,true).reverse();let gu=0,go=0;for(let i=0;i<g1_;i++)if(rnd()<k)gu++;for(let i=0;i<g2_;i++)if(rnd()<k)go++;const goals=[];
 for(const[tm,n,xi]of[[0,gu,xu],[1,go,xo]])for(let i=0;i<n;i++){const sc=wpick(w,xi,WG),as=rnd()<.78?wpick(w,xi,WA,sc):null;goals.push({t:tm,m:1+((rnd()*(em-1))|0),pid:sc,nm:pname(w,sc),apid:as,anm:as!=null?pname(w,as):''})}
 goals.sort((a,b)=>a.m-b.m);return{min:em,score:[gu,go],goals}}
function makeOffers(w,avg){const mine=clubStr(w,pcClub()),v=pvalue(w,'me');
 const cand=CLUBS.filter(i=>i!==pcClub()&&clubStr(w,i)>mine+(avg>7.4?-1:1)).sort(()=>rnd()-.5).slice(0,avg>7.4?2:1);
 pc.offers=cand.map(c=>({c,fee:Math.round(v*(1.1+rnd()*.4)/1e5)*1e5}));if(pc.offers.length)addNews(pc.lg,'nOffer',pc.offers.map(o=>tn(o.c)).join(', '));else pc.offers=null}
function seasonEndPanel(C){const{k,L,club,w}=C,tb=table(L),pos=tb.findIndex(r=>r.i===club)+1,champ=tb[0].i===club,top=topOf(L,'g',1)[0];
 let sub='';if(k==='pc'){const s=w.pl.me.s;sub=t('seasonSum',s[0],s[1],s[2],s[0]?(s[5]/s[0]).toFixed(1):'–')}else if(k==='mc'){const ok=pos<=mc.obj;sub=`<b class="${ok?'val':''}">${ok?t('objMet'):t('objMissed')}</b>`}
 const nx=k==='mc'?btn(t('nextSeason'),'mcNext',{v:-1,cls:'p big w',sub:seasonLbl(L.season+1),chev:true}):btn(pc&&pc.offers&&pc.offers.length?t('stay',TEAMS[club].s):t('nextSeason'),'hnext',{cls:'p big w',sub:seasonLbl(L.season+1),chev:true});
 return pnl(t('seasonEnd'),`<div class="verdict">${champ?t('champion'):t('posN',pos)}</div><div class="tag">${t('champIs',tn(tb[0].i),tb[0].p)}${top?` · ${t('topScorer')}: ${esc(top.n)} (${top.v})`:''}</div>${sub?`<div class="tag">${sub}</div>`:''}<div class="mt-auto">${nx}</div>`)}
function offersPanel(C){const{k,L,club,w}=C;
 if(k==='pc'){const d=w.pl.me,s=d.s;if(!pc.offers){const avg=s[0]?s[5]/s[0]:6;if(avg>=6.8)makeOffers(w,avg)}
  const o=pc.offers||[];return pnl(t('tab_offers'),o.length?`<div class="col">${o.map((x,i)=>btn(tn(x.c),'pcOffer',{v:i,pre:chip(TEAMS[x.c]),sub:money(x.fee)+' · '+t('accept'),chev:true,cls:'wrapb'})).join('')}</div><p class="note mt-auto xs-hide">${t('offersSummer')}</p>`:`<p class="note">${t('noOffers')}</p>`,{cls:'grow'})}
 if(k==='mc'){const tb=table(L),pos=tb.findIndex(r=>r.i===club)+1;if(!mc.offers){mc.offers=pos<=mc.obj-3?CLUBS.filter(i=>i!==club&&clubStr(w,i)>clubStr(w,club)).sort(()=>rnd()-.5).slice(0,2):[];persist()}
  return pnl(t('jobOffers'),mc.offers.length?`<div class="col">${mc.offers.map(i=>btn(tn(i),'mcNext',{v:i,pre:chip(TEAMS[i]),sub:t('obj'+objFor(w,i)),chev:true,cls:'wrapb'})).join('')}</div>`:`<p class="note">${t('noJobOffers')}</p>`,{cls:'grow'})}
 return pnl(t('form'),tableList(L,club,'mini'),{cls:'grow'})}
ACT.hnext=()=>{const C=hctx();
 if(C.k==='liga'){const w=camp.w,ns=camp.season+1;clFinish(camp);rolloverWorld(w);const tr=summerMarket(camp,ns);camp=newLeague(camp.team,ns,camp.hist,w,oxHist(camp));summerNews(camp,tr);persist();openHub('liga','home');return}
 if(C.k==='pc')pcNextSeason()};
function pcNextSeason(){const L=pc.lg,w=L.w,d=w.pl.me,s=d.s,tb=table(L);clFinish(L);
 pc.hist.push({s:L.season,club:d.c,pos:tb.findIndex(r=>r.i===d.c)+1,gp:s[0],g:s[1],a:s[2],avg:s[0]?(s[5]/s[0]).toFixed(1):'–'});
 if(pc.move)pcMoveNow(L);rolloverWorld(w);if(d.a<=23)d.o=clamp(d.o+1+rnd(),45,95);else if(d.a>=31)d.o=clamp(d.o-1-rnd()*1.5,45,95);
 const ns=L.season+1;w.mk.lock=[];const tr=summerMarket(L,ns);pc.offers=null;pc.lg=newLeague(d.c,ns,L.hist,w,oxHist(L));w.mk.lock=[];pc.cc=clamp(pc.cc*.5+ccInit(w,d.c)*.5+4,0,100);summerNews(pc.lg,tr);persist();openHub('pc','home')}
function summerNews(L,tr){if(!tr||!tr.length)return;const big=tr.slice().sort((a,b)=>b.fee-a.fee).slice(0,3);addNews(L,'nSummer',tr.length,big.map(x=>`${pname(L.w,x.id)} (${TEAMS[x.to].s})`).join(', '))}

/* ---------- carreira de jogador: entrada ---------- */
function pcEntry(){RER=null;const items=[];
 if(pc){const d=pc.lg.w.pl.me;items.push({act:'pcHub',c:'#ffd23f',art:`<span class="ic xl">${figureSVG(plook(pc.lg.w,'me'),kitOf(d.c),{crop:true,num:d.n})}</span>`,b:t('continue'),s:`${esc(pc.name)} · ${tn(d.c)} · OVR ${Math.floor(d.o)}`})}
 items.push({act:'pcCreate',c:'#2ec4b6',art:`<span class="ic xl">${ICON.boot}</span>`,b:t('createPlayer'),s:t('createSub')});
 items.push({act:'pcReal',c:'#a78bfa',art:`<span class="ic xl lgs"><img src="logos/premier-league-white.png" alt=""><img src="logos/laliga-white.png" alt=""></span>`,b:t('realPlayer'),s:t('realSub')});
 scr(layout({title:t('cPlayer'),back:'career',body:bigTiles(items)}),{cls:'sub'})}
ACT.pcEntry=()=>pcEntry();
const overwrite=f=>pc?confirmBox(t('overwriteQ',esc(pc.name)),f):f();
ACT.pcCreate=()=>overwrite(()=>{Object.assign(PCF,PCF0());PCF.mode='new';PCF.step='edit';PCF.tab='prof';pcEditor()});
ACT.pcReal=()=>overwrite(()=>{RP.club=RP.club!=null?RP.club:PL[0];RP.id=null;pcRealScreen()});

/* ---------- criação e edição do jogador ---------- */
const PRO_POS=['ST','LW','RW','AM','CM','DM','CB','LB','RB'];
const PCF0=()=>({name:'',dd:15,mm:4,yy:2008,pos:'ST',nat:'BRA',sk:2,hc:0,hs:0,bd:0,ey:0,sl:0,so:0,tu:0,bc:0,cel:1,club:PL[18]});
const natLbl=c=>{const T=TEAMS[natIdx(c)];return T&&T.logo?`${chip(T)}${tn(natIdx(c))}`:`<span class="cr flg" style="width:24px;height:24px">${FLAGS[NAT_FLAG[c]]||''}</span>${tn(natIdx(c))}`};
const PCF=PCF0();
const BOOT_N=['bt0','bt1','bt2','bt3','bt4','bt5','bt6'];
function ageAt(dd,mm,yy,iso){const d=pDate(iso);let a=d.getFullYear()-yy;if(d.getMonth()<mm||(d.getMonth()===mm&&d.getDate()<dd))a--;return a}
function pcLook(){return{sk:PCF.sk,hc:PCF.hc,hs:PCF.hs,bd:PCF.bd,ey:PCF.ey|0,sl:PCF.sl,so:PCF.so,tu:PCF.tu,bc:PCF.bc,cel:PCF.cel}}
function startOvr(age){return clamp(60+(age-17)*1.1,58,68)}
function pcEditor(){RER=pcEditor;
 const tabs=[['prof','tabProf'],['look','look'],['kit','tabKit'],['cel','tabCel']];
 const sw=c=>`<i style="background:${c}"></i>`,mon=fmtD(isoD(new Date(2026,PCF.mm,1,12)),{month:'short'});
 const days=new Date(PCF.yy,PCF.mm+1,0).getDate();if(PCF.dd>days)PCF.dd=days;
 const age=ageAt(PCF.dd,PCF.mm,PCF.yy,'2026-08-22');
 let body='';
 if(PCF.tab==='prof')body=`<label class="fld"><span>${t('pName')}</span><input id="pcName" maxlength="18" value="${esc(PCF.name)}" placeholder="${t('pNamePh')}" autocomplete="off"></label>
  <div class="spl" style="margin:2px 0 -2px 4px">${t('birth')}</div><div class="dob">${spin('',PCF.dd,'pcDob_d',{cls:'sm'})}${spin('',cap(mon.replace('.','')),'pcDob_m',{cls:'sm'})}${spin('',PCF.yy,'pcDob_y',{cls:'sm'})}</div>
  <div class="sgrid">${spin(t('pPos'),`<span class="plg">${t('pos_'+PCF.pos)}</span><span class="psh">${t('pos_'+PCF.pos).length>9?posS(PCF.pos):t('pos_'+PCF.pos)}</span>`,'pcSpin_pos')}${spin(t('nationality'),natLbl(PCF.nat),'pcSpin_nat')}</div>
  <p class="note">${PCF.mode==='edit'?t('editNote'):t('ageLine',age,Math.round(startOvr(age)))}</p>`;
 else if(PCF.tab==='look')body=[['sk',t('skin'),SKIN.length,i=>sw(SKIN[i])],['hs',t('hairS'),N_HS,i=>t('hs'+i)],['hc',t('hairC'),HAIR.length,i=>sw(HAIR[i])+t('hcol'+i)],['bd',t('beard'),N_BD,i=>t('bd'+i)],['ey',t('eyes'),EYES.length,i=>sw(EYES[i])+t('ey'+i)]].map(([k,l,n,f])=>spin(l,f(PCF[k]),'pcSpin_'+k)).join('');
 else if(PCF.tab==='kit')body=[['sl',t('sleeves'),2,i=>t('sl'+i)],['so',t('socks'),3,i=>t('so'+i)],['tu',t('shirtT'),2,i=>t('tu'+i)],['bc',t('boots'),BOOTS.length,i=>sw(BOOTS[i])+t(BOOT_N[i])]].map(([k,l,n,f])=>spin(l,f(PCF[k]),'pcSpin_'+k)).join('');
 else body=spin(t('celebration'),t('cel'+PCF.cel),'pcSpin_cel')+`<div class="celd">${t('cel'+PCF.cel+'D')}</div>`;
 const kit=PCF.mode==='edit'?kitOf(PCF.club):NOCLUB_KIT,nm=PCF.name||t('pNamePh');
 const next=PCF.mode==='edit'?btn(t('save'),'pcSave',{cls:'p w',chev:true}):btn(t('next'),'pcNext',{cls:'p w',chev:true,sub:t('pClub')});
 const left=pnl(null,`<div class="figbox fill">${figureSVG(pcLook(),kit,{num:PCF.mode==='edit'?pc.lg.w.pl.me.n:31,cel:PCF.tab==='cel'?PCF.cel:0})}<div class="nm" id="pcNm">${esc(nm)}</div>${PCF.mode==='edit'?'':`<div class="noclub">${t('noClub')}</div>`}</div>${next}`,{cls:'grow'});
 const right=pnl(null,`<div class="seg etabs">${tabs.map(([k,l])=>`<button class="${PCF.tab===k?'sel':''}" data-act="pcTab" data-v="${k}">${t(l)}</button>`).join('')}</div><div class="ebody">${body}</div>`,{cls:'grow'});
 scr(layout({title:PCF.mode==='edit'?t('editPlayer'):t('createPlayer'),back:PCF.mode==='edit'?'hback':'pcEntry',stage:'g12',body:left+right}),{cls:'sub'})}
function pcKeep(){const n=$('pcName');if(n)PCF.name=n.value}
ui.addEventListener('input',e=>{if(e.target.id==='pcName'){PCF.name=e.target.value;const l=$('pcNm');if(l)l.textContent=e.target.value||t('pNamePh')}});
ACT.pcTab=v=>{pcKeep();PCF.tab=v;pcEditor()};
const LIM={sk:SKIN.length,hs:N_HS,hc:HAIR.length,bd:N_BD,ey:EYES.length,sl:2,so:3,tu:2,bc:BOOTS.length};
for(const k in LIM)ACT['pcSpin_'+k]=v=>{pcKeep();PCF[k]=(PCF[k]+(+v)+LIM[k])%LIM[k];pcEditor()};
ACT.pcSpin_cel=v=>{PCF.cel=((PCF.cel-1+(+v)+N_CEL)%N_CEL)+1;pcEditor()};
ACT.pcSpin_pos=v=>{pcKeep();PCF.pos=cyc(PRO_POS,PCF.pos,+v);pcEditor()};
ACT.pcSpin_nat=v=>{pcKeep();if(PCF.mode==='edit'&&pc.nat&&pc.nat.caps>0){toast(t('natLocked'));return}PCF.nat=cyc(NAT_CODES,PCF.nat,+v);pcEditor()};
ACT.pcDob_d=v=>{pcKeep();const n=new Date(PCF.yy,PCF.mm+1,0).getDate();PCF.dd=((PCF.dd-1+(+v)+n)%n)+1;pcEditor()};
ACT.pcDob_m=v=>{pcKeep();PCF.mm=(PCF.mm+(+v)+12)%12;pcEditor()};
ACT.pcDob_y=v=>{pcKeep();PCF.yy=clamp(PCF.yy+(+v),1994,2010);pcEditor()};
ACT.pcNext=()=>{pcKeep();PCF.step='club';pcClubScreen()};
function pcClubScreen(){RER=pcClubScreen;const T=TEAMS[PCF.club];
 if(!PCF.lg||!LEAGUES[PCF.lg])PCF.lg=lgOf(PCF.club)||'pl';
 const items=LEAGUES[PCF.lg].ids.map(i=>`<button class="pi ${i===PCF.club?'sel':''}" data-act="pcClub" data-v="${i}">${chip(TEAMS[i])}<span>${TEAMS[i].s}</span></button>`);
 const left=pnl(null,`<div class="row rkh"><span class="ph0">${t('pickLeague')}</span>${lgPick(PCF.lg,'pcLg')}${pgc('clubs')}</div>`+pgList('clubs',items).replace('class="pgb"','class="pgb cgrid"'),{cls:'grow'});
 const right=pnl(null,`<div class="pcard">${bustSVG(pcLook(),kitOf(PCF.club),58)}<div class="pinfo"><b>${esc(PCF.name||t('pNamePh'))}</b><small>${t('pos_'+PCF.pos)} · ${natLbl(PCF.nat).replace('width:24px;height:24px','width:18px;height:18px')}</small><small>${chip(T)}${tn(PCF.club)} · ${t('clubStrength')} ${Math.round(clubStr(pcClubScreen.w||(pcClubScreen.w=newWorld()),PCF.club))}</small></div></div>
  <p class="note xs-hide">${t('rookieNumS')}: 31+</p>${diffSpins()}${btn(t('startCareer'),'pcStart',{cls:'p big w mt-auto',chev:true})}`);
 scr(layout({title:t('createPlayer'),back:'pcBackEdit',stage:'g21',body:left+right}),{cls:'sub',keep:true})}
ACT.pcBackEdit=()=>{PCF.step='edit';pcEditor()};
ACT.pcClub=v=>{PCF.club=+v;pcClubScreen()};
ACT.pcLg=v=>{PCF.lg=v;PGS.clubs=0;pcClubScreen()};
ACT.pcStart=()=>{const name=((PCF.name||'').trim()||t('pNamePh')).slice(0,18),L=newLeague(PCF.club),w=L.w,age=ageAt(PCF.dd,PCF.mm,PCF.yy,L.dates[0]);
 w.pl.me={c:PCF.club,o:startOvr(age),a:age,n:0,f:6.5,s:[0,0,0,0,0,0],l:[],b:{n:name,pos:PCF.pos,nat:PCF.nat,...pcLook(),dob:[PCF.yy,PCF.mm,PCF.dd]}};w.pl.me.n=rookieNum(w,PCF.club);w.mk.lock=[];
 pc={name,lg:L,hist:[],offers:null,titles:0,heroics:0,car:{ap:0,g:0,a:0},last:null,nat:natInit()};pc.cc=ccInit(w,PCF.club);pc.arrive=PCF.club;addNews(L,'nSigned',esc(name),tn(PCF.club),w.pl.me.n);persist();HB.k='';RER=null;openHub('pc','home')};
const natInit=()=>({caps:0,g:0,a:0,rs:0,called:-1,num:null,pick:null,calls:0});
ACT.pcEdit=()=>{const b=pc.lg.w.pl.me.b,l=plook(pc.lg.w,'me');Object.assign(PCF,PCF0(),{name:pc.name,pos:b.pos,nat:b.nat||'BRA',...l,club:pcClub(),mode:'edit',tab:'look'});if(b.dob){PCF.yy=b.dob[0];PCF.mm=b.dob[1];PCF.dd=b.dob[2]}pcEditor()};
ACT.pcSave=()=>{pcKeep();const b=pc.lg.w.pl.me.b,name=((PCF.name||'').trim()||pc.name).slice(0,18);Object.assign(b,pcLook(),{n:name,nat:PCF.nat});pc.name=name;persist();toast(t('saved'));RER=null;openHub('pc','me')};

/* ---------- carreira com jogador real ---------- */
const RP={club:null,id:null};
function pcRealScreen(){RER=pcRealScreen;const w=RP.w||(RP.w=newWorld()),club=RP.club,T=TEAMS[club];
 const ids=clubIds(w,club).filter(id=>pbase(w,id).pos!=='GK').sort((a,b)=>POS_LINE[pbase(w,b).pos]-POS_LINE[pbase(w,a).pos]||w.pl[b].o-w.pl[a].o);
 if(RP.id==null||!ids.includes(RP.id))RP.id=ids[0];
 const rows=ids.map(id=>{const b=pbase(w,id),d=w.pl[id];return lrow([d.n,esc(b.n),posS(b.pos),`<b>${d.o}</b>`,money(pvalue(w,id))],{cls:id===RP.id?'me':'',act:'rpPick',v:id})});
 const left=pnl(null,`<div class="row cvh">${spin('',`${chip(T)}${tn(club)}`,'rpClub',{cls:'sm'})}${pgc('rp')}</div>`+pgList('rp',rows,{head:lhead(['#',t('player'),t('pos'),'OVR',t('value')])}).replace('class="pgb"','class="pgb" style="--gc:30px minmax(0,1fr) 38px 34px 64px"').replace('class="lhh"','class="lhh" style="--gc:30px minmax(0,1fr) 38px 34px 64px"'),{cls:'grow'});
 const id=RP.id,b=pbase(w,id),d=w.pl[id];
 const right=pnl(null,`<div class="pcard"><div class="ovr"><b>${d.o}</b><small>OVR</small></div><div class="pinfo"><b>${esc(b.n)} <span>#${d.n}</span></b><small>${posS(b.pos)} · ${t('age',d.a)}${b.nat?' · '+natLbl(b.nat).replace('width:24px;height:24px','width:18px;height:18px'):''}</small><small>${t('value')}: <b class="val">${money(pvalue(w,id))}</b></small></div></div>
  <p class="note xs-hide">${t('realNote')}</p>${diffSpins()}${btn(t('startCareer'),'rpStart',{cls:'p big w mt-auto',chev:true})}`);
 scr(layout({title:t('realPlayer'),back:'pcEntry',stage:'g21',body:left+right}),{cls:'sub',keep:true})}
ACT.rpClub=v=>{RP.club=cyc(CLUBS,RP.club,+v);RP.id=null;PGS.rp=0;pcRealScreen()};
ACT.rpPick=v=>{RP.id=+v;pcRealScreen()};
ACT.rpStart=()=>{const club=RP.club,L=newLeague(club),w=L.w,id=RP.id,src=w.pl[id],b=PDB[id],l=plook(w,id);
 w.pl.me={c:club,o:src.o,a:src.a,n:src.n,f:src.f,s:[0,0,0,0,0,0],l:[],b:{n:b.n,pos:b.pos,nat:b.nat||null,...l,real:id}};src.c=-1;w.mk.lock=[];
 pc={name:b.n,lg:L,hist:[],offers:null,titles:0,heroics:0,car:{ap:0,g:0,a:0},last:null,real:id,nat:natInit()};pc.cc=ccInit(w,club);pc.arrive=club;addNews(L,'nRealStart',esc(b.n),tn(club));persist();HB.k='';RER=null;openHub('pc','home')};

ACT.pcOffer=v=>{const o=pc.offers&&pc.offers[+v];if(!o)return;const L=pc.lg,w=L.w,d=w.pl.me,x=curDate(L);
 if(!L.done&&!winAt(L.season,x)){const nx=winNext(L.season,x);pc.move={c:o.c,from:d.c,fee:o.fee,eff:nx.s};pc.offers=null;addNews(L,'nAgreedMe',esc(pc.name),tn(o.c),fmtD(nx.s,{day:'numeric',month:'long'}));persist();toast(t('moveLater',fmtD(nx.s,{day:'numeric',month:'long'})));renderHub(true);return}
 d.c=o.c;pc.lg.team=o.c;if(!L.done)switchLeague(L,lgOf(o.c));const tk=takenNums(w,o.c,'me');if(tk[d.n]||!numOk(d.n).ok)d.n=rookieNum(w,o.c);pc.cc=clamp(ccInit(w,o.c)+5,0,100);pc.arrive=o.c;
 addNews(pc.lg,'nTransfer',esc(pc.name),tn(o.c),money(o.fee));pc.offers=null;if(pc.lg.done)pcNextSeason();else{persist();openHub('pc','home')}};
ACT.pcDecline=()=>{pc.offers=[];persist();renderHub(true)};
ACT.pcQuit=()=>confirmBox(t('endCareerQ'),()=>{pc=null;persist();ACT.career()});
function numOk(n){const w=pc.lg.w,d=w.pl.me,pos=d.b.pos,tier=numTier(n,pos),v=pvalue(w,'me');
 if(pc.real!=null&&n===w.pl.me.n)return{ok:true};
 if(tier==='gk')return{ok:false,why:t('numGk')};
 if(tier==='star')return{ok:d.o>=85||v>=80e6||(pc.titles>=1&&d.o>=80)||pc.heroics>=5,why:t('numStarReq')};
 if(tier==='mid')return{ok:d.o>=74||pc.titles>=1||pc.heroics>=1||v>=20e6,why:t('numMidReq')};
 return{ok:true}}
ACT.numPick=()=>{RER=ACT.numPick;const w=pc.lg.w,d=w.pl.me,tk=takenNums(w,d.c,'me');const cells=[];
 for(let n=1;n<=99;n++){const who=tk[n],ok=numOk(n),cls=n===d.n?'cur':who!=null?'tk':!ok.ok?'lk':'ok';
  cells.push(`<button class="pi nb ${cls} ${STAR_NUMS.includes(n)?'star':''}" ${cls==='ok'?`data-act="numSet" data-v="${n}"`:'disabled'} title="${who!=null?esc(pname(w,who)):ok.why||''}"><b>${n}</b><small>${who!=null?esc(pname(w,who).split(' ').slice(-1)[0]):cls==='lk'?'🔒':cls==='cur'?'✓':''}</small></button>`)}
 const page=Math.floor((d.n-1)/40);
 scr(layout({title:t('shirt'),back:'numBack',stage:'g12',body:pnl(t('shirtNow',d.n),`<div class="lgd" style="flex-direction:column;gap:6px"><span style="--c:#ffd23f">${t('numFree')}</span><span style="--c:#55606e">${t('numTaken')}</span><span style="--c:#8a3b3b">${t('numLocked')}</span></div><p class="note">${t('numStarReq')}</p><p class="note">${t('numMidReq')}</p>`)+
  pnl(null,pgList('num',cells).replace('class="pgb"','class="pgb numg"'),{cls:'grow',right:pgc('num')})}),{cls:'sub'});
 if(PGS.num==null){PGS.num=page;paginate()}};
ACT.numBack=()=>openHub('pc','me');
ACT.numSet=v=>{const w=pc.lg.w;w.pl.me.n=+v;addNews(pc.lg,'nNum',esc(pc.name),+v);persist();toast(t('numChanged',+v));RER=null;openHub('pc','me')};

/* ---------- carreira de técnico ---------- */
const MCF={club:PL[1],name:''};
function objFor(w,club){const rank=LEAGUES[lgOf(club)||'pl'].ids.slice().sort((a,b)=>clubStr(w,b)-clubStr(w,a)).indexOf(club);return rank<2?1:rank<6?4:rank<12?10:17}
function mcNew(){RER=mcNew;const w=mcNew.w||(mcNew.w=newWorld()),club=MCF.club,star=clubIds(w,club).sort((a,b)=>w.pl[b].o-w.pl[a].o)[0];
 const left=teamCard(club,t('pickClub'),'mcSpin','mcPick');
 const right=pnl(t('createManager'),`<label class="fld"><span>${t('mName')}</span><input id="mcName" maxlength="18" value="${esc(MCF.name)}" placeholder="${t('mNamePh')}" autocomplete="off"></label>
  <div class="kv"><span>${t('objective')}</span><b>${t('obj'+objFor(w,club))}</b><span>${t('star')}</span><b>${esc(pname(w,star))}</b></div>
  ${diffSpins()}${btn(t('startCareer'),'mcStart',{cls:'p big w mt-auto',chev:true,ico:'play'})}`);
 scr(layout({title:t('cManager'),back:'career',stage:'g12',body:left+right}),{cls:'sub'})}
ui.addEventListener('input',e=>{if(e.target.id==='mcName')MCF.name=e.target.value});
ACT.mcSpin=v=>{MCF.club=cyc(CLUBS,MCF.club,+v);mcNew()};
ACT.mcPick=()=>openPicker({title:t('pickClub'),list:CLUBS,sel:MCF.club,dis:-1,back:mcNew,cb:i=>{MCF.club=i;mcNew()}});
ACT.mcStart=()=>{const name=((MCF.name||'').trim()||t('mNamePh')).slice(0,18),L=newLeague(MCF.club);RER=null;
 if(L.w.mk&&L.w.mk.bud[MCF.club]!=null)L.w.mk.bud[MCF.club]=Math.round(L.w.mk.bud[MCF.club]/.3);
 mc={name,lg:L,form:clubForm(MCF.club),style:'bal',conf:60,obj:objFor(L.w,MCF.club),hist:[],fired:false,offers:null,rec:[0,0,0],car:[0,0,0],xi:null,titles:0};
 addNews(L,'nHired',esc(name),tn(MCF.club));persist();HB.k='';openHub('mc','home')};
function mcFiredPanel(){const w=mc.lg.w;if(!mc.offers||!mc.offers.length){const SL=mc.lg.teams;let o=SL.filter(i=>i!==mc.lg.team&&clubStr(w,i)<=clubStr(w,mc.lg.team)+1).sort(()=>rnd()-.5).slice(0,3);if(o.length<2)o=SL.filter(i=>i!==mc.lg.team).sort((a,b)=>clubStr(w,a)-clubStr(w,b)).slice(0,3);mc.offers=o;persist()}
 return pnl(t('jobOffers'),`<div class="verdict bad">${t('fired')}</div><div class="tag xs-hide">${t('firedText')}</div><div class="col mt-auto">${mc.offers.map(i=>btn(tn(i),'mcJob',{v:i,pre:chip(TEAMS[i]),sub:t('obj'+objFor(w,i)),chev:true,cls:'wrapb'})).join('')}</div>`)}
ACT.mcForm=v=>{mc.form=v;persist();renderHub(true)};
ACT.mcStyle=v=>{mc.style=v;persist();renderHub(true)};
ACT.mcJob=v=>{mc.lg.team=+v;switchLeague(mc.lg,lgOf(+v));mc.lg.w.mk.lock=[+v];mc.fired=false;mc.offers=null;mc.conf=50;mc.xi=null;mc.form=clubForm(+v);mc.obj=objFor(mc.lg.w,+v);addNews(mc.lg,'nHired',esc(mc.name),tn(+v));persist();openHub('mc','home')};
ACT.mcNext=v=>{const L=mc.lg,w=L.w,tb=table(L),pos=tb.findIndex(r=>r.i===L.team)+1,ok=pos<=mc.obj;
 mc.hist.push({s:L.season,club:L.team,pos,ok});let team=L.team;if(+v>=0){team=+v;mc.conf=60;mc.xi=null;mc.form=clubForm(team)}else mc.conf=clamp(mc.conf+(ok?20:-25),5,100);
 clFinish(L);rolloverWorld(w);w.mk.lock=[team];const ns=L.season+1,tr=summerMarket(L,ns);mc.offers=null;mc.lg=newLeague(team,ns,L.hist,w,oxHist(L));summerNews(mc.lg,tr);for(const r of w._ret||[])if(r.from===team||r.to===team)addNews(mc.lg,'loanBack',pname(w,r.id),TEAMS[r.to].s);mc.obj=objFor(w,team);mc.rec=[0,0,0];if(mc.conf<=10)mc.fired=true;persist();openHub('mc','home')};
ACT.mcQuit=()=>confirmBox(t('endCareerQ'),()=>{mc=null;persist();ACT.career()});

/* ---------- copa ---------- */
function newCup(team){const ids=SEL.slice().sort(()=>rnd()-.5);return{mode:'copa',team,stage:0,br:[ids],res:[],out:false,champ:false,done:false}}
function cupFixture(){const c=camp,br=c.br[c.stage];for(let i=0;i<br.length;i+=2)if(br[i]===c.team||br[i+1]===c.team)return[br[i],br[i+1]];return null}
function cupHub(){RER=null;const c=camp,fx=!c.done?cupFixture():null,opp=fx?(fx[0]===c.team?fx[1]:fx[0]):null;
 const col=s=>{const br=c.br[s];let h=`<div><h4>${t('stS'+s)}</h4>`;
  if(!br){h+=`<div class="mt"><div>–</div></div>`.repeat(s===1?2:1)}
  else for(let i=0;i<br.length;i+=2){const r=c.res[s]&&c.res[s][i/2];h+=r?mt(r,c.team):`<div class="mt"><div class="${br[i]===c.team?'me':''}">${TEAMS[br[i]].s}</div><div class="${br[i+1]===c.team?'me':''}">${TEAMS[br[i+1]].s}</div></div>`}
  return h+'</div>'};
 const champ=c.done&&c.res[2]?winnerOf(c.res[2][0]):null;
 const left=c.done?pnl(t('cup'),`<div class="verdict ${c.champ?'':'bad'}">${c.champ?t('champion'):t('eliminated')}</div><div class="tag">${champ!==null?t('lifted',tn(champ)):''}</div>${btn(t('newCup'),'setup',{v:'copa',cls:'p big w mt-auto',chev:true})}`):
  pnl(t('st'+c.stage),`<div class="tag">${t('cupNote')}</div><div class="vsx fill"><div class="tmx">${crx(c.team)}<b>${tn(c.team)}</b></div><div class="mid x">x</div><div class="tmx">${crx(opp)}<b>${tn(opp)}</b></div></div>${btn(t('playMatch'),'cupPlay',{cls:'p big w',ico:'play',sub:`${t('d'+S.diff)} · ${S.dur} min`,af:true})}`);
 scr(layout({title:t('cup'),back:'modes',stage:'g2',body:left+pnl(t('bracket'),`<div class="br">${col(0)}${col(1)}${col(2)}</div>`,{cls:'grow'})}),{cls:'sub'})}
ACT.cupPlay=()=>{const c=camp,fx=cupFixture(),opp=fx[0]===c.team?fx[1]:fx[0];
 playMatch(c.team,opp,{knock:true,...natOpts(c.team,opp)},r=>{
  const rr=fx[0]===c.team?r:{a:r.b,b:r.a,ga:r.gb,gb:r.ga,pa:r.pb,pb:r.pa},br=c.br[c.stage],res=[];
  for(let i=0;i<br.length;i+=2)res.push(br[i]===fx[0]&&br[i+1]===fx[1]?{a:rr.a,b:rr.b,ga:rr.ga,gb:rr.gb,pa:rr.pa,pb:rr.pb}:simMatch(br[i],br[i+1],true));
  c.res[c.stage]=res;const won=winnerOf(rr)===c.team;let v;
  if(!won){c.out=true;c.done=true;v=t('eliminated');let s=c.stage;while(s<2){const nb=c.res[s].map(winnerOf);c.br[s+1]=nb;const rs=[];for(let i=0;i<nb.length;i+=2)rs.push(simMatch(nb[i],nb[i+1],true));c.res[s+1]=rs;s++}}
  else if(c.stage===2){c.champ=true;c.done=true;v=t('champion')}
  else{c.br[c.stage+1]=res.map(winnerOf);c.stage++;v=t('qualified')}
  persist();resultScreen(r,v,hub)});M.back=hub};
