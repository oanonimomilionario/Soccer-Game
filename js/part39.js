// SoccerGame — parte 39: artilharia da próxima competição na Central, gestão do time (arrastar cartinhas e em todos os modos),
// finanças do clube no modo técnico (valores reais de premiação), saves ilimitados das carreiras,
// vídeos da UEFA sem travar e o botão "Pular apresentação" que ficava na tela depois de voltar do uniforme.

/* ================= textos ================= */
[['tm39Btn','Gestão do time','Team management','Gestión del equipo','Gestion d’équipe','Gestione squadra','Teammanagement'],
 ['tm39Short','Gestão','Manage','Gestión','Gestion','Gestione','Team'],
 ['tm39Sub','Escalação, formação, tática e funções','Lineup, formation, tactics and roles','Alineación, formación, táctica y roles','Compo, formation, tactique et rôles','Formazione, modulo, tattica e ruoli','Aufstellung, System, Taktik, Rollen'],
 ['tm39Drag','Arraste uma cartinha do banco até o campo para trocar','Drag a bench card onto the pitch to swap','Arrastra una carta del banquillo al campo para cambiar','Glissez une carte du banc sur le terrain pour changer','Trascina una carta dalla panchina al campo per cambiare','Ziehe eine Bankkarte aufs Feld, um zu tauschen'],
 ['tm39Saved','Escalação salva para os próximos jogos','Lineup saved for the next games','Alineación guardada para los próximos partidos','Composition enregistrée pour les prochains matchs','Formazione salvata per le prossime partite','Aufstellung für die nächsten Spiele gespeichert'],
 ['tab_fin','Finanças','Finances','Finanzas','Finances','Finanze','Finanzen'],
 ['fin_bal','Saldo em caixa','Cash balance','Saldo en caja','Trésorerie','Saldo di cassa','Kontostand'],
 ['fin_in','Receitas','Income','Ingresos','Recettes','Entrate','Einnahmen'],
 ['fin_out','Despesas','Expenses','Gastos','Dépenses','Uscite','Ausgaben'],
 ['fin_net','Resultado da temporada','Season result','Resultado de la temporada','Résultat de la saison','Risultato stagionale','Saisonergebnis'],
 ['fin_wbill','Folha salarial','Wage bill','Masa salarial','Masse salariale','Monte ingaggi','Gehaltskosten'],
 ['fin_month','/mês','/month','/mes','/mois','/mese','/Monat'],
 ['fin_week','/semana','/week','/semana','/semaine','/settimana','/Woche'],
 ['fin_year','/ano','/year','/año','/an','/anno','/Jahr'],
 ['fin_v_sum','Resumo','Summary','Resumen','Résumé','Riepilogo','Übersicht'],
 ['fin_v_led','Extrato','Transactions','Movimientos','Opérations','Movimenti','Buchungen'],
 ['fin_v_prz','Premiações','Prize money','Premios','Primes','Premi','Prämien'],
 ['fin_v_wag','Salários','Wages','Salarios','Salaires','Stipendi','Gehälter'],
 ['fin_c_tv','Direitos de TV','TV rights','Derechos de TV','Droits TV','Diritti TV','TV-Gelder'],
 ['fin_c_gate','Bilheteria','Matchday','Taquilla','Billetterie','Botteghino','Ticketing'],
 ['fin_c_prize','Premiações','Prize money','Premios','Primes','Premi','Prämien'],
 ['fin_c_com','Patrocínios e comercial','Sponsorship & commercial','Patrocinios y comercial','Sponsoring et commercial','Sponsor e commerciale','Sponsoring & Vermarktung'],
 ['fin_c_sale','Venda de jogadores','Player sales','Venta de jugadores','Ventes de joueurs','Cessioni','Spielerverkäufe'],
 ['fin_c_wage','Salários','Wages','Salarios','Salaires','Stipendi','Gehälter'],
 ['fin_c_travel','Viagens (jogos fora)','Travel (away games)','Viajes (partidos fuera)','Déplacements (extérieur)','Trasferte','Reisekosten (Auswärts)'],
 ['fin_c_ops','Operação do estádio','Stadium operations','Operación del estadio','Exploitation du stade','Gestione dello stadio','Stadionbetrieb'],
 ['fin_c_staff','Estrutura e staff','Staff & facilities','Estructura y staff','Staff et infrastructures','Staff e strutture','Personal & Infrastruktur'],
 ['fin_c_buy','Compra de jogadores','Player purchases','Compra de jugadores','Achats de joueurs','Acquisti','Spielerkäufe'],
 ['fin_e_gate','Bilheteria · {0} em casa · {1}','Gate receipts · home vs {0} · {1}','Taquilla · {0} en casa · {1}','Billetterie · {0} à domicile · {1}','Incasso · {0} in casa · {1}','Ticketing · Heimspiel gegen {0} · {1}'],
 ['fin_e_ops','Operação do jogo em casa · {0}','Home match operations · {0}','Operación del partido en casa · {0}','Organisation du match à domicile · {0}','Organizzazione gara in casa · {0}','Spielbetrieb Heimspiel · {0}'],
 ['fin_e_travel','Viagem · {0} fora · {1}','Travel · away at {0} · {1}','Viaje · {0} fuera · {1}','Déplacement · {0} à l’extérieur · {1}','Trasferta · {0} fuori · {1}','Reise · auswärts bei {0} · {1}'],
 ['fin_e_neutral','Final em campo neutro · {0}','Final at a neutral venue · {0}','Final en campo neutral · {0}','Finale sur terrain neutre · {0}','Finale in campo neutro · {0}','Finale auf neutralem Platz · {0}'],
 ['fin_e_wage','Salários · {0}','Wages · {0}','Salarios · {0}','Salaires · {0}','Stipendi · {0}','Gehälter · {0}'],
 ['fin_e_tv','Direitos de TV · parcela de {0}','TV rights · {0} instalment','Derechos de TV · cuota de {0}','Droits TV · versement de {0}','Diritti TV · rata di {0}','TV-Gelder · Rate {0}'],
 ['fin_e_com','Patrocínios e comercial · {0}','Sponsorship & commercial · {0}','Patrocinios y comercial · {0}','Sponsoring et commercial · {0}','Sponsor e commerciale · {0}','Sponsoring & Vermarktung · {0}'],
 ['fin_e_staff','Estrutura, base e staff · {0}','Staff, academy & facilities · {0}','Estructura, cantera y staff · {0}','Staff, formation et infrastructures · {0}','Staff, vivaio e strutture · {0}','Personal, Nachwuchs & Anlagen · {0}'],
 ['fin_e_merit','Premiação por posição · {0}º na {1}','Merit payment · {0} in {1}','Premio por posición · {0}º en {1}','Prime au classement · {0}e en {1}','Premio piazzamento · {0}º in {1}','Platzierungsprämie · Platz {0} in {1}'],
 ['fin_e_st','Cota de participação · {0}','Starting fee · {0}','Cuota de participación · {0}','Prime de participation · {0}','Quota di partecipazione · {0}','Startprämie · {0}'],
 ['fin_e_vp','Pilar de valor · {0}','Value pillar · {0}','Pilar de valor · {0}','Pilier valeur · {0}','Pilastro valore · {0}','Wertsäule · {0}'],
 ['fin_e_w','Vitória na fase de liga · {0}','League-phase win · {0}','Victoria en la fase liga · {0}','Victoire en phase de ligue · {0}','Vittoria nella fase campionato · {0}','Sieg in der Ligaphase · {0}'],
 ['fin_e_d','Empate na fase de liga · {0}','League-phase draw · {0}','Empate en la fase liga · {0}','Nul en phase de ligue · {0}','Pareggio nella fase campionato · {0}','Remis in der Ligaphase · {0}'],
 ['fin_e_rank','Bônus de classificação · {0}º · {1}','Ranking bonus · {0} · {1}','Bono por clasificación · {0}º · {1}','Prime de classement · {0}e · {1}','Bonus classifica · {0}º · {1}','Ranglistenbonus · Platz {0} · {1}'],
 ['fin_e_rd','Classificação: {0} · {1}','Qualified: {0} · {1}','Clasificación: {0} · {1}','Qualification : {0} · {1}','Qualificazione: {0} · {1}','Erreicht: {0} · {1}'],
 ['fin_e_win','Título · {0}','Title · {0}','Título · {0}','Titre · {0}','Titolo · {0}','Titel · {0}'],
 ['fin_e_ru','Vice-campeão · {0}','Runners-up · {0}','Subcampeón · {0}','Finaliste · {0}','Secondo posto · {0}','Finalist · {0}'],
 ['fin_e_sfl','Semifinalista · {0}','Semi-finalist · {0}','Semifinalista · {0}','Demi-finaliste · {0}','Semifinalista · {0}','Halbfinalist · {0}'],
 ['fin_e_entry','Participação · {0}','Entry · {0}','Participación · {0}','Participation · {0}','Partecipazione · {0}','Teilnahme · {0}'],
 ['fin_e_buy','Compra · {0}','Signing · {0}','Fichaje · {0}','Achat · {0}','Acquisto · {0}','Transfer · {0}'],
 ['fin_e_sale','Venda · {0}','Sale · {0}','Venta · {0}','Vente · {0}','Cessione · {0}','Verkauf · {0}'],
 ['fin_e_tr','Transferências e acordos','Transfers & agreements','Traspasos y acuerdos','Transferts et accords','Trasferimenti e accordi','Transfers & Vereinbarungen'],
 ['fin_n_prize','O clube recebe {0} · {1}.','The club receives {0} · {1}.','El club recibe {0} · {1}.','Le club reçoit {0} · {1}.','Il club incassa {0} · {1}.','Der Klub erhält {0} · {1}.'],
 ['fin_n_neg','Diretoria preocupada: o caixa do clube está negativo.','Board concerned: the club is in the red.','Directiva preocupada: la caja del club está en negativo.','Direction inquiète : les caisses sont dans le rouge.','Dirigenza preoccupata: le casse sono in rosso.','Vorstand besorgt: Der Klub ist im Minus.'],
 ['fin_p_reach','Chegar: {0}','Reaching: {0}','Llegar: {0}','Atteindre : {0}','Raggiungere: {0}','Erreichen: {0}'],
 ['fin_p_got','recebido','earned','cobrado','perçu','incassato','erhalten'],
 ['fin_p_total','Total recebido na competição','Total earned in this competition','Total cobrado en la competición','Total perçu dans la compétition','Totale incassato nella competizione','Gesamt in diesem Wettbewerb'],
 ['fin_p_pos','Premiação por posição na liga (fim da temporada)','League merit payment (end of season)','Premio por posición en liga (fin de temporada)','Prime au classement (fin de saison)','Premio per piazzamento (fine stagione)','Platzierungsprämie (Saisonende)'],
 ['fin_p_now','Posição atual: {0}º → {1}','Current position: {0} → {1}','Posición actual: {0}º → {1}','Position actuelle : {0}e → {1}','Posizione attuale: {0}º → {1}','Aktueller Platz: {0} → {1}'],
 ['fin_p_est','valores estimados','estimated values','valores estimados','valeurs estimées','valori stimati','geschätzte Werte'],
 ['fin_p_src','valores oficiais 2025/26','official 2025/26 figures','valores oficiales 2025/26','montants officiels 2025/26','importi ufficiali 2025/26','offizielle Werte 2025/26'],
 ['fin_p_st','Cota de participação','Starting fee','Cuota de participación','Prime de participation','Quota di partecipazione','Startprämie'],
 ['fin_p_w','Por vitória','Per win','Por victoria','Par victoire','Per vittoria','Pro Sieg'],
 ['fin_p_d','Por empate','Per draw','Por empate','Par nul','Per pareggio','Pro Remis'],
 ['fin_p_rank','Por posição na fase de liga (36º → 1º)','By league-phase ranking (36th → 1st)','Por posición en la fase liga (36º → 1º)','Par classement en phase de ligue (36e → 1er)','Per posizione nella fase campionato (36º → 1º)','Nach Platz in der Ligaphase (36. → 1.)'],
 ['fin_p_top','Top 8 / 9º–16º','Top 8 / 9th–16th','Top 8 / 9º–16º','Top 8 / 9e–16e','Top 8 / 9º–16º','Top 8 / Platz 9–16'],
 ['fin_p_vp','Pilar de valor (pelo coeficiente)','Value pillar (by coefficient)','Pilar de valor (por coeficiente)','Pilier valeur (coefficient)','Pilastro valore (coefficiente)','Wertsäule (Koeffizient)'],
 ['fin_p_winb','Campeão','Winner','Campeón','Vainqueur','Vincitore','Sieger'],
 ['fin_p_ru','Vice','Runner-up','Subcampeón','Finaliste','Secondo','Finalist'],
 ['fin_p_sfl','Eliminado na semifinal','Semi-final loser','Eliminado en semifinal','Éliminé en demi-finale','Eliminato in semifinale','Halbfinal-Verlierer'],
 ['fin_p_entry','Participação','Entry','Participación','Participation','Partecipazione','Teilnahme'],
 ['fin_p_tv','TV: parcela fixa de {0} por temporada, paga de agosto a maio','TV: fixed share of {0} per season, paid August to May','TV: cuota fija de {0} por temporada, pagada de agosto a mayo','TV : part fixe de {0} par saison, versée d’août à mai','TV: quota fissa di {0} a stagione, pagata da agosto a maggio','TV: Fester Anteil von {0} pro Saison, gezahlt August bis Mai'],
 ['fin_next','Próximos pagamentos','Upcoming payments','Próximos pagos','Prochains paiements','Prossimi pagamenti','Nächste Zahlungen'],
 ['fin_nx','{0} em {1}','{0} on {1}','{0} el {1}','{0} le {1}','{0} il {1}','{0} am {1}'],
 ['fin_empty','Nenhuma movimentação ainda.','No transactions yet.','Aún no hay movimientos.','Aucune opération pour l’instant.','Nessun movimento ancora.','Noch keine Buchungen.'],
 ['fin_home','Saldo {0} · temporada {1}','Balance {0} · season {1}','Saldo {0} · temporada {1}','Solde {0} · saison {1}','Saldo {0} · stagione {1}','Kontostand {0} · Saison {1}'],
 ['fin_lastm','Último jogo: {0}','Last game: {0}','Último partido: {0}','Dernier match : {0}','Ultima gara: {0}','Letztes Spiel: {0}'],
 ['fin_bud','O saldo em caixa é o seu orçamento para contratar.','Your cash balance is your transfer budget.','El saldo en caja es tu presupuesto para fichar.','La trésorerie est votre budget transferts.','Il saldo di cassa è il tuo budget per il mercato.','Der Kontostand ist dein Transferbudget.'],
 ['sv39T','Saves','Saves','Partidas guardadas','Sauvegardes','Salvataggi','Spielstände'],
 ['sv39New','Novo save','New save','Nueva partida','Nouvelle sauvegarde','Nuovo salvataggio','Neuer Spielstand'],
 ['sv39NewSub','Começa outra carreira sem apagar as outras','Start another career without deleting the others','Empieza otra carrera sin borrar las demás','Commencez une autre carrière sans effacer les autres','Inizia un’altra carriera senza cancellare le altre','Starte eine weitere Karriere, ohne die anderen zu löschen'],
 ['sv39Load','Carregar','Load','Cargar','Charger','Carica','Laden'],
 ['sv39Cont','Continuar','Continue','Continuar','Continuer','Continua','Weiter'],
 ['sv39Del','Excluir','Delete','Eliminar','Supprimer','Elimina','Löschen'],
 ['sv39DelQ','Excluir o save “{0}”? Isso não pode ser desfeito.','Delete the save “{0}”? This cannot be undone.','¿Eliminar la partida «{0}»? No se puede deshacer.','Supprimer la sauvegarde « {0} » ? C’est définitif.','Eliminare il salvataggio “{0}”? Non si può annullare.','Spielstand „{0}“ löschen? Das kann nicht rückgängig gemacht werden.'],
 ['sv39DelQ1','Excluir o save “{0}”?','Delete the save “{0}”?','¿Eliminar la partida «{0}»?','Supprimer la sauvegarde « {0} » ?','Eliminare il salvataggio “{0}”?','Spielstand „{0}“ löschen?'],
 ['sv39DelD','A carreira inteira será apagada e isso não pode ser desfeito.','The whole career will be erased and this cannot be undone.','Se borrará toda la carrera y no se puede deshacer.','Toute la carrière sera effacée, c’est définitif.','L’intera carriera verrà cancellata e non si può annullare.','Die ganze Karriere wird gelöscht. Das kann nicht rückgängig gemacht werden.'],
 ['sv39On','Em uso','Active','En uso','En cours','In uso','Aktiv'],
 ['sv39At','Salvo em {0}','Saved {0}','Guardada el {0}','Sauvegardé le {0}','Salvato il {0}','Gespeichert {0}'],
 ['sv39Empty','Nenhum save ainda. Crie o primeiro!','No saves yet. Create your first one!','Aún no hay partidas. ¡Crea la primera!','Aucune sauvegarde. Créez la première !','Nessun salvataggio. Crea il primo!','Noch keine Spielstände. Erstelle den ersten!'],
 ['sv39N','{0} saves','{0} saves','{0} partidas','{0} sauvegardes','{0} salvataggi','{0} Spielstände'],
 ['sv39N1','1 save','1 save','1 partida','1 sauvegarde','1 salvataggio','1 Spielstand'],
 ['sv39Season','Temporada {0}','Season {0}','Temporada {0}','Saison {0}','Stagione {0}','Saison {0}'],
 ['sv39Pos','{0}º na liga','#{0} in the league','{0}º en la liga','{0}e du championnat','{0}º in campionato','Platz {0} in der Liga'],
 ['sv39Err','Não foi possível salvar: falta espaço no aparelho.','Could not save: the device is out of space.','No se pudo guardar: falta espacio en el dispositivo.','Impossible d’enregistrer : espace insuffisant.','Impossibile salvare: spazio insufficiente.','Speichern fehlgeschlagen: zu wenig Speicher.'],
 ['sv39Wait','Abrindo save…','Opening save…','Abriendo partida…','Ouverture…','Apertura…','Wird geladen…'],
 ['sv39Titles','{0} títulos','{0} titles','{0} títulos','{0} titres','{0} titoli','{0} Titel'],
 ['sv39Fired','Sem clube','No club','Sin club','Sans club','Senza club','Ohne Klub']
].forEach(a=>{if(!DICT[a[0]])K(...a)});

