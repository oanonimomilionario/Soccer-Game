// SoccerGame — parte 44: velocidade real (meio campo em 5,5 s a 7,7 s, conforme o pique), atributos com efeito
// direto em campo, transições de TV entre as cenas, botão de câmera que abre a escolha, editor de controles novo
// (3 tamanhos, grade, analógico fixo ou livre) e sem travadas ao trocar a visão.

/* ================= 1. VELOCIDADE REAL ================= */
// dados de rastreamento da Premier League: os mais rápidos passam de 36–37 km/h; os mais lentos de linha ficam perto
// de 29 km/h; goleiros de 24 a 33 km/h. Aqui: pique 35 → 26,6 km/h … pique 99 → 37,1 km/h (velocidade máxima na tela).
const V44=pac=>7.4+(clamp(pac||60,30,99)-35)*.0466;// m/s
const A44=acc=>6+(clamp(acc||60,30,99)-35)*.09;// m/s² (arranque)
const atW=v=>clamp(1.9-(clamp(v||60,30,99)-40)*.026,.35,1.9);// erro: 40 → 1,9× · 75 → 1× · 99 → 0,37×
function attrs44(p){try{if(p.pid==='me'&&typeof pc!=='undefined'&&pc&&pc.lg&&pc.lg.w&&pc.lg.w.pl.me)return pAttrs(pc.lg.w,'me').a}catch(e){}
 try{return attrsCore(p.nm||('#'+p.num),p.pos||'CM',p.o||70,p.age||26,null).a}catch(e){return null}}
{const _aa=applyAttrs;applyAttrs=function(p){_aa(p);if(!p||p.role===9)return;try{const a=attrs44(p);if(!a)return;p._a44=a;
 const gk=p.role===0||p.pos==='GK';
 // velocidade máxima e arranque reais (na tela) → unidades do motor (10 por metro, simulação a 80%)
 const v=V44(gk?Math.min(p.pac||a.spr||55,72):(a.spr||p.pac)),ac=A44(gk?Math.min(p.acl||a.acc||55,75):(a.acc||p.acl));
 p.spd=v*10/(SLOW*RUN*1.45)*(.99+rnd()*.02);p.accK=(ac*10/(SLOW*SLOW))/(RUN*p.spd*.85);
 if(!gk){p.str=a.str||70;p.agi=a.agi||70;p.bal=a.bal||70;p.drv=p.drv||a.dri||70;
  // passe e finalização com efeito bem maior: craques erram pouco, ruins erram muito
  p.pas=atW(.6*(a.spa||60)+.25*(a.lpa||60)+.15*(a.vis||60));p.acc=atW(.7*(a.fin||60)+.3*(a.lsh||60))}
 else{p.str=a.str||70;p.agi=60;p.bal=60}}catch(e){console.error(e)}}}
