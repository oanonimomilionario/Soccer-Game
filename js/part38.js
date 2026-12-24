// SoccerGame — parte 38: a IA sabe correr (arrancada na hora certa) e dar o passe adiantado, no espaço à frente de quem corre.
// Vale para os companheiros e para os rivais; quem você controla continua no seu comando.

const aiUser=p=>!M.demo&&(p===M.ctrl||(M.pro&&p===M.pro));
// posse: quando cada time ganhou a bola (para o contra-ataque)
{const _st=step;step=function(dt){_st(dt);try{if(!M)return;M._mt=(M._mt||0)+dt;const o=M.ball.owner;if(o&&o.team!==M._pt){M._pt=o.team;M._ptT=M._mt;M._ptX=o.x}}catch(e){}}}

/* ================= 1. ARRANCADA ================= */
// decide quando correr de verdade: depois das decisões normais da IA, ajusta só o "correr"
{const _th=think;think=function(p,dt){_th(p,dt);try{
 if(!M||M.state!=='play'||p.role===0||p.role===9||p.actor||p.down>0||p.stun>0||p.slide>0||aiUser(p))return;
 const b=M.ball,o=b.owner,T=M.teams[p.team],d=T.dir,en=p.en==null?1:p.en,fresh=en>.22;
 // com a bola: dispara no campo aberto ou fugindo de quem vem por trás; apertado, protege e não dispara
 if(o===p){if(p.rt)return;let near=null,nd=1e9;for(const q of M.tp[p.team^1]){const dd=hyp(q.x-p.x,q.y-p.y);if(dd<nd){nd=dd;near=q}}
  const sa=spaceAhead(p),chased=near&&nd<55&&(near.x-p.x)*d<0&&hyp(near.vx,near.vy)>RUN*.9;
  if(nd<24&&!chased)p.sprint=false;else if(fresh&&(sa>60&&nd>30||chased||(sa>95&&nd>24)))p.sprint=true;return}
 const dist=hyp(p.tx-p.x,p.ty-p.y);if(dist<18)return;
 if(o&&o.team!==p.team){
  // perdeu a bola e ficou na frente dela: volta correndo para a posição
  const ahead=(p.x-b.x)*d;if(ahead>35&&dist>35&&(fresh||ahead>140)){p.sprint=true;return}
  // acompanha quem arranca com a bola na direção do seu gol
  const cs=hyp(o.vx,o.vy),toGoal=-(o.vx*d);if(cs>RUN*1.05&&toGoal>RUN*.5&&dist>30&&fresh&&hyp(o.x-p.x,o.y-p.y)<260){p.sprint=true;return}
  return}
 if(o&&o.team===p.team){
  // contra-ataque: logo depois de recuperar a bola, quem joga mais à frente dispara para o ataque
  const fresh2=M._pt===p.team&&M._mt-(M._ptT||0)<4.5,ahead=(p.tx-p.x)*d;let line=1e9;try{line=Math.max(offLine(p.team),b.x*d)}catch(e){}
  // perto da linha do impedimento não dispara (a corrida passaria do ponto): chega trotando e espera o passe
  const room=line-p.x*d;
  if(fresh2&&p.role>=2&&ahead>35&&fresh&&room>30){p.sprint=true;return}
  // ponta e centroavante: quando o companheiro olha para a frente com espaço, ataca a profundidade
  if((p.role===3||p.run>0)&&ahead>45&&fresh&&room>35&&(o.x-p.x)*d<0){p.sprint=true;return}
  if(room<18&&p.run<=0&&p.sprint&&(p.x-W/2)*d>0)p.sprint=false}
 }catch(e){}}}

