/* ================= PARTE 25: ELIMINATÓRIAS DA COPA DO MUNDO =================
   Modo de jogo "Eliminatórias" (edição 2026 com o calendário real de 2023 a 2026, ou a de 2030) e, nas carreiras,
   as eliminatórias de 2030 nas datas Fifa de 2027 a 2030, valendo vaga na Copa do Mundo de 2030. */
const WQ_CONFS=['CONMEBOL','UEFA','CONCACAF','CAF','AFC','OFC'];
const WQ_COL={CONMEBOL:['#071d4a','#1f5fd1','#ffd23f'],UEFA:['#08133d','#2457e6','#7fd3ff'],CONCACAF:['#1a1a1a','#b3122d','#ffd23f'],CAF:['#06301a','#13884a','#ffd200'],
 AFC:['#062a47','#0a86bd','#f0c24b'],OFC:['#032e45','#0a7ea4','#8ff0ff'],IC:['#2c0a4d','#7b2cbf','#ffd166']};
const confOf=c=>(typeof NAT_CONF!=='undefined'&&NAT_CONF[c])||'UEFA';
const wqI=c=>natIdx(c);
function rrRounds(n,legs){const a=[...Array(n).keys()];if(n%2)a.push(-1);const R=[],m=a.length;
 for(let r=0;r<m-1;r++){const pr=[];for(let i=0;i<m/2;i++){const x=a[i],y=a[m-1-i];if(x<0||y<0)continue;pr.push((r+i)%2?[y,x]:[x,y])}R.push(pr);a.splice(1,0,a.pop())}
 return legs===2?R.concat(R.map(rd=>rd.map(([x,y])=>[y,x]))):R}
// datas Fifa das temporadas (as mesmas das convocações da carreira): índice 0–3 set/out, 4–5 nov, 6–7 mar
function wqSlot(S,i){const k=S-2026,W=i<4?INTL_WIN[0]:i<6?INTL_WIN[1]:INTL_WIN[2],j=i<4?i:i<6?i-4:i-6;return shiftY(W.m[j],k)}
const wqSlots=a=>a.map(([S,i])=>wqSlot(S,i));
const span=(S,a,b)=>{const o=[];for(let i=a;i<=b;i++)o.push([S,i]);return o};

/* ---------- as duas edições ---------- */
const WQ_ED={
 2026:{y:2026,hosts:['MEX','EUA','CAN'],stages:[
  {id:'sa',conf:'CONMEBOL',k:'rr',legs:2,groups:[['ARG','BRA','URU','COL','EQU','PAR','CHI','PER','BLV','VNZ']],
   dates:['2023-09-07','2023-09-12','2023-10-12','2023-10-17','2023-11-16','2023-11-21','2024-09-05','2024-09-10','2024-10-10','2024-10-15','2024-11-14','2024-11-19','2025-03-20','2025-03-25','2025-06-05','2025-06-10','2025-09-04','2025-09-09']},
  {id:'oc',conf:'OFC',k:'rr',legs:1,groups:[['NZL','FIJ','VAN','TGA'],['NCL','PNG','SOL','ASA']],dates:['2025-03-14','2025-03-17','2025-03-20']},
  {id:'ocko',conf:'OFC',k:'ko',dates:['2025-03-21','2025-03-24']},
  {id:'af',conf:'CAF',k:'rr',legs:2,groups:[['EGI','BFA','GBS','SLE','ETI','DJI'],['SEN','RDC','MTN','TOG','SDN','SSD'],['AFS','NGA','BNN','ZIM','RUA','LES'],['CMR','CPV','LBA','AGO','MRI','SWZ'],
   ['MAR','ZAM','TAN','NIG'],['CIV','GAB','QUE','GAM','BDI','SEY'],['ALG','MOZ','GUI','BOT','UGA','SOM'],['TUN','NAM','LBR','MWI','GEQ','STO'],['MLI','MAD','GHA','CMS','RCA','TCD']],
   dates:['2023-11-15','2023-11-19','2024-06-05','2024-06-10','2025-03-19','2025-03-24','2025-09-03','2025-09-08','2025-10-08','2025-10-13']},
  {id:'as',conf:'AFC',k:'rr',legs:2,groups:[['IRA','UZB','EAU','CAT','QUI','PRK'],['COR','JOR','IRQ','OMA','PLE','KUW'],['JAP','AUS','SAU','IDN','BHR','CHN']],
   dates:['2024-09-05','2024-09-10','2024-10-10','2024-10-15','2024-11-14','2024-11-19','2025-03-20','2025-03-25','2025-06-05','2025-06-10']},
  {id:'eu',conf:'UEFA',k:'rr',legs:2,groups:[['ALE','SVK','IRN','LUX'],['SUI','SUE','SVN','KOS'],['DIN','ESC','GRC','BLR'],['FRA','UCR','ISL','AZE'],['ESP','TUR','GEO','BUL'],['POR','HUN','IRL','ARM'],
   ['HOL','POL','FIN','LIT','MLT'],['AUT','BOS','ROU','CYP','SMR'],['NOR','ITA','ISR','EST','MDA'],['BEL','GLS','MAC','CAZ','LIE'],['ING','SRB','ABN','LET','ANR'],['CRO','TCH','MNE','FAR','GIB']],
   dates:{5:['2025-03-21','2025-03-24','2025-06-06','2025-06-09','2025-09-05','2025-09-08','2025-10-10','2025-10-13','2025-11-14','2025-11-17'],4:['2025-09-05','2025-09-08','2025-10-10','2025-10-13','2025-11-14','2025-11-17']}},
  {id:'nc',conf:'CONCACAF',k:'rr',legs:2,groups:[['PAN','SUR','GUA','SLV'],['JAM','CUR','TRI','BER'],['CRC','HON','HAI','NCA']],dates:['2025-09-05','2025-09-09','2025-10-10','2025-10-14','2025-11-13','2025-11-18']},
  {id:'as4',conf:'AFC',k:'rr',legs:1,dates:['2025-10-08','2025-10-11','2025-10-14']},
  {id:'afpo',conf:'CAF',k:'ko',dates:['2025-11-13','2025-11-16']},
  {id:'as5',conf:'AFC',k:'ko2',dates:['2025-11-13','2025-11-18']},
  {id:'eupo',conf:'UEFA',k:'ko',dates:['2026-03-26','2026-03-31']},
  {id:'ic',conf:'IC',k:'ko',dates:['2026-03-26','2026-03-31']}]},
 2030:{y:2030,hosts:['ESP','POR','MAR','ARG','PAR','URU'],stages:[
  {id:'sa',conf:'CONMEBOL',k:'rr',legs:2,groups:[['BRA','COL','EQU','CHI','PER','BLV','VNZ']],dates:wqSlots([...span(2027,0,7),...span(2028,0,5)])},
  {id:'af',conf:'CAF',k:'rr',legs:2,draw:{n:9},dates:wqSlots([...span(2027,4,7),...span(2028,0,5)])},
  {id:'as',conf:'AFC',k:'rr',legs:2,draw:{n:3,top:18},dates:wqSlots([...span(2027,4,7),...span(2028,0,5)])},
  {id:'eu',conf:'UEFA',k:'rr',legs:2,draw:{n:12},dates:{5:wqSlots([...span(2028,0,7),...span(2029,0,1)]),4:wqSlots([...span(2028,6,7),...span(2029,0,3)])}},
  {id:'nc',conf:'CONCACAF',k:'rr',legs:2,draw:{n:3,top:12},dates:wqSlots(span(2029,0,5))},
  {id:'oc',conf:'OFC',k:'rr',legs:1,groups:[['NZL','FIJ','VAN','TGA'],['NCL','PNG','SOL','ASA']],dates:wqSlots(span(2029,0,2))},
  {id:'ocko',conf:'OFC',k:'ko',dates:wqSlots(span(2029,4,5))},
  {id:'eupo',conf:'UEFA',k:'ko',dates:wqSlots(span(2029,4,5))},
  {id:'ic',conf:'IC',k:'ko',dates:wqSlots(span(2029,6,7))}]}};
