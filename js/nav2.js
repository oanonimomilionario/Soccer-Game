// SoccerGame — barra de navegação da central conforme o país e as competições do ano (Liga, Copa, UEFA,
// Copa do Mundo), calendário de ano de Copa, simulação da IA pelos atributos e outros ajustes.

/* ---------- simulação da IA (todas as competições): atributos dos jogadores pesam no placar ---------- */
const ATC=new Map();
function attrFace(w,id){const d=w.pl[id];if(!d)return null;const k=id+'|'+Math.round(d.o)+'|'+d.a;let f=ATC.get(k);
 if(!f){if(ATC.size>30000)ATC.clear();const r=pAttrs(w,id);f={...r.face,gk:r.gk};ATC.set(k,f)}return f}
// ataque e defesa de um onze a partir dos atributos (finalização, passe, drible, desarme, físico, goleiro)
function xiAD(w,xi){let at=0,aw=0,df=0,dw=0,gk=70;
 for(const id of xi){if(id==null)continue;const f=attrFace(w,id);if(!f)continue;const ln=POS_LINE[pbase(w,id).pos]??2;
  if(ln===0){gk=f.gk?(f.div+f.han+f.ref+f.gps)/4:60;continue}
  const wa=[0,.15,.6,1][ln],wd=[0,1,.5,.12][ln];at+=wa*(.45*f.sho+.25*f.pas+.2*f.dri+.1*f.pac);aw+=wa;df+=wd*(.6*f.def+.25*f.phy+.15*f.pac);dw+=wd}
 return{a:aw?at/aw:70,d:(dw?df/dw:70)*.75+gk*.25}}
let XS=[];
{const _x=xiStr;xiStr=function(w,xi){const v=_x(w,xi);if(Array.isArray(xi)){XS.push({v,w,xi});if(XS.length>4)XS.shift()}return v}}
{const _g=simGoals;simGoals=function(ra,rb,home){const A=XS.find(x=>x.v===ra),B=XS.slice().reverse().find(x=>x.v===rb&&x!==A);XS=[];
 if(!A||!B)return _g(ra,rb,home);let z=0;try{const a=xiAD(A.w,A.xi),b=xiAD(B.w,B.xi);z=clamp((a.a-b.d)-(b.a-a.d),-30,30)}catch(e){}
 // o lado com melhor ataque contra a defesa adversária ganha chances (sem mudar a média de gols)
 const k2=.018,dr=clamp((ra-rb)+gauss()*2.2,-18,18),k=.042,h=home?.19:0;
 return[pois(1.28*Math.exp(k*dr+h+k2*z/2)),pois(1.12*Math.exp(-k*dr-k2*z/2))]}}
// quem marca e quem dá assistência também depende de finalização e passe
wpick=function(w,xi,tab,excl){let tot=0;const sk=tab===WG?'sho':tab===WA?'pas':null;
 const ws=xi.map(id=>{if(id==null||id===excl)return 0;const d=w.pl[id];let v=(tab[pbase(w,id).pos]||0)*Math.pow(d.o/80,3.2)*Math.pow(d.f/6.6,1.5);
  if(sk&&v>0){const f=attrFace(w,id);if(f&&f[sk])v*=Math.pow(f[sk]/75,2.2)}tot+=v;return v});
 let r=rnd()*tot;for(let i=0;i<xi.length;i++){r-=ws[i];if(r<=0&&ws[i]>0)return xi[i]}return xi.find(x=>x!=null)};

/* ---------- ano de Copa do Mundo: temporada termina antes (abril em diante, uma semana mais cedo) ---------- */
const wcSeason=s=>typeof isWcYear==='function'&&isWcYear(s+1)&&s+1>2026;
const wcShift=(s,d)=>d>=`${s+1}-04-01`?isoAdd(d,-7):d;
{const _sd=seasonDates;seasonDates=function(season){const D=_sd(season);return wcSeason(season)?D.map(d=>wcShift(season,d)):D}}
{const _n=newCL;newCL=function(season,codes,w){const C=_n(season,codes,w);if(wcSeason(season))for(const e of C.ev)e.d=wcShift(season,e.d);return C}}
// grupos da Copa sorteados uma vez (em dezembro) e usados depois na Copa de verdade
{const _wd=wcDrawGroups;wcDrawGroups=function(w,codes,year){if(w&&w.wcg&&w.wcg.y===year)return w.wcg.g.map(g=>g.slice());const g=_wd(w,codes,year);if(w&&year!==2026)w.wcg={y:year,g:g.map(x=>x.slice())};return g}}
wcSimCareer=function(L){const y=careerWc(L);if(!y||L.wcDone)return;const w=L.w,C=newWc(w,y,null);wcSimAll(C,w);L.wcDone={y,ch:C.ch,top:wcTop(C,w,1)[0]||null};w.wcLast={y,C};
 addNews(L,'nWcChamp',tn(C.ch),y);const tp=L.wcDone.top;if(tp)addNews(L,'nWcTop',esc(tp.n),tp.g)};
{const _c=pcWcClose;pcWcClose=function(){const C=pc&&pc.wc;if(C&&C.done&&pc.lg)pc.lg.w.wcLast={y:C.year,C};return _c()}}

/* ---------- barra de navegação da central ---------- */
const NAV_DYN=['table','cup','uefa','wcx','ucl','uel','uecl'];
function navTabs(k,L){const a=TABS[k];if(!a)return;const base=a.filter(x=>!NAV_DYN.includes(x)||x==='table');let i=base.indexOf('table');if(i<0)i=base.length-1;
 const add=[];if(L&&L.mode!=='ucl'){if(L['cup_'+(L.lg||'pl')])add.push('cup');add.push('uefa');if(wcTabOn(L))add.push('wcx')}
 base.splice(i+1,0,...add);a.length=0;a.push(...base)}
