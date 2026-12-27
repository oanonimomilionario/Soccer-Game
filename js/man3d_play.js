/* ================= JOGADORES 3D · PARTE C: ESQUELETO, MOVIMENTOS E JOGO ================= */
(function(){'use strict';
const X=M3._,B=M3.B,BIND=M3.BIND,PI=Math.PI,RAD=PI/180,{cl,mix,sm,hash}=X,g=M3.g;
const ad=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sb=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],ml=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],dt3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],ln=a=>Math.hypot(a[0],a[1],a[2]),nm=a=>{const l=ln(a)||1;return[a[0]/l,a[1]/l,a[2]/l]},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const RX=(p,a)=>{const c=Math.cos(a*RAD),s=Math.sin(a*RAD);return[p[0],p[1]*c-p[2]*s,p[2]*c+p[1]*s]},RZ=(p,a)=>{const c=Math.cos(a*RAD),s=Math.sin(a*RAD);return[p[0]*c+p[1]*s,p[1]*c-p[0]*s,p[2]]},RY=(p,a)=>{const c=Math.cos(a*RAD),s=Math.sin(a*RAD);return[p[0]*c+p[2]*s,p[1],p[2]*c-p[0]*s]};
// perpendicular de a em relação ao eixo unitário u
const perp=(a,u,fb)=>{let p=sb(a,ml(u,dt3(a,u)));if(ln(p)<1e-3){p=sb(fb||[0,0,1],ml(u,dt3(fb||[0,0,1],u)));if(ln(p)<1e-3)p=crs(u,[1,0,0])}return nm(p)};
function IK(A,T,L1,L2,pole){let d=sb(T,A),D=ln(d);const mx=L1+L2-.012;if(D>mx){d=ml(d,mx/D);D=mx}if(D<1.2){d=D<.01?[0,-1.2,0]:ml(d,1.2/D);D=1.2}T=ad(A,d);const u=ml(d,1/D),pp=perp(pole,u,[0,0,1]),a=(L1*L1-L2*L2+D*D)/(2*D),h=Math.sqrt(Math.max(0,L1*L1-a*a));return[ad(A,ad(ml(u,a),ml(pp,h))),T,pp]}

/* ---------- estado do corpo (S) ----------
   mãos (punhos) no espaço do tronco, pés (tornozelos) no espaço do quadril; ângulos em graus */
const S0={soft:0,yaw:0,sy:0,jy:0,bp:0,br:0,sp:1,sr:0,st:0,ht:0,hp:0,hy:0,gr:1,fl:0,
 hL:[-2.72,.62,.42],hR:[2.72,.62,.42],fL:[-1.18,-8.98,.12],fR:[1.18,-8.98,-.08],pL:[-.5,-.1,-1],pR:[.5,-.1,-1],kL:[-.12,0,1],kR:[.12,0,1],
 tL:0,tR:0,cL:22,cR:22,iL:22,iR:22};
const KEYS=Object.keys(S0);
const mk=o=>({...S0,...o});
function mixS(a,b,k){if(k<=0)return a;if(k>=1)return b;const o={};for(const q of KEYS){const x=a[q],y=b[q];o[q]=Array.isArray(x)?[mix(x[0],y[0],k),mix(x[1],y[1],k),mix(x[2],y[2],k)]:q==='gr'?(k<.5?x:y):mix(x,y,k)}return o}
// coreografias antigas (esqueleto RIG) → medidas do corpo novo
const cvx=x=>Math.abs(x)<=3.15?x*.65:Math.sign(x)*(2.05+(Math.abs(x)-3.15)*.913);
const cvH=p=>[cvx(p[0]),6.15+(p[1]-6.4)*.913,p[2]*.913],cvF=p=>[p[0]*.9,p[1]*1.113,p[2]*1.1];
function fromCel(S){return{...S0,yaw:S.yaw,sy:S.sy,jy:S.jy*1.05,bp:S.bp,br:S.br,sp:S.sp,sr:S.sr,st:S.st,ht:S.ht,gr:S.gr,hL:cvH(S.hL),hR:cvH(S.hR),fL:cvF(S.fL),fR:cvF(S.fR),pL:S.pL,pR:S.pR,kL:S.kL,kR:S.kR,cL:S.fgL>.5?75:30,cR:S.fgR>.5?75:30,iL:S.fgL>.5?0:30,iR:S.fgR>.5?0:30}}

/* ---------- corpo → ossos ---------- */
const PTS=['shL','shR','eL','eR','wL','wR','hpL','hpR','kL','kR','aL','aR','neck','head','pel'];
// as poses foram escritas para ombro a 6.15 e perna de 9.05; aqui elas são levadas para as medidas do modelo
const HY=B.shY-6.15,HX=B.shX/2.02,LS=M3.LS,AK=(B.ua+B.fa)/5.8;const hT=h=>{const x=h[0],s=x<0?-1:1,a=Math.abs(x);let q=[a<=2.02?x*HX:s*(B.shX+(a-2.02)*AK),B.shY+(h[1]-6.15)*AK,h[2]*AK];
 // a cabeça cresceu: a mão contorna em vez de atravessar
 const dx=q[0]/2.12,dy=(q[1]-B.headY)/2.55,dz=(q[2]-B.headZ)/2.1,d=Math.hypot(dx,dy,dz);if(d<1){const k=1/Math.max(d,.05);q=[q[0]*k,B.headY+(q[1]-B.headY)*k,B.headZ+(q[2]-B.headZ)*k]}
 // braço erguido passa ao lado do rosto
 const up=sm((q[1]-7.6)/2.2)*(1-sm((Math.abs(q[2])-1.4)/1.6));if(up>0&&Math.abs(q[0])<2.75)q[0]=mix(q[0],s*2.75,up);return q},fT=f=>[f[0]*.94,f[1]*LS,f[2]*LS];
function solve(S){const T=p=>RZ(RX(RY(p,S.st),S.sp),S.sr),P={};
 const org=T([0,0,0]);P.tX=T([1,0,0]);P.tY=T([0,1,0]);P.tZ=T([0,0,1]);
 P.shL=T([-B.shX,B.shY,0]);P.shR=T([B.shX,B.shY,0]);P.neck=T([0,B.neckY,0]);
 for(const s of['L','R']){const pole=nm(T(S['p'+s])),[e,w,pp]=IK(P['sh'+s],T(hT(S['h'+s])),B.ua,B.fa,pole);P['e'+s]=e;P['w'+s]=w;P['q'+s]=pp;P['hp'+s]=RY([s==='L'?-B.hipX:B.hipX,0,0],S.hy);
  const[k,a,kp]=IK(P['hp'+s],RY(fT(S['f'+s]),S.hy),B.th,B.sn,nm(RY(S['k'+s],S.hy)));P['k'+s]=k;P['a'+s]=a;P['r'+s]=kp;
  // pé: aponta para onde a pose pede, dentro do que o tornozelo permite
  const d=nm(sb(a,k)),F0=perp(kp,d,[0,0,1]),tp=S['t'+s],want=RY([0,Math.sin(tp*RAD),Math.cos(tp*RAD)],S.hy+(s==='L'?-7:7));let an=Math.atan2(dt3(want,d),dt3(want,F0));an=cl(an,-32*RAD,62*RAD);const z=ad(ml(F0,Math.cos(an)),ml(d,Math.sin(an)));P['z'+s]=nm(z)}
 P.pX=RY([1,0,0],S.hy);P.pY=[0,1,0];P.pZ=RY([0,0,1],S.hy);P.pel=[0,.3,0];
 // cabeça: acompanha o tronco em parte e olha para a frente
 {const hy=-S.ht,hp=S.hp-S.sp*.62,Q=p=>T(RY(RX(p,hp),hy));P.hX=Q([1,0,0]);P.hY=Q([0,1,0]);P.hZ=Q([0,0,1]);P.head=ad(P.neck,ad(ml(P.hY,B.headY-B.neckY),ml(P.hZ,B.headZ)))}
 const lowOf=()=>{if(S.soft){let q=0;const K=8;for(const s of['L','R']){const a=P['a'+s],z=P['z'+s],y=perp(sb(P['k'+s],a),z,[0,1,0]);q+=Math.exp(-K*(a[1]+z[1]*1.55-y[1]*.7+11))+Math.exp(-K*(a[1]-z[1]*.5-y[1]*B.ank+11))}return-Math.log(q)/K-11+.05}let lo=1e9;for(const s of['L','R']){const a=P['a'+s],z=P['z'+s],y=perp(sb(P['k'+s],a),z,[0,1,0]);lo=Math.min(lo,a[1]+z[1]*1.55-y[1]*.7,a[1]-z[1]*.5-y[1]*B.ank,P['k'+s][1]-.72,P['w'+s][1]-.45,P['e'+s][1]-.6,P['sh'+s][1]-1.05)}return Math.min(lo,P.head[1]-2.05,P.pel[1]-1.55)};
 let lo;if(S.gr<.5)lo=lowOf();
 if(S.bp||S.br){const C=[0,3.8,0],b=v=>RZ(RX(v,S.bp),S.br);for(const k of PTS)P[k]=ad(b(sb(P[k],C)),C);for(const k of['tX','tY','tZ','pX','pY','pZ','hX','hY','hZ','qL','qR','rL','rR','zL','zR'])P[k]=b(P[k])}
 if(S.gr>=.5)lo=lowOf();
 const dy=-lo+Math.max(0,S.jy||0)+(S.fl||0);for(const k of PTS)P[k]=[P[k][0],P[k][1]+dy,P[k][2]];P.dy=dy;return P}