const wqDef=(Q,id)=>WQ_ED[Q.ed].stages.find(s=>s.id===id);
// países-sede da Copa: depois de 2042 o ciclo recomeça na primeira sede (2046 = 2026, 2050 = 2030...) para sempre
{const base=Object.keys(WC_HOSTS).map(Number).sort((a,b)=>a-b),n=base.length;for(let y=base[n-1]+4;y<=3026;y+=4)WC_HOSTS[y]=WC_HOSTS[base[((y-base[0])/4)%n]].slice()}
// eliminatórias de qualquer Copa (2034 em diante): mesmas fases da de 2030 nas datas Fifa das 3 temporadas antes da Copa
function wqGen(y){const S=y-3,hosts=(WC_HOSTS[y]||[]).slice(),hc=c=>hosts.filter(x=>confOf(x)===c).length;
 const st=[{id:'sa',conf:'CONMEBOL',k:'rr',legs:2,draw:{n:1},dates:wqSlots([...span(S,0,7),...span(S+1,0,7),...span(S+2,0,1)])},
  {id:'af',conf:'CAF',k:'rr',legs:2,draw:{n:9},dates:wqSlots([...span(S,4,7),...span(S+1,0,5)])}];
 if(hc('CAF')===0)st.push({id:'afpo',conf:'CAF',k:'ko',dates:wqSlots(span(S+1,6,7))});
 st.push({id:'as',conf:'AFC',k:'rr',legs:2,draw:{n:3,top:18},dates:wqSlots([...span(S,4,7),...span(S+1,0,5)])},
  {id:'eu',conf:'UEFA',k:'rr',legs:2,draw:{n:12},dates:{5:wqSlots([...span(S+1,0,7),...span(S+2,0,1)]),4:wqSlots([...span(S+1,6,7),...span(S+2,0,3)]),6:wqSlots([...span(S+1,0,7),...span(S+2,0,1)])}},
  {id:'nc',conf:'CONCACAF',k:'rr',legs:2,draw:{n:3,top:12},dates:wqSlots(span(S+2,0,5))},
  {id:'oc',conf:'OFC',k:'rr',legs:1,draw:{n:2},dates:wqSlots(span(S+2,0,2))},
  {id:'ocko',conf:'OFC',k:'ko',dates:wqSlots(span(S+2,4,5))},
  {id:'eupo',conf:'UEFA',k:'ko',dates:wqSlots(span(S+2,4,5))},
  {id:'ic',conf:'IC',k:'ko',dates:wqSlots(span(S+2,6,7))});
 return{y,hosts,stages:st}}
for(let y=2034;y<=3026;y+=4)if(!WQ_ED[y])Object.defineProperty(WQ_ED,y,{configurable:true,enumerable:false,get(){const v=wqGen(y);Object.defineProperty(WQ_ED,y,{value:v,writable:true,configurable:true,enumerable:false});return v}});
// edição das eliminatórias que está rolando numa temporada (as 3 antes da Copa); null na temporada da Copa
function wqEdFor(s){const y=2026+4*Math.ceil((s+1-2026)/4);return y>2026&&y-3<=s&&s<=y-1?y:null}


/* ---------- montagem ---------- */
let WQ_SW=null;// força calculada pelo mundo do jogo (carreiras longas: as seleções mudam com os anos)
function wqStr(c){if(WQ_SW&&WQ_SW[c]!=null)return WQ_SW[c];const i=wqI(c);return i>=0?TEAMS[i].r:50}
function wqDraw(codes,n){const by=codes.slice().sort((a,b)=>wqStr(b)-wqStr(a)),G=Array.from({length:n},()=>[]);
 for(let p=0;p*n<by.length;p++){const pot=by.slice(p*n,p*n+n).sort(()=>rnd()-.5);pot.forEach((c,k)=>G[k].push(c))}return G}
function newWQ(ed,w){const E=WQ_ED[ed],Q={ed,fx:[],st:{},q:[],ic:[],out:{},done:false};let id=0;
 const all=SEL.map(i=>TEAMS[i].s).filter(c=>NAT_CODES.includes(c)&&!E.hosts.includes(c));
 WQ_SW=null;if(w){WQ_SW={};for(const c of all)try{WQ_SW[c]=natStrength(w,c)}catch(e){}}
 try{
 for(const S of E.stages){Q.st[S.id]={done:false,groups:null,paths:null};if(S.k!=='rr'||S.id==='as4')continue;
  let groups=S.groups;if(S.draw){let pool=all.filter(c=>confOf(c)===S.conf);if(S.draw.top)pool=pool.sort((a,b)=>wqStr(b)-wqStr(a)).slice(0,S.draw.top);groups=wqDraw(pool,S.draw.n)}
  groups=groups.map(g=>g.filter(c=>wqI(c)>=0));Q.st[S.id].groups=groups;
  groups.forEach((g,gi)=>{const R=rrRounds(g.length,S.legs),ds=Array.isArray(S.dates)?S.dates:S.dates[g.length]||S.dates[4];
   R.forEach((rd,ri)=>rd.forEach(([x,y])=>Q.fx.push({id:id++,st:S.id,g:gi,md:ri,a:g[x],b:g[y],d:ds[Math.min(ri,ds.length-1)],res:null})))})}
 Q.nid=id;for(const h of E.hosts)if(wqI(h)>=0){Q.q.push(h);Q.out[h]='host'}}finally{Q.sw=WQ_SW?Object.fromEntries(Object.entries(WQ_SW).map(([k,v])=>[k,Math.round(v*10)/10])):null;WQ_SW=null}return Q}
function wqAdd(Q,st,a,b,d,extra){const f={id:Q.nid++,st,g:null,md:0,a,b,d,res:null,...(extra||{})};Q.fx.push(f);return f}

/* ---------- tabelas ---------- */
function wqTable(Q,st,g){const S=Q.st[st];const teams=S.groups[g],R={};for(const c of teams)R[c]={c,j:0,v:0,e:0,d:0,gp:0,gc:0,p:0};
 for(const f of Q.fx){if(f.st!==st||f.g!==g||!f.res)continue;const A=R[f.a],B=R[f.b];if(!A||!B)continue;const{ga,gb}=f.res;
  A.j++;B.j++;A.gp+=ga;A.gc+=gb;B.gp+=gb;B.gc+=ga;if(ga>gb){A.v++;B.d++;A.p+=3}else if(gb>ga){B.v++;A.d++;B.p+=3}else{A.e++;B.e++;A.p++;B.p++}}
 return Object.values(R).sort((x,y)=>y.p-x.p||(y.gp-y.gc)-(x.gp-x.gc)||y.gp-x.gp||wqStr(y.c)-wqStr(x.c))}
// melhores entre grupos de tamanhos diferentes: pontos por jogo
const ppg=r=>r.j?r.p/r.j:0,gdpg=r=>r.j?(r.gp-r.gc)/r.j:0;
function wqBest(rows,n){return rows.slice().sort((x,y)=>ppg(y)-ppg(x)||gdpg(y)-gdpg(x)||wqStr(y.c)-wqStr(x.c)).slice(0,n)}
const wqStageFx=(Q,st)=>Q.fx.filter(f=>f.st===st);
const wqWinner=f=>{const r=f.res;if(!r)return null;if(r.ga!==r.gb)return r.ga>r.gb?f.a:f.b;return r.pa>r.pb?f.a:f.b};

/* ---------- avanço de fase ---------- */
function wqQual(Q,c,how){if(!Q.q.includes(c)){Q.q.push(c);Q.out[c]=how||'q'}}
function wqToIC(Q,c){if(!Q.ic.includes(c)){Q.ic.push(c);Q.out[c]='ic'}}
// caminhos de repescagem: semifinal (1×4 e 2×3) e final; com 3 times o cabeça de chave espera na final
function wqPaths(Q,st,paths){const S=Q.st[st],D=wqDef(Q,st);S.paths=paths;S.phase='sf';
 paths.forEach((p,pi)=>{if(p.length===4){wqAdd(Q,st,p[0],p[3],D.dates[0],{g:pi,ko:'sf'});wqAdd(Q,st,p[1],p[2],D.dates[0],{g:pi,ko:'sf'})}
  else if(p.length===3)wqAdd(Q,st,p[1],p[2],D.dates[0],{g:pi,ko:'sf'});else if(p.length===2)wqAdd(Q,st,p[0],p[1],D.dates[1]||D.dates[0],{g:pi,ko:'f'})})}
function wqKoStep(Q,st){const S=Q.st[st],D=wqDef(Q,st),fx=wqStageFx(Q,st);if(!S.paths||fx.some(f=>!f.res))return false;
 if(S.phase==='sf'){S.phase='f';S.paths.forEach((p,pi)=>{const sf=fx.filter(f=>f.g===pi&&f.ko==='sf').map(wqWinner);const t=p.length===3?[p[0],sf[0]]:p.length===4?sf:[];if(t.length===2)wqAdd(Q,st,t[0],t[1],D.dates[1],{g:pi,ko:'f'})});
  if(wqStageFx(Q,st).some(f=>!f.res))return false}
 S.done=true;S.win=S.paths.map((p,pi)=>{const f=wqStageFx(Q,st).filter(x=>x.g===pi&&x.ko==='f').pop();return f?wqWinner(f):p[0]});
 S.lose=S.paths.map((p,pi)=>{const f=wqStageFx(Q,st).filter(x=>x.g===pi&&x.ko==='f').pop();return f?(wqWinner(f)===f.a?f.b:f.a):null});return true}
