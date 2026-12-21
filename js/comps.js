// SoccerGame — Europa League, Conference League e copas nacionais nas carreiras.
// Todas usam o motor da Champions (cl.js): cada competição fica em L.el, L.ecl ou L['cup_'+liga]
// e, enquanto é usada, "entra no lugar" de L.cl com a sua configuração (withComp).
const EU_CFG={
 el:{key:'el',short:'UEL',name:'Europa League',logo:'uel-white',sk:'es',pots:4,one:false,fshow:true,
  md:['09-10','10-08','10-22','11-05','11-26','12-10','01-21','01-28'],
  ko:[['po',1,'02-18'],['po',2,'02-25'],['r16',1,'03-11'],['r16',2,'03-18'],['qf',1,'04-08'],['qf',2,'04-15'],['sf',1,'04-29'],['sf',2,'05-06'],['f',1,'05-26']],
  dr:[['dlp','08-28'],['dpo','01-29'],['dko','02-26']],rd:['po','r16','qf','sf','f'],vid:'assets/v-el.mp4',intro:'assets/i-el.mp4'},
 ecl:{key:'ecl',short:'UECL',name:'Conference League',logo:'uecl-white',sk:'us',pots:6,one:false,fshow:true,
  md:['09-10','10-08','10-22','11-26','12-10','12-17'],
  ko:[['po',1,'02-18'],['po',2,'02-25'],['r16',1,'03-11'],['r16',2,'03-18'],['qf',1,'04-08'],['qf',2,'04-15'],['sf',1,'04-29'],['sf',2,'05-06'],['f',1,'05-19']],
  dr:[['dlp','08-28'],['dpo','01-29'],['dko','02-26']],rd:['po','r16','qf','sf','f'],vid:'assets/v-ecl.mp4',intro:'assets/i-ecl.mp4'}};
const CUP_INFO={pl:['FA Cup','cup-pl'],ll:['Copa del Rey','cup-ll'],de:['DFB-Pokal','cup-de'],it:['Coppa Italia','cup-it'],l1:['Coupe de France','cup-l1'],nl:['KNVB Beker','cup-nl']};
const CL_BASE={key:'cl',short:'UCL',name:CL_NAME,logo:CL_LOGO,sk:'cs',pots:4,one:false,fshow:true,md:CL_MD,ko:CL_KO,dr:CL_DRAWS,rd:CL_RD,vid:'assets/v-cl.mp4',intro:'assets/ucl-intro.mp4'};
// vagas por liga (depois dos classificados da Champions)
const EL_N={pl:3,ll:3,de:3,it:3,l1:3,nl:3},ECL_N={pl:2,ll:2,de:2,it:2,l1:2,nl:3};

let CUR_COMP=null,CFG_NOW=CL_BASE,VID_NEXT=null;const SWS=[];
function cfgApply(c){CFG_NOW=c;CL_MD=c.md;CL_KO=c.ko;CL_DRAWS=c.dr;CL_NAME=c.name;CL_LOGO=c.logo;CL_SK=c.sk;CL_POTS=c.pots;CL_KEY=c.key;CL_ONE=!!c.one;CL_FSHOW=!!c.fshow;CL_RD=c.rd}
function compCfg(key,C){if(key==='cl')return CL_BASE;return(C&&C.cfg)||EU_CFG[key]||CL_BASE}
function withCfg(c,fn){const p=CFG_NOW;cfgApply(c);try{return fn()}finally{cfgApply(p)}}
// usa a competição "key" no lugar da Champions enquanto fn roda
function withComp(L,key,fn){key=key||'cl';if(!L||CUR_COMP===key||(key==='cl'&&!CUR_COMP))return fn();
 const real=SWS.length?SWS[0].real:L.cl,C=key==='cl'?real:L[key];if(!C)return fn();
 const fr={L,cl:L.cl,key:CUR_COMP,cfg:CFG_NOW,real};SWS.push(fr);L.cl=C;cfgApply(compCfg(key,C));CUR_COMP=key;
 try{return fn()}finally{L.cl=fr.cl;CUR_COMP=fr.key;cfgApply(fr.cfg);SWS.pop()}}
