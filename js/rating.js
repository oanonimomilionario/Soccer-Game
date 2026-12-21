// SoccerGame — nota da partida em tempo real (carreira de jogador), no estilo FIFA
// cada lance do seu jogador soma ou tira pontos; a nota começa em 6.0 e vai de 3.0 a 10.0
const RT_EV={
 goal:[1.0,'rGoal'],ast:[.6,'rAst'],kp:[.15,'rKeyPass'],pass:[.055,'rPass'],bad:[-.09,'rBadPass'],
 tk:[.2,'rTackle'],int:[.14,'rInt'],rec:[.07,'rRec'],lost:[-.14,'rLost'],sot:[.12,'rSot'],off:[-.06,'rWide'],blk:[-.03,'rBlocked'],
 conc:[-.25,'rConceded'],pos:[-.06,'rOutPos'],posok:[.03,'rGoodPos'],press:[.04,'rPress'],idle:[-.08,'rIdle'],
 win:[.25,'rWin'],loss:[-.25,'rLoss'],cs:[.4,'rCS']};
let _rtq=false; // true enquanto o motor entrega a bola numa reposição (não conta como recuperação)
function rtInit(){if(!M||M.demo||!M.pro){if(M)M.rt=null;return}M.rt={v:6,log:[],n:{},pt:0,idle:0,off:0,good:0,pok:0,from:Math.floor(curMin())}}
function rtAdd(k,mul){const R=M&&M.rt;if(!R||M.demo)return;const e=RT_EV[k];if(!e)return;let d=e[0]*(mul==null?1:mul);
 const n=R.n[k]||0;if(k==='pass')d*=Math.max(.3,1-n/35);else if(k==='posok'||k==='press')d*=Math.max(.25,1-n/8);
 R.n[k]=n+1;const v0=R.v;R.v=clamp(R.v+d,3,10);d=R.v-v0;if(Math.abs(d)<.005)return;
 R.log.push({k,d,m:Math.min(Math.floor(curMin())+1,M.period<=2?90:120)});if(k==='goal'||k==='ast'||k==='kp'||k==='tk')R.idle=0;
 if(typeof rtHud==='function')rtHud(k,d)}
// avaliação contínua: posicionamento, pressão e participação (em segundos de jogo simulado)
function rtTick(dt){const R=M.rt,p=M.pro;if(!R||!p||M.state!=='play')return;R.pt+=dt;R.idle+=dt;
 const b=M.ball;if(b.owner===p)R.idle=0;
 if(R.pt>=5){R.pt=0;if(b.owner!==p&&p.stun<=0&&p.slide<=0){const own=b.owner,att=!!own&&own.team===p.team,[hx,hy]=homeXY(p,att),d=hyp(p.x-hx,p.y-hy);
   if(own&&own.team!==p.team&&hyp(p.x-own.x,p.y-own.y)<48){R.off=0;if(++R.pok>=2){R.pok=0;rtAdd('press')}}
   else if(d>(p.role===3?320:240)){R.good=0;if(++R.off>=2){R.off=0;rtAdd('pos')}}
   else{R.off=0;if(d<100&&++R.good>=4){R.good=0;rtAdd('posok')}}}}
 if(R.idle>M.half/45*15){R.idle=0;if(p.role>=2)rtAdd('idle')}}
// apito final: resultado e jogo sem sofrer gols entram na nota
function rtFinal(){const R=M.rt,p=M.pro;if(!R||!p)return null;const gf=M.score[p.team],ga=M.score[p.team^1];
 if(gf>ga)rtAdd('win');else if(gf<ga)rtAdd('loss');
 if(ga===0&&p.role<=2)rtAdd('cs',p.role===1?1:.4);
 return{v:Math.round(R.v*10)/10,log:R.log.slice(),from:R.from}}
