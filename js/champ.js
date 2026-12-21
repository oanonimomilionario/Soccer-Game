// SoccerGame — capitão e vice (braçadeira nos jogos), anúncio do capitão no começo da temporada,
// e a festa de campeão: no apito final do jogo que garante o título os campeões pulam e se abraçam,
// os reservas entram de colete, os adversários lamentam, e o capitão levanta a taça.

/* ---------- capitão: o jogador mais importante do grupo; vice é o segundo ---------- */
function capScore(w,id){const d=w.pl[id];if(!d)return-1;const ap=(d.s?d.s[0]:0)+(d.cs?d.cs[0]:0);return d.o+(d.f-6.6)*2.5+clamp(d.a-21,0,9)*.6+Math.min(ap,30)*.06}
function capOf(w,club,season){w.capS=w.capS||{};const k=club+'|'+season,c=w.capS[k];if(c&&c.c1!=null&&w.pl[c.c1]&&w.pl[c.c1].c===club)return c;
 const ids=clubIds(w,club).filter(id=>w.pl[id]).sort((a,b)=>capScore(w,b)-capScore(w,a));const r={c1:ids[0]??null,c2:ids[1]??null};w.capS[k]=r;
 for(const x in w.capS)if(+x.split('|')[1]<season-1)delete w.capS[x];return r}
function capCtx(){try{const C=hctx();return C&&C.L&&C.L.mode==='liga'?C:null}catch(e){return null}}
function capRefresh(){if(!M||M.demo)return;const C=capCtx();
 for(let t=0;t<2;t++){const P=M.tp[t].filter(p=>!p.off);for(const p of M.tp[t])p.cap=false;if(!P.length)continue;let pick=null;
  if(C&&M.teams[t].i!=null&&TEAMS[M.teams[t].i].g){const c=capOf(C.w,M.teams[t].i,C.L.season);pick=P.find(p=>p.pid===c.c1)||P.find(p=>p.pid===c.c2)}
  if(!pick)pick=P.slice().sort((a,b)=>(b.o||0)-(a.o||0))[0];pick.cap=true}}
{const _nm=newMatch;newMatch=function(...a){const r=_nm(...a);try{capRefresh()}catch(e){}return r}}
{const _st=step;step=function(dt){if(M&&M.state==='celeb'){titleCelebStep(dt);return}_st(dt);if(M&&!M.demo&&M.stepN%30===0)try{capRefresh()}catch(e){}}}

// anúncio do capitão nos primeiros dias da temporada (só para o seu clube)
{const _r=renderHub;renderHub=function(...a){const r=_r(...a);try{const C=capCtx();if(C&&!ADV&&!ARR.on&&!$('arr').innerHTML&&!$('bdo')&&!$('capov')&&C.L.capShown!==C.L.season&&hubToday(C.L)<=isoAdd(C.L.dates[0],10)){C.L.capShown=C.L.season;const c=capOf(C.w,C.club,C.L.season);
  if(c.c1!=null){addNews(C.L,'nCap',esc(pname(C.w,c.c1)),c.c2!=null?esc(pname(C.w,c.c2)):'-');persist();capShow(C,c)}}}catch(e){console.error(e)}return r}}
function capShow(C,c){const w=C.w,T=TEAMS[C.club],kit={c1:T.c1,c2:T.c2,s:T.s,logo:T.logo,kit:T.kit},ov=document.createElement('div');ov.id='capov';ov.className='capov';
 const one=(id,lbl,big)=>`<div class="capc ${big?'big':''}"><span class="capb">${bustSVG(plook(w,id),kit,big?96:60)}<i class="cband">C</i></span><small>${lbl}</small><b>${esc(pname(w,id))}</b><em>${Math.floor(w.pl[id].o)} · ${posS(pbase(w,id).pos)}</em></div>`;
 ov.innerHTML=`<div class="capbox"><div class="caph">${chip(T)}<div><small>${t('capSeason',seasonLbl(C.L.season))}</small><b>${tn(C.club)}</b></div></div>
  <div class="caprow">${one(c.c1,t('capT'),true)}${c.c2!=null?one(c.c2,t('capV'),false):''}</div><p class="note">${t('capNote')}</p><button class="btn p" data-act="capClose">${t('continue')}</button></div>`;
 document.body.appendChild(ov)}
ACT.capClose=()=>{const o=$('capov');if(o)o.remove()};

/* ---------- braçadeira no desenho do jogador ---------- */
// (render2: braço esquerdo do capitão ganha a faixa amarela — ver drawMan)

