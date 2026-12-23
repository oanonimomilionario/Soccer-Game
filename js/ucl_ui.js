// SoccerGame — Champions League: abertura em vídeo, jogos nas carreiras, aba da competição e modo copa
TI.ucl='<path d="M32 5l7.4 15.1 16.6 2.4-12 11.7 2.8 16.5L32 42.9 17.2 50.7 20 34.2 8 22.5l16.6-2.4z"/><circle cx="32" cy="56" r="4"/>';
for(const k of['pc','mc','liga']){const a=TABS[k];if(!a.includes('ucl'))a.splice(a.indexOf('table')+1,0,'ucl')}
const RD_LBL=r=>t('cl_'+r);

/* ---------- abertura (vídeo) — toque duas vezes para pular ---------- */
function playIntro(cb){const ov=$('uclv'),v=$('uclvid');if(!ov||!v||S.uclIntro===false){cb();return}
 let done=false,last=0;const fin=()=>{if(done)return;done=true;v.pause();ov.hidden=true;ov.onpointerdown=null;v.onended=null;cb()};
 ov.hidden=false;v.currentTime=0;v.muted=!S.sound;ov.onpointerdown=e=>{e.preventDefault();const n=performance.now();if(n-last<380)fin();last=n};v.onended=fin;v.onerror=fin;
 const p=v.play();if(p&&p.catch)p.catch(()=>{v.muted=true;v.play().catch(fin)})}

/* ---------- carreiras: o jogo do usuário na Champions ---------- */
function clUserCtx(L){if(!L)return null;const w=L.w,club=L.team;
 if(typeof pc!=='undefined'&&pc&&pc.lg===L)return{club,xi:c=>xiFor('pc',w,c)};
 if(typeof mc!=='undefined'&&mc&&mc.lg===L)return{club,xi:c=>pickXI(w,c,mc.form,{manual:mc.xi})};
 return{club,xi:c=>pickXI(w,c,clubForm(c))}}
function myClEv(L){const C=L&&L.cl;if(!C||!C.teams.includes(L.team))return null;const e=clNextEv(C);if(!e)return null;const m=clMyMatch(C,e,L.team);return m?{e,m}:null}
function clEvLbl(e){return e.k==='lp'?t('clMd',e.i+1):RD_LBL(e.k)+(e.k==='f'||CL_ONE?'':' · '+t(e.leg===1?'leg1':'leg2'))}
function clMatchPanel(C,cm){const{e,m}=cm,club=C.club,home=m.a===club,opp=home?m.b:m.a;let agg='';
 if(m.decide&&e.k!=='f'&&!CL_ONE){const[s,u]=aggOf(m.tie),mine=m.tie.s===club?s:u,oth=m.tie.s===club?u:s;agg=`<div class="tag">${t('aggFirst',mine,oth)}</div>`}
 const out=C.k==='pc'&&ccStat()==='out';
 return pnl(null,`<div class="clh"><img src="logos/${CL_LOGO}.png" alt=""><div><b>${CL_NAME}</b><small>${clEvLbl(e)} · ${fmtD(e.d,{weekday:'short',day:'numeric',month:'short'})}</small></div></div>
  <div class="vsx"><div class="tmx"><span class="crx">${chip(TEAMS[club])}</span><b>${TEAMS[club].s}</b></div><div class="mid">×</div><div class="tmx"><span class="crx">${chip(TEAMS[opp])}</span><b>${TEAMS[opp].s}</b></div></div>
  <p class="note">${e.k==='f'?t('neutral'):home?t('home'):t('away')} · ${t('clubStrength')} ${Math.round(clubStr(C.w,club))}×${Math.round(clubStr(C.w,opp))}</p>${agg}
  ${out?`<div class="tag dn">${t('ccOutMsg')}</div>${btn(t('simulate'),'clSim',{cls:'p big w',ico:'sim'})}`:`<div class="row">${btn(t('play'),'clPlay',{cls:'p big',ico:'play',sub:C.k==='pc'&&ccStat()==='sub'?t('ccSubSub'):t('withIntro'),af:true})}${btn(t('simulate'),'clSim',{ico:'sim',cls:'big simb'})}</div>`}`,{cls:'grow clp'})}