/* ================= 1. CENTRAL: ARTILHARIA DA PRÓXIMA COMPETIÇÃO ================= */
// próximo jogo do clube: liga, copa/competição europeia (motor da Champions) ou seleção
function nextComp(C){const L=C&&C.L;if(!L||L.done)return null;const nd=L.dates[L.round];let cm=null,ne=null;
 try{cm=typeof myClEv==='function'&&!(C.k==='mc'&&mc&&mc.fired)?myClEv(L):null}catch(e){}
 try{ne=C.k==='pc'&&typeof myNatEv==='function'?myNatEv(L):null}catch(e){}
 const c=[];if(nd)c.push({d:nd,k:'lg',o:2});if(cm&&cm.e)c.push({d:cm.e.d,k:'cl',c:compOfEv(cm.e),o:1});if(ne)c.push({d:ne.d,k:'nat',o:0});
 c.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.o-b.o);return c[0]||null}
function nextCompInfo(C,nc){const L=C.L;
 if(!nc||nc.k==='lg'){const lg=L.lg||'pl',Lg=LEAGUES[lg];return{name:Lg.n,logo:Lg.logo}}
 if(nc.k==='cl')return{name:compName(nc.c,L),logo:compLogo(nc.c,L)};
 return{name:t('natTop',hubToday(L).slice(0,4)).split('·')[0].trim(),logo:null}}
function nextCompTop(C,nc,kind,n){const L=C.L,w=L.w;
 if(nc.k==='cl'){try{return withComp(L,nc.c,()=>clTop(w,L.cl.teams,kind,n))}catch(e){return[]}}
 if(nc.k==='nat'){try{return natTop(w,hubToday(L).slice(0,4),kind,n)}catch(e){return[]}}
 return null}
{const _h=TABF.home;TABF.home=C=>{if(!C||!['pc','mc','liga'].includes(C.k))return _h(C);
 let nc=null;try{nc=nextComp(C)}catch(e){}
 let r;if(nc&&nc.k!=='lg'){const _t=topOf;topOf=function(L,kind,n,lg){if(L===C.L&&(kind==='g'||kind==='a')&&n===5){const x=nextCompTop(C,nc,kind,n);if(x)return x}return _t.apply(this,arguments)};try{r=_h(C)}finally{topOf=_t}}
 else r=_h(C);
 try{if(r&&r.b){const I=nextCompInfo(C,nc),tag=`<em class="hcmp">${I.logo?`<img src="logos/${I.logo}.png" alt="">`:ico('flag')}${esc(I.name)}</em>`;
  for(const k of['topScorers','topAssists'])r.b=r.b.replace(`<h4>${t(k)}</h4>`,`<h4>${t(k)}${tag}</h4>`)}}catch(e){}
 // botão grande de gestão na tela inicial (técnico e modo Liga)
 try{if(r&&r.b&&(C.k==='liga'||(C.k==='mc'&&mc&&!mc.fired))){const bt=btn(t('tm39Btn'),'tmHub',{cls:'tmgoh w',ico:'tactic',sub:t('tm39Sub'),chev:true});
  let i=-1,n=0;r.b.replace(/<\/section>/g,(m,off)=>{n++;if(n===2)i=off;return m});if(i>0)r.b=r.b.slice(0,i)+bt+r.b.slice(i)}}catch(e){}
 return r}}
