// SoccerGame — extras: impedimento, goleiros que reagem ao chute, assistir do banco (velocidade até 3×),
// substituição do jogador, avanço de datas com carregamento real e as cerimônias de chegada ao clube.

/* ================= IMPEDIMENTO ================= */
// linha do penúltimo defensor (o goleiro conta) para quem ataca com 'team'
function offLine(team){const d=M.teams[team].dir,xs=M.tp[team^1].map(p=>p.x*d).sort((a,b)=>b-a);return xs.length>1?xs[1]:xs[0]||0}
const _kickAtOff=kickAt;
kickAt=function(p,tx,ty,sp,vz,err,kind){const st=M.state;_kickAtOff(p,tx,ty,sp,vz,err,kind);const b=M.ball;b.gkPlan=null;M.offs=null;
 if(st!=='play')return;// lateral, escanteio e tiro de meta não têm impedimento
 const d=M.teams[p.team].dir,lim=Math.max(offLine(p.team),b.x*d),set=new Set();
 for(const q of M.tp[p.team])if(q!==p&&q.role!==0&&q.x*d>lim+4&&(q.x-W/2)*d>0)set.add(q);
 if(set.size)M.offs={team:p.team,set}};
const _takeOff=take;
take=function(p){const O=M.offs;M.offs=null;
 if(O&&M.state==='play'&&p.team===O.team&&O.set.has(p)){callOffside(p);return}
 _takeOff(p)};
function callOffside(p){const b=M.ball;b.owner=null;b.vx*=.15;b.vy*=.15;b.vz=0;b.intended=null;b.kind='';
 M.offN=M.offN||[0,0];M.offN[p.team]++;
 M.state='foul';M.stateT=0;M.charging=false;M.foul={f:p,v:p,x:clamp(p.x,4,W-4),y:clamp(p.y,4,H-4),pk:false,card:null,att:p.team^1,def:p.team,shown:true};
 M.flag={x:p.x,t:1.8};if(M.rt&&p===M.pro)rtAdd('offs');
 if(!M.demo){sfx.whistle(1);showMsg(t_('mOffside'),false,1.4)}}
// a IA de quem ataca evita ficar impedida (quem corre para a frente espera na linha)
const _thinkOff=think;
think=function(p,dt){_thinkOff(p,dt);const b=M.ball,o=b.owner;
 if(!o||o.team!==p.team||o===p||p.role===0||p===M.ctrl&&!M.demo||M.state!=='play'||!p.want)return;
 // cada atacante erra a leitura da linha de vez em quando (atacantes que vivem no limite erram mais)
 p.offT=(p.offT||0)-dt;if(p.offT<=0){p.offT=1.5+rnd()*2.5;p.offE=rnd()<(p.role===3?.6:.25)?8+rnd()*22:-2-rnd()*4}
 const d=M.teams[p.team].dir,line=Math.max(offLine(p.team),b.x*d),lim=line+p.offE;if(p.tx*d>lim&&(p.tx-W/2)*d>0)p.tx=lim*d;
 // atacante que se antecipa: corre para trás da defesa (às vezes cedo demais)
 else if(p.role===3&&p.offE>0&&(line-W/2)*d>-W*.1&&p.tx*d<lim){p.tx=lim*d;p.sprint=true}};

/* ================= GOLEIROS ================= */
// o goleiro lê o chute: calcula onde a bola cruza a linha e pula; a chance de defender depende do goleiro,
// da distância, da força e de quão no canto a bola vai
function gkReact(){const b=M.ball;if(b.owner||b.kind!=='shot'||b.gkPlan||M.pkShot)return;
 const t=b.last^1,g=gkOf(t);if(!g||g.gd)return;const gx=M.teams[t].dir>0?0:W,dir=gx>W/2?1:-1;
 if(b.vx*dir<=0)return;const dist=Math.abs(gx-b.x);if(dist>340)return;
 const tt=(gx-b.x)/b.vx,y=b.y+b.vy*tt,z=b.z+b.vz*tt-G*tt*tt/2;
 if(Math.abs(y-H/2)>GW/2+3||z>GH+3||z<-2){b.gkPlan='off';return}
 const sk=M.teams[t].ai.gk,sp=hyp(b.vx,b.vy),lat=Math.abs(y-g.y),high=z>GH*.6;
 const p=clamp(.47+sk*.3+((g.gkv||g.o)-75)*.014-lat/GW*.38-(high&&lat>22?.12:0)-Math.max(0,(sp-430)/700)+(dist>200?.1:0),.12,.9);
 const save=rnd()<p;b.gkPlan=save?'save':'beat';b.gkTry=g;
 const ty=save?y:y+(y>g.y?-1:1)*(12+rnd()*14);
 g.gd={y0:g.y,y1:clamp(ty,H/2-GW/2-6,H/2+GW/2+6),z:clamp(z,0,GH),t:0,dur:clamp(tt*.75,.16,.42),del:clamp(.12-sk*.08,.02,.12)};
 M.gkShot={type:'gk',g,gx,d:dir,so:false,taker:b.kicker}}