// desloca o corpo todo na vertical
function lift(P,d){for(const k of PTS)P[k][1]+=d;P.dy+=d}
const BM=new Float32Array(57*4);
function setB(i,Xa,Y,Z,O){const b=BIND[i],o=i*12;for(let r=0;r<3;r++){BM[o+r*4]=Xa[r];BM[o+r*4+1]=Y[r];BM[o+r*4+2]=Z[r];BM[o+r*4+3]=O[r]-Xa[r]*b[0]-Y[r]*b[1]-Z[r]*b[2]}}
function bones(P,S,D,hs){// D: escala das mãos e da cabeça
 const org=ad(P.neck,ml(P.tY,-B.neckY));setB(0,P.pX,P.pY,P.pZ,ad(P.pel,ml(P.pY,-.3)));setB(1,P.tX,P.tY,P.tZ,org);
 const k=D.head||1;setB(2,ml(P.hX,k),ml(P.hY,k),ml(P.hZ,k),P.neck);
 [['L',3,13],['R',8,16]].forEach(([s,i,j])=>{const sh=P['sh'+s],e=P['e'+s],w=P['w'+s],q=ml(P['q'+s],-1);
  const Yu=nm(sb(sh,e)),Zu=perp(q,Yu,P.tZ),Xu=crs(Yu,Zu);setB(i,Xu,Yu,Zu,sh);
  const Yf=nm(sb(e,w)),Zf=perp(q,Yf,P.tZ),Xf=crs(Yf,Zf);setB(i+1,Xf,Yf,Zf,e);
  const hk=D.hand||1;setB(i+2,ml(Xf,hk),ml(Yf,hk),ml(Zf,hk),w);
  // dedos: dobram para a palma (lado de dentro)
  const sg=s==='L'?1:-1,kn=ad(w,ml(Yf,-.82*hk));for(const[o,a]of[[3,S['c'+s]],[4,S['i'+s]]]){const c=Math.cos(a*RAD),t=Math.sin(a*RAD)*sg,Y=ad(ml(Yf,c),ml(Xf,-t)),Xx=ad(ml(Xf,c),ml(Yf,t));setB(i+o,ml(Xx,hk),ml(Y,hk),ml(Zf,hk),kn)}
  const h=P['hp'+s],kk=P['k'+s],a=P['a'+s],r=P['r'+s];const Yt=nm(sb(h,kk)),Zt=perp(r,Yt,P.pZ);setB(j,crs(Yt,Zt),Yt,Zt,h);const Ys=nm(sb(kk,a)),Zs=perp(r,Ys,P.pZ);setB(j+1,crs(Ys,Zs),Ys,Zs,kk);
  const Zb=P['z'+s],Yb=perp(Ys,Zb,[0,1,0]);setB(j+2,crs(Yb,Zb),Yb,Zb,a)})}

/* ================= ANDAR, CORRER, CHUTAR ================= */
const cyc=(K,a,c)=>{a-=Math.floor(a);const n=K.length;let i=0;while(i<n-1&&K[i+1][0]<=a)i++;const G=j=>{const q=Math.floor(j/n),r=j-q*n;return[K[r][0]+q,K[r][c]]},p0=G(i-1),p1=G(i),p2=G(i+1),p3=G(i+2),h=p2[0]-p1[0],t=(a-p1[0])/h,m1=(p2[1]-p0[1])/(p2[0]-p0[0])*h,m2=(p3[1]-p1[1])/(p3[0]-p1[0])*h,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*p1[1]+(t3-2*t2+t)*m1+(-2*t3+3*t2)*p2[1]+(t3-t2)*m2};
const tab=(K,c)=>{const T=new Float32Array(65);for(let i=0;i<=64;i++)T[i]=cyc(K,i/64,c);return T},smp=(T,a)=>{a=(a-Math.floor(a))*64;const i=Math.floor(a);return mix(T[i],T[Math.min(64,i+1)],a-i)};
// [fase, quadril, joelho, ponta do pé]
const RK=[[0,33,15,8],[.08,21,33,0],[.17,-2,29,-10],[.27,-25,14,-48],[.38,-21,62,-78],[.5,4,106,-88],[.62,35,110,-62],[.74,54,84,-24],[.86,51,40,4],[.95,41,14,12]],
 WK=[[0,24,5,16],[.1,18,15,2],[.3,2,7,0],[.5,-15,10,-20],[.6,-12,36,-48],[.72,8,56,-34],[.85,25,26,6],[.95,27,5,17]];
const RT=[1,2,3].map(c=>tab(RK,c)),WT=[1,2,3].map(c=>tab(WK,c));
const legAt=(h,k,x)=>{h*=RAD;k*=RAD;const kn=[x,-4.55*Math.cos(h),4.55*Math.sin(h)];return{f:[x*1.06,kn[1]-4.5*Math.cos(h-k),kn[2]+4.5*Math.sin(h-k)],k:kn}};
const armAt=(s,h,e,ab)=>{// ombro (frente +), cotovelo, abertura
 h*=RAD;e*=RAD;ab*=RAD;const c=Math.cos(ab),q=[s*(2.02+Math.sin(ab)*3.02),6.15-Math.cos(h)*c*3.02,Math.sin(h)*c*3.02],d=[-s*.28*Math.max(0,Math.sin(h+e))+s*Math.sin(ab)*.5,-Math.cos(h+e),Math.sin(h+e)],l=ln(d);return{h:[q[0]+d[0]/l*2.78,q[1]+d[1]/l*2.78,q[2]+d[2]/l*2.78],p:sb(q,[s*2.02,6.15,0])}};
const strideLen=v=>v<22?mix(11,16,v/22):v<62?mix(16,27,(v-22)/40):mix(27,40,cl((v-62)/45,0,1));
function loco(a,v,o){const run=sm((v-20)/34),spr=cl((v-62)/40,0,1),amp=v<16?v/16:1,S=mk({});const amr=mix(amp,1,run)*mix(.86,1,spr);
 const L=(ph,s)=>{const h=mix(smp(WT[0],ph)*amp,smp(RT[0],ph)*amr,run),k=mix(3+smp(WT[1],ph)*amp,smp(RT[1],ph)*mix(.8,1,spr),run),t=mix(smp(WT[2],ph)*amp,smp(RT[2],ph),run);return{...legAt(h,k,s*mix(1.04,.82,run)),t}};
 const l=L(a+.5,-1),r=L(a,1);S.fL=l.f;S.kL=l.k;S.tL=l.t;S.fR=r.f;S.kR=r.k;S.tR=r.t;
 // braços: opostos às pernas
 const w=Math.cos((a-.86)*2*PI),A=(s,q)=>armAt(s,mix(4+q*20*amp,-2+q*(38+20*spr),run),mix(14+Math.max(0,q)*16,78+q*22+8*spr,run),mix(11,9+Math.max(0,-q)*9,run));
 const al=A(-1,w),ar=A(1,-w);S.hL=al.h;S.pL=al.p;S.hR=ar.h;S.pR=ar.p;S.cL=S.cR=mix(24,62,run);S.iL=S.iR=mix(20,56,run);
 S.st=-w*mix(5*amp,11+5*spr,run);S.hy=w*mix(4*amp,8,run);S.sp=mix(2,8+9*spr,run);S.sr=Math.sin(a*2*PI)*mix(1.5*amp,2.2,run);S.ht=S.st*.9;S.hp=-2*run;
 S.soft=1;const fz=x=>{x-=Math.floor(x);return x>.28&&x<.5?Math.sin(PI*(x-.28)/.22):0};S.fl=run*(.35+.4*spr)*(fz(a)+fz(a+.5));if(o&&o.back)S.sp=-3;return S}
function idle(t,sd,o){const b=Math.sin(t*1.7+sd),q=Math.sin(t*.55+sd*1.7),S=mk({});S.fL=[-1.28,-8.9,.35*Math.sin(sd)+.12];S.fR=[1.28,-8.9,-.35*Math.sin(sd)];S.kL=[-.2,0,1];S.kR=[.2,0,1];
 S.sr=q*1.6;S.sp=1.5+b*.8;S.st=q*4;S.ht=Math.sin(t*.43+sd*2.3)*13;S.hp=1.5*b;S.hL=[-2.78-.06*b,.72+.06*b,.5];S.hR=[2.78+.06*b,.72+.06*b,.5];
 if(o==='gk'){S.fL=[-1.95,-8.05,.3];S.fR=[1.95,-8.05,.1];S.kL=[-.35,0,1];S.kR=[.35,0,1];S.sp=19+b*2;S.hL=[-4.5,3.5+.25*b,2.5];S.hR=[4.5,3.5-.25*b,2.5];S.pL=[-1,-.5,-.4];S.pR=[1,-.5,-.4];S.cL=S.cR=8;S.iL=S.iR=8;S.hp=-6;S.ht=0;S.st=0}
 else if(o==='wait'){S.sp=9+b*1.5;S.fL=[-1.55,-8.6,.4];S.fR=[1.55,-8.6,-.2];S.hL=[-2.9,1.3,1.5];S.hR=[2.9,1.3,1.5];S.hp=-4}
 else if(o==='hips'){S.hL=[-2.05,1.15,.55];S.hR=[2.05,1.15,.55];S.pL=[-1,.05,-.45];S.pR=[1,.05,-.45];S.cL=S.cR=40}return S}
