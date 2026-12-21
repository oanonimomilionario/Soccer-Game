/* ================= NOVO VISUAL: menu com arte dos jogadores e navegação agrupada (estilo FIFA) ================= */
K('grpCentral','Central','Hub','Central','Accueil','Centrale','Zentrale');K('grpMe','Eu','Me','Yo','Moi','Io','Ich');
K('grpComp','Competições','Competitions','Competiciones','Compétitions','Competizioni','Wettbewerbe');K('grpTeam','Time','Squad','Equipo','Équipe','Squadra','Team');
K('grpMarket','Transferências','Transfers','Fichajes','Transferts','Mercato','Transfers');K('grpClub','Clube','Club','Club','Club','Club','Verein');K('grpOpts','Opções','Settings','Opciones','Options','Opzioni','Optionen');
K('mPlay','Jogar','Play','Jugar','Jouer','Gioca','Spielen');K('mContinue','Continuar','Continue','Continuar','Continuer','Continua','Weiter');

// ícone próprio para propostas (contrato assinado), diferente do e-mail
TI.offers='<path d="M14 6h26l12 12v40H14z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><path d="M38 6v14h14" fill="none" stroke="currentColor" stroke-width="5"/><path d="M21 28h22M21 36h22" stroke="currentColor" stroke-width="4"/><path d="M20 49c4-6 7 3 10-2s5 2 9-1l6-3" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>';
TI.comp='<path d="M20 6h24v16c0 9-5 15-12 15s-12-6-12-15z"/><path d="M20 10H9c0 9 5 13 11 13M44 10h11c0 9-5 13-11 13" fill="none" stroke="currentColor" stroke-width="4"/><path d="M28 37h8v9h-8zM19 47h26v9H19z"/>';
TI.club='<path d="M32 4l24 8v18c0 15-10 25-24 30C18 55 8 45 8 30V12z"/><path d="M32 16l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="#0c1420"/>';

/* ---------- menu inicial ---------- */
const ART={kick:'mbappe-arms',modes:'raphinha',career:'yamal-back',opts:'thuram',gal:'kane-bdo',liga:'raphinha-away',ucl:'ronaldinho',copa:'chelsea',player:'eze',manager:'yamal-suit',cont:'mbappe'};
function artImg(k,cls=''){return`<img class="fart ${cls}" src="assets/art/${ART[k]}.webp" alt="" loading="eager" decoding="async">`}
function ftile(o){return`<button class="ft ${o.cls||''}" data-act="${o.act}" ${o.v!=null?`data-v="${o.v}"`:''} style="--c:${o.c};--c2:${o.c2||'#0b1220'}"><span class="ftbg"></span>${o.art||''}<span class="ftx">${o.kick?`<em>${o.kick}</em>`:''}<b>${o.b}</b>${o.s?`<small>${o.s}</small>`:''}</span>${o.badge?`<span class="ftbadge">${o.badge}</span>`:''}</button>`}
menu=function(){const L=LANGS.find(l=>l.c===(S.lang||'pt'))||LANGS[0],c=contItems().slice(0,3);
 scr(`<div class="scr fifa"><div class="ftop">${LOGO}<div class="tr"><button class="chip" data-act="lang">${FLAGS[L.f]}<span>${L.name}</span></button><button class="chip" data-act="sound" aria-label="${t('sound')}">${S.sound?'🔊':'🔇'}</button></div></div>
 <div class="fgrid">
  ${ftile({act:'kick',cls:'big',c:'#f5c518',c2:'#7a4b00',art:artImg('kick','wide'),kick:t('mPlay'),b:t('kick'),s:t('kickSub')})}
  ${ftile({act:'career',c:'#2ec4b6',c2:'#06343a',art:artImg('career'),b:t('career'),s:t('careerSub')})}
  ${ftile({act:'modes',c:'#8b5cf6',c2:'#1e1147',art:artImg('modes'),b:t('modes'),s:t('modesSub')})}
  ${ftile({act:'opts',c:'#3b82f6',c2:'#0b1f4a',art:artImg('opts'),b:t('opts'),s:t('optsSub'),cls:'sm'})}
  ${ftile({act:'gal',c:'#f97316',c2:'#45190a',art:artImg('gal'),b:t('gal'),s:t('galSub'),cls:'sm'})}
 </div>
 ${c.length?`<div class="fcont"><span class="fcl">${t('mContinue')}</span>${c.map(x=>`<button class="fci" data-act="${x.act}">${chip(x.crest)}<span><b>${x.l}</b><small>${x.s}</small></span><i>›</i></button>`).join('')}</div>`:''}
 <p class="mfoot">${isTouch?t('tipLandscape'):t('tipKeys')} · ${t('credit')}</p></div>`,{cls:'hm fifa-bg'})};

