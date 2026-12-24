// SoccerGame — parte 42: melhor em campo no fim do jogo (cena de 8 s + estatística no perfil), sem vídeos antes dos jogos,
// perfil do jogador redesenhado, festa de campeão no palco CHAMPIONS, prêmios das competições, balão de campeão/eliminado
// com a chave da fase, e o editor completo com saves.
[
 ['mo42T','Melhor em campo','Player of the match','Mejor del partido','Homme du match','Migliore in campo','Spieler des Spiels'],
 ['mo42Nota','Nota','Rating','Nota','Note','Voto','Note'],
 ['mo42G','Gols','Goals','Goles','Buts','Gol','Tore'],
 ['mo42A','Assist.','Assists','Asist.','Passes déc.','Assist','Vorlagen'],
 ['mo42P','Passes','Passes','Pases','Passes','Passaggi','Pässe'],
 ['mo42S','Chutes no gol','Shots on target','Tiros a puerta','Tirs cadrés','Tiri in porta','Schüsse aufs Tor'],
 ['mo42K','Desarmes','Tackles','Entradas','Tacles','Contrasti','Zweikämpfe'],
 ['mo42D','Defesas','Saves','Paradas','Arrêts','Parate','Paraden'],
 ['mo42Sea','Melhor em campo','Player of the match','Mejor del partido','Homme du match','Migliore in campo','Spieler des Spiels'],
 ['mo42Prof','{0} na temporada · {1} na carreira','{0} this season · {1} career','{0} en la temporada · {1} en la carrera','{0} cette saison · {1} en carrière','{0} in stagione · {1} in carriera','{0} diese Saison · {1} Karriere'],
].forEach(a=>{if(!DICT[a[0]])K(...a)});

/* ================= 1. SEM VÍDEOS ANTES DOS JOGOS ================= */
// os vídeos de apresentação da UEFA antes das partidas saem; a partida começa direto (os vídeos de sorteio continuam)
playIntro=function(cb){VID_NEXT=null;cb()};

/* ================= 2. MELHOR EM CAMPO ================= */
let MOTM42=null;// {pid,ti:[a,b],v} — escolhido na partida; vale também para o resultado salvo da carreira
function mo42Rate(p,w){const t=p.team,gf=M.score[t],ga=M.score[t^1],st=p.st||{};
 const me=(p===M.pro||p===M.proOff||p.pid==='me')&&M.rt;
 if(me){let v=M.rt.v+(gf>ga?.25:gf<ga?-.25:0)+(ga===0&&p.role<=1?(p.role===1?.4:.16):0);return Math.round(clamp(v,3,10)*10)/10}
 if(w&&p.pid!=null&&w.pl[p.pid])return rateFromStats(w,p.pid,{g:0,a:0,pa:0,pc:0,tk:0,sh:0,sot:0,sv:0,...st},gf,ga);
 const r=6.2+Math.sign(gf-ga)*.45+(st.g||0)*1.05+(st.a||0)*.65+(st.pc||0)*.035+(st.tk||0)*.15+(st.sot||0)*.08+(st.sv||0)*.22-Math.max(0,(st.pa||0)-(st.pc||0))*.06+(p.role<=1?(ga===0?.6:-.2*Math.max(0,ga-1)):0)+((p.o||75)-78)*.012;
 return Math.round(clamp(r,3,10)*10)/10}
function mo42Pick(){const w=matchW();let best=null,bv=-1;
 for(const p of M.players){if(p.off||p.actor||p.bib||p.role===9||p.team>1||p.team<0)continue;const v=mo42Rate(p,w);if(v>bv||(v===bv&&best&&(p.st&&p.st.g||0)>(best.st&&best.st.g||0))){bv=v;best=p}}
 return best?{p:best,v:bv}:null}
function mo42Html(p,v){const st={g:0,a:0,pa:0,pc:0,tk:0,sh:0,sot:0,sv:0,...(p.st||{})},T=TEAMS[M.teams[p.team].i],s=M.score;
 const rows=[[t('mo42G'),st.g],[t('mo42A'),st.a],[t('mo42P'),`${st.pc}/${st.pa}`],p.role===0?[t('mo42D'),st.sv]:[t('mo42S'),`${st.sot}/${st.sh}`],[t('mo42K'),st.tk]];
 return`<div class="mo42in"><div class="mo42cd">${mcardHTML(p)}</div><div class="mo42tx"><div class="mo42k"><span>★</span>${t('mo42T')}</div>
  <div class="mo42nm">${esc(surname(p.nm||''))}<small>${chip(T)}${esc(T.s)} · ${TEAMS[M.teams[0].i].s} ${s[0]} – ${s[1]} ${TEAMS[M.teams[1].i].s}</small></div>
  <div class="mo42rt" style="--rc:${rtColor(v)}"><b>${v.toFixed(1)}</b><small>${t('mo42Nota')}</small></div>
  <div class="mo42st">${rows.map(([k,x])=>`<div><b>${x}</b><small>${k}</small></div>`).join('')}</div></div></div>`}
function mo42Scene(done){const pk=mo42Pick();if(!pk){done();return}const p=pk.p,v=pk.v;
 MOTM42={pid:p.pid,ti:[M.teams[0].i,M.teams[1].i],v,nm:p.nm||''};
 // os outros saem de campo; ele vem caminhando devagar até a câmera e acena para a torcida
 const others=M.players.filter(q=>q!==p&&!q.off&&!q.actor);for(const q of others){q.down=0;q.x=W/2+(q.team?18:-18)+((q.num|0)%5-2)*5;q.y=H+58+((q.num|0)%3)*4;q.vx=q.vy=0;q._mo={tx:q.x,ty:H+70,sp:30}}
 const sx=clamp(p.x,W*.32,W*.68),sy=H*.6,tx=sx+(sx>W/2?-14:14),ty=H*.9;p.x=sx;p.y=sy;p.vx=p.vy=0;p.down=0;p.slide=0;p.stun=0;p.pose=0;p.poseT=0;p.fx=0;p.fy=1;
 const ov=document.createElement('div');ov.id='mo42';ov.innerHTML=mo42Html(p,v);document.body.appendChild(ov);
 setTimeout(()=>ov.classList.add('on'),450);try{sfx.crowd&&sfx.crowd(.5)}catch(e){}
 const C={kind:'motm',hideBall:true,hideRef:true,dur:8,cap:t('mo42T')+' · '+(p.nm||''),capT:7.6,capC:'#f5c518',cut:true,cam:{x:p.x+34,y:p.y-12,h:54,back:150,vw:150,lerp:.08},
  run(dt,T){for(const q of others){const m=q._mo;if(goTo(q,m.tx,m.ty,m.sp,dt))stand(q);if(q.pose!==0)setP(q,0)}
   if(T<.5){stand(p);p.fx=0;p.fy=1}else if(T<5.6){if(goTo(p,tx,ty,26,dt)){stand(p);p.fx=0;p.fy=1}else setP(p,0)}
   else{stand(p);p.fx=0;p.fy=1;setP(p,5)}
   this.cam.x=p.x+lerpN(34,29,ez(T/8));this.cam.y=p.y-12;this.cam.vw=lerpN(150,128,ez(T/8))}};
 C.done=()=>{ov.classList.remove('on');ov.classList.add('out');setTimeout(()=>ov.remove(),400);for(const q of others)q._mo=null;p.pose=0;done()};
 cineStart(C)}
{const _fm=finishMatch;finishMatch=function(){
 if(!M||M.demo||M.mo42||M.celDone)return _fm();
 M.mo42=true;MOTM42=null;let go=false;try{go=cineOK()&&!M.ffSub&&(M.speed||1)<=1}catch(e){}
 const fin=()=>{if(!M)return;const f=M.onEnd;if(f&&!M._mo42W){M._mo42W=1;M.onEnd=r=>{try{if(MOTM42&&!r.motm)r.motm=(MOTM42.nm||'')+' · '+MOTM42.v.toFixed(1)}catch(e){}return f(r)}}return _fm()};
 if(!go){try{const pk=mo42Pick();if(pk)MOTM42={pid:pk.p.pid,ti:[M.teams[0].i,M.teams[1].i],v:pk.v,nm:pk.p.nm||''}}catch(e){}return fin()}
 try{mo42Scene(fin)}catch(e){console.error(e);fin()}}}
// o craque da partida vale no resultado salvo; e cada prêmio conta no jogador (temporada e carreira)
{const _ar=applyResult;applyResult=function(w,r,xis,rt,sk){const out=_ar(w,r,xis,rt,sk);try{
 const m=MOTM42;if(m&&m.pid!=null&&r.rt&&r.rt[m.pid]!=null&&((r.a===m.ti[0]&&r.b===m.ti[1])||(r.a===m.ti[1]&&r.b===m.ti[0]))){r.motm=m.pid;MOTM42=null}
 if(r.motm!=null&&w.pl[r.motm]){const d=w.pl[r.motm];d.mom=(d.mom||0)+1;d.momT=(d.momT||0)+1;if(sk){d.momk=d.momk||{};d.momk[sk]=(d.momk[sk]||0)+1}}}catch(e){console.error(e)}return out}}
// virada da temporada: o histórico guarda os prêmios e o contador da temporada zera
{const _rw=rolloverWorld;rolloverWorld=function(w,...a){try{if(typeof pc!=='undefined'&&pc&&pc.lg&&pc.lg.w===w&&pc.hist&&pc.hist.length){const h=pc.hist[pc.hist.length-1];if(h&&h.mom==null)h.mom=(w.pl.me&&w.pl.me.mom)||0}}catch(e){}
 const r=_rw(w,...a);try{for(const id in w.pl){const d=w.pl[id];if(d){d.mom=0;d.momk=null}}}catch(e){}return r}}
// perfil de qualquer jogador: linha "Melhor em campo"
{const _ps=profileScreen;profileScreen=function(id,...a){const r=_ps(id,...a);try{const w=hctx().w,d=w.pl[id];const box=document.querySelector('#ui .pfi');
 if(d&&box&&!box.querySelector('.pfr.mo42r')){const x=document.createElement('div');x.className='pfr mo42r';x.innerHTML=`<small>${t('mo42Sea')}</small><b>★ ${t('mo42Prof',d.mom||0,d.momT||0)}</b>`;box.appendChild(x)}}catch(e){}return r}}

