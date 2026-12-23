/* ================= PARTE 31: 30 COMEMORAÇÕES NOVAS =================
   Um esqueleto 3D (quadril, tronco, braços e pernas com cinemática inversa) desenhado com as mesmas peças do jogador
   (camisa, calção, meião, chuteira, luvas, cabeça). Cada comemoração é uma coreografia com quadros-chave:
   onde ficam as mãos e os pés, inclinação do tronco, giros, saltos, deslizes. Funciona de qualquer ângulo de câmera,
   na partida e na prévia do editor. */
const CELX0=13;
const v3=(x,y,z)=>[x,y,z],vadd=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],vsub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],vmul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],
 vdot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],vlen=a=>Math.hypot(a[0],a[1],a[2]),vnrm=a=>{const l=vlen(a)||1;return[a[0]/l,a[1]/l,a[2]/l]},
 vcross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
// rotações (graus): X = inclinar para a frente, Z = de lado (para a direita do jogador), Y = girar
function rX(p,a){const r=a*DR3,c=Math.cos(r),s=Math.sin(r);return[p[0],p[1]*c-p[2]*s,p[2]*c+p[1]*s]}
function rZ(p,a){const r=a*DR3,c=Math.cos(r),s=Math.sin(r);return[p[0]*c+p[1]*s,p[1]*c-p[0]*s,p[2]]}
function rY(p,a){const r=a*DR3,c=Math.cos(r),s=Math.sin(r);return[p[0]*c+p[2]*s,p[1],p[2]*c-p[0]*s]}
// cinemática inversa de dois ossos; pole = para onde o cotovelo/joelho aponta
function ik3(A,T,L1,L2,pole){let d=vsub(T,A),D=vlen(d);const mx=L1+L2-.002;if(D>mx){d=vmul(d,mx/D);D=mx;T=vadd(A,d)}if(D<.3){d=[0,-.3,0];D=.3;T=vadd(A,d)}
 const u=vmul(d,1/D);let pp=vsub(pole,vmul(u,vdot(pole,u)));if(vlen(pp)<1e-4)pp=Math.abs(u[1])<.9?vcross(u,[0,1,0]):vcross(u,[1,0,0]);pp=vnrm(pp);
 const a=(L1*L1-L2*L2+D*D)/(2*D),h=Math.sqrt(Math.max(0,L1*L1-a*a));return[vadd(A,vadd(vmul(u,a),vmul(pp,h))),T]}
const RIG={sh:3.15,shY:6.4,hip:1.15,ua:3.3,fa:3.05,th:4.25,sn:4.25,headY:9.3,hr:2.05,COM:[0,4.2,0]};
// postura de repouso
const P0={yaw:0,sy:0,jy:0,bp:0,br:0,sp:0,sr:0,st:0,ht:0,mx:0,mz:0,gr:1,
 hL:[-3.55,.55,.45],hR:[3.55,.55,.45],fL:[-1.2,-8.05,0],fR:[1.2,-8.05,0],pL:[-.5,-.3,-1],pR:[.5,-.3,-1],kL:[-.15,0,1],kR:[.15,0,1],
 fgL:0,fgR:0,tL:0,tR:0};
const PF=Object.keys(P0);
// partes da coreografia
const HU=(x=3.4)=>[[-x,12.3,.9],[x,12.3,.9]],HOUT=[[-9.2,6.7,.2],[9.2,6.7,.2]],HDN=[P0.hL,P0.hR],FST=[P0.fL,P0.fR],
 FW=(w=2.6,y=-7.9)=>[[-w,y,0],[w,y,0]],KNEEL=[[-1.25,-4.6,-4.4],[1.25,-4.6,-4.4]];