// movimento: o mesmo motor, com drible, agilidade, equilíbrio e fôlego pesando de verdade
move=function(p,dt){
 const T=M.teams[p.team];
 p.kickCd-=dt;p.protect-=dt;if(p.en==null)p.en=1;
 if(p.down>0){p.down-=dt;const f=Math.max(0,1-5*dt);p.vx*=f;p.vy*=f;p.x+=p.vx*dt;p.y+=p.vy*dt;p.en=Math.min(1,p.en+dt*.2);return}
 if(p.gd){gkDiveStep(p,dt);return}
 if(M.state==='restart'&&M.ball.owner===p){p.vx=p.vy=0;p.en=Math.min(1,p.en+dt*.24);return}
 if(p.slide>0){p.slide-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const f=1-2.4*dt;p.vx*=f;p.vy*=f;slideHit(p);if(p.slide<=0)p.stun=.3;p.ph+=dt*2;return}
 const own=M.ball.owner===p;
 let bs=RUN*p.spd*((!M.demo&&p===M.ctrl)?1:T.ai.spd);
 if(p.role===0)bs*=(.9+T.ai.gk*.35)*(p.dive?1.8:1);
 const en=p.en,spr=p.sprint&&en>.04&&(p.role!==0||p.up43);
 if(en<.3)bs*=.86+en*.47;bs*=.8+.2*(p.cond??1);
 if(spr)bs*=1+.45*clamp((en-.04)/.3,0,1);
 // com a bola: quem dribla bem quase não perde velocidade
 if(own)bs*=p.feint>0?1:(.8+clamp(p.drv||70,30,99)*.0019);
 let dx=0,dy=0;
 if(p.manual){dx=p.mx;dy=p.my;const m=hyp(dx,dy);if(m>.01){const k=(p.sprint?1:m<.6?.42:.8)/m;dx*=k;dy*=k}}
 else if(p.want){const ex=p.tx-p.x,ey=p.ty-p.y,dd=hyp(ex,ey);if(dd>2){const s=Math.min(1,dd/25);dx=ex/dd*s;dy=ey/dd*s}}
 const tvx=dx*bs,tvy=dy*bs,ex=tvx-p.vx,ey=tvy-p.vy,em=hyp(ex,ey);
 if(em>.01){const cur=hyp(p.vx,p.vy),dot=cur>1?(p.vx*ex+p.vy*ey)/(cur*em):1,acc=(p.accK||2.2)*RUN*p.spd*.85*(own?.88:1);
  // agilidade: vira mais rápido; equilíbrio: freia e muda de direção sem perder o corpo
  const agi=.85+clamp(p.agi||70,30,99)*.004,bal=.85+clamp(p.bal||70,30,99)*.0035;
  const amax=acc*(dot<-.2?1.7*bal:dot<.3?1.25*agi:1)*(hyp(tvx,tvy)<1?1.45:1),st=Math.min(em,amax*dt);p.vx+=ex/em*st;p.vy+=ey/em*st}
 p.x+=p.vx*dt;p.y+=p.vy*dt;
 const sp=hyp(p.vx,p.vy),base=RUN*p.spd;
 // fôlego: o pique gasta mais em quem tem pouca resistência
 if(spr&&sp>base*.95)p.en=Math.max(0,en-dt*(.24-(p.sta||75)*.0017));
 else if(sp<base*.55)p.en=Math.min(1,en+dt*(.18+(p.sta||75)*.001));else p.en=Math.min(1,en+dt*.07);
 if(sp>6){const k2=Math.min(1,10*dt);p.fx+=(p.vx/sp-p.fx)*k2;p.fy+=(p.vy/sp-p.fy)*k2;const n=hyp(p.fx,p.fy)||1;p.fx/=n;p.fy/=n}
 else if(!own&&M.state!=='kickoff'){const b=M.ball,ex2=b.x-p.x,ey2=b.y-p.y,n=hyp(ex2,ey2)||1,k2=Math.min(1,4*dt);p.fx+=(ex2/n-p.fx)*k2;p.fy+=(ey2/n-p.fy)*k2;const m=hyp(p.fx,p.fy)||1;p.fx/=m;p.fy/=m}
 p.ph+=sp*dt*(spr?.155:.19);
 p.x=clamp(p.x,-25,W+25);p.y=clamp(p.y,-25,H+25)};
// força: no corpo a corpo o mais forte empurra; quem conduz e tem equilíbrio segura a posição
separate=function(){const P=M.players,n=P.length,fix=M.state==='restart'?M.ball.owner:null,own=M.ball.owner;
 for(let i=0;i<n;i++){const a=P[i];for(let j=i+1;j<n;j++){const c=P[j],dx=c.x-a.x,dy=c.y-a.y;if(dx>15||dx<-15||dy>15||dy<-15)continue;const d=hyp(dx,dy);if(d<15&&d>.01){const f=(15-d)/d*.5;
  if(a===fix){c.x+=dx*f*2;c.y+=dy*f*2}else if(c===fix){a.x-=dx*f*2;a.y-=dy*f*2}
  else{const sa=(a.str||70)+(a===own?(a.bal||70)*.15:0),sc=(c.str||70)+(c===own?(c.bal||70)*.15:0),wa=2*sc/(sa+sc),wc=2*sa/(sa+sc);a.x-=dx*f*wa;a.y-=dy*f*wa;c.x+=dx*f*wc;c.y+=dy*f*wc}}}}};