/* ================= 3. PERFIL DO JOGADOR (CARREIRA) REDESENHADO ================= */
[
 ['p42Sale','Pedir transferência','Request a transfer','Pedir el traspaso','Demander un transfert','Chiedere la cessione','Wechsel beantragen'],
 ['p42Loan','Pedir empréstimo','Request a loan','Pedir una cesión','Demander un prêt','Chiedere il prestito','Leihe beantragen'],
 ['p42Undo','Retirar pedido','Withdraw request','Retirar petición','Retirer la demande','Ritira la richiesta','Antrag zurückziehen'],
 ['p42LvSale','Sair da lista de transferências','Leave the transfer list','Salir de la lista de traspasos','Quitter la liste des transferts','Uscire dalla lista cessioni','Transferliste verlassen'],
 ['p42LvLoan','Sair da lista de empréstimos','Leave the loan list','Salir de la lista de cesiones','Quitter la liste des prêts','Uscire dalla lista prestiti','Leihliste verlassen'],
 ['p42Wait','Aguardando o técnico · resposta até {0}','Waiting for the coach · answer by {0}','Esperando al técnico · respuesta el {0}','En attente du coach · réponse le {0}','In attesa del tecnico · risposta entro il {0}','Warte auf den Trainer · Antwort bis {0}'],
 ['p42SaleI','O clube decide se te coloca à venda','The club decides whether to sell you','El club decide si te vende','Le club décide de te vendre ou non','Il club decide se cederti','Der Verein entscheidet über einen Verkauf'],
 ['p42LoanI','O clube decide se te empresta','The club decides whether to loan you out','El club decide si te cede','Le club décide de te prêter ou non','Il club decide se prestarti','Der Verein entscheidet über eine Leihe'],
 ['p42OnSale','Você está na lista de transferências','You are on the transfer list','Estás en la lista de traspasos','Tu es sur la liste des transferts','Sei nella lista cessioni','Du stehst auf der Transferliste'],
 ['p42OnLoan','Você está na lista de empréstimos','You are on the loan list','Estás en la lista de cesiones','Tu es sur la liste des prêts','Sei nella lista prestiti','Du stehst auf der Leihliste'],
 ['p42Busy','Espere a resposta do outro pedido','Wait for the answer to your other request','Espera la respuesta de la otra petición','Attends la réponse à l’autre demande','Aspetta la risposta all’altra richiesta','Warte auf die Antwort zum anderen Antrag'],
 ['p42Mkt','Mercado','Market','Mercado','Marché','Mercato','Markt'],
 ['p42Car','Carreira','Career','Carrera','Carrière','Carriera','Karriere'],
 ['p42Sea','Temporada {0}','Season {0}','Temporada {0}','Saison {0}','Stagione {0}','Saison {0}'],
 ['p42Prog','Progresso para {0}','Progress to {0}','Progreso hacia {0}','Progression vers {0}','Progresso verso {0}','Fortschritt zu {0}'],
 ['p42Undone','Pedido retirado','Request withdrawn','Petición retirada','Demande retirée','Richiesta ritirata','Antrag zurückgezogen'],
 ['p42OnLn','Emprestado até o fim da temporada','On loan until the end of the season','Cedido hasta final de temporada','Prêté jusqu’à la fin de la saison','In prestito fino a fine stagione','Bis Saisonende verliehen'],
 ['p42Moved','Transferência acertada para a próxima janela','Transfer agreed for the next window','Traspaso acordado para la próxima ventana','Transfert conclu pour le prochain mercato','Trasferimento concordato per la prossima finestra','Wechsel für das nächste Fenster vereinbart'],
 ['p42Pts','{0} pts','{0} pts','{0} pts','{0} pts','{0} pts','{0} Pkt.'],
].forEach(a=>{if(!DICT[a[0]])K(...a)});
const P42I={up:'<path d="M12 3l7 7h-4.5v10h-5V10H5z"/>',edit:'<path d="M4 17.2V20h2.8L17.6 9.2l-2.8-2.8zM19.7 7.1a1 1 0 000-1.4l-1.4-1.4a1 1 0 00-1.4 0l-1.2 1.2 2.8 2.8z"/>',
 shirt:'<path d="M8 3l-5 3 2 4 2-1v12h10V9l2 1 2-4-5-3c-.5 1.6-2 2.6-4 2.6S8.5 4.6 8 3z"/>',cup:'<path d="M7 3h10v3h3c0 3.5-1.8 5.6-4.4 6A5 5 0 0113 15v3h3v3H8v-3h3v-3a5 5 0 01-2.6-3C5.8 11.6 4 9.5 4 6h3zm-1 5c.4 1.4 1.1 2.2 2 2.6V8zm11 0v2.6c.9-.4 1.6-1.2 2-2.6z"/>',
 swap:'<path d="M7 4l-4 4 4 4V9h9V7H7zm10 8v3H8v2h9v3l4-4z"/>',loan:'<path d="M12 4a8 8 0 017.7 6H22l-3.5 4-3.5-4h2.5A6 6 0 106 13H4a8 8 0 018-9zm-1 4h2v4.4l3 1.8-1 1.7-4-2.4z"/>',
 undo:'<path d="M9 5L3 10l6 5v-3.4c4.6 0 7.6 1.4 9.6 5.4-.7-5.4-3.6-9.4-9.6-10z"/>',exit:'<path d="M10 3h9v18h-9v-2h7V5h-7zm-1 5l1.4 1.4L8.8 11H15v2H8.8l1.6 1.6L9 16l-4-4z"/>',star:'<path d="M12 2.5l2.9 6.2 6.8.7-5.1 4.6 1.5 6.7L12 17.3 5.9 20.7l1.5-6.7L2.3 9.4l6.8-.7z"/>'};
const p42i=k=>`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${P42I[k]||''}</svg>`;
function p42Tile(ic,lb,sub,act,o={}){return`<button class="pf42t ${o.cls||''}" data-act="${act}"${o.v!=null?` data-v="${o.v}"`:''}${o.dis?' disabled':''}><i>${p42i(ic)}</i><span><b>${lb}</b><small>${sub||''}</small></span>${o.badge?`<em>${o.badge}</em>`:''}</button>`}
// botão que alterna: pedir → retirar pedido; na lista → sair da lista (o técnico decide)
function p42Req(kind){const q=pc.req,L=pc.lg,list=kind==='sale'?pc.saleList:pc.loanList,stay=kind==='sale'?'staySale':'stayLoan',ic=kind==='sale'?'swap':'loan';
 const due=q?fmtD(q.due,{day:'numeric',month:'short'}):'';
 if(pc.loan)return p42Tile(ic,t(kind==='sale'?'p42Sale':'p42Loan'),t('p42OnLn'),'p42Blk',{dis:true});
 if(pc.move)return p42Tile(ic,t(kind==='sale'?'p42Sale':'p42Loan'),t('p42Moved'),'p42Blk',{dis:true});
 if(q&&(q.k===kind||q.k===stay))return p42Tile('undo',t('p42Undo'),t('p42Wait',due),'p42Undo',{cls:'pend'});
 if(list){const cd=pc.stayCd&&hubToday(L)<pc.stayCd;return p42Tile('exit',t(kind==='sale'?'p42LvSale':'p42LvLoan'),cd?t('stayCd',fmtD(pc.stayCd,{day:'numeric',month:'short'})):t(kind==='sale'?'p42OnSale':'p42OnLoan'),'stayAsk',{v:kind,cls:'listed',dis:!!(cd||q)})}
 return p42Tile(ic,t(kind==='sale'?'p42Sale':'p42Loan'),q?t('p42Busy'):t(kind==='sale'?'p42SaleI':'p42LoanI'),kind==='sale'?'reqSale':'reqLoan',{dis:!!q})}
ACT.p42Undo=()=>{if(!pc||!pc.req)return;const k=pc.req.k;if(!['loan','sale','stayLoan','staySale'].includes(k))return;pc.req=null;
 try{mailAdd(pc.lg,'reqCancel',t(k==='loan'||k==='stayLoan'?'req_loan':'req_sale'))}catch(e){}persist();toast(t('p42Undone'));renderHub(true)};
ACT.p42Blk=()=>{};
{const _me=TABF.me;TABF.me=C=>{if(C.k!=='pc'||!pc)return _me(C);const w=C.w,d=w.pl.me,b=pbase(w,'me'),L=C.L,s=d.s,v=pvalue(w,'me'),T=TEAMS[d.c];
 const avg=s[0]?(s[5]/s[0]).toFixed(2):'–',form=d.l.length?(d.l.reduce((x,y)=>x+y,0)/d.l.length):null,ov=Math.floor(d.o),pr=Math.round((d.o%1)*100);
 const sea=t('p42Sea',`${String(L.season).slice(2)}/${String(L.season+1).slice(2)}`),ct=pc.ct&&pc.ct.until!=null?t('ctUntil',pc.ct.until+1):'';
 const st=[[s[0],t('sGames')],[s[1],t('sGoals')],[s[2],t('sAssists')],[avg,t('sRating')],[d.mom||0,t('mo42Sea'),'mo']];
 const rts=d.l.length?d.l.map(r=>`<i style="--rc:${rtColor(r)}">${r.toFixed(1)}</i>`).join(''):`<span class="note">${t('noGames')}</span>`;
 const hero=`<div class="pf42h"><div class="pf42cd">${fifaCard(w,'me',{cls:'sm',act:'pprof'})}</div><div class="pf42in">
  <div class="pf42nm"><b>${esc(pc.name)}</b><span>#${d.n}</span></div>
  <div class="pf42tg"><span class="pos">${posS(b.pos)}</span><span>${t('age',d.a)}</span><span class="cl">${chip(T)}${esc(tn(d.c))}</span></div>
  <div class="pf42kv"><div><small>${t('value')}</small><b class="val">${money(v)}</b></div><div><small>${t('formS')}</small><b style="color:${form?rtColor(form):'inherit'}">${form?form.toFixed(1):'–'}</b></div><div><small>OVR</small><b>${ov}</b></div></div>
  <div class="pf42pg"><small>${t('p42Prog',ov+1)}${ct?` · ${ct}`:''}</small><div class="xp"><i style="width:${pr}%"></i></div></div>
  ${ccBar()}</div></div>
  <div class="pf42st"><h5>${sea}</h5><div>${st.map(([x,k,c])=>`<div class="${c||''}">${c?`<i>${p42i('star')}</i>`:''}<b>${x}</b><small>${k}</small></div>`).join('')}</div></div>`;
 const evo=typeof evoOn==='function'&&evoOn();let pts=0;if(evo){try{evoInit();pts=pc.ev.pts|0}catch(e){}}
 const car=[evo?p42Tile('up',t('evoT'),t('evoBtn',pts),'evoOpen',{cls:pts?'hot':'',badge:pts?t('p42Pts',pts):''}):'',p42Tile('edit',t('editPlayer'),t('editSub'),'pcEdit'),
  p42Tile('shirt',t('shirt')+' #'+d.n,t('changeNum'),'numPick'),p42Tile('cup',t('ttT'),t('ttBtn',(pc.tt||[]).length),'ttOpen')].filter(Boolean).join('');
 const right=`<div class="pf42r"><div class="pf42rt"><h5>${t('lastRatings')}</h5><div class="pf42rs">${rts}</div></div>
  <h5>${t('p42Mkt')}</h5><div class="pf42g2">${p42Req('sale')}${p42Req('loan')}</div>
  <h5>${t('p42Car')}</h5><div class="pf42g2">${car}</div></div>`;
 return{st:'g2 pf42',b:pnl(t('tab_me'),hero,{cls:'grow pf42p'})+pnl(null,right,{cls:'grow pf42p pf42q'})}}}