const jog=(S,o)=>Object.assign(S,o);
const N=Math.sin,A_=Math.abs;
const KN={fL:[-1.15,-4.55,-4.5],fR:[1.15,-4.55,-4.5],kL:[-.18,-.25,1],kR:[.18,-.25,1],tL:-80,tR:-80};
const FIST={cL:85,cR:85,iL:85,iR:85};
/* ---------- poses do jogo (número da pose → corpo) ---------- */
const PO={
 1:(t,A)=>{const w=N(t*3.2),b=A.v>14?loco(A.cy,Math.max(A.v,60)):idle(t,1);return jog(b,{hL:[-7.4,6.1+w*1.3,-.5],hR:[7.4,6.1-w*1.3,-.5],pL:[0,-1,-.4],pR:[0,-1,-.4],sr:-w*11,sp:12,hp:-6,cL:6,cR:6,iL:6,iR:6})},
 2:t=>mk({...KN,sp:-16-3*N(t*2),hL:[-5.2,8.9+.3*N(t*5),1.2],hR:[5.2,8.9-.3*N(t*5),1.2],pL:[-1,-.6,0],pR:[1,-.6,0],hp:-10,...FIST}),
 3:t=>{if(t<.62){const f=t/.62,u=sm(f*1.4);return mk({gr:0,jy:N(f*PI)*6.2,sy:mix(-300,0,sm(f)),hL:[mix(-3.4,-3.7,u),mix(11,2.2,sm((f-.45)*2.4)),mix(.6,-1.2,f)],hR:[mix(3.4,3.7,u),mix(11,2.2,sm((f-.45)*2.4)),mix(.6,-1.2,f)],pL:[-1,-.4,-.2],pR:[1,-.4,-.2],fL:[-1.5,-8.1,-1.4*N(f*PI)],fR:[1.5,-8.1,-1.4*N(f*PI)],tL:-35,tR:-35,sp:-6})}
  const f=Math.min(1,(t-.62)/.16),b=N(t*2.2);return mk({fL:[-3.0,-mix(7.4,8.35,f),.3],fR:[3.0,-mix(7.4,8.35,f),.3],kL:[-.45,0,1],kR:[.45,0,1],sp:mix(14,-9,f)+b,hL:[-4.15,1.25,-2.2],hR:[4.15,1.25,-2.2],pL:[-.6,.2,-.6],pR:[.6,.2,-.6],hp:-6,cL:8,cR:8,iL:8,iR:8})},
 4:t=>mk({hL:[-1.75,11.5+.12*N(t*3),.4],hR:[1.75,11.5+.12*N(t*3+1),.4],pL:[-1,0,.2],pR:[1,0,.2],cL:85,cR:85,iL:0,iR:0,hp:-30,sp:-5,fL:[-1.4,-8.9,0],fR:[1.4,-8.9,0]}),
 5:t=>{const h=Math.max(0,N(t*7));return mk({gr:0,jy:h*2.4,hR:[2.9,7.4+1.9*N(t*7),2.4],pR:[1,-.8,-.3],hL:[-3.1,2.2,1.6],...FIST,fL:[-1.3,-8.7+h*.8,-.8*h],fR:[1.3,-8.4+h*1.8,1.6*h],tL:-30*h,tR:-20*h,sp:4,hp:-6})},
 6:t=>{const s=N(t*7.5),c=N(t*7.5+1.2);return mk({st:18*s,sr:-9*s,hL:[-3.5,3.4+1.7*c,2.4],hR:[3.5,3.4-1.7*c,2.4],pL:[-1,-.6,-.4],pR:[1,-.6,-.4],fL:[-1.7,-8.5+Math.max(0,s)*.7,.5*s],fR:[1.7,-8.5+Math.max(0,-s)*.7,-.5*s],kL:[-.35,0,1],kR:[.35,0,1],...FIST,ht:-8*s})},
 7:t=>mk({hL:[-.62,4.9+.1*N(t*6),3.0],hR:[.62,4.9+.1*N(t*6),3.0],pL:[-1,-.35,0],pR:[1,-.35,0],cL:58,cR:58,iL:58,iR:58,hp:-3,sr:2*N(t*2)}),
 8:t=>{const h=A_(N(t*6));return mk({gr:0,jy:h*1.5,hL:[-4.2,9.7+.5*h,.9],hR:[4.2,9.7+.5*h,.9],pL:[-1,-.4,0],pR:[1,-.4,0],...FIST,fL:[-1.3,-8.7+.5*h,-.5*h],fR:[1.3,-8.7+.9*h,.5*h],hp:-10})},
 9:t=>mk({hL:[-1.35,9.8,-.1],hR:[1.35,9.8,-.1],pL:[-1,-.1,.25],pR:[1,-.1,.25],cL:18,cR:18,iL:18,iR:18,hp:16,sp:7+2*N(t*2),ht:8*N(t*1.6)}),
 10:t=>mk({hL:[-.95,10.4,-.9+.5*N(t*3)],hR:[.95,10.4,-.9+.5*N(t*3)],pL:[-1,.1,.4],pR:[1,.1,.4],sp:-9+5*N(t*3),fL:[-1.2,-8.8,1.0],fR:[1.2,-8.8,-1.0],tR:-25,cL:30,cR:30,iL:30,iR:30}),
 11:t=>mk({hR:[4.6,7.1+1.3*N(t*7),3.4],pR:[.6,-.8,-.2],cR:78,iR:0,hL:[-2.8,1.3,1.0],hp:-4,st:-10}),
 12:t=>mk({hR:[2.1,11.6,.5],pR:[1,0,.2],cR:6,iR:6}),13:t=>mk({hR:[2.3,11.2,1.8],pR:[1,0,-.2],cR:45,iR:35,hp:-3}),
 14:t=>mk({hR:[7.4,6.9,1.1],pR:[0,-1,-.4],cR:8,iR:8,ht:-28}),
 15:t=>mk({sp:62,hL:[-.8,1.4,3.9],hR:[.8,1.4,3.9],pL:[-1,0,-.4],pR:[1,0,-.4],fL:[-1.4,-7.2,.6],fR:[1.4,-7.2,-.5],kL:[-.3,0,1],kR:[.3,0,1],hp:12}),
 21:t=>{const k=Math.floor(t*3.2)%4,u=s=>(k%2===0)===(s>0),h=s=>u(s)?[s*4.9,8.95,.9]:[s*4.9,3.5,.9];return mk({hL:h(-1),hR:h(1),pL:[-1,0,-.1],pR:[1,0,-.1],st:k<2?9:-9,sr:k%2?5:-5,ht:k<2?-22:22,cL:5,cR:5,iL:5,iR:5,fL:[-1.5,-8.7,k%2?.5:-.3],fR:[1.5,-8.7,k%2?-.3:.5]})},
 22:t=>mk({hR:[.62,6.55,2.75],pR:[1,-.75,.1],cR:88,iR:-4,hL:[-2.15,1.1,.5],pL:[-1,0,-.5],cL:40,hp:-2,ht:6*N(t*1.2)}),
 23:t=>{const T=t%2.6,f=cl((T-.22)/.78,0,1),e=f<.5?2*f*f:1-2*(1-f)*(1-f),k=N(f*PI);if(T<.22)return mk({sp:26,fL:[-1.2,-6.9,.6],fR:[1.2,-6.9,.6],hL:[-3,2,-2.6],hR:[3,2,-2.6]});if(f>=1){const u=sm((T-1)/.25);return mixS(mk({sp:22,fL:[-1.4,-6.9,.7],fR:[1.4,-6.9,.7],hL:[-4,6,2],hR:[4,6,2]}),mk({hL:[-4.6,10,.6],hR:[4.6,10,.6],pL:[-1,-.4,0],pR:[1,-.4,0],sp:-5,hp:-8}),u)}
  return mk({gr:0,jy:k*9.5,bp:-360*e,sp:16*k,fL:[-1,-9+5.2*k,3.4*k],fR:[1,-9+5.2*k,3.4*k],hL:[-2.6,mix(11,3,k),2.6*k],hR:[2.6,mix(11,3,k),2.6*k],tL:-30,tR:-30,hp:-10})},
 24:t=>mk({hR:[1.55,9.55,1.75],pR:[1,-.15,-.1],cR:0,iR:0,hp:-4,sp:-3,fL:[-.7,-9,0],fR:[.7,-9,0]}),
 25:t=>mk({hR:[-.75,5.2,1.95],pR:[1,-.45,.1],cR:62,iR:62,hL:[-3.0,10.4+.5*N(t*6),1],pL:[-1,-.3,0],cL:80,iL:0,hp:20,ht:16}),
 30:t=>mk({hL:[-.95,2.6,2.7],hR:[.95,2.6,2.7],pL:[-1,-.3,-.4],pR:[1,-.3,-.4],cL:12,cR:12,iL:12,iR:12}),
 31:t=>mk({hR:[.7,3.7+.25*N(t*16),4.3],pR:[.7,-.7,-.2],cR:20,iR:14,sp:5,st:-10}),33:t=>mk({hR:[1.6,9.4,3.0],pR:[1,-.5,0],cR:4,iR:4,st:-8}),
 34:t=>mk({hL:[-1.3,5.4,4.5+.5*N(t*9)],hR:[1.3,5.4,4.5-.5*N(t*9)],pL:[-1,-.5,-.2],pR:[1,-.5,-.2],cL:0,cR:0,iL:0,iR:0,sp:12,fL:[-1.2,-8.3,1.4],fR:[1.2,-8.3,-1.5],tR:-25}),
 35:t=>mk({hL:[-1.5,5.0,3.5],hR:[1.4,6.4,3.5],pL:[-1,-.4,.3],pR:[1,.2,.3],sp:9,cL:30,cR:30,ht:14}),
 36:t=>mk({hL:[-1.7,11.0,1.3],hR:[1.7,11.0,1.3],pL:[-1,0,.2],pR:[1,0,.2],cL:60,cR:60,iL:60,iR:60,hp:-4}),37:t=>mk({hL:[-1.2,3.4,4.0],hR:[1.4,4.4,4.0],pL:[-1,-.4,-.2],pR:[1,-.4,-.2],sp:10}),
 38:t=>jog(loco(t*1.6,55),{hL:[-6.2,9.0+N(t*10),.6],hR:[6.2,9.0+N(t*10+1),.6],pL:[-.4,-1,0],pR:[.4,-1,0],cL:5,cR:5,iL:5,iR:5}),39:t=>idle(t,2,'hips'),
 40:t=>mk({hR:[2.4,6.6+1.5*N(t*8),4.6],pR:[1,-.7,-.2],cR:10,iR:5,sp:8,hL:[-2.7,1.6,1.2],hp:-8}),41:t=>mk({hL:[-2.1,3.2+.8*N(t*5),3.9],hR:[2.1,3.2+.8*N(t*5),3.9],pL:[-1,-.4,-.5],pR:[1,-.4,-.5],cL:-6,cR:-6,iL:-6,iR:-6,sp:5}),
 42:t=>mk({hR:[2.6,2.8+2*A_(N(t*7)),4.1],pR:[1,-.4,-.5],cR:0,iR:0,hL:[-2.7,1,.6],sp:4}),43:t=>{const c=A_(N(t*11));return mk({hL:[-(.25+.75*c),4.7,3.6],hR:[.25+.75*c,4.9,3.6],pL:[-1,-.5,-.2],pR:[1,-.5,-.2],cL:4,cR:4,iL:4,iR:4,hp:-3})},
 44:t=>mk({hR:[1.75,6.9,2.9],pR:[1,-.7,.1],hL:[-.9,6.6,3.3],pL:[-1,-.7,.1],cL:50,cR:50,ht:-6})};
function pushed(t,k){return mk({sp:22*k,sr:12*k,hL:[-5,5.6,2.2],hR:[5,4.2,1.6],pL:[-.4,-1,-.4],pR:[.4,-1,-.4],fL:[-1.5,-7.9,1.9],fR:[1.4,-8.1,-1.8],tR:-40,hp:-6})}
const slideS=(f)=>mk({sp:-34,sr:10,fR:[.7,-2.6,8.4],fL:[-1.0,-2.6,3.0],kL:[-1,.55,.6],kR:[.1,.6,1],tR:30,tL:-20,hL:[-4.3,2.0,-3.2],hR:[5.0,6.9,1.2],pL:[-1,.3,-.4],pR:[.3,-1,-.3],hp:14,st:-8});
const downS=(t)=>mk({bp:-84,sp:16+4*N(t*5),fL:[-1.1,-7.9,1.0],fR:[1.0,-4.4,5.6+.4*N(t*6)],kR:[.2,.4,1],hL:[-1.0,.6,5.4],hR:[2.1,.4,5.4],pL:[-1,0,-.2],pR:[1,0,-.2],ht:20*N(t*3),hp:12});
const diveS=(f,s,z,q)=>{const k=sm(f),h=cl((z||8)/22,0,1),up=mix(1.5,9,h)*N(Math.min(1,f*.62)*PI),dn=q>0?1-sm(q/.26):1;return mk({gr:1,br:s*mix(14,mix(86,mix(68,86,1-dn),h),k),jy:up*dn,sp:4,hL:[mix(-3,s<0?-3.0:-.9,k),mix(3,11.2,k),mix(3,.9,k)],hR:[mix(3,s>0?3.0:.9,k),mix(3,11.2,k),mix(3,.9,k)],pL:[-1,.2,.2],pR:[1,.2,.2],fL:[-1.3,-8.6+(s<0?1.6:0)*k,s<0?2.0*k:-1.4*k],fR:[1.3,-8.6+(s>0?1.6:0)*k,s>0?2.0*k:-1.4*k],tL:-45*k,tR:-45*k,cL:4,cR:4,iL:4,iR:4,ht:0,hp:-8})};
// chute e passe: a perna de batida arma, acerta e acompanha
function kickMix(S,t,pw,left){const d=.46,e=t<.05?1:sm((d-t)/.2);if(e<=0)return S;const hp=cyc([[0,18*pw,34],[.12,58*pw,6],[.24,78*pw,12],[.42,52*pw,40],[.7,20,34],[.95,8,30]],Math.min(.94,t/d*.94),1),kn=cyc([[0,18,34],[.12,58,6],[.24,78,12],[.42,52,40],[.7,20,34],[.95,8,30]],Math.min(.94,t/d*.94),2);
 const s=left?-1:1,l=legAt(hp,kn,s*.75),o=legAt(-10,20,-s*1.02),K={...S};const a=left?'L':'R',b=left?'R':'L';K['f'+a]=[l.f[0]-s*.35*pw,l.f[1],l.f[2]];K['k'+a]=l.k;K['t'+a]=-38;K['f'+b]=o.f;K['k'+b]=o.k;K['t'+b]=0;K.sp=-10*pw;K.sr=-s*9*pw;K.st=s*16*pw;K.hy=-s*14*pw;K.fl=0;K.hp=12;
 K['h'+a]=[s*3.6,3.4,-2.6];K['p'+a]=[s*.5,0,-1];K['h'+b]=[-s*(3.4+1.6*pw),6.1,2.4];K['p'+b]=[-s*.4,-1,-.2];return mixS(S,K,e)}
