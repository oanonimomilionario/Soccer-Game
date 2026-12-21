/* ================= PARTE 10: página de treino, avisos nas abas e capitão escolhido pelo técnico ================= */
K('tab_train','Treino','Training','Entreno','Entraînement','Allenamento','Training');K('grpTrain','Treino','Training','Entreno','Entraînement','Allenamento','Training');
K('trPage','Treino da semana','This week’s training','Entreno de la semana','Entraînement de la semaine','Allenamento della settimana','Training der Woche');
K('trNext','Próximo treino: {0}','Next session: {0}','Próximo entreno: {0}','Prochain entraînement : {0}','Prossimo allenamento: {0}','Nächstes Training: {0}');
K('trToday','Hoje é dia de treino!','Training day today!','¡Hoy hay entreno!','Entraînement aujourd’hui !','Oggi c’è allenamento!','Heute ist Training!');
K('trTodayN','Hoje é dia de treino: abra a página Treino. Se jogar antes, perde o treino.','Training day: open the Training page. Play first and you lose it.','Hoy hay entreno: abre la página Entreno. Si juegas antes, lo pierdes.','Jour d’entraînement : ouvrez la page Entraînement.','Oggi allenamento: apri la pagina Allenamento.','Trainingstag: Öffne die Trainingsseite.');
K('trLockedN','O treino abre no dia marcado (3 dias antes do jogo). Se não treinar nesse dia, perde a sessão.','Training opens on its day (3 days before the match). Miss it and it’s gone.','El entreno abre ese día (3 días antes del partido). Si no entrenas, lo pierdes.','L’entraînement ouvre ce jour-là (3 jours avant le match).','L’allenamento si apre quel giorno (3 giorni prima della partita).','Training öffnet an seinem Tag (3 Tage vor dem Spiel).');
K('trNone','Sem treino agendado agora.','No session scheduled right now.','Sin entreno programado.','Pas d’entraînement prévu.','Nessun allenamento in programma.','Kein Training geplant.');
K('trMissedT','Você faltou a este treino','You missed this session','Faltaste a este entreno','Vous avez manqué cette séance','Hai saltato questo allenamento','Training verpasst');
K('trDoneT','Treino feito: {0}/9','Session done: {0}/9','Entreno hecho: {0}/9','Séance faite : {0}/9','Allenamento fatto: {0}/9','Training erledigt: {0}/9');
K('trHow','Jogando bem você ganha confiança e mais pontos de atributo; jogando mal perde confiança e ganha menos pontos. O treino também vale confiança e pontos.','Good matches raise trust and give more attribute points; poor ones cost trust and give fewer. Training also counts.','Jugando bien ganas confianza y más puntos; jugando mal pierdes confianza y ganas menos. El entreno también cuenta.','Bien jouer donne confiance et plus de points ; mal jouer en fait perdre.','Giocare bene dà fiducia e più punti; giocare male li toglie.','Gute Spiele bringen Vertrauen und mehr Punkte, schlechte kosten Vertrauen.');
K('trLast','Últimas partidas','Last matches','Últimos partidos','Derniers matchs','Ultime partite','Letzte Spiele');

/* ---------- 1. página "Treino": sessão da semana + evolução de atributos ---------- */
if(!TABS.pc.includes('train'))TABS.pc.splice(TABS.pc.indexOf('me')+1,0,'train');
TICO.train='train';
HGRP.splice(HGRP.findIndex(g=>g.k==='me')+1,0,{k:'train',ic:'train',tabs:['train']});HG_LBL.train='grpTrain';
function trSession(C){const a=trState(C),today=hubToday(C.L);
 if(!a)return`<p class="note">${t('trNone')}</p>`;
 if(a.done){if(a.done.missed)return`<div class="trs miss"><b>${t('trMissedT')}</b><small>${t('trNext',fmtD(isoAdd(C.L.dates[C.L.round+1]||a.d,-3),{weekday:'long',day:'numeric',month:'short'}))}</small></div>`;
  return`<div class="trs ok"><b>${t('trDoneT',a.done.s)}</b><span class="${a.done.g>=0?'up':'dn'}">${a.done.g>=0?'+':''}${a.done.g} ${t('trConf')}</span></div>`}
 if(today<a.d)return`<div class="trs lock"><b>${t('trNext',fmtD(a.d,{weekday:'long',day:'numeric',month:'short'}))}</b><small>${t('trLockedN')}</small></div>`;
 const club=C.w.pl.me.c,best=pc.trBest&&pc.trBest[club];
 return`<div class="trs now"><b>${t('trToday')}</b></div><div class="col">${btn(t('trBtn'),'trOpen',{cls:'p big',ico:'train',sub:t('trNow'),af:true})}${best!=null?btn(t('trSimB'),'trSimBest',{ico:'sim',sub:t('trSimBestS',best)}):''}</div>`}
