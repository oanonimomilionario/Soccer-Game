// SoccerGame — ritmo da partida e regras de saída de bola, barra de força e pedidos sem a bola
/* ---------- jogo mais lento, mesmo tempo de partida ---------- */
const SLOW=.8;
{const _stS=step;step=function(dt){if(!M)return _stS(dt);const before=M.state;_stS(dt*SLOW);
 if(M&&(before==='play'||before==='restart')&&(M.state==='play'||M.state==='restart'))M.clock+=dt*(1-SLOW);
 // barra de força do passe/enfiada (cheia em 2 s)
 if(M&&M.pch!=null){if(M.ctrl&&M.ball.owner===M.ctrl)M.pch=Math.min(1,M.pch+dt/2);else M.pch=null}}}
/* ---------- passe com força: fraco procura perto, forte procura longe ---------- */
userPass=function(p,lob,pw){if(pw==null)pw=.45;let dx=I.wx,dy=I.wy;if(hyp(dx,dy)<.25){dx=p.fx;dy=p.fy}const n=hyp(dx,dy)||1;dx/=n;dy/=n;
 const ideal=lob?170+pw*380:70+pw*320;let best=null,bs=-1e9;
 for(const q of M.tp[p.team]){if(q===p)continue;const vx=q.x-p.x,vy=q.y-p.y,d=hyp(vx,vy);if(d<25)continue;const c=(vx*dx+vy*dy)/d;if(c<(lob?.55:.4))continue;
  let s=c*3+Math.min(laneOpen(p,q),40)/40-Math.abs(d-ideal)/170;if(q.role===0)s-=1.5;if(s>bs){bs=s;best=q}}
 if(best)passTo(p,best,lob,(.025+(pw>.9?(pw-.9)*.3:0))*(p.pas||1));
 else{const sp=200+pw*420;kickAt(p,p.x+dx*(120+pw*300),p.y+dy*(120+pw*300),sp,lob?90+pw*60:0,.03,'pass')}}
{const _ut=userThrough;userThrough=function(p,lob,pw){if(pw==null)pw=.45;const T=M.teams[p.team],d=T.dir;let dx=I.wx,dy=I.wy;if(hyp(dx,dy)<.25){dx=d;dy=0}const n=hyp(dx,dy)||1;dx/=n;dy/=n;
 let best=null,bs=-1e9;for(const q of M.tp[p.team]){if(q===p||q.role===0)continue;const vx=q.x-p.x,vy=q.y-p.y,dist=hyp(vx,vy);if(dist<40||dist>(lob?560:430))continue;
  const c=(vx*dx+vy*dy)/dist;if(c<.35)continue;let s=c*2.4+(vx*d)/120+(q.role===3?1:0)+Math.min(laneOpen(p,q),40)/40;if(s>bs){bs=s;best=q}}
 if(!best){userPass(p,lob,pw);return}
 const lead=40+pw*120+(lob?30:0),tx=clamp(best.x+d*lead+dx*15,10,W-10),ty=clamp(best.y+dy*25,10,H-10);best.run=1.6;passToPoint(p,best,tx,ty,lob,(.03+(pw>.9?(pw-.9)*.3:0))*(p.pas||1))}}
/* ---------- sem a bola (carreira de jogador): passe pede passe, enfiada pede enfiada, chute pede o chute ---------- */
{const _ut2=userThink;userThink=function(p,dt){const b=M.ball,mate=b.owner&&b.owner.team===p.team&&b.owner!==p;
 if(M.pro&&p===M.pro&&mate&&M.state==='play'&&I.act&&I.act.k==='thru'){M.callThru=2.5;M.call=0;shout(p,'shThru',12);I.act=null}
 if(M.pro&&p===M.pro&&mate&&I.act)I.act=null;return _ut2(p,dt)}}
// o companheiro decide em até ~1 s (mais rápido quem tem mais visão) se vai por baixo ou por cima, conforme o espaço
{const _ct=carrierThink;carrierThink=function(p,dt){
 if(M.pro&&p.team===M.pro.team&&p!==M.pro&&M.state==='play'&&!p.rt){const q=M.pro,delay=clamp(1.15-(p.vis||70)/110,.2,.95);
  if(M.call>0&&M.call>2.5-delay){M.call-=dt;return _ct(p,dt)}
  if(M.callThru>0){M.callThru-=dt;if(M.callThru>2.5-delay)return _ct(p,dt);const d=M.teams[p.team].dir,lead=70+Math.min(60,hyp(q.vx,q.vy)*.4),tx=clamp(q.x+d*lead,10,W-10),ty=q.y,ln=laneOpen(p,q),dd=hyp(tx-p.x,ty-p.y);
   const lob=ln<12||dd>330;passToPoint(p,q,tx,ty,lob,M.teams[p.team].ai.passErr*(p.pas||1)*.8);M.callThru=0;return}}
 return _ct(p,dt)}}
{const _aa=applyAttrs;applyAttrs=function(p){_aa(p);if(!p||p.role===9)return;const A=attrsCore(p.nm||('#'+p.num),p.pos||'CM',p.o||70,p.age||26,null);p.vis=A.a.vis||60}}
/* ---------- saída de bola: ninguém invade o campo adversário nem o círculo central até a bola rolar ---------- */
{const _stK=step;step=function(dt){const was=M&&M.state;_stK(dt);if(!M)return;
 if(M.state==='kickoff'){const o=M.ball.owner;M.koL={tk:o}}
 if(!M.koL)return;const b=M.ball;
 if(M.state!=='kickoff'&&M.state!=='play'){M.koL=null;return}
 if(M.state==='play'&&(b.owner!==M.koL.tk||hyp(b.x-W/2,b.y-H/2)>14)){M.koL=null;return}
 for(const p of M.players){if(p===M.koL.tk||p.role===9)continue;const T=M.teams[p.team];
  if((p.x-W/2)*T.dir>-3){p.x=W/2-T.dir*3;if(p.vx*T.dir>0)p.vx=0}
  const dx=p.x-W/2,dy=p.y-H/2,r=hyp(dx,dy);if(r<93){const k=93/(r||1);p.x=W/2+(dx||-T.dir)*k;p.y=H/2+dy*k;if((p.x-W/2)*T.dir>-3)p.x=W/2-T.dir*3}}}}
K('shThru','Enfia!','Through!','¡Al hueco!','En profondeur !','Filtrante!','Steil!');
