// SoccerGame — telas da partida: escalação com fotos (campo + banco com energia e forma), intervalo, fim de jogo
// com melhores lances (nome e minuto) e estatísticas, pausa com abas (partida, escalação, ajustes) e editor de botões
/* ---------- forma (média das últimas 5 notas) ---------- */
function formOf(l){if(!l||!l.length)return null;return l.reduce((a,b)=>a+b,0)/l.length}
function formArrow(f){if(f==null)f=6.6;const k=f>=7.5?0:f>=7?1:f>=6.4?2:f>=5.8?3:4,ang=[-90,-45,0,45,90][k],col=['#e53935','#3ecf6e','#4aa8ff','#f2c94c','#a855f7'][k];
 return`<svg class="farw" viewBox="0 0 12 12" style="transform:rotate(${ang}deg)" aria-label="${t('form'+k)}"><path d="M1 5h6V2l4 4-4 4V7H1z" fill="${col}"/></svg>`}
{const _pcF=pcard;pcard=function(w,id){const c=_pcF(w,id),d=w.pl[id];c.fm=d?formOf(d.l):null;return c}}
{const _nmF=newMatch;newMatch=function(t0,t1,opt={}){const m=_nmF(t0,t1,opt);for(let t=0;t<2;t++){const lu=t?opt.lu1:opt.lu0;m.tp[t].forEach((p,i)=>{const c=lu&&lu[i];if(c&&c.fm!=null)p.fm=c.fm})}
 m.hls=[];m.posT=[0,0];m.goalN=0;return m}}
/* ---------- escalação com fotos ---------- */
function lookOf(p){return{sk:p.skin,hc:p.hair,hs:p.hs,bd:p.bd,ey:p.ey,sl:p.sl,so:p.so,tu:p.tu,bc:p.bc}}
function lineupHTML(tm,opt={}){const T=M.teams[tm],TT=TEAMS[T.i],kit={c1:T.kit.c1,c2:T.kit.c2,s:TT.s,logo:TT.logo,kit:TT.kit};
 const dots=M.tp[tm].map((p,i)=>{const f=[p.kx,p.ky,p.bx],gk=p.role===0,kk=gk?{c1:T.kit.gk||'#22c55e',c2:'#111'}:kit;
  return`<div class="lud ${opt.sel===i?'sel':''} ${p.off?'off':''}" data-act="${opt.edit?'luSel':''}" data-v="${i}" style="left:${(6+p.ky*88).toFixed(1)}%;top:${(85-p.bx*100).toFixed(1)}%">${bustSVG(lookOf(p),kk,26)}<b>${esc(p.nm?surname(p.nm):'#'+p.num)}</b><small>${p.o||''} ${formArrow(p.fm)}</small><u><i style="width:${Math.round((p.cond??1)*100)}%"></i></u></div>`}).join('');
 const B=(M.bench2&&M.bench2[tm])||[];
 const bench=B.map((c,i)=>`<div class="lub" data-act="${opt.edit?'luBench':''}" data-v="${i}">${bustSVG({sk:c.sk,hc:c.hc,hs:c.hs,bd:c.bd,ey:c.ey,sl:c.sl,so:c.so,tu:c.tu,bc:c.bc},kit,30)}<div><b>${esc(surname(c.nm||''))}</b><small>${posS(c.pos)} · ${c.o} ${formArrow(c.fm)}</small><u><i style="width:${Math.round((1-(c.fat||0)*.5)*100)}%"></i></u></div></div>`).join('')||`<small class="note">${t('noBench')}</small>`;
 return`<div class="lup"><div class="pitch lph">${dots}</div><div class="lbn"><h4>${t('bench')}</h4><div class="lbl">${bench}</div></div></div>`}
