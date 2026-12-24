/* ================= PARTE 12: dia de jogo com estatísticas da temporada, câmera jogador/bola, cartinhas nas cenas ================= */
K('msTitle','Temporada','Season','Temporada','Saison','Stagione','Saison');K('msStr','Força','Strength','Fuerza','Force','Forza','Stärke');
K('msPos','Posição','Position','Posición','Position','Posizione','Platz');K('msPts','Pontos','Points','Puntos','Points','Punti','Punkte');
K('msGF','Gols marcados','Goals scored','Goles a favor','Buts marqués','Gol fatti','Tore');K('msGA','Gols sofridos','Goals conceded','Goles en contra','Buts encaissés','Gol subiti','Gegentore');
K('msW','Vitórias','Wins','Victorias','Victoires','Vittorie','Siege');
K('bCamP','Ver jogador','Player cam','Ver jugador','Voir joueur','Vedi giocatore','Spieler-Kamera');K('bCamB','Ver bola','Ball cam','Ver balón','Voir ballon','Vedi palla','Ball-Kamera');
K('camToP','Câmera no jogador','Camera on player','Cámara en el jugador','Caméra sur le joueur','Telecamera sul giocatore','Kamera auf Spieler');
K('camToB','Câmera na bola','Camera on ball','Cámara en el balón','Caméra sur le ballon','Telecamera sulla palla','Kamera auf Ball');
K('mcGoal','GOL!','GOAL!','¡GOL!','BUT !','GOL!','TOR!');K('mcY','Cartão amarelo','Yellow card','Tarjeta amarilla','Carton jaune','Cartellino giallo','Gelbe Karte');
K('mcR','Cartão vermelho','Red card','Tarjeta roja','Carton rouge','Cartellino rosso','Rote Karte');K('mcOut','Sai','Off','Sale','Sort','Esce','Raus');K('mcIn','Entra','On','Entra','Entre','Entra','Rein');
K('mcSpot','Em destaque','In focus','En foco','En vedette','In evidenza','Im Fokus');K('mcHot','Confusão','Scuffle','Tángana','Échauffourée','Rissa','Rudelbildung');

/* ---------- 1. dia de jogo: sem "Avançar", estatísticas lado a lado e barra de duas cores ---------- */
function seasonRow(C,club){const L=C.L;let T=null;try{if(L.teams&&L.teams.includes(club))T=table(L);else if(L.ox)for(const k in L.ox){const O=L.ox[k];if(O&&O.teams&&O.teams.includes(club)){T=table(O);break}}}catch(e){}
 if(!T)return null;const i=T.findIndex(r=>r.i===club);return i<0?null:{...T[i],pos:i+1,n:T.length}}
const rgb3=h=>[1,3,5].map(i=>parseInt((h||'#888888').slice(i,i+2),16)),cdist=(a,b)=>{const x=rgb3(a),y=rgb3(b);return Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2])},clum=h=>{const v=rgb3(h);return(.3*v[0]+.59*v[1]+.11*v[2])/255};
// cor do time na barra: uma cor só, ou a mistura das duas quando o time tem duas cores de verdade
function teamPaint(T,avoid){let c1=T.c1,c2=T.c2;const neutral=h=>!h||clum(h)>.9||clum(h)<.06;
 if(avoid&&cdist(c1,avoid)<95){const cand=[T.c2,T.a1,T.a2,T.c1].filter(Boolean);let best=c1,bd=-1;for(const c of cand){const d=cdist(c,avoid);if(d>bd){bd=d;best=c}}c1=best;c2=null;
  if(cdist(c1,avoid)<95)c1=clum(avoid)>.5?'#1b2540':'#f2f2f2'}
 const two=c2&&!neutral(c2)&&cdist(c1,c2)>70;
 return{main:c1,css:two?`linear-gradient(90deg,${c1} 0%,${c1} 45%,${c2} 100%)`:`linear-gradient(180deg,${hexMix(c1,'#ffffff',.18)},${c1})`}}
