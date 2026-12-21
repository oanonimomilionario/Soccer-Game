// SoccerGame — treino com data (no botão principal; se passar o dia, perde), simular treino pela melhor nota,
// e-mail do técnico, pedidos de empréstimo/transferência (o técnico decide em 3 dias), listas de empréstimo e
// de transferência ao mesmo tempo e no máximo 2 propostas por semana.

/* ================= TREINO NO BOTÃO PRINCIPAL ================= */
function trState(C){const a=trAvail(C);if(!a)return null;const today=hubToday(C.L);
 if(!a.done&&today>a.d){pc.tr={k:a.k,s:0,g:0,missed:true};addNews(C.L,'nTrMissed',esc(pc.name));persist();return{...a,done:pc.tr,today}}return{...a,today}}
{const _nm=nextMatchPanel;nextMatchPanel=function(C){let h=_nm(C);if(C.k!=='pc'||!pc)return h;
 h=h.replace(/<button[^>]*data-act="(trb|trGo|trSim)"[\s\S]*?<\/button>/g,'').replace(/<button class="btn trb"[\s\S]*?<\/button>/g,'');
 const a=trState(C);if(!a||a.done)return h;
 if(a.today===a.d){// dia de treino: o botão de ir para o jogo vira o treino
  const tb=btn(t('trBtn'),'trOpen',{cls:'p big',ico:'train',sub:t('trNow'),af:true});
  if(/data-act="(hplay|watchOut)"/.test(h))h=h.replace(/<button class="btn p big"[^>]*data-act="(hplay|watchOut)"[\s\S]*?<\/button>/,tb);else h=h.replace(/<div class="row">/,`<div class="row">${tb}`);
  h=h.replace(/<button[^>]*data-act="hsim"[\s\S]*?<\/button>/,'');return h}
 // antes do treino: aviso de quando é (se jogar antes, perde o treino)
 return h.replace(/(<div class="row[^"]*">)/,`<p class="note trnote">${t('trWhen',fmtD(a.d,{weekday:'long',day:'numeric',month:'short'}))}</p>$1`)}}
// melhor nota no clube atual
{const _tf=trFinish;trFinish=function(){const s=TR?TR.res.reduce((a,r)=>a+r.filter(Boolean).length,0):null,club=pc&&pc.lg?pc.lg.w.pl.me.c:null;const r=_tf();
 if(s!=null&&club!=null){pc.trBest=pc.trBest||{};pc.trBest[club]=Math.max(pc.trBest[club]||0,s)}return r}}
// simular pela tela de treino (só depois do primeiro treino no clube)
{const _o=ACT.trOpen;ACT.trOpen=(...a)=>{_o(...a);try{const club=pc.lg.w.pl.me.c,best=pc.trBest&&pc.trBest[club];if(best==null)return;const nx=document.querySelector('#ui [data-act="trNext"]');
 if(nx&&!document.querySelector('#ui [data-act="trSimBest"]'))nx.insertAdjacentHTML('afterend',btn(t('trSimB'),'trSimBest',{cls:'big',ico:'sim',sub:t('trSimBestS',best)}))}catch(e){}}}
ACT.trSimBest=()=>{const C=hctx(),a=trAvail(C);if(!a||a.done)return;const club=C.w.pl.me.c,s=pc.trBest&&pc.trBest[club];if(s==null)return;const L=pc.lg,g=TR_GAIN[s],o0=ccStat();
 pc.cc=clamp(pc.cc+g,0,100);pc.tr={k:a.k,s,g,sim:true};try{evoGain('t',s/9);evoSync()}catch(e){}const o1=ccStat();if(o1!==o0)addNews(L,o1==='xi'?'nCcXi':o1==='sub'?'nCcUp':'nCcOut',esc(pc.name));
 persist();toast(t('trSimDone',s,(g>=0?'+':'')+g));openHub('pc','home')};

/* ================= E-MAIL ================= */
function mailAdd(L,k,...a){pc.mail=pc.mail||[];pc.mail.unshift({d:hubToday(L),k,a,rd:false});if(pc.mail.length>60)pc.mail.length=60}
const mailUnread=()=>(pc&&pc.mail||[]).filter(m=>!m.rd).length;
if(!TABS.pc.includes('mail'))TABS.pc.splice(1,0,'mail');
TI.mail='<path d="M8 16h48v32H8zM8 16l24 18 24-18" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>';TICO.mail='mail';
TABF.mail=C=>{const M_=pc.mail||[];const rows=M_.map((m,i)=>`<div class="mlr ${m.rd?'':'nw'}" data-act="mailOpen" data-v="${i}"><i>${m.rd?'':'●'}</i><div><b>${t('mT_'+m.k,...m.a)}</b><small>${fmtD(m.d,{day:'numeric',month:'short'})} · ${t('mFrom')}</small></div></div>`).join('');
 const cur=M_[HB.mail|0];if(cur&&!cur.rd){cur.rd=true;persist()}
 return{st:'g12',b:pnl(t('tab_mail'),rows||`<p class="note">${t('mNone')}</p>`,{cls:'grow mll'})+pnl(cur?t('mT_'+cur.k,...cur.a):null,cur?`<p class="mlbody">${t('mB_'+cur.k,...cur.a)}</p><small class="note">${fmtD(cur.d,{weekday:'long',day:'numeric',month:'long'})} · ${t('mFrom')}</small>`:'',{cls:'grow'})}};
ACT.mailOpen=v=>{HB.mail=+v;renderHub(true)};
// número de não lidos na aba
{const _r=renderHub;renderHub=function(...a){const r=_r(...a);try{const n=mailUnread(),b=document.querySelector('#ui [data-act="htab"][data-v="mail"]');if(b&&n)b.insertAdjacentHTML('beforeend',`<i class="mlb">${n}</i>`)}catch(e){}return r}}

/* ================= PEDIDOS AO TÉCNICO E LISTAS ================= */
function meGap(){const w=pc.lg.w;try{return Math.floor(w.pl.me.o)-lineAvg(w,w.pl.me.c)}catch(e){return 0}}
{const _me=TABF.me;TABF.me=C=>{const r=_me(C);if(C.k!=='pc'||!pc||pc.loan)return r;const q=pc.req;
 const st=q?`<p class="note">${t('reqWait',t('req_'+q.k),fmtD(q.due,{day:'numeric',month:'short'}))}</p>`:'';
 const lists=[pc.loanList?t('lnListedS'):'',pc.saleList?t('saleListedS'):''].filter(Boolean).join(' · ');
 const b=`<div class="reqs">${btn(t('reqLoan'),'reqLoan',{sub:pc.loanList?t('lnListedS'):t('reqLoanS'),dis:!!(q||pc.loanList)})}${btn(t('reqSale'),'reqSale',{sub:pc.saleList?t('saleListedS'):t('reqSaleS'),dis:!!(q||pc.saleList)})}</div>${st}${lists?`<p class="note">${lists}</p>`:''}`;
 return{...r,b:r.b.replace('<div class="bgrid st1">',`${b}<div class="bgrid st1">`)}}}
function reqMake(k){const L=pc.lg,today=hubToday(L);pc.req={k,d:today,due:isoAdd(today,3)};mailAdd(L,'reqSent',t('req_'+k));persist();toast(t('reqSentT'));renderHub(true)}
ACT.reqLoan=()=>{if(!pc.req&&!pc.loanList)reqMake('loan')};ACT.reqSale=()=>{if(!pc.req&&!pc.saleList)reqMake('sale')};
// o técnico decide em 3 dias: se você é bom, quase nunca empresta; venda tem chance razoável (nunca certa)
function reqDecide(L){const q=pc.req,gap=meGap(),st=ccStat();let p;
 if(q.k==='loan')p=gap>=0&&st==='xi'?.03:gap>=-2?.3:gap>=-5?.65:.85;
 else p=gap>=2?.4:gap>=0?.55:gap>=-4?.65:.75;
 const ok=rnd()<p;pc.req=null;
 if(ok){if(q.k==='loan'){pc.loanList={d:hubToday(L)};pc.loanWk=null}else pc.saleList={d:hubToday(L)};mailAdd(L,q.k==='loan'?'reqLoanOk':'reqSaleOk')}
 else mailAdd(L,q.k==='loan'?'reqLoanNo':'reqSaleNo');addNews(L,ok?'nReqOk':'nReqNo',esc(pc.name),t('req_'+q.k));persist()}
// 0% de confiança logo nos primeiros 3 dias no clube: vai direto para a lista de empréstimos
function earlyLoan(L){const w=L.w,c=w.pl.me.c,today=hubToday(L);if(pc.joinC!==c){pc.joinC=c;pc.joinD=today}
 if(!pc.loan&&!pc.loanList&&pc.cc<=.5&&today<=isoAdd(pc.joinD,3)){pc.loanList={d:today};pc.loanWk=null;mailAdd(L,'earlyLoan');addNews(L,'nLoanList',esc(pc.name))}}
// propostas: no máximo 2 por semana somando empréstimo e transferência, só de clubes onde você seria útil
const wkOf=d=>Math.floor(LN_DAY(d)/7);
function offerCap(L){const wk=wkOf(hubToday(L));if(!pc.ofw||pc.ofw.wk!==wk)pc.ofw={wk,n:0};return 2-pc.ofw.n}
lnOffers=function(L,force){const w=L.w,d=w.pl.me,wk=wkOf(hubToday(L));if(pc.loanWk===wk&&!force)return;pc.loanWk=wk;let room=offerCap(L);if(room<=0)return;
 const useful=c=>{try{return Math.floor(d.o)-lineAvg(w,c)}catch(e){return-9}};
 const wantLoan=!!pc.loanList,wantSale=!!pc.saleList;if(!wantLoan&&!wantSale)return;
 const pool=CLUBS.filter(c=>c!==d.c).map(c=>({c,g:useful(c),s:clubStr(w,c)}));const out=[];
 if(wantSale&&room>0){const v=pvalue(w,'me');const cs=pool.filter(x=>x.g>=-3&&x.s>=clubStr(w,d.c)-12&&!(pc.offers||[]).some(o=>o.c===x.c)).sort(()=>rnd()-.5).slice(0,wantLoan?1:2);
  if(cs.length){pc.offers=(pc.offers||[]).concat(cs.map(x=>({c:x.c,fee:Math.round(v*(.9+rnd()*.35)/1e5)*1e5}))).slice(-4);room-=cs.length;pc.ofw.n+=cs.length;out.push(...cs.map(x=>tn(x.c)))}}
 if(wantLoan&&room>0){let cs=pool.filter(x=>x.g>=-2&&!(pc.loanOff||[]).some(o=>o.c===x.c));if(cs.length<room)cs=pool.sort((a,b)=>b.g-a.g).slice(0,8);cs=cs.sort(()=>rnd()-.5).slice(0,room);
  if(cs.length){pc.loanOff=(pc.loanOff||[]).concat(cs.map(x=>({c:x.c,dur:rnd()<.5?6:12,fee:Math.max(1e5,Math.round(pvalue(w,'me')*.05/1e5)*1e5),wk}))).slice(-6);pc.ofw.n+=cs.length;out.push(...cs.map(x=>tn(x.c)))}}
 if(out.length){addNews(L,'nOffersWk',out.join(', '));mailAdd(L,'offersWk',out.join(', '))}};
// propostas espontâneas (boas atuações) também contam no limite semanal
{const _mo=makeOffers;makeOffers=function(w,avg){const L=pc.lg,room=offerCap(L);if(room<=0)return;const before=(pc.offers||[]).length;_mo(w,avg);if(!pc.offers)return;const add=pc.offers.length-before;if(add>room)pc.offers=pc.offers.slice(0,before+room);pc.ofw.n+=Math.min(add,room)}}
{const _r=renderHub;renderHub=function(...a){try{const C=hctx();if(C&&C.k==='pc'&&pc&&pc.lg&&!C.L.done){const L=C.L;earlyLoan(L);try{trState(C)}catch(e){}if(pc.req&&hubToday(L)>=pc.req.due)reqDecide(L);if((pc.loanList||pc.saleList)&&!pc.loan)lnOffers(L,false)}}catch(e){console.error(e)}return _r(...a)}}
// ao trocar de clube (venda ou empréstimo) saem das listas
{const _m=pcMoveNow;pcMoveNow=function(L){const r=_m(L);pc.saleList=null;pc.loanList=null;pc.req=null;return r}}
{const _a=lnAccept;lnAccept=function(i){_a(i);pc.saleList=null;pc.req=null}}
// aba de propostas: mostra também a lista de transferências
{const _of=TABF.offers;TABF.offers=C=>{const r=_of(C);if(!pc||!pc.saleList)return r;return{...r,b:r.b.replace(/(<section[^>]*>[\s\S]*?<\/h3>)/,`$1<div class="tag lnt">${t('saleListedS')} · ${t('ofWeek')}</div>`)}}}

K('tab_mail','E-mail','Inbox','Correo','Messages','Posta','Postfach');K('mFrom','do técnico','from the manager','del entrenador','de l’entraîneur','dall’allenatore','vom Trainer');K('mNone','Nenhuma mensagem.','No messages.','Sin mensajes.','Aucun message.','Nessun messaggio.','Keine Nachrichten.');
K('trWhen','Treino: {0}. Se não treinar nesse dia, perde o treino.','Training: {0}. Miss that day and you lose it.','Entreno: {0}. Si no entrenas ese día, lo pierdes.','Entraînement : {0}. Sinon, il est perdu.','Allenamento: {0}. Se salti quel giorno, lo perdi.','Training: {0}. Verpasst du den Tag, fällt es aus.');
K('nTrMissed','{0} faltou ao treino da semana','{0} missed this week’s training','{0} faltó al entrenamiento','{0} a manqué l’entraînement','{0} ha saltato l’allenamento','{0} hat das Training verpasst');
K('trSimBestS','Usa sua melhor nota no clube: {0}/9','Uses your best score at the club: {0}/9','Usa tu mejor nota: {0}/9','Utilise ton meilleur score : {0}/9','Usa il tuo miglior punteggio: {0}/9','Nutzt deine Bestleistung: {0}/9');
K('reqLoan','Pedir empréstimo','Ask for a loan','Pedir cesión','Demander un prêt','Chiedi il prestito','Leihe anfragen');K('reqSale','Pedir venda','Ask to leave','Pedir traspaso','Demander à partir','Chiedi cessione','Wechsel anfragen');
K('reqLoanS','O técnico responde em 3 dias','The manager answers in 3 days','Responde en 3 días','Réponse en 3 jours','Risposta in 3 giorni','Antwort in 3 Tagen');K('reqSaleS','O clube decide se libera','The club decides whether to let you go','El club decide','Le club décide','Il club decide','Der Verein entscheidet');
K('req_loan','empréstimo','loan','cesión','prêt','prestito','Leihe');K('req_sale','transferência','transfer','traspaso','transfert','cessione','Wechsel');
K('reqWait','Pedido de {0} enviado. Resposta até {1}.','{0} request sent. Answer by {1}.','Petición de {0} enviada. Respuesta el {1}.','Demande de {0} envoyée. Réponse le {1}.','Richiesta di {0} inviata. Risposta entro {1}.','{0}-Anfrage gesendet. Antwort bis {1}.');
K('reqSentT','Pedido enviado ao técnico','Request sent to the manager','Petición enviada','Demande envoyée','Richiesta inviata','Anfrage gesendet');
K('lnListedS','Na lista de empréstimos','On the loan list','En la lista de cesiones','Sur la liste des prêts','Nella lista prestiti','Auf der Leihliste');K('saleListedS','Na lista de transferências','On the transfer list','En la lista de traspasos','Sur la liste des transferts','Nella lista cessioni','Auf der Transferliste');
K('ofWeek','até 2 propostas por semana','up to 2 offers a week','hasta 2 ofertas por semana','jusqu’à 2 offres par semaine','fino a 2 offerte a settimana','bis zu 2 Angebote pro Woche');
K('nReqOk','{0}: pedido de {1} aceito','{0}: {1} request accepted','{0}: petición de {1} aceptada','{0} : demande de {1} acceptée','{0}: richiesta di {1} accettata','{0}: {1}-Anfrage angenommen');K('nReqNo','{0}: pedido de {1} recusado','{0}: {1} request refused','{0}: petición de {1} rechazada','{0} : demande de {1} refusée','{0}: richiesta di {1} rifiutata','{0}: {1}-Anfrage abgelehnt');
K('nOffersWk','Propostas da semana: {0}','This week’s offers: {0}','Ofertas de la semana: {0}','Offres de la semaine : {0}','Offerte della settimana: {0}','Angebote der Woche: {0}');
K('mT_reqSent','Pedido de {0} enviado','{0} request sent','Petición de {0} enviada','Demande de {0} envoyée','Richiesta di {0} inviata','{0}-Anfrage gesendet');
K('mB_reqSent','Recebi o seu pedido de {0}. Vou conversar com a diretoria e te respondo em até 3 dias.','I got your {0} request. I will talk to the board and answer within 3 days.','Recibí tu petición de {0}. Te respondo en 3 días.','J’ai reçu ta demande de {0}. Réponse sous 3 jours.','Ho ricevuto la tua richiesta di {0}. Rispondo entro 3 giorni.','Deine {0}-Anfrage ist da. Antwort in 3 Tagen.');
K('mT_reqLoanOk','Empréstimo liberado','Loan approved','Cesión aprobada','Prêt accepté','Prestito approvato','Leihe genehmigt');K('mB_reqLoanOk','Conversamos e vamos te colocar na lista de empréstimos. Você vai receber propostas de clubes onde pode jogar mais.','We agreed to put you on the loan list. You will get offers from clubs where you can play more.','Te ponemos en la lista de cesiones.','Tu es placé sur la liste des prêts.','Ti mettiamo nella lista prestiti.','Du kommst auf die Leihliste.');
K('mT_reqLoanNo','Empréstimo negado','Loan refused','Cesión denegada','Prêt refusé','Prestito negato','Leihe abgelehnt');K('mB_reqLoanNo','Conto com você aqui. Não vamos te emprestar agora; continue treinando forte.','I count on you here. We will not loan you out now; keep training hard.','Cuento contigo. No habrá cesión.','Je compte sur toi. Pas de prêt.','Conto su di te. Niente prestito.','Ich plane mit dir. Keine Leihe.');
K('mT_reqSaleOk','Liberado para negociação','Cleared for a transfer','Transferible','Autorisé à partir','Cedibile','Zum Verkauf freigegeben');K('mB_reqSaleOk','A diretoria aceitou te colocar na lista de transferências. Se chegar uma proposta boa, você decide.','The board put you on the transfer list. If a good offer arrives, you decide.','La directiva te pone en la lista de traspasos.','La direction t’a placé sur la liste des transferts.','La società ti mette in lista cessioni.','Der Vorstand setzt dich auf die Transferliste.');
K('mT_reqSaleNo','Transferência negada','Transfer refused','Traspaso denegado','Transfert refusé','Cessione negata','Wechsel abgelehnt');K('mB_reqSaleNo','Você é importante para o nosso projeto. Por enquanto não vamos te negociar.','You are important to our project. We will not sell you for now.','Eres importante. No te vendemos.','Tu es important. Pas de vente.','Sei importante. Non ti vendiamo.','Du bist wichtig. Kein Verkauf.');
K('mT_earlyLoan','Você está na lista de empréstimos','You are on the loan list','Estás en la lista de cesiones','Tu es sur la liste des prêts','Sei nella lista prestiti','Du stehst auf der Leihliste');K('mB_earlyLoan','Neste começo você não está nos meus planos. Vamos buscar um empréstimo para você ganhar minutos.','Right now you are not in my plans. We will find a loan so you get minutes.','Ahora no estás en mis planes. Buscaremos una cesión.','Pour l’instant tu n’es pas dans mes plans. On cherche un prêt.','Ora non sei nei miei piani. Cerchiamo un prestito.','Du bist gerade nicht eingeplant. Wir suchen eine Leihe.');
K('mT_offersWk','Novas propostas','New offers','Nuevas ofertas','Nouvelles offres','Nuove offerte','Neue Angebote');K('mB_offersWk','Chegaram propostas de: {0}. Veja na aba Propostas.','Offers arrived from: {0}. See the Offers tab.','Ofertas de: {0}.','Offres de : {0}.','Offerte da: {0}.','Angebote von: {0}.');