const compsOn=L=>!!(L&&L.mode!=='ucl'&&L.cl&&(L.el||L.ecl));
const compKeys=L=>['el','ecl',...LG_KEYS.map(k=>'cup_'+k)].filter(k=>L[k]);
const compOfEv=e=>(e&&e.c)||'cl';
function compName(key,L){if(!key||key==='cl')return CL_BASE.name;const C=L&&L[key];return(C&&C.cfg&&C.cfg.name)||(EU_CFG[key]||{}).name||''}
function compLogo(key,L){if(!key||key==='cl')return CL_BASE.logo;const C=L&&L[key];return(C&&C.cfg&&C.cfg.logo)||(EU_CFG[key]||{}).logo||'ucl-white'}

/* ---------- textos: "Champions" vira o nome da competição ativa ---------- */
function compTxt(s,key){const nm=key.startsWith('cup_')?(CUP_INFO[key.slice(4)]||[''])[0]:(EU_CFG[key]||{}).name;if(!nm)return s;
 return s.replace(/Liga dos Campeões|Liga de Campeones|Ligue des champions|Champions[- ]League|Champions/g,nm).replace(/\bC1\b/g,key==='el'?'C3':key==='ecl'?'C4':nm)}
{const _t=t;t=function(k,...a){let ck=CUR_COMP;if(typeof k==='string'){const i=k.indexOf('@');if(i>0){ck=k.slice(i+1);k=k.slice(0,i)}}
 const s=_t(k,...a);return ck&&ck!=='cl'&&typeof s==='string'?compTxt(s,ck):s}}
{const _a=addNews;addNews=function(L,k,...a){if(CUR_COMP&&CUR_COMP!=='cl'&&typeof k==='string'&&!k.includes('@'))k+='@'+CUR_COMP;return _a(L,k,...a)}}
// o save nunca guarda a troca: a Champions volta ao lugar antes de gravar
{const _p=persist;persist=function(){if(!SWS.length)return _p();const f=SWS[0],cur=f.L.cl;f.L.cl=f.real;try{return _p()}finally{f.L.cl=cur}}}

/* ---------- vídeos: sorteio da fase de liga, sorteio do mata-mata e final ---------- */
function playVid(src,cb){const ov=$('uclv'),v=$('uclvid');if(!ov||!v||!src){cb();return}const old=v.getAttribute('src');
 let done=false,last=0;const fin=()=>{if(done)return;done=true;v.pause();ov.hidden=true;ov.onpointerdown=null;v.onended=null;v.onerror=null;v.setAttribute('src',old);v.load();cb()};
 v.setAttribute('src',src);v.load();ov.hidden=false;v.currentTime=0;v.muted=!S.sound;ov.onpointerdown=e=>{e.preventDefault();const n=performance.now();if(n-last<380)fin();last=n};v.onended=fin;v.onerror=fin;
 if(typeof musicFade==='function')try{musicFade()}catch(e){}
 const p=v.play();if(p&&p.catch)p.catch(()=>{v.muted=true;v.play().catch(fin)})}
{const _pi=playIntro;playIntro=function(cb){
 if(VID_NEXT){const k=VID_NEXT;VID_NEXT=null;const fr=SWS[SWS.length-1],ck=CUR_COMP;return playVid(compCfg(k,fr&&fr.L[k]).vid,fr?()=>withComp(fr.L,ck,cb):cb)}
 if(!CUR_COMP||CUR_COMP==='cl')return _pi(cb);const fr=SWS[SWS.length-1],ck=CUR_COMP,go=()=>withComp(fr.L,ck,cb);
 const src=CFG_NOW.intro;if(!src||S.uclIntro===false)return go();return playVid(src,go)}}
{const _pm=playMatch;playMatch=function(...a){if(CUR_COMP){const fr=SWS[SWS.length-1],ck=CUR_COMP;for(let i=a.length-1;i>=0;i--)if(typeof a[i]==='function'){const f=a[i];a[i]=(...r)=>withComp(fr.L,ck,()=>f(...r));break}}return _pm(...a)}}