/* ================= PASSO DA PARTIDA: banco, substituições, velocidade ================= */
const _newMatchX=newMatch;
newMatch=function(t0,t1,opt={}){const m=_newMatchX(t0,t1,opt);
 m.speed=1;m.spect=!!opt.spect;m.subAt=opt.subAt||null;m.subSlot=opt.subSlot;m.subCard=opt.subCard||null;m.bench0=(opt.bench0||[]).slice();m.subOff=[];m.subChk=65;m.askOff=false;
 return m};
// assistindo do banco: o time cobra as bolas paradas sozinho
const _userSideX=userSide;userSide=function(team){return !M.spect&&_userSideX(team)};
const _updCtrl=updateCtrl;
updateCtrl=function(dt){if(M.spect){M.ctrl=null;return}_updCtrl(dt)};
function zeroSt(st){const o={};for(const k in st)o[k]=0;return o}
// troca a identidade de um jogador em campo (entra outro no mesmo lugar)
function swapIn(p,c){M.subOff.push({pid:p.pid,team:p.team,st:{...p.st}});
 Object.assign(p,{pid:c.id,nm:c.nm||'',o:c.o,num:c.num||p.num,skin:clamp(c.sk|0,0,SKIN.length-1),ey:clamp(c.ey|0,0,EYES.length-1),hair:clamp(c.hc|0,0,HAIR.length-1),hs:clamp(c.hs|0,0,N_HS-1),bd:clamp(c.bd|0,0,N_BD-1),sl:c.sl|0,so:c.so|0,tu:c.tu|0,bc:clamp(c.bc|0,0,BOOTS.length-1),fc:c.fc==null?-1:c.fc|0,gl:c.gl|0,cel:clamp(c.cel||1,1,N_CEL)});
 const A=physAttrs({...c,o:c.o});p.pac=A.pac;p.acl=A.acc;p.sta=A.sta;p.spd=(.78+A.pac*.0028);p.accK=3.4+A.acc*.052;p.acc=clamp(1.35-(c.o-60)*.014,.55,1.35);p.pas=p.acc;p.tq=clamp((c.o-60)/30,0,1);
 p.st=zeroSt(p.st);p.en=1;p.yc=0;p.card=null;
 const k=M.all.indexOf(p);if(REC.meta&&REC.meta.pl[k])Object.assign(REC.meta.pl[k],{skin:p.skin,hair:p.hair,hs:p.hs,bd:p.bd,ey:p.ey,num:p.num,nm:p.nm,sl:p.sl,so:p.so,tu:p.tu,bc:p.bc})}
function deadBall(){return M.state==='walk'||M.state==='restart'||M.state==='kickoff'||M.state==='foul'}
function doSubIn(){const c=M.subCard;M.subAt=null;if(!c)return;
 const p=M.tp[0].find(q=>q.i===M.subSlot&&q.role!==0)||M.tp[0].filter(q=>q.role!==0).sort((a,b)=>a.o-b.o)[0];if(!p)return;
 swapIn(p,c);M.pro=p;M.spect=false;M.speed=1;M.subIn=Math.max(1,Math.floor(curMin()));rtInit();setTouchMode.k='';
 sfx.whistle(1);showMsg(t('subIn',M.subIn),true,2.4,`${M.score[0]} – ${M.score[1]}`)}
function doSubOff(){const p=M.pro;if(!p)return;const c=M.bench0.shift();M.proOff={team:p.team,role:p.role,off:false};
 if(c)swapIn(p,c);else{M.subOff.push({pid:p.pid,team:p.team,st:{...p.st}});p.pid=null;p.st=zeroSt(p.st)}
 M.pro=null;M.spect=true;M.proSubbed=Math.max(1,Math.floor(curMin()));setTouchMode.k='';askBench(true)}