function headMix(S,t){const e=sm((.42-t)/.2);const K=mk({gr:0,jy:3.4*sm((.42-t)/.3),sp:mix(-14,24,sm(t/.12)),hp:mix(-14,18,sm(t/.12)),hL:[-4.4,5.6,1.6],hR:[4.4,5.6,1.6],pL:[-.4,-1,-.4],pR:[.4,-1,-.4],fL:[-1.1,-7.9,-2],fR:[1.1,-8.3,-1.1],tL:-45,tR:-45});return mixS(S,K,e)}

/* ================= QUEM É QUEM: aparência e uniforme do boneco ================= */
const lookM=p=>{if(p._l3&&p._l3.hs===(p.hs|0)&&p._l3.sk===(p.skin|0)&&p._l3.bd===(p.bd|0)&&p._l3.hc===(p.hair|0))return p._l3;return p._l3={sk:p.skin|0,hc:p.hair|0,hs:p.hs|0,bd:p.bd|0,ey:p.ey|0,fc:p.fc==null?-1:p.fc,fn:p.pid==='me'?'__me':p.nm||'',gls:p.glasses?1:0}};
const SHN={'Vinícius Júnior':'VINI JR.','Kevin De Bruyne':'DE BRUYNE','Virgil van Dijk':'VIRGIL','Frenkie de Jong':'F. DE JONG','Trent Alexander-Arnold':'TRENT','Bernardo Silva':'BERNARDO','Bruno Fernandes':'B. FERNANDES','Son Heung-min':'SON','Alexis Mac Allister':'MAC ALLISTER','Marc-André ter Stegen':'TER STEGEN','Neymar':'NEYMAR JR','Gianluigi Donnarumma':'DONNARUMMA'};
const surn=n=>SHN[n]||String(n||'').replace(/ (Júnior|Junior|Jr\.?|Filho|Neto)$/i,(m)=>m).split(' ').pop().toUpperCase();
// kit do jogo → materiais
function dress(p,kit,o){o=o||{};const ref=p.role===9,gk=p.role===0||o.gk,K=ref?REF_KIT:kit||{c1:'#888888',c2:'#ffffff'},d={};
 if(p.suit){d.k={suit:1,c1:K.c1,c2:K.c2,sh:K.c1,logo:K.logo,shirt:K.shirt};d.sleeve=K.c1;d.trim=K.c1;d.sock=K.c1;d.b=['#0d0d0f','#0d0d0f','#050505'];d.suit=1;d.long=1;d.armc=K.c1}
 else{const c1=p.bib?'#c6f432':gk?(K.gk||K.c1):K.c1,c2=gk?M3.mixH(c1,M3.lum(c1)>.4?'#000000':'#ffffff',.72):K.c2;let sh=gk?M3.mixH(c1,'#000000',.62):(K.shc||K.sh||(K.c2==='#ffffff'||K.c2==='#f4f4f4'?'#f2f2f2':K.c2));
  const pat=gk||p.bib?'plain':(K.pat||(K.s&&typeof KITS!=='undefined'&&KITS[K.s]&&KITS[K.s].p)||K.kit||'plain');
  d.k={c1,c2,sh,pat:typeof pat==='string'?pat:'plain',logo:ref||p.bib?null:K.logo,num:ref||p.bib?'':p.num,nm:o.nm!=null?o.nm:surn(p.nm),ref:ref?1:0,nat:o.nat?1:0};
  d.sleeve=!gk&&pat==='sleeves'?c2:c1;d.trim=pat==='sleeves'?c1:c2;d.sock=gk?c1:(K.so||K.c1);
  const D=typeof BOOT_D!=='undefined'&&BOOT_D[p.bc|0];const bm=ref?'#141414':(BOOTS[p.bc|0]||BOOTS[0]);d.b=D&&!ref?[D.c1,D.c2,D.c3]:[bm,M3.lum(bm)>.5?'#1d4ed8':'#f2f2f2',M3.lum(bm)>.5?'#3a3f47':'#0a0a0a'];d.bp=D&&!ref?((D.pats||[]).includes('fade')?2:(D.pats||[]).some(x=>x==='toe'||x==='split')?1:0):0;
  d.long=p.sl||gk;d.armc=c1}
 d.glove=gk&&!ref?(M3.lum(d.k.c1)>.6?'#1c2230':'#f3f5f7'):(p.gl|0)>0&&!ref&&!p.suit?(typeof GLOVES!=='undefined'&&GLOVES[p.gl|0]||'#15171b'):null;d.gk=gk&&!ref;d.cap=p.cap?1:0;d.so=p.so|0;d.grip=!ref&&!p.suit&&(hash((p.nm||'')+p.num)%5)<3?1:0;return d}
const kitKey=k=>k._k||(k._k=[k.c1,k.c2,k.sh,k.pat,k.logo,k.num,k.nm,k.ref,k.nat,k.suit,k.shirt].join('|'));
// roupa guardada: só monta de novo quando algo do jogador muda
function dressP(p,kit,nat){const c=p._d3;if(c&&c.kit===kit&&c.nat===nat&&c.num===p.num&&c.cap===p.cap&&c.bib===p.bib&&c.bc===p.bc&&c.gl===p.gl&&c.sl===p.sl&&c.so===p.so&&c.role===p.role&&c.suit===p.suit)return c.d;const d=dress(p,kit,{nat});p._d3={kit,nat,num:p.num,cap:p.cap,bib:p.bib,bc:p.bc,gl:p.gl,sl:p.sl,so:p.so,role:p.role,suit:p.suit,d};return d}

/* ================= DESENHAR UM BONECO NUM PEDAÇO DO ÁLBUM ================= */
let LIVE=false;const NEED=new Map(),TODO=new Map();// NEED: ainda não existe nenhuma versão; TODO: versão melhor, sem pressa
function later(key,fn,need){const Q=need?NEED:TODO;if(!Q.has(key)&&Q.size<260)Q.set(key,fn)}
let BC=0,FD=16;const run1=Q=>{const[k,fn]=Q.entries().next().value;Q.delete(k);try{fn()}catch(e){}};
function build(){if(NEED.size){const t0=performance.now(),ms=M.state==='play'?4:9;let n=0;while(NEED.size&&n++<40&&performance.now()-t0<ms)run1(NEED)}else if(TODO.size&&++BC%3===0&&FD<30)run1(TODO)}
// cor lisa enquanto a textura de verdade não fica pronta (alguns quadros, só se a partida abrir antes da hora)
const FLAT=new Map();M3.onLost.push(()=>{FLAT.clear();NEED.clear();TODO.clear()});function flat(h){let t=FLAT.get(h);if(t)return t;const c=document.createElement('canvas');c.width=c.height=4;const x=c.getContext('2d');x.fillStyle=h;x.fillRect(0,0,4,4);t=X.tex(c);FLAT.set(h,t);return t}
const KS=[192,256,512];
function kitMake(k,S,key){let t;k.key=key;k.wait=false;try{t=X.tex(M3.paintKit(k,S))}catch(e){t=X.tex(M3.paintKit({...k,logo:null},S));k.wait=false}t.wait=k.wait;t.at=performance.now();X.KTEX.set(key,t);return t}
function kitTex(k,S){const kk=kitKey(k),key=kk+'|'+S;let t=X.KTEX.get(key);if(t&&!(t.wait&&performance.now()-t.at>900))return t;
 const re=()=>{const o=X.KTEX.get(key);const n=kitMake(k,S,key);if(o&&o!==n)X.freeT(o);return n};
 if(LIVE){if(t){t.at=performance.now();later('k'+key,re);return t}for(const s2 of KS){const q=s2!==S&&X.KTEX.get(kk+'|'+s2);if(q){later('k'+key,re);return q}}later('k'+key,re,1);return flat(k.c1)}return re()}
const HS_=[256,512,1024];
const headKey=(b,F)=>b._hk||(b._hk=[M3.sigOf(b),b.fc,b.gls|0,F.k].join('|'));
function headTex(b,F,S){const kk=headKey(b,F),key=kk+'|'+S;const t=X.HTEX.get(key);if(t)return t;const mk_=()=>X.HTEX.get(key)||X.HTEX.set(key,X.tex(M3.paintHead(b,F,S)));
 if(LIVE)for(const s2 of HS_){const q=s2!==S&&X.HTEX.get(kk+'|'+s2);if(q){later('h'+key,mk_);return q}}if(LIVE){later('h'+key,mk_,1);return flat(M3.SK3[b.sk|0]||M3.SK3[1])}return mk_()}
const NIL={n:0};
function meshOf(C,k,lod,make){const key=k+'|'+lod;const m=C.get(key);if(m!==undefined)return m;const mk_=()=>{const q=C.get(key);if(q!==undefined)return q;const n=X.upload(make(lod))||NIL;C.set(key,n);return n};
 if(LIVE){const q=C.get(k+'|'+(1-lod));if(q!==undefined){later('m'+key,mk_);return q}if(C!==X.HEADS){later('m'+key,mk_,1);return NIL}}return mk_()}
