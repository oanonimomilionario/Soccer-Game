/* ================= PARTE 30: VISUAL DO JOGADOR =================
   - 60 cabelos novos em 3D (46 a 105): vistos de qualquer ângulo no menu, nas cartas e na partida.
   - 17 cores de cabelo novas; a cor da barba usa a mesma paleta.
   - 90 barbas e bigodes novos (14 a 103) montados no rosto em 3D.
   - Luvas em 12 cores e mais 80 chuteiras.
   Tudo que já existia continua com o mesmo número (saves e jogadores reais não mudam). */

/* ---------- cores de cabelo ---------- */
const HAIR_NEW=[['#0b0d14','Preto azulado','Blue black','Negro azulado','Noir bleuté','Nero blu','Blauschwarz'],['#4a2a17','Chocolate','Chocolate','Chocolate','Chocolat','Cioccolato','Schokobraun'],
 ['#8a5a2c','Caramelo','Caramel','Caramelo','Caramel','Caramello','Karamell'],['#b07a3a','Mel','Honey','Miel','Miel','Miele','Honig'],['#d9b25c','Loiro dourado','Golden blond','Rubio dorado','Blond doré','Biondo dorato','Goldblond'],
 ['#c2b28a','Loiro acinzentado','Ash blond','Rubio ceniza','Blond cendré','Biondo cenere','Aschblond'],['#d99a6c','Loiro morango','Strawberry blond','Rubio fresa','Blond vénitien','Biondo fragola','Rotblond'],
 ['#c3451c','Ruivo intenso','Bright red','Pelirrojo intenso','Roux vif','Rosso acceso','Feuerrot'],['#6e1f2e','Vinho','Burgundy','Burdeos','Bordeaux','Bordeaux','Weinrot'],
 ['#a9adb3','Prateado','Silver','Plateado','Argenté','Argento','Silber'],['#ecebe6','Branco','White','Blanco','Blanc','Bianco','Weiß'],['#2d5fd6','Azul','Blue','Azul','Bleu','Blu','Blau'],
 ['#e86aa8','Rosa','Pink','Rosa','Rose','Rosa','Pink'],['#2fa86a','Verde','Green','Verde','Vert','Verde','Grün'],['#7a4bc9','Roxo','Purple','Morado','Violet','Viola','Lila'],
 ['#d42a2a','Vermelho','Red dye','Rojo','Rouge','Rosso','Knallrot'],['#f28a1c','Laranja','Orange','Naranja','Orange','Arancione','Orange']];
for(const[c,...n]of HAIR_NEW){const i=HAIR.length;HAIR.push(c);K('hcol'+i,...n)}
for(const i of[13,14,15,18,19,21])HAIR_LIGHT.add(i);
LIM.hc=HAIR.length;

