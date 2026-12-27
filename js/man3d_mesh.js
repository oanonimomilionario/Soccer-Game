/* ================= JOGADORES 3D · PARTE A: MALHAS =================
   Corpo, uniforme, mãos, chuteiras, cabeça, cabelos e barbas viram malhas 3D de verdade.
   Espaço do modelo: X = direita do jogador, Y = para cima, Z = para a frente; a origem fica entre os quadris.
   O jogador tem ~20 unidades de altura (a mesma escala "u" do resto do jogo). */
const M3={};
(function(){'use strict';
/* ---------- medidas do esqueleto ---------- */
const B=M3.B={shX:1.64,shY:5.7,ua:2.82,fa:2.6,hipX:.9,th:4.85,sn:4.8,ank:.76,neckY:6.42,headY:8.6,headZ:.18,HS:1.32};const LS=M3.LS=9.65/9.05;
// ossos: 0 quadril 1 tronco 2 cabeça | 3 braço 4 antebraço 5 mão 6 dedos 7 indicador (E) | 8-12 (D) | 13 coxa 14 canela 15 pé (E) | 16-18 (D)
const BIND=M3.BIND=[[0,0,0],[0,0,0],[0,B.neckY,0]];
for(const s of[-1,1])BIND.push([s*B.shX,B.shY,0],[s*B.shX,B.shY-B.ua,0],[s*B.shX,B.shY-B.ua-B.fa,0],[s*B.shX,B.shY-B.ua-B.fa-.82,0],[s*B.shX,B.shY-B.ua-B.fa-.82,0]);
for(const s of[-1,1])BIND.push([s*B.hipX,0,0],[s*B.hipX,-B.th,0],[s*B.hipX,-B.th-B.sn,0]);
// materiais
const MAT=M3.MAT={SKIN:0,SHIRT:1,SLEEVE:2,TRIM:3,SHORT:4,LEG:5,BOOT:6,BOOTC:7,SOLE:8,HAND:9,ARM:10,HEAD:11,HAIR:12,EAR:13,DARK:14,BEARD:15};
const sp=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),e),g=a=>Math.exp(-a*a),clamp01=x=>x<0?0:x>1?1:x,mix=(a,b,k)=>a+(b-a)*k;
M3.g=g;M3.sp=sp;

/* ---------- construtor de malha ---------- */
function MB(){return{p:[],n:[],uv:[],m:[],b:[],c:[],ao:[],gr:[],idx:[],g0:0}}
function vert(q,p,o){q.p.push(p[0],p[1],p[2]);q.n.push(0,0,0);q.uv.push(o.u||0,o.v||0);q.m.push(o.m|0);q.b.push(o.b0|0,o.b1==null?o.b0|0:o.b1,Math.round((o.w==null?0:o.w)*255));q.c.push(...(o.col||[0,0,0]),o.own?1:0);q.ao.push(o.ao==null?1:o.ao);q.gr.push(q.g0);return q.p.length/3-1}
// anéis em sequência: cada anel tem centro, raios e osso; phi 0 = frente, cresce para +X
function loft(q,R,n,o={}){q.g0++;if(q.lod){if(R.length>6)R=R.filter((r,i)=>i===0||i===R.length-1||i%2===0);n=n>=12?Math.max(8,Math.round(n*.55/4)*4):Math.max(4,Math.round(n*.6))}const rows=[];
 R.forEach((r,ri)=>{if(r.brk)q.g0++;const row=[];const e=2/(r.e||o.e||2);
  for(let i=0;i<=n;i++){const f=i/n*Math.PI*2-Math.PI+(o.ph0||0),s=sp(Math.sin(f),e),c=sp(Math.cos(f),e);
   const X=r.ax||[1,0,0],Z=r.az||[0,0,1],rx=s>0?(r.rx1||r.rx):r.rx,rz=c>0?r.rz:(r.rb==null?r.rz:r.rb);
   let P=[r.c[0]+X[0]*rx*s+Z[0]*rz*c,r.c[1]+X[1]*rx*s+Z[1]*rz*c,r.c[2]+X[2]*rx*s+Z[2]*rz*c];if(o.fn)P=o.fn(P,f,r,ri)||P;
   const v={m:r.m==null?o.m:r.m,b0:r.b0==null?o.b0:r.b0,b1:r.b1==null?o.b1:r.b1,w:r.w==null?o.w:r.w,ao:(r.ao==null?1:r.ao)*(o.aof?o.aof(P,f,r):1),col:o.col,own:o.own,u:o.uf?o.uf(i/n,f,r):i/n,v:r.v==null?ri/(R.length-1):r.v};
   row.push(vert(q,P,v))}
  rows.push({row,brk:r.gap})});
 for(let a=0;a<rows.length-1;a++){if(rows[a+1].brk)continue;const A=rows[a].row,C=rows[a+1].row;for(let i=0;i<n;i++)q.idx.push(A[i],C[i],A[i+1],A[i+1],C[i],C[i+1])}
 return rows}
// normais suaves: soma por posição dentro do mesmo grupo de suavização
function normals(q){const m=new Map(),N=q.p.length/3,key=new Int32Array(N);let id=0;
 for(let i=0;i<N;i++){const k=q.gr[i]+'|'+Math.round(q.p[i*3]*800)+'|'+Math.round(q.p[i*3+1]*800)+'|'+Math.round(q.p[i*3+2]*800);let v=m.get(k);if(v==null){v=id++;m.set(k,v)}key[i]=v}
 const A=new Float32Array(id*3);
 for(let t=0;t<q.idx.length;t+=3){const a=q.idx[t],b=q.idx[t+1],c=q.idx[t+2];const ax=q.p[a*3],ay=q.p[a*3+1],az=q.p[a*3+2],ux=q.p[b*3]-ax,uy=q.p[b*3+1]-ay,uz=q.p[b*3+2]-az,vx=q.p[c*3]-ax,vy=q.p[c*3+1]-ay,vz=q.p[c*3+2]-az;
  const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;for(const i of[a,b,c]){const k=key[i]*3;A[k]+=nx;A[k+1]+=ny;A[k+2]+=nz}}
 for(let i=0;i<N;i++){const k=key[i]*3,l=Math.hypot(A[k],A[k+1],A[k+2])||1;q.n[i*3]=A[k]/l;q.n[i*3+1]=A[k+1]/l;q.n[i*3+2]=A[k+2]/l}}
// orienta para fora: compara com a direção a partir de um centro por grupo (as peças são quase convexas)
function outward(q){const G=new Map(),N=q.p.length/3;for(let i=0;i<N;i++){const k=q.gr[i];let c=G.get(k);if(!c)G.set(k,c=[0,0,0,0,0]);c[0]+=q.p[i*3];c[1]+=q.p[i*3+1];c[2]+=q.p[i*3+2];c[3]++}
 for(const c of G.values()){c[0]/=c[3];c[1]/=c[3];c[2]/=c[3]}
 for(let i=0;i<N;i++){const c=G.get(q.gr[i]);c[4]+=(q.p[i*3]-c[0])*q.n[i*3]+(q.p[i*3+1]-c[1])*q.n[i*3+1]+(q.p[i*3+2]-c[2])*q.n[i*3+2]}
 for(let i=0;i<N;i++)if(G.get(q.gr[i])[4]<0){q.n[i*3]*=-1;q.n[i*3+1]*=-1;q.n[i*3+2]*=-1}}
