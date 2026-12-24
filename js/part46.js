// SoccerGame — parte 46: devolver os pontos de atributo na carreira de jogador e trocar de seção no menu da
// carreira sempre abrindo a primeira aba (na Central, o início com o próximo jogo e o calendário).

/* ================= 1. RESETAR A DISTRIBUIÇÃO DOS PONTOS ================= */
// todos os pontos colocados nos atributos voltam para o saldo; o overall volta ao de antes da distribuição
TI.reset46='<path d="M32 10a22 22 0 1 1-21.3 27.5l6.6-1.8A15.2 15.2 0 1 0 21 21.1l5.6 5.6H10.2V10.3l5.9 5.9A22 22 0 0 1 32 10z"/>';
function evoSpent46(){const E=pc&&pc.ev;if(!E||!E.tb)return 0;return Object.values(E.tb).reduce((s,v)=>s+Math.max(0,v|0),0)}
function evoResetBtn46(){const n=evoSpent46();return`<div class="evr46">${btn(t('evR46'),'evoReset',{cls:'sm ghost',ico:'reset46',sub:n?t('evR46S',n):t('evR46None'),dis:!n})}</div>`}
ACT.evoReset=()=>{const n=evoSpent46();if(!n)return;
 confirmBox(t('evR46Q',n),t('evR46Y'),()=>{const E=pc.ev;if(!E)return;E.pts+=evoSpent46();E.tb={};evoSync();persist();toast(t('evR46Done',E.pts));
  if(RER===evoScreen)evoScreen();else renderHub(true)});
 // a caixa padrão traz um texto de "progresso salvo" que não tem a ver aqui: troca pela explicação
 try{const d=document.querySelector('#cfm .cfb p');if(d)d.textContent=t('evR46D')}catch(e){}};
// página Treino (lista de atributos) e tela "Evoluir atributos": botão logo abaixo do saldo de pontos
{const _tt=TABF.train;TABF.train=C=>{const r=_tt(C);try{if(C.k==='pc'&&evoOn()&&r&&r.b)r.b=r.b.replace(/(<div class="evinfo">[\s\S]*?)(<\/div><\/div>)/,(m,a,b)=>a+evoResetBtn46()+b)}catch(e){console.error(e)}return r}}
{const _es=evoScreen;evoScreen=function(...a){const r=_es(...a);try{const el=document.querySelector('.evinfo');if(el&&!el.querySelector('.evr46'))el.insertAdjacentHTML('beforeend',evoResetBtn46())}catch(e){console.error(e)}return r}}
[['evR46','Resetar pontos','Reset points','Reiniciar puntos','Réinitialiser','Azzera punti','Punkte zurücksetzen'],
 ['evR46S','Devolve os {0} pontos distribuídos','Refunds the {0} points spent','Devuelve los {0} puntos usados','Rend les {0} points utilisés','Restituisce i {0} punti usati','Gibt {0} verteilte Punkte zurück'],
 ['evR46None','Nenhum ponto distribuído ainda','No points spent yet','Aún no usaste puntos','Aucun point utilisé','Nessun punto usato','Noch keine Punkte verteilt'],
 ['evR46Q','Devolver os {0} pontos distribuídos?','Refund the {0} points spent?','¿Devolver los {0} puntos usados?','Rendre les {0} points utilisés ?','Restituire i {0} punti usati?','Die {0} verteilten Punkte zurückgeben?'],
 ['evR46D','Eles voltam para o saldo e você distribui de novo como quiser. O overall volta ao de antes da distribuição.','They go back to your balance to spend again. Your overall returns to what it was before.','Vuelven al saldo para repartirlos de nuevo. Tu media vuelve a la de antes.','Ils reviennent dans votre solde. Votre note revient à celle d’avant.','Tornano nel saldo da ridistribuire. Il valore torna a quello di prima.','Sie kommen zurück aufs Konto. Deine Gesamtstärke ist wieder wie vorher.'],
 ['evR46Y','Resetar','Reset','Reiniciar','Réinitialiser','Azzera','Zurücksetzen'],
 ['evR46Done','Pontos devolvidos: {0} para distribuir','Points refunded: {0} to spend','Puntos devueltos: {0} para repartir','Points rendus : {0} à répartir','Punti restituiti: {0} da assegnare','Punkte zurück: {0} zu verteilen']
].forEach(a=>{if(!DICT[a[0]])K(...a)});