// depois de um jogo da Champions do usuário: nota, confiança e notícia
function clAfter(C,res,prt,cs){const{k,L,club,w}=C;addNews(L,'nRes',TEAMS[res.a].s,res.ga,res.gb,TEAMS[res.b].s);let ex='';
 if(k==='pc'){const d=w.pl.me,on=res.rt&&res.rt.me!=null;if(on){const rt=res.rt.me,old=Math.floor(d.o);d.o=clamp(d.o+growth(d,(rt-6.4)*.2),45,95);pc.car.ap++;const g=res.ev.filter(e=>e.p==='me').length,a=res.ev.filter(e=>e.as==='me').length;pc.car.g+=g;pc.car.a+=a;
   const cc=ccAfter(w,cs||ccStat(),rt);ex=`<div class="pcard"><div class="ovr" style="background:${rtColor(rt)};color:#0b1220"><b>${rt.toFixed(1)}</b><small style="color:inherit">${t('sRating')}</small></div><div class="pinfo"><b>${esc(pc.name)}</b><small>${t('ratingLine',rt.toFixed(1),g,a)}</small>${Math.floor(d.o)>old?`<small class="up">${t('ovrUp',Math.floor(d.o))}</small>`:''}</div></div>`+ccLine(cc)+(prt?rtSummary(prt.log):'')}}
 if(k==='mc'){const home=res.a===club,gf=home?res.ga:res.gb,ga=home?res.gb:res.ga;mc.conf=clamp(mc.conf+(gf>ga?3:gf<ga?-2:0),0,100)}
 const st=clStage(L.cl,club);if(st)ex+=`<p class="note">${t('clNow')}: <b>${clStageLbl(st)}</b></p>`;return ex}
function clAfterSim(L,r){}
function clStageLbl(st){if(st==='ch')return t('champion');if(st.startsWith('out_'))return t('clOut',st==='out_lp'?t('cl_lp'):RD_LBL(st.slice(4)));return st==='lp'?t('cl_lp'):RD_LBL(st)}
ACT.clPlay=()=>{const C=HB.k==='ucl'?uclCtx():hctx(),{k,L,club,w}=C,cm=myClEv(L);if(!cm)return;const{e,m}=cm,home=m.a===club,opp=home?m.b:m.a;
 const cs=k==='pc'?ccStat():null;if(cs==='out')return;const ctx=clUserCtx(L);
 w._comp=CL_KEY;const f0=k==='mc'?mc.form:clubForm(club),f1=clubForm(opp),xi0=ctx.xi(club),xi1=pickXI(w,opp,f1);RER=null;w._comp=null;
 const lu0=xi0.map(id=>pcard(w,id));let xs0=xi0,start=null;if(cs==='sub'){const em=60+((rnd()*11)|0),si=subSlot(w,xi0,f0);lu0[si]=pcard(w,'me');xs0=[...xi0,'me'];start=preGoals(w,home,xi0,xi1,em)}
 let agg=null;if(m.decide&&e.k!=='f'&&!CL_ONE){const[s,u]=aggOf(m.tie);agg=m.tie.s===club?[s,u]:[u,s]}
 const cpos=c=>{if(e.k!=='lp')return clEvLbl(e);if(!L.cl.lr.length)return CL_NAME;return clTable(L.cl).findIndex(r=>r.i===c)+1+'º · '+CL_NAME};
 const pre=preFor(w,xi0,xi1,CL_NAME+' · '+clEvLbl(e),[cpos(club),cpos(opp)],L.season);
 playIntro(()=>{playMatch(club,opp,{form0:f0,form1:f1,style0:k==='mc'?mc.style:'bal',lu0,lu1:xi1.map(id=>pcard(w,id)),proId:k==='pc'?'me':null,start,knock:!!m.decide,agg,pre},r=>{
  const rt={};for(const[pid,tm,st]of r.pst)rt[pid]=rateFromStats(w,pid,st,tm===0?r.ga:r.gb,tm===0?r.gb:r.ga);if(r.prt)rt.me=r.prt.v;
  const ev=r.goals.map(g=>({t:(g.t===0)===home?0:1,p:g.pid,as:g.apid,m:g.m}));
  const rr=home?{a:club,b:opp,ga:r.ga,gb:r.gb,pa:r.pa,pb:r.pb,ev}:{a:opp,b:club,ga:r.gb,gb:r.ga,pa:r.pb,pb:r.pa,ev};
  rr.cards=(r.cards||[]).map(c=>({t:(c.t===0)===home?0:1,p:c.pid,c:c.c,m:c.m}));applyResult(w,rr,home?[xs0,xi1]:[xi1,xs0],rt,CL_SK);clRunEvent(L,e,rr,ctx);clNews(L,e);
  const ex=k==='ucl'?uclEx(L):clAfter(C,rr,r.prt,cs);r.motm=rr.motm!=null?pname(w,rr.motm)+' · '+rr.rt[rr.motm].toFixed(1):null;
  persist();resultScreen(r,null,()=>k==='ucl'?uclHub():openHub(k,'home'),false,ex)});M.back=()=>k==='ucl'?uclHub():openHub(k)})};
