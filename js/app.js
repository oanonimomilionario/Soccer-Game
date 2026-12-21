// SoccerGame — interface, menus, carreiras, galeria, laço principal
const $=id=>document.getElementById(id);
const ui=$('ui'),msgEl=$('msg');
const isTouch=('ontouchstart' in window)||matchMedia('(pointer:coarse)').matches;
let camp=null,pc=null,mc=null;
const KEY='soccergame.v3';
function persist(){try{localStorage.setItem(KEY,JSON.stringify({S,camp,pc,mc}))}catch(e){}}
function loadSave(d){try{let o=d||JSON.parse(localStorage.getItem(KEY)||'null');if(!o){const old=JSON.parse(localStorage.getItem('soccergame.v2')||'null');if(old&&old.S)o={S:old.S}}
 if(o){if(o.S)Object.assign(S,o.S);camp=o.camp||null;pc=o.pc||null;mc=o.mc||null;if(camp&&camp.mode==='liga'&&!camp.w)camp=null;if(pc&&!pc.lg)pc=null;if(mc&&!mc.lg)mc=null;
  // saves antigos: completa jogadores de fora, seleções e mercado
  for(const L of[camp&&camp.mode==='liga'?camp:null,pc&&pc.lg,mc&&mc.lg]){if(!L)continue;ensureWorld(L.w);ensureLeagues(L);if(!L.intl)L.intl=genIntl(L.season);if(!L.w.mk){mkInit(L.w,L.season,[L.team]);L.w.mk.last=curDate(L)}}
  if(pc){pc.lg.w.mk.lock=[];if(pc.cc==null)pc.cc=typeof ccInit==='function'?ccInit(pc.lg.w,pc.lg.w.pl.me.c):80;if(!pc.nat)pc.nat={caps:0,g:0,a:0,rs:0,called:-1,num:null,pick:null,calls:0}}if(mc)mc.lg.w.mk.lock=[mc.lg.team]}}catch(e){}}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const seasonLbl=s=>String(s%100).padStart(2,'0')+'/'+String((s+1)%100).padStart(2,'0');
function tn(i){const T=TEAMS[i];return T.g?T.n:t('n_'+T.s)}

/* ---------- entrada ---------- */
const keys={};
const KB={Space:'b',KeyJ:'b',KeyK:'a',KeyL:'c',ShiftLeft:'sprint',ShiftRight:'sprint',KeyX:'a',KeyZ:'b',KeyC:'c'};
addEventListener('keydown',e=>{sfx.init();
 const inMatch=M&&!M.demo&&!ui.classList.contains('on')&&!RV&&!PH;
 if(e.code==='KeyP'||e.code==='Escape'){if(inMatch){e.preventDefault();togglePause();return}
  if(e.code==='Escape'){const b=document.querySelector('#ui.on .back,#rv:not([hidden]) [data-act=rvClose],#ph:not([hidden]) [data-act=phBack]');if(b){e.preventDefault();b.click()}}return}
 if(e.target&&e.target.matches&&e.target.matches('input,textarea'))return;
 if(!inMatch&&ui.classList.contains('on')&&e.code.startsWith('Arrow')){e.preventDefault();navMove(e.code);return}
 keys[e.code]=true;const b=KB[e.code];if(b){e.preventDefault();if(!e.repeat)press(b)}
 if(e.code.startsWith('Arrow'))e.preventDefault()});
addEventListener('keyup',e=>{keys[e.code]=false;const b=KB[e.code];if(b)release(b)});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;for(const b in I.held)release(b)});
addEventListener('contextmenu',e=>{if(!e.target.closest('img'))e.preventDefault()});
function navMove(code){
 const els=[...ui.querySelectorAll('button:not([disabled]),input')].filter(e=>e.offsetParent);if(!els.length)return;
 const cur=document.activeElement&&els.includes(document.activeElement)?document.activeElement:null;
 if(!cur){els[0].focus();return}
 const r=cur.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let best=null,bs=1e9;
 for(const e of els){if(e===cur)continue;const q=e.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,dx=x-cx,dy=y-cy;
  const ok=code==='ArrowRight'?dx>4:code==='ArrowLeft'?dx<-4:code==='ArrowDown'?dy>4:dy<-4;if(!ok)continue;
  const main=code==='ArrowRight'||code==='ArrowLeft'?Math.abs(dx):Math.abs(dy),side=code==='ArrowRight'||code==='ArrowLeft'?Math.abs(dy):Math.abs(dx);const s=main+side*2.2;if(s<bs){bs=s;best=e}}
 if(best){best.focus();best.scrollIntoView({block:'nearest'});sfx.move()}}

const stick={id:null,ox:0,oy:0,x:0,y:0};
const pad=$('pad'),base=$('base'),knob=$('knob');
function resetBase(){const r=pad.getBoundingClientRect();base.style.left=(Math.max(90,sa.l+90))+'px';base.style.top=(r.height-Math.max(95,sa.b+95))+'px';knob.style.transform=''}
pad.addEventListener('pointerdown',e=>{sfx.init();if(stick.id!==null)return;stick.id=e.pointerId;pad.setPointerCapture(e.pointerId);const r=pad.getBoundingClientRect();stick.ox=e.clientX-r.left;stick.oy=e.clientY-r.top;base.style.left=stick.ox+'px';base.style.top=stick.oy+'px';stick.x=stick.y=0;e.preventDefault()});
pad.addEventListener('pointermove',e=>{if(e.pointerId!==stick.id)return;const r=pad.getBoundingClientRect();let dx=e.clientX-r.left-stick.ox,dy=e.clientY-r.top-stick.oy;const d=hyp(dx,dy),R=52;if(d>R){dx*=R/d;dy*=R/d}stick.x=dx/R;stick.y=dy/R;knob.style.transform=`translate(${dx}px,${dy}px)`});
const endStick=e=>{if(e.pointerId!==stick.id)return;stick.id=null;stick.x=stick.y=0;resetBase()};
pad.addEventListener('pointerup',endStick);pad.addEventListener('pointercancel',endStick);
for(const el of document.querySelectorAll('.tb')){const b=el.dataset.b;
 el.addEventListener('pointerdown',e=>{sfx.init();el.setPointerCapture(e.pointerId);press(b);el.classList.add('on');e.preventDefault()});
 const up=()=>{release(b);el.classList.remove('on')};
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('lostpointercapture',up)}
function readInput(){
 let x=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0),y=(keys.ArrowDown||keys.KeyS?1:0)-(keys.ArrowUp||keys.KeyW?1:0);
 if(x||y){const n=hyp(x,y);x/=n;y/=n}
 if(stick.id!==null){x=stick.x;y=stick.y;if(hyp(x,y)<.15)x=y=0}
 I.sx=x;I.sy=y;
 if(aerialRot(S.cam)){I.wx=-y;I.wy=x}else{I.wx=x;I.wy=y}
}
function onResize(){resetBase()}

