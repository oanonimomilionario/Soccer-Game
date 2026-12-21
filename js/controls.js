// SoccerGame — controles da partida: passe (azul), bola enfiada (amarelo), chute (vermelho) e correr.
// Arrastar o botão para cima faz a versão por cima: passe → cruzamento, enfiada → enfiada pelo alto, chute → cavadinha.
// Analógico: leve = caminha, mais longe = trote; com o botão correr = velocidade máxima.
I.act=null;I.chip=false;
function bindAct(id,b){const old=$(id);if(!old)return;const el=old.cloneNode(true);old.replaceWith(el);let y0=0,lob=false;
 el.insertAdjacentHTML('beforeend','<i class="tup">⇡</i>');
 el.addEventListener('pointerdown',e=>{sfx.init();el.setPointerCapture(e.pointerId);y0=e.clientY;lob=false;el.classList.add('on');el.classList.remove('up');if(b!=='b')press(b);if(b!=='a'&&M&&M.ctrl&&M.ball.owner===M.ctrl)M.pch=0;e.preventDefault()});
 el.addEventListener('pointermove',e=>{if(!el.classList.contains('on'))return;if(y0-e.clientY>26){if(!lob){lob=true;el.classList.add('up')}}else if(y0-e.clientY<14&&lob){lob=false;el.classList.remove('up')}});
 const up=()=>{if(!el.classList.contains('on'))return;el.classList.remove('on','up');
  if(b==='a'){I.chip=lob;release('a')}
  else if(b==='b'){I.act={k:'pass',lob,pw:M&&M.pch!=null?M.pch:.45};if(M)M.pch=null;press('b');setTimeout(()=>release('b'),50)}
  else{I.act={k:'thru',lob,pw:M&&M.pch!=null?M.pch:.45};if(M)M.pch=null;release('c')}};
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('lostpointercapture',up)}
bindAct('bA','a');bindAct('bB','b');bindAct('bC','c');
// teclado: J passe, L cruzamento, H enfiada, Y enfiada alta, K chute, U cavadinha
Object.assign(KB,{KeyH:'c',KeyY:'c',KeyU:'a'});
const KACT={KeyJ:['pass',0],Space:['pass',0],KeyZ:['pass',0],KeyL:['pass',1],KeyC:['pass',1],KeyH:['thru',0],KeyY:['thru',1]};
addEventListener('keydown',e=>{if(e.repeat||!M)return;const c=e.code;if(KACT[c]){if(M.ctrl&&M.ball.owner===M.ctrl)M.pch=0}else if(c==='KeyU')I.chip=true;else if(c==='KeyK'||c==='KeyX')I.chip=false},true);
addEventListener('keyup',e=>{if(!M)return;const k=KACT[e.code];if(k){I.act={k:k[0],lob:!!k[1],pw:M.pch!=null?M.pch:.45};M.pch=null}},true);
{const _stC=step;step=function(dt){_stC(dt);I.act=null}}
// bola enfiada: no espaço à frente de quem pode correr, na direção do analógico
function userThrough(p,lob){const T=M.teams[p.team],d=T.dir;let dx=I.wx,dy=I.wy;if(hyp(dx,dy)<.25){dx=d;dy=0}const n=hyp(dx,dy)||1;dx/=n;dy/=n;
 let best=null,bs=-1e9;for(const q of M.tp[p.team]){if(q===p||q.role===0)continue;const vx=q.x-p.x,vy=q.y-p.y,dist=hyp(vx,vy);if(dist<40||dist>(lob?520:400))continue;
  const c=(vx*dx+vy*dy)/dist;if(c<.35)continue;const fw=vx*d;let s=c*2.4+fw/120+(q.role===3?1:0)+Math.min(laneOpen(p,q),40)/40;if(s>bs){bs=s;best=q}}
 if(!best){userPass(p,lob);return}
 const lead=(lob?95:75)+Math.min(60,hyp(best.vx,best.vy)*.35),tx=clamp(best.x+d*lead+dx*15,10,W-10),ty=clamp(best.y+dy*25,10,H-10);
 best.run=1.6;passToPoint(p,best,tx,ty,lob,.03*(p.pas||1))}
// cavadinha: bola alta e mais lenta, por cima do goleiro
function userChip(p,pow){const T=M.teams[0],gx=T.dir>0?W:0,aim=Math.abs(I.wy)>.3?Math.sign(I.wy)*.45:(rnd()<.5?-.3:.3),ty=H/2+aim*GW/2,d=hyp(gx-p.x,ty-p.y);
 const err=(.03+d/8000)*(p.acc||1);kickAt(p,gx,ty,210+pow*190+Math.min(140,d*.25),110+pow*60+Math.min(80,d*.12),err,'shot')}
K('bLob','Enfiada','Through','Al hueco','Profondeur','Filtrante','Steilpass');
K('bPress','Pressão','Press','Presión','Pressing','Pressing','Pressing');
{const _stm=setTouchMode;setTouchMode=function(){_stm.apply(this,arguments);for(const id of['bA','bB','bC']){const el=$(id);if(el&&!el.querySelector('.tup'))el.insertAdjacentHTML('beforeend','<i class="tup">⇡</i>')}};setTouchMode.k=_stm.k}