ACT.clSim=()=>{const C=HB.k==='ucl'?uclCtx():hctx(),{k,L,club,w}=C,cm=myClEv(L);if(!cm)return;const ctx=clUserCtx(L),out=clRunEvent(L,cm.e,null,ctx);clNews(L,cm.e);
 const res=out[0];const ex=k==='ucl'?uclEx(L):clAfter(C,res,null,k==='pc'?ccStat():null);persist();resultScreen(clubView(w,res,club),null,()=>k==='ucl'?uclHub():openHub(k,'home'),true,ex)};

/* ---------- aba "Champions" ---------- */
function clLists(C,L,club,mode){const cl=L.cl;HB.cl=HB.cl||(CL_ONE?'ko':'lp');if(CL_ONE&&HB.cl==='lp')HB.cl='ko';const v=HB.cl,w=L.w;
 const seg=`<div class="seg">${(CL_ONE?['ko','fx','top','ast']:['lp','ko','fx','top','ast']).map(x=>`<button class="${v===x?'sel':''}" data-act="clTab" data-v="${x}">${t('clv_'+x)}</button>`).join('')}</div>`;
 const st=clStage(cl,club);const head=`<div class="row rkh"><div class="clh sm"><img src="logos/${CL_LOGO}.png" alt=""><small>${st?clStageLbl(st):t('clNotIn')}</small></div>${seg}${pgc('cl')}</div>`;
 let body='';
 if(v==='lp'){const tb=clTable(cl),items=tb.map((r,i)=>lrow([i+1,`${chip(TEAMS[r.i])}${tn(r.i)}`,r.j,r.gp-r.gc,`<b>${r.p}</b>`],{cls:`${r.i===club?'me':''} ${i<8?'z1':i<24?'z2':'z3'}`}));
  body=pgList('cl',items,{col:true,c2:true,cls:'c2s',head:lhead(['#',t('thTeam'),'J','SG',t('thPts')],true)}).replace('class="pgb"','class="pgb" style="--gc:26px minmax(0,1fr) 26px 34px 36px"').replace(/class="lhh"/,'class="lhh" style="--gc:26px minmax(0,1fr) 26px 34px 36px"')}
 else if(v==='ko'){const items=[];for(const r of CL_RD){const R=cl.ko[r];if(!R)continue;
   for(const t_ of R){const a1=t_.l1,a2=t_.l2;let sc='–';if(r==='f'||CL_ONE){if(a1)sc=`${a1.ga}–${a1.gb}${a1.pa!=null?` (${a1.pa}–${a1.pb})`:''}`}else if(a1){const s=a1.gb+(a2?a2.ga:0),u=a1.ga+(a2?a2.gb:0);sc=`${s}–${u}${a2&&a2.pa!=null?` (${a2.pa}–${a2.pb})`:''}`}
    items.push(lrow([RD_LBL(r),`<span class="${t_.w===t_.s?'win':''}">${chip(TEAMS[t_.s])}${TEAMS[t_.s].s}</span>`,`<b>${sc}</b>`,`<span class="${t_.w===t_.u?'win':''}">${chip(TEAMS[t_.u])}${TEAMS[t_.u].s}</span>`],{cls:t_.s===club||t_.u===club?'me':''}))}}
  body=items.length?pgList('cl',items,{col:true,c2:true,cls:'c2s'}).replace('class="pgb"','class="pgb kog" style="--gc:62px minmax(0,1fr) 70px minmax(0,1fr)"'):`<p class="note">${t('clKoWait')}</p>`}
 else if(v==='fx'){const items=[];for(const e of cl.ev){let m=null;if(e.k==='lp')m=cl.lp&&cl.lp[e.i].find(x=>x.includes(club))?{a:cl.lp[e.i].find(x=>x.includes(club))[0],b:cl.lp[e.i].find(x=>x.includes(club))[1]}:null;else if(cl.ko[e.k]){const tt=cl.ko[e.k].find(x=>x.s===club||x.u===club);if(tt){const[a,b]=clLegTeams(tt,e.leg,e.k);m={a,b,tie:tt}}}
   if(!m)continue;let res=null;if(e.k==='lp')res=(cl.lr[e.i]||[]).find(x=>x.a===m.a&&x.b===m.b);else res=e.k==='f'?m.tie.l1:e.leg===1?m.tie.l1:m.tie.l2;
   const opp=m.a===club?m.b:m.a;items.push(lrow([fmtD(e.d,{day:'2-digit',month:'2-digit'}),clEvLbl(e),`${chip(TEAMS[opp])}${tn(opp)}`,m.a===club?t('hS'):t('aS'),res?`<b>${m.a===club?res.ga+'–'+res.gb:res.gb+'–'+res.ga}</b>`:'–'],{}))}
  body=items.length?pgList('cl',items).replace('class="pgb"','class="pgb" style="--gc:44px 96px minmax(0,1fr) 26px 44px"'):`<p class="note">${cl.teams.includes(club)?t('clFxWait'):t('clNotIn')}</p>`}
 else{const kd=v==='ast'?'a':'g',rows=clTop(w,cl.teams,kd,40),items=rows.map((r,i)=>lrow([i+1,`${chip(TEAMS[r.c]||TEAMS[0])}${esc(r.n)}`,r.ap,`<b>${r.v}</b>`],{cls:r.id==='me'?'me':''}));
  body=items.length?pgList('cl',items,{col:true,c2:true,cls:'c2s',head:lhead(['#',t('player'),t('thP'),t(kd==='a'?'rkv_a':'rkv_g')],true)}).replace('class="pgb"','class="pgb" style="--gc:28px minmax(0,1fr) 34px 44px"').replace(/class="lhh"/,'class="lhh" style="--gc:28px minmax(0,1fr) 34px 44px"'):`<p class="note">${t('noGames')}</p>`}
 return pnl(null,head+body,{cls:'grow'})}