/* ---------- cabelos 3D novos ---------- */
const HSX0=46,HSX_N=60,N_HSX=HSX0+HSX_N;
isH3=function(hs){hs=hs|0;return hs>=H3_0&&hs<N_HSX};
const BLEACH='#eee4c4';
function build3x(hs){const R=rng3(hs*131+7),rr=(a,b)=>a+(b-a)*R(),P={stub:[],cap:[],lines:[],locks:[],curls:[],rows:[],part:null,balls:[],bands:[],boxes:[]};
 const RS=v=>H3R+v;
 const lock=(A,B,C,w0,w1,tx='s',col)=>P.locks.push({A,B,C,w0,w1,tx,col});
 const stub=(K,a,col)=>P.stub.push({ef:keys3(K),a,col});
 const cap=(K,v,col,asym)=>P.cap.push({ef:keys3(K,asym),r:RS(v),col});
 const tufts=(n,th0,th1,e0,e1,len,w,flow,jit,v,col,tx='s')=>{for(let i=0;i<n;i++){const th=rr(th0,th1),el=rr(e0,e1),A=sp3(C3,th,el,RS(v)-.7),no=v3n(v3a(A,C3,-1));
  const d=v3n([no[0]*.55+flow[0]+rr(-jit,jit),no[1]*.55+flow[1]+rr(-jit,jit)*.6,no[2]*.55+flow[2]+rr(-jit,jit)]),L=len*rr(.75,1.2);
  const B=v3a(A,v3n(v3a(no,d)),L*.5),C=v3a(A,d,L);lock(A,B,C,w*rr(.85,1.15),.25,tx,col)}};
 const fringe=(n,span,eR,eT,w,sweep,v,w1=.35,jit=4,col,c0=0,tx='s')=>{for(let i=0;i<n;i++){const th=c0-span+2*span*(i+.5)/n+rr(-jit,jit),et=typeof eT==='function'?eT(i,th):eT;
  const A=sp3(C3,th+sweep*.2,eR,RS(v)-.4),B=sp3(C3,th+sweep*.6,(eR+et)/2+5,RS(v)+1.1),C=sp3([0,0,0],th+sweep,et,H3R+1.4);lock(A,B,C,w*rr(.85,1.15),w1,tx,col)}};
 const tails=(n,span,eR,L,w,spread,v,o={})=>{for(let i=0;i<n;i++){const th=180-span+2*span*(i+.5)/n+rr(-4,4),Lk=L*rr(o.even?.92:.74,1.08);
  const A=sp3(C3,th,Math.max(eR,o.low?eR:18)+rr(-5,5),RS(v)-.5),B=sp3([0,0,0],th+(th-180)*.1,o.bend||-36,H3R+1.3+spread*.35),thT=180+(th-180)*(1+spread*.05),ro=(o.ro||9.2)+spread*.8+rr(-.6,.6)+(o.flick?2.2:0);
  const C=[ro*Math.sin(thT*DR3),H3R+Lk-(o.flick?1.6:0),ro*Math.cos(thT*DR3)];lock(A,B,C,w*rr(.88,1.12),o.w1!=null?o.w1:.4,o.tx||'s',o.col)}};
 const sides=(n,t0,t1,eR,eT,w,v,o={})=>{for(const sg of[1,-1])for(let i=0;i<n;i++){const th=sg*(t0+(t1-t0)*(i+.5)/n+rr(-3,3)),et=eT+rr(-4,4);
  const A=sp3(C3,th,eR,RS(v)-.4),B=sp3([0,0,0],th+sg*(o.back||6),(eR+et)/2+4,H3R+2.6+(o.puff||0)),C=sp3([0,0,0],th+sg*(o.back||10),et,H3R+(o.out||1.6));lock(A,B,C,w*rr(.85,1.12),o.w1!=null?o.w1:.45,o.tx||'s',o.col)}};
 const meridians=(n,x0,x1,a0,a1,v,sw=0)=>{for(let i=0;i<n;i++){const x=x0+(x1-x0)*i/Math.max(1,n-1)+rr(-.6,.6);P.lines.push({x,sw,a0:a0+rr(-4,4),a1:a1+rr(-6,6),r:RS(v)+.15})}};
 const texTop=(ef,v,n,len,flow,w=3.3,col)=>{tufts(n,-160,160,50,88,len,w,flow,.45,v,col);
  for(let th=-150;th<=150;th+=15){if(Math.abs(th)<38)continue;const el=ef(th)+6,A=sp3(C3,th,el,RS(v)-.6),T=sp3(C3,th+Math.sign(th)*26,el-4,RS(v)+.6);lock(A,v3a(A,v3n(v3a(T,A,-1)),2),T,w*rr(.85,1.1),.3,'s',col)}
  tufts(6,-36,36,38,46,len*.85,w*.95,[0,-.85,.5],.3,v,col)};
 const curls=(n,e0,v,rad,ef,col)=>{for(let i=0;i<n;i++){const k=(i+.5)/n,el=e0+(90-e0)*Math.sqrt(k)*.98,th=i*137.508;if(ef&&el<ef(th)-2)continue;P.curls.push({P:sp3(C3,th,el,RS(v)+.3),r:rad*rr(.85,1.15),col})}};
 // cachos numa faixa de azimute (moicano cacheado)
 const curlStrip=(n,span,e0,v,rad,col)=>{for(let i=0;i<n;i++){const front=i%2===0,th=(front?0:180)+rr(-span,span),el=rr(e0,90);P.curls.push({P:sp3(C3,th,el,RS(v)+.3),r:rad*rr(.85,1.15),col})}};
 const rows=(xs,a0,a1,w,v,big)=>{for(const x of xs)P.rows.push({x,a0,a1,w,r:RS(v),big})};
 const ball=(th,el,v,r,o={})=>P.balls.push({P:sp3(C3,th,el,RS(v)+r*.55),r,tx:o.tx||'s',band:o.band,col:o.col});
 const band=(ea,eb,ec,v,col,w=2.2)=>P.bands.push({ea,eb,ec,v,col,w});
 const box=(r,y0,y1,col)=>P.boxes.push({r,y0,y1,col});
 const SB=e=>[[0,32],[50,30],[64,e+22],[78,e],[110,e-4],[140,e-10],[180,e-14]];
 const fadeLow=c=>{for(const[e,a]of[[-12,.13],[-4,.14],[4,.16],[12,.18]])stub(SB(e),a,c)};
 const fadeSkin=c=>{for(const[e,a]of[[-2,.05],[6,.08],[14,.12],[22,.17]])stub(SB(e),a,c)};
 const fadeHigh=c=>{for(const[e,a]of[[8,.06],[16,.1],[24,.15]])stub(SB(e),a,c)};
 const fadeTaper=c=>{stub(SB(-14),.28,c);stub(SB(-6),.26,c)};
 const fadeBurst=()=>{stub([[0,32],[50,30],[60,8],[76,28],[90,36],[104,28],[118,6],[150,-18],[180,-26]],.17);stub([[0,32],[50,30],[60,14],[76,34],[90,42],[104,34],[118,12],[150,-8],[180,-16]],.17)};
 const FULL=[[0,27],[35,21],[70,2],[100,-8],[140,-20],[180,-30]],TOP=[[0,30],[40,27],[70,36],[95,38],[125,24],[150,4],[180,-22]],
  SK=[[0,30],[40,28],[70,42],[95,44],[125,26],[150,2],[180,-20]],LOW=[[0,29],[40,24],[70,10],[100,2],[140,-10],[180,-20]],
  LONG=[[0,26],[35,18],[70,-6],[100,-16],[140,-28],[180,-36]],STRIP=[[0,32],[20,46],[45,70],[90,78],[135,70],[160,46],[180,22]],
  HAWK=[[0,32],[25,40],[55,62],[90,70],[125,62],[155,40],[180,10]];
 // franja reta curta (crop, César)
 const cropFringe=(v,eT,n=13,span=50,col)=>fringe(n,span,46,eT,3.2,0,v,1.5,1.4,col);
 // mechas penteadas de um ponto para o outro (risca, para trás)
 const combed=(n,th0,th1,elA,elC,dth,v,w,col,tx='s')=>{for(let i=0;i<n;i++){const th=th0+(th1-th0)*(i+.5)/n+rr(-3,3);const A=sp3(C3,th,elA,RS(v)-.3),B=sp3(C3,th+dth*.4,(elA+elC)/2+8,RS(v)+1.5),C=sp3(C3,th+dth,elC,RS(v)+.6);lock(A,B,C,w*rr(.88,1.1),.6,tx,col)}};
 // cordas longas caindo do alto (dreads, tranças, liso longo)
 const ropes=(n,tx,w,L,v,o={})=>{for(let i=0;i<n;i++){const th=-180+360*(i+.5)/n+rr(-5,5),a=Math.abs(ang3(th)),A=sp3(C3,th,rr(o.e0||58,o.e1||82),RS(v)-.3);let B,C;
   if(a<(o.faceOpen||64)){const A2=sp3(C3,th,rr(36,48),RS(v)-.3);A[0]=A2[0];A[1]=A2[1];A[2]=A2[2];B=sp3(C3,th*.5,86,RS(v)+5);C=sp3([0,0,0],180-th*.6,rr(14,30)-L*.4,H3R+3.4)}
   else if(a<125){B=sp3([0,0,0],th+Math.sign(th)*14,30,H3R+3.2);C=sp3([0,0,0],th+Math.sign(th)*24,rr(-24,-36)-L*.5,H3R+2.2)}
   else{B=sp3([0,0,0],th,10,H3R+3.4);const ro=9.5+rr(-1,1);C=[ro*Math.sin(th*DR3),H3R+L*rr(.85,1.1),ro*Math.cos(th*DR3)]}
   lock(A,B,C,w*rr(.9,1.1),o.w1!=null?o.w1:w*.8,tx,o.col)}};
 // mechas presas indo para um ponto (rabo, coque, dreads presos)
 const gather=(n,th0,el0,v,w,tx='s',col)=>{const T=sp3(C3,th0,el0,RS(v)+1);for(let i=0;i<n;i++){const th=-170+340*(i+.5)/n+rr(-6,6);if(Math.abs(ang3(th-th0))<30)continue;const A=sp3(C3,th,rr(28,46)+(Math.abs(ang3(th))>110?-30:0),RS(v)-.2),B=sp3(C3,(th+th0)/2,Math.max(el0,60),RS(v)+1.4);lock(A,B,T,w,w*.6,tx,col)}};
 const tail=(th,el,L,w,v,tx='s',col,n=5,spread=1.6)=>{const A0=sp3(C3,th,el,RS(v)+1.2);for(let i=0;i<n;i++){const o=(i-(n-1)/2)*spread*.5;const B=v3a(A0,[o*.6,4,-3.5]),C=v3a(A0,[o*1.1+rr(-.5,.5),L*rr(.9,1.05),-4.5-rr(0,2)]);lock(A0,B,C,w*rr(.85,1.1),w*.4,tx,col)}};
 // caixa (flat top / high top)
 switch(hs){
  case 46:stub(FULL,.42);stub(TOP,.14);break;// raspado
  case 47:fadeSkin();stub(TOP,.5);break;// raspado com degradê navalhado
  case 48:fadeLow();cap(TOP,1.1);texTop(keys3(TOP),1.1,16,2.6,[0,-.6,-.5],2.6);break;// militar
  case 49:fadeSkin();cap(SK,1.3);texTop(keys3(SK),1.3,18,3,[0,-.8,-.3],2.8);break;// militar navalhado
  case 50:fadeHigh();cap(TOP,1.6);texTop(keys3(TOP),1.6,14,2.6,[0,-.3,.5],2.8);cropFringe(1.6,24);break;// crop francês
  case 51:fadeHigh();cap(TOP,1.6,BLEACH);texTop(keys3(TOP),1.6,14,2.6,[0,-.3,.5],2.8,BLEACH);cropFringe(1.6,24,13,50,BLEACH);break;// crop platinado
  case 52:fadeLow();cap(LOW,1.4);meridians(7,-9,9,40,170,1.4);fringe(15,60,46,23,3.1,0,1.4,1.9,1);break;// César
  case 53:fadeLow();cap(TOP,2.2);texTop(keys3(TOP),2.2,10,3,[0,-.6,-.6],3);tufts(16,-34,34,34,52,8.4,4.4,[0,-1.3,-.15],.18,2.2);break;// topete
  case 54:fadeSkin();cap(SK,2.4);tufts(18,-30,30,36,54,9.4,4.6,[0,-1.4,-.25],.16,2.4);tufts(12,-150,150,60,88,3.4,3.2,[0,-.6,-.8],.3,2.4);break;// topete navalhado
  case 55:fadeTaper();cap(TOP,3.6);meridians(8,-9,9,40,170,3.6);combed(12,-34,34,34,70,0,3.6,4.8);tufts(10,-26,26,38,50,7,5,[0,-1.2,-.9],.12,3.6);break;// pompadour
  case 56:fadeTaper();cap(FULL,1.3);meridians(10,-10,10,30,176,1.3);combed(10,-50,50,32,150,0,1.3,4);break;// para trás com gel
  case 57:fadeSkin();cap(TOP,1.8);meridians(8,-8,8,34,170,1.8);combed(9,-36,36,36,140,0,1.8,4.4);break;// para trás com undercut
  case 58:fadeLow();cap(TOP,1.2);tufts(34,-170,170,32,88,7,3.2,[0,-1,0],.35,1.2);break;// espetado
  case 59:fadeLow();cap(TOP,1.2);tufts(34,-170,170,32,88,7,3.2,[0,-1,0],.35,1.2,BLEACH);break;// espetado platinado
  case 60:fadeSkin();cap(HAWK,1.6);tufts(24,-30,30,34,88,7.4,3.8,[0,-1.2,-.3],.3,1.6);tufts(10,150,210,50,88,5.5,3.6,[0,-1,.2],.3,1.6);break;// falso moicano
  case 61:fadeSkin();cap(STRIP,1);for(let i=0;i<20;i++){const fr=i/19,th=fr<.5?rr(-8,8):180+rr(-8,8),el=fr<.5?30+fr*2*60:90-(fr-.5)*2*70;tufts(1,th,th,el,el,10.5,4.2,[0,-1.6,0],.12,1)}break;// moicano
  case 62:cap(FULL,2.2);P.part={th:0,e0:30,e1:78,v:2.2};fringe(6,22,50,(i)=>rr(14,20),4,-30,2.2,.4,2,null,-26);fringe(6,22,50,(i)=>rr(14,20),4,30,2.2,.4,2,null,26);sides(5,62,124,40,-10,4,2.2,{out:1,w1:1.3});tails(10,64,22,8,4,1.4,2.2,{w1:1.2});meridians(4,-8,8,40,150,2.2);break;// repartido anos 90
  case 63:cap(LONG,2.6);P.part={th:0,e0:28,e1:78,v:2.6};fringe(7,24,50,(i)=>rr(2,10),4.2,-40,2.6,.45,2,null,-28);fringe(7,24,50,(i)=>rr(2,10),4.2,40,2.6,.45,2,null,28);sides(6,62,124,38,-28,4.4,2.6,{out:1.4});tails(12,70,22,13,4.4,2.2,2.6);break;// repartido longo
  case 64:fadeTaper();cap(LOW,1.8);P.part={th:-34,e0:30,e1:80,v:1.8};combed(11,-30,70,54,28,-38,1.8,4.4);meridians(6,-9,9,44,160,1.8,.04);tails(8,50,18,3,3.6,.8,1.8,{even:true,w1:1.4});break;// risca clássica
  case 65:cap(FULL,2.4);fringe(17,72,58,22,4,0,2.4,1.7,1);sides(6,70,132,40,14,4.2,2.4,{out:.8,w1:1.9});tails(13,82,24,3.5,4.2,1,2.4,{even:true,w1:1.9});meridians(6,-9,9,50,160,2.4);break;// tigelinha
  case 66:cap(FULL,2.6);P.part={th:36,e0:30,e1:80,v:2.6};fringe(9,40,62,(i)=>10+i*1.6,4.6,-44,2.6,.4,3,null,-6);sides(5,64,124,40,-14,4.2,2.6,{out:1});tails(12,70,24,10,4.2,2,2.6);break;// franja de lado
  case 67:fadeLow();cap(TOP,2.6);curls(62,30,2.6,2.6,keys3(TOP));break;// cacheado em cima, degradê
  case 68:fadeSkin();cap(SK,3);curls(70,34,3,2.9,keys3(SK));break;// cacheado em cima, navalhado
  case 69:cap(FULL,3.4);curls(112,-14,3.4,2.9,keys3(FULL));break;// cacheado médio
  case 70:cap(LONG,3.8);curls(130,-22,3.8,3,keys3(LONG));tails(12,72,20,15,4.4,2.2,3.8,{tx:'w'});sides(5,64,126,34,-30,4.4,3.8,{tx:'w',out:1.6});break;// cachos longos
  case 71:cap(FULL,7.4);curls(210,-18,7.4,3.4,keys3(FULL));break;// black power
  case 72:cap(FULL,4.2);curls(150,-14,4.2,2.9,keys3(FULL));break;// black power curto
  case 73:fadeLow();cap(TOP,5.6);curls(160,20,5.6,3.2,keys3(TOP));break;// black power com degradê
  case 74:fadeSkin();cap(HAWK,2.4);curlStrip(64,24,28,4.6,3);break;// moicano cacheado
  case 75:fadeSkin();cap(SK,1.6);box(15.2,-8,-27);break;// high top
  case 76:fadeLow();cap(FULL,.8);for(let i=0;i<14;i++)P.lines.push({x:-11+22*i/13,sw:(i%2?.06:-.06),a0:24,a1:178,r:RS(.8)+.15,wave:1});break;// ondas 360
  case 77:fadeSkin();cap(SK,1);for(let i=0;i<44;i++){const k=(i+.5)/44,el=44+46*Math.sqrt(k),th=i*137.508,A=sp3(C3,th,el,RS(1)-.4),no=v3n(v3a(A,C3,-1)),d=v3n([no[0],no[1]-.7,no[2]]);lock(A,v3a(A,no,2.4),v3a(A,d,rr(5.4,7)),2.7,2,'t')}break;// twists altos
  case 78:cap(FULL,1.2);ropes(34,'t',2.6,9,1.2,{w1:2});break;// twists longos
  case 79:fadeLow();cap([[0,32],[40,30],[70,40],[95,42],[125,24],[155,-6],[180,-20]],.5);rows([-9.4,-6.7,-4,-1.3,1.3,4,6.7,9.4],26,184,2.4,.8,false);tails(8,44,-18,14,2.4,.8,.6,{tx:'b',w1:1.4,even:true,ro:8,low:true,bend:-30});break;// nagô reto
  case 80:fadeLow();cap([[0,32],[40,30],[70,42],[95,44],[125,26],[155,-4],[180,-18]],.5);rows([-7.5,-4.5,-1.5,1.5,4.5,7.5],26,150,2.5,.8,false);ball(180,52,1,4.6,{tx:'b'});break;// nagô com coque
  case 81:cap(FULL,1);ropes(38,'b',2.6,18,1,{w1:2});break;// box braids
  case 82:cap(FULL,1);gather(26,180,70,1,2.4,'b');tail(180,70,16,2.6,1,'b',null,6,2);ball(180,70,1.4,3.2,{band:'#d8b13a',tx:'b'});break;// box braids presas
  case 83:fadeLow();cap([[0,32],[45,32],[80,40],[110,34],[140,10],[180,-14]],1);for(let i=0;i<30;i++){const k=(i+.5)/30,el=38+52*Math.sqrt(k),th=i*137.508,A=sp3(C3,th,el,RS(1)-.4),no=v3n(v3a(A,C3,-1)),d=v3n([no[0]*1.1,no[1]-.1,no[2]*1.1]);lock(A,v3a(A,no,2.4),v3a(A,d,rr(5.6,7.4)),3.2,2.6,'d')}break;// dreads curtos
  case 84:cap(FULL,1.4);ropes(34,'d',3,20,1.4,{w1:2.4});break;// dreads longos
  case 85:cap(FULL,1.2);gather(24,180,60,1.2,3,'d');ball(180,64,1.4,5.6,{tx:'d'});break;// dreads presos em coque
  case 86:cap(FULL,1.4);meridians(10,-10,10,30,140,1.4);combed(12,-60,60,30,120,0,1.4,4.2);ball(180,46,1.4,4.8,{band:'#1a1a1a'});break;// coque
  case 87:fadeSkin();cap(TOP,1.6);meridians(8,-8,8,36,140,1.6);combed(9,-36,36,36,120,0,1.6,4.2);ball(180,58,1.6,4.4,{band:'#1a1a1a'});break;// coque com undercut
  case 88:fadeSkin();cap(TOP,1.2);meridians(8,-8,8,36,150,1.2);ball(180,80,1.2,3.8,{band:'#c8102e'});tail(180,82,5,2.6,1.2,'s',null,3,1.2);break;// samurai
  case 89:cap(FULL,1.6);meridians(10,-10,10,30,170,1.6);combed(12,-70,70,30,150,0,1.6,4.2);ball(180,14,1.6,2.2,{band:'#1a1a1a'});tail(180,12,16,3.4,1.6,'s',null,6,2);break;// rabo de cavalo
  case 90:cap(LONG,2);P.part={th:0,e0:30,e1:70,v:2};sides(6,64,124,36,-34,4.4,2,{out:1.4});tails(12,70,20,18,4.2,2,2);ball(180,52,2,2.6,{band:'#1a1a1a'});break;// meio preso
  case 91:cap(LONG,2.2);P.part={th:-12,e0:28,e1:80,v:2.2};fringe(6,22,52,(i)=>rr(-6,4),4.4,-38,2.2,.5,2,null,-30);fringe(5,20,52,(i)=>rr(-6,4),4.4,38,2.2,.5,2,null,22);sides(7,62,126,36,-48,4.6,2.2,{out:1.6});tails(14,74,20,22,4.6,2.6,2.2);break;// longo liso
  case 92:cap(LONG,3);P.part={th:10,e0:28,e1:80,v:3};fringe(6,22,52,(i)=>rr(-8,2),4.6,-40,3,.5,2,null,-24,'w');fringe(5,20,52,(i)=>rr(-8,2),4.6,40,3,.5,2,null,30,'w');sides(7,62,126,36,-46,4.8,3,{out:2,tx:'w',puff:1});tails(14,76,20,21,4.8,3,3,{tx:'w'});break;// longo ondulado
  case 93:cap(FULL,2.4);P.part={th:-20,e0:30,e1:78,v:2.4};fringe(8,30,54,(i)=>rr(8,16),4.2,-34,2.4,.4,3,null,-14);sides(6,62,126,38,-34,4.4,2.4,{out:1.4});tails(13,72,22,15,4.4,2.4,2.4);break;// altura do ombro
  case 94:cap(FULL,2.8);tufts(22,-180,180,48,86,6,4,[0,-.2,-.5],.9,2.8,null,'w');fringe(9,48,56,(i)=>rr(12,24),4.2,10,2.8,.4,7,null,0,'w');sides(5,62,124,40,-16,4.2,2.8,{tx:'w',out:1.2});tails(11,68,22,12,4.2,2.2,2.8,{tx:'w'});break;// surfista
  case 95:fadeSkin();cap(STRIP,.8);rows([-3.2,0,3.2],22,186,3.4,1,true);tail(180,-6,20,3.6,1,'b',null,1,0);break;// viking
  case 96:fadeSkin();cap(TOP,2.6);combed(14,-40,40,36,40,-70,2.6,4.8);meridians(6,-8,8,44,160,2.6,-.05);break;// undercut jogado de lado
  case 97:fadeLow();cap(TOP,3);tufts(42,-178,178,36,88,6.2,3.8,[0,-.4,0],1.1,3);break;// despojado
  case 98:fadeHigh();cap(TOP,2.2);texTop(keys3(TOP),2.2,14,4,[0,-.4,.4],3.2);fringe(11,46,54,(i)=>rr(22,27),3.6,8,2.2,.2,6);break;// franja texturizada
  case 99:fadeSkin();cap(SK,1.4);box(14.6,-9,-24);break;// flat top
  case 100:cap(FULL,1.2);meridians(10,-10,10,30,170,1.2);combed(12,-70,70,30,150,0,1.2,4);tail(180,8,24,3.6,1.2,'b',null,1,0);break;// trança única
  case 101:fadeLow();cap(TOP,2.8);curls(60,30,2.8,2.7,keys3(TOP));tails(12,60,18,12,4,1.6,2.8,{tx:'w'});break;// mullet cacheado
  case 102:fadeLow();cap(TOP,2.6,BLEACH);curls(62,30,2.6,2.6,keys3(TOP),BLEACH);break;// cachos platinados
  case 103:stub(FULL,.62,'#e3d29c');stub(TOP,.25,'#e3d29c');break;// raspado platinado
  case 104:cap(LONG,2.4);P.part={th:0,e0:30,e1:44,v:2.4};band(29,6,7,2.6,'#f4f4f4',2.4);sides(7,62,126,36,-46,4.6,2.4,{out:1.6});tails(14,74,20,21,4.6,2.6,2.4);fringe(8,30,50,(i)=>rr(-2,8),4.2,0,2.4,.4,3);break;// longo com faixa
  case 105:cap(FULL,6.4);curls(180,-12,6.4,3.3,keys3(FULL));band(19.5,5,5.5,6.8,'#e0242b',2.8);break;// black power com faixa
 }
 return P}
{const _b=build3;build3=function(hs){return hs>=HSX0?build3x(hs):_b(hs)}}