// empacota: 32 bytes por vértice
function pack(q,keepN){if(!keepN){normals(q);outward(q)}const N=q.p.length/3,buf=new ArrayBuffer(N*32),F=new Float32Array(buf),I=new Int8Array(buf),U=new Uint8Array(buf);
 for(let i=0;i<N;i++){const f=i*8,o=i*32;F[f]=q.p[i*3];F[f+1]=q.p[i*3+1];F[f+2]=q.p[i*3+2];for(let k=0;k<3;k++)I[o+12+k]=Math.max(-127,Math.min(127,Math.round(q.n[i*3+k]*127)));I[o+15]=q.c[i*4+3];
  F[f+4]=q.uv[i*2];F[f+5]=q.uv[i*2+1];U[o+24]=q.m[i];U[o+25]=q.b[i*3];U[o+26]=q.b[i*3+1];U[o+27]=q.b[i*3+2];for(let k=0;k<3;k++)U[o+28+k]=q.c[i*4+k];U[o+31]=Math.round(clamp01(q.ao[i])*255)}
 return{v:buf,i:new Uint16Array(q.idx),n:N}}
Object.assign(M3,{MB,vert,loft,normals,outward,pack});

/* ================= CORPO COM O UNIFORME ================= */
M3.body=function(lod){const q=MB();q.lod=lod?1:0;const TN=lod?16:28;
 // --- tronco (camisa) ---
 // [altura, meia largura, frente, trás, sombra, quanto segue o tronco]
 const T=[[-1.0,1.86,1.36,1.46,.8,0],[-.9,1.89,1.4,1.5,1,0],[-.4,1.85,1.35,1.46,1,.08],[.5,1.66,1.21,1.25,1,.35],[1.4,1.46,1.07,1.0,1,.7],[2.2,1.45,1.05,.94,1,1],[2.95,1.55,1.11,1.0,1,1],[3.55,1.68,1.2,1.09,1,1],[4.0,1.77,1.36,1.16,1,1],[4.55,1.85,1.38,1.22,1,1],[5.1,1.88,1.28,1.24,1,1],[5.5,1.8,1.12,1.19,1,1],[5.83,1.6,.96,1.1,1,1],[6.12,1.25,.86,.98,1,1],[6.36,.98,.78,.9,.9,1],[6.46,.84,.76,.84,.8,1]];
 const armAO=(P)=>{const a=Math.abs(P[0]);return 1-.34*clamp01((a-1.2)/.55)*g((P[1]-3.4)/2.1)};
 loft(q,T.map(([y,rx,rz,rb,ao,w])=>({c:[0,y,y>5.6?-.08*(y-5.6):0],rx:rx*(y>3?.94:.97),rz,rb,e:y<0?2.5:y<4?2.4:2.5,m:MAT.SHIRT,b0:0,b1:1,w,ao,v:(1-(y+1)/7.46)*2/3})),28,{
  fn:(P,f,r)=>{const y=r.c[1],x=P[0];// peitoral, dobra embaixo do peito e escápulas
   if(P[2]>0)P[2]+=.1*g((Math.abs(x)-.8)/.5)*g((y-4.4)/.65)-.05*g(x/.26)*g((y-4.3)/.9)-.06*g((y-3.3)/.3)*g(x/1.4);else P[2]-=.07*g((Math.abs(x)-.85)/.5)*g((y-4.6)/.8)-.05*g(x/.22)*g((y-3.7)/1.5);if(y>5.7)P[1]-=.27*clamp01((y-5.7)/.7)*Math.pow(Math.max(0,Math.cos(f)),3);return P},aof:armAO});
 // textura da camisa: frente em 0..0.5 (centro 0.25), costas em 0.5..1 (centro 0.75), pelo comprimento do arco
 {const N=q.p.length/3,n=TN,arc=t=>{let L=0,px=0,pz=1.4;for(let j=1;j<=18;j++){const h=t*Math.PI*j/18,x=1.8*sp(Math.sin(h),.8),z=1.4*sp(Math.cos(h),.8);L+=Math.hypot(x-px,z-pz);px=x;pz=z}return L},Lh=arc(.5),Lt=arc(1);
  for(let i=0;i<N;i++){const f=(i%(n+1))/n*2-1,a=Math.abs(f),s=f<0?-1:1,L=arc(a);q.uv[i*2]=a<=.5?.25-s*.25*(L/Lh):s>0?1-.25*(L-Lh)/(Lt-Lh):.5+.25*(L-Lh)/(Lt-Lh)}}
 fixWrap(q,TN);
 // --- gola ---
 {const c=[0,6.4,-.07];const R=[[0,.9,.82,.91],[.12,.92,.85,.93],[.22,.86,.79,.87],[.18,.74,.68,.76],[-.05,.7,.64,.72]];loft(q,R.map(([y,rx,rz,rb],i)=>({c:[0,c[1]+y,c[2]],rx,rz,rb,m:i<3?MAT.TRIM:MAT.DARK,b0:1,ao:i<3?1:.5,e:2.1})),20,{fn:(P,f)=>{P[1]-=.24*Math.pow(Math.max(0,Math.cos(f)),3)-.05*Math.max(0,-Math.cos(f));return P}})}
 // --- pescoço ---
 loft(q,[[5.7,.7,.4,.7,1,.6],[6.1,.76,.6,.8,1,.62],[6.35,.79,.72,.84,1,.62],[6.75,.76,.7,.82,.62,.72],[7.2,.74,.7,.82,.2,.74],[7.9,.74,.72,.84,0,.6]].map(([y,rx,rz,rb,w,ao])=>({c:[0,y,-.03+(y-5.8)*.03],rx,rz,rb,m:MAT.SKIN,b0:2,b1:1,w,ao})),16,{fn:(P,f)=>{P[2]+=.05*g((Math.abs(P[0])-.33)/.16)*(P[2]>0?1:0);return P}});
 // --- braços, mangas e mãos ---
 for(const[s,b]of[[-1,3],[1,8]]){const x=s*B.shX,y=B.shY,ua=b,fa=b+1,ha=b+2,fi=b+3,ix=b+4;
  const SL=[[.4,.14,.2,.74,.4,1],[.33,.4,.48,.58,.5,1],[.12,.66,.76,.3,.75,1],[-.2,.8,.92,.08,1,1],[-.55,.83,.97,0,1,1],[-1.0,.8,.95,-.02,1,1],[-1.6,.8,.95,-.03,1,1],[-2.1,.86,1.0,-.04,1,1],[-2.22,.85,.99,-.04,1,.95]];
  loft(q,SL.map(([d,rx,rz,sh,w,ao])=>({c:[x-s*sh,y+d,-.02],rx:rx*.95,rz:rz*.95,m:MAT.SLEEVE,b0:1,b1:ua,w,ao,v:clamp01((.55-d)/2.77),e:2.25})),16,{col:s<0?[255,0,0]:[0,0,0],aof:(P,f)=>1-.3*clamp01(-s*(P[0]-x)/1)*clamp01((y-.2-P[1])/1)});
  loft(q,[[-2.22,.85,.99,.45],[-2.05,.66,.74,.25],[-1.7,.54,.58,.15]].map(([d,rx,rz,ao])=>({c:[x+s*.03,y+d,0],rx,rz,m:MAT.DARK,b0:ua,ao})),12);
  const B_A=(B.ua+B.fa)/5.67;const AR=[[-1.6,.52,.56,.54,0,.6],[-2.2,.54,.6,.57,0,.68],[-2.65,.51,.53,.55,.15,.95],[-2.95,.49,.49,.54,.5,1],[-3.25,.53,.53,.55,.85,1],[-3.75,.56,.55,.54,1,1],[-4.4,.49,.48,.47,1,1],[-5.05,.38,.38,.37,1,1],[-5.5,.33,.37,.35,1,1],[-5.78,.31,.35,.33,1,.95]];
  loft(q,AR.map(([d,rx,rz,rb,w,ao])=>({c:[x,y+d*B_A,0],rx:rx*.93,rz:rz*.92,rb:rb*.92,m:MAT.ARM,b0:ua,b1:fa,w,ao,v:-d,e:2.2})),12);
  hand(q,s,x,y-B.ua-B.fa,ha,fi,ix)}
 // --- calção ---
 loft(q,[[1.2,1.36,.92,.9,.6],[.6,1.46,1.02,1.05,.75],[.05,1.56,1.12,1.24,.85],[-.5,1.64,1.18,1.3,.95],[-.95,1.55,1.08,1.18,.9],[-1.25,1.0,.75,.8,.6]].map(([y,rx,rz,rb,ao])=>({c:[0,y,0],rx,rz,rb,m:MAT.SHORT,b0:0,ao,v:.672,e:2.5})),20,{uf:()=>.03});
 for(const[s,b]of[[-1,13],[1,16]]){const x=s*B.hipX;
  loft(q,[[.35,.56,.78,.88,0,.7],[-.45,.74,1.0,1.08,.35,.9],[-1.05,.92,1.12,1.18,.75,1],[-1.7,.98,1.14,1.18,1,1],[-2.25,1.01,1.17,1.17,1,1],[-2.36,1.02,1.18,1.18,1,.86],[-2.41,1.07,1.23,1.23,1,1],[-2.88,1.11,1.28,1.27,1,1],[-2.94,1.08,1.25,1.24,1,.95]].map(([d,rx,rz,rb,w,ao],i)=>({c:[x+s*.02,d*LS,0],rx,rz,rb,m:MAT.SHORT,b0:0,b1:b,w,ao,v:.67+.328*clamp01((.35-d)/3.29),e:2.55})),20,{ph0:s*Math.PI/2,uf:k=>(s>0?.002:.502)+.496*(1-k),aof:P=>1-.4*clamp01(1-(s*P[0])/.45)*clamp01((-P[1])/1.2)});
  loft(q,[[-2.94,1.08,1.25,.4],[-2.75,.88,.96,.25],[-2.2,.78,.86,.12]].map(([d,rx,rz,ao])=>({c:[x+s*.02,d*LS,0],rx,rz,m:MAT.DARK,b0:b,ao})),14);
  // --- perna: coxa, joelho, panturrilha, tornozelo ---
  const L=[[-1.9,.76,.86,.88,0,.55],[-2.8,.78,.87,.88,0,.6],[-3.4,.75,.83,.82,0,.9],[-4.0,.68,.75,.71,.2,1],[-4.55,.63,.73,.62,.5,1],[-4.95,.6,.66,.61,.8,1],[-5.35,.62,.64,.7,1,1],[-5.95,.66,.64,.82,1,1],[-6.6,.62,.59,.79,1,1],[-7.3,.5,.51,.6,1,1],[-8.0,.37,.43,.44,1,1],[-8.6,.33,.4,.4,1,.95],[-9.1,.32,.4,.38,1,.8]];
  loft(q,L.map(([d,rx,rz,rb,w,ao])=>({c:[x,d*LS,0],rx,rz,rb,m:MAT.LEG,b0:b,b1:b+1,w,ao,v:-d,e:2.2})),16,{fn:(P,f,r)=>{P[2]+=.07*g((r.c[1]+B.th)/.3)*Math.max(0,Math.cos(f));P[0]+=s*.05*g((r.c[1]+6.5)/.7);return P}});
  boot(q,s,x,-B.th-B.sn,b+2)}
 return pack(q)};