const K2=(t,o)=>[t,o];
// mãos/pés em par
const HP=(a)=>({hL:a[0],hR:a[1]}),FP=(a)=>({fL:a[0],fR:a[1]});
// passos de caminhada/dança: gera chaves
function steps(t0,t1,per,fn){const k=[];for(let t=t0,i=0;t<t1-1e-6;t+=per/2,i++)k.push([+(t).toFixed(3),fn(i,t)]);return k}
const CELX={
 13:{dur:3.2,keys:[K2(0,{yaw:0,...HP([[-1.1,3.8,3.4],[1.6,4.6,3.1]]),pL:[-.7,-.6,.1],pR:[.7,-.6,.1],sp:6}),
   ...steps(.25,3,.8,(i)=>{const s=i%2?1:-1;return{st:22*s,hL:[-1.1+s*1.1,3.8,3.4],hR:[1.6+s*1.1,4.6+(s>0?.5:0),3.1],fL:[-1.2,-8.05,s>0?.9:-.5],fR:[1.2,-8.05,s>0?-.5:.9],mz:i*1.1}}),K2(3.2,{st:0,mz:7})]},
 14:{dur:2.8,keys:[K2(0,{yaw:30,hR:[2.75,9.4,.4],pR:[1,-.3,-.2],hL:[-6,3.4,2.2],sr:-6,ht:-12}),
   ...steps(.3,2.6,.7,(i)=>({fL:[-1.2,-8.05,i%2?.8:-.3],fR:[1.2,-8.05,i%2?-.3:.8],mx:2+i*1.4,ht:-12+(i%2?6:-4),hL:[-6+(i%2?.5:0),3.4,2.2+(i%2?.8:0)]})),K2(2.8,{mx:10})]},
 15:{dur:2.4,keys:[K2(0,{yaw:0,hL:[-2.4,4.6,4.6],hR:[2.4,4.6,4.6],pL:[-1,-.2,-.6],pR:[1,-.2,-.6]}),
   ...steps(.2,2.3,.7,(i)=>i%2?{hL:[-2.6,2.2,4.4],hR:[2.6,2.2,4.4],fL:[-1.3,-7.5,.3],fR:[1.3,-7.5,.3],sp:10}:{hL:[-2.4,4.8,4.6],hR:[2.4,4.8,4.6],fL:FST[0],fR:FST[1],sp:2})]},
 16:{dur:2.8,keys:[K2(0,{yaw:0}),K2(.35,{yaw:0,sp:-7,hL:[-4.3,.9,.1],hR:[4.3,.9,.1],...FP(FW(1.6))}),K2(2.6,{sp:-7,hL:[-4.3,.9,.1],hR:[4.3,.9,.1],ht:0}),K2(2.8,{sp:-6})]},
 17:{dur:3,prop:'bow',keys:[K2(0,{yaw:75,fL:[-1.4,-7.7,3],fR:[1.4,-7.7,-3],hL:[-.4,6.9,6.3],hR:[-.4,6.8,5.6],pL:[-1,-.2,0],pR:[1,0,-.4],st:-30,ht:-50}),
   K2(.5,{hR:[-.2,6.8,5.9]}),K2(1.3,{hR:[1.4,8.4,-1],pR:[1,.6,-.6],ht:-58}),K2(1.9,{hR:[1.5,8.4,-1.1]}),K2(2.05,{hR:[4.4,7.8,-3.4],pR:[1,-.2,-.5],e:'l'}),K2(2.8,{hR:[4.6,6,-3.2],st:-20,ht:-30})]},
 18:{dur:1.6,keys:[K2(0,{yaw:0}),K2(.22,{hL:[2.3,8.6,1.6],pL:[.1,.6,1],hR:[9.2,11,1],sp:14,sr:-6,ht:-34,...FP(FW(2))}),K2(1.15,{hL:[2.3,8.6,1.6],hR:[9.2,11,1],sp:14,ht:-34}),K2(1.6,{hL:P0.hL,hR:P0.hR,sp:0,ht:0})]},
 19:{dur:3.4,keys:[K2(0,{yaw:0,hL:[-4.2,4.6,2.6],hR:[4.2,4.6,2.6],pL:[-.4,-1,-.2],pR:[.4,-1,-.2]}),
   ...steps(.15,3.3,.44,(i)=>{const s=i%2?1:-1;return{fL:[-1.3,-8.05+(s>0?.7:0),s>0?1.6:-1.2],fR:[1.3,-8.05+(s<0?.7:0),s>0?-1.2:1.6],sr:7*s,st:-10*s,hL:[-4.4,4.4+(s>0?1.6:0),2.4+(s>0?1.2:-.6)],hR:[4.4,4.4+(s<0?1.6:0),2.4+(s<0?1.2:-.6)],mx:s*1.4,jy:.4}})]},
 20:{dur:2.8,early:60,dir:1,keys:[K2(0,{yaw:90,sp:20,hL:[-3.3,8,4],hR:[3.3,8,4]}),K2(.28,{yaw:90,bp:48,jy:2.6,hL:[-2.4,12.6,2.6],hR:[2.4,12.6,2.6],fL:[-1.2,-7.8,-1.6],fR:[1.2,-7.8,-1.6]}),
   K2(.55,{bp:84,jy:0,mx:3,hL:[-2.4,12.8,1.4],hR:[2.4,12.8,1.4],fL:[-1.3,-7.4,-2.4],fR:[1.3,-7.4,-2.4],ht:0}),K2(1.7,{bp:84,mx:15,fL:[-1.3,-7.2,-2.8],fR:[1.3,-7.2,-2.8]}),
   K2(2.2,{bp:78,mx:15.5,sp:-30,hL:[-3.4,9.2,5.4],hR:[3.4,9.2,5.4]}),K2(2.8,{bp:76,mx:15.5,sp:-34,hL:[-3.6,11.8,4],hR:[3.6,11.8,4]})]},
 21:{dur:3.2,dir:1,keys:[K2(0,{yaw:0,...HP(HU()),gr:1}),K2(.15,{...HP(HU(5.2)),...FP(FW(3.6,-7.4))}),K2(1.05,{br:360,mx:16,...HP(HU(5.4)),...FP(FW(4.2,-7.2)),e:'l'}),
   K2(1.2,{br:360,mx:16,...HP(HDN),...FP(FW(1.4)),fL:[-1.3,-6.4,.6],fR:[1.3,-6.4,.6]}),K2(1.38,{gr:0,jy:0,fL:[-1.3,-5.6,1],fR:[1.3,-5.6,1],hL:[-3.5,2,-2.4],hR:[3.5,2,-2.4],sp:20}),
   K2(1.75,{gr:0,jy:8.2,bp:-180,fL:[-1.2,-4,3.2],fR:[1.2,-4,3.2],hL:[-2.6,3,3],hR:[2.6,3,3],sp:-10,e:'l'}),K2(2.15,{gr:0,jy:0,bp:-360,fL:[-1.3,-6.6,.8],fR:[1.3,-6.6,.8],sp:12,hL:[-5,8,2],hR:[5,8,2],e:'l'}),
   K2(2.3,{gr:1,bp:0,br:360,...FP(FST),sp:0}),K2(2.6,{...HP(HU(5)),sp:-6}),K2(3.2,{...HP(HU(5.2))})]},
 22:{dur:2.4,dir:1,keys:[K2(0,{yaw:90,sp:30,fL:[-1.2,-5.4,1.4],fR:[1.2,-5.4,1.4],hL:[-2.6,1,5],hR:[2.6,1,5]}),K2(.3,{sp:55,fL:[-1.2,-3.6,2.6],fR:[1.2,-3.6,2.6],hL:[-2.4,-1.4,4.2],hR:[2.4,-1.4,4.2]}),
   K2(1.15,{bp:360,mx:9,sp:55,fL:[-1.1,-3.2,3],fR:[1.1,-3.2,3],hL:[-1.8,1,4.4],hR:[1.8,1,4.4],e:'l'}),K2(1.45,{bp:360,mx:9.5,sp:10,...FP(FST),...HP(HDN)}),K2(1.75,{yaw:0,...HP(HOUT),sp:-6}),K2(2.4,{yaw:0,...HP(HOUT),hL:[-9,7.6,.8],hR:[9,7.6,.8]})]},
 23:{dur:3.4,keys:[K2(0,{yaw:0}),K2(.5,{...FP(KNEEL),sp:4}),K2(1.1,{...FP(KNEEL),...HP(HU(4.4)),sp:-18,ht:0}),K2(2.2,{...FP(KNEEL),...HP(HU(4.6)),sp:-20}),
   K2(2.7,{...FP(KNEEL),hL:[-.5,7,2.6],hR:[.5,7,2.6],pL:[-1,-.4,-.2],pR:[1,-.4,-.2],sp:24}),K2(3.4,{...FP(KNEEL),hL:[-.5,7,2.6],hR:[.5,7,2.6],pL:[-1,-.4,-.2],pR:[1,-.4,-.2],sp:30})]},
 24:{dur:2.4,keys:[K2(0,{yaw:0,hR:[2.8,6.2,3.4],pR:[1,-.4,0]}),K2(.25,{hR:[-1.3,5.2,2.3]}),K2(.45,{hR:[2.4,6.2,3.6]}),K2(.65,{hR:[-1.3,5.2,2.3]}),K2(.85,{hR:[2.4,6.4,3.6]}),
   K2(1.2,{hR:[4.6,9.4,6],fgR:1,hL:[-3.8,2.4,1.6],sp:-4}),K2(2.4,{hR:[4.8,9.6,6],fgR:1,hL:[-3.8,2.4,1.6],ht:8})]},
 25:{dur:2.6,keys:[K2(0,{yaw:15,hL:[1.7,4.3,2.1],hR:[-1.7,4.8,2],pL:[-1,-.6,0],pR:[1,-.6,0],sp:-4,...FP(FW(1.9))}),K2(.8,{ht:-10}),K2(1.4,{ht:10,sp:-6}),K2(2,{ht:0}),K2(2.6,{ht:0})]},
 26:{dur:2.6,keys:[K2(0,{yaw:25,hR:[2.4,9,.9],pR:[1,-.6,-.2],fgR:1,hL:[-5.8,6.6,4.8],fgL:1}),...steps(.3,2.4,.8,(i)=>({fL:[-1.2,-8.05,i%2?.8:-.3],fR:[1.2,-8.05,i%2?-.3:.8],mx:1+i*1.2,ht:i%2?-8:4})),K2(2.6,{mx:7})]},
 27:{dur:3.4,keys:[K2(0,{yaw:50}),K2(.8,{yaw:50,sp:-24,fL:[-.4,-1.6,7.4],fR:[.6,-1.1,7.6],hL:[-3.4,-1.6,-2.4],hR:[3.4,-1.6,-2.4],pL:[-.4,.2,1],pR:[.4,.2,1],ht:-26}),
   K2(3.4,{yaw:50,sp:-26,fL:[-.4,-1.6,7.4],fR:[.6,-1.1,7.6],hL:[-3.4,-1.6,-2.4],hR:[3.4,-1.6,-2.4],pL:[-.4,.2,1],pR:[.4,.2,1],ht:-30})]},
 28:{dur:3.6,keys:[K2(0,{yaw:90}),K2(.5,{bp:76,hL:[-3.4,6.4,6],hR:[3.4,6.4,6],pL:[-1,0,-.6],pR:[1,0,-.6],fL:[-1,-8.05,.2],fR:[1,-8.05,.2]}),
   ...steps(.9,3,1.4,(i)=>i%2?{bp:76,hL:[-3.4,6.4,6],hR:[3.4,6.4,6]}:{bp:84,hL:[-3.9,6.2,3.2],hR:[3.9,6.2,3.2]}),K2(3.1,{bp:76}),K2(3.6,{bp:0,...HP(HU(4.6))})]},
 29:{dur:2.4,prop:'puff',keys:[K2(0,{yaw:0,hL:[-1.9,7,6],hR:[1.9,7,6],fgL:1,fgR:1}),K2(.35,{hL:[-2,8.6,5.6],hR:[2,8.6,5.6]}),K2(.5,{hL:[-1.9,7,6],hR:[1.9,7,6]}),K2(.75,{hL:[-2,8.6,5.6],hR:[2,8.6,5.6]}),
   K2(.9,{hL:[-1.9,7,6],hR:[1.9,7,6]}),K2(1.3,{hR:[.6,8.8,2.4],pR:[1,-.6,0],hL:[-3.6,2,1.4],fgL:0}),K2(1.9,{hR:[.6,8.8,2.4],pR:[1,-.6,0],hL:[-3.6,2,1.4]}),K2(2.4,{hL:[-3.6,1.8,-.4],hR:[3.6,1.8,-.4],pL:[-1,0,-.4],pR:[1,0,-.4],fgL:0,fgR:0})]},
 30:{dur:2.4,keys:[K2(0,{yaw:0,...FP(FW(2.8,-7.7))}),K2(.35,{hL:[-6,9.6,.6],hR:[6,9.6,.6],pL:[-1,-1,0],pR:[1,-1,0],sp:8,...FP(FW(3,-7.3))}),K2(.8,{hL:[-6.2,9.8,.4],hR:[6.2,9.8,.4],sp:10}),
   K2(1.1,{hL:[-5.4,8.6,1],hR:[5.4,8.6,1],sp:4}),K2(1.5,{hL:[-6.2,9.8,.4],hR:[6.2,9.8,.4],sp:12,ht:0}),K2(2.4,{hL:[-6.2,9.8,.4],hR:[6.2,9.8,.4],sp:12})]},
 31:{dur:2.8,early:70,dir:1,keys:[K2(0,{yaw:90,sp:10}),K2(.25,{...FP(KNEEL),mx:3,sp:-14,...HP(HU(4.2))}),K2(.9,{...FP(KNEEL),mx:11,sp:-16,...HP(HU(4.4))}),K2(1.2,{...FP(KNEEL),mx:11.4,yaw:30,hR:[3,10.6,2.4],pR:[1,-.6,0],sp:0}),
   K2(1.45,{...FP(KNEEL),hR:[2.8,-3.6,3.4],sp:34,e:'l'}),K2(1.7,{...FP(KNEEL),hR:[3,8.6,2.4],sp:6}),K2(1.95,{...FP(KNEEL),hR:[2.8,-3.6,3.4],sp:34,e:'l'}),K2(2.4,{...FP(KNEEL),...HP(HU(4.6)),sp:-14}),K2(2.8,{...FP(KNEEL),...HP(HU(4.8)),sp:-16})]},
 32:{dur:2.4,keys:[K2(0,{yaw:30}),K2(.3,{sy:-360,jy:3,hL:[-1,5,3],hR:[1,5,3],e:'l',gr:0}),K2(.55,{sy:-360,jy:0,gr:1}),
   K2(.8,{hR:[8.6,12,2],fgR:1,hL:[2,7.8,2.2],pL:[-.4,-.6,1],sr:12,fL:[-1.6,-7.9,.4],fR:[.6,-8,-.6],ht:20}),K2(2.4,{hR:[8.6,12,2],fgR:1,hL:[2,7.8,2.2],pL:[-.4,-.6,1],sr:12,ht:20})]},
 33:{dur:3.2,keys:[K2(0,{yaw:0,hL:[-3.4,6,3.2],hR:[3.4,6,3.2],pL:[-1,-.6,0],pR:[1,-.6,0]}),
   ...steps(.1,3.1,.4,(i)=>{const s=[1,-1,1,-1][i%4],c=i%4<2;return{fL:c?[.4,-7.6,.6]:[-1.6,-8.05,s>0?.8:-.4],fR:c?[-.2,-8.05,-.4]:[1.6,-7.4,s>0?-.4:.8],sr:s*8,st:s*12,
    hL:[-3.4+s*.8,6+(c?1.4:0),3.2],hR:[3.4+s*.8,6+(c?0:1.4),3.2],jy:c?.5:0,mx:s*.8}})]},
 34:{dur:2.8,keys:[K2(0,{yaw:0}),...steps(.15,2.7,.6,(i)=>{const s=i%2?1:-1;return{hL:[s>0?2.2:-5.4,.8,s>0?2.6:-2.4],hR:[s>0?5.4:-2.2,.8,s>0?-2.4:2.6],pL:[-.4,0,-1],pR:[.4,0,-1],sr:-8*s,st:6*s,fL:[-1.2,-8.05+(s>0?.4:0),0],fR:[1.2,-8.05+(s<0?.4:0),0]}})]},
 35:{dur:2.8,keys:[K2(0,{yaw:0,hL:[-1.6,11.4,1.4],hR:[1.6,11.4,1.4]}),...steps(.1,2.7,.36,(i)=>({hL:[i%2?-.25:-1.8,11.4,1.4],hR:[i%2?.25:1.8,11.4,1.4],sy:-(i*26),fL:[-1.2,-8.05+(i%2?.5:0),0],fR:[1.2,-8.05+(i%2?0:.5),0]})),K2(2.8,{sy:-360,hL:[-1.6,11.4,1.4],hR:[1.6,11.4,1.4]})]},
 36:{dur:2,dir:1,keys:[K2(0,{yaw:80,hL:[-5,6,-1],hR:[5,6,2]}),K2(.35,{fR:[1.2,-6.4,-4],sp:6,hL:[-4.8,7,2],hR:[5,7,-2]}),K2(.6,{fR:[1.4,2.6,7],sp:-18,hL:[-6,8,-3],hR:[5,9,3],jy:1,e:'l'}),
   K2(.95,{fR:[1.3,-6.8,2.2],sp:0,jy:0}),K2(1.3,{...FP(FST),...HP(HU(4.6)),yaw:20}),K2(2,{...HP(HU(4.8)),yaw:0})]},
 37:{dur:3.2,dir:1,keys:[K2(0,{yaw:90}),...steps(.1,2.7,.6,(i)=>{const s=i%2;return{fL:[-.9,s?-7.4:-8.05,s?.8:-1.4],fR:[.9,s?-8.05:-7.4,s?-1.4:.8],mx:-1.1*i,hL:[-3.8,1.8,s?1.6:-.4],hR:[3.8,1.8,s?-.4:1.6],tL:s?.6:0,tR:s?0:.6}}),
   K2(2.9,{mx:-9,yaw:0,fL:[-.6,-7.3,.3],fR:[.6,-7.3,.3],hR:[.4,10.6,2],pR:[1,-.2,0],hL:[-4,2,1.4]}),K2(3.2,{mx:-9,yaw:0,fL:[-.6,-7.3,.3],fR:[.6,-7.3,.3],hR:[.4,10.6,2],pR:[1,-.2,0]})]},
 38:{dur:2.6,keys:[K2(0,{yaw:0,hL:[-1,9.3,2.7],hR:[1,9.3,2.7],pL:[-1,-.6,0],pR:[1,-.6,0]}),K2(.7,{st:-26}),K2(1.4,{st:22}),K2(1.8,{st:0,hR:[5,8.6,6.2],fgR:1,hL:[-3.6,1.2,1]}),K2(2.6,{hR:[5.2,8.8,6.2],fgR:1})]},
 39:{dur:3,keys:[K2(0,{yaw:35}),K2(.6,{fL:[-1.3,-4.6,-4.3],fR:[1.5,-4.4,3.8],kR:[.3,.4,1],sp:16,hR:[.9,7.2,3.2],pR:[1,-1,.2],hL:[-2.8,.6,3],pL:[-1,-.3,0],ht:-30}),
   K2(3,{fL:[-1.3,-4.6,-4.3],fR:[1.5,-4.4,3.8],kR:[.3,.4,1],sp:16,hR:[.9,7.2,3.2],pR:[1,-1,.2],hL:[-2.8,.6,3],pL:[-1,-.3,0],ht:-34})]},
 40:{dur:2.4,prop:'kiss',keys:[K2(0,{yaw:0}),K2(.25,{hR:[.4,8.5,2.5],pR:[1,-.4,0]}),K2(.55,{hR:[5.4,9.6,5.6]}),K2(.85,{hL:[-.4,8.5,2.5],pL:[-1,-.4,0],hR:P0.hR}),K2(1.15,{hL:[-5.4,9.6,5.6]}),
   K2(1.45,{hL:[-.3,8.5,2.5],hR:[.3,8.5,2.5]}),K2(1.8,{hL:[-6.2,10.4,4.6],hR:[6.2,10.4,4.6]}),K2(2.4,{hL:[-6.4,10.6,4.4],hR:[6.4,10.6,4.4]})]},
 41:{dur:2,keys:[K2(0,{yaw:0}),K2(.2,{fL:[-1.3,-5.8,1],fR:[1.3,-5.8,1],sp:18,hL:[-3.4,2,-2],hR:[3.4,2,-2]}),K2(.32,{gr:0,jy:1}),K2(.8,{gr:0,jy:7.4,sy:-720,hL:[-.8,5.6,2.4],hR:[.8,5.6,2.4],pL:[-1,-.5,0],pR:[1,-.5,0],fL:[-.7,-7.8,0],fR:[.7,-7.8,0],sp:0,e:'l'}),
   K2(1.15,{gr:0,jy:0,sy:-720,fL:[-1.5,-6.8,.6],fR:[1.5,-6.8,.6]}),K2(1.3,{gr:1,...FP(FW(2.2)),sp:-4,...HP(HU(5.4))}),K2(2,{...HP(HU(5.6))})]},
 42:{dur:3.2,keys:[K2(0,{yaw:0,...HP(HOUT)}),K2(.45,{yaw:60,sp:-10,...HP(HU(5))}),K2(1.1,{bp:-86,sp:0,...HP(HOUT),hL:[-9,7.6,-.6],hR:[9,7.6,-.6],fL:[-2.2,-7.6,1],fR:[2.2,-7.6,1]}),
   K2(2,{bp:-88,hL:[-9.2,8,-.8],hR:[9.2,8,-.8],fL:[-2.6,-7.6,1.4],fR:[2.6,-7.4,2.2]}),K2(3.2,{bp:-88,hL:[-9.2,8.2,-.8],hR:[9.2,8.2,-.8],fL:[-2.6,-7.6,1.4],fR:[2.6,-7.6,1.2]})]}};
