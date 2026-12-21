// SoccerGame — seleções: datas FIFA reais de 2026/27, convocações por overall e forma, numeração por posição, jogos internacionais
const INTL_WIN=[
 {call:'2026-09-11',s:'2026-09-21',e:'2026-10-06',m:['2026-09-24','2026-09-27','2026-10-01','2026-10-04']},
 {call:'2026-10-30',s:'2026-11-09',e:'2026-11-17',m:['2026-11-12','2026-11-15']},
 {call:'2027-03-12',s:'2027-03-22',e:'2027-03-30',m:['2027-03-25','2027-03-28']}];
const NAT_FORM='4-3-3',NAT_Q=[3,9,8,6];// goleiros, defensores, meias, atacantes (26)
function shiftY(iso,k){const x=pDate(iso);x.setDate(x.getDate()+364*k);return isoD(x)}
function addDays(iso,n){const x=pDate(iso);x.setDate(x.getDate()+n);return isoD(x)}
function genIntl(season){const k=season-2026,wins=INTL_WIN.map(W=>({call:shiftY(W.call,k),s:shiftY(W.s,k),e:shiftY(W.e,k),m:W.m.map(d=>shiftY(d,k))}));
 const n=SEL.slice().sort(()=>rnd()-.5),rounds=[];const a=n.slice();if(a.length%2)a.push(-1);
 for(let r=0;r<a.length-1;r++){const pr=[];for(let i=0;i<a.length/2;i++){const x=a[i],y=a[a.length-1-i];if(x<0||y<0)continue;pr.push((r+i)%2?[y,x]:[x,y])}rounds.push(pr);a.splice(1,0,a.pop())}
 const ev=[];let ri=0;wins.forEach((W,wi)=>W.m.forEach(d=>{for(const[x,y]of rounds[ri%rounds.length])ev.push({d,w:wi,a:x,b:y,res:null});ri++}));
 return{wins,ev,sq:{},num:{},cdone:[],cw:-1}}
function natPool(w,code){const o=[];for(const id in w.pl){const d=w.pl[id];if(d.c===-1)continue;const k=id==='me'?'me':+id;if(pbase(w,k).nat===code)o.push(k)}return o}
function natScore(w,id,L){const d=w.pl[id];let s=d.o+(d.f-6.6)*2.2;
 if(d.l&&d.l.length){const av=d.l.reduce((x,y)=>x+y,0)/d.l.length;s+=(av-6.6)*1.6}
 if(d.c>=0&&L&&L.round>=4&&d.s[0]<L.round*.35)s-=2.5;return s}
function natLine(pos){return POS_LINE[pos]}
// convocação de 26: cotas por setor, pelo overall + forma + minutos
function pickSquad(w,code,L){const pool=natPool(w,code).map(id=>({id,s:natScore(w,id,L),l:natLine(pbase(w,id).pos)})).sort((x,y)=>y.s-x.s);
 const out=[],used=new Set();NAT_Q.forEach((q,l)=>{for(const p of pool){if(out.filter(x=>x.l===l).length>=q)break;if(p.l===l){out.push(p);used.add(p.id)}}});
 for(const p of pool){if(out.length>=26)break;if(!used.has(p.id)&&p.l!==0){out.push(p);used.add(p.id)}}
 return out}
// tiers de número para o jogador da carreira na seleção
function natNumOk(n,me){const N=pc&&pc.nat||{caps:0,g:0},d=me;
 if(n===1||n===12||n===23)return{ok:false,why:t('numGk')};
 if(STAR_NUMS.includes(n))return{ok:d.o>=86||N.caps>=20||N.g>=10||(d.o>=82&&N.caps>=10),why:t('natStarReq')};
 if(n<=11)return{ok:d.o>=80||N.caps>=5||N.g>=3,why:t('natMidReq')};
 return{ok:true}}