// divide a costura da camisa: a volta passa de u≈1 para u≈0
function fixWrap(q,n){const rows=q.p.length/3/(n+1),add=[];
 // phi=+90° é a coluna 3n/4 (frente=0 | costas=1)
 const c=Math.round(n*.75),map={};
 for(let r=0;r<rows;r++){const i=r*(n+1)+c;q.uv[i*2]=0;const k=q.p.length/3;q.p.push(q.p[i*3],q.p[i*3+1],q.p[i*3+2]);q.n.push(0,0,0);q.uv.push(1,q.uv[i*2+1]);q.m.push(q.m[i]);q.b.push(q.b[i*3],q.b[i*3+1],q.b[i*3+2]);q.c.push(0,0,0,0);q.ao.push(q.ao[i]);q.gr.push(q.gr[i]);map[i]=k;q.uv[(r*(n+1))*2]=.75;q.uv[(r*(n+1)+n)*2]=.75}
 for(let t=0;t<q.idx.length;t+=3){const cs=[q.idx[t]%(n+1),q.idx[t+1]%(n+1),q.idx[t+2]%(n+1)];if(Math.max(...cs)>c&&Math.min(...cs)>=c)for(let k=0;k<3;k++)if(map[q.idx[t+k]]!=null)q.idx[t+k]=map[q.idx[t+k]]}}
// mão: palma para dentro, polegar para a frente
function hand(q,s,x,y,ha,fi,ix){const M=MAT.HAND;
 if(q.lod){loft(q,[[.12,.33,.37,.9,ha],[-.45,.29,.54,1,ha],[-.98,.22,.54,.95,ha],[-1.5,.18,.46,.95,fi],[-1.85,.08,.2,1,fi]].map(([d,rx,rz,ao,b])=>({c:[x-s*.02,y+d,.03],rx,rz,m:M,b0:b,ao,e:2.4})),10);
  loft(q,[[-.2,.16,.36],[-.6,.17,.62],[-.95,.09,.84]].map(([d,r,z])=>({c:[x-s*.12,y+d,z],rx:r,rz:r,m:M,b0:ha})),7);return}
 loft(q,[[.2,.25,.27,.9],[-.05,.3,.38,1],[-.42,.33,.55,1],[-.78,.31,.6,1],[-.98,.23,.54,.95]].map(([d,rx,rz,ao])=>({c:[x-s*.02,y+d,.03],rx,rz,m:M,b0:ha,ao,e:2.6})),10);
 [[.42,.82,.17,ix],[.14,.9,.175,fi],[-.14,.86,.17,fi],[-.4,.7,.155,fi]].forEach(([z,L,r,b])=>{loft(q,[0,.32,.62,.88,1].map((t,i)=>({c:[x-s*(.02+.26*t*t),y-.8-L*t,z+.03+z*.12*t],rx:r*[1,1,.95,.8,.3][i],rz:r*[1.02,1,.95,.82,.3][i],m:M,b0:b,ao:[.8,.95,1,1,1][i]})),6)});
 // polegar
 const A=[x-s*.05,y-.2,.42],d=[-s*.34,-.72,.62];loft(q,[0,.35,.7,.95,1.05].map((t,i)=>({c:[A[0]+d[0]*t,A[1]+d[1]*t*1.1,A[2]+d[2]*(t-.35*t*t)],rx:.2*[1.1,1,.95,.75,.2][i],rz:.21*[1.15,1,.95,.75,.2][i],m:M,b0:ha,ao:[.8,1,1,1,1][i]})),6)}
