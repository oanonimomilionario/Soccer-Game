/* ================= PARTE 21: COMPETIÇÕES NAS CARREIRAS =================
   O troféu abre direto a competição do seu próximo jogo, nas cores dela: tabela (ou mata-mata), top 3 de notas,
   gols e assistências com foto, escudo e bandeira; toque num top 3 para ver todos os rankings da competição.
   Em cima ficam sempre as competições que você disputa; as outras estão em "Outras competições". */
const CMP_COL={pl:['#38003c','#7b1fa2','#00ff85'],ch:['#0b2a5b','#1d5fbf','#ffd200'],ll:['#6e0b0b','#e6372b','#ffb400'],ll2:['#241458','#5b3fd1','#ff3c6e'],
 de:['#4d0007','#d20515','#ffffff'],de2:['#36050a','#a3000e','#ffcf33'],it:['#08245e','#1c64f2','#36e0ff'],it2:['#0b3d22','#1e9b52','#c6ff3a'],
 l1:['#0b1440','#21409a','#dcff1e'],l2:['#0b2f45','#1b85b8','#ffd200'],nl:['#6e2400','#ff6a00','#ffe08a'],nl2:['#4d2000','#e05a00','#36b4ff'],
 cl:['#050c34','#1b3db8','#7fd3ff'],el:['#211000','#e35d12','#ffd2a8'],ecl:['#00261a','#00a843','#c8ff3c'],
 cup_pl:['#0b1f4d','#c8102e','#ffd700'],cup_ll:['#560a10','#c60b1e','#f1bf00'],cup_de:['#141414','#3d3d3d','#e3b23c'],cup_it:['#003d1d','#009246','#ff5a64'],
 cup_l1:['#0a1f6b','#1f4fd1','#ff6b74'],cup_nl:['#6e2400','#ff6a00','#7fb0ff']};
const LG_NAT={pl:'ING',ch:'ING',ll:'ESP',ll2:'ESP',de:'ALE',de2:'ALE',it:'ITA',it2:'ITA',l1:'FRA',l2:'FRA',nl:'HOL',nl2:'HOL'};
const LG_CTY={pl:'eng',ch:'eng',ll:'esp',ll2:'esp',de:'ger',de2:'ger',it:'ita',it2:'ita',l1:'fra',l2:'fra',nl:'ned',nl2:'ned'};
const LG_ALL=['pl','ch','ll','ll2','de','de2','it','it2','l1','l2','nl','nl2'];
const CMP_KINDS=['rt','g','a','cs','ga'];
const CMP_ICO={rt:'<path d="M32 6l7.6 15.4 17 2.5-12.3 12 2.9 16.9L32 44.8 16.8 52.8l2.9-16.9-12.3-12 17-2.5z"/>',
 g:'<circle cx="32" cy="32" r="25" fill="none" stroke="currentColor" stroke-width="5"/><path d="M32 19l11 8-4 13H25l-4-13z"/><path d="M32 7v12M43 27l12-4M39 40l7 11M25 40l-7 11M21 27L9 23" stroke="currentColor" stroke-width="4"/>',
 a:'<path d="M8 40c6-2 12-8 15-15l6 3c4 2 9 2 13 0l4-2c3 6 8 9 12 10v8c0 3-2 5-5 5H13c-3 0-5-2-5-5z"/><path d="M24 25l3-9 7 3-2 8" />',
 cs:'<path d="M16 30V14a4 4 0 018 0v12V10a4 4 0 018 0v16V12a4 4 0 018 0v16-8a4 4 0 018 0v20c0 12-8 20-18 20h-2c-8 0-13-5-17-12l-7-12a4 4 0 017-4z"/>',
 ga:'<path d="M32 5l22 8v16c0 15-10 26-22 30C20 55 10 44 10 29V13z"/><path d="M22 31l7 7 14-15" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'};
const cmpIco=k=>`<svg class="ico" viewBox="0 0 64 64" aria-hidden="true" fill="currentColor">${CMP_ICO[k]||''}</svg>`;