function matchStats(C,a,b){const w=C.w,A=seasonRow(C,a),B=seasonRow(C,b),sa=Math.round(clubStr(w,a)),sb=Math.round(clubStr(w,b));
 const rows=[[t('msStr'),sa,sb,1]];
 if(A&&B){const played=A.j+B.j>0;rows.push([t('msPos'),played?A.pos+'º':'–',played?B.pos+'º':'–',played?-1:0,A.pos,B.pos],[t('msPts'),A.p,B.p,1],[t('msGF'),A.gp,B.gp,1],[t('msGA'),A.gc,B.gc,-1])}
 let sum=0,n=0;const out=rows.map(r=>{const va=r[4]!=null?r[4]:+r[1],vb=r[5]!=null?r[5]:+r[2];let sh=.5;if(r[3]&&va+vb>0)sh=r[3]>0?va/(va+vb):vb/(va+vb);sum+=sh;n++;return{l:r[0],a:r[1],b:r[2],sh}});
 return{rows:out,share:n?sum/n:.5}}
function msHTML(C,a,b){const TA=TEAMS[a],TB=TEAMS[b],pa=teamPaint(TA),pb=teamPaint(TB,pa.main),S=matchStats(C,a,b),pct=Math.round(S.share*100);
 return`<div class="mstat"><div class="msh"><b style="color:${pa.main===TA.c1&&clum(TA.c1)<.12?'#fff':pa.main}">${pct}%</b><span>${t('msTitle')}</span><b style="color:${clum(pb.main)<.12?'#fff':pb.main}">${100-pct}%</b></div>
  <div class="msbar"><i class="msa" data-w="${pct}" style="width:50%;background:${pa.css}"></i><i class="msb" style="background:${pb.css}"></i><em class="msk" data-w="${pct}" style="left:50%"></em></div>
  <div class="msrows">${S.rows.map(r=>`<div class="msr"><b class="${r.sh>.505?'win':''}">${r.a}</b><span>${r.l}</span><b class="${r.sh<.495?'win':''}">${r.b}</b></div>`).join('')}</div></div>`}
{const _nm=nextMatchPanel;nextMatchPanel=function(C){let h=_nm(C);try{if(C.k!=='pc'&&C.k!=='mc')return h;const fx=fixtureOf(C.L,C.club);if(!fx||C.L.done)return h;
 h=h.replace(/<div class="row advr">[\s\S]*?<\/div>/,'').replace(/<div class="row">\s*<button[^>]*data-act="advGo"[\s\S]*?<\/button>\s*<\/div>/,'').replace(/<button[^>]*data-act="advGo"[\s\S]*?<\/button>/,'');
 const opp=fx[0]===C.club?fx[1]:fx[0],st=msHTML(C,C.club,opp);h=h.replace(/\s*·\s*[^·<]*\d+\s*×\s*\d+/,'');h=h.replace('<div class="vsx fill">','<div class="vsx">');
 if(h.includes('<div class="tag">'))h=h.replace('<div class="tag">',st+'<div class="tag">');else h=h.replace(/(<div class="row)/,st+'$1');
 }catch(e){console.error(e)}return h}}
// a barra começa no meio e corre até o valor
{const _rh=renderHub;renderHub=function(...a){const r=_rh(...a);try{const bars=document.querySelectorAll('#ui .msbar');if(bars.length)requestAnimationFrame(()=>requestAnimationFrame(()=>{for(const b of bars){const x=b.querySelector('.msa'),k=b.querySelector('.msk');if(x)x.style.width=x.dataset.w+'%';if(k)k.style.left=k.dataset.w+'%'}}))}catch(e){}return r}}
// "Jogar" antes do dia do jogo: avança os dias (parando no treino ou em eventos) e, chegando no jogo, já entra na partida
{const _hp=ACT.hplay;ACT.hplay=(...a)=>{try{const C=hctx();if(C.k==='pc'||C.k==='mc'){const L=C.L,nd=L.dates[L.round],td=hubToday(L);
  if(fixtureOf(L,C.club)&&nd&&td<nd&&!ADV){ADV_THEN=st=>{if(st&&st.k==='match')_hp(...a)};advAnim(null);return}}}catch(e){}return _hp(...a)}}

/* ---------- 2. câmera: botão de enfiada sem a bola alterna entre seguir o jogador e seguir a bola ---------- */
function camF(){return S.camF||(M&&M.pro?'player':'ball')}
function camBtnMode(){if(!M||M.demo||M.view==='pens')return false;const att=M.ball.owner&&M.ball.owner.team===0,mine=!M.pro||M.ball.owner===M.pro;return!(att&&mine)}
{const _ls=liveScene;liveScene=function(){const sc=_ls();try{if(!M||M.demo||M.cine||M.intro)return sc;
 if(M.state==='break'){sc.fx=W/2;sc.fy=H/2;return sc}
 if(S.camF&&(M.state==='play'||M.state==='kickoff'||M.state==='restart')&&!M.spCam){const b=M.ball;
  if(S.camF==='player'){const c=M.pro||M.ctrl;if(c){sc.fx=c.x*.82+b.x*.18;sc.fy=c.y*.82+b.y*.18}}
  else{sc.fx=b.x+(b.owner?M.teams[b.owner.team].dir*40:0);sc.fy=b.y}}}catch(e){}return sc}}
{const _stm=setTouchMode;setTouchMode=function(){_stm.apply(this,arguments);try{const el=$('bC');if(!el)return;const on=camBtnMode();el.classList.toggle('camb',on);if(on)el.textContent=t(camF()==='player'?'bCamB':'bCamP')}catch(e){}}}
document.addEventListener('pointerdown',e=>{const b=e.target&&e.target.closest&&e.target.closest('#bC');if(!b||!camBtnMode())return;e.stopPropagation();e.preventDefault();
 try{sfx.init();sfx.click()}catch(x){}S.camF=camF()==='player'?'ball':'player';persist();showMsg(t(S.camF==='player'?'camToP':'camToB'),true,1.1);setTouchMode.k='';setTouchMode()},true);

/* ---------- 3. cartinhas dos jogadores nas cenas (gol, cartão, substituição, closes) ---------- */
function matchW(){try{if(M&&!M.demo&&(HB.k==='pc'||HB.k==='mc'||HB.k==='liga')){const C=hctx();return C&&C.w}}catch(e){}return null}
function mcardHTML(p){const w=matchW(),id=p.pid;
 if(w&&id!=null&&w.pl[id]&&pbase(w,id)&&(p.nm?surname(pbase(w,id).n)===surname(p.nm):true))return fifaCard(w,id,{cls:'mcd'});
 const T=M.teams[p.team]||M.teams[0],kit=T.kit||{c1:'#333',c2:'#fff'},ov=Math.floor(p.o||60),look={sk:p.skin,hc:p.hair,hs:p.hs,bd:p.bd,ey:p.ey,fc:p.fc,gl:p.gl,sl:p.sl,so:p.so,tu:p.tu,bc:p.bc},TT=TEAMS[T.i];
 return`<div class="fcard t-${cardTier(ov)} mcd"><div class="fc-in"><div class="fc-l"><b class="fc-ov">${ov}</b><span class="fc-ps">${p.pos?posS(p.pos):''}</span>${TT&&TT.logo?`<span class="fc-cl"><img src="logos/${TT.logo}.png" alt=""></span>`:''}</div>
  <div class="fc-fig">${figureSVG(look,kit,{crop:true})}<span class="fc-num">${p.num||''}</span></div><div class="fc-nm">${esc(surname(p.nm||''))}</div></div></div>`}
function mcBox(){let el=$('mcards');if(!el){el=document.createElement('div');el.id='mcards';el.innerHTML='<div class="mcs l"></div><div class="mcs r"></div>';document.body.appendChild(el)}return el}
function mcShow(p,tag,col,dur=3,side){if(!p||!M||M.demo||M.ffSub||(M.speed||1)>1)return;const el=mcBox(),sd=side||(p.team===1?'r':'l'),box=el.querySelector('.mcs.'+sd),key=(p.pid!=null?p.pid:p.nm)+'|'+tag;
 if([...box.children].some(c=>c.dataset.k===key))return;while(box.children.length>=2)box.firstChild.remove();
 const d=document.createElement('div');d.className='mcw';d.dataset.k=key;d.innerHTML=`<div class="mct" style="--c:${col}">${tag}</div>${mcardHTML(p)}`;box.appendChild(d);
 setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),450)},dur*1000)}
