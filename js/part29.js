/* ================= PARTE 29: TRANSFERÊNCIAS E EMPRÉSTIMOS NA CARREIRA DE JOGADOR =================
   - Quem acabou de chegar não sai na mesma janela: a transferência só acontece na próxima janela.
   - Proposta aceita fora da hora vira contrato assinado: fica fixo, as outras propostas são recusadas
     automaticamente até você desistir ou a transferência acontecer na janela.
   - Empréstimo: pode sair emprestado ao chegar, mas tem que cumprir o empréstimo até o fim para voltar
     e só então pedir outro. Durante o empréstimo não chegam propostas. */
K('ctSigned','Contrato assinado','Contract signed','Contrato firmado','Contrat signé','Contratto firmato','Vertrag unterschrieben');
K('ctSignedS','Você vai para o {0} quando a janela abrir ({1}). Até lá, todas as outras propostas são recusadas automaticamente.','You join {0} when the window opens ({1}). Until then every other offer is turned down automatically.','Irás al {0} cuando abra el mercado ({1}). Hasta entonces, las demás ofertas se rechazan solas.','Tu rejoins {0} à l’ouverture du mercato ({1}). D’ici là, toutes les autres offres sont refusées automatiquement.','Andrai al {0} quando apre il mercato ({1}). Fino ad allora le altre offerte vengono rifiutate.','Du wechselst zu {0}, wenn das Fenster öffnet ({1}). Bis dahin werden alle anderen Angebote abgelehnt.');
K('ctGiveUp','Desistir','Back out','Desistir','Renoncer','Rinuncia','Zurücktreten');
K('ctGiveUpS','Cancela o contrato assinado','Cancels the signed contract','Cancela el contrato firmado','Annule le contrat signé','Annulla il contratto firmato','Hebt den Vertrag auf');
K('ctGiveUpQ','Desistir da transferência para o {0}?','Back out of the move to {0}?','¿Renunciar al traspaso al {0}?','Renoncer au transfert vers {0} ?','Rinunciare al trasferimento al {0}?','Auf den Wechsel zu {0} verzichten?');
K('nGaveUp','{0} desistiu da transferência para o {1}','{0} backed out of the move to {1}','{0} renunció al traspaso al {1}','{0} renonce à rejoindre {1}','{0} rinuncia al trasferimento al {1}','{0} verzichtet auf den Wechsel zu {1}');
K('nAutoRej','Propostas recusadas automaticamente (contrato assinado): {0}','Offers turned down automatically (contract signed): {0}','Ofertas rechazadas (contrato firmado): {0}','Offres refusées automatiquement (contrat signé) : {0}','Offerte rifiutate (contratto firmato): {0}','Angebote automatisch abgelehnt (Vertrag unterschrieben): {0}');
K('nAutoRejL','Propostas recusadas: você está cumprindo empréstimo ({0})','Offers turned down: you are on loan ({0})','Ofertas rechazadas: estás cedido ({0})','Offres refusées : tu es en prêt ({0})','Offerte rifiutate: sei in prestito ({0})','Angebote abgelehnt: du bist verliehen ({0})');
K('waitWin','Você acabou de chegar ao clube: a transferência fica assinada para a próxima janela ({0}).','You have just joined: the move is signed for the next window ({0}).','Acabas de llegar: el traspaso queda firmado para el próximo mercado ({0}).','Tu viens d’arriver : le transfert est signé pour le prochain mercato ({0}).','Sei appena arrivato: il trasferimento è firmato per la prossima finestra ({0}).','Du bist gerade erst gekommen: der Wechsel gilt ab dem nächsten Fenster ({0}).');
K('lnMust','Cumpra o empréstimo até o fim para voltar ao seu clube. Só depois dá para pedir outro empréstimo ou receber propostas.','Finish the loan to return to your club. Only then can you ask for another loan or get offers.','Cumple la cesión hasta el final para volver. Solo entonces podrás pedir otra o recibir ofertas.','Va au bout du prêt pour revenir. Ensuite seulement tu pourras demander un autre prêt ou recevoir des offres.','Completa il prestito per tornare. Solo dopo potrai chiederne un altro o ricevere offerte.','Erfülle die Leihe bis zum Ende. Erst danach kannst du eine neue Leihe anfragen oder Angebote bekommen.');
K('reqBlkMove','Você já assinou com outro clube.','You have already signed for another club.','Ya firmaste con otro club.','Tu as déjà signé ailleurs.','Hai già firmato con un altro club.','Du hast schon woanders unterschrieben.');
K('reqBlkLoan','Cumpra o empréstimo até o fim primeiro.','Finish your loan first.','Cumple la cesión primero.','Termine ton prêt d’abord.','Completa prima il prestito.','Erst die Leihe beenden.');