/* ---------- mensagens, HUD ---------- */
let msgT=0;
function showMsg(tx,sm,dur=1.5,sub){msgEl.textContent=tx;if(sub){const e=document.createElement('small');e.textContent=sub;msgEl.appendChild(e)}msgEl.className='on'+(sm?' sm':'');msgT=dur}
let toastT=0;function toast(tx){const e=$('toast');e.textContent=tx;e.classList.add('on');toastT=2.2}
let hudCache='';
function hudUpdate(dt){
 if(msgT>0){msgT-=dt;if(msgT<=0)msgEl.className=''}
 if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').classList.remove('on')}
 if(!M||M.demo)return;
 $('rpl').hidden=!M.replay;if(M.rt){$('rtg').hidden=!!M.replay||M.paused;rtHudTick()}$('touch').style.visibility=M.replay?'hidden':'';if(M.replay)$('skip').textContent=t('skip')+' ›';
 const pe=M.state==='pens'||M.pk?t('pePens'):M.period===1?t('pe1'):M.period===2?t('pe2'):t('peET');
 const sc=M.score[0]+' – '+M.score[1]+(M.pens?` (${M.pens.k[0].filter(Boolean).length}–${M.pens.k[1].filter(Boolean).length})`:'');
 const ck=Math.floor(curMin())+"'",key=sc+ck+pe;
 if(key!==hudCache){hudCache=key;$('sc').textContent=sc;$('ck').textContent=M.state==='pens'?'':ck;$('pe').textContent=pe}
 const att=M.ball.owner&&M.ball.owner.team===0;
 const k=(M.view==='pens'?'p'+(M.pens&&M.pens.turn):att?'a':'d')+(M.pro&&M.ball.owner===M.pro?'m':'')+(M.pro&&M.ball.owner&&M.ball.owner.team===M.pro.team&&M.ball.owner!==M.pro?'t':'');
 if(k!==setTouchMode.k)setTouchMode();
}
function setTouchMode(){if(!M)return;const pens=M.view==='pens',att=M.ball.owner&&M.ball.owner.team===0,mine=!M.pro||M.ball.owner===M.pro;
 setTouchMode.k=(pens?'p'+(M.pens&&M.pens.turn):att?'a':'d')+(M.pro&&M.ball.owner===M.pro?'m':'');
 $('touch').classList.toggle('pk',pens);
 const off=M.pro&&!(M.ball.owner===M.pro);$('touch').classList.toggle('pro',!!off);
 $('bA').textContent=pens?t(M.pens&&M.pens.turn===1?'bSave':'bShoot'):(att&&mine)?t('bShoot'):t('bTackle');
 $('bB').textContent=M.pro&&!(M.ball.owner===M.pro)?t('bCall'):(att&&mine)?t('bPass'):t('bSwitch');
 $('bC').textContent=(att&&mine)?t('bLob'):t('bPress');$('bS').innerHTML=pens?'':(att&&mine)?esc(t('bSprint')):`${esc(t('bSprint'))}<small>${esc(t('bSprintP'))}</small>`}
function hudBadge(T){if(T.logo)return`<img src="logos/${T.logo}.png" alt="">`;const f=typeof NAT_FLAG!=='undefined'&&FLAGS[NAT_FLAG[T.s]];return f?`<span class="hflg">${f}</span>`:`<i style="background:${T.c1}"></i>`}
function setMatchUI(on){$('hud').style.display=on?'flex':'none';$('rtg').hidden=!(on&&M&&M.rt&&!M.replay);if(on&&M&&M.rt)rtHudVal(M.rt.v,0);$('pz').style.display=on?'grid':'none';$('cb').style.display=on?'grid':'none';$('touch').style.display=on&&isTouch?'block':'none';if(!on)$('rpl').hidden=true;
 if(on&&M){resetBase();const A=M.teams[0],B=M.teams[1];$('n0').textContent=A.d.s;$('n1').textContent=B.d.s;$('k0').innerHTML=hudBadge(A.d);$('k1').innerHTML=hudBadge(B.d);hudCache='';setTouchMode()}
 bsUpdate()}
function bsUpdate(){$('touch').style.setProperty('--bs',(([.85,1,1.18][S.btn]||1)*clamp(innerHeight/400,.8,1.2)).toFixed(3))}
// só na horizontal: em pé mostra o aviso para girar e pausa a partida
function orientCheck(){const p=innerHeight>innerWidth;document.body.classList.toggle('rotq',p);if(p&&M&&!M.demo&&!M.paused&&M.state!=='end'&&!PH&&!RV)togglePause();bsUpdate()}
function rotTexts(){const a=$('rott'),b=$('rots');if(a)a.textContent=t('rotate');if(b)b.textContent=t('rotateSub')}
addEventListener('resize',()=>{clearTimeout(orientCheck.tm);orientCheck.tm=setTimeout(orientCheck,120)});
let triedLock=false;addEventListener('pointerdown',()=>{if(triedLock||!isTouch)return;triedLock=true;try{const o=screen.orientation;if(!o||!o.lock)return;const go=()=>o.lock('landscape').catch(()=>{});const el=document.documentElement;if(!document.fullscreenElement&&el.requestFullscreen)el.requestFullscreen({navigationUI:'hide'}).then(go).catch(go);else go()}catch(e){}},{capture:true});

