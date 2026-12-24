/* ================= CENAS DA PARTIDA =================
   Entrada em campo (fila, árbitros com a bola, câmera passando), cumprimentos, aquecimento,
   técnicos de terno na área técnica, substituição com a placa do quarto árbitro, intervalo,
   fim de jogo, confusão em clássicos e invasão de torcedor. Toque na tela pula a cena. */
K('cnSkip','Toque para pular','Tap to skip','Toca para saltar','Touchez pour passer','Tocca per saltare','Tippen zum Überspringen');
K('cnSkipAll','Pular apresentação','Skip presentation','Saltar presentación','Passer la présentation','Salta presentazione','Präsentation überspringen');
K('cnWalk','Os times entram em campo','The teams walk out','Los equipos salen al campo','Les équipes entrent sur le terrain','Le squadre entrano in campo','Die Teams laufen ein');
K('cnHands','Cumprimentos','Handshakes','Saludos','Poignées de main','Strette di mano','Handshakes');
K('cnWarm','Aquecimento','Warm-up','Calentamiento','Échauffement','Riscaldamento','Aufwärmen');
K('cnDerby','Clássico','Derby','Clásico','Classique','Derby','Derby');
K('cnHot','Clima quente!','Tempers flare!','¡Se calientan los ánimos!','Ça chauffe !','Animi accesi!','Es wird hitzig!');
K('cnSub','Substituição','Substitution','Cambio','Changement','Sostituzione','Wechsel');
K('cnHT','Intervalo','Half-time','Descanso','Mi-temps','Intervallo','Halbzeit');
K('cnFT','Fim de jogo','Full-time','Final del partido','Fin du match','Fine partita','Abpfiff');
K('cn2H','Os times voltam para o 2º tempo','Teams return for the second half','Los equipos vuelven para el segundo tiempo','Les équipes reviennent pour la seconde période','Le squadre tornano in campo','Die Teams kommen zur zweiten Halbzeit');
K('cnInv','Invasão de campo!','Pitch invader!','¡Invasión de campo!','Envahisseur !','Invasione di campo!','Flitzer!');
K('cnAdv','Pra frente! Pressiona!','Push up! Press!','¡Arriba! ¡Presión!','En avant ! Pressez !','Avanti! Pressing!','Nach vorne! Pressen!');
K('cnMid','Calma, mantém a posição','Stay calm, hold shape','Calma, mantened la posición','Calme, restez en place','Calma, mantenete la posizione','Ruhig, Position halten');
K('cnBack','Recua! Segura o resultado','Drop back! Hold on','¡Atrás! Aguantad','Reculez ! Tenez bon','Indietro! Teniamo il risultato','Zurück! Halten!');
K('ffSub','Avançar até entrar','Skip to my sub','Avanzar hasta entrar','Avancer jusqu’à l’entrée','Avanza fino al mio ingresso','Bis zur Einwechslung');

const FAN_KIT={c1:'#121212',c2:'#2a2a2a',sh:'#121212',so:'#121212',pat:'plain',gk:'#121212'};
const STEW_KIT={c1:'#ff7a00',c2:'#ffe14d',sh:'#20242c',so:'#20242c',pat:'band',gk:'#ff7a00'};
const SUITS=['#1b2233','#111317','#2b2f36','#3a3f47','#24324d','#3b2f2a','#1f2a24'];
const ez=x=>x<0?0:x>1?1:x*x*(3-2*x),lerpN=(a,b,k)=>a+(b-a)*k;
function cineOK(){return !!(M&&!M.demo&&!M.ff&&M.view!=='pens'&&S.cine!=='off')}
function cineFull(){return cineOK()&&S.cine!=='short'}

/* ---------- figurantes ---------- */
function actor(o){return{x:0,y:0,vx:0,vy:0,fx:0,fy:1,ph:rnd()*6,pose:0,poseT:0,skin:1,hair:0,hs:0,bd:0,ey:0,num:'',nm:'',role:1,team:2,sl:0,so:0,tu:0,bc:0,cel:1,actor:true,...o}}
function goTo(a,tx,ty,spd,dt){const dx=tx-a.x,dy=ty-a.y,d=hyp(dx,dy);if(d<1.2){a.vx=a.vy=0;return true}const v=Math.min(spd,d/dt);a.vx=dx/d*v;a.vy=dy/d*v;a.x+=a.vx*dt;a.y+=a.vy*dt;a.fx=dx/d;a.fy=dy/d;a.ph+=v*dt*.19;return false}
function stand(a){a.vx=a.vy=0}
function faceTo(a,x,y){const dx=x-a.x,dy=y-a.y,d=hyp(dx,dy)||1;a.fx=dx/d;a.fy=dy/d}
function setP(a,p){if(a.pose!==p){a.pose=p;a.poseT=0}}
function seedR(str){let h=2166136261;for(const c of str)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);return((h^=h>>>16)>>>0)/4294967296}}

/* ---------- técnicos: sempre o mesmo para cada clube, de terno com o escudo no peito ---------- */
const COACH_CACHE={};
function coachOf(t){const ti=M.teams[t].i,T=TEAMS[ti],key=T.s+'|'+t;if(COACH_CACHE[key])return COACH_CACHE[key];
 const r=seedR('coach'+T.s),tie=lightC(T.c1)?(T.c2&&!lightC(T.c2)?T.c2:'#1d3f8c'):T.c1;
 const c=actor({team:4+t,suit:true,skin:(r()*SKIN.length)|0,hair:(r()*HAIR.length)|0,hs:[2,2,0,1,3,5,8,12,16,2,0][(r()*11)|0],bd:(r()*5)|0,glasses:r()<.3,
  x:W/2+(t?110:-110),y:H+16,fx:t?-.5:.5,fy:-.85,coach:t});
 c.kit={c1:SUITS[(r()*SUITS.length)|0],c2:tie,logo:T.logo,shirt:r()<.15?'#cfd8e6':'#f4f4f4'};c.hx=c.x;c.hy=c.y;
 // dois técnicos nunca iguais
 const o=COACH_CACHE[Object.keys(COACH_CACHE).find(k=>k.endsWith('|'+(t^1)))];if(o&&o.kit.c1===c.kit.c1&&o.hs===c.hs){c.kit.c1=SUITS[(SUITS.indexOf(c.kit.c1)+3)%SUITS.length];c.hs=(c.hs+5)%N_HS}
 return COACH_CACHE[key]=c}
function coaches(){if(!M||!M.teams||M.view==='pens')return[];return[coachOf(0),coachOf(1)]}
function coachIdle(dt){for(const c of coaches()){c.poseT+=dt;c.ph+=dt*.6;
 if(c.say&&(c.sayT-=dt)<=0)c.say=null;
 if(c.pose&&c.poseT>(c.pose===43?1.4:2.2))setP(c,0);
 if(!c.pose&&M.state==='play'&&rnd()<dt/9){const own=M.ball.owner&&M.ball.owner.team===c.coach;setP(c,own?40:rnd()<.5?41:43)}
 // anda um pouco na área técnica
 if(!c.pose&&rnd()<dt/5){c.tx=c.hx+(rnd()-.5)*36;c.ty=c.hy+(rnd()-.5)*6}
 if(c.tx!=null){if(goTo(c,c.tx,c.ty,14,dt)){c.tx=null;c.fx=c.coach?-.45:.45;c.fy=-.9}}else stand(c)}}

