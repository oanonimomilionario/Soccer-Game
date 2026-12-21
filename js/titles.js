// SoccerGame — títulos e carreira detalhada: por clube, pela seleção e individuais, sempre com a temporada.
// Registra no fim de cada temporada (antes de zerar as estatísticas) e mostra numa tela própria.
function ttOwner(){const C=(()=>{try{return hctx()}catch(e){return null}})();if(!C||!C.L||C.L.mode!=='liga')return null;return C.k==='pc'?pc:C.k==='mc'?mc:camp}
function ttAdd(o,x){o.tt=o.tt||[];if(!o.tt.some(y=>y.k===x.k&&y.s===x.s&&y.n===x.n))o.tt.push(x)}
function ttRecord(L){const w=L.w,club=L.team,o=ttOwner();if(!o)return;const isPc=o===pc,me=isPc?w.pl.me:null,myClub=isPc?me.c:club;
 const lgN=LEAGUES[L.lg||'pl'],tb=table(L);
 if(tb[0]&&tb[0].i===myClub)ttAdd(o,{k:'lg',n:lgN.n,logo:lgN.logo,s:L.season,c:myClub});
 const cup=L['cup_'+(L.lg||'pl')];if(cup&&cup.ch===myClub)ttAdd(o,{k:'cup',n:cup.cfg.name,logo:cup.cfg.logo,s:L.season,c:myClub});
 for(const k of['cl','el','ecl']){const X=k==='cl'?L.cl:L[k];if(X&&X.ch===myClub)ttAdd(o,{k,n:compName(k,L),logo:compLogo(k,L),s:L.season,c:myClub})}
 if(!isPc)return;
 // estatísticas da temporada por competição
 const S=k=>{const s=me[k];return s?{ap:s[0],g:s[1],a:s[2],rt:s[0]?s[5]/s[0]:0}:null};
 pc.cs2=pc.cs2||[];pc.cs2=pc.cs2.filter(x=>x.s!==L.season);pc.cs2.push({s:L.season,c:myClub,lg:S('s'),cl:S('cs'),el:S('es'),ecl:S('us'),cup:S('ks'),o:Math.floor(me.o)});
 // prêmios individuais: artilheiro, líder de assistências e melhor jogador de cada competição
 const comps=[['lg',lgN.n,lgN.logo,kind=>topOf(L,kind,1,L.lg)[0]]];
 const cupK='cup_'+(L.lg||'pl');for(const k of['cl','el','ecl',cupK]){const X=k==='cl'?L.cl:L[k];if(!X)continue;comps.push([k,compName(k,L),compLogo(k,L),kind=>withComp(L,k,()=>clTop(w,X.teams,kind,1))[0]])}
 for(const[ck,cn,lo,f]of comps)for(const kind of['g','a','rt']){const r=f(kind);if(r&&r.id==='me')ttAdd(pc,{k:'aw',aw:kind,ck:ck.startsWith('cup_')?'cup':ck,n:cn,logo:lo,s:L.season,c:myClub,v:kind==='rt'?(+r.v).toFixed(2):r.v})}}
{const _cf=clFinish;clFinish=function(L){const done=L&&L.cl&&L.cl.fin;_cf(L);if(done||!L||L.mode!=='liga')return;try{ttRecord(L)}catch(e){console.error(e)}}}
// Copa do Mundo e Bola de Ouro (seleção e individuais)
{const _c=pcWcClose;pcWcClose=function(){const C=pc&&pc.wc;if(C&&C.done){const me=natIdx(pbase(pc.lg.w,'me').nat);pc.wcs=pc.wcs||[];if(!pc.wcs.some(x=>x.y===C.year))pc.wcs.push({y:C.year,pro:!!C.pro,st:wcStageOf(C,me),g:C.sc.me||0,a:C.as.me||0});
  if(C.ch===me&&C.pro)ttAdd(pc,{k:'wc',n:t('wcName'),logo:'wc26',s:C.year,nat:true});const tp=wcTop(C,pc.lg.w,1)[0];if(tp&&tp.id==='me')ttAdd(pc,{k:'aw',aw:'g',ck:'wc',n:t('wcName'),logo:'wc26',s:C.year,v:tp.g,nat:true});const ta=wcTop(C,pc.lg.w,48).sort((x,y)=>y.a-x.a||y.g-x.g)[0];if(ta&&ta.id==='me'&&ta.a>0)ttAdd(pc,{k:'aw',aw:'a',ck:'wc',n:t('wcName'),logo:'wc26',s:C.year,v:ta.a,nat:true})}return _c()}}
{const _br=bdoRun;bdoRun=function(L){const r=_br(L);try{if(typeof pc!=='undefined'&&pc&&pc.lg===L){const k=r.top.findIndex(x=>x.id==='me');if(k===0)ttAdd(pc,{k:'bdo',n:t('bdoT'),logo:null,s:r.y});if(k>=0){pc.bdoP=pc.bdoP||[];pc.bdoP.push({y:r.y,p:k+1,v:r.top[k].v})}}}catch(e){}return r}}

