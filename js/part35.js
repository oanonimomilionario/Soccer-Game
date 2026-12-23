// SoccerGame — parte 35: notícias do mercado nas carreiras — transferências feitas, acertos, empréstimos e rumores,
// com fotinho do jogador e escudos dos clubes; 50 matérias diferentes e a reportagem completa ao tocar

/* ---------- 50 matérias: [chave, tipo, condição] ---------- */
// tipos: done (oficial), loan (empréstimo), free (fim de contrato), pend (acertado para a próxima janela), rum (rumor), me (o seu jogador)
const MN_TPL=[
 ['d_rec','done',o=>o.fee>=80e6,1],['d_big1','done',o=>o.fee>=40e6,1],['d_big2','done',o=>o.fee>=40e6,1],
 ['d_mid1','done',o=>o.fee>=10e6&&o.fee<40e6,1],['d_mid2','done',o=>o.fee>=10e6&&o.fee<40e6,1],['d_mid3','done',o=>o.fee>=10e6&&o.fee<40e6,1],
 ['d_low1','done',o=>o.fee<10e6,1],['d_low2','done',o=>o.fee<10e6,1],
 ['d_young','done',o=>o.age<=21,2],['d_young2','done',o=>o.age>21&&o.age<=23,2],['d_vet','done',o=>o.age>=30,2],
 ['d_gk','done',o=>o.ln===0,2],['d_def','done',o=>o.ln===1,1],['d_mid','done',o=>o.ln===2,1],['d_att','done',o=>o.ln===3,1],
 ['d_rival','done',o=>o.same,2],['d_abroad','done',o=>!o.same,1],['d_hi','done',o=>o.ov>=85,3],
 ['l_1','loan',()=>true,1],['l_2','loan',()=>true,1],['l_3','loan',()=>true,1],['l_young','loan',o=>o.age<=21,2],
 ['f_1','free',()=>true,1],['f_2','free',()=>true,1],['f_vet','free',o=>o.age>=31,2],
 ['p_1','pend',()=>true,1],['p_2','pend',()=>true,1],['p_3','pend',()=>true,1],['p_4','pend',()=>true,1],['p_5','pend',()=>true,1],
 ['r_int','rum',()=>true,1],['r_scout','rum',()=>true,1],['r_bid','rum',()=>true,1],['r_rej','rum',()=>true,1],['r_talk','rum',()=>true,1],
 ['r_want','rum',()=>true,1],['r_agent','rum',()=>true,1],['r_clause','rum',()=>true,1],['r_comp','rum',o=>o.ov>=80,1],['r_coach','rum',()=>true,1],
 ['r_med','rum',()=>true,1],['r_ext','rum',()=>true,1],['r_swap','rum',()=>true,1],['r_young','rum',o=>o.age<=21,3],['r_star','rum',o=>o.ov>=85,3],['r_jan','rum',o=>o.winter,3],
 ['m_off','me',()=>false,0],['m_rum','me',()=>false,0],['m_sign','me',()=>false,0],['m_loan','me',()=>false,0]];
const MN_PCT={r_int:[20,45],r_scout:[10,35],r_bid:[35,60],r_rej:[30,55],r_talk:[55,80],r_want:[35,60],r_agent:[30,55],r_clause:[40,65],r_comp:[25,50],r_coach:[30,55],r_med:[80,95],r_ext:[15,35],r_swap:[25,45],r_young:[20,45],r_star:[10,30],r_jan:[25,50],m_rum:[20,45]};
const MN_SRC=['Diário da Bola','Radar do Mercado','Jornal do Gramado','Bastidores FC','Planeta Transferências','Folha da Arquibancada','Apito Inicial','Boletim da Bola'];
// artigos em português: "a Juventus", "o Real Madrid"
const MN_FEM=/^(Roma|Juventus|Juve |Atalanta|Lazio|Fiorentina|Udinese|Cremonese|Sampdoria|Real Sociedad|Inter\b|Virtus|Carrarese|Salernitana|Reggiana|Spal)/;
function mnArt(i){const n=(TEAMS[i]&&TEAMS[i].n)||'';return MN_FEM.test(n)?['a','A','da','à','na','pela']:['o','O','do','ao','no','pelo']}
function mnVars(w,a){const b=pbase(w,a.id)||{},d=w.pl[a.id]||{},nm=a.id==='me'?((typeof pc!=='undefined'&&pc&&pc.name)||b.n):b.n;
 const V={p:esc(nm),s:esc(surname(nm)),pos:(t('pos_'+(b.pos||'CM'))||'').toLowerCase(),age:d.a||b.age||25,ov:Math.floor(d.o||b.ovr||70),fee:money(a.fee||0),pct:a.pct||0,
  d:a.eff?fmtD(a.eff,{day:'numeric',month:'long'}):'',lgt:esc(c34LgName(a.to)),lgf:esc(c34LgName(a.from))};
 try{V.val=money(pvalue(w,a.id))}catch(e){V.val='–'}
 for(const[k,i]of[['t',a.to],['f',a.from]]){if(i==null||!TEAMS[i])continue;const n=esc(tn(i)),A=mnArt(i);V[k]=n;V['o_'+k]=A[0]+' '+n;V['O_'+k]=A[1]+' '+n;V['do_'+k]=A[2]+' '+n;V['ao_'+k]=A[3]+' '+n;V['no_'+k]=A[4]+' '+n;V['pelo_'+k]=A[5]+' '+n}
 return V}
