// SoccerGame — Parte 3: contrato detalhado antes de assinar, empréstimos automáticos (2 propostas por semana,
// 6 meses ou 1 ano, volta automática, apresentação com aperto de mão do presidente e do empresário),
// modos de jogo do técnico (assistir gerenciando, jogar gerenciando, simular pela tática) e visual por time/competição.

/* ================= CONTRATO ================= */
function ctWealth(club){const r=TEAMS[club]?TEAMS[club].r||70:70;return clamp(.45+(r-68)/18,.35,1.7)}
function ctRole(gap){return gap>=3?'star':gap>=0?'start':gap>=-3?'rot':gap>=-6?'sub':'young'}
function ctOffer(club,o){const w=pc&&pc.lg?pc.lg.w:null,me=w&&w.pl.me,ovr=me?Math.floor(me.o):(o.ovr||61),age=me?me.a:(o.age||18);
 let gap=o.gap;if(gap==null){try{gap=w?ovr-lineAvg(w,club):ovr-((TEAMS[club].r||75)-3)}catch(e){gap=ovr-((TEAMS[club].r||75)-3)}}
 const role=ctRole(gap),sal=Math.round(1500*Math.pow(1.12,ovr-60)*ctWealth(club)/100)*100,yrs=o.loan?0:age<=23?5:age<=28?4:age<=31?3:2;
 const val=w?pvalue(w,'me'):2e6;return{club,loan:o.loan||0,fee:o.fee||0,sal,yrs,role,gap,bonus:o.loan?0:sal*10,clause:Math.round(val*2.5/1e5)*1e5,cc:w?ccInit(w,club):gap<-6?0:clamp(50+gap*5,10,90)}}
let CT=null;
function ctScreen(of,onSign,onBack){CT={of,onSign,onBack};RER=()=>ctScreen(of,onSign,onBack);const T=TEAMS[of.club],lg=LEAGUES[lgOf(of.club)];
 const kit={c1:T.c1,c2:T.c2,s:T.s,logo:T.logo,kit:T.kit},look=pc&&pc.lg?plook(pc.lg.w,'me'):pcLook();
 const roles=['young','sub','rot','start','star'],ri=roles.indexOf(of.role);
 const dur=of.loan?t(of.loan===6?'ln6':'ln12'):t('ctYears',of.yrs);
 const rows=[[t('ctType'),of.loan?t('ctLoan'):of.fee?t('ctTransfer'):t('ctFirst')],[t('ctSal'),money(of.sal)+' / '+t('ctWeek')],[t('ctDur'),dur],
  [t('ctRoleT'),`<span class="ctrole r${ri}">${t('ctR_'+of.role)}</span>`],...(of.fee?[[of.loan?t('ctLoanFee'):t('fee'),money(of.fee)]]:[]),...(of.bonus?[[t('ctBonus'),money(of.bonus)]]:[]),
  ...(of.loan?[]:[[t('ctClause'),money(of.clause)]]),[t('ctCc'),Math.round(of.cc)+'%']];
 const left=pnl(null,`<div class="ctclub">${chip(T)}<div><b>${tn(of.club)}</b><small>${lg?`<img class="lgi" src="logos/${lg.logo}.png" alt="">${lg.n}`:''}</small></div></div>
  <div class="ctfig">${bustSVG(look,kit,96)}</div><div class="ctimp"><small>${t('ctImp')}</small><div class="ctbar">${roles.map((r,i)=>`<i class="${i<=ri?'on':''}"></i>`).join('')}</div><b>${t('ctR_'+of.role)}</b><p class="note">${t('ctRD_'+of.role)}</p></div>`,{cls:'grow ctl'});
 const right=pnl(t('ctTitle'),`<div class="ctrows">${rows.map(([a,b])=>`<div class="ctr"><span>${a}</span><b>${b}</b></div>`).join('')}</div>
  <div class="row mt-auto">${btn(t('ctSign'),'ctSign',{cls:'p big',ico:'play',af:true})}${btn(t('ctBack'),'ctBack',{cls:'big'})}</div>`,{cls:'grow'});
 scr(layout({title:t('ctT'),back:'ctBack',stage:'g12',body:left+right}),{cls:'sub ctscr'})}