const headMesh=(F,lod)=>meshOf(X.HEADS,F.k,lod,l=>M3.head(F,l)),hairMesh=(hs,lod)=>meshOf(X.HAIRS,hs|0,lod,l=>M3.hair(hs,l)),beardMesh=(bd,F,lod)=>meshOf(X.BEARDS,(bd|0)+'|'+F.k,lod,l=>M3.beard(bd,F,l));
const CA=new Float32Array(48),FA=new Float32Array(16),AM=new Float32Array(9);
const LIN=new Map();const setC=(i,h)=>{let c=LIN.get(h);if(!c){c=M3.linH(h);if(LIN.size>600)LIN.clear();LIN.set(h,c)}CA[i*3]=c[0];CA[i*3+1]=c[1];CA[i*3+2]=c[2]};
// R: {P,S,look,d,yaw,pit,u(px por unidade),hs,ws,x0,y0,w,h,shadow,env}  — (x0,y0) = canto do pedaço, (ox,oy) = pés dentro dele
function drawOne(R,gx,gy){const gl=X.gl,U=X.u,d=R.d,b=R.look,H=20*R.u,lod=H<(LIVE?300:230)?1:0,F=b._F||(b._F=M3.facePar(b));
 gl.viewport(gx,glc_h()-gy-R.h,R.w,R.h);
 bones(R.P,R.S,{hand:d.gk?1.2:1.04,head:R.big||1});gl.uniform4fv(U.uB,BM);
 gl.uniform4f(U.uT,2*R.u/R.w,2*R.u/R.h,2*R.ox/R.w-1,1-2*R.oy/R.h);gl.uniform4f(U.uV,Math.sin(R.yaw),Math.cos(R.yaw),Math.sin(R.pit),Math.cos(R.pit));gl.uniform3f(U.uSc,R.ws,R.hs,R.ws);
 FA.fill(0);if(d.suit){FA[5]=.32;FA[10]=.33;FA[4]=-.09;FA[2]=-.05;FA[14]=-.3;FA[7]=.06}else if(R.d.long)FA[10]=.02;gl.uniform1fv(U.uF,FA);
 const sockY=d.suit?0:d.so===1?4.05:d.so===2?6.35:5.2;gl.uniform4f(U.uK,sockY,d.suit||!d.grip?20:8.12,d.long?1:0,d.suit?0:1);
 gl.uniform4f(U.uQ,d.suit?0:1,d.cap?1:0,d.bp||0,d.glove?1:0);
 const hc=HAIR[b.hc|0]||HAIR[0],fc=b.fc>=0&&HAIR[b.fc]?HAIR[b.fc]:hc,sk=M3.SK3[b.sk|0]||M3.SK3[1];
 {const E0=F._e||(F._e=(()=>{const a=M3.faceUV(.48,.02,F),l=M3.faceUV(.48-.305*F.ew,.02,F)[0],r=M3.faceUV(.48+.32*F.ew,.02,F)[0];return[(l+r)/2-.5,a[1]-.004,(r-l)/2,.295*F.ey/3.2]})());gl.uniform4f(U.uE,E0[0],E0[1],E0[2],E0[3]);gl.uniform1f(U.uL,R.bl||0)}
 setC(0,sk);setC(1,d.cap?capCol(d.k.c1):d.k.c1);setC(2,d.sleeve);setC(3,d.trim);setC(4,d.b[1]);setC(5,d.sock);setC(6,d.b[0]);setC(7,d.suit?d.k.c1:M3.mixH(d.b[0],'#101010',.72));setC(8,d.b[2]);setC(9,d.glove||sk);setC(10,d.long?d.armc:sk);setC(12,hc);setC(13,sk);setC(15,fc);setC(11,sk);gl.uniform3fv(U.uC,CA);
 // barba usa a cor 15; orelha a 13
 const E=R.env||ENV;gl.uniform3fv(U.uAm,E.am);gl.uniform4f(U.uG,E.rim,R.only||0,0,.36);
 const body=lod?X.BODY1:X.BODY,bodyS=X.BODY1;gl.activeTexture(gl.TEXTURE0);
 const kt=kitTex(d.k,H<(LIVE?250:150)?192:H<(LIVE?480:420)?256:512),ht=R.only?null:headTex(b,F,H<(LIVE?270:90)?256:H<(LIVE?1e9:330)?512:1024);
 if(R.shadow){gl.disable(gl.DEPTH_TEST);gl.uniform4f(U.uS,R.shadow[0],R.shadow[1],1,0);gl.bindVertexArray(bodyS.vao);gl.drawElements(gl.TRIANGLES,bodyS.n,gl.UNSIGNED_SHORT,0);const hm=headMesh(F,1);gl.bindVertexArray(hm.vao);gl.drawElements(gl.TRIANGLES,hm.n,gl.UNSIGNED_SHORT,0);gl.enable(gl.DEPTH_TEST)}
 gl.uniform4f(U.uS,0,0,0,R.persp||0);
 gl.bindTexture(gl.TEXTURE_2D,kt.t);gl.bindVertexArray(body.vao);gl.drawElements(gl.TRIANGLES,body.n,gl.UNSIGNED_SHORT,0);
 if(R.only){gl.bindVertexArray(null);return}
 gl.bindTexture(gl.TEXTURE_2D,ht.t);const hm=headMesh(F,lod);gl.bindVertexArray(hm.vao);gl.drawElements(gl.TRIANGLES,hm.n,gl.UNSIGNED_SHORT,0);
 const hr=hairMesh(b.hs,lod);if(hr.n){gl.bindVertexArray(hr.vao);gl.drawElements(gl.TRIANGLES,hr.n,gl.UNSIGNED_SHORT,0)}
 if(b.bd){const bm=beardMesh(b.bd,F,lod);if(bm.n){gl.bindVertexArray(bm.vao);gl.drawElements(gl.TRIANGLES,bm.n,gl.UNSIGNED_SHORT,0)}}
 gl.bindVertexArray(null)}
const capCol=c=>X.rgbDist2(c,'#ffd23f')<150?'#1746c8':'#ffd23f';
const glc_h=()=>X.glc.height;
const ENV={am:new Float32Array([.46,.52,.62, .22,.27,.18, 1.1,1.05,.95]),rim:1.25},ENVM={am:new Float32Array([.4,.44,.54, .19,.17,.2, 1.18,1.1,1.0]),rim:1.7};
// pontos projetados e caixa que envolve o boneco (em unidades u, y para baixo)
function trig(R){R._sy=Math.sin(R.yaw);R._cy=Math.cos(R.yaw);R._sp=Math.sin(R.pit);R._cp=Math.cos(R.pit);R._ty=R.yaw}
function projP(R,p){if(R._ty!==R.yaw)trig(R);const x=p[0]*R.ws,y=p[1]*R.hs,z=p[2]*R.ws,X_=-x*R._cy+z*R._sy,Z=x*R._sy+z*R._cy;return[X_,-(y*R._cp-Z*R._sp),Z*R._cp+y*R._sp]}
const BIGH=new Set([71,73,105,75,99,55,61,81,84,91,92,100,95,89]);
function box(R){trig(R);let a=1e9,b=1e9,c=-1e9,d=-1e9;const e=(p,m)=>{const q=projP(R,p);if(q[0]-m<a)a=q[0]-m;if(q[0]+m>c)c=q[0]+m;if(q[1]-m<b)b=q[1]-m;if(q[1]+m>d)d=q[1]+m;
  if(R.shadow){const z=p[0]*R.ws*R._sy+p[2]*R.ws*R._cy+p[1]*R.hs*R.shadow[1],x=q[0]+p[1]*R.hs*R.shadow[0],y=z*R._sp;const n=m*.8;if(x-n<a)a=x-n;if(x+n>c)c=x+n;if(y-n<b)b=y-n;if(y+n>d)d=y+n}};
 const P=R.P,hs=M3.hsMap(R.look.hs),bigH=BIGH.has(hs)?4.25:3.3;e(P.head,bigH);e(P.shL,1.5);e(P.shR,1.5);e(P.eL,1.1);e(P.eR,1.1);e(P.wL,2.4);e(P.wR,2.4);e(P.pel,2.2);e(P.kL,1.6);e(P.kR,1.6);e(P.aL,2.2);e(P.aR,2.2);if(hs>=78)e(ad(P.head,ml(P.hY,-2.8)),2.5);return[a,b,c,d]}
/* ---------- álbum ---------- */
const PAGES=[];let PG=0;
// quando dá, o desenho da placa de vídeo vai direto para a tela, sem passar por uma folha intermediária
const OLDB=[];function snap(c){const b=c.transferToImageBitmap();OLDB.push(b);while(OLDB.length>10)OLDB.shift().close();return b}
function page(i,w,h){let c=PAGES[i];if(!c){c=document.createElement('canvas');c.width=w;c.height=h;c.x=c.getContext('2d');PAGES[i]=c}if(c.width!==w||c.height!==h){c.width=w;c.height=h}return c}
// desenha a lista: empacota em prateleiras, renderiza e copia para uma página 2D
function flush(L){const gl=X.gl,c=X.glc,W=c.width,Hh=c.height;let i=0;L.sort((a,b)=>b.h-a.h);
 while(i<L.length){gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.useProgram(X.PR);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);let x=0,y=0,rh=0;const off=!!c.transferToImageBitmap,pg=off?null:page(PG++%6,W,Hh),st=i;
  for(;i<L.length;i++){const R=L[i];if(R.w>W||R.h>Hh){const k=Math.min(W/R.w,Hh/R.h)*.99;R.sc*=k;R.u*=k;R.w=Math.floor(R.w*k);R.h=Math.floor(R.h*k);R.ox*=k;R.oy*=k}if(x+R.w>W){x=0;y+=rh;rh=0}if(y+R.h>Hh)break;R.px=x;R.py=y;R.pg=pg;try{drawOne(R,x,y)}catch(e){if(!flush.err){flush.err=1;console.error('3D',e)}}x+=R.w+1;rh=Math.max(rh,R.h+1)}
  if(i===st){i++;continue}
  if(off){const b=snap(c);for(let j=st;j<i;j++)L[j].pg=b;continue}
  const uh=Math.min(Hh,y+rh+1);pg.x.clearRect(0,0,W,uh);pg.x.drawImage(c,0,0,W,uh,0,0,W,uh)}}
// prepara o pedaço: k = px de tela por unidade; dpx = densidade
function tile(R,k,dpx,fx,fy){R.sc=dpx;R.u=k*dpx;const b=box(R),x0=Math.floor(b[0]*R.u+fx)-1,y0=Math.floor(b[1]*R.u+fy)-1;R.w=Math.max(4,Math.ceil(b[2]*R.u+fx)+1-x0);R.h=Math.max(4,Math.ceil(b[3]*R.u+fy)+1-y0);R.ox=fx-x0;R.oy=fy-y0;R.x0=x0;R.y0=y0;R.dw=R.w;R.dh=R.h;return R}

