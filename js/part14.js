// SoccerGame — parte 14: um botão só para o próximo compromisso (treino ou jogo), treino simulado,
// voltar sempre funciona (inclusive o botão "voltar" do Android) e a tela nunca fica deslocada.

/* ================= 1. PRÓXIMO COMPROMISSO NUM BOTÃO SÓ ================= */
const NX_ORD={train:0,draw:1,nat:2,cl:3,match:4};
function nxEvents(C){const L=C.L,td=hubToday(L);let ev=[];try{ev=hubEvents(C)}catch(e){console.error(e)}
 return ev.filter(e=>e.d>=td&&NX_ORD[e.k]!=null).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:NX_ORD[a.k]-NX_ORD[b.k])}
function nxNext(C){if(!C||!C.L||C.L.done||(C.k!=='pc'&&C.k!=='mc')||(C.k==='mc'&&mc.fired))return null;
 // treino só conta enquanto der para fazer (passou do dia, perdeu)
 try{if(C.k==='pc')trState(C)}catch(e){}return nxEvents(C)[0]||null}
function nxOpp(C,e){try{const L=C.L,club=C.club;
 if(e.k==='match'||e.k==='train'){const fx=fixtureOf(L,club);return fx?(fx[0]===club?fx[1]:fx[0]):null}
 if(e.k==='cl'){const cm=myClEv(L);return cm?(cm.m.a===club?cm.m.b:cm.m.a):null}
 if(e.k==='nat'){const ev=myNatEv(L),mi=natIdx(pbase(C.w,'me').nat);return ev?(ev.a===mi?ev.b:ev.a):null}}catch(x){}return null}
function nxOut(C,e){return C.k==='pc'&&(e.k==='match'||e.k==='cl')&&ccStat()==='out'}
function nxHTML(C,e){const td=hubToday(C.L),today=e.d===td,days=Math.round((new Date(e.d)-new Date(td))/864e5),when=fmtD(e.d,{weekday:'short',day:'numeric',month:'short'});
 const opp=nxOpp(C,e),vs=opp!=null&&TEAMS[opp]?` · ${t('vsS')} ${TEAMS[opp].s}`:'',game=e.k==='match'||e.k==='cl'||e.k==='nat',out=nxOut(C,e);
 const inN=today?t('matchTodayS'):days===1?t('inDay1'):t('inDaysS',days);
 let main,ic,sub,simB='';
 if(e.k==='train'){ic=today?'train':'cal';main=today?t('nxTrainGo'):t('advance');sub=today?t('nxTrainSub'):`${t('nxToTrain')} · ${when} · ${inN}`;simB=btn(t('nxSimTr'),'nxGo',{v:'sim',cls:'big simb nxs',ico:'sim'})}
 else if(e.k==='draw'){ic=today?'play':'cal';main=today?t('nxDrawGo'):t('advance');sub=today?t('ev_draw'):`${t('nxToDraw')} · ${when} · ${inN}`}
 else{ic='play';const sb=C.k==='pc'&&ccStat()==='sub'?t('ccSubSub'):`${t('d'+S.diff)} · ${S.dur} min`;
  if(!today)ic='cal';const mcP=C.k==='mc'&&e.k==='match';main=today?(out?t('watchOut'):mcP?t('mcPlay'):t('play')):t('advance');sub=today?(out?t('watchOutSub'):mcP?t('mcPlaySub'):sb):`${t('nxToMatch')} · ${when}${vs}`;simB=btn(t('simulate'),'nxGo',{v:'sim',cls:'big simb nxs',ico:'sim'})}
 const what=`<div class="nxw"><span class="nxk nx-${e.k}">${ico(e.k==='train'?'train':game?'play':'cal')}${t('nxNext')}: <b>${t(e.k==='train'?'ev_train':e.k==='draw'?'ev_draw':'nxGame')}</b></span><small>${today?t('nxToday'):when}</small></div>`;
 return`<div class="nxa">${what}<div class="row nxr">${btn(main,'nxGo',{cls:'p big nxm',ico:ic,sub,af:true,chev:!today})}${simB}</div></div>`}