ACT.ctSign=()=>{const c=CT;CT=null;RER=null;if(c&&c.onSign)c.onSign(c.of)};
ACT.ctBack=()=>{const c=CT;CT=null;RER=null;if(c&&c.onBack)c.onBack()};
// primeiro contrato (criar jogador ou jogador real)
{const _s=ACT.pcStart;ACT.pcStart=(...a)=>{if(PCF.picked===false&&PCF.mode!=='edit')return _s(...a);if(PCF.ctOk){PCF.ctOk=false;return _s(...a)}
 const age=ageAt(PCF.dd,PCF.mm,PCF.yy,seasonDates(2026)[0]),of=ctOffer(PCF.club,{ovr:Math.round(startOvr(age)),age});
 ctScreen(of,()=>{PCF.ctOk=true;ACT.pcStart(...a)},()=>pcClubScreen())}}
// propostas de transferência: contrato antes de aceitar
{const _o=ACT.pcOffer;ACT.pcOffer=v=>{const o=pc.offers&&pc.offers[+v];if(!o)return;if(o._ok){delete o._ok;return _o(v)}
 ctScreen(ctOffer(o.c,{fee:o.fee}),()=>{o._ok=true;ACT.pcOffer(v)},()=>openHub('pc','offers'))}}

/* ================= EMPRÉSTIMOS ================= */
const LN_DAY=d=>Math.floor(new Date(d+'T12:00:00Z')/864e5);
function lnMeGap(w,club){try{return Math.floor(w.pl.me.o)-lineAvg(w,club)}catch(e){return 0}}
// depois de 2 jogos sem ganhar confiança (sobrando ou fraco demais), vai para a lista de empréstimos
{const _af=afterMatch;afterMatch=function(C,res,played){const r=_af(C,res,played);try{if(C.k==='pc'&&!pc.loan&&!pc.loanList){const L=C.L,w=L.w,d=w.pl.me;
  if(pc.lnS!==L.season+'|'+d.c){pc.lnS=L.season+'|'+d.c;pc.lnN=0;pc.lnCc0=pc.cc}pc.lnN++;
  if(pc.lnN===2){const gap=lnMeGap(w,d.c),noGain=pc.cc<pc.lnCc0+3,st=ccStat();if(noGain&&(st==='out'||st==='sub'&&gap<-2||gap<-5)){pc.loanList={d:hubToday(L)};pc.loanWk=null;addNews(L,'nLoanList',esc(pc.name));lnOffers(L,true)}}}}catch(e){console.error(e)}return r}}
function lnOffers(L,force){const w=L.w,d=w.pl.me,wk=Math.floor(LN_DAY(hubToday(L))/7);if(!force&&pc.loanWk===wk)return;pc.loanWk=wk;
 const ovr=Math.floor(d.o);let cand=CLUBS.filter(c=>c!==d.c&&!(pc.loanOff||[]).some(x=>x.c===c)).map(c=>({c,g:lnMeGap(w,c)}));let pool=cand.filter(x=>x.g>=-2);if(pool.length<2)pool=cand.sort((x,y)=>y.g-x.g).slice(0,8);cand=pool.sort(()=>rnd()-.5).slice(0,2);
 if(!cand.length)return;pc.loanOff=(pc.loanOff||[]).concat(cand.map(x=>({c:x.c,dur:rnd()<.5?6:12,fee:Math.max(1e5,Math.round(pvalue(w,'me')*.05/1e5)*1e5),wk}))).slice(-6);
 addNews(L,'nLoanOff',cand.map(x=>tn(x.c)).join(', '))}
{const _r=renderHub;renderHub=function(...a){try{const C=hctx();if(C&&C.k==='pc'&&pc&&pc.lg){const L=C.L,today=hubToday(L);
  if(pc.loanList&&!pc.loan&&!L.done)lnOffers(L,false);
  if(pc.loan&&pc.loan.until&&today>=pc.loan.until&&!pc.arrive)lnReturn(L)}}catch(e){console.error(e)}return _r(...a)}}
