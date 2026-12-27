/* ================= JOGADORES 3D · PARTE D: MENUS =================
   Os bonecos dos menus, cartinhas, listas, editor, uniformes, taça e chegada ao clube usam o mesmo modelo do campo.
   Cada retrato é desenhado uma vez, guardado e reaproveitado; os bonecos grandes ficam vivos (respiram e comemoram). */
(function(){'use strict';
const PI=Math.PI,RAD=PI/180,cl=(x,a,b)=>x<a?a:x>b?b:x,N=Math.sin;
const BLANK='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
/* ---------- uniforme completo a partir do que cada tela informa ---------- */
const TIX={};function kitFull(kit){if(!kit)return{c1:'#8a9099',c2:'#ffffff',sh:'#111111',so:'#8a9099',pat:'plain'};if(kit._f3)return kit._f3;let k={...kit};
 if(!kit.sh&&!kit.shc&&kit.s&&typeof kitsOf==='function'){let i=TIX[kit.s];if(i==null)i=TIX[kit.s]=TEAMS.findIndex(t=>t.s===kit.s);if(i>=0&&kit.c1===TEAMS[i].c1){try{const h=kitsOf(i)[0];if(h)k={...kit,...h,logo:kit.logo||h.logo}}catch(e){}}}
 return k}
const isNat=kit=>{if(!kit||!kit.s)return false;let i=TIX[kit.s];if(i==null)i=TIX[kit.s]=TEAMS.findIndex(t=>t.s===kit.s);return i>=0&&!TEAMS[i].g};
const lk=b=>({sk:b.sk|0,hc:b.hc|0,hs:b.hs|0,bd:b.bd|0,ey:b.ey|0,fc:b.fc==null?-1:b.fc,fn:b.fn||(b.n&&typeof b.n==='string'?b.n:'')||'',gls:b.gls|0});
/* ---------- poses paradas dos menus ---------- */
const mk=M3.mk;
const POSE={
 stand:()=>M3.idle(1.2,.6),cheer:()=>mk({hL:[-2.7,10.9,.7],hR:[2.7,10.9,.7],pL:[-1,-.3,0],pR:[1,-.3,0],cL:80,cR:80,iL:80,iR:80,hp:-8,fL:[-1.6,-8.8,.3],fR:[1.6,-8.8,-.2]}),
 cheerR:()=>mk({hR:[2.4,11.2,.6],pR:[1,-.2,0],cR:80,iR:80,hL:[-3.2,3.4,2.4],pL:[-1,-.5,-.4],cL:80,iL:80,hp:-8,sr:-3}),cheerL:()=>mk({hL:[-2.4,11.2,.6],pL:[-1,-.2,0],cL:80,iL:80,hR:[3.2,3.4,2.4],pR:[1,-.5,-.4],cR:80,iR:80,hp:-8,sr:3}),
 wide:()=>mk({hL:[-5.6,9.4,.8],hR:[5.6,9.4,.8],pL:[-.6,-1,0],pR:[.6,-1,0],cL:10,cR:10,iL:10,iR:10,hp:-8}),
 cup:()=>mk({hL:[-1.65,11.0,.7],hR:[1.65,11.0,.7],pL:[-1,-.1,.1],pR:[1,-.1,.1],cL:35,cR:35,iL:35,iR:35,hp:-12,fL:[-1.5,-8.9,.2],fR:[1.5,-8.9,-.1]}),
 s_idle:()=>M3.idle(.4,1.1),s_shake:()=>M3.PO[31](0),s_shakeL:()=>M3.PO[31](0),s_up:()=>POSE.wide(),s_clapA:()=>mk({hL:[-.95,4.6,3.5],hR:[.95,4.8,3.5],pL:[-1,-.5,-.2],pR:[1,-.5,-.2],cL:4,cR:4,iL:4,iR:4}),s_clapB:()=>mk({hL:[-.3,4.6,3.6],hR:[.3,4.8,3.6],pL:[-1,-.5,-.2],pR:[1,-.5,-.2],cL:4,cR:4,iL:4,iR:4}),
 s_wave:()=>mk({hL:[-3.4,9.9,.9],pL:[-1,-.6,0],cL:4,iL:4}),s_hold:()=>mk({hL:[-1.9,2.7,3.0],hR:[1.9,2.7,3.0],pL:[-1,-.3,-.5],pR:[1,-.3,-.5],cL:50,cR:50,iL:50,iR:50}),s_holdR:()=>mk({hL:[-4.0,2.4,1.8],pL:[-1,-.3,-.5],cL:50,iL:50})};
// comemoração no instante t (as antigas usam as poses da partida; as novas, a coreografia)
function celS(c,t){if(c>=CELX0&&CELX[c]){const X=CELX[c],d=X.dur+.6;return M3.fromCel(celState(X,Math.min(t%d,X.dur),1))}const p=c>7?13+c:c,T=c===10?t%2.6:t%3.2;const f=M3.PO[p];return f?f(T,{v:c===1?60:0,cy:t*1.4}):M3.idle(t,1)}
/* ---------- desenho: enquadramento de corpo inteiro, busto ou cabeça ---------- */
const OUT={};
function shoot(cv,b,kit,o){// cv: canvas de saída; o: {crop,head,num,S,yaw,cel,t,suit,gk}
 if(!M3.init())return false;const W=cv.width,H=cv.height,g=cv.getContext('2d'),look=lk(b),K=kitFull(kit),suit=!!o.suit;
 const p={role:o.gk?0:1,skin:look.sk,hair:look.hc,hs:look.hs,bd:look.bd,ey:look.ey,fc:look.fc,nm:o.nm||'',num:o.num==null?'':o.num,sl:b.sl|0,so:b.so|0,tu:b.tu|0,bc:b.bc|0,gl:b.gl|0,suit,cap:o.cap};
 const d=M3.dress(p,suit?{c1:o.suit,c2:o.tie||'#7a1020',shirt:'#f4f4f4',logo:null}:K,{nm:'',nat:isNat(kit)&&o.num!=null});
 const S=o.S||(o.cel?celS(o.cel,o.t||0):POSE.stand()),R={P:M3.solve(S),S,look,d,yaw:((o.yaw||0)+S.yaw+S.sy)*RAD,pit:o.pit==null?.05:o.pit,hs:.965,ws:.985,shadow:null,env:M3.ENVM,persp:o.crop||o.head?.016:.007};
 let u,fx,fy;const big=[71,73,105].includes(M3.hsMap(look.hs)),tall=[75,99,61,55,88].includes(M3.hsMap(look.hs));
 if(o.shirt){R.only=1;u=H*11.1/94;fx=W/2;fy=H*3/94+16.5*u*.965}else if(o.head){u=H*(big?10.4:tall?11.2:12.3)/84;fx=W/2;fy=H*(big||tall?.52:.47)+18.3*u}else if(o.crop){u=H*(big?9:tall?9.6:10.5)/78;fx=W/2;fy=H*(big?10:tall?9:5.4)/78+20.7*u}
 else{u=H*8.45/196;fx=W/2;fy=H*188.5/196;if(o.cel||o.S&&o.fit){// comemorações largas ou altas: afasta para caber
   const T={...R,u};M3.tile(T,u,1,0,0);const top=-T.y0,side=Math.max(-T.x0,T.x0+T.w);const k=Math.min(1,(W/2-2)/side,(fy-2)/top);u*=Math.max(.5,k)}
  fx+=(o.mx||0)*u}
 M3.tile(R,u,1,0,0);R.big=1;M3.flush([R]);g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);
 if(!o.crop&&!o.head&&!o.shirt){const G=g.createRadialGradient(0,0,0,0,0,1);G.addColorStop(0,'rgba(0,0,0,.42)');G.addColorStop(1,'rgba(0,0,0,0)');const air=cl(1-(R.P.dy-9.9)/12,.2,1);g.save();g.globalAlpha=air;g.translate(fx,fy+.2*u);g.scale(4.4*u,1.05*u);g.fillStyle=G;g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore()}
 if(R.pg)g.drawImage(R.pg,R.px,R.py,R.w,R.h,fx+R.x0,fy+R.y0,R.dw,R.dh);
 if(o.cel===7||o.cel===17||o.cel===29||o.cel===40){withCtx(g,()=>M3.over(R,{pose:o.cel===7?7:CEL_POSE0+o.cel,poseT:o.t||0},fx,fy,u))}
 return true}
M3.shoot=shoot;M3.celS=celS;M3.POSE=POSE;
/* ---------- estoque de imagens prontas e fila (sem travar a tela) ---------- */
const IMG=new Map(),IDX=new Map(),Q=[];let NID=0,RUN=false;const MAXI=420;
const keyOf=(b,kit,o,w,h)=>{const K=kitFull(kit),l=lk(b);return[w,h,l.sk,l.hc,l.hs,l.bd,l.ey,l.fc,M3.facePar(l).k,b.sl|0,b.so|0,b.bc|0,b.gl|0,o.suit?o.suit+o.tie:[K.c1,K.c2,K.sh||K.shc,K.so,K.pat||K.kit||K.s,K.logo].join(),o.num,o.crop?1:0,o.head?1:o.shirt?2:0,o.k||'',o.cel|0,o.yaw|0,o.cap|0].join('|')};
const work=document.createElement('canvas');
function ready(kit){if(!kit||!kit.logo)return true;try{return!!crestImg(kit.logo)}catch(e){return true}}
// o que está na tela agora é desenhado primeiro
const onScr=j=>{const e=document.querySelector(`[data-m3="${j.id}"]`);if(!e||(e.checkVisibility&&!e.checkVisibility({opacityProperty:true,visibilityProperty:true})))return false;const r=e.getBoundingClientRect();return r.width>0&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth};
function pump(){if(RUN||!Q.length)return;RUN=true;requestAnimationFrame(()=>{RUN=false;const t0=performance.now();let n=0;while(Q.length&&(n<1||performance.now()-t0<9)){let ix=Q.length>1?Q.findIndex(onScr):0;const j=Q.splice(ix<0?0:ix,1)[0];j.q=false;if(j.u)continue;if(performance.now()-j.at>1200&&!document.querySelector(`[data-m3="${j.id}"]`))continue;// a tela já mudou: fica para quando for pedida de novo
   if(!ready(kitFull(j.kit))&&(j.w8=(j.w8||0)+1)<40){j.q=true;Q.push(j);if(++n>30)break;continue}
   n++;const c=document.createElement('canvas');c.width=j.w;c.height=j.h;try{if(!shoot(c,j.b,j.kit,j.o))continue}catch(e){console.error(e);continue}
   j.u='x';c.toBlob(bl=>{if(!bl)return;j.u=URL.createObjectURL(bl);for(const el of document.querySelectorAll(`[data-m3="${j.id}"]`)){if(el.tagName==='IMG')el.src=j.u;else el.setAttribute('href',j.u);el.removeAttribute('data-w')}},'image/png')}
  if(Q.length)pump()})}
function job(b,kit,o,w,h){const key=keyOf(b,kit,o,w,h);let j=IMG.get(key);if(j){IMG.delete(key);IMG.set(key,j);if(!j.u&&!j.q){j.q=true;j.at=performance.now();Q.push(j);pump()}return j}j={id:'m'+(++NID),b,kit,o,w,h,u:null,q:true,at:performance.now()};IMG.set(key,j);Q.push(j);
 if(IMG.size>MAXI){const k=IMG.keys().next().value,x=IMG.get(k);IMG.delete(k);if(x.u&&x.u!=='x')setTimeout(()=>URL.revokeObjectURL(x.u),90000)}pump();return j}
const src=j=>j.u&&j.u!=='x'?j.u:BLANK;
// na hora, como texto embutido (para figuras que viram outra imagem)
const SYN=new Map();function now64(b,kit,o,w,h){const key=keyOf(b,kit,o,w,h);let u=SYN.get(key);if(u)return u;work.width=w;work.height=h;if(!shoot(work,b,kit,o))return BLANK;u=work.toDataURL('image/png');if(SYN.size>70)SYN.delete(SYN.keys().next().value);SYN.set(key,u);return u}
const PXR=()=>Math.min(2,window.devicePixelRatio||1);

/* ---------- figuras dos menus ---------- */
let TROPHY=0,CROPPX=0;const FIG0=figureSVG;
figureSVG=function(b,kit,o={}){if(!b||!kit||!M3.init())return FIG0(b,kit,o);o=o||{};
 if(o.crop){const px=CROPPX||84,s=px*PXR()<=70?70:px*PXR()<=130?130:240,w=Math.round(s*76/78);const O={crop:1,yaw:o.yaw==null?-14:o.yaw};
  const j=job(b,kit,O,w,s);if(o.num==null&&!o.inline)return`<img class="fig figi" data-m3="${j.id}" src="${src(j)}" alt="" decoding="async" draggable="false">`;
  return`<svg class="fig" viewBox="22 0 76 78" ${o.w?`width="${o.w}"`:''} aria-hidden="true"><image x="22" y="0" width="76" height="78" ${o.inline?`href="${now64(b,kit,O,w,s)}"`:`data-m3="${j.id}" href="${src(j)}"`}/></svg>`}
 const small=o.w&&o.w<90,h=small?240:640,w=Math.round(h*92/196),O={num:o.num,cel:o.cel|0,yaw:o.yaw==null?(o.cel?0:-18):o.yaw,k:TROPHY?'cup':o.pose||''};if(O.cel){const X=CELX[O.cel];O.t=X?X.dur*.55:O.cel===3?1.2:O.cel===10?.55:1}
 if(O.k&&POSE[O.k]){O.S=POSE[O.k]();O.fit=1;O.yaw=o.yaw||0}
 const inl=o.inline,j=inl?null:job(b,kit,O,w,h),id=j&&live(j,small||O.k);
 return`<svg class="fig m3f" viewBox="14 0 92 196" ${o.w?`width="${o.w}"`:''} ${id?`data-live="${j.id}"`:''} aria-hidden="true"><image x="14" y="0" width="92" height="196" ${inl?`href="${now64(b,kit,O,w,h)}"`:`data-m3="${j.id}" href="${src(j)}"`}/></svg>`};
{const _b=bustSVG;bustSVG=function(b,kit,sz=64,num){CROPPX=sz;try{return _b(b,kit,sz,num)}finally{CROPPX=0}}}
if(typeof figKit==='function')figKit=function(look,kit,o={}){return figureSVG(look,{...kit,shc:kit.sh},o)};
// nome de quem é o visual: a estrutura do rosto é sempre a mesma em qualquer tela
{const _p=plook;plook=function(w,id){const r=_p(w,id);try{const nm=id==='me'?'__me':(pbase(w,id)||{}).n;if(r&&nm&&r.fn!==nm){if(r.n===nm)return r;return{...r,fn:nm}}}catch(e){}return r}}
{const _l=pcLook;pcLook=function(...a){const r=_l(...a);if(r)r.fn='__me';return r}}
/* ---------- camisas da vitrine ---------- */
if(typeof shirtSVG==='function'){const _s=shirtSVG,NB={sk:0,hc:0,hs:2,bd:0,ey:0};shirtSVG=function(kit,o={}){if(!kit||!M3.init())return _s(kit,o);const O={shirt:1,yaw:-10,k:'shirt',S:mk({hL:[-5.6,2.2,.6],hR:[5.6,2.2,.6],pL:[-.3,-1,-.4],pR:[.3,-1,-.4]})},j=job(NB,kit,O,300,320);
 return`<svg class="shirt ${o.cls||''}" viewBox="6 4 88 94" aria-hidden="true"><image x="6" y="4" width="88" height="94" data-m3="${j.id}" href="${src(j)}"/></svg>`}}
/* ---------- cabeça girando no editor e miniaturas de cabelo e barba ---------- */
{const _h=head3SVG;head3SVG=function(b,ps,layer){if(!M3.init())return _h(b,ps,layer);if(layer==='b')return'';const kit={c1:'#2c3646',c2:'#3d4a60',sh:'#2c3646',so:'#2c3646',pat:'plain'},big=ps===0&&EPBIG,j=job(b,kit,{head:1,yaw:ps||(big?-16:-24),k:'h'},big?320:128,big?420:168);return`<image x="28" y="-4" width="64" height="84" data-m3="${j.id}" href="${src(j)}"/>`}}
let EPBIG=0;if(typeof epPrevHTML==='function'){const _e=epPrevHTML;epPrevHTML=function(...a){EPBIG=1;try{return _e(...a)}finally{EPBIG=0}};const _t=epHead;epHead=function(look,ps=0,w=64){return M3.init()?head3Wrap(head3SVG(look,ps,'hb'),w,Math.round(w*84/64)):_t(look,ps,w)}}
{const _i=isH3;const _ph=typeof epPrevHTML==='function'?epPrevHTML:null;if(_ph)epPrevHTML=function(...a){if(!M3.init())return _ph(...a);isH3=()=>true;try{return _ph(...a)}finally{isH3=_i}}}
/* ---------- prévia das comemorações ---------- */
{const _c=celFrame;celFrame=function(g,Wc,Hc,b,kit,cel,t,o={}){if(!M3.init())return _c(g,Wc,Hc,b,kit,cel,t,o);const c=CELC;if(c.width!==g.canvas.width||c.height!==g.canvas.height){c.width=g.canvas.width;c.height=g.canvas.height}
 const X=CELX[cel];let mx=0;if(X){const d=X.dur+.6,S=celState(X,Math.min(t%d,X.dur),1);if(X.dir)mx=cl(S.mx-celState(X,X.dur,1).mx/2,-3,3);else mx=cl(S.mx,-2,2)}
 g.save();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,g.canvas.width,g.canvas.height);try{if(shoot(c,b,kit,{cel,t,num:o.num||10,mx,yaw:X?0:cel===1?25:0}))g.drawImage(c,0,0)}finally{g.restore()}}}
