/* ================= cabelos novos: 16 mullets montados em volta da cabeça e vistos de 8 ângulos =================
   Cada cabelo é feito de mechas, cachos, tranças e degradês presos numa cabeça esférica (raio 17, centro 60,38,
   o mesmo do rosto do menu). Para cada ângulo (0 = de frente, 90 = olhando para a direita, 180 = de costas)
   as peças são giradas, projetadas e desenhadas da mais distante para a mais próxima. */
const H3_0=30,H3_N=16,N_HS3=H3_0+H3_N;
function isH3(hs){hs=hs|0;return hs>=H3_0&&hs<N_HS3}
const H3R=17,DR3=Math.PI/180,C3=[0,-1.3,-.8];
const v3a=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],v3n=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]};
function sp3(c,th,el,r){const t=th*DR3,e=el*DR3,ro=r*Math.cos(e);return[c[0]+ro*Math.sin(t),c[1]-r*Math.sin(e),c[2]+ro*Math.cos(t)]}
function pj3(P,ps){const c=Math.cos(ps*DR3),s=Math.sin(ps*DR3);return[60+P[0]*c+P[2]*s,38+P[1],-P[0]*s+P[2]*c]}
const ang3=a=>{a=((a%360)+360)%360;return a>180?a-360:a};
const f2=n=>(Math.round(n*100)/100).toString();
// contorno da área do cabelo: elevação mínima para cada direção θ (lista de [θ,elevação] de 0 a 180, espelhada)
function keys3(K,asym){let L=K;if(!asym){const neg=K.filter(k=>k[0]>0&&k[0]<180).map(k=>[-k[0],k[1]]).reverse();L=[...neg,...K]}
 return th=>{th=ang3(th);for(let i=0;i<L.length;i++){const a=L[i],b=L[(i+1)%L.length];const ta=a[0];let tb=b[0];if(i===L.length-1)tb+=360;let x=th;if(x<ta)x+=360;
  if(x>=ta&&x<=tb){const k=(x-ta)/((tb-ta)||1),s=(1-Math.cos(k*Math.PI))/2;return a[1]+(b[1]-a[1])*s}}return L[0][1]}}
// parte visível de uma calota (região acima do contorno) de uma esfera, já projetada
function capPath(c,r,ef,ps){const P=[],cl=e=>Math.max(-86,Math.min(88,e));
 for(let f=-90;f<=90;f+=5){const th=f-ps;P.push(pj3(sp3(c,th,cl(ef(th)),r),ps))}
 const tR=90-ps,tL=-90-ps,eR=cl(ef(tR)),eL=cl(ef(tL));
 for(let e=eR+5;e<90;e+=5)P.push(pj3(sp3(c,tR,e,r),ps));P.push(pj3(sp3(c,tR,90,r),ps));
 for(let e=85;e>eL;e-=5)P.push(pj3(sp3(c,tL,e,r),ps));
 return'M'+P.map(p=>f2(p[0])+' '+f2(p[1])).join('L')+'Z'}
function lum3(h){const v=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);return .3*v[0]+.59*v[1]+.11*v[2]}
// curva de Bézier projetada: pontos e normais
function bz3(A,B,C,n){const out=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;const x=u*u*A[0]+2*u*t*B[0]+t*t*C[0],y=u*u*A[1]+2*u*t*B[1]+t*t*C[1];
  let tx=2*u*(B[0]-A[0])+2*t*(C[0]-B[0]),ty=2*u*(B[1]-A[1])+2*t*(C[1]-B[1]);const l=Math.hypot(tx,ty);if(l<1e-4){tx=0;ty=1}else{tx/=l;ty/=l}out.push([x,y,tx,ty,t])}return out}