const N_CELX=12+Object.keys(CELX).length;
// quadros completos (cada chave herda da anterior)
for(const id in CELX){const C=CELX[id];let prev={...P0};C.full=C.keys.map(([t,o])=>{const f={...prev,...o};delete f.e;prev=f;return{t,f,e:o.e}});if(C.full[0].t>0)C.full.unshift({t:0,f:{...P0,yaw:C.full[0].f.yaw}})}
const sstep=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
function celSample(C,t){const F=C.full;if(t<=F[0].t)return F[0].f;const L=F[F.length-1];if(t>=L.t)return L.f;
 let i=0;while(i<F.length-1&&F[i+1].t<=t)i++;const a=F[i],b=F[i+1],k=(t-a.t)/Math.max(1e-4,b.t-a.t),e=b.e==='l'?Math.min(1,Math.max(0,k)):sstep(k),o={};
 for(const key of PF){const x=a.f[key],y=b.f[key];if(Array.isArray(x))o[key]=[x[0]+(y[0]-x[0])*e,x[1]+(y[1]-x[1])*e,x[2]+(y[2]-x[2])*e];else if(key==='gr')o[key]=k<.5?x:y;else o[key]=x+(y-x)*e}
 return o}

/* ---------- o boneco ---------- */
function rigPose(S){// pontos em coordenadas do corpo (Y para cima, Z para a frente, X para a direita do jogador), ainda sem o giro de câmera
 const sp=p=>rZ(rX(rY(p,S.st),S.sp),S.sr);// tronco (em torno do quadril)
 const ch=p=>sp(p);
 const shL=ch([-RIG.sh,RIG.shY,0]),shR=ch([RIG.sh,RIG.shY,0]);
 const poleW=(p,base)=>vnrm(vsub(sp(vadd(base,p)),sp(base)));
 const hLt=ch(S.hL),hRt=ch(S.hR);
 const [eL,hL]=ik3(shL,hLt,RIG.ua,RIG.fa,poleW(S.pL,[-RIG.sh,RIG.shY,0])),[eR,hR]=ik3(shR,hRt,RIG.ua,RIG.fa,poleW(S.pR,[RIG.sh,RIG.shY,0]));
 const hpL=[-RIG.hip,0,0],hpR=[RIG.hip,0,0];
 const [kL,fL]=ik3(hpL,S.fL,RIG.th,RIG.sn,vnrm(S.kL)),[kR,fR]=ik3(hpR,S.fR,RIG.th,RIG.sn,vnrm(S.kR));
 const P={shL,shR,eL,eR,hL,hR,hpL,hpR,kL,kR,fL,fR,head:ch([0,RIG.headY,.2]),tB:ch([0,.4,0]),tT:ch([0,7.4,0]),pB:[0,-1.8,0],pT:[0,1.9,0],
  cX:ch([1,0,0]),cZ:ch([0,0,1]),cO:ch([0,0,0]),neck:ch([0,7.6,0]),toeL:[0,0,1],toeR:[0,0,1]};
 P.cX=vsub(P.cX,P.cO);P.cZ=vsub(P.cZ,P.cO);
 // corpo inteiro: mortal (X) e estrela (Z) em torno do centro de massa
 const body=p=>{let q=vsub(p,RIG.COM);q=rX(q,S.bp);q=rZ(q,S.br);return vadd(q,RIG.COM)};
 const bodyV=p=>rZ(rX(p,S.bp),S.br);
 for(const k of['shL','shR','eL','eR','hL','hR','hpL','hpR','kL','kR','fL','fR','head','tB','tT','pB','pT','neck'])P[k]=body(P[k]);
 P.cX=bodyV(P.cX);P.cZ=bodyV(P.cZ);P.pX=bodyV([1,0,0]);P.pZ=bodyV([0,0,1]);P.up=bodyV([0,1,0]);P.toeL=bodyV([S.tL||0,-(S.tL||0)*.4,1]);P.toeR=bodyV([S.tR||0,-(S.tR||0)*.4,1]);
 // chão: o ponto mais baixo encosta na grama (no ar, sem chão: usa o corpo antes do giro)
 let lo;const low=Q=>Math.min(Q.fL[1]-.62,Q.fR[1]-.62,Q.kL[1]-.85,Q.kR[1]-.85,Q.hL[1]-.6,Q.hR[1]-.6,Q.eL[1]-.75,Q.eR[1]-.75,Q.head[1]-RIG.hr,Q.pB[1]-1.6,Q.tT[1]-1.6,Q.tB[1]-1.5);
 if(S.gr>=.5)lo=low(P);else{const U=rigPose({...S,bp:0,br:0,gr:1});lo=U._lo}
 P._lo=lo;const dy=-lo+(S.jy||0);for(const k of['shL','shR','eL','eR','hL','hR','hpL','hpR','kL','kR','fL','fR','head','tB','tT','pB','pT','neck'])P[k]=[P[k][0],P[k][1]+dy,P[k][2]];
 return P}