/* ---------- dados ---------- */
function cmpMyLg(C){return C.L.lg||lgOf(C.club)||'pl'}
function cmpInfo(C,k){if(!C||!C.L||!k)return null;const L=C.L;
 if(LEAGUES[k]&&!k.startsWith('cup_')){const O=k===cmpMyLg(C)?L:(L.ox&&L.ox[k]);if(!O)return null;const Lg=LEAGUES[k];let tb=[];try{tb=table(O)}catch(e){}
  return{k,type:'lg',tier:Lg.tier===2?2:1,name:Lg.n,logo:Lg.logo,O,tb,teams:new Set(tb.length?tb.map(r=>r.i):Lg.ids),sk:'s',col:CMP_COL[k]||CMP_COL.pl}}
 const X=k==='cl'?L.cl:L[k];if(!X||!X.teams)return null;const cfg=compCfg(k,X);
 return{k,type:k.startsWith('cup_')?'cup':'ue',name:cfg.name||k,logo:cfg.logo,X,teams:new Set(X.teams),sk:cfg.sk,col:CMP_COL[k]||CMP_COL.cl}}
// competições que o clube disputa nesta temporada (liga, copa, UEFA)
function cmpMine(C){const L=C.L,club=C.club,out=[cmpMyLg(C)];const ck='cup_'+cmpMyLg(C);
 if(L[ck]&&L[ck].teams&&L[ck].teams.includes(club))out.push(ck);
 for(const u of['cl','el','ecl']){const X=u==='cl'?L.cl:L[u];if(X&&X.teams&&X.teams.includes(club))out.push(u)}return out}
function cmpOthersList(C){const mine=new Set(cmpMine(C)),L=C.L,out=[];
 for(const k of LG_ALL)if(!mine.has(k)&&cmpInfo(C,k))out.push(k);
 for(const k of['pl','ll','de','it','l1','nl'].map(x=>'cup_'+x))if(!mine.has(k)&&L[k]&&L[k].teams)out.push(k);
 for(const u of['cl','el','ecl'])if(!mine.has(u)&&(u==='cl'?L.cl:L[u]))out.push(u);return out}
// a competição do próximo jogo do usuário
function cmpNext(C){const lg=cmpMyLg(C);try{const td=hubToday(C.L),ev=hubEvents(C).filter(e=>e.d>=td&&(e.k==='match'||e.k==='cl'));const e=ev[0];
 if(e&&e.k==='cl'){const cm=myClEv(C.L);if(cm){const k=compOfEv(cm.e);if(cmpInfo(C,k))return k}}}catch(e){}return lg}
// ranking de jogadores de uma competição: rt nota média, g gols, a assistências, cs jogos sem sofrer gols, ga menos gols sofridos (goleiros)
function cmpTop(C,I,kind,n){const w=C.w,arr=[];let mx=0;
 for(const id in w.pl){const d=w.pl[id],s=I.sk==='s'?d.s:d[I.sk];if(!s||!s[0]||!I.teams.has(d.c))continue;arr.push([id,d,s]);if(s[0]>mx)mx=s[0]}
 const rows=[];for(const[id,d,s]of arr){const key=id==='me'?'me':+id,b=pbase(w,key);if(!b)continue;const gk=b.pos==='GK';let v,avg=0;
  switch(kind){case'g':v=s[1];if(v<=0)continue;break;case'a':v=s[2];if(v<=0)continue;break;
   case'rt':if(s[0]<Math.max(1,Math.ceil(mx*.4)))continue;v=s[5]/s[0];break;
   case'cs':if(!gk)continue;v=s[3];if(v<=0)continue;break;
   case'ga':if(!gk||s[0]<Math.max(1,Math.ceil(mx*.5)))continue;v=s[4];avg=s[4]/s[0];break;default:continue}
  rows.push({id:key,v,avg,ap:s[0],c:d.c,n:b.n,nat:b.nat||LG_NAT[lgOf(d.c)]||null})}
 rows.sort((x,y)=>kind==='ga'?(x.avg-y.avg||y.ap-x.ap):(y.v-x.v||x.ap-y.ap));return n?rows.slice(0,n):rows}