/* ---------- tela de títulos e carreira ---------- */
let TTV='club';
function ttIcon(x){return x.logo?`<img src="logos/${x.logo}.png" alt="">`:x.k==='bdo'?`<span class="ttball"></span>`:`<span class="ttcup">${cupSVG()}</span>`}
function ttGroups(list){const G={};for(const x of list){const key=x.k+'|'+x.n;(G[key]=G[key]||{x,ss:[]}).ss.push(x)}return Object.values(G)}
function ttScreen(){const w=pc.lg.w,o=pc,all=o.tt||[],v=TTV;RER=ttScreen;
 const seg=`<div class="seg">${['club','nat','ind'].map(x=>`<button class="${v===x?'sel':''}" data-act="ttTab" data-v="${x}">${t('tt_'+x)}</button>`).join('')}</div>`;
 const fmtS=x=>x.nat||x.k==='bdo'||x.k==='wcboot'?String(x.s):seasonLbl(x.s);
 const trophies=list=>list.length?`<div class="ttg">${ttGroups(list).map(g=>`<div class="ttc">${ttIcon(g.x)}<div><b>${esc(g.x.n)}${g.ss.length>1?` <em>×${g.ss.length}</em>`:''}</b><small>${g.ss.map(s=>fmtS(s)+(s.c!=null?' · '+TEAMS[s.c].s:'')+(s.v!=null?' · '+s.v:'')).join(' — ')}</small></div></div>`).join('')}</div>`:`<p class="note">${t('ttNone')}</p>`;
 let left='',right='';
 if(v==='club'){const list=all.filter(x=>['lg','cup','cl','el','ecl'].includes(x.k));left=pnl(t('tt_clubT',list.length),trophies(list),{cls:'grow'});
  const rows=(pc.cs2||[]).map(r=>{const tot=['lg','cl','el','ecl','cup'].map(k=>r[k]).filter(Boolean),ap=tot.reduce((a,b)=>a+b.ap,0),g=tot.reduce((a,b)=>a+b.g,0),a=tot.reduce((a,b)=>a+b.a,0),rs=tot.reduce((x,b)=>x+b.rt*b.ap,0),n=all.filter(x=>x.s===r.s&&x.c===r.c&&['lg','cup','cl','el','ecl'].includes(x.k)).length;
   return lrow([seasonLbl(r.s),`${chip(TEAMS[r.c])}${TEAMS[r.c].s}`,ap,g,a,ap?(rs/ap).toFixed(2):'–',n?`<b class="ttn">${n}🏆</b>`:'–'])});
  const cur=w.pl.me,s0=seasonTot(cur),liveRow=lrow([seasonLbl(pc.lg.season)+'*',`${chip(TEAMS[cur.c])}${TEAMS[cur.c].s}`,s0[0],s0[1],s0[2],s0[0]?(s0[5]/s0[0]).toFixed(2):'–','–']);
  const byClub={};for(const r of pc.cs2||[]){const tot=['lg','cl','el','ecl','cup'].map(k=>r[k]).filter(Boolean);const B=byClub[r.c]=byClub[r.c]||{ap:0,g:0,a:0};for(const x of tot){B.ap+=x.ap;B.g+=x.g;B.a+=x.a}}
  const clubs=Object.entries(byClub).map(([c,B])=>`<span class="ttcl">${chip(TEAMS[c])}<b>${B.ap}</b> ${t('thP')} · <b>${B.g}</b> ${t('rkv_g')} · <b>${B.a}</b> ${t('rkv_a')}</span>`).join('');
  right=pnl(t('tt_seasons'),`${clubs?`<div class="ttcls">${clubs}</div>`:''}<div class="lhh tthd" style="display:grid;grid-template-columns:46px minmax(0,1fr) 30px 30px 30px 40px 36px">${['',t('club'),'J','G','A',t('sRating'),'🏆'].map(x=>`<span>${x}</span>`).join('')}</div><div class="ttrows" style="--gc:46px minmax(0,1fr) 30px 30px 30px 40px 36px">${rows.join('')}${liveRow}</div>`,{cls:'grow'})}
 else if(v==='nat'){const N=pc.nat||{caps:0,g:0,a:0},code=pbase(w,'me').nat,ni=natIdx(code),list=all.filter(x=>x.nat);
  left=pnl(t('tt_natT',list.length),`${ni>=0?`<div class="ttnat">${chip(TEAMS[ni])}<b>${tn(ni)}</b></div>`:''}<div class="ttst">${[[t('ttCaps'),N.caps||0],[t('rkv_g'),N.g||0],[t('rkv_a'),N.a||0],[t('sRating'),N.caps?((N.rs||0)/N.caps).toFixed(2):'–']].map(([l,x])=>`<div><b>${x}</b><small>${l}</small></div>`).join('')}</div>`+trophies(list),{cls:'grow'});
  const wc=(pc.wcs||[]).map(x=>lrow([x.y,x.pro?t('ttWcIn'):t('ttWcOut'),x.st?(typeof WCL==='function'?WCL(x.st):x.st):'–',x.g,x.a]));
  right=pnl(t('tt_wcs'),wc.length?wc.join(''):`<p class="note">${t('ttNoWc')}</p>`,{cls:'grow'})}
 else{const aw=all.filter(x=>x.k==='aw'),bdo=all.filter(x=>x.k==='bdo');
  const sec=(kind,ttl,ico)=>{const L_=aw.filter(x=>x.aw===kind);const g=ttGroups(L_).sort((p,q)=>q.ss.length-p.ss.length);
   return`<div class="tws"><h4 class="tth">${ico} ${ttl} <em>${L_.length}</em></h4>${g.length?g.map(G=>`<div class="ttc sm">${ttIcon(G.x)}<div><b>${esc(G.x.n)} <em>×${G.ss.length}</em></b><small>${G.ss.map(s=>(G.x.nat?s.s:seasonLbl(s.s))+' · '+s.v+(kind==='rt'?'':' '+t(kind==='g'?'rkv_g':'rkv_a').toLowerCase())).join(' — ')}</small></div></div>`).join(''):`<p class="note">–</p>`}</div>`};
  left=pnl(t('tt_indT',aw.length+bdo.length),`<div class="ttg">${bdo.length?`<div class="tws"><h4 class="tth"><span class="ttball sm"></span> ${t('bdoT')} <em>${bdo.length}</em></h4><div class="ttc sm"><span class="ttball"></span><div><b>${t('bdoT')} <em>×${bdo.length}</em></b><small>${bdo.map(x=>x.s).join(' — ')}</small></div></div></div>`:''}
   ${sec('g',t('aw_g'),'<span class="awi g"></span>')}${sec('a',t('aw_a'),'<span class="awi a"></span>')}${sec('rt',t('aw_rt'),'<span class="awi r"></span>')}</div>`,{cls:'grow'});
  const bp=(pc.bdoP||[]).map(x=>`<div class="bdpr ${x.p===1?'g':''}"><b>${x.y}</b><span>${x.p}º</span><em>${x.v} ${t('bdoPts')}</em></div>`);const car=pc.car||{ap:0,g:0,a:0};
  const cnt=k=>aw.filter(x=>x.aw===k).length;
  right=pnl(t('tt_career'),`<div class="ttst">${[[t('sGames'),car.ap],[t('rkv_g'),car.g],[t('rkv_a'),car.a],[t('titles'),all.filter(x=>['lg','cup','cl','el','ecl','wc'].includes(x.k)).length]].map(([l,x])=>`<div><b>${x}</b><small>${l}</small></div>`).join('')}</div>
   <div class="ttst">${[[t('bdoT'),bdo.length],[t('aw_gS'),cnt('g')],[t('aw_aS'),cnt('a')],[t('aw_rtS'),cnt('rt')]].map(([l,x])=>`<div><b>${x}</b><small>${l}</small></div>`).join('')}</div>
   <h4 class="tth">${t('tt_bdoH')}</h4>${bp.length?bp.join(''):`<p class="note">${t('ttNoBdo')}</p>`}`,{cls:'grow'})}
 scr(layout({title:t('ttT'),back:'ttBack',stage:'g12',body:`<div class="ttbar">${seg}</div>`+left+right}),{cls:'sub ttscr'})}
