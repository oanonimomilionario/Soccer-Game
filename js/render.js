// SoccerGame — câmeras, desenho do campo e dos jogadores, gravação de replays
const cv=document.getElementById('cv'),ctx=cv.getContext('2d');
let cw=0,ch=0,dpr=1,portrait=false,sa={t:0,r:0,b:0,l:0};
const CAMS={spot:{h:250,back:430,vw:560},tv:{h:250,back:430,vw:560},close:{h:150,back:250,vw:380},high:{h:560,back:330,vw:680}};
const CAM_ORDER=['tv','close','high','aerial'];
const cam={x:W/2,ty:H/2,F:1,Cx:0,Cy:0,Cz:0,ca:1,sa:0,cy:0,init:false,ax:W/2,ay:H/2,zoom:1};

function resize(){cw=innerWidth;ch=innerHeight;dpr=Math.min(2,devicePixelRatio||1);cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr);portrait=ch>cw*1.05;
 const L=Math.max(cw,ch),Sm=Math.min(cw,ch);cam.zoom=Math.max(L/580,Sm/390);
 const el=document.getElementById('sa');if(el){const cs=getComputedStyle(el);sa={t:parseFloat(cs.paddingTop)||0,r:parseFloat(cs.paddingRight)||0,b:parseFloat(cs.paddingBottom)||0,l:parseFloat(cs.paddingLeft)||0}}
 if(typeof onResize==='function')onResize()}
function aerialRot(mode){return mode==='aerial'&&portrait}

/* ---------- textura da torcida ---------- */
let crowdPat=null,crowdKey='';
function crowdTexture(kits){
 const key=kits[0].c1+kits[1].c1;if(crowdPat&&crowdKey===key)return crowdPat;crowdKey=key;
 const c=document.createElement('canvas');c.width=512;c.height=20;const x=c.getContext('2d');
 x.fillStyle='#1d2430';x.fillRect(0,0,512,20);
 const cols=[kits[0].c1,kits[0].c1,kits[0].c2,kits[1].c1,'#e8e8e8','#2a3550','#c03a3a','#d8c050'];
 for(let i=0;i<300;i++){const px=rnd()*512,py=7+rnd()*9;x.fillStyle=cols[(rnd()*cols.length)|0];x.fillRect(px-1.6,py,3.2,6);x.fillStyle=SKIN[(rnd()*SKIN.length)|0];x.fillRect(px-1.1,py-2.6,2.2,2.4)}
 x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,18,512,2);
 crowdPat=ctx.createPattern(c,'repeat');return crowdPat}

/* ---------- câmera de transmissão ---------- */
// a câmera anda com mola amortecida: acelera e freia macio quando a bola troca de dono, em qualquer taxa de quadros
function camGo(tx,ty){const T=(cam.kf||1)/60,n=Math.max(1,Math.ceil(T/.0084)),h=T/n;let vx=cam.vx||0,vy=cam.vy||0;for(let i=0;i<n;i++){vx+=(74*(tx-cam.x)-17.2*vx)*h;cam.x+=vx*h;vy+=(46*(ty-cam.ty)-13.6*vy)*h;cam.ty+=vy*h}cam.vx=vx;cam.vy=vy}
function setupCam(mode,fx,fy,snap){
 const c=CAMS[mode],vw=c.vw*(portrait?.6:1);
 const tx=mode==='spot'?fx:clamp(fx,vw/2-90,W-vw/2+90),ty=mode==='spot'?fy:clamp(H*.2+fy*.6,90,H-60);
 if(snap||!cam.init){cam.x=tx;cam.ty=ty;cam.vx=cam.vy=0;cam.init=true}else camGo(tx,ty)
 const hh=c.h*(portrait?1.5:1);cam.Cx=cam.x;cam.Cy=H+c.back;cam.Cz=hh;
 const dy=cam.Cy-cam.ty,d=hyp(dy,hh);cam.ca=dy/d;cam.sa=hh/d;cam.F=cw/vw*d;cam.cy=ch*(portrait?.5:.56);
}
function proj(x,y,z){const ry=y-cam.Cy,rz=z-cam.Cz,dep=-ry*cam.ca-rz*cam.sa;if(dep<8)return null;const up=-ry*cam.sa+rz*cam.ca,k=cam.F/dep;return[cw/2+(x-cam.Cx)*k,cam.cy-up*k,k,dep]}
function poly(pts){ctx.beginPath();let f=true;for(const p of pts){const q=proj(p[0],p[1],p[2]||0);if(!q)continue;if(f){ctx.moveTo(q[0],q[1]);f=false}else ctx.lineTo(q[0],q[1])}ctx.closePath()}
function pline(pts){ctx.beginPath();let f=true;for(const p of pts){const q=proj(p[0],p[1],p[2]||0);if(!q){f=true;continue}if(f){ctx.moveTo(q[0],q[1]);f=false}else ctx.lineTo(q[0],q[1])}}
function circPts(cx,cy,r,a0,a1,n=40){const o=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;o.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}return o}