// passe curto, longo e cruzamento com o atributo certo; chute colocado ou de longe; força do chute
{const _k=kickAt;kickAt=function(p,tx,ty,sp,vz,err,kind){try{const a=p&&p._a44;if(a&&p.role!==0&&err!=null){const d=hyp(tx-p.x,ty-p.y);
 if(kind==='pass'){const cross=Math.abs(p.y-H/2)>H*.28&&inOppBox(tx,ty,p.team),lng=d>300||(vz||0)>60;const want=cross?atW(a.crs):lng?atW(a.lpa):atW(.8*(a.spa||60)+.2*(a.vis||60));err*=want/(p.pas||1)}
 else if(kind==='shot'){const far=d>230,want=atW(far?.75*(a.lsh||60)+.25*(a.fin||60):.8*(a.fin||60)+.2*(a.lsh||60));err*=want/(p.acc||1);const s=a.shp||65;sp*=(.78+s*.0032)/(.84+s*.0021)}}}catch(e){}return _k(p,tx,ty,sp,vz,err,kind)}}
// visão: quem enxerga o jogo decide mais rápido depois de dominar
{const _t=take;take=function(p){const r=_t(p);try{if(p&&p.role!==0&&p._a44&&p.dec>0)p.dec*=clamp(1.3-((p._a44.vis||60)-40)*.008,.72,1.3)}catch(e){}return r}}

/* ================= 2. SEM TRAVADAS NO MEIO DO JOGO ================= */
// gravar o jogo copia o save inteiro (mais de 1 MB): durante a partida isso fica para o intervalo/fim
const P44={due:false};
const live44=()=>!!(M&&!M.demo&&!M.ended&&M.state!=='end'&&!M.paused);
{const _p=persist;persist=function(...a){if(live44()){P44.due=true;return}P44.due=false;return _p(...a)}
 const fl=()=>{if(P44.due){P44.due=false;try{_p()}catch(e){}}};window.persist44=fl;
 addEventListener('visibilitychange',()=>{if(document.hidden)fl()});addEventListener('pagehide',fl)}
{const _tp=togglePause;togglePause=function(...a){const r=_tp(...a);try{if(M&&M.paused&&P44.due)setTimeout(()=>{if(M&&M.paused)persist44()},400)}catch(e){}return r}}
{const _fm=finishMatch;finishMatch=function(...a){try{if(P44.due)persist44()}catch(e){}return _fm(...a)}}

/* ================= 3. BOTÃO DE CÂMERA: PAUSA E ABRE A ESCOLHA ================= */
[['cam44T','Câmera da partida','Match camera','Cámara del partido','Caméra du match','Telecamera della partita','Spielkamera'],
 ['cam44S','Escolha com o jogo parado e volte quando quiser','Pick with the game stopped and go back when ready','Elige con el juego parado','Choisissez avec le jeu à l’arrêt','Scegli a gioco fermo','Wähle bei angehaltenem Spiel']].forEach(a=>{if(!DICT[a[0]])K(...a)});
function cam44Menu(){RER=null;ui.className='on pause';
 ui.innerHTML=`<div class="scr cam44"><div class="stage cam44s">${pnl(t('cam44T'),`<p class="note cam44n">${t('cam44S')}</p>${camList('pcam',S.cam)}`,{cls:'fill cam44p'})}
  <div class="cam44f"><button class="btn p big" data-act="resume">${ico('play')}<span class="tx">${t('resume')}</span></button></div></div></div>`;
 setMatchUI(false);$('touch').style.display='none';try{sfx.crowd(0)}catch(e){}try{camFill()}catch(e){}}
ACT.cyc=()=>{if(!M||M.demo||M.replay||M.view==='pens'||(M.state==='end'&&M.ended))return;
 if(!M.paused){M.paused=true;clearInp();for(const b in I.held)I.held[b]=false;msgT=0;msgEl.className=''}cam44Menu()};

/* ================= 4. TROCA DE VISÃO (BOTÃO AMARELO) SUAVE ================= */
// a câmera desliza até o novo alvo em ~0,35 s (independente da taxa de quadros) em vez de pular ou arrastar
const CF44={t:0,from:null};
{const _ls=liveScene;liveScene=function(){const sc=_ls();try{if(M&&!M.demo&&CF44.from&&!M.cine&&!M.intro){const k=clamp((performance.now()-CF44.t)/350,0,1),e=k*k*(3-2*k);
 sc.fx=CF44.from[0]+(sc.fx-CF44.from[0])*e;sc.fy=CF44.from[1]+(sc.fy-CF44.from[1])*e;if(k>=1)CF44.from=null}}catch(e){}return sc}}