// desenho: igual ao original, mais coques, faixas, caixas e mechas/calotas de outra cor
{const _ls=lockSVG;lockSVG=function(L,ps,hc){return _ls(L,ps,L.col||hc)}}
function ballSVG(B,ps,hc){const q=pj3(B.P,ps),c=B.col||hc,r=B.r,dk=hexMix(c,'#000000',.32),hi=hexMix(c,'#ffffff',lum3(c)<.25?.25:.32),ln=hexMix(c,'#000000',.55);
 let s=`<circle cx="${f2(q[0])}" cy="${f2(q[1])}" r="${f2(r+.5)}" fill="${dk}"/><circle cx="${f2(q[0])}" cy="${f2(q[1]-.3)}" r="${f2(r)}" fill="${c}"/>`;
 if(B.tx==='b'||B.tx==='d'){for(let i=0;i<7;i++){const a=i*51,x=q[0]+Math.cos(a*DR3)*r*.5,y=q[1]+Math.sin(a*DR3)*r*.5;s+=`<ellipse cx="${f2(x)}" cy="${f2(y)}" rx="${f2(r*.42)}" ry="${f2(r*.24)}" transform="rotate(${a+60} ${f2(x)} ${f2(y)})" fill="${hexMix(c,'#ffffff',.08)}" stroke="${ln}" stroke-width=".3" stroke-opacity=".6"/>`}}
 else s+=`<path d="M${f2(q[0]-r*.7)} ${f2(q[1])}A${f2(r*.7)} ${f2(r*.6)} 0 0 1 ${f2(q[0]+r*.7)} ${f2(q[1]-.2)}M${f2(q[0]-r*.5)} ${f2(q[1]+r*.35)}A${f2(r*.55)} ${f2(r*.45)} 0 0 1 ${f2(q[0]+r*.6)} ${f2(q[1]+r*.2)}" stroke="${ln}" stroke-width=".42" stroke-opacity=".5" fill="none"/><ellipse cx="${f2(q[0]-r*.25)}" cy="${f2(q[1]-r*.4)}" rx="${f2(r*.35)}" ry="${f2(r*.2)}" fill="${hi}" opacity=".55"/>`;
 if(B.band){const C=pj3(v3a(B.P,v3n(v3a(C3,B.P,-1)),r*.85),ps);s+=`<ellipse cx="${f2((q[0]+C[0])/2)}" cy="${f2((q[1]+C[1])/2)}" rx="${f2(r*.6)}" ry="${f2(r*.32)}" fill="${B.band}"/>`}
 return{z:q[2],s}}
function bandSVG(Bd,ps){let d='',on=false;for(let th=-180;th<=180;th+=6){const el=Bd.ea+Bd.eb*Math.cos(th*DR3)+Bd.ec*Math.cos(2*th*DR3),q=pj3(sp3(C3,th,el,H3R+Bd.v+.5),ps);if(q[2]<-1){on=false;continue}d+=(on?'L':'M')+f2(q[0])+' '+f2(q[1]);on=true}
 return d?`<path d="${d}" stroke="${hexMix(Bd.col,'#000000',.3)}" stroke-width="${Bd.w+.6}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${Bd.col}" stroke-width="${Bd.w}" fill="none" stroke-linecap="round"/>`:''}
function boxSVG(X,ps,hc){const c=X.col||hc,cx=pj3(C3,ps)[0],w=X.r,top=38+C3[1]+X.y1,bot=38+C3[1]+X.y0,dk=hexMix(c,'#000000',.35),hi=hexMix(c,'#ffffff',lum3(c)<.25?.2:.3),id='bx'+(++FIG_N);
 let s=`<defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${dk}"/><stop offset=".3" stop-color="${c}"/><stop offset=".7" stop-color="${c}"/><stop offset="1" stop-color="${dk}"/></linearGradient></defs>`;
 s+=`<path d="M${f2(cx-w)} ${f2(bot)}V${f2(top+2.4)}Q${f2(cx-w)} ${f2(top)} ${f2(cx-w+2.4)} ${f2(top)}H${f2(cx+w-2.4)}Q${f2(cx+w)} ${f2(top)} ${f2(cx+w)} ${f2(top+2.4)}V${f2(bot)}Z" fill="url(#${id})"/>`;
 s+=`<path d="M${f2(cx-w+2)} ${f2(top+.8)}H${f2(cx+w-2)}" stroke="${hi}" stroke-width="1" stroke-opacity=".6"/>`;
 let dots='';const R=rng3(7);for(let i=0;i<70;i++){const x=cx-w+1+R()*(2*w-2),y=top+1.5+R()*(bot-top-2);dots+=`M${f2(x)} ${f2(y)}h.01`}
 s+=`<path d="${dots}" stroke="${hexMix(c,'#000000',.5)}" stroke-width=".9" stroke-linecap="round" stroke-opacity=".35"/>`;return s}
h3parts=function(hs,hc,ps){const key=hs+'|'+hc+'|'+ps;if(H3P[key])return H3P[key];const D=h3def(hs),back=[],front=[];let stub='',caps='',tex='';
 for(const S of D.stub)stub+=`<path d="${capPath([0,0,0],H3R+.15,S.ef,ps)}" fill="${S.col||hc}" opacity="${S.a}"/>`;
 for(const K of D.cap){const c=K.col||hc,sh=v3a(C3,[0,-.7,0]);caps+=`<path d="${capPath(C3,K.r,K.ef,ps)}" fill="${hexMix(c,'#000000',.3)}"/><path d="${capPath(sh,K.r-.5,K.ef,ps)}" fill="${c}"/>`;
  caps+=`<path d="${capPath(v3a(C3,[0,-.9,0]),K.r-.9,()=>Math.max(52,0),ps)}" fill="${hexMix(c,'#ffffff',lum3(c)<.25?.14:.2)}" opacity=".5"/>`}
 for(const X of D.boxes||[])caps+=boxSVG(X,ps,hc);
 if(D.part){const p=D.part;let d='';for(let e=p.e0;e<=p.e1;e+=4){const q=pj3(sp3(C3,p.th,e,H3R+p.v+.2),ps);if(q[2]<-.5){d+=' ';continue}d+=(d&&!d.endsWith(' ')?'L':'M')+f2(q[0])+' '+f2(q[1])}
  if(d.trim())tex+=`<path d="${d.replace(/ M/g,'M').trim()}" stroke="${hexMix(hc,'#000000',.55)}" stroke-width=".9" fill="none" stroke-linecap="round"/>`}
 for(const l of D.lines){let d='',on=false;for(let a=l.a0;a<=l.a1;a+=6){const x=l.x+l.sw*(a-l.a0)+(l.wave?Math.sin(a*DR3*9)*.7:0),ro=Math.sqrt(Math.max(1,l.r*l.r-x*x)),q=pj3(v3a(C3,[x,-ro*Math.sin(a*DR3),ro*Math.cos(a*DR3)]),ps);
   if(q[2]<.4){on=false;continue}d+=(on?'L':'M')+f2(q[0])+' '+f2(q[1]);on=true}
  if(d)tex+=`<path d="${d}" stroke="${hexMix(hc,'#000000',.45)}" stroke-width="${l.wave?.6:.42}" stroke-opacity="${l.wave?.6:.5}" fill="none"/>`}
 for(const r of D.rows){const ro0=Math.sqrt(r.r*r.r-r.x*r.x),st=r.big?11:9.5;for(let a=r.a0;a<=r.a1;a+=st){const P=v3a(C3,[r.x,-ro0*Math.sin(a*DR3),ro0*Math.cos(a*DR3)]),q=pj3(P,ps);
   const P2=v3a(C3,[r.x,-ro0*Math.sin((a+2)*DR3),ro0*Math.cos((a+2)*DR3)]),q2=pj3(P2,ps),an=Math.atan2(q2[1]-q[1],q2[0]-q[0])/DR3,sq=Math.max(.25,Math.min(1,Math.hypot(q2[0]-q[0],q2[1]-q[1])/(ro0*2*DR3)));
   const el=`<ellipse cx="${f2(q[0])}" cy="${f2(q[1])}" rx="${f2(r.w*.62*sq+.3)}" ry="${f2(r.w*.5)}" transform="rotate(${f2(an)} ${f2(q[0])} ${f2(q[1])})" fill="${hexMix(hc,'#000000',.12)}" stroke="${hexMix(hc,'#000000',.55)}" stroke-width=".3"/>`;
   (q[2]>=0?front:back).push({z:q[2]-(q[2]>=0?40:0),s:el})}}
 for(const c of D.curls){const q=pj3(c.P,ps),r=c.r,cc=c.col||hc,col=hexMix(cc,'#000000',Math.min(.4,Math.max(.04,.16-q[2]/42)));
  (q[2]>=-1?front:back).push({z:q[2],base:`<circle cx="${f2(q[0])}" cy="${f2(q[1])}" r="${f2(r*1.22)}" fill="${hexMix(cc,'#000000',.26)}"/>`,s:`<circle cx="${f2(q[0])}" cy="${f2(q[1])}" r="${f2(r)}" fill="${col}" stroke="${hexMix(cc,'#000000',.5)}" stroke-width=".3" stroke-opacity=".6"/><path d="M${f2(q[0]-r*.55)} ${f2(q[1]+r*.1)}A${f2(r*.55)} ${f2(r*.55)} 0 1 1 ${f2(q[0]+r*.2)} ${f2(q[1]+r*.5)}" stroke="${hexMix(cc,'#ffffff',lum3(cc)<.25?.28:.35)}" stroke-width=".42" stroke-opacity=".5" fill="none"/>`})}
 for(const L of D.locks){const o=lockSVG(L,ps,hc);(o.z>=-2.5?front:back).push(o)}
 for(const B of D.balls||[]){const o=ballSVG(B,ps,hc);(o.z>=-3?front:back).push(o)}
 back.sort((a,b)=>a.z-b.z);front.sort((a,b)=>a.z-b.z);const J=g=>g.map(o=>o.base||'').join('')+g.map(o=>o.s).join('');
 let fr=J(front);for(const Bd of D.bands||[])fr+=bandSVG(Bd,ps);
 return H3P[key]={back:J(back),stub,caps,tex,front:fr}};

