// SoccerGame — evolução do jogador da carreira por pontos de atributo.
// Treinos e boas atuações dão pontos; o total possível é o que leva o overall ao máximo em UMA posição
// (só os atributos-chave dela contam para o overall). Jogando perfeitamente: ~2 temporadas; mal: 6 a 8.
const EVO_KEY={ST:['acc','spr','fin','shp','lsh','dri','ctl','str','jmp'],LW:['acc','spr','fin','crs','dri','ctl','agi','vis','spa'],RW:['acc','spr','fin','crs','dri','ctl','agi','vis','spa'],
 AM:['spa','vis','lsh','fin','dri','ctl','agi','bal'],CM:['spa','lpa','vis','ctl','stm','itc','tck','dri'],DM:['tck','itc','mrk','spa','lpa','str','stm','agr'],
 CB:['mrk','tck','sld','itc','str','jmp','agr','spr'],LB:['acc','spr','tck','mrk','crs','stm','itc','spa'],RB:['acc','spr','tck','mrk','crs','stm','itc','spa'],GK:['gdv','ghn','gkc','grf','gpo','acc']};
const EVO_MAX=99,EVO_SEASON_M=46,EVO_SEASON_T=38,EVO_RT_TOP=9;
function evoOn(){return typeof pc!=='undefined'&&pc&&pc.lg&&pc.lg.w&&pc.lg.w.pl.me}
function evoInit(){if(!evoOn()||pc.ev)return pc&&pc.ev;const w=pc.lg.w,d=w.pl.me,b=pbase(w,'me'),pos=b.pos||'ST',o0=Math.floor(d.o);
 const base=attrsCore(b.n,pos,o0,d.a,null).a,key=(EVO_KEY[pos]||EVO_KEY.CM).filter(a=>base[a]!=null),max=key.reduce((s,a)=>s+Math.max(0,EVO_MAX-base[a]),0);
 pc.ev={o0,pos,base,key,tb:{},pts:0,frac:0,earned:0,max,log:[]};return pc.ev}
// overall = overall inicial + média do que foi colocado nos atributos-chave da posição
function evoOvr(E){const add=E.key.reduce((s,a)=>s+Math.min(E.tb[a]||0,EVO_MAX-E.base[a]),0)/E.key.length;return clamp(E.o0+add,45,EVO_MAX)}
function evoSync(){const E=evoOn()&&evoInit();if(!E)return;const d=pc.lg.w.pl.me;d.tb=E.tb;d.o=evoOvr(E)}
// atributos do jogador: base do overall inicial + pontos colocados
{const _pa=pAttrs;pAttrs=function(w,id){if(id==='me'&&evoOn()&&pc.ev&&pc.lg.w===w){const b=pbase(w,'me'),d=w.pl.me;return attrsCore(b.n,b.pos||pc.ev.pos,pc.ev.o0,d.a,pc.ev.tb)}return _pa(w,id)}}
// pontos ganhos (frações acumulam); para de ganhar ao chegar no total que leva ao overall máximo
function evoGain(kind,v){const E=evoInit();if(!E||E.earned>=E.max)return 0;const S=E.max/2;
 const f=kind==='m'?.12+.88*clamp((v-6)/(EVO_RT_TOP-6),0,1):.12+.88*clamp(v,0,1),per=kind==='m'?.7*S/EVO_SEASON_M:.3*S/EVO_SEASON_T;
 let x=f*per;x=Math.min(x,E.max-E.earned);E.earned+=x;E.frac+=x;const n=Math.floor(E.frac);E.frac-=n;E.pts+=n;return n}
const evoTag=n=>`<div class="tag evt">${t('evoGot',n,pc.ev.pts)}</div>`;
// o overall do jogador só muda pelos pontos (o crescimento automático fica desligado)
{const _af=afterMatch;afterMatch=function(C,res,played){const r=_af(C,res,played);if(C.k!=='pc'||!evoOn())return r;const rt=res&&res.rt&&res.rt.me;
 const n=rt!=null?evoGain('m',rt):0;evoSync();persist();return String(r||'').replace(/<small class="up">[^<]*<\/small>/g,'')+(rt!=null?evoTag(n):'')}}
{const _ca=clAfter;clAfter=function(C,res,prt,cs){const r=_ca(C,res,prt,cs);if(C.k!=='pc'||!evoOn())return r;const rt=res&&res.rt&&res.rt.me;const n=rt!=null?evoGain('m',rt):0;evoSync();return String(r||'').replace(/<small class="up">[^<]*<\/small>/g,'')+(rt!=null?evoTag(n):'')}}
{const _ne=natExtra;natExtra=function(L,rt,g,a){const r=_ne(L,rt,g,a);if(!evoOn())return r;const n=evoGain('m',rt);evoSync();return(r||'')+evoTag(n)}}
{const _tf=trFinish;trFinish=function(){const s=TR&&TR.res?TR.res.reduce((a,r)=>a+r.filter(Boolean).length,0):0,tot=TR&&TR.res?TR.res.reduce((a,r)=>a+r.length,0):9;
 const out=_tf();if(evoOn()){const n=evoGain('t',tot?s/tot:0);evoSync();if(n)toast(t('evoTr',n));persist()}return out}}
{const _p=persist;persist=function(){try{evoSync()}catch(e){}return _p()}}
{const _r=renderHub;renderHub=function(...a){try{evoSync()}catch(e){}return _r(...a)}}

