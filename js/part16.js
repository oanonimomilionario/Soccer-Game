// SoccerGame — parte 16: tela de fim de jogo (placar grande, estatísticas grandes, jogador com nota à direita,
// destaques embaixo) e o visual claro (branco/azul) que muda de cor com a competição.

/* ================= 1. FIM DE JOGO ================= */
function rsHash(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
// partida simulada: estatísticas estimadas a partir do placar e da força dos times (sempre as mesmas para o mesmo jogo)
function rsSimStats(r){let h=rsHash([r.a,r.b,r.ga,r.gb,(r.goals||[]).map(g=>g.m).join('.')].join('|'));const R=()=>{h=Math.imul(h^(h>>>15),2246822507)>>>0;return(h%1000)/1000};
 let sa=70,sb=70;try{const C=hctx();if(C&&C.w){sa=clubStr(C.w,r.a);sb=clubStr(C.w,r.b)}}catch(e){}
 const pos=clamp(Math.round(50+(sa-sb)*1.3+(R()-.5)*16),28,72),mk=(g,p,oth)=>{const sot=g+Math.round(R()*3+p/25),sh=sot+Math.round(R()*5+2),pa=Math.round(260+p*5.2+R()*60);
  return{pos:p,sh,sot,pa,pc:Math.round(pa*(.72+p/500+R()*.06)),tk:Math.round(10+R()*10+(100-p)/8),sv:Math.max(0,oth-g+Math.round(R()*2)),cards:Math.round(R()*2.4)}};
 const A=mk(r.ga,pos,0),B=mk(r.gb,100-pos,0);A.sv=Math.max(0,B.sot-r.gb);B.sv=Math.max(0,A.sot-r.ga);return[A,B]}
function rsStats(r,simulated){if(LASTM&&!simulated){if(LASTM.teams[0]===r.a&&LASTM.teams[1]===r.b)return{st:LASTM.st,real:true};if(LASTM.teams[0]===r.b&&LASTM.teams[1]===r.a)return{st:[LASTM.st[1],LASTM.st[0]],real:true}}
 return{st:rsSimStats(r),real:false}}
function rsGoalsHL(r){const gs=(r.goals||[]).slice().sort((a,b)=>a.m-b.m);if(!gs.length)return`<p class="note">${t('noGoals')}</p>`;
 return`<div class="hll">${gs.map(g=>{const T=TEAMS[g.t===0?r.a:r.b];return`<div class="hlr"><em>${typeof gMin43==='function'?gMin43(g):g.m}'</em><span class="hli">⚽</span><span>${chip(T)}</span><b>${esc(g.nm||tn(g.t===0?r.a:r.b))}</b><small>${t('hl_goal')}${g.anm?' · '+esc(g.anm):''}</small></div>`}).join('')}</div>`}
function rsPlayer(r,extra){const ex=extra||'',m=ex.match(/<div class="ovr"[^>]*>\s*<b>([\d.,]+)<\/b>/);
 if(m&&typeof pc!=='undefined'&&pc&&HB.k==='pc'){const rt=parseFloat(m[1].replace(',','.')),w=pc.lg.w,lines=[...ex.matchAll(/<small(?: class="(?:up)")?>([\s\S]*?)<\/small>/g)].map(x=>x[1]).filter(x=>!/^<b/.test(x)).slice(0,3);
  return`<div class="rsp"><div class="rspc">${fifaCard(w,'me',{cls:'sm'})}</div><div class="rspi"><div class="rsrt" style="--rc:${rtColor(rt)}"><b>${rt.toFixed(1)}</b><small>${t('sRating')}</small></div><b class="rspn">${esc(pc.name)}</b>${lines.map(x=>`<small>${x}</small>`).join('')}</div></div>`}
 if(r.motm){const[nm,rt]=String(r.motm).split(' · ');const v=parseFloat(rt);return`<div class="rsp mo"><div class="rsmo">🏅</div><div class="rspi"><small class="rsml">${t('motm')}</small><b class="rspn">${esc(nm)}</b>${isFinite(v)?`<div class="rsrt" style="--rc:${rtColor(v)}"><b>${v.toFixed(1)}</b><small>${t('sRating')}</small></div>`:''}</div></div>`}
 return''}
function rsBuild(r,verdict,after,simulated,extra){RER=null;LASTRS=[r,verdict,after,simulated,extra];ACT._after=after||null;
 const A=TEAMS[r.a],B=TEAMS[r.b],gs=r.goals||[],v=verdict||verdictOf(r),bad=v===t('loss')||v===t('eliminated'),drw=v===t('draw');
 const side=k=>gs.filter(g=>g.t===k).sort((a,b)=>a.m-b.m).map(g=>`<span>${typeof gMin43==='function'?gMin43(g):g.m}' ${esc(g.nm?surname(g.nm):'')}</span>`).join('');
 const crest=T=>`<span class="rscr">${chip(T)}</span>`;
 const score=`<div class="rsS"><div class="rsT">${crest(A)}<b>${tn(r.a)}</b><div class="rsG">${side(0)}</div></div>
  <div class="rsN"><small>${simulated?t('simResult'):t('fullTime')}</small><b>${r.ga}<i>–</i>${r.gb}</b>${r.pa!==null&&r.pa!=null?`<em>${t('pensLine',r.pa,r.pb)}</em>`:''}</div>
  <div class="rsT">${crest(B)}<b>${tn(r.b)}</b><div class="rsG">${side(1)}</div></div></div>`;
 const S=rsStats(r,simulated);const hasHL=!simulated&&LASTM&&(LASTM.teams.includes(r.a)&&LASTM.teams.includes(r.b));
 const stats=`<div class="rsH"><h4>${t('rsStats')}</h4>${S.real?'':`<small>${t('rsEst')}</small>`}</div><div class="rsst">${statsHTML(S.st)}</div>`;
 const hls=`<div class="rsH"><h4>${t('rsHl')}</h4></div>${hasHL?hlList(LASTM.hls,'end'):rsGoalsHL(r)}`;
 const left=pnl(null,`${score}<div class="rsscr2">${stats}${hls}</div>`,{cls:'grow rsl'});
 const rest=(extra||'').replace(/<div class="pcard">[\s\S]*?<\/div><\/div>/,'');
 const right=pnl(null,`<div class="verdict rsv ${bad?'bad':drw?'drw':''}">${v}</div><div class="rsscr2 rsr2">${rsPlayer(r,extra)}${rest}</div><button class="btn p big w" data-act="cont" autofocus><span class="tx">${t('continue')}</span><span class="chev">›</span></button>`,{cls:'grow rsr rsfix'});
 scr(layout({title:t('result'),back:'cont',stage:'rsx',body:left+right}),{cls:'sub rsnew'})}
resultScreen=function(...a){return rsBuild(...a)};
ACT.rsTab=()=>{if(LASTRS)rsBuild(...LASTRS)};
[['rsStats','Estatísticas da partida','Match stats','Estadísticas del partido','Statistiques du match','Statistiche della partita','Spielstatistik'],
 ['rsEst','estimadas (partida simulada)','estimated (simulated match)','estimadas (partido simulado)','estimées (match simulé)','stimate (partita simulata)','geschätzt (simuliertes Spiel)'],
 ['rsHl','Destaques','Highlights','Destacados','Temps forts','Momenti salienti','Höhepunkte']].forEach(a=>K(...a));

/* ================= 2. VISUAL CLARO QUE MUDA COM A COMPETIÇÃO ================= */
// tema de cada contexto: liga (cor da liga), copa nacional, Champions, Europa, Conference, Copa do Mundo, seleção
function thCompOfHub(){try{const C=hctx();if(!C||!C.L)return null;const tab=HB.tab;
 if(HB.k==='ucl')return'cl';if(HB.k==='wc')return'wc';
 if(tab==='ucl')return'cl';if(tab==='uel')return'el';if(tab==='uecl')return'ecl';if(tab==='uefa')return HB.ue||'cl';if(tab==='cup')return'cup';if(tab==='wcx'||tab==='nat')return'wc';
 if(tab==='home'||tab==='cal'){const L=C.L,nd=L.done?null:L.dates[L.round];const cm=typeof myClEv==='function'?myClEv(L):null;
  if(cm&&(!nd||cm.e.d<nd)){const k=typeof compOfEv==='function'?compOfEv(cm.e):'cl';return k==='cl'||k==='el'||k==='ecl'?k:'cup'}
  const ne=C.k==='pc'&&typeof myNatEv==='function'?myNatEv(L):null;if(ne&&(!nd||ne.d<nd))return'wc'}
 return'lg:'+(C.L.lg||lgOf(C.club)||'pl')}catch(e){return null}}
function thApply(k){const b=document.body;if(!b)return;const v=k||'base',dk=/^(cl|el|ecl)$/.test(v),lt=(S.theme||'light')==='light'&&!dk;b.classList.toggle('lt',lt);b.classList.toggle('dk',dk);if(b.dataset.th===v)return;b.dataset.th=v;
 const lg=v.startsWith('lg:')?v.slice(3):null,top=lg&&typeof H_TOP!=='undefined'&&H_TOP[lg]?H_TOP[lg]:lg,col=top&&typeof LG_TH!=='undefined'?LG_TH[top]:null;
 if(col)b.style.setProperty('--lgc',col);else b.style.removeProperty('--lgc')}
{const _r=renderHub;renderHub=function(...a){const r=_r(...a);try{thApply(thCompOfHub())}catch(e){}return r}}
let TH_MATCH=null;
function thOfCmp(c){if(!c)return null;if(/^(cl|el|ecl|cup|wc)$/.test(c))return c;return LEAGUES[c]?'lg:'+c:null}
{const _s=scr;scr=function(html,opt){const r=_s(html,opt);try{if(!document.querySelector('#ui .scr.hub')){ui.dataset.th=''}if(!document.querySelector('#ui .scr.hub'))thApply(ui.classList.contains('rsnew')&&TH_MATCH?TH_MATCH:'base')}catch(e){}return r}}
// partida: o placar/HUD já usa data-cmp; a pausa e a tela de resultado herdam a competição da partida
{const _pm=playMatch;playMatch=function(a,b,opt,onEnd){const r=_pm(a,b,opt,onEnd);try{TH_MATCH=thOfCmp(document.body.dataset.cmp);if(M&&M.nat)TH_MATCH='wc';thApply(TH_MATCH||'base')}catch(e){}return r}}
// botão nas Opções para voltar ao visual escuro, se preferir
S.theme=S.theme||'light';document.documentElement.dataset.ui=S.theme;
ACT.themeS=()=>{S.theme=S.theme==='light'?'dark':'light';document.documentElement.dataset.ui=S.theme;persist();const v=document.body.dataset.th;document.body.dataset.th='';thApply(v);try{rerender()}catch(e){}};
thApply('base');
{const _d=diffSpins;diffSpins=function(){const r=_d();try{const inOpts=HB.tab==='opts'||RER===opts;if(!inOpts)return r;return r+`<div class="sgrid">${spin(t('themeL'),t(S.theme==='light'?'themeLight':'themeDark'),'themeS')}</div>`}catch(e){return r}}}
[['themeL','Visual','Look','Aspecto','Apparence','Aspetto','Optik'],['themeLight','Claro (branco e azul)','Light (white & blue)','Claro (blanco y azul)','Clair (blanc et bleu)','Chiaro (bianco e blu)','Hell (weiß & blau)'],['themeDark','Escuro','Dark','Oscuro','Sombre','Scuro','Dunkel']].forEach(a=>K(...a));
// modos Champions e Copa do Mundo (telas próprias, fora da central)
{const _u=uclHub;uclHub=function(...a){if(!a[0])HB.cl=null;const r=_u(...a);try{ui.dataset.th='cl';thApply('cl')}catch(e){}return r}}
{const _w=wcHubFor;wcHubFor=function(...a){const r=_w(...a);try{ui.dataset.th='';thApply('wc')}catch(e){}return r}}
// visual claro: textos com cor inline muito clara (cores de time, ex.: branco) ficam azul-escuros sobre fundo branco
function ltInlineFix(root){if(!document.body.classList.contains('lt'))return;for(const el of (root||ui).querySelectorAll('.pnl [style*="color"]')){const st=el.style;if(!st.color||st.background||st.backgroundColor)continue;
 if(el.closest('.tinfo,.fcard,.vsx .crx,.ft,.bnq,.lud,.pitch,.rsrt'))continue;const m=getComputedStyle(el).color.match(/\d+(\.\d+)?/g);if(!m)continue;const[r,g,b]=m.map(Number);
 const Y=(.2126*r+.7152*g+.0722*b)/255;if(Y>.78)el.style.color='#0b1f4d';else if(Y>.6)el.style.filter='brightness(.7) saturate(1.3)'}}
{const _r=renderHub;renderHub=function(...a){const r=_r(...a);try{ltInlineFix()}catch(e){}return r}}
{const _s=scr;scr=function(...a){const r=_s(...a);try{ltInlineFix()}catch(e){}return r}}
// barras da temporada: cor de time muito clara (branco) some no fundo branco — troca por outra cor do time
{const _tp=teamPaint;teamPaint=function(T,avoid){const r=_tp(T,avoid);try{if(document.body.classList.contains('lt')&&clum(r.main)>.78){
 const cand=[T.c1,T.c2,T.a1,T.a2].filter(c=>c&&clum(c)<=.78&&clum(c)>=.04&&(!avoid||cdist(c,avoid)>=95));const c=cand[0]||(avoid&&clum(avoid)<.35?'#7b86a0':'#1b2540');
 return{main:c,css:`linear-gradient(180deg,${hexMix(c,'#ffffff',.18)},${c})`}}}catch(e){}return r}}