/* ---------- arte ---------- */
const ICON={
 trophy:'<svg viewBox="0 0 64 64"><path d="M18 8h28v10c0 10-6 18-14 18S18 28 18 18z" fill="currentColor"/><path d="M18 12H8c0 9 5 14 11 14M46 12h10c0 9-5 14-11 14" fill="none" stroke="currentColor" stroke-width="4"/><rect x="28" y="36" width="8" height="10" fill="currentColor"/><rect x="20" y="46" width="24" height="8" rx="2" fill="currentColor"/></svg>',
 shirt:'<svg viewBox="0 0 64 64"><path d="M22 6l-16 9 6 14 7-3v32h26V26l7 3 6-14-16-9c-1 5-5 8-10 8s-9-3-10-8z" fill="currentColor"/></svg>',
 gear:'<svg viewBox="0 0 64 64"><path d="M27 4h10l2 8 6 3 7-4 7 7-4 7 3 6 8 2v10l-8 2-3 6 4 7-7 7-7-4-6 3-2 8H27l-2-8-6-3-7 4-7-7 4-7-3-6-8-2V27l8-2 3-6-4-7 7-7 7 4 6-3z" fill="currentColor"/><circle cx="32" cy="32" r="10" fill="#0c1420"/></svg>',
 cam:'<svg viewBox="0 0 64 64"><path d="M6 18h14l5-7h14l5 7h14v34H6z" fill="currentColor"/><circle cx="32" cy="34" r="11" fill="#0c1420"/><circle cx="32" cy="34" r="6" fill="currentColor"/></svg>',
 whistle:'<svg viewBox="0 0 64 64"><circle cx="24" cy="38" r="16" fill="currentColor"/><path d="M28 22h30v12H36" fill="currentColor"/><circle cx="24" cy="38" r="6" fill="#0c1420"/><path d="M14 8l4 8M26 4v10M38 8l-4 8" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>',
 boot:'<svg viewBox="0 0 64 64"><path d="M10 14h18v16c8 2 20 6 26 10 4 3 4 10 0 10H10z" fill="currentColor"/><path d="M14 54v4M24 54v4M36 54v4M48 54v4" stroke="currentColor" stroke-width="4"/></svg>',
 cup:'<svg viewBox="0 0 64 64"><path d="M20 6h24v6c0 14-5 22-12 22s-12-8-12-22z" fill="currentColor"/><path d="M26 34h12l-2 14h-8z" fill="currentColor"/><ellipse cx="32" cy="54" rx="14" ry="5" fill="currentColor"/></svg>'};
const BALL_ART=`<svg class="art" viewBox="0 0 300 220" preserveAspectRatio="xMaxYMin meet" aria-hidden="true"><defs><radialGradient id="bg1" cx="70%" cy="35%" r="70%"><stop offset="0" stop-color="#ffe27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient><radialGradient id="bl" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#c9ced6"/></radialGradient></defs>
<rect width="300" height="220" fill="url(#bg1)"/><g stroke="#ffd23f" stroke-width="6" stroke-linecap="round" opacity=".7"><path d="M20 96h90M40 120h70M10 144h96"/></g>
<g transform="translate(206 96) scale(.86)"><circle r="68" fill="url(#bl)"/><path d="M0-24l23 17-9 27h-28l-9-27z" fill="#1b1f27"/><path d="M0-24V-60M23-7l34-12M14 20l21 30M-14 20l-21 30M-23-7l-34-12" stroke="#1b1f27" stroke-width="4"/><path d="M-16-64l16 4 16-4M48-42l9 20-4 18M48 42l-16 12-18 4M-48 42l16 12 18 4M-48-42l-9 20 4 18" fill="none" stroke="#1b1f27" stroke-width="4"/></g></svg>`;
const LOGO=`<span class="logo"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff"/><path d="M20 11l8.5 6.2-3.2 10H14.7l-3.2-10z" fill="#111"/></svg><b>Soccer<span>Game</span></b></span>`;

/* ---------- idiomas (ilustrações e bandeiras) ---------- */
const FLAGS={
 br:'<svg viewBox="0 0 60 42"><rect width="60" height="42" fill="#009c3b"/><path d="M30 4l25 17-25 17L5 21z" fill="#ffdf00"/><circle cx="30" cy="21" r="9.5" fill="#002776"/><path d="M21 19.5c6-2 13-1 18 2" stroke="#fff" stroke-width="1.6" fill="none"/></svg>',
 gb:'<svg viewBox="0 0 60 42"><clipPath id="gbc"><rect width="60" height="42"/></clipPath><g clip-path="url(#gbc)"><rect width="60" height="42" fill="#012169"/><path d="M0 0l60 42M60 0L0 42" stroke="#fff" stroke-width="8"/><path d="M0 0l60 42M60 0L0 42" stroke="#c8102e" stroke-width="3"/><path d="M30 0v42M0 21h60" stroke="#fff" stroke-width="12"/><path d="M30 0v42M0 21h60" stroke="#c8102e" stroke-width="7"/></g></svg>',
 es:'<svg viewBox="0 0 60 42"><rect width="60" height="42" fill="#aa151b"/><rect y="10.5" width="60" height="21" fill="#f1bf00"/></svg>',
 fr:'<svg viewBox="0 0 60 42"><rect width="20" height="42" fill="#0055a4"/><rect x="20" width="20" height="42" fill="#fff"/><rect x="40" width="20" height="42" fill="#ef4135"/></svg>',
 it:'<svg viewBox="0 0 60 42"><rect width="20" height="42" fill="#009246"/><rect x="20" width="20" height="42" fill="#fff"/><rect x="40" width="20" height="42" fill="#ce2b37"/></svg>',
 de:'<svg viewBox="0 0 60 42"><rect width="60" height="14" fill="#000"/><rect y="14" width="60" height="14" fill="#dd0000"/><rect y="28" width="60" height="14" fill="#ffce00"/></svg>',
 ar:'<svg viewBox="0 0 60 42"><rect width="60" height="42" fill="#fff"/><rect width="60" height="14" fill="#74acdf"/><rect y="28" width="60" height="14" fill="#74acdf"/><circle cx="30" cy="21" r="4.6" fill="#f6b40e"/></svg>',
 pt:'<svg viewBox="0 0 60 42"><rect width="60" height="42" fill="#da291c"/><rect width="24" height="42" fill="#046a38"/><circle cx="24" cy="21" r="8" fill="#ffe100"/><path d="M20 16h8v8q-4 4-8 0z" fill="#fff" stroke="#da291c" stroke-width="1.4"/></svg>',
 en:'<svg viewBox="0 0 60 42"><rect width="60" height="42" fill="#fff"/><rect x="25" width="10" height="42" fill="#ce1124"/><rect y="16" width="60" height="10" fill="#ce1124"/></svg>'};