ACT.tmHub=()=>{const k=HB.k;if(k==='mc')openHub('mc','tactic');else if(k==='liga')openHub('liga','xi')};

/* ================= 2. GESTÃO DO TIME ================= */
/* ---------- 2a. arrastar cartinhas: banco → campo troca (substituição), campo → campo troca posição ---------- */
let TDG=null,TDG_SUP=0;
function tdgCell(x,y){const el=document.elementFromPoint(x,y);return el&&el.closest?el.closest('.tmv.ed .tmc'):null}
document.addEventListener('pointerdown',e=>{if(e.button>0)return;const c=e.target.closest&&e.target.closest('.tmv.ed .tmc');if(!c||!c.dataset.v)return;
 TDG={el:c,id:e.pointerId,x0:e.clientX,y0:e.clientY,v:c.dataset.v,bench:c.classList.contains('b'),drag:false,t0:performance.now(),g:null,over:null}},true);
function tdgStart(D,e){D.drag=true;const r=D.el.getBoundingClientRect(),w=D.el.querySelector('.tmcw')||D.el;const g=document.createElement('div');g.className='tdg';
 g.innerHTML=w.innerHTML;g.style.width=r.width+'px';g.style.height=r.height+'px';D.dx=e.clientX-r.left;D.dy=e.clientY-r.top;document.body.appendChild(g);D.g=g;
 D.el.classList.add('tdsrc');document.body.classList.add('tmdrag');try{navigator.vibrate&&navigator.vibrate(8)}catch(x){}}
function tdgMove(D,e){if(!D.g)return;D.g.style.transform=`translate(${e.clientX-D.dx}px,${e.clientY-D.dy}px) scale(1.12)`;
 const c=tdgCell(e.clientX,e.clientY),tg=c&&c!==D.el&&!(D.bench&&c.classList.contains('b'))?c:null;if(tg!==D.over){if(D.over)D.over.classList.remove('dropt');D.over=tg;if(tg)tg.classList.add('dropt')}}
function tdgEnd(D,ok){if(D.g)D.g.remove();if(D.over)D.over.classList.remove('dropt');if(D.el)D.el.classList.remove('tdsrc');document.body.classList.remove('tmdrag');
 if(!ok||!D.drag||!D.over)return;const a=D.v,b=D.over.dataset.v;if(!a||!b||a===b)return;TDG_SUP=performance.now();
 const[z]=a.split(':'),[z2]=b.split(':');if(z==='b'&&z2==='b')return;
 const[za,ia]=a.split(':');TMS.sel={z:za,i:+ia};TMS.role=null;try{ACT.tmSel(b)}catch(x){console.error(x)}}
document.addEventListener('pointermove',e=>{const D=TDG;if(!D||e.pointerId!==D.id)return;const dx=e.clientX-D.x0,dy=e.clientY-D.y0;
 if(!D.drag){if(Math.hypot(dx,dy)<9)return;if(D.bench&&Math.abs(dx)>Math.abs(dy)*1.15&&performance.now()-D.t0<320){TDG=null;return}tdgStart(D,e)}
 tdgMove(D,e);if(e.cancelable)e.preventDefault()},{capture:true,passive:false});
document.addEventListener('pointerup',e=>{const D=TDG;if(!D||e.pointerId!==D.id)return;TDG=null;if(D.drag){tdgEnd(D,true);e.preventDefault()}},true);
document.addEventListener('pointercancel',e=>{const D=TDG;if(!D||e.pointerId!==D.id)return;TDG=null;tdgEnd(D,false)},true);
// o toque que termina o arrasto não vira um clique de seleção
addEventListener('click',e=>{if(performance.now()-TDG_SUP<450&&e.target.closest&&e.target.closest('.tmv')){e.stopImmediatePropagation();e.preventDefault()}},true);
// dica de arrastar embaixo do banco
{const _h=tmHTML;tmHTML=function(m){let h=_h(m);try{if(m.edit&&m.bench&&m.bench.length)h=h.replace('<div class="tmbl">',`<small class="tmdh">↕ ${t('tm39Drag')}</small><div class="tmbl">`)}catch(e){}return h}}

/* ---------- 2b. gestão nos modos sem carreira: Champions, Copa, Eliminatórias e Amistoso ---------- */
let PREF_W=null,TM_USE=null;
function prefStore(team,make){S.tprefs=S.tprefs||{};const code=TEAMS[team]&&TEAMS[team].s;if(!code)return{};if(!S.tprefs[code]){if(!make)return null;S.tprefs[code]={}}return S.tprefs[code]}
function prefCtx(k){try{
 if(k==='ucl'&&camp&&camp.mode==='ucl'){const w=camp.w,team=camp.team;return{k,team,w,pool:clubIds(w,team),form:clubForm(team)}}
 if(k==='wc'&&typeof WCX!=='undefined'&&WCX&&WCX.C){const C=WCX.C,w=WCX.w,team=C.team,code=TEAMS[team].s;return{k,team,w,pool:(C.sq[code]||[]).filter(id=>w.pl[id]&&!(C.sus&&C.sus[id]&&C.sus[id].b>0)),form:NAT_FORM}}
 if(k==='wq'&&camp&&camp.mode==='wq'){const w=camp.w,code=wqMe(camp),team=wqI(code);return{k,team,w,pool:pickSquad(w,code,null).map(x=>x.id),form:NAT_FORM}}
 if(k==='kick'){const team=SU.team,T=TEAMS[team],w=PREF_W||(PREF_W=newWorld());if(T.g)return{k,team,w,pool:clubIds(w,team),form:clubForm(team)};return{k,team,w,pool:pickSquad(w,T.s,null).map(x=>x.id),form:NAT_FORM}}
 }catch(e){console.error(e)}return null}
// titulares salvos que ainda servem (os que saíram, estão suspensos ou machucados dão lugar ao melhor disponível)
function prefMerge(w,pool,plan,def){const set=new Set(pool),used=new Set(),out=new Array(11).fill(null);
 const ok=id=>id!=null&&set.has(id)&&w.pl[id]&&!(w.pl[id].inj>0);
 plan.forEach((id,i)=>{if(ok(id)&&!used.has(id)){out[i]=id;used.add(id)}});
 for(let i=0;i<11;i++){if(out[i]!=null)continue;const d=def[i];if(d!=null&&!used.has(d)){out[i]=d;used.add(d);continue}const x=def.find(id=>id!=null&&!used.has(id))||pool.find(id=>!used.has(id)&&w.pl[id]);if(x!=null){out[i]=x;used.add(x)}}
 return out}
function prefSlots(P,st,form){const def=pickXI(P.w,P.team,form,{ids:P.pool});if(st&&st.slots&&st.slots.length===11)return prefMerge(P.w,P.pool,st.slots,def);return def}
function prefModel(){const P=TMS.pctx,{w,team,pool}=P,TT=TEAMS[team],st=prefStore(team)||{};
 const form=st.form&&FORMS[st.form]&&st.form!=='MC'?st.form:P.form,F=FORMS[form],ids=prefSlots(P,st,form),xs=new Set(ids);
 const xi=ids.map(id=>id!=null?tmPW(w,id,TT,null):null),bench=pool.filter(id=>!xs.has(id)&&w.pl[id]).sort((a,b)=>lineOf(pbase(w,a).pos)-lineOf(pbase(w,b).pos)||w.pl[b].o-w.pl[a].o).map(id=>tmPW(w,id,TT,null));
 return{src:'pref',edit:true,team,kit:{c1:TT.c1,c2:TT.c2,s:TT.s,logo:TT.logo,kit:TT.kit},form,pts:F,xi,bench,subs:null,tac:st.tac||tacOf(st.style||'bal'),style:st.style||'bal',
  roles:{...tmAutoRoles(xi.filter(Boolean)),...(st.roles||{})},ins:st.ins||{},w}}
{const _m=tmModel;tmModel=function(){if(TMS.src==='pref'&&TMS.pctx)return prefModel();return _m()}}
const PREF_OPS={
 save(m,fn){const st=prefStore(m.team,true);fn(st);persist()},
 ids(m){return m.xi.map(P=>P&&P.id)},
 swapX(m,i,j){if(i===j)return;const s=this.ids(m);[s[i],s[j]]=[s[j],s[i]];this.save(m,st=>{st.slots=s;st.form=m.form})},
 swapB(m,i,bi){const B=m.bench[bi];if(!B)return;const s=this.ids(m);s[i]=B.id;this.save(m,st=>{st.slots=s;st.form=m.form})},
 form(m,f){if(!FORMS[f])return;const w=m.w,ids=this.ids(m).filter(x=>x!=null),fit=tmRefit(ids,FORMS[f],id=>pbase(w,id).pos,id=>w.pl[id].o).map(x=>x==null?null:x);this.save(m,st=>{st.form=f;st.slots=fit})},
 auto(m){const P=TMS.pctx;this.save(m,st=>{st.slots=pickXI(P.w,P.team,m.form,{ids:P.pool});st.form=m.form})},
 tacAll(m,tac,s){this.save(m,st=>{st.tac={...tac};if(s)st.style=s})},
 role(m,r,key){this.save(m,st=>{(st.roles=st.roles||{})[r]=key})},
 ins(m,key,f,v){this.save(m,st=>{st.ins=st.ins||{};st.ins[key]={...(st.ins[key]||{}),[f]:+v}})}};