/* ---------- classificados ---------- */
function lgTables(L){const tbs={};if(L.lg)tbs[L.lg]=table(L).map(r=>r.i);for(const k in L.ox||{})tbs[k]=table(L.ox[k]).map(r=>r.i);return tbs}
function euPick(L,clIds,tbs,cupW){const w=L.w,inCl=new Set(clIds),el=[],ecl=[];
 for(const k of LG_KEYS){let ord=(tbs&&tbs[k]&&tbs[k].length)?tbs[k].slice():LEAGUES[k].ids.slice().sort((a,b)=>clubStr(w,b)-clubStr(w,a));ord=ord.filter(i=>!inCl.has(i));
  let e=ord.slice(0,EL_N[k]),c=ord.slice(EL_N[k],EL_N[k]+ECL_N[k]);const cw=cupW&&cupW[k];
  // campeão da copa nacional vai à Europa League (o último da liga desce para a Conference)
  if(cw!=null&&!inCl.has(cw)&&!e.includes(cw)){c=c.filter(i=>i!==cw);c.unshift(e.pop());c=c.slice(0,ECL_N[k]);e.push(cw)}
  el.push(...e);ecl.push(...c)}
 const ot=OT.filter(i=>!inCl.has(i)).sort((a,b)=>clubStr(w,b)-clubStr(w,a));let j=0;while(el.length<36&&j<ot.length)el.push(ot[j++]);while(ecl.length<36&&j<ot.length)ecl.push(ot[j++]);
 return{el,ecl}}
function mkComp(L,key,ids){const cfg=EU_CFG[key];return withCfg(cfg,()=>{const C=newCL(L.season,ids,L.w);C.cfg=cfg;C.key=key;for(const e of C.ev)e.c=key;return C})}

/* ---------- copas nacionais: mata-mata em jogo único, prorrogação e pênaltis ---------- */
function cupDates(L,k){const busy=new Set(),add=d=>{for(const x of[-1,0,1])busy.add(isoAdd(d,x))};for(const d of L.dates||[])add(d);
 for(const C of[L.cl,L.el,L.ecl])if(C)for(const e of C.ev)if(!isDraw(e))add(e.d);
 // datas Fifa: as seleções jogam e os clubes param
 if(L.intl&&L.intl.wins)for(const W of L.intl.wins){let d=isoAdd(W.s,-1);while(d<=W.e){busy.add(d);d=isoAdd(d,1)}}
 const off=Math.max(0,LG_KEYS.indexOf(k))%3,win=[['r1','09-20','10-31'],['r16','11-01','12-22'],['qf','01-05','02-14'],['sf','02-16','04-12'],['f','05-09','05-29']];
 return win.map(([r,a,b])=>{let d=isoAdd(clD(L.season,a),off*7%14);const end=clD(L.season,b);let pick=null;
  while(d<=end){const wd=new Date(d+'T12:00:00Z').getUTCDay();if(wd>=2&&wd<=4&&!busy.has(d)){pick=d;break}d=isoAdd(d,1)}
  if(!pick){d=clD(L.season,a);while(d<=end){if(!busy.has(d)){pick=d;break}d=isoAdd(d,1)}}
  pick=pick||clD(L.season,b);add(pick);return[r,1,pick.slice(5)]})}
function mkCup(L,k){const[name,logo]=CUP_INFO[k]||[k,'ucl-white'];const cfg={key:'cup_'+k,short:t('tab_cup').toUpperCase(),name,logo,sk:'ks',pots:0,one:true,fshow:false,md:[],ko:cupDates(L,k),dr:[],rd:['r1','r16','qf','sf','f'],vid:null,intro:null};
 const ids=LEAGUES[k].ids.slice().sort((a,b)=>clubStr(L.w,b)-clubStr(L.w,a));
 return withCfg(cfg,()=>{const C=newCL(L.season,ids,L.w);C.cfg=cfg;C.key=cfg.key;C.lg=k;for(const e of C.ev)e.c=cfg.key;
  const n=Math.max(0,ids.length-16),low=shufA(ids.slice(ids.length-2*n));C.bye=ids.slice(0,ids.length-2*n);C.ko.r1=[];
  for(let i=0;i<low.length;i+=2)C.ko.r1.push({s:low[i],u:low[i+1]});
  if(!n){C.ko.r1=[];C.bye=ids.slice()}return C})}