// chuteira: cabedal, cano de malha, solado e travas
function boot(q,s,x,y,b){
 const Z=[[-.7,.13,.02,-.38],[-.64,.3,.3,-.5],[-.42,.41,.52,-.52],[-.05,.45,.52,-.52],[.3,.47,.32,-.52],[.62,.5,.12,-.52],[.98,.53,-.02,-.52],[1.3,.5,-.11,-.5],[1.58,.39,-.18,-.47],[1.76,.22,-.25,-.43],[1.82,.06,-.31,-.37]];
 loft(q,Z.map(([z,rx,t,bt],i)=>({c:[x+s*.04*Math.max(0,z),y+(t+bt)/2,z],rx,rz:(t-bt)/2,ax:[1,0,0],az:[0,1,0],m:MAT.BOOT,b0:b,ao:i<2?.9:1,v:(z+.7)/2.52,e:2.35})),14,{aof:P=>.72+.28*clamp01((P[1]-y+.5)/.35)});
 loft(q,[[-.1,.44,.58],[.28,.45,.56],[.56,.43,.51],[.6,.36,.44]].map(([d,rx,rz],i)=>({c:[x,y+d,.0],rx,rz,m:MAT.BOOTC,b0:b,ao:i===3?.6:1})),12);
 loft(q,Z.map(([z,rx,t,bt],i)=>({c:[x+s*.04*Math.max(0,z),y-.55,z*1.02],rx:rx*1.05+.01,rz:.075,ax:[1,0,0],az:[0,1,0],m:MAT.SOLE,b0:b,ao:.75,e:3})),8);
 if(!q.lod)for(const[z,dx]of[[-.42,.24],[-.42,-.24],[.62,.32],[.62,-.32],[1.02,.3],[1.02,-.3],[1.4,0]])loft(q,[[-.58,.115],[-.7,.1],[-B.ank,.075],[-B.ank-.005,.01]].map(([d,r])=>({c:[x+dx+s*.04*Math.max(0,z),y+d,z],rx:r,rz:r,m:MAT.SOLE,b0:b,ao:.85})),5)}

/* ================= CABEÇA ================= */
// curvas da silhueta: [y, meia largura, frente, trás]
const HK=[[-1.52,.12,.4,.1],[-1.47,.33,.76,.35],[-1.37,.52,.95,.54],[-1.22,.7,1.06,.72],[-1.04,.88,1.115,.88],[-.84,1.03,1.14,1.02],[-.6,1.145,1.155,1.12],[-.34,1.2,1.17,1.21],[-.05,1.215,1.175,1.28],[.2,1.215,1.19,1.32],[.45,1.2,1.195,1.33],[.7,1.15,1.16,1.29],[.95,1.05,1.07,1.18],[1.15,.915,.94,1.03],[1.32,.72,.745,.81],[1.45,.49,.51,.55],[1.53,.24,.25,.26],[1.555,.01,.01,.01]];
function hk(y,c){if(y<=HK[0][0])return HK[0][c];const n=HK.length;for(let i=0;i<n-1;i++)if(y<=HK[i+1][0]){const a=HK[i],b=HK[i+1],k=(y-a[0])/(b[0]-a[0]);const p0=HK[Math.max(0,i-1)],p3=HK[Math.min(n-1,i+2)],m1=(b[c]-p0[c])/((b[0]-p0[0])||1)*(b[0]-a[0]),m2=(p3[c]-a[c])/((p3[0]-a[0])||1)*(b[0]-a[0]),k2=k*k,k3=k2*k;return(2*k3-3*k2+1)*a[c]+(k3-2*k2+k)*m1+(-2*k3+3*k2)*b[c]+(k3-k2)*m2}return HK[n-1][c]}
const HROW=[-1.52,-1.47,-1.38,-1.28,-1.16,-1.04,-.94,-.87,-.81,-.755,-.7,-.64,-.57,-.51,-.455,-.4,-.35,-.29,-.22,-.15,-.07,.01,.09,.17,.25,.34,.43,.55,.7,.86,1.02,1.17,1.3,1.41,1.49,1.535,1.555];
const HCOL=60,TH_A=.42,TH_B=.58,thOf=t=>Math.PI*(TH_A*t+TH_B*t*t*t);
function tOf(th){let t=Math.max(-1,Math.min(1,th/Math.PI));for(let i=0;i<7;i++){const f=thOf(t)-th,d=Math.PI*(TH_A+3*TH_B*t*t);t-=f/d}return Math.max(-1,Math.min(1,t))}
const FN=2.12,FE=2/FN;// 2 = redondo; 2.35 era o rosto quadrado antigo
M3.FP0={jw:1,jl:1,nl:1,nw:1,nb:0,lp:1,lw:1,br:1,ba:0,ck:1,ch:1,cn:1,ey:1,ew:1,es:0,fw:1,ea:1,bt:1};
// largura com as proporções de cada um (variação suave: todos continuam redondinhos)
function hw(y,F){return hk(y,1)*(1+(F.jw-1)*.6*g((y+.9)/.5))*(1+(F.fw-1)*g((y-.6)/.5))}
function hf(y,F){return hk(y,2)}
// nariz de botão: [altura, saliência, meia largura]
const NK=[[.1,0,.1],[0,.012,.105],[-.1,.045,.12],[-.2,.115,.15],[-.29,.19,.18],[-.36,.205,.195],[-.43,.12,.195],[-.5,0,.17]];
function surf(th,y,F){const w=hw(y,F),c=Math.cos(th),s=Math.sin(th),z=c>0?hf(y,F):hk(y,3);let X=w*sp(s,c>0?FE:.98),Zz=z*sp(c,c>0?FE:.98);
 if(c>0){const ax=Math.abs(X),G=g,sx=Math.sign(X);
  Zz+=.022*F.bt*G((y-.42)/.16)*G(X/.85);// testa macia, sem arcada
  Zz-=.055*G((ax-.48)/.32)*G((y-.01)/.29);Zz+=.05*G((ax-.48)/.23)*G((y-.005)/.2);// olhos quase na superfície
  let nz=0,nw=.2;for(let i=0;i<NK.length-1;i++)if(y<=NK[i][0]&&y>NK[i+1][0]){const k=(NK[i][0]-y)/(NK[i][0]-NK[i+1][0]),e=k*k*(3-2*k);nz=mix(NK[i][1],NK[i+1][1],e);nw=mix(NK[i][2],NK[i+1][2],e)}
  nw*=mix(1,F.nw,clamp01((.05-y)/.3));Zz+=nz*F.nl*Math.exp(-Math.pow(ax/nw,2.2));
  Zz+=.05*G((ax-.165*F.nw)/.075)*G((y+.385)/.07);// asinhas do nariz
  Zz+=.135*F.ck*G((ax-.68)/.33)*G((y+.5)/.3);X+=sx*.115*F.ck*G((ax-1.0)/.42)*G((y+.54)/.34);// bochechas
  Zz+=.03*G(X/.42)*G((y+.7)/.2);
  Zz+=.034*F.lp*G(X/(.25*F.lw))*G((y+.672)/.045)+.05*F.lp*G(X/(.21*F.lw))*G((y+.8)/.055);// boca pequena
  Zz-=.03*G(X/(.32*F.lw))*G((y+.735)/.024);Zz-=.032*G((ax-.36*F.lw)/.06)*G((y+.67)/.07);// cantinho do sorriso
  Zz-=.022*G(X/.24)*G((y+.95)/.06);Zz+=.06*F.cn*G(X/.32)*G((y+1.17)/.17);// queixinho
  }
 let yy=y;if(y<-.9)yy=-.9+(y+.9)*F.jl;return[X,yy,Zz]}