function mcClear(){const el=$('mcards');if(el)el.querySelectorAll('.mcw').forEach(x=>x.remove())}
{const _st=step;step=function(dt){_st(dt);try{if(!M||M.demo)return;
 // gol: cartinha de quem marcou
 if(M.state==='goal'&&M.cel&&M.cel.p&&M.stateT>.7&&M._gcN!==M.goals.length){M._gcN=M.goals.length;mcShow(M.cel.p,t('mcGoal'),'#3ecf6e',3.4)}
 // cartão
 for(const p of M.players){if(p.card&&p.cardT>0){if(!p._mcC){p._mcC=1;mcShow(p,t(p.card==='y'?'mcY':'mcR'),p.card==='y'?'#ffd400':'#e0242b',2.8)}}else p._mcC=0}
 // closes das cenas (aquecimento, invasão): quem a câmera está mostrando
 const C=M.cine;if(C&&C.cam&&(C.kind==='warm'||C.kind==='inv')&&C.cam.vw<=240){let best=null,bd=C.kind==='inv'?12:40;for(const p of M.players){if(p.actor||p.off)continue;const d=hyp(p.x-C.cam.x,p.y-C.cam.y);if(d<bd){bd=d;best=p}}
  if(best){const S_=C._mcs||(C._mcs=new Set());if(!S_.has(best)&&(C.kind!=='inv'||!S_.size)){S_.add(best);mcShow(best,t('mcSpot'),'#f5c518',2.3)}}}
 }catch(e){}}}
