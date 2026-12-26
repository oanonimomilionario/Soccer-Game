// SoccerGame — parte 48: defesa mais inteligente (IA dos dois times), câmera sempre na bola,
// estrela no radar em quem você controla e, na carreira de jogador, companheiros que escolhem a hora
// e o tipo de passe quando você pede a bola (e ignoram o pedido quando você está marcado).

/* ================= 0. ATRIBUTOS DE DEFESA ================= */
// marcação e interceptação de cada jogador (a leitura defensiva usa os dois)
{const _a=attrsToP;attrsToP=function(p,A){_a(p,A);try{if(!A.gk){p.mrk=A.a.mrk||60;p.itc=A.a.itc||60}}catch(e){}}}
const dq48=p=>((p.mrk||p.tkv||p.o||70)+(p.itc||p.tkv||p.o||70))/2;

/* ================= 1. BLOQUEIO DE CHUTE E PASSE ================= */
// a bola rápida anda mais de 15 px por quadro e "atravessava" quem estava no caminho: agora vale a trajetória
// inteira do quadro, então quem fecha a linha do chute ou do passe de fato bloqueia/intercepta
const B48={px:0,py:0,ok:false};
{const _bs=ballStep;ballStep=function(dt,active){const b=M.ball;B48.px=b.x;B48.py=b.y;B48.ok=!b.owner;try{return _bs(dt,active)}finally{B48.ok=false}}}
{const _cp=capture;capture=function(){const b=M.ball;
 try{if(B48.ok&&b.z<=16&&M.state==='play'){const sx=B48.px,sy=B48.py,vx=b.x-sx,vy=b.y-sy,L2=vx*vx+vy*vy;
  if(L2>100){let best=null,bt=2,bx=0,by=0;
   for(const p of M.players){if(p.kickCd>0||p.stun>0||p.role===9||p.actor||p.off||p.slide>0)continue;if(p.role===0&&inOwnBox(p.x,p.y,p.team))continue;
    if(hyp(p.x-b.x,p.y-b.y)<13)return _cp();
    const t=clamp(((p.x-sx)*vx+(p.y-sy)*vy)/L2,0,1),cx=sx+vx*t,cy=sy+vy*t;if(hyp(p.x-cx,p.y-cy)<11.5&&t<bt){bt=t;best=p;bx=cx;by=cy}}
   if(best){const ox=b.x,oy=b.y,k0=b.kind,i0=b.intended;b.x=bx;b.y=by;_cp();if(b.owner||b.kind!==k0||b.intended!==i0)return;b.x=ox;b.y=oy;return}}}}catch(e){}
 return _cp()}}

/* ================= 2. DEFESA ================= */
// a) um defensor fecha a linha do chute quando o atacante chega perto da área (entre a bola e o gol)
const D48={n:-1,m:null,blk:null};
function blk48(){if(D48.n===M.stepN&&D48.m===M)return D48.blk;D48.n=M.stepN;D48.m=M;D48.blk=null;const c=M.ball.owner;if(!c||M.state!=='play')return null;
 const t=c.team^1,d=M.teams[t].dir,gx=d>0?0:W,dg=hyp(c.x-gx,c.y-H/2);if(dg>330||dg<30)return null;
 const k=clamp(44/dg,.1,.5),bx=c.x+(gx-c.x)*k,by=c.y+(H/2-c.y)*k,mk=defAssign45(),nr=(M.near&&M.near[t])||[],ex=new Set();
 for(const q of nr){if(aiUser(q))continue;ex.add(q);if(ex.size>=1+(M.teams[t].pressAdd||0)+(dg<300?1:0))break}
 let best=null,bd=1e9;for(const p of M.tp[t]){if(p.role===0||p.role===3||ex.has(p)||mk.has(p)||aiUser(p)||p.stun>0||p.off)continue;const e=hyp(p.x-bx,p.y-by);if(e<bd){bd=e;best=p}}
 if(best&&bd<180)D48.blk={p:best,x:bx,y:by};return D48.blk}