function wqTwoLeg(Q,st){const fx=wqStageFx(Q,st);if(!fx.length||fx.some(f=>!f.res))return false;const[a,b]=fx,ga=a.res.ga+b.res.gb,gb=a.res.gb+b.res.ga;
 let w=ga>gb?a.a:gb>ga?a.b:null;if(w==null){if(b.res.pa==null){b.res.pa=3+((rnd()*3)|0);b.res.pb=b.res.pa+(rnd()<.5?-1:1)}w=b.res.pa>b.res.pb?b.a:b.b}
 Q.st[st].done=true;Q.st[st].win=[w];return true}
const rrDone=(Q,st)=>{const fx=wqStageFx(Q,st);return fx.length&&fx.every(f=>f.res)};
const seed=arr=>arr.slice().sort((a,b)=>wqStr(b)-wqStr(a));
// vagas da Copa (48): CONMEBOL 6, UEFA 16, CAF 9, AFC 8, CONCACAF 6, OFC 1 e 2 da repescagem mundial; o país-sede usa a vaga da confederação dele
function wqQuota(E){const h=c=>E.hosts.filter(x=>confOf(x)===c).length;return{sa:6-h('CONMEBOL'),eu:16-h('UEFA'),af:9-h('CAF'),as:8-h('AFC'),nc:6-h('CONCACAF')}}
// classificação entre grupos: todos os 1º colocados (por pontos por jogo), depois todos os 2º, depois os 3º...
function wqRank(T){const o=[];const n=Math.max(...T.map(t=>t.length));for(let k=0;k<n;k++)o.push(...wqBest(T.map(t=>t[k]).filter(Boolean),99));return o}
function wqResolve(Q){if(Q.done)return;const E=WQ_ED[Q.ed],y=Q.ed,S=Q.st,QT=wqQuota(E);let moved=true;WQ_SW=Q.sw||null;
 const tabs=st=>S[st].groups.map((g,gi)=>wqTable(Q,st,gi));
 try{while(moved){moved=false;
  // CONMEBOL: grupo único, ida e volta
  if(!S.sa.done&&rrDone(Q,'sa')){S.sa.done=moved=true;const tb=wqTable(Q,'sa',0),nq=QT.sa;tb.slice(0,nq).forEach(r=>wqQual(Q,r.c));if(tb[nq])wqToIC(Q,tb[nq].c)}
  // OFC: dois grupos, semifinal e final
  if(!S.oc.done&&rrDone(Q,'oc')){S.oc.done=moved=true;const A=wqTable(Q,'oc',0),B=S.oc.groups[1]?wqTable(Q,'oc',1):A;wqPaths(Q,'ocko',[[A[0].c,B[0].c,A[1].c,B[1].c].filter((c,i,a)=>c&&a.indexOf(c)===i)])}
  if(S.oc.done&&!S.ocko.done&&wqKoStep(Q,'ocko')){moved=true;wqQual(Q,S.ocko.win[0]);if(S.ocko.lose[0]!=null)wqToIC(Q,S.ocko.lose[0])}
  // CAF: 9 grupos; com as 9 vagas, os 4 melhores 2º colocados disputam a vaga na repescagem mundial
  if(!S.af.done&&rrDone(Q,'af')){S.af.done=moved=true;const T=tabs('af');
   if(S.afpo){T.forEach(t=>wqQual(Q,t[0].c));wqPaths(Q,'afpo',[seed(wqBest(T.map(t=>t[1]),4).map(r=>r.c))])}
   else{const W=wqBest(T.map(t=>t[0]),9);W.slice(0,QT.af).forEach(r=>wqQual(Q,r.c));if(W[QT.af])wqToIC(Q,W[QT.af].c)}}
  if(S.afpo&&S.af.done&&!S.afpo.done&&wqKoStep(Q,'afpo')){moved=true;wqToIC(Q,S.afpo.win[0])}
  // AFC: 3 grupos (2026 tem a 4ª e a 5ª fase de verdade)
  if(!S.as.done&&rrDone(Q,'as')){S.as.done=moved=true;const T=tabs('as');
   if(S.as4){T.forEach(t=>{wqQual(Q,t[0].c);wqQual(Q,t[1].c)});const p=seed([...T.map(t=>t[2].c),...T.map(t=>t[3].c)]);const G=[[p[0],p[3],p[4]],[p[1],p[2],p[5]]];S.as4.groups=G;
    G.forEach((g,gi)=>rrRounds(3,1).forEach((rd,ri)=>rd.forEach(([x,z])=>Q.fx.push({id:Q.nid++,st:'as4',g:gi,md:ri,a:g[x],b:g[z],d:wqDef(Q,'as4').dates[ri],res:null}))))}
   else{const R=wqRank(T);R.slice(0,QT.as).forEach(r=>wqQual(Q,r.c));if(R[QT.as])wqToIC(Q,R[QT.as].c)}}
  if(S.as4&&S.as.done&&!S.as4.done&&S.as4.groups&&rrDone(Q,'as4')){S.as4.done=moved=true;const A=wqTable(Q,'as4',0),B=wqTable(Q,'as4',1);wqQual(Q,A[0].c);wqQual(Q,B[0].c);
   const D=wqDef(Q,'as5');S.as5.paths=[[A[1].c,B[1].c]];wqAdd(Q,'as5',A[1].c,B[1].c,D.dates[0],{g:0,ko:'l1'});wqAdd(Q,'as5',B[1].c,A[1].c,D.dates[1],{g:0,ko:'l2'})}
  if(S.as5&&S.as4&&S.as4.done&&!S.as5.done&&wqTwoLeg(Q,'as5')){moved=true;wqToIC(Q,S.as5.win[0])}
  // UEFA: líderes dos grupos e repescagem com os melhores 2º (e 3º, se faltar) em caminhos de 4
  if(!S.eu.done&&rrDone(Q,'eu')){S.eu.done=moved=true;const T=tabs('eu'),W=wqBest(T.map(t=>t[0]),99),dir=Math.min(W.length,QT.eu);W.slice(0,dir).forEach(r=>wqQual(Q,r.c));
   const np=Math.max(0,QT.eu-W.length);
   if(np>0){const rest=wqRank(T.map(t=>t.slice(1))).slice(0,4*np),p=seed(rest.map(r=>r.c));wqPaths(Q,'eupo',Array.from({length:np},(_,k)=>[p[k],p[2*np-1-k],p[2*np+k],p[4*np-1-k]].filter(Boolean)))}
   else{S.eupo.done=true;S.eupo.win=[]}}
  if(S.eu.done&&!S.eupo.done&&wqKoStep(Q,'eupo')){moved=true;S.eupo.win.forEach(c=>wqQual(Q,c))}
  // CONCACAF: vagas por ordem (líderes, depois 2º, depois 3º) e os 2 seguintes na repescagem mundial
  if(!S.nc.done&&rrDone(Q,'nc')){S.nc.done=moved=true;const R=wqRank(tabs('nc'));R.slice(0,QT.nc).forEach(r=>wqQual(Q,r.c));R.slice(QT.nc,QT.nc+2).forEach(r=>wqToIC(Q,r.c))}
  // repescagem mundial: 6 times, os 2 mais fortes esperam na final
  const icReady=Q.ic.length>=6||(['sa','oc','ocko','af','as','nc'].every(k=>!S[k]||S[k].done)&&(!S.afpo||S.afpo.done)&&(!S.as5||S.as5.done));
  if(!S.ic.paths&&icReady&&Q.ic.length){const p=seed(Q.ic).slice(0,6);while(p.length<6)p.push(null);const P=[[p[0],p[3],p[4]].filter(Boolean),[p[1],p[2],p[5]].filter(Boolean)];wqPaths(Q,'ic',P);moved=true}
  if(S.ic.paths&&!S.ic.done&&wqKoStep(Q,'ic')){moved=true;S.ic.win.forEach(c=>wqQual(Q,c,'icq'))}}
 if(E.stages.every(s=>S[s.id].done||(s.k==='rr'&&!S[s.id].groups))){Q.done=true;for(const h of E.hosts)wqQual(Q,h,'host')}}finally{WQ_SW=null}}

/* ---------- simulação de um jogo ---------- */
let WQX={},WQXQ=null;const wqXReset=()=>{WQX={};WQXQ=null};
function wqXI(Q,w,c){if(WQXQ!==Q){WQXQ=Q;WQX={}}if(!WQX[c]){const sq=pickSquad(w,c,null).map(x=>x.id);WQX[c]=pickXI(w,wqI(c),NAT_FORM,{ids:sq})}return WQX[c]}
function wqPens(f){if(f.res.pa!=null||f.res.ga!==f.res.gb||!(f.ko==='sf'||f.ko==='f'))return;let a=0,b=0,i=0;while(true){if(rnd()<.76)a++;if(rnd()<.76)b++;i++;if(i>=5&&a!==b)break}f.res.pa=a;f.res.pb=b}
function wqSimFx(Q,w,f){const xa=wqXI(Q,w,f.a),xb=wqXI(Q,w,f.b);const r=simDetailed(w,wqI(f.a),wqI(f.b),{xiA:xa,xiB:xb,sk:'qs',neutral:Q.st[f.st]&&wqDef(Q,f.st).conf==='IC'});
 f.res={ga:r.ga,gb:r.gb,ev:r.ev.map(e=>({t:e.t,p:e.p,as:e.as,m:e.m}))};wqPens(f)}
