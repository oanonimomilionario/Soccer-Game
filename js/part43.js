// SoccerGame — parte 43: acréscimos realistas (1º e 2º tempo e prorrogação), quarto árbitro com a placa entre os
// técnicos, relógio 45+X / 90+X no placar e goleiro que sobe para a área nos acréscimos de jogos decisivos.
[
 ['ad43Msg','Acréscimos: +{0} min','Added time: +{0} min','Añadido: +{0} min','Temps additionnel : +{0} min','Recupero: +{0} min','Nachspielzeit: +{0} Min.'],
 ['ad43Cap','Acréscimos · +{0}','Added time · +{0}','Tiempo añadido · +{0}','Temps additionnel · +{0}','Recupero · +{0}','Nachspielzeit · +{0}'],
 ['ad43Lbl','Acréscimos','Added time','Añadido','Temps add.','Recupero','Nachspielzeit'],
 ['gk43Up','{0}: o goleiro sobe para a área!','{0}: the goalkeeper goes up!','{0}: ¡el portero sube al área!','{0} : le gardien monte dans la surface !','{0}: il portiere sale in area!','{0}: der Torwart geht mit nach vorne!'],
 ['gk43Back','{0}: o goleiro volta correndo!','{0}: the keeper sprints back!','{0}: ¡el portero vuelve corriendo!','{0} : le gardien rentre en courant !','{0}: il portiere torna di corsa!','{0}: der Torwart sprintet zurück!'],
].forEach(a=>{if(!DICT[a[0]])K(...a)});

/* ================= 1. CONTAGEM DAS PARADAS E CÁLCULO DOS ACRÉSCIMOS ================= */
const AD43_BASE=[0,45,90,105,120];
const ad43Spm=()=>M.half/45;// segundos de jogo por minuto
const ad43Pl=p=>p<=2?M.half:M.et;
function ad43C(p){const A=M.adc||(M.adc={});return A[p]||(A[p]={g:0,s:0,y:0,r:0,f:0,inj:0,pk:0})}
// o árbitro soma o tempo perdido: gols, substituições, cartões, atendimentos, pênaltis e faltas; no fim apertado, a cera
function ad43Calc(p){const c=ad43C(p);let v;
 if(p===1)v=1+c.g*.85+c.s*.5+c.y*.3+c.r*.9+c.inj*.3+c.pk*.8+c.f*.05+rnd()*1.2;
 else if(p===2){v=2+c.g*.85+c.s*.42+c.y*.3+c.r*.9+c.inj*.3+c.pk*.8+c.f*.05+rnd()*1.3;if(Math.abs(M.score[0]-M.score[1])<=1)v+=.7}
 else v=.5+c.g*.6+c.s*.35+c.y*.25+c.r*.6+c.inj*.25+c.f*.03+rnd()*.9;
 return clamp(Math.round(v),1,p===1?8:p===2?13:4)}
const ad43On=()=>!!(M&&!M.demo&&M.ad43&&M.ad43.p===M.period&&M.ad43.run);
const ad43Ex=()=>Math.floor(M.ad43.t/ad43Spm())+1;
function ad43Track(st0,ng,nc,ns,nh){const p=M.period;if(p>4)return;const c=ad43C(p);
 if(M.goals.length>ng){c.g+=M.goals.length-ng;if(ad43On()){const base=AD43_BASE[p],ex=ad43Ex();for(let i=ng;i<M.goals.length;i++){const g=M.goals[i];g.m=base;g.ex=ex}}}
 if(M.cards.length>nc){for(let i=nc;i<M.cards.length;i++){const k=M.cards[i];if(k.c==='r')c.r++;else c.y++;if(ad43On()){k.m=AD43_BASE[p];k.ex=ad43Ex()}}}
 const so=(M.subOff||[]).length;if(so>ns)c.s+=so-ns;
 if(st0!=='foul'&&M.state==='foul')c.f++;
 if(st0!=='setp'&&M.state==='setp'&&M.sp&&M.sp.type==='pk')c.pk++;
 for(const q of M.players){const d=(q.down|0)>0;if(d&&!q._dn43){q._dn43=1;c.inj++}else if(!d)q._dn43=0}
 // melhores lances nos acréscimos: 45+2', 90+4'
 if(ad43On()&&M.hlPend&&M.hlPend.length>nh){const lbl=AD43_BASE[p]+'+'+ad43Ex();for(let i=nh;i<M.hlPend.length;i++)M.hlPend[i].min=lbl}}
