// SoccerGame — Copa do Mundo: modo copa (escolha uma das 48 seleções) e a Copa dentro das carreiras
ICON.wc=ICON.cup;
function newWcCamp(team,year){const w=newWorld();const C=newWc(w,year||2026,team);C.w=w;return C}
function wcCtx(){return{k:'wc',L:camp,club:camp.team,w:camp.w}}
const WCL=k=>t('wc_'+k);
function wcHead(C){return`<div class="clh"><img src="logos/wc26.png" alt=""><div><b>${t('wcName')} ${C.year}</b><small>${WCL(C.stage==='done'?'done':C.stage)}${C.stage!=='done'?' · '+fmtD(wcDate(C,C.stage),{day:'numeric',month:'short'}):''}</small></div></div>`}
function wcGroupOf(C,i){return C.groups.findIndex(g=>g.includes(i))}
function wcPosTxt(C,i){const gi=wcGroupOf(C,i);if(gi<0)return'';const tb=wcTable(C,gi),p=tb.findIndex(r=>r.i===i)+1;return t('wcGrpPos',GL[gi],p,tb[p-1].p)}
function wcSusp(C,w,i){return(C.sq[TEAMS[i].s]||[]).filter(id=>C.sus[id]&&C.sus[id].b>0).map(id=>pname(w,id))}
let WCX=null;
function wcHubFor(C,w,back){HB.k='wc';WCX={C,w,back};RER=()=>wcHubFor(C,w,back);const me=C.team,m=wcMine(C),st=wcStageOf(C,me);
 let a;
 if(m){const opp=m.a===me?m.b:m.a,sus=wcSusp(C,w,me),meBan=C.pro&&C.sus.me&&C.sus.me.b>0;
  a=pnl(null,`${wcHead(C)}<div class="vsx"><div class="tmx"><span class="crx">${chip(TEAMS[me])}</span><b>${TEAMS[me].s}</b></div><div class="mid">×</div><div class="tmx"><span class="crx">${chip(TEAMS[opp])}</span><b>${TEAMS[opp].s}</b></div></div>
   <p class="note">${C.stage.startsWith('g')?wcPosTxt(C,me)+' · ':''}${t('neutral')}</p>${sus.length?`<div class="tag dn">${t('susOut')}: ${esc(sus.join(', '))}</div>`:''}
   ${meBan?`<div class="tag dn">${t('susMe')}</div>${btn(t('simulate'),'wcSim',{cls:'p big w',ico:'sim'})}`:`<div class="row">${btn(t('play'),'wcPlay',{cls:'p big',ico:'play',sub:t('withLineups'),af:true})}${btn(t('simulate'),'wcSim',{ico:'sim',cls:'big simb'})}</div>`}`,{cls:'grow clp'})}
 else if(!C.done)a=pnl(null,`${wcHead(C)}<div class="verdict ${String(st).startsWith('out')?'bad':''}">${WCL(st)}</div><p class="note">${t('clWaitNext')}</p>${btn(t('wcAdvance'),'wcAdv',{cls:'p big w mt-auto',ico:'sim'})}`,{cls:'grow clp'});
 else a=pnl(null,`${wcHead(C)}<div class="verdict ${C.ch===me?'':'bad'}">${C.ch===me?t('wcChamp'):WCL(st)}</div><div class="tag">${t('lifted',tn(C.ch))}</div>${back?btn(t('continue'),'wcBack',{cls:'p big w mt-auto',chev:true}):btn(t('newCup'),'wcNew',{cls:'p big w mt-auto',chev:true})}`,{cls:'grow clp'});
 scr(layout({title:t('wcName')+' '+C.year,back:back?'wcBack':'modes',stage:'g12',body:a+wcLists(C,w,me)}),{cls:'sub',keep:true})}