// próximo jogo de uma seleção
const wqNextOf=(Q,c)=>Q.fx.filter(f=>!f.res&&(f.a===c||f.b===c)).sort((x,y)=>x.d<y.d?-1:1)[0]||null;
const wqNextDate=Q=>{let d=null;for(const f of Q.fx)if(!f.res&&(!d||f.d<d))d=f.d;return d};
// onde está a seleção (fase e posição)
function wqWhere(Q,c){const ks=['sa','oc','af','as','eu','nc','as4'].filter(k=>Q.st[k]&&Q.st[k].groups&&Q.st[k].groups.some(g=>g.includes(c)));const st=ks.pop();if(!st)return null;return{st,g:Q.st[st].groups.findIndex(gr=>gr.includes(c))}}

/* ---------- modo de jogo ---------- */
function newWqCamp(team,ed){const w=newWorld();const Q=newWQ(ed||2026);const C={mode:'wq',team,ed:ed||2026,w,Q,today:wqNextDate(Q),done:false,tab:'my',conf:null};return C}
const wqMe=C=>TEAMS[C.team].s;
const WQ_STN={sa:'wqSt_sa',oc:'wqSt_oc',ocko:'wqSt_ocko',af:'wqSt_af',afpo:'wqSt_afpo',as:'wqSt_as',as4:'wqSt_as4',as5:'wqSt_as5',eu:'wqSt_eu',eupo:'wqSt_eupo',nc:'wqSt_nc',ic:'wqSt_ic'};
const GLW='ABCDEFGHIJKL';
function wqStatus(C){const Q=C.Q,me=wqMe(C),o=Q.out[me];
 if(o==='host')return`<b>${t('wqHost')}</b>`;if(Q.q.includes(me))return`<b>${t(o==='icq'?'wqQualIc':'wqQual')}</b>`;
 const nx=wqNextOf(Q,me);if(!nx){if(Q.ic.includes(me)&&!Q.st.ic.done)return`<b>${t('wqToIc')}</b>`;return`<b class="out">${t('wqOut')}</b>`}
 const S=Q.st[nx.st];if(S.groups&&nx.g!=null&&WQ_STN[nx.st]&&wqDef(Q,nx.st).k==='rr'){const tb=wqTable(Q,nx.st,nx.g),p=tb.findIndex(r=>r.c===me)+1;return`${t(WQ_STN[nx.st])}${S.groups.length>1?' '+GLW[nx.g]:''} · <b>${t('cmpPos',p,tb[p-1].p)}</b>`}
 return`${t(WQ_STN[nx.st])} · <b>${t(nx.ko==='f'?'wqFinal':'wqSemi')}</b>`}
function wqRowsHTML(Q,st,g,me,zone){const tb=wqTable(Q,st,g);
 return tb.map((r,k)=>lrow([k+1,`${chip(TEAMS[wqI(r.c)])}${tn(wqI(r.c))}`,r.j,(r.gp-r.gc>0?'+':'')+(r.gp-r.gc),`<b>${r.p}</b>`],{cls:`${r.c===me?'me':''} ${zone?zone(k,tb.length):''}`})).join('')}
function wqZone(Q,st){const y=Q.ed;return(k,n)=>{if(st==='sa')return k<(y===2026?6:3)?'z1':k===(y===2026?6:3)?'z2':'';if(st==='eu')return k===0?'z1':k===1?'z2':'';if(st==='nc')return k===0||(y===2030&&k===1)?'z1':k===(y===2030?2:1)?'z2':'';
 if(st==='af')return k===0?'z1':(y===2026&&k===1)?'z2':'';if(st==='as')return k<2?'z1':k<(y===2026?4:3)?'z2':'';if(st==='oc')return k<2?'z2':'';if(st==='as4')return k===0?'z1':k===1?'z2':'';return''}}
function wqGroupBox(Q,st,g,me){const S=Q.st[st],gc='--gc:22px minmax(0,1fr) 22px 30px 30px';
 return`<div class="wqg ${S.groups[g].includes(me)?'mine':''}"><h4>${t(WQ_STN[st])}${S.groups.length>1?' · '+t('wqGroup')+' '+GLW[g]:''}</h4><div class="wqtb" style="${gc}">${lhead(['#',t('thTeam'),t('thP'),t('thGD'),t('thPts')])}${wqRowsHTML(Q,st,g,me,wqZone(Q,st))}</div></div>`}
function wqKoBox(Q,st,me){const S=Q.st[st];if(!S||!S.paths)return'';const fx=wqStageFx(Q,st);
 const rows=fx.map(f=>{const r=f.res,w=r?wqWinner(f):null;return`<div class="wqk ${f.a===me||f.b===me?'mine':''}"><small>${t(f.ko==='f'?'wqFinal':f.ko==='l1'?'leg1':f.ko==='l2'?'leg2':'wqSemi')} · ${fmtD(f.d,{day:'numeric',month:'short'})}</small>
  <span class="${w===f.a?'win':''}">${chip(TEAMS[wqI(f.a)])}${TEAMS[wqI(f.a)].s}</span><b>${r?`${r.ga}–${r.gb}${r.pa!=null?` <i>(${r.pa}–${r.pb})</i>`:''}`:'×'}</b><span class="${w===f.b?'win':''}">${TEAMS[wqI(f.b)].s}${chip(TEAMS[wqI(f.b)])}</span></div>`}).join('');
 const wait=S.paths.map(p=>p.length===3?`<div class="wqk wait"><small>${t('wqSeedWait')}</small><span>${chip(TEAMS[wqI(p[0])])}${TEAMS[wqI(p[0])].s}</span></div>`:'').join('');
 return`<div class="wqg ko"><h4>${t(WQ_STN[st])}</h4>${wait}${rows}</div>`}
function wqConfStages(Q,conf){return WQ_ED[Q.ed].stages.filter(s=>s.conf===conf&&Q.st[s.id]&&(Q.st[s.id].groups||Q.st[s.id].paths))}
function wqConfHTML(Q,conf,me){return wqConfStages(Q,conf).map(s=>s.k==='rr'?Q.st[s.id].groups.map((g,gi)=>wqGroupBox(Q,s.id,gi,me)).join(''):wqKoBox(Q,s.id,me)).join('')||`<p class="note">${t('wqWait')}</p>`}
function wqMyFx(Q,c){return Q.fx.filter(f=>f.a===c||f.b===c).sort((x,y)=>x.d<y.d?-1:1).map(f=>{const home=f.a===c,o=home?f.b:f.a,r=f.res;
 const sc=r?(home?`${r.ga}–${r.gb}`:`${r.gb}–${r.ga}`)+(r.pa!=null?` (${home?r.pa+'–'+r.pb:r.pb+'–'+r.pa})`:''):'–',w=r?wqWinner(f):null,cls=!r?'':w===c||(r.ga===r.gb&&r.pa==null)?(r.ga===r.gb&&r.pa==null?'d':'w'):'l';
 return lrow([fmtD(f.d,{day:'2-digit',month:'2-digit',year:'2-digit'}),`${chip(TEAMS[wqI(o)])}${tn(wqI(o))}`,home?t('hS'):t('aS'),`<b class="${cls}">${sc}</b>`],{cls:!r&&f===wqNextOf(Q,c)?'me':''})}).join('')}
function wqTopHTML(C){const w=C.w,rows=[];for(const id in w.pl){const d=w.pl[id],s=d.qs;if(!s||!s[1])continue;const key=id==='me'?'me':+id,b=pbase(w,key);rows.push({id:key,v:s[1],ap:s[0],n:b.n,nat:b.nat})}
 rows.sort((a,b)=>b.v-a.v||a.ap-b.ap);const gc='26px minmax(0,1fr) 30px 30px 40px';
 const items=rows.slice(0,60).map((r,i)=>{const T=TEAMS[wqI(r.nat)]||TEAMS[0];return lrow([i+1,`<span class="rkb">${bustSVG(plook(w,r.id),cmpKit(T),26)}</span><b class="rkn">${esc(r.n)}</b>`,chip(T),r.ap,`<b>${r.v}</b>`],{cls:`${r.nat===wqMe(C)?'me':''} ${i<3?'top'+(i+1):''}`})});
 return rows.length?`<div class="row cmpmh"><b>${t('wqTab_top')}</b></div><div class="wqlw" style="--gc:${gc}">${pgList('wqt',items,{col:true,head:lhead(['#',t('cmpPlayer'),'',t('thP'),t('cmpGS')])})}</div>`:`<p class="note">${t('cmpNoData')}</p>`}