function scene(sky1,sky2,body){return`<svg class="scene" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="s${sky1.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky1}"/><stop offset="1" stop-color="${sky2}"/></linearGradient></defs><rect width="400" height="260" fill="url(#s${sky1.slice(1)})"/>${body}</svg>`}
const SCENES={
 br:scene('#3d8bd9','#f7c46c','<circle cx="320" cy="70" r="26" fill="#fff3c4" opacity=".8"/><path d="M0 200L60 150 110 90 132 60 150 86 190 130 240 160 290 120 330 100 360 140 400 160V260H0z" fill="#2f6b3a"/><path d="M260 210c10-60 40-90 60-90s30 40 40 90z" fill="#245a30"/><g fill="#f4efe6"><rect x="129" y="36" width="6" height="26"/><rect x="114" y="40" width="36" height="5"/><circle cx="132" cy="33" r="4"/></g><path d="M0 215h400v45H0z" fill="#1f5fa8"/><path d="M0 222c40-6 80 6 120 0s80-6 120 0 80 6 160 0" stroke="#fff" stroke-opacity=".35" fill="none"/>'),
 gb:scene('#273b63','#d98f6d','<circle cx="80" cy="60" r="18" fill="#ffe3b0" opacity=".7"/><g fill="#1c2233"><rect x="250" y="70" width="36" height="150"/><path d="M246 70l22-40 22 40z"/><rect x="262" y="18" width="12" height="16"/><rect x="40" y="150" width="210" height="70"/><path d="M40 150l10-14 10 14 10-14 10 14 10-14 10 14 10-14 10 14 10-14 10 14 10-14 10 14 10-14 10 14 10-14 10 14 10-14 10 14 10-14 10 14"/><rect x="286" y="160" width="114" height="60"/></g><circle cx="268" cy="96" r="12" fill="#f5e6b8"/><path d="M268 96v-8M268 96l6 3" stroke="#1c2233" stroke-width="2"/><rect y="220" width="400" height="40" fill="#18203a"/><rect x="90" y="196" width="46" height="24" rx="3" fill="#c8102e"/>'),
 es:scene('#f08a4b','#ffd39a','<circle cx="90" cy="80" r="30" fill="#fff0c8" opacity=".7"/><g fill="#6b3b22"><path d="M170 220V120q8-40 12-80 4 40 12 80v100z"/><path d="M200 220V100q8-45 13-90 5 45 13 90v120z"/><path d="M232 220V110q8-40 12-78 4 38 12 78v110z"/><path d="M262 220V130q6-30 10-60 4 30 10 60v90z"/><path d="M140 220V150q6-24 9-48 3 24 9 48v70z"/><rect x="130" y="170" width="170" height="50"/></g><path d="M0 220h400v40H0z" fill="#8a4a2a"/><g fill="#a65a33" opacity=".7"><rect x="10" y="180" width="60" height="40"/><rect x="320" y="175" width="70" height="45"/></g>'),
 fr:scene('#8ab6e8','#f5d0de','<g fill="#3a3550"><path d="M200 20l4 10h-8z"/><path d="M196 30h8l14 90h-36z"/><path d="M182 120h36l26 100h-30q-14-40-14-40t-14 40h-30z"/><rect x="176" y="116" width="48" height="6"/><rect x="168" y="168" width="64" height="6"/></g><path d="M0 222h400v38H0z" fill="#4a6b8c"/><g fill="#d9c7a7"><rect x="20" y="190" width="70" height="32"/><rect x="300" y="186" width="90" height="36"/></g>'),
 it:scene('#f2b45c','#ffe7b0','<circle cx="320" cy="60" r="22" fill="#fff6d9" opacity=".8"/><path d="M60 220V120q140-40 280 0v100z" fill="#c98b4e"/><path d="M60 120q140-40 280 0v16q-140-40-280 0z" fill="#b07338"/><g fill="#7a4a22">'+Array.from({length:10},(_,i)=>`<rect x="${78+i*26}" y="146" width="13" height="22" rx="6"/><rect x="${78+i*26}" y="182" width="13" height="22" rx="6"/>`).join('')+'</g><path d="M0 220h400v40H0z" fill="#9b6b3c"/>'),
 de:scene('#5c7ea6','#c9d6e6','<g fill="#e6ddc8"><rect x="110" y="110" width="180" height="22"/><rect x="100" y="132" width="200" height="8"/>'+Array.from({length:6},(_,i)=>`<rect x="${108+i*36}" y="140" width="12" height="80"/>`).join('')+'<path d="M180 110l8-24h24l8 24z"/></g><g fill="#3d4f3a"><path d="M190 86l6-14 8 4 6-10 4 20z"/></g><path d="M0 220h400v40H0z" fill="#6c7a86"/><g fill="#8796a6" opacity=".7"><rect x="10" y="170" width="80" height="50"/><rect x="310" y="165" width="80" height="55"/></g>')};