function nxInject(b,C,e){const i=b.indexOf('</section>');if(i<0)return b;let a=b.slice(0,i);const rest=b.slice(i);
 if(e.d!==hubToday(C.L))a=a.replace(/<div class="row mcr">[\s\S]*?<\/div>/,'').replace(/<button[^>]*data-act="(mcWatch|mcWatchCl)"[\s\S]*?<\/button>/g,'');
 a=a.replace(/<button[^>]*data-act="(hplay|hsim|clPlay|clSim|clDraw|natPlay|natSim|trOpen|trSim|trSimBest|advGo|trGo|watchOut|watchOutCl|hadv)"[\s\S]*?<\/button>/g,'')
  .replace(/<p class="note trnote[^"]*"[^>]*>[\s\S]*?<\/p>/g,'').replace(/<div class="trdone">[\s\S]*?<\/div>/g,'')
  .replace(/<div class="(row|col)[^"]*">\s*<\/div>/g,'').replace(/<div class="(row|col)[^"]*">\s*<\/div>/g,'');
 return a+nxHTML(C,e)+rest}
{const _h=TABF.home;TABF.home=C=>{const r=_h(C);try{if(r&&r.b){const e=nxNext(C);if(e)r.b=nxInject(r.b,C,e)}}catch(x){console.error(x)}return r}}
function nxRun(C,e,sim){if(nxOut(C,e)&&!sim){(e.k==='cl'?ACT.watchOutCl:ACT.watchOut)();return}
 if(e.k==='train'){sim?ACT.trSim():ACT.trOpen();return}
 if(e.k==='draw'){ACT.clDraw();return}
 if(e.k==='cl'){sim?ACT.clSim():ACT.clPlay();return}
 if(e.k==='nat'){sim?ACT.natSim():ACT.natPlay();return}
 if(e.k==='match'){sim?ACT.hsim():ACT.hplay()}}
ACT.nxGo=v=>{if(ADV)return;const C=hctx(),e=nxNext(C);if(!e)return;const sim=v==='sim',td=hubToday(C.L);
 if(e.d>td){ADV_THEN=st=>{if(!st||st.d!==e.d)return;const C2=hctx(),e2=nxNext(C2);if(!e2||e2.d!==e.d||e2.k!==e.k)return;
   // fora dos relacionados: chega no dia e mostra as opções (assistir ou simular)
   if(nxOut(C2,e2)&&!sim)return;try{nxRun(C2,e2,sim)}catch(x){console.error(x)}};advAnim(e.d);return}
 nxRun(C,e,sim)};

/* ================= 2. TREINO: FAZER OU SIMULAR ================= */
// simulação: média dos últimos treinos feitos; sem nenhum treino feito, pelos atributos do jogador
const TR_ATTR={finish:['fin','shp'],longshot:['lsh','shp'],shortpass:['spa','vis'],through:['vis','spa'],longpass:['lpa','vis'],gkick:['gkc'],cross:['crs','lpa'],
 tackle:['tck','sld'],header:['jmp','str'],intercept:['itc','mrk'],reflex:['grf'],dribble:['dri','agi','ctl'],save:['gdv','ghn']};
function trSimScore(){const H=(pc.trH||[]).filter(x=>!x.sim);let base,src,avg=null;
 if(H.length){const l=H.slice(-3).map(x=>x.s);avg=l.reduce((a,b)=>a+b,0)/l.length;base=avg;src='last'}
 else{const w=pc.lg.w,A=pAttrs(w,'me').a,pos=pbase(w,'me').pos,set=TR_SET[pos]||TR_SET.CM,ks=set.flatMap(id=>TR_ATTR[id]||[]);
  const v=ks.reduce((a,k)=>a+(A[k]||60),0)/Math.max(1,ks.length);avg=v;base=clamp((v-35)/55,0,1)*9;src='attr'}
 const s=clamp(Math.round(base+(Math.random()*2-1)*.9),0,9);return{s,src,avg}}
function trSimRows(set,s){const res=set.map(()=>[false,false,false]);const slots=[];for(let i=0;i<set.length;i++)for(let j=0;j<3;j++)slots.push([i,j]);
 for(let k=slots.length-1;k>0;k--){const r=(Math.random()*(k+1))|0;[slots[k],slots[r]]=[slots[r],slots[k]]}slots.slice(0,s).forEach(([i,j])=>res[i][j]=true);return res}
