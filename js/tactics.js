// SoccerGame — prancheta do técnico: mais formações, posições arrastáveis, troca de jogadores por toque,
// número da camisa e estilo de jogo (10 controles) que mudam o comportamento do time em campo.
Object.assign(FORMS,{
 '4-1-4-1':[GKR,...D4,[.27,.5,.3,2],[.36,.14,.46,2],[.34,.38,.42,2],[.34,.62,.42,2],[.36,.86,.46,2],[.46,.5,.66,3]],
 '4-5-1':[GKR,...D4,[.35,.12,.45,2],[.32,.32,.38,2],[.3,.5,.36,2],[.32,.68,.38,2],[.35,.88,.45,2],[.46,.5,.66,3]],
 '3-4-3':[GKR,[.18,.25,.18,1],[.16,.5,.16,1],[.18,.75,.18,1],[.34,.12,.46,2],[.31,.4,.38,2],[.31,.6,.38,2],[.34,.88,.46,2],[.44,.2,.64,3],[.46,.5,.66,3],[.44,.8,.64,3]],
 '5-3-2':[GKR,[.22,.08,.24,1],[.17,.3,.17,1],[.16,.5,.16,1],[.17,.7,.17,1],[.22,.92,.24,1],[.32,.3,.4,2],[.3,.5,.36,2],[.32,.7,.4,2],[.45,.38,.62,3],[.45,.62,.62,3]],
 '5-4-1':[GKR,[.22,.08,.24,1],[.17,.3,.17,1],[.16,.5,.16,1],[.17,.7,.17,1],[.22,.92,.24,1],[.33,.16,.42,2],[.31,.4,.38,2],[.31,.6,.38,2],[.33,.84,.42,2],[.46,.5,.64,3]],
 '4-1-2-1-2':[GKR,...D4,[.27,.5,.3,2],[.33,.3,.4,2],[.33,.7,.4,2],[.38,.5,.5,2],[.45,.38,.62,3],[.45,.62,.62,3]]});