// ordem no editor: categorias
const HS_CAT=[
 ['hcMul',[30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,101]],
 ['hcShort',[0,1,2,25,46,47,103,48,49,50,51,52,14,16,17,26,64,56,57,24]],
 ['hcTop',[53,54,55,6,58,59,60,61,7,96,97,98,99,75,12,27]],
 ['hcCurl',[8,15,67,68,102,69,70,72,71,73,105,74,4]],
 ['hcBraid',[20,21,38,40,79,80,76,77,78,81,82,83,84,85,5,29,39,95,100,11]],
 ['hcLong',[62,63,65,66,13,18,93,94,91,92,104,90,9,22,23,28,10,3,19,86,87,88,89]]];
K('hcMul','Mullets','Mullets','Mullets','Mulets','Mullet','Mullets');K('hcShort','Curtos e raspados','Short & buzzed','Cortos y rapados','Courts et rasés','Corti e rasati','Kurz & rasiert');
K('hcTop','Topetes e moicanos','Quiffs & mohawks','Tupés y crestas','Bananes et crêtes','Ciuffi e creste','Tollen & Iros');K('hcCurl','Cacheados e black power','Curls & afros','Rizos y afros','Bouclés et afros','Ricci e afro','Locken & Afros');
K('hcBraid','Tranças, twists e dreads','Braids, twists & dreads','Trenzas, twists y rastas','Tresses, twists et dreads','Trecce, twist e dread','Zöpfe, Twists & Dreads');K('hcLong','Médios e longos','Medium & long','Medios y largos','Mi-longs et longs','Medi e lunghi','Mittel & lang');
{const seen=new Set(),ord=[];for(const[,a]of HS_CAT)for(const h of a)if(!seen.has(h)&&h<N_HSX){seen.add(h);ord.push(h)}for(let h=0;h<N_HSX;h++)if(!seen.has(h))ord.push(h);HS_ORD.length=0;HS_ORD.push(...ord)}
LIM.hs=N_HSX;
const HS_NEW=[['Raspado','Buzz cut','Rapado','Rasé','Rasato','Buzzcut'],['Raspado navalhado','Skin buzz','Rapado degradado','Rasé dégradé','Rasato sfumato','Buzzcut Skin Fade'],
 ['Militar','Crew cut','Corte militar','Coupe militaire','Taglio militare','Bürstenschnitt'],['Militar navalhado','Crew cut skin fade','Militar degradado','Militaire dégradé','Militare sfumato','Bürste mit Skin Fade'],
 ['Crop francês','French crop','Crop francés','Crop français','Crop francese','French Crop'],['Crop platinado','Bleached crop','Crop platino','Crop décoloré','Crop platino','Gebleichter Crop'],
 ['César','Caesar','César','César','Taglio Cesare','Caesar'],['Topete','Quiff','Tupé','Banane','Ciuffo','Tolle'],['Topete navalhado','Skin fade quiff','Tupé degradado','Banane dégradée','Ciuffo sfumato','Tolle mit Skin Fade'],
 ['Pompadour','Pompadour','Pompadour','Pompadour','Pompadour','Pompadour'],['Para trás com gel','Slick back','Engominado','Gominé','Tirati indietro','Zurückgegelt'],['Para trás com undercut','Slick back undercut','Engominado con undercut','Gominé undercut','Indietro con undercut','Zurückgegelt mit Undercut'],
 ['Espetado','Spiky','De punta','En pointes','A punta','Stachelig'],['Espetado platinado','Frosted spikes','Puntas platino','Pointes décolorées','Punte platino','Gebleichte Stacheln'],
 ['Falso moicano','Faux hawk','Cresta falsa','Faux hawk','Finta cresta','Faux Hawk'],['Moicano','Mohawk','Mohicano','Iroquoise','Moicano','Irokese'],
 ['Repartido anos 90','90s curtains','Cortinas años 90','Rideaux années 90','A tendina anni 90','90er Mittelscheitel'],['Repartido longo','Long curtains','Cortinas largas','Rideaux longs','A tendina lungo','Langer Mittelscheitel'],
 ['Risca clássica','Classic side part','Raya clásica','Raie classique','Riga classica','Klassischer Scheitel'],['Tigelinha','Bowl cut','Tazón','Coupe au bol','A scodella','Topfschnitt'],
 ['Franja de lado','Side fringe','Flequillo lateral','Frange de côté','Frangia laterale','Seitenpony'],['Cacheado em cima','Curly top fade','Rizos arriba','Boucles dessus','Ricci sopra','Locken oben'],
 ['Cacheado navalhado','Curly skin fade','Rizos con degradado','Bouclés dégradés','Ricci sfumati','Locken mit Skin Fade'],['Cacheado médio','Medium curls','Rizos medios','Boucles mi-longues','Ricci medi','Mittellange Locken'],
 ['Cachos longos','Long curls','Rizos largos','Boucles longues','Ricci lunghi','Lange Locken'],['Black power grande','Big afro','Afro grande','Grand afro','Afro grande','Großer Afro'],
 ['Black power curto','Short afro','Afro corto','Afro court','Afro corto','Kurzer Afro'],['Black power com degradê','Tapered afro','Afro degradado','Afro dégradé','Afro sfumato','Afro mit Fade'],
 ['Moicano cacheado','Frohawk','Frohawk','Frohawk','Frohawk','Frohawk'],['High top','High top','High top','High top','High top','High Top'],['Ondas 360','360 waves','Ondas 360','Vagues 360','Onde 360','360 Waves'],
 ['Twists altos','High twists','Twists altos','Twists hauts','Twist alti','Hohe Twists'],['Twists longos','Long twists','Twists largos','Twists longs','Twist lunghi','Lange Twists'],
 ['Nagô reto','Straight cornrows','Trenzas pegadas','Nattes collées','Treccine dritte','Gerade Cornrows'],['Nagô com coque','Cornrows with bun','Trenzas con moño','Nattes et chignon','Treccine con chignon','Cornrows mit Dutt'],
 ['Box braids','Box braids','Trenzas box','Box braids','Box braids','Box Braids'],['Box braids presas','Tied box braids','Trenzas box recogidas','Box braids attachées','Box braids raccolte','Gebundene Box Braids'],
 ['Dreads curtos','Short dreads','Rastas cortas','Dreads courtes','Dread corti','Kurze Dreads'],['Dreads longos','Long dreads','Rastas largas','Dreads longues','Dread lunghi','Lange Dreads'],
 ['Dreads em coque','Dreads bun','Rastas en moño','Dreads en chignon','Dread a chignon','Dreads im Dutt'],['Coque','Man bun','Moño','Chignon','Chignon','Männerdutt'],
 ['Coque com undercut','Undercut bun','Moño con undercut','Chignon undercut','Chignon con undercut','Dutt mit Undercut'],['Samurai','Top knot','Samurái','Samouraï','Samurai','Samurai-Dutt'],
 ['Rabo de cavalo','Ponytail','Coleta','Queue de cheval','Coda di cavallo','Pferdeschwanz'],['Meio preso','Half-up','Semirrecogido','Mi-attaché','Mezza coda','Halboffen'],
 ['Longo liso','Long straight','Largo liso','Long et lisse','Lungo liscio','Lang und glatt'],['Longo ondulado','Long wavy','Largo ondulado','Long ondulé','Lungo mosso','Lang und gewellt'],
 ['Na altura do ombro','Shoulder length','A los hombros','Aux épaules','Alle spalle','Schulterlang'],['Surfista','Surfer','Surfero','Surfeur','Surfista','Surfer'],['Viking','Viking','Vikingo','Viking','Vichingo','Wikinger'],
 ['Undercut jogado','Swept undercut','Undercut peinado','Undercut balayé','Undercut laterale','Seitlicher Undercut'],['Despojado','Messy','Despeinado','Décoiffé','Spettinato','Zerzaust'],
 ['Franja texturizada','Textured fringe','Flequillo texturizado','Frange texturée','Frangia sfilata','Strukturierter Pony'],['Flat top','Flat top','Flat top','Flat top','Flat top','Flat Top'],
 ['Trança única','Single braid','Trenza única','Tresse unique','Treccia unica','Einzelzopf'],['Mullet cacheado','Curly mullet','Mullet rizado','Mulet bouclé','Mullet riccio','Lockiger Mullet'],
 ['Cachos platinados','Bleached curls','Rizos platino','Boucles décolorées','Ricci platino','Gebleichte Locken'],['Raspado platinado','Bleached buzz','Rapado platino','Rasé décoloré','Rasato platino','Gebleichter Buzzcut'],
 ['Longo com faixa','Long with headband','Largo con cinta','Long avec bandeau','Lungo con fascia','Lang mit Haarband'],['Black power com faixa','Afro with headband','Afro con cinta','Afro avec bandeau','Afro con fascia','Afro mit Haarband']];
HS_NEW.forEach((n,i)=>K('hs'+(HSX0+i),...n));
// a rodinha do editor percorre a nova ordem
ACT.pcSpin_hs=v=>{pcKeep();const i=HS_ORD.indexOf(PCF.hs|0);PCF.hs=HS_ORD[(i+(+v)+HS_ORD.length)%HS_ORD.length];pcEditor()};

/* ---------- barbas e bigodes 3D (14 a 103) ---------- */
const BDX0=14;
// superfície do rosto/barba: θ (0 = frente), y (0 = altura dos olhos, desce positivo), folga para fora
function bdS(th,y,lift){const t=th*DR3;let X,Z;
 if(y<=8){const ro=Math.sqrt(Math.max(0,(17+lift)*(17+lift)-y*y));X=ro*Math.sin(t);Z=ro*Math.cos(t)}
 else if(y<=18){const k=(y-8)/10,r8=Math.sqrt((17+lift)*(17+lift)-64),ro=r8*(1-.18*k);X=ro*(1-.34*k)*Math.sin(t);Z=ro*Math.cos(t)*(1-.06*k)}
 else{const r8=Math.sqrt((17+lift)*(17+lift)-64),ro=r8*.82,tp=Math.max(.38,1-(y-18)*.032);X=ro*.66*tp*Math.sin(t);Z=ro*Math.cos(t)*.94*Math.max(.55,1-(y-18)*.012)-(y-18)*.16}
 return[X,y,Z]}
const BD_B0=a=>a<=60?16.2-a*.01:15.6-(a-60)*.02;
const BD_T={full:a=>a>=85?-2.5:a>=60?-2.5+(85-a)/25*6.5:a>=30?4+(60-a)/30*4.8:8.8+(30-a)/30*3.2,
 high:a=>a>=85?-2.5:a>=55?-2.5+(85-a)/30*5:a>=30?2.5+(55-a)/25*6:8.5+(30-a)/30*3.5};
const BD_W={round:a=>a<47?Math.cos(a/47*Math.PI/2):0,box:a=>a<38?1:Math.max(0,1-(a-38)/20),duck:a=>Math.pow(Math.max(0,1-a/32),1.25),
 spade:a=>a<14?1:Math.max(0,1-(a-14)/26),wide:a=>a<52?Math.cos(a/52*Math.PI*.42):Math.max(0,.68-(a-52)/22),
 fork:a=>a<3?.6:a<16?1:Math.max(0,1-(a-16)/22),none:a=>0};
