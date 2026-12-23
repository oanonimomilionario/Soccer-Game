// SoccerGame — o mundo da temporada: jogadores, escalações, simulação detalhada, estatísticas, valores, calendário, rankings
const CODE2T={};TEAMS.forEach((t,i)=>CODE2T[t.s]=i);
const CLUBFORM={OLM:'4-2-3-1',ASM:'4-4-2',OLY:'4-2-3-1',NIC:'3-5-2',REN:'4-4-2',STR:'3-5-2',BST:'4-3-3',TOU:'3-5-2',PFC:'4-3-3',AUX:'3-5-2',ANG:'4-4-2',LOR:'3-5-2',HAC:'4-3-3',LMF:'4-4-2',TRO:'4-3-3',ARS:'4-3-3',AVL:'4-2-3-1',BOU:'4-2-3-1',BRE:'4-4-2',BHA:'4-2-3-1',CHE:'4-2-3-1',COV:'4-2-3-1',CRY:'3-5-2',EVE:'4-2-3-1',FUL:'4-2-3-1',HUL:'4-4-2',IPS:'4-2-3-1',LEE:'4-3-3',LIV:'4-2-3-1',MCI:'4-3-3',MUN:'4-2-3-1',NEW:'4-3-3',NFO:'4-2-3-1',SUN:'4-3-3',TOT:'4-3-3',RMA:'4-3-3',BAR:'4-3-3',ATM:'4-4-2',ATH:'4-2-3-1',VIL:'4-4-2',BET:'4-2-3-1',RSO:'4-3-3',SEV:'4-2-3-1',VAL:'4-4-2',CEL:'3-5-2',OSA:'4-4-2',GET:'4-4-2',RAY:'4-3-3',RCD:'4-2-3-1',ALA:'4-4-2',ELC:'3-5-2',LEV:'4-4-2',RAC:'4-2-3-1',DEP:'4-2-3-1',MAL:'4-2-3-1',PSG:'4-3-3',BAY:'4-2-3-1',INT:'3-5-2',BVB:'4-2-3-1',NAP:'4-3-3',ROM:'3-5-2',COM:'4-2-3-1',RBL:'4-2-3-1',VFB:'4-2-3-1',LIL:'4-2-3-1',RCL:'3-5-2',FCP:'4-4-2',SCP:'3-5-2',PSV:'4-3-3',FEY:'4-3-3',BRU:'4-2-3-1',GAL:'4-2-3-1',FEN:'4-2-3-1',SHK:'4-3-3',SLA:'3-5-2',SLO:'4-2-3-1',AEK:'4-2-3-1',LAS:'3-5-2',BOD:'4-3-3',VIK:'4-3-3',SAB:'4-2-3-1'};
// 38 rodadas de 2026/27 respeitando as Datas FIFA (21 set–6 out, 9–17 nov, 22–30 mar)
const BASE_DATES=['2026-08-22','2026-08-29','2026-09-05','2026-09-12','2026-09-19','2026-10-10','2026-10-17','2026-10-24','2026-10-31','2026-11-07','2026-11-21','2026-11-28','2026-12-02','2026-12-05','2026-12-12','2026-12-19','2026-12-26','2026-12-30','2027-01-02','2027-01-06','2027-01-16','2027-01-23','2027-01-30','2027-02-06','2027-02-13','2027-02-20','2027-02-27','2027-03-06','2027-03-13','2027-03-20','2027-04-10','2027-04-17','2027-04-24','2027-05-01','2027-05-08','2027-05-15','2027-05-23','2027-05-30'];
function isoD(x){return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')}
function pDate(s){return new Date(s+'T12:00:00')}
// cada temporada anda um número inteiro de semanas (o mesmo dia da semana), o mais perto possível do aniversário da data: o calendário não escorrega com os anos
function yDays(k){return 7*Math.round(Math.round(365.2425*k)/7)}
function seasonDates(season){const k=season-2026;return BASE_DATES.map(d=>{const x=pDate(d);x.setDate(x.getDate()+yDays(k));return isoD(x)})}
function clubForm(i){return CLUBFORM[TEAMS[i].s]||X_FORM[TEAMS[i].s]||'4-4-2'}

/* ---------- jogadores ---------- */
function newWorld(){const w={pl:{}};ensureWorld(w);return w}
// jogadores de fora da Premier League ficam com clube -2 (exterior); completa saves antigos
function ensureWorld(w){if(!w.gx)w.gx={};for(const p of PDB){const d=w.pl[p.id];if(!d)w.pl[p.id]={c:p.code==='EXT'?-2:CODE2T[p.code],o:p.ovr,a:p.age,n:p.num,f:6.6,s:[0,0,0,0,0,0],l:[]};
  // convocável que antes estava "no exterior" e agora joga na LaLiga: entra no clube
  else if(d.c===-2&&p.code!=='EXT'&&!d.tr){d.c=CODE2T[p.code];d.n=p.num}}
 for(const id in w.pl){const d=w.pl[id];if(id!=='me'&&d.pt==null){d.pt=potOf(+id,d.o,d.a);d.o0=d.o}}
 // clubes de "Outros" com elenco curto: completa com jovens da base
 if(!w._otf){w._otf=1;w._youth=w._youth||[];for(const c of OT)if(clubIds(w,c).length<22)youthIntake(w,c)}return w}
// potencial: os jovens têm teto mais alto; fixo por jogador (derivado do id)
function potOf(id,o,a){const h=((id*2654435761)>>>0)%1000/1000,ex=a<=19?6+h*10:a<=21?4+h*8:a<=23?2+h*6:a<=26?h*4:h*1.5;return Math.min(94,Math.round(o+ex))}
function pbase(w,id){return id==='me'?w.pl.me.b:id>=1e5?w.gx[id]:PDB[id]}
function clubIds(w,club){const o=[];for(const id in w.pl)if(w.pl[id].c===club)o.push(id==='me'?'me':+id);return o}
function pname(w,id){return pbase(w,id).n}
// ficha que o motor da partida usa
// uniforme e comemoração: o jogador criado escolhe; os reais têm um estilo fixo derivado do id
function plook(w,id){const b=pbase(w,id);if(b.sl!=null)return b;const h=(typeof id==='number'?id:7)*2654435761>>>0;
 return{sk:b.sk,hc:b.hc,hs:b.hs,bd:b.bd,ey:b.ey|0,sl:h%11===0?1:0,so:(h>>4)%9===0?1:0,tu:(h>>8)%3===0?1:0,bc:(h>>12)%BOOTS.length,cel:1+(h>>16)%N_CEL}}
function pcard(w,id){const b=pbase(w,id),d=w.pl[id],l=plook(w,id);return{id,nm:b.n,pos:b.pos,num:d.n,a:d.a,o:Math.round(d.o),sk:l.sk,hc:l.hc,hs:l.hs,bd:l.bd,ey:l.ey,sl:l.sl,so:l.so,tu:l.tu,bc:l.bc,cel:l.cel,f:d.f}}

/* ---------- escalação ---------- */
function slotPos(f){const[kx,ky,bx,r]=f;if(r===0)return'GK';if(r===1)return ky<.3?'LB':ky>.7?'RB':'CB';
 if(r===2){if(ky<.2)return'LW';if(ky>.8)return'RW';return bx<=.35?'DM':bx>=.48?'AM':'CM'}return ky<.3?'LW':ky>.7?'RW':'ST'}
const COMPAT={AM:['LW','RW','ST','CM'],LW:['RW','AM','ST','LB'],RW:['LW','AM','ST','RB'],ST:['AM','LW','RW'],DM:['CM','CB'],CM:['DM','AM'],LB:['RB','LW','CB'],RB:['LB','RW','CB'],CB:['DM','LB','RB']};
function fitPen(pos,slot){if(pos===slot)return 0;if(pos==='GK'||slot==='GK')return 99;if(COMPAT[pos]&&COMPAT[pos].includes(slot))return 3;if(POS_LINE[pos]===POS_LINE[slot])return 4;return 14}
function pickXI(w,club,formKey,opt={}){
 const F=FORMS[formKey]||FORMS['4-4-2'],slots=F.map(slotPos),all=opt.ids||clubIds(w,club);
 let pool=all;if(!opt.ids&&opt.manual&&opt.manual.length===11&&opt.manual.every(id=>w.pl[id]&&w.pl[id].c===club))pool=opt.manual;
 const used=new Set(),xi=new Array(11).fill(null),cmp=opt.comp||w._comp||lgOf(club);
 if(opt.force!=null&&w.pl[opt.force]){let bi=1,bs=1e9;slots.forEach((s,i)=>{const f=fitPen(pbase(w,opt.force).pos,s);if(f<bs){bs=f;bi=i}});xi[bi]=opt.force;used.add(opt.force)}
 for(const src of[pool,all])for(let i=0;i<11;i++){if(xi[i]!=null)continue;let best=null,bs=-1e9;
  for(const id of src){if(used.has(id)||(cmp&&typeof isBan==='function'&&isBan(w,cmp,id)))continue;const d=w.pl[id],pen=fitPen(pbase(w,id).pos,slots[i]);if(pen>=99)continue;const sc=d.o+(d.f-6.6)*1.5-pen;if(sc>bs){bs=sc;best=id}}
  if(best!=null){xi[i]=best;used.add(best)}}
 return xi}
// gols esperados: diferença de força vira multiplicador (10 pontos de overall ≈ 2,3× mais gols), casa vale ~+20%, e cada time tem o seu dia
function simGoals(ra,rb,home){const dr=clamp((ra-rb)+gauss()*2.2,-18,18),k=.042,h=home?.19:0;return[pois(1.28*Math.exp(k*dr+h)),pois(1.12*Math.exp(-k*dr))]}
function xiStr(w,xi){let s=0,n=0;for(const id of xi)if(id!=null){const d=w.pl[id];s+=d.o+(d.f-6.6)*.8;n++}return n?s/n:70}
function clubStr(w,club){return xiStr(w,pickXI(w,club,clubForm(club)))}

/* ---------- valor de mercado ---------- */
function valueOf(o,age,pos,f){const ag=age<=20?1.25:age<=23?1.15:age<=27?1:age<=29?.85:age===30?.7:age===31?.55:age===32?.45:age===33?.35:age===34?.25:.15;
 const pf={GK:.6,CB:.9,LB:.85,RB:.85,DM:.95,CM:1,AM:1.1,LW:1.1,RW:1.1,ST:1.15}[pos]||1,ff=clamp(1+((f||6.6)-6.6)*.25,.75,1.3);
 const v=1.5e6*Math.exp((o-60)/6.6)*ag*pf*ff;return v>=1e6?Math.round(v/1e5)*1e5:Math.round(v/5e4)*5e4}
function pvalue(w,id){const d=w.pl[id];return valueOf(d.o,d.a,pbase(w,id).pos,d.f)}
function money(v){const L=S.lang||'pt',dec=L==='en'?'.':',';if(v>=1e6){const m=v/1e6;return'€ '+(m>=100?Math.round(m):m.toFixed(1)).toString().replace('.',dec)+' '+t('mi')}return'€ '+Math.round(v/1e3)+' '+t('mil')}

/* ---------- simulação detalhada ---------- */
const WG={ST:4.6,LW:3,RW:3,AM:2.5,CM:1.2,DM:.55,CB:.55,LB:.4,RB:.4,GK:0},WA={AM:4,LW:3.4,RW:3.4,CM:2.4,ST:2,LB:1.6,RB:1.6,DM:1,CB:.4,GK:.05};
function wpick(w,xi,tab,excl){let tot=0;const ws=xi.map(id=>{if(id==null||id===excl)return 0;const d=w.pl[id];const v=(tab[pbase(w,id).pos]||0)*Math.pow(d.o/80,3.2)*Math.pow(d.f/6.6,1.5);tot+=v;return v});let r=rnd()*tot;for(let i=0;i<xi.length;i++){r-=ws[i];if(r<=0&&ws[i]>0)return xi[i]}return xi.find(x=>x!=null)}
function simDetailed(w,a,b,opt={}){const pc0=w._comp;if(SK2C[opt.sk])w._comp=SK2C[opt.sk];try{return simDetailed_(w,a,b,opt)}finally{w._comp=pc0}}
function simDetailed_(w,a,b,opt={}){
 const xa=opt.xiA||pickXI(w,a,opt.formA||clubForm(a),opt.optA||{}),xb=opt.xiB||pickXI(w,b,opt.formB||clubForm(b),opt.optB||{});
 const ra=xiStr(w,xa)+(opt.modA||0),rb=xiStr(w,xb)+(opt.modB||0);
 const[ga,gb]=simGoals(ra,rb,!opt.neutral);
 const ev=[];for(const[t,n,xi]of[[0,ga,xa],[1,gb,xb]])for(let k=0;k<n;k++){const sc=wpick(w,xi,WG);ev.push({t,p:sc,as:rnd()<.78?wpick(w,xi,WA,sc):null,m:1+((rnd()*90)|0)})}
 ev.sort((x,y)=>x.m-y.m);
 const r={a,b,ga,gb,pa:null,pb:null,ev};
 if(opt.knock&&ga===gb){let pa=0,pb=0,i=0;while(true){if(rnd()<.76)pa++;if(rnd()<.76)pb++;i++;if(i>=5&&pa!==pb)break}r.pa=pa;r.pb=pb}
 applyResult(w,r,[xa,xb],null,opt.sk);return r}
function rateOf(w,id,res,gf,ga,g,as,extra){const d=w.pl[id],ln=POS_LINE[pbase(w,id).pos];
 let r=6.3+(res>0?.45:res<0?-.4:0)+g*1.05+as*.65+(d.o-78)*.018+gauss()*.42+(extra||0);
 if(ln<=1)r+=ga===0?.7:-.22*Math.max(0,ga-1);if(ln===0&&ga===0)r+=.3;return Math.round(clamp(r,3,10)*10)/10}
function applyResult(w,r,xis,rt,sk){
 if(typeof susApply==='function')susApply(w,r,xis,sk);r.rt={};let best=null,bv=0;
 for(let t=0;t<2;t++){const gf=t?r.gb:r.ga,ga=t?r.ga:r.gb,res=Math.sign(gf-ga);
  for(const id of xis[t]){if(id==null)continue;const d=w.pl[id];if(!d)continue;
   const g=r.ev.filter(e=>e.p===id).length,as=r.ev.filter(e=>e.as===id).length;
   const rating=rt&&rt[id]!=null?rt[id]:rateOf(w,id,res,gf,ga,g,as);
   const S=sk?(d[sk]||(d[sk]=[0,0,0,0,0,0])):d.s;S[0]++;S[1]+=g;S[2]+=as;if(pbase(w,id).pos==='GK'){if(ga===0)S[3]++;S[4]+=ga}S[5]+=rating;
   d.lg=g;d.l.push(rating);if(d.l.length>5)d.l.shift();d.f=d.f*.7+rating*.3;r.rt[id]=rating;if(rating>bv){bv=rating;best=id}if(id!=='me')develop(d,rating)}}
 r.motm=best}

// evolução durante a temporada (a cada jogo): jovens sobem rumo ao potencial, veteranos caem aos poucos
function develop(d,rt){const a=d.a;let dv;
 if(a<=23)dv=(.02+Math.max(0,rt-6.3)*.05)*clamp((d.pt-d.o)/5,0,1);
 else if(a<=29)dv=(rt-6.8)*.02*(d.o<d.pt||rt<6.8?1:.3);
 else dv=-.015-(a-30)*.008+Math.max(0,rt-7)*.02;
 d.o=clamp(d.o+dv,45,94)}

/* ---------- abertura da partida: jogador para ficar de olho ---------- */
function spotPick(w,xA,xB,season){const all=[...xA,...xB].filter(id=>id!=null&&w.pl[id]);if(!all.length)return null;
 const avg=all.reduce((s,id)=>s+w.pl[id].o,0)/all.length,c=[];
 for(const id of all){const d=w.pl[id],b=pbase(w,id),apps=(d.s?d.s[0]:0)+(d.cs?d.cs[0]:0),l=d.l||[],av=l.length>=3?l.slice(-3).reduce((x,y)=>x+y,0)/3:0,j=rnd()*8;
  if(d.lg>=3)c.push({id,why:'spHat',k:d.lg,sc:120+j});
  if(apps===0&&(d.tr===season||b.yth||id==='me'))c.push({id,why:id==='me'?'spDebutMe':'spDebut',sc:90+d.o*.1+j});
  if(av>=7.5)c.push({id,why:'spForm',k:av,sc:60+av*4+j});
  if(d.o-avg>=6)c.push({id,why:'spStar',k:Math.round(d.o-avg),sc:50+(d.o-avg)*2+j})}
 c.sort((a,b)=>b.sc-a.sc);const p=c[0]||{id:all.slice().sort((a,b)=>w.pl[b].o-w.pl[a].o)[0],why:'spBest'};
 return{pid:p.id,why:p.why,k:p.k,age:w.pl[p.id].a,o:Math.round(w.pl[p.id].o)}}
function preFor(w,xA,xB,lab,pos,season){return{lab,pos:pos||[],spot:spotPick(w,xA,xB,season)}}
function posTxt(L,club){if(!L||!L.res||!L.res.length)return LEAGUES[L&&L.lg||'pl'].n;const p=table(L).findIndex(r=>r.i===club)+1;return`${p}º · ${LEAGUES[L.lg||'pl'].n}`}

/* ---------- liga ---------- */
function genRounds(teams){const arr=teams.slice().sort(()=>rnd()-.5),n=arr.length,half=[];
 for(let r=0;r<n-1;r++){const pr=[];for(let i=0;i<n/2;i++){const a=arr[i],b=arr[n-1-i];pr.push((i?i%2:r%2)?[b,a]:[a,b])}half.push(pr);arr.splice(1,0,arr.pop())}
 return half.concat(half.map(rd=>rd.map(([a,b])=>[b,a])))}
// as outras ligas andam junto, rodada a rodada (classificação, artilharia e evolução dos jogadores)
function newOx(lg,hist){const teams=LEAGUES[lg].ids.slice();return{lg,teams,rounds:genRounds(teams),res:[],hist:hist||[]}}
function newLeague(team,season=2026,hist=[],w,oxh){const lg=lgOf(team)||'pl',teams=LEAGUES[lg].ids.slice();
 const rds=genRounds(teams),D0=seasonDates(season),L={mode:'liga',lg,season,team,teams,round:0,rounds:rds,res:[],done:false,hist,dates:rds.length>=D0.length?D0:rds.map((_,i)=>D0[Math.round(i*(D0.length-1)/(rds.length-1))]),w:ensureWorld(w||newWorld()),news:[],ox:{}};
 for(const k of LG_KEYS)if(k!==lg)L.ox[k]=newOx(k,oxh&&oxh[k]);
 if(typeof newCL==='function')L.cl=newCL(season,L.w.clq||CL_START,L.w);
 L.intl=genIntl(season);mkInit(L.w,season,[team],!w);L.w.mk.last=L.dates[0];return L}
// o jogador/técnico mudou para um clube de outra liga no meio da temporada: as ligas trocam de lugar
function switchLeague(L,lg){if(!lg||L.lg===lg||!L.ox||!L.ox[lg])return;const O=L.ox[lg];
 L.ox[L.lg]={lg:L.lg,teams:L.teams,rounds:L.rounds,res:L.res.map(rd=>rd.map(m=>({a:m.a,b:m.b,ga:m.ga,gb:m.gb}))),hist:L.lgh||[]};delete L.ox[lg];
 L.lgh=O.hist;L.lg=lg;L.teams=O.teams;L.rounds=O.rounds;L.res=O.res}
// saves antigos: cria as outras ligas e simula as rodadas que já passaram
function ensureLeagues(L){if(!L||L.mode!=='liga')return;if(!L.lg)L.lg=lgOf(L.team)||'pl';if(!L.ox)L.ox={};ensureWorld(L.w);
 if(L.w.mk&&typeof mkInit==='function')mkInit(L.w,L.season);if(!L.cl&&typeof newCL==='function'){L.cl=newCL(L.season,CL_START,L.w);const D=curDate(L);for(const e of L.cl.ev)if(e.d<D)clRunEvent(L,e,null,null)}for(const k of LG_KEYS){if(k===L.lg||L.ox[k])continue;const O=L.ox[k]=newOx(k);for(let r=0;r<Math.min(Math.round(L.round*O.rounds.length/Math.max(1,L.rounds.length)),O.rounds.length);r++)O.res.push(O.rounds[r].map(p=>{const m=simDetailed(L.w,p[0],p[1]);return{a:m.a,b:m.b,ga:m.ga,gb:m.gb}}))}}
function fixtureOf(L,team){return L.rounds[L.round]&&L.rounds[L.round].find(p=>p.includes(team))}
function table(L){const R={};for(const i of L.teams)R[i]={i,j:0,v:0,e:0,d:0,gp:0,gc:0,p:0,fm:[]};
 for(const rd of L.res)for(const m of rd){const A=R[m.a],B=R[m.b];A.j++;B.j++;A.gp+=m.ga;A.gc+=m.gb;B.gp+=m.gb;B.gc+=m.ga;
  if(m.ga>m.gb){A.v++;B.d++;A.p+=3;A.fm.push('W');B.fm.push('L')}else if(m.gb>m.ga){B.v++;A.d++;B.p+=3;A.fm.push('L');B.fm.push('W')}else{A.e++;B.e++;A.p++;B.p++;A.fm.push('D');B.fm.push('D')}}
 return Object.values(R).sort((x,y)=>y.p-x.p||(y.gp-y.gc)-(x.gp-x.gc)||y.gp-x.gp||TEAMS[x.i].s.localeCompare(TEAMS[y.i].s))}
// avança uma rodada; userRes já orientado ao mando (a = mandante)
function advanceRound(L,userRes,ctx={}){
 const w=L.w,out=[];if(typeof worldTick==='function')worldTick(L,L.dates[L.round]);
 for(const p of L.rounds[L.round]){
  let r;if(userRes&&p[0]===userRes.a&&p[1]===userRes.b)r=userRes;
  else{const o={};if(ctx.club!=null){const mine=p[0]===ctx.club?0:p[1]===ctx.club?1:-1;if(mine>=0){o[mine?'xiB':'xiA']=ctx.xi(p[mine]);if(ctx.mod)o[mine?'modB':'modA']=ctx.mod}}
   r=simDetailed(w,p[0],p[1],o)}
  const keep=p.includes(L.team)||(ctx.club!=null&&p.includes(ctx.club));
  out.push(keep?{a:r.a,b:r.b,ga:r.ga,gb:r.gb,pa:null,pb:null,ev:r.ev,motm:r.motm,rt:r.rt}:{a:r.a,b:r.b,ga:r.ga,gb:r.gb,pa:null,pb:null})}
 L.res.push(out);
 // as outras ligas andam na mesma proporção (ligas com 30, 34, 38 ou 46 rodadas terminam juntas)
 for(const k in L.ox||{}){const O=L.ox[k],tg=Math.min(O.rounds.length,Math.round((L.round+1)*O.rounds.length/L.rounds.length));while(O.res.length<tg){const rd=O.rounds[O.res.length];O.res.push(rd.map(p=>{const r=simDetailed(w,p[0],p[1]);return{a:r.a,b:r.b,ga:r.ga,gb:r.gb}}))}}
 L.round++;
 if(L.round>=L.rounds.length){L.done=true;for(const k in L.ox||{}){const O=L.ox[k];while(O.res.length<O.rounds.length)O.res.push(O.rounds[O.res.length].map(p=>{const r=simDetailed(w,p[0],p[1]);return{a:r.a,b:r.b,ga:r.ga,gb:r.gb}}));const tb=table(O);O.hist.push({s:L.season,ch:tb[0].i,top:topOf(L,'g',1,k)[0]})}if(typeof worldTick==='function')worldTick(L,addDays(L.dates[L.dates.length-1],1));const tb=table(L);L.hist=L.hist||[];L.hist.push({s:L.season,pos:tb.findIndex(r=>r.i===L.team)+1,ch:tb[0].i,top:topOf(L,'g',1,L.lg||'pl')[0]})}
 return out}
function curDate(L){if(L.mode==='ucl'){const C=L.cl,e=C.ev.find(x=>!x.done)||C.ev[C.ev.length-1];return e.d}return L.done?L.dates[L.dates.length-1]:L.dates[L.round]}

/* ---------- rankings ---------- */
function topOf(L,kind,n=20,lg){const w=L.w,rows=[];const played=L.res.length,cl=new Set(LEAGUES[lg||L.lg||'pl'].ids);
 for(const id in w.pl){const d=w.pl[id],key=id==='me'?'me':+id,b=pbase(w,key),s=d.s;if(!s[0]||!cl.has(d.c))continue;const gk=b.pos==='GK';
  let v;switch(kind){case'g':v=s[1];break;case'a':v=s[2];break;case'cs':if(!gk)continue;v=s[3];break;
   case'ga':if(!gk||s[0]<Math.max(1,played*.5))continue;v=s[4];break;case'rt':if(s[0]<Math.max(1,played*.4))continue;v=s[5]/s[0];break}
  if(v<=0&&kind!=='ga')continue;rows.push({id:key,v,ap:s[0],c:d.c,n:b.n})}
 rows.sort((x,y)=>kind==='ga'?(x.v-y.v||y.ap-x.ap):(y.v-x.v||x.ap-y.ap));return rows.slice(0,n)}

/* ---------- virada de temporada ---------- */
function rolloverWorld(w){w.sus={};w._ret=typeof returnLoans==='function'?returnLoans(w):[];w._retired=[];w._youth=[];
 for(const id in w.pl){const d=w.pl[id];d.a++;
  if(id!=='me'){const a=d.a,ap=d.s[0];let dv=a<=20?1+rnd()*2.5:a<=23?rnd()*2.5:a<=27?rnd()*1.5-.5:a<=30?rnd()*1.5-1:a<=32?-rnd()*2:-1-rnd()*2;
   if(a<=23&&ap>=15)dv+=.8;dv+=(d.f-6.6)*.6;if(dv>0)dv*=clamp((d.pt-d.o)/3,0,1);d.o=clamp(Math.round(d.o+dv),45,94);d.o0=d.o;
   // aposentadoria
   if(d.c>=0&&(a>=38||(a>=35&&d.o<72&&rnd()<.5)||(a>=33&&d.o<64))){w._retired.push({id:+id,c:d.c});d.c=-1}}
  d.s=[0,0,0,0,0,0];delete d.cs;delete d.es;delete d.us;delete d.ks;d.l=[];d.f=6.6}
 for(const c of ALLC)youthIntake(w,c)}
/* ---------- base: jovens promovidos quando o elenco fica curto ---------- */
const YN={pl:{f:['Jack','Harry','Oliver','Charlie','George','Alfie','Freddie','Archie','Leo','Noah','Kai','Josh','Ethan','Tyler','Callum','Rhys','Jayden','Kian','Mason','Reece'],l:['Smith','Walker','Clarke','Hughes','Turner','Ward','Bennett','Foster','Hayes','Barnes','Lloyd','Mitchell','Doyle','Carter','Morgan','Price','Reid','Murray','Shaw','Webb'],nat:'ING'},
 ot:{f:['Luka','Mateo','Elias','Jonas','Milan','Nikola','Rui','Tiago','Lars','Emre','Arda','Ivan','Tomas','Filip','Marco','Lucas','Adam','David','Ali','Kerem'],l:['Novak','Horvat','Kovač','Jensen','Hansen','Silva','Costa','Yılmaz','Demir','Petrov','Popescu','Nagy','Dvořák','Berg','Moretti','Bianchi','Müller','Weber','Aliyev','Huseynov'],nat:null},
 ll:{f:['Pablo','Hugo','Álvaro','Mario','Iker','Unai','Marc','Pol','Adrián','Diego','Javi','Sergio','Rubén','Aitor','Gonzalo','Nico','Dani','Carlos','Óscar','Jon'],l:['García','Martínez','López','Sánchez','Romero','Navarro','Gil','Serrano','Molina','Ortega','Delgado','Castro','Ramos','Vidal','Iglesias','Herrera','Moreno','Rubio','Medina','Garrido'],nat:'ESP'}};
YN.l1={f:['Lucas','Hugo','Théo','Nathan','Enzo','Louis','Mathis','Noah','Yanis','Rayan','Ethan','Maxime','Kylian','Bastien','Mehdi','Ibrahima','Moussa','Adam'],l:['Martin','Bernard','Dubois','Thomas','Robert','Petit','Durand','Leroy','Moreau','Simon','Laurent','Lefebvre','Fontaine','Diallo','Camara','Traoré','Mendy','Gomis']};
Object.assign(YN,X_YN);
function youthIntake(w,c){const ids=clubIds(w,c),N=YN[lgOf(c)]||YN.pl,_y=w._youth||(w._youth=[]),str=TEAMS[c].r||75,cnt=[0,0,0,0];for(const id of ids)cnt[POS_LINE[pbase(w,id).pos]]++;
 const MIN=[2,7,7,4],POS=[['GK'],['CB','CB','LB','RB'],['CM','DM','AM','CM'],['ST','LW','RW']];let n=ids.length;
 const mk=l=>{const id=1e5+(w.gn=(w.gn||0)+1),pos=POS[l][(rnd()*POS[l].length)|0],a=17+((rnd()*3)|0),o=Math.round(clamp(str-20+rnd()*8,52,72));
  w.gx[id]={n:N.f[(rnd()*N.f.length)|0]+' '+N.l[(rnd()*N.l.length)|0],pos,num:0,sk:(rnd()*6)|0,hc:(rnd()*3)|0,hs:(rnd()*7)|0,bd:0,code:TEAMS[c].s,nat:rnd()<.7?N.nat:null,yth:1};{const g=w.gx[id],l=genLook(g,g.n,17,g.nat,TEAMS[c].g);g.hs=l.hs;g.bd=l.bd;g.ey=l.ey}
  w.pl[id]={c,o,a,n:0,f:6.6,s:[0,0,0,0,0,0],l:[],pt:Math.min(90,o+8+Math.round(rnd()*14)),o0:o};w.pl[id].n=typeof freeNum==='function'?freeNum(w,c,0,pos):40+n;w._youth.push(id);cnt[l]++;n++};
 for(let l=0;l<4;l++)while(cnt[l]<MIN[l])mk(l);
 while(n<22)mk(1+((rnd()*3)|0))}

/* ---------- números de camisa ---------- */
const STAR_NUMS=[7,9,10,11];
function takenNums(w,club,except){const m={};for(const id of clubIds(w,club))if(id!==except)m[w.pl[id].n]=id;return m}
function rookieNum(w,club){const tk=takenNums(w,club,'me');for(let n=31;n<100;n++)if(!tk[n])return n;return 99}
function numTier(n,pos){if(STAR_NUMS.includes(n))return'star';if(n===1&&pos!=='GK')return'gk';if(n<=30)return'mid';return'free'}