const mnFill=(s,V)=>String(s).replace(/\{(\w+)\}/g,(m,k)=>V[k]!=null?V[k]:m);
function mnKey(a,w,avoid){if(a.key)return a.key;const b=pbase(w,a.id)||{},d=w.pl[a.id]||{};
 const o={fee:a.fee||0,age:d.a||25,ov:Math.floor(d.o||70),ln:POS_LINE[b.pos]??2,same:!!(TEAMS[a.from]&&TEAMS[a.to]&&TEAMS[a.from].g===TEAMS[a.to].g),winter:!!a.winter};
 const pool=[];for(const x of MN_TPL)if(x[1]===a.cat&&x[2](o))for(let k=0;k<x[3];k++)pool.push(x[0]);
 if(!pool.length)return a.cat==='rum'?'r_int':a.cat==='pend'?'p_1':a.cat==='loan'?'l_1':a.cat==='free'?'f_1':'d_mid1';
 const fresh=avoid?pool.filter(k=>!avoid.has(k)):pool,P=fresh.length?fresh:pool;
 return P[c34h((a.id==='me'?'me':a.id)+'|'+a.d+'|'+a.to)%P.length]}
// a matéria escolhida fica gravada na notícia: não muda depois e não repete as vizinhas
function mnKeyed(list,w){const recent=[];for(const a of list){const src=a._src;let k=a.key||(src&&src.nk);if(!k){k=mnKey(a,w,new Set(recent));if(src)src.nk=k}a.key=k;recent.push(k);if(recent.length>7)recent.shift()}}
function mnText(w,a){const k=a.key||(a.key=mnKey(a,w));if(a.cat==='rum'||k==='m_rum'){const r=MN_PCT[k]||[20,50];if(!a.pct)a.pct=Math.round((r[0]+(c34h(k+a.id+a.d)%(r[1]-r[0]+1)))/5)*5}
 const V=mnVars(w,a);return{h:mnFill(t('mn_'+k+'_h'),V),b:mnFill(t('mn_'+k+'_b'),V),k}}