const cmpEvLbl=e=>{try{if(isDraw(e))return t('cmpDraw')+' · '+fmtD(e.d,{day:'numeric',month:'short'})}catch(x){}return clEvLbl(e)};
const cmpVal=(kd,r)=>kd==='rt'?r.v.toFixed(2):String(r.v);
const cmpKit=T=>({c1:T.c1,c2:T.c2,s:T.s,logo:T.logo,kit:T.kit});
function cmpType(I){if(I.type==='ue')return'UEFA';const cty=t('cty_'+(LG_CTY[I.type==='cup'?I.k.slice(4):I.k]||'eng'));
 return I.type==='cup'?t('cmpCupOf',cty):t(I.tier===2?'div2':'div1')+' · '+cty}
// situação do seu clube (ou líder / fase quando você não está nela)
function cmpStatus(C,I){const club=C.club;try{
 if(I.type==='lg'){const pos=I.tb.findIndex(r=>r.i===club);if(pos>=0)return`<b>${t('cmpPos',pos+1,I.tb[pos].p)}</b>`;const r=I.tb[0];return r?`${t('cmpLeader')}: ${chip(TEAMS[r.i])}<b>${tn(r.i)}</b> · ${r.p} pts`:''}
 return withComp(C.L,I.k,()=>{const X=C.L.cl,st=clStage(X,club);if(st)return`<b>${clStageLbl(st)}</b>`;if(X.ch!=null)return`${t('champion')}: ${chip(TEAMS[X.ch])}<b>${tn(X.ch)}</b>`;
  const e=clNextEv(X);return e?(isDraw(e)?cmpEvLbl(e):`${clEvLbl(e)} · ${fmtD(e.d,{day:'numeric',month:'short'})}`):''})}catch(e){return''}}
// próximo jogo do seu clube nesta competição
function cmpNextMatch(C,I){const L=C.L,club=C.club;if(!I.teams.has(club))return'';const f=(a,b,d)=>`${chip(TEAMS[a])}<b>${TEAMS[a].s}</b><i>×</i><b>${TEAMS[b].s}</b>${chip(TEAMS[b])}<small>${fmtD(d,{weekday:'short',day:'numeric',month:'short'})}</small>`;
 try{if(I.type==='lg'){if(I.k!==cmpMyLg(C)||L.done)return'';const fx=fixtureOf(L,club),d=L.dates[L.round];return fx&&d?f(fx[0],fx[1],d):''}
  return withComp(L,I.k,()=>{const X=L.cl,e=clNextEv(X);if(!e)return'';const m=clMyMatch(X,e,club);if(!m)return'';const tt=m.tie;let a=m.a,b=m.b;
   if(a==null&&tt){try{[a,b]=clLegTeams(tt,e.leg,e.k)}catch(x){}}return a!=null&&b!=null?f(a,b,e.d):''})}catch(e){return''}}

/* ---------- telas ---------- */
const cmpVars=I=>`--k1:${I.col[0]};--k2:${I.col[1]};--ka:${I.col[2]}`;
function cmpHero(C,I,right){const st=cmpStatus(C,I),nx=cmpNextMatch(C,I);
 return`<div class="cmph"><span class="cmpbg"></span><img class="cmplg" src="logos/${I.logo}.png" alt=""><div class="cmpt"><small>${esc(cmpType(I))} · ${seasonLbl(C.L.season)}</small><b>${esc(I.name)}</b>${st?`<span class="cmpst">${st}</span>`:''}</div>
  ${nx?`<div class="cmpnx"><small>${t('cmpNext')}</small><span>${nx}</span></div>`:''}${right||''}</div>`}
