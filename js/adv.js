// SoccerGame — avançar no calendário com animação dia a dia: dá para parar a qualquer momento e para sozinho
// nos jogos, no dia do treino e nos outros eventos (sorteios, Champions, seleção)
function hubToday(L){const c=curDate(L);if(!L.today)L.today=isoAdd(c,-4);if(L.today>c)L.today=c;const lp=L.round>0?L.dates[L.round-1]:null;if(lp&&L.today<lp)L.today=lp;return L.today}
// próximos compromissos a partir de hoje
function hubEvents(C){const{L,k}=C,out=[];if(L.done||(k==='mc'&&mc.fired))return out;const nd=L.dates[L.round];
 if(nd)out.push({d:nd,k:'match'});
 if(k==='pc'&&nd&&!(pc.tr&&pc.tr.k===trKey(L)))out.push({d:isoAdd(nd,-3),k:'train'});
 const cm=typeof myClEv==='function'?myClEv(L):null;if(cm)out.push({d:cm.e.d,k:'cl'});
 const cd=typeof myClDraw==='function'?myClDraw(L):null;if(cd)out.push({d:cd.d,k:'draw'});
 const ne=k==='pc'&&typeof myNatEv==='function'?myNatEv(L):null;if(ne)out.push({d:ne.d,k:'nat'});
 return out.sort((a,b)=>a.d<b.d?-1:1)}
function nextStop(C,target){const td=hubToday(C.L),ev=hubEvents(C).filter(e=>e.d>td);const e=ev[0];if(!e)return null;if(target&&target<e.d)return{d:target,k:'date'};return e}
let ADV=null,ADV_THEN=null;
function advAnim(target){const C=hctx(),L=C.L,from=hubToday(L),stop=nextStop(C,target);if(!stop){toast(t('advNothing'));return}
 const days=[];for(let d=isoAdd(from,1);d<=stop.d;d=isoAdd(d,1))days.push(d);if(!days.length){renderHub();return}
 const evs=hubEvents(C);let el=$('advx');if(!el){el=document.createElement('div');el.id='advx';document.body.appendChild(el)}el.hidden=false;
 const strip=days.slice(0,40).map((d,i)=>{const e=evs.find(x=>x.d===d);return`<i data-i="${i}" class="${e?'ev ev-'+e.k:''}"><small>${new Date(d+'T12:00:00Z').getUTCDate()}</small></i>`}).join('');
 el.innerHTML=`<div class="advp"><div class="advcal"><span id="axm"></span><b id="axd"></b><small id="axw"></small></div><div class="axstrip" id="axs">${strip}</div><p class="axnext">${t('advTo',t('ev_'+stop.k),fmtD(stop.d,{weekday:'long',day:'numeric',month:'long'}))}</p>${btn(t('advStop'),'advStop',{cls:'p big'})}</div>`;
 ADV={i:0,days,stop,C,stopped:false};el.onclick=e=>{const b=e.target.closest('[data-act="advStop"]');if(b&&ADV)ADV.stopped=true};
 const show=d=>{const x=new Date(d+'T12:00:00Z'),loc=S.lang||'pt';$('axd').textContent=x.getUTCDate();$('axm').textContent=x.toLocaleDateString(loc,{month:'long',year:'numeric',timeZone:'UTC'});$('axw').textContent=x.toLocaleDateString(loc,{weekday:'long',timeZone:'UTC'});
  const cv=$('advx').querySelector('.advcal');cv.classList.remove('flip');void cv.offsetWidth;cv.classList.add('flip');
  document.querySelectorAll('#axs i').forEach((n,k)=>n.classList.toggle('on',k<=ADV.i));const cur=document.querySelector(`#axs i[data-i="${ADV.i}"]`);if(cur)cur.scrollIntoView({inline:'center',block:'nearest'})};
 show(days[0]);
 const tick=()=>{if(!ADV)return;const A=ADV;L.today=A.days[A.i];
  if(A.stopped||A.i>=A.days.length-1){const done=!A.stopped||A.i>=A.days.length-1;ADV=null;persist();setTimeout(()=>{el.hidden=true;renderHub();const th=ADV_THEN;ADV_THEN=null;if(th&&done&&!A.stopped){th(A.stop);return}if(done&&A.stop.k!=='date')toast(t('arr_'+A.stop.k))},A.stopped?150:650);return}
  A.i++;show(A.days[A.i]);setTimeout(tick,A.days.length>20?70:140)};
 setTimeout(tick,260)}