/* ================= 4. FESTA DE CAMPEÃO: PALCO COM COBERTURA E FACHADA "CHAMPIONS" ================= */
[
 ['ch42Cap','Capitão','Captain','Capitán','Capitaine','Capitano','Kapitän'],
 ['ch42Sub','{0} · Temporada {1}','{0} · Season {1}','{0} · Temporada {1}','{0} · Saison {1}','{0} · Stagione {1}','{0} · Saison {1}'],
].forEach(a=>{if(!DICT[a[0]])K(...a)});
// cores do palco por competição
function ch42Theme(logo){const l=String(logo||'');
 if(/uecl/.test(l))return{k:'ecl',a:'#0a3a28',b:'#02160f',c:'#19e28b',d:'#b6ffd9'};
 if(/uel/.test(l))return{k:'el',a:'#2a1606',b:'#0c0703',c:'#ff7a1a',d:'#ffd0a6'};
 if(/ucl/.test(l))return{k:'cl',a:'#0d2b6b',b:'#040d24',c:'#cfd8e6',d:'#ffffff'};
 if(/^cup|cup-|copa|pokal|coppa|beker|taca|coupe|fa-/.test(l))return{k:'cup',a:'#4a0d12',b:'#180305',c:'#ffcc33',d:'#fff1c2'};
 if(/wc|fifa|world/.test(l))return{k:'wc',a:'#3a0c1a',b:'#12030a',c:'#d4af37',d:'#fff3c4'};
 return{k:'lg',a:'#25124f',b:'#0a0520',c:'#ffd23f',d:'#fff4c4'}}
// boneco inteiro com os braços para cima (vira imagem pronta: leve mesmo com o time todo no palco)
function ch42Fig(look,kit,var_,num){let s=figureSVG(look,kit,{num,inline:true});
 const rot=var_===0?[150,-150]:var_===1?[165,-40]:var_===2?[40,-165]:[118,-118];
 s=s.replace(/(class="arm aL" style="transform-origin:[^"]*)"/,`$1;transform:rotate(${rot[0]}deg)"`).replace(/(class="arm aR" style="transform-origin:[^"]*)"/,`$1;transform:rotate(${rot[1]}deg)"`);
 try{if(typeof figToURL==='function')return`<img class="fig" src="${figToURL(s)}" alt="" draggable="false">`}catch(e){}return s}
trophyShow=function(){const C=M.celeb,team=M.tp[C.t].filter(p=>!p.bib),cap=team.find(p=>p.cap)||team.find(p=>p.role!==0)||team[0],TI_=M.teams[C.t].i,T=TEAMS[TI_],kit={c1:T.c1,c2:T.c2,s:T.s,logo:T.logo,kit:T.kit};
 const th=ch42Theme(CHAMP&&CHAMP.logo),lg=CHAMP&&CHAMP.logo?`<img src="logos/${CHAMP.logo}.png" alt="">`:'';
 const look=p=>({sk:p.skin,hc:p.hair,hs:p.hs,bd:p.bd,ey:p.ey,fc:p.fc,gl:p.gl,sl:p.sl,so:p.so,tu:p.tu,bc:p.bc});
 const mates=team.filter(p=>p!==cap).slice(0,10),back=mates.slice(0,6),front=mates.slice(6);
 const fig=(p,i,row)=>`<div class="ch42p r${row}" style="--i:${i};--d:${(.15+i*.07).toFixed(2)}s">${ch42Fig(look(p),kit,(i+row)%4,p.num)}</div>`;
 const conf=Array.from({length:70},(_,i)=>`<i style="--x:${(i*53)%100}%;--d:${((i*.13)%2.6).toFixed(2)}s;--c:${[th.c,'#fff',T.c1,T.c2,'#ffd23f'][i%5]};--r:${(i*47)%360}deg"></i>`).join('');
 const fw=Array.from({length:5},(_,i)=>`<b class="ch42fw" style="--x:${12+i*19}%;--y:${8+(i%2)*14}%;--d:${(i*.55).toFixed(2)}s;--c:${[th.c,'#ffd23f','#fff',T.c1,th.d][i]}"></b>`).join('');
 let season='';try{season=String(hctx().L.season).slice(2)+'/'+String(hctx().L.season+1).slice(2)}catch(e){}
 const ov=document.createElement('div');ov.id='trov';ov.className='trov ch42 t-'+th.k;ov.style.cssText=`--a:${th.a};--b:${th.b};--c:${th.c};--d:${th.d};--k1:${T.c1};--k2:${T.c2}`;
 ov.innerHTML=`<div class="ch42sky"><i class="bm b1"></i><i class="bm b2"></i><i class="bm b3"></i><i class="bm b4"></i>${fw}</div>
  <div class="ch42stg">
   <div class="ch42roof"><svg viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120L40 30Q500 -18 960 30L1000 120Z" fill="var(--b)"/><path d="M40 30Q500 -18 960 30" fill="none" stroke="var(--c)" stroke-width="5"/>
    ${Array.from({length:21},(_,i)=>{const x=60+i*44;return`<path d="M${x} 112L${x+22} 34" stroke="var(--c)" stroke-opacity=".35" stroke-width="2"/><circle cx="${x+22}" cy="${30-Math.sin(i/20*Math.PI)*16}" r="3.2" fill="#fff"/>`}).join('')}</svg>
    <div class="ch42fac"><span class="lg">${lg}</span><div><b>CHAMPIONS</b><small>${esc(season?t('ch42Sub',CHAMP?CHAMP.name:'',season):(CHAMP?CHAMP.name:''))}</small></div><span class="lg">${lg}</span></div></div>
   <i class="ch42pil l"></i><i class="ch42pil r"></i>
   <div class="ch42crew bk">${back.map((p,i)=>fig(p,i,0)).join('')}</div>
   <div class="ch42cap"><div class="trcup">${cupSVG()}</div><div class="trman">${figureSVG(look(cap),kit,{num:cap.num,inline:true})}</div></div>
   <div class="ch42crew fr"><div>${front.slice(0,Math.ceil(front.length/2)).map((p,i)=>fig(p,i,1)).join('')}</div><div>${front.slice(Math.ceil(front.length/2)).map((p,i)=>fig(p,i+2,1)).join('')}</div></div>
   <div class="ch42floor"><span>${lg}</span><b>${esc(CHAMP?CHAMP.name:'')}</b><span>${lg}</span></div></div>
  <div class="trconf">${conf}</div>
  <div class="ch42nm">${chip(T)}<div><b>${esc(tn(TI_))}</b><small>${t('capLift',esc(cap.nm||''))}</small></div></div>
  <button class="btn p trbtn" data-act="trClose">${t('continue')}</button>`;
 document.body.appendChild(ov);requestAnimationFrame(()=>ov.classList.add('on'));try{sfx.crowd&&sfx.crowd(1)}catch(e){}};

/* ================= 5. CORREÇÃO: SORTEIO QUE FICOU PARA TRÁS ================= */
// quem entra direto nas oitavas: o 2º jogo dos playoffs só roda junto com a rodada da liga seguinte, e o sorteio
// (que tem data anterior) sumia da lista — a Champions travava. Agora o sorteio atrasado aparece hoje.
{const _he=hubEvents;hubEvents=function(C){const out=_he(C);try{const td=hubToday(C.L);let ch=false;for(const e of out)if(e.k==='draw'&&e.d<td){e.d=td;ch=true}if(ch)out.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0)}catch(e){}return out}}
// final europeia depois do fim da liga: quem chegou à final joga a final (antes ela era simulada na virada da temporada)
let CD42=0;
{const _cd=curDate;curDate=function(L){const d=_cd(L);if(CD42||!L||!L.done||L.mode!=='liga')return d;CD42=1;try{const cm=myClEv(L);if(cm&&cm.e.d>d)return cm.e.d}catch(e){}finally{CD42=0}return d}}
{const _he=hubEvents;hubEvents=function(C){const out=_he(C);try{const L=C.L;if(L&&L.done&&L.mode==='liga'&&(C.k==='pc'||C.k==='mc')&&!(C.k==='mc'&&mc.fired)&&!out.length){const cm=myClEv(L);if(cm)out.push({d:cm.e.d,k:'cl'})}}catch(e){}return out}}
{const _nn=nxNext;nxNext=function(C){const r=_nn(C);if(r||!C||!C.L||!C.L.done||(C.k!=='pc'&&C.k!=='mc')||(C.k==='mc'&&mc.fired))return r;try{return nxEvents(C)[0]||null}catch(e){return null}}}

/* ================= 6. PRÊMIOS DAS COMPETIÇÕES (Central e aba de encerramento) ================= */
[
 ['aw42T','Premiações','Awards','Premios','Récompenses','Premi','Auszeichnungen'],
 ['aw42Btn','Premiação','Awards','Premios','Palmarès','Premi','Ehrungen'],
 ['aw42End','Competição encerrada','Competition finished','Competición terminada','Compétition terminée','Competizione conclusa','Wettbewerb beendet'],
 ['aw42Ch','Campeão','Champion','Campeón','Champion','Campione','Meister'],
 ['aw42Ru','Vice: {0}','Runner-up: {0}','Subcampeón: {0}','Finaliste : {0}','Seconda: {0}','Zweiter: {0}'],
 ['aw42G','Artilheiro','Top scorer','Máximo goleador','Meilleur buteur','Capocannoniere','Torschützenkönig'],
 ['aw42A','Líder de assistências','Top assists','Máximo asistente','Meilleur passeur','Re degli assist','Bester Vorlagengeber'],
 ['aw42R','Melhor jogador','Best player','Mejor jugador','Meilleur joueur','Miglior giocatore','Bester Spieler'],
 ['aw42Me','Sua campanha','Your campaign','Tu campaña','Ta campagne','La tua stagione','Deine Saison'],
 ['aw42You','Você','You','Tú','Toi','Tu','Du'],
 ['aw42Yours','Do seu time','From your team','De tu equipo','De ton équipe','Della tua squadra','Aus deinem Team'],
 ['aw42Pos','{0}º lugar · {1} pts','{0}th place · {1} pts','{0}º puesto · {1} pts','{0}e place · {1} pts','{0}º posto · {1} pt','Platz {0} · {1} Pkt.'],
 ['aw42None','Sem dados','No data','Sin datos','Pas de données','Nessun dato','Keine Daten'],
 ['aw42Lead','Líderes até agora','Leaders so far','Líderes hasta ahora','Leaders actuels','Leader finora','Bisherige Spitze'],
].forEach(a=>{if(!DICT[a[0]])K(...a)});
// fim da liga sem jogo seu pendente: termina as copas e finais que faltam (para mostrar os campeões e os prêmios)
function aw42Close(C){const L=C&&C.L;if(!L||!L.done||L.mode!=='liga'||L._aw42)return;try{if(myClEv(L))return}catch(e){return}L._aw42=1;try{clTick(L,'9999-12-31')}catch(e){console.error(e)}}
function aw42Top(C,I,kd){try{return cmpTop(C,I,kd,1)[0]||null}catch(e){return null}}
function aw42Of(C,k,any){const I=cmpInfo(C,k);if(!I)return null;const L=C.L;let ch=null,ru=null;
 if(I.type==='lg'){if(!I.tb.length)return null;if(L.done){ch=I.tb[0].i;ru=I.tb[1]?I.tb[1].i:null}else if(!any)return null}
 else{const r=withComp(L,k,()=>{const X=L.cl;if(X.ch==null)return null;const f=X.ko&&X.ko.f&&X.ko.f[0];return{ch:X.ch,ru:f?(f.s===X.ch?f.u:f.s):null}});if(r){ch=r.ch;ru=r.ru}else if(!any)return null}
 return{k,I,ch,ru,end:ch!=null,g:aw42Top(C,I,'g'),a:aw42Top(C,I,'a'),rt:aw42Top(C,I,'rt')}}