function lnAccept(i){const o=pc.loanOff&&pc.loanOff[i];if(!o)return;const L=pc.lg,w=L.w,d=w.pl.me,from=d.c,today=hubToday(L);
 const until=o.dur===6?isoAdd(today,182):null;d.ln={from};d.c=o.c;L.team=o.c;if(!L.done)switchLeague(L,lgOf(o.c));const tk=takenNums(w,o.c,'me');if(tk[d.n]||!numOk(d.n).ok)d.n=rookieNum(w,o.c);
 pc.loan={from,to:o.c,dur:o.dur,until:until&&until<L.dates[L.dates.length-1]?until:null,start:today};pc.loanList=null;pc.loanOff=null;pc.cc=clamp(ccInit(w,o.c)+8,0,100);pc.arrive=o.c;pc.arrLoan=o.dur;
 addNews(L,'nLoanMe',esc(pc.name),tn(o.c),t(o.dur===6?'ln6':'ln12'));persist();openHub('pc','home')}
function lnReturn(L){const w=L.w,d=w.pl.me,from=pc.loan.from;delete d.ln;d.c=from;L.team=from;if(!L.done)switchLeague(L,lgOf(from));const tk=takenNums(w,from,'me');if(tk[d.n])d.n=rookieNum(w,from);
 addNews(L,'nLoanBack',esc(pc.name),tn(from));pc.loan=null;pc.cc=clamp(ccInit(w,from)+4,0,100);pc.arrive=from;persist()}
// fim da temporada: a volta dos emprestados (o mundo já devolve todos); limpa o registro
{const _n=pcNextSeason;pcNextSeason=function(...a){const was=pc&&pc.loan;const r=_n(...a);try{if(was&&pc.lg.w.pl.me.c===was.from){pc.loan=null;addNews(pc.lg,'nLoanBack',esc(pc.name),tn(was.from))}}catch(e){}return r}}
ACT.lnPick=v=>{const o=pc.loanOff&&pc.loanOff[+v];if(!o)return;ctScreen(ctOffer(o.c,{loan:o.dur,fee:o.fee}),()=>lnAccept(+v),()=>openHub('pc','offers'))};
ACT.lnDecline=()=>{pc.loanOff=[];persist();renderHub(true)};
{const _of=TABF.offers;TABF.offers=C=>{const r=_of(C);if(!pc)return r;let h='';
 if(pc.loan)h=`<div class="tag lnt">${t('lnNow',tn(pc.loan.to),pc.loan.until?fmtD(pc.loan.until,{day:'numeric',month:'long'}):t('lnSeasonEnd'))}</div>`;
 else if(pc.loanList){const o=pc.loanOff||[];h=`<div class="lnbox"><b>${t('lnListed')}</b><small>${t('lnListedSub')}</small>${o.length?`<div class="col">${o.map((x,i)=>btn(tn(x.c),'lnPick',{v:i,pre:chip(TEAMS[x.c]),sub:`${t(x.dur===6?'ln6':'ln12')} · ${t('ctR_'+ctRole(lnMeGap(C.w,x.c)))}`,chev:true})).join('')}${btn(t('declineAll'),'lnDecline',{cls:'ghost'})}</div>`:`<p class="note">${t('lnWait')}</p>`}</div>`}
 return{...r,b:r.b.replace(/(<section[^>]*>[\s\S]*?<\/h3>|<div class="ph">[\s\S]*?<\/div>)/,m=>m+h)}}}
