// SoccerGame — contratos e tempo de clube em toda a simulação, números de camisa (ídolos e 7/9/10/11),
// estilo de transferências da IA, cena de entrada das competições, aparência fiel no "fique de olho",
// treino simulado com o resultado já conquistado e desarmes por trás virando falta.

/* ================= CONTRATOS E TEMPO DE CLUBE ================= */
const hid=id=>((typeof id==='number'?id:7)*2654435761>>>0);
function ctEnsure(w,season){if(w._cte===season)return;w._cte=season;for(const id in w.pl){if(id==='me')continue;const d=w.pl[id];if(d.ct!=null)continue;const h=hid(+id);
 d.ct=season+(h%5);d.jn=season-Math.min(Math.max(0,(d.a||24)-18),(h>>>4)%9)}}
const yrsAt=(w,id,season)=>{const d=w.pl[id];return d&&d.jn!=null?Math.max(0,season-d.jn):0};
// ídolo: muitos anos no clube e importante no grupo
function isIdol(w,id,season){const d=w.pl[id];return!!d&&yrsAt(w,id,season)>=4&&d.o>=74}
function ctFac(w,id,season){const d=w.pl[id];if(!d||d.ct==null)return 1;const left=d.ct-season;return clamp(.45+.22*left,.5,1.25)}
function curSeason(){try{const C=hctx();return C&&C.L?C.L.season:2026}catch(e){return 2026}}
{const _nl=newLeague;newLeague=function(...a){const L=_nl(...a);try{if(L&&L.w)ctEnsure(L.w,L.season)}catch(e){}return L}}
{const _en=ensureLeagues;ensureLeagues=function(L){const r=_en(L);try{if(L&&L.w)ctEnsure(L.w,L.season)}catch(e){}return r}}
// número preferido de quem chega: 9 centroavante, 10 meia, 11 ponta-esquerda, 7 ponta-direita
const STAR_PREF={ST:9,CF:9,AM:10,CM:10,LW:11,RW:7};
function starNumFor(w,id,club,season){const d=w.pl[id],pos=pbase(w,id).pos,pref=STAR_PREF[pos];if(!pref||d.n===pref)return false;const tk=takenNums(w,club,id),h=tk[pref];
 if(h==null){if(capScore(w,id)>=clubIds(w,club).map(x=>capScore(w,x)).sort((a,b)=>b-a)[4]){d.n=pref;return true}return false}
 if(capScore(w,id)>capScore(w,h)+2&&!isIdol(w,h,season)){w.pl[h].n=freeNum(w,club,null,pbase(w,h).pos);d.n=pref;return true}return false}