function aw42All(C){aw42Close(C);const out=[];for(const k of cmpMine(C)){try{const A=aw42Of(C,k);if(A)out.push(A)}catch(e){}}return out}
const aw42Mine=(C,r)=>!!r&&(r.id==='me'||(C.k!=='pc'&&r.c===C.club));
function aw42Row(C,r,kd){if(!r)return`<span class="aw42x">${t('aw42None')}</span>`;const T=TEAMS[r.c];
 return`<span class="aw42pn ${aw42Mine(C,r)?'me':''}"><b>${esc(surname(r.n))}</b><small>${chip(T)}${T.s}</small><em>${cmpVal(kd,r)}</em></span>`}
// Central: primeira página do carrossel com os prêmios das competições encerradas
{const _h=TABF.home;TABF.home=C=>{const r=_h(C);try{if(!r||!r.b||!r.b.includes('id="hcar"'))return r;const A=aw42All(C);if(!A.length)return r;
 const it=A.slice().reverse().map(x=>{const T=TEAMS[x.ch],me=x.ch===C.club;return`<button class="aw42c ${me?'me':''}" data-act="aw42Go" data-v="${x.k}"><span class="aw42ct"><img src="logos/${x.I.logo}.png" alt=""><b>${esc(x.I.name)}</b><span class="aw42w">👑 ${chip(T)}${esc(T.s)}</span></span>
  <span class="aw42r3"><span><i>⚽</i>${x.g?`${esc(surname(x.g.n))} <em>${x.g.v}</em>`:'–'}</span><span><i>🅰</i>${x.a?`${esc(surname(x.a.n))} <em>${x.a.v}</em>`:'–'}</span><span><i>★</i>${x.rt?`${esc(surname(x.rt.n))} <em>${x.rt.v.toFixed(2)}</em>`:'–'}</span></span></button>`}).join('');
 r.b=r.b.replace('<div class="hcar" id="hcar">',`<div class="hcar" id="hcar"><div class="hpg aw42pg"><h4>🏆 ${t('aw42T')}</h4><div class="aw42l">${it}</div></div>`).replace('<div class="hdots" id="hdots">','<div class="hdots" id="hdots"><i class="on"></i>').replace(/(<div class="hdots" id="hdots"><i class="on"><\/i>)<i class="on">/,'$1<i class="">')}catch(e){console.error(e)}return r}}
ACT.aw42Go=k=>{const C=hctx();if(!cmpInfo(C,k))return;cmpOpen(k,'aw');HB.tab='cmp';renderHub()};
function aw42Camp(C,I){const L=C.L,club=C.club;try{if(I.type==='lg'){const p=I.tb.findIndex(r=>r.i===club);return p>=0?t('aw42Pos',p+1,I.tb[p].p):''}
 return withComp(L,I.k,()=>{const st=clStage(L.cl,club);return st?clStageLbl(st):''})}catch(e){return''}}
function aw42Page(C,I){const A=aw42Of(C,I.k,true),T=A&&A.ch!=null?TEAMS[A.ch]:null;
 const head=`<div class="bar cmpbar"><button class="back bk2" data-act="cmpBack"><span class="bkar">‹</span><span class="bktx">${t('back')}</span></button></div>`;
 const card=(kd,lb,ic)=>{const r=A&&A[kd];const TT=r?TEAMS[r.c]:null;return`<div class="aw42k ${aw42Mine(C,r)?'me':''}"><span class="aw42kh"><i>${ic}</i>${lb}</span>${r?`<span class="aw42kb">${bustSVG(plook(C.w,r.id),cmpKit(TT),46)}</span>
  <b>${esc(r.n)}</b><small>${chip(TT)}${esc(TT.s)}${aw42Mine(C,r)?` · <u>${r.id==='me'?t('aw42You'):t('aw42Yours')}</u>`:''}</small><em>${cmpVal(kd,r)}</em>`:`<small class="note">${t('aw42None')}</small>`}</div>`};
 const camp=aw42Camp(C,I);
 return`<div class="cmpx cmpr cmp-${I.type}" style="${cmpVars(I)}">${cmpHero(C,I,head)}<section class="pnl aw42p">
  <div class="aw42chp ${A&&A.ch===C.club?'me':''}">${T?`<span class="aw42cr">👑</span><img src="logos/${T.logo}.png" alt=""><small>${A.end?t('aw42Ch'):t('aw42Lead')}</small><b>${esc(tn(A.ch))}</b>${A.ru!=null?`<span class="aw42ru">${t('aw42Ru',`${chip(TEAMS[A.ru])}${esc(TEAMS[A.ru].s)}`)}</span>`:''}`:`<small>${t('aw42Lead')}</small>`}
   ${camp?`<span class="aw42cp"><small>${t('aw42Me')}</small><b>${camp}</b></span>`:''}</div>
  <div class="aw42ks">${card('g',t('aw42G'),'⚽')}${card('a',t('aw42A'),'🅰')}${card('rt',t('aw42R'),'★')}</div></section></div>`}
{const _tc=TABF.cmp;TABF.cmp=C=>{if(HB.cmpV==='aw'){const I=HB.cmpK&&cmpInfo(C,HB.cmpK);if(I)return{st:'cmpstage',b:aw42Page(C,I)};HB.cmpV='main'}
 const r=_tc(C);try{if(HB.cmpV==='main'&&r&&r.b&&HB.cmpK){aw42Close(C);const A=aw42Of(C,HB.cmpK);if(A)r.b=r.b.replace('<button class="cmprk"',`<button class="cmprk aw42b" data-act="aw42Go" data-v="${HB.cmpK}"><span class="aw42bi">🏆</span><span>${t('aw42Btn')}</span><i>›</i></button><button class="cmprk"`)}}catch(e){console.error(e)}return r}}

/* ================= 7. BALÃO "VOCÊ FOI CAMPEÃO / VOCÊ FOI ELIMINADO" ================= */
[
 ['b42Ch','Você foi campeão!','You are the champion!','¡Eres campeón!','Tu es champion !','Sei campione!','Du bist Meister!'],
 ['b42Out','Você foi eliminado','You have been knocked out','Has sido eliminado','Tu as été éliminé','Sei stato eliminato','Du bist ausgeschieden'],
 ['b42End','Campeonato encerrado','League finished','Liga terminada','Championnat terminé','Campionato concluso','Liga beendet'],
 ['b42MsgCh','Parabéns! O título da {0} é seu. Olha só o caminho até a taça:','Congratulations! The {0} title is yours. Here is the road to the trophy:','¡Enhorabuena! El título de la {0} es tuyo. Así fue el camino:','Bravo ! Le titre de la {0} est à toi. Voici le parcours :','Complimenti! Il titolo della {0} è tuo. Ecco il percorso:','Glückwunsch! Der Titel in der {0} gehört dir. Der Weg zum Pokal:'],
 ['b42MsgOut','Que pena… a caminhada na {0} terminou em {1}. Veja como foi:','Too bad… the {0} run ended in the {1}. Here is how it went:','Qué pena… la {0} terminó en {1}. Así fue:','Dommage… l’aventure en {0} s’arrête en {1}. Voici le parcours :','Peccato… la {0} è finita in {1}. Ecco com’è andata:','Schade… in der {0} war in der Runde {1} Schluss. So lief es:'],
 ['b42MsgEnd','A {0} terminou: {1}. Veja o resumo da temporada:','The {0} is over: {1}. Here is the season summary:','La {0} terminó: {1}. Resumen de la temporada:','La {0} est terminée : {1}. Résumé de la saison :','La {0} è finita: {1}. Ecco il riepilogo:','Die {0} ist vorbei: {1}. Die Saison im Überblick:'],
 ['b42Path','Trajetória','Path','Trayectoria','Parcours','Percorso','Weg'],
 ['b42Stage','Chave · {0}','Bracket · {0}','Cuadro · {0}','Tableau · {0}','Tabellone · {0}','Turnierbaum · {0}'],
 ['b42Table','Classificação','Standings','Clasificación','Classement','Classifica','Tabelle'],
 ['b42Tbd','A definir','To be decided','Por definir','À déterminer','Da definire','Offen'],
 ['b42Ind','Você também levou: {0}','You also won: {0}','También ganaste: {0}','Tu as aussi remporté : {0}','Hai vinto anche: {0}','Du hast auch gewonnen: {0}'],
 ['b42Rec','{0}V {1}E {2}D · {3} gols','{0}W {1}D {2}L · {3} goals','{0}G {1}E {2}P · {3} goles','{0}V {1}N {2}D · {3} buts','{0}V {1}N {2}P · {3} gol','{0}S {1}U {2}N · {3} Tore'],
].forEach(a=>{if(!DICT[a[0]])K(...a)});
function b42Owner(C){return C.k==='pc'?pc:C.k==='mc'?mc:C.k==='liga'?camp:null}
// situação de cada competição para o seu time: ch campeão, out eliminado, end liga terminada
function b42States(C){const L=C.L,club=C.club,out=[];if(!L||L.mode!=='liga')return out;aw42Close(C);
 for(const k of cmpMine(C)){try{const I=cmpInfo(C,k);if(!I)continue;
  if(I.type==='lg'){if(k===cmpMyLg(C)&&L.done){const p=I.tb.findIndex(r=>r.i===club);out.push({k,st:p===0?'ch':'end'})}continue}
  const st=withComp(L,k,()=>clStage(L.cl,club));if(st==='ch')out.push({k,st:'ch'});else if(st&&st.startsWith('out_'))out.push({k,st:'out',rd:st.slice(4)})}catch(e){}}return out}
const B42Q=[];
function b42Check(){try{if(!HB||!['pc','mc','liga'].includes(HB.k)||(M&&!M.demo))return;const C=hctx();if(!C||!C.L)return;const o=b42Owner(C);if(!o)return;
 const key=x=>C.L.season+':'+x.k+':'+x.st,sts=b42States(C);
 if(!o.b42){o.b42=sts.map(key);return}
 for(const x of sts){const kk=key(x);if(o.b42.includes(kk))continue;o.b42.push(kk);if(o.b42.length>60)o.b42.splice(0,o.b42.length-60);x.key=kk;if(!B42Q.some(y=>y.key===kk))B42Q.push(x)}
 if(B42Q.length){try{persist()}catch(e){}setTimeout(b42Next,450)}}catch(e){console.error(e)}}