// bigodes e peças do queixo em (θ, y)
const BD_M={
 std:[[-17,10.3],[-12,8.7],[-4,8.1],[0,8.4],[4,8.1],[12,8.7],[17,10.3],[12,10.1],[4,9.6],[0,9.5],[-4,9.6],[-12,10.1]],
 pencil:[[-14,9.9],[-8,9.1],[0,9.2],[8,9.1],[14,9.9],[8,9.6],[0,9.7],[-8,9.6]],
 chevron:[[-18,10.6],[-13,7.9],[-4,7.3],[0,7.6],[4,7.3],[13,7.9],[18,10.6],[12,10.4],[4,9.9],[0,9.8],[-4,9.9],[-12,10.4]],
 walrus:[[-21,12.2],[-15,8],[-5,7.2],[0,7.5],[5,7.2],[15,8],[21,12.2],[16,11.4],[11,12.2],[6,11.6],[1,12.2],[-4,11.6],[-9,12.2],[-14,11.4]],
 handle:[[-27,5.6],[-30,7.2],[-26,9.2],[-19,9.6],[-12,8.6],[-4,8.1],[0,8.4],[4,8.1],[12,8.6],[19,9.6],[26,9.2],[30,7.2],[27,5.6],[26,7.8],[20,9],[12,9.8],[4,9.6],[0,9.5],[-4,9.6],[-12,9.8],[-20,9],[-26,7.8]],
 petite:[[-21,8.2],[-22,9.4],[-17,10],[-10,9.1],[-3,8.4],[0,8.6],[3,8.4],[10,9.1],[17,10],[22,9.4],[21,8.2],[19,9.4],[12,9.8],[3,9.5],[0,9.4],[-3,9.5],[-12,9.8],[-19,9.4]],
 english:[[-25,9.6],[-14,8.7],[-4,8.3],[0,8.5],[4,8.3],[14,8.7],[25,9.6],[14,9.6],[4,9.5],[0,9.4],[-4,9.5],[-14,9.6]],
 dali:[[-22,4.2],[-17,8.6],[-8,8.6],[0,8.6],[8,8.6],[17,8.6],[22,4.2],[18,9.4],[8,9.5],[0,9.4],[-8,9.5],[-18,9.4]],
 tooth:[[-5,8.1],[5,8.1],[5,9.8],[-5,9.8]],
 lamp:[[-8,7.8],[8,7.8],[13,10.2],[-13,10.2]],
 painter:[[-15,8.4],[-8,7.8],[0,7.9],[8,7.8],[15,8.4],[16,10.6],[0,10.2],[-16,10.6]],
 pyramid:[[-4,7.8],[4,7.8],[15,10.4],[-15,10.4]],
 horse:[[-17,10.3],[-12,8.7],[-4,8.1],[0,8.4],[4,8.1],[12,8.7],[17,10.3],[18.5,16.6],[15,16.8],[14.2,10.6],[4,9.6],[0,9.5],[-4,9.6],[-14.2,10.6],[-15,16.8],[-18.5,16.6]],
 fumanchu:[[-15,9.8],[-8,9],[0,9.1],[8,9],[15,9.8],[19,22],[17,25],[12.6,23.6],[12.2,10.6],[0,9.7],[-12.2,10.6],[-12.6,23.6],[-17,25],[-19,22]],
 thick:[[-19,10.9],[-14,7.9],[-5,7.2],[0,7.5],[5,7.2],[14,7.9],[19,10.9],[13,10.7],[4,10.1],[0,10],[-4,10.1],[-13,10.7]]};
const BD_C={
 goatee:[[-13,11.9],[-6,12.2],[0,12.1],[6,12.2],[13,11.9],[14,15.6],[9,18.6],[0,19.4],[-9,18.6],[-14,15.6]],
 soul:[[-3,11.9],[3,11.9],[2.4,13.8],[0,14.3],[-2.4,13.8]],
 imperial:[[-4,11.9],[4,11.9],[3.2,16],[0,21],[-3.2,16]],
 strip:[[-2.2,11.9],[2.2,11.9],[2,17.4],[-2,17.4]],
 vandyke:[[-11,12.4],[0,12.2],[11,12.4],[10,16],[3,19],[0,22],[-3,19],[-10,16]],
 circle:[[-17,10.3],[-13.8,10.6],[-13,12],[0,12.1],[13,12],[13.8,10.6],[17,10.3],[17,15],[9,18.8],[0,19.6],[-9,18.8],[-17,15]],
 balbo:[[-20,12.6],[-8,12.2],[0,12.2],[8,12.2],[20,12.6],[18,16.2],[8,19],[0,19.6],[-8,19],[-18,16.2]],
 anchor:[[-15,13],[-4,12.2],[0,12.4],[4,12.2],[15,13],[14,14.2],[5,14],[2.6,18.6],[0,20],[-2.6,18.6],[-5,14],[-14,14.2]],
 puff:[[-6,13.6],[6,13.6],[7,17.6],[0,19.2],[-7,17.6]],
 chinbig:[[-16,12.4],[0,12.2],[16,12.4],[16,16.6],[8,21],[0,22],[-8,21],[-16,16.6]]};
const BD_TX={stub:{d:.32,dots:1},stub2:{d:.5,dots:1},stub3:{d:.66,dots:.8},short:{d:.9,str:.5},full:{d:.97,str:1},bush:{d:1,str:1.3,lift:1.2},groom:{d:1,str:.6}};
// receitas: j = barba no maxilar {top, L, sh, tx, lift, span}; m = bigode; c = queixo; s = costeletas; ch = suíças
const BDX=[
 // bigodes
 {m:'pencil'},{m:'chevron'},{m:'walrus'},{m:'handle'},{m:'petite'},{m:'horse'},{m:'fumanchu'},{m:'english'},{m:'dali'},{m:'tooth'},{m:'lamp'},{m:'painter'},{m:'pyramid'},{m:'thick'},
 {m:'handle',j:{top:'full',L:0,sh:'none',tx:'stub'}},{m:'chevron',j:{top:'full',L:0,sh:'none',tx:'stub2'}},
 // cavanhaques
 {c:'goatee'},{m:'std',c:'goatee'},{c:'imperial'},{m:'pencil',c:'imperial'},{c:'strip'},{c:'vandyke',m:'std'},{c:'circle'},{c:'balbo',m:'std'},{c:'anchor',m:'english'},
 {c:'soul',m:'std'},{c:'puff'},{c:'chinbig'},{c:'goatee',j:{top:'full',L:0,sh:'none',tx:'stub'}},{c:'circle',j:{top:'full',L:0,sh:'none',tx:'stub2'}},{c:'vandyke',m:'handle'},{c:'imperial',m:'dali'},
 // por fazer
 {j:{top:'full',L:0,sh:'none',tx:'stub'}},{j:{top:'full',L:0,sh:'none',tx:'stub2'}},{j:{top:'full',L:.4,sh:'round',tx:'stub3'}},{j:{top:'high',L:.4,sh:'round',tx:'stub3'}},
 {j:{top:'full',L:0,sh:'none',tx:'stub2'},m:'std'},{j:{top:'low',T:3.2,L:0,sh:'none',tx:'stub2'}},{j:{top:'full',L:0,sh:'none',tx:'stub',span:70}},{j:{top:'full',L:0,sh:'none',tx:'stub3'},m:'std',c:'soul'},
 {j:{top:'full',L:0,sh:'none',tx:'stub'},c:'soul'},{j:{top:'chin',L:.6,sh:'round',tx:'stub3'}},{j:{top:'full',L:0,sh:'none',tx:'stub2'},m:'pencil'},{j:{top:'high',L:0,sh:'none',tx:'stub2'},m:'chevron'},
 // curtas
 {j:{top:'full',L:1.2,sh:'box',tx:'short'},m:'std'},{j:{top:'full',L:1,sh:'round',tx:'short'}},{j:{top:'full',L:1.6,sh:'box',tx:'groom'},m:'std'},{j:{top:'low',T:3.6,L:.8,sh:'round',tx:'short'}},
 {j:{top:'strap',L:0,sh:'none',tx:'groom'}},{j:{top:'strap',L:0,sh:'none',tx:'groom'},m:'pencil'},{j:{top:'low',T:3,L:1,sh:'round',tx:'groom'},m:'std'},{j:{top:'full',L:2,sh:'duck',tx:'short'},m:'std'},
 {j:{top:'full',L:1.6,sh:'round',tx:'short',span:72},m:'std'},{j:{top:'high',L:1.4,sh:'box',tx:'short'},m:'thick'},{j:{top:'low',T:4,L:1,sh:'round',tx:'short'},m:'std',c:'goatee'},{j:{top:'full',L:1.4,sh:'box',tx:'short'},m:'handle'},
 {j:{top:'chin',L:1.6,sh:'round',tx:'short'},m:'std'},{j:{top:'full',L:1.2,sh:'round',tx:'groom'},m:'english'},{j:{top:'strap',L:.6,sh:'round',tx:'groom'},c:'goatee',m:'std'},{j:{top:'full',L:2.2,sh:'spade',tx:'short'},m:'std'},
 // cheias
 {j:{top:'full',L:3.2,sh:'round',tx:'full'},m:'std'},{j:{top:'high',L:4,sh:'round',tx:'bush'},m:'thick'},{j:{top:'full',L:5,sh:'wide',tx:'bush'},m:'thick'},{j:{top:'full',L:4.4,sh:'box',tx:'full'},m:'handle'},
 {j:{top:'full',L:5.4,sh:'duck',tx:'full'},m:'std'},{j:{top:'full',L:5,sh:'spade',tx:'full'},m:'std'},{j:{top:'full',L:3.6,sh:'box',tx:'groom'},m:'std'},{j:{top:'high',L:3.4,sh:'round',tx:'bush'},m:'walrus'},
 {j:{top:'full',L:4,sh:'round',tx:'full'},m:'chevron'},{j:{top:'full',L:3,sh:'box',tx:'full',span:72},m:'std'},{j:{top:'full',L:4.6,sh:'fork',tx:'full'},m:'std'},{j:{top:'full',L:3.6,sh:'wide',tx:'groom'},m:'petite'},
 {j:{top:'high',L:4.2,sh:'box',tx:'bush'},m:'std'},{j:{top:'full',L:3.4,sh:'duck',tx:'groom'},m:'english'},
 // longas
 {j:{top:'full',L:8,sh:'round',tx:'full'},m:'std'},{j:{top:'full',L:11,sh:'spade',tx:'full'},m:'thick'},{j:{top:'high',L:14,sh:'round',tx:'bush'},m:'walrus'},{j:{top:'full',L:9,sh:'fork',tx:'full'},m:'std'},
 {j:{top:'full',L:10,sh:'box',tx:'bush'},m:'thick'},{j:{top:'full',L:12,sh:'duck',tx:'full'},m:'handle'},{j:{top:'full',L:9,sh:'wide',tx:'bush'},m:'std',br:1},{j:{top:'full',L:7,sh:'round',tx:'groom'},m:'handle'},
 // costeletas e suíças
 {s:'short'},{s:'long'},{s:'long',m:'std'},{ch:1},{ch:1,m:'std'},{ch:1,m:'walrus'},{s:'long',m:'horse'},{ch:1,m:'handle',c:'soul'}];