/* ---------- montagem das peças de cada estilo ---------- */
function rng3(s){let h=s*2654435761>>>0;return()=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);return((h^=h>>>16)>>>0)/4294967296}}
function build3(hs){const R=rng3(hs*97+13),rr=(a,b)=>a+(b-a)*R(),P={stub:[],cap:[],lines:[],locks:[],curls:[],rows:[],part:null};
 const RS=v=>H3R+v;
 const lock=(A,B,C,w0,w1,tx='s')=>P.locks.push({A,B,C,w0,w1,tx});
 const stub=(K,a)=>P.stub.push({ef:keys3(K),a});
 const cap=(K,v,asym)=>P.cap.push({ef:keys3(K,asym),r:RS(v)});
 // mechas em volta do topo (espetadas, bagunçadas)
 const tufts=(n,th0,th1,e0,e1,len,w,flow,jit,v)=>{for(let i=0;i<n;i++){const th=rr(th0,th1),el=rr(e0,e1),A=sp3(C3,th,el,RS(v)-.7),no=v3n(v3a(A,C3,-1));
  const d=v3n([no[0]*.55+flow[0]+rr(-jit,jit),no[1]*.55+flow[1]+rr(-jit,jit)*.6,no[2]*.55+flow[2]+rr(-jit,jit)]),L=len*rr(.75,1.2);
  const B=v3a(A,v3n(v3a(no,d)),L*.5),C=v3a(A,d,L);lock(A,B,C,w*rr(.85,1.15),.25)}};
 // franja caindo sobre a testa
 const fringe=(n,span,eR,eT,w,sweep,v,w1=.35,jit=4)=>{for(let i=0;i<n;i++){const th=-span+2*span*(i+.5)/n+rr(-jit,jit),et=typeof eT==='function'?eT(i,th):eT;
  const A=sp3(C3,th+sweep*.2,eR,RS(v)-.4),B=sp3(C3,th+sweep*.6,(eR+et)/2+5,RS(v)+1.1),C=sp3([0,0,0],th+sweep,et,H3R+1.4);lock(A,B,C,w*rr(.85,1.15),w1)}};
 // nuca comprida (a parte longa do mullet)
 const tails=(n,span,eR,L,w,spread,v,o={})=>{for(let i=0;i<n;i++){const th=180-span+2*span*(i+.5)/n+rr(-4,4),Lk=L*rr(o.even?.92:.74,1.08);
  const A=sp3(C3,th,Math.max(eR,o.low?eR:18)+rr(-5,5),RS(v)-.5),B=sp3([0,0,0],th+(th-180)*.1,o.bend||-36,H3R+1.3+spread*.35),thT=180+(th-180)*(1+spread*.05),ro=(o.ro||9.2)+spread*.8+rr(-.6,.6)+(o.flick?2.2:0);
  const C=[ro*Math.sin(thT*DR3),H3R+Lk-(o.flick?1.6:0),ro*Math.cos(thT*DR3)];lock(A,B,C,w*rr(.88,1.12),o.w1!=null?o.w1:.4,o.tx||'s')}};
 // laterais cobrindo parte da orelha
 const sides=(n,t0,t1,eR,eT,w,v,o={})=>{for(const sg of[1,-1])for(let i=0;i<n;i++){const th=sg*(t0+(t1-t0)*(i+.5)/n+rr(-3,3)),et=eT+rr(-4,4);
  const A=sp3(C3,th,eR,RS(v)-.4),B=sp3([0,0,0],th+sg*(o.back||6),(eR+et)/2+4,H3R+2.6),C=sp3([0,0,0],th+sg*(o.back||10),et,H3R+(o.out||1.6));lock(A,B,C,w*rr(.85,1.12),.45,o.tx||'s')}};
 // fios desenhados por cima da massa (textura)
 const meridians=(n,x0,x1,a0,a1,v,sw=0)=>{for(let i=0;i<n;i++){const x=x0+(x1-x0)*i/Math.max(1,n-1)+rr(-.6,.6);P.lines.push({x,sw,a0:a0+rr(-4,4),a1:a1+rr(-6,6),r:RS(v)+.15})}};
 const texTop=(ef,v,n,len,flow,w=3.3)=>{tufts(n,-160,160,50,88,len,w,flow,.45,v);
  for(let th=-150;th<=150;th+=15){if(Math.abs(th)<38)continue;const el=ef(th)+6,A=sp3(C3,th,el,RS(v)-.6),T=sp3(C3,th+Math.sign(th)*26,el-4,RS(v)+.6);lock(A,v3a(A,v3n(v3a(T,A,-1)),2),T,w*rr(.85,1.1),.3)}
  tufts(6,-36,36,38,46,len*.85,w*.95,[0,-.85,.5],.3,v)};
 const curls=(n,e0,v,rad,ef)=>{for(let i=0;i<n;i++){const k=(i+.5)/n,el=e0+(90-e0)*Math.sqrt(k)*.98,th=i*137.508;if(ef&&el<ef(th)-2)continue;P.curls.push({P:sp3(C3,th,el,RS(v)+.3),r:rad*rr(.85,1.15)})}};
 const rows=(xs,a0,a1,w,v,big)=>{for(const x of xs)P.rows.push({x,a0,a1,w,r:RS(v),big})};
 // degradês (cabelo raspado em faixas)
 const SB=e=>[[0,32],[50,30],[64,e+22],[78,e],[110,e-4],[140,e-10],[180,e-14]];
 const fadeLow=()=>{for(const[e,a]of[[-12,.13],[-4,.14],[4,.16],[12,.18]])stub(SB(e),a)};
 const fadeSkin=()=>{for(const[e,a]of[[-2,.05],[6,.08],[14,.12],[22,.17]])stub(SB(e),a)};
 const fadeHigh=()=>{for(const[e,a]of[[8,.06],[16,.1],[24,.15]])stub(SB(e),a)};
 const fadeBurst=()=>{stub([[0,32],[50,30],[60,8],[76,28],[90,36],[104,28],[118,6],[150,-18],[180,-26]],.17);stub([[0,32],[50,30],[60,14],[76,34],[90,42],[104,34],[118,12],[150,-8],[180,-16]],.17)};
 const fadeTaper=()=>{stub(SB(-14),.28);stub(SB(-6),.26)};
 const FULL=[[0,27],[35,21],[70,2],[100,-8],[140,-20],[180,-30]],TOP=[[0,30],[40,27],[70,36],[95,38],[125,24],[150,4],[180,-22]];
 switch(hs){
  case 30:// shaggy: franja pesada, camadas bagunçadas, laterais e nuca cheias
   cap(FULL,2.6);fringe(10,58,62,(i)=>rr(14,24),4.4,0,2.6,.4,6);tufts(18,-180,180,48,86,5.6,3.8,[0,-.3,-.4],.9,2.6);
   sides(6,62,124,42,-18,4.2,2.6,{out:1});tails(12,70,24,11,4.4,2.2,2.6);meridians(5,-9,9,40,150,2.6);break;
  case 31:// texturizado: topo espetado, degradê baixo, nuca em pontas
   fadeLow();cap(TOP,2.8);texTop(keys3(TOP),2.8,24,5.2,[0,-.7,-.45]);
   tails(10,54,20,12,3.8,1,2.8,{flick:true});break;
  case 32:// lobo: volume, risca lateral, camadas que emolduram o rosto, nuca longa
   cap([[0,26],[40,18],[75,-2],[105,-12],[140,-24],[180,-32]],3.4);P.part={th:-26,e0:28,e1:82,v:3.4};
   for(let i=0;i<16;i++){const th=-180+360*(i+.5)/16+rr(-6,6),front=Math.abs(ang3(th))<55;const A=sp3(C3,th,80,RS(3.4)-1),B=sp3(C3,th,front?44:38,RS(3.4)+2.2),C=sp3([0,0,0],th+(front?Math.sign(th||1)*26:0),front?rr(2,10):rr(-14,-32),H3R+2.6);lock(A,B,C,5.2*rr(.9,1.1),.6)}
   fringe(5,40,40,(i)=>rr(10,20),3.6,18,3.4,.4,3);tails(10,74,6,12.5,4.6,2.6,3.4,{flick:true});meridians(6,-10,10,34,160,3.4,.05);break;
  case 33:// despenteado: cachos soltos por toda parte, nuca longa
   cap(FULL,2.8);curls(52,-4,2.8,2.7,keys3(FULL));fringe(7,48,58,(i)=>rr(20,28),3.6,0,2.8,.6,7);
   sides(5,64,124,36,-20,3.8,2.8,{tx:'w',out:1});tails(11,70,24,11.5,4,2.4,2.8,{tx:'w'});tufts(10,-180,180,50,85,4.6,3.4,[0,-.4,-.2],1,2.8);break;
  case 34:// degradê baixo: volume bagunçado jogado para a frente
   fadeLow();cap(TOP,2.8);texTop(keys3(TOP),2.8,20,5,[0,-.55,.6]);fringe(7,42,52,(i)=>rr(27,33),3.4,0,2.8,.35,5);
   tails(9,52,18,10,3.8,1.2,2.8);break;
  case 35:// skin fade: laterais quase raspadas, topo alto espetado
   const SK=[[0,30],[40,28],[70,42],[95,44],[125,26],[150,2],[180,-20]];fadeSkin();cap(SK,3);texTop(keys3(SK),3,26,6.4,[0,-1,.1]);tails(8,46,20,11,3.4,.6,3);break;
  case 36:// burst fade: meia-lua raspada em volta da orelha, topo ondulado, nuca cacheada
   fadeBurst();const BK=[[0,32],[30,30],[60,50],[90,56],[120,42],[150,2],[180,-24]];cap(BK,2.6);
   for(const x of[-5.5,-2,1.5,5])for(let a=26;a<=172;a+=13)P.curls.push({P:(()=>{const r=RS(2.6)+.3,ro=Math.sqrt(r*r-x*x);return v3a(C3,[x+rr(-.6,.6),-ro*Math.sin((a+rr(-3,3))*DR3),ro*Math.cos(a*DR3)])})(),r:2.7*rr(.9,1.1)});
   tails(9,50,20,11,3.8,1.4,2.6,{tx:'w'});break;
  case 37:// degradê alto
   const HK=[[0,30],[40,30],[70,50],[95,54],[125,30],[150,2],[180,-20]];fadeHigh();cap(HK,2.8);texTop(keys3(HK),2.8,22,5.4,[0,-.75,-.4]);tails(9,48,22,10.5,3.6,1,2.8);break;
  case 38:// trançado: tranças grossas no topo, laterais raspadas, tranças soltas na nuca
   fadeSkin();cap([[0,32],[40,30],[70,48],[95,50],[125,28],[155,-6],[180,-20]],.6);rows([-7.6,-2.6,2.6,7.6],24,176,3.8,1.2,true);
   tails(6,40,-14,11.5,3,.8,1,{tx:'b',w1:1.9,even:true,ro:8,low:true,bend:-30});break;
  case 39:// dreads: cordas caindo do topo para a frente, os lados e a nuca
   fadeLow();cap([[0,34],[50,38],[90,46],[130,24],[180,-8]],1.2);
   for(let i=0;i<26;i++){const th=-180+360*(i+.5)/26+rr(-5,5),a=Math.abs(ang3(th)),el=rr(58,80),A=sp3(C3,th,el,RS(1.2)-.3);let C,B;
    if(a<64){const A2=sp3(C3,th,rr(38,50),RS(1.2)-.3);A[0]=A2[0];A[1]=A2[1];A[2]=A2[2];B=sp3(C3,th*.5,86,RS(1.2)+6);C=sp3([0,0,0],180-th*.6,rr(18,34),H3R+3.6)}
    else if(a<125){B=sp3([0,0,0],th+Math.sign(th)*14,30,H3R+3.6);C=sp3([0,0,0],th+Math.sign(th)*26,rr(-24,-36),H3R+2.2)}
    else{B=sp3([0,0,0],th,10,H3R+3.6);const ro=9.5+rr(-1,1);C=[ro*Math.sin(th*DR3),H3R+rr(9,13),ro*Math.cos(th*DR3)]}
    lock(A,B,C,3*rr(.9,1.1),2.4,'d')}break;
  case 40:// nagô: fileiras rentes no topo, laterais raspadas, tranças longas na nuca
   fadeSkin();cap([[0,32],[40,32],[70,48],[95,50],[125,30],[155,-2],[180,-18]],.5);rows([-8.4,-5.1,-1.7,1.7,5.1,8.4],26,184,2.6,.8,false);
   tails(7,40,-18,15,2.6,.8,.6,{tx:'b',w1:1.5,even:true,ro:8,low:true,bend:-30});break;
  case 41:// twists: molinhas curtas no topo e torcidas na nuca
   fadeLow();cap([[0,32],[45,32],[80,44],[110,40],[140,14],[180,-14]],1);
   for(let i=0;i<40;i++){const k=(i+.5)/40,el=40+50*Math.sqrt(k),th=i*137.508;if(Math.abs(ang3(th))>120&&el<50)continue;const A=sp3(C3,th,el,RS(1)-.4),no=v3n(v3a(A,C3,-1)),d=v3n([no[0],no[1]-.35,no[2]+.15]);
    lock(A,v3a(A,no,2),v3a(A,d,rr(3.6,4.8)),2.6,2,'t')}
   tails(7,46,10,10.5,2.8,1,1,{tx:'t',w1:2,even:true,low:true});break;
  case 42:// em camadas: franja reta na testa, topo liso, nuca média
   fadeLow();cap([[0,30],[40,26],[70,34],[95,36],[125,20],[155,-8],[180,-24]],2.2);fringe(11,62,60,22,4.6,0,2.2,1.6,2);
   meridians(7,-10,10,46,162,2.2);tufts(8,-170,170,60,88,3.6,3.2,[0,-.3,-.6],.4,2.2);tails(9,52,20,9.5,3.8,1,2.2,{even:true,w1:1});break;
  case 43:// plumado: camadas suaves penteadas para trás e para os lados, pontas viradas para fora
   cap(FULL,3);for(let i=0;i<12;i++){const th=-66+132*(i+.5)/12+rr(-4,4),sg=Math.sign(th)||1;const A=sp3(C3,th,30,RS(3)-.2),B=sp3(C3,th*1.15,58,RS(3)+2.2),C=sp3(C3,th+sg*60,rr(26,40),RS(3)+1.4);lock(A,B,C,4.6*rr(.9,1.1),.6)}
   sides(5,64,124,40,-14,4.4,3,{back:14,out:1.4});tails(12,74,24,12.5,4.4,2.8,3,{flick:true});meridians(5,-9,9,40,150,3);break;
  case 44:// picotado: pontas em lascas, franja recortada, nuca em pontas de tamanhos diferentes
   fadeLow();cap(TOP,2.6);tufts(26,-160,160,42,88,4.6,3.8,[0,-.35,0],1.1,2.6);fringe(9,50,50,(i)=>i%2?rr(22,26):rr(29,33),3.8,0,2.6,.1,5);
   tails(11,56,18,11.5,3.8,1.4,2.6,{w1:.1});break;
  case 45:// taper: franja lisa jogada de lado, risca, laterais curtinhas
   fadeTaper();cap([[0,28],[40,24],[80,20],[100,18],[140,-8],[180,-22]],2);P.part={th:34,e0:30,e1:78,v:2};
   for(let i=0;i<9;i++){const th=-20+80*(i+.5)/9+rr(-3,3);const A=sp3(C3,th,52,RS(2)-.3),B=sp3(C3,th-16,40,RS(2)+1.4),C=sp3([0,0,0],th-40,rr(22,27),H3R+1.5);lock(A,B,C,4.4,.5)}
   meridians(6,-9,9,44,160,2,-.04);tails(9,50,20,9.5,3.6,.8,2,{even:true});break;
 }
 return P}