TABF.ucl=C=>({b:C.L.cl?clLists(C,C.L,C.club):pnl(null,`<p class="note">${t('clNotIn')}</p>`)});
ACT.clTab=v=>{HB.cl=v;PGS.cl=0;if(HB.k==='ucl')uclHub(true);else renderHub(true)};

/* ---------- modo copa: Champions League ---------- */
function newUclCamp(team){const w=newWorld();mkInit(w,2026,[]);const L={mode:'ucl',team,season:2026,w,news:[],done:false};L.cl=newCL(2026,CL_START,w);return L}
function uclCtx(){return{k:'ucl',L:camp,club:camp.team,w:camp.w}}
function uclEx(L){const st=clStage(L.cl,L.team);return st?`<div class="verdict ${st.startsWith('out_')?'bad':''}">${clStageLbl(st)}</div>`:''}
function uclHub(keep){HB.k='ucl';RER=()=>uclHub(true);const L=camp,C=uclCtx(),cl=L.cl,club=L.team,cm=myClEv(L),nx=clNextEv(cl),st=clStage(cl,club);
 let a;if(nx&&isDraw(nx))a=clDrawPanel(C,nx);else if(cm)a=clMatchPanel(C,cm);
 else if(nx)a=pnl(null,`<div class="clh"><img src="logos/${CL_LOGO}.png" alt=""><div><b>${CL_NAME}</b><small>${clEvLbl(nx)} · ${fmtD(nx.d,{day:'numeric',month:'short'})}</small></div></div><div class="verdict ${st&&st.startsWith('out_')?'bad':''}">${clStageLbl(st)}</div><p class="note">${t('clWaitNext')}</p>${btn(t('clAdvance'),'uclAdv',{cls:'p big w mt-auto',ico:'sim'})}`,{cls:'grow clp'});
 else{L.done=true;a=pnl(null,`<div class="clh"><img src="logos/${CL_LOGO}.png" alt=""><div><b>${CL_NAME}</b><small>${seasonLbl(cl.season)}</small></div></div><div class="verdict ${cl.ch===club?'':'bad'}">${cl.ch===club?t('champion'):clStageLbl(st)}</div><div class="tag">${t('lifted',tn(cl.ch))}</div>${btn(t('clNew'),'uclNew',{cls:'p big w mt-auto',chev:true})}`,{cls:'grow clp'})}
 const b=clLists(C,L,club);
 scr(layout({title:'Champions League '+seasonLbl(cl.season),back:'menu',stage:'g12',body:a+b}),{cls:'sub',keep:!!keep})}