// transferências da IA: contrato novo, tempo de clube zerado e número de camisa
{const _ex=execDeal;execDeal=function(L,d,x){const w=L.w,p=w.pl[d.id];const r=_ex(L,d,x);try{if(p&&p.c===d.to&&!d.void){if(!d.loan){p.jn=L.season;p.ct=L.season+2+((rnd()*3)|0)}if(d.id!=='me')starNumFor(w,d.id,d.to,L.season)}}catch(e){}return r}}
// preço leva em conta quanto falta de contrato
{const _ap=askPrice;askPrice=function(w,id,season){const r=_ap(w,id,season);try{const f=ctFac(w,id,season);if(typeof r==='number')return Math.round(r*f/1e5)*1e5;if(r&&typeof r.fee==='number')return{...r,fee:Math.round(r.fee*f/1e5)*1e5}}catch(e){}return r}}
// fim da temporada: renova quem é importante, quem não renova sai de graça para outro clube
function ctSeasonEnd(L){const w=L.w,s=L.season;ctEnsure(w,s);const moves=[];
 for(const c of ALLC){const ids=clubIds(w,c).filter(id=>id!=='me'&&!w.pl[id].ln),rank=ids.slice().sort((a,b)=>capScore(w,b)-capScore(w,a));
  for(const id of ids){const d=w.pl[id];if(d.ct==null||d.ct>s)continue;let p=rank.indexOf(id)<14?.85:.4;if(d.a>=33)p*=.6;if(ids.length<=22)p=Math.max(p,.8);
   if(rnd()<p){d.ct=s+1+(d.a>=32?0:1+((rnd()*3)|0));continue}moves.push(id)}}
 for(const id of moves.slice(0,160)){const d=w.pl[id],from=d.c,lg=lgOf(from);if(from==null||from<0||!TEAMS[from])continue;if(clubIds(w,from).length<=21){d.ct=s+1+((rnd()*2)|0);continue}/* elenco curto: o clube segura o jogador */const cand=CLUBS.filter(c=>c!==from&&clubIds(w,c).length<30&&Math.abs(clubStr(w,c)-d.o)<=7);
  if(!cand.length){d.ct=s+1;continue}const same=cand.filter(c=>lgOf(c)===lg),arr=same.length&&rnd()<.6?same:cand,to=arr[(rnd()*arr.length)|0];
  d.c=to;d.jn=s+1;d.ct=s+2+((rnd()*2)|0);d.n=freeNum(w,to,d.n,pbase(w,id).pos);delete d.tr;
  if(w.mk){w.mk.log.unshift({d:`${s+1}-07-01`,id,from,to,fee:0,free:true});if(w.mk.log.length>120)w.mk.log.length=120}
  if(from===L.team||to===L.team)addNews(L,'nFreeMove',pname(w,id),TEAMS[from].s,TEAMS[to].s)}
 // contrato do jogador da carreira
 if(typeof pc!=='undefined'&&pc&&pc.lg===L&&pc.ct&&pc.ct.until<=s&&!pc.move&&!pc.loan){pc.ct.until=s+2+((rnd()*2)|0);addNews(L,'nMeRenew',esc(pc.name),pc.ct.until+1)}}
{const _cf=clFinish;clFinish=function(L){const done=L&&L.cl&&L.cl.fin;_cf(L);if(done||!L||L.mode!=='liga')return;try{ctSeasonEnd(L)}catch(e){console.error(e)}}}
// contrato do jogador: começa ao assinar
{const _cs=ACT.ctSign;ACT.ctSign=()=>{const of=CT&&CT.of;_cs();try{if(of&&!of.loan&&pc&&pc.lg){pc.ct={c:of.club,until:pc.lg.season+of.yrs-1,sal:of.sal};const w=pc.lg.w;w.pl.me.jn=pc.lg.season}}catch(e){}}}
{const _s=ACT.pcStart;ACT.pcStart=(...a)=>{const of=CT&&CT.of;const r=_s(...a);try{if(pc&&pc.lg&&!pc.ct){const s=pc.lg.season;pc.ct={c:pc.lg.w.pl.me.c,until:s+((of&&of.yrs)||4)-1,sal:(of&&of.sal)||0};pc.lg.w.pl.me.jn=s}}catch(e){}return r}}
{const _m=pcMoveNow;pcMoveNow=function(L){const r=_m(L);try{const w=L.w;w.pl.me.jn=L.season;starNumFor(w,'me',w.pl.me.c,L.season)}catch(e){}return r}}
// camisa do jogador: pode pegar 7/9/10/11 de quem é menos importante, nunca de um ídolo
{const _np=ACT.numPick;ACT.numPick=()=>{_np();try{const w=pc.lg.w,d=w.pl.me,s=pc.lg.season,tk=takenNums(w,d.c,'me');
 for(const n of[7,9,10,11]){const h=tk[n];if(h==null||!numOk(n).ok)continue;const b=[...document.querySelectorAll('#ui .pi.nb')].find(x=>x.querySelector('b')?.textContent==String(n));if(!b)continue;
  if(isIdol(w,h,s)){b.title=t('numIdol',pname(w,h));b.querySelector('small').textContent='★';continue}
  if(capScore(w,'me')>capScore(w,h)+2){b.disabled=false;b.className='pi nb ok star';b.dataset.act='numSwap';b.dataset.v=n;b.title=t('numSwapT',pname(w,h))}}}catch(e){}}}