const H3B={};
function h3def(hs){return H3B[hs]||(H3B[hs]=build3(hs))}

/* ---------- desenho de um ângulo ---------- */
function lockSVG(L,ps,hc){const A=pj3(L.A,ps),B=pj3(L.B,ps),C=pj3(L.C,ps),pts=bz3(A,B,C,10);
 const w=t=>{const k=Math.pow(t,2.1);return L.w0*(1-k)*(L.tx==='s'||L.tx==='w'?(1+.18*Math.sin(Math.PI*Math.min(1,t*1.6))):1)+L.w1*k};
 const z=(A[2]+B[2])/2,dk=hexMix(hc,'#000000',Math.min(.42,Math.max(.02,.13-z/46))),ms=hexMix(hc,'#000000',Math.min(.5,Math.max(.12,.24-z/46))),ln=hexMix(hc,'#000000',.55),hi=hexMix(hc,'#ffffff',lum3(hc)<.25?.3:.4);
 const poly=k=>{const lf=[],rt=[];for(const[x,y,tx,ty,t]of pts){const h=w(t)/2*k;lf.push([x-ty*h,y+tx*h]);rt.push([x+ty*h,y-tx*h])}
  return'M'+lf.map(p=>f2(p[0])+' '+f2(p[1])).join('L')+'L'+rt.reverse().map(p=>f2(p[0])+' '+f2(p[1])).join('L')+'Z'};
 const flat=L.tx==='s'||L.tx==='w';
 const base=flat?`<path d="${poly(1.55)}" fill="${ms}"/>`:`<path d="${poly(1.15)}" fill="${ms}"/>`;
 let s=`<path d="${poly(1)}" fill="${dk}"/>`;
 if(flat){const side=pts.slice(0,9).map(p=>{const h=w(p[4])/2*.82;return f2(p[0]-p[3]*h)+' '+f2(p[1]+p[2]*h)}).join('L');
  const core=pts.slice(1,8).map(p=>{const h=w(p[4])*.16;return f2(p[0]+p[3]*h+(L.tx==='w'?Math.sin(p[4]*14)*.45:0))+' '+f2(p[1]-p[2]*h)}).join('L');
  s+=`<path d="M${side}" stroke="${ln}" stroke-width=".38" stroke-opacity=".45" fill="none" stroke-linecap="round"/><path d="M${core}" stroke="${hi}" stroke-width="${f2(Math.max(.35,L.w0*.2))}" stroke-opacity=".38" fill="none" stroke-linecap="round"/>`}
 else if(L.tx==='b'){let e='';for(let i=1;i<pts.length;i++){const[x,y,tx,ty,t]=pts[i],a=Math.atan2(ty,tx)/DR3,ww=w(t),o=(i%2?1:-1)*ww*.16;e+=`<ellipse cx="${f2(x-ty*o)}" cy="${f2(y+tx*o)}" rx="${f2(ww*.55)}" ry="${f2(ww*.34)}" transform="rotate(${f2(a+(i%2?28:-28))} ${f2(x-ty*o)} ${f2(y+tx*o)})" fill="${hexMix(dk,'#ffffff',.1)}" stroke="${ln}" stroke-width=".28" stroke-opacity=".6"/>`}s+=e}
 else if(L.tx==='d'){let e='';for(let i=1;i<pts.length-1;i++){const[x,y,tx,ty,t]=pts[i],h=w(t)/2;e+=`M${f2(x-ty*h)} ${f2(y+tx*h)}Q${f2(x+tx*.9)} ${f2(y+ty*.9)} ${f2(x+ty*h)} ${f2(y-tx*h)}`}
  const core=pts.slice(1,9).map(p=>f2(p[0]+p[3]*w(p[4])*.18)+' '+f2(p[1]-p[2]*w(p[4])*.18)).join('L');s+=`<path d="${e}" stroke="${ln}" stroke-width=".35" stroke-opacity=".5" fill="none"/><path d="M${core}" stroke="${hi}" stroke-width=".45" stroke-opacity=".3" fill="none"/>`}
 else if(L.tx==='t'){let e='';for(let i=0;i<pts.length-1;i++){const p=pts[i],q=pts[i+1],h0=w(p[4])/2,h1=w(q[4])/2;e+=`M${f2(p[0]-p[3]*h0)} ${f2(p[1]+p[2]*h0)}L${f2(q[0]+q[3]*h1)} ${f2(q[1]-q[2]*h1)}`}s+=`<path d="${e}" stroke="${ln}" stroke-width=".38" stroke-opacity=".55" fill="none"/>`}
 return{z,s,base}}