const lgLogo=L=>(LEAGUES[(L&&L.lg)||'pl']||LEAGUES.pl).logo;
{const _r=renderHub;renderHub=function(...a){try{const C=hctx();if(C&&C.L&&TABS[C.k]){navTabs(C.k,C.L);TI.lgx=`<image href="logos/${lgLogo(C.L)}.png" x="2" y="2" width="60" height="60"/>`;
  if(!TABS[C.k].includes(HB.tab)&&TABF[HB.tab]&&['ucl','uel','uecl'].includes(HB.tab))HB.tab='uefa'}}catch(e){}return _r(...a)}}
Object.assign(TICO,{table:'lgx',uefa:'ucl',wcx:'wcx'});
TI.wcx='<path d="M18 8h28v6h8v6c0 8-6 14-13 15-2 5-5 8-7 9v7h8v6H22v-6h8v-7c-2-1-5-4-7-9-7-1-13-7-13-15v-6h8zm-4 12c0 4 2 7 4 8V20zm32 0v8c2-1 4-4 4-8z"/>';
// UEFA: alterna entre Champions, Europa e Conference (mostra todas, jogando ou não)
const UE_KEYS=['cl','el','ecl'];
TABF.uefa=C=>{const L=C.L;if(!HB.ue){HB.ue=UE_KEYS.find(k=>{const X=k==='cl'?L.cl:L[k];return X&&X.teams.includes(C.club)})||'cl'}
 const k=HB.ue,X=k==='cl'?L.cl:L[k];if(!X)return{b:pnl(null,`<p class="note">${t('clNotIn')}</p>`)};
 const sw=`<div class="ues">${UE_KEYS.filter(x=>x==='cl'?L.cl:L[x]).map(x=>`<button class="${x===k?'sel':''}" data-act="ueSel" data-v="${x}" aria-label="${compName(x,L)}"><img src="logos/${compLogo(x,L)}.png" alt=""></button>`).join('')}</div>`;
 return withComp(L,k,()=>{const p=clLists(C,L,C.club);return{b:p.replace(/<div class="clh sm">[\s\S]*?<\/div>/,sw)}})};
ACT.ueSel=v=>{HB.ue=v;HB.cl=null;PGS.cl=0;renderHub(true)};
// Copa do Mundo: aparece no ano da Copa (temporada que termina nela) e na temporada seguinte
function wcTabOn(L){const w=L.w;return!!(typeof careerWc==='function'&&careerWc(L))||!!(w&&w.wcLast&&w.wcLast.y===L.season)}
const WCPV={};
function wcTabC(L){const w=L.w,y=careerWc(L);if(!y){return w.wcLast&&w.wcLast.y===L.season?w.wcLast.C:null}
 if(typeof pc!=='undefined'&&pc&&pc.lg===L&&pc.wc)return pc.wc;if(w.wcLast&&w.wcLast.y===y)return w.wcLast.C;
 if(hubToday(L)<`${L.season}-12-05`)return null;if(!WCPV[y]||WCPV[y].w!==w)WCPV[y]={w,C:newWc(w,y,null)};return WCPV[y].C}
TABF.wcx=C=>{const L=C.L,w=L.w,y=careerWc(L)||(w.wcLast&&w.wcLast.y),X=wcTabC(L);
 const head=`<div class="clh sm"><img src="logos/wc26.png" alt=""><small>${t('wcName')} ${y}</small></div>`;
 if(!X){const codes=wcCodes(w,y);return{b:pnl(null,`${head}<p class="note">${t('wcDrawOn',fmtD(`${L.season}-12-05`,{day:'numeric',month:'long'}))}</p><div class="drc">${codes.map(c=>{const i=natIdx(c);return i>=0?`<span class="dri">${chip(TEAMS[i])}<small>${c}</small></span>`:''}).join('')}</div>`,{cls:'grow'})}}
 let top='';if(X.ch!=null)top=`<div class="tag">${t('lifted',tn(X.ch))}</div>`;
 return{b:pnl(null,head+top,{cls:'wcxh'})+wcLists(X,w,X.team)}};

/* ---------- calendário: só os jogos das competições que disputamos ---------- */
{const _cm=clCalMap;clCalMap=function(L,club){if(!compsOn(L))return _cm(L,club);const o={};
 for(const k of['cl',...compKeys(L)]){const X=k==='cl'?L.cl:L[k];if(!X||!X.teams.includes(club))continue;const m=withComp(L,k,()=>_cm(L,club));for(const d in m)if(!o[d])o[d]=m[d]}return o}}

/* ---------- carreira só com clubes das ligas do jogo ---------- */
{const _nl=newLeague;newLeague=function(team,...a){if(!LEAGUES[lgOf(team)]){const p=LEAGUES.pl.ids[0];team=CLUBS.includes(team)?team:p}return _nl(team,...a)}}

K('tab_table','Liga','League','Liga','Ligue','Lega','Liga');
K('tab_uefa','UEFA','UEFA','UEFA','UEFA','UEFA','UEFA');
K('tab_wcx','Copa do Mundo','World Cup','Mundial','Coupe du monde','Mondiale','WM');
K('clv_ast','Assist.','Assists','Asist.','Passes','Assist','Vorlagen');
K('noClub','Sem clube','Free agent','Sin club','Sans club','Svincolato','Vereinslos');
K('wcDrawOn','Sorteio dos grupos em {0}. Seleções na disputa:','Group draw on {0}. Teams in the tournament:','Sorteo de grupos el {0}. Selecciones:','Tirage des groupes le {0}. Équipes :','Sorteggio dei gironi il {0}. Squadre:','Gruppenauslosung am {0}. Teams:');