/* ---------- poses novas ---------- */
{const _ph=poseHands;poseHands=function(pose,pt,s,dir,u,sw){switch(pose){
 case 30:return[s*.9*u,-15*u,dir*1.4*u+s*.9*u,-12.6*u,s*1.6*u,-13*u];// árbitro com a bola na mão
 case 31:return s===dir?[s*.8*u,-15*u,dir*4.7*u,-12.4*u+Math.sin(pt*16)*.35*u,dir*2.4*u,-13.4*u]:null;// aperto de mão
 case 33:return s===dir?[s*.8*u,-15*u,dir*2.6*u,-22.2*u,dir*1.6*u,-19*u]:null;// toca a mão no alto
 case 34:return[s*.9*u,-15*u,dir*(5.2+Math.sin(pt*9)*.8)*u,-14.6*u+s*.4*u,dir*2.6*u,-14.2*u];// empurra
 case 35:return[s*1*u,-15*u,dir*3.1*u+s*.8*u,-14.4*u,dir*1.7*u+s*1.6*u,-15.4*u];// abraço
 case 36:return[s*.9*u,-15*u,s*1.6*u,-23.6*u,s*2.2*u,-19.6*u];// placa erguida
 case 37:return[s*.9*u,-15*u,dir*4.2*u+s*.4*u,-12.6*u,dir*2*u,-13.4*u];// segurança agarrando
 case 38:return[s*1*u,-15*u,s*5.4*u,-19.4*u+Math.sin(pt*10+s)*.8*u];// torcedor de braços abertos
 case 39:return[s*.9*u,-15*u,s*1.2*u,-9.6*u,s*1.8*u,-12.4*u];// mãos na cintura
 case 40:return s===dir?[s*.8*u,-15*u,dir*5.8*u,-19.2*u+Math.sin(pt*8)*1.9*u,dir*3*u,-17.4*u]:null;// técnico: pra frente
 case 41:return[s*.9*u,-15*u,s*2.6*u+dir*2.2*u,-11.2*u+Math.sin(pt*5)*.9*u,s*1.6*u+dir*1.4*u,-12.8*u];// técnico: calma
 case 42:return s===dir?[s*.8*u,-15*u,dir*3.4*u,-10.2*u-Math.abs(Math.sin(pt*7))*2.4*u,dir*2*u,-12.6*u]:[s*.8*u,-15*u,s*1.4*u,-9.8*u];// técnico: recua
 case 43:return[s*.9*u,-15*u,dir*2.4*u+s*.35*u*Math.abs(Math.sin(pt*11)),-13.6*u,dir*1.2*u+s*1.2*u,-13.8*u];// palmas
 case 44:return s===dir?[s*.9*u,-15*u,dir*3.4*u,-19.2*u,dir*2.2*u+s*.4*u,-16.6*u]:[s*.9*u,-15*u,dir*1.3*u,-18.6*u,s*1.3*u,-16.8*u];// cinegrafista
 }return _ph(pose,pt,s,dir,u,sw)}}