/* ---------- festa de campeão ---------- */
let CHAMP=null;// {name,logo,check(res)->índice do time campeão ou -1}
function leagueClinch(L,club){const tb=table(L),G=(L.teams.length-1)*2,me=tb.find(r=>r.i===club);if(!me)return null;
 return gf=>{const pts=me.p+(gf>0?3:gf===0?1:0);return tb.every(r=>r.i===club||r.p+3*(G-r.j)<pts)}}
{const _hp=ACT.hplay;ACT.hplay=(...a)=>{try{const C=hctx(),{L,club}=C,fx=fixtureOf(L,club);CHAMP=null;
  if(fx&&!L.done){const f=leagueClinch(L,club);CHAMP={name:LEAGUES[L.lg||'pl'].n,logo:LEAGUES[L.lg||'pl'].logo,club,check:r=>{const u=M.teams[0].i===club?0:1,gf=(u?r.gb-r.ga:r.ga-r.gb);return f&&f(Math.sign(gf))?u:-1}}}}catch(e){CHAMP=null}return _hp(...a)}}
{const _cp=ACT.clPlay;ACT.clPlay=(...a)=>{CHAMP=null;try{const C=hctx(),cm=C&&myClEv(C.L);if(cm&&cm.e.k==='f'){const k=compOfEv(cm.e),club=C.club;
  CHAMP={name:compName(k,C.L),logo:compLogo(k,C.L),club,check:r=>{const u=M.teams[0].i===club?0:1,a=u?r.gb:r.ga,b=u?r.ga:r.gb,pa=u?r.pb:r.pa,pb=u?r.pa:r.pb;return a>b||(a===b&&pa!=null&&pa>pb)?u:-1}}}}catch(e){CHAMP=null}return _cp(...a)}}
{const _fm=finishMatch;finishMatch=function(){if(!M||M.demo||!CHAMP||M.celDone){CHAMP=M&&M.celDone?CHAMP:CHAMP;const r=_fm();if(M&&M.celDone)CHAMP=null;return r}
 const res={ga:M.score[0],gb:M.score[1],pa:M.pk?M.pk[0]:null,pb:M.pk?M.pk[1]:null};let win=-1;try{win=CHAMP.check(res)}catch(e){}
 if(win<0){CHAMP=null;return _fm()}
 M.celDone=true;M.ended=false;titleCelebStart(win);M.celFin=()=>{CHAMP=null;M.ended=true;_fm()}}}
function titleCelebStart(win){M.state='celeb';M.stateT=0;const cx=W/2,cy=H/2,ch=M.tp[win].filter(p=>!p.off),lo=M.tp[win^1].filter(p=>!p.off);
 M.celeb={t:win,T:0,cx,cy,shown:false};const b=M.ball;b.owner=null;b.x=cx;b.y=cy;b.z=0;b.vx=b.vy=b.vz=0;
 ch.forEach((p,i)=>{const a=i/ch.length*Math.PI*2;p.ctx=cx+Math.cos(a)*(22+(i%3)*10);p.cty=cy+Math.sin(a)*(18+(i%2)*10);p.pose=0;p.poseT=0;p.cdel=rnd()*.6});
 lo.forEach(p=>{p.ctx=p.x+(rnd()-.5)*40;p.cty=p.y+(rnd()-.5)*30;p.pose=9;p.poseT=0;p.cdel=0});
 // reservas de colete entram correndo para comemorar
 const src=ch.find(p=>p.role!==0)||ch[0],bench=(M.bench2||[]).slice(0,6);
 const n=bench.length||5;for(let k=0;k<n;k++){const c=bench[k]||{};const q=Object.assign({},src,{pid:c.id??('b'+k),nm:c.nm||'',num:c.num||(30+k),bib:true,cap:false,role:5,
  skin:c.sk!=null?clamp(c.sk|0,0,SKIN.length-1):src.skin,hair:c.hc!=null?clamp(c.hc|0,0,HAIR.length-1):src.hair,hs:c.hs!=null?c.hs|0:src.hs,bd:c.bd!=null?c.bd|0:src.bd,ey:c.ey!=null?c.ey|0:src.ey,
  x:W/2-90+k*36,y:H+26,vx:0,vy:0,pose:0,poseT:0,cdel:.3+k*.25,st:{g:0,a:0,pa:0,pc:0,tk:0,sh:0,sot:0,sv:0}});
  const a=(k+.5)/n*Math.PI*2;q.ctx=cx+Math.cos(a)*52;q.cty=cy+Math.sin(a)*40;M.players.push(q);(M.celB=M.celB||[]).push(q)}
 if(!M.demo){try{sfx.whistle(3)}catch(e){}try{crowd&&crowd(1)}catch(e){}}
 showMsg&&showMsg(t('champMsg'),false,3)}
function titleCelebStep(dt){const C=M.celeb;C.T+=dt;M.stateT+=dt;
 for(const p of M.players){if(p.ctx==null){p.vx*=.9;p.vy*=.9;continue}if(C.T<p.cdel){continue}
  const ex=p.ctx-p.x,ey=p.cty-p.y,d=hyp(ex,ey),winr=p.team===C.t;
  if(d>6){const sp=(winr?RUN*1.25:RUN*.35)*(p.spd||1);p.vx=ex/d*sp;p.vy=ey/d*sp;p.fx=p.vx>=0?1:-1;if(winr){p.pose=0}}
  else{p.vx*=.6;p.vy*=.6;if(winr){p.pose=(Math.floor(C.T*1.3+p.num)%3===0)?8:5;if(p.pose===8){p.fx=p.x<C.cx?1:-1}}else p.pose=9}
  p.x+=p.vx*dt;p.y+=p.vy*dt;p.poseT+=dt;p.ph=(p.ph||0)+hyp(p.vx,p.vy)*dt*.12}
 if(C.T>6.2&&!C.shown){C.shown=true;trophyShow()}}