ACT.trSim=()=>{const C=hctx(),a=trAvail(C);if(!a||a.done)return;if(hubToday(C.L)<a.d){toast(t('trLocked',fmtD(a.d,{weekday:'long',day:'numeric',month:'short'})));return}
 const L=pc.lg,w=L.w,pos=pbase(w,'me').pos,set=TR_SET[pos]||TR_SET.CM,{s,src,avg}=trSimScore(),g=TR_GAIN[s],o0=ccStat();
 pc.cc=clamp(pc.cc+g,0,100);pc.tr={k:a.k,s,g,sim:true};(pc.trH=pc.trH||[]).push({s,sim:true});if(pc.trH.length>30)pc.trH.splice(0,pc.trH.length-30);
 try{evoGain('t',s/9);evoSync()}catch(e){}const o1=ccStat();if(o1!==o0)addNews(L,o1==='xi'?'nCcXi':o1==='sub'?'nCcUp':'nCcOut',esc(pc.name));persist();
 const res=trSimRows(set,s),rows=set.map((id,i)=>`<div class="trit"><b>${res[i].map(x=>x?'✔':'✖').join(' ')}</b><div><span>${t('trc_'+id)}</span></div></div>`).join('');
 const how=src==='last'?t('trSimLast',avg.toFixed(1)):t('trSimAttr',Math.round(avg));
 HB.tab='home';TR=null;
 scr(layout({title:t('trTitle'),back:'hback',body:pnl(t('trSimRes',s),`<div class="trsum"><b class="${g>=0?'up':'dn'}">${g>=0?'+':''}${g}</b><small>${t('trConf')}</small></div><div class="trl">${rows}</div><p class="note">${how}</p>${ccBar()}`,{cls:'grow'}),foot:btn(t('continue'),'trDone',{cls:'p big',chev:true,af:true})}),{cls:'sub'})};
ACT.trSimBest=ACT.trSim;ACT.trDone=()=>{HB.tab='home';ACT.hback()};
// treino feito de verdade entra no histórico e o "Continuar" volta para a central
{const _tf=trFinish;trFinish=function(...a){const s=TR?TR.res.reduce((x,r)=>x+r.filter(Boolean).length,0):null;const r=_tf(...a);
 try{if(s!=null){(pc.trH=pc.trH||[]).push({s});if(pc.trH.length>30)pc.trH.splice(0,pc.trH.length-30);persist()}HB.tab='home'}catch(e){}return r}}
// tela de abertura do treino: Fazer ou Simular
function trSimSub(){const H=(pc&&pc.trH||[]).filter(x=>!x.sim);if(H.length){const l=H.slice(-3).map(x=>x.s);return t('trSimSubL',(l.reduce((a,b)=>a+b,0)/l.length).toFixed(1))}return t('trSimSubA')}
{const _o=ACT.trOpen;ACT.trOpen=(...a)=>{_o(...a);try{const f=document.querySelector('#ui .foot');if(!f||!document.querySelector('#ui [data-act="trNext"]'))return;
 f.querySelectorAll('[data-act="trSimBest"],[data-act="trSim"]').forEach(b=>b.remove());f.insertAdjacentHTML('beforeend',btn(t('nxSimTr'),'trSim',{cls:'big',ico:'sim',sub:trSimSub()}));f.classList.add('trft')}catch(e){console.error(e)}}}
{const _tt=TABF.train;TABF.train=C=>{const r=_tt(C);try{if(r&&r.b)r.b=r.b.replace(/<button[^>]*data-act="trSimBest"[\s\S]*?<\/button>/,'');
 if(r&&r.b&&r.b.includes('data-act="trOpen"')&&!r.b.includes('data-act="trSim"'))r.b=r.b.replace(/(<button[^>]*data-act="trOpen"[\s\S]*?<\/button>)/,`$1${btn(t('nxSimTr'),'trSim',{ico:'sim',sub:trSimSub()})}`)}catch(e){}return r}}

/* ================= 3. VOLTAR SEMPRE FUNCIONA ================= */
function safeBack(){try{const k=HB.k;if(k==='pc'||k==='mc'||k==='liga'){HB.sel=null;if(!TABF[HB.tab])HB.tab='home';openHub(k,HB.tab);return}
 if(k==='ucl'&&typeof uclHub==='function'){uclHub();return}if(k==='wc'&&typeof hub==='function'){hub();return}}catch(e){console.error(e)}try{menu()}catch(e){}}
ui.addEventListener('click',e=>{const b=e.target.closest('.bar .back');if(!b||b.disabled)return;e.stopPropagation();e.preventDefault();
 try{sfx.init();sfx.click()}catch(x){}const act=b.dataset.act,f=ACT[act],before=ui.firstElementChild;let ok=!!f;
 if(f){try{f(b.dataset.v,b)}catch(x){console.error(x);ok=false}}
 if(!ok){safeBack();return}
 // a tela não mudou? (ação quebrada) — volta para um lugar seguro
 setTimeout(()=>{if(ui.firstElementChild===before&&ui.classList.contains('on')&&ui.classList.contains('sub')&&!document.querySelector('#advx:not([hidden]),#capov,#bdo,#optl'))safeBack()},450)},true);