const CELC=document.createElement('canvas');CELC.width=300;CELC.height=360;
/* ---------- presidente, empresário e chegada ao clube (de terno) ---------- */
{const _s=suitSVG;suitSVG=function(b,o){if(!M3.init())return _s(b,o);o=o||{};const pose=o.pose||'idle',k='s_'+pose,yaw={shake:52,shakeL:-52,holdR:20,clapA:-18,clapB:-18,wave:-8}[pose]||-10;
 const O={suit:o.suit||'#16181d',tie:o.tie||'#7a1020',S:(POSE[k]||POSE.s_idle)(),yaw,k};const W=276,H=460,u=now64({...b,gls:o.glasses?1:0,fn:o.glasses?'agente':b.fn||(b.hc===5?'presidente':'')},null,O,Math.round(H*92/196),H);
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 200"><image x="14" y="2" width="92" height="196" href="${u}"/></svg>`}}
/* ---------- festa da taça ---------- */
{const _t=trophyShow;trophyShow=function(...a){TROPHY=1;try{return _t.apply(this,a)}finally{TROPHY=0}}}
if(typeof ch42Fig==='function'){const _f=ch42Fig;ch42Fig=function(look,kit,v,num){if(!M3.init())return _f(look,kit,v,num);const O={num,k:['cheer','cheerR','cheerL','wide'][v]||'cheer',yaw:[-8,14,-14,8][v]||0,fit:1};O.S=POSE[O.k]();const j=job(look,kit,O,240,510);return`<img class="fig" data-m3="${j.id}" src="${src(j)}" alt="" draggable="false">`}}
// apresentação por empréstimo: o jogador já aparece de braço estendido
{const _a=arrival;arrival=function(...a){return _a.apply(this,a)}}

/* ---------- bonecos vivos: respiram, olham em volta e fazem a comemoração ---------- */
const LV=new Map(),SHOW=new Set();const calm=matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches,UA=navigator.userAgent,SAF=/^((?!chrome|android|crios|fxios).)*safari/i.test(UA)||/iPad|iPhone|iPod/.test(UA);
function live(j,no){if(no||calm||SAF)return false;LV.set(j.id,j);if(LV.size>40)LV.delete(LV.keys().next().value);return true}
const NS='http://www.w3.org/2000/svg';
function wake(sv){if(sv._m3)return;const j=LV.get(sv.getAttribute('data-live'));if(!j)return;const r=sv.getBoundingClientRect();if(r.height<170||r.width<40)return;sv._m3=1;
 const q=Math.min(720,Math.round(r.height*PXR())),fo=document.createElementNS(NS,'foreignObject'),c=document.createElement('canvas');const w2=j.o.cel?150:112;// um pouco mais largo que o quadro, para os braços
 for(const[k,v]of[['x',60-w2/2],['y',0],['width',w2],['height',196]])fo.setAttribute(k,v);c.height=q;c.width=Math.round(q*w2/196);c.style.cssText=`width:${w2}px;height:196px;display:block`;fo.appendChild(c);sv.style.overflow='visible';
 const L={sv,c,j,t0:performance.now()/1000-(j.o.cel?0:Math.random()*3),on:false,fo,sd:Math.random()*6};SHOW.add(L);loop()}
let LOOP=0,LF=0;function loop(){if(LOOP||!SHOW.size)return;LOOP=requestAnimationFrame(n=>{LOOP=0;if(!document.hidden&&n-LF>30){LF=n;for(const L of SHOW){if(!L.sv.isConnected){SHOW.delete(L);continue}if(!ready(kitFull(L.j.kit)))continue;const r=L.sv.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth||!r.height)continue;
   const t=n/1000-L.t0,o=L.j.o,O={...o};if(o.cel){O.t=t;const X=CELX[o.cel];if(X&&X.dir){const d=X.dur+.6,S=celState(X,Math.min(t%d,X.dur),1);O.mx=cl(S.mx-celState(X,X.dur,1).mx/2,-3,3)}}else if(!o.S){O.S=M3.idle(t,L.sd);O.yaw=(o.yaw||0)+N(t*.38+L.sd)*7}
   try{if(shoot(L.c,L.j.b,L.j.kit,O)&&!L.on){L.on=true;L.sv.replaceChildren(L.fo)}}catch(e){SHOW.delete(L);console.error(e)}}}loop()})}
new MutationObserver(ms=>{let f=false;for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&((n.matches&&n.matches('svg[data-live]'))||(n.querySelector&&n.querySelector('svg[data-live]')))){f=true;break}
 if(f)setTimeout(()=>{for(const s of document.querySelectorAll('svg[data-live]'))wake(s)},420)}).observe(document.documentElement,{childList:true,subtree:true});
// imagens que ficaram prontas entre o texto e a tela
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1){const f=e=>{const id=e.getAttribute('data-m3');if(!id)return;const s=e.tagName==='IMG'?e.src:e.getAttribute('href');if(s&&s!==BLANK)return;for(const j of IMG.values())if(j.id===id){if(j.u&&j.u!=='x'){if(e.tagName==='IMG')e.src=j.u;else e.setAttribute('href',j.u)}break}};if(n.hasAttribute&&n.hasAttribute('data-m3'))f(n);if(n.querySelectorAll)n.querySelectorAll('[data-m3]').forEach(f)}}).observe(document.documentElement,{childList:true,subtree:true});
// a fonte dos números chega depois da primeira pintura: refaz as camisas já guardadas
if(document.fonts&&document.fonts.load)document.fonts.load("800 40px 'Barlow Condensed'").then(()=>{M3._.KTEX.clear();for(const[k,j]of IMG)if(j.o.num!=null&&!j.o.crop)IMG.delete(k)}).catch(()=>{});
})();
