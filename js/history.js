// SoccerGame — história dos times e sala de troféus (títulos reais até 2025/26 + os ganhos na carreira)
// Troféus são ilustrações originais do jogo (nenhuma foto nem réplica de troféu real).

/* ---------- troféus em SVG ---------- */
if(!TI.trophy)TI.trophy='<path d="M18 8h28v10c0 10-6 18-14 18S18 28 18 18z"/><path d="M18 12H8c0 9 5 14 11 14M46 12h10c0 9-5 14-11 14" fill="none" stroke="currentColor" stroke-width="4"/><rect x="28" y="36" width="8" height="10"/><rect x="20" y="46" width="24" height="8" rx="2"/>';
const TRF_M={gold:['#fff8d2','#ffd84a','#d79a1c','#7d5006'],silv:['#ffffff','#e4eaf1','#9aa6b6','#505a6a']};
function trfDefs(m){const c=TRF_M[m];return`<defs><linearGradient id="m" x1="0" x2="1"><stop offset="0" stop-color="${c[3]}"/><stop offset=".22" stop-color="${c[1]}"/><stop offset=".45" stop-color="${c[0]}"/><stop offset=".72" stop-color="${c[2]}"/><stop offset="1" stop-color="${c[3]}"/></linearGradient><linearGradient id="v" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient><linearGradient id="b" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#323a4e"/><stop offset="1" stop-color="#0b0e16"/></linearGradient><radialGradient id="g" cx=".38" cy=".34" r=".75"><stop offset="0" stop-color="${c[0]}"/><stop offset=".45" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[3]}"/></radialGradient></defs>`}
const trfBase=(a,a2)=>`<rect x="20" y="120" width="60" height="17" rx="3" fill="url(#b)"/><rect x="20" y="124" width="60" height="4" fill="${a}"/>${a2?`<rect x="20" y="130" width="60" height="2.5" fill="${a2}"/>`:''}`;
const trfShine=d=>`<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>`;
const TRF_DRAW={
 // liga: taça dourada com tampa e estrela
 lg:a=>trfDefs('gold')+trfBase(a)+`<rect x="30" y="112" width="40" height="8" rx="2" fill="url(#m)"/><path d="M44 112l1.5-24h9l1.5 24z" fill="url(#m)"/><ellipse cx="50" cy="88" rx="11" ry="4" fill="url(#v)"/>
  <path d="M25 44C11 42 10 66 29 69M75 44C89 42 90 66 71 69" fill="none" stroke="url(#m)" stroke-width="5" stroke-linecap="round"/>
  <path d="M24 38c0 30 10 46 26 48 16-2 26-18 26-48z" fill="url(#m)"/><path d="M26 54q24 7 48 0" fill="none" stroke="${a}" stroke-width="4"/>
  <ellipse cx="50" cy="38" rx="27" ry="5" fill="url(#v)"/><path d="M28 36c4-12 13-17 22-17s18 5 22 17z" fill="url(#m)"/>
  <path d="M50 1l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L50 15.8l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" fill="url(#v)" stroke="#7d5006" stroke-width=".6"/>`+trfShine('M32 44c0 17 5 28 12 34'),
 // copa nacional: prata, alças redondas e fitas na cor da liga
 cup:a=>trfDefs('silv')+trfBase(a)+`<rect x="32" y="112" width="36" height="8" rx="2" fill="url(#m)"/><path d="M38 112c4-6 6-14 6-24h12c0 10 2 18 6 24z" fill="url(#m)"/><ellipse cx="50" cy="88" rx="9" ry="3.5" fill="url(#v)"/>
  <path d="M15 60l-5 32 6-4 4 6 3-33zM20 61l7 30 3-6 6 2-11-27z" fill="${a}"/><path d="M85 60l5 32-6-4-4 6-3-33zM80 61l-7 30-3-6-6 2 11-27z" fill="#fff" opacity=".92"/>
  <path d="M30 36C6 30 7 72 36 70M70 36C94 30 93 72 64 70" fill="none" stroke="url(#m)" stroke-width="6" stroke-linecap="round"/>
  <path d="M28 30c0 34 8 52 22 56 14-4 22-22 22-56z" fill="url(#m)"/><path d="M30 48q20 6 40 0" fill="none" stroke="${a}" stroke-width="3"/>
  <ellipse cx="50" cy="30" rx="23" ry="5" fill="url(#v)"/><path d="M32 28c3-8 10-12 18-12s15 4 18 12z" fill="url(#m)"/><circle cx="50" cy="13" r="4.5" fill="url(#v)"/>`+trfShine('M34 36c0 20 4 34 10 42'),
 // campeões: prata alta em tulipa, alças retas e faixa de pedras azuis
 cl:a=>trfDefs('silv')+trfBase(a,'#fff')+`<rect x="34" y="112" width="32" height="8" rx="2" fill="url(#m)"/><path d="M42 112l2-22h12l2 22z" fill="url(#m)"/>
  <path d="M33 30H17v34h19M67 30h16v34H64" fill="none" stroke="url(#m)" stroke-width="5" stroke-linejoin="round"/>
  <path d="M30 18c-1 22 0 48 10 64 3 5 6 8 10 8s7-3 10-8c10-16 11-42 10-64z" fill="url(#m)"/>
  ${[35,42.5,50,57.5,65].map(x=>`<circle cx="${x}" cy="52" r="3" fill="${a}" stroke="#fff" stroke-opacity=".7"/>`).join('')}
  <ellipse cx="50" cy="18" rx="20" ry="4.5" fill="url(#v)"/><ellipse cx="50" cy="18" rx="15" ry="2.6" fill="#505a6a" opacity=".55"/>`+trfShine('M35 26c0 22 2 40 9 52'),
 // liga europa: coluna em espiral com prato no alto
 el:a=>trfDefs('silv')+trfBase(a)+`<rect x="34" y="112" width="32" height="8" rx="2" fill="url(#m)"/><path d="M42 112l3-68h10l3 68z" fill="url(#m)"/>
  ${[0,1,2,3,4,5].map(k=>`<path d="M${43.2+k*.3} ${104-k*11}l${13.6-k*.6} -7" stroke="${a}" stroke-width="2.6"/>`).join('')}
  <path d="M46 46L33 36M54 46L67 36M50 46V36" stroke="url(#m)" stroke-width="3"/>
  <path d="M20 30c4 12 15 17 30 17s26-5 30-17z" fill="url(#m)"/><ellipse cx="50" cy="30" rx="30" ry="5.5" fill="url(#v)"/><ellipse cx="50" cy="30" rx="23" ry="3.2" fill="#505a6a" opacity=".5"/>`+trfShine('M47 108l2-58'),
 // conference: haste fina com anel e esfera
 ecl:a=>trfDefs('silv')+trfBase(a)+`<rect x="36" y="112" width="28" height="8" rx="2" fill="url(#m)"/><path d="M41 112c0-28 4-52 9-70 5 18 9 42 9 70z" fill="url(#m)"/>
  <circle cx="50" cy="28" r="19" fill="none" stroke="url(#m)" stroke-width="5.5"/><circle cx="50" cy="28" r="12.5" fill="none" stroke="${a}" stroke-width="2.4"/>
  <circle cx="50" cy="28" r="6" fill="url(#g)"/><path d="M50 47v-13" stroke="url(#m)" stroke-width="3"/>`+trfShine('M46 106c0-22 2-40 4-52'),
 // copa do mundo: globo dourado sobre três colunas, faixas verdes
 wc:a=>trfDefs('gold')+trfBase(a,a)+`<path d="M28 120l7-10h30l7 10z" fill="url(#m)"/>
  <path d="M38 110C29 92 35 76 42 64M50 110V66M62 110C71 92 65 76 58 64" fill="none" stroke="url(#m)" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="50" cy="94" rx="13" ry="3.2" fill="none" stroke="${a}" stroke-width="3.2"/>
  <circle cx="50" cy="40" r="25" fill="url(#g)"/><g fill="none" stroke="#7d5006" stroke-opacity=".55" stroke-width="1.6"><ellipse cx="50" cy="40" rx="11" ry="25"/><path d="M25 40h50M28.5 28h43M28.5 52h43M50 15v50"/></g>`+trfShine('M33 30c3-7 9-11 15-12')};