const H3P={};
function h3parts(hs,hc,ps){const key=hs+'|'+hc+'|'+ps;if(H3P[key])return H3P[key];const D=h3def(hs),back=[],front=[];let stub='',caps='',tex='';
 for(const S of D.stub)stub+=`<path d="${capPath([0,0,0],H3R+.15,S.ef,ps)}" fill="${hc}" opacity="${S.a}"/>`;
 for(const K of D.cap){const sh=v3a(C3,[0,-.7,0]);caps+=`<path d="${capPath(C3,K.r,K.ef,ps)}" fill="${hexMix(hc,'#000000',.3)}"/><path d="${capPath(sh,K.r-.5,K.ef,ps)}" fill="${hc}"/>`;
  caps+=`<path d="${capPath(v3a(C3,[0,-.9,0]),K.r-.9,()=>Math.max(52,0),ps)}" fill="${hexMix(hc,'#ffffff',lum3(hc)<.25?.14:.2)}" opacity=".5"/>`}
 // risca do cabelo
 if(D.part){const p=D.part;let d='';for(let e=p.e0;e<=p.e1;e+=4){const q=pj3(sp3(C3,p.th,e,H3R+p.v+.2),ps);if(q[2]<-.5){d+=' ';continue}d+=(d&&!d.endsWith(' ')?'L':'M')+f2(q[0])+' '+f2(q[1])}
  if(d.trim())tex+=`<path d="${d.replace(/ M/g,'M').trim()}" stroke="${hexMix(hc,'#000000',.55)}" stroke-width=".9" fill="none" stroke-linecap="round"/>`}
 // fios sobre a massa
 for(const l of D.lines){let d='',on=false;for(let a=l.a0;a<=l.a1;a+=6){const x=l.x+l.sw*(a-l.a0),ro=Math.sqrt(Math.max(1,l.r*l.r-x*x)),q=pj3(v3a(C3,[x,-ro*Math.sin(a*DR3),ro*Math.cos(a*DR3)]),ps);
   if(q[2]<.4){on=false;continue}d+=(on?'L':'M')+f2(q[0])+' '+f2(q[1]);on=true}
  if(d)tex+=`<path d="${d}" stroke="${hexMix(hc,'#000000',.45)}" stroke-width=".42" stroke-opacity=".5" fill="none"/>`}
 // fileiras (nagô e tranças rentes)
 for(const r of D.rows){const ro0=Math.sqrt(r.r*r.r-r.x*r.x),st=r.big?11:9.5;for(let a=r.a0;a<=r.a1;a+=st){const P=v3a(C3,[r.x,-ro0*Math.sin(a*DR3),ro0*Math.cos(a*DR3)]),q=pj3(P,ps);
   const P2=v3a(C3,[r.x,-ro0*Math.sin((a+2)*DR3),ro0*Math.cos((a+2)*DR3)]),q2=pj3(P2,ps),an=Math.atan2(q2[1]-q[1],q2[0]-q[0])/DR3,sq=Math.max(.25,Math.min(1,Math.hypot(q2[0]-q[0],q2[1]-q[1])/(ro0*2*DR3)));
   const el=`<ellipse cx="${f2(q[0])}" cy="${f2(q[1])}" rx="${f2(r.w*.62*sq+.3)}" ry="${f2(r.w*.5)}" transform="rotate(${f2(an)} ${f2(q[0])} ${f2(q[1])})" fill="${hexMix(hc,'#000000',.12)}" stroke="${hexMix(hc,'#000000',.55)}" stroke-width=".3"/>`;
   (q[2]>=0?front:back).push({z:q[2]-(q[2]>=0?40:0),s:el})}}
 for(const c of D.curls){const q=pj3(c.P,ps),r=c.r,col=hexMix(hc,'#000000',Math.min(.4,Math.max(.04,.16-q[2]/42)));
  (q[2]>=-1?front:back).push({z:q[2],base:`<circle cx="${f2(q[0])}" cy="${f2(q[1])}" r="${f2(r*1.22)}" fill="${hexMix(hc,'#000000',.26)}"/>`,s:`<circle cx="${f2(q[0])}" cy="${f2(q[1])}" r="${f2(r)}" fill="${col}" stroke="${hexMix(hc,'#000000',.5)}" stroke-width=".3" stroke-opacity=".6"/><path d="M${f2(q[0]-r*.55)} ${f2(q[1]+r*.1)}A${f2(r*.55)} ${f2(r*.55)} 0 1 1 ${f2(q[0]+r*.2)} ${f2(q[1]+r*.5)}" stroke="${hexMix(hc,'#ffffff',lum3(hc)<.25?.28:.35)}" stroke-width=".42" stroke-opacity=".5" fill="none"/>`})}
 for(const L of D.locks){const o=lockSVG(L,ps,hc);(o.z>=-2.5?front:back).push(o)}
 back.sort((a,b)=>a.z-b.z);front.sort((a,b)=>a.z-b.z);const J=g=>g.map(o=>o.base||'').join('')+g.map(o=>o.s).join('');
 return H3P[key]={back:J(back),stub,caps,tex,front:J(front)}}