function drawStadium(kits){
 const g=ctx.createLinearGradient(0,0,0,ch*.5);g.addColorStop(0,'#05070c');g.addColorStop(1,'#141c2a');ctx.fillStyle=g;ctx.fillRect(0,0,cw,ch);
 const pat=crowdTexture(kits);
 for(let i=9;i>=0;i--){const y=-40-i*15,z0=i*8,z1=z0+10;
  poly([[-500,y,z0],[W+500,y,z0],[W+500,y,z1],[-500,y,z1]]);
  const q=proj(W/2,y,z1),q0=proj(W/2,y,(z0+z1)/2);if(!q||!q0)continue;const k=q0[2];
  pat.setTransform(new DOMMatrix([k/2,0,0,cam.ca*k/2,cw/2-cam.Cx*k,q[1]]));ctx.fillStyle=pat;ctx.fill();
  ctx.fillStyle='rgba(0,0,0,'+(.04*i)+')';ctx.fill()}
 // luzes do estádio
 const top=proj(W/2,-40-10*15,90);if(top){ctx.fillStyle='#0a0d14';ctx.fillRect(0,0,cw,Math.max(0,top[1]));
  for(const lx of[-150,W/2-260,W/2+260,W+150]){const q=proj(lx,-200,140);if(!q)continue;const r=Math.max(6,q[2]*14);const gg=ctx.createRadialGradient(q[0],q[1],0,q[0],q[1],r*4);gg.addColorStop(0,'rgba(255,255,240,.9)');gg.addColorStop(.2,'rgba(255,255,220,.25)');gg.addColorStop(1,'rgba(255,255,220,0)');ctx.fillStyle=gg;ctx.fillRect(q[0]-r*4,q[1]-r*4,r*8,r*8)}}
 // placas de publicidade
 const lgA=M&&M.teams&&{de:['#d20515','BUNDESLIGA'],it:['#0a6cff','SERIE A'],nl:['#0b2c5d','EREDIVISIE']}[lgOf(M.teams[0].i)]||(M&&M.teams&&lgOf(M.teams[0].i)==='ll'?['#ff4b44','LALIGA']:M&&M.teams&&lgOf(M.teams[0].i)==='l1'?['#091c3e','LIGUE 1']:M&&M.teams&&!TEAMS[M.teams[0].i].g?['#c8102e','SELEÇÕES']:['#c8102e','PREMIER']),ads=[['#1a3d8f','SOCCERGAME'],lgA,['#111','SOCCERGAME'],['#f2b705','GOL!'],['#0b8a3e','SOCCERGAME']];
 for(let i=0;i<13;i++){const x0=-60+i*100,x1=x0+98,a=ads[i%ads.length];poly([[x0,-14,0],[x1,-14,0],[x1,-14,9],[x0,-14,9]]);ctx.fillStyle=a[0];ctx.fill();
  const q=proj(x0+49,-14,4.5);if(q){ctx.fillStyle=a[0]==='#f2b705'?'#111':'#fff';ctx.font=`800 ${Math.max(6,q[2]*6.2)}px 'Barlow Condensed',sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(a[1],q[0],q[1])}}
 ctx.textBaseline='alphabetic';
}
function drawPitch3D(){
 ctx.fillStyle='#226235';poly([[-260,-14],[W+260,-14],[W+260,H+90],[-260,H+90]]);ctx.fill();
 const n=15,sw=W/n;for(let i=0;i<n;i++){ctx.fillStyle=i%2?'#2f8a47':'#2a7f41';poly([[i*sw,0],[(i+1)*sw,0],[(i+1)*sw,H],[i*sw,H]]);ctx.fill()}
 const q=proj(cam.x,cam.ty,0);ctx.lineWidth=Math.max(1,(q?q[2]:1)*2);ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineJoin='round';
 const L=(pts)=>{pline(pts);ctx.stroke()};
 L([[0,0],[W,0],[W,H],[0,H],[0,0]]);L([[W/2,0],[W/2,H]]);L(circPts(W/2,H/2,91.5,0,Math.PI*2,48));
 for(const s of[0,1]){const x=s?W:0,d=s?-1:1;
  L([[x,H/2-BXW/2],[x+d*BXD,H/2-BXW/2],[x+d*BXD,H/2+BXW/2],[x,H/2+BXW/2]]);
  L([[x,H/2-SXW/2],[x+d*SXD,H/2-SXW/2],[x+d*SXD,H/2+SXW/2],[x,H/2+SXW/2]]);
  const px=x+d*110,a=.93;L(s?circPts(px,H/2,91.5,Math.PI-a,Math.PI+a,16):circPts(px,H/2,91.5,-a,a,16));
  for(const cy of[0,H])L(circPts(x,cy,10,s?(cy?Math.PI:Math.PI/2):(cy?-Math.PI/2:0),s?(cy?Math.PI*1.5:Math.PI):(cy?0:Math.PI/2),6))}
 ctx.fillStyle='rgba(255,255,255,.9)';for(const x of[W/2,110,W-110]){const p=proj(x,H/2,0);if(p){ctx.beginPath();ctx.ellipse(p[0],p[1],2.4*p[2],2.4*p[2]*cam.sa,0,0,7);ctx.fill()}}
}
function drawGoal3D(s,front){
 const x=s?W:0,d=s?1:-1,y0=H/2-GW/2,y1=H/2+GW/2,bx=x+d*GD;
 if(!front){
  ctx.fillStyle='rgba(255,255,255,.16)';poly([[bx,y0,0],[bx,y1,0],[bx,y1,GH*.8],[bx,y0,GH*.8]]);ctx.fill();
  poly([[x,y0,GH],[x,y1,GH],[bx,y1,GH*.8],[bx,y0,GH*.8]]);ctx.fill();
  poly([[x,y0,0],[bx,y0,0],[bx,y0,GH*.8],[x,y0,GH]]);ctx.fill();
  const q=proj(x,H/2,0);ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=Math.max(.6,(q?q[2]:1)*.5);
  for(let i=1;i<8;i++){const yy=y0+GW*i/8;pline([[x,yy,GH],[bx,yy,GH*.8],[bx,yy,0]]);ctx.stroke()}
  for(let j=1;j<4;j++){const z=GH*.8*j/4;pline([[bx,y0,z],[bx,y1,z]]);ctx.stroke()}
  ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=Math.max(1,(q?q[2]:1)*.8);pline([[x,y0,GH],[bx,y0,GH*.8],[bx,y0,0]]);ctx.stroke();pline([[x,y1,GH],[bx,y1,GH*.8],[bx,y1,0]]);ctx.stroke();
 }else{
  const q=proj(x,H/2,GH);ctx.strokeStyle='#fff';ctx.lineWidth=Math.max(2,(q?q[2]:1)*1.6);ctx.lineCap='round';
  pline([[x,y0,0],[x,y0,GH],[x,y1,GH],[x,y1,0]]);ctx.stroke();ctx.lineCap='butt'}
}
// pose da comemoração: mãos relativas ao corpo (u = escala); null = braço normal balançando
function poseHands(pose,pt,s,dir,u,sw){
 switch(pose){
  case 1:return[s*1.1*u,-15*u,s*5.8*u,-15.2*u+s*Math.sin(pt*3.2)*1.3*u];
  case 2:return[s*.9*u,-15*u,s*2.4*u,-21.4*u];
  case 3:return pt<.6?[s*.9*u,-15*u,s*1.3*u,-11.6*u]:[s*1.1*u,-15*u,s*5.2*u,-11*u];
  case 4:return[s*.8*u,-15*u,s*1.5*u,(s>0?-23:-21.4)*u];
  case 5:return s===dir?[s*.8*u,-15*u,s*1.1*u,-21.8*u+Math.sin(pt*7)*.9*u]:null;
  case 6:return[s*1*u,-15*u,s*3.9*u,-13*u+s*Math.sin(pt*7.5)*2.6*u];
  case 7:return[s*1.4*u,-15*u,s*.6*u,-13.4*u];
  case 8:return[s*1.1*u,-15.4*u,s*4.6*u,-16.6*u];
  case 9:return[s*1.2*u,-15*u,s*1*u,-19.6*u,s*3.8*u,-17.6*u];
 }return null}
function drawMan(p,kit,sx,sy,k){
 const u=k,pose=p.pose|0,pt=p.poseT||0,run=Math.min(1,hyp(p.vx,p.vy)/70);let dir=p.fx>=0?1:-1;const sw=Math.sin(p.ph)*.75*run;
 const gk=p.role===0,shirt=gk?kit.gk:kit.c1,trim=gk?'#222':kit.c2,shorts=gk?'#222':(kit.c2==='#ffffff'||kit.c2==='#f4f4f4'?'#f2f2f2':kit.c2);
 const skin=SKIN[p.skin]||SKIN[1],sock=trim==='#222'?'#eee':kit.c1,boot=BOOTS[p.bc|0]||BOOTS[0];
 let jy=0,low=0,ox=0;
 if(pose===3&&pt<.6){jy=Math.sin(pt/.6*Math.PI)*8*u;if(Math.cos(pt*24)<0)dir=-dir}
 else if(pose===5)jy=Math.max(0,Math.sin(pt*7))*2.2*u;
 else if(pose===6)ox=Math.sin(pt*7.5)*1.1*u;
 else if(pose===2)low=3.4*u;
 ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(sx,sy,4.2*u,4.2*u*cam.sa,0,0,7);ctx.fill();
 ctx.save();ctx.translate(sx+ox,sy-jy);
 if(p.slide>0)ctx.rotate(dir*1.3);else if(p.stun>0)ctx.rotate(-dir*.35);
 ctx.lineCap='round';ctx.lineJoin='round';
 const hip=-8.6*u+low;
 // pernas: coxa e canela na pele, meião por cima, chuteira
 for(const s of[1,-1]){let kx,ky,fx,fy;
  if(pose===2){kx=s*1.5*u;ky=-1*u;fx=-dir*3.6*u+s*.5*u;fy=-.5*u}
  else if(pose===3&&pt>=.6){fx=s*2.6*u;fy=-.6*u;kx=s*1.9*u;ky=-4.6*u}
  else{fx=s*sw*5*u*dir;fy=-.6*u;kx=(s*.9*u+fx)/2+dir*.25*u*run;ky=-4.7*u}
  ctx.strokeStyle=skin;ctx.lineWidth=1.7*u;ctx.beginPath();ctx.moveTo(s*.9*u,hip);ctx.lineTo(kx,ky);ctx.lineTo(fx,fy);ctx.stroke();
  ctx.strokeStyle=sock;ctx.lineWidth=1.85*u;ctx.beginPath();
  if(p.so===1){ctx.moveTo(s*.9*u+(kx-s*.9*u)*.86,hip+(ky-hip)*.86);ctx.lineTo(kx,ky)}else ctx.moveTo(kx+(fx-kx)*(p.so===2?.62:.3),ky+(fy-ky)*(p.so===2?.62:.3));
  ctx.lineTo(fx,fy-.2*u);ctx.stroke();
  if(p.so===2){ctx.strokeStyle='#f2f2f2';ctx.lineWidth=1.25*u;ctx.beginPath();ctx.moveTo(kx+(fx-kx)*.4+dir*.25*u,ky+(fy-ky)*.4);ctx.lineTo(kx+(fx-kx)*.6+dir*.25*u,ky+(fy-ky)*.6);ctx.stroke()}
  ctx.fillStyle=boot;ctx.beginPath();ctx.ellipse(fx+dir*.7*u,fy+.15*u,1.45*u,.72*u,0,0,7);ctx.fill()}
 // calção
 ctx.fillStyle=shorts;ctx.fillRect(-2.7*u,-10.4*u+low,5.4*u,3.4*u);
 // braços: manga curta mostra o antebraço; manga longa cobre tudo
 const arms=()=>{for(const s of[1,-1]){const h=poseHands(pose,pt,s,dir,u,sw);let ax,ay,bx,by,ex=null,ey=null;
  if(h){ax=h[0];ay=h[1]+low;bx=h[2];by=h[3]+low;if(h.length>4){ex=h[4];ey=h[5]+low}}else{ax=0;ay=-15*u+low;bx=-s*sw*4.5*u*dir+s*.6*u;by=-10.6*u+low}
  const mx=ex!=null?ex:ax+(bx-ax)*.5,my=ey!=null?ey:ay+(by-ay)*.5;
  ctx.strokeStyle=skin;ctx.lineWidth=1.45*u;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(mx,my);ctx.lineTo(bx,by);ctx.stroke();
  ctx.strokeStyle=shirt;ctx.lineWidth=1.65*u;ctx.beginPath();ctx.moveTo(ax,ay);
  if(p.sl||gk){ctx.lineTo(mx,my);ctx.lineTo(bx-(bx-mx)*.12,by-(by-my)*.12)}else ctx.lineTo(ax+(mx-ax)*.62,ay+(my-ay)*.62);ctx.stroke()}};
 if(pose!==7)arms();
 // tronco: camisa por dentro (curta) ou por fora (cobre o calção)
 const tb=p.tu?-10.1*u:-9.1*u,tw=p.tu?6:6.4;
 ctx.fillStyle=shirt;ctx.strokeStyle=trim;ctx.lineWidth=.7*u;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(-tw/2*u,-16*u+low,tw*u,tb-(-16*u),1.4*u);else ctx.rect(-tw/2*u,-16*u+low,tw*u,tb+16*u);ctx.fill();ctx.stroke();
 if(u>1.6){ctx.fillStyle=trim;ctx.font=`800 ${3.2*u}px 'Barlow Condensed',sans-serif`;ctx.textAlign='center';ctx.fillText(p.num,0,-11.6*u+low)}
 if(pose===7)arms();
 drawHead(dir*.3*u,-17.8*u+low,2.05*u,dir,p);
 if(pose===7&&pt>.2){const a=.88+.14*Math.sin(pt*6),r=1.5*u*a,hx=0,hy=-25*u;ctx.fillStyle='#ff3b5c';ctx.beginPath();ctx.moveTo(hx,hy+r*1.1);ctx.bezierCurveTo(hx-r*2,hy-r*.4,hx-r*.9,hy-r*1.8,hx,hy-r*.6);ctx.bezierCurveTo(hx+r*.9,hy-r*1.8,hx+r*2,hy-r*.4,hx,hy+r*1.1);ctx.fill()}
 ctx.restore();
}
// cabelos (14) e barbas (7) vistos de lado; o rosto olha para dir
function drawHead(hx,hy,r,dir,p){
 const hc=HAIR[p.hair]||HAIR[0],hs=p.hs|0,bd=p.bd|0,skin=SKIN[p.skin]||SKIN[1],fcol=p.fc!=null&&p.fc>=0?HAIR[p.fc]||hc:hc;
 ctx.fillStyle=hc;
 if(hs===3){ctx.beginPath();ctx.arc(hx-dir*r*.85,hy-r*1.05,r*.48,0,7);ctx.fill()}
 else if(hs===5){ctx.fillRect(hx-dir*r*1.05-r*.35,hy-r*.2,r*.7,r*1.9)}
 else if(hs===9){ctx.beginPath();ctx.ellipse(hx-dir*r*.38,hy+r*.35,r*.95,r*1.35,0,0,7);ctx.fill()}
 else if(hs===10){ctx.beginPath();ctx.ellipse(hx-dir*r*1.3,hy+r*.15,r*.38,r*.9,dir*.5,0,7);ctx.fill()}
 else if(hs===11){ctx.strokeStyle=hc;ctx.lineWidth=r*.34;ctx.lineCap='round';for(let i=0;i<4;i++){const x=hx-dir*r*(.2+i*.28);ctx.beginPath();ctx.moveTo(x,hy-r*.5);ctx.lineTo(x-dir*r*.25,hy+r*(1.05+i*.12));ctx.stroke()}}
 else if(hs===19){ctx.beginPath();ctx.arc(hx-dir*r*.55,hy-r*1.12,r*.42,0,7);ctx.fill()}
 else if(hs===22||hs===28){ctx.beginPath();ctx.ellipse(hx-dir*r*.38,hy+r*.3,r*.95,r*1.3,0,0,7);ctx.fill()}
 else if(hs===23){ctx.fillRect(hx-dir*r*.95-r*.32,hy-r*.1,r*.64,r*1.45)}
 else if(hs===29){ctx.strokeStyle=hc;ctx.lineWidth=r*.3;ctx.lineCap='round';for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(hx-dir*r*.1,hy-r*.85);ctx.lineTo(hx-dir*r*(.2+i*.35),hy-r*(1.95-i*.12));ctx.stroke()}}
 else if(hs===16){ctx.beginPath();ctx.ellipse(hx-dir*r*.72,hy-r*.35,r*.5,r*.62,0,0,7);ctx.fill()}
 ctx.fillStyle=skin;ctx.beginPath();ctx.arc(hx,hy,r,0,7);ctx.fill();
 // olho e sobrancelha (vistos de lado)
 if(r>=2.6){const ex=hx+dir*r*.5,ey_=hy-r*.06;ctx.fillStyle='#f4f0e8';ctx.beginPath();ctx.ellipse(ex,ey_,r*.2,r*.13,0,0,7);ctx.fill();
  ctx.fillStyle=EYES[p.ey|0]||EYES[0];ctx.beginPath();ctx.arc(ex+dir*r*.07,ey_,r*.1,0,7);ctx.fill();
  ctx.strokeStyle=fcol;ctx.lineWidth=r*.11;ctx.beginPath();ctx.moveTo(ex-dir*r*.2,ey_-r*.27);ctx.lineTo(ex+dir*r*.22,ey_-r*.3);ctx.stroke()}
 // barba
 if(bd){ctx.fillStyle=fcol;
  if(bd===1||bd===2||bd===5||bd===7||bd===8||bd===10||bd===13){ctx.globalAlpha=bd===1||bd===13?.38:bd===7?.6:.92;ctx.beginPath();ctx.arc(hx+dir*r*.18,hy+r*.28,r*.78,Math.PI*.02,Math.PI*.98);ctx.fill();
   if(bd===5||bd===10){ctx.beginPath();ctx.ellipse(hx+dir*r*.3,hy+r*1,r*.55,r*.6,0,0,7);ctx.fill()}ctx.globalAlpha=1}
  if(bd===9){ctx.strokeStyle=fcol;ctx.lineWidth=r*.2;ctx.beginPath();ctx.arc(hx+dir*r*.1,hy+r*.1,r*.9,Math.PI*.1,Math.PI*.9);ctx.stroke()}
  if(bd===3||bd===6||bd===11||bd===12){ctx.beginPath();ctx.ellipse(hx+dir*r*.5,hy+r*.82,r*.34,r*.3,0,0,7);ctx.fill()}
  if(bd===4||bd===6||bd===11||bd===13||bd===2||bd===8){ctx.fillRect(hx+dir*r*.25-(dir<0?r*.62:0),hy+r*.22,r*.62,r*.2)}}
 // topo
 ctx.fillStyle=hc;const cap=(y,rr,a0,a1)=>{ctx.beginPath();ctx.arc(hx,hy-y*r,rr*r,Math.PI*a0,Math.PI*a1);ctx.fill()};
 switch(hs){
  case 2:break;
  case 1:ctx.globalAlpha=.75;ctx.beginPath();ctx.arc(hx,hy,r*1.02,Math.PI*1.08,Math.PI*1.92);ctx.lineTo(hx,hy-r*.35);ctx.fill();ctx.globalAlpha=1;break;
  case 4:ctx.beginPath();ctx.arc(hx-dir*r*.1,hy-r*.35,r*1.32,Math.PI*.98,Math.PI*2.02);ctx.fill();break;
  case 6:cap(.12,1.06,1.02,1.98);ctx.beginPath();ctx.moveTo(hx+dir*r*.2,hy-r*1.1);ctx.lineTo(hx+dir*r*1.25,hy-r*.95);ctx.lineTo(hx+dir*r*.5,hy-r*.55);ctx.fill();break;
  case 3:cap(.15,1.08,1.02,1.98);break;
  case 7:ctx.globalAlpha=.32;cap(0,1.02,1.08,1.92);ctx.globalAlpha=1;ctx.beginPath();ctx.moveTo(hx-dir*r*.75,hy-r*.75);ctx.lineTo(hx-dir*r*.15,hy-r*1.7);ctx.lineTo(hx+dir*r*.55,hy-r*1.45);ctx.lineTo(hx+dir*r*.7,hy-r*.85);ctx.fill();break;
  case 8:case 11:cap(.1,1.02,1.05,1.95);for(let i=0;i<6;i++){const a=Math.PI*(1.08+i*.17);ctx.beginPath();ctx.arc(hx+Math.cos(a)*r*.98,hy-r*.12+Math.sin(a)*r*.98,r*(hs===8?.42:.3),0,7);ctx.fill()}break;
  case 12:ctx.globalAlpha=.35;cap(0,1.02,1.1,1.9);ctx.globalAlpha=1;cap(.32,.98,1.12,1.88);break;
  case 13:cap(.12,1.06,1.03,1.97);ctx.beginPath();ctx.moveTo(hx-dir*r*.1,hy-r*1.05);ctx.lineTo(hx+dir*r*1.1,hy-r*.55);ctx.lineTo(hx+dir*r*.85,hy-r*.18);ctx.lineTo(hx+dir*r*.1,hy-r*.45);ctx.fill();break;
  case 14:case 15:case 19:case 21:case 25:case 27:case 29:ctx.globalAlpha=.45;cap(0,1.02,1.08,1.92);ctx.globalAlpha=1;
   if(hs!==25){ctx.fillStyle=hs===27?'#efe3a8':hc;cap(.38,.9,1.12,1.88);ctx.fillStyle=hc}
   if(hs===15||hs===21)for(let i=0;i<4;i++){const a=Math.PI*(1.2+i*.2);ctx.beginPath();ctx.arc(hx+Math.cos(a)*r*.75,hy-r*.35+Math.sin(a)*r*.75,r*(hs===15?.36:.26),0,7);ctx.fill()}break;
  case 16:cap(.1,1.08,1.0,2.0);break;
  case 18:cap(.15,1.06,1.03,1.97);ctx.beginPath();ctx.moveTo(hx+dir*r*.2,hy-r*.95);ctx.lineTo(hx+dir*r*.98,hy-r*.35);ctx.lineTo(hx+dir*r*.5,hy-r*.75);ctx.fill();break;
  case 20:cap(.12,1.05,1.03,1.97);ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=r*.09;for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(hx,hy-r*.12,r*(.75+i*.1),Math.PI*1.15,Math.PI*1.85);ctx.stroke()}break;
  case 22:case 28:cap(.12,1.07,1.0,2.0);if(hs===28){ctx.strokeStyle='#f4f4f4';ctx.lineWidth=r*.22;ctx.beginPath();ctx.arc(hx,hy-r*.05,r*1.02,Math.PI*1.25,Math.PI*1.75);ctx.stroke()}break;
  case 24:cap(.15,1.06,1.03,1.97);for(let i=0;i<4;i++){const a=Math.PI*(1.15+i*.22);ctx.beginPath();ctx.moveTo(hx+Math.cos(a)*r*.8,hy-r*.15+Math.sin(a)*r*.8);ctx.lineTo(hx+Math.cos(a+.15)*r*1.38,hy-r*.15+Math.sin(a+.15)*r*1.38);ctx.lineTo(hx+Math.cos(a+.32)*r*.8,hy-r*.15+Math.sin(a+.32)*r*.8);ctx.fill()}break;
  case 26:ctx.globalAlpha=.9;ctx.beginPath();ctx.arc(hx,hy-r*.15,r*1.06,dir>0?Math.PI*1.03:Math.PI*1.35,dir>0?Math.PI*1.65:Math.PI*1.97);ctx.lineTo(hx,hy);ctx.fill();ctx.globalAlpha=1;break;
  default:cap(.15,1.06,1.03,1.97);
 }}
function drawBall3D(b){
 const s=proj(b.x,b.y,0),q=proj(b.x,b.y,b.z+1.5);if(!s||!q)return;
 ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(s[0],s[1],1.9*s[2],1.9*s[2]*cam.sa,0,0,7);ctx.fill();
 const r=Math.max(2.4,1.65*q[2]);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(q[0],q[1],r,0,7);ctx.fill();ctx.strokeStyle='#333';ctx.lineWidth=.8;ctx.stroke();
 ctx.fillStyle='#222';for(let i=0;i<3;i++){const a=b.rot+i*2.1;ctx.beginPath();ctx.arc(q[0]+Math.cos(a)*r*.5,q[1]+Math.sin(a)*r*.5,r*.28,0,7);ctx.fill()}
}
function renderTV(sc,mode,clean){
 setupCam(mode,sc.fx,sc.fy,sc.snap);
 drawStadium(sc.kits);drawPitch3D();drawGoal3D(0,false);drawGoal3D(1,false);
 const items=[];for(const p of sc.players){const q=proj(p.x,p.y,0);if(q)items.push([q[3],0,p,q])}
 const bq=proj(sc.ball.x,sc.ball.y,0);if(bq)items.push([bq[3]-.5,1,sc.ball,bq]);
 items.sort((a,b)=>b[0]-a[0]);
 const ctrl=clean?null:sc.ctrl;
 if(ctrl){const q=proj(ctrl.x,ctrl.y,0);if(q){ctx.strokeStyle='#ffd23f';ctx.lineWidth=Math.max(1.5,q[2]*1.1);ctx.beginPath();ctx.ellipse(q[0],q[1],8*q[2],8*q[2]*cam.sa,0,0,7);ctx.stroke()}}
 for(const it of items){if(it[1])drawBall3D(it[2]);else drawMan(it[2],sc.kits[it[2].team],it[3][0],it[3][1],it[3][2])}
 drawGoal3D(0,true);drawGoal3D(1,true);
 if(!clean){
  if(ctrl){const q=proj(ctrl.x,ctrl.y,22);if(q){arrow(q[0],q[1]-2);if(M.state!=='goal')label(q[0],q[1]-17,ctrl.nm||('#'+ctrl.num))}const g=proj(ctrl.x,ctrl.y,0);if(g&&sc.charge>0)powerBar(g[0],g[1]+10,sc.charge)}
 }
}
function label(x,y,txt){if(!txt)return;ctx.font="700 12px Barlow,sans-serif";ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=2.6;ctx.strokeStyle='rgba(0,0,0,.85)';ctx.strokeText(txt,x,y);ctx.fillStyle='#fff';ctx.fillText(txt,x,y)}
function arrow(x,y){ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.moveTo(x-7,y-12);ctx.lineTo(x+7,y-12);ctx.lineTo(x,y-2);ctx.fill()}
function powerBar(x,y,v){const w=46;ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(x-w/2-2,y-2,w+4,10);ctx.fillStyle=v>.85?'#ff5a3c':'#ffd23f';ctx.fillRect(x-w/2,y,w*v,6)}

/* ---------- câmera aérea (2D) ---------- */
function drawPitch2D(){
 ctx.fillStyle='#246d38';ctx.fillRect(-80,-80,W+160,H+160);
 const n=15,sw=W/n;for(let i=0;i<n;i++){ctx.fillStyle=i%2?'#2f8a47':'#2a7f41';ctx.fillRect(i*sw,0,sw+.5,H)}
 ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=2.2;ctx.beginPath();
 ctx.rect(0,0,W,H);ctx.moveTo(W/2,0);ctx.lineTo(W/2,H);ctx.moveTo(W/2+91.5,H/2);ctx.arc(W/2,H/2,91.5,0,Math.PI*2);
 for(const s of[0,1]){const x=s?W:0,d=s?-1:1;ctx.rect(Math.min(x,x+d*BXD),H/2-BXW/2,BXD,BXW);ctx.rect(Math.min(x,x+d*SXD),H/2-SXW/2,SXD,SXW);
  const px=x+d*110;ctx.moveTo(px+d*91.5*Math.cos(.93),H/2-91.5*Math.sin(.93));ctx.arc(px,H/2,91.5,s?Math.PI+.93:-.93,s?Math.PI-.93:.93,!!s)}
 ctx.stroke();ctx.fillStyle='rgba(255,255,255,.9)';for(const x of[W/2,110,W-110]){ctx.beginPath();ctx.arc(x,H/2,2.6,0,7);ctx.fill()}
}
function drawGoal2D(s){const x=s?W:0,d=s?1:-1,t=H/2-GW/2;
 ctx.fillStyle='rgba(255,255,255,.14)';ctx.fillRect(Math.min(x,x+d*GD),t,GD,GW);
 ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=.6;ctx.beginPath();
 for(let i=6;i<GD;i+=6){ctx.moveTo(x+d*i,t);ctx.lineTo(x+d*i,t+GW)}for(let j=6;j<GW;j+=6){ctx.moveTo(x,t+j);ctx.lineTo(x+d*GD,t+j)}ctx.stroke();
 ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,t);ctx.lineTo(x,t+GW);ctx.stroke()}
function drawPlayer2D(p,kit){
 const c1=p.role===0?kit.gk:kit.c1,sp=hyp(p.vx,p.vy),sw=Math.sin(p.ph)*Math.min(1,sp/60)*4.2,fx=p.fx,fy=p.fy,px=-fy,py=fx;
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(p.x+2.5,p.y+3,9,7,0,0,7);ctx.fill();
 ctx.fillStyle=BOOTS[p.bc|0]||'#1b1b1b';ctx.beginPath();ctx.arc(p.x+px*3.6+fx*sw,p.y+py*3.6+fy*sw,2.8,0,7);ctx.arc(p.x-px*3.6-fx*sw,p.y-py*3.6-fy*sw,2.8,0,7);ctx.fill();
 ctx.fillStyle=c1;ctx.strokeStyle=p.role===0?'#222':kit.c2;ctx.lineWidth=2.2;ctx.beginPath();ctx.ellipse(p.x,p.y,5.6,8,Math.atan2(fy,fx),0,7);ctx.fill();ctx.stroke();
 ctx.fillStyle=SKIN[p.skin];ctx.beginPath();ctx.arc(p.x+fx*1.2,p.y+fy*1.2,3.7,0,7);ctx.fill();
 if(p.hs!==2){ctx.fillStyle=HAIR[p.hair];ctx.beginPath();ctx.arc(p.x+fx*1.2,p.y+fy*1.2,p.hs===4?4.4:3.7,Math.atan2(fy,fx)+1.9,Math.atan2(fy,fx)+4.4);ctx.fill()}}
function toScreen2D(x,y){const z=cam.zoom,dx=(x-cam.ax)*z,dy=(y-cam.ay)*z;return portrait?[cw/2+dy,ch/2-dx]:[cw/2+dx,ch/2+dy]}
function renderAerial(sc,clean){
 const z=cam.zoom;let tx=sc.fx,ty=sc.fy;
 if(sc.snap){cam.ax=tx;cam.ay=ty}else{const q=1-Math.pow(.92,cam.kf||1);cam.ax+=(tx-cam.ax)*q;cam.ay+=(ty-cam.ay)*q}
 const hx=(portrait?ch:cw)/z/2,hy=(portrait?cw:ch)/z/2;
 cam.ax=2*hx>W+120?W/2:clamp(cam.ax,hx-60,W-hx+60);cam.ay=2*hy>H+90?H/2:clamp(cam.ay,hy-45,H-hy+45);
 ctx.fillStyle='#1f5f31';ctx.fillRect(0,0,cw,ch);
 ctx.save();ctx.translate(cw/2,ch/2);if(portrait)ctx.rotate(-Math.PI/2);ctx.scale(z,z);ctx.translate(-cam.ax,-cam.ay);
 drawPitch2D();drawGoal2D(0);drawGoal2D(1);
 const ctrl=clean?null:sc.ctrl;
 if(ctrl){ctx.strokeStyle='#ffd23f';ctx.lineWidth=2.2;ctx.beginPath();ctx.ellipse(ctrl.x,ctrl.y,13,13,0,0,7);ctx.stroke()}
 for(const p of sc.players)drawPlayer2D(p,sc.kits[p.team]);
 const b=sc.ball,ux=portrait?1:0,uy=portrait?0:-1;
 ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(b.x+1.5+b.z*.3,b.y+1.5+b.z*.3,3.8,3,0,0,7);ctx.fill();
 const bx=b.x+ux*b.z*.6,by=b.y+uy*b.z*.6,r=4+b.z*.03;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(bx,by,r,0,7);ctx.fill();ctx.strokeStyle='#333';ctx.lineWidth=.8;ctx.stroke();
 ctx.fillStyle='#222';for(let i=0;i<3;i++){const a=b.rot+i*2.1;ctx.beginPath();ctx.arc(bx+Math.cos(a)*r*.5,by+Math.sin(a)*r*.5,r*.28,0,7);ctx.fill()}
 ctx.restore();
 if(!clean){if(ctrl){const[sx,sy]=toScreen2D(ctrl.x,ctrl.y),o=14*z+8;arrow(sx,sy-o+2);if(M.state!=='goal')label(sx,sy-o-13,ctrl.nm||('#'+ctrl.num));if(sc.charge>0)powerBar(sx,sy+o,sc.charge)}}
}

/* ---------- minimapa ---------- */
function drawMini(sc,rot){
 const L=rot?[70,108]:[132,86],mw=L[0],mh=L[1],x0=12+sa.l,y0=12+sa.t+(portrait?62:0);
 ctx.fillStyle='rgba(6,22,12,.7)';ctx.fillRect(x0-3,y0-3,mw+6,mh+6);ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=1;ctx.strokeRect(x0,y0,mw,mh);
 const map=(x,y)=>rot?[x0+y/H*mw,y0+mh-x/W*mh]:[x0+x/W*mw,y0+y/H*mh];
 ctx.beginPath();if(rot){ctx.moveTo(x0,y0+mh/2);ctx.lineTo(x0+mw,y0+mh/2)}else{ctx.moveTo(x0+mw/2,y0);ctx.lineTo(x0+mw/2,y0+mh)}ctx.stroke();
 for(const p of sc.players){const[a,c]=map(p.x,p.y);ctx.fillStyle=p===sc.ctrl?'#ffd23f':sc.kits[p.team].c1;ctx.fillRect(a-2,c-2,4,4)}
 const[a,c]=map(sc.ball.x,sc.ball.y);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(a,c,2.4,0,7);ctx.fill();ctx.strokeStyle='#000';ctx.stroke();
}

/* ---------- cena ---------- */
function liveScene(){
 const b=M.ball,ctrl=!M.demo&&M.state!=='end'?M.ctrl:null;let fx=b.x,fy=b.y;
 if(b.owner)fx+=M.teams[b.owner.team].dir*40;
 if(M.pro&&!M.demo){fx=M.pro.x*.6+b.x*.4;fy=M.pro.y*.6+b.y*.4}
 if(M.state==='goal'&&M.cel&&M.cel.p&&M.stateT>.5){const c=M.cel.p;fx=c.x;fy=c.y}
 if(M.intro&&M.intro.sp){const c=M.intro.sp,k=M.intro.k||0;fx=W/2+(c.x-W/2)*k;fy=H/2+(c.y-H/2)*k}
 return{players:M.players,ball:b,kits:[M.teams[0].kit,M.teams[1].kit],ctrl,charge:M.charging?M.charge:0,fx,fy}}
function drawScene(sc,mode,clean){
 ctx.setTransform(dpr,0,0,dpr,0,0);
 if(mode==='aerial')renderAerial(sc,clean);else renderTV(sc,mode,clean);
 if(!clean&&S.mini)drawMini(sc,aerialRot(mode));
}

/* ---------- gravação ---------- */
const REC_STRIDE=22*7+8,REC_CAP=30*30;
const REC={buf:new Float32Array(REC_CAP*REC_STRIDE),n:0,meta:null};
function recReset(){REC.n=0;REC.meta={kits:[M.teams[0].kit,M.teams[1].kit],teams:[M.teams[0].i,M.teams[1].i],
 pl:M.players.map(p=>({team:p.team,role:p.role,skin:p.skin,hair:p.hair,hs:p.hs,bd:p.bd,ey:p.ey,num:p.num,nm:p.nm||'',sl:p.sl,so:p.so,tu:p.tu,bc:p.bc}))}}
function recFrame(){if(!REC.meta)return;const o=(REC.n%REC_CAP)*REC_STRIDE,B=REC.buf;let j=o;
 for(const p of M.players){B[j++]=p.x;B[j++]=p.y;B[j++]=p.fx;B[j++]=p.fy;B[j++]=p.pose?p.poseT:p.ph;B[j++]=hyp(p.vx,p.vy);B[j++]=(p.slide>0?1:0)+(p.stun>0?2:0)+(p.pose|0)*4}
 const b=M.ball;B[j++]=b.x;B[j++]=b.y;B[j++]=b.z;B[j++]=b.rot;B[j++]=M.ctrl&&!M.demo?M.players.indexOf(M.ctrl):-1;B[j++]=M.score[0];B[j++]=M.score[1];B[j++]=curMin();
 REC.n++}
function recClip(sec,skip=0){skip=clamp(skip|0,0,Math.max(0,REC.n-10));const avail=Math.min(REC.n,REC_CAP)-skip,n=Math.max(0,Math.min(avail,Math.round(sec*30))),out=new Float32Array(n*REC_STRIDE);
 for(let i=0;i<n;i++){const src=((REC.n-skip-n+i)%REC_CAP)*REC_STRIDE;out.set(REC.buf.subarray(src,src+REC_STRIDE),i*REC_STRIDE)}
 return{meta:JSON.parse(JSON.stringify(REC.meta)),n,data:out}}
function clipScene(clip,fi,proxy){
 fi=clamp(fi|0,0,clip.n-1);const B=clip.data,o=fi*REC_STRIDE;
 if(!proxy){proxy={players:clip.meta.pl.map(m=>({...m,x:0,y:0,fx:1,fy:0,ph:0,vx:0,vy:0,slide:0,stun:0})),ball:{x:0,y:0,z:0,rot:0},kits:clip.meta.kits}}
 let j=o;for(const p of proxy.players){p.x=B[j++];p.y=B[j++];p.fx=B[j++];p.fy=B[j++];p.ph=B[j++];p.vx=B[j++];p.vy=0;const f=B[j++];p.slide=f&1?1:0;p.stun=f&2?1:0;p.pose=f>>2;p.poseT=p.ph}
 const b=proxy.ball;b.x=B[j++];b.y=B[j++];b.z=B[j++];b.rot=B[j++];const ci=B[j++];proxy.ctrl=null;proxy.score=[B[j++],B[j++]];proxy.min=B[j++];proxy.ci=ci;
 proxy.fx=b.x;proxy.fy=b.y;proxy.charge=0;return proxy}

/* ---------- pênaltis ---------- */
const crowdDots=Array.from({length:260},()=>[rnd(),rnd(),(rnd()*5)|0]);
function drawPens(){
 const P=M.pens;ctx.setTransform(dpr,0,0,dpr,0,0);
 const gyB=ch*(portrait?.5:.56),gw=Math.min(cw*.8,ch*(portrait?1.2:1.02),560),gh=gw*.34,cx=cw/2;
 ctx.fillStyle='#0e2a19';ctx.fillRect(0,0,cw,ch);
 const cc=['#ffd23f','#ffffff','#e04848','#4f8ef7','#9ad17a'];
 for(const d of crowdDots){ctx.fillStyle=cc[d[2]];ctx.globalAlpha=.35;ctx.fillRect(d[0]*cw,d[1]*(gyB-gh-24),3,3)}ctx.globalAlpha=1;
 for(let i=0;i<10;i++){ctx.fillStyle=i%2?'#2f8a47':'#2a7f41';const y0=gyB-6+i*(ch-gyB)/10;ctx.fillRect(0,y0,cw,(ch-gyB)/10+1)}
 ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,gyB);ctx.lineTo(cw,gyB);ctx.moveTo(cx-gw*.95,ch);ctx.lineTo(cx-gw*.75,gyB+gh*.25);ctx.lineTo(cx+gw*.75,gyB+gh*.25);ctx.lineTo(cx+gw*.95,ch);ctx.stroke();
 const spotY=ch*.86;ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(cx,spotY+8,6,3,0,0,7);ctx.fill();
 const m=(nx,ny)=>[cx+nx*gw/2,gyB-ny*gh];
 ctx.fillStyle='rgba(255,255,255,.12)';ctx.fillRect(cx-gw/2,gyB-gh,gw,gh);
 ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=1;ctx.beginPath();for(let i=1;i<20;i++){ctx.moveTo(cx-gw/2+gw*i/20,gyB-gh);ctx.lineTo(cx-gw/2+gw*i/20,gyB)}for(let j=1;j<7;j++){ctx.moveTo(cx-gw/2,gyB-gh*j/7);ctx.lineTo(cx+gw/2,gyB-gh*j/7)}ctx.stroke();
 ctx.strokeStyle='#fff';ctx.lineWidth=Math.max(4,gw*.018);ctx.beginPath();ctx.moveTo(cx-gw/2,gyB);ctx.lineTo(cx-gw/2,gyB-gh);ctx.lineTo(cx+gw/2,gyB-gh);ctx.lineTo(cx+gw/2,gyB);ctx.stroke();
 const defT=P.turn^1,kitG=M.teams[defT].kit.gk,kitS=M.teams[P.turn].kit;
 const[kx,ky]=m(P.kx,P.ky*.75);const ang=clamp(P.kx*1.1,-1.3,1.3)*(Math.abs(P.kx)>.15?1:0),s=gh/100;
 ctx.save();ctx.translate(kx,ky);ctx.rotate(ang);
 ctx.fillStyle='#1b1b1b';ctx.fillRect(-9*s,-26*s,7*s,26*s);ctx.fillRect(2*s,-26*s,7*s,26*s);
 ctx.fillStyle=kitG;ctx.fillRect(-13*s,-62*s,26*s,38*s);
 ctx.strokeStyle=kitG;ctx.lineWidth=7*s;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-12*s,-58*s);ctx.lineTo(-30*s,-80*s);ctx.moveTo(12*s,-58*s);ctx.lineTo(30*s,-80*s);ctx.stroke();
 ctx.fillStyle='#f4f4f4';ctx.beginPath();ctx.arc(-31*s,-82*s,6*s,0,7);ctx.arc(31*s,-82*s,6*s,0,7);ctx.fill();
 ctx.fillStyle='#c68642';ctx.beginPath();ctx.arc(0,-72*s,9*s,0,7);ctx.fill();ctx.restore();ctx.lineCap='butt';
 let bx=cx,by=spotY,br=gw*.032;
 if(P.phase==='flight'||P.phase==='res'){const f=Math.min(1,P.t/P.bdur);const[tx,ty]=m(P.tx,P.ty);bx=cx+(tx-cx)*f;by=spotY+(ty-spotY)*f-Math.sin(f*Math.PI)*gh*.25;br=gw*(.032-.016*f)}
 if(P.phase==='def'||P.phase==='aim'||P.phase==='intro'){const run=P.phase==='def'?Math.min(1,P.t/1.8):0;const sx=cx-gw*.16+gw*.13*run,sy=ch*.98-(ch*.98-spotY-14)*run*.85;
  ctx.fillStyle=kitS.c1;ctx.strokeStyle=kitS.c2;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(sx,sy,gw*.035,gw*.045,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#8d5524';ctx.beginPath();ctx.arc(sx,sy-gw*.05,gw*.02,0,7);ctx.fill()}
 ctx.fillStyle='#fff';ctx.strokeStyle='#222';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(bx,by,br,0,7);ctx.fill();ctx.stroke();
 ctx.font=`800 ${Math.round(clamp(cw*.045,18,26))}px 'Barlow Condensed',sans-serif`;ctx.textAlign='center';ctx.fillStyle='#fff';
 if(P.phase==='aim'){const[ax,ay]=m(P.ax,P.ay);ctx.strokeStyle='#ffd23f';ctx.lineWidth=3;ctx.beginPath();ctx.arc(ax,ay,12,0,7);ctx.moveTo(ax-18,ay);ctx.lineTo(ax+18,ay);ctx.moveTo(ax,ay-18);ctx.lineTo(ax,ay+18);ctx.stroke();
  const bw=Math.min(220,cw*.5),yy=ch*.93;ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(cx-bw/2-3,yy-3,bw+6,16);ctx.fillStyle=P.pow>.82?'#ff5a3c':'#ffd23f';ctx.fillRect(cx-bw/2,yy,bw*P.pow,10);
  ctx.fillStyle='#fff';ctx.fillText(t('pAim'),cx,gyB+gh*.62)}
 if(P.phase==='def'){if(!P.dived){const[ax,ay]=m(P.ax,P.ay);ctx.fillStyle='rgba(255,210,63,.85)';ctx.beginPath();ctx.arc(ax,ay,10,0,7);ctx.fill()}ctx.fillStyle='#fff';ctx.fillText(t(P.dived?'pDived':'pDef'),cx,gyB+gh*.62)}
 const n=Math.max(5,P.k[0].length,P.k[1].length),dot=Math.min(16,cw/(n*2.6+8));
 for(const tm of[0,1]){const lf=cw>=700,y=lf?sa.t+26+tm*(dot+12):sa.t+78+tm*(dot+14),x0=lf?sa.l+70:cx-(n*(dot+6))/2+30;ctx.textAlign='right';ctx.fillStyle='#fff';ctx.font=`800 ${Math.round(dot+6)}px 'Barlow Condensed',sans-serif`;ctx.fillText(M.teams[tm].d.s,x0-10,y+dot*.4);
  for(let i=0;i<n;i++){const v=P.k[tm][i],xx=x0+i*(dot+6)+dot/2;ctx.beginPath();ctx.arc(xx,y,dot/2,0,7);ctx.fillStyle=v===undefined?'rgba(255,255,255,.18)':v?'#3ecf6e':'#e04848';ctx.fill()}}
 ctx.textAlign='left';
}