// cena do capitão levantando a taça
function trophyShow(){const C=M.celeb,cap=M.tp[C.t].find(p=>p.cap)||M.tp[C.t][0],T=TEAMS[M.teams[C.t].i],kit={c1:T.c1,c2:T.c2,s:T.s,logo:T.logo,kit:T.kit};
 const look={sk:cap.skin,hc:cap.hair,hs:cap.hs,bd:cap.bd,ey:cap.ey,sl:cap.sl,so:cap.so,tu:cap.tu,bc:cap.bc};
 const conf=Array.from({length:60},(_,i)=>`<i style="--x:${(i*53)%100}%;--d:${(i*.13)%2.4}s;--c:${['#ffd23f','#fff',T.c1,T.c2][i%4]};--r:${(i*47)%360}deg"></i>`).join('');
 const ov=document.createElement('div');ov.id='trov';ov.className='trov';
 ov.innerHTML=`<div class="trconf">${conf}</div><div class="trtt"><img src="logos/${CHAMP.logo}.png" alt=""><div><small>${esc(CHAMP.name)}</small><b>${t('champT')}</b></div></div>
  <div class="trfig"><div class="trcup">${cupSVG()}</div><div class="trman">${figureSVG(look,kit,{num:cap.num})}</div></div>
  <div class="trname">${chip(T)}<div><b>${tn(M.teams[C.t].i)}</b><small>${t('capLift',esc(cap.nm||''))}</small></div></div>
  <button class="btn p trbtn" data-act="trClose">${t('continue')}</button>`;
 document.body.appendChild(ov);requestAnimationFrame(()=>ov.classList.add('on'))}
function cupSVG(){return`<svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="cupg" x1="0" x2="1"><stop offset="0" stop-color="#8a6400"/><stop offset=".35" stop-color="#ffe27a"/><stop offset=".6" stop-color="#ffd23f"/><stop offset="1" stop-color="#9a7000"/></linearGradient></defs>
 <path d="M18 6h44v10c0 18-9 30-22 32C27 46 18 34 18 16Z" fill="url(#cupg)"/><path d="M18 12H8c0 12 6 20 14 22M62 12h10c0 12-6 20-14 22" stroke="url(#cupg)" stroke-width="5" fill="none"/>
 <rect x="35" y="47" width="10" height="20" fill="url(#cupg)"/><path d="M24 66h32l4 12H20Z" fill="url(#cupg)"/><rect x="16" y="78" width="48" height="12" rx="2" fill="#3a2a10"/><ellipse cx="32" cy="16" rx="5" ry="8" fill="#fff" opacity=".35"/></svg>`}
ACT.trClose=()=>{const o=$('trov');if(o)o.remove();if(M&&M.celFin){const f=M.celFin;M.celFin=null;if(M.celB){M.players=M.players.filter(p=>!p.bib);M.celB=null}f()}};

K('capT','Capitão','Captain','Capitán','Capitaine','Capitano','Kapitän');
K('capV','Vice-capitão','Vice-captain','Segundo capitán','Vice-capitaine','Vice capitano','Vizekapitän');
K('capSeason','Capitão da temporada {0}','Captain for {0}','Capitán de la temporada {0}','Capitaine de la saison {0}','Capitano della stagione {0}','Kapitän der Saison {0}');
K('capNote','O capitão usa a braçadeira em todos os jogos; quando ele não estiver em campo, ela passa para o vice.','The captain wears the armband every match; when he is off the pitch it passes to the vice-captain.','El capitán lleva el brazalete; si no está en el campo pasa al segundo capitán.','Le capitaine porte le brassard ; s’il n’est pas sur le terrain, il passe au vice-capitaine.','Il capitano porta la fascia; se non è in campo passa al vice.','Der Kapitän trägt die Binde; ist er nicht auf dem Platz, geht sie an den Vize.');
K('nCap','{0} é o capitão da temporada; {1} será o vice','{0} named captain for the season; {1} is vice-captain','{0} es el capitán de la temporada; {1} el segundo','{0} capitaine pour la saison ; {1} vice-capitaine','{0} capitano della stagione; {1} vice','{0} ist Kapitän der Saison; {1} Vize');
K('champMsg','É CAMPEÃO!','CHAMPIONS!','¡CAMPEONES!','CHAMPIONS !','CAMPIONI!','MEISTER!');
K('champT','Campeão!','Champions!','¡Campeón!','Champion !','Campione!','Meister!');
K('capLift','O capitão {0} levanta a taça','Captain {0} lifts the trophy','El capitán {0} levanta el trofeo','Le capitaine {0} soulève le trophée','Il capitano {0} alza il trofeo','Kapitän {0} stemmt den Pokal');