/* ---------- tela de evolução ---------- */
let EVS=null;
function evoScreen(){const E=evoInit();if(!E)return;RER=evoScreen;const w=pc.lg.w,A=pAttrs(w,'me').a,G=pbase(w,'me').pos==='GK'?GK_GROUPS:ATTR_GROUPS;
 const ov=evoOvr(E),pct=Math.round(E.earned/E.max*100);
 const rows=Object.keys(G).map(g=>`<div class="evg"><h4>${t('g_'+g)}</h4>${G[g].map(a=>{const key=E.key.includes(a),v=A[a],full=v>=EVO_MAX;
   return`<div class="evr ${key?'key':''}"><span>${key?'★ ':''}${t('a_'+a)}</span><b>${v}</b><button class="evp" data-act="evoAdd" data-v="${a}" ${E.pts<1||full?'disabled':''}>+</button></div>`}).join('')}</div>`).join('');
 const left=pnl(null,`<div class="evhead">${fifaCard(w,'me',{cls:'sm'})}<div class="evinfo"><div class="evbig"><b>${E.pts}</b><small>${t('evoPts')}</small></div>
  <p class="note">${t('evoOvr',Math.floor(ov),EVO_MAX)}</p><div class="evbar"><i style="width:${pct}%"></i></div><p class="note">${t('evoProg',Math.floor(E.earned),E.max)}</p>
  <p class="note">${t('evoRule',t('pos_'+E.pos))}</p></div></div>`,{cls:'grow'});
 const right=pnl(t('attrs'),`<div class="evlist">${rows}</div>`,{cls:'grow'});
 scr(layout({title:t('evoT'),back:'evoBack',stage:'g12',body:left+right}),{cls:'sub'})}
ACT.evoAdd=a=>{const E=pc.ev;if(!E||E.pts<1)return;const A=pAttrs(pc.lg.w,'me').a;if(A[a]>=EVO_MAX)return;E.tb[a]=(E.tb[a]||0)+1;E.pts--;evoSync();persist();const y=document.querySelector('.evlist')?.scrollTop||0;evoScreen();const l=document.querySelector('.evlist');if(l)l.scrollTop=y};
ACT.evoOpen=()=>evoScreen();
ACT.evoBack=()=>{RER=null;openHub('pc','me')};
// botão na aba "Eu"
{const _me=TABF.me;TABF.me=C=>{const r=_me(C);if(!evoOn())return r;evoInit();const b=btn(t('evoT'),'evoOpen',{cls:'p',sub:t('evoBtn',pc.ev.pts),chev:true});
 return{...r,b:r.b.replace('<div class="bgrid st1">',`<div class="bgrid st1">${b}`)}}}

K('evoT','Evoluir atributos','Upgrade attributes','Evolucionar atributos','Améliorer les attributs','Migliora attributi','Attribute verbessern');
K('evoBtn','{0} ponto(s) para usar','{0} point(s) to spend','{0} punto(s) para usar','{0} point(s) à utiliser','{0} punti da usare','{0} Punkt(e) verfügbar');
K('evoPts','pontos de atributo','attribute points','puntos de atributo','points d’attribut','punti attributo','Attributpunkte');
K('evoGot','+{0} ponto(s) de atributo · {1} para usar','+{0} attribute point(s) · {1} to spend','+{0} punto(s) de atributo · {1} para usar','+{0} point(s) d’attribut · {1} à utiliser','+{0} punti attributo · {1} da usare','+{0} Attributpunkt(e) · {1} verfügbar');
K('evoTr','Treino: +{0} ponto(s) de atributo','Training: +{0} attribute point(s)','Entreno: +{0} punto(s) de atributo','Entraînement : +{0} point(s)','Allenamento: +{0} punti','Training: +{0} Punkt(e)');
K('evoOvr','Overall {0} · máximo {1}','Overall {0} · max {1}','Media {0} · máximo {1}','Note {0} · max {1}','Overall {0} · max {1}','Gesamt {0} · max {1}');
K('evoProg','Pontos ganhos na carreira: {0} de {1}','Career points earned: {0} of {1}','Puntos ganados: {0} de {1}','Points gagnés : {0} sur {1}','Punti guadagnati: {0} su {1}','Verdiente Punkte: {0} von {1}');
K('evoRule','★ = conta para o overall de {0}. O total de pontos é o que leva essa posição ao máximo; gastar fora dela não sobe o overall.','★ = counts toward the {0} overall. The total points take this position to the max; spending elsewhere does not raise the overall.','★ = cuenta para la media de {0}. El total de puntos lleva esa posición al máximo.','★ = compte pour la note de {0}. Le total mène ce poste au maximum.','★ = conta per l’overall da {0}. Il totale porta quel ruolo al massimo.','★ = zählt für die Gesamtstärke als {0}. Die Punkte reichen genau für das Maximum dieser Position.');