ACT.numSwap=v=>{const n=+v,w=pc.lg.w,d=w.pl.me,h=takenNums(w,d.c,'me')[n];if(h!=null)w.pl[h].n=freeNum(w,d.c,null,pbase(w,h).pos);d.n=n;addNews(pc.lg,'nNumSwap',esc(pc.name),n);persist();toast(t('numNew',n));ACT.numPick()};
{const _ns=ACT.mcNumSet;ACT.mcNumSet=v=>{try{const[a,n]=v.split(':'),w=mc.lg.w,id=a==='me'?'me':+a,club=mc.lg.team,other=clubIds(w,club).find(x=>x!==id&&w.pl[x].n===+n);
 if(other!=null&&isIdol(w,other,mc.lg.season)&&capScore(w,other)>=capScore(w,id)){toast(t('numIdol',pname(w,other)));return}}catch(e){}return _ns(v)}}
// perfil: tempo de clube e contrato
{const _pp=profileScreen;profileScreen=function(...a){const r=_pp(...a);try{const C=hctx(),w=C&&C.w,id=a[0];const ID=id==='me'||typeof id==='number'?id:null;if(w&&ID!=null&&w.pl[ID]){const d=w.pl[ID],s=C.L.season;
 const until=ID==='me'&&pc&&pc.ct?pc.ct.until:d.ct;const el=document.querySelector('#ui .stage .pnl');if(el)el.insertAdjacentHTML('beforeend',`<div class="ctinfo"><span>${t('atClub',yrsAt(w,ID,s)+1)}</span><span>${t('ctUntil',until!=null?until+1:'–')}</span>${isIdol(w,ID,s)?`<span class="idol">★ ${t('idol')}</span>`:''}</div>`)}}catch(e){}return r}}

/* ================= ESTILO DE TRANSFERÊNCIAS DA IA ================= */
const MKM=['few','mid','many'];
{const _d=diffSpins;diffSpins=function(){const r=_d();try{const nm=RER&&RER.name;if(!['pcClubScreen','mcNew','pcRealScreen'].includes(nm)&&HB.tab!=='opts')return r;S.mkm=S.mkm||'few';
 return r.replace(/<\/div>$/,`${spin(t('mkMode'),t('mk_'+S.mkm),'mkmS')}</div><p class="note mkn">${t('mkD_'+S.mkm)}</p>`)}catch(e){return r}}}
ACT.mkmS=v=>{const i=MKM.indexOf(S.mkm||'few');S.mkm=MKM[(i+(+v||1)+3)%3];persist();rerender()};
let MK_CAP=34;
{const _mw=marketWeek;marketWeek=function(L,x){const m=S.mkm||'few';MK_CAP=m==='many'?42:m==='mid'?37:34;_mw(L,x);const W=winAt(L.season,x);if(!W||m==='few')return;
 const nx=winNext(L.season,x),base=1.6*(W.k==='summer'?1.7:.8);let n=pois(base*(m==='many'?1.7:.7));while(n-->0)tryDeal(L,x,W,nx);
 if(m==='many')mkLoans(L,x,W)}}
// "muitas": clubes com elenco cheio emprestam bastante para clubes menores
function mkLoans(L,x,W){const w=L.w;for(const c of ALLC){const ids=clubIds(w,c);if(ids.length<31||rnd()>.35)continue;const xi=new Set(pickXI(w,c,clubForm(c)));
 const out=ids.filter(id=>id!=='me'&&!xi.has(id)&&!w.pl[id].ln&&w.pl[id].a<=24).sort((a,b)=>w.pl[a].o-w.pl[b].o).slice(0,1+((rnd()*2)|0));
 for(const id of out){const to=CLUBS.filter(k=>k!==c&&clubIds(w,k).length<28&&clubStr(w,k)<clubStr(w,c)).sort(()=>rnd()-.5)[0];if(to==null)continue;
  execDeal(L,{id,from:c,to,fee:typeof loanFee==='function'?loanFee(w,id):1e5,loan:true,ag:x,eff:x,done:false},x)}}}