ACT.uclAdv=()=>{const L=camp,cl=L.cl;let e=clNextEv(cl);while(e&&!clMyMatch(cl,e,L.team)&&!isDraw(e)){clRunEvent(L,e,null,null);clNews(L,e);e=clNextEv(cl)}persist();uclHub()};
ACT.uclNew=()=>{camp=newUclCamp(camp.team);persist();uclHub()};
ACT.mUcl=()=>{if(camp&&camp.mode==='ucl'&&!camp.done)uclHub();else ACT.setup('ucl')};

/* ---------- calendário: jogos conhecidos da Champions, anúncio e sorteios ---------- */
function clCalMap(L,club){const C=L.cl,o={};if(!C)return o;const ins=C.teams.includes(club),cur=curDate(L);
 for(const e of C.ev){if(isDraw(e)){const lbl=t('drw_'+e.k);o[e.d]={draw:1,html:`<em class="dr">${ico('ucl')}</em>`,up:lrow([fmtD(e.d,{day:'numeric',month:'short'}),`<img class="cr" src="logos/${CL_LOGO}.png" alt="">`,lbl,''],{cls:'clrow'})};continue}
  if(!ins)continue;let m=null,res=null;
  if(e.k==='lp'){if(!C.lp)continue;const f=C.lp[e.i].find(x=>x.includes(club));if(!f)continue;m={a:f[0],b:f[1]};res=(C.lr[e.i]||[]).find(x=>x.a===m.a&&x.b===m.b)}
  else{const R=C.ko[e.k];if(!R)continue;const tt=R.find(x=>x.s===club||x.u===club);if(!tt)continue;const[a,b]=clLegTeams(tt,e.leg,e.k);m={a,b};res=e.k==='f'||e.leg===1?tt.l1:tt.l2}
  const opp=m.a===club?m.b:m.a;let html;
  if(res){const gf=m.a===club?res.ga:res.gb,ga=m.a===club?res.gb:res.ga,c=gf>ga?'W':gf<ga?'L':'D';html=`<em class="f${c}">${gf}-${ga}</em>`}
  else html=`${chip(TEAMS[opp])}<em class="h">${typeof CFG_NOW!=='undefined'&&CFG_NOW.short||'UCL'}</em>`;
  o[e.d]={html,up:res?null:lrow([fmtD(e.d,{day:'numeric',month:'short'}),chip(TEAMS[opp]),`${tn(opp)} <small class="note">· ${clEvLbl(e)}</small>`,m.a===club?t('hShort'):t('aShort')],{cls:'clrow'})}}
 return o}