function wqQualHTML(Q){const E=WQ_ED[Q.ed],by={};for(const c of Q.q){const k=Q.out[c]==='host'?'HOST':Q.out[c]==='icq'?'IC':confOf(c);(by[k]=by[k]||[]).push(c)}
 const sec=['HOST',...WQ_CONFS,'IC'].filter(k=>by[k]&&by[k].length).map(k=>`<div class="wqq"><h4>${k==='HOST'?t('wqHosts'):k==='IC'?t('wqSt_ic'):k} <i>${by[k].length}</i></h4><div class="wqqg">${by[k].map(c=>`<span>${chip(TEAMS[wqI(c)])}${tn(wqI(c))}</span>`).join('')}</div></div>`).join('');
 return`<div class="wqqh"><b>${Q.q.length}/48</b><small>${t('wqQualCount')}</small></div>${sec}`}
function wqHub(){const C=camp;if(!C||C.mode!=='wq')return menu();HB.k='wq';RER=wqHub;const Q=C.Q,me=wqMe(C),conf=confOf(me),col=WQ_COL[conf]||WQ_COL.UEFA,nx=wqNextOf(Q,me),nd=wqNextDate(Q);
 thApply(conf==='UEFA'?'cl':'wc');
 const logo=Q.ed===2026?`<img class="cmplg" src="logos/wc26.png" alt="">`:`<img class="cmplg wqtr" src="${trophyURL('wc','wc')}" alt="">`;
 let next='';if(nx){const home=nx.a===me,o=home?nx.b:nx.a;next=`<div class="cmpnx"><small>${t(nx.d===nd?'cmpNext':'wqNextMine')}</small><span>${chip(TEAMS[wqI(nx.a)])}<b>${TEAMS[wqI(nx.a)].s}</b><i>×</i><b>${TEAMS[wqI(nx.b)].s}</b>${chip(TEAMS[wqI(nx.b)])}<small>${fmtD(nx.d,{weekday:'short',day:'numeric',month:'short',year:'numeric'})}</small></span></div>`}
 const hero=`<div class="cmph wqh" style="--k1:${col[0]};--k2:${col[1]};--ka:${col[2]}"><span class="cmpbg"></span>${logo}<div class="cmpt"><small>${conf} · ${t('wqTitle',Q.ed)}</small><b>${tn(C.team)}</b><span class="cmpst">${wqStatus(C)}</span></div>${next}</div>`;
 const tab=C.tab||'my',tabs=['my','conf','top','q'].map(k=>`<button class="${tab===k?'sel':''}" data-act="wqTab" data-v="${k}">${t('wqTab_'+k)}</button>`).join('');
 let body='';
 if(tab==='my'){const wh=wqWhere(Q,me);let left='';
  const ko=['ic','eupo','afpo','ocko','as5'].find(k=>Q.st[k]&&Q.st[k].paths&&Q.st[k].paths.some(p=>p.includes(me)));
  if(ko)left=wqKoBox(Q,ko,me);else if(wh)left=wqGroupBox(Q,wh.st,wh.g,me);else left=`<p class="note">${t(Q.out[me]==='host'?'wqHostNote':'wqWait')}</p>`;
  body=`<section class="pnl wqm">${left}</section><section class="pnl wqf"><div class="row cmpmh"><b>${t('wqMyGames')}</b></div>${pgList('wqf',[wqMyFx(Q,me)],{gc:'62px minmax(0,1fr) 26px 64px'})}</section>`}
 else if(tab==='conf'){const cf=C.conf||conf,segs=[...WQ_CONFS,'IC'].map(k=>`<button class="${cf===k?'sel':''}" data-act="wqConf" data-v="${k}">${k==='IC'?t('wqSt_ic'):k}</button>`).join('');
  body=`<section class="pnl wqc"><div class="seg wqcs">${segs}</div><div class="wqcg">${wqConfHTML(Q,cf,me)}</div></section>`}
 else if(tab==='top')body=`<section class="pnl wqtp cmprl">${wqTopHTML(C)}</section>`;
 else body=`<section class="pnl wqql">${wqQualHTML(Q)}</section>`;
 let foot='';if(Q.done){const ok=Q.q.includes(me);foot=`<div class="wqend ${ok?'ok':'no'}"><b>${t(ok?'wqEndOk':'wqEndNo',tn(C.team),Q.ed)}</b>${ok?btn(t('wqPlayWc',Q.ed),'wqWc',{cls:'p big',ico:'play'}):''}${btn(t('wqNew'),'wqAgain',{cls:'big'})}</div>`}
 else if(nx&&nx.d===nd)foot=`<div class="row wqbt">${btn(t('play'),'wqPlay',{cls:'p big',ico:'play'})}${btn(t('simulate'),'wqSim',{cls:'big',ico:'sim'})}</div>`;
 else foot=`<div class="row wqbt">${btn(nd?t('wqAdvTo',fmtD(nx?nx.d:nd,{day:'numeric',month:'short',year:'numeric'})):t('wqAdv'),'wqGo',{cls:'p big w',ico:'cal'})}</div>`;
 scr(layout({title:t('wqName'),back:'modes',stage:'wqst',body:`<div class="wqx">${hero}<div class="seg wqtabs">${tabs}</div><div class="wqb wq-${tab}">${body}</div>${foot}</div>`}),{cls:'sub',keep:true})}
// avança: simula as datas até o próximo jogo da sua seleção (ou até o fim)
function wqSimDate(C,d,skip){const Q=C.Q;for(const f of Q.fx)if(!f.res&&f.d===d&&f!==skip)wqSimFx(Q,C.w,f);wqResolve(Q)}
ACT.wqGo=()=>{const C=camp,Q=C.Q,me=wqMe(C);let n=0;wqXReset();while(!Q.done&&n++<400){const d=wqNextDate(Q);if(!d)break;const nx=wqNextOf(Q,me);if(nx&&nx.d===d)break;wqSimDate(C,d);wqResolve(Q)}
 if(!wqNextDate(Q))wqResolve(Q);wqXReset();persist();wqHub()};
ACT.wqSim=()=>{const C=camp,Q=C.Q,me=wqMe(C),f=wqNextOf(Q,me);if(!f)return;wqSimFx(Q,C.w,f);wqSimDate(C,f.d);persist();
 const home=f.a===me,r=f.res,v={d:f.d,nat:true,a:wqI(home?f.a:f.b),b:wqI(home?f.b:f.a),ga:home?r.ga:r.gb,gb:home?r.gb:r.ga,pa:r.pa==null?null:home?r.pa:r.pb,pb:r.pb==null?null:home?r.pb:r.pa,
  goals:r.ev.map(e=>({t:(e.t===0)===home?0:1,m:e.m,nm:e.p!=null?pname(C.w,e.p):'',anm:e.as!=null?pname(C.w,e.as):''}))};
 resultScreen(v,null,()=>wqHub(),true)};
ACT.wqPlay=()=>{const C=camp,Q=C.Q,w=C.w,me=wqMe(C),f=wqNextOf(Q,me);if(!f)return;const home=f.a===me,mi=wqI(me),oi=wqI(home?f.b:f.a),oc=TEAMS[oi].s;
 const sqA=pickSquad(w,me,null),sqB=pickSquad(w,oc,null),nA=natNums(w,sqA,null),nB=natNums(w,sqB,null);
 const xa=pickXI(w,mi,NAT_FORM,{ids:sqA.map(x=>x.id)}),xb=pickXI(w,oi,NAT_FORM,{ids:sqB.map(x=>x.id)});
 const cards=(xi,nums)=>xi.map(id=>{const c=pcard(w,id);if(nums[id]!=null)c.num=nums[id];return c});
 const bench=(sq,xi,nums)=>sq.map(x=>x.id).filter(id=>!xi.includes(id)).sort((a,b)=>w.pl[b].o-w.pl[a].o).slice(0,9).map(id=>{const c=pcard(w,id);if(nums[id]!=null)c.num=nums[id];return c});
 const ko=f.ko==='sf'||f.ko==='f',lbl=t('wqTitle',Q.ed)+' · '+t(WQ_STN[f.st]);RER=null;
 playMatch(mi,oi,{knock:ko,form0:NAT_FORM,form1:NAT_FORM,lu0:cards(xa,nA),lu1:cards(xb,nB),benchA:bench(sqA,xa,nA),bench1:bench(sqB,xb,nB),pre:preFor(w,xa,xb,lbl,null,Q.ed-1)},r=>{
  const evs=r.goals.map(g=>({t:(g.t===0)===home?0:1,p:g.pid,as:g.apid,m:g.m}));
  f.res=home?{ga:r.ga,gb:r.gb,pa:r.pa,pb:r.pb,ev:evs}:{ga:r.gb,gb:r.ga,pa:r.pb,pb:r.pa,ev:evs};if(f.res.pa===undefined)f.res.pa=null;if(f.res.pb===undefined)f.res.pb=null;
  const rt={};try{for(const[pid,tm,st]of r.pst)rt[pid]=rateFromStats(w,pid,st,tm===0?r.ga:r.gb,tm===0?r.gb:r.ga)}catch(e){}
  try{applyResult(w,{a:f.a,b:f.b,ga:f.res.ga,gb:f.res.gb,ev:evs},home?[xa,xb]:[xb,xa],rt,'qs')}catch(e){}
  wqPens(f);wqSimDate(C,f.d,f);persist();resultScreen(r,null,()=>wqHub(),false)});M.back=()=>wqHub()};