const _stepX=step;
step=function(dt){if(!M){return}
 if(M.state==='play'){gkReact();
  if(M.gkShot){const r=spotResolve(M.gkShot,dt);if(r){const sh=M.gkShot;M.gkShot=null;if(r==='save'){if(sh.taker)sh.taker.st.sot++;if(!M.demo)showMsg(t_('mSave'),true,.9);if(M.rt&&sh.taker===M.pro)rtAdd('sot')}}else if(M.ball.owner||M.ball.kind!=='shot')M.gkShot=null}}
 if(M.flag){M.flag.t-=dt;if(M.flag.t<=0)M.flag=null}
 if(M.sp)M._spUser=!!M.sp.user;
 {const k=(M.spect?1:0)+(M.ff?2:0)+(M.demo?4:0);if(k!==M._spdK){M._spdK=k;spdUI()}}
 // reserva entra no jogo quando chega o minuto e a bola para
 if(M.spect&&M.subAt&&curMin()>=M.subAt&&(deadBall()||curMin()>=M.subAt+5))doSubIn();
 // técnico tira quem vai mal (carreira de jogador)
 if(M.pro&&M.rt&&!M.demo&&M.state==='play'&&curMin()>=M.subChk){M.subChk+=5;const v=M.rt.v;if((v<5.6&&rnd()<.5)||(curMin()>=80&&v<6.2&&rnd()<.3))M.wantOff=true}
 if(M.wantOff&&M.pro&&deadBall()&&M.state!=='foul'){M.wantOff=false;doSubOff()}
 // expulso: pergunta se quer assistir o resto
 if(M.proOff&&M.proOff.off!==false&&!M.askOff&&M.state!=='foul'){M.askOff=true;M.spect=true;askBench(false)}
 // saída de bola: quem dá a saída não pode sair conduzindo — tem que passar, cruzar ou chutar
 if(M.state==='kickoff'){const o=M.ball.owner;if(o)M.ko={p:o,x:o.x,y:o.y,t:0,warn:false}}
 _stepX(dt);
 if(M&&M.ko){const K=M.ko,p=K.p;
  if(M.ball.owner!==p||(M.state!=='play'&&M.state!=='kickoff'))M.ko=null;
  else{p.x=K.x;p.y=K.y;p.vx=p.vy=0;if(M.state==='play'){K.t+=dt;
   const human=p===M.ctrl&&!M.demo&&!M.spect;
   if(human){if(K.t>.25&&!K.warn){K.warn=true;showMsg(t_('mKoPass'),true,1.6)}}
   else if(K.t>.45+rnd()*.3){if(!aiPass(p,'safe')&&!aiPass(p,'any')){const q=M.tp[p.team].filter(x=>x!==p&&x.role!==0).sort((a,b)=>hyp(a.x-p.x,a.y-p.y)-hyp(b.x-p.x,b.y-p.y))[0];if(q)passTo(p,q,false,.02)}M.ko=null}}}}};
// fim de jogo: estatísticas de quem saiu também contam
const _finishX=finishMatch;
finishMatch=function(){if(M&&!M.demo&&M.onEnd&&M.subOff&&M.subOff.length){const f=M.onEnd;M.onEnd=r=>{for(const s of M.subOff)if(s.pid!=null&&!r.pst.some(x=>x[0]===s.pid&&s.pid!=='me'))r.pst.push([s.pid,s.team,s.st]);
  if(M.proSubbed){r.proOut=M.proSubbed;const me=r.pst.find(x=>x[0]==='me');if(!me){const s=M.subOff.find(x=>x.pid==='me');if(s)r.pst.push(['me',s.team,s.st])}}f(r)}}
 hideBench();_finishX()};
// rating: impedimento
Object.assign(RT_EV,{offs:[-.1,'rOffside']});
// banco: assistir o resto ou simular até o fim
function askBench(sub){M.paused=true;const el=$('bnch');if(!el)return;el.hidden=false;
 el.innerHTML=`<div class="bnw"><b>${t(sub?'bnSubbed':'bnSentOff')}</b><small>${M.score[0]} – ${M.score[1]} · ${Math.floor(curMin())}'</small>
  <div class="row">${btn(t('bnWatch'),'bnWatch',{cls:'p',ico:'play',sub:t('bnWatchSub')})}${btn(t('bnSim'),'bnSim',{ico:'sim',sub:t('bnSimSub')})}</div></div>`}
function hideBench(){const el=$('bnch');if(el)el.hidden=true}
ACT.bnWatch=()=>{hideBench();M.paused=false;M.speed=1;spdUI()};
ACT.bnSim=()=>{hideBench();fastSim()};
// simula o resto da partida sem desenhar, com barra de progresso
function fastSim(){const el=$('bnch');M.paused=true;const m=M,t0=curMin();el.hidden=false;
 el.innerHTML=`<div class="bnw"><b>${t('bnSimming')}</b><div class="advbar"><i id="fsb"></i></div><small id="fst"></small></div>`;
 const tick=()=>{if(M!==m)return;let n=0;while(n<1800&&!m.ended&&M===m){step(1/60);n++}
  const prog=clamp((curMin()-t0)/Math.max(1,(m.period<=2?90:120)-t0),0,1),b=$('fsb'),s=$('fst');if(b)b.style.width=Math.round(prog*100)+'%';if(s)s.textContent=`${m.score[0]} – ${m.score[1]} · ${Math.floor(curMin())}'`;
  if(!m.ended&&M===m)setTimeout(tick,0)};
 M.paused=false;M.ff=true;spdUI();setTimeout(tick,30)}