/* ================= 2. MENU DA CARREIRA: SEÇÃO SEMPRE NA PRIMEIRA ABA ================= */
// antes cada seção lembrava a última aba aberta (ex.: Central abria em E-mails). Agora trocar de seção — ou tocar
// de novo na seção atual — abre a primeira aba dela, no começo: filtros e telas internas voltam ao padrão.
{const _hg=ACT.hgrp;ACT.hgrp=v=>{try{for(const k in HG_LAST)delete HG_LAST[k];
  HB.sel=null;HB.mk=null;HB.cm=null;HB.mail=null;HB.finv=null;HB.cmpV='main'}catch(e){}
 const r=_hg(v);try{const s=document.querySelector('.scr.hub .hbody,.scr.hub .stage,.scr.hub main');if(s)s.scrollTop=0}catch(e){}return r}}

/* ================= 3. TEXTO QUE NÃO CABE VIRA LETREIRO ================= */
// todo texto cortado (com "…" ou só escondido) passa a rolar como painel de LED: começa parado no início,
// anda para a esquerda até o fim e emenda de novo no começo. Não muda o tamanho de nada na tela: a cópia que
// emenda fica fora do fluxo, e o texto original continua no mesmo lugar. Só mexe em texto (nada de listas de
// botões ou áreas que já rolam com o dedo).
const MQ46={speed:36,pause:1400,q:new Set(),tm:0,full:false,bad:new WeakMap()};
const MQ46_TAGS=new Set(['B','I','SMALL','SPAN','EM','STRONG','IMG','SVG','SUP','SUB','U','S','MARK','ABBR','TIME','LABEL']);
const MQ46_SKIP='script,style,svg,canvas,input,textarea,select,option,video,audio,iframe,.mq46t,[contenteditable],.noMq';
function mq46Inline(n){if(n.nodeType===3)return true;if(n.nodeType!==1)return true;if(!MQ46_TAGS.has(n.tagName.toUpperCase()))return false;
 if(n.matches('[data-act],button,a')||n.querySelector('[data-act],button,a,input,select,br'))return false;const d=getComputedStyle(n).display;return d==='inline'||d==='inline-block'||d==='none'||d==='inline-flex'}
function mq46Clean(el){const tr=el.querySelector(':scope>.mq46t');if(tr){const a=tr.querySelector(':scope>.mq46i');if(a)while(a.firstChild)el.insertBefore(a.firstChild,tr);tr.remove()}
 if(el._mq46){try{el._mq46.cancel()}catch(e){}el._mq46=null}el.classList.remove('mq46')}
// selo/ícone no começo (ex.: o overall antes do nome) fica parado; só o texto depois dele rola
function mq46Lead(n){if(n.nodeType!==1)return false;if(/^(IMG|SVG)$/i.test(n.tagName))return true;const c=getComputedStyle(n);
 return/inline-(block|flex)/.test(c.display)&&((c.backgroundColor&&!/rgba\(0, 0, 0, 0\)|transparent/.test(c.backgroundColor))||c.backgroundImage!=='none'||parseFloat(c.borderLeftWidth)>0)}