for(const k of['swapX','swapB','form','auto','tacAll','role','ins']){const f=TMA[k];TMA[k]=function(m,...a){if(m&&m.src==='pref')return PREF_OPS[k](m,...a);return f.call(this,m,...a)}}
function prefOvRender(){let el=$('tmov');if(!el){document.body.insertAdjacentHTML('beforeend','<div id="tmov"></div>');el=$('tmov')}const m=tmModel(),T=TEAMS[m.team];
 el.innerHTML=`<div class="tmhd"><span class="crx">${chip(T)}</span><b>${esc(tn(m.team))}</b><small>${t('tm39Btn')}</small><button class="btn p tmok" data-act="tmClose">${ico('check')}<span class="tx">${t('tmDone')}</span></button></div>${tmHTML(m)}`}
{const _r=tmRefresh;tmRefresh=function(){if(TMS.ctx==='pov')return prefOvRender();return _r()}}
ACT.tmPref=v=>{const P=prefCtx(v);if(!P){toast(t('noGames'));return}TMS={sel:null,tab:'sq',role:null,ctx:'pov',src:'pref',pctx:P};document.body.classList.add('tmopen');prefOvRender()};
{const _c=ACT.tmClose;ACT.tmClose=(...a)=>{
 if(TMS.ctx==='pov'){const el=$('tmov');if(el)el.remove();document.body.classList.remove('tmopen');TMS={sel:null,tab:'sq',role:null,ctx:'hub',src:null};toast(t('tm39Saved'));
  try{if(typeof RER==='function'&&!document.querySelector('#ui [data-act=tspin]'))RER()}catch(e){}return}
 // antes do jogo, nos modos sem carreira: a escalação mexida fica guardada para os próximos jogos
 try{if(TMS.back==='kit'&&M&&!M.demo){const st=tmStoreMatch(M);if(st&&st.k==='pref'){const T=M.teams[0],F=FORMS[T.fk],eq=(a,b)=>Math.abs(a-b)<1e-6;
  if(F){const sl=F.map(f=>{const p=M.tp[0].find(q=>!q.off&&q._b&&eq(q._b.kx,f[0])&&eq(q._b.ky,f[1])&&eq(q._b.bx,f[2]));return p?p.pid:null});
   if(sl.every(x=>x!=null)&&new Set(sl).size===11){st.o.slots=sl;st.o.form=T.fk;persist()}}}}}catch(e){console.error(e)}
 return _c(...a)}}
// os jogos desses modos usam a escalação salva
{const _p=pickXI;pickXI=function(w,club,formKey,opt={}){
 if(TM_USE&&club===TM_USE.team&&!(opt&&opt.force)){try{const st=prefStore(club);if(st&&st.slots&&st.slots.length===11){const form=st.form&&FORMS[st.form]?st.form:formKey,pool=(opt&&opt.ids)||clubIds(w,club);
  const def=_p(w,club,form,opt||{});return prefMerge(w,pool,st.slots,def)}}catch(e){console.error(e)}}
 return _p(w,club,formKey,opt)}}
function tmUseWrap(name,cond,team){const f=ACT[name];if(typeof f!=='function')return;ACT[name]=(...a)=>{let tm=null;try{if(cond())tm=team()}catch(e){}if(tm==null)return f(...a);const prev=TM_USE;TM_USE={team:tm};try{return f(...a)}finally{TM_USE=prev}}}
tmUseWrap('start',()=>SU.mode==='amistoso',()=>SU.team);
tmUseWrap('clPlay',()=>HB.k==='ucl'&&camp&&camp.mode==='ucl',()=>camp.team);
tmUseWrap('wcPlay',()=>typeof WCX!=='undefined'&&WCX&&WCX.C,()=>WCX.C.team);
tmUseWrap('wqPlay',()=>camp&&camp.mode==='wq',()=>wqI(wqMe(camp)));
// em campo: cada titular na posição exata da formação salva
{const _nm=newMatch;newMatch=function(t0,t1,opt={}){const m=_nm(t0,t1,opt);try{if(m&&!m.demo&&!m.pro&&!m.spect){const st=tmStoreMatch(m);
 if(st&&st.k==='pref'&&st.o.form&&FORMS[st.o.form]&&st.o.slots&&st.o.slots.length===11){const F=FORMS[st.o.form],tp=m.tp[0],hit=tp.filter((p,i)=>p.pid===st.o.slots[i]).length;
  if(tp.length===11&&hit>=8){tp.forEach((p,i)=>{tmSetSlot(p,F[i]);p.npos=slotPos(F[i])===p.pos?p.npos:p.npos});const T=m.teams[0];T.fk=st.o.form;T.form=F;tmApplyIns(m,0)}}}}catch(e){console.error(e)}return m}}
// botão de gestão nas telas iniciais dos modos e na escolha de uniforme
function tmGoMode(){const u=ui;if(!u||u.querySelector('.scr.hub'))return null;
 if(HB.k==='ucl'&&camp&&camp.mode==='ucl'&&u.querySelector('[data-act=clTab]'))return'ucl';
 if(HB.k==='wc'&&typeof WCX!=='undefined'&&WCX&&u.querySelector('[data-act=wcTab]'))return'wc';
 if(camp&&camp.mode==='wq'&&u.querySelector('[data-act=wqTab]'))return'wq';
 if(SU.mode==='amistoso'&&u.querySelector('[data-act=tspin]')&&u.querySelector('[data-act=start]'))return'kick';return null}
function tmGoInject(){const k=tmGoMode();if(!k)return;const play=ui.querySelector('[data-act=wcPlay],[data-act=wqPlay],[data-act=clPlay],#ui [data-act=start]');
 if(play&&!ui.querySelector('.tmgob')){const full=k==='kick'||k==='wc'||k==='ucl',h=`<button class="btn tmgob ${full?'w':''}" data-act="tmPref" data-v="${k}">${ico('tactic')}<span class="tx">${t(full?'tm39Btn':'tm39Short')}<small>${t('tm39Sub')}</small></span></button>`;
  if(k==='kick')play.insertAdjacentHTML('beforebegin',h);else if((k==='wc'||k==='ucl')&&play.parentElement&&play.parentElement!==ui)play.parentElement.insertAdjacentHTML('afterend',h);else play.insertAdjacentHTML('afterend',h);return}
 const bar=ui.querySelector('.bar');if(bar&&!bar.querySelector('.tmgo')){const ref=bar.querySelector('.musbar')||bar.lastElementChild;const h=`<button class="tmgo" data-act="tmPref" data-v="${k}">${ico('tactic')}<span>${t('tm39Short')}</span></button>`;if(ref)ref.insertAdjacentHTML('beforebegin',h);else bar.insertAdjacentHTML('beforeend',h)}}
{const _s=ksRender;ksRender=function(...a){const r=_s(...a);try{const b=document.querySelector('#kitsel [data-act=ksLineup] .tx');if(b&&M&&!M.pro&&!M.spect&&HB.k!=='pc')b.textContent=t('tm39Btn')}catch(e){}return r}}

/* ================= 3. FINANÇAS DO CLUBE (CARREIRA DE TÉCNICO) ================= */
const FX_GBP=1.17;
// premiações oficiais da UEFA 2025/26 (circular da UEFA): cota, vitória, empate, parcela por posição na fase de liga, bônus top 8/16 e mata-mata
const UEFA_PZ={cl:{st:18.62e6,w:2.1e6,d:.7e6,sh:275e3,t8:2e6,t16:1e6,po:1e6,r16:11e6,qf:12.5e6,sf:15e6,f:18.5e6,win:6.5e6,vp:[6e6,32e6]},
 el:{st:4.31e6,w:450e3,d:150e3,sh:75e3,t8:600e3,t16:300e3,po:300e3,r16:1.75e6,qf:2.5e6,sf:4.2e6,f:7e6,win:6e6,vp:[1e6,5e6]},
 ecl:{st:3.17e6,w:400e3,d:133e3,sh:28e3,t8:400e3,t16:200e3,po:200e3,r16:800e3,qf:1.3e6,sf:2.5e6,f:4e6,win:3e6,vp:[.3e6,1.5e6]}};
// copas nacionais: chegar em cada fase, final (campeão/vice) e eliminado na semi. FA Cup, DFB-Pokal, Coppa Italia e Copa del Rey com valores reais
const CUP_PZ={en:{entry:0,r16:248.5e3*FX_GBP,qf:238.5e3*FX_GBP,sf:477e3*FX_GBP,f:1.06e6*FX_GBP,win:2.12e6*FX_GBP,ru:1.06e6*FX_GBP,sfl:530e3*FX_GBP},
 de:{entry:635658,r16:847544,qf:1695088,sf:3390175,f:0,win:4.32e6,ru:2.88e6,sfl:0},
 it:{entry:0,r16:.4e6,qf:.8e6,sf:1.6e6,f:0,win:4.3e6,ru:1.8e6,sfl:0},
 es:{entry:90e3,r16:135e3,qf:225e3,sf:450e3,f:0,win:300e3,ru:100e3,sfl:0},
 fr:{entry:50e3,r16:100e3,qf:200e3,sf:400e3,f:0,win:800e3,ru:400e3,sfl:0,est:1},
 nl:{entry:30e3,r16:60e3,qf:120e3,sf:240e3,f:0,win:500e3,ru:250e3,sfl:0,est:1},
 pt:{entry:25e3,r16:50e3,qf:100e3,sf:250e3,f:0,win:1e6,ru:500e3,sfl:0,est:1}};
const LG_CTRY={pl:'en',ch:'en',ll:'es',ll2:'es',de:'de',de2:'de',it:'it',it2:'it',l1:'fr',l2:'fr',nl:'nl',nl2:'nl',pt:'pt'};
// TV por liga: parcela fixa por temporada, mérito pela posição e extra pelo tamanho do clube (audiência/jogos na TV)
// Premier League 2024/25: £96,9 mi iguais + £2,655 mi por posição (20× para o campeão)
const LG_TV={pl:{eq:96.9e6*FX_GBP,per:2.655e6*FX_GBP,soc:[9e6*FX_GBP,25e6*FX_GBP]},
 ll:{eq:40e6,pct:[17,15,13,11,10,9,8,7,6,5,4,3,2.5,2,1.5,1.25,1,.75,.5,.25],pool:200e6,soc:[2e6,60e6]},
 de:{eq:30e6,lin:30e6,soc:[0,23e6]},it:{eq:37.5e6,lin:16e6,soc:[0,17e6]},l1:{eq:8e6,lin:12e6,soc:[0,10e6]},nl:{eq:3e6,lin:5e6,soc:[0,4e6]},pt:{eq:3e6,lin:2e6,soc:[0,37e6]},
 ch:{eq:9e6,lin:2e6,soc:[0,3e6]},ll2:{eq:5e6,lin:1e6,soc:[0,3e6]},de2:{eq:11e6,lin:4e6,soc:[0,3e6]},l2:{eq:3e6,lin:1e6,soc:[0,1e6]},it2:{eq:2.5e6,lin:1e6,soc:[0,1e6]},nl2:{eq:.7e6,lin:.3e6,soc:[0,.3e6]}};