// numeração: goleiros 1/12/23; 10, 9, 7, 11, 8, 4... vão para os melhores de cada posição; o resto de 13 a 26
const NAT_CLASSIC=[[10,['AM','CM','LW','RW','ST']],[9,['ST']],[7,['RW','LW','AM']],[11,['LW','RW']],[8,['CM','DM','AM']],[4,['CB']],[5,['CB','DM']],[6,['DM','CB','CM']],[3,['LB','CB']],[2,['RB','CB']]];
function natNums(w,sq,mePick){const nums={},taken=new Set(),by=sq.slice().sort((x,y)=>y.s-x.s),me=w.pl.me;
 if(mePick!=null&&sq.some(x=>x.id==='me')&&natNumOk(mePick,me).ok){nums.me=mePick;taken.add(mePick)}
 const gks=by.filter(x=>x.l===0);[1,12,23].forEach((n,i)=>{const g=gks[i];if(g&&nums[g.id]==null){nums[g.id]=n;taken.add(n)}});
 for(const[n,ps]of NAT_CLASSIC){if(taken.has(n))continue;const c=by.find(x=>nums[x.id]==null&&ps.includes(pbase(w,x.id).pos)&&(x.id!=='me'||natNumOk(n,me).ok));if(c){nums[c.id]=n;taken.add(n)}}
 let k=13;for(const x of by){if(nums[x.id]!=null)continue;while(taken.has(k)||k===23||(x.id==='me'&&!natNumOk(k,me).ok))k++;if(k>99)k=99;nums[x.id]=k;taken.add(k);k=13}
 return nums}
function isPcL(L){return typeof pc!=='undefined'&&pc&&pc.lg===L}
function callUps(L,wi){const w=L.w,I=L.intl;
 for(const id in w.pl){const d=w.pl[id];if(d.c===-2)d.f=clamp(d.f*.7+(6.6+gauss()*.55)*.3,5.6,7.8)}
 for(const code of NAT_CODES){const sq=pickSquad(w,code,L);I.sq[code]=sq.map(x=>x.id);I.num[code]=natNums(w,sq,isPcL(L)&&pc.nat?pc.nat.pick:null)}
 I.cdone[wi]=true;I.cw=wi;
 if(isPcL(L)){const N=pc.nat,code=pbase(w,'me').nat,W=I.wins[wi];if(!code)return;const ok=I.sq[code].includes('me');N.called=ok?wi:-1;
  if(ok){N.num=I.num[code].me;N.calls=(N.calls||0)+1;addNews(L,'nCalled',esc(pc.name),tn(natIdx(code)),N.num)}else addNews(L,'nNotCalled',tn(natIdx(code)))}}
function natXI(L,code,force){const w=L.w,ids=(L.intl.sq[code]&&L.intl.sq[code].length?L.intl.sq[code]:pickSquad(w,code,L).map(x=>x.id));return pickXI(w,natIdx(code),NAT_FORM,{ids,force:force&&ids.includes(force)?force:null})}
function natCards(L,code,xi){const nums=L.intl.num[code]||{};return xi.map(id=>{const c=pcard(L.w,id);if(nums[id]!=null)c.num=nums[id];return c})}
// partida internacional simulada (sem mexer nas estatísticas do clube; a forma conta)
function simNat(L,ev,userRt){const w=L.w,ca=TEAMS[ev.a].s,cb=TEAMS[ev.b].s,xa=natXI(L,ca,'me'),xb=natXI(L,cb,'me');
 const ra=xiStr(w,xa)+.8,rb=xiStr(w,xb),ga=pois(1.3*Math.pow(ra/rb,5)),gb=pois(1.2*Math.pow(rb/ra,5));
 const evs=[];for(const[tm,n,xi]of[[0,ga,xa],[1,gb,xb]])for(let k=0;k<n;k++){const sc=wpick(w,xi,WG);evs.push({t:tm,p:sc,as:rnd()<.75?wpick(w,xi,WA,sc):null,m:1+((rnd()*90)|0)})}
 evs.sort((x,y)=>x.m-y.m);ev.res={ga,gb,ev:evs};natForm(L,ev,[xa,xb],userRt);return ev.res}