// projeção: ψ = giro em relação à câmera (0 = de frente para a câmera, 90 = olhando para a direita da tela)
function rigProj(p,psi,u){const c=Math.cos(psi*DR3),s=Math.sin(psi*DR3);return[(-p[0]*c+p[2]*s)*u,-p[1]*u,p[2]*c-p[0]*s]}
const rigDir=(v,psi)=>{const c=Math.cos(psi*DR3),s=Math.sin(psi*DR3);return[-v[0]*c+v[2]*s,-v[1],v[2]*c-v[0]*s]};
let RIG_PROP=null;
function rigDraw(p,kit,sx,sy,u,S,C,t){
 const psi=S.yaw+S.sy,P=rigPose(S),R=(k)=>rigProj(P[k],psi,u),O={};for(const k of['shL','shR','eL','eR','hL','hR','hpL','hpR','kL','kR','fL','fR','head','tB','tT','pB','pT','neck'])O[k]=R(k);
 const gk=p.role===0,ref=p.role===9,K=kit;const shirt=p.bib?'#c6f432':gk?kit.gk:K.c1,trim=gk?'#222':K.c2,shorts=gk?'#222':(K.sh||(K.c2==='#ffffff'||K.c2==='#f4f4f4'?'#f2f2f2':K.c2));
 const skin=SKIN[p.skin]||SKIN[1],sock=gk?'#eeeeee':(K.so||K.c1),boot=BOOTS[p.bc|0]||BOOTS[0],sleeve=!gk&&K.pat==='sleeves'?K.c2:shirt,glove=(p.gl|0)>0&&!gk?(typeof GLOVES!=='undefined'&&GLOVES[p.gl|0]||'#15171b'):null;
 // sombra
 const air=Math.max(0,S.jy||0),cx=(O.pB[0]+O.pT[0])/2;ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(sx+cx,sy,Math.max(1.6,4.6-air*.25)*u,Math.max(1.6,4.6-air*.25)*u*(cam.sa||.5),0,0,7);ctx.fill();
 ctx.save();ctx.translate(sx,sy);ctx.lineCap='round';ctx.lineJoin='round';
 const parts=[];
 // pernas
 for(const[s,h,k,f,toe]of[[-1,'hpL','kL','fL','toeL'],[1,'hpR','kR','fR','toeR']]){const H=O[h],Kn=O[k],F=O[f];
  parts.push({z:(H[2]+Kn[2]+F[2])/3-.2,leg:1,d:()=>{ctx.strokeStyle=skin;ctx.lineWidth=1.75*u;ctx.beginPath();ctx.moveTo(H[0],H[1]);ctx.lineTo(Kn[0],Kn[1]);ctx.lineTo(F[0],F[1]);ctx.stroke();
   ctx.strokeStyle=sock;ctx.lineWidth=1.9*u;ctx.beginPath();const a=p.so===1?.86:p.so===2?.55:.22;if(p.so===1){ctx.moveTo(H[0]+(Kn[0]-H[0])*a,H[1]+(Kn[1]-H[1])*a);ctx.lineTo(Kn[0],Kn[1])}else ctx.moveTo(Kn[0]+(F[0]-Kn[0])*a,Kn[1]+(F[1]-Kn[1])*a);ctx.lineTo(F[0],F[1]);ctx.stroke();
   const fd=rigDir(P[toe],psi),hz=Math.hypot(fd[0],fd[1]);
   if(Math.abs(fd[0])>.42*Math.max(hz,.01)||Math.abs(S.bp)>40||Math.abs(S.br)>40){const dir=fd[0]>=0?1:-1;drawBoot(F[0],F[1],dir,u,boot,Math.atan2(fd[1]*dir,fd[0]*dir))}
   else drawBootFB(F[0],F[1],u,boot,fd[2]>=0?'f':'b',s)}})}
 // calção e tronco: cilindros elípticos
 const cyl=(B,T,ax,az,a,b)=>{const xs=rigDir(ax,psi),zs=rigDir(az,psi);return Math.max(.6,Math.hypot(a*xs[0],b*zs[0]))};
 const capsule=(B,T,hw,r,fill,line,deco)=>{const dx=T[0]-B[0],dy=T[1]-B[1],L=Math.hypot(dx,dy),an=Math.atan2(dx,-dy);ctx.save();ctx.translate((B[0]+T[0])/2,(B[1]+T[1])/2);ctx.rotate(an);
  const w=hw*2*u,h=Math.max(L,hw*.9*u);ctx.fillStyle=fill;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(-w/2,-h/2,w,h,Math.min(r*u,w/2,h/2));else ctx.rect(-w/2,-h/2,w,h);ctx.fill();if(deco)deco(w,h);
  if(line){ctx.strokeStyle=line;ctx.lineWidth=.6*u;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(-w/2,-h/2,w,h,Math.min(r*u,w/2,h/2));else ctx.rect(-w/2,-h/2,w,h);ctx.stroke()}ctx.restore()};
 const sw=cyl(O.pB,O.pT,P.pX,P.pZ,2.8,1.9),tw=cyl(O.tB,O.tT,P.cX,P.cZ,3.2,1.7);
 const front=rigDir(P.cZ,psi)[2],sideX=rigDir(P.cZ,psi)[0];
 parts.push({z:(O.pB[2]+O.pT[2])/2-.1,d:()=>capsule(O.pB,O.pT,sw,.8,shorts,null)});
 parts.push({z:(O.tB[2]+O.tT[2])/2,torso:1,d:()=>{
  if(front>.3&&!ref)drawHeadAt('b');
  capsule([O.tB[0],O.tB[1]+.4*u],[O.tT[0],O.tT[1]-.3*u],tw,1.4,shirt,trim,(w,h)=>{
   if(!gk&&K.pat&&K.pat!=='plain'&&K.pat!=='sleeves'){ctx.save();ctx.beginPath();if(ctx.roundRect)ctx.roundRect(-w/2,-h/2,w,h,1.4*u);else ctx.rect(-w/2,-h/2,w,h);ctx.clip();torsoPattern(K,-w/2,-h/2,w,h,u);ctx.restore()}
   ctx.strokeStyle=trim;ctx.lineWidth=.55*u;ctx.beginPath();ctx.moveTo(-1.2*u,-h/2+.25*u);ctx.lineTo(1.2*u,-h/2+.25*u);ctx.stroke();
   if(u>1.6&&!ref){const lt=lightC(shirt);ctx.fillStyle=lt?'#1a1a1a':'#ffffff';ctx.textAlign='center';ctx.textBaseline='alphabetic';
    if(front<-.35){ctx.font=`800 ${3.9*u}px 'Barlow Condensed',sans-serif`;ctx.fillText(p.num,0,h*.18)}
    else if(Math.abs(sideX)>.78&&Math.abs(front)<.6){ctx.font=`800 ${2.6*u}px 'Barlow Condensed',sans-serif`;ctx.fillText(p.num,0,h*.05)}}
   if(u>1.1&&!ref&&front>.35){const im=crestImg(kit.logo);if(im){const cs=Math.max(1.55*u,2.6);ctx.drawImage(im,w*.17,-h/2+.8*u,cs,cs)}}})}});
 // braços
 for(const[s,sh,e,h,fg]of[[-1,'shL','eL','hL','fgL'],[1,'shR','eR','hR','fgR']]){const A=O[sh],E=O[e],Hn=O[h];
  parts.push({z:(E[2]*.6+Hn[2]*.4)+(Math.abs(E[2])<.3&&Math.abs(Hn[2])<.3?-.05:0),d:()=>{ctx.strokeStyle=skin;ctx.lineWidth=1.45*u;ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(E[0],E[1]);ctx.lineTo(Hn[0],Hn[1]);ctx.stroke();
   ctx.strokeStyle=ref?'#151515':sleeve;ctx.lineWidth=1.7*u;ctx.beginPath();ctx.moveTo(A[0],A[1]);if(p.sl||gk){ctx.lineTo(E[0],E[1]);ctx.lineTo(Hn[0]-(Hn[0]-E[0])*.14,Hn[1]-(Hn[1]-E[1])*.14)}else ctx.lineTo(A[0]+(E[0]-A[0])*.62,A[1]+(E[1]-A[1])*.62);ctx.stroke();
   if(p.cap&&s===-1){ctx.strokeStyle='#ffd23f';ctx.lineWidth=2.15*u;ctx.beginPath();ctx.moveTo(A[0]+(E[0]-A[0])*.3,A[1]+(E[1]-A[1])*.3);ctx.lineTo(A[0]+(E[0]-A[0])*.55,A[1]+(E[1]-A[1])*.55);ctx.stroke()}
   if(S[fg]>.5){const dx=Hn[0]-E[0],dy=Hn[1]-E[1],l=Math.hypot(dx,dy)||1;ctx.strokeStyle=glove||skin;ctx.lineWidth=.5*u;ctx.beginPath();ctx.moveTo(Hn[0],Hn[1]);ctx.lineTo(Hn[0]+dx/l*1.1*u,Hn[1]+dy/l*1.1*u);ctx.stroke()}
   ctx.fillStyle=glove||skin;ctx.beginPath();ctx.arc(Hn[0],Hn[1],(glove?.86:.72)*u,0,7);ctx.fill()}})}
 // cabeça
 const hpsi=psi+S.st+S.ht;
 function drawHeadAt(layer){const Hd=O.head,an=Math.atan2(O.tT[0]-O.tB[0],-(O.tT[1]-O.tB[1]));const a=((hpsi%360)+360)%360,fv=a<=50||a>=310,bv=a>=130&&a<=230,view=fv?'f':bv?'b':'s';
  const pv=p._view,prev=typeof H3CUR!=='undefined'?H3CUR:null;p._view=view;if(isH3(p.hs))H3CUR={p,yaw:((Math.round(a/45)*45)%360+360)%360};
  ctx.save();ctx.translate(Hd[0],Hd[1]+.15*u);ctx.rotate(an);
  try{if(layer==='b')drawHeadImg(p,0,0,2.05*u,'f','b');else{const dir=Math.sin(hpsi*DR3)>=0?1:-1;if((view==='s'&&u<2.4&&!isH3(p.hs))||!drawHeadImg(p,0,0,2.05*u,view==='s'?'f':view,'h'))drawHead(dir*.3*u,0,2.05*u,dir,p)}}
  finally{ctx.restore();p._view=pv;if(typeof H3CUR!=='undefined')H3CUR=prev}}
 parts.push({z:Math.max(O.head[2]+.25,(O.tB[2]+O.tT[2])/2+.02),d:()=>drawHeadAt('h')});
 // ordem: pernas, depois o resto por profundidade
 const legs=parts.filter(q=>q.leg).sort((a,b)=>a.z-b.z),rest=parts.filter(q=>!q.leg).sort((a,b)=>a.z-b.z);
 for(const q of legs)q.d();for(const q of rest)q.d();
 if(C&&C.prop)celProp(C.prop,t,O,u,P,psi,S);
 ctx.restore()}