const LG_TIX={pl:65,ll:48,de:34,it:38,l1:32,nl:28,pt:22,ch:30,ll2:18,de2:24,l2:15,it2:15,nl2:12};
const LG_CAP={pl:[11e3,62e3],ll:[11e3,80e3],de:[15e3,81e3],it:[11e3,75e3],l1:[12e3,67e3],nl:[8e3,55e3],pt:[5e3,65e3],ch:[9e3,33e3],ll2:[6e3,30e3],de2:[10e3,60e3],l2:[6e3,30e3],it2:[5e3,25e3],nl2:[3e3,15e3]};
const LG_COM={pl:250e6,ll:220e6,de:180e6,it:150e6,l1:150e6,nl:40e6,pt:45e6,ch:20e6,ll2:10e6,de2:15e6,l2:8e6,it2:8e6,nl2:3e6};
const LG_FIX={pl:150e6,ll:85e6,de:85e6,it:70e6,l1:65e6,nl:20e6,pt:20e6,ch:16e6,ll2:6e6,de2:9e6,l2:5e6,it2:5e6,nl2:2e6};
const LG_WAGE={pl:60e3,ll:42e3,de:40e3,it:37e3,l1:34e3,nl:12e3,pt:13e3,ch:15e3,ll2:7e3,de2:9e3,l2:5e3,it2:5e3,nl2:2.5e3};
const LG_TRV={pl:110e3,ll:120e3,de:90e3,it:100e3,l1:90e3,nl:40e3,pt:45e3,ch:60e3,ll2:50e3,de2:50e3,l2:40e3,it2:40e3,nl2:20e3};
const EU_TRV={cl:450e3,el:350e3,ecl:280e3};
const FIN_IN=['tv','gate','prize','com','sale'],FIN_OUT=['wage','travel','ops','staff','buy'];
const FIN_ICO={tv:'📺',gate:'🎟',prize:'🏆',com:'🤝',sale:'↗',wage:'💼',travel:'✈',ops:'🏟',staff:'🏢',buy:'↘'};
const finLg=L=>LG_TV[L.lg]?L.lg:'pl';
const finMoney=v=>(v<0?'− ':v>0?'+ ':'')+money(Math.abs(v));
const hsh=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return((h>>>0)%1e4)/1e4};// "aleatório" fixo por jogo
function finOf(L){if(!mc)return null;let F=mc.fin;const club=L.team;
 if(!F||F.club!==club){const old=F;F=mc.fin={club,exp:null,last:null,lastM:null,from:hubToday(L),keys:{},led:[],ss:{},hist:(old&&old.hist)||[],negM:null};
  if(old&&old.ss)for(const s in old.ss)F.hist.push({club:old.club,season:+s,...old.ss[s]})}
 return F}
// tamanho do clube (0 a 1) na sua liga, capacidade do estádio — calculado uma vez por temporada
function finSize(F,L){if(F.sz&&F.sz.s===L.season&&F.sz.lg===L.lg)return F.sz;const w=L.w,lg=finLg(L),sv=new Map((LEAGUES[L.lg]||LEAGUES.pl).ids.map(i=>[i,clubStr(w,i)])),ids=[...sv.keys()].sort((a,b)=>sv.get(b)-sv.get(a));
 const i=Math.max(0,ids.indexOf(L.team)),s=ids.length>1?1-i/(ids.length-1):.5,[c0,c1]=LG_CAP[lg]||LG_CAP.pl,cap=Math.round((c0+(c1-c0)*Math.pow(s,1.25))/100)*100;
 return F.sz={s:L.season,lg:L.lg,v:s,cap}}
function finWeekly(w,id,lg,s){const d=w.pl[id];if(!d)return 0;return Math.min(650e3,Math.round((LG_WAGE[lg]||LG_WAGE.pl)*Math.pow(1.15,(d.o||70)-74)*(.85+.3*s)/100)*100)}
function finWageBill(L,F){const w=L.w,lg=finLg(L),s=finSize(F,L).v;return clubIds(w,L.team).filter(id=>id!=='me').reduce((a,id)=>a+finWeekly(w,id,lg,s),0)}
function finTvYear(L,F){const T=LG_TV[finLg(L)],s=finSize(F,L).v;return T.eq+T.soc[0]+(T.soc[1]-T.soc[0])*Math.pow(s,1.5)}
function finComYear(L,F){const s=finSize(F,L).v;return(LG_COM[finLg(L)]||20e6)*(.07+.93*s*s)}
function finFixYear(L,F){const s=finSize(F,L).v;return(LG_FIX[finLg(L)]||10e6)*(.25+.95*s)}
function finMerit(L,pos){const T=LG_TV[finLg(L)],n=(LEAGUES[L.lg]||LEAGUES.pl).ids.length;if(!T||pos<1)return 0;
 if(T.per)return T.per*Math.max(1,n+1-pos);if(T.pct){const sum=T.pct.reduce((a,b)=>a+b,0);return T.pool*(T.pct[pos-1]||0)/sum}return T.lin*(n-pos)/Math.max(1,n-1)}
function finGate(L,F,opp,kind){const w=L.w,lg=finLg(L),sz=finSize(F,L),os=clamp((clubStr(w,opp)-65)/25,0,1);let pos=0;try{pos=table(L).findIndex(r=>r.i===L.team)+1}catch(e){}
 const n=(LEAGUES[L.lg]||LEAGUES.pl).ids.length,occ=clamp(.74+.18*sz.v+.07*os+(pos&&pos<=4?.03:pos>=n-3?-.04:0),.5,.99);
 const mult=kind==='eu'?1.4:kind==='cup'?.75:1,g=sz.cap*occ*(LG_TIX[lg]||30)*(1+.7*sz.v*sz.v)*mult;return Math.round(g/1e3)*1e3}
function finAdd(F,L,d,c,v,k,a,pre){if(!v)return;v=Math.round(v);const w=L.w,club=L.team;if(!pre)w.mk.bud[club]=(w.mk.bud[club]||0)+v;F.exp=w.mk.bud[club]||0;
 F.led.unshift({d,c,v,k,a:a||[]});if(F.led.length>260)F.led.length=260;const S_=F.ss[L.season]=F.ss[L.season]||{};S_[c]=(S_[c]||0)+v}
const finMonthName=iso=>{try{return new Intl.DateTimeFormat(S.lang||'pt',{month:'long',year:'numeric'}).format(pDate(iso))}catch(e){return iso.slice(0,7)}};
function finSync(L){try{if(!mc||mc.fired||!L||mc.lg!==L||(typeof SWS!=='undefined'&&SWS.length)||!L.w||!L.w.mk)return;const w=L.w,club=L.team,mk=w.mk,F=finOf(L);if(!F)return;
 const today=hubToday(L),ok=d=>d>=F.from&&d<=today,once=(key,fn)=>{if(F.keys[key])return;F.keys[key]=1;fn()};
 // transferências e acordos que mexeram no caixa fora daqui
 const bal=mk.bud[club]||0;if(F.exp!=null&&Math.abs(bal-F.exp)>=1e4)finAdd(F,L,today,bal>F.exp?'sale':'buy',bal-F.exp,'fin_e_tr',[],true);F.exp=bal;
 // mensal: salários, estrutura, comercial e a parcela da TV (agosto a maio)
 if(!F.lastM){const[y0,m0]=today.slice(0,7).split('-').map(Number);F.lastM=m0===1?`${y0-1}-12`:`${y0}-${String(m0-1).padStart(2,'0')}`}
 for(let g=0;g<30;g++){const[y,m]=F.lastM.split('-').map(Number),nm=m===12?`${y+1}-01`:`${y}-${String(m+1).padStart(2,'0')}`,d=nm+'-01';if(d>today)break;F.lastM=nm;const mon=+nm.slice(5),lbl=finMonthName(d);
  finAdd(F,L,d,'wage',-finWageBill(L,F)*52/12,'fin_e_wage',[lbl]);finAdd(F,L,d,'staff',-finFixYear(L,F)/12,'fin_e_staff',[lbl]);finAdd(F,L,d,'com',finComYear(L,F)/12,'fin_e_com',[lbl]);
  if(mon>=8||mon<=5)finAdd(F,L,d,'tv',finTvYear(L,F)/10,'fin_e_tv',[lbl]);
  if((mk.bud[club]||0)<0&&F.negM!==nm){F.negM=nm;mc.conf=clamp((mc.conf||50)-3,0,100);addNews(L,'fin_n_neg')}}
 // jogos da liga: bilheteria em casa, viagem fora
 const lgN=(LEAGUES[L.lg]||LEAGUES.pl).n;
 for(let r=0;r<Math.min(L.round,L.res.length);r++){const d=L.dates[r];if(!ok(d))continue;const m=(L.res[r]||[]).find(x=>x.a===club||x.b===club);if(!m)continue;
  once(`L${L.season}:${r}`,()=>finMatch(F,L,d,m.a===club,m.a===club?m.b:m.a,'lg',lgN))}
 // competições no motor da Champions
 for(const key of['cl','el','ecl',...(typeof compKeys==='function'?compKeys(L).filter(k=>k.startsWith('cup_')):[])]){const C=key==='cl'?L.cl:L[key];if(!C||!C.teams||!C.teams.includes(club))continue;finComp(F,L,key,C,ok,once)}
 // fim da temporada: premiação por posição
 if(L.done){once(`M${L.season}`,()=>{const pos=table(L).findIndex(r=>r.i===club)+1,v=finMerit(L,pos),d=L.dates[L.dates.length-1]||today;finAdd(F,L,d,'tv',v,'fin_e_merit',[pos,lgN]);if(v>=1e6)addNews(L,'fin_n_prize',money(v),t('fin_e_merit',pos,lgN))})}
 }catch(e){console.error(e)}}
function finMatch(F,L,d,home,opp,kind,cn,neutral){const lg=finLg(L),os=TEAMS[opp]?TEAMS[opp].s:'';
 if(neutral){const tr=(kind==='eu'?(EU_TRV[kind]||400e3)*2:(LG_TRV[lg]||60e3)*1.5)*(.85+.3*hsh(d+os));finAdd(F,L,d,'travel',-tr,'fin_e_neutral',[cn]);return}
 if(home){const g=finGate(L,F,opp,kind);finAdd(F,L,d,'gate',g,'fin_e_gate',[os,cn]);finAdd(F,L,d,'ops',-(g*.14+40e3),'fin_e_ops',[os]);return}
 const base=kind==='eu'?(EU_TRV[F._ck]||350e3):(LG_TRV[lg]||60e3)*(kind==='cup'?.9:1);finAdd(F,L,d,'travel',-base*(.8+.6*hsh(d+os)),'fin_e_travel',[os,cn])}