function cmpLgTable(C,I){const n=I.tb.length,club=C.club,two=I.tier===2,gc='--gc:24px minmax(0,1fr) 26px 34px 36px';
 const items=I.tb.map((r,k)=>{const z=two?(k<2?'z1':k<6?'z2':k>=n-3?'z3':''):(k<4?'z1':k<6?'z2':k>=n-3?'z3':'');
  return lrow([k+1,`${chip(TEAMS[r.i])}${tn(r.i)}`,r.j,(r.gp-r.gc>0?'+':'')+(r.gp-r.gc),`<b>${r.p}</b>`],{cls:`${r.i===club?'me':''} ${z}`,act:HB.k==='mc'&&r.i!==club?'mkClub':null,v:r.i})});
 const lgd=two?`<span style="--c:#3ecf6e">${t('cmpUp')}</span><span style="--c:#f5c518">${t('cmpPlayoff')}</span>`:`<span style="--c:#3ecf6e">${t('ucl')}</span><span style="--c:#f5c518">${t('cmpEuro')}</span>`;
 return`<div class="row cmpmh"><b>${t('tab_table')}</b><span class="lgd">${lgd}<span style="--c:#e04848">${t('releg')}</span></span>${pgc('cmt')}</div>`+
  pgList('cmt',items,{col:true,head:lhead(['#',t('thTeam'),t('thP'),t('thGD'),t('thPts')])}).replace('class="pgb"',`class="pgb" style="${gc}"`).replace('class="lhh"',`class="lhh" style="${gc}"`)}
function cmpCupView(C,I){const L=C.L;return withComp(L,I.k,()=>{const X=L.cl;if(!HB.cl||HB.cl==='top'||HB.cl==='ast'){const ko=(CL_RD||[]).some(r=>X.ko&&X.ko[r]&&X.ko[r].length);HB.cl=CL_ONE||ko?'ko':'lp'}
 return clLists(C,L,C.club)})}
function cmpTopCard(C,I,kd){const w=C.w,rows=cmpTop(C,I,kd,3);
 const it=rows.map((r,i)=>{const T=TEAMS[r.c];return`<div class="tpp p${i+1} ${r.id==='me'?'me':''}"><span class="tpb">${bustSVG(plook(w,r.id),cmpKit(T),i?34:42)}<i>${i+1}</i></span>
  <span class="tpt"><b>${esc(surname(r.n))}</b><small>${chip(T)}${natFlagH(r.nat)}<span>${T.s}</span></small></span><em>${cmpVal(kd,r)}</em></div>`}).join('');
 return`<div class="pnl tpc k-${kd}" data-act="cmpRk" data-v="${kd}" role="button" tabindex="0"><span class="tph">${cmpIco(kd)}<b>${t('cmpT_'+kd)}</b><i>›</i></span>${it||`<small class="note tpe">${t('cmpNoData')}</small>`}</div>`}
function cmpMain(C,I){const main=I.type==='lg'?cmpLgTable(C,I):cmpCupView(C,I);
 return`<div class="cmpx cmp-${I.type}" style="${cmpVars(I)}">${cmpHero(C,I,`<button class="cmprk" data-act="cmpRk" data-v="rt">${cmpIco('rt')}<span>${t('cmpAllRk')}</span><i>›</i></button>`)}
  <div class="cmpb"><section class="pnl cmpm">${main}</section><div class="cmptops">${['rt','g','a'].map(k=>cmpTopCard(C,I,k)).join('')}</div></div></div>`}
function cmpRankPage(C,I){const w=C.w,kd=CMP_KINDS.includes(HB.cmpRk)?HB.cmpRk:'rt',rows=cmpTop(C,I,kd,60),gk=kd==='cs'||kd==='ga';
 const gc=`--gc:26px minmax(0,1fr) 58px 24px 28px ${kd==='ga'?'56px':'46px'}`;
 const items=rows.map((r,i)=>{const T=TEAMS[r.c];return lrow([i+1,`<span class="rkb">${bustSVG(plook(w,r.id),cmpKit(T),26)}</span><b class="rkn">${esc(r.n)}</b>`,`${chip(T)}<span class="rkc">${T.s}</span>`,natFlagH(r.nat),r.ap,
  `<b>${cmpVal(kd,r)}</b>${kd==='ga'?`<small>${r.avg.toFixed(2)}/j</small>`:''}`],{cls:`${r.id==='me'?'me':''} ${i<3?'top'+(i+1):''}`,act:'pprof',v:r.id})});
 const seg=`<div class="seg cmprs">${CMP_KINDS.map(x=>`<button class="${x===kd?'sel':''}" data-act="cmpRkK" data-v="${x}">${cmpIco(x)}<span>${t('cmpK_'+x)}</span></button>`).join('')}</div>`;
 const head=`<div class="bar cmpbar"><button class="back bk2" data-act="cmpBack"><span class="bkar">‹</span><span class="bktx">${t('back')}</span></button></div>`;
 return`<div class="cmpx cmpr cmp-${I.type}" style="${cmpVars(I)}">${cmpHero(C,I,head)}<section class="pnl cmprl"><div class="row cmpmh">${seg}${pgc('cmr')}</div>
  ${items.length?pgList('cmr',items,{col:true,c2:true,head:lhead(['#',t('cmpPlayer'),t('club'),'',t('thP'),gk?(kd==='cs'?t('cmpCsS'):t('cmpGaS')):kd==='rt'?t('cmpRtS'):kd==='g'?t('cmpGS'):t('cmpAS')],true)}).replace('class="pgb"',`class="pgb" style="${gc}"`).replace(/class="lhh"/,`class="lhh" style="${gc}"`):`<p class="note">${t('cmpNoData')}</p>`}
  <p class="note cmprn">${t('cmpRkNote_'+kd)}</p></section></div>`}