ACT.ttTab=v=>{TTV=v;ttScreen()};ACT.ttOpen=()=>{TTV='club';ttScreen()};ACT.ttBack=()=>{RER=null;openHub('pc','me')};
{const _me=TABF.me;TABF.me=C=>{const r=_me(C);if(C.k!=='pc')return r;const n=(pc.tt||[]).length;
 return{...r,b:r.b.replace('<div class="bgrid st1">',`<div class="bgrid st1">${btn(t('ttT'),'ttOpen',{sub:t('ttBtn',n),chev:true})}`)}}}
// o número de títulos no histórico também conta os novos
{const _h=TABF.hist;TABF.hist=C=>{if(C.k==='pc'&&pc.tt)pc.titles=pc.tt.filter(x=>['lg','cup','cl','el','ecl','wc'].includes(x.k)).length;else if(C.k==='mc'&&mc.tt)mc.titles=mc.tt.length;return _h(C)}}

K('ttT','Títulos e carreira','Trophies & career','Títulos y carrera','Palmarès et carrière','Titoli e carriera','Titel & Karriere');
K('ttBtn','{0} título(s) · estatísticas','{0} trophy(ies) · stats','{0} título(s) · estadísticas','{0} titre(s) · stats','{0} titoli · statistiche','{0} Titel · Statistik');
K('tt_club','Clubes','Clubs','Clubes','Clubs','Club','Vereine');K('tt_nat','Seleção','National team','Selección','Sélection','Nazionale','Nationalteam');K('tt_ind','Individuais','Individual','Individuales','Individuels','Individuali','Individuell');
K('tt_clubT','Títulos por clubes ({0})','Club trophies ({0})','Títulos con clubes ({0})','Titres en club ({0})','Titoli con i club ({0})','Vereinstitel ({0})');
K('tt_natT','Pela seleção ({0})','With the national team ({0})','Con la selección ({0})','Avec la sélection ({0})','Con la nazionale ({0})','Mit der Nationalmannschaft ({0})');
K('tt_indT','Prêmios individuais ({0})','Individual awards ({0})','Premios individuales ({0})','Distinctions ({0})','Premi individuali ({0})','Einzelauszeichnungen ({0})');
K('tt_seasons','Temporada a temporada (todas as competições)','Season by season (all competitions)','Temporada a temporada','Saison par saison','Stagione per stagione','Saison für Saison');
K('tt_wcs','Copas do Mundo','World Cups','Mundiales','Coupes du monde','Mondiali','Weltmeisterschaften');K('tt_career','Carreira','Career','Carrera','Carrière','Carriera','Karriere');
K('tt_bdoH','Bola de Ouro: colocações','Ballon d’Or finishes','Balón de Oro: puestos','Ballon d’Or : classements','Pallone d’Oro: piazzamenti','Ballon d’Or: Platzierungen');
K('ttNone','Ainda sem títulos aqui.','No trophies here yet.','Aún sin títulos.','Pas encore de titre.','Ancora nessun titolo.','Noch keine Titel.');
K('ttNoWc','Ainda não disputou uma Copa do Mundo.','No World Cup played yet.','Aún sin Mundial.','Pas encore de Coupe du monde.','Nessun Mondiale ancora.','Noch keine WM.');
K('ttNoBdo','Ainda não ficou no top 5.','Not in a top 5 yet.','Aún no entró al top 5.','Pas encore dans le top 5.','Non ancora nella top 5.','Noch nicht in den Top 5.');
K('ttCaps','Jogos','Caps','Partidos','Sélections','Presenze','Spiele');K('ttWcIn','Convocado','Called up','Convocado','Sélectionné','Convocato','Nominiert');K('ttWcOut','Fora da lista','Not called','No convocado','Non retenu','Non convocato','Nicht nominiert');
K('ttBoot','Artilheiro · {0}','Top scorer · {0}','Máximo goleador · {0}','Meilleur buteur · {0}','Capocannoniere · {0}','Torschützenkönig · {0}');
K('ttMvp','Melhor jogador · {0}','Player of the season · {0}','Mejor jugador · {0}','Meilleur joueur · {0}','Miglior giocatore · {0}','Spieler der Saison · {0}');
K('aw_g','Chuteira de Ouro (artilheiro)','Golden Boot (top scorer)','Bota de Oro (goleador)','Soulier d’or (buteur)','Scarpa d’oro (capocannoniere)','Goldener Schuh (Torschützenkönig)');
K('aw_a','Líder de assistências','Assist leader','Líder de asistencias','Meilleur passeur','Re degli assist','Bester Vorlagengeber');
K('aw_rt','Melhor jogador da competição','Player of the competition','Mejor jugador del torneo','Meilleur joueur de la compétition','Miglior giocatore','Spieler des Wettbewerbs');
K('aw_gS','Chuteiras','Golden Boots','Botas','Souliers','Scarpe','Schuhe');K('aw_aS','Assistências','Assist titles','Asistencias','Passeurs','Assist','Vorlagen');K('aw_rtS','Melhor jogador','Best player','Mejor jugador','Meilleur joueur','Miglior giocatore','Bester Spieler');