const N_BDX=BDX0+BDX.length;
const BD_NM=[
 ['Bigode lápis','Pencil mustache','Bigote lápiz','Moustache crayon','Baffi a matita','Bleistiftbart'],['Bigode chevron','Chevron mustache','Bigote chevron','Moustache chevron','Baffi chevron','Chevron-Schnurrbart'],
 ['Bigode morsa','Walrus mustache','Bigote morsa','Moustache morse','Baffi a tricheco','Walross-Schnurrbart'],['Bigode guidão','Handlebar','Bigote manillar','Moustache guidon','Baffi a manubrio','Lenkerbart'],
 ['Guidão discreto','Petite handlebar','Manillar discreto','Petit guidon','Manubrio discreto','Kleiner Lenkerbart'],['Bigode ferradura','Horseshoe','Bigote herradura','Fer à cheval','Ferro di cavallo','Hufeisenbart'],
 ['Fu Manchu','Fu Manchu','Fu Manchú','Fu Manchu','Fu Manchu','Fu-Manchu'],['Bigode inglês','English mustache','Bigote inglés','Moustache anglaise','Baffi inglesi','Englischer Schnurrbart'],
 ['Bigode Dalí','Dalí mustache','Bigote Dalí','Moustache Dalí','Baffi alla Dalí','Dalí-Bart'],['Bigode escovinha','Toothbrush','Bigote cepillo','Moustache brosse','Baffi a spazzolino','Zweifingerbart'],
 ['Bigode abajur','Lampshade','Bigote pantalla','Moustache abat-jour','Baffi a paralume','Lampenschirmbart'],['Bigode pincel','Painter’s brush','Bigote pincel','Moustache pinceau','Baffi a pennello','Pinselbart'],
 ['Bigode pirâmide','Pyramid mustache','Bigote pirámide','Moustache pyramide','Baffi a piramide','Pyramidenbart'],['Bigodão','Thick mustache','Bigotón','Grosse moustache','Baffoni','Dicker Schnurrbart'],
 ['Guidão com barba rala','Handlebar & stubble','Manillar con sombra','Guidon et barbe naissante','Manubrio e barba corta','Lenker & Stoppeln'],['Chevron com barba rala','Chevron & stubble','Chevron con sombra','Chevron et barbe naissante','Chevron e barba corta','Chevron & Stoppeln'],
 ['Cavanhaque','Goatee','Perilla','Bouc','Pizzetto','Ziegenbart'],['Bigode e cavanhaque','Mustache & goatee','Bigote y perilla','Moustache et bouc','Baffi e pizzetto','Schnurrbart & Ziegenbart'],
 ['Imperial','Imperial','Imperial','Impériale','Imperiale','Imperial'],['Imperial com bigode','Imperial & pencil','Imperial con bigote','Impériale et moustache','Imperiale e baffi','Imperial & Bleistift'],
 ['Filete no queixo','Chin strip','Tira en la barbilla','Trait au menton','Striscia sul mento','Kinnstreifen'],['Van Dyke','Van Dyke','Van Dyke','Van Dyke','Van Dyke','Van Dyke'],
 ['Cavanhaque fechado','Circle beard','Candado','Bouc fermé','Pizzetto chiuso','Kinnbart rund'],['Balbo','Balbo','Balbo','Balbo','Balbo','Balbo'],['Âncora','Anchor','Ancla','Ancre','Ancora','Anker'],
 ['Zappa','Zappa','Zappa','Zappa','Zappa','Zappa'],['Tufo no queixo','Chin puff','Mechón en la barbilla','Touffe au menton','Ciuffo sul mento','Kinnbüschel'],['Cavanhaque grande','Big goatee','Perilla grande','Grand bouc','Pizzetto grande','Großer Ziegenbart'],
 ['Cavanhaque e barba rala','Goatee & stubble','Perilla con sombra','Bouc et barbe naissante','Pizzetto e barba corta','Ziegenbart & Stoppeln'],['Fechado e barba rala','Circle & stubble','Candado con sombra','Bouc fermé et barbe naissante','Chiuso e barba corta','Rund & Stoppeln'],
 ['Van Dyke com guidão','Van Dyke handlebar','Van Dyke manillar','Van Dyke guidon','Van Dyke manubrio','Van Dyke mit Lenker'],['Imperial Dalí','Dalí imperial','Imperial Dalí','Impériale Dalí','Imperiale Dalí','Dalí-Imperial'],
 ['Sombra leve','Light shadow','Sombra ligera','Ombre légère','Ombra leggera','Leichter Schatten'],['Barba de 3 dias','3-day stubble','Barba de 3 días','Barbe de 3 jours','Barba di 3 giorni','3-Tage-Bart'],
 ['Barba de 5 dias','5-day stubble','Barba de 5 días','Barbe de 5 jours','Barba di 5 giorni','5-Tage-Bart'],['Por fazer cheia','Heavy stubble','Sombra marcada','Barbe naissante dense','Barba incolta','Dichte Stoppeln'],
 ['Por fazer e bigode','Stubble & mustache','Sombra y bigote','Barbe naissante et moustache','Barba corta e baffi','Stoppeln & Schnurrbart'],['Sombra no maxilar','Jawline shadow','Sombra en la mandíbula','Ombre sur la mâchoire','Ombra sulla mascella','Kieferschatten'],
 ['Sombra sem costeleta','Shadow, no sideburns','Sombra sin patillas','Ombre sans pattes','Ombra senza basette','Schatten ohne Koteletten'],['Por fazer completa','Full stubble set','Sombra completa','Barbe naissante complète','Barba corta completa','Volle Stoppeln'],
 ['Sombra e mosca','Shadow & soul patch','Sombra y mosca','Ombre et mouche','Ombra e mosca','Schatten & Fliege'],['Sombra no queixo','Chin shadow','Sombra en la barbilla','Ombre au menton','Ombra sul mento','Kinnschatten'],
 ['Sombra e bigode fino','Shadow & pencil','Sombra y bigote fino','Ombre et moustache fine','Ombra e baffi sottili','Schatten & Bleistift'],['Sombra alta e chevron','High shadow & chevron','Sombra alta y chevron','Ombre haute et chevron','Ombra alta e chevron','Hoher Schatten & Chevron'],
 ['Barba quadrada curta','Short boxed beard','Barba cuadrada corta','Barbe carrée courte','Barba squadrata corta','Kurzer Kastenbart'],['Barba curta','Short beard','Barba corta','Barbe courte','Barba corta','Kurzer Bart'],
 ['Barba executiva','Corporate beard','Barba ejecutiva','Barbe d’affaires','Barba da ufficio','Business-Bart'],['Barba no maxilar','Jawline beard','Barba en la mandíbula','Barbe sur la mâchoire','Barba sulla mascella','Kieferbart'],
 ['Corrente fina','Chin strap','Barba de candado fina','Collier fin','Barba a collare','Kinnriemen'],['Corrente e bigode','Chin strap & pencil','Collar con bigote','Collier et moustache','Collare e baffi','Kinnriemen & Bleistift'],
 ['Maxilar aparado','Trimmed jaw','Mandíbula recortada','Mâchoire taillée','Mascella rifinita','Gestutzter Kiefer'],['Rabo de pato curto','Short ducktail','Cola de pato corta','Queue de canard courte','Coda d’anatra corta','Kurzer Entenschwanz'],
 ['Barba sem costeleta','Beard, no sideburns','Barba sin patillas','Barbe sans pattes','Barba senza basette','Bart ohne Koteletten'],['Quadrada e bigodão','Boxed & thick mustache','Cuadrada y bigotón','Carrée et grosse moustache','Squadrata e baffoni','Kastenbart & dicker Schnurrbart'],
 ['Maxilar e cavanhaque','Jaw & goatee','Mandíbula y perilla','Mâchoire et bouc','Mascella e pizzetto','Kiefer & Ziegenbart'],['Quadrada e guidão','Boxed handlebar','Cuadrada con manillar','Carrée et guidon','Squadrata e manubrio','Kastenbart mit Lenker'],
 ['Queixo cheio e bigode','Chin beard & mustache','Barbilla y bigote','Barbe au menton et moustache','Mento e baffi','Kinnbart & Schnurrbart'],['Curta e bigode inglês','Short & English','Corta e inglés','Courte et anglaise','Corta e inglesi','Kurz & englisch'],
 ['Corrente e cavanhaque','Strap & goatee','Collar y perilla','Collier et bouc','Collare e pizzetto','Riemen & Ziegenbart'],['Pá curta','Short spade','Pala corta','Pelle courte','Vanga corta','Kurzer Spaten'],
 ['Barba cheia','Full beard','Barba completa','Barbe pleine','Barba piena','Vollbart'],['Barba cheia volumosa','Bushy beard','Barba frondosa','Barbe touffue','Barba folta','Buschiger Vollbart'],
 ['Garibaldi','Garibaldi','Garibaldi','Garibaldi','Garibaldi','Garibaldi'],['Verdi','Verdi','Verdi','Verdi','Verdi','Verdi'],['Rabo de pato','Ducktail','Cola de pato','Queue de canard','Coda d’anatra','Entenschwanz'],
 ['Pá','Spade beard','Pala','Pelle','Vanga','Spatenbart'],['Cheia aparada','Groomed full beard','Completa recortada','Pleine taillée','Piena curata','Gepflegter Vollbart'],['Cheia e morsa','Full & walrus','Completa y morsa','Pleine et morse','Piena e tricheco','Voll & Walross'],
 ['Cheia e chevron','Full & chevron','Completa y chevron','Pleine et chevron','Piena e chevron','Voll & Chevron'],['Cheia sem costeleta','Full, no sideburns','Completa sin patillas','Pleine sans pattes','Piena senza basette','Voll ohne Koteletten'],
 ['Bifurcada curta','Short forked','Bífida corta','Fourchue courte','Biforcuta corta','Kurz gegabelt'],['Larga aparada','Wide groomed','Ancha recortada','Large taillée','Larga curata','Breit & gepflegt'],
 ['Quadrada volumosa','Bushy boxed','Cuadrada frondosa','Carrée touffue','Squadrata folta','Buschiger Kastenbart'],['Rabo de pato e inglês','Ducktail & English','Cola de pato e inglés','Canard et anglaise','Anatra e inglesi','Entenschwanz & englisch'],
 ['Longa','Long beard','Barba larga','Barbe longue','Barba lunga','Langer Bart'],['Pá longa','Long spade','Pala larga','Pelle longue','Vanga lunga','Langer Spaten'],['Mago','Wizard','Mago','Magicien','Mago','Zauberer'],
 ['Bifurcada','Forked beard','Bífida','Fourchue','Biforcuta','Gegabelter Bart'],['Bandholz','Bandholz','Bandholz','Bandholz','Bandholz','Bandholz'],['Rabo de pato longo','Long ducktail','Cola de pato larga','Longue queue de canard','Coda d’anatra lunga','Langer Entenschwanz'],
 ['Viking trançada','Braided viking','Vikinga trenzada','Viking tressée','Vichinga intrecciata','Geflochtener Wikingerbart'],['Longa com guidão','Long handlebar','Larga con manillar','Longue et guidon','Lunga con manubrio','Lang mit Lenker'],
 ['Costeleta curta','Short sideburns','Patillas cortas','Pattes courtes','Basette corte','Kurze Koteletten'],['Costeleta longa','Long sideburns','Patillas largas','Pattes longues','Basette lunghe','Lange Koteletten'],
 ['Costeleta e bigode','Sideburns & mustache','Patillas y bigote','Pattes et moustache','Basette e baffi','Koteletten & Schnurrbart'],['Suíças','Mutton chops','Chuletas','Côtelettes','Favoriti','Backenbart'],
 ['Suíças com bigode','Friendly mutton chops','Chuletas con bigote','Côtelettes et moustache','Favoriti e baffi','Backenbart mit Schnurrbart'],['Suíças e morsa','Chops & walrus','Chuletas y morsa','Côtelettes et morse','Favoriti e tricheco','Backenbart & Walross'],
 ['Costeleta e ferradura','Sideburns & horseshoe','Patillas y herradura','Pattes et fer à cheval','Basette e ferro di cavallo','Koteletten & Hufeisen'],['Suíças, guidão e mosca','Chops, handlebar & soul','Chuletas, manillar y mosca','Côtelettes, guidon et mouche','Favoriti, manubrio e mosca','Backenbart, Lenker & Fliege']];