function cmpOthersPage(C){const ks=cmpOthersList(C);
 const card=k=>{const I=cmpInfo(C,k);if(!I)return'';let sub='';try{if(I.type==='lg'){const r=I.tb[0];sub=r&&r.j?`${chip(TEAMS[r.i])}<span>${TEAMS[r.i].s} · ${r.p} pts</span>`:`<span>${t('cmpNoData')}</span>`}
   else sub=withComp(C.L,k,()=>{const X=C.L.cl;if(X.ch!=null)return`${chip(TEAMS[X.ch])}<span>${t('champion')}</span>`;const e=clNextEv(X);return`<span>${e?cmpEvLbl(e):''}</span>`})}catch(e){}
  return`<button class="cmo cmp-${I.type}" data-act="cmpGo" data-v="${k}" style="${cmpVars(I)}"><img src="logos/${I.logo}.png" alt=""><span class="cmot"><small>${esc(cmpType(I))}</small><b>${esc(I.name)}</b><em>${sub}</em></span></button>`};
 const sec=(lbl,arr)=>arr.length?`<div class="cmos"><h4>${lbl}</h4><div class="cmog">${arr.map(card).join('')}</div></div>`:'';
 return`<div class="cmpx cmpo"><section class="pnl cmpol"><div class="row cmpmh"><b>${t('cmpOthers')}</b><small>${t('cmpOthersSub')}</small></div>
  ${sec(t('cmpLeagues'),ks.filter(k=>LEAGUES[k]&&!k.startsWith('cup_')))}${sec(t('cmpCupsUe'),ks.filter(k=>k.startsWith('cup_')||['cl','el','ecl'].includes(k)))}</section></div>`}
TABF.cmp=C=>{if(!HB.cmpK||!cmpInfo(C,HB.cmpK)){HB.cmpK=cmpNext(C);HB.cmpV='main'}const I=cmpInfo(C,HB.cmpK);
 if(HB.cmpV==='oth')return{st:'cmpstage',b:cmpOthersPage(C)};if(HB.cmpV==='rk')return{st:'cmpstage',b:cmpRankPage(C,I)};return{st:'cmpstage',b:cmpMain(C,I)}};

/* ---------- navegação ---------- */
// aba nova "Competições" (primeira do grupo do troféu); liga, copa e UEFA passam a abrir dentro dela
{const _nt=navTabs;navTabs=function(k,L){_nt(k,L);const a=TABS[k];if(a&&!a.includes('cmp')){const i=Math.max(0,a.indexOf('cal'));a.splice(i,0,'cmp')}}}
{const g=HGRP.find(g=>g.k==='comp');if(g){g.tabs.length=0;g.tabs.push('cmp','cal','rank','wcx')}}
const CMP_REDIR=['table','cup','uefa','ucl','uel','uecl'];
function cmpRedirect(C,v){if(!C||!C.L||!CMP_REDIR.includes(v))return null;const lg=cmpMyLg(C);
 if(v==='table')return HB.lg&&LEAGUES[HB.lg]&&cmpInfo(C,HB.lg)?HB.lg:lg;if(v==='cup')return'cup_'+lg;
 const ue=v==='uel'?'el':v==='uecl'?'ecl':v==='ucl'?'cl':(HB.ue||cmpMine(C).find(x=>['cl','el','ecl'].includes(x))||'cl');return ue}