ACT.wqTab=v=>{camp.tab=v;PGS.wqt=0;delete PGS['wqt@'];wqHub()};
ACT.wqConf=v=>{camp.conf=v;wqHub()};
ACT.wqAgain=()=>{SU.mode='wq';wqSetup()};
// depois de classificar: Copa do Mundo com as 48 seleções que passaram (sorteio dos grupos)
ACT.wqWc=()=>{const C=camp,Q=C.Q,w=C.w,codes=Q.q.slice(0,48);const groups=wcDrawGroups(w,codes,Q.ed).map(g=>g.map(c=>natIdx(c)));
 const W={mode:'wc',year:Q.ed,team:C.team,pro:null,groups,gm:[],ko:{},stage:'g1',ch:null,sc:{},as:{},sus:{},sq:{},num:{},news:[],done:false,res:{}};
 for(const g of groups)for(const i of g){const code=TEAMS[i].s,sq=pickSquad(w,code,null);W.sq[code]=sq.map(x=>x.id);W.num[code]=natNums(w,sq,null)}
 groups.forEach((g,gi)=>{const P=[[0,1,'g1'],[2,3,'g1'],[0,2,'g2'],[3,1,'g2'],[3,0,'g3'],[1,2,'g3']];W.gm[gi]=P.map(([x,y,md])=>({a:g[x],b:g[y],md,res:null}))});
 W.w=w;camp=W;persist();wcHub()};

/* ---------- tela de início do modo ---------- */
function wqNations(ed){const H=WQ_ED[ed].hosts;return SEL.filter(i=>NAT_CODES.includes(TEAMS[i].s)&&!H.includes(TEAMS[i].s)).sort((a,b)=>TEAMS[b].r-TEAMS[a].r)}
function wqSetup(){RER=wqSetup;const ed=SU.wqEd||2026,L=wqNations(ed);if(!L.includes(SU.team))SU.team=L.includes(natIdx('BRA'))?natIdx('BRA'):L[0];
 const me=TEAMS[SU.team].s,conf=confOf(me),warn=camp&&!camp.done?`<p class="note">${t('replaceWarn')}</p>`:'';
 const eds=[2026,2030].map(y=>`<button class="${ed===y?'sel':''}" data-act="wqEd" data-v="${y}">${t('wqEd_'+y)}</button>`).join('');
 const mid=pnl(t('matchSettings'),`<div class="seg">${eds}</div><p class="note wqen">${t('wqEdNote_'+ed)}</p><div class="wqcf"><span>${t('wqConf')}</span><b>${conf}</b></div>${diffSpins()}${warn}
  <button class="btn p big w mt-auto" data-act="wqStart" autofocus>${ico('play')}<span class="tx">${t('start')}</span><span class="chev">›</span></button>`,{cls:'fill'});
 scr(layout({title:t('wqName'),back:'modes',stage:'g2',body:teamCard(SU.team,t('yourTeam'),'wqSpin','wqPick')+mid}),{cls:'sub'})}
ACT.wqEd=v=>{SU.wqEd=+v;wqSetup()};
ACT.wqSpin=v=>{const L=wqNations(SU.wqEd||2026);SU.team=cyc(L,SU.team,+v);wqSetup()};
ACT.wqPick=()=>openPicker({title:t('yourTeam'),list:wqNations(SU.wqEd||2026),sel:SU.team,dis:-1,back:wqSetup,cb:i=>{SU.team=i;wqSetup()}});
ACT.wqStart=()=>{camp=newWqCamp(SU.team,SU.wqEd||2026);persist();wqHub()};
ACT.mWq=()=>{if(camp&&camp.mode==='wq'&&!camp.Q.done)wqHub();else{SU.mode='wq';wqSetup()}};
{const _h=hub;hub=function(){if(camp&&camp.mode==='wq')return wqHub();return _h()}}
ACT.modes=()=>fScreen(t('modes'),'menu',[
 {act:'mLiga',c:'#8b5cf6',c2:'#1e1147',art:artImg('liga'),b:t('leagues'),s:t('leaguesSub'),badge:camp&&camp.mode==='liga'&&!camp.done?t('inProgress'):''},
 {act:'mUcl',c:'#2563eb',c2:'#071a4a',art:artImg('ucl'),b:'Champions League',s:t('uclSub'),badge:camp&&camp.mode==='ucl'&&!camp.done?t('inProgress'):''},
 {act:'mCopa',c:'#f5c518',c2:'#5a3d00',art:artImg('copa'),b:t('wcName'),s:t('wcSub'),badge:camp&&camp.mode==='wc'&&!camp.done?t('inProgress'):''},
 {act:'mWq',c:'#12804f',c2:'#04140d',cls:'mwq',art:`<span class="wqart"><img src="logos/wc26.png" alt=""><i></i></span>`,b:t('wqName'),s:t('wqSub'),badge:camp&&camp.mode==='wq'&&!camp.Q.done?t('inProgress'):''}]);

/* ---------- carreiras: eliminatórias de 2030 nas datas Fifa ---------- */
function wqCareer(L){const w=L.w;if(!w)return null;const ed=wqEdFor(L.season);if(!ed)return w.wq||null;
 if(w.wq&&w.wq.ed!==ed){w.wqA=w.wqA||{};w.wqA[w.wq.ed]={q:w.wq.q.slice(),done:w.wq.done};w.wq=null}
 if(!w.wq)w.wq=newWQ(ed,w);return w.wq}
// na convocação de cada janela entram os jogos das eliminatórias (no lugar dos amistosos de quem joga)
function wqInject(L,wi){const Q=wqCareer(L);if(!Q||Q.done)return;const I=L.intl,W=I.wins[wi];if(!W)return;wqResolve(Q);
 const ds=new Set(W.m);for(const f of Q.fx){if(f.inj||f.res||!ds.has(f.d))continue;const a=wqI(f.a),b=wqI(f.b);if(a<0||b<0)continue;
  I.ev=I.ev.filter(e=>!(e.d===f.d&&!e.q&&(e.a===a||e.b===a||e.a===b||e.b===b)));I.ev.push({d:f.d,w:wi,a,b,res:null,q:f.id});f.inj=1}
 I.ev.sort((x,y)=>x.d<y.d?-1:x.d>y.d?1:0)}
// datas que já passaram sem o jogo (carreira começou no meio): simula
function wqCatchUp(L,D){const Q=wqCareer(L);if(!Q||Q.done)return;let n=0;wqXReset();
 for(const f of Q.fx)if(!f.res&&!f.inj&&f.d<D){wqSimFx(Q,L.w,f);n++}if(n)wqResolve(Q)}
function wqSync(L){const Q=L.w&&L.w.wq;if(!Q||!L.intl)return;let ch=false;
 for(const e of L.intl.ev){if(e.q==null||!e.res)continue;const f=Q.fx.find(x=>x.id===e.q);if(!f||f.res)continue;
  f.res={ga:e.res.ga,gb:e.res.gb,pa:null,pb:null,ev:(e.res.ev||[]).map(x=>({t:x.t,p:x.p,as:x.as,m:x.m}))};wqPens(f);ch=true}
 if(ch)wqResolve(Q)}
{const _cu=callUps;callUps=function(L,wi){try{wqInject(L,wi)}catch(e){console.error(e)}return _cu(L,wi)}}
{const _wt=worldTick;worldTick=function(L,D){try{if(L&&L.w&&wqEdFor(L.season)){wqCareer(L);wqCatchUp(L,D)}}catch(e){console.error(e)}const r=_wt(L,D);try{wqSync(L)}catch(e){console.error(e)}return r}}
// jogo da seleção do jogador nas eliminatórias: nome da fase na tela de apresentação
{const _np=ACT.natPlay;ACT.natPlay=(...a)=>{try{const L=pc.lg,ev=myNatEv(L);if(ev&&ev.q!=null&&L.w.wq){const f=L.w.wq.fx.find(x=>x.id===ev.q);if(f){const _pf=preFor,ED=L.w.wq.ed;preFor=(w,xa,xb,lab,...r)=>{preFor=_pf;return _pf(w,xa,xb,t('wqTitle',ED)+' · '+t(WQ_STN[f.st]),...r)}}}}catch(e){}return _np(...a)}}
{const _rh=renderHub;renderHub=function(...a){try{const C=hctx();if(C&&C.L&&C.L.w&&C.L.w.wq)wqSync(C.L)}catch(e){}return _rh(...a)}}
// Copa de 2030 na carreira: os 48 que se classificaram
{const _wc=wcCodes;wcCodes=function(w,year){const Q=w&&w.wq&&w.wq.ed===year?w.wq:null,A=w&&w.wqA&&w.wqA[year];let c=Q&&Q.done?Q.q.slice(0,48):A&&A.done?A.q.slice(0,48):null;
 if(c&&c.length>=40){if(c.length<48){const rest=NAT_CODES.filter(x=>!c.includes(x)).sort((a,b)=>wqStr(b)-wqStr(a));while(c.length<48&&rest.length)c.push(rest.shift())}return c}return _wc(w,year)}}