function mq46Apply(el){const cs=getComputedStyle(el);let avail=el.clientWidth-(parseFloat(cs.paddingLeft)||0)-(parseFloat(cs.paddingRight)||0);
 const kids=[...el.childNodes];let k=0;while(k<kids.length&&(mq46Lead(kids[k])||kids[k].nodeType===3&&!kids[k].textContent.trim())){if(kids[k].nodeType===1){const c=getComputedStyle(kids[k]);avail-=kids[k].offsetWidth+(parseFloat(c.marginLeft)||0)+(parseFloat(c.marginRight)||0)}k++}
 if(k>=kids.length)k=0;if(avail<16)return;
 const tr=document.createElement('span'),a=document.createElement('span');tr.className='mq46t';a.className='mq46i';
 for(const n of kids.slice(k))a.appendChild(n);tr.appendChild(a);el.appendChild(tr);el.classList.add('mq46');
 // medidas em px de layout (offsetWidth): a tela da carreira é escalada, então getBoundingClientRect não serve
 const w=tr.offsetWidth;if(!(w>avail+1.5)){mq46Clean(el);return}
 const gap=Math.max(26,Math.round(avail*.28)),b=a.cloneNode(true);b.className='mq46i mq46c';b.setAttribute('aria-hidden','true');b.style.paddingLeft=gap+'px';
 b.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));tr.appendChild(b);
 const dist=w+gap,dur=MQ46.pause+dist/MQ46.speed*1000;
 try{el._mq46=tr.animate([{transform:'translateX(0)'},{transform:'translateX(0)',offset:MQ46.pause/dur},{transform:`translateX(${-dist}px)`}],{duration:dur,iterations:Infinity})}catch(e){}
 el._mq46w=el.clientWidth}
function mq46Check(el){if(el.closest('.mq46t')||el.matches(MQ46_SKIP)||el.closest('svg'))return;
 if(el.classList.contains('mq46')){const ok=el.querySelector(':scope>.mq46t>.mq46i')&&Math.abs((el._mq46w||0)-el.clientWidth)<2;if(ok)return;mq46Clean(el)}
 const cw=el.clientWidth;if(cw<16||el.scrollWidth<=cw+1)return;
 const cs=getComputedStyle(el),ov=cs.overflowX;if(ov==='auto'||ov==='scroll')return;if(ov==='visible'&&cs.textOverflow!=='ellipsis')return;
 // quebra de linha normal: só se o texto é uma linha só (palavra comprida cortada, ex.: nome na carta)
 if(!/nowrap|pre/.test(cs.whiteSpace)&&cs.textOverflow!=='ellipsis'){const lh=parseFloat(cs.lineHeight)||parseFloat(cs.fontSize)*1.3;if(el.scrollHeight>lh*1.6||/\s/.test(el.textContent.trim()))return}
 // texto que é refeito o tempo todo (relógio etc.): desiste por um tempo para não ficar remontando
 const now=performance.now(),bd=MQ46.bad.get(el)||{n:0,t:now};if(now-bd.t>6000){bd.n=0;bd.t=now}if(bd.n>5)return;
 const disp=cs.display;
 if(/flex|grid/.test(disp)){if(/grid/.test(disp))return;
  // texto solto dentro de um flex: vira um pedaço que pode rolar sozinho
  for(const n of[...el.childNodes])if(n.nodeType===3&&n.textContent.trim()){const s=document.createElement('span');s.className='mq46w';el.insertBefore(s,n);s.appendChild(n);MQ46.q.add(s)}
  return}
 if(![...el.childNodes].every(mq46Inline))return;
 bd.n++;MQ46.bad.set(el,bd);mq46Apply(el)}
function mq46Scan(){MQ46.tm=0;const full=MQ46.full;MQ46.full=false;let roots=full?[document.body]:[...MQ46.q];MQ46.q.clear();
 if(roots.length>60)roots=[document.body];
 for(const r of roots){if(!r||!r.isConnected||r.nodeType!==1)continue;if(r.closest&&r.closest('.mq46t'))continue;
  try{mq46Check(r);for(const el of r.querySelectorAll('*'))mq46Check(el)}catch(e){console.error(e);break}}
 // pedaços criados agora (texto solto dentro de flex)
 if(MQ46.q.size)mq46Kick(false)}
function mq46Kick(full){if(full)MQ46.full=true;if(MQ46.tm)return;
 const live=typeof M!=='undefined'&&M&&!M.demo&&!document.querySelector('#ui:not(:empty)');MQ46.tm=setTimeout(()=>{try{mq46Scan()}catch(e){console.error(e)}},live?900:180)}