function b42Busy(){return!!($('b42')||$('trov')||document.querySelector('#capov,#bdo')||(typeof ADV!=='undefined'&&ADV)||(typeof ARR!=='undefined'&&ARR&&ARR.on)||document.body.classList.contains('vidon')||(M&&!M.demo))}
function b42Next(){if(!B42Q.length)return;if(b42Busy()){setTimeout(b42Next,900);return}const x=B42Q.shift();try{b42Show(x)}catch(e){console.error(e);b42Next()}}
{const _r=renderHub;renderHub=function(...a){const r=_r(...a);try{b42Check()}catch(e){}return r}}
ACT.b42Close=()=>{const el=$('b42');if(el){el.classList.add('out');setTimeout(()=>{el.remove();b42Next()},260)}};
// trajetória: jogos do seu time na competição
function b42Goals(leg,tm){return leg.a===tm?leg.ga:leg.gb}
function b42Path(C,I){const L=C.L,club=C.club,res=[];
 const row=(lb,opp,gf,ga,pen,agg)=>{const c=gf>ga||(gf===ga&&pen>0)?'W':gf<ga||(gf===ga&&pen<0)?'L':'D';return`<div class="b42m f${c}"><small>${lb}</small><span>${chip(TEAMS[opp])}${esc(TEAMS[opp].s)}</span><b>${gf}–${ga}${pen?` <u>(${t('pensShort')})</u>`:''}</b>${agg||''}</div>`};
 if(I.type==='lg'){let W_=0,D_=0,L_=0,G=0;const fm=[];for(const rd of L.res||[]){const m=(rd||[]).find(x=>x.a===club||x.b===club);if(!m)continue;const gf=m.a===club?m.ga:m.gb,ga=m.a===club?m.gb:m.ga;G+=gf;if(gf>ga)W_++;else if(gf<ga)L_++;else D_++;fm.push([m.a===club?m.b:m.a,gf,ga])}
  const p=I.tb.findIndex(r=>r.i===club);res.push(`<div class="b42sum"><b>${p>=0?t('aw42Pos',p+1,I.tb[p].p):''}</b><small>${t('b42Rec',W_,D_,L_,G)}</small></div>`);
  for(const[o,gf,ga]of fm.slice(-6))res.push(row(t('fm'+(gf>ga?'W':gf<ga?'L':'D')),o,gf,ga,0));return res.join('')}
 return withComp(L,I.k,()=>{const X=L.cl;
  (X.lr||[]).forEach((rd,i)=>{const m=(rd||[]).find(x=>x.a===club||x.b===club);if(m)res.push(row(t('clMd',i+1),m.a===club?m.b:m.a,b42Goals(m,club),b42Goals(m,m.a===club?m.b:m.a),0))});
  for(const rd of CL_RD||[]){const T_=X.ko&&X.ko[rd];if(!T_)continue;const tie=T_.find(t=>t.s===club||t.u===club);if(!tie)continue;const opp=tie.s===club?tie.u:tie.s;
   const legs=[tie.l1,tie.l2].filter(Boolean);if(!legs.length){res.push(`<div class="b42m"><small>${RD_LBL(rd)}</small><span>${chip(TEAMS[opp])}${esc(TEAMS[opp].s)}</span><b>–</b></div>`);continue}
   const last=legs[legs.length-1],pd=last.pa!=null?(last.a===club?last.pa-last.pb:last.pb-last.pa):0;
   if(legs.length===1)res.push(row(RD_LBL(rd),opp,b42Goals(legs[0],club),b42Goals(legs[0],opp),pd));
   else{const gf=legs.reduce((s,l)=>s+b42Goals(l,club),0),ga=legs.reduce((s,l)=>s+b42Goals(l,opp),0);res.push(row(RD_LBL(rd),opp,gf,ga,pd,`<em>${legs.map(l=>b42Goals(l,club)+'–'+b42Goals(l,opp)).join(' · ')}</em>`))}}
  return res.join('')||`<p class="note">${t('aw42None')}</p>`})}
// chave da fase: X em quem caiu, círculo no seu time, coroa no campeão
function b42Team(C,tm,x,crown){if(tm==null)return`<div class="b42t tbd"><span>${t('b42Tbd')}</span></div>`;const T=TEAMS[tm];
 return`<div class="b42t ${x?'x':''} ${tm===C.club?'me':''} ${crown?'cw':''}">${crown?'<i class="b42cw">👑</i>':chip(T)}<span>${esc(T.s)}</span></div>`}
function b42Bracket(C,I,from){const L=C.L;return withComp(L,I.k,()=>{const X=L.cl,R=CL_RD||[];let i0=Math.max(0,R.indexOf(from));const fI=R.indexOf('f');
 if(from==='ch'||from==='f')i0=Math.max(0,fI-2);
 const cols=[];for(let i=i0;i<R.length;i++){const rd=R[i],T_=(X.ko&&X.ko[rd])||[],n=T_.length||Math.max(1,(cols.length?Math.ceil(cols[cols.length-1].n/2):1));
  const ties=T_.length?T_.map(tt=>{const d=tt.w!=null,lose=d?(tt.w===tt.s?tt.u:tt.s):null,legs=[tt.l1,tt.l2].filter(Boolean);
   const sc=tm=>legs.length?legs.reduce((s,l)=>s+b42Goals(l,tm),0):'';
   return`<div class="b42tie ${tt.s===C.club||tt.u===C.club?'mine':''}">${b42Team(C,tt.s,lose===tt.s,rd==='f'&&X.ch===tt.s).replace('</div>',`<b>${sc(tt.s)}</b></div>`)}${b42Team(C,tt.u,lose===tt.u,rd==='f'&&X.ch===tt.u).replace('</div>',`<b>${sc(tt.u)}</b></div>`)}</div>`}).join(''):Array.from({length:n},()=>`<div class="b42tie">${b42Team(C,null)}${b42Team(C,null)}</div>`).join('');
  cols.push({n:T_.length||n,h:`<div class="b42col"><h6>${RD_LBL(rd)}</h6><div class="b42ties">${ties}</div></div>`})}
 return`<div class="b42br">${cols.map(c=>c.h).join('')}</div>`})}
function b42Table(C,rows,cut,crown){return`<div class="b42tb">${rows.map((r,k)=>{const cw=crown&&k===0;return`<div class="b42tr ${r.i===C.club?'me':''} ${cut&&k>=cut?'x':''} ${cw?'cw':''}"><small>${cw?'👑':k+1}</small>${chip(TEAMS[r.i])}<span>${esc(TEAMS[r.i].s)}</span><b>${r.p}</b></div>`}).join('')}</div>`}
function b42Show(x){const C=hctx(),I=cmpInfo(C,x.k);if(!I)return b42Next();const A=aw42Of(C,x.k,true),L=C.L,club=C.club,T=TEAMS[club];
 const title=x.st==='ch'?t('b42Ch'):x.st==='out'?t('b42Out'):t('b42End');
 const msg=x.st==='ch'?t('b42MsgCh',esc(I.name)):x.st==='out'?t('b42MsgOut',esc(I.name),x.rd==='lp'?t('cl_lp'):withComp(L,x.k,()=>RD_LBL(x.rd))):t('b42MsgEnd',esc(I.name),aw42Camp(C,I));
 // quadro da direita: chave (mata-mata) ou tabela (liga / fase de liga)
 let right='',rh='';
 if(I.type==='lg'){rh=t('b42Table');right=b42Table(C,I.tb,I.tb.length-3,true)}
 else if(x.st==='out'&&x.rd==='lp'){rh=t('cl_lp');right=withComp(L,x.k,()=>{const tb=clTable(L.cl);return b42Table(C,tb,CL_ONE?tb.length:24)})}
 else{const st=x.st==='ch'?'ch':x.rd;rh=t('b42Stage',withComp(L,x.k,()=>RD_LBL(st==='ch'?'f':st)));right=b42Bracket(C,I,st)}
 // prêmios
 const aw=[['ch',t('aw42Ch')],['g',t('aw42G')],['a',t('aw42A')],['rt',t('aw42R')]].map(([kd,lb])=>{if(kd==='ch'){const tm=A&&A.end?A.ch:null;return`<div class="b42aw ${tm===club?'me':''}"><small>${lb}</small>${tm!=null?`<span>${chip(TEAMS[tm])}<b>${esc(TEAMS[tm].s)}</b></span>`:`<span class="note">${t('b42Tbd')}</span>`}</div>`}
  const r=A&&A[kd];return`<div class="b42aw ${aw42Mine(C,r)?'me':''}"><small>${lb}</small>${r?`<span>${chip(TEAMS[r.c])}<b>${esc(surname(r.n))}</b><em>${cmpVal(kd,r)}</em></span>`:`<span class="note">–</span>`}</div>`}).join('');
 const mine=[['g','aw42G'],['a','aw42A'],['rt','aw42R']].filter(([kd])=>A&&A.end&&A[kd]&&A[kd].id==='me').map(([,k])=>t(k));
 const av=C.k==='pc'?bustSVG(plook(C.w,'me'),cmpKit(TEAMS[C.w.pl.me.c]),58,C.w.pl.me.n):`<img src="logos/${T.logo}.png" alt="">`;
 const el=document.createElement('div');el.id='b42';el.className='b42 s-'+x.st;el.style.cssText=cmpVars(I);
 el.innerHTML=`<div class="b42bx"><div class="b42hd"><img class="b42lg" src="logos/${I.logo}.png" alt=""><div class="b42tt"><small>${esc(I.name)} · ${seasonLbl(L.season)}</small><b>${title}</b></div><button class="b42x" data-act="b42Close" aria-label="close">✕</button></div>
  <div class="b42bd"><div class="b42l"><p class="b42msg">${msg}</p>${mine.length?`<p class="b42ind">🏅 ${t('b42Ind',mine.join(', '))}</p>`:''}<h5>${t('b42Path')}</h5><div class="b42path">${b42Path(C,I)}</div><h5>${t('aw42T')}</h5><div class="b42aws">${aw}</div></div>
   <div class="b42r"><h5>${rh}</h5>${right}</div></div>
  <div class="b42ft"><button class="btn p" data-act="b42Close">${t('continue')}</button></div></div><div class="b42av">${av}</div>`;
 document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('on'));
 setTimeout(()=>{try{const m=el.querySelector('.b42tr.me,.b42tie.mine');if(m)m.scrollIntoView({block:'center',inline:'center'})}catch(e){}},80);
 try{sfx.click&&sfx.click()}catch(e){}}