/* ================= ANIMAÇÃO POR JOGADOR ================= */
const AN=new WeakMap();let NOW=0,DT=0,LT=0;
let FNOW=0;// horário do quadro (o da tela, não o do relógio: sem tremidas)
function clock(){const pn=performance.now()/1000,n=FNOW&&Math.abs(pn-FNOW)<.2?FNOW:pn;let d=LT?n-LT:0;LT=n;if(d<0)d=0;if(d>.12)d=.12;if(typeof M!=='undefined'&&M&&M.paused)d=0;DT=d;NOW+=d;cam.kf=cl(d*60,.25,4)}
function anim(p){let A=AN.get(p);if(!A){A={cy:Math.random(),v:0,yw:null,x:p.x,y:p.y,n:-1,sd:(hash((p.nm||'')+(p.num||0))%628)/100,left:hash('pé'+(p.nm||''))%4===0,md:'',S:null,of:null,ot:1,od:1,dO:0,dy:0,lk:0,ac:0,bkf:0,yr:0,trg:0};AN.set(p,A)}return A}
function stateOf(p,A,sc){const pose=p.pose|0,t=p.poseT||0;A.v=A.v||0;let S,md;
 if(pose>CEL_POSE0&&CELX[pose-CEL_POSE0]){const s=celState(CELX[pose-CEL_POSE0],t,p._cside||1);S=fromCel(s);S.yaw+=p._cyaw||0;S.abs=1;return[S,'c'+pose]}
 if(p.gd){const D=p.gd,f=cl((D.t-D.del)/D.dur,0,1);if(A_(D.y1-D.y0)>10||f>0){const s=Math.sign((D.y1-D.y0)*(p.fx||1))||1;const big=A_(D.y1-D.y0)>10;S=big?diveS(f,s,D.z,D.t-D.del-D.dur):mk({jy:sm(f)*Math.max(0,((D.z||0)-17)*.5)*N(Math.min(1,f*.7)*PI),hL:[-1.2,mix(3,10.4,sm(f)),2.4],hR:[1.2,mix(3,10.4,sm(f)),2.4],pL:[-1,-.2,0],pR:[1,-.2,0],fL:[-1.7,-8,.3],fR:[1.7,-8,.3],cL:4,cR:4,iL:4,iR:4,sp:6});return[S,'gd']}return[idle(NOW,A.sd,'gk'),'gk']}
 if(p.slide>0){if(p.role===0&&p.dive)return[diveS(1,1,4),'dv'];return[slideS(p.slide),'sl']}
 if(p.down>0)return[downS(NOW),'dn'];
 if(PO[pose]){return[PO[pose](t,A),'p'+pose]}
 if(p.stun>.12&&!p.suit)return[pushed(NOW,cl(p.stun*3,0,1)),'st'];
 const v=A.v;A.go=v>(A.go?2.2:5);
 if(A.go){S=loco(A.cy,v,{back:A.bk});md='mv';if(p.role===0&&p.dive){md='mvk';S.hL=[-3.2,5.2,3.2];S.hR=[3.2,5.2,3.2];S.cL=S.cR=4;S.sp=14}}
 else{const live=typeof M!=='undefined'&&M&&(M.state==='play'||M.state==='setp'&&p.role===0)&&!M.cine&&!p.suit&&p.role!==9&&!p.actor;const k=p.suit?(A.sd>3?'hips':''):p.role===0&&live?'gk':live?'wait':(p.role===9||p.actor)?'':(A.sd%1<.3&&!(M&&M.cine)?'hips':'');S=idle(NOW,A.sd,k);md='id'+k}
 if(A.kt<.46)S=A.hd?headMix(S,A.kt):kickMix(S,A.kt,A.kp,A.left);
 return[S,md]}
// giro do corpo na tela: 0 = de frente para a câmera, 90 = olhando para a direita
// Trocas de movimento por inércia: a pose nova começa a tocar na hora e a diferença para a pose antiga se desfaz
// suavemente. Nada de congelar a pose anterior nem de saltos entre correr, chutar, cair e comemorar.
const ANG=['bp','br'],SKIP=new Set(['yaw','sy','gr','soft']);
const TR={sl:.16,gd:.1,dv:.1,dn:.22,st:.12,mv:.24};
const quin=x=>x<=0?0:x>=1?1:x*x*x*(x*(x*6-15)+10);
function offs(a,b){const o={};for(const q of KEYS){if(SKIP.has(q))continue;const x=a[q],y=b[q];if(Array.isArray(x))o[q]=[x[0]-y[0],x[1]-y[1],x[2]-y[2]];else{let d=x-y;if(q==='bp'||q==='br')d-=Math.round(d/360)*360;o[q]=d}}return o}
function addO(S,o,k){const r={...S};for(const q in o){const x=S[q],y=o[q];r[q]=Array.isArray(x)?[x[0]+y[0]*k,x[1]+y[1]*k,x[2]+y[2]*k]:x+y*k}return r}
function track(p,sc){const A=anim(p);if(A.n===NOW&&A.S)return A;
 const dx=p.x-A.x,dy=p.y-A.y,d=Math.hypot(dx,dy);A.x=p.x;A.y=p.y;const vi=Math.hypot(p.vx||0,p.vy||0),far=d>=30;
 if(DT>0){let v=d<30?d/DT:vi;v=Math.min(v,190);if(vi<1&&d<.02)v=0;const v0=A.v;A.v+=(v-A.v)*(1-Math.exp(-DT*(v<A.v?14:10)));if(A.v<.6)A.v=0;A.ac+=(cl((A.v-v0)/DT,-260,260)-A.ac)*(1-Math.exp(-DT*7));
  if(d>.05){const back=(dx*(p.fx||0)+dy*(p.fy||0))/d;A.bkf+=(back-A.bkf)*(1-Math.exp(-DT*12))}else A.bkf*=Math.exp(-DT*6);A.bk=A.bkf<(A.bk?-.2:-.5);
  A.cy+=(A.bk?-1:1)*Math.min(d<30?d:0,8)/strideLen(A.v)}
 const w=Math.atan2(p.fy||0,p.fx||0);if(A.yw==null||far){A.yw=w;A.yr=0}else if(DT>0){let q=w-A.yw;q-=Math.round(q/(2*PI))*2*PI;
  // giro com mola amortecida: acelera e freia em vez de estalar
  const K=230,C=2*Math.sqrt(K)*.92,n=DT>.02?3:1,h=DT/n;for(let i=0;i<n;i++){const e=q;A.yr+=(K*e-C*A.yr)*h;const s=A.yr*h;A.yw+=s;q-=s}A.yr=cl(A.yr,-22,22)}
 const k0=A.kt==null?9:A.kt;A.kt=k0+DT;
 let[S,md]=stateOf(p,A,sc);
 const mv=md==='mv'||md==='mvk';if(mv)S={...S,sr:S.sr+cl(A.yr*1.7,-13,13),sp:S.sp+cl(A.ac*.045,-9,8)};
 // olha para a bola
 const live=(mv||md.slice(0,2)==='id'||md==='gk')&&sc&&sc.ball&&!p.suit;let lt=0,lp=0;if(live){const b=sc.ball,bx=b.x-p.x,by=b.y-p.y,bd=Math.hypot(bx,by);if(bd>6){let r=Math.atan2(by,bx)-A.yw;r-=Math.round(r/(2*PI))*2*PI;lt=Math.abs(r)>2.35?0:cl(-r/RAD,-58,58);lp=cl((b.z||0)*.5-4,-4,20)}else lp=-14}
 if(DT>0){A.lk+=(lt-A.lk)*(1-Math.exp(-DT*7));A.lp=(A.lp||0)+(lp-(A.lp||0))*(1-Math.exp(-DT*7))}
 if(live&&(Math.abs(A.lk)>.2||A.lp))S={...S,ht:S.st*.95+A.lk,hp:S.hp+A.lp};
 // troca de movimento
 if(md!==A.md||A.trg){if(A.S&&A.n>=0&&!far&&A.md!==''){A.of=offs(A.S,S);A.ot=0;A.od=md===A.md?.09:TR[md]||(md[0]==='c'||md[0]==='p'?.26:.22);A.dn=1}else A.of=null;A.md=md;A.trg=0}
 A.ot+=DT/A.od;let out=S;if(A.of){if(A.ot<1)out=addO(S,A.of,1-quin(A.ot));else A.of=null}out.abs=S.abs;A.S=out;A.n=NOW;return A}
// altura do quadril também sem degrau na troca
function settle(A,P){if(A.dn){A.dn=0;A.dO=cl(A.dy-P.dy,-6,6)}if(A.of&&A.dO){const e=A.dO*(1-quin(A.ot));if(Math.abs(e)>.01)lift(P,e)}else A.dO=0;A.dy=P.dy;return P}
const blinkOf=A=>{const T=2.6+A.sd%2.4,t=(NOW+A.sd*3.7)%T;return t<.17?Math.sin(PI*t/.17):0};
// momento do chute: no jogo ao vivo a bola avisa; na reprise, pelo salto de velocidade da bola
function kicks(sc){const b=sc.ball;if(!b)return;if(typeof M!=='undefined'&&M&&b===M.ball){if(b.kickT<.05&&b.kicker&&sc._k!==b.kicker){const p=b.kicker,A=anim(p);if(!(A.kt<.2)){A.kt=0;A.trg=1;A.hd=b.z>11&&(b.kind!=='shot'||b.z>14);A.kp=cl(Math.hypot(b.vx,b.vy)/420,.55,1.05)}}return}
 const q=sc._b3||(sc._b3={x:b.x,y:b.y,vx:0,vy:0});if(DT<=0)return;const vx=(b.x-q.x)/DT,vy=(b.y-q.y)/DT;if(Math.hypot(vx-q.vx,vy-q.vy)>110&&Math.hypot(vx,vy)>120){let bp=null,bd=20;for(const p of sc.players){const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<bd){bd=d;bp=p}}if(bp){const A=anim(bp);if(!(A.kt<.4)){A.kt=0;A.trg=1;A.hd=b.z>12;A.kp=cl(Math.hypot(vx,vy)/420,.55,1.05)}}}q.x=b.x;q.y=b.y;q.vx=vx;q.vy=vy}
function bodyScale(p){if(p.pid==='me'){try{if(typeof M!=='undefined'&&M&&!M.demo){if(p._bsM!==M){p._bsM=M;p._bs=(HB.k==='pc'||(M.pro&&M.pro===p))?meBody():null}if(p._bs)return p._bs}}catch(e){}return{hs:1,ws:1}}
 if(p.role===9||p.actor||!p.ht)return{hs:p.suit?1.02:1,ws:1};const bmi=(p.wt||75)/((p.ht/100)*(p.ht/100));return{hs:cl(p.ht/182,.9,1.11),ws:cl(1+(bmi-23)*.025,.93,1.09)*mix(1,cl(p.ht/182,.9,1.11),.5)}}