BD_NM.forEach((n,i)=>K('bd'+(BDX0+i),...n));
LIM.bd=N_BDX;
const BD_CAT=[['bcStub',[1,7,13,...[32,33,34,35,36,37,38,39,40,41,42,43].map(i=>BDX0+i)]],['bcMus',[4,...[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(i=>BDX0+i)]],
 ['bcGoat',[3,6,11,12,...[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31].map(i=>BDX0+i)]],['bcShort',[8,9,...[44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59].map(i=>BDX0+i)]],
 ['bcFull',[2,...[60,61,62,63,64,65,66,67,68,69,70,71,72,73].map(i=>BDX0+i)]],['bcLong',[5,10,...[74,75,76,77,78,79,80,81].map(i=>BDX0+i)]],['bcSide',[...[82,83,84,85,86,87,88,89].map(i=>BDX0+i)]]];
K('bcStub','Barba por fazer','Stubble','Barba de días','Barbe naissante','Barba corta','Stoppeln');K('bcMus','Bigodes','Mustaches','Bigotes','Moustaches','Baffi','Schnurrbärte');
K('bcGoat','Cavanhaques','Goatees','Perillas','Boucs','Pizzetti','Ziegenbärte');K('bcShort','Barbas curtas','Short beards','Barbas cortas','Barbes courtes','Barbe corte','Kurze Bärte');
K('bcFull','Barbas cheias','Full beards','Barbas completas','Barbes pleines','Barbe piene','Vollbärte');K('bcLong','Barbas longas','Long beards','Barbas largas','Barbes longues','Barbe lunghe','Lange Bärte');
K('bcSide','Costeletas e suíças','Sideburns & chops','Patillas y chuletas','Pattes et côtelettes','Basette e favoriti','Koteletten & Backenbärte');
const BD_ORD=[0];for(const[,a]of BD_CAT)for(const i of a)if(!BD_ORD.includes(i))BD_ORD.push(i);for(let i=0;i<N_BDX;i++)if(!BD_ORD.includes(i))BD_ORD.push(i);

function bdTopFn(j){if(j.top==='low'||j.top==='strap'){const T=j.top==='strap'?1.8:j.T||3.4;return a=>{const b=BD_B0(a)-T-(a<30?.4:0);return a>=86?-1.5:a>=70?-1.5+(b+1.5)*(86-a)/16:b}}
 if(j.top==='chin')return a=>BD_T.full(a);return BD_T[j.top]||BD_T.full}
function bdBotFn(j){const W=BD_W[j.sh||'round']||BD_W.round,L=j.L||0;return a=>BD_B0(a)+L*W(a)}
// desenho de uma barba num ângulo (ps = 0 de frente)
function beard3SVG(bd,hc,ps){const D=BDX[bd-BDX0];if(!D)return'';const id=bd*7+3,R=rng3(id),lo=Math.max(-97,-88-ps),hi=Math.min(97,88-ps);if(lo>=hi)return'';
 const c=Math.cos(ps*DR3),dk=hexMix(hc,'#000000',.4),ln=hexMix(hc,'#000000',.6),hi2=hexMix(hc,'#ffffff',lum3(hc)<.25?.24:.3);
 const P=(th,y,l)=>{const q=pj3(bdS(Math.max(lo,Math.min(hi,th)),y,l),ps);return f2(q[0])+' '+f2(q[1])};
 let out='';
 const region=(t0,t1,top,bot,tx,lift)=>{const a0=Math.max(t0,lo),a1=Math.min(t1,hi);if(a1-a0<1)return;const n=Math.max(4,Math.ceil((a1-a0)/6)),T=[],B=[];
  for(let i=0;i<=n;i++){const th=a0+(a1-a0)*i/n,a=Math.abs(th),yt=top(a),yb=bot(a);if(yb-yt<.2){T.push([th,yt]);B.push([th,yt+.2]);continue}T.push([th,yt]);B.push([th,yb])}
  const X=BD_TX[tx]||BD_TX.full,lf=(lift||0)+(X.lift||0)+.5,d='M'+T.map(p=>P(p[0],p[1],lf)).join('L')+'L'+B.reverse().map(p=>P(p[0],p[1],lf+(p[1]>16?.6:.2))).join('L')+'Z';
  if(!X.dots)out+=`<path d="${d}" fill="${dk}" opacity="${Math.min(1,X.d)}" transform="translate(0 .35)"/>`;
  out+=`<path d="${d}" fill="${hc}" opacity="${X.d}"/>`;
  // textura: pontinhos (por fazer) ou fios (barba)
  let tex='',tex2='';const sa=X.dots?3.2:7,sy=X.dots?1.05:2.1;
  for(let th=a0+sa/2;th<a1;th+=sa)for(let y=-3;y<40;y+=sy){const a=Math.abs(th),j=R();const yy=y+j*sy*.6,tt=th+(R()-.5)*sa*.7;if(yy<top(Math.abs(tt))+.3||yy>bot(Math.abs(tt))-.3)continue;
   const q=pj3(bdS(tt,yy,lf+.1),ps);if(X.dots){tex+=`M${f2(q[0])} ${f2(q[1])}h.01`;continue}
   const q2=pj3(bdS(tt+(R()-.5)*3,yy+1.4+R()*.8,lf+.2),ps);tex+=`M${f2(q[0])} ${f2(q[1])}L${f2(q2[0])} ${f2(q2[1])}`;if(R()<.35)tex2+=`M${f2(q[0]+.3)} ${f2(q[1])}L${f2(q2[0]+.2)} ${f2(q2[1]-.2)}`}
  if(tex)out+=X.dots?`<path d="${tex}" stroke="${ln}" stroke-width=".42" stroke-linecap="round" stroke-opacity="${.14+X.d*.24}"/>`:`<path d="${tex}" stroke="${ln}" stroke-width=".4" stroke-opacity="${.3*X.str}" stroke-linecap="round"/><path d="${tex2}" stroke="${hi2}" stroke-width=".35" stroke-opacity=".35" stroke-linecap="round"/>`};
 const poly=(pts,lift,col,op=1)=>{const d='M'+pts.map(p=>P(p[0],p[1],lift)).join('L')+'Z';out+=`<path d="${d}" fill="${dk}" transform="translate(0 .3)" opacity="${op}"/><path d="${d}" fill="${col||hc}" opacity="${op}"/>`;
  // fios finos por cima
  let s='';for(let i=0;i<pts.length-1;i+=1){const[a,b]=[pts[i],pts[(i+1)%pts.length]];const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];const q=pj3(bdS(Math.max(lo,Math.min(hi,m[0])),m[1],lift+.1),ps);s+=`M${f2(q[0])} ${f2(q[1])}h.01`}
  out+=`<path d="${s}" stroke="${ln}" stroke-width=".5" stroke-linecap="round" stroke-opacity=".3"/>`};
 if(D.j&&c>-.5){const j=D.j,sp=j.span||97;if(j.top==='chin')region(-26,26,bdTopFn(j),bdBotFn(j),j.tx,j.lift);else region(-sp,sp,bdTopFn(j),bdBotFn(j),j.tx,j.lift);
  if(D.br&&c>.2){const q0=pj3(bdS(0,16+j.L*.55,1.6),ps),q1=pj3(bdS(0,16+j.L+1.5,1.4),ps);let s='';for(let k=0;k<6;k++){const t=k/6,x=q0[0]+(q1[0]-q0[0])*t,y=q0[1]+(q1[1]-q0[1])*t;s+=`<ellipse cx="${f2(x+(k%2?.5:-.5))}" cy="${f2(y)}" rx="1.5" ry="1" transform="rotate(${k%2?30:-30} ${f2(x)} ${f2(y)})" fill="${hexMix(hc,'#ffffff',.08)}" stroke="${ln}" stroke-width=".3"/>`}
   out+=s+`<circle cx="${f2(q1[0])}" cy="${f2(q1[1]+.6)}" r=".9" fill="#c9a15a"/>`}}
 if(D.s&&c>-.5){const yb=D.s==='short'?3:8.5;for(const sg of[1,-1])region(sg>0?83:-97,sg>0?97:-83,a=>-3,a=>yb,'short',.2)}
 if(D.ch&&c>-.5){region(-97,-38,BD_T.full,a=>BD_B0(a)+(a<50?-.8:0),'full',.6);region(38,97,BD_T.full,a=>BD_B0(a)+(a<50?-.8:0),'full',.6)}
 if(D.c&&c>-.15)poly(BD_C[D.c],1.1);
 if(D.m&&c>-.1)poly(BD_M[D.m],1.2);
 return out}
{const _fb=figBeard;figBeard=function(bd,hc){bd=bd|0;return bd>=BDX0?beard3SVG(bd,hc,0):_fb(bd,hc)}}
{const _fy=faceYaw;faceYaw=function(b,ps,id){const F=_fy(b,ps,id),bd=b.bd|0;if(bd<BDX0)return F;
 const fcI=b.fc!=null&&b.fc>=0?b.fc|0:b.hc|0,hc=HAIR[fcI]||HAIR[0],mk=`fill="url(#${id}s)"/>`,i=F.head.indexOf(mk);if(i<0)return F;
 return{...F,head:F.head.slice(0,i+mk.length)+beard3SVG(bd,hc,ps)+F.head.slice(i+mk.length)}}}
// na partida, de lado (cabeça desenhada direto no canvas): uma barba antiga parecida
const BD_FALL=BDX.map(D=>{if(D.j){const tx=D.j.tx;if(tx==='stub'||tx==='stub2')return D.m?13:1;if(tx==='stub3')return 7;if((D.j.L||0)>=7)return 10;if((D.j.L||0)>=3)return 2;return D.m?8:9}
 if(D.ch||D.s)return D.m?13:7;if(D.c)return D.m?6:3;return 4});
{const _dh=drawHead;drawHead=function(hx,hy,r,dir,p){const bd=p&&p.bd|0;if(!p||bd<BDX0||(typeof H3CUR!=='undefined'&&H3CUR&&H3CUR.p===p))return _dh(hx,hy,r,dir,p);p.bd=BD_FALL[bd-BDX0]||0;try{return _dh(hx,hy,r,dir,p)}finally{p.bd=bd}}}
ACT.pcSpin_bd=v=>{pcKeep();const i=Math.max(0,BD_ORD.indexOf(PCF.bd|0));PCF.bd=BD_ORD[(i+(+v)+BD_ORD.length)%BD_ORD.length];pcEditor()};

/* ---------- luvas em cores ---------- */
const GLOVES=[null,'#15171b','#f1f2f4','#14213d','#d32030','#1f4fd6','#8a919c','#d7ff3a','#ff7a1a','#1f9d55','#ff4fa3','#6b2fd6','#d8b13a','#5cb8e6'];
[['glc2','Brancas','White','Blancos','Blancs','Bianchi','Weiß'],['glc3','Azul-marinho','Navy','Azul marino','Marine','Blu navy','Marine'],['glc4','Vermelhas','Red','Rojos','Rouges','Rossi','Rot'],
 ['glc5','Azuis','Blue','Azules','Bleus','Blu','Blau'],['glc6','Cinza','Grey','Grises','Gris','Grigi','Grau'],['glc7','Amarelo neon','Neon yellow','Amarillo neón','Jaune fluo','Giallo neon','Neongelb'],
 ['glc8','Laranja','Orange','Naranjas','Orange','Arancioni','Orange'],['glc9','Verdes','Green','Verdes','Verts','Verdi','Grün'],['glc10','Rosa','Pink','Rosas','Roses','Rosa','Pink'],
 ['glc11','Roxas','Purple','Morados','Violets','Viola','Lila'],['glc12','Douradas','Gold','Dorados','Dorés','Dorati','Gold'],['glc13','Azul-celeste','Sky blue','Celestes','Bleu ciel','Celesti','Himmelblau']].forEach(a=>K(...a));
const glName=g=>(g|0)<=0?t('glOff'):(g|0)===1?t('glOn'):t('glc'+(g|0));
LIM.gl=GLOVES.length;ACT.pcSpin_gl=v=>{pcKeep();PCF.gl=((PCF.gl|0)+(+v)+GLOVES.length)%GLOVES.length;pcEditor()};
{const _f=figureSVG;figureSVG=function(b,kit,o={}){let s=_f(b,kit,o);const g=b&&b.gl|0;if(g>1&&GLOVES[g])s=s.split('#15171b').join(GLOVES[g]).split('#3a3f48').join(hexMix(GLOVES[g],'#000000',.35));return s}}
{const FS=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'fillStyle');
 const _dm=drawMan;drawMan=function(p,kit,sx,sy,k,dirO){const g=p&&p.gl|0;if(g<2||!GLOVES[g])return _dm(p,kit,sx,sy,k,dirO);const col=GLOVES[g];
  const prev=Object.getOwnPropertyDescriptor(ctx,'fillStyle');
  Object.defineProperty(ctx,'fillStyle',{configurable:true,get(){return prev?prev.get.call(this):FS.get.call(this)},set(v){const w=v==='#15171b'?col:v;if(prev)prev.set.call(this,w);else FS.set.call(this,w)}});
  try{return _dm(p,kit,sx,sy,k,dirO)}finally{if(prev)Object.defineProperty(ctx,'fillStyle',prev);else delete ctx.fillStyle}}}