// objetos na mão: bola do árbitro e a placa luminosa do quarto árbitro
{const _co=celOverHead;celOverHead=function(pose,pt,dir,u,low,skin,view){
 if(pose===30){const bx=dir*1.4*u,by=-12.4*u+low;ctx.fillStyle='#f7f7f7';ctx.beginPath();ctx.arc(bx,by,1.35*u,0,7);ctx.fill();ctx.fillStyle='#222';ctx.beginPath();ctx.arc(bx+.3*u,by-.2*u,.45*u,0,7);ctx.fill();return}
 if(pose===44){const v=view||'s',bk='#1b1e24',gr='#3a3f48';
  if(v==='s'){const x0=dir*.2*u,x1=dir*5.6*u,y=-21*u+low;ctx.fillStyle=bk;ctx.fillRect(Math.min(x0,x1),y,Math.abs(x1-x0),2.6*u);ctx.fillStyle=gr;ctx.fillRect(Math.min(x0,x1)+.6*u,y-1.1*u,2.4*u,1.1*u);ctx.fillStyle='#0b0d10';ctx.beginPath();ctx.arc(x1,y+1.3*u,1.25*u,0,7);ctx.fill();ctx.fillStyle='#5aa9ff';ctx.beginPath();ctx.arc(x1+dir*.1*u,y+1.3*u,.55*u,0,7);ctx.fill();ctx.fillStyle='#e0242b';ctx.fillRect(x0+dir*.6*u-.3*u,y+.4*u,.6*u,.6*u)}
  else{const x=v==='b'?1.2*u:-1.2*u,y=-21.2*u+low;ctx.fillStyle=bk;ctx.fillRect(x-1.9*u,y,3.8*u,2.8*u);ctx.fillStyle=gr;ctx.fillRect(x-1.2*u,y-1*u,2.4*u,1*u);if(v==='f'){ctx.fillStyle='#0b0d10';ctx.beginPath();ctx.arc(x,y+1.4*u,1.2*u,0,7);ctx.fill();ctx.fillStyle='#5aa9ff';ctx.beginPath();ctx.arc(x,y+1.4*u,.5*u,0,7);ctx.fill()}else{ctx.fillStyle='#e0242b';ctx.fillRect(x+1*u,y+.4*u,.5*u,.5*u)}}return}
 if(pose===36&&celOverHead.board){const b=celOverHead.board,w=8.4*u,h=4.4*u,x=-w/2,y=-29*u+low;ctx.fillStyle='#0b0d12';ctx.fillRect(x-.3*u,y-.3*u,w+.6*u,h+.6*u);ctx.fillStyle='#161a22';ctx.fillRect(x,y,w,h);
  ctx.font=`800 ${2.9*u}px 'Barlow Condensed',sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#ff3b3b';ctx.fillText(b.out,x+w*.27,y+h*.55);ctx.fillStyle='#3ee86a';ctx.fillText(b.in,x+w*.73,y+h*.55);
  ctx.fillStyle='#ff3b3b';ctx.fillRect(x+w*.12,y+.4*u,w*.3,.35*u);ctx.fillStyle='#3ee86a';ctx.fillRect(x+w*.58,y+.4*u,w*.3,.35*u);ctx.textBaseline='alphabetic';return}
 return _co(pose,pt,dir,u,low,skin,view)}}
{const _dm=drawMan;drawMan=function(p,kit,sx,sy,k,dirO){if(p.suit)return drawSuit(p,kit,sx,sy,k,dirO);if((p.pose|0)>=30&&(p.pose|0)<=43){celOverHead.board=p.board;try{return _dm(p,kit,sx,sy,k,dirO)}finally{celOverHead.board=null}}return _dm(p,kit,sx,sy,k,dirO)}}
// drawMan só chama celOverHead para pose >= 21: as poses 30+ entram aí

/* ---------- técnico de terno ---------- */
function drawSuit(p,kit,sx,sy,k,dirO){const u=k,pose=p.pose|0,pt=p.poseT||0,spd=hyp(p.vx,p.vy),run=Math.min(1,spd/40),view=p._view||'s';
 let dir=dirO!=null?dirO:(p.fx>=0?1:-1);const suit=kit.c1,shirt=kit.shirt||'#f4f4f4',tie=kit.c2,skin=SKIN[p.skin]||SKIN[1],dkS=hexMix(suit,'#000000',.38),ltS=hexMix(suit,'#ffffff',.14),fb=view!=='s';
 ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(sx,sy,4.2*u,4.2*u*cam.sa,0,0,7);ctx.fill();
 ctx.save();ctx.translate(sx,sy);ctx.lineCap='round';ctx.lineJoin='round';const hip=-8.3*u;
 // calças e sapatos: de frente/de costas lado a lado; de lado, uma passada simples sem dobrar o joelho para trás
 for(const s of[1,-1]){const a=p.ph*1.4+(s>0?0:Math.PI);let hx,fx,fy;
  if(fb){hx=s*1.05*u;fx=s*1.3*u;fy=-.45*u-Math.max(0,Math.cos(a))*.9*u*run}
  else{hx=s*.3*u;fx=s*.5*u*(1-run)+dir*Math.sin(a)*2.5*u*run;fy=-.45*u-Math.max(0,Math.cos(a-.4))*.9*u*run}
  const kx=hx+(fx-hx)*.5+(fb?0:dir*.22*u*run),ky=hip+(fy-hip)*.52;
  ctx.strokeStyle=!fb&&s>0?dkS:suit;ctx.lineWidth=2.05*u;ctx.beginPath();ctx.moveTo(hx,hip);ctx.lineTo(kx,ky);ctx.lineTo(fx,fy);ctx.stroke();
  if(u>2){ctx.strokeStyle=ltS;ctx.lineWidth=.22*u;ctx.beginPath();ctx.moveTo(hx+(fb?s*.25*u:0),hip+.6*u);ctx.lineTo(fx+(fb?s*.2*u:0),fy-.6*u);ctx.stroke()}
  ctx.fillStyle='#0c0c0e';ctx.beginPath();if(fb)ctx.ellipse(fx,fy+.15*u,.82*u,.55*u,0,0,7);else ctx.ellipse(fx+dir*.5*u,fy+.15*u,1.25*u,.52*u,0,0,7);ctx.fill();
  if(u>2&&fb){ctx.fillStyle='rgba(255,255,255,.18)';ctx.beginPath();ctx.ellipse(fx,fy-.05*u,.45*u,.2*u,0,0,7);ctx.fill()}}
 // braços: manga do paletó, punho da camisa e mão
 const arms=(front)=>{for(const s of[1,-1]){const lay=view==='s'?(s===1?'b':'f'):'f';if(lay!==(front?'f':'b'))continue;const h=poseHands(pose,pt,s,dir,u,0);let ax,ay,bx,by,ex,ey;
  if(h){ax=h[0];ay=h[1];bx=h[2];by=h[3];if(h.length>4){ex=h[4];ey=h[5]}else{ex=(ax+bx)/2;ey=(ay+by)/2}}
  else{const sw=Math.sin(p.ph*1.4+(s>0?Math.PI:0))*.45*run;if(fb){ax=s*3.05*u;ay=-15.6*u;ex=s*3.45*u;ey=-12.3*u;bx=s*3.3*u;by=-9.2*u}else{ax=s*.25*u;ay=-15.6*u;ex=ax+dir*Math.sin(sw)*3*u;ey=ay+3.3*u;bx=ex+dir*(Math.sin(sw+.25)*2.8*u+.4*u);by=ey+2.9*u}}
  if(fb&&h){ax=s*3.05*u;ay=-15.6*u}
  ctx.strokeStyle=!fb&&!front?dkS:suit;ctx.lineWidth=1.65*u;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(ex,ey);ctx.lineTo(bx,by);ctx.stroke();
  const dx=bx-ex,dy=by-ey,l=Math.hypot(dx,dy)||1;ctx.fillStyle=shirt;ctx.beginPath();ctx.arc(bx-dx/l*.15*u,by-dy/l*.15*u,.5*u,0,7);ctx.fill();
  ctx.fillStyle=skin;ctx.beginPath();ctx.arc(bx+dx/l*.42*u,by+dy/l*.42*u,.6*u,0,7);ctx.fill()}};
 arms(false);
 // paletó com ombros, cintura e barra
 const W2=fb?3.35:2.15,shp=view==='s'?dir*.15*u:0;ctx.fillStyle=suit;ctx.beginPath();
 ctx.moveTo(shp-W2*u,-16.1*u);ctx.quadraticCurveTo(shp-W2*u,-16.8*u,shp-(W2-.6)*u,-16.8*u);ctx.lineTo(shp+(W2-.6)*u,-16.8*u);ctx.quadraticCurveTo(shp+W2*u,-16.8*u,shp+W2*u,-16.1*u);
 ctx.lineTo(shp+(W2-.3)*u,-11.8*u);ctx.lineTo(shp+(W2-.1)*u,-7.4*u);ctx.lineTo(shp-(W2-.1)*u,-7.4*u);ctx.lineTo(shp-(W2-.3)*u,-11.8*u);ctx.closePath();ctx.fill();
 // sombra lateral para dar volume
 ctx.fillStyle='rgba(0,0,0,.16)';ctx.fillRect(shp+(fb?W2-1.1:(dir>0?-W2:W2-1.1))*u,-16.2*u,1.1*u,8.8*u);
 if(view==='f'){
  ctx.fillStyle=shirt;ctx.beginPath();ctx.moveTo(-1.25*u,-16.75*u);ctx.lineTo(1.25*u,-16.75*u);ctx.lineTo(0,-12.2*u);ctx.closePath();ctx.fill();
  ctx.fillStyle=tie;ctx.beginPath();ctx.moveTo(-.36*u,-16.5*u);ctx.lineTo(.36*u,-16.5*u);ctx.lineTo(.2*u,-15.9*u);ctx.lineTo(.5*u,-12.5*u);ctx.lineTo(0,-11.9*u);ctx.lineTo(-.5*u,-12.5*u);ctx.lineTo(-.2*u,-15.9*u);ctx.closePath();ctx.fill();
  // lapelas
  ctx.fillStyle=dkS;for(const s of[1,-1]){ctx.beginPath();ctx.moveTo(s*1.25*u,-16.75*u);ctx.lineTo(s*2.1*u,-16.4*u);ctx.lineTo(s*1.55*u,-14.2*u);ctx.lineTo(s*1.95*u,-13.8*u);ctx.lineTo(s*.15*u,-11.6*u);ctx.closePath();ctx.fill()}
  ctx.fillStyle='rgba(0,0,0,.55)';for(const by of[-10.3,-8.9]){ctx.beginPath();ctx.arc(0,by*u,.24*u,0,7);ctx.fill()}
  ctx.fillStyle=shirt;ctx.fillRect(-2.6*u,-14.3*u,.9*u,.32*u);// lenço no bolso
  if(u>1){const im=crestImg(kit.logo);if(im){const cs=Math.max(1.45*u,2.4);ctx.drawImage(im,1.05*u,-15.3*u,cs,cs)}}}
 else if(view==='s'){const fx0=shp+dir*(W2-.55)*u;
  ctx.fillStyle=shirt;ctx.beginPath();ctx.moveTo(fx0,-16.75*u);ctx.lineTo(fx0+dir*.55*u,-16.75*u);ctx.lineTo(fx0+dir*.2*u,-12.6*u);ctx.closePath();ctx.fill();
  ctx.fillStyle=tie;ctx.beginPath();ctx.moveTo(fx0+dir*.22*u,-16.4*u);ctx.lineTo(fx0+dir*.48*u,-16.4*u);ctx.lineTo(fx0+dir*.34*u,-12.4*u);ctx.closePath();ctx.fill();
  ctx.strokeStyle=dkS;ctx.lineWidth=.4*u;ctx.beginPath();ctx.moveTo(fx0-dir*.4*u,-16.6*u);ctx.lineTo(fx0+dir*.15*u,-11.8*u);ctx.stroke();
  if(u>1&&dir>0){const im=crestImg(kit.logo);if(im){const cs=Math.max(1.3*u,2.3);ctx.drawImage(im,shp+.1*u,-15.3*u,cs,cs)}}}
 else{ctx.fillStyle=dkS;ctx.fillRect(-1.5*u,-16.8*u,3*u,.55*u);ctx.strokeStyle=dkS;ctx.lineWidth=.3*u;ctx.beginPath();ctx.moveTo(0,-10.2*u);ctx.lineTo(0,-7.4*u);ctx.stroke()}
 arms(true);
 // cabeça: de frente o rosto do menu, de costas só a nuca (sem olhos), de lado o perfil
 const hy=-18*u,hr=2.15*u;
 if(view==='f'){if(!drawHeadImg(p,0,hy,hr,'f','h'))drawHead(0,hy,hr,dir,p)}
 else if(view==='b'){if(!drawHeadImg(p,0,hy,hr,'b','h')){ctx.fillStyle=skin;ctx.beginPath();ctx.arc(0,hy,hr,0,7);ctx.fill();ctx.fillStyle=HAIR[p.hair]||HAIR[0];ctx.beginPath();ctx.arc(0,hy-.2*u,hr*1.02,Math.PI*1.05,Math.PI*1.95);ctx.fill()}}
 else drawHead(dir*.3*u,hy,hr,dir,p);
 if(p.glasses&&view!=='b'){ctx.strokeStyle='#111';ctx.lineWidth=.26*u;ctx.beginPath();
  if(view==='s'){const gx=dir*1.35*u;ctx.arc(gx,hy-.05*u,.48*u,0,7);ctx.moveTo(gx-dir*.48*u,hy-.05*u);ctx.lineTo(gx-dir*1.4*u,hy-.25*u)}
  else{const e=.8*u;ctx.arc(-e,hy+.03*u,.46*u,0,7);ctx.moveTo(e+.46*u,hy+.03*u);ctx.arc(e,hy+.03*u,.46*u,0,7);ctx.moveTo(-e+.46*u,hy);ctx.lineTo(e-.46*u,hy)}ctx.stroke()}
 if(p.say){const txt=p.say;ctx.font=`800 ${Math.max(9,2.2*u)}px Barlow,sans-serif`;const w=ctx.measureText(txt).width+12,h=Math.max(16,3.4*u),x=dir*2.6*u-(dir<0?w:0),y=-24.5*u-h;
  ctx.fillStyle='rgba(255,255,255,.96)';ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,h/2);else ctx.rect(x,y,w,h);ctx.fill();ctx.beginPath();const tx0=x+(dir>0?10:w-10);ctx.moveTo(tx0-4,y+h-1);ctx.lineTo(tx0+4,y+h-1);ctx.lineTo(dir*1.6*u,-21*u);ctx.fill();
  ctx.fillStyle='#0b1220';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,x+w/2,y+h/2+.5);ctx.textBaseline='alphabetic'}
 ctx.restore()}

/* ---------- câmera das cenas ---------- */
{const _sc=setupCam;setupCam=function(mode,fx,fy,snap){const C=M&&M.cine&&M.cine.cam;if(!C)return _sc(mode,fx,fy,snap);
 cam.fxh=0;cam.fyh=-1;cam.rx=1;cam.ry=0;const k=(snap||!cam.init||C.snap)?1:(C.lerp||.1);C.snap=false;
 cam.x=cam.init?cam.x+(C.x-cam.x)*k:C.x;cam.ty=cam.init?cam.ty+(C.y-cam.ty)*k:C.y;cam.init=true;
 const hh=C.h*(portrait?1.4:1),vw=C.vw*(portrait?.6:1);cam.Cx=cam.x;cam.Cy=H+C.back;cam.Cz=hh;
 const dy=cam.Cy-cam.ty,d=hyp(dy,hh);cam.ca=dy/d;cam.sa=hh/d;cam.F=cw/vw*d;cam.cy=ch*(portrait?.5:(C.cy||.56))}}
{const _ds=drawScene;drawScene=function(sc,mode,clean){if(M&&M.cine){if(mode==='aerial'||mode==='set'||mode==='spot')mode='tv';clean=true}_ds(sc,mode,clean);if(M&&!M.demo)cineOverlay()}}
{const _mi=drawMini;drawMini=function(sc,rot){return _mi({...sc,players:sc.players.filter(p=>!p.actor)},rot)}}
// cena: jogadores + figurantes (técnicos sempre na área técnica)
{const _ls=liveScene;liveScene=function(){const sc=_ls();if(!M||M.demo)return sc;const C=M.cine,ex=[...coaches()];
 if(C&&C.actors)ex.push(...C.actors);if(M.inv&&M.inv.actors)ex.push(...M.inv.actors);
 const kits=sc.kits.slice();kits[2]=FAN_KIT;kits[3]=STEW_KIT;kits[4]=coachOf(0).kit;kits[5]=coachOf(1).kit;
 if(C){sc.ctrl=null;sc.charge=0;if(C.hideBall)sc.ball={x:-9999,y:-9999,z:0,rot:0,vx:0,vy:0};if(C.hideRef)sc.ref=null;if(C.hideTeams)sc.players=[];if(C.cam){sc.fx=C.cam.x;sc.fy=C.cam.y}if(C.fix){sc.fx=W/2;sc.fy=H/2;if(!C._sn){sc.snap=true;C._sn=true}}}
 sc.players=sc.players.concat(ex);sc.kits=kits;return sc}}
// legenda da cena (faixa inferior estilo transmissão) e dica para pular
function cineOverlay(){const C=M.cine;ctx.setTransform(dpr,0,0,dpr,0,0);
 if(C&&C.cap){const a=clamp(Math.min(C.t/.4,(C.capT||99)-C.t),0,1);if(a>0){const s=clamp(cw*.026,13,20),txt=C.cap.toUpperCase();ctx.font=`italic 900 ${s}px 'Barlow Condensed',sans-serif`;ctx.textAlign='left';const w=ctx.measureText(txt).width+44,x=sa.l+18,y=ch-sa.b-30-s;
  ctx.globalAlpha=a;const g=ctx.createLinearGradient(x,0,x+w,0);g.addColorStop(0,'rgba(8,12,20,.92)');g.addColorStop(1,'rgba(8,12,20,.55)');ctx.fillStyle=g;ctx.fillRect(x,y,w,s+16);ctx.fillStyle=C.capC||'#f5c518';ctx.fillRect(x,y,5,s+16);
  ctx.fillStyle='#fff';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(txt,x+20,y+(s+16)/2+1);ctx.textBaseline='alphabetic';ctx.globalAlpha=1}}
 if(C&&C.skip!==false){ctx.font="700 11px Barlow,sans-serif";ctx.textAlign='right';ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillText(t('cnSkip').toUpperCase(),cw-sa.r-14,ch-sa.b-12);ctx.textAlign='left'}
 if(M.inv&&M.inv.t<2.5){ctx.font="italic 900 18px 'Barlow Condensed',sans-serif";ctx.fillStyle='#ffd23f';ctx.textAlign='center';ctx.fillText(t('cnInv').toUpperCase(),cw/2,sa.t+70);ctx.textAlign='left'}}

/* ---------- motor das cenas ---------- */
function cineStart(C){C.t=0;C.actors=C.actors||[];M.cine=C;if(C.cam)C.cam.snap=C.cam.snap!==false;cam.init=cam.init&&!C.cut;document.body.classList.add('intro','cinema');cineTap(true)}
function cineEnd(){const C=M.cine;if(!C)return;M.cine=null;document.body.classList.remove('cinema');if(!M.intro)document.body.classList.remove('intro');cineTap(false);cam.init=false;if(C.done)C.done()}
function cineTap(on){let el=$('cntap');if(!el){el=document.createElement('div');el.id='cntap';document.body.appendChild(el);
  el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(M&&M.cine&&M.cine.skip!==false){if(M.cine.onSkip)M.cine.onSkip();else M.cine.t=1e9}})}
 el.hidden=!on;let b=$('cnall');if(!b){b=document.createElement('button');b.id='cnall';b.className='btn sm';b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();cineSkipIntro()});document.body.appendChild(b)}
 b.textContent='⏭ '+t('cnSkipAll');b.hidden=!(on&&M&&M.intro)}
function cineStep(dt){const C=M.cine;C.t+=dt;for(const p of M.players)p.poseT=(p.poseT||0)+dt;for(const a of C.actors)a.poseT+=dt;if(M.ref)M.ref.poseT=(M.ref.poseT||0)+dt;
 for(const c of coaches()){c.poseT+=dt;if(c.say&&(c.sayT-=dt)<=0&&!(M.cine&&M.cine.kind==='coach'))c.say=null}
 const r=C.run(dt,C.t,C);if(r===true||C.t>=(C.dur||1e9))cineEnd()}
{const _st=step;step=function(dt){if(!M)return _st(dt);
 if(M.cine){cineStep(dt);if(typeof clearInp==='function')clearInp();return}
 const r=_st(dt);if(!M)return r;
 if(!M.started&&!M.intro&&M.state==='play')M.started=true;
 if(!M.demo){coachIdle(dt);invStep(dt);
  if(!M.cine&&!M.paused&&!M.intro&&M.subQ&&M.subQ.length&&(deadBall()||M.state==='break'||M.stateT>3))subCine()}
 return r}}

/* ---------- 1. entrada em campo, fila e cumprimentos ---------- */
const LINE_Y=H*.6;
function walkCine(onDone){const save=M.players.map(p=>[p,p.x,p.y,p.fx,p.fy,p.pose]);const home=M.tp[0].slice().sort((a,b)=>a.role-b.role||a.num-b.num),away=M.tp[1].slice().sort((a,b)=>a.role-b.role||a.num-b.num);
 const R0=M.ref,mk=(dx,i)=>actor({role:9,team:-1,skin:(i*3+1)%SKIN.length,hair:i%3,hs:[0,2,1][i],bd:[1,0,2][i],x:W/2+dx,y:H+50+i*3,tu:1});
 const refs=[{...mk(0,0),skin:R0?R0.skin:1,hair:R0?R0.hair:0,hs:R0?R0.hs:0,bd:R0?R0.bd:0,ball:true},mk(-14,1),mk(14,2)];
 const spot=(t,i)=>t===0?W/2-34-i*15:W/2+34+i*15;
 home.forEach((p,i)=>{p._ws={tx:spot(0,i),ty:LINE_Y,d:.4+i*.2,sx:W/2-7,sy:H+46+i*2}});away.forEach((p,i)=>{p._ws={tx:spot(1,i),ty:LINE_Y,d:.4+i*.2,sx:W/2+7,sy:H+46+i*2}});
 refs[0]._ws={tx:W/2,ty:LINE_Y,d:0,sx:W/2,sy:H+44};refs[1]._ws={tx:W/2-14,ty:LINE_Y,d:.1,sx:W/2-10,sy:H+50};refs[2]._ws={tx:W/2+14,ty:LINE_Y,d:.1,sx:W/2+10,sy:H+50};
 for(const p of[...home,...away,...refs]){p.x=p._ws.sx;p.y=p._ws.sy;p.vx=p.vy=0;p.fx=0;p.fy=-1;p.pose=0;p.poseT=0}
 const derby=hotMatch()==='derby';
  // cinegrafista que passa devagar filmando a fila (a câmera do jogo fica parada, normal, no meio do campo)
 const X0=spot(0,10)-26,X1=spot(1,10)+26,cm=actor({team:2,skin:(home.length*7)%SKIN.length,hair:1,hs:0,bd:1,x:W/2-24,y:H+44,tu:1,cmr:true});cm._st=0;refs.push(cm);
 const C={kind:'walk',hideBall:true,hideRef:true,fix:true,actors:refs,cap:derby?t('cnDerby')+' · '+t('cnWalk'):t('cnWalk'),capT:6,capC:derby?'#ff4d4d':null,
  run(dt,T){const all=[...home,...away,...refs.filter(r=>!r.cmr)];
   const walk=()=>{for(const p of all){const s=p._ws;if(T<s.d){stand(p);continue}if(goTo(p,s.tx,s.ty,80,dt)){p.fx=0;p.fy=1;stand(p);if(p.ball)setP(p,30)}}};
   // cinegrafista: sai do túnel, passa pela frente da fila de ponta a ponta e volta
   const cam_=()=>{if(T<4){stand(cm);return}setP(cm,44);
    if(cm._st===0){if(goTo(cm,X0,LINE_Y+15,125,dt))cm._st=1}
    else if(cm._st===1){goTo(cm,X1,LINE_Y+15,82,dt);cm.fx=.08;cm.fy=-1;if(Math.abs(cm.x-X1)<1.5)cm._st=2}
    else if(cm._st===2){if(goTo(cm,W/2+40,H+46,95,dt))cm._st=3}else stand(cm)};
   cam_();
   // 0–7 s: saem do túnel em duas filas e param lado a lado, virados para a câmera
   if(T<7.2||cm._st<2&&T<15.5){walk();if(T>6.2)this.cap=null;return}
   // depois: o time de fora passa cumprimentando árbitros e o time da casa
   if(!this.hs){this.hs=true;this.cap=t('cnHands');this.capT=T+3.2;this.t0=T;away.forEach((p,i)=>{p._hw={d:i*.34,st:0,done:new Set()}})}
   const tt=T-this.t0,endX=spot(0,10)-30;
   for(const p of away){const h=p._hw;if(tt<h.d)continue;
    if(h.st===0){if(goTo(p,p.x,LINE_Y+11,40,dt))h.st=1}
    else if(h.st===1){const st=[...refs.filter(r=>!r.cmr),...home].find(q=>!h.done.has(q)&&Math.abs(q.x-p.x)<8&&q.x<p.x+2);if(st&&!h.wait){h.wait=.42;h.who=st;h.done.add(st)}
     if(h.wait>0){h.wait-=dt;stand(p);faceTo(p,h.who.x,h.who.y);setP(p,31);faceTo(h.who,p.x,p.y);setP(h.who,h.who.ball?30:31);if(h.wait<=0){h.wait=0;setP(p,0);if(!h.who.ball)setP(h.who,0);h.who.fx=0;h.who.fy=1}}
     else if(goTo(p,endX,LINE_Y+11,62,dt))h.st=2}
    else{if(goTo(p,p._ws.tx,LINE_Y+22,70,dt)){h.st=3;p.fx=0;p.fy=1}}}
   if(away.every(p=>p._hw.st>=2)||tt>16)return true}};
 C.restore=()=>{for(const[p,x,y,fx,fy,po]of save){p.x=x;p.y=y;p.fx=fx;p.fy=fy;p.vx=p.vy=0;p.pose=po||0;p.poseT=0;delete p._ws;delete p._hw}};
 C.done=()=>{C.restore();onDone()};
 cineStart(C)}

/* ---------- 2. aquecimento nas posições, câmera abre e apito ---------- */
function warmCine(onDone){const out=M.players.filter(p=>p.role!==0),pick=[out.filter(p=>p.team===0)[(rnd()*10)|0]||out[0],out.filter(p=>p.team===1)[(rnd()*10)|0]||out[1]];
 for(const p of M.players){p._wp=[15,4,5,6,0,15][(rnd()*6)|0];p.pose=p._wp;p.poseT=rnd()*2;p.vx=p.vy=0;p.fy=0;p.fx=M.teams[p.team].dir}
 const C={kind:'warm',hideBall:false,cap:t('cnWarm'),capT:2.6,cam:{x:pick[0].x,y:pick[0].y,h:55,back:200,vw:140,lerp:.12},
  run(dt,T){for(const p of M.players){if(p.poseT>1.8+((p.num|0)%3)*.4){p._wp=[15,4,5,6,0][(rnd()*5)|0];setP(p,p._wp)}if(p.pose===0){p.ph+=dt*4.5;p.vx=6*(p.ph%2<1?1:-1)}else p.vx=0}
   if(T<2.2){const p=pick[0];this.cam.x=p.x;this.cam.y=p.y;this.cam.vw=140}
   else if(T<4.4){const p=pick[1];if(!this.c2){this.c2=1;this.cam.snap=true}this.cam.x=p.x;this.cam.y=p.y;this.cam.vw=150}
   else{if(!this.c3){this.c3=1;for(const p of M.players){p.pose=0;p.vx=0}}const k=ez((T-4.4)/2.2);this.cam.lerp=.06;this.cam.x=lerpN(this.cam.x,W/2,.05);this.cam.y=lerpN(pick[1].y,H*.5,k);this.cam.vw=lerpN(150,560,k);this.cam.h=lerpN(55,250,k);this.cam.back=lerpN(200,430,k)}
   if(T>6.8)return true}};
 C.done=()=>{for(const p of M.players){p.pose=0;p.poseT=0;p.vx=p.vy=0}onDone()};cineStart(C)}

/* ---------- integração com a abertura (competição → entrada → escalações → fique de olho → aquecimento) ---------- */
{const _is=introShow;introShow=function(){const I=M&&M.intro;if(!I||!cineFull())return _is();
 const compPending=I.cseen?!!M.cmpI&&!I.cdone:!!CI_PEND;if(compPending||I.walkDone)return _is();
 I.walkDone=true;const el=$('pre');document.body.classList.add('intro');el.hidden=true;el.onpointerdown=null;
 walkCine(()=>{if(M&&M.intro){M.intro.t=0;_is()}})}}
{const _ie=introEnd;introEnd=function(){const I=M&&M.intro;if(!I||I.warmDone||!cineFull())return _ie();I.warmDone=true;I.sp=null;const el=$('pre');el.hidden=true;el.innerHTML='';el.onpointerdown=null;
 for(const k of['h','back','vw'])CAMS.spot[k]=CAMS.tv[k];warmCine(()=>{if(M&&M.intro){_ie();M.started=true}})}}
function cineSkipIntro(){if(!M)return;if(M.cine){const C=M.cine;M.cine=null;document.body.classList.remove('cinema');cineTap(false);if(C.restore)C.restore();for(const p of M.players){p.pose=0;p.poseT=0;p.vx=p.vy=0}}
 if(M.intro){M.intro.warmDone=true;M.intro.walkDone=true;cam.init=false;introEnd()}}

/* ---------- 3. técnico orienta o time nas saídas de bola ---------- */
{const _sk=setKickoff;setKickoff=function(team){_sk(team);try{if(!cineFull()||M.intro||!M.started||M.cine||M.ffSub||M._reenter||(M.speed||1)>1)return;
 const t0=rnd()<.6?team:team^1,co=coachOf(t0),d=M.score[t0]-M.score[t0^1],late=curMin()>70;
 const g=d<0?40:d>0&&late?42:d>0?(rnd()<.5?42:41):(rnd()<.5?41:40);setP(co,g);co.say=t(g===40?'cnAdv':g===42?'cnBack':'cnMid');co.sayT=2.4;co.fx=t0?-.4:.4;co.fy=.9;co._view='f';
 cineStart({kind:'coach',dur:2.3,cam:{x:co.x,y:co.y-8,h:52,back:150,vw:110,lerp:.25},cut:true,run(dt,T){co.poseT+=0}})
 }catch(e){}}}
{const _nm=newMatch;newMatch=function(...a){const r=_nm(...a);try{for(const k in COACH_CACHE)delete COACH_CACHE[k];M.started=false;M.subQ=[];M.inv=null;M.invAt=!M.demo&&rnd()<.07?18+rnd()*60:null}catch(e){}return r}}
{const _ie2=introEnd;introEnd=function(){const r=_ie2();if(M&&!M.intro)M.started=true;return r}}

/* ---------- 4. substituição: sai um, quarto árbitro com a placa, entra o outro ---------- */
{const _sw=swapIn;swapIn=function(p,c){const old=M&&!M.demo&&!M.ff&&(!M.ffSub||c&&c.id==='me')?{skin:p.skin,hair:p.hair,hs:p.hs,bd:p.bd,ey:p.ey,fc:p.fc,gl:p.gl,num:p.num,nm:p.nm,sl:p.sl,so:p.so,tu:p.tu,bc:p.bc,team:p.team,role:p.role,x:p.x,y:p.y,pid:p.pid,pos:p.npos||p.pos,o:p.o}:null;
 const r=_sw(p,c);if(old&&cineOK()&&M.started!==false){(M.subQ=M.subQ||[]).push({p,old})}return r}}
function subCine(){const Q=M.subQ.splice(0,3),bx=W/2,off=actor({role:9,team:-1,skin:2,hair:1,hs:1,bd:1,x:bx,y:H+15,fx:0,fy:1,tu:1});
 off.board={out:Q.map(q=>q.old.num).join('·'),in:Q.map(q=>q.p.num).join('·')};setP(off,36);
 const pairs=Q.map((q,i)=>{const o=actor({...q.old,team:q.old.team,x:bx-40-i*14,y:H-60-i*10,actor:true,pose:0});const p=q.p;q.home=[p.x,p.y];p.x=bx+14+i*12;p.y=H+11;p.vx=p.vy=0;p.fx=-1;p.fy=0;return{o,p,q,i}});
 const C={kind:'sub',actors:[off,...pairs.map(x=>x.o)],cap:t('cnSub')+' · '+TEAMS[M.teams[Q[0].p.team].i].s,capT:3.4,hideBall:false,cam:{x:bx,y:H-14,h:70,back:170,vw:180,lerp:.12},
  run(dt,T){for(const{o,p,i}of pairs){const meet=[bx-6-i*12,H+3];
    if(!o._hi){if(goTo(o,meet[0],meet[1],34,dt)){o._hi=1;o._t=T}}
    else if(o._hi===1){stand(o);faceTo(o,p.x,p.y);faceTo(p,o.x,o.y);setP(o,33);setP(p,33);if(T-o._t>.9){o._hi=2;setP(o,0);setP(p,0)}}
    else{goTo(o,bx-50-i*10,H+40,30,dt);goTo(p,this.tgt[i][0],this.tgt[i][1],60,dt)}}
   if(T>1.2){const L=pairs[0];this.cam.x=lerpN(this.cam.x,(L.o.x+L.p.x)/2,.08);this.cam.y=lerpN(this.cam.y,Math.min(L.p.y,H)-8,.05)}
   if(pairs.every(x=>x.o._hi===2&&hyp(x.p.x-this.tgt[x.i][0],x.p.y-this.tgt[x.i][1])<6)||T>6.5)return true}};
 C.tgt=pairs.map(x=>[clamp(x.q.home[0],30,W-30),clamp(x.q.home[1],30,H-30)]);
 C.done=()=>{for(const{p,q}of pairs){p.x=q.home[0];p.y=q.home[1];p.vx=p.vy=0;p.pose=0}};
 cineStart(C)}
// assistindo do banco: avança direto até o técnico chamar você
function ffSubUI(){let b=$('ffsub');const s=$('spd');const on=!!(M&&M.spect&&!M.demo&&!M.ff&&M.subAt&&!M.pro);
 if(!b&&s){b=document.createElement('button');b.id='ffsub';b.className=s.className;b.dataset.act='ffSubGo';(($('ffb')||s)).after(b)}
 if(b){b.hidden=!on;b.textContent='⏩ '+t('ffSub')+(M&&M.subAt?` ${Math.round(M.subAt)}'`:'')}}
{const _su=spdUI;spdUI=function(){_su();ffSubUI()}}
ACT.ffSubGo=()=>{if(!M||!M.subAt)return;M.speed=24;M.ffSub=true;spdUI()};
{const _di=doSubIn;doSubIn=function(){const r=_di();if(M){M.ffSub=false;M.speed=1;spdUI()}return r}}

/* ---------- 5. intervalo: times saem para o vestiário ---------- */
{const _ep=endPeriod;endPeriod=function(){const p0=M.period;_ep();if(M.ffSub&&M.state==='break'){M.halfShown=true;return}if(!cineFull()||M.state!=='break'||p0!==1)return;M.halfShown=true;tunnelCine(t('cnHT'),()=>{M.halfShown=false})}}
function tunnelCine(cap,onDone){const all=M.players.slice(),R=M.ref;all.forEach((p,i)=>{p._td=rnd()*.8;p._tx=W/2+(p.team?9:-9)+(rnd()-.5)*22;setP(p,0)});
 const C={kind:'tunnel',cap,capT:3,hideBall:true,fix:true,
  run(dt,T){let out=0;for(const p of all){if(T<p._td){stand(p);continue}const sp=p.team===0&&M.score[0]<M.score[1]||p.team===1&&M.score[1]<M.score[0]?78:92;
    // primeiro até a boca do túnel, depois continua andando para fora da imagem
    if(p.y<H+40)goTo(p,p._tx,H+46,sp,dt);else goTo(p,W/2+(p.team?6:-6),H+190,sp,dt);if(p.y>H+120)out++}
   if(R){if(R.y<H+40)goTo(R,W/2,H+46,44,dt);else goTo(R,W/2,H+190,44,dt)}
   if(out>=all.length||T>11)return true}};
 C.done=()=>{M._wentOut=true;for(const p of all){p.vx=p.vy=0;if(p.y<H+120)p.y=H+130}if(onDone)onDone()};cineStart(C)}
// volta do 2º tempo: saem do túnel andando até as posições, com a mesma câmera parada no meio
function reenterCine(){const all=M.players.filter(p=>!p.off),R=M.ref,tg=new Map();
 all.forEach((p,i)=>{tg.set(p,[p.x,p.y,p.fx,p.fy]);p.x=W/2+(p.team?7:-7)+(rnd()-.5)*6;p.y=H+150+i*2.2;p._rd=(i%11)*.11+(p.team?.25:0);setP(p,0)});
 const C={kind:'reenter',hideBall:true,fix:true,cap:t('cn2H'),capT:2.6,
  run(dt,T){let ok=0;for(const p of all){const g=tg.get(p);if(T<p._rd){stand(p);continue}if(goTo(p,g[0],g[1],128,dt)){ok++;p.fx=g[2];p.fy=g[3];stand(p)}}
   if(R)goTo(R,W/2,H/2+40,80,dt);if(ok>=all.length||T>10)return true}};
 C.done=()=>{for(const[p,g]of tg){p.x=g[0];p.y=g[1];p.fx=g[2];p.fy=g[3];p.vx=p.vy=0}M._wentOut=false};cineStart(C)}
{const _np=nextPeriod;nextPeriod=function(){const re=M&&M._wentOut&&M.period===1&&cineFull()&&!M.ffSub&&(M.speed||1)<=1;if(re)M._reenter=true;try{_np()}finally{M._reenter=false}
 if(re)reenterCine();else if(M)M._wentOut=false}}
/* ---------- 6. fim de jogo: vencedores comemoram, perdedores lamentam, cumprimentos e saída ---------- */
{const _em=endMatch;endMatch=function(){_em();try{if(!cineFull()||M.state!=='end')return;ftCine()}catch(e){}}}
function ftCine(){const s=M.score,win=s[0]>s[1]?0:s[1]>s[0]?1:-1,all=M.players.slice();
 const mates=t=>all.filter(p=>p.team===t);
 all.forEach(p=>{p._fa=win<0?'d':p.team===win?'w':'l';p._ft=rnd()});
 if(win>=0){const W0=mates(win);for(let i=0;i+1<W0.length;i+=3){W0[i]._hug=W0[i+1];W0[i+1]._hug=W0[i]}}
 const L0=win>=0?mates(win^1):[];L0.forEach((p,i)=>{if(i%4===1)p.down=1});
 const focus=win>=0?mates(win)[0]:all[0];
 const C={kind:'ft',cap:t('cnFT')+' · '+TEAMS[M.teams[0].i].s+' '+s[0]+' – '+s[1]+' '+TEAMS[M.teams[1].i].s,capT:4,hideBall:true,cam:{x:focus.x,y:focus.y,h:90,back:240,vw:230,lerp:.05},
  run(dt,T){for(const p of all){
    if(p._fa==='w'){if(p._hug){if(goTo(p,(p.x+p._hug.x)/2+(p.num%2?3:-3),(p.y+p._hug.y)/2,60,dt)){faceTo(p,p._hug.x,p._hug.y);setP(p,35)}}else{stand(p);setP(p,T%1.6<.8?4:5);p.fx=0;p.fy=1}}
    else if(p._fa==='l'){stand(p);if(!p.down)setP(p,p._ft<.5?15:39)}
    else{stand(p);setP(p,p._ft<.5?39:0)}}
   if(T>4.2){for(const p of all){p.down=0;if(goTo(p,W/2+(p.team?10:-10),H+46,40,dt*.9))setP(p,0);else if(p.pose!==0)setP(p,0)}}
   const ws=win>=0?mates(win):all,cx=ws.reduce((a,p)=>a+p.x,0)/ws.length,cy=ws.reduce((a,p)=>a+p.y,0)/ws.length;this.cam.x=cx;this.cam.y=cy;this.cam.vw=lerpN(230,420,ez((T-3)/3));
   if(T>7)return true}};
 C.done=()=>{for(const p of all){p.down=0;p.pose=0}M.stateT=Math.max(M.stateT,1.6)};cineStart(C)}

/* ---------- 7. clássicos e mata-matas decisivos: empurra-empurra depois de faltas duras ---------- */
const DERBIES=['ARS-TOT','ARS-CHE','CHE-TOT','LIV-EVE','LIV-MUN','MCI-MUN','MUN-LEE','NEW-SUN','AVL-BIR','WOL-WBA','NCI-IPS','SOU-PTS','CAR-SWA','NFO-DER','WHU-MLW','SHU-LEE',
 'RMA-BAR','RMA-ATM','BAR-RCD','SEV-BET','ATH-RSO','VAL-LEV','CEL-DEP','OVI-SPO','BAY-BVB','BVB-S04','HSV-STP','KOE-BMG','SGE-D98','INT-MIL','ROM-LAZ','JUV-INT','JUV-TOR','GEN-SAM','NAP-ROM','HVE-CHI',
 'PSG-OLM','OLM-OLY','RCL-LIL','NIC-ASM','OLY-ASE','NAN-REN','AJA-FEY','AJA-PSV','FEY-PSV','SLB-SCP','SLB-FCP','FCP-SCP','GAL-FEN','GAL-BJK','FEN-BJK','OLP-PAO','CLT-HEA','ARG-BRA','ING-ALE','ESP-POR','HOL-ALE','ARG-URU'];
function hotMatch(){if(!M||!M.teams)return null;const a=TEAMS[M.teams[0].i].s,b=TEAMS[M.teams[1].i].s;if(DERBIES.includes(a+'-'+b)||DERBIES.includes(b+'-'+a))return'derby';if(M.knock||M.agg)return'ko';return null}
{const _fs=foulStep;foulStep=function(dt){const F=M.foul;if(F&&!F.fc){F.fc=1;const hot=hotMatch();if(cineFull()&&!M.ffSub&&(M.speed||1)===1&&hot&&F.f&&F.v&&F.f!==F.v&&rnd()<(F.card?.65:hot==='derby'?.3:.18)){fightCine(F);return}}return _fs(dt)}}
function fightCine(F){const a=F.f,b=F.v,R=M.ref;b.down=0;const mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
 const helpA=M.tp[a.team].filter(p=>p!==a&&p.role!==0).sort((p,q)=>hyp(p.x-mid.x,p.y-mid.y)-hyp(q.x-mid.x,q.y-mid.y)).slice(0,2),helpB=M.tp[b.team].filter(p=>p!==b&&p.role!==0).sort((p,q)=>hyp(p.x-mid.x,p.y-mid.y)-hyp(q.x-mid.x,q.y-mid.y)).slice(0,2);
 const C={kind:'fight',cap:t('cnHot'),capT:2.6,capC:'#ff4d4d',cam:{x:mid.x,y:mid.y,h:70,back:220,vw:170,lerp:.15},
  run(dt,T){const j=Math.sin(T*9)*1.6;
   goTo(a,mid.x-5+j,mid.y,50,dt);goTo(b,mid.x+5+j,mid.y,50,dt);faceTo(a,b.x,b.y);faceTo(b,a.x,a.y);setP(a,34);setP(b,T%1<.5?34:39);
   helpA.forEach((p,i)=>{if(goTo(p,mid.x-11-i*5,mid.y+(i?6:-6),70,dt)){faceTo(p,b.x,b.y);setP(p,i?37:34)}});
   helpB.forEach((p,i)=>{if(goTo(p,mid.x+11+i*5,mid.y+(i?-6:6),70,dt)){faceTo(p,a.x,a.y);setP(p,i?37:34)}});
   if(R){if(goTo(R,mid.x,mid.y+9,80,dt)){R.fx=0;R.fy=1;setP(R,T%1.4<.7?12:11)}}
   if(T>3.8)return true}};
 C.done=()=>{for(const p of[a,b,...helpA,...helpB]){p.pose=0;p.vx=p.vy=0}if(R)R.pose=0;M.stateT=0};cineStart(C)}

/* ---------- 8. invasão de campo (rara) ---------- */
function invStep(dt){if(!M.invAt||M.inv&&M.inv.gone||M.ffSub)return;
 if(!M.inv){if(M.state!=='play'||curMin()<M.invAt||!cineOK())return;const b=M.ball,sx=clamp(b.x+(rnd()-.5)*240,80,W-80);
  M.inv={t:0,actors:[actor({team:2,skin:(rnd()*SKIN.length)|0,hair:0,hs:[2,0,5][(rnd()*3)|0],bd:(rnd()*4)|0,sl:1,x:sx,y:H+28,fan:true}),
   actor({team:3,skin:(rnd()*SKIN.length)|0,hair:0,hs:1,bd:1,sl:1,x:sx-40,y:H+36}),actor({team:3,skin:(rnd()*SKIN.length)|0,hair:1,hs:0,bd:0,sl:1,x:sx+46,y:H+38})]};return}
 const I=M.inv;if(I.gone)return;I.t+=dt;const[f,s1,s2]=I.actors,b=M.ball;
 setP(f,38);goTo(f,b.x+(f.x<b.x?-30:30),b.y+40,118,dt);for(const[i,s]of[[0,s1],[1,s2]].map(x=>x)){setP(s,0);if(I.t>.9)goTo(s,f.x+(i?14:-14),f.y+8,96,dt)}
 // o árbitro só para o jogo depois de uns 5 segundos
 if(I.t>5&&(M.state==='play'||M.state==='restart')){if(sfx.whistle)sfx.whistle(2);const was=M.state==='play',own=b.owner?b.owner.team:b.last?b.last.team:0,bx=clamp(b.x,8,W-8),by=clamp(b.y,8,H-8);I.gone=true;M.inv=null;M.invAt=null;invCine({f,s1,s2,was,own,bx,by})}}
function invCine(o){const{f,s1,s2}=o,best=M.players.filter(p=>!p.off).sort((a,b)=>(b.o||0)-(a.o||0))[0];
 const C={kind:'inv',actors:[f,s1,s2],cap:t('cnInv'),capT:3,capC:'#ff7a00',cam:{x:f.x,y:f.y,h:80,back:230,vw:220,lerp:.1},
  run(dt,T){stand(best);faceTo(best,f.x,f.y);
   if(!this.hug){setP(f,38);if(goTo(f,best.x+(f.x<best.x?-5:5),best.y+2,120,dt)){this.hug=T;faceTo(f,best.x,best.y)}goTo(s1,f.x-16,f.y+6,90,dt);goTo(s2,f.x+16,f.y+6,90,dt)}
   else if(T-this.hug<1.6){setP(f,35);setP(best,35);faceTo(f,best.x,best.y);faceTo(best,f.x,f.y);if(goTo(s1,f.x-5,f.y+3,90,dt))setP(s1,37);if(goTo(s2,f.x+5,f.y+3,90,dt))setP(s2,37);faceTo(s1,f.x,f.y);faceTo(s2,f.x,f.y)}
   else{setP(best,0);setP(f,0);setP(s1,37);setP(s2,37);const ty=H+50;goTo(f,f.x,ty,34,dt);goTo(s1,f.x-5,f.y+1,34,dt);goTo(s2,f.x+5,f.y+1,34,dt);if(f.y>H+30)return true}
   this.cam.x=f.x;this.cam.y=Math.min(f.y,H-10);if(T>11)return true}};
 C.done=()=>{best.pose=0;cam.init=false;if(o.was)try{setRestart('fk',o.own,o.bx,o.by)}catch(e){}};cineStart(C)}

/* ---------- escalações da abertura com mais informação de formação ---------- */
K('luAtt','Ofensivo','Attacking','Ofensivo','Offensif','Offensivo','Offensiv');K('luBal','Equilibrado','Balanced','Equilibrado','Équilibré','Equilibrato','Ausgewogen');K('luDef','Defensivo','Defensive','Defensivo','Défensif','Difensivo','Defensiv');
K('luPress','Pressão alta','High press','Presión alta','Pressing haut','Pressing alto','Hohes Pressing');K('luAvg','Média','Average','Media','Moyenne','Media','Schnitt');
{const _il=introLineup;introLineup=function(t_){const h=_il(t_);try{const T=M.teams[t_],ps=M.tp[t_],avg=Math.round(ps.reduce((a,p)=>a+(p.o||0),0)/Math.max(1,ps.length)),cap=ps.find(p=>p.cap);
 const st=(T.shift||0)>.01?'luAtt':(T.shift||0)<-.01?'luDef':'luBal',pr=(T.pressAdd||0)>0?` · ${t('luPress')}`:'';
 const info=`<div class="luinfo"><span class="lfm">${esc(T.fk)}</span><span>${t(st)}${pr}</span><span>${t('luAvg')} <b>${avg}</b></span>${cap?`<span class="lcap">C ${esc(surname(cap.nm||''))}</span>`:''}</div>`;
 return h.replace(/(<div class="luh">[\s\S]*?<\/div><\/div>)/,'$1'+info)}catch(e){return h}}}
K('oCine','Animações da partida','Match cutscenes','Animaciones del partido','Animations du match','Animazioni partita','Spielanimationen');
K('cineFull','Completas','Full','Completas','Complètes','Complete','Voll');K('cineShort','Curtas','Short','Cortas','Courtes','Brevi','Kurz');
K('cineD_full','Entrada em campo, cumprimentos, aquecimento, técnicos, intervalo, fim de jogo, confusões e invasões.','Walkout, handshakes, warm-up, coaches, half-time, full-time, scuffles and pitch invaders.','Salida al campo, saludos, calentamiento, técnicos, descanso, final, tanganas e invasiones.','Entrée, poignées de main, échauffement, entraîneurs, mi-temps, fin de match, échauffourées et envahisseurs.','Ingresso, strette di mano, riscaldamento, allenatori, intervallo, fine partita, risse e invasioni.','Einlauf, Handshakes, Aufwärmen, Trainer, Halbzeit, Abpfiff, Rangeleien und Flitzer.');
K('cineD_short','Só substituições e invasões de campo; o jogo começa direto.','Only substitutions and pitch invaders; kick-off right away.','Solo cambios e invasiones; el partido empieza directo.','Seulement remplacements et envahisseurs ; coup d’envoi direct.','Solo sostituzioni e invasioni; si parte subito.','Nur Wechsel und Flitzer; direkt Anstoß.');
K('cineD_off','Sem animações: o jogo vai direto ao ponto.','No cutscenes.','Sin animaciones.','Sans animations.','Nessuna animazione.','Keine Animationen.');
if(!S.cine)S.cine='full';

/* ---------- "Pular até entrar": a partida abre com a sua substituição (sai o companheiro, você entra) ---------- */
{const _pm=playMatch;playMatch=function(a,b,opt,...r){let out=null;
 try{if(opt&&opt.start&&opt.proId==='me'&&opt.lu0&&!opt.spect){const C=hctx(),w=C&&C.w;if(w&&C.club!=null){const slot=opt.lu0.findIndex(c=>c&&c.id==='me');
  const orig=pickXI(w,C.club,opt.form0||clubForm(C.club),{ids:clubIds(w,C.club).filter(id=>id!=='me')}),inLu=new Set(opt.lu0.map(c=>c&&c.id));
  const id=orig[slot]!=null&&!inLu.has(orig[slot])?orig[slot]:orig.find(x=>!inLu.has(x));if(id!=null)out=pcard(w,id)}}}catch(e){}
 const res=_pm(a,b,opt,...r);
 try{if(out&&M&&!M.demo&&M.pro&&cineOK()){const p=M.pro;(M.subQ=M.subQ||[]).push({p,old:{skin:clamp(out.sk|0,0,SKIN.length-1),hair:clamp(out.hc|0,0,HAIR.length-1),hs:out.hs|0,bd:out.bd|0,ey:out.ey|0,num:out.num,nm:out.nm,sl:out.sl|0,so:out.so|0,tu:out.tu|0,bc:out.bc|0,fc:out.fc,gl:out.gl,team:p.team,role:p.role,x:p.x,y:p.y,pid:out.id,pos:out.pos,o:out.o}})}}catch(e){}
 return res}}