/* ---------- melhores lances ---------- */
{const _kH=kickAt;kickAt=function(p,tx,ty,sp,vz,err,kind){if(kind==='shot'&&p&&M&&!M.demo&&M.state==='play'){const gx=M.teams[p.team].dir>0?W:0;M.lastShot={nm:p.nm||'#'+p.num,team:p.team,min:curMin(),d:hyp(gx-p.x,H/2-p.y),at:M.stepN,g0:M.score[0]+M.score[1]}}return _kH(p,tx,ty,sp,vz,err,kind)}}
function hlAdd(kind,o){if(!M||M.demo)return;M.hlPend=M.hlPend||[];M.hlPend.push({kind,...o,cap:M.stepN+(kind==='goal'?50:30)})}
{const _stH=step;step=function(dt){_stH(dt);if(!M||M.demo)return;
 if(M.ball.owner&&M.state==='play')M.posT[M.ball.owner.team]+=dt;
 const g=M.score[0]+M.score[1];if(g>M.goalN){M.goalN=g;const gl=M.goals[M.goals.length-1]||{};hlAdd('goal',{min:gl.m!=null?gl.m:Math.floor(curMin()),nm:gl.nm||'',team:gl.t??0,score:M.score.join('–')})}
 const S=M.lastShot;if(S&&M.stepN-S.at>110){M.lastShot=null;if(M.score[0]+M.score[1]===S.g0&&S.d<260){const gk=M.ball.owner&&M.ball.owner.role===0&&M.ball.owner.team!==S.team;hlAdd(gk?'save':'chance',{min:Math.floor(S.min),nm:S.nm,team:S.team})}}
 if(M.hlPend&&M.hlPend.length)for(let i=M.hlPend.length-1;i>=0;i--){const h=M.hlPend[i];if(M.stepN>=h.cap&&!M.replay){M.hlPend.splice(i,1);const clip=recClip(h.kind==='goal'?8:6);if(clip.n>20){M.hls.push({...h,clip});
   if(M.hls.length>14){const k=M.hls.findIndex(x=>x.kind!=='goal');if(k>=0)M.hls.splice(k,1)}}}}
 // intervalo
 if(M.state==='break'&&M.period===1&&!M.halfShown&&!M.ff){M.halfShown=true;M.paused=true;halfMenu()}}}