// velocidade de reprodução (só assistindo do banco)
function spdUI(){const b=$('spd');if(!b)return;const on=!!(M&&M.spect&&!M.demo&&!M.ff);b.hidden=!on;if(on)b.textContent=(M.speed||1)+'×';document.body.classList.toggle('spect',on)}
ACT.spd=()=>{if(!M)return;M.speed=M.speed>=3?1:M.speed+1;spdUI()};

/* ================= BANCO NA CARREIRA DE JOGADOR ================= */
// reserva: escolher entre assistir do banco (e entrar no 2º tempo) ou pular até entrar / simular
const _hplayX=ACT.hplay;
ACT.hplay=()=>{const C=hctx();if(C.k!=='pc'||ccStat()!=='sub'||HB.benchPick)return _hplayX();
 const{w,club}=C;scr(layout({title:t('bnTitle'),back:'hback',body:pnl(null,`<div class="verdict">${t('bnOnBench')}</div><p class="note">${t('bnOnBenchSub')}</p>
  <div class="col">${btn(t('bnWatchFull'),'bnPick',{v:'watch',cls:'p big',ico:'play',sub:t('bnWatchFullSub'),af:true})}${btn(t('bnSkip'),'bnPick',{v:'skip',ico:'play',sub:t('bnSkipSub')})}${btn(t('bnSimAll'),'bnPick',{v:'sim',ico:'sim',sub:t('bnSimAllSub')})}</div>`,{cls:'grow'})}),{cls:'sub'})};
ACT.bnPick=v=>{if(v==='sim'){ACT.hsim?ACT.hsim():0;return}HB.benchPick=v;try{_hplayX()}finally{HB.benchPick=null}};
// na hora de jogar: no modo "assistir", o jogo começa do início com você no banco
const _playMatchX=playMatch;
playMatch=function(a,b,opt,onEnd){if(HB.benchPick==='watch'&&opt&&opt.start&&opt.proId==='me'){const C=hctx(),w=C.w;
  const em=opt.start.min,lu0=opt.lu0.slice(),slot=lu0.findIndex(c=>c.id==='me');const xiIds=lu0.map(c=>c.id);
  const orig=pickXI(w,C.club,opt.form0||clubForm(C.club),{ids:clubIds(w,C.club).filter(id=>id!=='me')});
  const lu=orig.map(id=>pcard(w,id)),bench=clubIds(w,C.club).filter(id=>id!=='me'&&!orig.includes(id)).slice(0,5).map(id=>pcard(w,id));
  opt={...opt,lu0:lu,start:null,proId:null,spect:true,subAt:em,subSlot:slot,subCard:pcard(w,'me'),bench0:bench}}
 else if(opt&&opt.proId==='me'&&!opt.bench0&&HB.k==='pc'){const C=hctx();if(C&&C.w&&C.club!=null){const w=C.w,ids=(opt.lu0||[]).map(c=>c.id);opt={...opt,bench0:clubIds(w,C.club).filter(id=>id!=='me'&&!ids.includes(id)).slice(0,5).map(id=>pcard(w,id))}}}
 return _playMatchX(a,b,opt,onEnd)};

/* ================= AVANÇAR DATAS COM CARREGAMENTO REAL ================= */
function advStep(C,iso,out){if(C.L.done||C.L.dates[C.L.round]>=iso||(C.k==='mc'&&mc.fired))return false;
 if(C.L.cl){clTick(C.L,C.L.dates[C.L.round]);if(C.L._natOut){out.push(...C.L._natOut);C.L._natOut=null}if(clDrawDue(C.L,C.L.dates[C.L.round]))return false}
 const d=C.L.dates[C.L.round],res=simUserRound(C);if(C.L._natOut){out.push(...C.L._natOut);C.L._natOut=null}afterMatch(C,res,false);const v=clubView(C.w,res,C.club);v.d=d;out.push(v);return true}
function advanceTo(iso){const out=[];let C=hctx();while(advStep(C,iso,out))C=hctx();persist();return out}
ACT.hadv=()=>{if(!HB.sel)return;const iso=HB.sel;HB.sel=null;let C=hctx();const L=C.L,from=L.round;
 const total=Math.max(1,L.dates.filter((d,i)=>i>=L.round&&d<iso).length),out=[];RER=null;
 scr(`<div class="advl"><div class="advc"><div class="advball"></div><b>${t('advTitle')}</b><small id="advd"></small><div class="advbar"><i id="advb"></i></div><div class="advr" id="advr"></div></div></div>`,{cls:'sub'});
 const tick=()=>{const t0=performance.now();let more=true;
  while(more&&performance.now()-t0<45){more=advStep(C,iso,out);C=hctx()}
  const done=C.L.round-from,last=out[out.length-1],p=clamp(done/total,0,1),b=$('advb'),dd=$('advd'),rr=$('advr');
  if(b)b.style.width=Math.round(p*100)+'%';if(dd)dd.textContent=`${fmtD(C.L.done?C.L.dates[C.L.dates.length-1]:C.L.dates[C.L.round],{day:'numeric',month:'long'})} · ${Math.min(done,total)}/${total}`;
  if(rr&&last&&TEAMS[last.a]&&TEAMS[last.b])rr.innerHTML=`${chip(TEAMS[last.a])}<b>${last.ga} – ${last.gb}</b>${chip(TEAMS[last.b])}`;
  if(more)setTimeout(tick,16);else{persist();setTimeout(()=>simSummary(out),250)}};
 setTimeout(tick,60)};