document.addEventListener('pointerdown',e=>{try{const b=e.target&&e.target.closest&&e.target.closest('#bC');if(!b||document.body.classList.contains('btned')||!camBtnMode())return;
 CF44.from=[cam.x!=null?cam.x:W/2,cam.ty!=null?cam.ty:H/2];CF44.t=performance.now()}catch(x){}},true);
// no editor de controles o botão amarelo é só um botão (dá para mover e mudar o tamanho)
{const _cb=camBtnMode;camBtnMode=function(){if(document.body.classList.contains('btned'))return false;return _cb()}}

/* ================= 5. EDITOR DE CONTROLES ================= */
[['ce44T','Editar controles','Edit controls','Editar controles','Modifier les commandes','Modifica comandi','Steuerung anpassen'],
 ['ce44Hint','Arraste para mover · encaixa na grade','Drag to move · snaps to the grid','Arrastra para mover · se ajusta a la cuadrícula','Glissez pour déplacer · aimanté à la grille','Trascina per spostare · si aggancia alla griglia','Ziehen zum Verschieben · rastet ein'],
 ['ce44Size','Tamanho','Size','Tamaño','Taille','Dimensione','Größe'],['ce44S','P','S','P','P','P','K'],['ce44M','M','M','M','M','M','M'],['ce44L','G','L','G','G','G','G'],
 ['ce44All','Todos','All','Todos','Tous','Tutti','Alle'],['ce44Joy','Analógico','Stick','Joystick','Joystick','Levetta','Stick'],
 ['ce44Free','Livre','Free','Libre','Libre','Libero','Frei'],['ce44Fix','Fixo','Fixed','Fijo','Fixe','Fisso','Fest'],
 ['ce44Def','Padrão','Default','Predeterminado','Par défaut','Predefinito','Standard'],
 ['ce44FreeH','Livre: o analógico aparece onde você tocar no lado esquerdo','Free: the stick appears wherever you touch on the left','Libre: aparece donde toques a la izquierda','Libre : il apparaît où vous touchez à gauche','Libero: compare dove tocchi a sinistra','Frei: erscheint dort, wo du links tippst'],
 ['ce44FixH','Fixo: o analógico fica sempre no lugar escolhido (arraste para mudar)','Fixed: the stick stays where you put it (drag to move)','Fijo: queda en el lugar elegido (arrastra)','Fixe : il reste à l’endroit choisi (glissez)','Fisso: resta dove lo metti (trascina)','Fest: bleibt an der gewählten Stelle (ziehen)'],
 ['ce44bA','Chute','Shoot','Tiro','Tir','Tiro','Schuss'],['ce44bB','Passe','Pass','Pase','Passe','Passaggio','Pass'],['ce44bC','Enfiada','Through ball','Pase al hueco','Passe en profondeur','Filtrante','Steilpass'],['ce44bS','Correr','Sprint','Correr','Sprint','Scatto','Sprint']].forEach(a=>{if(!DICT[a[0]])K(...a)});
const CE44_SZ=[.82,1,1.22],CE44_ID=['bA','bB','bC','bS'];
function joy44(){return S.joy||{mode:'float',x:null,y:null,s:1}}
// analógico: tamanho e, no modo fixo, sempre no mesmo lugar
{const _rb=resetBase;resetBase=function(){_rb();try{const J=joy44();base.style.transform=J.s&&J.s!==1?`scale(${J.s})`:'';
 if(J.mode==='fixed'&&J.x!=null){const r=pad.getBoundingClientRect();base.style.left=(J.x/100*innerWidth-r.left)+'px';base.style.top=(J.y/100*innerHeight-r.top)+'px'}}catch(e){}}}