// b) marcação conforme a qualidade: quem marca bem fica mais perto, olha para onde o atacante vai e fica do lado
//    da bola (fecha a linha do passe); c) meias sem homem fecham a linha de passe para o atacante livre
function def48(p){if(aiUser(p)||M.state!=='play')return;const c=M.ball.owner;if(!c||c.team===p.team||p.role===0)return;
 const T=M.teams[p.team],d=T.dir,gx=d>0?0:W;
 const B=blk48();if(B&&B.p===p){p.tx=B.x;p.ty=B.y;p.want=1;p.sprint=hyp(p.tx-p.x,p.ty-p.y)>16;return}
 const q=defAssign45().get(p),m=dq48(p);
 if(q){const lx=q.x+q.vx*.18,ly=q.y+q.vy*.18,ux=gx-lx,uy=H/2-ly,n=hyp(ux,uy)||1,bx=c.x-lx,by=c.y-ly,bn=hyp(bx,by)||1;
  const k=clamp(7+n*.026,8,15)*clamp(1.12-(m-70)*.012,.75,1.25),sd=clamp(4+(m-70)*.14,2,8)*(bn<260?1:.6);
  p.tx=lx+ux/n*k+bx/bn*sd;p.ty=ly+uy/n*k+by/bn*sd;p.want=1;p.sprint=hyp(p.tx-p.x,p.ty-p.y)>18;return}
 if(p.role===2&&(c.x-gx)*d<W*.62&&(p.x-gx)*d<(c.x-gx)*d-12){let r=null,rd=1e9;
  for(const o of M.tp[c.team]){if(o===c||o.role===0||o.off)continue;const fw=(c.x-o.x)*d;if(fw<10)continue;const e=hyp(o.x-p.tx,o.y-p.ty);if(e<rd&&e<120){rd=e;r=o}}
  if(r){const f=.42,lx=c.x+(r.x-c.x)*f,ly=c.y+(r.y-c.y)*f;if(hyp(lx-c.x,ly-c.y)>28){p.tx=p.tx*.45+lx*.55;p.ty=p.ty*.45+ly*.55;p.want=1}}}}
{const _df=defend;defend=function(p){_df(p);try{def48(p)}catch(e){}}}

// d) quem chega na marcação antecipa para onde o atacante vai e dá o bote de mais longe se desarma bem
{const _pb=pressBall;pressBall=function(p,k,dt,user){_pb(p,k,dt,user);try{if(user||k!==0||aiUser(p)||M.state!=='play')return;const c=M.ball.owner;if(!c)return;
 const T=M.teams[p.team],gx=T.dir>0?0:W,ax=c.x+c.vx*.22,ay=c.y+c.vy*.22,ex=gx-ax,ey=H/2-ay,n=hyp(ex,ey)||1,db=hyp(p.x-M.ball.x,p.y-M.ball.y);
 if(db>14){p.tx=ax+ex/n*5;p.ty=ay+ey/n*5;p.want=1;p.sprint=db>26}
 const reach=15+clamp(((p.tkv||70)-70)*.2,0,5);
 if(p.tkCd<=0&&p.stun<=0&&c.protect<=0&&!(c.role===0&&c.hold>0)&&db>=15&&db<reach&&!isBehind(p,c))attemptTackle(p,c)}catch(e){}}}
// e) desarme: quem tem bom desarme ganha mais divididas (só a IA; o seu jogador continua no seu comando)
{const _at=attemptTackle;attemptTackle=function(p,c){if(aiUser(p))return _at(p,c);const ai=M.teams[p.team].ai,o=ai.tkP,f=clamp(1.2+((p.tkv||70)-72)*.016,.9,1.55);
 ai.tkP=o*f;try{return _at(p,c)}finally{ai.tkP=o}}}

// f) interceptação: no passe, os dois que chegam antes do receptor no caminho da bola vão cortar
function ipt48(p){const b=M.ball;if(b.z>12)return null;const m=dq48(p),sp=RUN*1.38*(p.spd||1)*clamp(.92+(m-70)*.006,.8,1.1),re=clamp(.22-(m-70)*.004,.1,.3);
 for(let t=.1;t<=1.3;t+=.1){const k=1-Math.exp(-t),x=b.x+b.vx*k,y=b.y+b.vy*k;if(x<0||x>W||y<0||y>H)return null;if(hyp(x-p.x,y-p.y)/sp+re<=t)return[x,y,t]}return null}