/* ================= CHEGADA AO CLUBE ================= */
// 3 cerimônias, pelo overall: até 75 (escritório), 76 a 85 (coletiva de imprensa), 86+ (estádio lotado à noite)
const _renderHubX=renderHub;
renderHub=function(keep){if(HB.k==='pc'&&pc&&pc.arrive!=null&&!ARR.on){const c=pc.arrive;pc.arrive=null;persist();arrival(c,()=>renderHub(keep));return}return _renderHubX(keep)};
const _pcMoveNowX=pcMoveNow;
pcMoveNow=function(L){const c=pc.move&&pc.move.c;_pcMoveNowX(L);if(c!=null)pc.arrive=c};
const ARR={on:false};
function suitSVG(b,o){const sk=SKIN[b.sk|0]||SKIN[1],hc=HAIR[b.hc|0]||HAIR[0],hair=figHair(b.hs|0,hc),js=o.suit||'#16181d',tie=o.tie||'#7a1020',pose=o.pose||'idle';
 const H={idle:[[38,112],[82,112]],shake:[[38,112],[104,92]],shakeL:[[16,92],[82,112]],up:[[36,6],[84,6]],clapA:[[50,84],[70,84]],clapB:[[57,82],[63,82]],wave:[[38,112],[98,20]],hold:[[42,86],[78,86]],holdR:[[38,112],[96,88]]}[pose]||[[38,112],[82,112]];
 const arm=(sx,h)=>`<path d="M${sx} 64Q${(sx+h[0])/2+(sx<60?-6:6)} ${(64+h[1])/2+4} ${h[0]} ${h[1]}" fill="none" stroke="${js}" stroke-width="12" stroke-linecap="round"/><path d="M${h[0]} ${h[1]}l0 0" stroke="#f2f2f2" stroke-width="12.5" stroke-linecap="round" opacity=".9"/><circle cx="${h[0]}" cy="${h[1]}" r="5" fill="${sk}"/>`;
 const face=faceSVG(b,'st'+(++FIG_N))+(o.glasses?`<path d="M48 36h10v5h-10zM62 36h10v5h-10zM58 38h4" fill="#111" stroke="#111" stroke-width="1"/>`:'');
 const body=`<path d="M46 122L44 188H58L60 132L62 188H76L74 122Z" fill="${js}"/><path d="M40 188h20v5H38zM60 188h20l2 5H60z" fill="#0a0a0a"/><path d="M38 60Q60 52 82 60L84 126H36Z" fill="${js}"/><path d="M52 56L60 84L68 56Z" fill="#f4f4f4"/><path d="M58.5 60L61.5 60L63 80L60 86L57 80Z" fill="${tie}"/><path d="M52 56L60 84L46 66M68 56L60 84L74 66" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="1.5"/>`;
 const up=pose==='up';
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 200">${up?'':''}${body}${arm(42,H[0])}${arm(78,H[1])}<g>${hair.b||''}${face}${hair.f||''}</g></svg>`}
function svgImg(svg){return new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})}
function logoImg(logo){return new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src=`logos/${logo}.png`})}
function drawJersey(x,y,w,kit,name,num,c){const h=w*1.05;c.save();c.translate(x,y);
 c.beginPath();c.moveTo(-w*.32,-h*.5);c.lineTo(-w*.5,-h*.38);c.lineTo(-w*.42,-h*.12);c.lineTo(-w*.3,-h*.18);c.lineTo(-w*.3,h*.5);c.lineTo(w*.3,h*.5);c.lineTo(w*.3,-h*.18);c.lineTo(w*.42,-h*.12);c.lineTo(w*.5,-h*.38);c.lineTo(w*.32,-h*.5);c.quadraticCurveTo(0,-h*.4,-w*.32,-h*.5);c.closePath();
 c.fillStyle=kit.c1;c.fill();c.save();c.clip();const pat=(KITS[kit.s]||{}).p||kit.kit;c.fillStyle=kit.c2;if(pat==='vstripes')for(let i=1;i<5;i+=2)c.fillRect(-w*.5+i*w/5,-h*.5,w/5,h);else if(pat==='hoops')for(let i=1;i<5;i+=2)c.fillRect(-w*.5,-h*.5+i*h/5,w,h/5);else if(pat==='halves')c.fillRect(0,-h*.5,w*.5,h);else if(pat==='diag'){c.beginPath();c.moveTo(w*.5,-h*.5);c.lineTo(w*.5,h*.5);c.lineTo(-w*.5,h*.5);c.fill()}else if(pat==='cband')c.fillRect(-w*.14,-h*.5,w*.28,h);c.restore();
 c.strokeStyle=kit.c2;c.lineWidth=Math.max(1,w*.03);c.stroke();
 const tc=lightC(kit.c1)?'#14161c':'#ffffff';c.fillStyle=tc;c.textAlign='center';c.textBaseline='middle';
 c.font=`800 ${Math.round(w*.13)}px 'Barlow Condensed',sans-serif`;c.fillText(String(name).toUpperCase(),0,-h*.24);
 c.font=`800 ${Math.round(w*.42)}px 'Barlow Condensed',sans-serif`;c.fillText(String(num),0,h*.12);c.restore()}