/* ================= 2. PASSE ADIANTADO (NO ESPAÇO) ================= */
// procura um companheiro correndo para a frente, calcula onde ele vai estar quando a bola chegar e
// joga a bola um pouco à frente dele, só se ele chega antes de qualquer defensor e está em posição legal
function leadPass(p){const T=M.teams[p.team],d=T.dir,b=M.ball;let line=0;try{line=Math.max(offLine(p.team),b.x*d)}catch(e){line=b.x*d}
 let best=null,bs=-1e9;
 for(const q of M.tp[p.team]){if(q===p||q.role===0||q.off||q.down>0||q.actor)continue;
  const fw=(q.x-p.x)*d;if(fw<0)continue;const vf=q.vx*d,qs=hyp(q.vx,q.vy);
  const running=(q.run>0&&vf>RUN*.25)||vf>RUN*.6||(aiUser(q)&&vf>RUN*.5);if(!running)continue;
  if(q.x*d>line+1&&(q.x-W/2)*d>0)continue;// impedido agora: não lança
  const ux=qs>1?q.vx/qs:d,uy=qs>1?q.vy/qs:0,qv=RUN*(q.spd||1)*1.32;let tx=q.x,ty=q.y,tt=.5,lob=false;
  for(let k=0;k<3;k++){const dd=hyp(tx-b.x,ty-b.y);lob=dd>320;const sp=passSpeed(dd,lob)*.92;tt=lob?dd/(sp*.95):-Math.log(Math.max(.08,1-dd/sp));
   tx=q.x+ux*qv*tt*.95+d*16;ty=q.y+uy*qv*tt*.95}
  tx=clamp(tx,26,W-26);ty=clamp(ty,26,H-26);if((d>0&&tx>W-45)||(d<0&&tx<45))continue;
  const dd=hyp(tx-p.x,ty-p.y);if(dd<75||dd>470)continue;
  const ln=laneTo(p.x,p.y,tx,ty,p.team);if(ln<16)lob=true;if(lob&&dd<140)continue;
  const tq=hyp(tx-q.x,ty-q.y)/qv;let td=9;for(const o of M.tp[p.team^1]){const t2=hyp(tx-o.x,ty-o.y)/(RUN*(o.spd||1)*(o.role===0?1.6:1.35));if(t2<td)td=t2}
  const margin=td-Math.max(tq,tt*.85);if(margin<.15)continue;
  const s=margin*2.4+((tx-p.x)*d)/110+(inOppBox(tx,ty,p.team)?.9:0)+(lob?-.5:0)+(q===M.pro?.5:0)+rnd()*.35;if(s>bs){bs=s;best={q,tx,ty,lob}}}
 if(!best||bs<.9)return false;
 passToPoint(p,best.q,best.tx,best.ty,best.lob,T.ai.passErr*(p.pas||1)*(best.lob?1.15:1));
 try{best.q.rcv={x:best.tx,y:best.ty,lead:true};best.q.run=Math.max(best.q.run||0,1.4)}catch(e){}
 M._lp=(M._lp||0)+1;return true}
{const _ct=carrierThink;carrierThink=function(p,dt){
 try{const T=M.teams[p.team];
  if(M.state==='play'&&!p.rt&&p.role!==0&&!aiUser(p)&&p.dec-dt<=0&&!(M.pro&&p.team===M.pro.team&&(M.call>0||M.askShot>0||M.callThru>0))){
   const gx=T.dir>0?W:0,dG=hyp(gx-p.x,H/2-p.y);let xg=0;try{xg=shotQ(p,gx)}catch(e){}
   // perto do gol com chance boa, chuta (decisão normal); no resto do campo, o passe adiantado entra na conta
   if(!(xg>.16||dG<190)){const ch=clamp(.2+.34*(T.ai.crea||.6),.18,.62)*clamp((p.vis||70)/75,.65,1.3);
    if(rnd()<ch&&leadPass(p)){p.dec=T.ai.react*(.6+rnd()*.7);p.hold=0;return}}}}catch(e){}
 return _ct(p,dt)}}
// quem recebe o passe no espaço corre até o ponto combinado (sem esperar a bola parar)
{const _ic=intercept;intercept=function(p){_ic(p);try{const b=M.ball;if(b.intended===p&&p.rcv&&p.rcv.lead&&!b.owner&&!aiUser(p))p.sprint=true}catch(e){}}}

/* ================= 3. LEITURA DO IMPEDIMENTO NO PASSE ================= */
// a IA olha a linha antes de passar: não toca para quem está impedido (quem tem pouca visão às vezes erra a leitura)
let AI_HID=null;
function aiHide(p){if(M.state!=='play')return null;const d=M.teams[p.team].dir,b=M.ball;let lim;try{lim=Math.max(offLine(p.team),b.x*d)}catch(e){return null}
 if(rnd()<.12*clamp(1.3-(p.vis||70)/100,.2,1))return null;const hid=[];
 for(const q of M.tp[p.team])if(q!==p&&q.role!==0&&q.x*d>lim+2&&(q.x-W/2)*d>0){hid.push([q,q.role]);q.role=0}return hid.length?hid:null}
function aiShow(){const h=AI_HID;AI_HID=null;if(h)for(const[q,r]of h)q.role=r}
// antes de qualquer chute de verdade, todo mundo volta à sua função (a marcação do impedimento continua valendo)
{const _k=kickAt;kickAt=function(...a){aiShow();return _k.apply(this,a)}}
for(const n of['aiPass','throughBall'])if(typeof window[n]==='function'){const f=window[n];window[n]=function(p,...a){if(aiUser(p))return f.call(this,p,...a);const was=AI_HID;if(!was)AI_HID=aiHide(p);try{return f.call(this,p,...a)}finally{if(!was)aiShow()}}}