// fim do tempo só quando acabam os acréscimos, e nunca no meio de um lance de perigo
function ad43Danger(){const b=M.ball,o=b.owner;
 if(M.state==='restart'){const k=M.rtType;return k==='corner'||(k!=='throw'&&k!=='goalkick'&&Math.min(b.x,W-b.x)<W*.3)}
 if(M.state!=='play')return true;
 if(o){const og=M.teams[o.team].dir>0?W:0;return Math.abs(o.x-og)<W*.3}
 return Math.min(b.x,W-b.x)<W*.28||hyp(b.vx,b.vy)>260}
function ad43Start(p){M.ad43={p,x:ad43Calc(p),t:0,run:false,go:false};(M.adH=M.adH||[])[p]=M.ad43.x;ad43Board()}
function ad43Tick(dt){const p=M.period;if(p>4||M.state==='pens'||M.state==='end'||M.state==='break')return;const base=AD43_BASE[p],pl=ad43Pl(p),spm=ad43Spm();
 if((!M.ad43||M.ad43.p!==p)&&curMin()>=base-.6&&M.started!==false)ad43Start(p);
 const B=M.ad43;if(!B||B.p!==p)return;
 if(M.clock>=pl&&(M.state==='play'||M.state==='restart')){B.run=true;B.t+=dt}
 if(B.run&&B.t>=B.x*spm){const grace=B.t-B.x*spm;if(!ad43Danger()||grace>spm*.8){B.go=true;M.clock=pl;endPeriod()}}}
{const _ep=endPeriod;endPeriod=function(){if(!M||M.demo||M.period>4)return _ep();const B=M.ad43;
 if(!B||B.p!==M.period){ad43Start(M.period);return}if(!B.go)return;return _ep()}}
{const _cm=curMin;curMin=function(){if(M&&!M.demo&&M.ad43&&M.ad43.p===M.period&&M.ad43.run)return AD43_BASE[M.period]+M.ad43.t/ad43Spm();return _cm()}}

/* ================= 2. QUARTO ÁRBITRO COM A PLACA ================= */
// sai da mesa entre os dois técnicos, levanta a placa luminosa com o número e volta
function ad43Board(){if(M.demo)return;const B=M.ad43,off=actor({role:9,team:-1,skin:(B.p*3+1)%SKIN.length,hair:B.p%3,hs:[1,0,2,1,0][B.p],bd:[0,1,0,2,1][B.p],x:W/2,y:H+34,fx:0,fy:-1,tu:1});
 off.board={add:B.x};off._st=0;off._t=0;M.ad43A=[off];B.off=off;B.cined=false}
function ad43Off(dt){const A=M.ad43A,off=A&&A[0];if(!off)return;off._t+=dt;off.poseT=(off.poseT||0)+dt;const B=M.ad43;
 if(off._st===0){if(goTo(off,W/2,H+10,26,dt)){off._st=1;off._t=0;off.fx=0;off.fy=-1;setP(off,36);if(!M.ff){try{showMsg(t('ad43Msg',off.board.add),true,2.8)}catch(e){}ad43Hud(true)}}}
 else if(off._st===1){stand(off);off.fx=0;off.fy=-1;setP(off,36);
  // numa bola parada, a transmissão mostra a placa de perto
  if(B&&!B.cined&&!M.cine&&typeof cineFull==='function'&&cineFull()&&!M.ffSub&&(M.speed||1)<=1&&typeof deadBall==='function'&&deadBall()){B.cined=true;ad43Cine(off)}
  if(off._t>7){off._st=2;setP(off,0)}}
 else{if(goTo(off,W/2,H+34,24,dt))M.ad43A=null}}