M3.surf=surf;M3.tOf=tOf;
// ponto do rosto (x real na superfície, y) → posição na textura 0..1
M3.faceUV=function(x,y,F){const w=hw(y,F||M3.FP0),s=Math.sign(x)*Math.pow(Math.min(1,Math.abs(x)/w),1/FE),th=Math.asin(Math.max(-1,Math.min(1,s)));return[.5+.5*tOf(th),(1.6-y)/3.2]};
M3.dirUV=function(th,y){return[.5+.5*tOf(th),(1.6-y)/3.2]};
const HP=p=>[p[0]*B.HS,p[1]*B.HS+B.headY,p[2]*B.HS+B.headZ];M3.HP=HP;
M3.head=function(F,lod){const q=MB();q.g0=1;const cs=[],rs=HROW.filter((r,i)=>!lod||i%2===0||i===HROW.length-1),nc=lod?HCOL/2:HCOL;
 for(let j=0;j<rs.length;j++){const y=rs[j];for(let i=0;i<=nc;i++){const t=i/nc*2-1,th=thOf(t),P=surf(th,y,F);
   let ao=1;const c=Math.cos(th);if(y<-1.2)ao=mix(.5,.93,clamp01((y+1.52)/.3))*(c>0?1:.75);else if(c<0&&y<-.6)ao=mix(.55,.96,clamp01((y+1.2)/.6));
   if(c>0){const ax=Math.abs(P[0]);ao*=1-.1*g((ax-.46)/.26)*g((y-.23)/.08)-.1*g((ax-.26*F.nw)/.08)*g((y+.38)/.1)-.14*g(P[0]/.14)*g((y+.5)/.045)}
   vert(q,HP(P),{m:MAT.HEAD,b0:2,u:.5+.5*t,v:(1.6-y)/3.2,ao})}}
 const W=nc+1;for(let j=0;j<rs.length-1;j++)for(let i=0;i<nc;i++){const a=j*W+i,b=a+1,c=a+W,d=c+1;q.idx.push(a,c,b,b,c,d)}
 // orelhas
 for(const s of[-1,1]){const ny=lod?5:9,nx=lod?5:8;q.g0++;const base=q.p.length/3,E=F.ea;
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const a=i/nx*2-1,bb=j/ny*2-1,r=Math.sqrt(Math.max(0,1-bb*bb)),h=.34*E,wd=.235*E*(bb>0?1.08:.9);
   const zz=-.16+a*wd*r-bb*.05,yy=-.12+bb*h;const rim=Math.pow(Math.max(Math.abs(a),0),1.6),d=Math.max(0,1-Math.pow(Math.hypot(a*r,bb),5));
   let out=.055+.1*(1-a)*.5*E+.055*g((Math.hypot(a,bb*.95)-.82)/.2)-.05*g(Math.hypot(a-.15,bb+.05)/.45);out*=d;
   const x=s*(hw(yy,F)*.985+out);const ao=1-.45*g(Math.hypot(a-.2,bb+.05)/.4)*(a>-.7?1:0);vert(q,HP([x,yy,zz]),{m:MAT.EAR,b0:2,ao})}
  const w2=nx+1;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=base+j*w2+i,b=a+1,c=a+w2,d=c+1;q.idx.push(a,c,b,b,c,d)}
  // parte de trás da orelha
 }
 normals(q);// a cabeça é orientada de dentro para fora a partir do centro
 const N=q.p.length/3;for(let i=0;i<N;i++){const dx=q.p[i*3],dy=q.p[i*3+1]-B.headY,dz=q.p[i*3+2]-B.headZ,ear=q.m[i]===MAT.EAR;const d=ear?dx*q.n[i*3]:dx*q.n[i*3]+dy*q.n[i*3+1]+dz*q.n[i*3+2];if(d<0){q.n[i*3]*=-1;q.n[i*3+1]*=-1;q.n[i*3+2]*=-1}}
 return pack(q,true)};

/* ================= CABELOS =================
   As definições de cabelo do jogo (mechas, cachos, tranças, degradês) foram feitas em volta de uma esfera de raio 17.
   Aqui cada ponto é levado para o formato da cabeça nova e vira malha. */
const HC=[0,.05,0];
function rhoAt(az,y){const n=FN,c=Math.cos(az),s=Math.sin(az),w=hk(y,1),z=c>0?hk(y,2):hk(y,3),e=c>0?n:2.04;return Math.pow(Math.pow(Math.abs(s)/w,e)+Math.pow(Math.abs(c)/z,e),-1/e)}
let RT=null;const RA=72,RE=24;
function rTab(){if(RT)return RT;RT=new Float32Array((RA+1)*(RE+1));for(let a=0;a<=RA;a++)for(let e=0;e<=RE;e++){const az=a/RA*Math.PI*2-Math.PI,el=e/RE*Math.PI/2;let lo=.3,hi=2;for(let k=0;k<22;k++){const r=(lo+hi)/2,y=HC[1]+r*Math.sin(el);const rho=y>=1.55?0:rhoAt(az,y);if(r*Math.cos(el)<rho||(y<1.545&&el>1.55))lo=r;else hi=r}RT[a*(RE+1)+e]=(lo+hi)/2}
 for(let a=0;a<=RA;a++)RT[a*(RE+1)+RE]=1.5;return RT}
function rDir(az,el){const T=rTab();let a=(az+Math.PI)/(2*Math.PI);a=(a-Math.floor(a))*RA;const e=Math.max(0,Math.min(RE,el/(Math.PI/2)*RE)),a0=Math.floor(a),e0=Math.min(RE-1,Math.floor(e)),fa=a-a0,fe=e-e0,a1=Math.min(RA,a0+1),V=(i,j)=>T[i*(RE+1)+j];
 return mix(mix(V(a0,e0),V(a1,e0),fa),mix(V(a0,e0+1),V(a1,e0+1),fa),fe)}
const TK=.074;// espessura: 1 unidade do cabelo antigo
function warp(P){const X=P[0],y=-P[1],Z=P[2],r=Math.hypot(X,y,Z)||1e-6,az=Math.atan2(X,Z);
 if(y>=0){let el=Math.asin(Math.min(1,y/r));const f=Math.pow(Math.max(0,Math.cos(az)),.6);el=Math.min(Math.PI/2,el+(12.5*f*g((el*57.3-31)/22)+3*(1-f)*g((el*57.3-36)/20))/57.3);const R=rDir(az,el)+(r-17)*TK;return[HC[0]+Math.sin(az)*Math.cos(el)*R,HC[1]+Math.sin(el)*R,HC[2]+Math.cos(az)*Math.cos(el)*R]}
 const rho=Math.hypot(X,Z),r0=rDir(az,0),R=r0*Math.min(rho,17)/17+Math.max(0,rho-17)*TK;return[Math.sin(az)*R,HC[1]+y*.0866,Math.cos(az)*R]}