pad.addEventListener('pointerdown',e=>{const J=joy44();if(J.mode!=='fixed'||J.x==null||document.body.classList.contains('btned'))return;e.stopImmediatePropagation();e.preventDefault();
 const r=pad.getBoundingClientRect(),cx=J.x/100*innerWidth-r.left,cy=J.y/100*innerHeight-r.top;if(hyp(e.clientX-r.left-cx,e.clientY-r.top-cy)>150*(J.s||1))return;
 try{sfx.init()}catch(x){}if(stick.id!==null)return;stick.id=e.pointerId;try{pad.setPointerCapture(e.pointerId)}catch(x){}stick.ox=cx;stick.oy=cy;
 let dx=e.clientX-r.left-cx,dy=e.clientY-r.top-cy;const d=hyp(dx,dy),R=52;if(d>R){dx*=R/d;dy*=R/d}stick.x=dx/R;stick.y=dy/R;knob.style.transform=`translate(${dx}px,${dy}px)`},true);
function ce44Apply(){applyBtnLayout();resetBase()}
ACT.btnEdit=()=>{ui.innerHTML='';ui.className='';const tc=$('touch');tc.style.display='block';tc.classList.add('edit');document.body.classList.add('btned');
 const L=S.btnL=S.btnL||{};const cur=id=>{const el=$(id),r=el.getBoundingClientRect();return L[id]||{x:(r.left+r.width/2)/innerWidth*100,y:(r.top+r.height/2)/innerHeight*100,s:1}};
 for(const id of CE44_ID)L[id]=cur(id);
 const J=S.joy=S.joy||{mode:'float',x:null,y:null,s:1};if(J.x==null){resetBase();const r=base.getBoundingClientRect();J.x=(r.left+r.width/2)/innerWidth*100;J.y=(r.top+r.height/2)/innerHeight*100}
 ce44Apply();let sel='bA',all=false;
 // grade e guias
 const gr=document.createElement('div');gr.id='ce44g';gr.innerHTML='<i class="gv"></i><i class="gh"></i>';document.body.appendChild(gr);
 for(const id of CE44_ID){const el=$(id);el.dataset.lb=t('ce44'+id)}
 const bar=document.createElement('div');bar.id='bted';bar.className='ce44';document.body.appendChild(bar);
 const render=()=>{const s=sel==='joy'?(J.s||1):(L[sel]&&L[sel].s||1),si=CE44_SZ.reduce((b,v,i)=>Math.abs(v-s)<Math.abs(CE44_SZ[b]-s)?i:b,1);
  bar.innerHTML=`<b>${t('ce44T')}</b><span class="ce44gp"><small>${t('ce44Size')}</small><span class="ce44seg">${['ce44S','ce44M','ce44L'].map((k,i)=>`<button data-sz="${i}" class="${i===si?'sel':''}">${t(k)}</button>`).join('')}</span><button data-all="1" class="ce44all ${all?'sel':''}">${t('ce44All')}</button></span>
   <span class="ce44gp"><small>${t('ce44Joy')}</small><span class="ce44seg">${[['float','ce44Free'],['fixed','ce44Fix']].map(([m,k])=>`<button data-jm="${m}" class="${J.mode===m?'sel':''}">${t(k)}</button>`).join('')}</span></span>
   <button data-def="1" class="ce44def">${t('ce44Def')}</button><button data-save="1" class="ce44sv">${t('save')} ✓</button>
   <em class="ce44h">${J.mode==='fixed'?t('ce44FixH'):sel==='joy'?t('ce44FreeH'):t('ce44Hint')}</em>`;
  for(const id of CE44_ID)$(id).classList.toggle('esel',all||id===sel);base.classList.toggle('esel',sel==='joy'||all);base.classList.toggle('efix',J.mode==='fixed')};
 render();base.dataset.lb=t('ce44Joy');
 const snap=v=>Math.round(v/2.5)*2.5;
 const drag=e=>{const el=e.target.closest('.tb,#base');if(!el||!tc.classList.contains('edit'))return;e.stopImmediatePropagation();e.preventDefault();
  sel=el.id==='base'?'joy':el.id;all=false;render();if(sel==='joy'&&J.mode!=='fixed'){return}
  const gv=gr.querySelector('.gv'),gh=gr.querySelector('.gh');gr.classList.add('on');
  const mv=ev=>{let x=clamp(ev.clientX/innerWidth*100,4,96),y=clamp(ev.clientY/innerHeight*100,10,94);x=snap(x);y=snap(y);
   // guias: alinha com o centro de outro controle
   let ax=null,ay=null;for(const id of CE44_ID){if(id===sel)continue;const o=L[id];if(Math.abs(o.x-x)<1.6)ax=o.x;if(Math.abs(o.y-y)<1.6)ay=o.y}
   if(sel!=='joy'&&J.mode==='fixed'){if(Math.abs(J.x-x)<1.6)ax=J.x;if(Math.abs(J.y-y)<1.6)ay=J.y}
   if(ax!=null)x=ax;if(ay!=null)y=ay;gv.style.left=ax!=null?x+'%':'-10px';gh.style.top=ay!=null?y+'%':'-10px';
   if(sel==='joy'){J.x=x;J.y=y}else{L[sel].x=x;L[sel].y=y}ce44Apply()};
  const upf=()=>{gr.classList.remove('on');removeEventListener('pointermove',mv,true);removeEventListener('pointerup',upf,true)};addEventListener('pointermove',mv,true);addEventListener('pointerup',upf,true)};
 tc.addEventListener('pointerdown',drag,true);ACT._btnDrag=drag;
 bar.onclick=e=>{const b=e.target.closest('button');if(!b)return;try{sfx.click()}catch(x){}
  if(b.dataset.sz!=null){const v=CE44_SZ[+b.dataset.sz];if(all){for(const id of CE44_ID)L[id].s=v;J.s=v}else if(sel==='joy')J.s=v;else L[sel].s=v;ce44Apply();render();return}
  if(b.dataset.all){all=!all;render();return}
  if(b.dataset.jm){J.mode=b.dataset.jm;if(J.mode==='fixed'){sel='joy'}ce44Apply();render();return}
  if(b.dataset.def){S.btnL=null;S.joy=null;for(const id of CE44_ID){const el=$(id);el.style.left=el.style.top=el.style.right=el.style.bottom=el.style.transform='';delete L[id]}base.style.transform='';resetBase();
   for(const id of CE44_ID){const r=$(id).getBoundingClientRect();L[id]={x:(r.left+r.width/2)/innerWidth*100,y:(r.top+r.height/2)/innerHeight*100,s:1}}S.btnL=L;
   const r=base.getBoundingClientRect();Object.assign(J,{mode:'float',x:(r.left+r.width/2)/innerWidth*100,y:(r.top+r.height/2)/innerHeight*100,s:1});S.joy=J;sel='bA';all=false;ce44Apply();render();toast(t('btnResetOk'));return}
  if(b.dataset.save){S.btnL=L;S.joy=J;persist();tc.classList.remove('edit');document.body.classList.remove('btned');tc.removeEventListener('pointerdown',ACT._btnDrag,true);bar.remove();gr.remove();
   for(const id of CE44_ID)$(id).classList.remove('esel');base.classList.remove('esel','efix');resetBase();PZT='set';pauseMenu();toast(t('btnSaved'))}}};
{const _r=ACT.btnReset;ACT.btnReset=()=>{S.joy=null;_r();resetBase()}}
try{resetBase()}catch(e){}