/* ---------- rumores da semana (fixos durante a semana, mudam na seguinte) ---------- */
const MN_RC=new WeakMap();
function mnRumors(C,n){const{L,w}=C,x=hubToday(L),wk=Math.floor(Date.parse(x+'T12:00:00Z')/6048e5),key=L.season+'|'+wk;
 const c=MN_RC.get(w);if(c&&c.key===key)return c.list;
 const mk=w.mk||{},rank=mk.rank||ALLC,ri={};rank.forEach((cl,i)=>ri[cl]=i);
 const busy=new Set((mk.deals||[]).filter(d=>!d.done).map(d=>d.id)),rec=new Set((mk.log||[]).slice(0,24).map(e=>e.id)),R=c34Rng(c34h('rum|'+key)),cand=[];
 for(const k in w.pl){if(k==='me')continue;const d=w.pl[k];if(d.c==null||d.c<0||!TEAMS[d.c]||d.o<74||d.a>33||d.ln)continue;const id=+k;if(busy.has(id)||rec.has(id))continue;cand.push(id)}
 const Wt=cand.map(id=>Math.pow(Math.max(1,w.pl[id].o-70),1.6)),tot=Wt.reduce((a,b)=>a+b,0),win=winAt(L.season,x),out=[],seen=new Set();
 for(let g=0;g<n*5&&out.length<n&&tot>0;g++){let r=R()*tot,j=0;for(;j<cand.length-1;j++){r-=Wt[j];if(r<=0)break}const id=cand[j];if(seen.has(id))continue;seen.add(id);
  const d=w.pl[id],from=d.c,fr=ri[from]!=null?ri[from]:200,opts=rank.filter(cl=>cl!==from&&ri[cl]<=fr+6&&ri[cl]<70);if(!opts.length)continue;
  const to=opts[(R()*Math.min(opts.length,20))|0];let v=2e6;try{v=pvalue(w,id)}catch(e){}
  out.push({cat:'rum',id,from,to,fee:Math.round(v*(1.05+R()*.4)/1e5)*1e5,d:isoAdd(x,-((R()*6)|0)),winter:!!(win&&win.k==='winter')})}
 const used=new Set();for(const a of out){a.key=mnKey(a,w,used);used.add(a.key)}
 MN_RC.set(w,{key,list:out});return out}

/* ---------- monta o noticiário ---------- */
let MN_LIST=[];
function mnBuild(C){const{L,w,k}=C,mk=w.mk||mkInit(w,L.season),x=hubToday(L),out=[];
 if(k==='pc'&&pc){const club=pcClub();
  if(pc.move)out.push({cat:'me',key:'m_sign',id:'me',from:pc.move.from!=null?pc.move.from:club,to:pc.move.c,fee:pc.move.fee,eff:pc.move.eff,d:pc.move.ag||x,pri:3});
  (pc.offers||[]).forEach(o=>out.push({cat:'me',key:'m_off',id:'me',from:club,to:o.c,fee:o.fee,d:x,pri:3}));
  if(pc.loanList&&!pc.loan)out.push({cat:'me',key:'m_loan',id:'me',from:club,to:club,d:(pc.loanList&&pc.loanList.d)||x,pri:2});
  try{const l=(w.pl.me.l||[]).slice(-3),av=l.length>=3?l.reduce((a,b)=>a+b,0)/3:0;if(!pc.move&&!(pc.offers||[]).length&&av>=7.2){const rank=(mk.rank||ALLC).filter(c=>c!==club).slice(0,16);const wk=Math.floor(Date.parse(x+'T12:00:00Z')/6048e5);
   out.push({cat:'me',key:'m_rum',id:'me',from:club,to:rank[c34h('me'+wk)%rank.length],d:x,pri:2})}}catch(e){}}
 const hist=[];for(const e of mk.log.slice(0,36)){if(!TEAMS[e.from]||!TEAMS[e.to])continue;hist.push({cat:e.loan?'loan':e.free?'free':'done',id:e.id,from:e.from,to:e.to,fee:e.fee||0,d:e.d,mine:e.id==='me',pri:1,_src:e})}
 for(const d of mk.deals)if(!d.done&&!d.void&&TEAMS[d.from]&&TEAMS[d.to])hist.push({cat:'pend',id:d.id,from:d.from,to:d.to,fee:d.fee||0,eff:d.eff,d:d.ag||x,pri:1,_src:d});
 hist.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);try{mnKeyed(hist.filter(a=>a.id==='me'?!!w.pl.me:!!w.pl[a.id]),w)}catch(e){}out.push(...hist);
 for(const r of mnRumors(C,10))out.push({...r});
 const ok=out.filter(a=>a.id==='me'?!!w.pl.me:!!w.pl[a.id]&&!!pbase(w,a.id));
 ok.sort((a,b)=>a.d<b.d?1:a.d>b.d?-1:(b.pri||0)-(a.pri||0));return ok.slice(0,44)}