const IC48={n:-1,m:null,map:new Map()};
function ic48(p){if(IC48.n!==M.stepN||IC48.m!==M){IC48.n=M.stepN;IC48.m=M;IC48.map.clear();const b=M.ball;
  if(!b.owner&&b.kind==='pass'&&b.z<=12&&M.state==='play'&&b.last!=null&&hyp(b.vx,b.vy)>60){const t=b.last^1,q=b.intended;let tr=9;
   if(q){const rx=q.rcv&&q.rcv.lead?q.rcv.x:q.x,ry=q.rcv&&q.rcv.lead?q.rcv.y:q.y;for(let s=.05;s<=2;s+=.05){const k=1-Math.exp(-s);if(hyp(b.x+b.vx*k-rx,b.y+b.vy*k-ry)<14){tr=s;break}}}
   const c=[];for(const o of M.tp[t]){if(o.role===0||aiUser(o)||o.stun>0||o.off||o.slide>0)continue;if(hyp(o.x-b.x,o.y-b.y)>300)continue;const r=ipt48(o);if(r&&r[2]<tr-.05)c.push([o,r])}
   c.sort((a,b2)=>a[1][2]-b2[1][2]);for(const e of c.slice(0,2))IC48.map.set(e[0],e[1])}}
 return IC48.map.get(p)}
{const _ob=offBall;offBall=function(p,dt){const b=M.ball;let add=false;
 // carreira de jogador: segurar o amarelo sem a bola chama um companheiro para dobrar a marcação
 if(M.pro&&p.team===M.pro.team&&I.held&&I.held.c&&b.owner&&b.owner.team!==p.team){const T=M.teams[p.team];T.pressAdd=(T.pressAdd||0)+1;add=true}
 try{_ob(p,dt)}finally{if(add)M.teams[p.team].pressAdd-=1}
 try{if(!aiUser(p)&&b.intended!==p){const s=ic48(p);if(s){p.tx=s[0];p.ty=s[1];p.want=1;p.sprint=true}}}catch(e){}}}