/* ---------- mais 80 chuteiras (16 linhas novas) ---------- */
Object.assign(BP,{
 camo:c=>[{p:[[6,20],[22,14],[30,26],[18,34]],f:c.c2},{p:[[40,40],[58,32],[66,46],[48,54]],f:c.c3},{p:[[70,16],[88,22],[84,34],[68,30]],f:c.c2},{p:[[20,52],[36,46],[42,60],[26,64]],f:c.c3},{p:[[76,48],[94,50],[90,62],[74,60]],f:c.c3}],
 bolt:c=>[{p:[[30,0],[58,0],[48,30],[66,30],[28,80],[40,42],[22,42]],f:c.c2}],
 wave:c=>{const p=[];for(let x=-5;x<=105;x+=10)p.push([x,40+Math.sin(x/12)*6]);for(let x=105;x>=-5;x-=10)p.push([x,50+Math.sin(x/12)*6]);return[{p,f:c.c2}]},
 check:c=>{const r=[];for(let i=0;i<10;i++)for(let j=0;j<6;j++)if((i+j)%2)r.push({p:[[i*10,j*12+20],[i*10+10,j*12+20],[i*10+10,j*12+32],[i*10,j*12+32]],f:c.c2,o:.85});return r},
 star:c=>{const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?7:16;p.push([48+Math.cos(a)*r*1.3,42+Math.sin(a)*r])}return[{p,f:c.c2}]},
 arrows:c=>[0,1,2].map(i=>({p:[[20+i*18,30],[30+i*18,42],[20+i*18,54],[26+i*18,54],[36+i*18,42],[26+i*18,30]],f:c.c2})),
 grid:c=>{const r=[];for(let x=8;x<100;x+=12)r.push({p:[[x,-5],[x+2,-5],[x+2,106],[x,106]],f:c.c2,o:.7});for(let y=10;y<100;y+=14)r.push({p:[[-5,y],[106,y],[106,y+2],[-5,y+2]],f:c.c2,o:.7});return r},
 splat:c=>{const r=[],R=rng3(c.c1.length*13+c.c2.charCodeAt(2));for(let i=0;i<22;i++)r.push({c:[R()*100,10+R()*80,1.2+R()*3.4],f:i%3?c.c2:c.c3});return r},
 halftone:c=>{const r=[];for(let x=40;x<100;x+=7)for(let y=14;y<90;y+=8)r.push({c:[x+(y%16?3.5:0),y,.4+(x-40)/60*2.8],f:c.c2});return r},
 toe:c=>[{p:[[62,-5],[106,-5],[106,106],[56,106]],f:c.c3,o:.9},{p:[[56,-5],[62,-5],[56,106],[50,106]],f:c.c2}],
 marble:c=>[{p:[[0,30],[30,22],[60,36],[100,26],[100,34],[60,44],[30,30],[0,40]],f:c.c2,o:.75},{p:[[0,58],[40,50],[70,62],[100,54],[100,60],[70,68],[40,56],[0,64]],f:c.c3,o:.6}],
 pinstripe:c=>{const r=[];for(let x=4;x<100;x+=6)r.push({p:[[x,-5],[x+1.2,-5],[x+1.2,106],[x,106]],f:c.c2,o:.8});return r},
 sole:c=>[{p:[[-5,72],[106,72],[106,106],[-5,106]],f:c.c2}]});
const BOOT_LINES2=[
 ['Cometa','vel',[['Aurora','#ff5e3a','#ffd23f','#1a1a1a',['fade','bolt']],['Gelo Azul','#d9ecff','#2f7dff','#1a2a4a',['fade','arrows']],['Meia-noite','#0f1020','#8a5cff','#8a5cff',['fade','stripe']],['Limão','#e7ff3a','#2a2a2a','#2a2a2a',['bolt','tip']],['Brasa','#2a0f0f','#ff4d1a','#ff4d1a',['flame','heel']]]],
 ['Tufão','ctl',[['Tempestade','#3a4555','#9fe3ff','#9fe3ff',['wave','collar']],['Areia Branca','#f3eadb','#2b6cb0','#2b6cb0',['wave','heel']],['Pôr do Sol','#ff7a59','#6b2fd6','#6b2fd6',['fade','wave']],['Musgo','#3d5a2a','#d9c27a','#d9c27a',['wave','tip']],['Cristal','#e9f6f2','#16a085','#16a085',['wave','laces']]]],
 ['Jaguar','agi',[['Pintado','#e8b04a','#1a1a1a','#1a1a1a',['splat']],['Noturno','#141414','#e8b04a','#e8b04a',['splat','tip']],['Neve','#f4f4f4','#3a3f47','#3a3f47',['splat','heel']],['Selva','#2f6b3a','#e0c35a','#1a1a1a',['splat','collar']],['Rubi','#9e1030','#f4d35e','#f4d35e',['splat','stripe']]]],
 ['Fênix','pow',[['Chama','#ffb21a','#e0242b','#2a1010',['flame','fade']],['Cinzas','#5a5f68','#ff6a00','#ff6a00',['flame','heel']],['Renascer','#fff3d6','#ff3c8e','#ff3c8e',['flame','tip']],['Rubra','#c8102e','#ffd23f','#111111',['flame','collar']],['Azul Elétrico','#1d4ed8','#35d0ff','#0b1a3a',['flame','chrome']]]],
 ['Titã','pow',[['Aço','#7b848f','#1a1a1a','#1a1a1a',['grid','collar']],['Bronze','#a8672f','#2a1a0f','#2a1a0f',['grid','tip']],['Grafite','#2b2f36','#c9d1db','#c9d1db',['grid','stripe']],['Granito','#b9b4aa','#3a3530','#3a3530',['marble','heel']],['Obsidiana','#0d0d10','#7a5cff','#7a5cff',['marble','chrome']]]],
 ['Aurora','vel',[['Boreal','#0e2a3a','#3cffb4','#3cffb4',['fade','halftone']],['Rosa Céu','#ffd1e8','#7a5cff','#7a5cff',['fade','halftone']],['Glacial','#eef8ff','#7ad7ff','#2a4a6a',['halftone','tip']],['Lavanda','#b9a2ff','#fff3a8','#3a2a6a',['fade','stripe']],['Esmeralda','#0f5a3a','#d6ff7a','#d6ff7a',['halftone','heel']]]],
 ['Vórtice','agi',[['Espiral','#20263a','#ff4fa3','#ff4fa3',['arrows','collar']],['Turquesa','#18c6c0','#0b1a3a','#0b1a3a',['arrows','tip']],['Branco Gelo','#f4f8fb','#e0242b','#1a1a1a',['arrows','stripe']],['Âmbar','#ffb000','#3a1a00','#3a1a00',['arrows','heel']],['Petróleo','#0e3b43','#f2c94c','#f2c94c',['arrows','fade']]]],
 ['Sombra','ctl',[['Breu','#0b0b0d','#2c2f36','#2c2f36',['camo','collar']],['Floresta','#2f3b26','#5c6b3a','#1c2416',['camo']],['Deserto','#c9b18a','#8a6f4a','#5a4a30',['camo','heel']],['Urbano','#8f959e','#4a5058','#1e2228',['camo','tip']],['Ártico','#eef1f4','#b4bcc6','#7a838e',['camo']]]],
 ['Pulsar','vel',[['Neon Rosa','#ff2e88','#18181b','#18181b',['pinstripe','tip']],['Neon Verde','#3bff6a','#111111','#111111',['pinstripe','heel']],['Neon Azul','#2ee8ff','#14121f','#14121f',['pinstripe','collar']],['Prata','#c9d1db','#2f7dff','#2f7dff',['pinstripe','chrome']],['Ouro Velho','#c9a44a','#141414','#141414',['pinstripe','stripe']]]],
 ['Nebulosa','agi',[['Galáxia','#1a1035','#b96bff','#ff7ad9',['fade','splat']],['Supernova','#ff8a1f','#ffe14d','#401a00',['fade','star']],['Cosmos','#0b1a3a','#f4f4f4','#3a7dff',['star','heel']],['Vênus','#ffd1b3','#d6336c','#d6336c',['star','tip']],['Órbita','#2b2f36','#35d0ff','#35d0ff',['star','stripe']]]],
 ['Trovão','pow',[['Elétrico','#ffe14d','#1d4ed8','#1d4ed8',['bolt','heel']],['Chuva','#4a5a6a','#e7ff3a','#e7ff3a',['bolt','collar']],['Relâmpago','#111111','#ffe14d','#ffe14d',['bolt','tip']],['Nuvem','#e8edf2','#5a6b7c','#2a3440',['bolt','fade']],['Tempestade Roxa','#3a1a6a','#35d0ff','#35d0ff',['bolt','chrome']]]],
 ['Kraken','ctl',[['Abismo','#0b2a3a','#18c6c0','#18c6c0',['wave','fins']],['Coral Vivo','#ff6f61','#0b2a3a','#0b2a3a',['wave','dots']],['Tinta','#141414','#6b2fd6','#6b2fd6',['marble','fins']],['Pérola','#f3efe6','#4a7d8a','#4a7d8a',['marble','tip']],['Recife','#1f9d8a','#ffd23f','#0b2a3a',['dots','wave']]]],
 ['Falcão','vel',[['Garra','#7a5a3a','#f4f4f4','#1a1a1a',['arrows','toe']],['Céu Azul','#5cb8e6','#ffffff','#14213d',['toe','stripe']],['Rapina','#1a1a1a','#e0242b','#e0242b',['toe','arrows']],['Dourado','#d8b13a','#3a2a10','#3a2a10',['toe','chrome']],['Branco Total','#f6f6f6','#d6d6d6','#cfcfcf',['toe','fold']]]],
 ['Samba','cls',[['Verde e Amarelo','#1f9d55','#ffdc02','#0b3a8a',['check','heel']],['Carnaval','#ff3c8e','#ffdc02','#1d4ed8',['check','tip']],['Areia','#e8d5b0','#c8102e','#3a2a1a',['check','laces']],['Mar','#1d4ed8','#f4f4f4','#f4f4f4',['check','sole']],['Noite','#141414','#f4f4f4','#ff3c8e',['check','stripe']]]],
 ['Lenda','cls',[['Couro Preto','#161616','#7a5a3a','#f4f4f4',['fold','laces','sole']],['Couro Marrom','#5a3820','#2a1a0f','#e8d5b0',['fold','laces']],['Branco Retrô','#f4f1e8','#14213d','#c8102e',['fold','stripes3']],['Vermelho Retrô','#b3121a','#f4f4f4','#f4f4f4',['fold','sole']],['Azul Retrô','#14306b','#f4f4f4','#d8b13a',['fold','laces','heel']]]],
 ['Selva','agi',[['Folhagem','#2f6b3a','#9be36b','#14301a',['marble','splat']],['Tigre','#ff8a1f','#141414','#141414',['zig','heel']],['Zebra','#f4f4f4','#141414','#141414',['zig','pinstripe']],['Cobra','#5a6b2a','#d9c27a','#2a3010',['halftone','zig']],['Pantera','#141414','#3a3f47','#d8b13a',['halftone','tip']]]]];
for(const[n,d,ms]of BOOT_LINES2){const L={k:n.toLowerCase(),n,d,m:ms};BOOT_LINES.push(L);for(const[mn,c1,c2,c3,pats]of ms){const i=BOOTS.length;BOOTS.push(c1);const key='btx'+i,nm=n+' '+mn;K(key,nm,nm,nm,nm,nm,nm);BOOT_N.push(key);BOOT_D[i]={c1,c2,c3,pats,line:L.k}}}
LIM.bc=BOOTS.length;

/* ---------- partida: números novos não são cortados pelos limites antigos ---------- */
function lookFix(p,c){if(!p||!c)return;if(c.hs!=null)p.hs=clamp(c.hs|0,0,N_HSX-1);if(c.bd!=null)p.bd=clamp(c.bd|0,0,N_BDX-1);if(c.cel!=null&&typeof N_CELX!=='undefined')p.cel=clamp(c.cel|0||1,1,N_CELX);if(c.bc!=null)p.bc=clamp(c.bc|0,0,BOOTS.length-1);if(c.gl!=null)p.gl=clamp(c.gl|0,0,GLOVES.length-1)}
{const _nm=newMatch;newMatch=function(t0,t1,opt={}){const m=_nm(t0,t1,opt);try{for(let t=0;t<2;t++){const lu=opt['lu'+t];if(!lu)continue;for(const p of m.tp[t]){const c=lu.find(x=>x&&x.id!=null&&x.id===p.pid)||lu[p.i];if(c&&(c.id==null||c.id===p.pid))lookFix(p,c)}}}catch(e){}return m}}
{const _sw=swapIn;swapIn=function(p,c){const r=_sw(p,c);try{lookFix(p,c)}catch(e){}return r}}