/* ================= CENA DE ENTRADA DA COMPETIÇÃO ================= */
function compIntroData(a,b){try{const C=hctx();if(!C||!C.L||C.L.mode!=='liga'||a==null||b==null)return null;const L=C.L,w=C.w;
 if(CUR_COMP){const X=L.cl,lp=X.lr&&X.lr.length&&X.lr.length<CL_MD.length&&!CL_ONE;return{name:CL_NAME,logo:CL_LOGO,key:CUR_COMP.replace(/^cup_.*/,'cup'),rows:lp?clTable(X):null,top:clTop(w,X.teams,'g',3),a,b}}
 const lg=L.lg||'pl',LG=LEAGUES[lg];if(!LG.ids.includes(a)||!LG.ids.includes(b))return null;return{name:LG.n,logo:LG.logo,key:'lg',rows:table(L),top:topOf(L,'g',3,lg),a,b,lgc:LG_TH[lg]}}catch(e){return null}}
{const _is=introShow;introShow=function(){const I=M.intro;if(I&&!I.cseen){I.cseen=true;M.cmpI=CI_PEND;CI_PEND=null}if(!I||I.cdone||!M.cmpI)return _is();const D=M.cmpI,el=$('pre'),w=hctx().w;document.body.classList.add('intro');el.hidden=false;el.className='ci';
 const rows=D.rows;let tb='';if(rows&&rows.length){const ia=rows.findIndex(r=>r.i===D.a),ib=rows.findIndex(r=>r.i===D.b);const keep=new Set([0,1,2,ia,ib,ia-1,ia+1,ib-1,ib+1].filter(k=>k>=0&&k<rows.length));
  tb=`<div class="citb">${[...keep].sort((x,y)=>x-y).slice(0,7).map(k=>{const r=rows[k];return`<div class="cir ${r.i===D.a||r.i===D.b?'on':''}"><i>${k+1}</i>${chip(TEAMS[r.i])}<span>${TEAMS[r.i].s}</span><b>${r.p}</b></div>`}).join('')}</div>`}
 const top=(D.top||[]).filter(r=>r.v>0).map((r,k)=>{const c=w.pl[r.id]?w.pl[r.id].c:null,T=c!=null?TEAMS[c]:null;return`<div class="cis" style="--i:${k}">${bustSVG(plook(w,r.id),T?{c1:T.c1,c2:T.c2,s:T.s,logo:T.logo,kit:T.kit}:null,40)}<div><b>${esc(surname(pname(w,r.id)))}</b><small>${T?chip(T):''}${r.v} ${t('rkv_g').toLowerCase()}</small></div></div>`}).join('');
 el.innerHTML=`<div class="ciw th-${D.key}" style="${D.lgc?`--lgc:${D.lgc}`:''}"><div class="cih"><img src="logos/${D.logo}.png" alt=""><div><small>${esc(I.pre.lab||'')}</small><b>${esc(D.name)}</b></div></div>
  <div class="civs"><div class="cit">${chip(TEAMS[D.a])}<b>${tn(D.a)}</b></div><em>VS</em><div class="cit">${chip(TEAMS[D.b])}<b>${tn(D.b)}</b></div></div>
  <div class="cic">${tb?`<div class="cip"><h4>${t('ciTable')}</h4>${tb}</div>`:''}${top?`<div class="cip"><h4>${t('topScorers')}</h4>${top}</div>`:''}</div></div><div class="pskip">${t('tapSkip')}</div>`;
 el.onpointerdown=e=>{e.preventDefault();ciNext()};I.ct=0}}
function ciNext(){const I=M&&M.intro;if(!I||I.cdone)return;I.cdone=true;I.t=0;introShow()}
{const _st=introStep;introStep=function(dt){const I=M.intro;if(I&&M.cmpI&&!I.cdone){I.ct=(I.ct||0)+dt;if(I.ct>5)ciNext();return}return _st(dt)}}
let CI_PEND=null;
{const _pm=playMatch;playMatch=function(a,b,opt,onEnd){try{CI_PEND=compIntroData(a,b)}catch(e){CI_PEND=null}return _pm(a,b,opt,onEnd)}}

/* ================= "FIQUE DE OLHO" E CLOSES COM A APARÊNCIA DO PERFIL ================= */
{const _sp=introSpot;introSpot=function(){_sp();try{const I=M.intro,p=I&&I.sp,el=$('pre');if(!p||!el)return;const T=M.teams[p.team],TT=TEAMS[T.i];
 const look={sk:p.skin,hc:p.hair,hs:p.hs,bd:p.bd,ey:p.ey,sl:p.sl,so:p.so,tu:p.tu,bc:p.bc},kit=p.role===0?{c1:T.kit.gk||'#22c55e',c2:'#111'}:{c1:T.kit.c1,c2:T.kit.c2,s:TT.s,logo:TT.logo,kit:TT.kit};
 const c=el.querySelector('.spc');if(c)c.insertAdjacentHTML('afterbegin',`<div class="spbust">${bustSVG(look,kit,92)}</div>`)}catch(e){}}}