function cmpOpen(k,v){HB.cmpK=k;HB.cmpV=v||'main';HB._cmpJ=1;PGS.cmt=0;PGS.cmr=0;PGS.cl=0;HB.cl=null}
{const _rh=renderHub;renderHub=function(...a){try{if(HB.k!=='ucl'&&HB.k!=='wc'&&CMP_REDIR.includes(HB.tab)){const C=hctx(),k=cmpRedirect(C,HB.tab);if(k&&cmpInfo(C,k)){cmpOpen(k);HB.tab='cmp'}}}catch(e){console.error(e)}
 const r=_rh(...a);try{if(HB.tab==='cmp'&&HB._cmpJ){HB._cmpJ=0;cmpJumpMe('cmt')}}catch(e){}return r}}
// a primeira página da tabela é a que tem o seu clube
function cmpJumpMe(k){const pg=ui.querySelector(`.pg[data-k="${k}"]`);if(!pg)return;const items=[...pg.querySelectorAll('.pgb>.pi')],me=items.findIndex(i=>i.classList.contains('me'));if(me<0)return;
 const per=items.filter(i=>!i.hidden).length;if(!per)return;const p=Math.floor(me/per);if(p!==(PGS[k]|0)){PGS[k]=p;paginate()}}
{const _hg=ACT.hgrp;ACT.hgrp=v=>{if(v==='comp'&&HB.k!=='ucl'&&HB.k!=='wc'){try{const C=hctx();cmpOpen(cmpNext(C));ACT.htab('cmp');return}catch(e){console.error(e)}}return _hg(v)}}
{const _ht=ACT.htab;ACT.htab=v=>{try{if(HB.k!=='ucl'&&HB.k!=='wc'){const C=hctx();if(CMP_REDIR.includes(v)){const k=cmpRedirect(C,v);if(k&&cmpInfo(C,k)){cmpOpen(k);v='cmp'}}
  else if(v==='cmp'&&(HB.tab!=='cmp'||!HB.cmpK))cmpOpen(cmpNext(C));if(v==='rank'&&HB.rk!=='clb'&&HB.rk!=='sel')HB.rk='clb'}}catch(e){console.error(e)}return _ht(v)}}
ACT.cmpGo=v=>{const C=hctx();if(!cmpInfo(C,v))return;cmpOpen(v);HB.tab='cmp';renderHub()};
ACT.cmpOth=()=>{HB.cmpV='oth';HB.tab='cmp';renderHub()};
ACT.cmpRk=v=>{HB.cmpV='rk';HB.cmpRk=CMP_KINDS.includes(v)?v:'rt';PGS.cmr=0;renderHub(true)};
ACT.cmpRkK=v=>{HB.cmpRk=v;PGS.cmr=0;renderHub(true)};
ACT.cmpBack=()=>{HB.cmpV='main';HB._cmpJ=1;renderHub()};
// sub-abas do troféu: as suas competições sempre fixas, depois "Outras competições", calendário e rankings mundiais
{const _fx=fixHubNav;fixHubNav=function(){_fx();try{if(HB.k==='ucl'||HB.k==='wc')return;const sub=document.querySelector('.scr.hub .fsub');const g=hubGroups(HB.k).find(x=>x.k==='comp');
 if(!g||!g.tabs.includes(HB.tab))return;const C=hctx(),mine=cmpMine(C),cur=HB.tab==='cmp'?HB.cmpK:null,isOth=HB.tab==='cmp'&&(HB.cmpV==='oth'||(cur&&!mine.includes(cur)));
 const chips=mine.map(k=>{const I=cmpInfo(C,k);if(!I)return'';return`<button class="cmc ${HB.tab==='cmp'&&cur===k&&HB.cmpV!=='oth'?'sel':''}" data-act="cmpGo" data-v="${k}" style="${cmpVars(I)}"><img src="logos/${I.logo}.png" alt=""><span>${esc(I.name)}</span></button>`}).join('');
 const curI=isOth&&HB.cmpV!=='oth'&&cur?cmpInfo(C,cur):null;
 const oth=`<button class="cmc oth ${isOth?'sel':''}" data-act="cmpOth">${ico('grid')}<span>${t('cmpOthers')}${curI?`: <b>${esc(curI.name)}</b>`:''}</span></button>`;
 const rest=g.tabs.filter(x=>x!=='cmp').map(x=>`<button class="${x===HB.tab?'sel':''}" data-act="htab" data-v="${x}">${t(x==='rank'?'cmpWorldRk':'tab_'+x)}</button>`).join('');
 const html=`<div class="cmcs">${chips}${oth}</div><i class="cmsep"></i>${rest}`;
 if(sub){sub.innerHTML=html;sub.classList.add('cmsub')}else{const nav=document.querySelector('.scr.hub .htabs');if(nav){nav.insertAdjacentHTML('afterend',`<div class="fsub cmsub">${html}</div>`);document.querySelector('.scr.hub').classList.add('hasfsub')}}
 paginate();if(HB.tab==='cmp'&&HB.cmpV!=='rk'&&HB.cmpV!=='oth')cmpJumpMe('cmt')}catch(e){console.error(e)}}}