/* ---------- estilo de jogo ---------- */
const TAC_KEYS=['agg','calm','eff','org','prs','wid','line','tmp','pas','cre'];
const TAC_PRE={def:{agg:50,calm:60,eff:55,org:70,prs:30,wid:40,line:25,tmp:40,pas:55,cre:35},bal:{},att:{line:65,wid:65,cre:70,tmp:65,prs:55,calm:45},hp:{prs:90,eff:80,line:65,agg:65,tmp:65,org:55}};
function tacOf(style){const o={};for(const k of TAC_KEYS)o[k]=50;return Object.assign(o,TAC_PRE[style]||{})}
// aplica no time da partida: v(x) vai de -1 (mínimo) a +1 (máximo)
function applyTac(T,players,tac){if(!tac)return;const v=k=>((tac[k]??50)-50)/50;const ai=T.ai={...T.ai};
 ai.tkP*=1+.35*v('agg');ai.slide*=1+.8*v('agg');
 ai.passRate=clamp(ai.passRate+.06*v('calm')+.04*v('tmp'),.1,.6);ai.react=clamp(ai.react*(1-.25*v('tmp')-.12*v('org')),.08,.8);
 ai.crea=Math.max(.1,ai.crea*(1+.35*v('cre')-.15*v('calm')));ai.shotErr*=1-.08*v('calm');ai.spd*=1+.045*v('eff');
 T.pressAdd=(T.pressAdd||0)+Math.round(1.6*v('prs'));T.shift=(T.shift||0)+.07*v('line');T.wid=1+.22*v('wid');T.cmp=1-.25*v('org');T.pdist=170+70*v('pas');T.tac=tac;
 for(const p of players){p.agf=(p.agf||1)*(1+.35*v('agg'));if(p.sta)p.sta=clamp(p.sta*(1-.1*v('eff')),30,99)}}
{const _nmT=newMatch;newMatch=function(t0,t1,opt={}){const m=_nmT(t0,t1,opt);if(opt.tac0)applyTac(m.teams[0],m.tp[0],opt.tac0);if(opt.tac1)applyTac(m.teams[1],m.tp[1],opt.tac1);return m}}
/* ---------- formação e escalação do técnico ---------- */
function mcTac(){if(!mc.tac)mc.tac=tacOf(mc.style||'bal');return mc.tac}
function mcForm(){const F=FORMS[mc.form];return mc.cust&&mc.cust.f===mc.form&&mc.cust.pts.length===F.length?mc.cust.pts:F}
function mcSlots(w){const club=mc.lg.team,ok=a=>a&&a.length===11&&new Set(a).size===11&&a.every(id=>w.pl[id]&&w.pl[id].c===club&&!isBan(w,w._comp||lgOf(club),id));
 if(!ok(mc.slots))mc.slots=pickXI(w,club,mc.form,{manual:mc.xi});return mc.slots}
{const _xf=xiFor;xiFor=function(k,w,club){if(k==='mc'&&!mc.fired&&club===mc.lg.team){const s=mcSlots(w);if(s&&s.every(id=>id!=null))return s.slice()}return _xf(k,w,club)}}
{const _pmT=playMatch;playMatch=function(a,b,opt,onEnd){if(HB.k==='mc'&&mc&&!mc.fired&&a===mc.lg.team&&opt){opt={...opt,tac0:mcTac()};if(mc.cust&&mc.cust.f===mc.form&&opt.form0===mc.form){FORMS.MC=mc.cust.pts;opt.form0='MC'}}return _pmT(a,b,opt,onEnd)}}
/* ---------- aba Tática ---------- */
let TSEL=null;
TABF.tactic=C=>{const{w,club}=C,F=mcForm(),xi=mcSlots(w),tac=mcTac();
 const dots=F.map((f,i)=>{const id=xi[i],b=id!=null?pbase(w,id):null;const T=TEAMS[club],kit=i?{c1:T.c1,c2:T.c2,s:T.s,logo:T.logo,kit:T.kit}:{c1:'#22c55e',c2:'#111'};return`<div class="pd ph ${TSEL===i?'sel':''} ${i?'':'gk'}" data-slot="${i}" style="left:${(f[1]*100).toFixed(1)}%;top:${(96-f[2]*118).toFixed(1)}%">${id!=null?bustSVG(plook(w,id),kit,30):''}<small>${b?esc(surname(b.n)):''}</small><em>${b?Math.floor(w.pl[id].o):''} ${id!=null?formArrow(formOf(w.pl[id].l)):''}</em></div>`}).join('');
 const xs=new Set(xi),TK=TEAMS[club],bench=clubIds(w,club).filter(id=>!xs.has(id)).sort((a,b)=>w.pl[b].o-w.pl[a].o).map(id=>`<button class="bnc" data-act="tacBench" data-v="${id}">${bustSVG(plook(w,id),{c1:TK.c1,c2:TK.c2,s:TK.s,logo:TK.logo,kit:TK.kit},26)}<span><b>${esc(surname(pbase(w,id).n))}</b><small>${posS(pbase(w,id).pos)} ${Math.floor(w.pl[id].o)} ${formArrow(formOf(w.pl[id].l))}</small><u><i style="width:${Math.round(100-curFat(w,id)*100)}%"></i></u></span></button>`).join('');
 const sl=TAC_KEYS.map(k=>`<label class="tsl"><span>${t('tac_'+k)}<small>${t('tac_'+k+'D')}</small></span><input type="range" min="0" max="100" step="5" value="${tac[k]}" oninput="tacSet('${k}',this.value,this)"><b>${tac[k]}</b></label>`).join('');
 const left=pnl(t('formation'),`<div class="pitch edit" id="tpitch">${dots}</div><div class="bnch">${bench}</div><p class="note tnote">${t(TSEL!=null?'tacSelHint':'tacHint')}</p>`,{cls:'grow',right:mc.cust&&mc.cust.f===mc.form?btn(t('tacReset'),'tacReset',{cls:'ghost sm'}):''});
 const right=pnl(null,`<div class="tacr"><h3 class="ph"><span>${t('formation')}</span></h3><div class="seg fseg">${Object.keys(FORMS).filter(f=>f!=='MC').map(f=>`<button class="${mc.form===f?'sel':''}" data-act="mcForm" data-v="${f}">${f}</button>`).join('')}</div>
  <h3 class="ph"><span>${t('style')}</span></h3><div class="seg g2b">${Object.keys(STYLES).map(s=>`<button class="${mc.style===s?'sel':''}" data-act="mcStyle" data-v="${s}">${t('sty_'+s)}</button>`).join('')}</div>
  <h3 class="ph"><span>${t('tacTune')}</span></h3><div class="tsls">${sl}</div></div>`,{cls:'grow tacp'});
 return{st:'g2',b:left+right}};