// enfeites: arco e flecha, fumaça do dedo, beijos
function celProp(k,t,O,u){
 if(k==='bow'&&t<2.05){const H=O.hL,R=O.hR,top=[H[0]+.2*u,H[1]-4.4*u],bot=[H[0]+.2*u,H[1]+4.4*u];ctx.strokeStyle='#6b4226';ctx.lineWidth=.55*u;ctx.beginPath();ctx.moveTo(top[0],top[1]);ctx.quadraticCurveTo(H[0]-2.2*u*Math.sign(R[0]-H[0]||1),H[1],bot[0],bot[1]);ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=.18*u;ctx.beginPath();ctx.moveTo(top[0],top[1]);ctx.lineTo(R[0],R[1]);ctx.lineTo(bot[0],bot[1]);ctx.stroke()}
 if(k==='bow'&&t>=2.05&&t<2.7){const H=O.hL,d=(t-2.05)*60*u,dir=Math.sign(H[0]-O.hR[0])||1;ctx.strokeStyle='#e8e2d0';ctx.lineWidth=.3*u;ctx.beginPath();ctx.moveTo(H[0]+dir*d,H[1]);ctx.lineTo(H[0]+dir*(d+3*u),H[1]);ctx.stroke()}
 if(k==='puff'&&t>1.3&&t<2.2){const H=O.hR,f=(t-1.3)/.9;for(let i=0;i<3;i++){ctx.fillStyle=`rgba(240,240,240,${.55*(1-f)})`;ctx.beginPath();ctx.arc(H[0]+(i-1)*.6*u,H[1]-(1.4+f*3+i)*u,(.5+f*.8)*u,0,7);ctx.fill()}}
 if(k==='kiss')for(const[t0,hk]of[[.5,'hR'],[1.1,'hL'],[1.75,'hR'],[1.75,'hL']]){const f=(t-t0)/.8;if(f<0||f>1)continue;const H=O[hk],x=H[0]+(hk==='hR'?1:-1)*f*3*u,y=H[1]-f*5*u,r=(.6+f*.5)*u;ctx.globalAlpha=1-f;ctx.fillStyle='#ff3b5c';ctx.beginPath();ctx.moveTo(x,y+r*1.1);ctx.bezierCurveTo(x-r*2,y-r*.4,x-r*.9,y-r*1.8,x,y-r*.6);ctx.bezierCurveTo(x+r*.9,y-r*1.8,x+r*2,y-r*.4,x,y+r*1.1);ctx.fill();ctx.globalAlpha=1}}