// visual da competição aberta (Champions, Europa e Conference no visual escuro; ligas e copas no claro com a cor delas)
{const _tc=thCompOfHub;thCompOfHub=function(){try{if(HB.tab==='cmp'&&HB.k!=='ucl'&&HB.k!=='wc'){const C=hctx(),I=HB.cmpV!=='oth'&&cmpInfo(C,HB.cmpK);
 if(I){if(I.type==='ue')return I.k;if(I.type==='cup')return'cup';return'lg:'+I.k}return'lg:'+cmpMyLg(C)}}catch(e){}return _tc()}}
// Android: o voltar sai dos rankings e de "Outras competições" antes de sair do hub
{const _sb=window.sgBack;window.sgBack=function(){try{if(ui.classList.contains('on')&&document.querySelector('#ui .scr.hub')&&HB.tab==='cmp'&&HB.cmpV&&HB.cmpV!=='main'&&!document.querySelector('#advx:not([hidden]),#capov,#bdo,#optl')){ACT.cmpBack();return true}}catch(e){}return _sb?_sb():false}}

[['tab_cmp','Competições','Competitions','Competiciones','Compétitions','Competizioni','Wettbewerbe'],
 ['cmpOthers','Outras competições','Other competitions','Otras competiciones','Autres compétitions','Altre competizioni','Andere Wettbewerbe'],
 ['cmpOthersSub','Veja como está o resto do mundo','See how the rest of the world is doing','Mira cómo va el resto del mundo','Regarde où en est le reste du monde','Guarda come va il resto del mondo','So läuft es im Rest der Welt'],
 ['cmpLeagues','Ligas','Leagues','Ligas','Championnats','Campionati','Ligen'],['cmpCupsUe','Copas e UEFA','Cups and UEFA','Copas y UEFA','Coupes et UEFA','Coppe e UEFA','Pokale und UEFA'],
 ['cmpT_rt','Melhores notas','Top ratings','Mejores notas','Meilleures notes','Migliori voti','Beste Noten'],['cmpT_g','Artilharia','Top scorers','Goleadores','Buteurs','Marcatori','Torjäger'],
 ['cmpT_a','Assistências','Assists','Asistencias','Passes décisives','Assist','Vorlagen'],['cmpT_cs','Jogos sem sofrer gol','Clean sheets','Porterías a cero','Clean sheets','Porta inviolata','Zu-null-Spiele'],
 ['cmpT_ga','Menos gols sofridos','Fewest goals conceded','Menos goles encajados','Moins de buts encaissés','Meno gol subiti','Wenigste Gegentore'],
 ['cmpK_rt','Notas','Ratings','Notas','Notes','Voti','Noten'],['cmpK_g','Gols','Goals','Goles','Buts','Gol','Tore'],['cmpK_a','Assistências','Assists','Asistencias','Passes D.','Assist','Vorlagen'],
 ['cmpK_cs','Sem sofrer gol','Clean sheets','Sin encajar','Clean sheets','Porta inviolata','Zu null'],['cmpK_ga','Menos sofridos','Least conceded','Menos encajados','Moins encaissés','Meno subiti','Wenigste Gegentore'],
 ['cmpDraw','Sorteio','Draw','Sorteo','Tirage','Sorteggio','Auslosung'],
 ['cmpAllRk','Todos os rankings','All rankings','Todos los rankings','Tous les classements','Tutte le classifiche','Alle Ranglisten'],
 ['cmpWorldRk','Rankings mundiais','World rankings','Rankings mundiales','Classements mondiaux','Ranking mondiali','Weltranglisten'],
 ['cmpNext','Seu próximo jogo','Your next match','Tu próximo partido','Ton prochain match','La tua prossima partita','Dein nächstes Spiel'],
 ['cmpLeader','Líder','Leader','Líder','Leader','Capolista','Tabellenführer'],
 ['cmpPos','{0}º lugar · {1} pts','#{0} · {1} pts','{0}º · {1} pts','{0}e · {1} pts','{0}º posto · {1} pt','Platz {0} · {1} Pkt'],
 ['cmpNoData','Ainda sem jogos nesta temporada','No matches yet this season','Aún sin partidos esta temporada','Pas encore de match cette saison','Ancora nessuna partita in questa stagione','Noch keine Spiele in dieser Saison'],
 ['cmpCupOf','Copa nacional · {0}','National cup · {0}','Copa nacional · {0}','Coupe nationale · {0}','Coppa nazionale · {0}','Landespokal · {0}'],
 ['cmpPlayer','Jogador','Player','Jugador','Joueur','Giocatore','Spieler'],
 ['cmpRtS','Nota','Rating','Nota','Note','Voto','Note'],['cmpGS','Gols','Goals','Goles','Buts','Gol','Tore'],['cmpAS','Assist.','Assists','Asist.','Passes','Assist','Vorl.'],
 ['cmpCsS','Sem sofrer','Clean','A cero','Clean','Inviolata','Zu null'],['cmpGaS','Sofridos','Conceded','Encajados','Encaissés','Subiti','Gegentore'],
 ['cmpUp','Acesso','Promotion','Ascenso','Montée','Promozione','Aufstieg'],['cmpPlayoff','Playoff','Play-off','Playoff','Barrages','Playoff','Relegation'],
 ['cmpEuro','Europa','Europe','Europa','Europe','Europa','Europa'],
 ['cmpRkNote_rt','Nota média de quem jogou ao menos 40% dos jogos da competição.','Average rating of players who played at least 40% of the matches.','Nota media de quien jugó al menos el 40% de los partidos.','Note moyenne des joueurs ayant disputé au moins 40 % des matchs.','Voto medio di chi ha giocato almeno il 40% delle partite.','Durchschnittsnote (mindestens 40 % der Spiele).'],
 ['cmpRkNote_g','Gols marcados na competição nesta temporada.','Goals scored in this competition this season.','Goles marcados en la competición esta temporada.','Buts marqués dans la compétition cette saison.','Gol segnati nella competizione in questa stagione.','Tore in diesem Wettbewerb in dieser Saison.'],
 ['cmpRkNote_a','Passes para gol na competição nesta temporada.','Assists in this competition this season.','Asistencias en la competición esta temporada.','Passes décisives dans la compétition cette saison.','Assist nella competizione in questa stagione.','Vorlagen in diesem Wettbewerb in dieser Saison.'],
 ['cmpRkNote_cs','Goleiros: jogos em que o time não sofreu gol.','Goalkeepers: matches without conceding.','Porteros: partidos sin encajar goles.','Gardiens : matchs sans encaisser de but.','Portieri: partite senza subire gol.','Torhüter: Spiele ohne Gegentor.'],
 ['cmpRkNote_ga','Goleiros com ao menos metade dos jogos, pela média de gols sofridos por jogo.','Goalkeepers with at least half the matches, by goals conceded per match.','Porteros con al menos la mitad de los partidos, por media de goles encajados.','Gardiens ayant joué au moins la moitié des matchs, par buts encaissés par match.','Portieri con almeno metà delle partite, per media gol subiti.','Torhüter mit mindestens der Hälfte der Spiele, nach Gegentoren pro Spiel.']].forEach(a=>K(...a));
