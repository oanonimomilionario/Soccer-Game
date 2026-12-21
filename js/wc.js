// SoccerGame — Copa do Mundo FIFA: 48 seleções, 12 grupos de 4, os 2 primeiros e os 8 melhores terceiros vão
// ao mata-mata de 32 (chaveamento oficial de 2026). Cartões: 2 amarelos em jogos diferentes = 1 jogo de suspensão,
// amarelos zerados depois da fase de grupos e depois das quartas; vermelho = suspenso no jogo seguinte.
const WC_HOSTS={2026:['MEX','EUA','CAN'],2030:['ESP','POR','MAR'],2034:['SAU'],2038:['BRA'],2042:['ING']};
// oitavas de 32 (jogos 73–88): [lado A, lado B]; '3:ABCDF' = um dos terceiros desses grupos
const WC_R32=[['2A','2B'],['1E','3:ABCDF'],['1F','2C'],['1C','2F'],['1I','3:CDFGH'],['2E','2I'],['1A','3:CEFHI'],['1L','3:EHIJK'],
 ['1D','3:BEFIJ'],['1G','3:AEHIJ'],['2K','2L'],['1H','2J'],['1B','3:EFGIJ'],['1J','2H'],['1K','3:DEIJL'],['2D','2G']];
const WC_R16=[[1,4],[0,2],[3,5],[6,7],[10,11],[8,9],[13,15],[12,14]],WC_QF=[[0,1],[4,5],[2,3],[6,7]],WC_SF=[[0,1],[2,3]];
const WC_RD=['r32','r16','qf','sf','tp','f'],GL='ABCDEFGHIJKL';
const WC_DATES={g1:'06-11',g2:'06-18',g3:'06-24',r32:'06-28',r16:'07-04',qf:'07-09',sf:'07-14',tp:'07-18',f:'07-19'};
const isWcYear=y=>y>=2026&&(y-2026)%4===0;
function wcCodes(w,year){if(year===2026)return WC26_GROUPS.flat();
 const hosts=(WC_HOSTS[year]||[]).filter(c=>NAT_CODES.includes(c)),rest=NAT_CODES.filter(c=>!hosts.includes(c)).map(c=>({c,s:natStrength(w,c)})).sort((a,b)=>b.s-a.s).map(x=>x.c);
 return hosts.concat(rest).slice(0,48)}
function natStrength(w,code){const sq=pickSquad(w,code,null).map(x=>x.id);return xiStr(w,pickXI(w,natIdx(code),NAT_FORM,{ids:sq}))}
// sorteio das próximas edições: 4 potes por força, sem dois da mesma confederação... (simplificado: só potes)
function wcDrawGroups(w,codes,year){const hosts=(WC_HOSTS[year]||[]).filter(c=>codes.includes(c));
 const by=codes.filter(c=>!hosts.includes(c)).map(c=>({c,s:natStrength(w,c)})).sort((a,b)=>b.s-a.s).map(x=>x.c),pots=[hosts.concat(by).slice(0,12),...[1,2,3].map(k=>hosts.concat(by).slice(k*12,k*12+12))];
 const G=Array.from({length:12},()=>[]);pots.forEach((p,k)=>{const sh=k===0?p.slice(0,hosts.length).concat(p.slice(hosts.length).sort(()=>rnd()-.5)):p.slice().sort(()=>rnd()-.5);sh.forEach((c,i)=>G[i].push(c))});return G}
function newWc(w,year,user,pro){const codes=wcCodes(w,year);const groups=(year===2026?WC26_GROUPS:wcDrawGroups(w,codes,year)).map(g=>g.map(c=>natIdx(c)));
 const C={mode:'wc',year,team:user,pro:pro||null,groups,gm:[],ko:{},stage:'g1',ch:null,sc:{},as:{},sus:{},sq:{},num:{},news:[],done:false,res:{}};
 for(const g of groups)for(const i of g){const code=TEAMS[i].s,sq=pickSquad(w,code,null);C.sq[code]=sq.map(x=>x.id);C.num[code]=natNums(w,sq,null)}
 // 6 jogos por grupo: rodada 1 (1×2, 3×4), 2 (1×3, 4×2), 3 (4×1, 2×3)
 groups.forEach((g,gi)=>{const P=[[0,1,'g1'],[2,3,'g1'],[0,2,'g2'],[3,1,'g2'],[3,0,'g3'],[1,2,'g3']];C.gm[gi]=P.map(([x,y,md])=>({a:g[x],b:g[y],md,res:null}))});
 return C}