function mnTag(a){if(a.cat==='me'||a.mine)return['me',t('c34TagMe')];return{done:['done',t('c34TagDone')],loan:['loan',t('c34TagLoanN')],free:['free',t('c34TagFree')],pend:['pend',t('c34TagPend')],rum:['rum',t('c34TagRum')]}[a.cat]}
function mnKitClub(a){return a.cat==='rum'||a.key==='m_off'||a.key==='m_rum'||a.key==='m_loan'?a.from:a.to}
function mnSrc(a){return MN_SRC[c34h(a.id+'|'+a.d+'|'+a.cat)%MN_SRC.length]}
function mnCrests(a){if(a.key==='m_loan')return`<span class="mncr">${chip(TEAMS[a.from])}</span>`;return`<span class="mncr">${chip(TEAMS[a.from])}<i>›</i>${chip(TEAMS[a.to])}</span>`}
function mnCard(C,a,i,big){const w=C.w,kc=mnKitClub(a),[tc,tl]=mnTag(a),tx=mnText(w,a),T=TEAMS[kc];let look;try{look=plook(w,a.id)}catch(e){return''}
 const lead=big?`<p class="mnld">${tx.b.split(/(?<=[.!?])\s/)[0]}</p>`:'';
 const meta=a.cat==='rum'?`<span class="mnpct"><u><i style="width:${a.pct}%"></i></u>${a.pct}%</span>`:a.fee&&a.cat!=='loan'&&a.cat!=='free'?`<span class="mnfee">${money(a.fee)}</span>`:'';
 return`<button class="mnc ${big?'big':''} c-${tc}" data-act="mnOpen" data-v="${i}" style="--k1:${c34Deep(kc)};--k2:${c34Acc(kc)};--d:${Math.min(i,12)*40}ms">
  <span class="mnth">${T&&T.logo?`<img class="mnwm" src="logos/${T.logo}.png" alt="">`:''}${bustSVG(look,kitOf(kc),big?118:62)}${mnCrests(a)}</span>
  <span class="mntx"><span class="mntg"><em class="t-${tc}">${tl}</em><small>${mnSrc(a)} · ${fmtD(a.d,{day:'numeric',month:'short'})}</small></span><b class="mnh">${tx.h}</b>${lead}${meta}</span></button>`}
function mnArticle(C,a){const w=C.w,kc=mnKitClub(a),[tc,tl]=mnTag(a),tx=mnText(w,a),b=pbase(w,a.id),d=w.pl[a.id],look=plook(w,a.id),ov=Math.floor(d.o);
 const st=d.s||[0,0,0,0],gk=b.pos==='GK';let nat='';try{nat=natFlagMini(pNat(w,a.id))}catch(e){}
 const nm=a.id==='me'?pc.name:b.n;let val='–';try{val=money(pvalue(w,a.id))}catch(e){}
 const facts=[[t('ageS'),d.a],[t('pos'),posS(b.pos)],[t('c34Ovr'),ov],[t('c34Val'),val],
  ...(a.fee&&a.cat!=='loan'&&a.cat!=='free'&&a.key!=='m_loan'?[[a.cat==='rum'?t('c34Est'):t('fee'),money(a.fee)]]:[]),...(a.eff?[[t('c34When'),fmtD(a.eff,{day:'numeric',month:'short'})]]:[]),
  [t('c34Season'),gk?t('c34SeasonGk',st[0]||0,st[3]||0):t('c34SeasonP',st[0]||0,st[1]||0,st[2]||0)]];
 const pct=a.cat==='rum'||a.key==='m_rum'?`<div class="mnthm"><small>${t('c34Chance')}</small><u><i style="width:${a.pct}%"></i></u><b>${a.pct}%</b></div>`:'';
 const paras=tx.b.split(/(?<=[.!?])\s(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ])/);const p1=paras.slice(0,Math.ceil(paras.length/2)).join(' '),p2=paras.slice(Math.ceil(paras.length/2)).join(' ');
 return`<div class="mnart" style="--k1:${c34Deep(kc)};--k2:${c34Acc(kc)}">
  <div class="mnav">${TEAMS[kc].logo?`<img class="mnwm" src="logos/${TEAMS[kc].logo}.png" alt="">`:''}<div class="mnfig">${figureSVG(look,kitOf(kc),{num:d.n})}</div>
   <div class="mnmv">${chip(TEAMS[a.from])}${a.key==='m_loan'?'':`<i>➜</i>${chip(TEAMS[a.to])}`}</div><div class="mnpn"><b>${esc(nm)}</b><small>${nat}${posS(b.pos)} · ${ov}</small></div></div>
  <div class="mnbd"><div class="mntg"><em class="t-${tc}">${tl}</em><small>${mnSrc(a)} · ${fmtD(a.d,{weekday:'long',day:'numeric',month:'long'})}</small></div>
   <h2>${tx.h}</h2><p class="mnp1">${p1}</p>${p2?`<p>${p2}</p>`:''}${pct}
   <div class="mnfx">${facts.map(([l,v],i)=>`<span class="${i===facts.length-1?'w2':''}"><small>${l}</small><b>${v}</b></span>`).join('')}</div>
   ${btn(t('c34Close'),'mnClose',{cls:'big mnx'})}</div></div>`}