// substituição: quem sai e quem entra, no lado do time
// cada dupla (quem sai e quem entra) aparece na sua vez, com os dados do próprio jogador — nunca os de quem entrou
{const _sc=subCine;subCine=function(){const Q=(M.subQ||[]).slice(0,3);const r=_sc();try{Q.forEach((q,i)=>{const side=q.p.team===1?'r':'l';
  const o={...q.old,team:q.p.team,pid:q.old.pid!=null?q.old.pid:(q.old.id!=null?q.old.id:null),pos:q.old.pos||'',o:q.old.o||60};
  const inn={...q.p,pid:q.p.pid,nm:q.p.nm,o:q.p.o,pos:q.p.npos||q.p.pos,team:q.p.team},dur=Q.length>1?2.5:4.2;
  setTimeout(()=>{if(!M||M.demo)return;mcShow(o,t('mcOut'),'#e0242b',dur,side);mcShow(inn,t('mcIn'),'#3ecf6e',dur,side)},i*2700)})}catch(e){}return r}}
// confusão: os dois envolvidos
{const _fc=fightCine;fightCine=function(F){const r=_fc(F);try{if(F&&F.f)mcShow(F.f,t('mcHot'),'#ff7a1a',3);if(F&&F.v)mcShow(F.v,t('mcHot'),'#ff7a1a',3)}catch(e){}return r}}
// some quando a partida pausa, termina ou volta ao menu
setInterval(()=>{const el=$('mcards');if(!el)return;const hide=!M||M.demo||M.paused||M.ended||document.body.classList.contains('menu');el.classList.toggle('hid',!!hide);if(!M||M.demo||M.ended)mcClear()},250);

/* ---------- 4. resultado: "Vitória!/Derrota" e "Continuar" sempre visíveis; só os lances e estatísticas rolam ---------- */
{const _rs=resultScreen;resultScreen=function(...a){const r=_rs(...a);try{const v=document.querySelector('#ui .stage .verdict'),pn=v&&v.closest('.pnl'),cb=pn&&pn.querySelector('[data-act="cont"]');
 if(pn&&cb&&!pn.querySelector('.rsscr')){const box=document.createElement('div');box.className='rsscr';
  for(const n of[...pn.childNodes]){if(n===v||n===cb||(n.nodeType===1&&n.classList.contains('ph')))continue;box.appendChild(n)}
  const ph=pn.querySelector(':scope>.ph');if(ph)ph.after(v);else pn.prepend(v);v.after(box);box.after(cb);pn.classList.add('rsfix')}}catch(e){console.error(e)}return r}}