function finComp(F,L,key,C,ok,once){const club=L.team,w=L.w,cfg=compCfg(key,C),eu=!!UEFA_PZ[key],P=eu?UEFA_PZ[key]:CUP_PZ[LG_CTRY[L.lg]]||CUP_PZ.es,cn=compName(key,L),S_=C.season||L.season;
 const evOf=(k,i)=>C.ev.find(e=>e.k===k&&(i==null||e.i===i)),pz=(k2,v0,txt,a,d)=>{if(!v0||!ok(d)||F.keys[`${key}:${S_}:${k2}`])return;once(`${key}:${S_}:${k2}`,()=>{const v=typeof v0==='function'?v0():v0;if(!v)return;finAdd(F,L,d,'prize',v,txt,a);if(v>=1e6)addNews(L,'fin_n_prize',money(v),t(txt,...a))})};
 F._ck=key;
 if(eu){const dl=evOf('dlp'),d0=(dl&&dl.done?dl.d:null)||(C.lp&&C.ev.find(e=>e.k==='lp')||{}).d;
  if(C.lp&&d0){pz('st',P.st,'fin_e_st',[cn],d0);pz('vp',()=>{const sv=new Map(C.teams.map(i=>[i,clubStr(w,i)])),ids=C.teams.slice().sort((a,b)=>sv.get(b)-sv.get(a)),i=ids.indexOf(club),k=ids.length>1?1-i/(ids.length-1):.5;return P.vp[0]+(P.vp[1]-P.vp[0])*k*k},'fin_e_vp',[cn],d0)}
  (C.lr||[]).forEach((rs,i)=>{const e=evOf('lp',i),d=e&&e.d;if(!d||!ok(d))return;const r=(rs||[]).find(x=>x.a===club||x.b===club);if(!r)return;
   once(`${key}:${S_}:lpm${i}`,()=>{finMatch(F,L,d,r.a===club,r.a===club?r.b:r.a,'eu',cn);const gf=r.a===club?r.ga:r.gb,ga=r.a===club?r.gb:r.ga;
    if(gf>ga)finAdd(F,L,d,'prize',P.w,'fin_e_w',[cn]);else if(gf===ga)finAdd(F,L,d,'prize',P.d,'fin_e_d',[cn])})});
  if((C.lr||[]).length>=cfg.md.length&&cfg.md.length){const e=evOf('lp',cfg.md.length-1),d=e&&e.d;if(d){const pos=clTable(C).findIndex(r=>r.i===club)+1;if(pos>0)pz('rank',P.sh*(37-pos)+(pos<=8?P.t8:pos<=16?P.t16:0),'fin_e_rank',[pos,cn],d)}}}
 const rds=cfg.rd||[];for(const rd of rds){const ties=C.ko&&C.ko[rd];if(!ties)continue;const tie=ties.find(x=>x.s===club||x.u===club);if(!tie)continue;const e1=C.ev.find(e=>e.k===rd),dR=e1&&e1.d;
  if(!eu&&P.entry&&dR)pz('entry',P.entry,'fin_e_entry',[cn],dR);
  const reach=eu?P[rd]:(rd==='r1'?0:P[rd]);if(reach&&dR)pz('rd'+rd,reach,'fin_e_rd',[RD_LBL(rd),cn],dR);
  for(const lk of['l1','l2']){const m=tie[lk];if(!m)continue;const leg=lk==='l1'?1:2,ev=C.ev.find(e=>e.k===rd&&(rd==='f'||cfg.one||e.leg==null||e.leg===leg))||e1,d=ev&&ev.d;if(!d||!ok(d))continue;
   once(`${key}:${S_}:${rd}:${lk}`,()=>finMatch(F,L,d,m.a===club,m.a===club?m.b:m.a,eu?'eu':'cup',cn,rd==='f'))}
  if(tie.w!=null){const dE=(C.ev.filter(e=>e.k===rd).pop()||e1||{}).d;if(!dE)continue;
   if(rd==='f'){if(tie.w===club)pz('win',P.win,'fin_e_win',[cn],dE);else if(!eu)pz('ru',P.ru,'fin_e_ru',[cn],dE)}
   else if(rd==='sf'&&tie.w!==club&&!eu&&P.sfl)pz('sfl',P.sfl,'fin_e_sfl',[cn],dE)}}}
// o caixa do clube continua de uma temporada para a outra (o mercado da IA sorteia um orçamento novo para os outros)
{const _mk=mkInit;mkInit=function(w,season,lock,late){let keep=null;try{if(mc&&mc.fin&&mc.lg&&mc.lg.w===w&&w.mk&&w.mk.bs!==season&&w.mk.bud[mc.fin.club]!=null)keep=[mc.fin.club,w.mk.bud[mc.fin.club]]}catch(e){}
 const r=_mk(w,season,lock,late);try{if(keep&&r&&r.bud){r.bud[keep[0]]=keep[1];if(mc.fin)mc.fin.exp=keep[1]}}catch(e){}return r}}
// compras e vendas do técnico entram no extrato com o nome do jogador
{const _d=myDeal;myDeal=function(L,id,from,to,fee,loan){const r=_d(L,id,from,to,fee,loan);try{if(mc&&mc.lg===L&&mc.fin&&(from===L.team||to===L.team)){const F=finOf(L),nm=pname(L.w,id);
 if(to===L.team)finAdd(F,L,curDate(L),'buy',-fee,'fin_e_buy',[nm],true);else finAdd(F,L,curDate(L),'sale',fee,'fin_e_sale',[nm],true)}}catch(e){console.error(e)}return r}}
if(typeof fastScope==='function')finSync=fastScope(finSync);
{const _r=renderHub;renderHub=function(...a){try{if(HB.k==='mc'&&mc&&mc.lg)finSync(mc.lg)}catch(e){}return _r(...a)}}
{const _n=ACT.mcNext;if(_n)ACT.mcNext=(...a)=>{try{if(mc&&mc.lg)finSync(mc.lg)}catch(e){}return _n(...a)}}
// aba Finanças (seção Clube)
if(!TABS.mc.includes('fin'))TABS.mc.push('fin');TICO.fin='money';
try{const g=HGRP.find(x=>x.k==='club');if(g&&!g.tabs.includes('fin'))g.tabs.push('fin')}catch(e){}
function finSeason(F,season){const S_=F.ss[season]||{};let inc=0,out=0;for(const c of FIN_IN)inc+=S_[c]||0;for(const c of FIN_OUT)out+=S_[c]||0;return{S_,inc,out,net:inc+out}}
function finBars(S_,cats,tot,neg){return cats.map(c=>{const v=Math.abs(S_[c]||0),p=tot?Math.round(v/tot*100):0;return`<div class="fnb"><span class="fni">${FIN_ICO[c]}</span><span class="fnl">${t('fin_c_'+c)}</span><b class="${neg?'dn':'up'}">${money(v)}</b><i><u style="width:${p}%"></u></i></div>`}).join('')}
function finLedger(F){if(!F.led.length)return`<p class="note">${t('fin_empty')}</p>`;
 return`<div class="fnled">${F.led.slice(0,120).map(e=>`<div class="fnr"><small>${fmtD(e.d,{day:'2-digit',month:'2-digit'})}</small><span class="fni">${FIN_ICO[e.c]||'•'}</span><span class="fnt">${esc(t(e.k,...(e.a||[]).map(x=>typeof x==='string'?x:x)))}</span><b class="${e.v<0?'dn':'up'}">${finMoney(e.v)}</b></div>`).join('')}</div>`}
function finPrizes(L,F){const club=L.team,lgN=(LEAGUES[L.lg]||LEAGUES.pl).n,got=k=>F.keys[k]?'got':'';let pos=0;try{pos=table(L).findIndex(r=>r.i===club)+1}catch(e){}
 const T=LG_TV[finLg(L)],n=(LEAGUES[L.lg]||LEAGUES.pl).ids.length,cards=[];
 const lgRows=[1,2,3,4,Math.round(n/2),n].filter((x,i,a)=>a.indexOf(x)===i).map(p=>`<div class="fpr ${p===pos?'me':''}"><span>${p}º</span><b>${money(finMerit(L,p))}</b></div>`).join('');
 cards.push(`<div class="fpc"><h4><img src="logos/${(LEAGUES[L.lg]||LEAGUES.pl).logo}.png" alt="">${esc(lgN)}<em>${t('fin_p_src')}</em></h4><p class="note">${t('fin_p_tv',money(T.eq))}</p><h5>${t('fin_p_pos')}</h5>${lgRows}${pos?`<p class="fpnow">${t('fin_p_now',pos,money(finMerit(L,pos)))}</p>`:''}</div>`);
 for(const key of['cl','el','ecl',...(typeof compKeys==='function'?compKeys(L).filter(k=>k.startsWith('cup_')):[])]){const C=key==='cl'?L.cl:L[key];if(!C||!C.teams||!C.teams.includes(club))continue;
  const cfg=compCfg(key,C),eu=!!UEFA_PZ[key],P=eu?UEFA_PZ[key]:CUP_PZ[LG_CTRY[L.lg]]||CUP_PZ.es,S_=C.season||L.season,pre=`${key}:${S_}:`,cn=compName(key,L);
  let tot=0;for(const e of F.led)if(e.c==='prize'&&(e.a||[]).includes(cn))tot+=e.v;
  const row=(lbl,v,k)=>`<div class="fpr ${k&&F.keys[pre+k]?'got':''}"><span>${lbl}</span><b>${typeof v==='number'?money(v):v}</b></div>`;let rows='';
  if(eu)rows+=row(t('fin_p_st'),P.st,'st')+row(t('fin_p_w'),P.w)+row(t('fin_p_d'),P.d)+row(t('fin_p_rank'),`${money(P.sh)} → ${money(P.sh*36)}`,'rank')+row(t('fin_p_top'),`${money(P.t8)} / ${money(P.t16)}`)+row(t('fin_p_vp'),`${money(P.vp[0])} – ${money(P.vp[1])}`,'vp');
  else if(P.entry)rows+=row(t('fin_p_entry'),P.entry,'entry');
  for(const rd of cfg.rd||[]){if(rd==='r1')continue;const v=P[rd];if(v)rows+=row(t('fin_p_reach',RD_LBL(rd)),v,'rd'+rd)}
  rows+=row(t('fin_p_winb'),P.win,'win');if(!eu)rows+=row(t('fin_p_ru'),P.ru,'ru');if(!eu&&P.sfl)rows+=row(t('fin_p_sfl'),P.sfl,'sfl');
  cards.push(`<div class="fpc"><h4><img src="logos/${compLogo(key,L)}.png" alt="">${esc(cn)}<em>${P.est?t('fin_p_est'):t('fin_p_src')}</em></h4>${rows}<p class="fpnow">${t('fin_p_total')}: <b>${money(tot)}</b></p></div>`)}
 return`<div class="fpcs">${cards.join('')}</div>`}
