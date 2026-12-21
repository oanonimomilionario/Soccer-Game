/* ================= PARTE 9: seletor de times igual em todos os modos, segundas divisões no seletor, telas no novo visual ================= */
K('pickLeague','Escolha a liga','Choose the league','Elige la liga','Choisissez la ligue','Scegli il campionato','Liga wählen');
K('interestLg','{0} interessados','{0} interested','{0} interesados','{0} intéressés','{0} interessati','{0} interessiert');
K('changeClub','Trocar clube','Change club','Cambiar club','Changer de club','Cambia club','Verein wechseln');

// o seletor passa a ter as 12 ligas: primeiras divisões e depois as segundas
PK_ORDER.splice(PK_ORDER.indexOf('sel'),0,...L2_KEYS.filter(k=>!PK_ORDER.includes(k)));

// telas de criação sempre usam as divisões originais (um save com clubes rebaixados não muda a lista)
function divReset(){try{applyDiv(DIV0)}catch(e){}}
for(const n of['pcCreate','pcReal','mcGo','setup'])if(ACT[n]){const f=ACT[n];ACT[n]=(...a)=>{divReset();return f(...a)}}
{const _m=mcNew;mcNew=function(...a){divReset();return _m(...a)}}

// seletor: se a liga escolhida não estiver na lista, abre na primeira; na criação, interessados primeiro e contagem por liga
{const _ps=pickerScreen;pickerScreen=function(){const o=PICK;if(o){const gs=pkGroups();if(!gs.includes(o.gk))o.gk=gs[0]}_ps();try{pkDecorate()}catch(e){}}}
function pkDecorate(){const o=PICK;if(!o||!o._pc)return;
 if(o.step==='lg'){const ids=o.list.filter(i=>pkGroup(i)===o.gk),n=ids.filter(clubWants).length,s=document.querySelector('.lgbig small');if(s&&!s.querySelector('.nintc'))s.insertAdjacentHTML('beforeend',` · <span class="nintc ${n?'':'zero'}">${t('interestLg',n)}</span>`);return}
 const list=document.querySelector('.pklist');if(!list)return;const rows=[...list.children],ok=rows.map(b=>clubWants(+b.dataset.v));
 // só reordena se algum clube sem interesse estiver antes de um interessado (evita laço com o observador da lista)
 const firstNo=ok.indexOf(false);if(firstNo<0||!ok.slice(firstNo).includes(true))return;rows.filter((b,i)=>!ok[i]).forEach(b=>list.appendChild(b))}

// jogador existente: mesmo seletor de liga e time da criação de jogador
{const _rs=pcRealScreen;pcRealScreen=function(...a){if(RP.club==null||!LEAGUES[lgOf(RP.club)])RP.club=LEAGUES.pl.ids[0];_rs(...a);try{
 const sp=document.querySelector('#ui .stage .cvh [data-act="rpClub"]');const host=sp?sp.closest('.spn'):null;const T=TEAMS[RP.club];
 if(host)host.outerHTML=`<button class="lgbig sm rpcl" data-act="rpClubPick">${chip(T)}<b>${tn(RP.club)}</b><small>${esc(pkInfo(pkGroup(RP.club)).n)}</small><i>${t('changeClub')} ›</i></button>`}catch(e){}}}
ACT.rpClubPick=()=>openPicker({title:t('pickClub'),list:CLUBS,sel:RP.club,dis:-1,back:pcRealScreen,cb:i=>{RP.club=i;RP.id=null;PGS.rp=0;pcRealScreen()}});

// técnico: a lista de clubes também abre pelo seletor de ligas
{const _mn=mcNew;mcNew=function(...a){_mn(...a);try{const T=TEAMS[MCF.club];const card=document.querySelector('#ui .stage .pnl');if(card&&!card.querySelector('.mcart'))card.insertAdjacentHTML('beforeend',`<img class="mcart" src="assets/art/manager.webp" alt="">`)}catch(e){}}}

/* ---------- telas de entrada no novo visual ---------- */
ART.manager='manager';ART.real='mbappe';ART.create='yamal-suit';
ACT.career=()=>fScreen(t('career'),'menu',[
 {act:'pcGo',c:'#14b8a6',c2:'#06343a',art:artImg('player'),b:t('cPlayer'),s:t('cPlayerSub'),badge:pc?esc(pc.name):''},
 {act:'mcGo',c:'#f43f5e',c2:'#4a0a18',art:artImg('manager','full'),b:t('cManager'),s:t('cManagerSub'),badge:mc?esc(mc.name):''}]);
pcEntry=function(){RER=null;const tiles=[];
 if(pc){const d=pc.lg.w.pl.me;tiles.push({act:'pcHub',c:'#f5c518',c2:'#5a3d00',art:`<span class="fsvg">${figureSVG(plook(pc.lg.w,'me'),kitOf(d.c),{num:d.n})}</span>`,kick:t('mContinue'),b:esc(pc.name),s:`${tn(d.c)} · OVR ${Math.floor(d.o)}`})}
 tiles.push({act:'pcCreate',c:'#14b8a6',c2:'#06343a',art:artImg('create'),b:t('createPlayer'),s:t('createSub')});
 tiles.push({act:'pcReal',c:'#8b5cf6',c2:'#1e1147',art:artImg('real'),b:t('realPlayer'),s:t('realSub')});
 fScreen(t('cPlayer'),'career',tiles)};
{const _mi=markInterest;markInterest=function(){_mi();try{pkDecorate()}catch(e){}}}
K('realSub','Assuma um atleta real de qualquer uma das 12 ligas','Take over a real player from any of the 12 leagues','Controla a un jugador real de cualquiera de las 12 ligas','Incarne un vrai joueur de l’une des 12 ligues','Guida un vero giocatore di uno dei 12 campionati','Übernimm einen echten Spieler aus einer der 12 Ligen');
// fotos do menu carregadas uma vez na abertura (sem aparecer em branco ao abrir a tela)
setTimeout(()=>{for(const k of new Set(Object.values(ART))){const i=new Image();i.decoding='async';i.src='assets/art/'+k+'.webp';(window._artPre=window._artPre||[]).push(i)}},400);