// apresentação do empréstimo: aperto de mão com o presidente, empresário ao lado, flashes
{const _a=arrival;arrival=function(club,then){if(!pc||!pc.arrLoan)return _a(club,then);const dur=pc.arrLoan;pc.arrLoan=null;
 const w=pc.lg.w,me=w.pl.me,T=TEAMS[club],kit={c1:T.c1,c2:T.c2,s:T.s,logo:T.logo,kit:T.kit},look=plook(w,'me');ARR.on=true;const el=$('arr');el.hidden=false;
 // presidente e empresário com o mesmo rosto/terno das apresentações normais; jogador com a camisa do clube e os dois braços
 const pres={sk:1,hc:5,hs:1,bd:0},agent={sk:3,hc:0,hs:0,bd:2};
 const nest=(svg,x,y,wd,ht,cls)=>svg.replace(/^<svg([^>]*)>/,(m,at)=>`<svg${at.replace(/\s(width|height|class)="[^"]*"/g,'')} x="${x}" y="${y}" width="${wd}" height="${ht}"${cls?` class="${cls}"`:''} overflow="visible">`);
 let fig=figureSVG(look,kit,{num:me.n}).replace(/viewBox="[^"]*"/,'viewBox="-26 0 172 196"').replace(/<g class="arm aL" style="[^"]*">/,'<g class="arm aL" transform="rotate(48 37 64)">');
 const P=nest(suitSVG(pres,{pose:'shake',suit:'#1d2433',tie:T.c1}),58,12,120,200),
  ME=nest(fig,134,10,172,196,'lnme2'),
  AG1=nest(suitSVG(agent,{pose:'clapA',suit:'#4a4f58',tie:'#1f3c88',glasses:true}),262,14,120,200,'lnc1'),
  AG2=nest(suitSVG(agent,{pose:'clapB',suit:'#4a4f58',tie:'#1f3c88',glasses:true}),262,14,120,200,'lnc2');
 const wall=Array.from({length:24},(_,i)=>`<span>${i%3===1?`<em>${esc(tn(club))}</em>`:chip(T)}</span>`).join('');
 el.innerHTML=`<div class="lnarr" style="--c1:${T.c1};--c2:${T.c2}"><div class="lnwall">${wall}</div><div class="lnfloor"></div><div class="lnflash"></div>
  <svg class="lnstage2" viewBox="40 0 360 216" preserveAspectRatio="xMidYMax meet"><ellipse cx="220" cy="211" rx="170" ry="7" fill="#000" opacity=".35"/>${P}${AG1}${AG2}${ME}</svg>
  <div class="lntxt"><small>${t('lnPres')}</small><b>${esc(pc.name)}</b><span>${chip(T)}${tn(club)} · ${t(dur===6?'ln6':'ln12')}</span></div>
  <button class="btn p lnbtn" data-act="arrNext">${t('continue')}</button></div>`;
 ARR.then=()=>{ARR.on=false;el.hidden=true;el.innerHTML='';then()}}}