function natForm(L,ev,xis,rt){const w=L.w,r=ev.res;r.rt={};
 for(let tm=0;tm<2;tm++){const gf=tm?r.gb:r.ga,ga=tm?r.ga:r.gb;for(const id of xis[tm]){if(id==null)continue;const d=w.pl[id];
  const g=r.ev.filter(e=>e.p===id).length,as=r.ev.filter(e=>e.as===id).length,rating=rt&&rt[id]!=null?rt[id]:rateOf(w,id,Math.sign(gf-ga),gf,ga,g,as);
  r.rt[id]=rating;d.l.push(rating);if(d.l.length>5)d.l.shift();d.f=d.f*.8+rating*.2;
  if(id==='me'&&isPcL(L)){const N=pc.nat;N.caps++;N.g+=g;N.a+=as;N.rs=(N.rs||0)+rating;if(g>=2)addNews(L,'nNatHero',esc(pc.name),g)}}}}
function myNatEv(L){if(!isPcL(L)||!pc.nat)return null;const code=pbase(L.w,'me').nat;if(!code||pc.nat.called!==L.intl.cw||L.intl.cw<0)return null;const i=natIdx(code);
 return L.intl.ev.find(e=>!e.res&&e.w===L.intl.cw&&(e.a===i||e.b===i))||null}
// avança o mundo até a data D (exclusiva): convocações, jogos de seleções, mercado
function worldTick(L,D){if(!L.intl)L.intl=genIntl(L.season);const I=L.intl;
 I.wins.forEach((W,wi)=>{if(!I.cdone[wi]&&W.call<D)callUps(L,wi)});
 for(const ev of I.ev){if(ev.res||ev.d>=D)continue;if(I.cw!==ev.w&&!I.cdone[ev.w])callUps(L,ev.w);
  const mine=isPcL(L)&&myNatEv(L)===ev;simNat(L,ev);if(mine){L._natOut=L._natOut||[];L._natOut.push(natView(L,ev))}
  else if(isPcL(L)&&pbase(L.w,'me').nat&&(TEAMS[ev.a].s===pbase(L.w,'me').nat||TEAMS[ev.b].s===pbase(L.w,'me').nat))addNews(L,'nRes',TEAMS[ev.a].s,ev.res.ga,ev.res.gb,TEAMS[ev.b].s)}
 I.wins.forEach((W,wi)=>{if(I.cw===wi&&W.e<D){I.cw=-1;if(isPcL(L)&&pc.nat)pc.nat.called=-1}});
 if(typeof clTick==='function')clTick(L,D);
 if(typeof marketRun==='function')marketRun(L,D)}
function natView(L,ev){const me=pbase(L.w,'me').nat,home=TEAMS[ev.a].s===me,r=ev.res;
 return{a:home?ev.a:ev.b,b:home?ev.b:ev.a,ga:home?r.ga:r.gb,gb:home?r.gb:r.ga,pa:null,pb:null,d:ev.d,nat:true,goals:r.ev.map(e=>({t:(e.t===0)===home?0:1,m:e.m,nm:e.p!=null?pname(L.w,e.p):'',anm:e.as!=null?pname(L.w,e.as):''}))}}
// seleções reais também no amistoso e na copa
function natOpts(a,b){const w=newWorld(),L={w,round:0,intl:{sq:{},num:{}}};const o={form0:NAT_FORM,form1:NAT_FORM};
 [[a,'lu0'],[b,'lu1']].forEach(([i,k])=>{const code=TEAMS[i].s;if(!NAT_CODES.includes(code))return;const sq=pickSquad(w,code,null);L.intl.sq[code]=sq.map(x=>x.id);L.intl.num[code]=natNums(w,sq,null);o[k]=natCards(L,code,natXI(L,code))});
 if(o.lu0&&o.lu1)o.pre=preFor(w,o.lu0.map(c=>c.id),o.lu1.map(c=>c.id),t('kick'),null,2026);return o}