/* ================= 6. BOLA NOVA ================= */
const BALL44={img:null,c:{}};
(()=>{const im=new Image();im.decoding='async';im.onload=()=>{BALL44.img=im;BALL44.c={}};im.src='assets/brand/ball.webp'})();
// versões já reduzidas (32, 64, 128 px): desenhar a imagem grande a cada quadro seria caro
function ball44(sz){const im=BALL44.img;if(!im)return null;const k=sz<=20?32:sz<=44?64:128;let c=BALL44.c[k];if(c)return c;c=document.createElement('canvas');c.width=c.height=k;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,0,0,k,k);return BALL44.c[k]=c}
{const _db=drawBall3D;drawBall3D=function(b){const im=BALL44.img;if(!im)return _db(b);
 const s=proj(b.x,b.y,0),q=proj(b.x,b.y,b.z+1.5);if(!s||!q)return;
 ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(s[0],s[1],1.9*s[2],1.9*s[2]*cam.sa,0,0,7);ctx.fill();
 const r=Math.max(2.6,1.75*q[2]),c=ball44(r*2*(typeof dpr!=='undefined'?dpr:1));if(!c)return _db(b);
 ctx.save();ctx.translate(q[0],q[1]);ctx.rotate(b.rot||0);ctx.drawImage(c,-r,-r,r*2,r*2);ctx.restore()}}