function ad43Cine(off){cineStart({kind:'board',dur:2.6,cut:true,hideBall:false,cap:t('ad43Cap',off.board.add),capT:2.4,cam:{x:off.x,y:off.y-26,h:56,back:150,vw:165,lerp:.25},run(){off.fx=0;off.fy=-1;setP(off,36)}})}
{const _ls=liveScene;liveScene=function(){const sc=_ls();try{if(M&&!M.demo&&M.ad43A&&M.ad43A.length&&M.view!=='pens')sc.players=sc.players.concat(M.ad43A)}catch(e){}return sc}}
// placa: número grande verde em LED
{const _co=celOverHead;celOverHead=function(pose,pt,dir,u,low,skin,view){const b=celOverHead.board;if(pose===36&&b&&b.add!=null){const w=8.8*u,h=5.4*u,x=-w/2,y=-30*u+low;
  ctx.fillStyle='#07090d';ctx.fillRect(x-.4*u,y-.4*u,w+.8*u,h+.8*u);ctx.fillStyle='#12161e';ctx.fillRect(x,y,w,h);
  ctx.fillStyle='#ffd23f';ctx.fillRect(x,y,w,.45*u);
  ctx.font=`900 ${4.2*u}px 'Barlow Condensed',sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='#3ee86a';ctx.shadowBlur=1.6*u;ctx.fillStyle='#4dff7c';ctx.fillText('+'+b.add,0,y+h*.58);ctx.shadowBlur=0;ctx.textBaseline='alphabetic';
  ctx.fillStyle='#1e2430';ctx.fillRect(-.35*u,y+h+.4*u,.7*u,2.4*u);return}
 return _co(pose,pt,dir,u,low,skin,view)}}
{const _dm=drawMan;drawMan=function(p,kit,sx,sy,k,dirO){if((p.pose|0)===36&&p.board&&p.board.add!=null){const pb=celOverHead.board;celOverHead.board=p.board;try{return _dm(p,kit,sx,sy,k,dirO)}finally{celOverHead.board=pb}}return _dm(p,kit,sx,sy,k,dirO)}}

/* ================= 3. RELÓGIO 45+X E SELO DOS ACRÉSCIMOS NO PLACAR ================= */
function ad43Hud(on){let e=$('ad43');const ck=$('ck');if(!e&&ck){e=document.createElement('span');e.id='ad43';ck.after(e)}if(!e)return;
 if(on&&M&&M.ad43){e.textContent='+'+M.ad43.x;e.hidden=false;e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}else e.hidden=true}
{const _hu=hudUpdate;hudUpdate=function(dt){_hu(dt);try{if(!M||M.demo)return;const ck=$('ck');if(!ck)return;
 if(ad43On()&&M.state!=='pens'){const s=AD43_BASE[M.period]+'+'+ad43Ex()+"'";if(ck.textContent!==s)ck.textContent=s}
 const e=$('ad43');if(e&&!e.hidden&&(!M.ad43||M.ad43.p!==M.period||M.state==='pens'))e.hidden=true}catch(e){}}}
// lista de gols e lances: 45+2', 90+4'
function gMin43(g){return g&&g.ex?`${g.m}+${g.ex}`:g?g.m:''}

/* ================= 4. GOLEIRO NA ÁREA NOS ACRÉSCIMOS ================= */
// clássico ou mata-mata, acréscimos do 2º tempo (ou do 2º tempo da prorrogação), time perdendo no placar (ou no agregado)
function gk43Need(tm){if(!M||M.demo||M.view==='pens')return false;const p=M.period;if(p!==2&&p!==4)return false;if(!ad43On())return false;
 let hot=null;try{hot=hotMatch()}catch(e){}if(!hot)return false;
 const ag=M.agg||[0,0],mine=M.score[tm]+(ag[tm]||0),oth=M.score[tm^1]+(ag[tm^1]||0);return mine<oth}
{const _gk=gkThink;gkThink=function(p,dt){if(!gk43Need(p.team)){if(p.up43){p.up43=0}return _gk(p,dt)}
 const b=M.ball,T=M.teams[p.team],d=T.dir,og=d>0?W:0,own=d>0?0:W;
 if(b.owner===p)return _gk(p,dt);
 const poss=b.owner?b.owner.team:b.last,attHalf=(b.x-W/2)*d>0;
 const setPiece=M.state==='restart'&&M.rtk&&M.rtk.team===p.team&&(M.rtType==='corner'||(M.rtType!=='throw'&&M.rtType!=='goalkick'&&(b.x-W/2)*d>W*.15));
 // com a bola no pé do time, ele já se adianta até perto do meio-campo
 if(!setPiece&&poss===p.team&&!attHalf&&!p.up43){const tx=W/2-d*60,ty=H/2+clamp((b.y-H/2)*.3,-80,80);p.tx=tx;p.ty=ty;p.want=1;p.sprint=hyp(tx-p.x,ty-p.y)>40;return}
 if(setPiece||(attHalf&&poss===p.team)){
  if(p.up43!==1){if(!p.up43||setPiece)try{showMsg(t('gk43Up',TEAMS[T.i].s),true,1.8)}catch(e){}p.up43=1}
  const tx=setPiece?og-d*(62+((p.num|0)%3)*10):og-d*120,ty=H/2+(setPiece?((p.num|0)%2?-14:12):clamp((b.y-H/2)*.4,-60,60));
  p.tx=tx;p.ty=ty;p.want=1;p.sprint=hyp(tx-p.x,ty-p.y)>18;
  // o cobrador espera o goleiro chegar na área (até uns segundos)
  if(setPiece&&M.rtk&&M.rtType==='corner'&&hyp(p.x-tx,p.y-ty)>40&&M.stateT<12)M.rtk.rtWait=Math.max(M.rtk.rtWait||0,M.stateT+.3);
  return}
 // perdeu a bola: volta correndo para o gol
 if(p.up43||Math.abs(p.x-own)>140){const far=Math.abs(p.x-own)>70;if(far){if(p.up43===1){p.up43=2;try{showMsg(t('gk43Back',TEAMS[T.i].s),true,1.4)}catch(e){}}p.tx=own+d*12;p.ty=H/2;p.want=1;p.sprint=true;return}p.up43=0}
 return _gk(p,dt)}}
// falta direta perto da área: o goleiro também vai para a área
{const _ss=startSpot;startSpot=function(type,team,x,y,tk){const r=_ss(type,team,x,y,tk);try{if(type!=='pk'&&gk43Need(team)){const g=M.tp[team].find(q=>q.role===0&&!q.off),d=M.teams[team].dir,og=d>0?W:0;
 if(g){g.x=og-d*(70+rnd()*30);g.y=H/2+(rnd()-.5)*90;g.vx=g.vy=0;if(!g.up43){g.up43=1;showMsg(t('gk43Up',TEAMS[M.teams[team].i].s),true,1.8)}}}}catch(e){}return r}}

/* ================= 5. LIGAÇÃO NO PASSO DA PARTIDA ================= */
{const _st=step;step=function(dt){if(!M||M.demo)return _st(dt);const st0=M.state,ng=M.goals.length,nc=M.cards.length,ns=(M.subOff||[]).length,nh=(M.hlPend||[]).length;
 const r=_st(dt);if(!M||M.demo)return r;try{if(!M.paused){ad43Track(st0,ng,nc,ns,nh);if(!M.cine&&!M.intro)ad43Tick(dt);ad43Off(dt)}}catch(e){console.error(e)}return r}}

/* ================= 6. CALENDÁRIO: PÁGINA PRÓPRIA, CONFRONTOS COM ESCUDOS E AVANÇAR ATÉ QUALQUER DATA ================= */
[
 ['grpCal','Calendário','Calendar','Calendario','Calendrier','Calendario','Kalender'],
 ['cal43Today','Hoje','Today','Hoy','Aujourd’hui','Oggi','Heute'],
 ['cal43Go','Avançar até {0}','Advance to {0}','Avanzar hasta el {0}','Avancer au {0}','Avanza al {0}','Bis {0} vorspulen'],
 ['cal43GoS','Simula {0} jogo(s) e {1} sorteio(s) no caminho','Simulates {0} match(es) and {1} draw(s) on the way','Simula {0} partido(s) y {1} sorteo(s)','Simule {0} match(s) et {1} tirage(s)','Simula {0} partita(e) e {1} sorteggio(i)','Simuliert {0} Spiel(e) und {1} Auslosung(en)'],
 ['cal43GoE','Nenhum jogo no caminho','No matches on the way','Ningún partido en el camino','Aucun match en route','Nessuna partita nel mezzo','Keine Spiele dazwischen'],
 ['cal43Pick','Toque numa data para ver o jogo ou avançar até ela','Tap a date to see the match or advance to it','Toca una fecha para ver el partido o avanzar','Touchez une date pour voir le match ou y avancer','Tocca una data per vedere la partita o avanzare','Tippe auf ein Datum, um das Spiel zu sehen oder vorzuspulen'],
 ['cal43None','Sem jogos neste dia','No matches on this day','Sin partidos este día','Pas de match ce jour','Nessuna partita in questo giorno','Keine Spiele an diesem Tag'],
 ['cal43Next','Próximos','Next up','Próximos','À venir','Prossimi','Als Nächstes'],
 ['cal43Draw','Sorteio','Draw','Sorteo','Tirage','Sorteggio','Auslosung'],
 ['cal43Tbd','Adversário a definir','Opponent to be decided','Rival por definir','Adversaire à déterminer','Avversario da definire','Gegner noch offen'],
 ['cal43Lg','Liga','League','Liga','Ligue','Campionato','Liga'],['cal43Cup','Copa','Cup','Copa','Coupe','Coppa','Pokal'],['cal43Ue','UEFA','UEFA','UEFA','UEFA','UEFA','UEFA'],['cal43Nat','Seleção','National team','Selección','Sélection','Nazionale','Nationalteam'],
 ['cal43Run','Avançando no calendário…','Advancing the calendar…','Avanzando en el calendario…','Avancée du calendrier…','Avanzamento del calendario…','Kalender läuft…'],
 ['cal43Done','Você chegou em {0}','You reached {0}','Llegaste al {0}','Vous êtes au {0}','Sei arrivato al {0}','Du bist am {0}'],
 ['cal43Back','Voltar ao calendário','Back to the calendar','Volver al calendario','Retour au calendrier','Torna al calendario','Zurück zum Kalender'],
 ['cal43Home','Casa','Home','Local','Domicile','Casa','Heim'],['cal43Away','Fora','Away','Visitante','Extérieur','Trasferta','Auswärts'],
].forEach(a=>{if(!DICT[a[0]])K(...a)});
// o calendário sai de Competições e vira uma seção da barra
try{const cg=HGRP.find(g=>g.k==='comp');if(cg)cg.tabs=cg.tabs.filter(x=>x!=='cal');if(!HGRP.some(g=>g.k==='cal'))HGRP.splice(1,0,{k:'cal',ic:'cal',tabs:['cal']});HG_LBL.cal='grpCal'}catch(e){console.error(e)}
const CAL43={sel:null,cm:null,cmT:null};
function cal43Col(k){return(CMP_COL[k]||CMP_COL.cl||['#333','#555','#fff'])}
function cal43Map(C){const L=C.L,club=C.club,o={},add=(d,x)=>{(o[d]=o[d]||[]).push(x)};const lgK=L.lg||lgOf(club)||'pl';
 L.dates.forEach((d,r)=>{const fx=L.rounds[r]&&L.rounds[r].find(p=>p.includes(club));if(!fx)return;const res=L.res[r]&&L.res[r].find(x=>x.a===club||x.b===club);
  add(d,{k:'lg',ck:lgK,a:fx[0],b:fx[1],res:res?{ga:res.ga,gb:res.gb}:null,lbl:t('roundOf',r+1,L.rounds.length),logo:(LEAGUES[lgK]||{}).logo,nm:(LEAGUES[lgK]||{}).n})});
 for(const k of['cl',...compKeys(L)]){try{withComp(L,k,()=>{const X=L.cl;if(!X||!X.ev||!X.teams)return;const ins=X.teams.includes(club);if(!ins)return;let st=null;try{st=clStage(X,club)}catch(e){}
   const nm=compName(k,L),logo=compLogo(k,L),kk=k.startsWith('cup_')?'cup':'ue';
   for(const e of X.ev){if(isDraw(e)){if(!e.done&&st&&!st.startsWith('out_')&&st!=='ch')add(e.d,{k:'draw',ck:k,logo,nm,lbl:t('cal43Draw')});continue}
    let m=null,res=null;
    if(e.k==='lp'){if(!X.lp)continue;const f=X.lp[e.i]&&X.lp[e.i].find(x=>x.includes(club));if(!f)continue;m={a:f[0],b:f[1]};const r=(X.lr[e.i]||[]).find(x=>x.a===m.a&&x.b===m.b);if(r)res={ga:r.ga,gb:r.gb,pa:r.pa,pb:r.pb}}
    else{const R=X.ko&&X.ko[e.k];const tt=R&&R.find(x=>x.s===club||x.u===club);
     if(!tt){if(!e.done&&st&&!st.startsWith('out_')&&st!=='ch'&&(CL_RD||[]).indexOf(e.k)>=(CL_RD||[]).indexOf(st))add(e.d,{k:kk,ck:k,a:club,b:null,res:null,lbl:clEvLbl(e),logo,nm});continue}
     const[a,b]=clLegTeams(tt,e.leg,e.k);m={a,b};const l=(e.k==='f'||CL_ONE||e.leg===1)?tt.l1:tt.l2;if(l)res={ga:b42Goals(l,a),gb:b42Goals(l,b),pa:l.pa,pb:l.pb}}
    add(e.d,{k:kk,ck:k,a:m.a,b:m.b,res,lbl:clEvLbl(e),logo,nm})}})}catch(x){}}
 if(C.k==='pc'&&L.intl){try{const nat=pbase(C.w,'me').nat,mi=nat?natIdx(nat):-1;if(mi>=0)for(const e of L.intl.ev)if(e.a===mi||e.b===mi){if(!e.res&&!(pc.nat&&pc.nat.called===e.w))continue;
  add(e.d,{k:'nat',ck:'nat',a:e.a,b:e.b,res:e.res?{ga:e.res.ga,gb:e.res.gb}:null,lbl:t('fifaShort'),logo:TEAMS[mi].logo,nm:tn(mi)})}}catch(e){}}
 return o}
// quem perdeu (null = empate); pênaltis decidem empate no mata-mata
function cal43Loser(x){const r=x.res;if(!r||x.b==null)return null;if(r.ga!==r.gb)return r.ga<r.gb?x.a:x.b;if(r.pa!=null&&r.pb!=null&&r.pa!==r.pb)return r.pa<r.pb?x.a:x.b;return null}
function cal43Crest(tm,x,sz){if(tm==null)return`<span class="c43q" style="width:${sz}px;height:${sz}px">?</span>`;return`<span class="c43c ${x?'x':''}">${chip(TEAMS[tm])}</span>`}
function cal43Cell(C,iso,evs,cls){const d=pDate(iso).getDate(),m=evs.find(x=>x.k!=='draw'),dr=evs.find(x=>x.k==='draw');let inner='',col='';
 if(m){const ls=cal43Loser(m),r=m.res,draw=r&&!ls&&m.b!=null;col=cal43Col(m.ck)[1];
  inner=`<span class="c43m">${cal43Crest(m.a,ls===m.a,16)}${draw?'<i class="c43h">🤝</i>':r?'':`<i class="c43v">×</i>`}${cal43Crest(m.b,ls===m.b,16)}</span>`;
  if(r){let myT=C.club;if(m.k==='nat'){try{myT=natIdx(pbase(C.w,'me').nat)}catch(e){}}const c=ls==null?'D':ls===myT?'L':'W';inner+=`<em class="c43s f${c}">${r.ga}–${r.gb}</em>`}
  else inner+=`<em class="c43t">${m.a===C.club?t('hShort'):t('aShort')}</em>`}
 else if(dr){col=cal43Col(dr.ck)[1];inner=`<span class="c43d">${dr.logo?`<img src="logos/${dr.logo}.png" alt="">`:''}</span><em class="c43t">${t('cal43Draw')}</em>`}
 return`<button class="c43 ${cls} ${m||dr?'ev':''} k-${m?m.k:dr?'draw':''}" style="${col?`--cc:${col}`:''}" data-act="cal43D" data-v="${iso}"><b class="c43n">${d}</b>${inner}${evs.length>1?`<i class="c43p">+${evs.length-1}</i>`:''}</button>`}
function cal43Card(C,x){const ls=cal43Loser(x),r=x.res,draw=r&&!ls&&x.b!=null,A=TEAMS[x.a],B=x.b!=null?TEAMS[x.b]:null,cc=cal43Col(x.ck);
 const side=(T,tm)=>`<span class="c43bt ${ls===tm&&tm!=null?'x':''} ${tm===C.club?'me':''}">${T?`<span class="c43bc">${chip(T)}</span><b>${esc(T.s)}</b>`:`<span class="c43bc c43q">?</span><b>${t('cal43Tbd')}</b>`}</span>`;
 return`<div class="c43card" style="--k1:${cc[0]};--k2:${cc[1]};--ka:${cc[2]}"><div class="c43ch">${x.logo?`<img src="logos/${x.logo}.png" alt="">`:''}<span><b>${esc(x.nm||'')}</b><small>${esc(x.lbl||'')}</small></span>${x.b!=null&&x.k!=='nat'?`<em>${x.a===C.club?t('cal43Home'):t('cal43Away')}</em>`:''}</div>
  <div class="c43cb">${side(A,x.a)}<span class="c43mid">${r?`<b>${r.ga} – ${r.gb}</b>${r.pa!=null?`<small>${t('pensShort')} ${r.pa}–${r.pb}</small>`:''}${draw?'<i class="c43hs">🤝</i>':''}`:'<b class="vs">×</b>'}</span>${side(B,x.b)}</div></div>`}
function cal43Count(C,iso){const td=hubToday(C.L),M_=cal43Map(C);let g=0,d=0;for(const k in M_){if(k<td||k>=iso)continue;for(const x of M_[k]){if(x.k==='draw')d++;else if(!x.res)g++}}return[g,d]}
TABF.cal=C=>{const{L}=C,months=seasonMonths(L.season),td=hubToday(L);
 if(CAL43.cmT!==td||CAL43.cm==null){const dd=pDate(td);let i=months.findIndex(([y,m])=>y===dd.getFullYear()&&m===dd.getMonth());CAL43.cm=i<0?0:i;CAL43.cmT=td;CAL43.sel=null}
 const[y,m]=months[CAL43.cm],first=new Date(y,m,1,12),days=new Date(y,m+1,0).getDate(),off=(first.getDay()+6)%7,MAP=cal43Map(C),sel=CAL43.sel||td;
 const fifa=iso=>L.intl&&L.intl.wins&&L.intl.wins.some(W=>iso>=W.s&&iso<=W.e);
 const wk=[...Array(7)].map((_,i)=>fmtD(isoD(new Date(2026,7,24+i,12)),{weekday:'short'}).replace('.',''));
 let cells='';for(let i=0;i<off;i++)cells+='<span class="c43 emp"></span>';
 for(let d=1;d<=days;d++){const iso=isoD(new Date(y,m,d,12));cells+=cal43Cell(C,iso,MAP[iso]||[],`${iso<td?'past':''} ${iso===td?'today':''} ${iso===sel?'sel':''} ${fifa(iso)?'fifa':''}`)}
 const rows=Math.ceil((off+days)/7);
 const head=`<div class="c43hd"><button class="c43nv" data-act="cal43M" data-v="-1" ${CAL43.cm?'':'disabled'} aria-label="‹">‹</button><b>${cap(fmtD(isoD(first),{month:'long',year:'numeric'}))}</b><button class="c43nv" data-act="cal43M" data-v="1" ${CAL43.cm<months.length-1?'':'disabled'} aria-label="›">›</button>
  <button class="c43tdb" data-act="cal43T">${t('cal43Today')}</button><span class="c43lg"><i style="--c:${cal43Col(L.lg||'pl')[1]}">${t('cal43Lg')}</i><i style="--c:${cal43Col('cup_pl')[1]}">${t('cal43Cup')}</i><i style="--c:${cal43Col('cl')[1]}">${t('cal43Ue')}</i></span></div>`;
 const left=pnl(null,head+`<div class="c43w">${wk.map(x=>`<i>${x}</i>`).join('')}</div><div class="c43g" style="--rows:${rows}">${cells}</div>`,{cls:'grow c43p'});
 // painel do dia
 const evs=MAP[sel]||[],future=sel>td&&!L.done;
 let det=`<div class="c43dt"><small>${sel===td?t('cal43Today')+' · ':''}${cap(fmtD(sel,{weekday:'long'}))}</small><b>${fmtD(sel,{day:'numeric',month:'long'})}</b></div>`;
 det+=evs.length?evs.map(x=>x.k==='draw'?`<div class="c43card dr" style="--k1:${cal43Col(x.ck)[0]};--k2:${cal43Col(x.ck)[1]}"><div class="c43ch">${x.logo?`<img src="logos/${x.logo}.png" alt="">`:''}<span><b>${esc(x.nm||'')}</b><small>${t('cal43Draw')}</small></span></div></div>`:cal43Card(C,x)).join(''):`<p class="note c43no">${t('cal43None')}</p>`;
 if(future){const[g,dr]=cal43Count(C,sel);det+=btn(t('cal43Go',fmtD(sel,{day:'numeric',month:'short'})),'cal43Go',{cls:'p w',ico:'sim',sub:g||dr?t('cal43GoS',g,dr):t('cal43GoE'),v:sel})}
 else if(!evs.length)det+=`<p class="note">${t('cal43Pick')}</p>`;
 // próximos
 const nx=[];for(const k of Object.keys(MAP).sort())if(k>td)for(const x of MAP[k])if(x.k!=='draw'&&!x.res&&nx.length<6)nx.push([k,x]);
 const up=nx.map(([k,x])=>`<button class="c43up" data-act="cal43J" data-v="${k}" style="--cc:${cal43Col(x.ck)[1]}"><small>${fmtD(k,{day:'numeric',month:'short'})}</small>${x.logo?`<img src="logos/${x.logo}.png" alt="">`:''}${cal43Crest(x.a,false,15)}<i>×</i>${cal43Crest(x.b,false,15)}<span>${x.b!=null?esc(TEAMS[x.a===C.club?x.b:x.a].s):'?'}</span></button>`).join('');
 const right=pnl(null,`<div class="c43r">${det}${up?`<h5>${t('cal43Next')}</h5><div class="c43ups">${up}</div>`:''}${L.done?btn(t('nextSeason'),'htab',{v:'home',cls:'p w',sub:t('seasonEndGo'),chev:true}):''}</div>`,{cls:'grow c43rp'});
 return{st:'g21 c43st',b:left+right}};
ACT.cal43M=v=>{CAL43.cm=clamp((CAL43.cm|0)+(+v),0,10);renderHub(true)};
ACT.cal43D=v=>{CAL43.sel=v;renderHub(true)};
ACT.cal43T=()=>{CAL43.cmT=null;renderHub(true)};
ACT.cal43J=v=>{const C=hctx(),ms=seasonMonths(C.L.season),d=pDate(v),i=ms.findIndex(([y,m])=>y===d.getFullYear()&&m===d.getMonth());if(i>=0)CAL43.cm=i;CAL43.sel=v;renderHub(true)};
// avançar até a data simulando tudo o que estiver no caminho (jogos de todas as competições, sorteios, treinos, seleção)
let SIM43=null;
{const _rs=resultScreen;resultScreen=function(r,...a){if(SIM43){try{if(r&&r.a!=null)SIM43.out.push({...r,d:SIM43.e&&SIM43.e.d,ek:SIM43.e&&SIM43.e.k})}catch(e){}return}return _rs(r,...a)}}
{const _rh=renderHub;renderHub=function(...a){if(SIM43)return;return _rh(...a)}}
{const _oh=openHub;openHub=function(k,tab,...a){if(SIM43){if(k)HB.k=k;if(tab)HB.tab=tab;return}return _oh(k,tab,...a)}}
{const _sc=scr;scr=function(...a){if(SIM43)return;return _sc(...a)}}
{const _pv=playVid;playVid=function(src,cb){if(SIM43){try{cb&&cb()}catch(e){console.error(e)}return}return _pv(src,cb)}}
{const _ds=drawScreen;drawScreen=function(...a){if(SIM43)return;return _ds(...a)}}
{const _to=toast;toast=function(...a){if(SIM43)return;return _to(...a)}}
function adv43Step(iso){const C=hctx(),L=C.L;const e=nxNext(C);if(!e||e.d>=iso)return false;SIM43.e=e;const key=e.k+e.d;
 if(SIM43.last===key){SIM43.rep=(SIM43.rep||0)+1;if(SIM43.rep>1){const nd=isoAdd(e.d,1);if(nd>iso)return false;L.today=nd;SIM43.last=null;return true}}else{SIM43.last=key;SIM43.rep=0}
 if(hubToday(L)<e.d)L.today=e.d;nxRun(C,e,true);return true}
ACT.cal43Go=v=>{const C=hctx();if(!C||!C.L||C.L.done)return;const iso=v||CAL43.sel;if(!iso||iso<=hubToday(C.L))return;const[g0,d0]=cal43Count(C,iso),total=Math.max(1,g0+d0);RER=null;
 scr(`<div class="advl"><div class="advc"><div class="advball"></div><b>${t('cal43Run')}</b><small id="advd"></small><div class="advbar"><i id="advb"></i></div><div class="advr" id="advr"></div></div></div>`,{cls:'sub'});
 SIM43={out:[],e:null};let n=0;
 const fin=()=>{const S_=SIM43;SIM43=null;const C2=hctx(),L=C2.L;try{if(!L.done&&hubToday(L)<iso){L.today=iso;hubToday(L)}}catch(e){}CAL43.sel=null;CAL43.cmT=null;persist();adv43Summary(S_.out,iso)};
 const tick=()=>{if(!SIM43)return;const t0=performance.now();let more=true;try{while(more&&performance.now()-t0<40&&n<400){more=adv43Step(iso);n++}}catch(e){console.error(e);more=false}
  const done=SIM43.out.length,b=$('advb'),dd=$('advd'),rr=$('advr'),last=SIM43.out[done-1];
  if(b)b.style.width=Math.round(clamp(done/total,0,1)*100)+'%';if(dd)dd.textContent=`${fmtD(hubToday(hctx().L),{day:'numeric',month:'long'})} · ${Math.min(done,total)}/${total}`;
  if(rr&&last&&TEAMS[last.a]&&TEAMS[last.b])rr.innerHTML=`${chip(TEAMS[last.a])}<b>${last.ga} – ${last.gb}</b>${chip(TEAMS[last.b])}`;
  if(more&&n<400)setTimeout(tick,16);else setTimeout(fin,200)};
 setTimeout(tick,60)};
function adv43Summary(out,iso){const C=hctx();RER=null;if(!out.length){HB.tab='cal';renderHub();return}
 const W_=out.filter(r=>r.ga>r.gb||(r.ga===r.gb&&r.pa!=null&&r.pa>r.pb)).length,D_=out.filter(r=>r.ga===r.gb&&(r.pa==null||r.pa===r.pb)).length,L_=out.length-W_-D_;
 const cards=out.map(r=>{const ls=r.ga<r.gb?r.a:r.gb<r.ga?r.b:(r.pa!=null&&r.pa!==r.pb?(r.pa<r.pb?r.a:r.b):null),c=ls==null?'D':ls===r.a?'L':'W';
  return`<div class="a43r f${c}"><small>${r.d?fmtD(r.d,{day:'numeric',month:'short'}):''}</small><span class="a43m">${cal43Crest(r.a,ls===r.a,26)}${ls==null?'<i class="c43h">🤝</i>':''}<b>${r.ga}–${r.gb}</b>${cal43Crest(r.b,ls===r.b,26)}</span><em>${esc(TEAMS[r.b].s)}</em></div>`}).join('');
 scr(layout({title:t('cal43Done',fmtD(iso,{day:'numeric',month:'long'})),back:'cal43Back',body:pnl(t('recLine',W_,D_,L_),`<div class="a43g">${cards}</div>`,{cls:'fill a43p'}),foot:btn(t('cal43Back'),'cal43Back',{cls:'p big',chev:true})}),{cls:'sub'})}
ACT.cal43Back=()=>{HB.tab='cal';renderHub()};