async function arrival(club,then){const w=pc.lg.w,me=w.pl.me,b=me.b||{},o=me.o||70,T=TEAMS[club],lvl=o<=75?1:o<=85?2:3;
 ARR.on=true;const el=$('arr');el.hidden=false;el.innerHTML=`<canvas id="arrc"></canvas><div class="arrw" id="arrw" hidden></div><div class="arrskip">${t('tapSkip')}</div>`;
 const cv=$('arrc'),c=cv.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1);let Wd=innerWidth,Hd=innerHeight;cv.width=Wd*dpr;cv.height=Hd*dpr;c.scale(dpr,dpr);
 const pres={sk:1,hc:5,hs:1,bd:0},agent={sk:3,hc:0,hs:0,bd:2},kit={...T};
 const poses=['idle','shake','shakeL','up','clapA','clapB','wave','hold','holdR'],IM={me:{},pr:{},ag:{}};
 await Promise.all(poses.flatMap(p=>[svgImg(suitSVG(b,{pose:p,suit:'#121317',tie:T.c1})).then(i=>IM.me[p]=i),svgImg(suitSVG(pres,{pose:p,suit:'#1d2433',tie:T.c1})).then(i=>IM.pr[p]=i),svgImg(suitSVG(agent,{pose:p,suit:'#4a4f58',tie:'#1f3c88',glasses:true})).then(i=>IM.ag[p]=i)]));
 const logo=await logoImg(T.logo);
 const dur=lvl===1?4.6:lvl===2?6.2:10.6;let t0=performance.now(),done=false,skip=false;
 const fl=[];// flashes
 const person=(im,x,yFeet,hgt)=>{if(!im)return;const wv=hgt*.6;c.drawImage(im,x-wv/2,yFeet-hgt,wv,hgt)};
 const flash=(x,y,r,a)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};
 // estádio: arquibancada desenhada uma vez
 let stands=null;if(lvl===3){stands=document.createElement('canvas');stands.width=Wd;stands.height=Hd;const s=stands.getContext('2d');
  const g=s.createLinearGradient(0,0,0,Hd*.5);g.addColorStop(0,'#02040a');g.addColorStop(1,'#0c1424');s.fillStyle=g;s.fillRect(0,0,Wd,Hd);
  for(let i=0;i<60;i++){s.fillStyle=`rgba(255,255,255,${.3+Math.random()*.5})`;s.fillRect(Math.random()*Wd,Math.random()*Hd*.12,1.2,1.2)}
  for(let k=0;k<5;k++){const y0=Hd*(.1+k*.075),y1=y0+Hd*.075;s.fillStyle=`hsl(220,20%,${9+k*2}%)`;s.fillRect(0,y0,Wd,y1-y0);
   for(let i=0;i<Wd/3;i++){const cl=[T.c1,T.c2,'#d9d9d9','#3a4458','#8a6a4a'][(Math.random()*5)|0];s.fillStyle=cl;s.globalAlpha=.55+Math.random()*.4;s.fillRect(Math.random()*Wd,y0+Math.random()*(y1-y0-3),2.2,3);s.globalAlpha=1}}
  for(const x of[Wd*.08,Wd*.92]){const g2=s.createRadialGradient(x,Hd*.06,0,x,Hd*.06,Hd*.45);g2.addColorStop(0,'rgba(255,250,220,.55)');g2.addColorStop(1,'rgba(255,250,220,0)');s.fillStyle=g2;s.fillRect(0,0,Wd,Hd)}}
 const welcome=()=>{if(done)return;done=true;const ww=$('arrw');ww.hidden=false;
  ww.innerHTML=`<div class="arrcard">${T.logo?`<img src="logos/${T.logo}.png" alt="">`:''}<div class="arrbust">${bustSVG(b,{c1:T.c1,c2:T.c2,s:T.s,logo:T.logo,kit:T.kit},120,me.n)}</div><b>${t('arrWelcome',tn(club))}</b><small>${esc(pc.name)} · ${me.n}</small>${btn(t('continue'),'arrNext',{cls:'p big',chev:true,af:true})}</div>`;const sk=$('arr').querySelector('.arrskip');if(sk)sk.hidden=true};
 ARR.then=()=>{ARR.on=false;el.hidden=true;el.innerHTML='';then()};
 el.onclick=e=>{if(e.target.closest('.arrw'))return;skip=true};
 const frame=now=>{if(!ARR.on||done&&skip)return;let tt=(now-t0)/1000;if(skip)tt=dur+1;
  c.clearRect(0,0,Wd,Hd);const floor=Hd*.9,ph=Hd*.62;
  if(lvl===1){// escritório: aperto de mão com o presidente e com o empresário
   const g=c.createLinearGradient(0,0,0,Hd);g.addColorStop(0,'#2b3442');g.addColorStop(.72,'#1b2230');g.addColorStop(.72,'#3b2a1e');g.addColorStop(1,'#24180f');c.fillStyle=g;c.fillRect(0,0,Wd,Hd);
   c.fillStyle='#0b1220';c.fillRect(Wd*.06,Hd*.1,Wd*.22,Hd*.38);for(let i=0;i<40;i++){c.fillStyle='rgba(255,214,120,.7)';c.fillRect(Wd*.07+((i*37)%100)/100*Wd*.2,Hd*.3+((i*53)%60)/60*Hd*.16,2,3)}
   if(logo)c.drawImage(logo,Wd*.5-Hd*.12,Hd*.06,Hd*.24,Hd*.24);
   const S=ph/200,cx=Wd*.5,px=cx-92*S,ax=cx+92*S,ph1=tt>.8&&tt<2.4,ph2=tt>=2.4&&tt<3.9;
   person(IM.pr[ph1?'shake':'idle'],px,floor,ph);person(IM.ag[ph2?'shakeL':'idle'],ax,floor,ph);person(IM.me[ph1?'shakeL':ph2?'shake':'idle'],cx,floor,ph);
  }else if(lvl===2){// coletiva: painel com escudos, presidente entrega a camisa, flashes
   c.fillStyle='#0d1f3c';c.fillRect(0,0,Wd,Hd);const step=Hd*.16;
   for(let y=0;y<Hd*.75;y+=step)for(let x=((y/step)%2)*step/2;x<Wd;x+=step){if(logo){c.globalAlpha=.85;c.drawImage(logo,x+step*.22,y+step*.18,step*.5,step*.5);c.globalAlpha=1}else{c.fillStyle=T.c1;c.fillRect(x,y,step*.5,step*.5)}}
   const S=ph/200,cx=Wd*.56,px=cx-100*S,give=tt>1.8&&tt<3,up=tt>=3;
   person(IM.pr[give?'holdR':tt<1.8?'hold':'idle'],px,floor,ph);person(IM.me[up?'up':give?'hold':'idle'],cx,floor,ph);
   const jw=ph*.34;if(tt<1.8)drawJersey(px,floor-ph*.55,jw,kit,pc.name,me.n,c);else if(tt<3){const f=(tt-1.8)/1.2;drawJersey(px+(cx-px)*f,floor-ph*.55-Math.sin(f*Math.PI)*ph*.05,jw,kit,pc.name,me.n,c)}else drawJersey(cx,floor-ph*1.02,jw*1.1,kit,pc.name,me.n,c);
   c.fillStyle='#14161c';c.fillRect(0,Hd*.74,Wd,Hd*.26);c.fillStyle='#2a2f3a';c.fillRect(0,Hd*.74,Wd,Hd*.02);
   // fotógrafos na frente
   for(let i=0;i<14;i++){const x=(i+.5)*Wd/14+Math.sin(i*7)*12,y=Hd*.95+Math.cos(i*3)*8;c.fillStyle='#050608';c.beginPath();c.arc(x,y-Hd*.09,Hd*.045,0,7);c.fill();c.fillRect(x-Hd*.07,y-Hd*.05,Hd*.14,Hd*.2);c.fillStyle='#1c1e24';c.fillRect(x-Hd*.03,y-Hd*.13,Hd*.06,Hd*.04)}
   const rate=tt>3?.55:.25;if(Math.random()<rate)fl.push({x:Math.random()*Wd,y:Hd*.82+Math.random()*Hd*.1,t:0});
  }else{// estádio à noite: tapete vermelho, aplausos, aceno, camisa para o alto
   c.drawImage(stands,0,0);const hz=Hd*.48;
   c.fillStyle='#1d5a2d';c.beginPath();c.moveTo(0,hz);c.lineTo(Wd,hz);c.lineTo(Wd,Hd);c.lineTo(0,Hd);c.fill();
   for(let k=0;k<8;k++){const y0=hz+(Hd-hz)*(k/8)**1.6,y1=hz+(Hd-hz)*((k+1)/8)**1.6;if(k%2){c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,y0,Wd,y1-y0)}}
   const ccx=Wd*.5,ccy=hz+(Hd-hz)*.32;c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2;c.beginPath();c.ellipse(ccx,ccy,Wd*.16,(Hd-hz)*.12,0,0,7);c.stroke();c.beginPath();c.moveTo(0,ccy);c.lineTo(Wd,ccy);c.stroke();
   c.fillStyle='#b3121f';c.beginPath();c.moveTo(ccx-Wd*.02,ccy);c.lineTo(ccx+Wd*.02,ccy);c.lineTo(ccx+Wd*.09,Hd);c.lineTo(ccx-Wd*.09,Hd);c.fill();
   const wf=clamp((tt-.6)/3.4,0,1),yy=Hd*1.02+(ccy+Hd*.02-Hd*1.02)*wf,sc=1-.42*wf,hgt=ph*1.05*sc,bob=wf<1?Math.abs(Math.sin(tt*9))*4*sc:0;
   let pose='idle';if(tt>4.2&&tt<5.6)pose=Math.floor(tt*7)%2?'clapA':'clapB';else if(tt>=5.6&&tt<6.8)pose='wave';else if(tt>=6.8&&tt<8.2)pose='hold';else if(tt>=8.2)pose='up';
   const prx=ccx+Wd*.45-(Wd*.45-hgt*.5)*clamp((tt-6)/1.4,0,1);
   if(tt>6)person(IM.pr[tt<8.2?'hold':'idle'],prx,yy,hgt);
   person(IM.me[pose],ccx,yy-bob,hgt);
   const jw=hgt*.34;if(tt>6&&tt<7.4)drawJersey(prx,yy-hgt*.55,jw,kit,pc.name,me.n,c);else if(tt>=7.4&&tt<8.2)drawJersey(ccx,yy-hgt*.55,jw,kit,pc.name,me.n,c);else if(tt>=8.2)drawJersey(ccx,yy-hgt*1.02,jw*1.1,kit,pc.name,me.n,c);
   const rate=tt>8?1.6:tt>4?.9:.5;for(let k=0;k<rate*3;k++)if(Math.random()<.5)fl.push({x:Math.random()*Wd,y:Hd*(.1+Math.random()*.38),t:0,s:.5})}
  for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.t+=1/60;const a=Math.max(0,1-f.t*6);flash(f.x,f.y,(f.s?Hd*.05:Hd*.14)*(1+f.t*3),a);if(a<=0)fl.splice(i,1)}
  if(lvl===2&&tt>3&&Math.random()<.08){c.fillStyle='rgba(255,255,255,.18)';c.fillRect(0,0,Wd,Hd)}
  // entra do preto e escurece no fim
  const fin=clamp(tt/.6,0,1),fout=clamp((tt-(dur-.8))/.8,0,1);c.fillStyle=`rgba(0,0,0,${Math.max(1-fin,fout)})`;c.fillRect(0,0,Wd,Hd);
  if(tt>=dur){welcome();return}requestAnimationFrame(frame)};
 requestAnimationFrame(frame)}