// aba da seleção: grupo das eliminatórias da sua seleção
{const _tn=TABF.nat;if(_tn)TABF.nat=C=>{const r=_tn(C);try{const w=C.w,Q=w&&w.wq,code=C.k==='pc'?pbase(w,'me').nat:null;if(!Q||!code)return r;wqSync(C.L);
 const wh=wqWhere(Q,code),ko=['ic','eupo','ocko'].find(k=>Q.st[k]&&Q.st[k].paths&&Q.st[k].paths.some(p=>p.includes(code)));
 const box=Q.out[code]==='host'?`<p class="note">${t('wqHostNote')}</p>`:ko?wqKoBox(Q,ko,code):wh?wqGroupBox(Q,wh.st,wh.g,code):`<p class="note">${t('wqWait')}</p>`;
 const st=Q.q.includes(code)?`<span class="tag up">${t('wqQual')}</span>`:Q.done?`<span class="tag dn">${t('wqOut')}</span>`:'';
 return{...r,b:r.b+pnl(t('wqTitle',Q.ed),`<div class="wqnat">${st}${box}</div>`,{cls:'wqnp'})}}catch(e){console.error(e);return r}}}
// "Outras competições": eliminatórias da Copa (quando estão em andamento ou acabaram)
{const _ol=cmpOthersPage;cmpOthersPage=function(C){const h=_ol(C);try{const Q=C.w&&C.w.wq;if(!Q)return h;const col=WQ_COL.IC;
 const card=`<button class="cmo cmp-wq" data-act="wqCmp" style="--k1:${col[0]};--k2:${col[1]};--ka:${col[2]}"><img src="${trophyURL('wc','wc')}" alt=""><span class="cmot"><small>FIFA · ${t('wqConfAll')}</small><b>${t('wqTitle',Q.ed)}</b><em><span>${Q.q.length}/48 ${t('wqQualShort')}</span></em></span></button>`;
 return h.replace('<div class="cmos"><h4>'+t('cmpCupsUe')+'</h4><div class="cmog">','<div class="cmos"><h4>'+t('cmpCupsUe')+'</h4><div class="cmog">'+card)}catch(e){return h}}}
ACT.wqCmp=()=>{HB.cmpV='wq';renderHub()};
{const _tc=TABF.cmp;TABF.cmp=C=>{if(HB.cmpV!=='wq')return _tc(C);const Q=C.w&&C.w.wq;if(!Q){HB.cmpV='main';return _tc(C)}wqSync(C.L);const cf=HB.wqConf||'CONMEBOL',me=C.k==='pc'?pbase(C.w,'me').nat:null,col=WQ_COL[cf]||WQ_COL.IC;
 const segs=[...WQ_CONFS,'IC','Q'].map(k=>`<button class="${cf===k?'sel':''}" data-act="wqCmpConf" data-v="${k}">${k==='IC'?t('wqSt_ic'):k==='Q'?t('wqTab_q'):k}</button>`).join('');
 const head=`<div class="bar cmpbar"><button class="back bk2" data-act="wqCmpBack"><span class="bkar">‹</span><span class="bktx">${t('back')}</span></button></div>`;
 return{st:'cmpstage',b:`<div class="cmpx" style="--k1:${col[0]};--k2:${col[1]};--ka:${col[2]}"><div class="cmph"><span class="cmpbg"></span><img class="cmplg wqtr" src="${trophyURL('wc','wc')}" alt=""><div class="cmpt"><small>FIFA · ${t('wqConfAll')}</small><b>${t('wqTitle',Q.ed)}</b><span class="cmpst">${Q.q.length}/48 ${t('wqQualShort')}</span></div>${head}</div>
  <section class="pnl wqc"><div class="seg wqcs">${segs}</div><div class="wqcg">${cf==='Q'?wqQualHTML(Q):wqConfHTML(Q,cf,me)}</div></section></div>`}}}
ACT.wqCmpConf=v=>{HB.wqConf=v;renderHub(true)};
ACT.wqCmpBack=()=>{HB.cmpV='oth';renderHub()};
{const _sb=window.sgBack;window.sgBack=function(){try{if(HB.tab==='cmp'&&HB.cmpV==='wq'&&document.querySelector('#ui .scr.hub')){ACT.wqCmpBack();return true}}catch(e){}return _sb?_sb():false}}