M3.warp=warp;
const hx3=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const v3=(a,b,k)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nr=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]};
// tubo que afina seguindo uma curva; achatado contra a cabeça
function tube(q,pts,wid,o){const n=o.n||5,rows=[];q.g0++;let u0=o.u0||0;
 pts.forEach((p,i)=>{const T=nr(sub(pts[Math.min(pts.length-1,i+1)],pts[Math.max(0,i-1)])),out=nr(sub(p,[0,.1,0]));let S=cr(T,out);if(Math.hypot(S[0],S[1],S[2])<.05)S=cr(T,[1,0,0]);S=nr(S);const O=nr(cr(S,T));const w=wid[i],row=[];
  for(let k=0;k<=n;k++){const a=k/n*Math.PI*2,c=Math.cos(a),s=Math.sin(a),P=v3(v3(p,S,w*c),O,w*(o.fl||.62)*s);row.push(vert(q,HP(P),{m:o.m||MAT.HAIR,b0:2,u:u0+k/n*o.uw,v:i/(pts.length-1)*(o.vl||1),ao:(o.ao||1)*mix(.72,1,clamp01(s*.5+.65)),col:o.col,own:!!o.col}))}
  rows.push(row)});
 for(let j=0;j<rows.length-1;j++)for(let k=0;k<n;k++){const a=rows[j][k],b=rows[j][k+1],c=rows[j+1][k],d=rows[j+1][k+1];q.idx.push(a,c,b,b,c,d)}
 // tampas
 for(const[r,p]of[[rows[0],pts[0]],[rows[rows.length-1],pts[pts.length-1]]]){const c=vert(q,HP(p),{m:o.m||MAT.HAIR,b0:2,u:u0,v:0,ao:o.ao||1,col:o.col,own:!!o.col});for(let k=0;k<n;k++)q.idx.push(r[k],c,r[k+1])}}
// bolinha (cacho)
const ICO=(()=>{const t=(1+Math.sqrt(5))/2,V=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]].map(nr),I=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];return{V,I}})();
const OCT={V:[[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]],I:[0,4,2,0,2,5,0,5,3,0,3,4,1,2,4,1,5,2,1,3,5,1,4,3]};
function blob(q,c,r,o,lod){const G=lod?OCT:ICO,b=q.p.length/3;q.g0++;const S=o.s||[1,1,1];for(const v of G.V){vert(q,HP([c[0]+v[0]*r*S[0],c[1]+v[1]*r*S[1],c[2]+v[2]*r*S[2]]),{m:o.m||MAT.HAIR,b0:2,u:(o.u||0)+Math.atan2(v[0],v[2])*.3+v[1]*.8,v:.5+v[1]*.5,ao:mix(.42,1,clamp01(((v[0]*c[0]+v[1]*(c[1]-.1)+v[2]*c[2])/(Math.hypot(c[0],c[1]-.1,c[2])||1))*.5+.6)),col:o.col,own:!!o.col});}
 for(const i of G.I)q.idx.push(b+i)}