function wcHub(){if(!camp||camp.mode!=='wc')return ACT.setup('copa');wcHubFor(camp,camp.w,null)}
function wcLists(C,w,me){HB.wcv=HB.wcv||'grp';const v=HB.wcv;
 const seg=`<div class="seg">${['grp','ko','top'].map(x=>`<button class="${v===x?'sel':''}" data-act="wcTab" data-v="${x}">${t('wcv_'+x)}</button>`).join('')}</div>`;
 const head=`<div class="row rkh">${seg}${pgc('wc')}</div>`;let body='';
 if(v==='grp'){const items=[],q3=new Set(C.q3?C.q3.map(g=>wcTable(C,g)[2].i):[]);C.groups.forEach((g,gi)=>wcTable(C,gi).forEach((r,k)=>items.push(lrow([k?'':`<b class="gl">${GL[gi]}</b>`,`${chip(TEAMS[r.i])}${TEAMS[r.i].s}`,r.j,r.gp-r.gc,`<b>${r.p}</b>`],{cls:`${r.i===me?'me':''} ${k<2?'z1':k===2&&(q3.has(r.i)||!C.q3)?'z2':''}`}))));
  const gc='--gc:22px minmax(0,1fr) 22px 30px 30px';body=pgList('wc',items,{col:true,c2:true,cls:'c2s',head:lhead(['',t('thTeam'),'J','SG',t('thPts')],true)}).replace('class="pgb"',`class="pgb" style="${gc}"`).replace(/class="lhh"/,`class="lhh" style="${gc}"`)}
 else if(v==='ko'){const items=[];for(const rd of WC_RD){const R=C.ko[rd];if(!R)continue;for(const m of R){const r=m.res,wn=r?wcWin(r):-1;
   items.push(lrow([t('wcs_'+rd),`<span class="${wn===m.a?'win':''}">${chip(TEAMS[m.a])}${TEAMS[m.a].s}</span>`,`<b>${r?`${r.ga}–${r.gb}${r.pa!=null?` (${r.pa}–${r.pb})`:''}`:'–'}</b>`,`<span class="${wn===m.b?'win':''}">${chip(TEAMS[m.b])}${TEAMS[m.b].s}</span>`],{cls:m.a===me||m.b===me?'me':''}))}}
  body=items.length?pgList('wc',items,{col:true}).replace('class="pgb"','class="pgb kog" style="--gc:74px minmax(0,1fr) 84px minmax(0,1fr)"'):`<p class="note">${t('wcKoWait')}</p>`}
 else{const rows=wcTop(C,w,40),items=rows.map((r,i)=>lrow([i+1,`${chip(TEAMS[r.c]||TEAMS[0])}${esc(r.n)}`,r.a,`<b>${r.g}</b>`],{cls:r.id==='me'?'me':''}));
  const gc='--gc:28px minmax(0,1fr) 34px 44px';body=items.length?pgList('wc',items,{col:true,c2:true,cls:'c2s',head:lhead(['#',t('player'),t('rkv_a'),t('rkv_g')],true)}).replace('class="pgb"',`class="pgb" style="${gc}"`).replace(/class="lhh"/,`class="lhh" style="${gc}"`):`<p class="note">${t('noGames')}</p>`}
 return pnl(null,head+body,{cls:'grow'})}
ACT.wcTab=v=>{HB.wcv=v;PGS.wc=0;if(RER)RER()};
function wcCur(){return WCX}
ACT.wcPlay=()=>{const{C,w,back}=wcCur(),me=C.team,m=wcMine(C);if(!m)return;const home=m.a===me,opp=home?m.b:m.a;RER=null;
 const xi0=wcXI(C,w,me,C.pro),xi1=wcXI(C,w,opp),ko=!C.stage.startsWith('g');
 const lbl=t('wcName')+' · '+WCL(C.stage),pos=C.stage.startsWith('g')?[wcPosTxt(C,me),wcPosTxt(C,opp)]:null;
 playMatch(me,opp,{knock:ko,form0:NAT_FORM,form1:NAT_FORM,lu0:wcCards(C,w,me,xi0),lu1:wcCards(C,w,opp,xi1),proId:C.pro&&xi0.includes(C.pro)?C.pro:null,pre:preFor(w,xi0,xi1,lbl,pos,C.year-1)},r=>{
  const ev=r.goals.map(g=>({t:(g.t===0)===home?0:1,p:g.pid,as:g.apid,m:g.m})),cards=(r.cards||[]).map(c=>({t:(c.t===0)===home?0:1,p:c.pid,c:c.c,m:c.m}));
  const rt={};for(const[pid,tm,st]of r.pst)rt[pid]=rateFromStats(w,pid,st,tm===0?r.ga:r.gb,tm===0?r.gb:r.ga);if(r.prt)rt.me=r.prt.v;
  const rr=home?{a:me,b:opp,ga:r.ga,gb:r.gb,pa:r.pa,pb:r.pb,ev,cards,xi:[xi0,xi1],rt}:{a:opp,b:me,ga:r.gb,gb:r.ga,pa:r.pb,pb:r.pa,ev,cards,xi:[xi1,xi0],rt};
  wcAfterUser(C,w,rr);persist();resultScreen(r,wcVerdict(C,me),()=>wcHubFor(C,w,back))});M.back=()=>wcHubFor(C,w,back)};