const LANGS=[{c:'pt',f:'br',name:'Português',land:'Brasil'},{c:'en',f:'gb',name:'English',land:'United Kingdom'},{c:'es',f:'es',name:'Español',land:'España'},
 {c:'fr',f:'fr',name:'Français',land:'France'},{c:'it',f:'it',name:'Italiano',land:'Italia'},{c:'de',f:'de',name:'Deutsch',land:'Deutschland'}];

/* ---------- telas: base ---------- */
function scr(html,opt={}){if(!opt.keep)for(const k in PGS)delete PGS[k];ui.className='on '+(opt.cls||'');ui.innerHTML=html;setMatchUI(false);msgT=0;msgEl.className='';paginate();
 if(!M||!M.demo)newDemo();
 if(!isTouch&&!opt.keep){const f=ui.querySelector('[autofocus]')||ui.querySelector('.tile,.btn.p,.btn');if(f)f.focus({preventScroll:true})}}
function newDemo(){const G=rnd()<.5?PL:LL,a=G[(rnd()*G.length)|0];let b=G[(rnd()*G.length)|0];if(b===a)b=G[(G.indexOf(a)+1)%G.length];newMatch(a,b,{demo:true});REC.meta=null;cam.init=false;sfx.crowd(.02)}
function bar(title,back){return`<div class="bar"><button class="back" data-act="${back}" aria-label="${t('back')}">‹</button><h2>${title}</h2>${LOGO}</div>`}
function chip(T){if(T.logo)return`<img class="cr" src="logos/${T.logo}.png" alt="">`;const f=typeof NAT_FLAG!=='undefined'&&FLAGS[NAT_FLAG[T.s]];return f?`<span class="cr flg">${f}</span>`:`<i class="fl" style="--a:${T.c1};--b:${T.c2}"></i>`}
const ACT={};
ui.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(!el||el.disabled)return;sfx.init();sfx.click();const f=ACT[el.dataset.act];if(f)f(el.dataset.v,el)});
for(const id of['rv','ph','pz','cb','skip'])$(id).addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(!el)return;sfx.init();sfx.click();const f=ACT[el.dataset.act];if(f)f(el.dataset.v,el)});
ui.addEventListener('change',e=>{const el=e.target.closest('[data-chg]');if(el&&ACT[el.dataset.chg])ACT[el.dataset.chg](el.value,el)});

/* ---------- carregamento ---------- */
function loading(next){
 ui.className='on load';ui.innerHTML=`<div class="ld"><div class="ldlogo">${LOGO}</div><div class="ldball"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#fff"/><path d="M20 11l8.5 6.2-3.2 10H14.7l-3.2-10z" fill="#111"/></svg></div>
 <div class="ldbar"><i id="ldp"></i></div><p id="ldt" class="ldt"></p></div>`;
 const tips=['tip1','tip2','tip3','tip4'];let i=(rnd()*tips.length)|0;$('ldt').textContent=t(tips[i]);
 const imgs=[...CLUBS.map(i=>'logos/'+TEAMS[i].logo+'.png'),...LG_KEYS.map(k=>'logos/'+LEAGUES[k].logo+'.png')];let done=0;
 for(const s of imgs){const im=new Image();im.onload=im.onerror=()=>done++;im.src=s}
 const t0=performance.now(),dur=3000;
 const tick=()=>{const k=Math.min(1,(performance.now()-t0)/dur),real=done/imgs.length,p=Math.min(k,.25+real*.75,1);const e=$('ldp');if(!e)return;e.style.width=(Math.max(p,k*.9)*100)+'%';
  if(k>.5&&i===tips.indexOf(tips[i])&&!tick.sw){tick.sw=1;i=(i+1)%tips.length;$('ldt').textContent=t(tips[i])}
  if(k>=1){next();return}requestAnimationFrame(tick)};requestAnimationFrame(tick)}

/* ---------- idiomas ---------- */
let langBack=null;
function langScreen(back){
 langBack=back||null;const cur=Math.max(0,LANGS.findIndex(l=>l.c===(S.lang||'pt')));
 ui.className='on lang';
 ui.innerHTML=`<div class="lhead">${LOGO}<h2 id="lt">${t('chooseLang')}</h2></div>
 <div class="lwrap"><button class="larr" data-act="lprev" aria-label="‹">‹</button>
 <div class="lsc" id="lsc">${LANGS.map((l,i)=>`<button class="lcard" data-act="lpick" data-v="${i}" aria-label="${l.name}">${SCENES[l.f]}<span class="lflag">${FLAGS[l.f]}</span><span class="ltx"><b>${l.name}</b><small>${l.land}</small></span></button>`).join('')}</div>
 <button class="larr r" data-act="lnext" aria-label="›">›</button></div>
 <div class="ldots">${LANGS.map((l,i)=>`<i data-i="${i}"></i>`).join('')}</div>
 <div class="lfoot"><button class="btn p lsel" data-act="lsel" id="lselb">${t('select')} ›</button></div>`;
 setMatchUI(false);
 const sc=$('lsc');requestAnimationFrame(()=>{langGo(cur,true)});
 sc.addEventListener('scroll',()=>{clearTimeout(langScreen.tm);langScreen.tm=setTimeout(langSync,60)},{passive:true});
 if(!M||!M.demo)newDemo();
}
function langIdx(){const sc=$('lsc');if(!sc)return 0;const c=sc.scrollLeft+sc.clientWidth/2;let bi=0,bd=1e9;[...sc.children].forEach((e,i)=>{const d=Math.abs(e.offsetLeft+e.offsetWidth/2-c);if(d<bd){bd=d;bi=i}});return bi}
function langGo(i,inst){const sc=$('lsc');if(!sc)return;i=(i+LANGS.length)%LANGS.length;const e=sc.children[i];sc.scrollTo({left:e.offsetLeft-(sc.clientWidth-e.offsetWidth)/2,behavior:inst?'auto':'smooth'});setTimeout(langSync,inst?0:350)}
function langSync(){const i=langIdx();document.querySelectorAll('.ldots i').forEach((d,k)=>d.classList.toggle('on',k===i));document.querySelectorAll('.lcard').forEach((d,k)=>d.classList.toggle('on',k===i));
 const L=LANGS[i];$('lt').textContent=tr(L.c,'chooseLang');$('lselb').textContent=tr(L.c,'select')+' ›'}