// estado do esqueleto num instante (com espelho para quem corre para a esquerda da tela)
function celState(C,t,side){const S={...celSample(C,t)};if(side<0&&C.dir){S.yaw=-S.yaw;S.sy=-S.sy;S.mx=-S.mx;S.br=-S.br}return S}
const CEL_POSE0=100;
{const _dm=drawMan;drawMan=function(p,kit,sx,sy,k,dirO){const pose=p.pose|0,C=pose>CEL_POSE0&&CELX[pose-CEL_POSE0];if(!C||p.suit)return _dm(p,kit,sx,sy,k,dirO);
 const S=celState(C,p.poseT||0,p._cside||1);if(p._cyaw!=null)S.yaw+=p._cyaw;
 const prevB=typeof BOOT_CUR!=='undefined'?BOOT_CUR:null;try{if(typeof BOOT_CUR!=='undefined')BOOT_CUR=p.role===9?null:(p.bc|0);
  if(p.pid==='me'&&M&&!M.demo&&typeof meBody==='function'){if(p._bsM!==M){p._bsM=M;p._bs=(HB.k==='pc'||(M.pro&&M.pro===p))?meBody():null}const b=p._bs;if(b){ctx.save();ctx.translate(sx,sy);ctx.scale(b.ws,b.hs);ctx.translate(-sx,-sy);try{return rigDraw(p,kit,sx+(p._cmx||0),sy,k,S,C,p.poseT||0)}finally{ctx.restore()}}}
  return rigDraw(p,kit,sx+(p._cmx||0),sy,k,S,C,p.poseT||0)}finally{if(typeof BOOT_CUR!=='undefined')BOOT_CUR=prevB}}}

/* ---------- na partida ---------- */
// número da comemoração aceita os novos
ACT.pcCel=v=>{PCF.cel=clamp(+v,1,N_CELX);pcEditor()};
ACT.pcSpin_cel=v=>{PCF.cel=((PCF.cel-1+(+v)+N_CELX)%N_CELX)+1;pcEditor()};
{const _pl=plook;plook=function(w,id){const r=_pl(w,id);try{if(r&&id!=='me'&&r.cel){const h=nameHash(String(id)+'cel');if(h%3===0)r.cel=1+(h>>3)%N_CELX}}catch(e){}return r}}
{const _c=celebrate;celebrate=function(dt){const C=M.cel,s=C&&C.p;const X=s&&C.type>=CELX0&&CELX[C.type];
 if(X&&C.ph===0&&X.early){const dd=hyp(C.tx-s.x,C.ty-s.y);if(dd<X.early&&C.t>.25){C.ph=1;s.poseT=0;C.a=Math.atan2(s.vy,s.vx)}}
 if(X&&C.ph===0&&!C._sd){const v=(s.vx||0)*(cam.rx||1)+(s.vy||0)*(cam.ry||0);C._side=v>=0?1:-1}
 _c(dt);
 if(!X||!s)return;
 if(C.ph===1){if(!C._sd){C._sd=1;s._cside=C._side||1;C._lx=0;C._lz=0;s.poseT=Math.min(s.poseT,dt)}
  s.pose=CEL_POSE0+C.type;const S=celState(X,s.poseT,s._cside),dmx=S.mx-C._lx,dmz=S.mz-C._lz;C._lx=S.mx;C._lz=S.mz;
  s.x=clamp(s.x+dmx*(cam.rx||1)-dmz*(cam.fxh||0),-20,W+20);s.y=clamp(s.y+dmx*(cam.ry||0)-dmz*(cam.fyh||-1),-20,H+20);
  // olha para a câmera quando a coreografia pede
  s.fx=-(cam.fxh||0);s.fy=-(cam.fyh||-1)}}}
// o gol espera a comemoração acabar
{const _st=step;step=function(dt){const r=_st(dt);try{if(M&&!M.demo&&M.state==='goal'&&M.cel&&M.cel.p&&M.cel.type>=CELX0&&CELX[M.cel.type]&&!M.replay){const C=M.cel,X=CELX[C.type],s=C.p;
  const left=C.ph===0?X.dur+.3:X.dur-(s.poseT||0);if(left>0)M.stateT=Math.min(M.stateT,3.45)}}catch(e){}return r}}
{const _cs=celebStart;celebStart=function(sc,att){_cs(sc,att);if(sc){sc._cside=1;sc._cmx=0}}}

/* ---------- desenhar em outro canvas (prévias do editor) ---------- */
const CTXM=['save','restore','translate','rotate','scale','setTransform','transform','resetTransform','beginPath','closePath','moveTo','lineTo','quadraticCurveTo','bezierCurveTo','arc','arcTo','ellipse','rect','roundRect','fill','stroke','clip','fillRect','strokeRect','clearRect','drawImage','fillText','strokeText','measureText','createLinearGradient','createRadialGradient','createPattern','setLineDash','getLineDash','getTransform'];
const CTXP=['fillStyle','strokeStyle','lineWidth','lineCap','lineJoin','globalAlpha','font','textAlign','textBaseline','globalCompositeOperation','shadowColor','shadowBlur','shadowOffsetX','shadowOffsetY','filter','miterLimit','lineDashOffset','imageSmoothingEnabled'];
function withCtx(g,fn){if(g===ctx)return fn();for(const m of CTXM)if(typeof g[m]==='function')ctx[m]=g[m].bind(g);for(const k of CTXP)Object.defineProperty(ctx,k,{configurable:true,get(){return g[k]},set(v){g[k]=v}});
 try{return fn()}finally{for(const m of CTXM)delete ctx[m];for(const k of CTXP)delete ctx[k]}}
// ator do editor a partir do visual escolhido
function celActor(b,num){return{team:0,role:1,skin:b.sk|0,hair:b.hc|0,hs:b.hs|0,bd:b.bd|0,ey:b.ey|0,fc:b.fc==null?-1:b.fc,gl:b.gl|0,sl:b.sl|0,so:b.so|0,tu:b.tu|0,bc:b.bc|0,num:num||10,nm:'',
 x:0,y:0,vx:0,vy:0,fx:1,fy:0,ph:0,pose:0,poseT:0,stun:0,slide:0,down:0,_view:'f',actor:true}}
// desenha uma comemoração (nova ou antiga) num canvas, no instante t (segundos)
function celFrame(g,Wc,Hc,b,kit,cel,t,o={}){const p=celActor(b,o.num);const X=CELX[cel];const u=o.u||Hc/27;
 g.save();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,g.canvas.width,g.canvas.height);g.restore();
 withCtx(g,()=>{const sx=Wc/2,sy=Hc*.9;
  if(X){const dur=X.dur+.6,tt=t%dur,S=celState(X,Math.min(tt,X.dur),1);let mx=S.mx;const lim=Wc/(2*u)-5;if(Math.abs(mx)>lim)mx=Math.sign(mx)*lim;p.pose=CEL_POSE0+cel;p.poseT=Math.min(tt,X.dur);p._cmx=mx*u-(X.dir?0:0);
   if(X.dir&&Math.abs(S.mx)>0){p._cmx=(S.mx-(celState(X,X.dur,1).mx)/2)*u;p._cmx=clamp(p._cmx,-lim*u,lim*u)}
   drawMan(p,kit,sx,sy,u,null)}
  else{const T=cel,tt=t%3.2;p.pose=T>7?13+T:T;p.poseT=tt;if(T===1){p.vx=60*Math.cos(tt*2);p.vy=0;p.fx=Math.cos(tt*2)>=0?1:-1}p.fx=1;p._view='s';drawMan(p,kit,sx,sy,u,1)}});
}