function bez(A,B_,C,n){const o=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;o.push([0,1,2].map(k=>u*u*A[k]+2*u*t*B_[k]+t*t*C[k]))}return o}
// cabelos antigos (0-29) → o equivalente 3D
const OLD=[48,46,-1,86,71,84,53,61,69,91,89,81,75,65,50,67,56,64,62,87,79,77,92,31,97,49,52,51,104,85];
M3.hsMap=hs=>{hs=hs|0;return hs<30?(OLD[hs]==null?48:OLD[hs]):hs};
M3.hair=function(hs0,lod){const hs=M3.hsMap(hs0),q=MB();if(hs<0)return null;const D=h3def(hs);if(!D)return null;const Rr=rng3(hs*17+5);const DR=Math.PI/180;
 // calotas: borda no couro cabeludo e volume por cima, com ondulação leve
 for(const K of D.cap){const na=lod?24:44,ne=lod?5:9,W=na+1,base=q.p.length/3;q.g0++;const col=K.col?hx3(K.col):null,th=K.r-17,rough=th>1.5?.3:.12;
  for(let j=0;j<=ne+1;j++)for(let i=0;i<=na;i++){const a=i/na*360-180,e0=Math.max(-60,Math.min(86,K.ef(a)));let e,r;if(j===0){e=e0-1.5;r=16.4}else{const k=(j-1)/ne;e=e0+(90-e0)*k;r=j===1?17+th*.62:K.r+(j<ne+1?rough*(Math.sin(a*DR*9+j*1.7)+Math.sin(a*DR*5-j*2.3)):0)}
    const ea=e*DR,cc=j===0||j===1?mix(1,1,0):1,ro=r*Math.cos(ea);let P=[C3[0]*cc+ro*Math.sin(a*DR),C3[1]*cc-r*Math.sin(ea),C3[2]*cc+ro*Math.cos(a*DR)];if(j===0){const l=Math.hypot(P[0],P[1],P[2]);P=P.map(v=>v*16.6/l)}
    if(D.part&&j>1){const d=Math.abs(((a-D.part.th+540)%360)-180);if(d<9&&e<=D.part.e1+4){const l=Math.hypot(...P);P=P.map(v=>v*(1-Math.min(.09,(l-17)/l)*(1-d/9)))}}
    vert(q,HP(warp(P)),{m:MAT.HAIR,b0:2,u:a/360*26+j*.13,v:j/ne,ao:j===0?.5:j===1?.7:j===2?.9:1,col,own:!!col})}
  for(let j=0;j<=ne;j++)for(let i=0;i<na;i++){const a=base+j*W+i,b=a+1,c=a+W,d=c+1;q.idx.push(a,c,b,b,c,d)}}
 const seg=lod?3:7,ns=lod?3:6;
 for(const L of D.locks){const col=L.col?hx3(L.col):null,n=(L.tx==='b'||L.tx==='t')&&!lod?12:seg;let pts;
  if(L.C[1]>14){// nuca: comprimento convertido para o pescoço do modelo
   const Lk=Math.max(0,L.C[1]-17),yy=-.7-.03*Lk-.0036*Lk*Lk,az=Math.atan2(L.C[0],L.C[2]),r0=yy>-1.05?rhoAt(az,yy)*.99+.03:Math.min(.86+.09*(-yy-1.05),1.25),C=[Math.sin(az)*r0*(yy>-1.05?1:1.05),yy,Math.cos(az)*r0-(yy<-1.05?.12:0)],B1=warp(L.B),A1=warp(L.A);pts=bez(A1,[B1[0]*1.05,Math.max(B1[1],yy*.45),B1[2]*1.05],C,n)}
  else pts=bez(L.A,L.B,L.C,n).map(warp);
  const wv=L.tx==='w'&&!lod,e1=L.C[1]>14&&L.C[1]<23.5&&(L.tx==='s'||L.tx==='w')?L.w0*.62:L.w1;if(wv)pts.forEach((p,i)=>{p[0]+=Math.sin(i*1.7)*.03;p[2]+=Math.cos(i*1.9)*.03});
  const W=pts.map((_,i)=>{const t=i/n,k=Math.pow(t,3);let w=(L.w0*1.18*(1-k)*(1+.18*Math.sin(Math.PI*Math.min(1,t*1.6)))+e1*k)*TK*.5;if(L.tx==='b'||L.tx==='t')w*=1+.22*(i%2?1:-1);else if(!lod)w*=i===0?.3:i===1?.8:1;return Math.max(.012,w)});if(L.tx==='s'||L.tx==='w'){const p=pts[0],l=Math.hypot(p[0],p[1]-.05,p[2])||1,k=1-.07/l;pts[0]=[p[0]*k,.05+(p[1]-.05)*k,p[2]*k]}
  tube(q,pts,W,{n:ns,fl:L.tx==='s'||L.tx==='w'?.6:.95,uw:L.tx==='s'||L.tx==='w'?1.6:.8,u0:Rr()*20,vl:1,col,ao:1})}
 const afro=D.curls.length>140;let CU=D.curls;if(lod&&CU.length>8){shell(q,CU);CU=[]}
 for(const c of CU){const w=warp(c.P),r=c.r*TK,col=c.col?hx3(c.col):null;if(lod||afro){blob(q,w,r*(afro?.92:1.05),{col,u:Rr()*30,s:[.85+Rr()*.35,.8+Rr()*.35,.85+Rr()*.35]},lod);continue}
  const d=nr([w[0]+(Rr()-.5)*.9,w[1]-.1+(Rr()-.5)*.9,w[2]+(Rr()-.5)*.9]);curl(q,[w[0]+d[0]*r*.1,w[1]+d[1]*r*.1,w[2]+d[2]*r*.1],d,r*(.5+Rr()*.14),r*.5,col,Rr()*30)}
 for(const r of D.rows){const ro0=Math.sqrt(r.r*r.r-r.x*r.x),st=lod?18:5.5,pts=[],W=[];let i=0;for(let a=r.a0;a<=r.a1+.01;a+=st,i++){pts.push(warp(v3a(C3,[r.x,-ro0*Math.sin(a*DR),ro0*Math.cos(a*DR)])));W.push(r.w*TK*.52*(lod?1:i%2?1.15:.82))}tube(q,pts,W,{n:ns,fl:.9,uw:.8,u0:r.x,ao:1})}
 for(const b of D.balls||[]){const col=b.col?hx3(b.col):null,c=warp(b.P),r=b.r*TK*1.15;ball(q,c,r,col,lod,b.tx);if(b.band){const d=nr(sub(HC,c)),pc=v3(c,d,r*.8);ball(q,pc,r*.62,hx3(b.band),true)}}
 for(const Bd of D.bands||[]){const pts=[],n=lod?20:40;for(let i=0;i<=n;i++){const a=i/n*360-180,el=Bd.ea+Bd.eb*Math.cos(a*DR)+Bd.ec*Math.cos(2*a*DR);pts.push(warp(sp3(C3,a,el,17+Bd.v+.5)))}tube(q,pts,pts.map(()=>Bd.w*TK*.6),{n:4,fl:.45,uw:.1,col:hx3(Bd.col)})}
 for(const X of D.boxes||[]){const na=lod?18:32,H0=.05-(X.y0-1.3)*.07,H1=.05-(X.y1-1.3)*.072,rx=X.r*.068,R=[[H0-.25,.96,.6],[H0,1,.85],[mix(H0,H1,.5),1.03,1],[H1-.12,1.04,1],[H1-.02,1.0,1],[H1+.02,.9,1],[H1+.05,.5,1],[H1+.05,.01,1]],base=q.p.length/3;q.g0++;
  R.forEach(([y,k,ao],j)=>{for(let i=0;i<=na;i++){const a=i/na*Math.PI*2-Math.PI,s=sp(Math.sin(a),.72),c=sp(Math.cos(a),.72);vert(q,HP([rx*k*s,y,-.08+rx*1.16*k*c]),{m:MAT.HAIR,b0:2,u:i/na*26,v:j/7,ao})}});
  for(let j=0;j<R.length-1;j++)for(let i=0;i<na;i++){const W=na+1,a=base+j*W+i;q.idx.push(a,a+W,a+1,a+1,a+W,a+W+1)}}
 if(!q.p.length)return null;normals(q);const N=q.p.length/3;
 // calotas e caixas: para fora a partir do centro; mechas e bolas: pelo próprio grupo
 {const G=new Map();for(let i=0;i<N;i++){const k=q.gr[i];let c=G.get(k);if(!c)G.set(k,c=[0,0,0,0,0]);c[0]+=q.p[i*3];c[1]+=q.p[i*3+1];c[2]+=q.p[i*3+2];c[3]++}
  // tubos: compara com o centro da seção mais próxima (média local de vizinhos do anel)
  for(const c of G.values()){c[0]/=c[3];c[1]/=c[3];c[2]/=c[3]}outTubes(q,G)}
 return pack(q,true)};
// casca que envolve todos os cachos (união das bolinhas vista do centro da cabeça)
function shell(q,L){const C=[0,.12,0],B0=L.map(c=>{const w=warp(c.P);return[w[0]-C[0],w[1]-C[1],w[2]-C[2],c.r*TK*1.12]}),na=30,ne=15,W=na+1,base=q.p.length/3;q.g0++;
 const wc=L.find(c=>c.col),col=wc?hx3(wc.col):null;
 for(let j=0;j<=ne;j++){const el=(-58+148*j/ne)*Math.PI/180;for(let i=0;i<=na;i++){const az=i/na*Math.PI*2-Math.PI,d=[Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)];let R=0;
  for(const b of B0){const p=b[0]*d[0]+b[1]*d[1]+b[2]*d[2];if(p<=0)continue;const h=b[3]*b[3]*1.9-(b[0]*b[0]+b[1]*b[1]+b[2]*b[2]-p*p);if(h>0){const r=p+Math.sqrt(h)*.75;if(r>R)R=r}}
  const hit=R>0;if(!hit)R=.9;const bump=hit?.035*Math.sin(i*2.6+j*1.9)*Math.cos(j*2.3-i*.7):0;vert(q,HP([C[0]+d[0]*(R+bump),C[1]+d[1]*(R+bump),C[2]+d[2]*(R+bump)]),{m:MAT.HAIR,b0:2,u:i*1.7+j*.6,v:j*.37,ao:hit?.78+bump*6:.4,col,own:!!col})}}
 for(let j=0;j<ne;j++)for(let i=0;i<na;i++){const a=base+j*W+i;q.idx.push(a,a+W,a+1,a+1,a+W,a+W+1)}}
// cacho: anel torcido
function curl(q,c,d,R,t,col,u0){const X=nr(cr(d,Math.abs(d[1])<.9?[0,1,0]:[1,0,0])),Y=nr(cr(d,X)),na=9,nb=5,base=q.p.length/3;q.g0++;for(let i=0;i<=na;i++){const a=i/na*Math.PI*2,ca=Math.cos(a),sa=Math.sin(a),lift=(i/na-.5)*t*1.1;for(let j=0;j<=nb;j++){const b=j/nb*Math.PI*2,rr=R+t*Math.cos(b),h=t*Math.sin(b)+lift;vert(q,HP([c[0]+X[0]*ca*rr+Y[0]*sa*rr+d[0]*h,c[1]+X[1]*ca*rr+Y[1]*sa*rr+d[1]*h,c[2]+X[2]*ca*rr+Y[2]*sa*rr+d[2]*h]),{m:MAT.HAIR,b0:2,u:u0+j/nb*.9,v:i/na,ao:mix(.35,1,clamp01(.55+.5*Math.sin(b)+.12*Math.cos(b))),col,own:!!col})}}
 for(let i=0;i<na;i++)for(let j=0;j<nb;j++){const W=nb+1,a=base+i*W+j;q.idx.push(a,a+1,a+W,a+W,a+1,a+W+1)}}