/* ================= 8. EDITOR DE JOGO COMPLETO ================= */
[
 ['ed42Lgs','Ligas','Leagues','Ligas','Ligues','Campionati','Ligen'],['ed42Tms','Times','Teams','Equipos','Équipes','Squadre','Teams'],
 ['ed42Pls','Jogadores','Players','Jugadores','Joueurs','Giocatori','Spieler'],['ed42Mvs','Transferências','Transfers','Traspasos','Transferts','Trasferimenti','Transfers'],
 ['ed42Sv','Save data do editor','Editor save data','Datos del editor','Sauvegardes de l’éditeur','Salvataggi dell’editor','Editor-Speicherstände'],
 ['ed42New','Novo save','New save','Nuevo guardado','Nouvelle sauvegarde','Nuovo salvataggio','Neuer Spielstand'],
 ['ed42Load','Carregar','Load','Cargar','Charger','Carica','Laden'],['ed42Act','Ativo','Active','Activo','Actif','Attivo','Aktiv'],
 ['ed42DelAll','Excluir tudo','Delete all','Borrar todo','Tout supprimer','Elimina tutto','Alles löschen'],
 ['ed42DelAllQ','Excluir todos os saves do editor e voltar aos dados originais do jogo?','Delete every editor save and go back to the original game data?','¿Borrar todos los guardados del editor y volver a los datos originales?','Supprimer toutes les sauvegardes et revenir aux données d’origine ?','Eliminare tutti i salvataggi e tornare ai dati originali?','Alle Editor-Spielstände löschen und zu den Originaldaten zurück?'],
 ['ed42DelQ','Excluir o save "{0}"?','Delete the save "{0}"?','¿Borrar el guardado "{0}"?','Supprimer la sauvegarde « {0} » ?','Eliminare il salvataggio "{0}"?','Spielstand „{0}“ löschen?'],
 ['ed42DelD','As carreiras já criadas continuam com os dados com que foram criadas.','Careers already created keep the data they were created with.','Las carreras ya creadas siguen con sus datos.','Les carrières déjà créées gardent leurs données.','Le carriere già create mantengono i loro dati.','Bestehende Karrieren behalten ihre Daten.'],
 ['ed42Orig','Dados originais do jogo','Original game data','Datos originales','Données d’origine','Dati originali','Originaldaten'],
 ['ed42NoSv','Nenhum save ainda. Qualquer mudança cria o Save 1.','No saves yet. Any change creates Save 1.','Aún no hay guardados. Cualquier cambio crea el Guardado 1.','Aucune sauvegarde. Toute modification crée la sauvegarde 1.','Nessun salvataggio. Ogni modifica crea il Salvataggio 1.','Noch keine Spielstände. Jede Änderung erstellt Spielstand 1.'],
 ['ed42Slot','Save {0}','Save {0}','Guardado {0}','Sauvegarde {0}','Salvataggio {0}','Spielstand {0}'],
 ['ed42Cnt','{0} edição(ões)','{0} edit(s)','{0} edición(es)','{0} modification(s)','{0} modifica(he)','{0} Änderung(en)'],
 ['ed42Loaded','Save carregado','Save loaded','Guardado cargado','Sauvegarde chargée','Salvataggio caricato','Spielstand geladen'],
 ['ed42Created','Novo save criado com os dados originais','New save created with the original data','Nuevo guardado con los datos originales','Nouvelle sauvegarde avec les données d’origine','Nuovo salvataggio con i dati originali','Neuer Spielstand mit den Originaldaten'],
 ['ed42Search','Buscar…','Search…','Buscar…','Rechercher…','Cerca…','Suchen…'],['ed42AllPos','Todas','All','Todas','Toutes','Tutte','Alle'],
 ['ed42LgName','Nome da liga','League name','Nombre de la liga','Nom de la ligue','Nome del campionato','Liganame'],
 ['ed42Teams','{0} times','{0} teams','{0} equipos','{0} équipes','{0} squadre','{0} Teams'],
 ['ed42EditP','Editar jogador','Edit player','Editar jugador','Modifier le joueur','Modifica giocatore','Spieler bearbeiten'],
 ['ed42Mv','Transferir','Transfer','Traspasar','Transférer','Trasferisci','Transferieren'],
 ['ed42MvPick','Toque no jogador que vai ser transferido','Tap the player to transfer','Toca el jugador a traspasar','Touchez le joueur à transférer','Tocca il giocatore da trasferire','Tippe auf den Spieler für den Transfer'],
 ['ed42MvNew','Transferir jogador','Transfer a player','Traspasar jugador','Transférer un joueur','Trasferisci giocatore','Spieler transferieren'],
 ['ed42NoMv','Nenhuma transferência feita no editor.','No transfers made in the editor.','Ningún traspaso hecho en el editor.','Aucun transfert dans l’éditeur.','Nessun trasferimento nell’editor.','Keine Transfers im Editor.'],
 ['ed42Undo','Desfazer','Undo','Deshacer','Annuler','Annulla','Rückgängig'],
 ['ed42More','Mostrar mais','Show more','Mostrar más','Afficher plus','Mostra altri','Mehr anzeigen'],
 ['ed42Res','{0} jogadores','{0} players','{0} jugadores','{0} joueurs','{0} giocatori','{0} Spieler'],
 ['ed42Ovr','Overall','Overall','Media','Note globale','Overall','Gesamt'],
].forEach(a=>{if(!DICT[a[0]])K(...a)});
const ED42={tab:'lg',q:'',pos:'',lg:null,lgv:null,pick:null,from:null,cur:null,name:null,list:[],n:40,qt:0,sy:0};
try{ED42.cur=localStorage.getItem('sg.ed.cur')||null;ED42.name=localStorage.getItem('sg.ed.curN')||null}catch(e){}
function ed42SetCur(id,name){ED42.cur=id;ED42.name=name||null;try{if(id){localStorage.setItem('sg.ed.cur',id);localStorage.setItem('sg.ed.curN',name||'')}else{localStorage.removeItem('sg.ed.cur');localStorage.removeItem('sg.ed.curN')}}catch(e){}}
function ed42Put(id,name,E){const s=JSON.stringify(E||edEmpty());return svReq(['meta','data'],'readwrite',tx=>{tx.objectStore('meta').put({id,k:'ed',t:Date.now(),name,cnt:edCount(E)});tx.objectStore('data').put({id,s})}).catch(e=>console.error(e))}
function ed42NextName(){let n=0;for(const m of ED42.list||[]){const x=/(\d+)\s*$/.exec(m.name||'');if(x)n=Math.max(n,+x[1])}return t('ed42Slot',n+1)}
// ligas com nome editável
const LG42_BK={};
{const _ec=edCount;edCount=function(E){return _ec(E)+(E&&E.leagues?Object.keys(E.leagues).length:0)}}
{const _ea=edApply;edApply=function(E){for(const k in LG42_BK){if(LEAGUES[k])LEAGUES[k].n=LG42_BK[k];delete LG42_BK[k]}const r=_ea(E);try{const X=ED_ON&&ED_ON.leagues;if(X)for(const k in X){if(!LEAGUES[k]||!X[k].n)continue;LG42_BK[k]=LEAGUES[k].n;LEAGUES[k].n=X[k].n}}catch(e){}return r}}
{const _nw=newWorld;newWorld=function(){const w=_nw();try{const E=ED_ON;if(E&&w.ed&&E.leagues)w.ed.leagues=JSON.parse(JSON.stringify(E.leagues));
 // jogadores criados no editor: o visual completo e o físico também entram no mundo
 if(E&&E.added&&E.added.length){const ids=Object.keys(w.gx).filter(id=>w.gx[id]&&w.gx[id].ed).map(Number).sort((a,b)=>a-b);let j=0;
  for(const a of E.added){if(CODE2T[a.code]==null)continue;const g=w.gx[ids[j++]];if(!g)continue;for(const f of['fc','gl','sl','so','tu','bc','cel','ht','wt','per'])if(a[f]!=null)g[f]=a[f]}}}catch(e){console.error(e)}return w}}
// cada gravação do editor também vai para o save ativo
{const _es=edSave;edSave=function(...a){const r=_es(...a);clearTimeout(ED42.sy);ED42.sy=setTimeout(ed42Sync,400);return r}}
function ed42Sync(){if(!ED)return Promise.resolve();if(!ED42.cur){if(!edCount(ED))return Promise.resolve();ed42SetCur('ed'+Date.now().toString(36),ed42NextName())}
 return ed42Put(ED42.cur,ED42.name||ed42NextName(),ED).then(()=>{if($('ed42sv'))ed42SvList()})}
function ed42SvList(){return svList('ed').then(list=>{ED42.list=list;const el=$('ed42sv');if(!el)return;
 const orig=`<div class="ed42si ${ED42.cur?'':'on'}"><i class="ed42ic">◎</i><span class="ed42sn"><b>${t('ed42Orig')}</b><small>${t('ed42Cnt',0)}</small></span>${ED42.cur?`<button class="ed42ld" data-act="ed42Orig">${t('ed42Load')}</button>`:`<em>${t('ed42Act')}</em>`}</div>`;
 el.innerHTML=orig+(list.length?list.map(m=>`<div class="ed42si ${m.id===ED42.cur?'on':''}"><i class="ed42ic">💾</i><span class="ed42sn"><b>${esc(m.name||'')}</b><small>${svWhen(m.t)} · ${t('ed42Cnt',m.cnt||0)}</small></span>
  ${m.id===ED42.cur?`<em>${t('ed42Act')}</em>`:`<button class="ed42ld" data-act="ed42Load" data-v="${m.id}">${t('ed42Load')}</button>`}<button class="ed42del" data-act="ed42Del" data-v="${m.id}" aria-label="✕">✕</button></div>`).join(''):`<p class="note">${t('ed42NoSv')}</p>`)})}
function ed42Flush(){clearTimeout(ED42.sy);return ed42Sync()}
ACT.ed42New=()=>{ed42Flush().then(()=>svList('ed')).then(list=>{ED42.list=list;const id='ed'+Date.now().toString(36),name=ed42NextName();ED=edEmpty();try{localStorage.removeItem(ED_KEY)}catch(e){}edApply(ED);ed42SetCur(id,name);return ed42Put(id,name,ED)}).then(()=>{toast(t('ed42Created'));ACT.editor()})};
ACT.ed42Load=id=>{ed42Flush().then(()=>svGet(id)).then(s=>{const m=(ED42.list||[]).find(x=>x.id===id);let o={};try{o=JSON.parse(s||'{}')||{}}catch(e){}
 ED=Object.assign(edEmpty(),o);try{if(edCount(ED))localStorage.setItem(ED_KEY,JSON.stringify(ED));else localStorage.removeItem(ED_KEY)}catch(e){}edApply(ED);ed42SetCur(id,m?m.name:'');toast(t('ed42Loaded'));ACT.editor()})};
ACT.ed42Orig=()=>{ed42Flush().then(()=>{ED=edEmpty();try{localStorage.removeItem(ED_KEY)}catch(e){}edApply(ED);ed42SetCur(null);ACT.editor()})};
function cf42(msg,yes,desc,fn){confirmBox(msg,yes,fn);try{const el=$('cfm'),p=el&&el.querySelector('.cfb p');if(p)p.textContent=desc||'';else if(desc&&el)el.querySelector('.cfb b').insertAdjacentHTML('afterend',`<p>${esc(desc)}</p>`);const y=el&&el.querySelector('[data-act=cfYes]');if(y)y.classList.add('danger')}catch(e){}}
ACT.ed42Del=id=>{const m=(ED42.list||[]).find(x=>x.id===id);cf42(t('ed42DelQ',esc(m?m.name:'')),t('sv39Del'),t('ed42DelD'),()=>{svDel(id).then(()=>{if(id===ED42.cur){ED=edEmpty();try{localStorage.removeItem(ED_KEY)}catch(e){}edApply(ED);ed42SetCur(null)}ACT.editor()})})};
ACT.ed42DelAll=()=>cf42(t('ed42DelAllQ'),t('ed42DelAll'),t('ed42DelD'),()=>{svList('ed').then(list=>Promise.all(list.map(m=>svDel(m.id)))).then(()=>{ED=edEmpty();try{localStorage.removeItem(ED_KEY)}catch(e){}edApply(ED);ed42SetCur(null);toast(t('edDone'));ACT.editor()})});
// telas
const ed42N=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function ed42Leagues(){const lgs=edLeagues();
 if(ED42.lgv&&LEAGUES[ED42.lgv]){const k=ED42.lgv,L=LEAGUES[k];return`<div class="ed42lh"><button class="ed42bk" data-act="ed42LgBack">‹</button>${L.logo?`<img src="logos/${L.logo}.png" alt="">`:''}<label class="edl">${t('ed42LgName')}<input class="edi" id="ed42lgn" maxlength="30" value="${esc(L.n)}"></label></div>
  <div class="edtg">${L.ids.map(i=>`<button class="edtm ${edMark(i)?'mk':''}" data-act="edTeam" data-v="${i}">${chip(TEAMS[i])}<b>${esc(TEAMS[i].n)}</b></button>`).join('')}</div>`}
 return`<div class="ed42lg">${lgs.map(k=>{const L=LEAGUES[k],ed=ED&&ED.leagues&&ED.leagues[k];return`<button class="ed42lgi ${ed?'mk':''}" data-act="ed42Lg" data-v="${k}">${L.logo?`<img src="logos/${L.logo}.png" alt="">`:'<i></i>'}<span><b>${esc(L.n)}</b><small>${t('ed42Teams',L.ids.length)}</small></span><i class="chev">›</i></button>`}).join('')}</div>`}