/* ---------- cabeça vista de qualquer ângulo (para o jogo e para a prévia que gira) ---------- */
function earSVG(th,ps,sk,dk){const P=pj3(sp3([0,0,0],th,-7,H3R+.6),ps),f=Math.cos((th+ps)*DR3),rx=1.4+2.1*Math.abs(f),s=Math.sign(Math.sin((th+ps)*DR3))||1;
 return{z:P[2],s:`<ellipse cx="${f2(P[0]+s*(1-Math.abs(f))*.8)}" cy="${f2(P[1])}" rx="${f2(rx)}" ry="3.5" fill="${sk}"/><path d="M${f2(P[0]-rx*.35)} ${f2(P[1]-1.6)}Q${f2(P[0]+rx*.45)} ${f2(P[1]-.4)} ${f2(P[0]-rx*.1)} ${f2(P[1]+1.8)}" stroke="${dk}" stroke-width=".8" fill="none" opacity="${f2(Math.abs(f))}"/>`}}
function faceYaw(b,ps,id){const sk=SKIN[b.sk|0]||SKIN[1],hc=HAIR[b.hc|0]||HAIR[0],eyc=EYES[b.ey|0]||EYES[0],dk=hexMix(sk,'#000000',.22),s=Math.sin(ps*DR3),c=Math.cos(ps*DR3);
 const lipU=hexMix(sk,'#6e2626',.5),lipL=hexMix(sk,'#a24848',.38),brow=HAIR_LIGHT.has(b.hc|0)?hexMix(hc,'#4a3520',.35):hc;
 const Q=(th,y,r)=>{const ro=Math.sqrt(Math.max(0,r*r-y*y));return pj3([ro*Math.sin(th*DR3),y,ro*Math.cos(th*DR3)],ps)};
 const eL=earSVG(-98,ps,sk,dk),eR=earSVG(98,ps,sk,dk),far=[eL,eR].filter(e=>e.z<0),near=[eL,eR].filter(e=>e.z>=0);
 let o=`<defs><radialGradient id="${id}s" cx="${f2(.42+.22*s)}" cy=".36" r=".74"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></radialGradient></defs>`;
 o+=`<rect x="${f2(54-s*2.2)}" y="47" width="12" height="11" fill="${sk}"/><rect x="${f2(54-s*2.2)}" y="51" width="12" height="4" fill="#000" opacity=".14"/>`;
 o+=far.map(e=>e.s).join('');
 const ch=pj3([0,9.6,6.2],ps);o+=`<circle cx="60" cy="38" r="17" fill="${sk}"/><ellipse cx="${f2(ch[0])}" cy="${f2(ch[1])}" rx="7.8" ry="6.8" fill="${sk}"/><circle cx="60" cy="38" r="17" fill="url(#${id}s)"/>`;
 // nuca e mandíbula mais escuras do lado de trás
 // barba
 const bd=b.bd|0;if(bd&&c>-.55){const jawA={1:.32,2:.95,5:.95,7:.55,8:.92,10:.95,13:.3,9:.75}[bd];
  const lo=Math.max(-96,-90-ps+3),hi=Math.min(96,90-ps-3);
  if(jawA&&lo<hi){const top=[],bot=[],g=th=>{const a=Math.abs(th);return a>85?-1:a>55?-1+(85-a)/30*6:a>28?5+(55-a)/27*3.6:8.6+(28-a)/28*3.4};
   for(let th=lo;th<=hi+.01;th+=(hi-lo)/12){top.push(Q(th,bd===9?g(th)+3.4:bd===8?g(th)+1.2:g(th),H3R+.35));bot.push(Q(th,bd===5||bd===10?16.4:15.6,H3R+.6))}
   const d='M'+top.map(p=>f2(p[0])+' '+f2(p[1])).join('L')+'L'+bot.reverse().map(p=>f2(p[0])+' '+f2(p[1])).join('L')+'Z';o+=`<path d="${d}" fill="${hc}" opacity="${jawA}"/>`;
   if(bd===5||bd===10){const q=pj3([0,17.5,9],ps);o+=`<ellipse cx="${f2(q[0])}" cy="${f2(q[1])}" rx="${f2(4+1.5*Math.abs(c))}" ry="${bd===10?6.4:5.4}" fill="${hc}"/>`}}
  if([2,4,5,6,8,10,11,13].includes(bd)&&c>0){const a=Math.max(-15,-90-ps+8),z=Math.min(15,90-ps-8);if(a<z){const p1=Q(a,8.6,H3R+.6),p2=Q((a+z)/2,8.1,H3R+.9),p3=Q(z,8.6,H3R+.6),q2=Q((a+z)/2,9.7,H3R+.9);
   o+=`<path d="M${f2(p1[0])} ${f2(p1[1])}Q${f2(p2[0])} ${f2(p2[1]-1)} ${f2(p3[0])} ${f2(p3[1])}Q${f2(q2[0])} ${f2(q2[1])} ${f2(p1[0])} ${f2(p1[1])}Z" fill="${hc}"/>`}}
  if([3,6,11,12].includes(bd)&&c>-.1){const q=pj3([0,13.6,11.9],ps);o+=`<ellipse cx="${f2(q[0])}" cy="${f2(q[1])}" rx="${f2((bd===12?1.2:2.6)*(.5+.5*Math.abs(c))+.4)}" ry="${bd===12?1.8:2.8}" fill="${hc}"/>`}}
 // olhos e sobrancelhas
 for(const th of[-22.5,22.5]){const f=Math.cos((th+ps)*DR3);if(f<.14)continue;const E=Q(th,0,H3R),w=3.4*f,ix=E[0]+Math.max(-w*.55,Math.min(w*.55,s*1.1));
  o+=`<path d="M${f2(E[0]-w)} ${f2(E[1]+.3)}Q${f2(E[0])} ${f2(E[1]-2.5)} ${f2(E[0]+w)} ${f2(E[1]+.3)}Q${f2(E[0])} ${f2(E[1]+2.3)} ${f2(E[0]-w)} ${f2(E[1]+.3)}Z" fill="#f5f1ea"/>`+
   `<circle cx="${f2(ix)}" cy="${f2(E[1]+.2)}" r="${f2(1.65*Math.min(1,.45+f))}" fill="${eyc}"/><circle cx="${f2(ix)}" cy="${f2(E[1]+.2)}" r=".75" fill="#0c0c0c"/><circle cx="${f2(ix+.5)}" cy="${f2(E[1]-.4)}" r=".42" fill="#fff"/>`+
   `<path d="M${f2(E[0]-w*1.05)} ${f2(E[1]+.3)}Q${f2(E[0])} ${f2(E[1]-2.8)} ${f2(E[0]+w*1.05)} ${f2(E[1]+.3)}" fill="none" stroke="#24160f" stroke-width=".95" stroke-linecap="round"/>`;
  const B1=Q(th-9,-4.4,H3R+.3),B2=Q(th,-5.6,H3R+.3),B3=Q(th+9,-4.6,H3R+.3);if(Math.cos((th-9+ps)*DR3)>0&&Math.cos((th+9+ps)*DR3)>0)o+=`<path d="M${f2(B1[0])} ${f2(B1[1])}Q${f2(B2[0])} ${f2(B2[1])} ${f2(B3[0])} ${f2(B3[1])}" stroke="${brow}" stroke-width="1.8" stroke-linecap="round" fill="none"/>`}
 // nariz (sai do contorno quando de perfil)
 if(c>-.08){const n0=pj3([0,-.5,H3R-.6],ps),n1=pj3([0,5.6,H3R+1.7],ps),n2=pj3([0,7.2,H3R+.2],ps),n3=pj3([0,7,H3R-2.2],ps);
  o+=`<path d="M${f2(n0[0])} ${f2(n0[1])}L${f2(n1[0])} ${f2(n1[1])}Q${f2(n1[0]+s*.2)} ${f2(n2[1]+.2)} ${f2(n2[0])} ${f2(n2[1])}L${f2(n3[0])} ${f2(n3[1])}Z" fill="${sk}"/><path d="M${f2(n0[0])} ${f2(n0[1])}L${f2(n1[0])} ${f2(n1[1])}Q${f2(n1[0]+s*.2)} ${f2(n2[1]+.2)} ${f2(n2[0])} ${f2(n2[1])}" fill="none" stroke="${dk}" stroke-width=".9" stroke-linecap="round" stroke-linejoin="round"/>`}
 // boca
 const ma=Math.max(-17,-90-ps+12),mz=Math.min(17,90-ps-12);if(c>-.2&&ma<mz){const m1=Q(ma,10.4,H3R+.5),m2=Q((ma+mz)/2,9.9,H3R+.9),m3=Q(mz,10.4,H3R+.5),m4=Q((ma+mz)/2,11.6,H3R+.8);
  o+=`<path d="M${f2(m1[0])} ${f2(m1[1])}Q${f2(m2[0])} ${f2(m2[1]-.6)} ${f2(m3[0])} ${f2(m3[1])}Q${f2(m2[0])} ${f2(m2[1]+.9)} ${f2(m1[0])} ${f2(m1[1])}Z" fill="${lipU}"/><path d="M${f2(m1[0])} ${f2(m1[1]+.2)}Q${f2(m4[0])} ${f2(m4[1]+.8)} ${f2(m3[0])} ${f2(m3[1]+.2)}Q${f2(m4[0])} ${f2(m4[1]-.6)} ${f2(m1[0])} ${f2(m1[1]+.2)}Z" fill="${lipL}"/>`}
 return{head:o,near:near.map(e=>e.s).join('')}}