const wcDate=(C,k)=>C.year+'-'+WC_DATES[k];
function wcXI(C,w,i,force){const code=TEAMS[i].s,ids=(C.sq[code]||[]).filter(id=>!(C.sus[id]&&C.sus[id].b>0));return pickXI(w,i,NAT_FORM,{ids,force:force&&ids.includes(force)?force:null})}
function wcCards(C,w,i,xi){const nums=C.num[TEAMS[i].s]||{};return xi.map(id=>{const c=pcard(w,id);if(nums[id]!=null)c.num=nums[id];return c})}
const hostBonus=(C,i)=>(WC_HOSTS[C.year]||[]).includes(TEAMS[i].s)?.8:0;
// partida simulada com gols, assistências e cartões
function wcSim(C,w,a,b,knock){const xa=wcXI(C,w,a),xb=wcXI(C,w,b),ra=xiStr(w,xa)+hostBonus(C,a),rb=xiStr(w,xb)+hostBonus(C,b);
 let ga=pois(1.25*Math.pow(ra/rb,5.5)),gb=pois(1.25*Math.pow(rb/ra,5.5));const ev=[];
 const add=(tm,n,xi,m0,m1)=>{for(let k=0;k<n;k++){const sc=wpick(w,xi,WG);ev.push({t:tm,p:sc,as:rnd()<.72?wpick(w,xi,WA,sc):null,m:m0+((rnd()*(m1-m0))|0)})}};
 add(0,ga,xa,1,91);add(1,gb,xb,1,91);let pa=null,pb=null;
 if(knock&&ga===gb){const ea=pois(.3*Math.pow(ra/rb,4)),eb=pois(.3*Math.pow(rb/ra,4));add(0,ea,xa,91,121);add(1,eb,xb,91,121);ga+=ea;gb+=eb;
  if(ga===gb){pa=0;pb=0;let i=0;while(true){if(rnd()<.76)pa++;if(rnd()<.76)pb++;i++;if(i>=5&&pa!==pb)break;if(i>20){pa++;break}}}}
 ev.sort((x,y)=>x.m-y.m);const cards=[];
 for(const[tm,xi]of[[0,xa],[1,xb]]){const ny=pois(1.7),nr=rnd()<.045?1:0;for(let k=0;k<ny+nr;k++){const id=wpick(w,xi,{CB:3,DM:3,CM:2,LB:2,RB:2,AM:1,LW:1,RW:1,ST:1,GK:.2});cards.push({t:tm,p:id,c:k<ny?'y':'r',m:1+((rnd()*90)|0)})}}
 return{a,b,ga,gb,pa,pb,ev,cards,xi:[xa,xb]}}
// placar, artilharia, cartões e suspensões; o jogo conta para quem cumpria suspensão
function wcApply(C,w,r){for(const tm of[0,1]){const i=tm?r.b:r.a;for(const id of C.sq[TEAMS[i].s]||[]){const s=C.sus[id];if(s&&s.b>0&&s.from!==r)s.b--}}
 for(const e of r.ev||[]){if(e.p!=null)C.sc[e.p]=(C.sc[e.p]||0)+1;if(e.as!=null)C.as[e.as]=(C.as[e.as]||0)+1}
 const reds=new Set();for(const c of r.cards||[]){if(c.p==null)continue;const s=C.sus[c.p]||(C.sus[c.p]={y:0,b:0});
  if(c.c==='y'){if(reds.has(c.p))continue;s.y++;if(s.y>=2){s.y=0;s.b+=1;s.from=r}}else{reds.add(c.p);s.b+=1;s.from=r;if(c.c==='yr')s.y=Math.max(0,s.y-1)}}
 // forma e estatística da seleção para quem joga
 if(r.xi)r.xi.forEach((xi,tm)=>{const gf=tm?r.gb:r.ga,ga=tm?r.ga:r.gb;for(const id of xi){if(id==null)continue;const d=w.pl[id];if(!d)continue;const g=(r.ev||[]).filter(e=>e.p===id).length,as=(r.ev||[]).filter(e=>e.as===id).length;
  const rt=r.rt&&r.rt[id]!=null?r.rt[id]:rateOf(w,id,Math.sign(gf-ga),gf,ga,g,as);d.f=d.f*.8+rt*.2;const W_=d.wc||(d.wc=[0,0,0]);W_[0]++;W_[1]+=g;W_[2]+=as}})}
const wcWin=r=>r.ga>r.gb?r.a:r.gb>r.ga?r.b:r.pa>r.pb?r.a:r.b,wcLose=r=>wcWin(r)===r.a?r.b:r.a;
function wcTable(C,gi){const g=C.groups[gi],T={};for(const i of g)T[i]={i,j:0,v:0,e:0,d:0,gp:0,gc:0,p:0};
 for(const m of C.gm[gi]){const r=m.res;if(!r)continue;const A=T[m.a],B=T[m.b];A.j++;B.j++;A.gp+=r.ga;A.gc+=r.gb;B.gp+=r.gb;B.gc+=r.ga;
  if(r.ga>r.gb){A.v++;B.d++;A.p+=3}else if(r.gb>r.ga){B.v++;A.d++;B.p+=3}else{A.e++;B.e++;A.p++;B.p++}}
 return Object.values(T).sort((x,y)=>y.p-x.p||(y.gp-y.gc)-(x.gp-x.gc)||y.gp-x.gp||TEAMS[y.i].r-TEAMS[x.i].r)}