/* ================= 3. PEDIDO DE BOLA COM CABEÇA (CARREIRA DE JOGADOR) ================= */
// o companheiro não toca na hora: lê o lance (quem tem mais visão lê mais rápido), espera a linha abrir
// segurando a bola e escolhe passe no pé, por cima ou enfiada conforme o espaço. Marcado ou impedido,
// ele avisa e joga em outra opção; pressionado, decide na hora.
const RQ48={p:null,age:0,c:0,ct:0,hold:null,said:''};
function rqOpt48(p,q,kind,lobOk){const T=M.teams[p.team],d=T.dir,b=M.ball,res={best:null,marked:false,offs:false,md:1e9};
 let n30=0;for(const o of M.tp[p.team^1]){if(o.role===0)continue;const e=hyp(o.x-q.x,o.y-q.y);if(e<res.md)res.md=e;if(e<30)n30++}
 res.marked=res.md<12||n30>=2;
 let line=-1e9;try{line=Math.max(offLine(p.team),b.x*d)}catch(e){}
 res.offs=q.x*d>line+1&&(q.x-W/2)*d>0;if(res.offs)return res;
 const dd=hyp(q.x-p.x,q.y-p.y);if(dd<30||dd>540)return res;
 let bs=-1e9;const cand=o=>{if(o.sc>bs){bs=o.sc;res.best=o}};
 // passe no pé (adiantado se ele está correndo); com a linha fechada e ele livre, por cima
 {const pt=passPt(p,q,false),ln=laneTo(p.x,p.y,pt[0],pt[1],p.team),sp=minOppAt(pt[0],pt[1],p.team),dp=hyp(pt[0]-p.x,pt[1]-p.y);
  if(dp<=440){if(ln>=13&&sp>=16&&!(res.md<10))cand({tx:pt[0],ty:pt[1],lob:dp>330,thru:false,sc:Math.min(ln,40)/14+Math.min(sp,60)/20+(kind==='pass'?.8:0)});
   else if(lobOk&&ln<13&&sp>=24&&dp>130&&dp<=400)cand({tx:pt[0],ty:pt[1],lob:true,thru:false,sc:Math.min(sp,60)/24+(kind==='pass'?.3:0)})}}
 // enfiada: no espaço à frente, na direção da corrida (parado, na direção do gol) — só se ele chega antes de todos
 const qs=hyp(q.vx,q.vy);let ux=d,uy=0;if(qs>RUN*.35){ux=q.vx/qs;uy=q.vy/qs}
 const runFwd=ux*d>.4&&qs>RUN*.6;
 if(ux*d>-.1&&(kind==='thru'||runFwd)){const qv=RUN*(q.spd||1)*1.3;
  for(const L of[55,85,120,160]){const tx=clamp(q.x+ux*L+d*L*.15,24,W-24),ty=clamp(q.y+uy*L,24,H-24);if((d>0&&tx>W-34)||(d<0&&tx<34))continue;
   const dp=hyp(tx-b.x,ty-b.y);if(dp<70||dp>480)continue;const ln=laneTo(p.x,p.y,tx,ty,p.team),lob=ln<16;if(lob&&dp<150)continue;
   const sp=passSpeed(dp,lob)*.92,tt=lob?dp/(sp*.95):-Math.log(Math.max(.08,1-dp/sp)),tq=hyp(tx-q.x,ty-q.y)/qv;
   let td=9;for(const o of M.tp[p.team^1]){const t2=hyp(tx-o.x,ty-o.y)/(RUN*(o.spd||1)*(o.role===0?1.6:1.35));if(t2<td)td=t2}
   const mg=td-Math.max(tq,tt*.85);if(mg<.12)continue;
   cand({tx,ty,lob,thru:true,sc:mg*2.4+((tx-q.x)*d)/80+(inOppBox(tx,ty,p.team)?1:0)-(lob?.5:0)+(kind==='thru'?1.2:0)})}}
 return res}
function rqEnd48(){M.call=0;M.callThru=0;RQ48.p=null;RQ48.age=0;RQ48.said=''}
function rqSay48(p,k){if(RQ48.said===k)return;RQ48.said=k;p.shout=t(k);p.shoutT=1.3}
function rq48(p,dt,_ct){const q=M.pro,kind=M.callThru>0?'thru':'pass';
 // um pedido novo (apertou de novo ou mudou de passe para enfiada) recomeça a leitura
 if(RQ48.p!==p||M.call>RQ48.c+.01||M.callThru>RQ48.ct+.01){RQ48.p=p;RQ48.age=0;RQ48.said=''}
 RQ48.age+=dt;if(M.callThru>0){M.callThru-=dt;if(M.callThru<=0)M.callThru=0}
 const pv=p.vis||70,delay=clamp(.6-(pv-70)*.009,.22,.75),maxW=delay+clamp(1.1+(pv-70)*.02,.8,1.6),age=RQ48.age,pr=nearestOppDist(p),press=pr<20;
 const play=hold=>{const c0=M.call,c1=M.callThru;M.call=0;M.callThru=0;RQ48.hold=hold?p:null;
  try{_ct(p,dt)}finally{RQ48.hold=null;if(M.ball.owner===p&&RQ48.p){M.call=c0;M.callThru=c1}else rqEnd48();RQ48.c=M.call;RQ48.ct=M.callThru}};
 const fin=()=>{rqEnd48();play(false)};
 if(M.call<=0&&M.callThru<=0){fin();return}
 // ainda lendo o lance: segura (sem tocar para outro), a não ser que esteja pressionado
 if(age<delay){play(!press);return}
 // por cima só depois de esperar um pouco a linha abrir (ou se a pressão chegar)
 const o=rqOpt48(p,q,kind,age>delay+.45||pr<30),B=o.best;
 if(B){const err=M.teams[p.team].ai.passErr*(p.pas||1)*(B.thru?.85:.75)*(B.lob?1.15:1);
  passToPoint(p,q,B.tx,B.ty,B.lob,err);try{q.rcv={x:B.tx,y:B.ty,lead:!!B.thru}}catch(e){}
  if(B.thru&&kind==='pass')rqSay48(p,'sh48Go');rqEnd48();RQ48.c=0;RQ48.ct=0;p.dec=.35;return}
 // marcado: avisa e procura outra opção
 if(o.marked&&age>delay+.3){rqSay48(p,'sh48Mk');fin();return}
 // impedido: avisa e espera você voltar (se der tempo)
 if(o.offs)rqSay48(p,'sh48Off');
 if(press||age>=maxW){fin();return}
 play(true)}
{const _ct=carrierThink;carrierThink=function(p,dt){
 if(M.pro&&p.team===M.pro.team&&p!==M.pro&&M.state==='play'&&!p.rt&&p.role!==0&&(M.call>0||M.callThru>0)&&!(M.askShot>0)){
  try{rq48(p,dt,_ct);RQ48.c=M.call;RQ48.ct=M.callThru;return}catch(e){console.error(e)}}
 return _ct(p,dt)}}