/* ================= MODOS DE JOGO DO TÉCNICO ================= */
// "assistir e gerenciar": o time joga sozinho; você mexe na pausa (escalação, substituições, tática)
{const _nm=nextMatchPanel;nextMatchPanel=function(C){let h=_nm(C);if(C.k!=='mc'||!fixtureOf(C.L,C.club)||h.includes('mcWatch'))return h;
 h=h.replace(/(<button class="btn p big" data-act="hplay"[\s\S]*?<span class="tx">)[^<]*(<small>)[^<]*/,`$1${t('mcPlay')}$2${t('mcPlaySub')}`);
 const m=h.match(/<button[^>]*data-act="hsim"[\s\S]*?<\/button>/);if(!m)return h;h=h.replace(m[0],'');const sim=m[0].replace(/<span class="tx">[^<]*/,`<span class="tx">${t('mcSim')}`).replace(/style="flex:[^"]*"/,'');
 const i=h.indexOf('data-act="hplay"'),j=h.indexOf('</div>',i);if(i<0||j<0)return h;
 return h.slice(0,j+6)+`<div class="row mcr">${btn(t('mcWatch'),'mcWatch',{cls:'big mcw',ico:'play',sub:t('mcWatchSub')})}${sim}</div>`+h.slice(j+6)}}
{const _p=clMatchPanel;clMatchPanel=function(C,cm){let h=_p(C,cm);if(C.k!=='mc'||h.includes('mcWatchCl'))return h;return h.replace(/<button[^>]*data-act="clSim"/,m=>btn(t('mcWatch'),'mcWatchCl',{cls:'big mcw',ico:'play',sub:t('mcWatchSub')})+m)}}
ACT.mcWatch=()=>{HB.mcWatch=true;try{ACT.hplay()}finally{HB.mcWatch=false}};
ACT.mcWatchCl=()=>{HB.mcWatch=true;try{ACT.clPlay()}finally{HB.mcWatch=false}};
{const _pm=playMatch;playMatch=function(a,b,opt,onEnd){if(HB.mcWatch&&opt){HB.mcWatch=false;opt={...opt,spect:true,proId:null,mcWatch:true}}const r=_pm(a,b,opt,onEnd);try{if(M&&opt&&opt.mcWatch){M.mcWatch=true;spdUI()}}catch(e){}return r}}
// "simular": o resultado leva em conta a tática do hub e se ela combina com os jogadores
function tacFit(w,club){if(typeof mc==='undefined'||!mc||!mc.lg||mc.fired||club!==mc.lg.team||!mc.tac)return 0;const T=mc.tac,ids=pickXI(w,club,mc.form||clubForm(club)).filter(x=>x!=null);
 let sta=0,pac=0,pas=0,def=0,n=0;for(const id of ids){const f=attrFace(w,id);if(!f||f.gk)continue;sta+=f.phy;pac+=f.pac;pas+=f.pas;def+=f.def;n++}if(!n)return 0;sta/=n;pac/=n;pas/=n;def/=n;
 const z=v=>((T[v]??50)-50)/50;let fit=z('prs')*(sta-72)/12+z('wid')*(pac-72)/14+z('tmp')*(pas-72)/14+z('line')*(pac-70)/16+z('pas')*(pas-70)/16+z('cre')*.25+z('org')*.35+z('eff')*.3-Math.max(0,z('agg'))*.15+z('calm')*.1;
 return clamp(fit*.9,-2.2,2.2)}
{const _sd=simDetailed;simDetailed=function(w,a,b,opt={}){try{const fa=tacFit(w,a),fb=tacFit(w,b);if(fa||fb)opt={...opt,modA:(opt.modA||0)+fa,modB:(opt.modB||0)+fb}}catch(e){}return _sd(w,a,b,opt)}}

/* ================= VISUAL: cores do seu time e tema de cada competição ================= */
function lum(h){const n=parseInt(String(h).slice(1),16);if(isNaN(n))return .5;const r=(n>>16&255)/255,g=(n>>8&255)/255,b=(n&255)/255;return .2126*r+.7152*g+.0722*b}
function teamAcc(T){const c=[T.c1,T.c2,T.a1,T.a2].filter(Boolean);return c.find(x=>lum(x)>.18&&lum(x)<.92)||'#ffd23f'}
const LG_TH={pl:'#7b2cbf',ll:'#ff4b44',de:'#d20515',it:'#1c64f2',l1:'#0d1f5c',nl:'#ff6a00'};
{const _r=renderHub;renderHub=function(...a){const r=_r(...a);try{const C=hctx(),root=document.documentElement;
  if(C&&C.club!=null&&TEAMS[C.club]){const T=TEAMS[C.club];root.style.setProperty('--acc',teamAcc(T));root.style.setProperty('--tc1',T.c1);root.style.setProperty('--tc2',T.c2);ui.classList.add('tcol')}
  const tab=HB.tab,th=tab==='uefa'?(HB.ue||'cl'):tab==='cup'?'cup':tab==='table'||tab==='rank'?'lg':'';ui.dataset.th=th;if(C&&C.L)root.style.setProperty('--lgc',LG_TH[C.L.lg||'pl']||'#7b2cbf');
  const st=ui.querySelector('.stage');if(st&&HB._lastTab!==tab){st.classList.add('tabin');HB._lastTab=tab}}catch(e){}return r}}