function ed42Teams(){const q=ed42N(ED42.q),lgs=edLeagues();if(!lgs.includes(EDV.lg))EDV.lg=lgs[0];
 const ids=q?lgs.flatMap(k=>LEAGUES[k].ids).filter((i,j,a)=>a.indexOf(i)===j&&ed42N(TEAMS[i].n+' '+TEAMS[i].s).includes(q)).slice(0,80):LEAGUES[EDV.lg].ids;
 return`<div class="ed42srch"><input class="edi" id="ed42q" placeholder="${t('ed42Search')}" value="${esc(ED42.q)}" autocomplete="off"></div>
  ${q?'':`<div class="edlgs">${lgs.map(k=>`<button class="${k===EDV.lg?'sel':''}" data-act="ed42TmLg" data-v="${k}">${LEAGUES[k].logo?`<img src="logos/${LEAGUES[k].logo}.png" alt="">`:''}<span>${esc(LEAGUES[k].n)}</span></button>`).join('')}</div>`}
  <div class="edtg" id="ed42res">${ids.map(i=>`<button class="edtm ${edMark(i)?'mk':''}" data-act="edTeam" data-v="${i}">${chip(TEAMS[i])}<b>${esc(TEAMS[i].n)}</b></button>`).join('')}</div>`}
function ed42PList(){const q=ed42N(ED42.q),pos=ED42.pos,out=[];
 for(const id in PDB){const p=PDB[id];if(!p||CODE2T[p.code]==null)continue;if(pos&&p.pos!==pos)continue;if(q&&!ed42N(p.n).includes(q))continue;out.push({v:+id,p})}
 for(const a of(ED&&ED.added)||[]){if(CODE2T[a.code]==null)continue;if(pos&&a.pos!==pos)continue;if(q&&!ed42N(a.n).includes(q))continue;out.push({v:'a'+a.k,p:a,cr:1})}
 out.sort((x,y)=>(y.p.ovr|0)-(x.p.ovr|0));return out}
function ed42PRows(){const L=ed42PList(),n=ED42.n;const fw={pl:{},gx:{}};
 const rows=L.slice(0,n).map(r=>{const p=r.p,ti=CODE2T[p.code],T=TEAMS[ti];let lk;try{lk=r.cr?p:plook(fw,r.v)}catch(e){lk=p}
  const ed=r.cr?'cr':ED&&(ED.players[r.v]||ED.moves[r.v])?'ed':'';
  return`<button class="ed42pr ${ed}" data-act="${ED42.pick==='mv'?'ed42MvP':'ed42P'}" data-v="${r.v}"><span class="ed42pb">${bustSVG(lk,kitOf(ti),34)}</span><span class="ed42pn"><b>${esc(p.n)}</b><small>${chip(T)}${esc(T.s)} · ${posS(p.pos)} · ${t('age',p.age|0)}</small></span>${ed?`<em>${t(ed==='cr'?'edCreated':'edEdited')}</em>`:''}<span class="ed42po">${p.ovr|0}</span></button>`}).join('');
 return`<small class="ed42cnt">${t('ed42Res',L.length)}</small>${rows}${L.length>n?`<button class="ed42more" data-act="ed42More">${t('ed42More')}</button>`:''}`}
function ed42Players(){const posB=['',...ED_POS].map(p=>`<button class="${ED42.pos===p?'sel':''}" data-act="ed42Pos" data-v="${p}">${p?posS(p):t('ed42AllPos')}</button>`).join('');
 return`${ED42.pick==='mv'?`<p class="ed42pick">⇄ ${t('ed42MvPick')} <button class="ed42bk" data-act="ed42PickOff">✕</button></p>`:''}<div class="ed42srch"><input class="edi" id="ed42q" placeholder="${t('ed42Search')}" value="${esc(ED42.q)}" autocomplete="off"></div>
  <div class="seg ed42pos">${posB}</div><div class="ed42pl" id="ed42res">${ed42PRows()}</div>`}
function ed42Moves(){const rows=[];for(const id in(ED&&ED.moves)||{}){const p=PDB[+id];if(!p)continue;const from=CODE2T[edOrig('P',+id,'code')],to=CODE2T[ED.moves[id]];if(from==null||to==null)continue;
  rows.push(`<div class="ed42mv"><b>${esc(p.n)}</b><span>${chip(TEAMS[from])}${esc(TEAMS[from].s)} <i>→</i> ${chip(TEAMS[to])}${esc(TEAMS[to].s)}</span><button class="btn sm" data-act="ed42Undo" data-v="${id}"><span class="tx">${t('ed42Undo')}</span></button></div>`)}
 return`${btn(t('ed42MvNew'),'ed42MvNew',{cls:'p',ico:'swap'})}<div class="ed42mvs">${rows.join('')||`<p class="note">${t('ed42NoMv')}</p>`}</div>`}
ACT.editor=()=>{edEnsure();ed42Exit();RER=ACT.editor;const tabs=[['lg','ed42Lgs'],['tm','ed42Tms'],['pl','ed42Pls'],['mv','ed42Mvs']];
 const seg=`<div class="seg ed42seg">${tabs.map(([k,l])=>`<button class="${ED42.tab===k?'sel':''}" data-act="ed42Tab" data-v="${k}">${t(l)}</button>`).join('')}</div>`;
 const body=ED42.tab==='tm'?ed42Teams():ED42.tab==='pl'?ed42Players():ED42.tab==='mv'?ed42Moves():ed42Leagues();
 const left=pnl(t('ed42Sv'),`<div class="ed42sv" id="ed42sv"></div><div class="ed42svb">${btn(t('ed42New'),'ed42New',{cls:'sm p',ico:'plus'})}${btn(t('ed42DelAll'),'ed42DelAll',{cls:'sm danger',ico:'x'})}</div><p class="note ed42nt">${t('edInfo')}</p>`,{cls:'grow ed42l'});
 const right=pnl(null,seg+`<div class="ed42b" id="ed42b">${body}</div>`,{cls:'grow ed42r'});
 scr(layout({title:t('edTitle'),back:'menu',stage:'g12 ed42st',body:left+right}),{cls:'sub'});ed42SvList()};
ACT.ed42Tab=v=>{ED42.tab=v;ED42.n=40;if(v!=='pl')ED42.pick=null;ACT.editor()};
ACT.ed42Lg=v=>{ED42.lgv=v;ACT.editor()};ACT.ed42LgBack=()=>{ED42.lgv=null;ACT.editor()};
ACT.ed42TmLg=v=>{EDV.lg=v;ACT.editor()};ACT.ed42Pos=v=>{ED42.pos=v||'';ED42.n=40;const r=$('ed42res');if(r){r.innerHTML=ed42PRows();document.querySelectorAll('#ui .ed42pos button').forEach(b=>b.classList.toggle('sel',b.dataset.v===ED42.pos))}else ACT.editor()};
ACT.ed42More=()=>{ED42.n+=40;const r=$('ed42res');if(r)r.innerHTML=ed42PRows()};
ACT.ed42MvNew=()=>{ED42.tab='pl';ED42.pick='mv';ACT.editor()};ACT.ed42PickOff=()=>{ED42.pick=null;ACT.editor()};
ACT.ed42Undo=id=>{delete ED.moves[id];edSave();edApply(ED);ACT.editor()};
ACT.ed42P=v=>{ED42.from='list';ed42Open(/^\d+$/.test(String(v))?+v:v)};
ACT.ed42MvP=v=>{const id=/^\d+$/.test(String(v))?+v:v;ed42Move(id,()=>{ED42.pick=null;ED42.tab='mv';ACT.editor()})};
ui.addEventListener('input',e=>{const el=e.target;if(el.id==='ed42q'){ED42.q=el.value;ED42.n=40;clearTimeout(ED42.qt);ED42.qt=setTimeout(()=>{const r=$('ed42res');if(!r)return;
  if(ED42.tab==='pl')r.innerHTML=ed42PRows();else{const pos=el.selectionStart;ACT.editor();const n=$('ed42q');if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(x){}}}},220)}});
ui.addEventListener('change',e=>{const el=e.target;if(el.id==='ed42lgn'&&ED42.lgv){const k=ED42.lgv,v=el.value.trim(),base=LG42_BK[k]!=null?LG42_BK[k]:LEAGUES[k].n;ED.leagues=ED.leagues||{};
 if(!v||v===base)delete ED.leagues[k];else ED.leagues[k]={n:v};if(!Object.keys(ED.leagues).length)delete ED.leagues;edSave();edApply(ED);toast(t('edSaved'))}});
// transferência com volta para onde estava
function ed42Move(v,done){const a=edPAdded(v),p=a||PDB[+v];if(!p)return;const groups=edLeagues().map(k=>({h:LEAGUES[k].n,items:LEAGUES[k].ids.filter(i=>TEAMS[i].s!==p.code).map(i=>({v:i,html:`<span class="onl">${chip(TEAMS[i])}${esc(TEAMS[i].n)}</span>`}))}));
 optList({title:t('edMoveT',esc(p.n)),cls:'onat',sel:null,groups,cb:i=>{const code=TEAMS[+i].s;if(a){a.code=code}else{const base=edOrig('P',+v,'code');if(code===base)delete ED.moves[v];else ED.moves[v]=code}
  edSave();edApply(ED);toast(t('edMoved',p.n,TEAMS[+i].n));done&&done(+i)}})}
{const _mv=ACT.edMv;ACT.edMv=v=>{ed42Move(/^\d+$/.test(String(v))?+v:v,()=>edTeamScr())}}
// jogador do banco editado no mesmo editor da criação de jogador (todas as listas com prévia: cabelo, barba, olhos,
// chuteira, mangas, meião, comemoração, altura, peso, posição, nacionalidade, número)
let DB42=null;
[['ed42Rm','Excluir jogador','Delete player','Borrar jugador','Supprimer le joueur','Elimina giocatore','Spieler löschen'],['ed42Back0','Restaurar original','Restore original','Restaurar original','Rétablir l’original','Ripristina originale','Original wiederherstellen']].forEach(a=>{if(!DICT[a[0]])K(...a)});
function ed42Look(id,p){if(typeof id==='number'){try{return plook({pl:{},gx:{}},id)}catch(e){}}return p}
function ed42Kit(team){if(!DB42)return;for(const k of Object.keys(NOCLUB_KIT))delete NOCLUB_KIT[k];Object.assign(NOCLUB_KIT,kitOf(team),{nocrest:false})}
function ed42Exit(){if(!DB42)return;const D=DB42;DB42=null;for(const k of Object.keys(NOCLUB_KIT))delete NOCLUB_KIT[k];Object.assign(NOCLUB_KIT,D.kit0);if(D.gk){const i=PRO_POS.indexOf('GK');if(i>=0)PRO_POS.splice(i,1)}
 Object.assign(PCF,PCF0());PCF.mode='new'}