ACT.wcSim=()=>{const{C,w,back}=wcCur(),me=C.team,m=wcMine(C);if(!m)return;const r=wcSim(C,w,m.a,m.b,!C.stage.startsWith('g'));
 wcAfterUser(C,w,r);persist();const home=r.a===me,v={a:me,b:home?r.b:r.a,ga:home?r.ga:r.gb,gb:home?r.gb:r.ga,pa:r.pa==null?null:home?r.pa:r.pb,pb:r.pb==null?null:home?r.pb:r.pa,goals:r.ev.map(e=>({t:(e.t===0)===home?0:1,m:e.m,nm:pname(w,e.p),anm:e.as!=null?pname(w,e.as):''}))};
 resultScreen(v,wcVerdict(C,me),()=>wcHubFor(C,w,back),true)};
function wcAfterUser(C,w,rr){const st=C.stage;wcRound(C,w,rr);if(C.pro){const N=pc&&pc.nat;if(N){const g=(rr.ev||[]).filter(e=>e.p==='me').length,a=(rr.ev||[]).filter(e=>e.as==='me').length;if(rr.xi[0].includes('me')||rr.xi[1].includes('me')){N.caps++;N.g+=g;N.a+=a}}}}
function wcVerdict(C,me){const s=wcStageOf(C,me);return s==='champ'?t('wcChamp'):WCL(s)}
ACT.wcAdv=()=>{const{C,w,back}=wcCur();wcRound(C,w,null);persist();wcHubFor(C,w,back)};
ACT.wcNew=()=>{camp=newWcCamp(camp.team);persist();wcHub()};
ACT.wcBack=()=>{const{back}=wcCur();if(back){pcWcClose();return}ACT.modes()};
ACT.mCopa=()=>{if(camp&&camp.mode==='wc'&&!camp.done)wcHub();else ACT.setup('copa')};

/* ---------- Copa do Mundo nas carreiras (anos de Copa: 2030, 2034...) ---------- */
// fim da temporada 29/30: a Copa acontece antes da próxima temporada; o jogador convocado joga, os outros acompanham
function careerWc(L){const y=L.season+1;if(!isWcYear(y)||y===2026)return null;return y}
function wcSimCareer(L){const y=careerWc(L);if(!y||L.wcDone)return;const w=L.w,C=newWc(w,y,null);wcSimAll(C,w);L.wcDone={y,ch:C.ch,top:wcTop(C,w,1)[0]||null};
 addNews(L,'nWcChamp',tn(C.ch),y);const tp=L.wcDone.top;if(tp)addNews(L,'nWcTop',esc(tp.n),tp.g)}
function pcWcStart(){const L=pc.lg,w=L.w,y=careerWc(L),code=pbase(w,'me').nat;if(!y||!code)return false;const me=natIdx(code);
 const C=newWc(w,y,null);if(!C.groups.flat().includes(me))return false;C.team=me;C.pro=C.sq[code].includes('me')?'me':null;if(!C.pro){C.team=me}
 pc.wc=C;addNews(L,C.pro?'nWcCalled':'nWcNotCalled',tn(me),y);persist();return true}
