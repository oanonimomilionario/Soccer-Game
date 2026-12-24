// SoccerGame — render, parte 2: câmera livre (atrás do cobrador), recorte no plano da câmera,
// uniformes com escudo e padrões (listras, faixas, xadrez), corrida com joelho e cotovelo, árbitro e cartões, fôlego
cam.fxh=0;cam.fyh=-1;cam.rx=1;cam.ry=0;
function camSp(x,y,z){const dx=x-cam.Cx,dy=y-cam.Cy,al=dx*cam.fxh+dy*cam.fyh,sd=dx*cam.rx+dy*cam.ry,rz=z-cam.Cz;return[sd,al*cam.sa+rz*cam.ca,al*cam.ca-rz*cam.sa]}
function proj(x,y,z){const c=camSp(x,y,z||0),dep=c[2];if(dep<8)return null;const k=cam.F/dep;return[cw/2+c[0]*k,cam.cy-c[1]*k,k,dep]}
const NEAR=8,scr_=c=>[cw/2+c[0]*cam.F/c[2],cam.cy-c[1]*cam.F/c[2]];
function clipNear(a,b){const t=(NEAR-a[2])/(b[2]-a[2]);return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,NEAR]}
function poly(pts){const cs=pts.map(p=>camSp(p[0],p[1],p[2]||0)),out=[];
 for(let i=0;i<cs.length;i++){const a=cs[i],b=cs[(i+1)%cs.length],ia=a[2]>=NEAR,ib=b[2]>=NEAR;if(ia)out.push(a);if(ia!==ib)out.push(clipNear(a,b))}
 ctx.beginPath();out.forEach((c,i)=>{const s=scr_(c);if(i)ctx.lineTo(s[0],s[1]);else ctx.moveTo(s[0],s[1])});ctx.closePath()}
function pline(pts){ctx.beginPath();let prev=null,pen=false;
 for(const p of pts){const c=camSp(p[0],p[1],p[2]||0);
  if(prev){const ia=prev[2]>=NEAR,ib=c[2]>=NEAR;
   if(ia&&ib){const s=scr_(c);if(!pen){const s0=scr_(prev);ctx.moveTo(s0[0],s0[1]);pen=true}ctx.lineTo(s[0],s[1])}
   else if(ia&&!ib){const m=clipNear(prev,c),s=scr_(m);if(!pen){const s0=scr_(prev);ctx.moveTo(s0[0],s0[1])}ctx.lineTo(s[0],s[1]);pen=false}
   else if(!ia&&ib){const m=clipNear(prev,c),s0=scr_(m),s=scr_(c);ctx.moveTo(s0[0],s0[1]);ctx.lineTo(s[0],s[1]);pen=true}}
  prev=c}}
const _setupCam=setupCam;
setupCam=function(mode,fx,fy,snap){cam.fxh=0;cam.fyh=-1;cam.rx=1;cam.ry=0;_setupCam(mode,fx,fy,snap)};
// câmera da cobrança: atrás da bola, olhando para o gol
function setupSetCam(){const sp=M&&(M.sp||M.spLast);if(!sp)return setupCam('tv',W/2,H/2,true);M.spLast=sp;
 const gx=sp.gx,ux=gx-sp.x,uy=H/2-sp.y,un=hyp(ux,uy)||1,fx=ux/un,fy=uy/un,back=sp.type==='pk'?88:84,hz=sp.type==='pk'?23:26;
 const tk=sp.taker,side=tk?Math.sign((tk.x-sp.x)*-fy+(tk.y-sp.y)*fx)||1:0;
 cam.fxh=fx;cam.fyh=fy;cam.rx=-fy;cam.ry=fx;cam.Cx=sp.x-fx*back+fy*side*9;cam.Cy=sp.y-fy*back-fx*side*9;cam.Cz=hz;
 // inclinação e zoom para a bola ficar embaixo (86% da altura) e o gol no terço de cima (38%)
 const dg=hyp(gx-cam.Cx,H/2-cam.Cy),ab=Math.atan2(hz,back),ag=Math.atan2(hz-GH*.4,dg),yb=.36,yg=-.12;
 let lo=-.2,hi=Math.min(ab,.6)-.01;for(let i=0;i<40;i++){const pm=(lo+hi)/2,r=Math.tan(ab-pm)/Math.tan(ag-pm);if(r<0&&r>yb/yg)hi=pm;else lo=pm}
 const pm=(lo+hi)/2;cam.ca=Math.cos(pm);cam.sa=Math.sin(pm);cam.F=Math.min(ch*yb/Math.max(.05,Math.tan(ab-pm)),cw*1.6);cam.cy=ch*.5;cam.x=gx;cam.ty=H/2;cam.init=false}