/* ---------- nomes e descrições ---------- */
[[13,'Embala o bebê','Rock the baby','Mece al bebé','Berce le bébé','Culla il bebè','Baby wiegen','Caminha devagar com os braços em concha, balançando o bebê de um lado para o outro.','Walks slowly with cradled arms, rocking the baby side to side.','Camina despacio con los brazos en cuna, meciendo al bebé.','Marche lentement, bras en berceau, en berçant le bébé.','Cammina piano con le braccia a culla, cullando il bebè.','Geht langsam mit gewiegten Armen und schaukelt das Baby.'],
 [14,'Não estou ouvindo','Can’t hear you','No os oigo','Je n’entends rien','Non vi sento','Ich hör nichts','Põe a mão em concha na orelha e passeia na frente da torcida pedindo mais barulho.','Cups a hand to the ear and strolls past the fans asking for more noise.','Se lleva la mano a la oreja y pasea pidiendo más ruido.','Main à l’oreille, il longe la tribune pour réclamer plus de bruit.','Mano all’orecchio, passeggia chiedendo più rumore.','Hand ans Ohr, schlendert vor den Fans und fordert mehr Lärm.'],
 [15,'Calma, calma','Calm down','Calma, calma','Du calme','Calma, calma','Ganz ruhig','Abaixa as mãos devagar várias vezes, pedindo calma para todo mundo.','Lowers both hands slowly again and again, telling everyone to calm down.','Baja las manos despacio una y otra vez pidiendo calma.','Abaisse lentement les mains encore et encore pour calmer tout le monde.','Abbassa le mani lentamente più volte chiedendo calma.','Senkt die Hände immer wieder langsam: alle mal ruhig.'],
 [16,'Estátua','Statue','Estatua','Statue','Statua','Statue','Para, estufa o peito e fica imóvel, sem expressão, encarando a câmera.','Stops, puffs out the chest and stands perfectly still, staring at the camera.','Se detiene, saca pecho y queda inmóvil mirando a la cámara.','S’arrête, bombe le torse et reste immobile face à la caméra.','Si ferma, petto in fuori, immobile a fissare la telecamera.','Bleibt stehen, Brust raus, regungslos in die Kamera starrend.'],
 [17,'Arqueiro','Archer','Arquero','Archer','Arciere','Bogenschütze','Arma o arco, mira com calma, puxa a corda e dispara a flecha para a torcida.','Draws the bow, takes calm aim, pulls the string and fires the arrow into the crowd.','Tensa el arco, apunta con calma y dispara la flecha a la grada.','Bande l’arc, vise calmement et décoche la flèche vers la tribune.','Tende l’arco, mira con calma e scocca la freccia verso la curva.','Spannt den Bogen, zielt ruhig und schießt den Pfeil in die Kurve.'],
 [18,'Dab','Dab','Dab','Dab','Dab','Dab','Esconde o rosto no cotovelo e estica o outro braço na diagonal.','Tucks the face into one elbow and stretches the other arm diagonally.','Esconde la cara en el codo y estira el otro brazo en diagonal.','Cache le visage dans le coude et tend l’autre bras en diagonale.','Nasconde il viso nel gomito e allunga l’altro braccio in diagonale.','Gesicht in die Armbeuge, der andere Arm schräg nach oben.'],
 [19,'Samba','Samba','Samba','Samba','Samba','Samba','Samba no pé: passinhos rápidos, quadril solto e braços no ritmo.','Samba steps: quick footwork, loose hips and arms on the beat.','Samba: pasos rápidos, cadera suelta y brazos al ritmo.','Samba : petits pas rapides, hanches souples et bras en rythme.','Samba: passi veloci, fianchi sciolti e braccia a ritmo.','Samba: schnelle Schritte, lockere Hüfte, Arme im Takt.'],
 [20,'Mergulho de peito','Belly dive','Plancha de pecho','Plongeon','Tuffo di pancia','Bauchklatscher','Corre, mergulha de peito na grama e desliza de braços abertos.','Runs, dives chest-first onto the grass and slides with arms stretched out.','Corre, se lanza de pecho al césped y se desliza con los brazos estirados.','Court, plonge sur le ventre et glisse bras tendus.','Corre, si tuffa di pancia sull’erba e scivola a braccia tese.','Läuft, springt bäuchlings ins Gras und rutscht mit ausgestreckten Armen.'],
 [21,'Estrela e mortal','Cartwheel & backflip','Rueda y mortal','Roue et salto arrière','Ruota e salto mortale','Rad und Salto','Faz uma estrela, pega impulso e emenda um mortal para trás, caindo de braços para o alto.','Turns a cartwheel, springs off and lands a backflip with arms raised.','Hace la rueda, toma impulso y clava un mortal hacia atrás.','Fait la roue, prend son élan et enchaîne un salto arrière.','Fa la ruota, prende lo slancio e chiude con un salto mortale.','Schlägt ein Rad, nimmt Schwung und landet einen Rückwärtssalto.'],
 [22,'Cambalhota','Forward roll','Voltereta','Roulade','Capriola','Purzelbaum','Dá uma cambalhota para a frente na grama e levanta de braços abertos.','Rolls forward on the grass and pops up with arms wide open.','Da una voltereta en el césped y se levanta con los brazos abiertos.','Fait une roulade avant et se relève bras ouverts.','Fa una capriola in avanti e si rialza a braccia aperte.','Rollt vorwärts übers Gras und springt mit offenen Armen auf.'],
 [23,'Prece de joelhos','Kneeling prayer','Rezo de rodillas','Prière à genoux','Preghiera in ginocchio','Kniendes Gebet','Cai de joelhos, ergue os braços olhando para o céu e termina com as mãos juntas, agradecendo.','Drops to the knees, raises the arms to the sky and ends with hands together in thanks.','Cae de rodillas, alza los brazos al cielo y acaba con las manos juntas.','Tombe à genoux, lève les bras au ciel et finit mains jointes.','Cade in ginocchio, alza le braccia al cielo e chiude a mani giunte.','Fällt auf die Knie, Arme zum Himmel, am Ende die Hände gefaltet.'],
 [24,'Bate no peito','Chest thump','Golpe en el pecho','Coup sur le cœur','Pugno sul petto','Brust klopfen','Bate o punho no coração duas vezes e aponta para a torcida.','Thumps the fist on the heart twice and points to the fans.','Se golpea el corazón dos veces y señala a la grada.','Frappe deux fois sur le cœur et pointe vers les supporters.','Si batte due volte il cuore e indica i tifosi.','Klopft zweimal aufs Herz und zeigt auf die Fans.'],
 [25,'Braços cruzados','Arms folded','Brazos cruzados','Bras croisés','Braccia conserte','Verschränkte Arme','Cruza os braços, levanta o queixo e acena com a cabeça, todo confiante.','Folds the arms, lifts the chin and nods, full of confidence.','Cruza los brazos, levanta la barbilla y asiente, muy seguro.','Croise les bras, lève le menton et hoche la tête, sûr de lui.','Incrocia le braccia, mento alto e annuisce, sicuro di sé.','Verschränkt die Arme, Kinn hoch, nickt selbstbewusst.'],
 [26,'Me liga','Call me','Llámame','Appelle-moi','Chiamami','Ruf mich an','Faz o telefone com a mão na orelha e caminha apontando para a torcida.','Makes a phone with the hand at the ear and walks along pointing at the fans.','Hace el teléfono con la mano y camina señalando a la grada.','Mime le téléphone à l’oreille et longe la tribune en pointant.','Fa il telefono con la mano e cammina indicando i tifosi.','Macht das Telefon am Ohr und zeigt beim Gehen auf die Fans.'],
 [27,'Sentado relaxado','Chilling on the grass','Sentado relajado','Assis tranquille','Seduto rilassato','Entspannt sitzen','Senta na grama, cruza as pernas e se apoia nas mãos como se estivesse na praia.','Sits on the grass, crosses the legs and leans back on the hands like at the beach.','Se sienta en el césped, cruza las piernas y se apoya en las manos.','S’assoit sur la pelouse, jambes croisées, appuyé sur les mains.','Si siede sull’erba, gambe incrociate, appoggiato sulle mani.','Setzt sich ins Gras, Beine gekreuzt, auf die Hände gestützt.'],
 [28,'Flexões','Push-ups','Flexiones','Pompes','Flessioni','Liegestütze','Deita na grama e faz três flexões caprichadas antes de levantar.','Hits the deck for three proper push-ups before jumping back up.','Se tumba y hace tres flexiones antes de levantarse.','Se met au sol pour trois pompes avant de se relever.','Si sdraia e fa tre flessioni prima di rialzarsi.','Legt sich hin, macht drei saubere Liegestütze und steht auf.'],
 [29,'Pistoleiro','Gunslinger','Pistolero','Pistolero','Pistolero','Revolverheld','Dispara com os dedos, sopra a fumaça do dedo e guarda as armas na cintura.','Fires finger guns, blows the smoke off and holsters them at the hips.','Dispara con los dedos, sopla el humo y enfunda en la cintura.','Tire avec les doigts, souffle la fumée et rengaine.','Spara con le dita, soffia il fumo e rinfodera.','Schießt mit den Fingern, pustet den Rauch weg, steckt sie ein.'],
 [30,'Força total','Double biceps','Fuerza total','Double biceps','Doppio bicipite','Doppelbizeps','Abre as pernas e mostra os dois bíceps, contraindo e gritando.','Plants the feet wide and flexes both biceps, squeezing and roaring.','Abre las piernas y saca los dos bíceps, apretando y gritando.','Jambes écartées, il contracte les deux biceps en criant.','Gambe larghe, mostra i bicipiti stringendo e urlando.','Breitbeinig, spannt beide Bizepse an und brüllt.'],
 [31,'Soco no gramado','Pitch punch','Puñetazo al césped','Coup de poing au sol','Pugno sul prato','Faust auf den Rasen','Desliza de joelhos, soca o gramado duas vezes e ergue os braços.','Knee-slides, punches the turf twice and throws the arms up.','Se desliza de rodillas, golpea el césped dos veces y alza los brazos.','Glisse à genoux, frappe deux fois le sol et lève les bras.','Scivola in ginocchio, colpisce due volte il prato e alza le braccia.','Kniet rutschend, schlägt zweimal auf den Rasen, Arme hoch.'],
 [32,'Relâmpago','Lightning bolt','Relámpago','Éclair','Fulmine','Blitz','Dá um giro e para na pose do raio: um braço dobrado e o outro apontando para o alto.','Spins and freezes in the lightning pose: one arm bent, the other pointing to the sky.','Gira y se queda en la pose del rayo: un brazo doblado y el otro apuntando arriba.','Tourne et fige la pose de l’éclair : un bras plié, l’autre vers le ciel.','Gira e si ferma nella posa del fulmine: un braccio piegato e l’altro al cielo.','Dreht sich und friert in der Blitz-Pose ein.'],
 [33,'Passinho','Funk steps','Pasitos','Pas de funk','Passetti funk','Funk-Schritte','Mostra o passinho: pernas cruzando rápido, ombros e braços no balanço.','Shows off the steps: legs crossing fast, shoulders and arms swinging.','Muestra los pasitos: piernas cruzando rápido y brazos al ritmo.','Enchaîne les pas : jambes qui se croisent vite, épaules qui balancent.','Passetti veloci: gambe che si incrociano e spalle che dondolano.','Schnelle Schritte, Beine kreuzen, Schultern schwingen.'],
 [34,'Floss','Floss','Floss','Floss','Floss','Floss','Balança os braços esticados para frente e para trás do quadril, rebolando ao contrário.','Swings straight arms in front of and behind the hips while the hips sway the other way.','Balancea los brazos delante y detrás de la cadera, al revés que la cadera.','Balance les bras tendus devant et derrière les hanches, à contretemps.','Muove le braccia tese davanti e dietro i fianchi, al contrario.','Schwingt die Arme vor und hinter die Hüfte, Hüfte gegenläufig.'],
 [35,'Aplauso à torcida','Applause','Aplauso a la grada','Applaudit le public','Applausi ai tifosi','Applaus für die Fans','Gira devagar no lugar batendo palmas acima da cabeça para todos os lados.','Turns slowly on the spot clapping above the head to every side.','Gira despacio aplaudiendo por encima de la cabeza hacia todos lados.','Tourne lentement en applaudissant au-dessus de la tête.','Gira lentamente applaudendo sopra la testa verso tutti.','Dreht sich langsam und klatscht über dem Kopf in alle Richtungen.'],
 [36,'Chute no ar','Flying kick','Patada al aire','Coup de pied en l’air','Calcio al vento','Fliegender Kick','Pega impulso e solta um chute alto no ar, caindo de braços para cima.','Winds up and unleashes a high kick into the air, landing arms up.','Toma impulso, suelta una patada alta y cae con los brazos arriba.','Prend son élan, lance un grand coup de pied et finit bras levés.','Prende lo slancio, calcio altissimo e braccia al cielo.','Holt aus, tritt hoch in die Luft und landet mit Armen oben.'],
 [37,'Moonwalk','Moonwalk','Moonwalk','Moonwalk','Moonwalk','Moonwalk','Desliza para trás com os pés trocando no chão e termina na ponta dos pés.','Glides backwards with the feet trading places and finishes on tiptoe.','Se desliza hacia atrás alternando los pies y acaba de puntillas.','Glisse en arrière en alternant les pieds et finit sur la pointe.','Scivola all’indietro alternando i piedi e chiude in punta.','Gleitet rückwärts, Füße wechseln, endet auf den Zehenspitzen.'],
 [38,'Binóculos','Binoculars','Prismáticos','Jumelles','Binocolo','Fernglas','Faz binóculos com as mãos, procura alguém na torcida e aponta.','Makes binoculars with the hands, searches the crowd and points.','Hace prismáticos con las manos, busca en la grada y señala.','Fait des jumelles avec les mains, cherche dans la foule et pointe.','Fa il binocolo con le mani, cerca tra i tifosi e indica.','Formt ein Fernglas, sucht in der Menge und zeigt hin.'],
 [39,'Pose de capa','Cover pose','Pose de portada','Pose de couverture','Posa da copertina','Cover-Pose','Apoia um joelho no chão, o cotovelo no outro e o queixo na mão, como numa foto de capa.','Drops to one knee, elbow on the other and chin on the fist, like a magazine cover.','Rodilla al suelo, codo en la otra y barbilla en el puño, como una portada.','Un genou au sol, coude sur l’autre, menton sur le poing.','Un ginocchio a terra, gomito sull’altro e mento sul pugno.','Kniet, Ellbogen aufs Knie, Kinn auf die Faust.'],
 [40,'Beijos pra torcida','Blowing kisses','Besos a la grada','Bisous au public','Baci ai tifosi','Kusshände','Manda beijos com uma mão, depois com a outra e no fim com as duas.','Blows kisses with one hand, then the other, then both.','Lanza besos con una mano, luego con la otra y al final con las dos.','Envoie des bisous d’une main, de l’autre, puis des deux.','Manda baci con una mano, poi con l’altra e alla fine con entrambe.','Wirft Kusshände, erst links, dann rechts, dann beide.'],
 [41,'Giro duplo','Double spin','Doble giro','Double vrille','Doppio giro','Doppeldrehung','Agacha, salta girando duas vezes no ar e aterrissa de braços abertos.','Crouches, leaps spinning twice in the air and lands with arms wide.','Se agacha, salta girando dos veces y cae con los brazos abiertos.','S’accroupit, saute en faisant deux tours et atterrit bras ouverts.','Si accovaccia, salta girando due volte e atterra a braccia aperte.','Geht in die Hocke, springt mit zwei Drehungen und landet breit.'],
 [42,'Deitado de alegria','Lying in joy','Tumbado de alegría','Allongé de joie','Sdraiato di gioia','Vor Freude liegen','Abre os braços e se joga de costas na grama, de braços e pernas abertos.','Opens the arms and falls flat on the back, arms and legs spread out.','Abre los brazos y se tira de espaldas en el césped.','Ouvre les bras et se laisse tomber sur le dos.','Apre le braccia e si lascia cadere di schiena sull’erba.','Öffnet die Arme und lässt sich rücklings ins Gras fallen.']].forEach(([i,...a])=>{K('cel'+i,...a.slice(0,6));K('cel'+i+'D',...a.slice(6))});