function cupMakeRound(C,r){const i=CL_RD.indexOf(r),prev=C.ko[CL_RD[i-1]]||[];let W=prev.map(x=>x.w).filter(x=>x!=null);if(r==='r16')W=W.concat(C.bye||[]);
 W=shufA(W.slice());const o=[];for(let k=0;k+1<W.length;k+=2)o.push({s:W[k],u:W[k+1]});C.ko[r]=o}
// rodada sem jogos (todos com folga): passa direto
{const _mm=clMatchesOf;clMatchesOf=function(C,e){if(CL_ONE&&e.k==='r1'&&C.ko.r1&&!C.ko.r1.length)return[];return _mm(C,e)}}

/* ---------- criação junto com a temporada ---------- */
function compInit(L){if(!L||L.mode==='ucl'||!L.cl)return;const w=L.w,q=w.euq&&w.euq.s===L.season?w.euq:euPick(L,L.cl.teams,null,null);
 L.el=mkComp(L,'el',q.el);L.ecl=mkComp(L,'ecl',q.ecl);for(const k of LG_KEYS)L['cup_'+k]=mkCup(L,k)}
{const _nl=newLeague;newLeague=function(...a){const L=_nl(...a);try{compInit(L)}catch(e){console.error(e)}return L}}
{const _en=ensureLeagues;ensureLeagues=function(L){const r=_en(L);if(L&&L.mode==='liga'&&L.cl&&!L.el){compInit(L);const D=curDate(L);
  for(const k of compKeys(L))withComp(L,k,()=>{for(const e of L.cl.ev)if(e.d<D&&!e.done)clRunEvent(L,e,null,null)})}return r}}

/* ---------- a Champions "agregada": eventos, sorteios e rodadas de todas as competições ---------- */
{const _m=myClEv;myClEv=function(L){if(CUR_COMP||!compsOn(L))return _m(L);let best=_m(L);
 for(const k of compKeys(L)){const r=withComp(L,k,()=>_m(L));if(r&&(!best||r.e.d<best.e.d))best=r}return best}}
{const _d=myClDraw;myClDraw=function(L){if(CUR_COMP||!compsOn(L))return _d(L);let best=_d(L);
 const fin=k=>withComp(L,k,()=>{const e=clNextEv(L.cl);return e&&e.k==='f'&&clFinalShow(L,e)?e:null});
 const f0=fin('cl');if(f0&&(!best||f0.d<best.d))best=f0;
 for(const k of['el','ecl']){if(!L[k])continue;const e=withComp(L,k,()=>_d(L))||fin(k);if(e&&(!best||e.d<best.d))best=e}return best}}
{const _ct=clTick;clTick=function(L,D){_ct(L,D);if(CUR_COMP||!compsOn(L))return;for(const k of compKeys(L))withComp(L,k,()=>_ct(L,D))}}
{const _cf=clFinish;clFinish=function(L){if(!compsOn(L))return _cf(L);const done=L.cl&&L.cl.fin;_cf(L);if(done)return;const cupW={};
 for(const k of compKeys(L))withComp(L,k,()=>{const C=L.cl;if(C.fin)return;C.fin=1;for(const e of C.ev)if(!e.done){const ctx=clUserCtx(L);clRunEvent(L,e,null,ctx&&clMyMatch(C,e,ctx.club)?ctx:null);clNews(L,e)}
  if(C.lg)cupW[C.lg]=C.ch;else(L.w.euh=L.w.euh||[]).push({k,s:C.season,ch:C.ch})});
 const q=euPick(L,L.w.clq||[],lgTables(L),cupW);L.w.euq={s:L.season+1,...q};L.w.cuph=L.w.cuph||[];L.w.cuph.push({s:L.season,...cupW})}}