function clDrawDue(L,before){const e=myClDraw(L);return!!(e&&e.d<before)}
function clDrawPanel(C,e){const L=C.L,ins=L.cl.teams.includes(C.club);
 return pnl(null,`<div class="clh"><img src="logos/${CL_LOGO}.png" alt=""><div><b>${CL_NAME}</b><small>${fmtD(e.d,{weekday:'short',day:'numeric',month:'long'})}</small></div></div>
  <div class="drbig"><img class="drlogo" src="logos/${CL_LOGO}.png" alt=""><b>${t('drw_'+e.k)}</b></div><p class="note">${t('drwSub_'+e.k)}</p>
  ${btn(t(e.k==='ann'?'drwSeeAnn':'drwSee'),'clDraw',{cls:'p big w mt-auto',ico:'play',af:true})}`,{cls:'grow clp'})}
ACT.clDraw=()=>{const C=HB.k==='ucl'?uclCtx():hctx(),L=C.L,e=HB.k==='ucl'?clNextEv(L.cl):myClDraw(L);if(!e||!isDraw(e))return;
 clRunEvent(L,e,null,null);clNews(L,e);persist();drawScreen(C,e)};
function drawScreen(C,e){RER=null;const L=C.L,cl=L.cl,club=C.club,ins=cl.teams.includes(club),it=(h,i,cls='',sp=.045,o=.3)=>`<span class="dri ${cls}" style="--i:${i};--s:${sp}s;--o:${o}s">${h}</span>`;
 const crest=(i,k)=>it(`${chip(TEAMS[i])}<small>${TEAMS[i].s}</small>`,k,i===club?'me':'');let left='',right='';
 if(e.k==='ann'){const groups=[...LG_KEYS,'ot'];let k=0;
  left=pnl(t('drw_ann'),groups.map(g=>`<div class="drg"><h4>${GROUPS[g].n}</h4><div class="drc">${cl.teams.filter(i=>lgOf(i)===g).map(i=>crest(i,k++)).join('')}</div></div>`).join(''),{cls:'grow'});
  right=pnl(null,`<div class="verdict ${ins?'':'bad'} dri" style="--i:${k+4}">${ins?t('clInYes',tn(club)):t('clInNo',tn(club))}</div><p class="note">${t('drwSub_ann')}</p>`,{cls:'grow'})}
 else if(e.k==='dlp'){let k=0;left=pnl(t('drw_dlp'),`<div class="drpots">${cl.pots.map((p,pi)=>`<div><h4>${t('pot',pi+1)}</h4><div class="drc">${p.map(i=>crest(i,k++)).join('')}</div></div>`).join('')}</div>`,{cls:'grow'});
  const base=k+1;if(ins){const rows=cl.lp.map((d,mi)=>{const f=d.find(x=>x.includes(club)),opp=f[0]===club?f[1]:f[0],ev=cl.ev.find(x=>x.k==='lp'&&x.i===mi);return it(`<i>${fmtD(ev.d,{day:'2-digit',month:'2-digit'})}</i>${chip(TEAMS[opp])}<b>${tn(opp)}</b><em>${f[0]===club?t('hShort'):t('aShort')}</em>`,mi,'drow',.55,.3+base*.045+.4)});
   right=pnl(t('clOpp',TEAMS[club].s),rows.join(''),{cls:'grow'})}else right=pnl(null,`<p class="note">${t('clNotIn')}</p>`,{cls:'grow'})}
 else{const R=e.k==='dpo'?cl.ko.po:cl.ko.r16,rows=R.map((tt,i)=>it(`${chip(TEAMS[tt.s])}<b>${TEAMS[tt.s].s}</b><em>×</em><b>${TEAMS[tt.u].s}</b>${chip(TEAMS[tt.u])}`,i,`drow tie ${tt.s===club||tt.u===club?'me':''}`,.5));
  left=pnl(t('drw_'+e.k),`<div class="drties">${rows.join('')}</div>`,{cls:'grow'});
  right=pnl(null,`<p class="note">${t('drwSub_'+e.k)}</p>${ins?`<div class="verdict dri" style="--i:${R.length+1};--s:.5s">${clStageLbl(clStage(cl,club)||'lp')}</div>`:''}`,{cls:'grow'})}
 scr(layout({title:CL_NAME+' · '+t('drawW'),back:'drawBack',stage:'g21',body:left+right}),{cls:'sub drawscr'})}
ACT.drawBack=()=>{if(HB.k==='ucl')uclHub();else openHub(HB.k,'home')};