function finWages(L,F){const w=L.w,lg=finLg(L),s=finSize(F,L).v,ids=clubIds(w,L.team).filter(id=>id!=='me').map(id=>({id,v:finWeekly(w,id,lg,s)})).sort((a,b)=>b.v-a.v),T=TEAMS[L.team],kit={c1:T.c1,c2:T.c2,s:T.s,logo:T.logo,kit:T.kit};
 return`<div class="fnwg">${ids.map(x=>{const b=pbase(w,x.id),d=w.pl[x.id];return`<div class="fwr" data-act="pprof" data-v="${x.id}">${bustSVG(plook(w,x.id),kit,28)}<span><b>${esc(b.n)}</b><small>${posS(b.pos)} · OVR ${Math.floor(d.o)} · ${t('age',d.a)}</small></span><em>${money(x.v)}<small>${t('fin_week')}</small></em><em class="xs-hide">${money(x.v*52)}<small>${t('fin_year')}</small></em></div>`}).join('')}</div>`}
TABF.fin=C=>{if(C.k!=='mc'||!mc)return{st:'fin',b:''};const L=C.L;finSync(L);const F=finOf(L),bal=L.w.mk.bud[L.team]||0,{S_,inc,out,net}=finSeason(F,L.season),wk=finWageBill(L,F),v=HB.finv||'sum';
 const kpi=(lbl,val,cls,sub)=>`<div class="fnk ${cls||''}"><small>${lbl}</small><b>${val}</b>${sub?`<em>${sub}</em>`:''}</div>`;
 const kp=`<div class="fnks">${kpi(t('fin_bal'),money(Math.abs(bal))+(bal<0?' ⚠':''),bal<0?'neg':'bal',t('fin_bud'))}${kpi(t('fin_in'),money(inc),'up',seasonLbl(L.season))}${kpi(t('fin_out'),money(Math.abs(out)),'dn',seasonLbl(L.season))}${kpi(t('fin_net'),finMoney(net),net<0?'dn':'up')}${kpi(t('fin_wbill'),money(wk*52/12)+`<small>${t('fin_month')}</small>`,'',money(wk)+t('fin_week'))}</div>`;
 const seg=`<div class="seg fnseg">${['sum','led','prz','wag'].map(k=>`<button class="${v===k?'sel':''}" data-act="finV" data-v="${k}">${t('fin_v_'+k)}</button>`).join('')}</div>`;
 let body;if(v==='led')body=finLedger(F);else if(v==='prz')body=finPrizes(L,F);else if(v==='wag')body=finWages(L,F);
 else{const td=hubToday(L),[y,m]=td.slice(0,7).split('-').map(Number),nm=m===12?`${y+1}-01-01`:`${y}-${String(m+1).padStart(2,'0')}-01`,mon=+nm.slice(5,7);
  const nx=[[t('fin_c_wage'),-wk*52/12],[t('fin_c_staff'),-finFixYear(L,F)/12],[t('fin_c_com'),finComYear(L,F)/12]].concat(mon>=8||mon<=5?[[t('fin_c_tv'),finTvYear(L,F)/10]]:[]);
  body=`<div class="fnsum"><div class="fncol"><h4>${t('fin_in')}</h4>${finBars(S_,FIN_IN,inc,false)}</div><div class="fncol"><h4>${t('fin_out')}</h4>${finBars(S_,FIN_OUT,Math.abs(out),true)}</div>
   <div class="fncol fnnx"><h4>${t('fin_next')} · ${fmtD(nm,{day:'numeric',month:'short'})}</h4>${nx.map(([l,x])=>`<div class="fpr"><span>${l}</span><b class="${x<0?'dn':'up'}">${finMoney(x)}</b></div>`).join('')}</div></div>`}
 return{st:'finst',b:pnl(null,kp+seg+`<div class="fnbody">${body}</div>`,{cls:'grow fnp'})}};
ACT.finV=v=>{HB.finv=v;renderHub(true)};
// resumo das finanças no painel da diretoria (tela inicial)
{const _b=boardMini;boardMini=function(){let h=_b();try{if(mc&&mc.lg&&!mc.fired){const L=mc.lg,F=finOf(L),bal=L.w.mk.bud[L.team]||0,{net}=finSeason(F,L.season),lm=F.led.find(e=>e.c==='gate'||e.c==='travel');
 h+=`<button class="fnmini" data-act="htab" data-v="fin"><span class="fnm1">💰 ${t('fin_bal')}: <b class="${bal<0?'dn':'up'}">${bal<0?'− ':''}${money(Math.abs(bal))}</b></span><small>${t('fin_net')}: <b class="${net<0?'dn':'up'}">${finMoney(net)}</b>${lm?` · ${t('fin_lastm',`<b class="${lm.v<0?'dn':'up'}">${finMoney(lm.v)}</b>`)}`:''}</small><i>›</i></button>`}}catch(e){console.error(e)}return h}}

/* ================= 4. SAVES DAS CARREIRAS (sem limite) ================= */
// cada carreira fica num save próprio no IndexedDB; a carreira em uso continua no save principal (localStorage)
const SV={db:null,p:null,ls:false,last:{pc:undefined,mc:undefined},busy:false};
function svOpen(){if(SV.p)return SV.p;SV.p=new Promise((res,rej)=>{try{const r=indexedDB.open('sgsaves',1);r.onupgradeneeded=()=>{const d=r.result;for(const s of['meta','data'])if(!d.objectStoreNames.contains(s))d.createObjectStore(s,{keyPath:'id'})};
 r.onsuccess=()=>res(SV.db=r.result);r.onerror=()=>rej(r.error);r.onblocked=()=>rej(new Error('blocked'))}catch(e){rej(e)}}).catch(e=>{SV.ls=true;return null});return SV.p}
function svReq(stores,mode,fn){return svOpen().then(db=>{if(!db)return svLS(stores,mode,fn);return new Promise((res,rej)=>{let out;try{const tx=db.transaction(stores,mode);tx.oncomplete=()=>res(out);tx.onerror=tx.onabort=()=>rej(tx.error);fn(tx,v=>{out=v})}catch(e){rej(e)}})})}
// reserva sem IndexedDB: localStorage (cabe menos)
function svLS(stores,mode,fn){const get=s=>{try{return JSON.parse(localStorage.getItem('sg.sv.'+s)||'{}')}catch(e){return{}}};
 const tx={objectStore:s=>({put:o=>{const m=get(s);m[o.id]=o;localStorage.setItem('sg.sv.'+s,JSON.stringify(m))},delete:id=>{const m=get(s);delete m[id];localStorage.setItem('sg.sv.'+s,JSON.stringify(m))},
  get:id=>{const r={result:get(s)[id]||undefined};setTimeout(()=>r.onsuccess&&r.onsuccess(),0);return r},getAll:()=>{const r={result:Object.values(get(s))};setTimeout(()=>r.onsuccess&&r.onsuccess(),0);return r}})};
 return new Promise((res,rej)=>{let out;try{fn(tx,v=>{out=v});setTimeout(()=>res(out),5)}catch(e){rej(e)}})}
const svId=k=>k+'_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function svMeta(k,o){const L=o.lg,w=L&&L.w;const m={id:o.sid,k,t:Date.now(),name:o.name||'',season:L?L.season:null};
 try{if(k==='pc'){const d=w.pl.me,b=d.b||{};m.club=TEAMS[d.c]?TEAMS[d.c].s:null;m.ovr=Math.floor(d.o);m.pos=b.pos;m.look=plook(w,'me');m.num=d.n}
  else{m.club=TEAMS[L.team]?TEAMS[L.team].s:null;m.fired=!!o.fired;m.titles=o.titles||0;try{m.lpos=table(L).findIndex(r=>r.i===L.team)+1}catch(e){}m.conf=Math.round(o.conf||0)}}catch(e){}
 return m}
function svPut(k,o){if(!o||!o.lg)return Promise.resolve();if(!o.sid)o.sid=svId(k);if(typeof SWS!=='undefined'&&SWS.length)return Promise.resolve();
 let data;try{data=JSON.stringify(o)}catch(e){return Promise.resolve()}const meta=svMeta(k,o);
 return svReq(['meta','data'],'readwrite',tx=>{tx.objectStore('meta').put(meta);tx.objectStore('data').put({id:o.sid,s:data})}).catch(e=>{console.error(e);toast(t('sv39Err'))})}
function svList(k){return svReq(['meta'],'readonly',(tx,set)=>{const r=tx.objectStore('meta').getAll();r.onsuccess=()=>set((r.result||[]).filter(m=>m.k===k).sort((a,b)=>b.t-a.t))}).then(x=>x||[]).catch(()=>[])}
function svGet(id){return svReq(['data'],'readonly',(tx,set)=>{const r=tx.objectStore('data').get(id);r.onsuccess=()=>set(r.result?r.result.s:null)})}
function svDel(id){return svReq(['meta','data'],'readwrite',tx=>{tx.objectStore('meta').delete(id);tx.objectStore('data').delete(id)}).catch(e=>console.error(e))}
// quando uma carreira nova aparece (criar jogador, jogador real, novo técnico…), a anterior continua guardada no próprio save
function svTrack(){for(const k of['pc','mc']){const o=k==='pc'?pc:mc,prev=SV.last[k];if(o===prev)continue;
 if(prev&&prev.sid&&prev.lg)svPut(k,prev);if(o&&o.lg){if(!o.sid)o.sid=svId(k);svPut(k,o)}SV.last[k]=o}}
{const _p=persist;persist=function(...a){const r=_p(...a);try{svTrack()}catch(e){console.error(e)}return r}}
const svFlush=()=>Promise.all([pc&&pc.lg?svPut('pc',pc):null,mc&&mc.lg?svPut('mc',mc):null]);
addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')try{svFlush()}catch(e){}});addEventListener('pagehide',()=>{try{svFlush()}catch(e){}});
setTimeout(()=>{try{svTrack()}catch(e){}},1500);
function svWhen(ts){try{return new Intl.DateTimeFormat(S.lang||'pt',{day:'2-digit',month:'2-digit',year:'2-digit',hour:'2-digit',minute:'2-digit'}).format(new Date(ts))}catch(e){return''}}
function svItem(k,m,active){const T=TEAMS.find(x=>x.s===m.club)||null,kit=T?kitOf(TEAMS.indexOf(T)):null;
 let art;if(k==='pc'&&m.look&&kit)art=`<span class="sva fig">${figureSVG(m.look,kit,{crop:true,num:m.num})}</span>`;else art=`<span class="sva crest">${T?chip(T):ico(k==='pc'?'me':'board')}</span>`;
 const l2=T?`${chip(T)}<span>${esc(tn(TEAMS.indexOf(T)))}</span>`:`<span>${t('sv39Fired')}</span>`;
 const l3=k==='pc'?`OVR <b>${m.ovr??'–'}</b>${m.pos?` · ${posS(m.pos)}`:''}`:`${m.lpos?t('sv39Pos',m.lpos):''}${m.titles?` · ${t('sv39Titles',m.titles)}`:''}`;
 return`<div class="svi ${active?'on':''}">${art}<div class="svt"><b>${esc(m.name||'—')}${active?`<em class="svon">${t('sv39On')}</em>`:''}</b><small class="svc">${l2}</small><small>${m.season?t('sv39Season',seasonLbl(m.season)):''}${l3?' · '+l3:''}</small><small class="svd">${t('sv39At',svWhen(m.t))}</small></div>
  <div class="svb">${btn(active?t('sv39Cont'):t('sv39Load'),'svLoad',{v:k+'|'+m.id,cls:'p sm',ico:'play'})}<button class="btn sm svx" data-act="svDelAsk" data-v="${k}|${m.id}" aria-label="${t('sv39Del')}">${ico('trash')}</button></div></div>`}