function trEvoRows(){const E=evoInit();if(!E)return'';const w=pc.lg.w,A=pAttrs(w,'me').a,G=pbase(w,'me').pos==='GK'?GK_GROUPS:ATTR_GROUPS;
 return Object.keys(G).map(g=>`<div class="evg"><h4>${t('g_'+g)}</h4>${G[g].map(a=>{const key=E.key.includes(a),v=A[a],full=v>=EVO_MAX;
  return`<div class="evr ${key?'key':''}"><span>${key?'★ ':''}${t('a_'+a)}</span><b>${v}</b><button class="evp" data-act="evoAddT" data-v="${a}" ${E.pts<1||full?'disabled':''}>+</button></div>`}).join('')}</div>`).join('')}
function trRecent(C){const d=C.w.pl.me,l=(d.l||[]).slice(-5);if(!l.length)return'';return`<div class="trrec"><small>${t('trLast')}</small>${l.map(r=>`<i style="background:${rtColor(r)}">${(+r).toFixed(1)}</i>`).join('')}</div>`}
TABF.train=C=>{if(!evoOn())return TABF.home(C);const E=evoInit(),ov=evoOvr(E),pct=Math.round(E.earned/E.max*100);
 const left=pnl(t('trPage'),`${trSession(C)}${ccBar()}${trRecent(C)}<p class="note">${t('trHow')}</p>`,{cls:'grow'});
 const mid=pnl(null,`<div class="evhead">${fifaCard(C.w,'me',{cls:'sm'})}<div class="evinfo"><div class="evbig ${E.pts?'has':''}"><b>${E.pts}</b><small>${t('evoPts')}</small></div>
  <p class="note">${t('evoOvr',Math.floor(ov),EVO_MAX)}</p><div class="evbar"><i style="width:${pct}%"></i></div><p class="note">${t('evoProg',Math.floor(E.earned),E.max)}</p></div></div>`,{cls:'grow'});
 const right=pnl(t('attrs'),`<div class="evlist">${trEvoRows()}</div>`,{cls:'grow'});
 return{b:left+mid+right,st:'g3'}};
ACT.evoAddT=a=>{const E=pc.ev;if(!E||E.pts<1)return;const A=pAttrs(pc.lg.w,'me').a;if(A[a]>=EVO_MAX)return;E.tb[a]=(E.tb[a]||0)+1;E.pts--;evoSync();persist();
 const y=document.querySelector('.evlist')?.scrollTop||0;renderHub(true);const l=document.querySelector('.evlist');if(l)l.scrollTop=y};
// depois do treino, "Continuar" volta para a página de treino
{const _tf=trFinish;trFinish=function(...a){const r=_tf(...a);try{HB.tab='train'}catch(e){}return r}}
{const _ts=ACT.trSimBest;if(_ts)ACT.trSimBest=(...a)=>{const r=_ts(...a);try{if(HB.k==='pc'){HB.tab='train';renderHub(true)}}catch(e){}return r}}