// monta o pedido de desenho de um jogador na cena
let QL=0;// qualidade: 0 completa, 1 sem sombra projetada, 2 menor
function request(p,kit,sx,sy,k,sc,yawAbs){const A=track(p,sc),S=A.S,b=bodyScale(p);let psi;
 if(yawAbs!=null)psi=yawAbs+S.yaw+S.sy;else if(S.abs)psi=S.yaw+S.sy;else{const fx=Math.cos(A.yw),fy=Math.sin(A.yw);psi=Math.atan2(fx*(cam.rx||0)+fy*(cam.ry||0),-(fx*(cam.fxh||0)+fy*(cam.fyh||0)))/RAD+S.yaw+S.sy}
 if(yawAbs==null){if(A.dn&&A.psi!=null){let q=A.psi-psi;q-=Math.round(q/360)*360;A.yO=Math.abs(q)>170?0:q}else if(!A.of)A.yO=0;if(A.of&&A.yO)psi+=A.yO*(1-quin(A.ot));A.psi=psi}
 const F=cam.F||1e4,pp=yawAbs==null?Math.atan((sx-cw/2)/F)/RAD:0,pit=yawAbs==null?cl(Math.atan2(cam.sa,cam.ca)+Math.atan((sy-10*k-cam.cy)/F),-.3,1.45):.06;
 const nat=typeof M!=='undefined'&&M&&M.teams&&p.team>=0&&p.team<2&&TEAMS[M.teams[p.team].i]&&!TEAMS[M.teams[p.team].i].g;
 const R={p,P:settle(A,solve(S)),S,bl:blinkOf(A),look:lookM(p),d:dressP(p,kit,nat),yaw:(psi+pp)*RAD,pit,hs:b.hs*.965,ws:b.ws*.985,shadow:QL<1&&yawAbs==null?[.5,-.16]:null,k};
 if(p.glasses)R.look.gls=1;return R}
function blit(R,sx,sy){const d=R.sc0||dpr;if(!R.pg)return;ctx.drawImage(R.pg,R.px,R.py,R.w,R.h,R.bx!=null?R.bx:sx+R.x0/d,R.by!=null?R.by:sy+R.y0/d,R.dw/d,R.dh/d)}
/* ---------- objetos na mão, sombra de contato, coração ---------- */
function under(R,sx,sy,k,p){const al=Math.max(0,1-(R.P.dy-9.9)/9);ctx.fillStyle=`rgba(0,0,0,${QL<1?.2:.3})`;for(const s of['aL','aR']){const q=projP(R,[R.P[s][0],0,R.P[s][2]+.4]);const h=R.P[s][1];const a=cl(1.15-h/5,.15,1);ctx.globalAlpha=a;ctx.beginPath();ctx.ellipse(sx+q[0]*k,sy+(p&&p.dz&&!p.gd?p.dz*k*.5:0)+q[1]*k,1.5*k,1.5*k*Math.max(.3,Math.sin(R.pit)),0,0,7);ctx.fill()}
 if(QL>0){ctx.globalAlpha=.8;ctx.beginPath();ctx.ellipse(sx,sy,3.6*k,3.6*k*Math.max(.25,Math.sin(R.pit)),0,0,7);ctx.fill()}ctx.globalAlpha=1}
function over(R,p,sx,sy,k){const pose=p.pose|0,t=p.poseT||0,at=(q,o)=>{const v=projP(R,o?ad(q,o):q);return[sx+v[0]*k,sy+v[1]*k]},hand=(s,l)=>{const w=R.P['w'+s],e=R.P['e'+s];return ad(w,ml(nm(sb(w,e)),l))};
 const ballAt=(c,r)=>{const im=typeof BALL44!=='undefined'&&BALL44.img;if(im)ctx.drawImage(im,c[0]-r,c[1]-r,2*r,2*r);else{ctx.fillStyle='#f7f7f7';ctx.beginPath();ctx.arc(c[0],c[1],r,0,7);ctx.fill();ctx.strokeStyle='#333';ctx.lineWidth=.2*k;ctx.stroke()}};
 if(pose===10||pose===30){const a=hand('L',1.1),b=hand('R',1.1);ballAt(at(ml(ad(a,b),.5),pose===10?[0,.5,0]:[0,.2,.3]),1.45*k)}
 else if(pose===13&&p.card){const c=at(hand('R',1.9));ctx.fillStyle=p.card==='y'?'#ffd400':'#e0242b';ctx.fillRect(c[0]-.75*k,c[1]-1.9*k,1.5*k,2.1*k);ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(c[0]-.75*k,c[1]-1.9*k,.5*k,2.1*k)}
 else if(pose===36&&p.board){const c=at(ml(ad(hand('L',1),hand('R',1)),.5)),pb=celOverHead.board;celOverHead.board=p.board;ctx.save();ctx.translate(c[0],c[1]+24.6*k);try{celOverHead(36,t,1,k,0,'#000','f')}catch(e){}ctx.restore();celOverHead.board=pb}
 else if(pose===44){const c=at(ad(R.P.head,ml(R.P.tX,1.7))),f=[Math.sin(R.yaw),0],fr=Math.cos(R.yaw)>.4,L=5.2*k;ctx.fillStyle='#17191e';if(A_(Math.sin(R.yaw))>.5){const s=Math.sign(Math.sin(R.yaw));ctx.fillRect(Math.min(c[0]-s*2*k,c[0]+s*3*k),c[1]-1.3*k,L,2.5*k);ctx.fillStyle='#0a0b0d';ctx.beginPath();ctx.arc(c[0]+s*3.2*k,c[1],1.2*k,0,7);ctx.fill();ctx.fillStyle='#5aa9ff';ctx.beginPath();ctx.arc(c[0]+s*3.4*k,c[1],.55*k,0,7);ctx.fill()}else{ctx.fillRect(c[0]-1.6*k,c[1]-1.4*k,3.2*k,2.7*k);if(fr){ctx.fillStyle='#0a0b0d';ctx.beginPath();ctx.arc(c[0],c[1],1.15*k,0,7);ctx.fill();ctx.fillStyle='#5aa9ff';ctx.beginPath();ctx.arc(c[0],c[1],.5*k,0,7);ctx.fill()}else{ctx.fillStyle='#e0242b';ctx.fillRect(c[0]+.7*k,c[1]-1*k,.5*k,.5*k)}}}
 if(pose===7&&t>.2){const c=at(ad(R.P.head,[0,4.2,0])),r=1.35*k*(.88+.14*N(t*6)),x=c[0],y=c[1];ctx.fillStyle='#ff3b5c';ctx.beginPath();ctx.moveTo(x,y+r*1.1);ctx.bezierCurveTo(x-r*2,y-r*.4,x-r*.9,y-r*1.8,x,y-r*.6);ctx.bezierCurveTo(x+r*.9,y-r*1.8,x+r*2,y-r*.4,x,y+r*1.1);ctx.fill()}
 const C=pose>CEL_POSE0&&CELX[pose-CEL_POSE0];if(C&&C.prop){ctx.save();ctx.translate(sx,sy);const o=q=>{const v=projP(R,q);return[v[0]*k,v[1]*k,v[2]]};try{celProp(C.prop,t,{hL:o(hand('L',.8)),hR:o(hand('R',.8))},k)}catch(e){}ctx.restore()}
 if(p.suit&&p.say){const txt=p.say,u=k;ctx.save();ctx.translate(sx,sy);const dir=Math.sin(R.yaw)>=0?1:-1;ctx.font=`800 ${Math.max(9,2.2*u)}px Barlow,sans-serif`;const w=ctx.measureText(txt).width+12,h=Math.max(16,3.4*u),x=dir*2.6*u-(dir<0?w:0),y=-24.5*u-h;ctx.fillStyle='rgba(255,255,255,.96)';ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,h/2);else ctx.rect(x,y,w,h);ctx.fill();ctx.beginPath();const q=x+(dir>0?10:w-10);ctx.moveTo(q-4,y+h-1);ctx.lineTo(q+4,y+h-1);ctx.lineTo(dir*1.6*u,-21*u);ctx.fill();ctx.fillStyle='#0b1220';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,x+w/2,y+h/2+.5);ctx.textBaseline='alphabetic';ctx.restore()}}

/* ================= ENCAIXE NA PARTIDA ================= */
let BATCH=null,PEND=null;const DM0=drawMan,TV0=renderTV;
const isLive=()=>typeof M!=='undefined'&&!!M&&!M.demo;
renderTV=function(sc,mode,clean){if(!M3.init())return TV0(sc,mode,clean);clock();PG=0;PEND={sc,mode};BATCH=null;LIVE=isLive();try{return TV0(sc,mode,clean)}finally{PEND=null;BATCH=null;if(LIVE)build();LIVE=false;perf()}};
// de longe os bonecos ficam um pouco maiores que a escala do campo, para dar para ver rosto e uniforme
const ZM=k=>1+.24*cl((5.2-k)/3,0,1);
const KIT_OF=(p,sc)=>p.role===9?REF_KIT:sc.kits[p.team];
function prepass(){const{sc,mode}=PEND;PEND=null;BATCH=new Map();const L=[],all=sc.ref?sc.players.concat(sc.ref):sc.players;kicks(sc);const res=QL>1?.75:1;
 if(typeof M!=='undefined'&&M&&M.players===sc.players||sc.players.length)for(const p of sc.players)if(p.nm&&!M3.NAMES.has(M3.sigOf(lookM(p))))M3.NAMES.set(M3.sigOf(lookM(p)),p.nm);
 for(const p of all){let q=proj(p.x,p.y,0);if(!q){anim(p).x=p.x;continue}if(p.dz&&!p.gd){const z=proj(p.x,p.y,p.dz);if(z)q=z}const m=26*q[2];if(q[0]<-m||q[0]>cw+m||q[1]<-6*q[2]||q[1]>ch+m){track(p,sc);continue}
  const kk=q[2]*ZM(q[2]);const sx=q[0]+(p._cmx||0),R=request(p,KIT_OF(p,sc),sx,q[1],kk,sc),d=dpr*res,X0=sx*d,Y0=q[1]*d,ix=Math.floor(X0),iy=Math.floor(Y0);R.sc0=d;tile(R,kk,d,X0-ix,Y0-iy);R.bx=(ix+R.x0)/d;R.by=(iy+R.y0)/d;R.dw=R.w;R.dh=R.h;R.sx=sx;R.sy=q[1];R.kk=kk;R.zm=kk/q[2];BATCH.set(p,R);L.push(R)}
 flush(L)}
drawMan=function(p,kit,sx,sy,k,dirO){if(!M3.init())return DM0(p,kit,sx,sy,k,dirO);if(PEND)prepass();const R=BATCH&&BATCH.get(p);
 if(R){under(R,R.sx,R.sy,R.kk,p);blit(R);over(R,p,R.sx,R.sy,R.kk);return}
 if(BATCH)return;// fora da tela
 single(p,kit,sx,sy,k,dirO!=null?dirO*90:null)};