ACT.mnOpen=v=>{const a=MN_LIST[+v];if(!a)return;const C=hctx();if(!C||!C.w)return;let ov=$('mnov');if(!ov){ov=document.createElement('div');ov.id='mnov';document.body.appendChild(ov)}
 ov.innerHTML=`<div class="mnbg" data-act="mnClose"></div>${mnArticle(C,a)}`;ov.hidden=false;ov.className='on';const x=ov.querySelector('.mnbd');if(x)x.scrollTop=0};
ACT.mnClose=()=>{const ov=$('mnov');if(ov){ov.hidden=true;ov.innerHTML='';ov.className=''}};
{const _sb=window.sgBack;window.sgBack=function(){const ov=$('mnov');if(ov&&!ov.hidden){ACT.mnClose();return true}return _sb?_sb.apply(this,arguments):false}}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const ov=$('mnov');if(ov&&!ov.hidden)ACT.mnClose()}});

/* ---------- aba Mercado: Notícias primeiro; Feitas, Acertadas e Clubes continuam ---------- */
const mnSegB=on=>`<button class="${on?'sel':''}" data-act="mkTab" data-v="news">${t('c34News')}</button>`;
{const _mk=TABF.market;TABF.market=C=>{if(!HB.mk)HB.mk='news';if(HB.mk!=='news'){const r=_mk(C);if(r&&r.b)r.b=r.b.replace('<div class="seg mkseg">',`<div class="seg mkseg">${mnSegB(false)}`);return r}
 const{L,w}=C,mk=w.mk||mkInit(w,L.season),x=curDate(L),W=winAt(L.season,x),nx=winNext(L.season,x),f={day:'numeric',month:'long'};
 const st=W?t('winOpen',fmtD(W.e,f)):nx?t('winClosed',fmtD(nx.s,f)):'',pendN=mk.deals.filter(d=>!d.done).length+(C.k==='pc'&&pc&&pc.move?1:0);
 const seg=`<div class="seg mkseg">${mnSegB(true)}${C.k==='mc'?`<button data-act="mkTab" data-v="clubs">${t('mkClubs')}</button>`:''}<button data-act="mkTab" data-v="done">${t('mkDone')} (${mk.log.length})</button><button data-act="mkTab" data-v="pend">${t('mkPend')} (${pendN})</button></div>`;
 const f0=HB.mnf||'all',fl=`<div class="mnfl">${[['all',t('c34FAll')],['off',t('c34FOff')],['rum',t('c34FRum')]].map(([k,l])=>`<button class="${f0===k?'sel':''}" data-act="mnF" data-v="${k}">${l}</button>`).join('')}</div>`;
 const head=`<div class="row mnhd"><div class="mkst"><b class="${W?'val':''}" style="font:800 18px/1 'Barlow Condensed',sans-serif;text-transform:uppercase">${W?t('winIsOpen'):t('winIsClosed')}</b><span class="note">${C.k==='mc'?`${t('budget')}: <b class="val">${money(Math.max(0,mk.bud[C.club]||0))}</b> · `:''}${st}</span></div>${seg}</div>`;
 let list=[];try{list=mnBuild(C)}catch(e){console.error(e)}MN_LIST=list;
 const shown=list.map((a,i)=>[a,i]).filter(([a])=>f0==='rum'?a.cat==='rum'||a.key==='m_rum':f0==='off'?a.cat!=='rum'&&a.key!=='m_rum':true);
 let body;if(!shown.length)body=`<p class="note">${t('c34NoNews')}</p>`;
 else{const[fa,fi]=shown[0];body=`<div class="mnw">${mnCard(C,fa,fi,true)}<div class="mnl">${shown.slice(1).map(([a,i])=>mnCard(C,a,i,false)).join('')}</div></div>`}
 return{b:pnl(null,head+fl+body,{cls:'grow mnpnl'})}}}
ACT.mnF=v=>{HB.mnf=v;renderHub(true)};