function ed42Open(v,team){const isNew=v==='new',a=isNew?null:edPAdded(v),p=isNew?null:(a||PDB[+v]);if(!isNew&&!p)return;
 const ti=isNew?team:CODE2T[p.code];if(ti==null)return;const L=isNew?{sk:2,hc:0,hs:typeof H3_0!=='undefined'?H3_0:0,bd:0,ey:0,sl:0,so:0,tu:0,bc:0,cel:1}:ed42Look(a?null:+v,p);
 if(!DB42)DB42={kit0:{...NOCLUB_KIT},gk:!PRO_POS.includes('GK')};if(DB42.gk&&!PRO_POS.includes('GK'))PRO_POS.push('GK');
 Object.assign(DB42,{pid:v,team:ti});EDV.team=ti;ed42Kit(ti);
 const age=isNew?22:(p.age|0)||24;
 Object.assign(PCF,PCF0(),{mode:'db',tab:'prof',step:'edit',name:isNew?'':p.n,pos:isNew?'CM':p.pos,nat:(p&&p.nat)||'BRA',sk:L.sk|0,hc:L.hc|0,hs:L.hs|0,bd:L.bd|0,ey:L.ey|0,fc:L.fc==null?-1:L.fc,gl:L.gl|0,
  sl:L.sl|0,so:L.so|0,tu:L.tu|0,bc:L.bc|0,cel:(L.cel|0)>0?L.cel|0:1+Math.abs(L.cel|0)%N_CELX,club:ti,num:isNew?edFreeNum(TEAMS[ti].s):(p.num|0)||1,ovr:isNew?70:(p.ovr|0)||70,dd:15,mm:4,yy:2026-age,ht:p&&p.ht||null,wt:p&&p.wt||null,per:p&&p.per||null});
 pcEditor()}
ACT.edP=v=>{ED42.from='team';ed42Open(/^\d+$/.test(String(v))?+v:v)};
ACT.edNewP=()=>{ED42.from='team';ed42Open('new',EDV.team)};
{const _pn=pcNumOk;pcNumOk=function(){if(PCF.mode==='db'){PCF.num=clamp(PCF.num|0,1,99);return PCF.num}return _pn()}}
{const _n=ACT.pcNum;ACT.pcNum=v=>{if(PCF.mode!=='db')return _n(v);pcKeep();PCF.num=clamp((PCF.num|0)+(+v),1,99);pcEditor()}}
{const _n=ACT.pcNumList;ACT.pcNumList=()=>{if(PCF.mode!=='db')return _n();epOpen('num')}}
{const g0=EPDEF.num.g;EPDEF.num.g=()=>PCF.mode==='db'?[{items:Array.from({length:99},(_,i)=>({v:i+1,numT:1}))}]:g0()}
{const _p=ACT.epPick;ACT.epPick=v=>{const k=EP.k;if(PCF.mode==='db'&&k==='num'){PCF.num=+v;document.querySelectorAll('#epov .ept.sel').forEach(b=>b.classList.remove('sel'));const b=[...document.querySelectorAll('#epov .ept')].find(x=>x.dataset.v===String(v));if(b)b.classList.add('sel');epPrevUpdate();return}
 const r=_p(v);if(k==='ht'||k==='wt'||k==='ovr')PCF[k]=+PCF[k];if(k==='ht'||k==='wt')try{epPrevUpdate()}catch(e){}return r}}
// altura, peso e overall também abrem lista
EPDEF.ht={t:'height',pv:'fig',g:()=>[{items:Array.from({length:49},(_,i)=>({v:158+i,txt:1,nm:((158+i)/100).toFixed(2).replace('.',',')+' m'}))}]};
EPDEF.wt={t:'weight',pv:'fig',g:()=>[{items:Array.from({length:57},(_,i)=>({v:52+i,txt:1,nm:(52+i)+' kg'}))}]};
EPDEF.ovr={t:'ed42Ovr',pv:'text',g:()=>[{items:Array.from({length:60},(_,i)=>({v:99-i,txt:1,nm:String(99-i),sub:t('tier_'+cardTier(99-i))}))}]};
EP_SPIN.pcHt='ht';EP_SPIN.pcWt='wt';EP_SPIN.ed42Ovr='ovr';
{const _cn=epCurName;epCurName=function(){const k=EP.k,v=PCF[k];if(k==='ht')return((+v)/100).toFixed(2).replace('.',',')+' m';if(k==='wt')return v+' kg';if(k==='ovr')return String(v);return _cn()}}
{const _ph=epPrevHTML;epPrevHTML=function(){if(EP.k==='ovr')return`<div class="epbig txt"><b>${PCF.ovr}</b><small>${t('tier_'+cardTier(PCF.ovr|0))}</small></div>`;return _ph()}}
{const _y=ACT.pcDob_y;ACT.pcDob_y=v=>{if(PCF.mode!=='db')return _y(v);pcKeep();PCF.yy=clamp(PCF.yy+(+v),1975,2011);pcEditor()}}
ACT.ed42Ovr=v=>{pcKeep();PCF.ovr=clamp((PCF.ovr|0)+(+v),40,99);pcEditor()};
{const _pe=pcEditor;pcEditor=function(...a){const r=_pe(...a);if(PCF.mode!=='db'||!DB42)return r;try{const D=DB42,isNew=D.pid==='new',ad=isNew?null:edPAdded(D.pid);
 const bar=document.querySelector('#ui .bar');if(bar){const bk=bar.querySelector('.back');if(bk)bk.dataset.act='ed42Back';const h=bar.querySelector('h2');if(h)h.textContent=isNew?t('edNewP'):t('ed42EditP')}
 const nx=document.querySelector('#ui [data-act=pcNext]');if(nx)nx.outerHTML=btn(t('edSave'),'ed42Save',{cls:'p w',chev:true,sub:esc(TEAMS[D.team].n)});
 document.querySelectorAll('#ui .noclub').forEach(e=>e.remove());
 const eb=document.querySelector('#ui .ebody');
 if(eb&&PCF.tab==='prof'){const n=[...eb.querySelectorAll('.note')].pop(),age=ageAt(PCF.dd,PCF.mm,PCF.yy,'2026-08-22');
  const html=`<div class="sgrid">${spin(t('ed42Ovr'),`<b>${PCF.ovr}</b>`,'ed42Ovr')}<div class="ed42ag"><small>${t('ageS')}</small><b>${t('age',age)}</b></div></div>
   <div class="ed42pa">${isNew?'':btn(t('ed42Mv'),'ed42Mv',{cls:'sm',ico:'swap'})}${!isNew&&!ad&&ED.players[D.pid]?btn(t('ed42Back0'),'ed42Rest',{cls:'sm'}):''}${ad?btn(t('ed42Rm'),'ed42Rm',{cls:'sm danger',ico:'x'}):''}</div>`;
  if(n)n.outerHTML=html;else eb.insertAdjacentHTML('beforeend',html);
  const sp=[...eb.querySelectorAll('.spn')].find(x=>x.querySelector('.spb[data-act="ed42Ovr"]')),c=sp&&sp.querySelector('.spc');if(c){c.dataset.act='epOpen';c.dataset.v='ovr';c.classList.add('spclist');if(!c.querySelector('.spdd'))c.insertAdjacentHTML('beforeend',`<i class="spdd">${t('optSee')} ▾</i>`)}}
 if(eb&&PCF.tab==='body')eb.querySelectorAll('.ovb').forEach(e=>e.remove());
 const nm=$('pcNm');if(nm&&!PCF.name)nm.textContent=t('edNewP');
 }catch(e){console.error(e)}return r}}
ACT.ed42Back=()=>{const fr=ED42.from;ed42Exit();if(fr==='team')edTeamScr();else ACT.editor()};
ACT.ed42Mv=()=>{if(!DB42)return;pcKeep();ed42Move(DB42.pid,ti=>{if(!DB42)return;DB42.team=ti;PCF.club=ti;EDV.team=ti;ed42Kit(ti);pcEditor()})};
ACT.ed42Rest=()=>{if(!DB42)return;const v=DB42.pid;delete ED.players[v];edSave();edApply(ED);toast(t('edSaved'));ed42Open(v)};
ACT.ed42Rm=()=>{if(!DB42)return;const v=DB42.pid;ED.added=ED.added.filter(a=>'a'+a.k!==v);edSave();ACT.ed42Back()};
ACT.ed42Save=()=>{pcKeep();const D=DB42;if(!D)return;try{pcBody(PCF)}catch(e){}const age=clamp(ageAt(PCF.dd,PCF.mm,PCF.yy,'2026-08-22'),15,45);
 const F={n:((PCF.name||'').trim()||t('edNewP')).slice(0,24),pos:PCF.pos,nat:PCF.nat||'',num:clamp(PCF.num|0,1,99),ovr:clamp(PCF.ovr|0,40,99),age,sk:PCF.sk|0,hc:PCF.hc|0,hs:PCF.hs|0,bd:PCF.bd|0,ey:PCF.ey|0,
  fc:PCF.fc==null?-1:PCF.fc,gl:PCF.gl|0,sl:PCF.sl|0,so:PCF.so|0,tu:PCF.tu|0,bc:PCF.bc|0,cel:PCF.cel|0||1,ht:PCF.ht,wt:PCF.wt,per:PCF.per};
 if(D.pid==='new'){ED.seq=(ED.seq||0)+1;ED.added.push({k:ED.seq,code:TEAMS[D.team].s,...F})}
 else{const a=edPAdded(D.pid);if(a)Object.assign(a,F);else{const id=+D.pid,E=ED.players[id]||(ED.players[id]={});
  for(const f in F){const v=F[f],base=edOrig('P',id,f);if(v==null||v===base||(f==='nat'&&!v&&!base))delete E[f];else E[f]=v}
  // o visual que o jogo sorteia (mangas, meião, chuteira, comemoração) vai junto para não mudar sozinho
  if(['sl','so','tu','bc','cel','fc','gl'].some(f=>E[f]!=null))for(const f of['sl','so','tu','bc','cel','fc','gl'])E[f]=F[f];
  if(!Object.keys(E).length)delete ED.players[id]}}
 edSave();edApply(ED);toast(t('edSaved'));ACT.ed42Back()};

// comemoração sorteada pelo nome podia sair negativa (número com sinal): fica sempre entre 1 e o total
{const _pl=plook;plook=function(w,id){const r=_pl(w,id);try{if(r&&r.cel!=null&&(r.cel|0)<1){const c=1+Math.abs(r.cel|0)%N_CELX;if(r===pbase(w,id))return{...r,cel:c};r.cel=c}}catch(e){}return r}}