function ball(q,c,r,col,lod,tx){const na=lod?8:14,nb=lod?5:9,base=q.p.length/3;q.g0++;for(let j=0;j<=nb;j++)for(let i=0;i<=na;i++){const a=i/na*Math.PI*2,b=j/nb*Math.PI;let k=1;if(tx==='b'||tx==='d')k=1+.1*Math.sin(a*5+b*4)*Math.sin(b);vert(q,HP([c[0]+r*k*Math.sin(b)*Math.sin(a),c[1]+r*k*Math.cos(b),c[2]+r*k*Math.sin(b)*Math.cos(a)]),{m:MAT.HAIR,b0:2,u:i/na*5,v:j/nb,ao:mix(1,.75,j/nb),col,own:!!col})}
 for(let j=0;j<nb;j++)for(let i=0;i<na;i++){const W=na+1,a=base+j*W+i;q.idx.push(a,a+W,a+1,a+1,a+W,a+W+1)}}
// orientação por triângulo: a normal de cada grupo é virada se a maioria dos triângulos aponta para dentro do volume
function outTubes(q,G){const vol=new Map();for(let t=0;t<q.idx.length;t+=3){const a=q.idx[t],b=q.idx[t+1],c=q.idx[t+2],k=q.gr[a],G0=G.get(k);const f=i=>[q.p[i*3]-G0[0],q.p[i*3+1]-G0[1],q.p[i*3+2]-G0[2]],A=f(a),B_=f(b),C=f(c),X=cr(B_,C);vol.set(k,(vol.get(k)||0)+A[0]*X[0]+A[1]*X[1]+A[2]*X[2])}
 const N=q.p.length/3;for(let i=0;i<N;i++)if((vol.get(q.gr[i])||0)<0){q.n[i*3]*=-1;q.n[i*3+1]*=-1;q.n[i*3+2]*=-1}}

/* ================= BARBAS =================
   sombra e barba por fazer são pintadas na pele; as com volume ganham malha. */
const BOLD=[null,46,58,30,15,88,31,47,60,62,75,38,{c:'soul'},50];
M3.bdDef=bd=>{bd=bd|0;if(!bd)return null;if(bd<14){const o=BOLD[bd];return typeof o==='number'?BDX[o-14]:o}return BDX[bd-14]||null};
const BY=y=>.05-.0785*y;M3.BY=BY;
const bVol={short:.05,groom:.075,full:.11,bush:.17};
M3.beard=function(bd,F,lod){const D=M3.bdDef(bd);if(!D)return null;const q=MB();const DR=Math.PI/180;
 const patch=(t0,t1,top,bot,th,L)=>{const na=lod?14:30,nb=lod?5:10,base=q.p.length/3;q.g0++;
  for(let j=0;j<=nb;j++)for(let i=0;i<=na;i++){const a=t0+(t1-t0)*i/na,A=Math.abs(a),yt=top(A),yb=Math.max(yt+.3,bot(A)),k=j/nb,yo=mix(yt,yb,k);let y=BY(yo);const lim=-1.38;let P,ov=0;if(y<lim){ov=lim-y;y=lim}
    P=surf(a*DR,y,F);const c=Math.cos(a*DR),s=Math.sin(a*DR),edge=Math.min(1,k*3.2)*Math.min(1,(1-k)*4+.35)*Math.min(1,Math.min(i,na-i)/2.2+.05),tk=th*edge*(1+.22*Math.sin(a*.55+j*1.3)*Math.sin(j*2.1+a*.2));
    let X=P[0]+s*tk,Z=P[2]+c*tk,Y=P[1]-tk*.55*k;if(ov>0){const f=Math.max(.35,1-ov*.42);X*=f;Z=Z*(1-.12*ov)-ov*.1;Y-=ov}
    vert(q,HP([X,Y,Z]),{m:MAT.BEARD,b0:2,u:a/360*30+Math.sin(j*1.9)*.1,v:k,ao:mix(1,.62,k*.8)*(.8+.2*edge)})}
  for(let j=0;j<nb;j++)for(let i=0;i<na;i++){const W=na+1,a=base+j*W+i;q.idx.push(a,a+W,a+1,a+1,a+W,a+W+1)}};
 if(D.j){const j=D.j,v=bVol[j.tx];if(v){const s=j.span||97;patch(j.top==='chin'?-26:-Math.min(s,92),j.top==='chin'?26:Math.min(s,92),bdTopFn(j),a=>{const b=bdBotFn(j)(a);return b},v,j.L||0)}}
 if(D.ch){patch(-92,-38,BD_T.full,a=>BD_B0(a)+(a<50?-.8:0),.13);patch(38,92,BD_T.full,a=>BD_B0(a)+(a<50?-.8:0),.13)}
 // bigode e cavanhaque: contorno em (θ,y) vira uma faixa com volume
 const poly=(pts,th)=>{const y0=Math.min(...pts.map(p=>p[1])),y1=Math.max(...pts.map(p=>p[1])),nb=lod?4:8,na=lod?8:18,base=q.p.length/3;q.g0++;
  const span=x=>{const xs=[];for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];if((a[0]<=x)!==(b[0]<=x)){xs.push(a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]))}}xs.sort((a,b)=>a-b);return xs.length>=2?[xs[0],xs[xs.length-1]]:null};
  const x0=Math.min(...pts.map(p=>p[0])),x1=Math.max(...pts.map(p=>p[0]));
  for(let i=0;i<=na;i++){const x=x0+(x1-x0)*(.002+.996*i/na),S=span(x)||[y0,y0+.1];for(let j=0;j<=nb;j++){const k=j/nb;let y=BY(mix(S[0],S[1],k)),ov=0;if(y<-1.38){ov=(-1.38-y)*.55;y=-1.38}const P=surf(x*DR,y,F),e=Math.sin(Math.PI*k)*Math.min(1,Math.min(i,na-i)/1.6+.1),tk=th*Math.sqrt(Math.max(0,e));vert(q,HP([P[0]*(1-ov*.3)+Math.sin(x*DR)*tk,P[1]-ov,P[2]+Math.cos(x*DR)*tk-ov*.1]),{m:MAT.BEARD,b0:2,u:x*.12+k*.4,v:k,ao:mix(1,.72,k)})}}
  for(let i=0;i<na;i++)for(let j=0;j<nb;j++){const W=nb+1,a=base+i*W+j;q.idx.push(a,a+1,a+W,a+W,a+1,a+W+1)}};
 if(D.m&&BD_M[D.m])poly(BD_M[D.m],D.m==='pencil'?.02:D.m==='walrus'||D.m==='thick'||D.m==='chevron'?.085:.055);
 if(D.c&&BD_C[D.c])poly(BD_C[D.c],D.c==='soul'||D.c==='strip'?.03:.075);
 if(!q.p.length)return null;normals(q);const N=q.p.length/3;for(let i=0;i<N;i++){const d=q.p[i*3]*q.n[i*3]+(q.p[i*3+2]-B.headZ+.4)*q.n[i*3+2];if(d<0){q.n[i*3]*=-1;q.n[i*3+1]*=-1;q.n[i*3+2]*=-1}}
 return pack(q,true)};
M3.old2=OLD;
})();