/* ================= TREINO SIMULADO (depois do primeiro no clube) ================= */
{const _tf=trFinish;trFinish=function(){const s=TR?TR.res.reduce((a,r)=>a+r.filter(Boolean).length,0):null,club=pc&&pc.lg?pc.lg.w.pl.me.c:null;const r=_tf();
 if(s!=null&&club!=null){pc.trLast=pc.trLast||{};pc.trLast[club]=s}return r}}
ACT.trSim=()=>{const C=hctx(),a=trAvail(C);if(!a||a.done)return;const club=C.w.pl.me.c,s=pc.trLast&&pc.trLast[club];if(s==null)return;const L=pc.lg,g=TR_GAIN[s],o0=ccStat();
 pc.cc=clamp(pc.cc+g,0,100);pc.tr={k:a.k,s,g,sim:true};try{evoGain('t',s/9);evoSync()}catch(e){}const o1=ccStat();if(o1!==o0)addNews(L,o1==='xi'?'nCcXi':o1==='sub'?'nCcUp':'nCcOut',esc(pc.name));
 persist();toast(t('trSimDone',s,(g>=0?'+':'')+g));renderHub(true)};
{const _nm=nextMatchPanel;nextMatchPanel=function(C){let h=_nm(C);if(C.k!=='pc'||!pc)return h;const a=trAvail(C),club=C.w.pl.me.c,s=pc.trLast&&pc.trLast[club];
 if(a&&!a.done&&s!=null&&hubToday(C.L)>=a.d&&!h.includes('trSim')){const b=btn(t('trSimB'),'trSim',{cls:'big',ico:'sim',sub:t('trSimS',s)});h=h.replace(/(<button[^>]*data-act="trGo"[\s\S]*?<\/button>)/,`$1${b}`)}return h}}

/* ================= DESARME POR TRÁS: falta (e cartão) ================= */
attemptTackle=function(p,c){const ai=M.teams[p.team].ai;
 let pr=ai.tkP*clamp(1+((p.tkv||p.o)-(c.drv||c.o))/40+(p.role===1||p.pos==='DM'?.12:0),.5,1.6);
 const bh=isBehind(p,c);if(c.sprint&&c.vx*(c.x-p.x)+c.vy*(c.y-p.y)>0)pr*=.75;if(c.feint>0)pr*=.4;if(bh)pr*=.3;// por trás quase nunca pega a bola limpa
 p.tkCd=ai.tkCd*(.8+rnd()*.5);
 const ex=M.ball.x-p.x,ey=M.ball.y-p.y,n=hyp(ex,ey)||1;p.vx+=ex/n*55;p.vy+=ey/n*55;
 if(rnd()<pr){if(bh&&M.state==='play'&&rnd()<.55)foul(p,c,{slide:false,bh,hard:true});else winBall(p,c)}
 else{if(M.state==='play'&&rnd()<(bh?.55:.12)*(p.agf||1))foul(p,c,{slide:false,bh,hard:bh});else p.stun=.28}};
// o desarme do jogador controlado também: por trás vira falta
steal=function(dt){const b=M.ball,o=b.owner;if(M.state==='restart'||o.rt)return;if(o.role===0&&o.hold>0)return;if(o.protect>0)return;
 const q=!M.demo&&M.ctrl&&M.ctrl.team!==o.team?M.ctrl:null;if(!q||q.stun>0||q.slide>0)return;if(hyp(q.x-b.x,q.y-b.y)>13)return;
 const bh=isBehind(q,o);let rate=1.6*clamp(1+((q.tkv||q.o)-(o.drv||o.o))/40,.6,1.5);if(o.feint>0)rate*=.4;if(bh)rate*=.35;
 if(rnd()<rate*dt){if(bh&&M.state==='play'&&rnd()<.6){foul(q,o,{slide:false,bh:true,hard:true});return}winBall(q,o)}};
{const _f=foul;foul=function(f,v,inf){if(inf&&inf.hard&&rnd()<.4)inf={...inf,slide:true};return _f(f,v,inf)}}

