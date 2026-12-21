// SoccerGame — tela inicial dos modos: próximo compromisso, meu jogador (com editar), mini tabela (2 acima e 2 abaixo)
// e artilheiros/assistências com foto do top 3 (deslizar para o lado)
function miniTable(rows,me){const n=rows.length,m=Math.max(0,rows.findIndex(r=>r.i===me)),s=clamp(m-2,0,Math.max(0,n-5));
 return`<div class="mtb"><div class="mth"><span>#</span><span></span><span>J</span><span>SG</span><span>P</span></div>${rows.slice(s,s+5).map((r,k)=>`<div class="mtr ${r.i===me?'me':''}"><span>${s+k+1}</span><span>${chip(TEAMS[r.i])}<b>${esc(TEAMS[r.i].g?TEAMS[r.i].n:tn(r.i))}</b></span><span>${r.j}</span><span>${r.gp-r.gc>0?'+':''}${r.gp-r.gc}</span><span><b>${r.p}</b></span></div>`).join('')}</div>`}
function podium(w,rows,kind){if(!rows.length)return`<p class="note">${t('noGames')}</p>`;
 const top=rows.slice(0,3).map((r,i)=>{const T=TEAMS[r.c];return`<div class="pdm p${i+1}" data-act="pprof" data-v="${r.id}"><span class="pdb">${bustSVG(plook(w,r.id),{c1:T.c1,c2:T.c2,s:T.s,logo:T.logo,kit:T.kit},i?44:54)}<i>${i+1}</i></span><b>${esc(surname(r.n))}</b><small>${chip(T)}${T.s}</small><em>${kind==='g'?t('nGoals',r.v):t('nAssists',r.v)}</em></div>`}).join('');
 const more=rows.slice(3,5).map((r,i)=>`<div class="pdl"><span>${i+4}</span><b>${esc(r.n)}</b><em>${r.v}</em></div>`).join('');
 return`<div class="pdms">${top}</div>${more}`}
TABF.home=(base=>C=>{const r=base(C),{k,L,club,w}=C;if(k!=='pc'&&k!=='mc'&&k!=='liga')return r;
 // primeiro painel (próximo jogo/evento) vem da tela original
 const m=r.b.match(/^<section[\s\S]*?<\/section>/);const a=m?m[0]:'';
 // painel do meio
 let b;if(L.done&&!(k==='mc'&&mc.fired))b=offersPanel(C);
 else if(k==='pc'){const d=w.pl.me;b=pnl(t('myPlayer'),`<div class="hmy">${fifaCard(w,'me',{cls:'xs',act:'pprof'})}<div class="hpc">${statsRow(d.s).replace('mt-auto','')}${ccBar()}${btn(t('editPlayer'),'pcEdit',{cls:'sm',ico:'me',sub:t('editSub')})}</div></div>`,{cls:'grow'})}
 else if(k==='mc')b=pnl(t('board'),boardMini()+`<h3 class="ph"><span>${t('form')}</span></h3><div class="fm">${(table(L).find(x=>x.i===club)||{fm:[]}).fm.slice(-5).map(x=>`<i class="f${x}">${t('fm'+x)}</i>`).join('')||`<small class="note">${t('noGames')}</small>`}</div>`,{cls:'grow'});
 else b=pnl(t('form'),`<div class="fm">${(table(L).find(x=>x.i===club)||{fm:[]}).fm.slice(-5).map(x=>`<i class="f${x}">${t('fm'+x)}</i>`).join('')}</div>`,{cls:'grow'});
 // tabela da competição do dia
 const cm=typeof myClEv==='function'&&!(k==='mc'&&mc.fired)?myClEv(L):null,nd=L.done?null:L.dates[L.round],clDay=cm&&L.cl&&(!nd||cm.e.d<=nd)&&cm.e.k==='lp';
 const rows=clDay?(typeof compTable==='function'?compTable(L,cm):clTable(L.cl)):table(L),ttl=clDay?(typeof compName==='function'?compName(compOfEv(cm.e),L):'Champions League'):LEAGUES[L.lg||'pl'].n;
 const lg=L.lg||'pl',g=topOf(L,'g',5,lg),as=topOf(L,'a',5,lg);
 const news=(L.news||[]).slice(-6).reverse().map(n=>`<div class="hnw"><small>${fmtD(n.d,{day:'2-digit',month:'2-digit'})}</small><span>${t(n.k,...n.a.map(x=>typeof x==='string'?esc(x):x))}</span></div>`).join('')||`<p class="note">${t('noNews')}</p>`;
 const pages=[[t('topScorers'),podium(w,g,'g')],[t('topAssists'),podium(w,as,'a')],[t('news'),`<div class="hnws">${news}</div>`],...(typeof natTop==='function'?[[t('natTop',hubToday(L).slice(0,4)),podium(w,natTop(w,hubToday(L).slice(0,4),'g',5),'g')]]:[])];
 const car=`<div class="hcar" id="hcar">${pages.map(([h,x])=>`<div class="hpg"><h4>${h}</h4>${x}</div>`).join('')}</div><div class="hdots" id="hdots">${pages.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`;
 const c=pnl(ttl,miniTable(rows,club)+car,{cls:'grow hcol'});
 setTimeout(()=>{const el=$('hcar');if(!el)return;el.onscroll=()=>{const i=Math.round(el.scrollLeft/el.clientWidth);document.querySelectorAll('#hdots i').forEach((d,k)=>d.classList.toggle('on',k===i))}},0);
 return{st:'hhome',b:a+b+c}})(TABF.home);
[['myPlayer','Meu jogador','My player','Mi jugador','Mon joueur','Il mio giocatore','Mein Spieler'],['topScorers','Artilheiros','Top scorers','Goleadores','Buteurs','Marcatori','Torschützen'],
 ['topAssists','Assistências','Assists','Asistencias','Passeurs','Assist','Vorlagen'],['nGoals','{0} gol(s)','{0} goals','{0} goles','{0} buts','{0} gol','{0} Tore'],['nAssists','{0} assist.','{0} assists','{0} asist.','{0} passes','{0} assist','{0} Vorlagen']].forEach(a=>{if(!DICT[a[0]])K(...a)});