/* ---------- painéis e ações (troca a competição antes de chamar o código da Champions) ---------- */
{const _p=clMatchPanel;clMatchPanel=function(C,cm){return withComp(C.L,compOfEv(cm.e),()=>_p(C,cm))}}
{const _p=clDrawPanel;clDrawPanel=function(C,e){const k=compOfEv(e);return withComp(C.L,k,()=>e.k==='f'?finalPanel(C,e):_p(C,e))}}
{const _p=ACT.clPlay;ACT.clPlay=(...a)=>{if(HB.k==='ucl')return _p(...a);const C=hctx(),cm=C&&myClEv(C.L);if(!cm)return;const k=compOfEv(cm.e);
 if(cm.e.k==='f'&&compCfg(k,C.L[k]).vid)VID_NEXT=k;return withComp(C.L,k,()=>_p(...a))}}
{const _p=ACT.clSim;ACT.clSim=(...a)=>{if(HB.k==='ucl')return _p(...a);const C=hctx(),cm=C&&myClEv(C.L);if(!cm)return;return withComp(C.L,compOfEv(cm.e),()=>_p(...a))}}
{const _p=ACT.clDraw;ACT.clDraw=(...a)=>{if(HB.k==='ucl')return _p(...a);const C=hctx(),L=C&&C.L,e=L&&myClDraw(L);if(!e)return;const k=compOfEv(e),cfg=compCfg(k,L[k]);
 if(e.k==='f'){playVid(cfg.vid,()=>withComp(L,k,()=>{clRunEvent(L,e,null,null);clNews(L,e);persist();finalScreen(hctx(),e)}));return}
 const go=()=>withComp(L,k,()=>_p(...a));if((e.k==='dlp'||e.k==='dko')&&cfg.vid)playVid(cfg.vid,go);else go()}}
// final que o usuário não joga: painel e tela do campeão
function finalPanel(C,e){const L=C.L,T=L.cl.ko.f&&L.cl.ko.f[0];
 const vs=T?`<div class="vsx"><div class="tmx"><span class="crx">${chip(TEAMS[T.s])}</span><b>${TEAMS[T.s].s}</b></div><div class="mid">×</div><div class="tmx"><span class="crx">${chip(TEAMS[T.u])}</span><b>${TEAMS[T.u].s}</b></div></div>`:'';
 return pnl(null,`<div class="clh"><img src="logos/${CL_LOGO}.png" alt=""><div><b>${CL_NAME}</b><small>${t('cl_f')} · ${fmtD(e.d,{weekday:'short',day:'numeric',month:'long'})}</small></div></div>${vs}
  <p class="note">${t('finSub')}</p>${btn(t('finWatch'),'clDraw',{cls:'p big w mt-auto',ico:'play',af:true})}`,{cls:'grow clp'})}
function finalScreen(C,e){RER=null;const L=C.L;const k=compOfEv(e);withComp(L,k,()=>{const T=L.cl.ko.f&&L.cl.ko.f[0],m=T&&T.l1;if(!m){openHub(C.k,'home');return}const w=L.w;
 const sc=g=>`${pname(w,g.p)} ${g.m}'`,ga=m.ev.filter(g=>g.t===0).map(sc).join('<br>'),gb=m.ev.filter(g=>g.t===1).map(sc).join('<br>');
 const left=pnl(t('cl_f'),`<div class="finx"><div class="tmx ${T.w===m.a?'win':''}"><span class="crx">${chip(TEAMS[m.a])}</span><b>${tn(m.a)}</b><small>${ga||'&nbsp;'}</small></div>
  <div class="fsc"><b>${m.ga}–${m.gb}</b>${m.pa!=null?`<small>(${t('pensShort')} ${m.pa}–${m.pb})</small>`:''}</div>
  <div class="tmx ${T.w===m.b?'win':''}"><span class="crx">${chip(TEAMS[m.b])}</span><b>${tn(m.b)}</b><small>${gb||'&nbsp;'}</small></div></div>`,{cls:'grow'});
 const right=pnl(null,`<div class="champ"><img src="logos/${CL_LOGO}.png" alt=""><span class="crx">${chip(TEAMS[T.w])}</span><b>${t('finChamp',tn(T.w))}</b></div>`,{cls:'grow'});
 scr(layout({title:CL_NAME+' · '+t('cl_f'),back:'drawBack',stage:'g21',body:left+right}),{cls:'sub drawscr'})})}