const TRF_URL={};
function trophyURL(k,a){const id=k+a;if(!TRF_URL[id]){const s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 140">${(TRF_DRAW[k]||TRF_DRAW.cup)(a)}</svg>`;TRF_URL[id]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)}return TRF_URL[id]}

/* ---------- dados ---------- */
const H_TOP={ch:'pl',ll2:'ll',de2:'de',l2:'l1',it2:'it',nl2:'nl'};
const H_COL={cl:'#2457e6',el:'#ff6a00',ecl:'#00b86b',wc:'#0f9a5a'};
function hNat(i){const g=TEAMS[i].g;return!g||g==='sel'}
function hTop(i){const g=TEAMS[i].g;return H_TOP[g]||g}
// extra = títulos ganhos nesta carreira {lg:1,cup:0,...}
function hTrofList(i,extra){const T=TEAMS[i],R=(typeof TROF!=='undefined'&&TROF[T.s])||{},X=extra||{},out=[];
 const add=(k,lbl,col)=>{const n=(R[k]||0)+(X[k]||0);if(n)out.push({k,n,lbl,col,x:X[k]||0})};
 if(hNat(i)){add('wc',t('hWC'),H_COL.wc);return out}
 const lk=hTop(i),acc=(typeof LG_TH!=='undefined'&&LG_TH[lk])||'#c9a227';
 if(CUP_INFO[lk]){add('lg',t('hLg_'+lk),acc);add('cup',CUP_INFO[lk][0],acc)}
 add('cl',t('hCL'),H_COL.cl);add('el',t('hEL'),H_COL.el);add('ecl',t('hECL'),H_COL.ecl);return out}
function hTrofHTML(list){if(!list.length)return`<p class="trf0">${t('hNoTitles')}</p>`;
 return`<div class="trfs">${list.map(x=>`<div class="trf"><div class="trfi"><img src="${trophyURL(x.k,x.col)}" alt=""><b>${x.n}</b>${x.x?`<em>+${x.x}</em>`:''}</div><small>${esc(x.lbl)}</small></div>`).join('')}</div>`+(list.some(x=>x.x)?`<p class="trfl"><em>+N</em> ${t('hInCar')}</p>`:'')}
function hLeagueTag(i){if(hNat(i))return`<span class="tilg"><img src="logos/wc26.png" alt="">${esc(t('nations'))}</span>`;
 const g=TEAMS[i].g,I=typeof pkInfo==='function'?pkInfo(g):LEAGUES[g];return I?`<span class="tilg"><img src="logos/${I.logo}.png" alt="">${esc(I.n)}</span>`:''}
function teamInfoHTML(i,o={}){const T=TEAMS[i],H=(typeof HIST!=='undefined'&&HIST[T.s])||[],nat=hNat(i),list=hTrofList(i,o.extra),tot=list.reduce((a,x)=>a+x.n,0);
 const facts=[[t('hFounded'),H[0]],nat?[t('hCountry'),H[5]]:[t('hCity'),H[1]],nat?null:[t('hStadium'),H[2]]].filter(f=>f&&f[1]);
 return`<div class="tinfo ${o.cls||''}" style="--c1:${T.c1||'#334'};--c2:${T.c2||'#556'}">
  <div class="tihd"><div class="ticr">${chip(T)}</div><div class="titx">${hLeagueTag(i)}<b>${esc(tn(i))}</b>${H[3]?`<i>“${esc(H[3])}”</i>`:''}<span class="tist"><span class="stars">${stars(T.r)}</span><em>${T.r}</em></span></div>
   <div class="titot"><b>${tot}</b><small>${t('hTitles')}</small></div></div>
  ${facts.length?`<div class="tifc">${facts.map(([a,b])=>`<span><u>${esc(a)}</u><b>${esc(b)}</b></span>`).join('')}</div>`:''}
  ${H[4]?`<p class="tihs">${esc(H[4])}</p>`:''}
  <div class="tiro"><h4>${ico('trophy')}${t('hCabinet')}</h4>${hTrofHTML(list)}</div>
  ${o.foot||''}</div>`}

/* ---------- seletor de times: tocar mostra a ficha ao lado, tocar de novo (ou Escolher) confirma ---------- */
function pkInfoFill(){const o=PICK,box=document.getElementById('pkinfo');if(!o||!box)return;const i=o.cur;if(i==null||!TEAMS[i]){box.innerHTML='';return}
 const dis=i===o.dis,noint=!!document.querySelector(`.pkr.noint[data-v="${i}"]`);
 box.innerHTML=teamInfoHTML(i,{foot:`<div class="tift">${btn(t('hPick',esc(tn(i))),'pickSet',{cls:'p big'+(noint?' dim':''),v:i,dis,chev:true})}</div>`});
 const im=box.querySelector('.ticr');if(im){im.classList.remove('pop');void im.offsetWidth;im.classList.add('pop')}}
{const _ps=pickerScreen;pickerScreen=function(){_ps();try{pkInfoWrap()}catch(e){console.error(e)}}}
function pkInfoWrap(){const o=PICK;if(!o||o.step!=='teams')return;const list=document.querySelector('#ui .pklist');if(!list)return;
 const pnlEl=list.closest('.pnl');if(!pnlEl||pnlEl.parentElement.classList.contains('pkx'))return;
 const wrap=document.createElement('div');wrap.className='pkx';pnlEl.parentElement.insertBefore(wrap,pnlEl);wrap.appendChild(pnlEl);
 const side=document.createElement('section');side.className='pnl pkside';side.id='pkinfo';wrap.appendChild(side);
 const rows=[...list.querySelectorAll('.pkr')];for(const r of rows){r.dataset.act='pkTap'}
 const ids=rows.map(r=>+r.dataset.v);if(o.cur==null||!ids.includes(o.cur))o.cur=ids.includes(o.sel)?o.sel:(rows.find(r=>!r.disabled&&!r.classList.contains('noint'))||rows[0]||{dataset:{}}).dataset.v;
 o.cur=o.cur!=null?+o.cur:null;pkMark();pkInfoFill();const c=list.querySelector('.pkr.cur');if(c)c.scrollIntoView({block:'center'})}
function pkMark(){const o=PICK;for(const r of document.querySelectorAll('#ui .pklist .pkr'))r.classList.toggle('cur',+r.dataset.v===o.cur)}
ACT.pkTap=v=>{const o=PICK;if(!o)return;v=+v;if(o.cur===v){ACT.pickSet(v);return}o.cur=v;pkMark();pkInfoFill()};
// trocar de liga zera o time em foco
{const _m=pkMove;pkMove=function(d){if(PICK)PICK.cur=null;return _m(d)}}
{const _o=ACT.pkOpen;ACT.pkOpen=()=>{if(PICK)PICK.cur=null;_o()}}

/* ---------- central da carreira: aba "História do clube" no grupo Clube ---------- */
function hCareerExtra(C){const o=C.k==='pc'?pc:C.k==='mc'?mc:camp,x={};if(!o||!o.tt)return x;
 for(const e of o.tt)if(e.c===C.club&&['lg','cup','cl','el','ecl'].includes(e.k)){const k=e.k;x[k]=(x[k]||0)+1}return x}
TICO.clubh='trophy';
for(const k of['pc','mc','liga']){const a=TABS[k];if(a&&!a.includes('clubh'))a.push('clubh')}
{const g=HGRP.find(g=>g.k==='club');if(g&&!g.tabs.includes('clubh'))g.tabs.push('clubh')}
TABF.clubh=C=>{const i=C.club!=null?C.club:C.L&&C.L.team;if(i==null||!TEAMS[i])return{b:pnl(null,`<p class="note">–</p>`)};
 return{b:pnl(null,teamInfoHTML(i,{extra:hCareerExtra(C),cls:'big'}),{cls:'fill'})}};

/* ---------- textos ---------- */
[['tab_clubh','História do clube','Club history','Historia del club','Histoire du club','Storia del club','Vereinsgeschichte'],
 ['hCabinet','Sala de troféus','Trophy cabinet','Sala de trofeos','Salle des trophées','Sala dei trofei','Trophäenschrank'],
 ['hTitles','títulos','titles','títulos','titres','titoli','Titel'],
 ['hNoTitles','Ainda sem títulos nas competições do jogo','No titles yet in the game\'s competitions','Aún sin títulos en las competiciones del juego','Pas encore de titre dans les compétitions du jeu','Ancora nessun titolo nelle competizioni del gioco','Noch keine Titel in den Wettbewerben des Spiels'],
 ['hFounded','Fundação','Founded','Fundación','Fondation','Fondazione','Gegründet'],
 ['hCity','Cidade','City','Ciudad','Ville','Città','Stadt'],['hStadium','Estádio','Stadium','Estadio','Stade','Stadio','Stadion'],['hCountry','País','Country','País','Pays','Paese','Land'],
 ['hPick','Escolher {0}','Choose {0}','Elegir {0}','Choisir {0}','Scegli {0}','{0} wählen'],
 ['hInCar','conquistados na sua carreira','won in your career','ganados en tu carrera','gagnés dans votre carrière','vinti nella tua carriera','in deiner Karriere gewonnen'],
 ['hWC','Copa do Mundo','World Cup','Copa del Mundo','Coupe du monde','Mondiali','Weltmeisterschaft'],
 ['hCL','Liga dos Campeões','Champions League','Liga de Campeones','Ligue des champions','Champions League','Champions League'],
 ['hEL','Liga Europa / Copa da UEFA','Europa League / UEFA Cup','Liga Europa / Copa de la UEFA','Ligue Europa / Coupe UEFA','Europa League / Coppa UEFA','Europa League / UEFA-Pokal'],
 ['hECL','Conference League','Conference League','Conference League','Ligue Europa Conférence','Conference League','Conference League'],
 ['hLg_pl','Campeonato Inglês','English champions','Liga inglesa','Champion d\'Angleterre','Campionato inglese','Englischer Meister'],
 ['hLg_ll','Campeonato Espanhol','Spanish champions','Liga española','Champion d\'Espagne','Campionato spagnolo','Spanischer Meister'],
 ['hLg_de','Campeonato Alemão','German champions','Liga alemana','Champion d\'Allemagne','Campionato tedesco','Deutscher Meister'],
 ['hLg_it','Campeonato Italiano','Italian champions','Liga italiana','Champion d\'Italie','Scudetto','Italienischer Meister'],
 ['hLg_l1','Campeonato Francês','French champions','Liga francesa','Champion de France','Campionato francese','Französischer Meister'],
 ['hLg_nl','Campeonato Holandês','Dutch champions','Liga neerlandesa','Champion des Pays-Bas','Campionato olandese','Niederländischer Meister']].forEach(a=>K(...a));