/* ---------- submenus: modos e carreira ---------- */
function fScreen(title,back,tiles){scr(layout({title,back,body:`<div class="fgrid sub n${tiles.length}">${tiles.map(ftile).join('')}</div>`}),{cls:'sub fifa-bg'})}
ACT.modes=()=>fScreen(t('modes'),'menu',[
 {act:'mLiga',c:'#8b5cf6',c2:'#1e1147',art:artImg('liga'),b:t('leagues'),s:t('leaguesSub'),badge:camp&&camp.mode==='liga'&&!camp.done?t('inProgress'):''},
 {act:'mUcl',c:'#2563eb',c2:'#071a4a',art:artImg('ucl'),b:'Champions League',s:t('uclSub'),badge:camp&&camp.mode==='ucl'&&!camp.done?t('inProgress'):''},
 {act:'mCopa',c:'#f5c518',c2:'#5a3d00',art:artImg('copa'),b:t('wcName'),s:t('wcSub'),badge:camp&&camp.mode==='wc'&&!camp.done?t('inProgress'):''}]);
ACT.career=()=>fScreen(t('career'),'menu',[
 {act:'pcGo',c:'#14b8a6',c2:'#06343a',art:artImg('player'),b:t('cPlayer'),s:t('cPlayerSub'),badge:pc?esc(pc.name):''},
 {act:'mcGo',c:'#f43f5e',c2:'#4a0a18',art:artImg('manager'),b:t('cManager'),s:t('cManagerSub'),badge:mc?esc(mc.name):''}]);

/* ---------- central: abas agrupadas em seções (menos botões, as mesmas funções) ---------- */
const HGRP=[
 {k:'central',ic:'home',tabs:['home','mail']},
 {k:'me',ic:'me',tabs:['me','nat','hist']},
 {k:'team',ic:'squad',tabs:['squad','tactic']},
 {k:'comp',ic:'comp',tabs:['cal','table','rank','cup','uefa','wcx']},
 {k:'market',ic:'swap',tabs:['market','offers']},
 {k:'club',ic:'club',tabs:['board']},
 {k:'opts',ic:'opts',tabs:['opts']}];
const HG_LBL={central:'grpCentral',me:'grpMe',team:'grpTeam',comp:'grpComp',market:'grpMarket',club:'grpClub',opts:'grpOpts'};
const HG_LAST={};
function hubGroups(k){const all=TABS[k]||[],used=new Set(),out=[];
 for(const g of HGRP){const tabs=g.tabs.filter(x=>all.includes(x));tabs.forEach(x=>used.add(x));if(tabs.length)out.push({...g,tabs})}
 // abas que não estão em nenhuma seção ficam na central
 const rest=all.filter(x=>!used.has(x));if(rest.length){const c=out.find(g=>g.k==='central');if(c)c.tabs.push(...rest);else out.unshift({k:'central',ic:'home',tabs:rest})}
 // histórico do técnico fica em "Clube"
 if(k!=='pc'){const me=out.find(g=>g.k==='me'),cl=out.find(g=>g.k==='club');if(me&&cl){cl.tabs.push(...me.tabs);out.splice(out.indexOf(me),1)}}
 return out}
function tabDot(x){return(x==='offers'&&pc&&pc.offers&&pc.offers.length)||(x==='nat'&&pc&&pc.nat&&pc.nat.called>=0)||(x==='mail'&&pc&&pc.mail&&pc.mail.some(m=>!m.read))}
{const _rh=renderHub;renderHub=function(...a){const r=_rh(...a);try{fixHubNav()}catch(e){console.error(e)}return r}}
function fixHubNav(){const nav=document.querySelector('.scr.hub .htabs');if(!nav)return;const k=HB.k||'liga',gs=hubGroups(k),cur=HB.tab;
 const g=gs.find(x=>x.tabs.includes(cur))||gs[0];HG_LAST[k+':'+g.k]=cur;
 nav.className='htabs fnav';nav.innerHTML=gs.map(x=>`<button class="${x===g?'sel':''}" data-act="hgrp" data-v="${x.k}">${ico(x.ic)}<span>${t(HG_LBL[x.k])}</span>${x.tabs.some(tabDot)?'<i class="dot"></i>':''}</button>`).join('');
 document.querySelector('.scr.hub .fsub')&&document.querySelector('.scr.hub .fsub').remove();
 if(g.tabs.length>1)nav.insertAdjacentHTML('afterend',`<div class="fsub">${g.tabs.map(x=>`<button class="${x===cur?'sel':''}" data-act="htab" data-v="${x}">${t('tab_'+x)}${tabDot(x)?'<i class="dot"></i>':''}</button>`).join('')}</div>`);
 document.querySelector('.scr.hub').classList.toggle('hasfsub',g.tabs.length>1)}
ACT.hgrp=v=>{const k=HB.k||'liga',g=hubGroups(k).find(x=>x.k===v);if(!g)return;const last=HG_LAST[k+':'+v];ACT.htab(last&&g.tabs.includes(last)?last:g.tabs[0])};
