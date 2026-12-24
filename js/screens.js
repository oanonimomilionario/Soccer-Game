// SoccerGame — telas em tela cheia: menu, pontapé inicial, seletor de times, resultado, pausa, galeria, opções
function stars(r){const n=clamp(Math.round((r-60)/5.6),1,5);return'★'.repeat(n)+'☆'.repeat(5-n)}

/* ---------- menu principal ---------- */
function menu(){
 const L=LANGS.find(l=>l.c===(S.lang||'pt'))||LANGS[0],c=contItems().slice(0,3);
 scr(`<div class="scr"><div class="top">${LOGO}<div class="tr"><button class="chip" data-act="lang">${FLAGS[L.f]}<span>${L.name}</span></button><button class="chip" data-act="sound" aria-label="${t('sound')}">${S.sound?'🔊':'🔇'}</button></div></div>
 <div class="home">
  <button class="tile tb1" data-act="kick" style="--c:#ffd23f">${BALL_ART}<span class="tt"><b>${t('kick')}</b><small>${t('kickSub')}</small></span></button>
  <button class="tile" data-act="modes" style="--c:#a78bfa"><span class="ic">${ICON.trophy}</span><span class="tt"><b>${t('modes')}</b><small>${t('modesSub')}</small></span></button>
  <button class="tile" data-act="career" style="--c:#2ec4b6"><span class="ic">${ICON.shirt}</span><span class="tt"><b>${t('career')}</b><small>${t('careerSub')}</small></span></button>
  <button class="tile" data-act="opts" style="--c:#60a5fa"><span class="ic">${ICON.gear}</span><span class="tt"><b>${t('opts')}</b><small>${t('optsSub')}</small></span></button>
  <button class="tile" data-act="gal" style="--c:#fb923c"><span class="ic">${ICON.cam}</span><span class="tt"><b>${t('gal')}</b><small>${t('galSub')}</small></span></button>
 </div>
 ${c.length?`<div class="cont">${c.map(x=>`<button class="ci" data-act="${x.act}">${chip(x.crest)}<span><b>${x.l}</b><small>${t('continue')} · ${x.s}</small></span><i>›</i></button>`).join('')}</div>`:''}
 <p class="mfoot">${isTouch?t('tipLandscape'):t('tipKeys')} · ${t('credit')}</p></div>`,{cls:'hm'})}
ACT.menu=()=>menu();
ACT.sound=()=>{sfx.set(!S.sound);persist();menu()};

/* ---------- modos e carreira ---------- */
function bigTiles(items){return`<div class="duo fill" style="--n:${items.length}">${items.map(x=>`<button class="tile tl" data-act="${x.act}" ${x.v!=null?`data-v="${x.v}"`:''} style="--c:${x.c}">${x.art}<span class="tt"><b>${x.b}</b><small>${x.s}</small></span>${x.badge?`<span class="badge">${x.badge}</span>`:''}</button>`).join('')}</div>`}
ACT.modes=()=>scr(layout({title:t('modes'),back:'menu',body:bigTiles([
 {act:'mLiga',c:'#a78bfa',art:`<span class="ic xl lgs"><img src="logos/premier-league-white.png" alt=""><img src="logos/laliga-white.png" alt=""></span>`,b:t('leagues'),s:t('leaguesSub'),badge:camp&&camp.mode==='liga'&&!camp.done?t('inProgress'):''},
 {act:'mUcl',c:'#3b5bdb',art:`<span class="ic xl"><img src="logos/ucl-white.png" alt=""></span>`,b:'Champions League',s:t('uclSub'),badge:camp&&camp.mode==='ucl'&&!camp.done?t('inProgress'):''},
 {act:'mCopa',c:'#ffd23f',art:`<span class="ic xl"><img src="logos/wc26.png" alt=""></span>`,b:t('wcName'),s:t('wcSub'),badge:camp&&camp.mode==='wc'&&!camp.done?t('inProgress'):''}])}),{cls:'sub'});