function drawStadiumSet(kits){
 const g=ctx.createLinearGradient(0,0,0,ch*.6);g.addColorStop(0,'#05070c');g.addColorStop(1,'#182234');ctx.fillStyle=g;ctx.fillRect(0,0,cw,ch);
 const hy=cam.cy-cam.F*cam.sa/cam.ca;ctx.fillStyle='#226235';ctx.fillRect(0,Math.max(0,hy),cw,ch);
 const pat=crowdTexture(kits);pat.setTransform(new DOMMatrix([.7,0,0,.7,0,0]));
 const sp=M.sp||M.spLast,gx=sp?sp.gx:W,d=gx>W/2?1:-1;
 for(let i=7;i>=0;i--){const z0=i*9,z1=z0+11,e=gx+d*(70+i*16);
  for(const q of[[[e,-420,z0],[e,H+420,z0],[e,H+420,z1],[e,-420,z1]],[[-300,-70-i*16,z0],[W+300,-70-i*16,z0],[W+300,-70-i*16,z1],[-300,-70-i*16,z1]],[[-300,H+70+i*16,z0],[W+300,H+70+i*16,z0],[W+300,H+70+i*16,z1],[-300,H+70+i*16,z1]]]){
   poly(q);ctx.fillStyle=pat;ctx.fill();ctx.fillStyle='rgba(0,0,0,'+(.05*i)+')';ctx.fill()}}
 const ads=[['#1a3d8f','SOCCERGAME'],['#c8102e',M&&!TEAMS[M.teams[0].i].g?'FIFA WORLD CUP':'SOCCERGAME'],['#0b8a3e','GOL!']];
 for(let i=0;i<9;i++){const y0=-110+i*100,a=ads[i%3],ex=gx+d*48;poly([[ex,y0,0],[ex,y0+96,0],[ex,y0+96,9],[ex,y0,9]]);ctx.fillStyle=a[0];ctx.fill();
  const q=proj(ex,y0+48,4.5);if(q){ctx.fillStyle='#fff';ctx.font=`800 ${Math.max(6,q[2]*6.2)}px 'Barlow Condensed',sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(a[1],q[0],q[1])}}
 for(const yy of[-14,H+14])for(let i=0;i<13;i++){const x0=-60+i*100,a=ads[i%3];poly([[x0,yy,0],[x0+98,yy,0],[x0+98,yy,9],[x0,yy,9]]);ctx.fillStyle=a[0];ctx.fill()}
 ctx.textBaseline='alphabetic'}

/* ---------- escudos ---------- */
const CREST={};function crestImg(logo){if(!logo)return null;let im=CREST[logo];if(!im){im=new Image();im.src=`logos/${logo}.png`;CREST[logo]=im}return im.complete&&im.naturalWidth?im:null}

/* ---------- jogador ---------- */
const REF_KIT={c1:'#151515',c2:'#ffd23f',sh:'#151515',so:'#151515',pat:'plain',gk:'#151515'};
const _poseHands=poseHands;
poseHands=function(pose,pt,s,dir,u,sw){switch(pose){
 case 10:return[s*.8*u,-15*u,s*.7*u,-22.6*u,s*1.6*u,-19.2*u];// lateral: bola acima da cabeça
 case 11:return s===dir?[s*.8*u,-15*u,dir*6.2*u,-17.5*u+Math.sin(pt*7)*1.8*u,dir*3.4*u,-16.2*u]:null;// orientando o time
 case 12:case 13:return s===dir?[s*.8*u,-15*u,s*.9*u,-23.4*u]:null;// braço erguido / cartão
 case 14:return s===dir?[s*.8*u,-15*u,dir*6.6*u,-15.6*u]:null;
 case 15:return[s*.8*u,-15*u,dir*2.6*u,-5*u];
 }return _poseHands(pose,pt,s,dir,u,sw)};
function ik(hx,hy,fx,fy,L1,L2,bend){let dx=fx-hx,dy=fy-hy,d=hyp(dx,dy);const mx=L1+L2-.01;if(d>mx){fx=hx+dx/d*mx;fy=hy+dy/d*mx;dx=fx-hx;dy=fy-hy;d=mx}
 const a=(L1*L1-L2*L2+d*d)/(2*d),h=Math.sqrt(Math.max(0,L1*L1-a*a)),px=hx+dx*a/d,py=hy+dy*a/d;return[px-dy/d*h*bend,py+dx/d*h*bend,fx,fy]}
function torsoPattern(kit,x,y,w,h,u){const c2=kit.c2;ctx.fillStyle=c2;
 switch(kit.pat){
  case'vstripes':{const n=5,sw=w/n;for(let i=1;i<n;i+=2)ctx.fillRect(x+i*sw,y,sw,h);break}
  case'hoops':{const n=5,sh=h/n;for(let i=1;i<n;i+=2)ctx.fillRect(x,y+i*sh,w,sh);break}
  case'halves':ctx.fillRect(x+w/2,y,w/2,h);break;
  case'diag':ctx.beginPath();ctx.moveTo(x+w,y);ctx.lineTo(x+w,y+h);ctx.lineTo(x,y+h);ctx.closePath();ctx.fill();break;
  case'band':ctx.fillRect(x,y+h*.24,w,h*.22);break;
  case'cband':ctx.fillRect(x+w*.36,y,w*.28,h);break;
  case'cross':ctx.fillRect(x+w*.4,y,w*.2,h);ctx.fillRect(x,y+h*.28,w,h*.18);break;
  case'sash':ctx.beginPath();ctx.moveTo(x,y+h*.05);ctx.lineTo(x+w*.32,y);ctx.lineTo(x+w,y+h*.75);ctx.lineTo(x+w,y+h);ctx.lineTo(x+w*.7,y+h);ctx.lineTo(x,y+h*.3);ctx.fill();break;
  case'checks':{const n=4,m=5,cw_=w/n,chh=h/m;for(let i=0;i<n;i++)for(let j=0;j<m;j++)if((i+j)%2)ctx.fillRect(x+i*cw_,y+j*chh,cw_+.2,chh+.2);break}
 }}
function drawMan(p,kit,sx,sy,k,dirO){
 const u=k,pose=p.pose|0,pt=p.poseT||0,spd=hyp(p.vx,p.vy),run=Math.min(1,spd/70),spr=clamp((spd-60)/32,0,1);
 let dir=dirO!=null?dirO:(p.fx>=0?1:-1);
 const ref=p.role===9,gk=p.role===0,K=ref?REF_KIT:kit;const view=p._view||'s';
 const shirt=p.bib?'#c6f432':gk?kit.gk:K.c1,trim=gk?'#222':K.c2,shorts=gk?'#222':(K.sh||(K.c2==='#ffffff'||K.c2==='#f4f4f4'?'#f2f2f2':K.c2));
 const skin=SKIN[p.skin]||SKIN[1],sock=gk?'#eeeeee':(K.so||K.c1),boot=ref?'#111':BOOTS[p.bc|0]||BOOTS[0],sleeve=!gk&&K.pat==='sleeves'?K.c2:shirt;
 let jy=0,low=0,ox=0;
 if(pose===3&&pt<.6){jy=Math.sin(pt/.6*Math.PI)*8*u;if(Math.cos(pt*24)<0)dir=-dir}
 else if(pose===5)jy=Math.max(0,Math.sin(pt*7))*2.2*u;
 else if(pose===6)ox=Math.sin(pt*7.5)*1.1*u;
 else if(pose===2)low=3.4*u;else if(pose===15)low=2.2*u;
 const lift=(p.dz||0)*u*.5;
 ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(sx,sy+lift,4.2*u,4.2*u*cam.sa,0,0,7);ctx.fill();
 ctx.save();ctx.translate(sx+ox,sy-jy);
 if(p._rot)ctx.rotate(p._rot);else if(p.slide>0)ctx.rotate(dir*1.3);else if(p.down>0){ctx.translate(0,-1.5*u);ctx.rotate(-dir*1.42)}else if(p.stun>0)ctx.rotate(-dir*.35);
 ctx.lineCap='round';ctx.lineJoin='round';
 const fbv=view!=='s'&&!p.slide&&!(p.down>0)&&!p._rot,bob=Math.abs(Math.cos(p.ph))*(fbv?1.25:.6)*u*run,hip=-8.6*u+low-bob;
 // pernas: coxa e canela com joelho dobrando para a frente; o pé sobe quando a perna volta
 for(const s of[1,-1]){let kx,ky,fx,fy,ang=0;
  const fb=view!=='s'&&!p.slide&&!(p.down>0)&&!p._rot,hx=fb?s*1.15*u:s*.35*u;
  if(pose===2){kx=s*1.5*u;ky=-1*u;fx=-dir*3.6*u+s*.5*u;fy=-.5*u;if(fb){fx=s*2.2*u;kx=s*2.5*u}}
  else if(pose===3&&pt>=.6){fx=s*2.6*u;fy=-.6*u;kx=s*1.9*u;ky=-4.6*u}
  // de frente ou de costas: as duas pernas lado a lado, retas em V; na corrida o pé sobe e desce sem cruzar
  // de frente/de costas: a perna que vem sobe com o joelho dobrado e a outra fica plantada (passada bem visível)
  else if(fb){const a=p.ph+(s>0?0:Math.PI),c=Math.cos(a),up=Math.max(0,c)*(2.1+2.6*spr)*u*run,pl=Math.max(0,-c)*.5*u*run;fx=s*(1.4+.35*run)*u+s*Math.max(0,c)*.25*u*run;fy=-.6*u-up+pl;kx=hx+(fx-hx)*.5+s*(.08+.6*Math.max(0,c)*run)*u;ky=hip+(fy-hip)*.5-up*.38}
  else{const a=p.ph+(s>0?0:Math.PI),stride=(3.9+2.4*spr)*u*run,up=Math.max(0,Math.cos(a-.5))*(1.5+2.2*spr)*u*run;
   fx=s*.95*u*(1-run)+dir*Math.sin(a)*stride;fy=-.6*u-up;ang=dir*Math.min(.65,up/(2.4*u))*(Math.sin(a)<0?1:-.45);const r=ik(s*.35*u,hip,fx,fy,4.25*u,4.25*u,-dir);kx=r[0];ky=r[1];fx=r[2];fy=r[3]}
  ctx.strokeStyle=skin;ctx.lineWidth=1.75*u;ctx.beginPath();ctx.moveTo(hx,hip);ctx.lineTo(kx,ky);ctx.lineTo(fx,fy);ctx.stroke();
  ctx.strokeStyle=sock;ctx.lineWidth=1.9*u;ctx.beginPath();
  if(p.so===1){ctx.moveTo(hx+(kx-hx)*.86,hip+(ky-hip)*.86);ctx.lineTo(kx,ky)}else ctx.moveTo(kx+(fx-kx)*(p.so===2?.55:.22),ky+(fy-ky)*(p.so===2?.55:.22));
  ctx.lineTo(fx,fy-.2*u);ctx.stroke();
  if(fb&&pose!==3)drawBootFB(fx,fy,u,boot,view,s);else drawBoot(fx,fy,dir,u,boot,ang)}
 // calção
 ctx.fillStyle=shorts;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(-2.8*u,hip-1.9*u,5.6*u,3.6*u,.8*u);else ctx.rect(-2.8*u,hip-1.9*u,5.6*u,3.6*u);ctx.fill();
 // tronco inclinado na corrida
 ctx.save();ctx.translate(0,hip);ctx.rotate(fbv?Math.sin(p.ph)*(.06+.04*spr)*run:dir*(.08*run+.14*spr));ctx.translate(0,-hip-bob*(fbv?.45:.2));
 const arms=(only)=>{for(const s of[1,-1]){const lay=view==='s'?(s===1?'b':'f'):'f';if(only&&only!==lay)continue;const h=poseHands(pose,pt,s,dir,u,0);let ax,ay,bx,by,ex,ey;
  if(h){ax=h[0];ay=h[1]+low;bx=h[2];by=h[3]+low;if(h.length>4){ex=h[4];ey=h[5]+low}else{ex=ax+(bx-ax)*.5;ey=ay+(by-ay)*.5}}
  else{const a=p.ph+(s>0?Math.PI:0),th=Math.sin(a)*(.55+.45*spr)*run,be=.25+1.25*run,L1=3.3*u,L2=3*u;const fv=view!=='s';ax=fv?s*(tw/2*u+.35*u):s*.5*u-dir*.2*u;ay=-15*u+low;
   // de frente/de costas: o braço que vai para a frente dobra e a mão sobe até o peito; o outro vai para trás, mais aberto
   if(fv){const sw=Math.sin(a)*(.75+.5*spr)*Math.max(run,.35*Math.min(1,spd/20)),fw=Math.max(0,sw),bk=Math.max(0,-sw);ex=ax+s*(.35+.45*bk+.15*fw)*u;ey=ay+L1*(.95-.35*fw-.08*bk);bx=ex+s*(.2+.35*bk-1.4*fw)*u;by=ey+L2*(.92-1.15*fw)}
   else{ex=ax+dir*Math.sin(th)*L1;ey=ay+Math.cos(th)*L1;bx=ex+dir*Math.sin(th+be)*L2;by=ey+Math.cos(th+be)*L2}}
  ctx.strokeStyle=skin;ctx.lineWidth=1.45*u;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(ex,ey);ctx.lineTo(bx,by);ctx.stroke();
  ctx.strokeStyle=ref?'#151515':sleeve;ctx.lineWidth=1.7*u;ctx.beginPath();ctx.moveTo(ax,ay);
  if(p.sl||gk){ctx.lineTo(ex,ey);ctx.lineTo(bx-(bx-ex)*.14,by-(by-ey)*.14)}else ctx.lineTo(ax+(ex-ax)*.62,ay+(ey-ay)*.62);ctx.stroke();
  if(p.gl&&!gk&&!ref){ctx.fillStyle='#15171b';ctx.beginPath();ctx.arc(bx,by,.86*u,0,7);ctx.fill()}// luvas pretas
  if(p.cap&&s===-1){ctx.strokeStyle='#ffd23f';ctx.lineWidth=2.15*u;ctx.beginPath();ctx.moveTo(ax+(ex-ax)*.3,ay+(ey-ay)*.3);ctx.lineTo(ax+(ex-ax)*.55,ay+(ey-ay)*.55);ctx.stroke()}// braçadeira de capitão
  if(pose===13&&s===dir&&p.card){ctx.fillStyle=p.card==='y'?'#ffd400':'#e0242b';ctx.fillRect(bx-1*u,by-2.6*u,2*u,2.8*u)}
  if(pose===10&&s===1){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,-24*u+low,1.7*u,0,7);ctx.fill();ctx.strokeStyle='#333';ctx.lineWidth=.3*u;ctx.stroke()}}};
 if(view==='f'&&!ref)drawHeadImg(p,0,-17.8*u+low,2.05*u,'f','b');
 const tb=p.tu?-10.1*u:-9.1*u,tw=p.tu?6:6.4,tx0=-tw/2*u,ty0=-16*u+low,th=tb-(-16*u);
 if(pose!==7)arms('b');
 ctx.fillStyle=shirt;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(tx0,ty0,tw*u,th,1.4*u);else ctx.rect(tx0,ty0,tw*u,th);ctx.fill();
 if(!gk&&!ref&&K.pat&&K.pat!=='plain'&&K.pat!=='sleeves'){ctx.save();ctx.clip();torsoPattern(K,tx0,ty0,tw*u,th,u);ctx.restore()}
 ctx.strokeStyle=trim;ctx.lineWidth=.6*u;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(tx0,ty0,tw*u,th,1.4*u);else ctx.rect(tx0,ty0,tw*u,th);ctx.stroke();
 // gola
 ctx.strokeStyle=trim;ctx.lineWidth=.55*u;ctx.beginPath();ctx.moveTo(dir*.2*u-1.2*u,ty0+.25*u);ctx.lineTo(dir*.2*u+1.2*u,ty0+.25*u);ctx.stroke();
 if(u>1.6&&!ref){ctx.fillStyle=lightC(shirt)?'#1a1a1a':'#ffffff';if(K.pat==='vstripes'||K.pat==='checks'||K.pat==='halves'){ctx.strokeStyle=lightC(shirt)?'#fff':'#111';ctx.lineWidth=.5*u}
  const ol=K.pat==='vstripes'||K.pat==='checks'||K.pat==='halves'||K.pat==='hoops';ctx.textAlign='center';ctx.textBaseline='alphabetic';
  if(view==='b'){// costas: número grande no meio e o nome pequeno em cima, dentro da largura do tronco
   ctx.font=`800 ${3.9*u}px 'Barlow Condensed',sans-serif`;if(ol)ctx.strokeText(p.num,0,-10.2*u+low);ctx.fillText(p.num,0,-10.2*u+low);
   const nm=(p.nm||'').split(' ').pop().toUpperCase();if(nm&&u>1.9){ctx.font=`700 ${1.25*u}px 'Barlow Condensed',sans-serif`;const mw=tw*u*.78;if(ol)ctx.strokeText(nm,0,-13.9*u+low,mw);ctx.fillText(nm,0,-13.9*u+low,mw)}}
  else if(view==='s'){ctx.font=`800 ${2.6*u}px 'Barlow Condensed',sans-serif`;if(ol)ctx.strokeText(p.num,-dir*1.2*u,-10.9*u+low);ctx.fillText(p.num,-dir*1.2*u,-10.9*u+low)}}
 // escudo no peito esquerdo de quem veste: aparece de frente e, de lado, só quando esse lado está virado para a câmera
 if(u>1.1&&!ref&&view!=='b'&&(view==='f'||dir>0)){const im=crestImg(kit.logo);if(im){const cs=Math.max(1.55*u,2.6);const cx=view==='f'?tw*u*.17:dir*(tw/2*u-.35*u)-cs;ctx.drawImage(im,cx,-15.2*u+low,cs,cs)}}
 if(pose===7)arms();
 if(pose!==7)arms('f');
 // de perto (closes, "fique de olho") usa o rosto do perfil também de lado
 if((view==='s'&&u<2.4)||!drawHeadImg(p,0,-17.8*u+low,2.05*u,view==='s'?'f':view,'h'))drawHead(dir*.3*u,-17.8*u+low,2.05*u,dir,p);
 if(pose>=21&&typeof celOverHead==='function')celOverHead(pose,pt,dir,u,low,skin,view);
 if(pose===7&&pt>.2){const a=.88+.14*Math.sin(pt*6),r=1.5*u*a,hx=0,hy=-25*u;ctx.fillStyle='#ff3b5c';ctx.beginPath();ctx.moveTo(hx,hy+r*1.1);ctx.bezierCurveTo(hx-r*2,hy-r*.4,hx-r*.9,hy-r*1.8,hx,hy-r*.6);ctx.bezierCurveTo(hx+r*.9,hy-r*1.8,hx+r*2,hy-r*.4,hx,hy+r*1.1);ctx.fill()}
 ctx.restore();ctx.restore()}

/* ---------- cena ---------- */
function renderTV(sc,mode,clean){
 if(mode==='set'){setupSetCam();drawStadiumSet(sc.kits)}else{setupCam(mode,sc.fx,sc.fy,sc.snap);drawStadium(sc.kits)}
 drawPitch3D();drawGoal3D(0,false);drawGoal3D(1,false);if(mode==='set'){drawGoal3D(0,true);drawGoal3D(1,true)}
 const items=[];for(const p of sc.players){const q=proj(p.x,p.y,0);if(q)items.push([q[3],0,p,q])}
 if(sc.ref){const q=proj(sc.ref.x,sc.ref.y,0);if(q)items.push([q[3],0,sc.ref,q])}
 const bq=proj(sc.ball.x,sc.ball.y,0);if(bq)items.push([bq[3]-.5,1,sc.ball,bq]);
 items.sort((a,b)=>b[0]-a[0]);
 const ctrl=clean?null:sc.ctrl;
 if(ctrl){const q=proj(ctrl.x,ctrl.y,0);if(q){ctx.strokeStyle='#ffd23f';ctx.lineWidth=Math.max(1.5,q[2]*1.1);ctx.beginPath();ctx.ellipse(q[0],q[1],8*q[2],8*q[2]*cam.sa,0,0,7);ctx.stroke()}}
 for(const it of items){if(it[1]){drawBall3D(it[2]);continue}const p=it[2],kit=p.role===9?REF_KIT:sc.kits[p.team];
  const dd=p.fx*cam.rx+p.fy*cam.ry;let dirO=dd>=0?1:-1;if(Math.abs(dd)<.2&&p._dir)dirO=p._dir;p._dir=dirO;
  // de frente, de costas ou de lado para a câmera (com folga para não ficar trocando)
  {const aw=(p.fx||0)*cam.fxh+(p.fy||0)*cam.fyh;let v=p._view||'s';if(aw>.6)v='b';else if(aw<-.6)v='f';else if(Math.abs(aw)<.4)v='s';p._view=v}
  p._rot=0;if(p.gd&&mode==='set'){const D=p.gd,f=clamp((D.t-D.del)/D.dur,0,1),s=Math.sign((D.y1-D.y0)*cam.ry+0)||0;if(Math.abs(D.y1-D.y0)>10)p._rot=s*f*1.25}
  let q=it[3];if(p.dz){const q2=proj(p.x,p.y,p.dz);if(q2)q=q2}
  drawMan(p,kit,q[0],q[1],q[2],dirO)}
 if(mode!=='set'){drawGoal3D(0,true);drawGoal3D(1,true)}
 // cartões acima de quem recebeu
 for(const p of sc.players){if(!p.card||!(p.cardT>0))continue;const q=proj(p.x,p.y,30);if(!q)continue;const w=Math.max(5,q[2]*3.2);ctx.fillStyle=p.card==='y'?'#ffd400':'#e0242b';ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=1;ctx.fillRect(q[0]-w/2,q[1]-w*1.4,w,w*1.4);ctx.strokeRect(q[0]-w/2,q[1]-w*1.4,w,w*1.4)}
 // balão de fala de quem pede a bola ou o chute
 for(const p of sc.players){if(!(p.shoutT>0)||!p.shout)continue;const q=proj(p.x,p.y,47);if(!q)continue;const fs=Math.round(clamp(q[2]*6,12,18));ctx.font=`800 ${fs}px 'Barlow Condensed',sans-serif`;const w=ctx.measureText(p.shout).width+14,h=fs+8,x=q[0]-w/2,y=q[1]-h-6;
  ctx.globalAlpha=Math.min(1,p.shoutT*2);ctx.fillStyle='#fff';ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,8);else ctx.rect(x,y,w,h);ctx.fill();ctx.beginPath();ctx.moveTo(q[0]-5,y+h);ctx.lineTo(q[0]+5,y+h);ctx.lineTo(q[0],y+h+6);ctx.fill();
  ctx.fillStyle='#0b1220';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(p.shout,q[0],y+h/2+1);ctx.globalAlpha=1;ctx.textBaseline='alphabetic'}
 if(!clean){
  if(ctrl){const q=proj(ctrl.x,ctrl.y,22);if(q){arrow(q[0],q[1]-2);if(M.state!=='goal')label(q[0],q[1]-17,ctrl.nm||('#'+ctrl.num))}const g=proj(ctrl.x,ctrl.y,0);
   if(g&&sc.charge>0)powerBar(g[0],g[1]+10,sc.charge);
   // fôlego de quem você controla
   if(g&&ctrl.en!=null&&(ctrl.en<.985||(ctrl.cond!=null&&ctrl.cond<.97))){const w=30,x=g[0]-w/2,y=g[1]+(sc.charge>0?20:9),v=ctrl.en,c=ctrl.cond!=null?ctrl.cond:1;ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(x-1.5,y-1.5,w+3,9);ctx.fillStyle=v>.55?'#3ecf6e':v>.25?'#f2b33a':'#e04848';ctx.fillRect(x,y,w*v,3);ctx.fillStyle=c>.6?'#4aa8ff':c>.35?'#f2b33a':'#e04848';ctx.fillRect(x,y+4,w*c,2)}}}
}
function liveScene(){
 const b=M.ball,ctrl=!M.demo&&M.state!=='end'?M.ctrl:null;let fx=b.x,fy=b.y;
 if(b.owner)fx+=M.teams[b.owner.team].dir*40;
 if(M.pro&&!M.demo){fx=M.pro.x*.6+b.x*.4;fy=M.pro.y*.6+b.y*.4}
 if(M.state==='goal'&&M.cel&&M.cel.p&&M.stateT>.5){const c=M.cel.p;fx=c.x;fy=c.y}
 if(M.state==='foul'&&M.foul){fx=M.foul.x;fy=M.foul.y}
 if(M.intro&&M.intro.sp){const c=M.intro.sp,k=M.intro.k||0;fx=W/2+(c.x-W/2)*k;fy=H/2+(c.y-H/2)*k}
 return{players:M.players,ball:b,kits:[M.teams[0].kit,M.teams[1].kit],ctrl:M.spCam?null:ctrl,charge:M.charging?M.charge:(M.pch!=null?Math.max(.02,M.pch):0),fx,fy,ref:M.ref}}
// trilha do dedo e dica na cobrança
const _drawScene=drawScene;
drawScene=function(sc,mode,clean){_drawScene(sc,mode,clean);if(!M||M.demo||mode!=='set')return;const sp=M.sp;if(!sp)return;
 if(sp.path&&sp.path.length>1){ctx.strokeStyle='rgba(255,210,63,.95)';ctx.lineWidth=4;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();sp.path.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.stroke()}
 if(sp.phase==='aim'&&(sp.user||sp.udef)){ctx.font=`800 ${Math.round(clamp(cw*.03,15,22))}px 'Barlow Condensed',sans-serif`;ctx.textAlign='center';ctx.fillStyle='#fff';ctx.strokeStyle='rgba(0,0,0,.7)';ctx.lineWidth=3;
  const tx=t(sp.user?'swShoot':'swSave'),y=ch-sa.b-22;ctx.strokeText(tx.toUpperCase(),cw/2,y);ctx.fillText(tx.toUpperCase(),cw/2,y);
  if(sp.dive&&sp.udef){const q=proj(sp.gx,sp.dive.ty,sp.dive.tz);if(q){ctx.strokeStyle='#ffd23f';ctx.lineWidth=3;ctx.beginPath();ctx.arc(q[0],q[1],9,0,7);ctx.stroke()}}}
 ctx.textAlign='left'};
// ponto da tela → ponto na linha do gol (para onde o dedo apontou)
function unprojGoal(sx,sy){const sd=(sx-cw/2)/cam.F,up=(cam.cy-sy)/cam.F,sp=M.sp;if(!sp)return null;const gx=sp.gx;
 // P(dep) = C + dep*(fwd*ca + right*sd + upv*up) com fwd horizontal (fxh,fyh), upv inclui a componente horizontal sa
 const ax=cam.fxh*(cam.ca+up*cam.sa)+cam.rx*sd,ay=cam.fyh*(cam.ca+up*cam.sa)+cam.ry*sd,az=-cam.sa+up*cam.ca;
 if(Math.abs(ax)<1e-4)return null;const dep=(gx-cam.Cx)/ax;if(dep<=0)return null;return[cam.Cy+ay*dep,cam.Cz+az*dep]}

// chuteira de verdade: calcanhar arredondado, cano baixo no tornozelo, bico afinando, solado com travas
// chuteira vista de frente (bico) ou de costas (calcanhar)
function drawBootFB(x,y,u,col,view,s){const dark=lightC(col)?'#3a3f47':'#050505',acc=lightC(col)?'#1d4ed8':'#f2f2f2';ctx.fillStyle=col;ctx.beginPath();
 if(ctx.roundRect)ctx.roundRect(x-.82*u,y-1.1*u,1.64*u,view==='f'?1.55*u:1.4*u,[.55*u,.55*u,.75*u,.75*u]);else ctx.rect(x-.82*u,y-1.1*u,1.64*u,1.5*u);ctx.fill();
 ctx.fillStyle=dark;ctx.fillRect(x-.82*u,y+(view==='f'?.2:.08)*u,1.64*u,.3*u);
 if(u>1.4){ctx.fillStyle=acc;if(view==='f')ctx.fillRect(x+s*.28*u-.16*u,y-.75*u,.32*u,.7*u);else ctx.fillRect(x-.5*u,y-.95*u,1*u,.22*u)}}
function drawBoot(x,y,dir,u,col,ang){ctx.save();ctx.translate(x,y+.05*u);ctx.rotate(ang||0);ctx.scale(dir,1);
 const dark=lightC(col)?'#3a3f47':'#050505',acc=lightC(col)?'#1d4ed8':'#f2f2f2';
 ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-.55*u,-1.05*u);ctx.quadraticCurveTo(-1.2*u,-.85*u,-1.05*u,-.05*u);ctx.quadraticCurveTo(-1*u,.32*u,-.6*u,.34*u);
 ctx.lineTo(1.85*u,.34*u);ctx.quadraticCurveTo(2.55*u,.3*u,2.45*u,-.12*u);ctx.quadraticCurveTo(2.25*u,-.5*u,1.35*u,-.68*u);ctx.quadraticCurveTo(.65*u,-.82*u,.35*u,-1.1*u);ctx.closePath();ctx.fill();
 // solado e travas
 ctx.fillStyle=dark;ctx.beginPath();ctx.moveTo(-.95*u,.12*u);ctx.lineTo(2.35*u,.14*u);ctx.quadraticCurveTo(2.5*u,.3*u,1.85*u,.42*u);ctx.lineTo(-.6*u,.42*u);ctx.quadraticCurveTo(-.95*u,.38*u,-.95*u,.12*u);ctx.fill();
 if(u>1.6)for(const sx of[-.55,.35,1.15,1.85]){ctx.fillRect((sx-.12)*u,.4*u,.24*u,.22*u)}
 // detalhe lateral da marca
 if(u>1.2){ctx.strokeStyle=acc;ctx.lineWidth=Math.max(.6,.26*u);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-.45*u,-.3*u);ctx.quadraticCurveTo(.6*u,.02*u,1.7*u,-.38*u);ctx.stroke()}
 ctx.restore()}