const pcOn=()=>typeof pc!=='undefined'&&pc&&pc.lg&&pc.lg.w&&pc.lg.w.pl&&pc.lg.w.pl.me;
const fmtDM=d=>fmtD(d,{day:'numeric',month:'long'});
// data de chegada ao clube atual (empréstimo não conta: o vínculo continua com o clube de origem)
function pcJoinTrack(L){if(!pcOn()||pc.loan)return;const c=pc.lg.w.pl.me.c;if(pc.joinC2!==c){pc.joinC2=c;pc.joinAt=hubToday(L)}}
// pode sair agora? só dentro de uma janela que começou depois da chegada
function pcCanMoveNow(L){const x=curDate(L);if(L.done)return true;const W=winAt(L.season,x);if(!W)return false;return!pc.joinAt||W.s>pc.joinAt}
{const _r=renderHub;renderHub=function(...a){try{const C=hctx();if(C&&C.k==='pc'&&pcOn())pcJoinTrack(C.L)}catch(e){}return _r(...a)}}
{const _m=pcMoveNow;pcMoveNow=function(L){const r=_m(L);try{pc.joinC2=pc.lg.w.pl.me.c;pc.joinAt=hubToday(pc.lg)}catch(e){}return r}}

// aceitar proposta: assina para a próxima janela se ainda não pode sair
{const _o=ACT.pcOffer;ACT.pcOffer=v=>{const o=pc&&pc.offers&&pc.offers[+v];if(!o)return;if(pc.move||pc.loan){pc.offers=null;toast(t(pc.move?'reqBlkMove':'reqBlkLoan'));renderHub(true);return}
 if(o._ok&&!pcCanMoveNow(pc.lg)){delete o._ok;const L=pc.lg,d=L.w.pl.me,x=curDate(L),nx=winNext(L.season,x)||{s:`${L.season+1}-06-15`};
  pc.move={c:o.c,from:d.c,fee:o.fee,eff:nx.s,signed:x};pc.offers=null;pc.loanOff=null;pc.loanList=null;pc.saleList=null;pc.req=null;
  addNews(L,'nAgreedMe',esc(pc.name),tn(o.c),fmtDM(nx.s));if(winAt(L.season,x))toast(t('waitWin',fmtDM(nx.s)));else toast(t('moveLater',fmtDM(nx.s)));persist();openHub('pc','offers');return}
 return _o(v)}}
ACT.pcMoveCancel=()=>{if(!pc||!pc.move)return;const c=pc.move.c;confirmBox(t('ctGiveUpQ',tn(c)),()=>{pc.move=null;addNews(pc.lg,'nGaveUp',esc(pc.name),tn(c));persist();renderHub(true)})};

// propostas que chegariam com contrato assinado ou durante o empréstimo: recusadas na hora
{const _mo=makeOffers;makeOffers=function(w,avg){if(!pcOn())return _mo(w,avg);if(pc.move||pc.loan){const sv=pc.offers;pc.offers=null;try{_mo(w,avg)}catch(e){}const got=pc.offers||[];pc.offers=sv;
  if(got.length){const L=pc.lg,nm=got.map(o=>tn(o.c)).join(', ');if(pc.move)addNews(L,'nAutoRej',nm);else addNews(L,'nAutoRejL',nm)}return}return _mo(w,avg)}}
{const _ln=lnOffers;lnOffers=function(L,force){if(pcOn()&&(pc.move||pc.loan))return;return _ln(L,force)}}
{const _rl=ACT.reqLoan;ACT.reqLoan=()=>{if(pc&&pc.move){toast(t('reqBlkMove'));return}if(pc&&pc.loan){toast(t('reqBlkLoan'));return}return _rl()}}
{const _rs=ACT.reqSale;ACT.reqSale=()=>{if(pc&&pc.move){toast(t('reqBlkMove'));return}if(pc&&pc.loan){toast(t('reqBlkLoan'));return}return _rs()}}
// pedido em andamento quando assinar: cancelado; lista de empréstimo/venda não abre com contrato assinado
{const _rd=reqDecide;reqDecide=function(L){if(pc&&(pc.move||pc.loan)){pc.req=null;return}return _rd(L)}}
{const _el=earlyLoan;earlyLoan=function(L){if(pc&&pc.move)return;return _el(L)}}

// aba Propostas
{const _of=TABF.offers;TABF.offers=C=>{if(C.k!=='pc'||!pc)return _of(C);
 if(pc.move){const m=pc.move;
  const card=`<div class="ctsg"><div class="ctsgh">${chip(TEAMS[m.c])}<div><small>${t('ctSigned')}</small><b>${tn(m.c)}</b></div><span class="ctsgok">✓</span></div>
   <p>${t('ctSignedS',tn(m.c),fmtDM(m.eff))}</p><div class="ctsgf"><span>${t('fee')}</span><b>${money(m.fee)}</b></div></div>`;
  return{b:pnl(t('tab_offers'),card+`<div class="col mt-auto">${btn(t('ctGiveUp'),'pcMoveCancel',{cls:'ghost red',sub:t('ctGiveUpS')})}</div>`,{cls:'grow'})}}
 const r=_of(C);if(pc.loan&&r&&r.b)return{...r,b:r.b.replace(/(<div class="tag lnt">[\s\S]*?<\/div>)/,`$1<p class="note">${t('lnMust')}</p>`)};return r}}
// marcador da aba: contrato assinado também chama atenção