ACT.mLiga=()=>{if(camp&&camp.mode==='liga')hub();else ACT.setup('liga')};
ACT.mCopa=()=>{if(camp&&camp.mode==='copa'&&!camp.done)hub();else ACT.setup('copa')};
ACT.career=()=>scr(layout({title:t('career'),back:'menu',body:bigTiles([
 {act:'pcGo',c:'#2ec4b6',art:`<span class="ic xl">${ICON.boot}</span>`,b:t('cPlayer'),s:t('cPlayerSub'),badge:pc?esc(pc.name):''},
 {act:'mcGo',c:'#fb7185',art:`<span class="ic xl">${ICON.whistle}</span>`,b:t('cManager'),s:t('cManagerSub'),badge:mc?esc(mc.name):''}])}),{cls:'sub'});
ACT.pcGo=()=>pcEntry();ACT.mcGo=()=>mc?mcHub():mcNew();

/* ---------- seletor de times (tela própria, paginada) ---------- */
let PICK=null;
function openPicker(o){PICK=o;pickerScreen()}
function pickerScreen(){const o=PICK;
 const items=o.list.map(i=>`<button class="pi ${i===o.sel?'sel':''}" data-act="pickSet" data-v="${i}" ${i===o.dis?'disabled':''}>${chip(TEAMS[i])}<span>${TEAMS[i].s}</span></button>`);
 scr(layout({title:o.title,back:'pickBack',body:pnl(t('chooseTeam'),pgList('pick',items,{cls:'cgrid-wrap'}).replace('class="pgb"','class="pgb cgrid"'),{cls:'fill',right:pgc('pick')})}),{cls:'sub'})}
ACT.pickSet=v=>{const o=PICK;PICK=null;o.cb(+v)};
ACT.pickBack=()=>{const o=PICK;PICK=null;if(o&&o.back)o.back()};

/* ---------- pontapé inicial (amistoso, liga, copa) ---------- */
const DURS=[3,5,8,12];
function cyc(arr,cur,d,skip){let i=arr.indexOf(cur);for(let k=0;k<arr.length;k++){i=(i+d+arr.length)%arr.length;if(arr[i]!==skip)return arr[i]}return cur}
function teamCard(i,side,act,pick){const T=TEAMS[i];
 return pnl(null,`<div class="tcard fill"><span class="tside">${side}</span><span class="crx">${chip(T)}</span><b>${tn(i)}</b><span class="stars">${stars(T.r)}</span><span class="ovb">OVR<b>${T.r}</b></span>
  <div class="tsel"><button class="spb" data-act="${act}" data-v="-1" aria-label="‹">‹</button><button class="btn" data-act="${pick}" aria-label="${t('choose')}">${ico('grid')}<span class="lb">${t('choose')}</span></button><button class="spb" data-act="${act}" data-v="1" aria-label="›">›</button></div></div>`)}
function diffSpins(){return`<div class="sgrid">${spin(t('difficulty'),t('d'+S.diff),'diffS')}${spin(t('length'),S.dur+' min','durS')}</div>`}
ACT.diffS=v=>{S.diff=clamp(S.diff+(+v),0,4);persist();rerender()};
ACT.durS=v=>{S.dur=cyc(DURS,S.dur,+v);persist();rerender()};
let RER=null;function rerender(){if(RER)RER()}
function setup(){RER=setup;
 const m=SU.mode,title=m==='amistoso'?t('kick'):m==='copa'?t('wcName')+' 2026':m==='ucl'?'Champions League '+seasonLbl(2026):LEAGUES[SU.g in LEAGUES?SU.g:'pl'].n+' '+seasonLbl(2026),fr=m==='amistoso';
 const warn=camp&&!camp.done&&!fr?`<p class="note">${t('replaceWarn')}</p>`:'';
 const gs=fr?[...LG_KEYS,...L2_KEYS,'sel']:m==='liga'?[...LG_KEYS,...L2_KEYS]:m==='ucl'?[...LG_KEYS,'ot']:[];const mid=pnl(t('matchSettings'),`${gs.length?`<div class="seg">${gs.map(g=>`<button class="${SU.g===g?'sel':''}" data-act="grp" data-v="${g}">${g==='sel'?`<img class="lgi" src="logos/wc26.png" alt="${t('nations')}" title="${t('nations')}">`:g==='ot'?GROUPS[g].n:`<img class="lgi" title="${GROUPS[g].n}" src="logos/${GROUPS[g].logo}.png" alt="${GROUPS[g].n}">`}</button>`).join('')}</div>`:''}
  ${diffSpins()}${warn}<button class="btn p big w mt-auto" data-act="start" autofocus>${ico('play')}<span class="tx">${fr?t('play'):t('start')}</span><span class="chev">›</span></button>`,{cls:'fill'});
 const body=fr?teamCard(SU.team,t('home'),'tspin','tpick')+mid+teamCard(SU.opp,t('away'),'ospin','opick'):teamCard(SU.team,t('yourTeam'),'tspin','tpick')+mid;
 scr(layout({title,back:fr?'menu':'modes',stage:fr?'kick':'g2',body}),{cls:'sub'})}