ACT.arrNext=()=>{if(ARR.then)ARR.then()};

for(const id of['bnch','arr','spd']){const el=$(id);if(el)el.addEventListener('click',e=>{const x=e.target.closest('[data-act]');if(!x||x.disabled)return;sfx.init();sfx.click();const f=ACT[x.dataset.act];if(f){e.stopPropagation();f(x.dataset.v,x)}})}
// bandeirinha levantada no impedimento
const _renderTVX=renderTV;
renderTV=function(sc,mode,clean){_renderTVX(sc,mode,clean);if(!M||!M.flag||mode==='set')return;const y=H+10,q=proj(M.flag.x,y,0),q2=proj(M.flag.x,y,26);if(!q||!q2)return;
 ctx.strokeStyle='#ddd';ctx.lineWidth=Math.max(1.5,q[2]*.8);ctx.beginPath();ctx.moveTo(q[0],q[1]);ctx.lineTo(q2[0],q2[1]);ctx.stroke();const s=Math.max(8,q[2]*8),wv=Math.sin(performance.now()/90)*s*.12;
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){ctx.fillStyle=(i+j)%2?'#ffd400':'#e0242b';ctx.fillRect(q2[0]+i*s/2,q2[1]+j*s*.35+wv*(i+1)/2,s/2,s*.35)}};

// bola parada: a câmera atrás do cobrador só quando é você quem cobra; quando a IA cobra, a câmera fica normal e o goleiro defende sozinho
const _startSpotX=startSpot;
startSpot=function(...a){const r=_startSpotX.apply(this,a);if(M&&M.sp&&!M.sp.user){M.sp.udef=false;if(M.state==='setp')M.spCam=0}return r};