async function savesScreen(k){RER=null;const tk=k==='pc'?'cPlayer':'cManager';
 scr(layout({title:t(tk),back:'career',body:`<div class="svw"><p class="note">${t('sv39Wait')}</p></div>`}),{cls:'sub svscr'});
 try{await svFlush()}catch(e){}const list=await svList(k),cur=k==='pc'?pc:mc,aid=cur&&cur.sid;
 if(!document.querySelector('#ui .svscr')&&!ui.classList.contains('svscr'))return;
 RER=()=>savesScreen(k);
 const head=`<div class="svh"><div><b>${t('sv39T')}</b><small>${list.length===1?t('sv39N1'):t('sv39N',list.length)}</small></div><button class="btn p svnew" data-act="svNew" data-v="${k}">${ico('plus')}<span class="tx">${t('sv39New')}<small>${t('sv39NewSub')}</small></span></button></div>`;
 const body=list.length?`<div class="svlist">${list.map(m=>svItem(k,m,m.id===aid)).join('')}</div>`:`<div class="svempty"><p>${t('sv39Empty')}</p></div>`;
 scr(layout({title:t(tk),back:'career',body:`<div class="svw">${head}${body}</div>`}),{cls:'sub svscr'})}
pcEntry=function(){savesScreen('pc')};ACT.pcEntry=()=>savesScreen('pc');ACT.pcGo=()=>savesScreen('pc');ACT.mcGo=()=>savesScreen('mc');
ACT.svNew=k=>{if(k==='mc'){mcNew();try{const b=ui.querySelector('.bar .back');if(b)b.dataset.act='mcGo'}catch(e){}return}
 RER=null;fScreen(t('sv39New'),'pcEntry',[{act:'pcCreate',c:'#14b8a6',c2:'#06343a',art:artImg('create'),b:t('createPlayer'),s:t('createSub')},{act:'pcReal',c:'#8b5cf6',c2:'#1e1147',art:artImg('real'),b:t('realPlayer'),s:t('realSub')}])};
// criar uma carreira nova não pergunta mais se pode apagar a atual: ela continua no save dela
for(const n of['pcCreate','pcReal']){const f=ACT[n];if(typeof f!=='function')continue;ACT[n]=(...a)=>{const keep=pc;if(keep&&keep.lg)svPut('pc',keep);pc=null;try{return f(...a)}finally{if(pc===null)pc=keep}}}
{const _mn=mcNew;mcNew=function(...a){const r=_mn(...a);try{const b=ui.querySelector('.bar .back');if(b&&b.dataset.act==='career')b.dataset.act='mcGo'}catch(e){}return r}}
ACT.svLoad=async v=>{const[k,id]=v.split('|'),cur=k==='pc'?pc:mc;if(SV.busy)return;
 if(cur&&cur.sid===id){HB.k='';if(k==='pc')pcHub();else mcHub();return}
 SV.busy=true;try{if(cur&&cur.lg)await svPut(k,cur);const s=await svGet(id);if(!s){toast(t('sv39Err'));return}const o=JSON.parse(s);o.sid=id;
  const d={S,camp,pc,mc};d[k]=o;loadSave(d);SV.last[k]=k==='pc'?pc:mc;persist();HB.k='';if(k==='pc')pcHub();else mcHub()}catch(e){console.error(e);toast(t('sv39Err'))}finally{SV.busy=false}};
ACT.svDelAsk=v=>{const[k,id]=v.split('|');svList(k).then(list=>{const m=list.find(x=>x.id===id);confirmBox(t('sv39DelQ1',esc((m&&m.name)||'—')),async()=>{await svDel(id);
 if(k==='pc'&&pc&&pc.sid===id){pc=null;SV.last.pc=null;persist()}if(k==='mc'&&mc&&mc.sid===id){mc=null;SV.last.mc=null;persist()}savesScreen(k)});
 try{const el=$('cfm'),y=el&&el.querySelector('[data-act=cfYes]');if(y){y.classList.add('red');const tx=y.querySelector('.tx');if(tx)tx.textContent=t('sv39Del')}const b=el&&el.querySelector('.cfb>b');if(b)b.insertAdjacentHTML('afterend',`<p>${t('sv39DelD')}</p>`)}catch(e){}})};
try{if(typeof BMAP!=='undefined')Object.assign(BMAP,{svNew:['plus','go'],svLoad:['play','go'],svDelAsk:['trash','bad'],tmPref:['tactic','gold'],tmHub:['tactic','gold'],ksLineup:['tactic','gold']})}catch(e){}
// "encerrar carreira" apaga o save dela
for(const[n,k]of[['pcQuit','pc'],['mcQuit','mc']]){ACT[n]=()=>confirmBox(t('endCareerQ'),()=>{const o=k==='pc'?pc:mc;if(o&&o.sid)svDel(o.sid);if(k==='pc'){pc=null;SV.last.pc=null}else{mc=null;SV.last.mc=null}persist();savesScreen(k)})}

/* ================= 5. VÍDEOS DA UEFA SEM TRAVAR ================= */
// um player só: troca o vídeo sem recarregar o da abertura no fim, não deixa dois vídeos brigarem,
// tenta de novo quando o aparelho segura a reprodução e nunca prende o jogo (vigia de travamento)
let VPL=null;
try{const v=$('uclvid');if(v){v.preload='metadata';v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');v.disablePictureInPicture=true}}catch(e){}
playVid=function(src,cb){const ov=$('uclv'),v=$('uclvid');if(!ov||!v||!src){if(cb)cb();return}
 if(VPL){const p=VPL;VPL=null;p.fin()}
 let done=false,last=0,lastT=-1,stall=0,started=false,wd=0;const P={};VPL=P;
 const fin=P.fin=()=>{if(done)return;done=true;clearInterval(wd);if(VPL===P)VPL=null;try{v.pause()}catch(e){}ov.hidden=true;ov.onpointerdown=null;v.onended=null;v.onerror=null;v.onplaying=null;
  document.body.classList.remove('vidon');try{if(cb)cb()}catch(e){console.error(e)}};
 document.body.classList.add('vidon');
 const cur=v.getAttribute('src');if(cur!==src){v.setAttribute('src',src);try{v.load()}catch(e){}}else{try{v.currentTime=0}catch(e){}}
 ov.hidden=false;v.muted=!S.sound;
 ov.onpointerdown=e=>{e.preventDefault();const n=performance.now();if(n-last<380)fin();last=n};
 v.onended=fin;v.onerror=()=>{if(!started)setTimeout(fin,300);else fin()};v.onplaying=()=>{started=true};
 try{if(typeof musicFade==='function')musicFade()}catch(e){}
 const go=()=>{try{const p=v.play();if(p&&p.catch)p.catch(()=>{v.muted=true;try{v.play().catch(()=>{})}catch(e){}})}catch(e){}};go();
 wd=setInterval(()=>{if(done)return;if(v.ended){fin();return}const ct=v.currentTime||0;if(ct>lastT+.04){lastT=ct;stall=0;started=true;return}
  stall+=.5;if(stall>=1.5)go();if(stall>=(started?6:9))fin()},500)};
playIntro=function(cb){
 if(VID_NEXT){const k=VID_NEXT;VID_NEXT=null;const fr=SWS[SWS.length-1],ck=CUR_COMP;return playVid(compCfg(k,fr&&fr.L[k]).vid,fr?()=>withComp(fr.L,ck,cb):cb)}
 if(!CUR_COMP||CUR_COMP==='cl'){if(S.uclIntro===false){cb();return}return playVid(CL_BASE.intro||'assets/ucl-intro.mp4',cb)}
 const fr=SWS[SWS.length-1],ck=CUR_COMP,go=()=>withComp(fr.L,ck,cb);const src=CFG_NOW.intro;if(!src||S.uclIntro===false)return go();return playVid(src,go)};
// enquanto o vídeo passa, o jogo de fundo e as telas não desenham (o aparelho fica livre para o vídeo)
{const _f=frame;frame=function(now){if(document.body.classList.contains('vidon')&&!(M&&!M.demo&&!M.paused&&M.state==='play')){requestAnimationFrame(frame);last=now;return}return _f(now)}}

/* ================= 6. "PULAR APRESENTAÇÃO" SÓ DURANTE A APRESENTAÇÃO ================= */
function cineGuard(){if(M&&!M.demo&&(M.cine||M.intro))return;const a=$('cnall'),b=$('cntap');if(a)a.hidden=true;if(b)b.hidden=true;document.body.classList.remove('cinema');if(!M||M.demo)document.body.classList.remove('intro')}
{const _s=scr;scr=function(...a){const r=_s(...a);try{cineGuard();tmGoInject()}catch(e){console.error(e)}return r}}
{const _q=ACT.ksBack;if(_q)ACT.ksBack=(...a)=>{const r=_q(...a);try{cineGuard()}catch(e){}return r}}
{const _d=newDemo;newDemo=function(...a){const r=_d(...a);try{cineGuard()}catch(e){}return r}}