ACT.lprev=()=>langGo(langIdx()-1);ACT.lnext=()=>langGo(langIdx()+1);
ACT.lpick=v=>{const i=+v;if(i!==langIdx())langGo(i);else ACT.lsel()};
ACT.lsel=()=>{S.lang=LANGS[langIdx()].c;document.documentElement.lang=S.lang;persist();rotTexts();if(langBack==='opts')opts();else menu()};
ACT.lang=()=>langScreen('menu');
addEventListener('keydown',e=>{if(!ui.classList.contains('lang'))return;if(e.code==='ArrowLeft'){e.preventDefault();e.stopImmediatePropagation();ACT.lprev()}if(e.code==='ArrowRight'){e.preventDefault();e.stopImmediatePropagation();ACT.lnext()}if(e.code==='Enter'&&!e.target.closest('button')){ACT.lsel()}},true);

/* ---------- menu principal ---------- */
function contItems(){const o=[];
 if(pc)o.push({act:'pcHub',crest:TEAMS[pcClub()],l:t('cPlayer'),s:`${esc(pc.name)} · ${tn(pcClub())} · ${pc.lg.done?t('seasonEnd'):fmtD(curDate(pc.lg))}`});
 if(mc)o.push({act:'mcHub',crest:TEAMS[mc.lg.team],l:t('cManager'),s:`${esc(mc.name)} · ${tn(mc.lg.team)} · ${mc.lg.done?t('seasonEnd'):fmtD(curDate(mc.lg))}`});
 if(camp&&!camp.done)o.push({act:'hub',crest:TEAMS[camp.team],l:camp.mode==='liga'?LEAGUES[camp.lg||'pl'].n:camp.mode==='ucl'?'Champions League':camp.mode==='wc'?t('wcName')+' '+camp.year:t('cup'),s:`${tn(camp.team)} · ${camp.mode==='liga'?t('roundOf',camp.round+1,camp.rounds.length):camp.mode==='ucl'?clStageLbl(clStage(camp.cl,camp.team)||'lp'):camp.mode==='wc'?t('wc_'+camp.stage):t('st'+camp.stage)}`});
 return o}
/* ---------- partida rápida / liga / copa: configuração ---------- */
const SU={mode:'amistoso',g:'pl',team:PL[0],opp:PL[13]};
function grp(){if(SU.mode==='copa')return WC26_GROUPS.flat().map(natIdx).sort((a,b)=>TEAMS[b].r-TEAMS[a].r);if(SU.mode==='ucl'){const g=SU.g in GROUPS&&SU.g!=='sel'?SU.g:'pl',ids=CL_START.map(c=>CODE2T[c]);return ids.filter(i=>lgOf(i)===g)}if(SU.mode==='liga')return LEAGUES[SU.g in LEAGUES?SU.g:'pl'].ids;return SU.g==='sel'?SEL:GROUPS[SU.g in GROUPS?SU.g:'pl'].ids}
function ensure(){const L=grp();if(!L.includes(SU.team))SU.team=L[0];if(!L.includes(SU.opp)||SU.opp===SU.team)SU.opp=L.find(i=>i!==SU.team)}
function refreshSeg(el){if(!el)return;for(const b of el.parentNode.children)b.classList.toggle('sel',b===el)}
function friendlyOpts(a,b){if(!TEAMS[a].g&&!TEAMS[b].g)return natOpts(a,b);if(!TEAMS[a].g||!TEAMS[b].g)return{};const w=newWorld(),fa=clubForm(a),fb=clubForm(b);const xa=pickXI(w,a,fa),xb=pickXI(w,b,fb);return{form0:fa,form1:fb,lu0:xa.map(id=>pcard(w,id)),lu1:xb.map(id=>pcard(w,id)),pre:preFor(w,xa,xb,t('kick'),null,2026)}}

/* ---------- partida ---------- */
function playMatch(a,b,opt,onEnd){
 ui.className='';ui.innerHTML='';
 newMatch(a,b,{...opt,onEnd});recReset();rtHudReset();cam.init=false;setMatchUI(true);sfx.crowd(.05);if(M.intro)introShow();else if(M.subIn)showMsg(t('subIn',M.subIn),true,2.4,`${M.score[0]} – ${M.score[1]}`);else showMsg(TEAMS[a].s+' x '+TEAMS[b].s,true,1.2);clearInp();
}
function finishMatch(){
 if(M.demo){newDemo();return}
 const r={a:M.teams[0].i,b:M.teams[1].i,ga:M.score[0],gb:M.score[1],pa:M.pk?M.pk[0]:null,pb:M.pk?M.pk[1]:null,goals:M.goals.slice(),
  xi:[M.tp[0].map(p=>p.pid),M.tp[1].map(p=>p.pid)],pst:M.players.filter(p=>p.pid!=null).map(p=>[p.pid,p.team,{...p.st}]),prt:M.rt?rtFinal():null,subIn:M.subIn||null};
 const f=M.onEnd;sfx.crowd(.02);if(f)f(r);
}
function verdictOf(r){return r.ga===r.gb&&r.pa===null?t('draw'):winnerOf(r)===r.a?t('win'):t('loss')}
ACT.cont=()=>{const f=ACT._after;ACT._after=null;if(f)f();else menu()};