function tacSet(k,v,el){mcTac()[k]=+v;if(el&&el.nextElementSibling)el.nextElementSibling.textContent=v;clearTimeout(tacSet.t);tacSet.t=setTimeout(persist,300)}
ACT.mcForm=v=>{mc.form=v;mc.slots=null;mc.cust=null;TSEL=null;persist();renderHub(true)};
ACT.mcStyle=v=>{mc.style=v;mc.tac=tacOf(v);persist();renderHub(true)};
ACT.tacReset=()=>{mc.cust=null;persist();renderHub(true)};
ACT.tacBench=v=>{if(TSEL==null){toast(t('tacPickSlot'));return}const w=mc.lg.w,s=mcSlots(w).slice();s[TSEL]=v==='me'?'me':+v;mc.slots=s;mc.xi=s.slice();TSEL=null;persist();renderHub(true)};
// arrastar (mover a posição) ou tocar (escolher e trocar dois jogadores)
(function(){let D=null;
 document.addEventListener('pointerdown',e=>{const d=e.target.closest('#tpitch .pd');if(!d)return;const P=$('tpitch').getBoundingClientRect();D={el:d,i:+d.dataset.slot,x0:e.clientX,y0:e.clientY,P,moved:false};d.setPointerCapture&&d.setPointerCapture(e.pointerId);e.preventDefault()},{passive:false});
 document.addEventListener('pointermove',e=>{if(!D)return;const dx=e.clientX-D.x0,dy=e.clientY-D.y0;if(!D.moved&&Math.hypot(dx,dy)<8)return;if(D.i===0)return;D.moved=true;
  const lx=clamp((e.clientX-D.P.left)/D.P.width,.04,.96),ty=clamp((e.clientY-D.P.top)/D.P.height,.14,.86);D.el.style.left=(lx*100)+'%';D.el.style.top=(ty*100)+'%';D.lx=lx;D.ty=ty});
 document.addEventListener('pointerup',()=>{if(!D)return;const d=D;D=null;
  if(d.moved&&d.lx!=null){const F=mcForm().map(f=>f.slice()),f=F[d.i],nb=clamp((96-d.ty*100)/118,.1,.7),off=f[2]-f[0];f[1]=+d.lx.toFixed(3);f[2]=+nb.toFixed(3);f[0]=+clamp(nb-off,.08,.6).toFixed(3);
   mc.cust={f:mc.form,pts:F};persist();renderHub(true);return}
  if(TSEL==null){TSEL=d.i;renderHub(true);return}
  if(TSEL===d.i){TSEL=null;renderHub(true);return}
  const s=mcSlots(mc.lg.w).slice();[s[TSEL],s[d.i]]=[s[d.i],s[TSEL]];mc.slots=s;mc.xi=s.slice();TSEL=null;persist();renderHub(true)});})();
/* ---------- número da camisa (técnico) ---------- */
ACT.mcNum=v=>{const w=mc.lg.w,id=v==='me'?'me':+v,club=mc.lg.team,tk={};for(const x of clubIds(w,club))tk[w.pl[x].n]=x;
 const cells=[];for(let n=1;n<=99;n++){const o=tk[n],mine=o===id;cells.push(`<button class="nc ${mine?'sel':o!=null?'tk':''}" data-act="mcNumSet" data-v="${id}:${n}">${n}${o!=null&&!mine?`<small>${esc(surname(pbase(w,o).n))}</small>`:''}</button>`)}
 scr(layout({title:t('shirt')+' · '+esc(pbase(w,id).n),back:'pprofB',body:pnl(null,`<p class="note">${t('numSwap')}</p><div class="ngrid">${cells.join('')}</div>`,{cls:'grow'})}),{cls:'sub'});ACT.pprofB=()=>profileScreen(id)};
ACT.mcNumSet=v=>{const[a,n]=v.split(':'),w=mc.lg.w,id=a==='me'?'me':+a,club=mc.lg.team,num=+n;const other=clubIds(w,club).find(x=>x!==id&&w.pl[x].n===num);
 if(other!=null)w.pl[other].n=w.pl[id].n;w.pl[id].n=num;persist();profileScreen(id)};
{const _ps=profileScreen;profileScreen=function(id,back){_ps(id,back);const w=hctx().w;if(HB.k==='mc'&&w.pl[id]&&w.pl[id].c===mc.lg.team){const x=document.querySelector('.pfx')||(()=>{const d=document.createElement('div');d.className='pfx';document.querySelector('#ui .scr').appendChild(d);return d})();
  x.insertAdjacentHTML('afterbegin',btn(t('shirt')+' #'+w.pl[id].n,'mcNum',{v:id}))}}}