ACT.kick=()=>ACT.setup('amistoso');
ACT.setup=m=>{SU.mode=m;ensure();setup()};
ACT.grp=v=>{SU.g=v;ensure();setup()};
ACT.tspin=v=>{SU.team=cyc(grp(),SU.team,+v);if(SU.opp===SU.team)SU.opp=cyc(grp(),SU.opp,1,SU.team);setup()};
ACT.ospin=v=>{SU.opp=cyc(grp(),SU.opp,+v,SU.team);setup()};
ACT.tpick=()=>openPicker({title:t('yourTeam'),list:grp(),sel:SU.team,dis:-1,back:setup,cb:i=>{SU.team=i;if(SU.opp===i)SU.opp=cyc(grp(),i,1,i);setup()}});
ACT.opick=()=>openPicker({title:t('opponent'),list:grp(),sel:SU.opp,dis:SU.team,back:setup,cb:i=>{SU.opp=i;setup()}});
ACT.start=()=>{RER=null;if(SU.mode==='amistoso'){playMatch(SU.team,SU.opp,friendlyOpts(SU.team,SU.opp),r=>resultScreen(r));M.friendly=true}else{camp=SU.mode==='liga'?newLeague(SU.team):SU.mode==='ucl'?newUclCamp(SU.team):newWcCamp(SU.team);persist();hub()}};

/* ---------- resultado ---------- */
function resultScreen(r,verdict,after,simulated,extra){RER=null;
 ACT._after=after||null;const A=TEAMS[r.a],B=TEAMS[r.b],gs=r.goals||[];
 const side=k=>gs.filter(g=>g.t===k).map(g=>`<span>${typeof gMin43==='function'?gMin43(g):g.m}' ${g.nm?esc(g.nm):tn(k===0?r.a:r.b)}${g.anm?` <small>(${esc(g.anm)})</small>`:''}</span>`).join('');
 const left=pnl(simulated?t('simResult'):t('fullTime'),`<div class="vsx"><div class="tmx"><span class="crx">${chip(A)}</span><b>${tn(r.a)}</b></div><div class="mid">${r.ga} – ${r.gb}</div><div class="tmx"><span class="crx">${chip(B)}</span><b>${tn(r.b)}</b></div></div>
  ${r.pa!==null?`<div class="tag">${t('pensLine',r.pa,r.pb)}</div>`:''}
  ${simulated&&!gs.length?'':gs.length?`<div class="gls fill"><div>${side(0)}</div><div>${side(1)}</div></div>`:`<div class="tag">${t('noGoals')}</div>`}
  ${r.motm?`<div class="tag">${t('motm')}: <b>${esc(r.motm)}</b></div>`:''}`,{cls:'fill'});
 const right=pnl(null,`${extra||''}<div class="verdict ${(verdict||verdictOf(r))===t('loss')||verdict===t('eliminated')?'bad':''}">${verdict||verdictOf(r)}</div><button class="btn p big w mt-auto" data-act="cont" autofocus><span class="tx">${t('continue')}</span><span class="chev">›</span></button>`,{cls:'fill'});
 scr(layout({title:t('result'),back:'cont',stage:'g21',body:left+right}),{cls:'sub'})}