// um boneco sozinho (prévias, telas fora da partida)
function single(p,kit,sx,sy,k,yaw){if(!BATCH&&!PEND)clock();const A=anim(p);A.n=-1;A.S=null;A.of=null;A.dn=0;A.lk=0;A.go=false;A.v=Math.hypot(p.vx||0,p.vy||0);A.cy=p._cyT!=null?p._cyT:(p.ph||0)/(2*PI)||A.cy;A.kt=p._ktT!=null?p._ktT:9;A.kp=1;const S=stateOf(p,A,null)[0];A.S=S;A.n=NOW;const R=request(p,kit,sx,sy,k,null,S.abs?0:yaw==null?0:yaw);R.shadow=null;R.env=ENVM;const T=ctx.getTransform?ctx.getTransform():null,d=T?cl(Math.hypot(T.a,T.b)||1,1,3):dpr;R.sc0=d;tile(R,k,d,0,0);flush([R]);under(R,sx,sy,k,p);blit(R,sx+(p._cmx||0),sy);over(R,p,sx+(p._cmx||0),sy,k)}
/* ---------- prepara rostos, cabelos e camisas aos poucos assim que a partida é montada (sem engasgo no apito) ---------- */
{const _n=newMatch;newMatch=function(...a){const m=_n.apply(this,a);try{warm(m)}catch(e){}return m}}
function warm(m){if(!m||m.demo||!m.players||!M3.init())return;const L=[...m.players,...(m.ref?[m.ref]:[])],T=[],nat=t=>t>=0&&t<2&&m.teams[t]&&TEAMS[m.teams[t].i]&&!TEAMS[m.teams[t].i].g;T.push(()=>X.BODY1);
 for(const p of L){const b=lookM(p),F=()=>b._F||(b._F=M3.facePar(b)),kit=()=>dressP(p,p.role===9?REF_KIT:m.teams[p.team].kit,nat(p.team)).k;
  T.push(()=>headMesh(F(),1),()=>hairMesh(b.hs,1),()=>b.bd&&beardMesh(b.bd,F(),1),()=>headTex(b,F(),256),()=>kitTex(kit(),192))}
 T.push(()=>X.BODY);let i=0;const go=()=>{if(typeof M!=='undefined'&&M&&M!==m||i>=T.length)return;const t0=performance.now(),mx=typeof M!=='undefined'&&M===m&&M.state==='play'&&!M.paused?3:9,lv=LIVE;LIVE=false;try{while(i<T.length&&performance.now()-t0<mx)try{T[i++]()}catch(e){}}finally{LIVE=lv}requestAnimationFrame(go)};requestAnimationFrame(go)}
/* ---------- se o aparelho não acompanhar, tira a sombra projetada e depois reduz a resolução dos bonecos ---------- */
let fA=0,fN=0,fL=0;function perf(){const n=performance.now(),d=n-fL;fL=n;FD=d;if(d>200||!isLive()||M.paused||M.state!=='play')return;fA+=d;if(++fN>=100){const m=fA/fN;if(m>(QL?25:19.5)&&QL<2)QL++;fA=fN=0}}
M3.quality=v=>{if(v!=null)QL=v;return QL};

/* ---------- entre um passo e outro da partida, bonecos e bola são desenhados na posição intermediária ---------- */
{const _f=frame;frame=function(now){FNOW=now/1000;return _f(now)}}
{const _s=step;step=function(dt){const m=M;if(m&&!m.demo&&m.players){const o=p=>{p._ix=p.x;p._iy=p.y};m.players.forEach(o);if(m.ref)o(m.ref);const b=m.ball;if(b){o(b);b._iz=b.z}}return _s(dt)}}
const LERP=[];
{const _d=drawScene;drawScene=function(sc,mode,clean){let k=1;try{if(sc&&typeof M!=='undefined'&&M&&!M.demo&&sc.ball===M.ball&&M.ball._ix!=null)k=cl(acc*60,0,1)}catch(e){}if(k>=1)return _d(sc,mode,clean);
 LERP.length=0;const go=p=>{if(p._ix==null)return;const dx=p.x-p._ix,dy=p.y-p._iy;if(dx*dx+dy*dy>200||(!dx&&!dy&&p!==M.ball))return;LERP.push(p,p.x,p.y,p.z);p.x=p._ix+dx*k;p.y=p._iy+dy*k;if(p===M.ball)p.z=p._iz+(p.z-p._iz)*k};
 const bx=M.ball.x,by=M.ball.y;for(const p of M.players)go(p);if(M.ref)go(M.ref);go(M.ball);sc.fx+=M.ball.x-bx;sc.fy+=M.ball.y-by;
 try{return _d(sc,mode,clean)}finally{for(let i=0;i<LERP.length;i+=4){const p=LERP[i];p.x=LERP[i+1];p.y=LERP[i+2];if(p===M.ball)p.z=LERP[i+3]}LERP.length=0}}}
// a reprise é gravada a 30 quadros por segundo: aqui os quadros do meio são calculados
{const _c=clipScene;clipScene=function(clip,fi,proxy){const n=clip.n,f0=cl(fi,0,n-1),i=Math.floor(f0),k=f0-i,sc=_c(clip,i,proxy);if(k<.01||i+1>=n)return sc;const B=clip.data;let j=(i+1)*REC_STRIDE;
 for(const p of sc.players){const x=B[j],y=B[j+1],fx=B[j+2],fy=B[j+3],ph=B[j+4],v=B[j+5],f=B[j+6];j+=7;const dx=x-p.x,dy=y-p.y;if(dx*dx+dy*dy<500){p.x+=dx*k;p.y+=dy*k}const ax=p.fx+(fx-p.fx)*k,ay=p.fy+(fy-p.fy)*k,l=Math.hypot(ax,ay);if(l>.2){p.fx=ax/l;p.fy=ay/l}p.vx+=(v-p.vx)*k;if((f>>2)===p.pose){const e=ph-p.ph;if(e>0&&e<.6){p.ph+=e*k;p.poseT=p.ph}}}
 const b=sc.ball,dx=B[j]-b.x,dy=B[j+1]-b.y;if(dx*dx+dy*dy<3600){b.x+=dx*k;b.y+=dy*k;b.z+=(B[j+2]-b.z)*k;const r=B[j+3]-b.rot;if(Math.abs(r)<3)b.rot+=r*k;sc.fx=b.x;sc.fy=b.y}return sc}}

/* ---------- comemoração de perto: a câmera se aproxima de quem fez o gol e volta sozinha ---------- */
let CZ=0;{const _s=setupCam;setupCam=function(mode,fx,fy,snap){const C=typeof M!=='undefined'&&M&&!M.demo&&!M.cine&&!M.replay&&M.state==='goal'&&M.cel,on=C&&C.p&&C.ph===1&&mode!=='spot'&&CAMS[mode];CZ+=((on?1:0)-CZ)*(1-Math.exp(-DT*(on?3:7)));if(!on&&(CZ<.02||M&&M.replay))CZ=0;
 _s(mode,fx,fy,snap);if(CZ<=0||!CAMS[mode]||mode==='spot'||A_(cam.fxh)>.01)return;const c=CAMS[mode],k=sm(CZ),po=portrait?.6:1,vw=mix(c.vw,Math.min(c.vw,215),k)*po,h=mix(c.h,78,k)*(portrait?1.4:1),bk=mix(c.back,150,k),px=on?C.p.x:cam.x,py=on?C.p.y:cam.ty;
 const x=mix(cam.x,cl(px,-20,W+20),k),y=mix(cam.ty,py-7,k),by=mix(H,cl(py,40,H),k);cam.Cx=x;cam.Cy=by+bk;cam.Cz=h;const dy=cam.Cy-y,d=hyp(dy,h);cam.ca=dy/d;cam.sa=h/d;cam.F=cw/vw*d;cam.cy=ch*(portrait?.5:mix(.56,.6,k))}}

/* ---------- câmera aérea: o boneco visto de cima ---------- */
const P2=drawPlayer2D,RA0=renderAerial;let AIR=null;
renderAerial=function(sc,clean){if(!M3.init())return RA0(sc,clean);clock();PG=0;AIR={sc,done:false,m:new Map()};LIVE=isLive();try{return RA0(sc,clean)}finally{AIR=null;if(LIVE)build();LIVE=false;perf()}};
function airPass(){const{sc}=AIR;AIR.done=true;const z=cam.zoom,L=[],rot=portrait;kicks(sc);for(const p of sc.players){const q=toScreen2D(p.x,p.y),k=z*1.35,m=30*k;const A=track(p,sc);if(q[0]<-m||q[0]>cw+m||q[1]<-m||q[1]>ch+m)continue;const S=A.S,fx=Math.cos(A.yw),fy=Math.sin(A.yw),dx=rot?fy:fx,dy=rot?-fx:fy;
  const b=bodyScale(p),R={p,P:settle(A,solve(S)),S,bl:blinkOf(A),look:lookM(p),d:dressP(p,sc.kits[p.team],false),yaw:S.abs?(S.yaw+S.sy)*RAD:Math.atan2(dx,dy)+(S.yaw+S.sy)*RAD,pit:1.12,hs:b.hs*.965,ws:b.ws*.985,shadow:QL<1?[.4,-.2]:null};
  const X0=q[0]*dpr,Y0=(q[1]+3*k)*dpr,ix=Math.floor(X0),iy=Math.floor(Y0);R.sc0=dpr;tile(R,k,dpr,X0-ix,Y0-iy);R.bx=(ix+R.x0)/dpr;R.by=(iy+R.y0)/dpr;R.dw=R.w;R.dh=R.h;AIR.m.set(p,R);L.push(R)}flush(L)}
drawPlayer2D=function(p,kit){if(!AIR)return P2(p,kit);if(!AIR.done)airPass();const R=AIR.m.get(p);if(!R)return;ctx.save();ctx.setTransform(dpr,0,0,dpr,0,0);try{blit(R)}finally{ctx.restore()}};

// nome e seta acompanham a altura nova
{const _a=arrow,_l=label;arrow=function(x,y){return _a(x,BATCH?y-ZL():y)};label=function(x,y,t){return _l(x,BATCH?y-ZL():y,t)}}
const ZL=()=>{const c=typeof M!=='undefined'&&M&&M.ctrl,R=c&&BATCH.get(c);return R?Math.max(0,R.kk*Math.cos(R.pit)*(20.8-22/(R.zm||1))):0};
Object.assign(M3,{solve,bones,loco,idle,PO,mk,S0,mixS,fromCel,dress,tile,flush,blit,projP,ENV,ENVM,lookM,single,kitTex,headTex,over});
Object.defineProperty(M3,'NOW',{get:()=>NOW});
})();