// botão voltar do Android: fecha o que estiver aberto por cima, depois volta de tela
{const _sb=window.sgBack;window.sgBack=function(){try{
 const ov=[...document.querySelectorAll('[data-act="advStop"],[data-act="capClose"],[data-act="bdoClose"],[data-act="optClose"],[data-act="trClose"],[data-act="divClose"],[data-act="rvClose"],[data-act="phBack"]')].filter(x=>x.offsetParent&&!ui.contains(x));
 if(ov.length){ov[ov.length-1].click();return true}
 if(ui.classList.contains('on')){const b=[...ui.querySelectorAll('.bar .back')].reverse().find(x=>x.offsetParent);if(b){b.click();return true}}}catch(e){}return _sb?_sb():false}}

/* ================= 4. A TELA NUNCA FICA DESLOCADA ================= */
// contêineres com overflow escondido não podem rolar (foco, scrollIntoView e afins deslocavam a tela um pouquinho)
const NOSCR=new WeakMap();
function noScrollEl(el){let v=NOSCR.get(el);if(v==null){const cs=getComputedStyle(el);v=!/(auto|scroll)/.test(cs.overflowY+cs.overflowX);NOSCR.set(el,v)}return v}
document.addEventListener('scroll',e=>{const el=e.target;if(!el||el.nodeType!==1)return;if((el===ui||noScrollEl(el))&&(el.scrollTop||el.scrollLeft)){el.scrollTop=0;el.scrollLeft=0}},true);
addEventListener('scroll',()=>{if(scrollX||scrollY)scrollTo(0,0)});
// rolar só dentro da lista, nunca a página inteira
function scrollInside(el,block){if(!el)return;let c=el.parentElement;while(c&&c!==document.body){const cs=getComputedStyle(c);if(/(auto|scroll)/.test(cs.overflowY+cs.overflowX)&&(c.scrollHeight>c.clientHeight||c.scrollWidth>c.clientWidth))break;c=c.parentElement}
 if(!c||c===document.body)return;const r=el.getBoundingClientRect(),q=c.getBoundingClientRect();
 if(c.scrollHeight>c.clientHeight)c.scrollTop+=block==='nearest'?(r.top<q.top?r.top-q.top:r.bottom>q.bottom?r.bottom-q.bottom:0):(r.top-q.top)-(q.height-r.height)/2;
 if(c.scrollWidth>c.clientWidth)c.scrollLeft+=(r.left-q.left)-(q.width-r.width)/2}
{const _siv=Element.prototype.scrollIntoView;Element.prototype.scrollIntoView=function(o){try{if(ui.contains(this)||this.closest('#advx,#optl,.optl')){scrollInside(this,o&&o.block);return}}catch(e){}return _siv.call(this,o)}}

/* ================= textos ================= */
[['nxNext','Próximo','Next','Siguiente','Prochain','Prossimo','Als Nächstes'],['nxGame','Jogo','Match','Partido','Match','Partita','Spiel'],['nxToday','Hoje','Today','Hoy','Aujourd\'hui','Oggi','Heute'],
 ['nxTrainGo','Treinar','Train','Entrenar','S\'entraîner','Allenati','Trainieren'],
 ['nxToTrain','até o treino','to training','hasta el entreno','jusqu\'à l\'entraînement','fino all\'allenamento','bis zum Training'],
 ['nxTrainSub','Faça ou simule o treino','Do or simulate training','Haz o simula el entreno','Faites ou simulez','Fai o simula l\'allenamento','Trainieren oder simulieren'],
 ['nxToMatch','até o jogo','to the match','hasta el partido','jusqu\'au match','fino alla partita','bis zum Spiel'],
 ['nxDrawGo','Ver o sorteio','Watch the draw','Ver el sorteo','Voir le tirage','Guarda il sorteggio','Auslosung ansehen'],['nxToDraw','até o sorteio','to the draw','hasta el sorteo','jusqu\'au tirage','fino al sorteggio','bis zur Auslosung'],
 ['nxSimTr','Simular treino','Simulate training','Simular entreno','Simuler','Simula allenamento','Training simulieren'],['vsS','contra','vs','contra','contre','contro','gegen'],
 ['trSimRes','Treino simulado: {0}/9 acertos','Simulated training: {0}/9','Entreno simulado: {0}/9','Entraînement simulé : {0}/9','Allenamento simulato: {0}/9','Simuliertes Training: {0}/9'],
 ['trSimLast','Simulado pela média dos seus últimos treinos ({0} acertos).','Simulated from your recent training average ({0} hits).','Simulado con la media de tus últimos entrenos ({0}).','Simulé selon la moyenne de vos derniers entraînements ({0}).','Simulato con la media degli ultimi allenamenti ({0}).','Simuliert nach dem Schnitt deiner letzten Trainings ({0}).'],
 ['trSimAttr','Primeiro treino: simulado pelos seus atributos (média {0}).','First session: simulated from your attributes (avg {0}).','Primer entreno: simulado por tus atributos (media {0}).','Premier entraînement : simulé selon vos attributs (moy. {0}).','Primo allenamento: simulato dai tuoi attributi (media {0}).','Erstes Training: nach deinen Werten simuliert (Schnitt {0}).'],
 ['trSimSubL','Pela média recente: {0}/9','Recent average: {0}/9','Media reciente: {0}/9','Moyenne récente : {0}/9','Media recente: {0}/9','Letzter Schnitt: {0}/9'],
 ['trSimSubA','Pelos seus atributos','From your attributes','Por tus atributos','Selon vos attributs','Dai tuoi attributi','Nach deinen Werten']].forEach(a=>K(...a));