/* ---------- pausa ---------- */
function pauseMenu(){RER=null;ui.className='on pause';
 const left=pnl(t('paused'),`<div class="vsx"><div class="tmx"><span class="crx">${chip(M.teams[0].d)}</span><b>${M.teams[0].d.s}</b></div><div class="mid">${M.score[0]} – ${M.score[1]}</div><div class="tmx"><span class="crx">${chip(M.teams[1].d)}</span><b>${M.teams[1].d.s}</b></div></div><div class="tag">${Math.floor(curMin())}'</div>
  <button class="btn p big w mt-auto" data-act="resume" autofocus>${ico('play')}<span class="tx">${t('resume')}</span></button><button class="btn ghost w" data-act="quit"><span class="tx">${t('quit')}${M.onEnd&&!M.friendly?`<small>${t('notCount')}</small>`:''}</span></button>`,{cls:'fill'});
 const right=pnl(t('camera'),`<div class="seg">${CAM_ORDER.map(c=>`<button class="${c===S.cam?'sel':''}" data-act="pcam" data-v="${c}">${t('cam_'+c)}</button>`).join('')}</div>
  <div class="bgrid fill" style="grid-template-rows:repeat(2,minmax(0,1fr))"><button class="btn" data-act="photo">${ICON.cam.replace('<svg','<svg class="ico"')}<span class="tx">${t('takePhoto')}</span></button><button class="btn" data-act="rpLive">${ico('play')}<span class="tx">${t('watchReplay')}</span></button><button class="btn" data-act="rpSaveLive" style="grid-column:span 2"><span class="tx">${t('saveReplay')}<small>${t('last20')}</small></span></button></div>`,{cls:'fill'});
 const mid=M.rt?pnl(t('myPerf'),`<div class="rbig"><b style="background:${rtColor(M.rt.v)}">${M.rt.v.toFixed(1)}</b><small>${t('rLive')}</small></div>${rtLogHtml(M.rt.log,12)}`,{cls:'fill'}):'';
 ui.innerHTML=`<div class="scr"><div class="stage pz ${M.rt?'pz3':''}">${left}${mid}${right}</div></div>`;
 setMatchUI(false);$('touch').style.display='none';sfx.crowd(0)}
ACT.pcam=(v,el)=>{S.cam=v;persist();cam.init=false;if(el)for(const b of el.parentNode.children)b.classList.toggle('sel',b===el)};

/* ---------- galeria ---------- */
let galTab='photo';
async function gal(){RER=null;
 const all=await GAL.list(),items=all.filter(x=>x.type===galTab),np=all.filter(x=>x.type==='photo').length,nr=all.length-np;
 const tabs=`<div class="seg" style="flex:1"><button class="${galTab==='photo'?'sel':''}" data-act="galTab" data-v="photo">${t('photos')} (${np})</button><button class="${galTab==='replay'?'sel':''}" data-act="galTab" data-v="replay">${t('replays')} (${nr})</button></div>`;
 const grid=items.length?pgList('gal',items.map(x=>`<button class="gi pi" data-act="galOpen" data-v="${x.id}"><img src="${x.thumb}" alt="">${x.type==='replay'?'<span class="play">▶</span>':''}<span class="gt"><b>${esc(x.title||'')}</b><small>${new Date(x.date).toLocaleString(S.lang||'pt')}</small></span></button>`)).replace('class="pgb"','class="pgb gg"'):`<div class="empty">${galTab==='photo'?ICON.cam:ICON.trophy}<p>${t(galTab==='photo'?'noPhotos':'noReplays')}</p></div>`;
 scr(layout({title:t('gal'),back:'menu',body:pnl(null,`<div class="row">${tabs}${pgc('gal')}</div>${grid}<p class="note">${t('galNote')}</p>`,{cls:'fill'})}),{cls:'sub',keep:gal.keep});gal.keep=false}
ACT.gal=()=>gal();
ACT.galTab=v=>{galTab=v;PGS.gal=0;gal()};
ACT.galOpen=async v=>{const x=await GAL.get(+v);if(!x)return;
 if(x.type==='replay'){openRV({meta:x.meta,n:x.n,data:new Float32Array(x.data)},'gal',true);return}
 const url=URL.createObjectURL(x.blob);
 scr(layout({title:esc(x.title||t('photos')),back:'galBack',stage:'g21',body:pnl(null,`<img class="photo" src="${url}" alt="${esc(x.title||'')}">`,{cls:'fill'})+pnl(null,`<button class="btn p w" data-act="galDl" data-v="${x.id}"><span class="tx">${t('download')}</span></button><button class="btn red w" data-act="galDel" data-v="${x.id}"><span class="tx">${t('delete')}</span></button><p class="note" id="dlnote">${t('photoNote')}</p>`,{cls:'fill'})}),{cls:'sub'})};