/* ================= 7. TRANSIÇÕES DE TV ================= */
// replay, saída de bola depois do gol e volta do intervalo: vinheta com o logotipo varrendo a tela;
// cortes de câmera (falta, substituição, cenas): escurece rápido. No meio da transição o jogo para um instante,
// os jogadores vão para a posição da jogada seguinte e a câmera já corta pronta — nada aparece pulando.
const W44={on:false,pend:null,midAt:0,m:null};
function w44El(){let e=$('w44');if(!e){e=document.createElement('div');e.id='w44';e.innerHTML='<i class="a"></i><i class="b"></i><i class="c"></i><span class="l"><img src="assets/brand/logo.webp" alt="" draggable="false"></span>';document.body.appendChild(e)}return e}
function w44OK(){return!!(M&&!M.demo&&!M.ff&&!M.ffSub&&(M.speed||1)<=1&&S.cine!=='off'&&!M.paused&&!document.hidden&&!M.intro)}
function w44Mid(){const f=W44.pend,m=W44.m;W44.pend=null;if(m)m.hold44=false;if(f&&M===m){try{f()}catch(e){console.error(e)}try{cam.init=false}catch(e){}}}
function trans44(kind,mid){if(W44.on||!w44OK()){mid();return}const el=w44El(),dur=kind==='sting'?640:300,half=kind==='sting'?270:120;
 W44.on=true;W44.pend=mid;W44.m=M;M.hold44=true;W44.midAt=performance.now()+half;
 el.className='';void el.offsetWidth;el.className=kind;
 setTimeout(()=>{if(W44.pend)w44Mid()},half);setTimeout(()=>{W44.on=false;if(W44.m)W44.m.hold44=false;el.className=''},dur)}
{const _st=step;step=function(dt){if(M&&M.hold44&&!M.demo){if(W44.pend&&performance.now()>=W44.midAt)w44Mid();if(M&&M.hold44)return}return _st(dt)}}
// replay do gol entra e sai com a vinheta
{const _g=startGoalReplay;startGoalReplay=function(...a){if(!M||M.demo)return _g(...a);trans44('sting',()=>_g(...a))}}
// depois do gol (ou do replay): todos já na formação para a saída
{const _k=setKickoff;setKickoff=function(team){if(M&&!M.demo&&M.state==='goal'&&w44OK()&&!W44.on){trans44('sting',()=>_k(team));return}return _k(team)}}
// volta do intervalo e da prorrogação
{const _np=nextPeriod;nextPeriod=function(...a){if(M&&!M.demo&&M.state==='break'&&w44OK()&&!W44.on){trans44('sting',()=>_np(...a));return}return _np(...a)}}
// falta: barreira e área montadas no corte
{const _ss=startSpot;startSpot=function(...a){if(M&&!M.demo&&M.state==='foul'&&w44OK()){trans44('dip',()=>_ss(...a));return}return _ss(...a)}}
{const _sr=setRestart;setRestart=function(...a){if(M&&!M.demo&&M.state==='foul'&&w44OK()){trans44('dip',()=>_sr(...a));return}return _sr(...a)}}
// cenas (substituição, briga, invasão, placa, melhor em campo, fim de jogo): corte suave na entrada e na saída
const CUT44=new Set(['sub','fight','inv','board','motm','ft','coach']);
{const _cs=cineStart;cineStart=function(C){if(M&&!M.demo&&C&&CUT44.has(C.kind)&&w44OK()&&!W44.on){trans44(C.kind==='ft'?'sting':'dip',()=>_cs(C));return}return _cs(C)}}
{const _ce=cineEnd;cineEnd=function(...a){const C=M&&M.cine;if(M&&!M.demo&&C&&CUT44.has(C.kind)&&C.kind!=='motm'&&w44OK()&&!W44.on){trans44('dip',()=>{if(M&&M.cine===C)_ce(...a)});return}return _ce(...a)}}