/* ---------- pausa, câmera, foto, replay ---------- */
let PH=null,RV=null;
function camChips(cur,act){return`<div class="seg cams">${CAM_ORDER.map(c=>`<button class="${c===cur?'sel':''}" data-act="${act}" data-v="${c}">${t('cam_'+c)}</button>`).join('')}</div>`}
function togglePause(){if(!M||M.demo)return;if(M.state==='end'&&M.ended)return;
 M.paused=!M.paused;clearInp();for(const b in I.held)I.held[b]=false;if(M.paused){msgT=0;msgEl.className=''}
 if(M.paused)pauseMenu();else{ui.className='';ui.innerHTML='';setMatchUI(true);sfx.crowd(.05)}}
ACT.resume=()=>togglePause();
ACT.cyc=()=>{const i=CAM_ORDER.indexOf(S.cam);S.cam=CAM_ORDER[(i+1)%CAM_ORDER.length];cam.init=false;persist();toast(t('camera')+': '+t('cam_'+S.cam))};
$('cb').dataset.act='cyc';$('pz').dataset.act='pause';ACT.pause=()=>togglePause();
ACT.skip=()=>{if(M&&M.replay)M.replay.t=M.replay.dur};
ACT.quit=()=>{const c=M&&M.onEnd,back=M&&M.back;M=null;if(back)back();else menu()};
ACT.photo=()=>{PH={cam:S.cam};ui.className='';ui.innerHTML='';$('ph').hidden=false;$('phc').innerHTML=camChips(PH.cam,'phCam')};
ACT.phCam=(v,el)=>{PH.cam=v;cam.init=false;refreshSeg(el)};
ACT.phBack=()=>{PH=null;$('ph').hidden=true;cam.init=false;pauseMenu()};
ACT.shot=async()=>{const sc=PH?liveScene():RV?clipScene(RV.clip,RV.fi,RV.proxy):null;if(!sc)return;
 drawScene(sc,PH?PH.cam:RV.cam,true);
 const sco=PH?M.score:sc.score,mi=PH?curMin():sc.min,tm=PH?[M.teams[0].i,M.teams[1].i]:RV.clip.meta.teams;
 const title=`${TEAMS[tm[0]].s} ${sco[0]}–${sco[1]} ${TEAMS[tm[1]].s} · ${Math.floor(mi)}'`;
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.font="800 15px 'Barlow Condensed',sans-serif";const w=ctx.measureText('SoccerGame  '+title).width+20;ctx.fillStyle='rgba(6,22,12,.78)';ctx.fillRect(12,ch-38-sa.b,w,26);ctx.fillStyle='#ffd23f';ctx.textAlign='left';ctx.fillText('SoccerGame',22,ch-20-sa.b);ctx.fillStyle='#fff';ctx.fillText(title,22+ctx.measureText('SoccerGame  ').width,ch-20-sa.b);
 const blob=await canvasBlob(cv),thumb=thumbOf(cv);await GAL.add({type:'photo',blob,thumb,title});sfx.shutter();flash();toast(t('photoSaved'))};
function flash(){const f=$('flash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go')}
ACT.rpLive=()=>{const clip=recClip(20);if(clip.n<10){toast(t('noReplay'));return}openRV(clip,'pause',false)};
ACT.rpSaveLive=async()=>{const clip=recClip(20);if(clip.n<10){toast(t('noReplay'));return}await saveClip(clip);toast(t('replaySaved'))};
async function saveClip(clip){const p=clipScene(clip,clip.n-1);drawScene(p,S.cam,true);const thumb=thumbOf(cv);
 const tm=clip.meta.teams,title=`${TEAMS[tm[0]].s} ${p.score[0]}–${p.score[1]} ${TEAMS[tm[1]].s} · ${Math.floor(p.min)}'`;
 await GAL.add({type:'replay',meta:clip.meta,n:clip.n,data:clip.data.buffer.slice(0),thumb,title})}
function openRV(clip,from,saved){RV={clip,fi:0,playing:true,speed:1,cam:S.cam,from,saved,proxy:clipScene(clip,0)};ui.className='';ui.innerHTML='';setMatchUI(false);
 const r=$('rv');r.hidden=false;$('rvs').max=clip.n-1;$('rvc').innerHTML=camChips(RV.cam,'rvCam');$('rvsave').hidden=saved;rvUI();cam.init=false}
function rvUI(){$('rvp').textContent=RV.playing?'❚❚':'▶';document.querySelectorAll('#rvsp button').forEach(b=>b.classList.toggle('sel',+b.dataset.v===RV.speed))}
ACT.rvPlay=()=>{if(RV.fi>=RV.clip.n-1)RV.fi=0;RV.playing=!RV.playing;rvUI()};
ACT.rvSpeed=v=>{RV.speed=+v;rvUI()};
ACT.rvCam=(v,el)=>{RV.cam=v;cam.init=false;refreshSeg(el)};
ACT.rvShot=()=>{ACT.shot()};
ACT.rvSave=async()=>{await saveClip(RV.clip);RV.saved=true;$('rvsave').hidden=true;toast(t('replaySaved'))};
ACT.rvClose=()=>{const from=RV.from;RV=null;$('rv').hidden=true;cam.init=false;if(from==='pause')pauseMenu();else gal()};
$('rvs').addEventListener('input',e=>{if(!RV)return;RV.fi=+e.target.value;RV.playing=false;rvUI()});
function startGoalReplay(){const since=Math.round((M.stepN-(M.goalStep||M.stepN))/2),clip=recClip(5.4,since-20);if(clip.n<20)return;M.replay={clip,t:0,dur:clip.n/30/.7,proxy:null,first:true};$('skip').hidden=false}