const HL_ICO={goal:'⚽',save:'🧤',chance:'🎯'};
function hlList(hls,from){if(!hls||!hls.length)return`<p class="note">${t('noHl')}</p>`;
 return`<div class="hll">${hls.map((h,i)=>{const T=TEAMS[(from==='end'?LASTM.teams:[M.teams[0].i,M.teams[1].i])[h.team]];return`<button class="hlr" data-act="hlPlay" data-v="${from}:${i}"><em>${h.min}'</em><span class="hli">${HL_ICO[h.kind]||'•'}</span><span>${chip(T)}</span><b>${esc(h.nm||tn(TEAMS.indexOf(T)))}</b><small>${t('hl_'+h.kind)}${h.score?' · '+h.score:''}</small><i>▶</i></button>`}).join('')}</div>`}
function teamStats(m){const s=[0,1].map(t=>{const a={sh:0,sot:0,pa:0,pc:0,tk:0,sv:0};for(const p of m.all||m.players)if(p.team===t&&p.st)for(const k in a)a[k]+=p.st[k]||0;
  a.cards=(m.cards||[]).filter(c=>c.t===t).length;a.off=0;return a});const pt=m.posT||[1,1],ps=pt[0]+pt[1]||1;s[0].pos=Math.round(pt[0]/ps*100);s[1].pos=100-s[0].pos;return s}
function statsHTML(st){const row=(lab,a,b,suf='')=>{const tt=(+a)+(+b)||1;return`<div class="str"><b>${a}${suf}</b><span><i style="width:${a/tt*100}%"></i><small>${lab}</small><i class="r" style="width:${b/tt*100}%"></i></span><b>${b}${suf}</b></div>`};
 const pp=x=>x.pa?Math.round(x.pc/x.pa*100):0;
 return`<div class="sts">${row(t('stPos'),st[0].pos,st[1].pos,'%')}${row(t('stSh'),st[0].sh,st[1].sh)}${row(t('stSot'),st[0].sot,st[1].sot)}${row(t('stPa'),st[0].pc,st[1].pc)}${row(t('stPp'),pp(st[0]),pp(st[1]),'%')}${row(t('stTk'),st[0].tk,st[1].tk)}${row(t('stSv'),st[0].sv,st[1].sv)}${row(t('stCards'),st[0].cards,st[1].cards)}</div>`}
let LASTM=null,LASTRS=null;
ACT.hlPlay=v=>{const[from,i]=v.split(':'),h=(from==='end'?LASTM.hls:M.hls)[+i];if(!h)return;openRV(h.clip,from,false)};
{const _rvc=ACT.rvClose;ACT.rvClose=()=>{const f=RV&&RV.from;if(f==='half'||f==='end'||f==='pz'){RV=null;$('rv').hidden=true;cam.init=false;if(f==='half')halfMenu();else if(f==='pz'){PZT='match';pauseMenu()}else if(LASTRS)resultScreen(...LASTRS);return}_rvc()}}
/* ---------- intervalo ---------- */
let HFT='hl';
function halfMenu(){RER=null;ui.className='on pause';msgT=0;msgEl.className='';const A=M.teams[0],B=M.teams[1];
 const head=`<div class="vsx"><div class="tmx"><span class="crx">${chip(A.d)}</span><b>${A.d.s}</b></div><div class="mid">${M.score[0]} – ${M.score[1]}</div><div class="tmx"><span class="crx">${chip(B.d)}</span><b>${B.d.s}</b></div></div><div class="tag">${t('halfTime')}</div>`;
 const tabs=`<div class="seg">${['hl','st','lu'].map(k=>`<button class="${HFT===k?'sel':''}" data-act="hfTab" data-v="${k}">${t('hft_'+k)}</button>`).join('')}</div>`;
 const body=HFT==='hl'?hlList(M.hls,'half'):HFT==='st'?statsHTML(teamStats(M)):lineupHTML(0,{edit:HB.k==='mc'&&!M.pro,sel:LUS});
 const left=pnl(null,head+`<button class="btn p big w mt-auto" data-act="hfGo" autofocus>${ico('play')}<span class="tx">${t('secondHalf')}</span></button>`,{cls:'fill'});
 const right=pnl(null,tabs+`<div class="hfb">${body}</div>`,{cls:'fill grow'});
 ui.innerHTML=`<div class="scr"><div class="stage pz hf">${left}${right}</div></div>`;setMatchUI(false);$('touch').style.display='none';sfx.crowd(0)}
ACT.hfTab=v=>{HFT=v;halfMenu()};
ACT.hfGo=()=>{M.paused=false;ui.className='';ui.innerHTML='';setMatchUI(true)};
/* ---------- fim de jogo: lances e estatísticas no resultado ---------- */
{const _fmH=finishMatch;finishMatch=function(){if(M&&!M.demo)LASTM={hls:M.hls||[],st:teamStats(M),teams:[M.teams[0].i,M.teams[1].i]};return _fmH()}}
let RST='hl';
{const _rsH=resultScreen;resultScreen=function(r,verdict,after,simulated,extra){LASTRS=[r,verdict,after,simulated,extra];
 const has=LASTM&&!simulated&&LASTM.teams[0]===r.a&&LASTM.teams[1]===r.b;
 const box=has?`<div class="seg rsg">${['hl','st'].map(k=>`<button class="${RST===k?'sel':''}" data-act="rsTab" data-v="${k}">${t('hft_'+k)}</button>`).join('')}</div><div class="rsb">${RST==='hl'?hlList(LASTM.hls,'end'):statsHTML(LASTM.st)}</div>`:'';
 return _rsH(r,verdict,after,simulated,(extra||'')+box)}}
ACT.rsTab=v=>{RST=v;if(LASTRS)resultScreen(...LASTRS)};
/* ---------- pausa com abas ---------- */
let PZT='match',LUS=null;
pauseMenu=(base=>function(){if(PZT==='match'){base();
  // pedir para ser substituído (carreira de jogador, em campo)
  const L=document.querySelector('#ui .stage.pz .pnl');if(M.pro&&!M.wantOff&&L)L.querySelector('[data-act="quit"]').insertAdjacentHTML('beforebegin',`<button class="btn w" data-act="askSub">${ico('swap')}<span class="tx">${t('askSub')}<small>${t('askSubD')}</small></span></button>`);
  else if(M.pro&&M.wantOff&&L)L.querySelector('[data-act="quit"]').insertAdjacentHTML('beforebegin',`<div class="tag">${t('askSubOn')}</div>`)}
 else{RER=null;ui.className='on pause';const body=PZT==='lu'?pnl(t('lineup'),lineupHTML(0,{edit:HB.k==='mc'&&!M.pro,sel:LUS})+(HB.k==='mc'&&!M.pro?`<p class="note">${t(LUS!=null?'luHint2':'luHint')}</p>`:''),{cls:'fill grow'})+(HB.k==='mc'&&!M.pro?pnl(t('tacTune'),`<div class="seg fseg">${Object.keys(FORMS).filter(f=>f!=='MC').map(f=>`<button class="${M.teams[0].fk===f?'sel':''}" data-act="luForm" data-v="${f}">${f}</button>`).join('')}</div><div class="tsls">${TAC_KEYS.map(k=>{const v=(M.teams[0].tac||mcTac())[k];return`<label class="tsl"><span>${t('tac_'+k)}</span><input type="range" min="0" max="100" step="5" value="${v}" oninput="luTac('${k}',this.value,this)"><b>${v}</b></label>`}).join('')}</div>`,{cls:'fill tacp'}):'')
  :pnl(t('settings'),`<h3 class="ph"><span>${t('camera')}</span></h3>${camChips(S.cam,'pcam')}<h3 class="ph"><span>${t('language')}</span></h3><div class="seg">${LANGS.map(l=>`<button class="${S.lang===l.c?'sel':''}" data-act="pzLang" data-v="${l.c}">${l.name}</button>`).join('')}</div>
   <h3 class="ph"><span>${t('ctrlLayout')}</span></h3><div class="row">${btn(t('editButtons'),'btnEdit',{ico:'opts',sub:t('editButtonsD')})}${btn(t('resetButtons'),'btnReset',{cls:'ghost'})}</div>`,{cls:'fill grow'});
  ui.innerHTML=`<div class="scr"><div class="stage pz">${body}</div></div>`;setMatchUI(false);$('touch').style.display='none'}
 // abas no topo
 const st=document.querySelector('#ui .stage.pz');if(st)st.insertAdjacentHTML('beforebegin',`<div class="pzt seg">${['match','lu','set'].map(k=>`<button class="${PZT===k?'sel':''}" data-act="pzTab" data-v="${k}">${t('pzt_'+k)}</button>`).join('')}<button data-act="resume" class="go">${ico('play')} ${t('resume')}</button></div>`)})(pauseMenu);
ACT.pzTab=v=>{PZT=v;LUS=null;pauseMenu()};
{const _tp=togglePause;togglePause=function(){if(M&&!M.paused)PZT='match';return _tp()}}
ACT.askSub=()=>{if(!M||!M.pro)return;M.wantOff=true;toast(t('askSubOn'));pauseMenu()};
ACT.pzLang=v=>{S.lang=v;document.documentElement.lang=v;persist();if(typeof rotTexts==='function')rotTexts();setTouchMode.k='';pauseMenu()};
// técnico: trocas e tática durante a partida
ACT.luSel=v=>{LUS=LUS===+v?null:+v;HFT==='lu'&&$('ui').querySelector('.hf')?halfMenu():pauseMenu()};
ACT.luBench=v=>{if(LUS==null){toast(t('tacPickSlot'));return}const p=M.tp[0][LUS],B=M.bench2[0],c=B[+v];if(!p||!c||p.role===0&&c.pos!=='GK'&&false)return;
 if((M.subsN||[0,0])[0]>=5){toast(t('noMoreSubs'));return}B.splice(+v,1);swapIn(p,c);p.cond=1-(c.fat||0)*.5;p.fm=c.fm;M.subsN[0]++;LUS=null;toast(t('subMsg'));$('ui').querySelector('.hf')?halfMenu():pauseMenu()};
ACT.luForm=v=>{const T=M.teams[0],F=FORMS[v];if(!F)return;T.fk=v;T.form=F;M.tp[0].forEach((p,i)=>{const f=F[i];if(!f)return;p.kx=f[0];p.ky=f[1];p.bx=f[2];p.role=f[3]});if(HB.k==='mc'){mc.form=v;mc.slots=null;mc.cust=null}pauseMenu()};
function luTac(k,v,el){const T=M.teams[0];if(!T.ai0)T.ai0={...T.ai};const tac={...(T.tac||mcTac()),[k]:+v};T.ai={...T.ai0};T.pressAdd=0;T.shift=0;applyTac(T,[],tac);if(HB.k==='mc')mc.tac={...tac};if(el&&el.nextElementSibling)el.nextElementSibling.textContent=v}
/* ---------- editor de botões na tela ---------- */
function applyBtnLayout(){const L=S.btnL||{};for(const id of['bA','bB','bC','bS']){const el=$(id);if(!el)continue;const o=L[id];
 if(o){el.style.left=o.x+'%';el.style.top=o.y+'%';el.style.right='auto';el.style.bottom='auto';el.style.transform=`translate(-50%,-50%) scale(${o.s||1})`}else{el.style.left=el.style.top=el.style.right=el.style.bottom=el.style.transform=''}}}
applyBtnLayout();
ACT.btnReset=()=>{S.btnL=null;persist();applyBtnLayout();toast(t('btnResetOk'))};
ACT.btnEdit=()=>{ui.innerHTML='';ui.className='';const tc=$('touch');tc.style.display='block';tc.classList.add('edit');document.body.classList.add('btned');let sel='bA';
 const bar=document.createElement('div');bar.id='bted';bar.innerHTML=`<b>${t('editButtons')}</b><small>${t('btnEdHint')}</small><label>${t('size')}<input type="range" id="btsz" min="60" max="160" step="5" value="100"></label>${btn(t('save'),'btnSave',{cls:'p'})}`;document.body.appendChild(bar);
 const L=S.btnL=S.btnL||{};const cur=id=>{const el=$(id),r=el.getBoundingClientRect();return L[id]||{x:(r.left+r.width/2)/innerWidth*100,y:(r.top+r.height/2)/innerHeight*100,s:1}};
 for(const id of['bA','bB','bC','bS'])L[id]=cur(id);applyBtnLayout();
 const mark=()=>{for(const id of['bA','bB','bC','bS'])$(id).classList.toggle('esel',id===sel);$('btsz').value=Math.round((L[sel].s||1)*100)};mark();
 const drag=e=>{const el=e.target.closest('.tb');if(!el||!tc.classList.contains('edit'))return;e.stopImmediatePropagation();e.preventDefault();sel=el.id;mark();
  const mv=ev=>{L[sel].x=clamp(ev.clientX/innerWidth*100,4,96);L[sel].y=clamp(ev.clientY/innerHeight*100,8,94);applyBtnLayout()};
  const upf=()=>{removeEventListener('pointermove',mv,true);removeEventListener('pointerup',upf,true)};addEventListener('pointermove',mv,true);addEventListener('pointerup',upf,true)};
 tc.addEventListener('pointerdown',drag,true);ACT._btnDrag=drag;
 $('btsz').oninput=e=>{L[sel].s=e.target.value/100;applyBtnLayout()};
 bar.onclick=e=>{const b=e.target.closest('[data-act="btnSave"]');if(!b)return;persist();tc.classList.remove('edit');document.body.classList.remove('btned');tc.removeEventListener('pointerdown',ACT._btnDrag,true);bar.remove();for(const id of['bA','bB','bC','bS'])$(id).classList.remove('esel');PZT='set';pauseMenu();toast(t('btnSaved'))}};
/* ---------- apresentação antes do jogo: escalação em campo com fotos ---------- */
{const _il=introLineup;introLineup=function(t_){const T=M.teams[t_],pr=M.intro.pre;return`<div class="lut lutp ${t_?'r':''}" style="--c:${T.kit.c1}"><div class="luh"><span class="crx">${chip(TEAMS[T.i])}</span><div><b>${tn(T.i)}</b><small>${pr.pos&&pr.pos[t_]?pr.pos[t_]:''}</small><small>${T.fk}</small></div></div>${lineupHTML(t_)}</div>`}}
// i18n
[['bench','Banco','Bench','Banquillo','Banc','Panchina','Bank'],['noBench','Sem reservas','No substitutes','Sin suplentes','Pas de remplaçants','Nessuna riserva','Keine Ersatzspieler'],
 ['form0','Fase excelente','Excellent form','Forma excelente','Forme excellente','Forma eccellente','Topform'],['form1','Ótima fase','Great form','Muy buena forma','Très bonne forme','Ottima forma','Sehr gute Form'],['form2','Fase normal','Normal form','Forma normal','Forme normale','Forma normale','Normale Form'],['form3','Fase ruim','Poor form','Mala forma','Mauvaise forme','Forma scarsa','Schwache Form'],['form4','Péssima fase','Terrible form','Pésima forma','Forme catastrophique','Forma pessima','Formtief'],
 ['noHl','Ainda sem lances de destaque','No highlights yet','Aún sin jugadas destacadas','Pas encore de temps forts','Ancora nessun momento saliente','Noch keine Highlights'],
 ['hl_goal','Gol','Goal','Gol','But','Gol','Tor'],['hl_save','Defesa','Save','Parada','Arrêt','Parata','Parade'],['hl_chance','Chance clara','Big chance','Ocasión clara','Grosse occasion','Grande occasione','Großchance'],
 ['hft_hl','Melhores lances','Highlights','Mejores jugadas','Temps forts','Highlights','Highlights'],['hft_st','Estatísticas','Statistics','Estadísticas','Statistiques','Statistiche','Statistiken'],['hft_lu','Escalação','Line-up','Alineación','Composition','Formazione','Aufstellung'],
 ['halfTime','Intervalo','Half-time','Descanso','Mi-temps','Intervallo','Halbzeit'],['secondHalf','Começar o 2º tempo','Start the second half','Empezar la 2ª parte','Lancer la 2e période','Inizia il secondo tempo','Zweite Halbzeit starten'],
 ['stPos','Posse de bola','Possession','Posesión','Possession','Possesso','Ballbesitz'],['stSh','Finalizações','Shots','Tiros','Tirs','Tiri','Schüsse'],['stSot','No alvo','On target','A puerta','Cadrés','In porta','Aufs Tor'],['stPa','Passes certos','Passes completed','Pases completados','Passes réussies','Passaggi riusciti','Angekommene Pässe'],
 ['stPp','Precisão de passe','Pass accuracy','Precisión de pase','Précision des passes','Precisione passaggi','Passquote'],['stTk','Desarmes','Tackles won','Entradas ganadas','Tacles réussis','Contrasti vinti','Gewonnene Zweikämpfe'],['stSv','Defesas','Saves','Paradas','Arrêts','Parate','Paraden'],['stCards','Cartões','Cards','Tarjetas','Cartons','Cartellini','Karten'],
 ['pzt_match','Partida','Match','Partido','Match','Partita','Spiel'],['pzt_lu','Escalação','Line-up','Alineación','Composition','Formazione','Aufstellung'],['pzt_set','Ajustes','Settings','Ajustes','Réglages','Impostazioni','Einstellungen'],
 ['lineup','Escalação','Line-up','Alineación','Composition','Formazione','Aufstellung'],['luHint','Toque num titular e depois num reserva para substituir.','Tap a starter and then a substitute to make a change.','Toca un titular y luego un suplente para cambiar.','Touchez un titulaire puis un remplaçant.','Tocca un titolare e poi una riserva.','Tippe einen Starter und dann einen Ersatzspieler.'],
 ['luHint2','Agora toque no reserva que vai entrar.','Now tap the substitute coming on.','Ahora toca el suplente que entra.','Touchez le remplaçant qui entre.','Ora tocca la riserva che entra.','Tippe jetzt den Einwechselspieler.'],
 ['noMoreSubs','Limite de 5 substituições','5-substitution limit reached','Límite de 5 cambios','Limite de 5 remplacements','Limite di 5 cambi','Maximal 5 Wechsel'],
 ['askSub','Pedir para ser substituído','Ask to be substituted','Pedir el cambio','Demander à sortir','Chiedere il cambio','Auswechslung erbitten'],['askSubD','O técnico te tira na próxima parada','The coach takes you off at the next stoppage','El técnico te cambia en la próxima parada','Le coach vous sort au prochain arrêt','Il mister ti sostituisce al prossimo stop','Der Trainer wechselt dich bei der nächsten Unterbrechung aus'],
 ['askSubOn','Pedido feito: você sai na próxima parada','Request made: you come off at the next stoppage','Pedido hecho: sales en la próxima parada','Demande faite : vous sortez au prochain arrêt','Richiesta fatta: esci al prossimo stop','Anfrage gestellt: Wechsel bei der nächsten Unterbrechung'],
 ['ctrlLayout','Botões na tela','On-screen buttons','Botones en pantalla','Boutons à l\'écran','Pulsanti a schermo','Bildschirmtasten'],['editButtons','Editar posição e tamanho','Edit position and size','Editar posición y tamaño','Modifier position et taille','Modifica posizione e dimensione','Position und Größe bearbeiten'],
 ['editButtonsD','Arraste e mude o tamanho','Drag and resize','Arrastra y cambia el tamaño','Glissez et redimensionnez','Trascina e ridimensiona','Ziehen und Größe ändern'],['resetButtons','Padrão','Default','Por defecto','Par défaut','Predefinito','Standard'],
 ['btnEdHint','Arraste os botões. Toque em um para mudar o tamanho.','Drag the buttons. Tap one to change its size.','Arrastra los botones. Toca uno para cambiar su tamaño.','Glissez les boutons. Touchez-en un pour changer sa taille.','Trascina i pulsanti. Toccane uno per cambiarne la dimensione.','Ziehe die Tasten. Tippe eine an, um die Größe zu ändern.'],
 ['size','Tamanho','Size','Tamaño','Taille','Dimensione','Größe'],['save','Salvar','Save','Guardar','Enregistrer','Salva','Speichern'],['btnSaved','Botões salvos','Buttons saved','Botones guardados','Boutons enregistrés','Pulsanti salvati','Tasten gespeichert'],['btnResetOk','Botões no lugar padrão','Buttons reset','Botones restablecidos','Boutons réinitialisés','Pulsanti ripristinati','Tasten zurückgesetzt'],
 ['settings','Ajustes','Settings','Ajustes','Réglages','Impostazioni','Einstellungen']].forEach(a=>{if(!DICT[a[0]]||a[0].startsWith('form'))K(...a)});
/* ---------- aba Escalação na central (carreira de jogador e liga) ---------- */
TABS.pc.splice(TABS.pc.indexOf('squad'),0,'xi');TABS.liga.splice(TABS.liga.indexOf('squad'),0,'xi');TI.xi=TI.tactic||TI.squad;
TABF.xi=C=>{const{w,club}=C,form=clubForm(club),F=FORMS[form]||FORMS['4-3-3'],xi=pickXI(w,club,form),T=TEAMS[club],kit={c1:T.c1,c2:T.c2,s:T.s,logo:T.logo,kit:T.kit},day=typeof hubToday==='function'?hubToday(C.L):null;
 const dots=F.map((f,i)=>{const id=xi[i];if(id==null)return'';const b=pbase(w,id);return`<div class="lud" data-act="pprof" data-v="${id}" style="left:${(f[1]*100).toFixed(1)}%;top:${(5+(96-f[2]*118)*.86).toFixed(1)}%">${bustSVG(plook(w,id),i?kit:{c1:'#22c55e',c2:'#111'},30)}<b>${esc(surname(b.n))}</b><small>${Math.floor(w.pl[id].o)} ${formArrow(formOf(w.pl[id].l))}</small><u><i style="width:${Math.round(100-curFat(w,id,day)*100)}%"></i></u></div>`}).join('');
 const xs=new Set(xi),bench=clubIds(w,club).filter(id=>!xs.has(id)).sort((a,b)=>w.pl[b].o-w.pl[a].o).slice(0,9).map(id=>`<div class="lub" data-act="pprof" data-v="${id}">${bustSVG(plook(w,id),kit,30)}<div><b>${esc(surname(pbase(w,id).n))}</b><small>${posS(pbase(w,id).pos)} · ${Math.floor(w.pl[id].o)} ${formArrow(formOf(w.pl[id].l))}</small><u><i style="width:${Math.round(100-curFat(w,id,day)*100)}%"></i></u></div></div>`).join('');
 return{st:'one',b:pnl(t('lineup')+' · '+form,`<div class="lup"><div class="pitch lph">${dots}</div><div class="lbn"><h4>${t('bench')}</h4><div class="lbl">${bench}</div></div></div>`,{cls:'fill grow'})}};
K('tab_xi','Escalação','Line-up','Alineación','Composition','Formazione','Aufstellung');