// fora da central volta a cor padrão
{const _m=ACT.menu;if(_m)ACT.menu=(...a)=>{try{document.documentElement.style.removeProperty('--acc');ui.classList.remove('tcol');ui.dataset.th=''}catch(e){}return _m(...a)}}
// painel do jogo de cada competição com o tema dela
{const _p=clMatchPanel;clMatchPanel=function(C,cm){const h=_p(C,cm);const k=compOfEv(cm.e).replace(/^cup_.*/,'cup');return h.replace('grow clp','grow clp th-'+k)}}
// placar da partida com a cor da competição
{const _pm=playMatch;playMatch=function(a,b,opt,onEnd){try{document.body.dataset.cmp=CUR_COMP?CUR_COMP.replace(/^cup_.*/,'cup'):(typeof camp!=='undefined'&&hctx()&&hctx().L&&hctx().L.lg)||''}catch(e){}return _pm(a,b,opt,onEnd)}}

K('ctT','Contrato','Contract','Contrato','Contrat','Contratto','Vertrag');K('ctTitle','Detalhes da proposta','Offer details','Detalles de la oferta','Détails de l’offre','Dettagli dell’offerta','Angebotsdetails');
K('ctType','Tipo','Type','Tipo','Type','Tipo','Art');K('ctLoan','Empréstimo','Loan','Cesión','Prêt','Prestito','Leihe');K('ctTransfer','Transferência','Transfer','Traspaso','Transfert','Trasferimento','Transfer');K('ctFirst','Primeiro contrato profissional','First professional contract','Primer contrato profesional','Premier contrat pro','Primo contratto','Erster Profivertrag');
K('ctSal','Salário','Wage','Salario','Salaire','Stipendio','Gehalt');K('ctWeek','semana','week','semana','semaine','settimana','Woche');K('ctDur','Duração','Length','Duración','Durée','Durata','Laufzeit');K('ctYears','{0} anos','{0} years','{0} años','{0} ans','{0} anni','{0} Jahre');
K('ctRoleT','Importância no time','Squad role','Importancia','Rôle','Ruolo','Rolle');K('ctLoanFee','Taxa de empréstimo','Loan fee','Tasa de cesión','Frais de prêt','Costo del prestito','Leihgebühr');K('ctBonus','Luvas','Signing bonus','Prima de fichaje','Prime à la signature','Bonus alla firma','Handgeld');
K('ctClause','Multa rescisória','Release clause','Cláusula de rescisión','Clause libératoire','Clausola rescissoria','Ausstiegsklausel');K('ctCc','Confiança inicial do técnico','Starting coach trust','Confianza inicial','Confiance initiale','Fiducia iniziale','Anfangsvertrauen');
K('ctImp','Importância no elenco','Importance in the squad','Importancia en la plantilla','Importance dans l’effectif','Importanza in rosa','Bedeutung im Kader');K('ctSign','Assinar contrato','Sign contract','Firmar contrato','Signer','Firma','Unterschreiben');K('ctBack','Voltar','Back','Volver','Retour','Indietro','Zurück');
for(const[k,a,b]of[['star','Estrela do time','O técnico monta o time ao seu redor.'],['start','Titular','Deve começar a maioria dos jogos.'],['rot','Rotação','Divide a posição e joga bastante.'],['sub','Reserva','Entra durante os jogos e precisa ganhar espaço.'],['young','Promessa','Vai treinar e esperar a vez; empréstimo é provável.']])K('ctR_'+k,a,{star:'Star player',start:'Starter',rot:'Rotation',sub:'Substitute',young:'Prospect'}[k],a,a,a,a),K('ctRD_'+k,b,b,b,b,b,b);
K('ln6','6 meses','6 months','6 meses','6 mois','6 mesi','6 Monate');K('ln12','1 temporada','1 season','1 temporada','1 saison','1 stagione','1 Saison');
K('nLoanList','{0} foi colocado na lista de empréstimos','{0} has been made available for loan','{0} está en la lista de cesiones','{0} est placé sur la liste des prêts','{0} è nella lista dei prestiti','{0} steht auf der Leihliste');
K('nLoanOff','Propostas de empréstimo: {0}','Loan offers: {0}','Ofertas de cesión: {0}','Offres de prêt : {0}','Offerte di prestito: {0}','Leihangebote: {0}');
K('nLoanMe','{0} é emprestado ao {1} por {2}','{0} joins {1} on loan for {2}','{0} cedido al {1} por {2}','{0} prêté à {1} pour {2}','{0} in prestito al {1} per {2}','{0} wird für {2} an {1} verliehen');
K('nLoanBack','Fim do empréstimo: {0} volta ao {1}','Loan over: {0} returns to {1}','Fin de la cesión: {0} vuelve al {1}','Fin du prêt : {0} revient à {1}','Fine prestito: {0} torna al {1}','Leihe beendet: {0} kehrt zu {1} zurück');
K('lnListed','Você está na lista de empréstimos','You are available for loan','Estás en la lista de cesiones','Tu es sur la liste des prêts','Sei nella lista prestiti','Du stehst auf der Leihliste');
K('lnListedSub','Sem espaço nos 2 primeiros jogos. Chegam 2 propostas por semana de clubes onde você teria minutos.','No room in the first 2 games. 2 offers a week arrive from clubs where you would play.','Sin minutos en los 2 primeros partidos. Llegan 2 ofertas por semana.','Pas de place après 2 matchs. 2 offres par semaine arrivent.','Nessuno spazio nelle prime 2 partite. Arrivano 2 offerte a settimana.','Keine Einsätze in den ersten 2 Spielen. Pro Woche kommen 2 Angebote.');
K('lnWait','As próximas propostas chegam na semana que vem.','More offers arrive next week.','Más ofertas la próxima semana.','D’autres offres la semaine prochaine.','Altre offerte la prossima settimana.','Nächste Woche kommen neue Angebote.');
K('lnNow','Emprestado ao {0} até {1}','On loan at {0} until {1}','Cedido al {0} hasta {1}','Prêté à {0} jusqu’au {1}','In prestito al {0} fino a {1}','An {0} verliehen bis {1}');K('lnSeasonEnd','o fim da temporada','the end of the season','el final de la temporada','la fin de saison','fine stagione','Saisonende');
K('lnPres','Apresentado por empréstimo','Presented on loan','Presentado como cedido','Présenté en prêt','Presentato in prestito','Als Leihspieler vorgestellt');
K('mcPlay','Jogar e gerenciar','Play and manage','Jugar y dirigir','Jouer et gérer','Gioca e gestisci','Spielen & managen');K('mcPlaySub','Você controla o time e mexe na pausa','You control the team and manage in pause','Controlas al equipo','Tu contrôles l’équipe','Controlli la squadra','Du steuerst das Team');
K('mcWatch','Assistir e gerenciar','Watch and manage','Ver y dirigir','Regarder et gérer','Guarda e gestisci','Zuschauen & managen');K('mcWatchSub','O time joga sozinho · pausa para mudar','The team plays itself · pause to change','El equipo juega solo','L’équipe joue seule','La squadra gioca da sola','Team spielt allein');
K('mcSim','Simular pela tática','Simulate with tactics','Simular con la táctica','Simuler avec la tactique','Simula con la tattica','Mit Taktik simulieren');