/* ================= 5. CENTRAL: ABAS QUE NUNCA TRAVAM ================= */
// "Competições" abre direto na tabela; o calendário fica por último
{const g=HGRP.find(g=>g.k==='comp');if(g){const ord=['table','cup','uefa','ucl','uel','uecl','wcx','rank','cal'];g.tabs.sort((a,b)=>(ord.indexOf(a)+99)%99-(ord.indexOf(b)+99)%99)}}
// cada aba protegida: se der erro, mostra um aviso no lugar e a central continua navegável
for(const k of Object.keys(TABF)){const f=TABF[k];if(typeof f!=='function'||f._safe)continue;const g=function(C){try{return f(C)}catch(e){console.error('aba',k,e);return{b:pnl(null,`<div class="tberr"><b>${t('tabErr')}</b><small>${esc(String(e&&e.message||e)).slice(0,140)}</small>${btn(t('tab_home'),'htab',{v:'home',cls:'p'})}</div>`,{cls:'grow'})}}};g._safe=true;TABF[k]=g}
{const _ht=ACT.htab;ACT.htab=v=>{if(v!==HB.tab)HB.cl=null;try{_ht(v)}catch(e){console.error(e);try{HB.tab='home';renderHub()}catch(x){safeBack()}}}}
{const _hg=ACT.hgrp;ACT.hgrp=v=>{try{_hg(v)}catch(e){console.error(e);safeBack()}}}
K('tabErr','Não deu para abrir esta aba agora','This tab could not be opened','No se pudo abrir esta pestaña','Impossible d\'ouvrir cet onglet','Impossibile aprire questa scheda','Dieser Tab konnte nicht geöffnet werden');
K('clFxWait','Os jogos do seu clube aparecem depois do sorteio.','Your club\'s fixtures appear after the draw.','Los partidos de tu club aparecen tras el sorteo.','Les matchs de votre club apparaissent après le tirage.','Le partite del tuo club appaiono dopo il sorteggio.','Die Spiele deines Klubs erscheinen nach der Auslosung.');

/* ================= 6. DESEMPENHO: resolução se ajusta sozinha em celulares mais fracos ================= */
let DPR_CAP=2;try{DPR_CAP=+(localStorage.getItem('sg.dprcap')||2)||2}catch(e){}
{const _rz=resize;resize=function(){_rz();const want=Math.min(DPR_CAP,devicePixelRatio||1);if(dpr>want+.01){dpr=want;cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr)}}}
(function perfWatch(){let ft=[],last=0;function f(t){const live=typeof M!=='undefined'&&M&&!M.demo&&!M.paused&&!document.hidden;
 if(live&&last){ft.push(t-last);if(ft.length>=120){ft.sort((a,b)=>a-b);const med=ft[60];ft=[];
   if(med>27&&DPR_CAP>1&&(devicePixelRatio||1)>1){DPR_CAP=Math.max(1,Math.round((Math.min(DPR_CAP,devicePixelRatio)-.35)*100)/100);try{localStorage.setItem('sg.dprcap',DPR_CAP)}catch(e){}try{resize()}catch(e){}}}}else ft=[];
 last=t;requestAnimationFrame(f)}requestAnimationFrame(f)})();
// com o visual claro (ou de competição) o fundo das telas é opaco: não precisa redesenhar o estádio atrás
{const _ds=drawScene;drawScene=function(sc,mode,clean){if(typeof M!=='undefined'&&M&&M.demo&&!RV&&ui.classList.contains('on')&&(document.body.classList.contains('lt')||document.body.classList.contains('dk'))&&!ui.classList.contains('pause'))return;return _ds(sc,mode,clean)}}