ACT.advGo=()=>advAnim(null);
ACT.hadv=()=>{if(!HB.sel)return;const s=HB.sel;HB.sel=null;advAnim(s)};
// data de hoje no cabeçalho e o botão de avançar no próximo jogo
{const _hh=hhead;hhead=function(C){let h=_hh(C);if(C.L&&C.L.dates&&!C.L.done&&C.k!=='ucl'&&C.k!=='wc'){const o=fmtD(curDate(C.L),{weekday:'short',day:'numeric',month:'short'}),n=fmtD(hubToday(C.L),{weekday:'short',day:'numeric',month:'short'});h=h.replace(o,n)}return h}}
{const _nm2=nextMatchPanel;nextMatchPanel=function(C){let h=_nm2(C);const L=C.L;if(L.done)return h;const td=hubToday(L),nd=L.dates[L.round];if(!nd)return h;
 const left=Math.round((new Date(nd)-new Date(td))/864e5);const tag=left>0?`<small class="adt">${left===1?t('inDay1'):t('inDaysS',left)}</small>`:`<small class="adt up">${t('matchTodayS')}</small>`;
 // contagem regressiva embaixo do "x", sem ocupar uma linha a mais
 h=h.replace(/(<div class="mid[^"]*">)([^<]*)(<\/div>)/,(m,a,b,c)=>a+b+tag+c);
 if(left>0){const st=nextStop(C,null),ab=btn(t('advance'),'advGo',{cls:'advb',ico:'cal',sub:st?t('ev_'+st.k):''});if(h.includes('<div class="row">'))h=h.replace('<div class="row">',`<div class="row advr">${ab}</div><div class="row">`);else h=h.replace(/<button[^>]*data-act="hsim"/,m=>`<div class="row">${ab}</div>`+m)}
 return h}}
// o treino só abre a partir do dia do treino (3 dias antes do jogo)
{const _ta=trAvail;trAvail=function(C){const a=_ta(C);if(a&&!a.done&&hubToday(C.L)<a.d)a.locked=true;return a}}
{const _to=ACT.trOpen;ACT.trOpen=()=>{const a=trAvail(hctx());if(a&&a.locked){toast(t('trLocked',fmtD(a.d,{weekday:'long',day:'numeric',month:'short'})));return}_to()}}
[['advance','Avançar','Advance','Avanzar','Avancer','Avanza','Weiter'],['advStop','Parar','Stop','Parar','Arrêter','Ferma','Stopp'],
 ['advTo','Até: {0} · {1}','Until: {0} · {1}','Hasta: {0} · {1}','Jusqu\'à : {0} · {1}','Fino a: {0} · {1}','Bis: {0} · {1}'],
 ['advNothing','Nenhum compromisso pela frente','Nothing ahead','Nada por delante','Rien à venir','Niente in programma','Nichts geplant'],
 ['ev_match','Dia de jogo','Match day','Día de partido','Jour de match','Giorno della partita','Spieltag'],['ev_train','Treino','Training','Entrenamiento','Entraînement','Allenamento','Training'],
 ['ev_cl','Champions League','Champions League','Champions League','Ligue des champions','Champions League','Champions League'],['ev_draw','Sorteio','Draw','Sorteo','Tirage','Sorteggio','Auslosung'],
 ['ev_nat','Seleção','National team','Selección','Sélection','Nazionale','Nationalteam'],['ev_date','Data escolhida','Chosen date','Fecha elegida','Date choisie','Data scelta','Gewähltes Datum'],
 ['arr_match','Dia de jogo!','Match day!','¡Día de partido!','Jour de match !','Giorno della partita!','Spieltag!'],['arr_train','Dia de treino! Mostre serviço ao técnico.','Training day! Impress the coach.','¡Día de entrenamiento!','Jour d\'entraînement !','Giorno di allenamento!','Trainingstag!'],
 ['arr_cl','Dia de Champions!','Champions League day!','¡Día de Champions!','Jour de Ligue des champions !','Giorno di Champions!','Champions-League-Tag!'],['arr_draw','Dia de sorteio!','Draw day!','¡Día de sorteo!','Jour de tirage !','Giorno del sorteggio!','Auslosungstag!'],
 ['arr_nat','Convocação da seleção!','National team duty!','¡Convocatoria!','Sélection nationale !','Convocazione!','Länderspiel!'],
 ['inDaysS','em {0} dias','in {0} days','en {0} días','dans {0} j','tra {0} giorni','in {0} Tagen'],['inDay1','amanhã','tomorrow','mañana','demain','domani','morgen'],['matchTodayS','hoje','today','hoy','aujourd\'hui','oggi','heute'],['inDays','Jogo em {0} dia(s)','Match in {0} day(s)','Partido en {0} día(s)','Match dans {0} jour(s)','Partita tra {0} giorno/i','Spiel in {0} Tag(en)'],['matchToday','Jogo hoje','Match today','Partido hoy','Match aujourd\'hui','Partita oggi','Spiel heute'],
 ['trLocked','O treino é na {0}','Training is on {0}','El entrenamiento es el {0}','L\'entraînement est le {0}','L\'allenamento è il {0}','Training am {0}']].forEach(a=>K(...a));