// enquanto espera a linha abrir, ele não toca para outro companheiro (chutar continua valendo se a chance for boa)
for(const n of['aiPass','throughBall','leadPass'])if(typeof window[n]==='function'){const f=window[n];window[n]=function(p,...a){if(RQ48.hold&&RQ48.hold===p)return false;return f.call(this,p,...a)}}
// botão amarelo sem a bola: pede a enfiada quando o companheiro está com ela; com o rival, chama a dobra
{const _st=setTouchMode;setTouchMode=function(){_st.apply(this,arguments);try{if(!M||!M.pro||M.view==='pens')return;const b=M.ball,mate=b.owner&&b.owner.team===M.pro.team&&b.owner!==M.pro,el=$('bC');
 if(mate&&el){const n=el.firstChild;if(n&&n.nodeType===3)n.textContent=t('bAskThru');else el.insertBefore(document.createTextNode(t('bAskThru')),el.firstChild)}}catch(e){}}}

/* ================= 4. CÂMERA SEMPRE NA BOLA ================= */
// não existe mais a troca de visão jogador/bola: a câmera acompanha a bola em todos os modos
camF=function(){return'ball'};
camBtnMode=function(){return false};
try{S.camF='ball'}catch(e){}
{const _ls=liveScene;liveScene=function(){if(S.camF!=='ball')S.camF='ball';return _ls()}}

/* ================= 5. RADAR: ESTRELA EM QUEM VOCÊ CONTROLA ================= */
function star48(x,y,R,r){ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,k=i%2?r:R;ctx.lineTo(x+Math.cos(a)*k,y+Math.sin(a)*k)}ctx.closePath();
 ctx.fillStyle='#ffd23f';ctx.strokeStyle='rgba(0,0,0,.9)';ctx.lineWidth=1.4;ctx.lineJoin='round';ctx.stroke();ctx.fill()}
{const _mi=drawMini;drawMini=function(sc,rot){_mi(sc,rot);try{if(!M||M.demo||M.spect||M.view==='pens')return;const me=M.pro||M.ctrl;if(!me||me.off||me.actor)return;
 const L=rot?[70,108]:[132,86],mw=L[0],mh=L[1],x0=12+sa.l,y0=12+sa.t+(portrait?62:0);
 const x=rot?x0+me.y/H*mw:x0+me.x/W*mw,y=rot?y0+mh-me.x/W*mh:y0+me.y/H*mh;ctx.save();star48(x,y,6,2.6);ctx.restore()}catch(e){}}}

/* ================= 6. TEXTOS ================= */
[['sh48Mk','Tá marcado!','You’re marked!','¡Estás marcado!','T’es marqué !','Sei marcato!','Du bist gedeckt!'],
 ['sh48Off','Impedido!','Offside!','¡Fuera de juego!','Hors-jeu !','Fuorigioco!','Abseits!'],
 ['sh48Go','Vai!','Go!','¡Corre!','Fonce !','Vai!','Lauf!'],
 ['bAskThru','Pedir enfiada','Call through','Pedir al hueco','Appel en prof.','Chiedi filtrante','Steil fordern']
].forEach(a=>{if(!DICT[a[0]])K(...a)});