const rtColor=v=>v>=8?'#2ec4b6':v>=7?'#3ecf6e':v>=6?'#f2b33a':'#e04848';
// posse de bola: passe certo/errado, passe decisivo, interceptação, recuperação, chute bloqueado
function rtTake(p){const pr=M.pro,b=M.ball;if(!pr)return;
 if(b.kicker===pr&&p!==pr&&b.kind==='pass'){if(p.team===pr.team){const fw=(p.x-(b.kx==null?p.x:b.kx))*M.teams[p.team].dir;rtAdd(fw>170||inOppBox(p.x,p.y,p.team)?'kp':'pass')}else rtAdd('bad');return}
 if(b.kicker===pr&&p!==pr&&b.kind==='shot'){if(p.team!==pr.team&&p.role!==0)rtAdd('blk');return}
 if(p===pr&&!b.owner&&b.last!==pr.team)rtAdd(b.kind==='pass'?'int':'rec')}

/* ---------- HUD: nota ao vivo com os comentários ao lado ---------- */
const RTH={lines:[]};
function rtHudVal(v,d){const b=$('rtv');if(!b)return;b.textContent=v.toFixed(1);b.style.background=rtColor(v);if(d){b.classList.remove('pu','pd');void b.offsetWidth;b.classList.add(d>0?'pu':'pd')}}
function rtHudReset(){for(const L of RTH.lines)L.el.remove();RTH.lines=[];const f=$('rtf');if(f)f.innerHTML=''}
const rtNum=d=>String(Math.round(Math.abs(d)*100)/100);
function rtHud(k,d){const f=$('rtf');if(!f)return;rtHudVal(M.rt.v,d);const now=performance.now();let L=RTH.lines.find(x=>x.k===k&&now-x.t0<4000);
 if(L){L.d+=d;L.c++;L.t=now}else{const el=document.createElement('i');f.prepend(el);L={k,d,c:1,t:now,t0:now,el};RTH.lines.unshift(L);while(RTH.lines.length>3)RTH.lines.pop().el.remove()}
 L.el.className=L.d>=0?'up':'dn';L.el.style.opacity='';L.el.textContent=`${L.d>=0?'▲ +':'▼ −'}${rtNum(L.d)}  ${t(RT_EV[k][1])}${L.c>1?' ×'+L.c:''}`}
function rtHudTick(){const now=performance.now();for(let i=RTH.lines.length-1;i>=0;i--){const L=RTH.lines[i],a=now-L.t;if(a>4400){L.el.remove();RTH.lines.splice(i,1)}else L.el.style.opacity=a>3600?String(1-(a-3600)/800):''}}
// lista dos lances (pausa e pós-jogo)
function rtLogHtml(log,n){const rows=log.slice(-n).reverse();if(!rows.length)return`<p class="note">${t('rNone')}</p>`;
 return`<div class="rlog">${rows.map(e=>`<div class="${e.d>=0?'up':'dn'}"><span>${e.m}'</span><b>${e.d>=0?'+':'−'}${rtNum(e.d)}</b><span>${t(RT_EV[e.k][1])}</span></div>`).join('')}</div>`}
// resumo do jogo: o que mais rendeu e o que mais custou
function rtSummary(log){const agg={};for(const e of log){const a=agg[e.k]||(agg[e.k]={k:e.k,d:0,c:0});a.d+=e.d;a.c++}
 const arr=Object.values(agg),pos=arr.filter(a=>a.d>0).sort((a,b)=>b.d-a.d).slice(0,3),neg=arr.filter(a=>a.d<0).sort((a,b)=>a.d-b.d).slice(0,2);
 const f=a=>`<span class="${a.d>=0?'up':'dn'}">${t(RT_EV[a.k][1])}${a.c>1?' ×'+a.c:''} ${a.d>=0?'+':'−'}${rtNum(a.d)}</span>`;
 return pos.length||neg.length?`<div class="rsum">${pos.map(f).join('')}${neg.map(f).join('')}</div>`:''}