// cabeça completa de um ângulo: withBack = mechas de trás junto (quando o corpo não está de frente)
function head3SVG(b,ps,layer){const hc=HAIR[b.hc|0]||HAIR[0],H=h3parts(b.hs|0,hc,ps),id='h3'+(++FIG_N);
 if(layer==='b')return H.back;
 const back=layer==='hb'?H.back:'';
 if(ps===0)return back+faceSVG(b,id)+H.stub+H.caps+H.tex+H.front;
 const F=faceYaw(b,ps,id);return back+F.head+H.stub+F.near+H.caps+H.tex+H.front}
function head3Wrap(inner,w,h){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="28 -4 64 84" ${w?`width="${w}" height="${h}"`:''}>${inner}</svg>`}

/* ---------- ligação com o resto do jogo ---------- */
// menu (boneco de frente): mechas de trás atrás do corpo; o resto por cima do rosto
{const _fh=figHair;figHair=function(hs,hc){if(!isH3(hs))return _fh(hs,hc);const H=h3parts(hs|0,hc,0);return{b:H.back,f:H.stub+H.caps+H.tex+H.front}}}
// cabeça-imagem da partida em 8 ângulos
const H3IMG={};
function head3Img(p,yaw,layer){const k=`${p.skin|0}.${p.hair|0}.${p.hs|0}.${p.bd|0}.${p.ey|0}.${yaw}.${layer}`;let im=H3IMG[k];
 if(!im){im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(head3Wrap(head3SVG({sk:p.skin,hc:p.hair,hs:p.hs,bd:p.bd,ey:p.ey},yaw,layer),128,168));H3IMG[k]=im}
 return im.complete&&im.naturalWidth?im:null}
let H3CUR=null;
function h3draw(p,hx,hy,r,layer){const im=head3Img(p,H3CUR.yaw,layer);if(!im)return false;const s=r/17;ctx.drawImage(im,hx-32*s,hy-42*s,64*s,84*s);return true}
{const _dm=drawMan;drawMan=function(p,kit,sx,sy,k,dirO){if(!isH3(p.hs)||p.suit)return _dm(p,kit,sx,sy,k,dirO);
 const dd=(p.fx||0)*(cam.rx||0)+(p.fy||0)*(cam.ry||0),aw=(p.fx||0)*(cam.fxh||0)+(p.fy||0)*(cam.fyh||0);let a=Math.atan2(dd,-aw)/DR3;if(!isFinite(a)||(!dd&&!aw))a=p._yw!=null?p._yw:0;
 if(p._yw==null||Math.abs(ang3(a-p._yw))>31)p._yw=ang3(Math.round(a/45)*45);
 const prev=H3CUR;H3CUR={p,yaw:((p._yw%360)+360)%360};try{return _dm(p,kit,sx,sy,k,dirO)}finally{H3CUR=prev}}}
{const _dhi=drawHeadImg;drawHeadImg=function(p,hx,hy,r,view,layer){if(H3CUR&&H3CUR.p===p){const fv=(p._view||'s')==='f';if(layer==='b')return h3draw(p,hx,hy,r,'b');return h3draw(p,hx,hy,r,fv?'h':'hb')}return _dhi(p,hx,hy,r,view,layer)}}
{const _dh=drawHead;drawHead=function(hx,hy,r,dir,p){if(H3CUR&&H3CUR.p===p&&h3draw(p,hx,hy,r,(p._view||'s')==='f'?'h':'hb'))return;return _dh(hx,hy,r,dir,p)}}
// prévia que gira no editor
function head3Turn(b,sz){return`<div class="h3turn">${[0,45,90,135,180,225,270,315].map(a=>head3Wrap(head3SVG(b,a,'hb'),sz,Math.round(sz*84/64))).join('')}</div>`}

/* ---------- editor: os mullets são as primeiras opções ---------- */
const HS_ORD=[...Array(H3_N).keys()].map(i=>H3_0+i).concat([...Array(H3_0).keys()]);
LIM.hs=N_HS3;
ACT.pcSpin_hs=v=>{pcKeep();const i=HS_ORD.indexOf(PCF.hs|0);PCF.hs=HS_ORD[(i+(+v)+HS_ORD.length)%HS_ORD.length];pcEditor()};
{const _pe=pcEditor;pcEditor=function(...a){const r=_pe(...a);try{if(PCF.tab==='look'){const box=document.querySelector('#ui .figbox');if(box&&isH3(PCF.hs))box.insertAdjacentHTML('beforeend',head3Turn(pcLook(),38));
  const sp=[...document.querySelectorAll('#ui .ebody .spn')].find(x=>x.querySelector('[data-act="pcSpin_hs"]'));if(sp){const lb=sp.querySelector('.spv');const n=HS_ORD.indexOf(PCF.hs|0)+1;if(lb&&!sp.querySelector('.hsn'))lb.insertAdjacentHTML('beforeend',` <small class="hsn">${n}/${HS_ORD.length}</small>`)}}}catch(e){}return r}}
[['hs30','Mullet shaggy','Shaggy mullet','Mullet shaggy','Mulet shaggy','Mullet shaggy','Shaggy-Mullet'],
 ['hs31','Mullet texturizado','Textured mullet','Mullet texturizado','Mulet texturé','Mullet texturizzato','Texturierter Mullet'],
 ['hs32','Mullet lobo (wolf cut)','Wolf mullet','Mullet lobo','Mulet loup','Mullet wolf','Wolf-Mullet'],
 ['hs33','Mullet bagunçado','Disheveled mullet','Mullet despeinado','Mulet décoiffé','Mullet spettinato','Zerzauster Mullet'],
 ['hs34','Mullet degradê baixo','Low fade mullet','Mullet degradado bajo','Mulet low fade','Mullet sfumato basso','Low-Fade-Mullet'],
 ['hs35','Mullet navalhado (skin fade)','Skin fade mullet','Mullet skin fade','Mulet skin fade','Mullet skin fade','Skin-Fade-Mullet'],
 ['hs36','Mullet burst fade','Burst fade mullet','Mullet burst fade','Mulet burst fade','Mullet burst fade','Burst-Fade-Mullet'],
 ['hs37','Mullet degradê alto','High fade mullet','Mullet degradado alto','Mulet high fade','Mullet sfumato alto','High-Fade-Mullet'],
 ['hs38','Mullet trançado','Braided mullet','Mullet trenzado','Mulet tressé','Mullet intrecciato','Geflochtener Mullet'],
 ['hs39','Mullet com dreads','Dreadlock mullet','Mullet con rastas','Mulet dreadlocks','Mullet con dread','Dreadlock-Mullet'],
 ['hs40','Mullet nagô','Cornrow mullet','Mullet con trenzas pegadas','Mulet nattes collées','Mullet cornrows','Cornrow-Mullet'],
 ['hs41','Mullet com twists','Twisted mullet','Mullet con twists','Mulet twists','Mullet con twist','Twist-Mullet'],
 ['hs42','Mullet em camadas','Layered mullet','Mullet en capas','Mulet dégradé en couches','Mullet scalato','Gestufter Mullet'],
 ['hs43','Mullet repicado leve','Feathered mullet','Mullet desfilado','Mulet effilé','Mullet sfilato','Gefederter Mullet'],
 ['hs44','Mullet picotado','Choppy mullet','Mullet picado','Mulet déstructuré','Mullet sfrangiato','Choppy-Mullet'],
 ['hs45','Mullet taper','Taper mullet','Mullet taper','Mulet taper','Mullet taper','Taper-Mullet']].forEach(a=>K(...a));
// jogador novo começa com o primeiro mullet da lista
{const _c=ACT.pcCreate;ACT.pcCreate=(...a)=>{const r=_c(...a);try{if(PCF.mode!=='edit'){PCF.hs=H3_0;if(RER===pcEditor)pcEditor()}}catch(e){}return r}}