[['wqName','Eliminatórias','Qualifiers','Eliminatorias','Éliminatoires','Qualificazioni','Qualifikation'],
 ['wqSub','O caminho até a Copa do Mundo','The road to the World Cup','El camino al Mundial','La route vers la Coupe du monde','La strada verso i Mondiali','Der Weg zur WM'],
 ['wqTitle','Eliminatórias da Copa {0}','{0} World Cup qualifiers','Eliminatorias Mundial {0}','Éliminatoires CM {0}','Qualificazioni Mondiali {0}','WM-Qualifikation {0}'],
 ['wqEd_2026','Copa 2026 (2023–2026)','2026 World Cup (2023–2026)','Mundial 2026 (2023–2026)','CM 2026 (2023–2026)','Mondiali 2026 (2023–2026)','WM 2026 (2023–2026)'],
 ['wqEd_2030','Copa 2030 (2027–2030)','2030 World Cup (2027–2030)','Mundial 2030 (2027–2030)','CM 2030 (2027–2030)','Mondiali 2030 (2027–2030)','WM 2030 (2027–2030)'],
 ['wqEdNote_2026','Grupos e datas reais: América do Sul de set/2023 a set/2025, Europa em 2025, repescagens em março de 2026. EUA, México e Canadá são sedes.','Real groups and dates: South America Sep 2023–Sep 2025, Europe in 2025, play-offs in March 2026. USA, Mexico and Canada host.','Grupos y fechas reales: Sudamérica sep/2023–sep/2025, Europa en 2025, repechajes en marzo de 2026.','Groupes et dates réels : Amérique du Sud 2023–2025, Europe en 2025, barrages en mars 2026.','Gironi e date reali: Sudamerica 2023–2025, Europa nel 2025, spareggi a marzo 2026.','Echte Gruppen und Termine: Südamerika 2023–2025, Europa 2025, Play-offs im März 2026.'],
 ['wqEdNote_2030','Começa em setembro de 2027. Espanha, Portugal, Marrocos, Argentina, Paraguai e Uruguai já estão na Copa; grupos sorteados por força.','Starts in September 2027. Spain, Portugal, Morocco, Argentina, Paraguay and Uruguay are already in; groups drawn by strength.','Empieza en septiembre de 2027. España, Portugal, Marruecos, Argentina, Paraguay y Uruguay ya están clasificados.','Commence en septembre 2027. Espagne, Portugal, Maroc, Argentine, Paraguay et Uruguay déjà qualifiés.','Inizia a settembre 2027. Spagna, Portogallo, Marocco, Argentina, Paraguay e Uruguay già qualificati.','Beginnt im September 2027. Spanien, Portugal, Marokko, Argentinien, Paraguay und Uruguay sind gesetzt.'],
 ['wqConf','Confederação','Confederation','Confederación','Confédération','Confederazione','Konföderation'],['wqConfAll','todas as confederações','all confederations','todas las confederaciones','toutes les confédérations','tutte le confederazioni','alle Konföderationen'],
 ['wqTab_my','Minha seleção','My team','Mi selección','Mon équipe','La mia nazionale','Mein Team'],['wqTab_conf','Confederações','Confederations','Confederaciones','Confédérations','Confederazioni','Konföderationen'],
 ['wqTab_top','Artilharia','Top scorers','Goleadores','Buteurs','Marcatori','Torjäger'],['wqTab_q','Classificados','Qualified','Clasificados','Qualifiés','Qualificate','Qualifiziert'],
 ['wqSt_sa','Eliminatórias Sul-Americanas','South American qualifiers','Eliminatorias Sudamericanas','Éliminatoires sud-américaines','Qualificazioni sudamericane','Südamerika-Qualifikation'],
 ['wqSt_eu','Eliminatórias Europeias','European qualifiers','Eliminatorias europeas','Éliminatoires européennes','Qualificazioni europee','Europa-Qualifikation'],
 ['wqSt_eupo','Repescagem europeia','European play-offs','Repechaje europeo','Barrages européens','Spareggi europei','Europa-Play-offs'],
 ['wqSt_nc','Eliminatórias da Concacaf','Concacaf qualifiers','Eliminatorias de Concacaf','Éliminatoires de la Concacaf','Qualificazioni Concacaf','Concacaf-Qualifikation'],
 ['wqSt_af','Eliminatórias Africanas','African qualifiers','Eliminatorias africanas','Éliminatoires africaines','Qualificazioni africane','Afrika-Qualifikation'],
 ['wqSt_afpo','Repescagem africana','African play-offs','Repechaje africano','Barrages africains','Spareggi africani','Afrika-Play-offs'],
 ['wqSt_as','Eliminatórias Asiáticas · 3ª fase','Asian qualifiers · round 3','Eliminatorias asiáticas · 3ª fase','Éliminatoires asiatiques · 3e tour','Qualificazioni asiatiche · 3º turno','Asien-Qualifikation · Runde 3'],
 ['wqSt_as4','Eliminatórias Asiáticas · 4ª fase','Asian qualifiers · round 4','Eliminatorias asiáticas · 4ª fase','Éliminatoires asiatiques · 4e tour','Qualificazioni asiatiche · 4º turno','Asien-Qualifikation · Runde 4'],
 ['wqSt_as5','Repescagem asiática','Asian play-off','Repechaje asiático','Barrage asiatique','Spareggio asiatico','Asien-Play-off'],
 ['wqSt_oc','Eliminatórias da Oceania','Oceania qualifiers','Eliminatorias de Oceanía','Éliminatoires d’Océanie','Qualificazioni Oceania','Ozeanien-Qualifikation'],
 ['wqSt_ocko','Oceania · mata-mata','Oceania · knockouts','Oceanía · eliminatoria','Océanie · phase finale','Oceania · eliminazione','Ozeanien · K.-o.-Runde'],
 ['wqSt_ic','Repescagem mundial','Inter-confederation play-offs','Repechaje intercontinental','Barrages intercontinentaux','Spareggi intercontinentali','Interkontinentale Play-offs'],
 ['wqGroup','Grupo','Group','Grupo','Groupe','Girone','Gruppe'],['wqSemi','semifinal','semi-final','semifinal','demi-finale','semifinale','Halbfinale'],['wqFinal','final','final','final','finale','finale','Finale'],
 ['wqSeedWait','Cabeça de chave: espera na final','Seeded: waits in the final','Cabeza de serie: espera en la final','Tête de série : attend en finale','Testa di serie: aspetta in finale','Gesetzt: wartet im Finale'],
 ['wqQual','Classificado para a Copa!','Qualified for the World Cup!','¡Clasificado al Mundial!','Qualifié pour la Coupe du monde !','Qualificato ai Mondiali!','Für die WM qualifiziert!'],
 ['wqQualIc','Classificado pela repescagem!','Qualified through the play-offs!','¡Clasificado por el repechaje!','Qualifié via les barrages !','Qualificato agli spareggi!','Über die Play-offs qualifiziert!'],
 ['wqToIc','Na repescagem mundial','In the inter-confederation play-offs','En el repechaje','En barrages intercontinentaux','Agli spareggi intercontinentali','In den Play-offs'],
 ['wqOut','Eliminado','Eliminated','Eliminado','Éliminé','Eliminato','Ausgeschieden'],
 ['wqHost','País-sede: já está na Copa','Host: already in the World Cup','Sede: ya está en el Mundial','Pays hôte : déjà qualifié','Paese ospitante: già qualificato','Gastgeber: bereits dabei'],
 ['wqHostNote','País-sede: a seleção já está garantida na Copa do Mundo e não joga as eliminatórias.','Host nation: already in the World Cup, no qualifiers.','País sede: ya clasificado, no juega eliminatorias.','Pays hôte : déjà qualifié, pas d’éliminatoires.','Paese ospitante: già qualificato.','Gastgeber: ohne Qualifikation dabei.'],
 ['wqHosts','Países-sede','Hosts','Sedes','Pays hôtes','Paesi ospitanti','Gastgeber'],['wqWait','Esta fase ainda não começou.','This stage has not started yet.','Esta fase aún no empezó.','Cette phase n’a pas encore commencé.','Questa fase non è ancora iniziata.','Diese Phase hat noch nicht begonnen.'],
 ['wqMyGames','Jogos da seleção','Team fixtures','Partidos','Matchs','Partite','Spiele'],['wqNextMine','Próximo jogo da seleção','Team’s next match','Próximo partido','Prochain match','Prossima partita','Nächstes Spiel'],
 ['wqAdvTo','Avançar até {0}','Advance to {0}','Avanzar hasta {0}','Avancer au {0}','Avanza al {0}','Bis {0} vorspulen'],['wqAdv','Avançar','Advance','Avanzar','Avancer','Avanza','Weiter'],
 ['wqQualCount','seleções classificadas','teams qualified','selecciones clasificadas','équipes qualifiées','squadre qualificate','qualifizierte Teams'],['wqQualShort','classificadas','qualified','clasificadas','qualifiées','qualificate','qualifiziert'],
 ['wqEndOk','{0} está na Copa do Mundo de {1}!','{0} are going to the {1} World Cup!','¡{0} va al Mundial {1}!','{0} va à la Coupe du monde {1} !','{0} va ai Mondiali {1}!','{0} fährt zur WM {1}!'],
 ['wqEndNo','{0} ficou fora da Copa de {1}.','{0} missed the {1} World Cup.','{0} se quedó fuera del Mundial {1}.','{0} manque la Coupe du monde {1}.','{0} manca i Mondiali {1}.','{0} verpasst die WM {1}.'],
 ['wqPlayWc','Jogar a Copa {0}','Play the {0} World Cup','Jugar el Mundial {0}','Jouer la CM {0}','Gioca i Mondiali {0}','WM {0} spielen'],['wqNew','Novas eliminatórias','New qualifiers','Nuevas eliminatorias','Nouveaux éliminatoires','Nuove qualificazioni','Neue Qualifikation']].forEach(a=>K(...a));
// nomes das seleções novas (pt do arquivo; inglês a partir do nome do escudo)
for(const[s,n,, , ,logo]of(typeof NAT2!=='undefined'?NAT2:[]))if(!DICT['n_'+s]){const en=logo.replace(/-national-team$/,'').split('-').map(w=>w==='and'||w==='of'?w:w[0].toUpperCase()+w.slice(1)).join(' ');K('n_'+s,n,en)}
// convocação: índice de jogadores por nacionalidade (agora são ~200 seleções)
{const _np=natPool;let IX=null,IXW=null,IXN=0;natPool=function(w,code){const n=Object.keys(w.pl).length;
 if(IXW!==w||IXN!==n){IXW=w;IXN=n;IX={};for(const id in w.pl){const k=id==='me'?'me':+id,c=pbase(w,k).nat;(IX[c]=IX[c]||[]).push(k)}}
 return(IX[code]||[]).filter(k=>{const d=w.pl[k];return d&&d.c!==-1})}}
// ícones dos botões do modo (o texto "Eliminatórias" não pode virar lixeira)
if(typeof BMAP!=='undefined')Object.assign(BMAP,{wqPlay:['play','go'],wqSim:['sim','sim'],wqGo:['cal','sim'],wqWc:['cup','gold'],wqAgain:['plus','go'],wqStart:['play','go']});
// mercado semanal: usa o índice de elencos (antes varria todos os jogadores a cada consulta, ~1 s por semana avançada)
{const on=f=>function(...a){CI_ON++;CI=null;try{return f.apply(this,a)}finally{CI_ON--;CI=null}};marketRun=on(marketRun);summerMarket=on(summerMarket)}
{const _ed=execDeal;execDeal=function(...a){try{return _ed.apply(this,a)}finally{CI=null}}}
{const _pm=pcMoveNow;pcMoveNow=function(...a){try{return _pm.apply(this,a)}finally{CI=null}}}
// painel do próximo jogo da seleção: mostra a fase das eliminatórias no lugar de "Data Fifa"
{const _nm=natMatchPanel;natMatchPanel=function(C,ev){const h=_nm(C,ev);try{if(ev&&ev.q!=null&&C.w.wq){const f=C.w.wq.fx.find(x=>x.id===ev.q);if(f)return h.replace(t('natMatch'),t('wqTitle',C.w.wq.ed)+' · '+t(WQ_STN[f.st]))}}catch(e){}return h}}
// escolha de idioma: o ajuste atrasado da rolagem não roda mais depois que a tela de idiomas fechou
{const _ls=langSync;langSync=function(){if(!$('lt')||!$('lselb'))return;return _ls()}}
