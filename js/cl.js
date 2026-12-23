// SoccerGame — UEFA Champions League no formato atual (fase de liga com 36 clubes, 8 jogos cada,
// play-offs, oitavas, quartas e semis em ida e volta, final em jogo único). Datas reais de 2026/27.
const CL_START=['ARS','AVL','LIV','MCI','MUN','ATM','BAR','BET','RMA','VIL','PSG','BAY','INT','BVB','NAP','ROM','COM','RBL','VFB','LIL','RCL','FCP','SCP','PSV','FEY','BRU','GAL','FEN','SHK','SLA','SLO','AEK','LAS','BOD','VIK','SAB'];
let CL_MD=['09-09','10-13','10-20','11-03','11-24','12-08','01-19','01-27'];
let CL_KO=[['po',1,'02-16'],['po',2,'02-23'],['r16',1,'03-09'],['r16',2,'03-16'],['qf',1,'04-06'],['qf',2,'04-13'],['sf',1,'04-27'],['sf',2,'05-04'],['f',1,'06-05']];
let CL_RD=['po','r16','qf','sf','f'];
// anúncio dos classificados e sorteios (fase de liga, play-offs e chave das oitavas até a final)
let CL_DRAWS=[['ann','08-26'],['dlp','08-27'],['dpo','01-29'],['dko','02-26']];const CL_DK=['ann','dlp','dpo','dko'];
// configuração da competição ativa (a Europa League e a Conference League trocam estes valores)
let CL_NAME='Champions League',CL_LOGO='ucl-white',CL_SK='cs',CL_POTS=4,CL_KEY='cl',CL_ONE=false,CL_FSHOW=true;// CL_ONE: copas em jogo único
const isDraw=e=>CL_DK.includes(e.k);
// datas no mesmo dia da semana de 2026/27 (como as rodadas da liga), deslocadas 52 semanas por temporada
const clD=(season,md)=>{const d=`${+md.slice(0,2)>=7?2026:2027}-${md}`;if(season===2026)return d;const x=new Date(d+'T12:00:00Z');x.setUTCDate(x.getUTCDate()+yDays(season-2026));return x.toISOString().slice(0,10)};
const shufA=a=>{for(let i=a.length-1;i>0;i--){const j=(rnd()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* ---------- sorteio da fase de liga: 2 adversários de cada pote (1 em casa, 1 fora) ---------- */
function clConf(a,b){const la=lgOf(a),lb=lgOf(b);return la&&la===lb&&la!=='ot'}
function clPM(edges,verts){const adj=new Map(verts.map(v=>[v,[]]));for(const e of edges){adj.get(e[0]).push(e);adj.get(e[1]).push(e)}
 const used=new Set(),pick=[];let steps=0;
 const rec=()=>{if(used.size===verts.length)return true;if(++steps>20000)return false;let bo=null;
  for(const v of verts){if(used.has(v))continue;const o=adj.get(v).filter(e=>!used.has(e[0])&&!used.has(e[1]));if(!o.length)return false;if(!bo||o.length<bo.length)bo=o}
  for(const e of shufA(bo.slice())){used.add(e[0]);used.add(e[1]);pick.push(e);if(rec())return true;pick.pop();used.delete(e[0]);used.delete(e[1])}return false};
 return rec()?pick:null}
function clDraw(teams){if(CL_POTS===6)return clDraw6(teams);const pots=[0,1,2,3].map(p=>teams.slice(p*9,p*9+9));
 for(let tries=0;tries<200;tries++){const M=[];let ok=true;
  for(let i=0;i<4&&ok;i++)for(let j=i;j<4&&ok;j++){let done=false;
   for(let t=0;t<300&&!done;t++){const A=shufA(pots[i].slice()),B=i===j?A:shufA(pots[j].slice()),m=[];
    if(i===j){for(let k=0;k<9;k++)m.push([A[k],A[(k+1)%9]])}else for(let k=0;k<9;k++){m.push([A[k],B[k]]);m.push([B[k],A[(k+1)%9]])}
    if(tries>150||m.every(([a,b])=>!clConf(a,b))){M.push(...m);done=true}}
   if(!done)ok=false}
  if(!ok)continue;
  for(let r=0;r<40;r++){let left=M.map((m,i)=>[m[0],m[1],i]);const D=[];let fail=false;
   for(let d=0;d<CL_MD.length;d++){const p=clPM(left,teams);if(!p){fail=true;break}const s=new Set(p.map(e=>e[2]));D.push(p.map(e=>[e[0],e[1]]));left=left.filter(e=>!s.has(e[2]))}
   if(!fail)return{pots,lp:D}}}
 return null}
// Conference League: 6 potes de 6, um adversário de cada pote (3 em casa, 3 fora), 6 rodadas
function clOrient(M,teams){const adj=new Map(teams.map(v=>[v,[]]));M.forEach((m,i)=>{adj.get(m[0]).push(i);adj.get(m[1]).push(i)});const used=new Set(),out=[];
 for(const s of teams){const st=[s],path=[];while(st.length){const v=st[st.length-1],a=adj.get(v);while(a.length&&used.has(a[a.length-1]))a.pop();
  if(!a.length){st.pop();continue}const i=a.pop();used.add(i);const m=M[i],u=m[0]===v?m[1]:m[0];out.push([v,u]);st.push(u)}}
 return out}
function clDraw6(teams){const pots=[0,1,2,3,4,5].map(p=>teams.slice(p*6,p*6+6));
 for(let tries=0;tries<300;tries++){const M=[];
  for(let i=0;i<6;i++)for(let j=i;j<6;j++){let m=null;for(let t=0;t<200;t++){const A=shufA(pots[i].slice()),B=i===j?A:shufA(pots[j].slice()),c=[];
    if(i===j)for(let k=0;k<6;k+=2)c.push([A[k],A[k+1]]);else for(let k=0;k<6;k++)c.push([A[k],B[k]]);
    if(tries>200||c.every(([a,b])=>!clConf(a,b))){m=c;break}}if(!m)break;M.push(...m)}
  if(M.length!==108)continue;const O=clOrient(M,teams);
  for(let r=0;r<40;r++){let left=O.map((m,i)=>[m[0],m[1],i]);const D=[];let fail=false;
   for(let d=0;d<6;d++){const p=clPM(left,teams);if(!p){fail=true;break}const s=new Set(p.map(e=>e[2]));D.push(p.map(e=>[e[0],e[1]]));left=left.filter(e=>!s.has(e[2]))}
   if(!fail)return{pots,lp:D}}}
 return null}
function newCL(season,codes,w){const ids=codes.map(c=>typeof c==='number'?c:CODE2T[c]).filter(i=>i!=null);
 const teams=ids.slice().sort((a,b)=>clubStr(w,b)-clubStr(w,a));
 const ev=CL_MD.map((md,i)=>({d:clD(season,md),k:'lp',i})).concat(CL_KO.map(([r,leg,md])=>({d:clD(season,md),k:r,leg})),CL_DRAWS.map(([k,md])=>({d:clD(season,md),k}))).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
 return{season,teams,pots:null,lp:null,lr:[],ko:{},ev,ch:null}}
// sorteios: fase de liga (potes pela força atual), play-offs (9º/10º contra 23º/24º…) e chave das oitavas
function clDoDraw(C,e,w){if(e.k==='dlp'){C.teams.sort((a,b)=>clubStr(w,b)-clubStr(w,a));const dr=clDraw(C.teams);C.pots=dr.pots;C.lp=dr.lp;return}
 if(e.k==='dpo'){const tb=clTable(C).map(r=>r.i),po=[];for(let g=0;g<4;g++){const S=shufA([tb[8+2*g],tb[9+2*g]]),U=shufA([tb[22-2*g],tb[23-2*g]]);po.push({s:S[0],u:U[0],g:3-g},{s:S[1],u:U[1],g:3-g})}C.ko.po=po;return}
 if(e.k==='dko'){const tb=clTable(C).map(r=>r.i),r16=[];for(let g=0;g<4;g++){const S=shufA([tb[2*g],tb[2*g+1]]),W=shufA(C.ko.po.filter(t=>t.g===g).map(t=>t.w));r16.push({s:S[0],u:W[0],sd:2*g},{s:S[1],u:W[1],sd:2*g+1})}
  const bySeed=r16.slice().sort((a,b)=>tb.indexOf(a.s)-tb.indexOf(b.s));C.ko.r16=[0,7,3,4,1,6,2,5].map(k=>bySeed[k])}}
/* ---------- tabela da fase de liga ---------- */
function clTable(C){const R={};for(const i of C.teams)R[i]={i,j:0,v:0,e:0,d:0,gp:0,gc:0,p:0};
 for(const md of C.lr)for(const m of md){const A=R[m.a],B=R[m.b];A.j++;B.j++;A.gp+=m.ga;A.gc+=m.gb;B.gp+=m.gb;B.gc+=m.ga;
  if(m.ga>m.gb){A.v++;B.d++;A.p+=3}else if(m.gb>m.ga){B.v++;A.d++;B.p+=3}else{A.e++;B.e++;A.p++;B.p++}}
 return Object.values(R).sort((x,y)=>y.p-x.p||(y.gp-y.gc)-(x.gp-x.gc)||y.gp-x.gp||y.v-x.v||TEAMS[x.i].s.localeCompare(TEAMS[y.i].s))}
/* ---------- mata-mata ---------- */
// play-offs: 9º–16º (cabeças, decidem em casa) contra 17º–24º; oitavas: 1º–8º contra os vencedores, em chave fixa
function clMakeRound(C,r){if(CL_ONE){cupMakeRound(C,r);return}const tb=clTable(C);
 if(r==='po'){C.ko.po=[0,1,2,3,4,5,6,7].map(k=>({s:tb[8+k].i,u:tb[23-k].i}));return}
 if(r==='r16'){const w=C.ko.po.map(x=>x.w);C.ko.r16=[0,1,2,3,4,5,6,7].map(k=>({s:tb[k].i,u:w[7-k]}));C.ko.r16=[0,7,3,4,1,6,2,5].map(k=>C.ko.r16[k]);return}
 const prev=C.ko[CL_RD[CL_RD.indexOf(r)-1]];const W=prev.map(x=>x.w),o=[];for(let k=0;k<W.length;k+=2)o.push({s:W[k],u:W[k+1]});C.ko[r]=o}
// ida na casa do "u", volta na casa do "s"; final em campo neutro
function clLegTeams(t,leg,r){return r==='f'||CL_ONE?[t.s,t.u]:leg===1?[t.u,t.s]:[t.s,t.u]}
function clTieDone(t,r){const L1=t.l1,L2=t.l2;if(r==='f'||CL_ONE){const m=L1;t.w=m.ga>m.gb||(m.ga===m.gb&&m.pa>m.pb)?t.s:t.u;return}
 const s=L1.gb+L2.ga,u=L1.ga+L2.gb;if(s!==u){t.w=s>u?t.s:t.u;return}t.w=L2.pa>L2.pb?t.s:t.u}
function aggOf(t){return t.l1?[t.l1.gb,t.l1.ga]:[0,0]}// placar agregado do ponto de vista [s,u] antes da volta
// simula um jogo (decide na prorrogação e nos pênaltis quando precisa)
function clSimMatch(w,a,b,opt){const r=simDetailed(w,a,b,{...opt,sk:CL_SK,neutral:opt.neutral});let need=opt.decide?opt.decide(r):false;
 if(need){if(rnd()<.45){const t=rnd()<.5?0:1,xi=pickXI(w,t?b:a,clubForm(t?b:a));const sc=wpick(w,xi,WG);r.ev.push({t,p:sc,as:null,m:91+((rnd()*29)|0)});if(t)r.gb++;else r.ga++;need=opt.decide(r)}
  if(need){let pa=0,pb=0,i=0;while(true){if(rnd()<.76)pa++;if(rnd()<.76)pb++;i++;if(i>=5&&pa!==pb)break;if(i>30){pa++;break}}r.pa=pa;r.pb=pb}}
 return r}
const clCompact=r=>({a:r.a,b:r.b,ga:r.ga,gb:r.gb,pa:r.pa,pb:r.pb,ev:r.ev});
// partidas de um evento: [{a,b,decide,tie}]
function clMatchesOf(C,e){if(isDraw(e))return[];if(e.k==='lp')return C.lp?C.lp[e.i].map(([a,b])=>({a,b})):[];
 if(!C.ko[e.k])clMakeRound(C,e.k);
 return C.ko[e.k].map(t=>{const[a,b]=clLegTeams(t,e.leg,e.k);const last=e.k==='f'||CL_ONE||e.leg===2;
  return{a,b,tie:t,decide:last?(r=>{if(e.k==='f'||CL_ONE)return r.ga===r.gb;const[s,u]=aggOf(t);return s+r.ga===u+r.gb}):null}})}
function clApply(C,e,m,r){if(e.k==='lp'){(C.lr[e.i]=C.lr[e.i]||[]).push(clCompact(r));return}
 const t=m.tie;if(e.leg===1)t.l1=clCompact(r);else t.l2=clCompact(r);if(e.k==='f'||CL_ONE){t.l1=clCompact(r)}
 if(e.k==='f'||CL_ONE||e.leg===2){clTieDone(t,e.k);if(e.k==='f')C.ch=t.w}}
// clube do jogador/técnico num evento ainda não jogado
function clMyMatch(C,e,club){if(e.done||isDraw(e))return null;if(e.k==='lp'&&!C.lp)return null;if(e.k!=='lp'&&!C.ko[e.k]){const pr=CL_RD[CL_RD.indexOf(e.k)-1];if(e.k==='po'){if(C.lr.length<CL_MD.length)return null}else if(!C.ko[pr]||C.ko[pr].some(t=>t.w==null))return null}
 return clMatchesOf(C,e).find(m=>m.a===club||m.b===club)||null}
function clNextEv(C){return C?C.ev.find(e=>!e.done)||null:null}
// processa um evento inteiro (todos os jogos do dia), exceto o jogo do usuário se ele já foi jogado ao vivo
function clRunEvent(L,e,userRes,ctx){const C=L.cl,w=L.w,out=[];if(isDraw(e)){if(!e.done)clDoDraw(C,e,w);e.done=true;return out}for(const m of clMatchesOf(C,e)){
  let r;if(userRes&&m.a===userRes.a&&m.b===userRes.b)r=userRes;
  else{const o={decide:m.decide,neutral:e.k==='f'};if(ctx&&ctx.club!=null&&(m.a===ctx.club||m.b===ctx.club)){o[m.a===ctx.club?'xiA':'xiB']=ctx.xi(ctx.club)}
   r=clSimMatch(w,m.a,m.b,o)}
  clApply(C,e,m,r);if(ctx&&ctx.club!=null&&(m.a===ctx.club||m.b===ctx.club))out.push(r)}
 e.done=true;return out}
// chamado pelo worldTick: todos os eventos da Champions antes da data D
function clTick(L,D){const C=L.cl;if(!C)return;for(const e of C.ev){if(e.done||e.d>=D)continue;
 if(isDraw(e)&&myClDraw(L)===e||e.k==='f'&&clFinalShow(L,e))break;// o usuário vê o sorteio antes de seguir
 const ctx=typeof clUserCtx==='function'?clUserCtx(L):null,mine=ctx&&clMyMatch(C,e,ctx.club);
 const out=clRunEvent(L,e,null,mine?ctx:null);
 if(mine&&out.length){L._natOut=L._natOut||[];for(const r of out){const v=typeof clubView==='function'?clubView(w0(L),r,ctx.club):null;if(v){v.d=e.d;v.cl=e.k;L._natOut.push(v)}if(typeof clAfterSim==='function')clAfterSim(L,r)}}
 if(e.k==='lp'&&e.i===CL_MD.length-1||e.k!=='lp')clNews(L,e)}}
const w0=L=>L.w;
function clNews(L,e){if(!L.news||typeof addNews!=='function')return;const C=L.cl;
 if(e.k==='ann'){addNews(L,C.teams.includes(L.team)?'nClIn':'nClAnn',TEAMS[L.team].s);return}
 if(e.k==='dlp'&&C.lp&&C.teams.includes(L.team)){const op=C.lp.map(d=>d.find(x=>x.includes(L.team))).map(m=>TEAMS[m[0]===L.team?m[1]:m[0]].s);addNews(L,'nClDraw',op.join(', '));return}
 if(isDraw(e))return;
 if(e.k==='lp'){const tb=clTable(C),me=L.team,p=tb.findIndex(r=>r.i===me)+1;if(p)addNews(L,'nClLp',TEAMS[me].s,p)}
 else if(e.k==='f'&&C.ch!=null)addNews(L,'nClChamp',TEAMS[C.ch].n)}
// termina a competição (fim de temporada) e define os classificados da próxima
function clFinish(L){const C=L.cl;if(!C||C.fin)return;C.fin=1;for(const e of C.ev)if(!e.done){const ctx=typeof clUserCtx==='function'?clUserCtx(L):null;clRunEvent(L,e,null,ctx&&clMyMatch(C,e,ctx.club)?ctx:null);clNews(L,e)}
 L.w.clq=clQualify(L);(L.w.clh=L.w.clh||[]).push({s:C.season,ch:C.ch})}
// próximos classificados: top 5 da Premier League e da LaLiga + clubes de "Outros" + campeão
function clQualify(L){const set=new Set();const tbs={[L.lg]:table(L)};for(const k in L.ox||{})tbs[k]=table(L.ox[k]);
 for(const k of LG_KEYS)if(tbs[k])tbs[k].slice(0,{pl:5,ll:5,de:4,it:4,l1:4,nl:2}[k]||4).forEach(r=>set.add(r.i));for(const c of OT)set.add(c);
 const ch=L.cl&&L.cl.ch;if(ch!=null&&!set.has(ch)){const weak=OT.slice().sort((a,b)=>clubStr(L.w,a)-clubStr(L.w,b))[0];set.delete(weak);set.add(ch)}
 const arr=[...set];while(arr.length>36){const weak=arr.filter(i=>lgOf(i)==='ot').sort((a,b)=>clubStr(L.w,a)-clubStr(L.w,b))[0];arr.splice(arr.indexOf(weak),1)}
 return arr}
// artilharia da Champions
function clTop(w,teams,kind,n){const set=new Set(teams),rows=[];for(const id in w.pl){const d=w.pl[id],s=d[CL_SK];if(!s||!s[0])continue;const key=id==='me'?'me':+id;
 const v=kind==='a'?s[2]:kind==='rt'?s[5]/s[0]:s[1];if(kind!=='rt'&&v<=0)continue;if(kind==='rt'&&s[0]<3)continue;rows.push({id:key,v,ap:s[0],c:d.c,n:pbase(w,key).n})}
 rows.sort((x,y)=>y.v-x.v||x.ap-y.ap);return rows.slice(0,n||30)}
// fase em que o clube está (texto curto)
function clStage(C,club){if(!C||!C.teams.includes(club))return null;if(C.ch===club)return'ch';
 if(CL_ONE){for(let i=CL_RD.length-1;i>=0;i--){const R=C.ko[CL_RD[i]];if(!R)continue;const t=R.find(t=>t.s===club||t.u===club);if(t)return t.w==null?CL_RD[i]:t.w===club?(CL_RD[i+1]||'ch'):'out_'+CL_RD[i]}return C.bye&&C.bye.includes(club)?'r16':'r1'}
 for(let i=CL_RD.length-1;i>=0;i--){const R=C.ko[CL_RD[i]];if(!R)continue;const t=R.find(t=>t.s===club||t.u===club);if(t)return t.w==null?CL_RD[i]:t.w===club?(CL_RD[i+1]||'ch'):'out_'+CL_RD[i]}
 if(C.lr.length===CL_MD.length){const p=clTable(C).findIndex(r=>r.i===club)+1;return p<=8?'r16':p<=24?'po':'out_lp'}return'lp'}

// próximo anúncio/sorteio que o usuário deve ver (antes da próxima data da liga)
function myClDraw(L){const C=L&&L.cl;if(!C)return null;const e=clNextEv(C);if(!e||!isDraw(e))return null;
 if(!C.teams.includes(L.team))return L.mode==='ucl'&&e.k==='ann'?e:null;// só as competições que disputamosconst st=clStage(C,L.team);if(st&&st.startsWith('out_'))return null;
 return e}

// final que o usuário assiste mesmo sem jogar (vídeo + campeão)
function clFinalShow(L,e){return false&&CL_FSHOW&&L.mode!=='ucl'&&!e.done&&!clMyMatch(L.cl,e,L.team)&&clNextEv(L.cl)===e}