try{new MutationObserver(recs=>{for(const r of recs){let t=r.target;if(t.nodeType!==1)t=t.parentElement;if(!t||t.closest('.mq46t'))continue;
  if(r.type==='childList'&&[...r.addedNodes].every(n=>n.nodeType===1&&(n.classList.contains('mq46t')||n.classList.contains('mq46w'))))continue;
  MQ46.q.add(t.classList&&t.classList.contains('mq46')?t:(t.closest('.mq46')||t))}
 if(MQ46.q.size)mq46Kick(false)}).observe(document.body,{childList:true,subtree:true,characterData:true})}catch(e){console.error(e)}
addEventListener('resize',()=>{for(const el of document.querySelectorAll('.mq46'))mq46Clean(el);mq46Kick(true)});
try{document.fonts&&document.fonts.ready.then(()=>{for(const el of document.querySelectorAll('.mq46'))mq46Clean(el);mq46Kick(true)})}catch(e){}
mq46Kick(true);

/* ================= 4. PULAR APRESENTAÇÃO NÃO ABRE PAUSE NEM CÂMERAS ================= */
// o toque que pula a apresentação (botão "Pular apresentação", toque na cena ou na escalação) terminava no botão
// de pausa/câmera que aparece no mesmo lugar logo em seguida. Agora, por um instante depois do pulo, esses
// botões ignoram o toque.
const SK46={until:0};
function skipGuard46(ms){SK46.until=performance.now()+(ms||700)}
{const _sk=cineSkipIntro;cineSkipIntro=function(...a){skipGuard46();return _sk(...a)}}
document.addEventListener('pointerdown',e=>{try{const t=e.target;if(t&&t.closest&&t.closest('#cnall,#cntap,#pre,.pskb,.pskip,#lu,.lu'))skipGuard46()}catch(x){}},true);
for(const ev of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click'])document.addEventListener(ev,e=>{if(performance.now()>=SK46.until)return;
 const t=e.target;if(t&&t.closest&&t.closest('#pz,#cb,#spd,#ffb,#skip,#hud .hb')){e.stopImmediatePropagation();e.preventDefault()}},{capture:true,passive:false});

/* ================= 5. SEM PROPOSTAS DE CLUBES DE "OUTROS" ================= */
// os clubes de "Outros" (só jogam as copas europeias) não têm liga: ir para um deles travava a carreira.
// Eles não fazem mais propostas de compra, empréstimo nem especiais; o que já estiver na lista sai, e uma
// transferência combinada com um deles (ainda não feita) é desfeita.
function lgOk46(c){const T=TEAMS[c];return!!(T&&T.g&&T.g!=='ot'&&LEAGUES[T.g])}
{const _cb=canBuy45;canBuy45=function(w,c,mp,mult){return lgOk46(c)&&_cb(w,c,mp,mult)}}
{const _cl=canLoan45;canLoan45=function(w,c,mp){return lgOk46(c)&&_cl(w,c,mp)}}
function offClean46(){if(typeof pc==='undefined'||!pc||!pc.lg)return false;let ch=false;
 if(pc.offers&&pc.offers.some(o=>!lgOk46(o.c))){pc.offers=pc.offers.filter(o=>lgOk46(o.c));ch=true}
 if(pc.loanOff&&pc.loanOff.some(o=>!lgOk46(o.c))){pc.loanOff=pc.loanOff.filter(o=>lgOk46(o.c));ch=true}
 if(pc.move&&pc.move.c!=null&&!lgOk46(pc.move.c)){pc.move=null;ch=true}
 return ch}
{const _mo=makeOffers;makeOffers=function(...a){const r=_mo(...a);try{offClean46()}catch(e){}return r}}
{const _ln=lnOffers;lnOffers=function(...a){const r=_ln(...a);try{offClean46()}catch(e){}return r}}
{const _r=renderHub;renderHub=function(...a){try{if(offClean46())persist()}catch(e){console.error(e)}return _r(...a)}}