function wcThirds(C){return C.groups.map((g,gi)=>({...wcTable(C,gi)[2],g:gi})).sort((x,y)=>y.p-x.p||(y.gp-y.gc)-(x.gp-x.gc)||y.gp-x.gp||TEAMS[y.i].r-TEAMS[x.i].r)}
function wcBuildR32(C){const tb=C.groups.map((g,gi)=>wcTable(C,gi)),th=wcThirds(C).slice(0,8),tg=th.map(x=>x.g);
 const slots=WC_R32.map((m,k)=>m[1].startsWith('3:')?k:-1).filter(k=>k>=0),allow=slots.map(k=>WC_R32[k][1].slice(2).split('').map(ch=>GL.indexOf(ch)));
 // terceiros: cada vaga aceita só alguns grupos (casamento por tentativa)
 const asg=new Array(slots.length).fill(-1),used=new Set();
 const go=s=>{if(s===slots.length)return true;for(const g of allow[s])if(tg.includes(g)&&!used.has(g)){used.add(g);asg[s]=g;if(go(s+1))return true;used.delete(g)}return false};
 if(!go(0)){const free=tg.slice();slots.forEach((_,s)=>asg[s]=free[s])}
 const who=code=>{if(code.startsWith('3:')){const s=slots.indexOf(WC_R32.findIndex(m=>m[1]===code));return th.find(x=>x.g===asg[s]).i}return tb[GL.indexOf(code[1])][+code[0]-1].i};
 C.ko.r32=WC_R32.map(([x,y])=>({a:who(x),b:who(y),res:null}));C.q3=tg}
function wcNextKo(C,rd){const prev=C.ko[WC_RD[WC_RD.indexOf(rd)-(rd==='f'?2:1)]];
 if(rd==='r16')C.ko.r16=WC_R16.map(([x,y])=>({a:wcWin(C.ko.r32[x].res),b:wcWin(C.ko.r32[y].res),res:null}));
 else if(rd==='qf')C.ko.qf=WC_QF.map(([x,y])=>({a:wcWin(C.ko.r16[x].res),b:wcWin(C.ko.r16[y].res),res:null}));
 else if(rd==='sf')C.ko.sf=WC_SF.map(([x,y])=>({a:wcWin(C.ko.qf[x].res),b:wcWin(C.ko.qf[y].res),res:null}));
 else if(rd==='tp')C.ko.tp=[{a:wcLose(C.ko.sf[0].res),b:wcLose(C.ko.sf[1].res),res:null}];
 else if(rd==='f')C.ko.f=[{a:wcWin(C.ko.sf[0].res),b:wcWin(C.ko.sf[1].res),res:null}]}
const wcStageList=['g1','g2','g3','r32','r16','qf','sf','tp','f'];
function wcMatches(C,st){if(st.startsWith('g'))return C.gm.flat().filter(m=>m.md===st);return C.ko[st]||[]}
function wcMine(C){if(C.done||C.team==null)return null;return wcMatches(C,C.stage).find(m=>!m.res&&(m.a===C.team||m.b===C.team))||null}
// fecha a rodada atual (simulando o que falta) e prepara a próxima
function wcRound(C,w,userRes){const st=C.stage,ms=wcMatches(C,st);
 for(const m of ms){if(m.res)continue;const r=userRes&&m.a===userRes.a&&m.b===userRes.b?userRes:wcSim(C,w,m.a,m.b,!st.startsWith('g'));m.res=r;wcApply(C,w,r)}
 const nx=wcStageList[wcStageList.indexOf(st)+1];
 if(st==='g3'){wcBuildR32(C);for(const id in C.sus)C.sus[id].y=0}
 if(st==='qf')for(const id in C.sus)C.sus[id].y=0;
 if(!nx){C.ch=wcWin(C.ko.f[0].res);C.done=true;C.stage='done';return}
 if(!nx.startsWith('g')&&nx!=='r32')wcNextKo(C,nx);C.stage=nx}
function wcSimAll(C,w){while(!C.done)wcRound(C,w,null)}
function wcAlive(C,i){if(C.stage.startsWith('g'))return true;if(C.done)return C.ch===i;const ms=wcMatches(C,C.stage);return ms.some(m=>m.a===i||m.b===i)}
function wcStageOf(C,i){if(C.done&&C.ch===i)return'champ';
 if(C.ko.tp&&C.ko.tp[0].a===i||C.ko.tp&&C.ko.tp[0].b===i){const r=C.ko.tp[0].res;return!r?'tp':wcWin(r)===i?'third':'fourth'}
 for(let k=WC_RD.length-1;k>=0;k--){const rd=WC_RD[k];if(rd==='tp')continue;const R=C.ko[rd];const m=R&&R.find(m=>m.a===i||m.b===i);if(!m)continue;
  if(!m.res)return rd;if(wcWin(m.res)!==i)return'out_'+rd;return rd==='f'?'champ':rd==='sf'?'f':WC_RD[k+1]}
 if(C.ko.r32)return'out_g';return'g'}
function wcTop(C,w,n){return Object.entries(C.sc).map(([id,g])=>{const k=id==='me'?'me':+id;return{id:k,n:pname(w,k),g,a:C.as[id]||0,c:natIdx(pbase(w,k).nat)}}).sort((x,y)=>y.g-x.g||y.a-x.a).slice(0,n)}