ACT.galBack=()=>{gal.keep=true;gal()};
ACT.galDel=v=>confirmBox(t('deleteQ'),async()=>{await GAL.del(+v);toast(t('deleted'));gal.keep=true;gal()});

/* ---------- opções ---------- */
let OSEC='game';
function opts(){RER=opts;
 const seg=(k,vals,lab)=>`<div class="seg">${vals.map((v,i)=>`<button class="${S[k]===v?'sel':''}" data-act="opt" data-v="${k}:${typeof v==='boolean'?(v?1:0):v}">${lab[i]}</button>`).join('')}</div>`;
 const L=LANGS.find(l=>l.c===(S.lang||'pt'))||LANGS[0];
 const secs=[['game','oGame','play'],['cam','camera','cam'],['ctrl','oControls','pad'],['audio','oAudio','sound'],['lang','language','globe']];
 const nav=pnl(null,`<div class="onav">${secs.map(([k,l,ic])=>`<button class="${OSEC===k?'sel':''}" data-act="osec" data-v="${k}">${ico(ic)}<span>${t(l)}</span></button>`).join('')}</div>`);
 let body='';
 if(OSEC==='game')body=pnl(t('oGame'),diffSpins()+`<p class="note">${t('d'+S.diff+'D')}</p><div class="orow"><span>${t('oCine')}</span>${seg('cine',['full','short','off'],[t('cineFull'),t('cineShort'),t('off')])}</div><p class="note">${t('cineD_'+(S.cine||'full'))}</p>`);
 else if(OSEC==='cam')body=pnl(t('camera'),`<div class="camg">${CAM_ORDER.map(c=>`<button class="cg ${S.cam===c?'sel':''}" data-act="opt" data-v="cam:${c}">${camIcon(c)}<b>${t('cam_'+c)}</b></button>`).join('')}</div><p class="note">${t('camd_'+S.cam)}</p>
  <div class="orow"><span>${t('autoReplay')}</span>${seg('autoReplay',[true,false],[t('on'),t('off')])}</div><div class="orow"><span>${t('minimap')}</span>${seg('mini',[true,false],[t('on'),t('off')])}</div>`);
 else if(OSEC==='ctrl')body=pnl(t('oControls'),`<div class="orow"><span>${t('btnSize')}</span>${seg('btn',[0,1,2],[t('small'),t('medium'),t('large')])}</div>
  <div class="kb">${['cShoot','cPass','cLob','cSprint','cTackle','cSwitch','cPress','cCall'].map(k=>`<b>${t(k+'K')}</b><span>${t(k)}</span>`).join('')}</div><p class="note">${t('keysLine')} ${t('sprintNote')}</p>`);
 else if(OSEC==='audio')body=pnl(t('oAudio'),`<div class="orow"><span>${t('sound')}</span>${seg('sound',[true,false],[t('on'),t('off')])}</div>`);
 else body=pnl(t('language'),`<button class="btn w" data-act="optLang">${FLAGS[L.f].replace('<svg','<svg class="ico" style="width:30px;height:21px"')}<span class="tx">${L.name}<small>${L.land}</small></span><span class="chev">›</span></button>`);
 scr(layout({title:t('opts'),back:'menu',stage:'g12',body:nav+body}),{cls:'sub'})}
ACT.opts=()=>{OSEC='game';opts()};
ACT.osec=v=>{OSEC=v;opts()};
ACT.opt=v=>{const[k,x]=v.split(':');S[k]=(k==='autoReplay'||k==='mini'||k==='sound')?x==='1':(k==='btn'?+x:x);if(k==='sound')sfx.set(S.sound);if(k==='cam')cam.init=false;persist();opts()};
ACT.optLang=()=>langScreen('opts');

/* ---------- confirmação ---------- */
function confirmBox(q,yes){const d=document.createElement('div');d.className='modal';d.innerHTML=pnl(null,`<p>${q}</p><div class="row"><button class="btn" data-m="0"><span class="tx">${t('cancel')}</span></button><button class="btn p" data-m="1"><span class="tx">${t('confirm')}</span></button></div>`);
 d.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b&&e.target!==d)return;sfx.click();d.remove();if(b&&b.dataset.m==='1')yes()});document.body.appendChild(d);d.querySelector('[data-m="1"]').focus()}