/* ---------- 2. central: sem botão de treino nem "avançar até o treino" ---------- */
{const _nm=nextMatchPanel;nextMatchPanel=function(C){let h=_nm(C);if(C.k!=='pc'||!pc)return h;
 h=h.replace(/<button[^>]*data-act="(trOpen|trGo|trSim|trSimBest|trb)"[\s\S]*?<\/button>/g,'').replace(/<div class="trdone">[\s\S]*?<\/div>/g,'').replace(/<p class="note trnote">[\s\S]*?<\/p>/g,'');
 // o botão Avançar mostra o próximo jogo, nunca "Treino"
 h=h.replace(/(data-act="advGo"[\s\S]*?<small>)([^<]*)(<\/small>)/,(m,a,b,c)=>b===t('ev_train')?a+t('ev_match')+c:m);
 try{const a=trState(C);if(a&&!a.done&&hubToday(C.L)===a.d)h=h.replace(/(<div class="row[^"]*">)/,`<p class="note trnote today" data-act="htab" data-v="train">● ${t('trTodayN')}</p>$1`)}catch(e){}
 // se o botão de jogar sumiu no dia do treino, ele volta
 if(!/data-act="(hplay|watchOut)"/.test(h)&&!/data-act="hsim"/.test(h)&&fixtureOf(C.L,C.club)&&!C.L.done){const tr=trAvail(C);if(tr&&tr.d===hubToday(C.L))h=h.replace(/(<div class="row">)(?![\s\S]*<div class="row">)/,`$1${btn(t('play'),'hplay',{cls:'p big',ico:'play'})}`)}
 return h}}

/* ---------- 3. bolinha de aviso nas seções e nas abas ---------- */
function trDot(){try{const C=hctx();if(C.k!=='pc'||!pc||!pc.lg)return false;const a=trAvail(C);if(a&&!a.done&&hubToday(C.L)===a.d)return true;return!!(pc.ev&&pc.ev.pts>0)}catch(e){return false}}
tabDot=function(x){try{
 if(x==='mail')return!!(pc&&HB.k==='pc'&&pc.mail&&pc.mail.some(m=>!m.rd));
 if(x==='offers')return!!(pc&&HB.k==='pc'&&((pc.offers&&pc.offers.length)||(pc.loanOff&&pc.loanOff.length)));
 if(x==='nat')return!!(pc&&HB.k==='pc'&&pc.nat&&pc.nat.called>=0);
 if(x==='train')return HB.k==='pc'&&trDot();
 if(x==='squad')return!!(HB.k==='mc'&&capNeed());
 }catch(e){}return false};

/* ---------- 4. capitão: nunca aparece no meio de uma partida; no modo técnico, você escolhe ---------- */
K('capPick1','Escolha o capitão','Pick your captain','Elige al capitán','Choisissez le capitaine','Scegli il capitano','Wähle den Kapitän');
K('capPick2','Agora escolha o vice-capitão','Now pick the vice-captain','Ahora elige al vicecapitán','Choisissez le vice-capitaine','Ora scegli il vice','Jetzt den Vize wählen');
K('capMission','Primeira missão da temporada: quem usa a braçadeira? Pode ser qualquer jogador do elenco.','First task of the season: who wears the armband? Any squad player can.','Primera misión: ¿quién lleva el brazalete? Puede ser cualquiera.','Première mission : qui porte le brassard ?','Prima missione: chi porta la fascia?','Erste Aufgabe: Wer trägt die Binde?');
K('capSug','Sugerido','Suggested','Sugerido','Suggéré','Suggerito','Empfohlen');K('capConfirm','Confirmar','Confirm','Confirmar','Confirmer','Conferma','Bestätigen');
K('capChange','Capitão: {0} · trocar','Captain: {0} · change','Capitán: {0} · cambiar','Capitaine : {0} · changer','Capitano: {0} · cambia','Kapitän: {0} · ändern');
K('capSet','Capitão {0}, vice {1}','Captain {0}, vice {1}','Capitán {0}, vice {1}','Capitaine {0}, vice {1}','Capitano {0}, vice {1}','Kapitän {0}, Vize {1}');
function capNeed(){try{const C=hctx();if(C.k!=='mc')return false;const c=C.w.capS&&C.w.capS[C.club+'|'+C.L.season];return!(c&&c.chosen)}catch(e){return false}}
{const _cs=capShow;capShow=function(C,c){
 // partida em andamento: deixa para a próxima vez que a central abrir
 if(typeof M!=='undefined'&&M&&!M.demo&&!M.ended){if(C&&C.L)C.L.capShown=null;return}
 if(C&&C.k==='mc'&&!c.chosen){capPick(C,c,()=>_cs(C,c));return}
 return _cs(C,c)}}
let CPK=null;
function capPick(C,c,then){const w=C.w,ids=clubIds(w,C.club).filter(id=>w.pl[id]).sort((a,b)=>capScore(w,b)-capScore(w,a));CPK={C,c,ids,c1:null,c2:null,then,sug:ids[0]};capPickDraw()}
function capPickDraw(){const{C,ids,c1,c2,sug}=CPK,w=C.w,T=TEAMS[C.club],kit={c1:T.c1,c2:T.c2,s:T.s,logo:T.logo,kit:T.kit};let ov=$('capov');if(!ov){ov=document.createElement('div');ov.id='capov';ov.className='capov cpk';document.body.appendChild(ov)}
 const step=c1==null?1:2;
 ov.innerHTML=`<div class="capbox cpkb"><div class="caph">${chip(T)}<div><small>${t('capSeason',seasonLbl(C.L.season))}</small><b>${t(step===1?'capPick1':'capPick2')}</b></div></div>
  <p class="note">${t('capMission')}</p><div class="cpkg">${ids.map(id=>{const sel=id===c1?'c1':id===c2?'c2':'';const b=pbase(w,id);
   return`<button class="cpki ${sel}" data-act="capPk" data-v="${id}"><span class="cpkbust">${bustSVG(plook(w,id),kit,40)}${sel?`<i class="cband">${sel==='c1'?'C':'V'}</i>`:''}</span><b>${esc(surname(b.n))}</b><small>${posS(b.pos)} · ${Math.floor(w.pl[id].o)}</small>${id===sug?`<em>${t('capSug')}</em>`:''}</button>`}).join('')}</div>
  <div class="row">${btn(t('capConfirm'),'capPkOk',{cls:'p big w',chev:true,dis:c1==null||c2==null})}</div></div>`}
ACT.capPk=v=>{if(!CPK)return;const id=+v;if(CPK.c1===id){CPK.c1=CPK.c2;CPK.c2=null}else if(CPK.c2===id)CPK.c2=null;else if(CPK.c1==null)CPK.c1=id;else CPK.c2=id;capPickDraw()};
ACT.capPkOk=()=>{if(!CPK||CPK.c1==null||CPK.c2==null)return;const{C,c,c1,c2,then}=CPK;c.c1=c1;c.c2=c2;c.chosen=true;C.w.capS=C.w.capS||{};C.w.capS[C.club+'|'+C.L.season]=c;
 addNews(C.L,'nCap',esc(pname(C.w,c1)),esc(pname(C.w,c2)));persist();CPK=null;const o=$('capov');if(o)o.remove();if(then)then();else{toast(t('capSet',pname(C.w,c1),pname(C.w,c2)));renderHub(true)}};
ACT.capPickOpen=()=>{const C=hctx();if(C.k!=='mc')return;const c=capOf(C.w,C.club,C.L.season);capPick(C,{...c},null)};
// elenco do técnico: botão para trocar capitão e vice a qualquer momento
{const _sq=TABF.squad;TABF.squad=C=>{const r=_sq(C);if(C.k!=='mc')return r;try{const c=capOf(C.w,C.club,C.L.season),nm=c.c1!=null?surname(pname(C.w,c.c1)):'-';
 const b=`<button class="btn sm cpkbtn ${c.chosen?'':'need'}" data-act="capPickOpen">${t('capChange',esc(nm))}${c.chosen?'':'<i class="dot"></i>'}</button>`;
 return{...r,b:r.b.replace(/(<section[^>]*class="pnl[^"]*"[^>]*>)/,`$1${b}`)}}catch(e){return r}}}
// começo de temporada do técnico: a escolha abre na central mesmo depois dos primeiros dias, até ser feita
{const _rh=renderHub;renderHub=function(...a){const r=_rh(...a);try{const C=hctx();if(C.k==='mc'&&capNeed()&&!$('capov')&&!ADV&&!ARR.on&&!(typeof M!=='undefined'&&M&&!M.demo&&!M.ended)&&C.L.capShown===C.L.season){const c=capOf(C.w,C.club,C.L.season);capPick(C,c,()=>capShow(C,c))}}catch(e){}return r}}
// ao começar uma partida, qualquer aviso de capitão aberto sai da frente e volta depois na central
{const _pm=playMatch;playMatch=function(...a){try{const o=$('capov');if(o&&!CPK){o.remove();const C=hctx();if(C&&C.L)C.L.capShown=null}}catch(e){}return _pm(...a)}}