// i18n
[['tacTune','Estilo de jogo','Playing style','Estilo de juego','Style de jeu','Stile di gioco','Spielstil'],
 ['tacHint','Arraste um jogador para mudar a posição dele. Toque em dois para trocar de lugar ou toque em um e depois num reserva.','Drag a player to move his position. Tap two to swap them, or one and then a substitute.','Arrastra un jugador para moverlo. Toca dos para intercambiarlos o uno y luego un suplente.','Faites glisser un joueur pour le déplacer. Touchez-en deux pour les échanger, ou un puis un remplaçant.','Trascina un giocatore per spostarlo. Toccane due per scambiarli, o uno e poi una riserva.','Ziehe einen Spieler, um ihn zu verschieben. Tippe zwei zum Tauschen oder einen und dann einen Ersatzspieler.'],
 ['tacSelHint','Agora toque em outro titular para trocar ou num reserva para colocá-lo no lugar.','Now tap another starter to swap or a substitute to bring him in.','Ahora toca otro titular para cambiar o un suplente para meterlo.','Touchez un autre titulaire pour échanger ou un remplaçant pour le faire entrer.','Ora tocca un altro titolare per scambiare o una riserva per farla entrare.','Tippe jetzt einen anderen Starter zum Tauschen oder einen Ersatzspieler.'],
 ['tacPickSlot','Escolha primeiro um titular no campo','Pick a starter on the pitch first','Elige primero un titular','Choisissez d\'abord un titulaire','Scegli prima un titolare','Wähle zuerst einen Starter'],
 ['tacReset','Posições padrão','Default positions','Posiciones por defecto','Positions par défaut','Posizioni standard','Standardpositionen'],
 ['numSwap','Se o número já for de alguém, os dois trocam.','If the number is taken, the two players swap.','Si el número está ocupado, los dos lo intercambian.','Si le numéro est pris, les deux échangent.','Se il numero è occupato, i due si scambiano.','Ist die Nummer vergeben, tauschen beide.'],
 ['tac_agg','Agressividade','Aggression','Agresividad','Agressivité','Aggressività','Aggressivität'],['tac_aggD','mais desarmes e carrinhos, mais faltas','more tackles, more fouls','más entradas, más faltas','plus de tacles, plus de fautes','più contrasti, più falli','mehr Zweikämpfe, mehr Fouls'],
 ['tac_calm','Calma com a bola','Composure','Calma con el balón','Calme','Calma','Ruhe am Ball'],['tac_calmD','troca mais passes, chuta só com chance clara','more passing, shoots only with clear chances','más pases, tira solo con ocasión clara','plus de passes, tire sur occasion nette','più passaggi, tira solo con occasioni nette','mehr Pässe, schießt nur bei klaren Chancen'],
 ['tac_eff','Esforço','Work rate','Esfuerzo','Effort','Impegno','Einsatz'],['tac_effD','corre mais, cansa mais rápido','runs more, tires faster','corre más, se cansa antes','court plus, se fatigue plus vite','corre di più, si stanca prima','läuft mehr, ermüdet schneller'],
 ['tac_org','Organização','Organisation','Organización','Organisation','Organizzazione','Organisation'],['tac_orgD','linhas compactas e reação rápida','compact lines, quick reactions','líneas compactas, reacción rápida','lignes compactes, réaction rapide','linee compatte, reazione rapida','kompakte Linien, schnelle Reaktion'],
 ['tac_prs','Pressão','Pressing','Presión','Pressing','Pressing','Pressing'],['tac_prsD','quantos jogadores sobem na bola','how many players press the ball','cuántos presionan el balón','combien pressent le ballon','quanti pressano la palla','wie viele den Ball attackieren'],
 ['tac_wid','Amplitude','Width','Amplitud','Largeur','Ampiezza','Breite'],['tac_widD','time aberto ou fechado no meio','wide or narrow','abierto o cerrado','large ou resserré','largo o stretto','breit oder eng'],
 ['tac_line','Linha defensiva','Defensive line','Línea defensiva','Ligne défensive','Linea difensiva','Abwehrlinie'],['tac_lineD','recuada ou adiantada','deep or high','baja o alta','basse ou haute','bassa o alta','tief oder hoch'],
 ['tac_tmp','Ritmo','Tempo','Ritmo','Tempo','Ritmo','Tempo'],['tac_tmpD','joga rápido ou cadenciado','fast or patient','rápido o pausado','rapide ou patient','veloce o ragionato','schnell oder geduldig'],
 ['tac_pas','Tipo de passe','Passing length','Tipo de pase','Longueur des passes','Lunghezza passaggi','Passlänge'],['tac_pasD','curto ou longo','short or long','corto o largo','court ou long','corto o lungo','kurz oder lang'],
 ['tac_cre','Criatividade','Creativity','Creatividad','Créativité','Creatività','Kreativität'],['tac_creD','dribles, tabelas e jogadas arriscadas','dribbles, one-twos and risky plays','regates, paredes y riesgo','dribbles, une-deux et prises de risque','dribbling, triangoli e rischi','Dribblings, Doppelpässe, Risiko']].forEach(a=>K(...a));