K('mkMode','Transferências da IA','AI transfers','Fichajes de la IA','Transferts de l’IA','Mercato dell’IA','KI-Transfers');
K('mk_few','Poucas','Few','Pocos','Peu','Pochi','Wenige');K('mk_mid','Médias','Medium','Medios','Moyens','Medi','Mittel');K('mk_many','Muitas','Many','Muchos','Beaucoup','Molti','Viele');
K('mkD_few','Realista: poucos negócios, só reforços pontuais.','Realistic: few deals, only key signings.','Realista: pocos fichajes.','Réaliste : peu de transferts.','Realistico: pochi affari.','Realistisch: wenige Transfers.');
K('mkD_mid','Clubes buscam mais opções para ter reservas.','Clubs sign extra options for depth.','Los clubes buscan más fondo de armario.','Les clubs cherchent de la profondeur.','I club cercano più alternative.','Vereine holen mehr Ersatz.');
K('mkD_many','Clubes contratam 3 a 4 por posição e emprestam bastante.','Clubs sign 3–4 per position and loan out a lot.','Fichan 3–4 por posición y ceden mucho.','3–4 par poste et beaucoup de prêts.','3–4 per ruolo e tanti prestiti.','3–4 pro Position und viele Leihen.');
K('nFreeMove','{0} sai de graça do {1} e assina com o {2}','{0} leaves {1} on a free and joins {2}','{0} sale libre del {1} y firma con el {2}','{0} quitte {1} libre et signe à {2}','{0} lascia il {1} a parametro zero per il {2}','{0} wechselt ablösefrei von {1} zu {2}');
K('nMeRenew','{0} renova contrato até {1}','{0} renews until {1}','{0} renueva hasta {1}','{0} prolonge jusqu’en {1}','{0} rinnova fino al {1}','{0} verlängert bis {1}');
K('nNumSwap','{0} passa a vestir a camisa {1}','{0} takes the number {1}','{0} lleva ahora el {1}','{0} prend le numéro {1}','{0} prende la maglia {1}','{0} trägt jetzt die {1}');
K('numIdol','Camisa de ídolo: {0}','Club legend’s shirt: {0}','Dorsal de ídolo: {0}','Maillot d’une légende : {0}','Maglia di un idolo: {0}','Trikot einer Legende: {0}');
K('numSwapT','Você é mais importante que {0}: pode pegar','You are more important than {0}: you can take it','Eres más importante que {0}','Tu es plus important que {0}','Sei più importante di {0}','Du bist wichtiger als {0}');
K('numNew','Nova camisa: {0}','New shirt: {0}','Nuevo dorsal: {0}','Nouveau numéro : {0}','Nuova maglia: {0}','Neue Nummer: {0}');
K('atClub','{0}ª temporada no clube','Season {0} at the club','{0}ª temporada en el club','{0}e saison au club','{0}ª stagione nel club','{0}. Saison im Verein');
K('ctUntil','Contrato até {0}','Contract until {0}','Contrato hasta {0}','Contrat jusqu’en {0}','Contratto fino al {0}','Vertrag bis {0}');K('idol','Ídolo do clube','Club legend','Ídolo del club','Légende du club','Idolo del club','Vereinslegende');
K('topScorers','Artilheiros','Top scorers','Goleadores','Buteurs','Marcatori','Torschützen');
K('trSimB','Simular treino','Simulate training','Simular entreno','Simuler l’entraînement','Simula allenamento','Training simulieren');
K('trSimS','Repete o último resultado: {0}/9','Repeats your last result: {0}/9','Repite el último resultado: {0}/9','Reprend ton dernier résultat : {0}/9','Ripete l’ultimo risultato: {0}/9','Letztes Ergebnis: {0}/9');
K('trSimDone','Treino simulado: {0}/9 · confiança {1}','Training simulated: {0}/9 · trust {1}','Entreno simulado: {0}/9 · confianza {1}','Entraînement simulé : {0}/9 · confiance {1}','Allenamento simulato: {0}/9 · fiducia {1}','Training simuliert: {0}/9 · Vertrauen {1}');
K('ciTable','Classificação','Standings','Clasificación','Classement','Classifica','Tabelle');