function camIcon(c){const g={tv:'<path d="M6 40l18-20h16l18 20z" fill="#2f8a47"/><circle cx="32" cy="12" r="5" fill="#ffd23f"/><path d="M32 17v6" stroke="#ffd23f" stroke-width="2"/>',close:'<path d="M2 44l14-26h32l14 26z" fill="#2f8a47"/><circle cx="32" cy="8" r="5" fill="#ffd23f"/><path d="M32 13v8" stroke="#ffd23f" stroke-width="2"/>',high:'<path d="M14 42l6-18h24l6 18z" fill="#2f8a47"/><circle cx="32" cy="6" r="5" fill="#ffd23f"/><path d="M32 11v12" stroke="#ffd23f" stroke-width="2"/>',aerial:'<rect x="10" y="12" width="44" height="28" fill="#2f8a47"/><path d="M32 12v28" stroke="#fff" stroke-width="1.5"/><circle cx="32" cy="26" r="5" fill="none" stroke="#fff" stroke-width="1.5"/>'}[c];return`<svg viewBox="0 0 64 46" aria-hidden="true">${g}</svg>`}

let last=performance.now(),acc=0;
function frame(now){
 requestAnimationFrame(frame);
 let dt=(now-last)/1000;last=now;if(dt>.25)dt=.25;
 readInput();
 if(RV){if(RV.playing){RV.fi+=dt*30*RV.speed;if(RV.fi>=RV.clip.n-1){RV.fi=RV.clip.n-1;RV.playing=false;rvUI()}}
  const sc=clipScene(RV.clip,RV.fi,RV.proxy);RV.proxy=sc;drawScene(sc,RV.cam,true);badge();$('rvs').value=RV.fi|0;$('rvt').textContent=Math.floor(sc.min)+"'";hudUpdate(dt);return}
 if(M&&!M.paused&&!PH&&!M.ff){const sp=M.speed||1;acc+=dt*sp;let n=0;while(acc>=1/60&&n<6*sp){step(1/60);acc-=1/60;n++}if(n>=6*sp)acc=0}
 if(M){
  if(M.view==='pens')drawPens();
  else if(M.replay){const R=M.replay,sc=clipScene(R.clip,R.t*.7*30,R.proxy);R.proxy=sc;sc.snap=R.first;R.first=false;drawScene(sc,S.cam,true);badge()}
  else{$('skip').hidden=true;const mode=M.intro&&M.intro.sp?'spot':PH?PH.cam:M.spCam&&(M.sp?M.sp.user:M._spUser)?'set':(M.demo&&S.cam==='aerial'?'tv':S.cam);drawScene(liveScene(),mode,!!PH||M.demo||!!M.intro||mode==='set')}
 }
 hudUpdate(dt);
}
function badge(){ctx.setTransform(dpr,0,0,dpr,0,0);const x=cw-sa.r-118,y=sa.t+(RV?14:64);ctx.fillStyle='rgba(200,16,46,.92)';ctx.fillRect(x,y,104,28);ctx.fillStyle='#fff';ctx.font="italic 800 18px 'Barlow Condensed',sans-serif";ctx.textAlign='center';ctx.fillText('REPLAY',x+52,y+20);ctx.textAlign='left'}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&M&&!M.demo&&!M.paused&&M.state!=='end'&&!PH)togglePause()});


/* ---------- antes do jogo: escalações, posição na tabela e jogador para ficar de olho ---------- */
function introLineup(t){const T=M.teams[t],pr=M.intro.pre,ps=M.tp[t].slice().sort((a,b)=>a.role-b.role||a.ky-b.ky);
 return`<div class="lut ${t?'r':''}" style="--c:${T.kit.c1}"><div class="luh"><span class="crx">${chip(TEAMS[T.i])}</span><div><b>${tn(T.i)}</b><small>${pr.pos&&pr.pos[t]?pr.pos[t]:''}</small><small>${T.fk}</small></div></div>
  <ol>${ps.map((p,i)=>`<li style="--i:${i}"><i>${p.num}</i><span>${esc(p.nm||'')}</span><em>${posS(p.pos)}</em></li>`).join('')}</ol></div>`}
function introShow(){const I=M.intro,el=$('pre');document.body.classList.add('intro');
 el.className='lu';el.hidden=false;el.innerHTML=`<div class="luw">${introLineup(0)}<div class="luv"><small>${esc(I.pre.lab||'')}</small><b>VS</b></div>${introLineup(1)}</div><div class="pskip">${t('tapSkip')}</div>`;
 el.onpointerdown=e=>{e.preventDefault();introNext()}}
function introSpot(){const I=M.intro,s=I.pre.spot,p=s&&M.players.find(q=>q.pid===s.pid);if(!p){introEnd();return}
 I.ph='spot';I.t=0;I.sp=p;I.k=0;cam.init=false;const el=$('pre');el.className='sp';
 const why=t(s.why,s.k!=null?(typeof s.k==='number'&&s.k%1?s.k.toFixed(1):s.k):'');
 el.innerHTML=`<div class="spc" style="--c:${M.teams[p.team].kit.c1}"><small>${t('spWatch')}</small><h3>${esc(p.nm)} <span>#${p.num}</span></h3><div class="spm"><span>${chip(TEAMS[M.teams[p.team].i])}${tn(M.teams[p.team].i)}</span><span>${t('age',s.age)} · ${posS(p.pos)} · OVR ${s.o}</span></div><p>${why}</p></div><div class="pskip">${t('tapSkip')}</div>`}
function introNext(){const I=M.intro;if(!I)return;if(I.ph==='lu')introSpot();else introEnd()}
function introEnd(){M.intro=null;const el=$('pre');el.hidden=true;el.innerHTML='';el.onpointerdown=null;document.body.classList.remove('intro');cam.init=false;showMsg(TEAMS[M.teams[0].i].s+' x '+TEAMS[M.teams[1].i].s,true,1.2)}
function introStep(dt){const I=M.intro;I.t+=dt;if(I.ph==='spot'){I.k=Math.min(1,I.k+dt*.8);const e=1-Math.pow(1-I.k,3),L=(a,b)=>a+(b-a)*e;CAMS.spot.h=L(250,62);CAMS.spot.back=L(430,105);CAMS.spot.vw=L(560,135)}
 if(I.ph==='lu'&&I.t>6.5)introSpot();else if(I.ph==='spot'&&I.t>5)introEnd()}