/* ---------- abas Europa League, Conference League e Copa ---------- */
TI.ucl='<image href="logos/ucl-white.png" x="2" y="2" width="60" height="60"/>';
TI.uel='<image href="logos/uel-white.png" x="2" y="2" width="60" height="60"/>';
TI.uecl='<image href="logos/uecl-white.png" x="2" y="2" width="60" height="60"/>';
TI.cup='<image href="logos/cup-pl.png" x="2" y="2" width="60" height="60"/>';
Object.assign(TICO,{ucl:'ucl',uel:'uel',uecl:'uecl',cup:'cup'});
for(const k of['pc','mc','liga']){const a=TABS[k];for(const x of['cup','uecl','uel'])if(!a.includes(x))a.splice(a.indexOf('ucl')+1,0,x)}
function compTab(key){return C=>{const L=C.L,k=typeof key==='function'?key(L):key;if(!L||!L[k])return{b:pnl(null,`<p class="note">${t('clNotIn')}</p>`)};
 return withComp(L,k,()=>({b:clLists(C,L,C.club)}))}}
TABF.uel=compTab('el');TABF.uecl=compTab('ecl');TABF.cup=compTab(L=>'cup_'+(L.lg||lgOf(L.team)||'pl'));
{const _r=renderHub;renderHub=function(...a){try{const C=hctx();if(C&&C.L){const k=C.L.lg||lgOf(C.L.team)||'pl';TI.cup=`<image href="logos/${(CUP_INFO[k]||['','cup-pl'])[1]}.png" x="2" y="2" width="60" height="60"/>`}}catch(e){}return _r(...a)}}
// tabela da competição do dia (ou da próxima) na central
function compTable(L,cm){return withComp(L,compOfEv(cm.e),()=>clTable(L.cl))}

K('tab_uel','Europa','Europa','Europa','Europa','Europa','Europa');
K('tab_uecl','Conference','Conference','Conference','Conference','Conference','Conference');
K('tab_cup','Copa','Cup','Copa','Coupe','Coppa','Pokal');
K('cl_r1','1ª fase','1st round','1ª ronda','1er tour','1º turno','1. Runde');
K('finWatch','Assistir à final','Watch the final','Ver la final','Voir la finale','Guarda la finale','Finale ansehen');
K('finSub','Dia de decisão: veja a abertura e quem levanta a taça.','Final day: watch the opening and see who lifts the trophy.','Día de final: mira la apertura y quién levanta la copa.','Jour de finale : regarde le générique et le vainqueur.','Giorno della finale: guarda la sigla e chi alza la coppa.','Finaltag: Intro ansehen und den Sieger erleben.');
K('finChamp','{0} é campeão!','{0} are champions!','¡{0} campeón!','{0} sacré champion !','{0} campione!','{0} ist Sieger!');
K('pensShort','pên.','pens','pen.','t.a.b.','rig.','i.E.');

/* ---------- seleções: artilharia do ano (amistosos e jogos nas datas Fifa) ---------- */
{const _nf=natForm;natForm=function(L,ev,xis,rt){_nf(L,ev,xis,rt);const w=L.w,y=(ev.d||curDate(L)).slice(0,4),G=(w.ng=w.ng||{}),R=(G[y]=G[y]||{});
 for(const xi of xis)for(const id of xi||[]){if(id==null)continue;(R[id]=R[id]||[0,0,0])[0]++}
 for(const g of ev.res.ev){if(g.p!=null)(R[g.p]=R[g.p]||[1,0,0])[1]++;if(g.as!=null)(R[g.as]=R[g.as]||[1,0,0])[2]++}
 for(const k in G)if(+k<+y-2)delete G[k]}}
function natTop(w,y,kind,n){const R=(w.ng||{})[y]||{},rows=[];for(const id in R){const key=id==='me'?'me':+id;if(!w.pl[key])continue;const b=pbase(w,key),v=kind==='a'?R[id][2]:R[id][1];if(v<=0)continue;
  const ni=natIdx(b.nat);rows.push({id:key,v,ap:R[id][0],c:ni>=0?ni:w.pl[key].c,n:b.n})}
 rows.sort((x,y2)=>y2.v-x.v||x.ap-y2.ap);return rows.slice(0,n||20)}
K('natTop','Seleções · artilharia {0}','National teams · top scorers {0}','Selecciones · goleadores {0}','Sélections · buteurs {0}','Nazionali · marcatori {0}','Nationalteams · Torschützen {0}');
