// SoccerGame — parte 17: escolha do reserva com fotos (assistir do banco, pular até entrar, simular)
// e menu principal com paleta azul-marinho harmônica e artes dos jogadores bem posicionadas.

/* ================= 1. RESERVA: TRÊS CARTÕES COM FOTO ================= */
// fotos enviadas pelo usuário; posição de cada uma ajustada para mostrar os jogadores no cartão
const BN_PH={watch:{src:'assets/photos/bn-watch.jpg',pos:'62% 18%',ico:'eye'},skip:{src:'assets/photos/bn-skip.jpg',pos:'42% 0%',ico:'swap'},sim:{src:'assets/photos/bn-sim.jpg',pos:'70% 28%',ico:'sim'}};
function bnCards(){const it=[['watch','bnWatchFull','bnWatchFullSub'],['skip','bnSkip','bnSkipSub'],['sim','bnSimAll','bnSimAllSub']];
 return`<div class="bnx">${it.map(([k,l,s],i)=>{const P=BN_PH[k];return`<button class="bnq bn-${k}" data-act="bnPick" data-v="${k}" ${i===0?'autofocus':''}>
  <img src="${P.src}" alt="" style="object-position:${P.pos}" decoding="async"><span class="bnsh"></span>
  <span class="bnn">${i+1}</span>${i===0?`<span class="bntag">${t('bnRec')}</span>`:''}
  <span class="bnt"><b>${ico(TI[P.ico]?P.ico:'play')}${t(l)}</b><small>${t(s)}</small></span></button>`}).join('')}</div>`}
function bnDecorate(){const st=document.querySelector('#ui .stage');if(!st||!st.querySelector('[data-act="bnPick"]')||st.querySelector('.bnx'))return;
 const v=st.querySelector('.verdict'),n=st.querySelector('.note');
 st.innerHTML=pnl(null,`<div class="bnh"><div><b>${v?v.innerHTML:t('bnOnBench')}</b><small>${n?n.innerHTML:''}</small></div></div>${bnCards()}`,{cls:'grow bnp'})}
{const _hp=ACT.hplay;ACT.hplay=(...a)=>{const r=_hp(...a);try{bnDecorate()}catch(e){console.error(e)}return r}}
K('bnRec','Recomendado','Recommended','Recomendado','Recommandé','Consigliato','Empfohlen');

/* ================= 2. MENU PRINCIPAL: PALETA E ARTES ================= */
// tons de azul-marinho/aço com um único destaque dourado suave; artes trocadas para caber no formato de cada cartão
const MENU_LOOK={kick:{c:'#2a5bd7',c2:'#0a1a40',art:'mbappe',cls:'hero'},career:{c:'#24508f',c2:'#0b1f4d',art:'yamal-back',cls:'pos-r'},
 modes:{c:'#3d6ea6',c2:'#0e2748',art:'ronaldinho',cls:'pos-tall'},opts:{c:'#33496b',c2:'#111c31',art:'thuram',cls:'pos-r'},
 gal:{c:'#4b5f80',c2:'#151f33',art:'kane-bdo',cls:'pos-r'},editor:{c:'#2b5b8a',c2:'#0c1d37',art:'eze',cls:'pos-r'},
 pcGo:{c:'#2a5bd7',c2:'#0a1a40',art:'eze',cls:'pos-r'},mcGo:{c:'#3a4f72',c2:'#0f1a30',art:'manager',cls:'pos-tall'},
 mLiga:{c:'#2a5bd7',c2:'#0a1a40',cls:'pos-r'},mUcl:{c:'#1b2f8a',c2:'#050d36',cls:'pos-r'},mCopa:{c:'#3d7466',c2:'#0b2620',photo:'assets/photos/m-copa.jpg',ppos:'62% 22%'}};
function menuRestyle(){for(const b of document.querySelectorAll('#ui .ft')){const k=b.dataset.act,L=MENU_LOOK[k];if(!L)continue;
 b.style.setProperty('--c',L.c);b.style.setProperty('--c2',L.c2);b.classList.add('ftn');if(L.cls)L.cls.split(' ').forEach(c=>b.classList.add(c));
 if(L.photo){b.querySelector('img.fart')?.remove();if(!b.querySelector('img.ftph'))b.querySelector('.ftbg').insertAdjacentHTML('afterend',`<img class="ftph" src="${L.photo}" alt="" style="object-position:${L.ppos||'50% 30%'}" decoding="async">`);b.classList.add('hasph')}
 if(L.art){let im=b.querySelector('img.fart');const src=`assets/art/${L.art}.webp`;if(!im){b.querySelector('.edart')?.remove();b.insertAdjacentHTML('afterbegin',`<img class="fart" src="${src}" alt="" decoding="async">`);im=b.querySelector('img.fart')}else if(!im.src.endsWith(src))im.src=src;im.classList.remove('wide','full')}}
 const g=document.querySelector('#ui .fgrid:not(.sub)');if(g)g.classList.add('fgn')}
{const _m=menu;menu=function(...a){const r=_m(...a);try{menuRestyle()}catch(e){console.error(e)}return r}}
{const _f=fScreen;fScreen=function(...a){const r=_f(...a);try{menuRestyle()}catch(e){console.error(e)}return r}}