function pcWcPanel(C){const L=C.L;const y=careerWc(L);if(!y||L.wcDone)return'';const W_=pc.wc;
 return pnl(null,`<div class="clh"><img src="logos/wc26.png" alt=""><div><b>${t('wcName')} ${y}</b><small>${W_?(W_.pro?t('wcCalledYou'):t('wcNotCalledYou')):t('wcSoon')}</small></div></div>${btn(W_&&W_.done?t('wcSeeEnd'):t('wcOpen'),'pcWc',{cls:'p w',chev:true})}`,{cls:'clp'})}
ACT.pcWc=()=>{if(!pc.wc&&!pcWcStart()){wcSimCareer(pc.lg);persist();openHub('pc','home');return}const C=pc.wc;if(!C.pro&&!C.done){wcSimAll(C,pc.lg.w)}wcHubFor(C,pc.lg.w,true)};
function pcWcClose(){const C=pc.wc,L=pc.lg;if(C&&!C.done){openHub('pc','home');return}if(C){L.wcDone={y:C.year,ch:C.ch,top:wcTop(C,L.w,1)[0]||null};addNews(L,'nWcChamp',tn(C.ch),C.year);if(C.ch===C.team&&C.pro){pc.trophies=pc.trophies||[];pc.trophies.push({k:'wc',y:C.year})}pc.wc=null}persist();openHub('pc','home')}

/* ---------- ganchos nas carreiras: Copa do Mundo no fim da temporada e suspensões ---------- */
const _hnext=ACT.hnext;
ACT.hnext=()=>{const C=hctx();
 if(C.k==='pc'&&careerWc(C.L)&&!C.L.wcDone){ACT.pcWc();return}
 if(C.k==='liga'&&careerWc(C.L)&&!C.L.wcDone)wcSimCareer(C.L);
 const wd=C.L.wcDone;_hnext();const L2=C.k==='liga'?camp:pc&&pc.lg;if(wd&&L2&&L2!==C.L){addNews(L2,'nWcChamp',tn(wd.ch),wd.y);if(wd.top)addNews(L2,'nWcTop',esc(wd.top.n),wd.top.g);persist()}};
const _mcNext=ACT.mcNext;
ACT.mcNext=v=>{const L=mc.lg;if(careerWc(L)&&!L.wcDone)wcSimCareer(L);const wd=L.wcDone;_mcNext(v);if(wd&&mc.lg!==L){addNews(mc.lg,'nWcChamp',tn(wd.ch),wd.y);if(wd.top)addNews(mc.lg,'nWcTop',esc(wd.top.n),wd.top.g);persist()}};
const _sep=seasonEndPanel;
seasonEndPanel=function(C){let h=_sep(C);const y=careerWc(C.L);if(y&&!C.L.wcDone&&C.k==='pc')h=h.replace(t('nextSeason'),t('wcName')+' '+y).replace(seasonLbl(C.L.season+1),pc.wc?(pc.wc.pro?t('wcCalledYou'):t('wcNotCalledYou')):t('wcSoon'));return h};
const _ccStat=ccStat;
ccStat=function(){const s=_ccStat();if(pc&&pc.lg){const w=pc.lg.w,cmp=w._comp||lgOf(pcClub());if(cmp&&isBan(w,cmp,'me'))return'out'}return s};
const _nmp=nextMatchPanel;
nextMatchPanel=function(C){let h=_nmp(C);const{w,club,k}=C,cmp=lgOf(club);if(!cmp)return h;
 if(k==='pc'&&isBan(w,cmp,'me'))h=h.split(t('ccOutMsg')).join(t('susMe'));
 const b=bannedOf(w,club,cmp).filter(n=>!(k==='pc'&&n===pname(w,'me')));if(b.length){const i=h.lastIndexOf('</section>');h=h.slice(0,i)+`<div class="tag dn">${t('susOut')}: ${esc(b.slice(0,4).join(', '))}${b.length>4?'…':''}</div>`+h.slice(i)}
 return h};
