// SoccerGame — parte 47: carreira de técnico repensada.
// Perfil do jogador com as ações (titular, camisa, renovar, vender, emprestar), propostas que chegam pelos seus
// jogadores, busca no mercado com filtros e times separados por liga, painel do técnico (carreira, conquistas,
// histórico, estatísticas, clubes interessados, pedir demissão) e o aviso de proposta na tela inicial.

/* ================= 0. BASE ================= */
function mcOn47(){return typeof mc!=='undefined'&&!!mc&&!!mc.lg&&HB.k==='mc'}
function ci47(f){CI_ON++;CI=null;try{return f()}finally{CI_ON--;CI=null}}
function sea47(){return mc.lg.season}
function today47(){return hubToday(mc.lg)}
function wage47(id){const L=mc.lg,w=L.w;try{const F=finOf(L);return finWeekly(w,id,finLg(L),finSize(F,L).v)}catch(e){return 0}}
// salário renovado: o fator fica guardado no jogador e entra na folha
{const _fw=finWeekly;finWeekly=function(w,id,lg,s){const v=_fw(w,id,lg,s),d=w.pl[id];return d&&d.wf?Math.min(900e3,Math.round(v*d.wf)):v}}
function pend47(id){try{return mc.lg.w.mk.deals.find(d=>!d.done&&d.id===id)||null}catch(e){return null}}
function slots47(){const w=mc.lg.w;return mcSlots(w)}
const K47=a=>{if(!DICT[a[0]])K(...a)};

/* ================= 1. PERFIL DO JOGADOR COM AS AÇÕES ================= */
// antes os botões de camisa e titular ficavam enormes por cima do perfil. Agora há um painel "Ações" à direita.
function pa47(id,back){if(HB.k!=='mc'||!mcOn47()||mc.fired)return;const L=mc.lg,w=L.w,d=w.pl[id];if(!d)return;
 const st=document.querySelector('#ui .stage.pfst');if(!st)return;document.querySelectorAll('#ui .pfx').forEach(e=>e.remove());
 const mine=d.c===L.team,s=L.season,b=pbase(w,id),v=pvalue(w,id),p=pend47(id);let h='';
 if(mine){const xi=slots47().includes(id),tl=(mc.tl47||{})[id];
  h+=btn(xi?t('xiOut'):t('xiIn'),'xi47',{v:id,cls:'sm',ico:'squad',sub:xi?t('pa47Xi'):t('pa47Bench')});
  h+=btn(t('shirt')+' #'+d.n,'mcNum',{v:id,cls:'sm',ico:'opts',sub:t('pa47Num')});
  h+=btn(t('rn47'),'rn47',{v:id,cls:'sm',ico:'pen46',sub:t('rn47S',(d.ct!=null?d.ct:s)+1,money(wage47(id)))});
  if(p)h+=`<p class="note pa47n">${p.to===L.team?t('pendingIn',fmtD(p.eff,{day:'numeric',month:'short'})):t('pendingOut',fmtD(p.eff,{day:'numeric',month:'short'}))} · ${tn(p.to===L.team?p.from:p.to)}</p>`;
  else if(d.ln&&d.ln.from!==L.team)h+=`<p class="note pa47n">${t('pa47OnLoanIn',tn(d.ln.from))}</p>`;
  else{h+=btn(t('sl47Sell'),'sl47',{v:id+':s',cls:'sm red',ico:'money',sub:tl&&tl.k==='s'?t('sl47Listed'):t('value')+' '+money(v)});
   h+=btn(t('sl47Loan'),'sl47',{v:id+':l',cls:'sm',ico:'swap',sub:tl&&tl.k==='l'?t('sl47LListed'):t('sl47LoanS')})}}
 else{const T=TEAMS[d.c];h+=`<div class="pa47c">${chip(T)}<span><b>${esc(tn(d.c))}</b><small>${t('ctUntil',(d.ct!=null?d.ct:s)+1)}</small></span></div>`;
  h+=btn(t('pa47Bid'),'pa47Bid',{v:id,cls:'p sm',ico:'money',sub:t('value')+' '+money(v)});
  if(lst47(id))h+=`<p class="note pa47n">${t(lst47(id)==='l'?'sr47OnLoanL':'sr47OnSaleL')}</p>`}
 st.insertAdjacentHTML('beforeend',`<div class="pa47">${pnl(t('pa47T'),`<div class="col">${h}</div>`,{cls:'grow'})}</div>`)}
{const _ps=profileScreen;profileScreen=function(id,back){const r=_ps(id,back);try{PA47.back=back;pa47(id,back)}catch(e){console.error(e)}return r}}
const PA47={back:null};
const prof47=id=>profileScreen(id,PA47.back);
// titular/reserva direto pelo perfil: troca com alguém da mesma linha (fica no perfil)
ACT.xi47=v=>{const w=mc.lg.w,id=v==='me'?'me':+v,S_=slots47().slice(),line=POS_LINE[pbase(w,id).pos],i=S_.indexOf(id);
 if(i>=0){const bench=clubIds(w,mc.lg.team).filter(x=>!S_.includes(x)&&!isBan(w,w._comp||lgOf(mc.lg.team),x)).sort((a,b)=>(POS_LINE[pbase(w,b).pos]===line)-(POS_LINE[pbase(w,a).pos]===line)||w.pl[b].o-w.pl[a].o);
  if(!bench.length){toast(t('pa47NoBench'));return}S_[i]=bench[0]}
 else{let j=-1,lo=1e9;S_.forEach((x,k)=>{if(x==null||POS_LINE[pbase(w,x).pos]!==line||pbase(w,x).pos==='GK'&&pbase(w,id).pos!=='GK')return;if(w.pl[x].o<lo){lo=w.pl[x].o;j=k}});
  if(j<0)S_.forEach((x,k)=>{if(x!=null&&pbase(w,x).pos!=='GK'&&w.pl[x].o<lo){lo=w.pl[x].o;j=k}});if(j<0)return;S_[j]=id}
 mc.slots=S_;mc.xi=S_.slice();persist();prof47(id)};
ACT.pa47Bid=v=>{const id=+v,w=mc.lg.w;CV.c=w.pl[id].c;CV.id=id;CV.fee=null;CV.msg=null;PGS.cv=0;clubScreen()};
// número da camisa: ao trocar volta para o perfil (já fazia) — e o voltar do perfil não se perde
{const _ns=ACT.mcNumSet;ACT.mcNumSet=v=>{_ns(v);try{const id=v.split(':')[0];prof47(id==='me'?'me':+id)}catch(e){}}}
TI.pen46='<path d="M44 8l12 12-28 28H16V36zM40 16l8 8"/>';

/* ================= 2. RENOVAR CONTRATO ================= */
// o jogador pede um aumento (mais se for titular, jovem e bom, ou se ainda tem anos de contrato) e aceita no máximo
// alguns anos conforme a idade. Cada recusa endurece a conversa (+3% no pedido).
const RN47={id:null,y:3,p:.1,msg:null,ok:null};
function rnDemand47(id){const L=mc.lg,w=L.w,d=w.pl[id],s=L.season,ovr=Math.floor(d.o),age=d.a,left=Math.max(0,(d.ct??s)-s),xi=slots47().includes(id);
 const h=((hid(+id)>>>3)%1000)/1000,tries=mc.rn47&&mc.rn47[id]&&mc.rn47[id].s===s?mc.rn47[id].n:0;
 let r=.03+Math.max(0,ovr-70)*.009+(xi?.07:0)+(age<=24&&ovr>=78?.08:0)+(left>=2?.06:left>=1?.02:0)+h*.06+tries*.03-(age>=32?.08:0);
 return{r:clamp(Math.round(r*100)/100,-.05,.65),maxY:age>=34?1:age>=32?2:age>=30?3:5,left}}
function rnScreen47(keep){const id=RN47.id,L=mc.lg,w=L.w,d=w.pl[id],b=pbase(w,id),s=L.season;RER=()=>rnScreen47(true);
 const D=rnDemand47(id),cur=wage47(id),nw=Math.round(cur*(1+RN47.p));RN47.y=clamp(RN47.y,1,5);
 const left=pnl(null,`<div class="rn47h">${fifaCard(w,id,{cls:'sm'})}<div class="col"><b class="rn47n">${esc(b.n)}</b>
  <div class="pfr"><small>${t('rn47Now')}</small><b>${t('ctUntil',(d.ct??s)+1)}</b></div><div class="pfr"><small>${t('rn47Wage')}</small><b>${money(cur)}${t('perWk47')}</b></div>
  <div class="pfr"><small>${t('ageS')}</small><b>${t('age',d.a)}</b></div><p class="note">${t('rn47Hint',D.maxY)}</p></div></div>`,{cls:'grow'});
 const msg=RN47.msg?`<div class="bidm ${RN47.ok?'ok':'no'}">${RN47.msg}</div>`:'';
 const right=pnl(t('rn47Offer'),`${spin(t('rn47Years'),t('rn47Yv',RN47.y,s+RN47.y+1),'rn47Y',{cls:'sm'})}${spin(t('rn47Raise'),(RN47.p>=0?'+':'')+Math.round(RN47.p*100)+'%','rn47P',{cls:'sm'})}
  <div class="pfr"><small>${t('rn47New')}</small><b class="val">${money(nw)}${t('perWk47')}</b></div>${msg}<div class="mt-auto col">${RN47.ok?btn(t('rn47Back'),'rn47B',{cls:'p'}):btn(t('rn47Go'),'rn47Go',{cls:'p',ico:'pen46'})}</div>`,{cls:'grow'});
 scr(layout({title:t('rn47')+' · '+esc(b.n),back:'rn47B',stage:'g2 rn47st',body:left+right}),{cls:'sub',keep:!!keep})}
ACT.rn47=v=>{RN47.id=v==='me'?'me':+v;const D=rnDemand47(RN47.id);RN47.y=Math.min(3,D.maxY);RN47.p=Math.max(0,Math.round((D.r-.05)*20)/20);RN47.msg=null;RN47.ok=null;rnScreen47()};
ACT.rn47Y=v=>{RN47.y=clamp(RN47.y+(+v),1,5);RN47.msg=null;rnScreen47(true)};
ACT.rn47P=v=>{RN47.p=clamp(Math.round((RN47.p+(+v)*.05)*100)/100,-.1,1);RN47.msg=null;rnScreen47(true)};
ACT.rn47B=()=>{RER=null;prof47(RN47.id)};
ACT.rn47Go=()=>{const id=RN47.id,L=mc.lg,w=L.w,d=w.pl[id],s=L.season,D=rnDemand47(id),nm=esc(pname(w,id));
 if(RN47.y>D.maxY){RN47.ok=false;RN47.msg=t('rn47NoY',nm,D.maxY);rnScreen47(true);return}
 if(RN47.p+.001<D.r){mc.rn47=mc.rn47||{};const R=mc.rn47[id];mc.rn47[id]={s,n:R&&R.s===s?R.n+1:1};RN47.ok=false;RN47.msg=t('rn47NoP',nm,Math.round(D.r*100));rnScreen47(true);return}
 d.ct=s+RN47.y;d.wf=Math.round((d.wf||1)*(1+RN47.p)*1000)/1000;if(mc.rn47)delete mc.rn47[id];
 addNews(L,'nRenew47',pname(w,id),TEAMS[L.team].s,d.ct+1);RN47.ok=true;RN47.msg=t('rn47Ok',nm,d.ct+1,money(wage47(id)));persist();rnScreen47(true)};

/* ================= 3. VENDER E EMPRESTAR ================= */
// até 3 clubes que precisam da posição e têm dinheiro (ou, no empréstimo, que dariam minutos a ele); ou colocar na
// lista e esperar as propostas chegarem nos próximos dias.
function slOffers47(L,id,loan,n){const w=L.w,mk=w.mk,d=w.pl[id],b=pbase(w,id),ln=POS_LINE[b.pos],v=pvalue(w,id),need=[1,4,3,3][ln]||3,out=[];
 return ci47(()=>{for(const x of ALLC){if(x===d.c||!lgOk46(x)||(mk.lock||[]).includes(x)||clubIds(w,x).length>=33)continue;
  const same=clubIds(w,x).filter(i=>POS_LINE[pbase(w,i).pos]===ln).map(i=>w.pl[i].o).sort((a,b)=>b-a),weak=same.length>=need?same[need-1]:60,str=clubStr(w,x);
  if(loan){if(d.o<weak-2||d.o>weak+9||str>clubStr(w,d.c)+1)continue}else{if(d.o<weak-5||(mk.bud[x]||0)<v*.8||cap45(x)<v*.75)continue}
  const s=(d.o-weak)+((hid(x*31+(+id||7))%100)/100)*4+(loan?-(str-70)*.05:(mk.bud[x]||0)/6e7);out.push({c:x,s})}
  out.sort((a,b)=>b.s-a.s);return out.slice(0,n||3).map((o,i)=>({c:o.c,loan:!!loan,fee:loan?r5(clamp(v*.05,1e5,cap45(o.c)*.1)):r5(Math.min(cap45(o.c),v*(.86+((hid(o.c+(+id||3))%30)/100))-i*v*.03))}))})}
const SL47={id:null,loan:false,msg:null,ok:null,offs:null,key:null};
function slScreen47(keep){const id=SL47.id,L=mc.lg,w=L.w,d=w.pl[id],b=pbase(w,id),v=pvalue(w,id),loan=SL47.loan,x=today47();RER=()=>slScreen47(true);
 const key=id+':'+loan+':'+x;if(SL47.key!==key||!SL47.offs){SL47.key=key;SL47.offs=slOffers47(L,id,loan,3)}
 const minOk=lineCount(w,L.team,POS_LINE[b.pos])>LINE_MIN[POS_LINE[b.pos]],tl=(mc.tl47||{})[id],W=winAt(L.season,curDate(L)),nx=winNext(L.season,curDate(L));
 const rows=!minOk?`<p class="note">${t('sellMin')}</p>`:SL47.offs.length?SL47.offs.map((o,i)=>`<div class="sl47r">${chip(TEAMS[o.c])}<span><b>${esc(tn(o.c))}</b><small>${loan?t('sl47LoanFee'):t('fee')}: ${money(o.fee)}</small></span>${btn(t('sl47Acc'),'sl47Acc',{v:i,cls:'p sm'})}</div>`).join(''):`<p class="note">${t(loan?'sl47NoLoan':'sellNone')}</p>`;
 const left=pnl(null,`<div class="rn47h">${fifaCard(w,id,{cls:'sm'})}<div class="col"><b class="rn47n">${esc(b.n)}</b><div class="pfr"><small>${t('value')}</small><b class="val">${money(v)}</b></div>
  <div class="pfr"><small>${t('rn47Now')}</small><b>${t('ctUntil',(d.ct??L.season)+1)}</b></div><p class="note">${W?t('winOpen',fmtD(W.e,{day:'numeric',month:'long'})):nx?t('sl47Later',fmtD(nx.s,{day:'numeric',month:'long'})):''}</p></div></div>`,{cls:'grow'});
 const msg=SL47.msg?`<div class="bidm ${SL47.ok?'ok':'no'}">${SL47.msg}</div>`:'';
 const lst=minOk?btn(tl&&tl.k===(loan?'l':'s')?t('sl47Unlist'):t(loan?'sl47ListL':'sl47List'),'sl47List',{cls:'sm ghost',ico:'mail',sub:t(loan?'sl47ListLS':'sl47ListS')}):'';
 const right=pnl(t(loan?'sl47LoanNow':'sl47Now'),`${msg}<div class="col sl47l">${rows}</div><div class="mt-auto col">${lst}</div>`,{cls:'grow'});
 scr(layout({title:t(loan?'sl47Loan':'sl47Sell')+' · '+esc(b.n),back:'sl47B',stage:'g2 rn47st',body:left+right}),{cls:'sub',keep:!!keep})}
ACT.sl47=v=>{const[a,k]=String(v).split(':');SL47.id=a==='me'?'me':+a;SL47.loan=k==='l';SL47.msg=null;SL47.ok=null;SL47.offs=null;SL47.key=null;slScreen47()};
ACT.sl47B=()=>{RER=null;prof47(SL47.id)};
ACT.sl47Acc=v=>{const o=SL47.offs&&SL47.offs[+v];if(!o)return;const L=mc.lg,w=L.w,id=SL47.id,nm=esc(pname(w,id));
 confirmBox(t(o.loan?'sl47LoanQ':'sellQ',tn(o.c),money(o.fee),nm),()=>{doOut47(id,o.c,o.fee,o.loan);SL47.ok=true;const p=pend47(id);
  SL47.msg=p?t(o.loan?'sl47LoanLater':'soldLater',nm,tn(o.c),fmtD(p.eff,{day:'numeric',month:'long'})):t(o.loan?'sl47LoanDone':'sold',nm,tn(o.c),money(o.fee));SL47.offs=[];slScreen47(true)})};
ACT.sl47List=()=>{const id=SL47.id,k=SL47.loan?'l':'s';mc.tl47=mc.tl47||{};const cur=mc.tl47[id];
 if(cur&&cur.k===k){delete mc.tl47[id];SL47.msg=t('sl47Off');SL47.ok=true}else{mc.tl47[id]={k,d:today47()};SL47.msg=t(k==='l'?'sl47OnL':'sl47On');SL47.ok=true}persist();slScreen47(true)};
// saída do seu jogador (venda ou empréstimo): mesma regra de janela das compras
function doOut47(id,to,fee,loan){const L=mc.lg;myDeal(L,id,L.team,to,fee,!!loan);if(mc.tl47)delete mc.tl47[id];mc.in47=(mc.in47||[]).filter(o=>o.id!==id);
 try{const s=mc.slots;if(s&&s.includes(id)&&!pend47(id)){mc.slots=null;mc.xi=null}}catch(e){}persist()}

/* ================= 4. PROPOSTAS QUE CHEGAM PELOS SEUS JOGADORES ================= */
// toda semana: quem está na lista recebe propostas com frequência; os destaques do elenco, raramente, mesmo sem lista
function in47Week(){if(!mcOn47()||mc.fired)return;const L=mc.lg;if(L.done)return;const x=today47(),wk=wkOf(x);if(mc.in47w===wk)return;mc.in47w=wk;
 const w=L.w;mc.in47=(mc.in47||[]).filter(o=>w.pl[o.id]&&w.pl[o.id].c===L.team&&!pend47(o.id)&&isoAdd(o.d,28)>=x);
 const tl=mc.tl47||{};let n=0;
 for(const k in tl){const id=k==='me'?'me':+k;if(!w.pl[id]||w.pl[id].c!==L.team||pend47(id)){delete tl[k];continue}
  if(rnd()>(tl[k].k==='l'?.6:.55))continue;const have=new Set(mc.in47.filter(o=>o.id===id).map(o=>o.c)),O=slOffers47(L,id,tl[k].k==='l',4).filter(o=>!have.has(o.c));
  if(O.length){const o=O[(rnd()*Math.min(2,O.length))|0];mc.in47.push({id,c:o.c,fee:o.fee,loan:o.loan,d:x,k:id+':'+o.c+':'+x});n++}}
 // sem estar na lista: um clube quer muito um dos seus melhores e paga bem acima
 if(rnd()<.05){const ids=clubIds(w,L.team).filter(i=>!tl[i]&&!pend47(i)&&!w.pl[i].ln&&w.pl[i].tr!==L.season).sort((a,b)=>pvalue(w,b)-pvalue(w,a)).slice(0,6);
  const id=ids[(rnd()*ids.length)|0];if(id!=null){const O=slOffers47(L,id,false,3);if(O.length){const o=O[0];mc.in47.push({id,c:o.c,fee:r5(Math.min(cap45(o.c),pvalue(w,id)*(1.12+rnd()*.2))),loan:false,d:x,k:id+':'+o.c+':'+x,un:true});n++}}}
 if(n)persist()}
{const _r=renderHub;renderHub=function(...a){try{in47Week()}catch(e){console.error(e)}return _r(...a)}}
ACT.in47Acc=v=>{const o=(mc.in47||[]).find(x=>x.k===v);if(!o)return;const w=mc.lg.w,nm=esc(pname(w,o.id));
 confirmBox(t(o.loan?'sl47LoanQ':'sellQ',tn(o.c),money(o.fee),nm),()=>{doOut47(o.id,o.c,o.fee,o.loan);const p=pend47(o.id);
  toast(p?t(o.loan?'sl47LoanLater':'soldLater',nm,tn(o.c),fmtD(p.eff,{day:'numeric',month:'long'})):t(o.loan?'sl47LoanDone':'sold',nm,tn(o.c),money(o.fee)));renderHub(true)})};
ACT.in47No=v=>{mc.in47=(mc.in47||[]).filter(x=>x.k!==v);persist();renderHub(true)};

/* ================= 5. TRANSFERÊNCIAS: ABAS, CLUBES POR LIGA, BUSCA, PROPOSTAS ================= */
const LG47_ORD=['pl','ll','it','de','l1','pt','nl','ch','ll2','it2','de2','l2','nl2'];
function lgs47(){return LG47_ORD.filter(k=>LEAGUES[k]).concat(Object.keys(LEAGUES).filter(k=>!LG47_ORD.includes(k)))}
function mkSeg47(C){const mk=C.w.mk,pend=mk.deals.filter(d=>!d.done).length,inN=(mc.in47||[]).length,cur=HB.mk||'news';
 const B=(k,l)=>`<button class="${cur===k?'sel':''}" data-act="mkTab" data-v="${k}">${l}</button>`;
 return`<div class="seg mkseg mk47">${B('news',t('c34News'))}${B('srch',t('sr47'))}${B('clubs',t('mkClubs'))}${B('in47',t('in47T')+(inN?` <i class="in47n">${inN}</i>`:''))}${B('done',t('mkDone'))}${B('pend',t('mkPend')+(pend?` (${pend})`:''))}</div>`}
function mkHead47(C,seg){const{L,w}=C,mk=w.mk,x=curDate(L),W=winAt(L.season,x),nx=winNext(L.season,x),f={day:'numeric',month:'long'},st=W?t('winOpen',fmtD(W.e,f)):nx?t('winClosed',fmtD(nx.s,f)):'';
 return`<div class="row mnhd"><div class="mkst"><b class="${W?'val':''}" style="font:800 18px/1 'Barlow Condensed',sans-serif;text-transform:uppercase">${W?t('winIsOpen'):t('winIsClosed')}</b><span class="note">${t('budget')}: <b class="val">${money(Math.max(0,mk.bud[C.club]||0))}</b> · ${st}</span></div>${seg}</div>`}
{const _mk=TABF.market;TABF.market=C=>{if(C.k!=='mc'||!mc||mc.fired)return _mk(C);const seg=mkSeg47(C);
 if(HB.mk==='srch')return{b:pnl(null,mkHead47(C,seg)+srBody47(C),{cls:'grow sr47p'})};
 if(HB.mk==='in47')return{b:pnl(null,mkHead47(C,seg)+inBody47(C),{cls:'grow'})};
 if(HB.mk==='clubs')return{b:pnl(null,mkHead47(C,seg)+clBody47(C),{cls:'grow'})};
 const r=_mk(C);try{if(r&&r.b)r.b=r.b.replace(/<div class="seg mkseg">[\s\S]*?<\/div>/,seg)}catch(e){}return r}}
// clubes: primeiro a liga (como nos outros modos), depois os times dela
function clBody47(C){const k=HB.mkLg&&(LEAGUES[HB.mkLg]||HB.mkLg==='ot')?HB.mkLg:(lgOf(C.club)||'pl');HB.mkLg=k;
 const tabs=lgs47().map(x=>`<button class="lg47 ${x===k?'sel':''}" data-act="mkLg47" data-v="${x}">${LEAGUES[x].logo?`<img src="logos/${LEAGUES[x].logo}.png" alt="">`:''}<span>${esc(LEAGUES[x].n)}</span></button>`).join('')+`<button class="lg47 ${k==='ot'?'sel':''}" data-act="mkLg47" data-v="ot"><span>${t('others')}</span></button>`;
 const ids=(k==='ot'?(typeof OT!=='undefined'?OT:[]):LEAGUES[k].ids).slice().sort((a,b)=>clubStr(C.w,b)-clubStr(C.w,a));
 const cl=ids.map(c=>`<button class="pi ${c===C.club?'sel':''}" data-act="mkClub" data-v="${c}">${chip(TEAMS[c])}<span>${TEAMS[c].s}</span><small>${Math.round(clubStr(C.w,c))}</small></button>`);
 return`<div class="lg47s">${tabs}</div>`+pgList('mkc',cl).replace('class="pgb"','class="pgb cgrid cl47"')}
ACT.mkLg47=v=>{HB.mkLg=v;PGS.mkc=0;renderHub(true);paginate()};
// propostas recebidas pelos seus jogadores
function inBody47(C){const w=C.w,L=C.L,list=(mc.in47||[]).slice().sort((a,b)=>a.d<b.d?1:-1);
 if(!list.length)return`<p class="note">${t('in47None')}</p><p class="note">${t('in47How')}</p>`;
 const rows=list.map(o=>{const b=pbase(w,o.id),d=w.pl[o.id];return`<div class="in47r">${chip(TEAMS[o.c])}<span class="in47t"><b>${esc(tn(o.c))}${o.un?` <i class="in47u">${t('sp45Tag')}</i>`:''}</b><small>${esc(b.n)} · ${posS(b.pos)} · ${Math.floor(d.o)} · ${fmtD(o.d,{day:'numeric',month:'short'})}</small></span><span class="in47f"><small>${o.loan?t('bidLoan'):t('fee')}</small><b class="val">${money(o.fee)}</b></span>${btn(t('sl47Acc'),'in47Acc',{v:o.k,cls:'p sm'})}<button class="in47x" data-act="in47No" data-v="${o.k}" aria-label="${t('close')}">✕</button></div>`});
 return`<div class="col in47l">${rows.join('')}</div>`}

/* ================= 6. BUSCA DE JOGADORES ================= */
// filtros: nome, posição, overall (mín/máx), país, liga e time, e as listas de transferência e de empréstimo dos
// clubes (quem o clube aceita negociar: fora dos 14 principais, contrato no fim ou veterano reserva; para
// empréstimo, jovens sem espaço). Tocar no jogador abre o perfil com "Fazer proposta".
const SR47={q:'',pos:'all',mn:60,mx:99,nat:'all',lg:'all',club:'all',list:'all',sort:'o',cache:null};
const SR47_POS={all:null,gk:[0],def:[1],mid:[2],att:[3]};
function srLists47(){const L=mc.lg,w=L.w,key=L.season+':'+wkOf(today47())+':'+(w.mk.log.length);if(SR47.cache&&SR47.cache.key===key&&SR47.cache.w===w)return SR47.cache;
 const sale=new Set(),loan=new Set();ci47(()=>{for(const c of ALLC){if(c===L.team)continue;const ids=clubIds(w,c).filter(id=>id!=='me'&&!w.pl[id].ln),rank=ids.slice().sort((a,b)=>capScore(w,b)-capScore(w,a));
  rank.forEach((id,i)=>{const d=w.pl[id];if(d.tr===L.season)return;if(i>=14&&d.a>=24)sale.add(id);else if(d.ct!=null&&d.ct<=L.season&&i>=6)sale.add(id);else if(d.a>=32&&i>=11)sale.add(id);
   if(d.a<=23&&i>=12)loan.add(id)})}});SR47.cache={key,w,sale,loan};return SR47.cache}
function lst47(id){try{const C=srLists47();return C.loan.has(id)?'l':C.sale.has(id)?'s':null}catch(e){return null}}
function srNats47(w){const m=new Map();for(const id in w.pl){if(id==='me')continue;const n=pNat(w,+id);if(n)m.set(n,(m.get(n)||0)+1)}return[...m.entries()].sort((a,b)=>b[1]-a[1]).map(x=>x[0])}
function srRun47(){const L=mc.lg,w=L.w,q=SR47.q.trim().toLowerCase(),P=SR47_POS[SR47.pos],lists=SR47.list!=='all'?srLists47():null,out=[];
 const clubOk=c=>{if(c===L.team||c==null||c<0||!TEAMS[c])return false;if(SR47.club!=='all')return c===+SR47.club;if(SR47.lg==='all')return true;return SR47.lg==='ot'?TEAMS[c].g==='ot':lgOf(c)===SR47.lg};
 const nrm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),qq=q?nrm(q):'';
 for(const k in w.pl){if(k==='me')continue;const id=+k,d=w.pl[id];if(!clubOk(d.c))continue;const o=Math.floor(d.o);if(o<SR47.mn||o>SR47.mx)continue;
  const b=pbase(w,id);if(P&&!P.includes(POS_LINE[b.pos]))continue;if(SR47.nat!=='all'&&pNat(w,id)!==SR47.nat)continue;
  if(lists&&!(SR47.list==='l'?lists.loan:lists.sale).has(id))continue;if(qq&&!nrm(b.n).includes(qq))continue;out.push(id)}
 const sk=SR47.sort;out.sort((a,b)=>sk==='v'?pvalue(w,b)-pvalue(w,a):sk==='a'?w.pl[a].a-w.pl[b].a||w.pl[b].o-w.pl[a].o:w.pl[b].o-w.pl[a].o);return out}
function srBody47(C){const w=C.w,L=C.L;let ids=[];try{ids=srRun47()}catch(e){console.error(e)}
 const sel=(act,cur,opts)=>`<select class="sr47s" data-sr="${act}">${opts.map(([v,l])=>`<option value="${esc(String(v))}" ${String(v)===String(cur)?'selected':''}>${esc(l)}</option>`).join('')}</select>`;
 const lgO=[['all',t('sr47AllLg')]].concat(lgs47().map(k=>[k,LEAGUES[k].n]),[['ot',t('others')]]);
 const clubsOf=SR47.lg==='all'?[]:(SR47.lg==='ot'?(typeof OT!=='undefined'?OT:[]):LEAGUES[SR47.lg].ids).slice().sort((a,b)=>tn(a)<tn(b)?-1:1);
 const clO=[['all',t('sr47AllCl')]].concat(clubsOf.filter(c=>c!==L.team).map(c=>[c,tn(c)]));
 const natO=[['all',t('sr47AllNat')]].concat(srNats47(w).slice(0,80).map(n=>[n,tn(natIdx(n))||n]));
 const posB=['all','gk','def','mid','att'].map(k=>`<button class="${SR47.pos===k?'sel':''}" data-act="sr47Pos" data-v="${k}">${t('sr47P_'+k)}</button>`).join('');
 const lstB=[['all',t('sr47LAll')],['s',t('sr47LSale')],['l',t('sr47LLoan')]].map(([k,l])=>`<button class="${SR47.list===k?'sel':''}" data-act="sr47List" data-v="${k}">${l}</button>`).join('');
 const filt=`<div class="sr47f"><input class="sr47q" type="search" placeholder="${esc(t('sr47Name'))}" value="${esc(SR47.q)}" enterkeyhint="search">
  <div class="seg sr47pos">${posB}</div>${spin('OVR ≥',SR47.mn,'sr47Mn',{cls:'sm'})}${spin('OVR ≤',SR47.mx,'sr47Mx',{cls:'sm'})}
  ${sel('nat',SR47.nat,natO)}${sel('lg',SR47.lg,lgO)}${sel('club',SR47.club,clO)}<div class="seg sr47ls">${lstB}</div>
  ${sel('sort',SR47.sort,[['o',t('sr47SO')],['v',t('sr47SV')],['a',t('sr47SA')]])}</div>`;
 const lists=SR47.list!=='all'?srLists47():null;
 const rows=ids.slice(0,300).map(id=>{const b=pbase(w,id),d=w.pl[id],li=lst47(id);return lrow([`${chip(TEAMS[d.c])}`,`${esc(b.n)}${li?` <i class="sr47t ${li}">${t(li==='l'?'sr47TL':'sr47TS')}</i>`:''}`,posS(b.pos),d.a,`<b>${Math.floor(d.o)}</b>`,money(pvalue(w,id))],{act:'sr47Open',v:id})});
 const gc='--gc:26px minmax(0,1fr) 36px 30px 32px 66px';
 return filt+`<div class="row sr47h"><small class="note">${t('sr47N',ids.length)}</small>${pgc('sr')}</div>`+(rows.length?pgList('sr',rows,{head:lhead(['',t('player'),t('pos'),t('ageS'),'OVR',t('value')])}).replace('class="pgb"',`class="pgb" style="${gc}"`).replace('class="lhh"',`class="lhh" style="${gc}"`):`<p class="note">${t('sr47Empty')}</p>`)}
function srRefresh47(focus){PGS.sr=0;renderHub(true);paginate();if(focus){const q=document.querySelector('.sr47q');if(q){q.focus();try{const n=q.value.length;q.setSelectionRange(n,n)}catch(e){}}}}
ACT.sr47Pos=v=>{SR47.pos=v;srRefresh47()};ACT.sr47List=v=>{SR47.list=v;srRefresh47()};
ACT.sr47Mn=v=>{SR47.mn=clamp(SR47.mn+(+v)*(Math.abs(+v)>1?1:2),40,SR47.mx);srRefresh47()};
ACT.sr47Mx=v=>{SR47.mx=clamp(SR47.mx+(+v)*2,SR47.mn,99);srRefresh47()};
ACT.sr47Open=v=>{profileScreen(+v,'sr47Back')};
ACT.sr47Back=()=>{RER=null;openHub('mc','market')};
// campo de nome e menus: filtram sem perder o foco do teclado
let SR47T=0;
document.addEventListener('input',e=>{const q=e.target&&e.target.closest&&e.target.closest('.sr47q');if(!q)return;SR47.q=q.value;clearTimeout(SR47T);SR47T=setTimeout(()=>srRefresh47(true),380)},true);
document.addEventListener('change',e=>{const s=e.target&&e.target.closest&&e.target.closest('select.sr47s');if(!s)return;const k=s.dataset.sr,v=s.value;
 if(k==='lg'){SR47.lg=v;SR47.club='all'}else if(k==='club')SR47.club=v;else if(k==='nat')SR47.nat=v;else if(k==='sort')SR47.sort=v;srRefresh47()},true);

/* ================= 7. PAINEL DO TÉCNICO ================= */
// seção própria no menu: Carreira (resumo, reputação, pedir demissão), Conquistas, Histórico, Estatísticas e
// Clubes interessados (pela reputação: títulos, aproveitamento, metas cumpridas e o tamanho dos clubes dirigidos).
if(!TABS.mc.includes('co47'))TABS.mc.push('co47','tt47','st47','it47');
Object.assign(TICO,{co47:'me',tt47:'comp',st47:'rank',it47:'offers'});
{const i=HGRP.findIndex(g=>g.k==='central');if(!HGRP.some(g=>g.k==='coach'))HGRP.splice(i+1,0,{k:'coach',ic:'me',tabs:['co47','tt47','hist','st47','it47']});HG_LBL.coach='grpCoach'}
{const _hg=hubGroups;hubGroups=function(k){const gs=_hg(k);if(k!=='mc')return gs.filter(g=>g.k!=='coach'||g.tabs.some(x=>x!=='hist'));
 for(const g of gs)if(g.k!=='coach')g.tabs=g.tabs.filter(x=>x!=='hist');return gs.filter(g=>g.tabs.length)}}
// reputação 55–96
function rep47(){const L=mc.lg,w=L.w,H=mc.hist||[];const clubs=H.map(h=>h.club).concat(mc.fired?[]:[L.team]);
 const cs=clubs.length?clubs.reduce((a,c)=>a+clubStr(w,c),0)/clubs.length:clubStr(w,L.team);
 const tp=(mc.tt||[]).reduce((a,x)=>a+({lg:7,cup:3,cl:10,el:6,ecl:4}[x.k]||2),0),car=mc.car||[0,0,0],g=car[0]+car[1]+car[2],wr=g?car[0]/g:.4,ok=H.length?H.filter(h=>h.ok).length/H.length:.5;
 return clamp(Math.round(cs-4+Math.min(22,tp)+(g>=10?(wr-.42)*35:0)+(H.length?(ok-.5)*8:0)+Math.min(4,H.length)*.8-(mc.firedN||0)*2.5-(!H.length&&g<15?3:0)),55,96)}
function it47List(){const L=mc.lg,w=L.w,rep=rep47(),wk=wkOf(today47()),cur=mc.fired?null:L.team,C_=mc._it47;
 if(C_&&C_.wk===wk&&C_.rep===rep&&C_.cur===cur&&C_.s===L.season)return C_.list;
 const car=mc.car||[0,0,0],g=car[0]+car[1]+car[2],wr=g?car[0]/g:.4,tt=(mc.tt||[]).length,out=[];let tb=null;try{tb=table(L)}catch(e){}
 ci47(()=>{for(const c of ALLC){if(c===cur||!lgOk46(c))continue;const s=clubStr(w,c);if(s>rep+2.5||s<rep-13)continue;
  let sc=1-Math.abs(s-(rep-3))/11+(((hid(c*7919+wk)>>>5)%100)/100)*.5-.25,why=s<rep-8?'project':wr>.55&&g>=10?'wins':'fit';
  if(tb&&lgOf(c)===L.lg){const pos=tb.findIndex(r=>r.i===c)+1,ob=objFor(w,c);if(pos>ob+3&&L.round>=6){sc+=.35;why='bad'}}
  if(tt>=2&&s>=rep-4){sc+=.15;if(why!=='bad')why='titles'}out.push({c,sc,why})}});
 out.sort((a,b)=>b.sc-a.sc);const list=out.slice(0,8).map(o=>({c:o.c,why:o.why,lv:o.sc>1.1?3:o.sc>.8?2:1}));mc._it47={wk,rep,cur,s:L.season,list};return list}
// estatísticas da carreira (gols, jogos sem sofrer gol, maior vitória) a partir de agora
{const _af=afterMatch;afterMatch=function(C,res,played){const r=_af(C,res,played);try{if(C&&C.k==='mc'&&mc&&!mc.fired&&!mc.un47&&res){const club=C.club,home=res.a===club,gf=home?res.ga:res.gb,ga=home?res.gb:res.ga;
  if(typeof gf==='number'&&typeof ga==='number'){const S_=mc.st47=mc.st47||{gf:0,ga:0,cs:0,big:null,un:0,unB:0};S_.gf+=gf;S_.ga+=ga;if(!ga)S_.cs++;if(gf>ga&&(!S_.big||gf-ga>S_.big.d))S_.big={d:gf-ga,s:`${gf}–${ga}`,o:home?res.b:res.a,y:C.L.season};
   S_.un=gf>=ga?S_.un+1:0;S_.unB=Math.max(S_.unB,S_.un);const R=mc.rs47=mc.rs47||{gf:0,ga:0};R.gf+=gf;R.ga+=ga}}}catch(e){}return r}}
// a temporada que termina guarda vitórias/empates/derrotas e gols no histórico
{const _n=ACT.mcNext;ACT.mcNext=v=>{const rec=(mc.rec||[0,0,0]).slice(),rs=mc.rs47||{gf:0,ga:0},n0=mc.hist.length,club=mc.lg.team;const r=_n(v);
 try{const h=mc.hist[n0];if(h&&!mc.un47){h.rec=rec;h.gf=rs.gf;h.ga=rs.ga}mc.rs47={gf:0,ga:0}}catch(e){}return r}}
function coCard47(){const L=mc.lg,w=L.w,rep=rep47(),car=mc.car||[0,0,0],g=car[0]+car[1]+car[2],H=mc.hist||[];
 return`<div class="co47h">${mc.fired?`<span class="co47cr none">?</span>`:crx(L.team)}<div class="col"><b class="co47n">${esc(mc.name)}</b><small>${mc.fired?t('un47T'):t('co47At',tn(L.team))} · ${t('co47Since',(H.length+1))}</small>
  <div class="co47rep"><small>${t('rep47L')}</small><div class="xp"><i style="width:${Math.round((rep-55)/41*100)}%"></i></div><b>${rep}</b></div></div></div>
  <div class="co47k"><div><b>${(mc.tt||[]).length}</b><small>${t('titles')}</small></div><div><b>${H.length}</b><small>${t('seasons')}</small></div><div><b>${g}</b><small>${t('sGames')}</small></div><div><b>${g?Math.round(car[0]/g*100):0}%</b><small>${t('st47Wr')}</small></div></div>`}
TABF.co47=C=>{const L=C.L,H=mc.hist||[];const clubs=[...new Set(H.map(h=>h.club).concat(mc.fired?[]:[L.team]))];
 const left=pnl(t('tab_co47'),coCard47()+`<div class="co47cl"><small>${t('co47Clubs')}</small><div>${clubs.map(c=>`<span>${chip(TEAMS[c])}${esc(TEAMS[c].s)}</span>`).join('')}</div></div>`,{cls:'grow'});
 const it=mc.fired?[]:it47List().filter(x=>x.lv>=2).slice(0,3);
 const right=pnl(t('co47Now'),`${mc.fired?`<div class="verdict bad">${t(mc.res47?'un47Res':'fired')}</div>`:`<div class="pfr"><small>${t('board')}</small><b>${Math.round(mc.conf)}%</b></div><div class="pfr"><small>${t('co47Obj')}</small><b>${t('obj'+mc.obj)}</b></div>`}
  ${it.length?`<small class="note">${t('it47Top')}</small><div class="co47it">${it.map(x=>`<span>${chip(TEAMS[x.c])}${esc(TEAMS[x.c].s)}</span>`).join('')}</div>`:''}
  <div class="mt-auto col">${mc.fired?btn(t('un47Go'),'htab',{v:'home',cls:'p',ico:'home'}):btn(t('res47'),'res47',{cls:'red sm',ico:'me',sub:t('res47S')})}</div>`,{cls:'grow'});
 return{b:left+right,st:'g2'}};
TABF.tt47=C=>{const tt=(mc.tt||[]).slice().sort((a,b)=>b.s-a.s);const grp={};for(const x of tt)(grp[x.k]=grp[x.k]||[]).push(x);
 const ord=['cl','lg','el','ecl','cup'],kinds=ord.filter(k=>grp[k]).concat(Object.keys(grp).filter(k=>!ord.includes(k)));
 const sum=kinds.map(k=>{const x=grp[k][0];return`<div class="tt47b">${x.logo?`<img src="logos/${x.logo}.png" alt="">`:ico('comp')}<b>×${grp[k].length}</b><small>${esc(x.n)}</small></div>`}).join('');
 const rows=tt.map(x=>lrow([seasonLbl(x.s),`${x.logo?`<img class="cr" src="logos/${x.logo}.png" alt="">`:''}${esc(x.n)}`,`${chip(TEAMS[x.c])}${esc(TEAMS[x.c].s)}`]));
 return{b:pnl(t('tab_tt47'),tt.length?`<div class="tt47s">${sum}</div>`+pgList('tt47',rows,{head:lhead([t('season'),t('tt47Comp'),t('club')])}).replace('class="pgb"','class="pgb" style="--gc:70px minmax(0,1fr) 110px"').replace('class="lhh"','class="lhh" style="--gc:70px minmax(0,1fr) 110px"'):`<p class="note">${t('tt47None')}</p>`,{cls:'grow'})}};
TABF.st47=C=>{const car=mc.car||[0,0,0],g=car[0]+car[1]+car[2],S_=mc.st47||{gf:0,ga:0,cs:0,big:null,unB:0},H=mc.hist||[],cur=mc.rec||[0,0,0];
 const k=[[g,t('sGames')],[car[0],t('st47W')],[car[1],t('st47D')],[car[2],t('st47L')],[(g?Math.round(car[0]/g*100):0)+'%',t('st47Wr')],[S_.gf,t('st47GF')],[S_.ga,t('st47GA')],[S_.cs,t('st47CS')]].map(([v,l])=>`<div><b>${v}</b><small>${l}</small></div>`).join('');
 const ex=`${S_.big?`<div class="pfr"><small>${t('st47Big')}</small><b>${S_.big.s} × ${esc(TEAMS[S_.big.o]?TEAMS[S_.big.o].s:'')}</b></div>`:''}<div class="pfr"><small>${t('st47Un')}</small><b>${S_.unB||0}</b></div><div class="pfr"><small>${t('st47Ok')}</small><b>${H.filter(h=>h.ok).length}/${H.length}</b></div>`;
 const rows=(mc.fired?[]:[{s:C.L.season,club:C.L.team,pos:null,rec:cur,cur:true,gf:(mc.rs47||{}).gf,ga:(mc.rs47||{}).ga}]).concat(H.slice().reverse()).map(h=>{const r=h.rec||[0,0,0];return lrow([seasonLbl(h.s),`${chip(TEAMS[h.club])}${esc(TEAMS[h.club].s)}`,h.cur?t('st47Cur'):h.pos+'º',`${r[0]}-${r[1]}-${r[2]}`,h.gf!=null?`${h.gf}:${h.ga}`:'–',h.cur?'':h.ok?'✓':'✗'],{cls:h.ok?'ok':''})});
 const gc='--gc:64px minmax(0,1fr) 44px 62px 50px 22px';
 return{b:pnl(t('tab_st47'),`<div class="co47k st47k">${k}</div>${ex}`,{cls:'grow'})+pnl(t('st47Sea'),pgList('st47',rows,{head:lhead([t('season'),t('club'),t('pos'),t('st47WDL'),t('st47G'),''])}).replace('class="pgb"',`class="pgb" style="${gc}"`).replace('class="lhh"',`class="lhh" style="${gc}"`),{cls:'grow'}),st:'g2'}};
TABF.it47=C=>{const list=it47List(),jo=(mc.jo47||[]);const rep=rep47();
 const rows=list.map(x=>{const off=jo.find(o=>o.c===x.c)||(mc.fired&&(mc.offers||[]).includes(x.c));return`<div class="it47r">${chip(TEAMS[x.c])}<span class="in47t"><b>${esc(tn(x.c))}</b><small>${t('it47W_'+x.why)} · ${esc(LEAGUES[lgOf(x.c)]?LEAGUES[lgOf(x.c)].n:'')}</small></span><span class="it47lv l${x.lv}">${'●'.repeat(x.lv)}${'○'.repeat(3-x.lv)}<small>${t('it47L'+x.lv)}</small></span>${off?btn(t('jo47Acc'),'jo47Acc',{v:x.c,cls:'p sm'}):''}</div>`}).join('');
 return{b:pnl(t('tab_it47'),`<p class="note">${t('it47How',rep)}</p><div class="col it47l">${rows||`<p class="note">${t('it47None')}</p>`}</div>`,{cls:'grow'})}};
// pedir demissão: fica desempregado, avança os dias e espera as propostas
ACT.res47=()=>confirmBox(t('res47Q'),t('res47Y'),()=>{const L=mc.lg;mc.fired=true;mc.res47=true;mc.offers=[];mc.un47d=today47();mc.jo47=[];mc.in47=[];mc.tl47={};
 addNews(L,'nRes47',esc(mc.name),tn(L.team));persist();openHub('mc','home')});
// demitido pela diretoria: conta para a reputação e também começa a contar os dias
{const _ri=renderHub;renderHub=function(...a){try{if(mcOn47()&&mc.fired&&!mc.un47d){mc.un47d=today47();if(!mc.res47)mc.firedN=(mc.firedN||0)+1}}catch(e){}return _ri(...a)}}
{const _j=ACT.mcJob;ACT.mcJob=v=>{mc.res47=false;mc.un47d=null;mc.jo47=[];mc.in47=[];mc.tl47={};mc._it47=null;return _j(v)}}
ACT.jo47Acc=v=>{const c=+v;confirmBox(t('jo47Q',tn(c)),t('jo47Y'),()=>{const L=mc.lg;if(!mc.fired)mc.hist.push({s:L.season,club:L.team,pos:(table(L).findIndex(r=>r.i===L.team)+1)||null,ok:true,rec:(mc.rec||[0,0,0]).slice(),left:true});
 mc.rec=[0,0,0];ACT.mcJob(c)})};

/* ================= 8. PROPOSTAS DE EMPREGO E DESEMPREGO ================= */
// empregado: de vez em quando um clube interessado (maior ou do mesmo tamanho) faz proposta. Desempregado: cada
// semana que passa aumenta a chance de alguém chamar.
function jo47Week(){if(!mcOn47()||mc.fired)return;const L=mc.lg;if(L.done)return;const x=today47(),wk=wkOf(x);if(mc.jo47w===wk)return;mc.jo47w=wk;
 mc.jo47=(mc.jo47||[]).filter(o=>isoAdd(o.d,21)>=x);if(mc.jo47.length||L.round<4)return;const w=L.w,cs=clubStr(w,L.team),rep=rep47();
 const p=clamp(.015+(rep-cs)*.012,0,.07);if(rnd()>=p)return;const it=it47List().filter(o=>o.lv>=2&&clubStr(w,o.c)>=cs-1);if(!it.length)return;
 const o=it[(rnd()*Math.min(3,it.length))|0];mc.jo47.push({c:o.c,d:x,k:'j'+o.c+':'+x});addNews(L,'nJob47',tn(o.c),esc(mc.name));persist()}
{const _r=renderHub;renderHub=function(...a){try{jo47Week()}catch(e){console.error(e)}return _r(...a)}}
function un47Roll(weeks){const it=it47List().filter(o=>!(mc.offers||[]).includes(o.c));if(!it.length)return false;const p=clamp(.28+weeks*.07+(rep47()-70)*.006,.25,.88);
 if(rnd()>=p)return false;const o=it[(rnd()*Math.min(4,it.length))|0];mc.offers=(mc.offers||[]).concat([o.c]).slice(-4);addNews(mc.lg,'nJob47',tn(o.c),esc(mc.name));return true}
// avança o calendário sem você no banco: os jogos do seu ex-clube são simulados, mas nada conta para a sua carreira
function un47Advance(days){const C=hctx(),L=C.L;if(L.done)return;const target=isoAdd(hubToday(L),days);
 const snap=JSON.stringify({rec:mc.rec,car:mc.car,conf:mc.conf,tt:mc.tt||[],hist:mc.hist,st47:mc.st47||null,rs47:mc.rs47||null,fin:mc.fin||null,titles:mc.titles||0,xi:mc.xi||null,slots:mc.slots||null});
 mc.fired=false;mc.un47=true;mc.conf=100;SIM43={out:[],e:null};let n=0;
 try{while(n<500&&adv43Step(target))n++}catch(e){console.error(e)}
 finally{SIM43=null;const S_=JSON.parse(snap);Object.assign(mc,S_);mc.fired=true;mc.un47=false;try{if(!L.done&&hubToday(L)<target){L.today=target;hubToday(L)}}catch(e){}}}
function unPanel47(){const L=mc.lg,days=mc.un47d?Math.max(0,Math.round((Date.parse(today47())-Date.parse(mc.un47d))/864e5)):0,w=L.w,rep=rep47();
 const offs=(mc.offers||[]).map(i=>btn(tn(i),'mcJob',{v:i,pre:chip(TEAMS[i]),sub:`${esc(LEAGUES[lgOf(i)]?LEAGUES[lgOf(i)].n:'')} · ${t('obj'+objFor(w,i))}`,chev:true,cls:'wrapb'})).join('');
 return pnl(t('un47T'),`<div class="verdict bad">${t(mc.res47?'un47Res':'fired')}</div><div class="tag">${t('un47Days',days)} · ${t('rep47L')} ${rep}</div>
  ${offs?`<small class="note">${t('jobOffers')}</small><div class="col">${offs}</div>`:`<p class="note">${t('un47Wait')}</p>`}
  <div class="mt-auto row un47b">${L.done?btn(t('nextSeason'),'un47Sea',{cls:'p'}):btn(t('un47Week'),'un47Adv',{v:7,cls:'p',ico:'sim'})+btn(t('un47Until'),'un47Adv',{v:'o',ico:'sim'})}</div>`)}
mcFiredPanel=function(){return unPanel47()};
function unSide47(){if(!mcOn47()||!mc.fired||HB.tab!=='home')return;const conf=document.querySelector('#ui .scr.hub .conf'),sec=conf&&conf.closest('.pnl');if(!sec)return;
 const it=it47List().slice(0,5);sec.innerHTML=`<h3 class="ph"><span>${t('it47Top')}</span></h3><div class="col it47l">${it.map(x=>`<div class="it47r">${chip(TEAMS[x.c])}<span class="in47t"><b>${esc(tn(x.c))}</b><small>${t('it47W_'+x.why)}</small></span><span class="it47lv l${x.lv}">${'●'.repeat(x.lv)}${'○'.repeat(3-x.lv)}</span></div>`).join('')||`<p class="note">${t('it47None')}</p>`}</div>`}
{const _r=renderHub;renderHub=function(...a){const r=_r(...a);try{unSide47()}catch(e){console.error(e)}return r}}
ACT.un47Adv=v=>{const until=v==='o',L=mc.lg;let weeks=Math.max(0,Math.round(((Date.parse(today47())-Date.parse(mc.un47d||today47()))/864e5)/7)),got=false,k=0;
 do{un47Advance(7);weeks++;k++;got=un47Roll(weeks)||got;if(mc.lg.done)break}while(until&&!got&&k<12);
 persist();toast(got?t('un47Got'):t('un47NoYet',k*7));openHub('mc','home')};
// fim de temporada desempregado: vira a temporada sem registrar nada na sua carreira
ACT.un47Sea=()=>{const hist=JSON.stringify(mc.hist),conf=mc.conf,offers=(mc.offers||[]).slice(),d0=mc.un47d,res=mc.res47;mc.un47=true;mc.fired=false;
 try{ACT.mcNext(-1)}finally{mc.hist=JSON.parse(hist);mc.conf=conf;mc.fired=true;mc.un47=false;mc.offers=offers;mc.un47d=d0;mc.res47=res;mc.rec=[0,0,0];persist();openHub('mc','home')}};
// propostas do fim da temporada: só de quem tem interesse de verdade (pela reputação), não de qualquer clube maior
{const _op=offersPanel;offersPanel=function(C){try{if(C.k==='mc'&&!mc.offers&&!mc.fired){const L=C.L,w=C.w,tb=table(L),pos=tb.findIndex(r=>r.i===C.club)+1,good=pos<=mc.obj-2||(mc.tt||[]).some(x=>x.s===L.season);
  const it=it47List().filter(o=>o.lv>=2&&clubStr(w,o.c)>clubStr(w,C.club)-1);mc.offers=good?it.slice(0,1+(rnd()<.5?1:0)).map(o=>o.c):[];persist()}}catch(e){console.error(e)}return _op(C)}}

/* ================= 9. AVISO DE PROPOSTA NA TELA INICIAL (TODOS OS MODOS DE CARREIRA) ================= */
// balão na Central quando chega proposta de transferência ou empréstimo (ou de emprego, no técnico), com botão
// que leva direto para as propostas. Some quando você abre as propostas ou fecha o balão.
function ofb47Items(){const out=[];
 if(HB.k==='pc'&&typeof pc!=='undefined'&&pc&&pc.lg){for(const o of pc.offers||[])out.push({k:'o'+o.c+':'+o.fee,c:o.c,txt:o.sp45?'ofb47Sp':'ofb47Buy',go:'pc'});for(const o of pc.loanOff||[])out.push({k:'l'+o.c+':'+o.fee,c:o.c,txt:'ofb47Loan',go:'pc'})}
 if(HB.k==='mc'&&mcOn47()){for(const o of mc.in47||[])out.push({k:'i'+o.k,c:o.c,txt:o.loan?'ofb47MLoan':'ofb47MBuy',a:pname(mc.lg.w,o.id),go:'mk'});
  for(const o of mc.jo47||[])out.push({k:'j'+o.k,c:o.c,txt:'ofb47Job',go:'it'});if(mc.fired)for(const c of mc.offers||[])out.push({k:'u'+c,c,txt:'ofb47Job',go:'home'})}
 return out}
function ofb47Own(){return HB.k==='pc'?pc:HB.k==='mc'?mc:null}
function ofb47(){const ex=document.getElementById('ofb47');if(ex)ex.remove();try{const hub=document.querySelector('#ui .scr.hub');if(!hub||HB.tab!=='home')return;const o=ofb47Own();if(!o)return;
 const seen=new Set(o.seen47||[]),items=ofb47Items().filter(x=>!seen.has(x.k));if(!items.length)return;const x=items[0],more=items.length-1;
 hub.insertAdjacentHTML('beforeend',`<div id="ofb47" class="ofb47" role="status">${chip(TEAMS[x.c])}<span><b>${t(x.txt,tn(x.c),esc(x.a||''))}</b>${more?`<small>${t('ofb47More',more)}</small>`:''}</span>${btn(t('ofb47Go'),'ofb47Go',{v:x.go,cls:'p sm'})}<button class="ofb47x" data-act="ofb47X" aria-label="${t('close')}">✕</button></div>`)}catch(e){console.error(e)}}
function ofb47Seen(){const o=ofb47Own();if(!o)return;o.seen47=[...new Set((o.seen47||[]).concat(ofb47Items().map(x=>x.k)))].slice(-80)}
{const _r=renderHub;renderHub=function(...a){const r=_r(...a);try{ofb47()}catch(e){}return r}}
ACT.ofb47X=()=>{ofb47Seen();persist();const e=document.getElementById('ofb47');if(e)e.remove()};
ACT.ofb47Go=v=>{ofb47Seen();persist();if(v==='pc'){ACT.htab('offers');return}if(v==='mk'){HB.mk='in47';ACT.htab('market');return}if(v==='it'){ACT.htab('it47');return}renderHub(true)};
// abrir as propostas por conta própria também conta como visto
{const _ht=ACT.htab;ACT.htab=v=>{const r=_ht(v);try{if(v==='offers'||v==='it47'||(v==='market'&&HB.mk==='in47')){ofb47Seen();persist()}}catch(e){}return r}}
{const _mt=ACT.mkTab;ACT.mkTab=v=>{const r=_mt(v);try{if(v==='in47'){ofb47Seen();persist()}}catch(e){}return r}}

/* ================= 10. TEXTOS ================= */
[['close','Fechar','Close','Cerrar','Fermer','Chiudi','Schließen'],['grpCoach','Técnico','Manager','Técnico','Entraîneur','Allenatore','Trainer'],
 ['pa47T','Ações','Actions','Acciones','Actions','Azioni','Aktionen'],['pa47Xi','Hoje é titular','Starter now','Es titular','Titulaire','Titolare','Stammspieler'],['pa47Bench','Hoje está no banco','On the bench','En el banquillo','Remplaçant','In panchina','Auf der Bank'],
 ['pa47Num','Trocar o número','Change number','Cambiar número','Changer le numéro','Cambia numero','Nummer ändern'],['pa47NoBench','Ninguém no banco para entrar','Nobody on the bench','Nadie en el banquillo','Personne sur le banc','Nessuno in panchina','Niemand auf der Bank'],
 ['pa47OnLoanIn','Emprestado pelo {0}','On loan from {0}','Cedido por el {0}','Prêté par {0}','In prestito dal {0}','Leihgabe von {0}'],['pa47Bid','Fazer proposta','Make an offer','Hacer oferta','Faire une offre','Fai un’offerta','Angebot machen'],
 ['perWk47','/sem','/wk','/sem','/sem','/sett','/Wo'],
 ['rn47','Renovar contrato','Renew contract','Renovar contrato','Prolonger le contrat','Rinnova contratto','Vertrag verlängern'],['rn47S','Até {0} · {1}/sem','Until {0} · {1}/wk','Hasta {0} · {1}/sem','Jusqu’en {0} · {1}/sem','Fino al {0} · {1}/sett','Bis {0} · {1}/Wo'],
 ['rn47Now','Contrato atual','Current contract','Contrato actual','Contrat actuel','Contratto attuale','Aktueller Vertrag'],['rn47Wage','Salário','Wage','Salario','Salaire','Stipendio','Gehalt'],
 ['rn47Hint','Ele aceita no máximo {0} ano(s) de contrato. Titular, jovem e bom pede mais; quem ainda tem anos de contrato só renova com aumento.','He accepts at most {0} year(s). Starters and young stars ask for more; with years left he only renews for a raise.','Acepta como máximo {0} año(s). Titulares y jóvenes buenos piden más.','Il accepte au plus {0} an(s). Les titulaires et jeunes talents demandent plus.','Accetta al massimo {0} anno/i. Titolari e giovani forti chiedono di più.','Er akzeptiert höchstens {0} Jahr(e). Stammspieler und junge Talente wollen mehr.'],
 ['rn47Offer','Sua proposta','Your offer','Tu oferta','Votre offre','La tua offerta','Dein Angebot'],['rn47Years','Duração','Length','Duración','Durée','Durata','Laufzeit'],['rn47Yv','{0} ano(s) · até {1}','{0} yr · until {1}','{0} año(s) · hasta {1}','{0} an(s) · jusqu’en {1}','{0} anno/i · fino al {1}','{0} J. · bis {1}'],
 ['rn47Raise','Aumento','Raise','Aumento','Augmentation','Aumento','Erhöhung'],['rn47New','Novo salário','New wage','Nuevo salario','Nouveau salaire','Nuovo stipendio','Neues Gehalt'],['rn47Go','Propor renovação','Offer renewal','Proponer renovación','Proposer','Proponi rinnovo','Verlängerung anbieten'],
 ['rn47Back','Voltar ao perfil','Back to profile','Volver al perfil','Retour au profil','Torna al profilo','Zurück zum Profil'],
 ['rn47NoY','{0} não aceita mais de {1} ano(s) de contrato.','{0} won’t sign for more than {1} year(s).','{0} no acepta más de {1} año(s).','{0} n’accepte pas plus de {1} an(s).','{0} non accetta più di {1} anno/i.','{0} will höchstens {1} Jahr(e).'],
 ['rn47NoP','{0} recusou: quer pelo menos +{1}% de aumento.','{0} refused: wants at least +{1}%.','{0} rechazó: quiere al menos +{1}%.','{0} refuse : veut au moins +{1}%.','{0} rifiuta: vuole almeno +{1}%.','{0} lehnt ab: will mindestens +{1}%.'],
 ['rn47Ok','{0} renovou até {1}. Novo salário: {2}/sem.','{0} renewed until {1}. New wage: {2}/wk.','{0} renovó hasta {1}. Nuevo salario: {2}/sem.','{0} prolonge jusqu’en {1}. Salaire : {2}/sem.','{0} rinnova fino al {1}. Stipendio: {2}/sett.','{0} verlängert bis {1}. Gehalt: {2}/Wo.'],
 ['nRenew47','{0} renova com o {1} até {2}','{0} renews with {1} until {2}','{0} renueva con el {1} hasta {2}','{0} prolonge avec {1} jusqu’en {2}','{0} rinnova con il {1} fino al {2}','{0} verlängert bei {1} bis {2}'],
 ['sl47Sell','Vender','Sell','Vender','Vendre','Vendi','Verkaufen'],['sl47Loan','Emprestar','Loan out','Ceder','Prêter','Presta','Verleihen'],['sl47LoanS','Ganhar minutos em outro clube','Get minutes elsewhere','Que juegue en otro club','Du temps de jeu ailleurs','Minuti altrove','Spielzeit woanders'],
 ['sl47Listed','Na lista de transferências','Transfer-listed','En la lista de transferibles','Sur la liste des transferts','In lista trasferimenti','Auf der Transferliste'],['sl47LListed','Na lista de empréstimos','Loan-listed','En la lista de cesiones','Sur la liste des prêts','In lista prestiti','Auf der Leihliste'],
 ['sl47Now','Propostas agora','Offers now','Ofertas ahora','Offres maintenant','Offerte ora','Angebote jetzt'],['sl47LoanNow','Clubes que pegariam emprestado','Clubs that would take him','Clubes que lo pedirían cedido','Clubs intéressés par un prêt','Club interessati al prestito','Interessierte Leihklubs'],
 ['sl47Acc','Aceitar','Accept','Aceptar','Accepter','Accetta','Annehmen'],['sl47LoanFee','Taxa de empréstimo','Loan fee','Cesión','Frais de prêt','Prestito','Leihgebühr'],['sl47NoLoan','Nenhum clube quer ele emprestado agora.','No club wants him on loan now.','Ningún club lo quiere cedido ahora.','Aucun club ne veut le prêter.','Nessun club lo vuole in prestito.','Kein Klub will ihn leihen.'],
 ['sl47List','Colocar na lista de transferências','Transfer-list him','Poner en la lista de transferibles','Mettre sur la liste des transferts','Metti in lista trasferimenti','Auf die Transferliste'],['sl47ListL','Colocar na lista de empréstimos','Loan-list him','Poner en la lista de cesiones','Mettre sur la liste des prêts','Metti in lista prestiti','Auf die Leihliste'],
 ['sl47ListS','As propostas chegam nos próximos dias, na aba Propostas','Offers arrive in the next days, in the Offers tab','Las ofertas llegan en los próximos días','Les offres arrivent dans les prochains jours','Le offerte arrivano nei prossimi giorni','Angebote kommen in den nächsten Tagen'],['sl47ListLS','Clubes interessados avisam nos próximos dias','Interested clubs will get in touch','Los clubes interesados avisarán','Les clubs intéressés se manifesteront','I club interessati si faranno vivi','Interessierte Klubs melden sich'],
 ['sl47Unlist','Tirar da lista','Remove from list','Quitar de la lista','Retirer de la liste','Togli dalla lista','Von der Liste nehmen'],['sl47On','Na lista de transferências: as propostas vão chegar.','Transfer-listed: offers will come in.','En la lista: llegarán ofertas.','Sur la liste : les offres vont arriver.','In lista: arriveranno offerte.','Auf der Liste: Angebote kommen.'],
 ['sl47OnL','Na lista de empréstimos: os clubes vão chamar.','Loan-listed: clubs will call.','En la lista de cesiones.','Sur la liste des prêts.','In lista prestiti.','Auf der Leihliste.'],['sl47Off','Tirado da lista.','Removed from the list.','Quitado de la lista.','Retiré de la liste.','Tolto dalla lista.','Von der Liste genommen.'],
 ['sl47Later','A janela abre em {0}: o negócio fecha agora e vale a partir daí','Window opens {0}: the deal is agreed now and goes through then','La ventana abre el {0}','Le mercato ouvre le {0}','Il mercato apre il {0}','Das Fenster öffnet am {0}'],
 ['sl47LoanQ','Emprestar {2} ao {0} (taxa {1})?','Loan {2} to {0} (fee {1})?','¿Ceder a {2} al {0} ({1})?','Prêter {2} à {0} ({1}) ?','Prestare {2} al {0} ({1})?','{2} an {0} verleihen ({1})?'],
 ['sl47LoanDone','{0} foi emprestado ao {1} até o fim da temporada.','{0} loaned to {1} until the end of the season.','{0} cedido al {1} hasta final de temporada.','{0} prêté à {1} jusqu’à la fin de saison.','{0} in prestito al {1} fino a fine stagione.','{0} bis Saisonende an {1} verliehen.'],
 ['sl47LoanLater','{0} vai emprestado ao {1} em {2}.','{0} joins {1} on loan on {2}.','{0} irá cedido al {1} el {2}.','{0} rejoint {1} en prêt le {2}.','{0} andrà al {1} in prestito il {2}.','{0} geht am {2} leihweise zu {1}.'],
 ['in47T','Propostas','Offers','Ofertas','Offres','Offerte','Angebote'],['in47None','Nenhuma proposta pelos seus jogadores agora.','No offers for your players right now.','Ninguna oferta por tus jugadores.','Aucune offre pour vos joueurs.','Nessuna offerta per i tuoi giocatori.','Keine Angebote für deine Spieler.'],
 ['in47How','Abra o perfil de um jogador e coloque na lista de transferências ou de empréstimos: os clubes fazem propostas nos dias seguintes. Às vezes chega proposta por um destaque mesmo sem ele estar na lista.','Open a player’s profile and list him for transfer or loan: clubs bid in the following days. Sometimes a club bids for a star even unlisted.','Abre el perfil y ponlo en la lista: los clubes ofertan en los días siguientes.','Ouvrez le profil et mettez-le sur la liste : les clubs font des offres.','Apri il profilo e mettilo in lista: i club fanno offerte nei giorni seguenti.','Profil öffnen und auf die Liste setzen: Klubs bieten in den nächsten Tagen.'],
 ['sr47','Buscar','Search','Buscar','Chercher','Cerca','Suchen'],['sr47Name','Nome do jogador','Player name','Nombre del jugador','Nom du joueur','Nome del giocatore','Spielername'],
 ['sr47P_all','Todas','All','Todas','Tous','Tutti','Alle'],['sr47P_gk','GOL','GK','POR','G','POR','TW'],['sr47P_def','DEF','DEF','DEF','DEF','DIF','ABW'],['sr47P_mid','MEI','MID','MED','MIL','CEN','MIT'],['sr47P_att','ATA','ATT','DEL','ATT','ATT','ANG'],
 ['sr47AllLg','Todas as ligas','All leagues','Todas las ligas','Toutes les ligues','Tutte le leghe','Alle Ligen'],['sr47AllCl','Todos os times','All clubs','Todos los clubes','Tous les clubs','Tutti i club','Alle Klubs'],['sr47AllNat','Todos os países','All countries','Todos los países','Tous les pays','Tutti i paesi','Alle Länder'],
 ['sr47LAll','Todos','All','Todos','Tous','Tutti','Alle'],['sr47LSale','Lista de transferências','Transfer list','Transferibles','Liste des transferts','Lista trasferimenti','Transferliste'],['sr47LLoan','Lista de empréstimos','Loan list','Cesiones','Liste des prêts','Lista prestiti','Leihliste'],
 ['sr47SO','Maior overall','Highest overall','Mayor media','Meilleure note','Overall più alto','Höchste Stärke'],['sr47SV','Maior valor','Highest value','Mayor valor','Plus grande valeur','Valore più alto','Höchster Wert'],['sr47SA','Mais jovens','Youngest','Más jóvenes','Plus jeunes','Più giovani','Jüngste'],
 ['sr47N','{0} jogadores','{0} players','{0} jugadores','{0} joueurs','{0} giocatori','{0} Spieler'],['sr47Empty','Nenhum jogador com esses filtros.','No players match.','Ningún jugador con esos filtros.','Aucun joueur.','Nessun giocatore.','Keine Spieler gefunden.'],
 ['sr47TS','à venda','for sale','en venta','à vendre','in vendita','zu verkaufen'],['sr47TL','empréstimo','loan','cesión','prêt','prestito','Leihe'],
 ['sr47OnSaleL','Está na lista de transferências do clube: negociação mais fácil.','On his club’s transfer list: easier to sign.','Está en la lista de transferibles del club.','Sur la liste des transferts de son club.','Nella lista trasferimenti del club.','Auf der Transferliste seines Klubs.'],['sr47OnLoanL','O clube aceita emprestar.','The club is open to a loan.','El club acepta cederlo.','Le club accepte un prêt.','Il club accetta il prestito.','Der Klub verleiht ihn.'],
 ['tab_co47','Carreira','Career','Carrera','Carrière','Carriera','Karriere'],['tab_tt47','Conquistas','Trophies','Títulos','Trophées','Trofei','Titel'],['tab_st47','Estatísticas','Stats','Estadísticas','Statistiques','Statistiche','Statistik'],['tab_it47','Interessados','Interest','Interesados','Intéressés','Interessati','Interessenten'],
 ['co47At','técnico do {0}','manager of {0}','técnico del {0}','entraîneur de {0}','allenatore del {0}','Trainer von {0}'],['co47Since','temporada {0} na carreira','career season {0}','temporada {0}','saison {0}','stagione {0}','Saison {0}'],
 ['rep47L','Reputação','Reputation','Reputación','Réputation','Reputazione','Ruf'],['co47Clubs','Clubes dirigidos','Clubs managed','Clubes dirigidos','Clubs entraînés','Club allenati','Trainierte Klubs'],['co47Now','Situação','Status','Situación','Situation','Situazione','Lage'],
 ['co47Obj','Meta da diretoria','Board target','Objetivo','Objectif','Obiettivo','Ziel'],['it47Top','Clubes de olho em você','Clubs watching you','Clubes que te siguen','Clubs qui vous suivent','Club che ti seguono','Klubs, die dich beobachten'],
 ['res47','Pedir demissão','Resign','Dimitir','Démissionner','Dimettiti','Zurücktreten'],['res47S','Você fica sem clube e espera propostas','You leave and wait for offers','Te quedas sin club esperando ofertas','Vous attendez des offres','Resti senza squadra in attesa','Du wartest auf Angebote'],
 ['res47Q','Pedir demissão? Você deixa o clube agora e fica desempregado até aceitar uma proposta.','Resign? You leave now and stay unemployed until you accept an offer.','¿Dimitir? Te quedas sin club hasta aceptar una oferta.','Démissionner ? Vous restez sans club jusqu’à une offre.','Dimetterti? Resti senza squadra fino a un’offerta.','Zurücktreten? Du bleibst ohne Klub bis zu einem Angebot.'],['res47Y','Pedir demissão','Resign','Dimitir','Démissionner','Dimettiti','Zurücktreten'],
 ['nRes47','{0} pede demissão do {1}','{0} resigns from {1}','{0} dimite del {1}','{0} démissionne de {1}','{0} si dimette dal {1}','{0} tritt bei {1} zurück'],['nJob47','{0} sonda {1} para o comando técnico','{0} approach {1} about the job','{0} sondea a {1} para el banquillo','{0} approche {1}','{0} sonda {1} per la panchina','{0} fragt bei {1} an'],
 ['tt47Comp','Competição','Competition','Competición','Compétition','Competizione','Wettbewerb'],['tt47None','Nenhum título ainda. Eles aparecem aqui com a temporada e o clube.','No trophies yet.','Aún sin títulos.','Pas encore de trophée.','Nessun trofeo ancora.','Noch keine Titel.'],
 ['st47W','Vitórias','Wins','Victorias','Victoires','Vittorie','Siege'],['st47D','Empates','Draws','Empates','Nuls','Pareggi','Remis'],['st47L','Derrotas','Losses','Derrotas','Défaites','Sconfitte','Niederlagen'],['st47Wr','Aproveitamento','Win rate','Efectividad','Victoires %','Vittorie %','Siegquote'],
 ['st47GF','Gols marcados','Goals for','Goles a favor','Buts marqués','Gol fatti','Tore'],['st47GA','Gols sofridos','Goals against','Goles en contra','Buts encaissés','Gol subiti','Gegentore'],['st47CS','Sem sofrer gol','Clean sheets','Porterías a cero','Clean sheets','Porta inviolata','Zu null'],
 ['st47Big','Maior vitória','Biggest win','Mayor victoria','Plus large victoire','Vittoria più larga','Höchster Sieg'],['st47Un','Maior invencibilidade','Longest unbeaten run','Mayor racha invicta','Plus longue série','Striscia più lunga','Längste Serie'],['st47Ok','Metas cumpridas','Targets met','Objetivos cumplidos','Objectifs atteints','Obiettivi','Ziele erreicht'],
 ['st47Sea','Temporada por temporada','Season by season','Temporada a temporada','Saison par saison','Stagione per stagione','Saison für Saison'],['st47Cur','atual','now','actual','en cours','in corso','aktuell'],['st47WDL','V-E-D','W-D-L','V-E-D','V-N-D','V-N-P','S-U-N'],['st47G','Gols','Goals','Goles','Buts','Gol','Tore'],
 ['it47How','Quem pensa em você para o comando técnico, pela sua reputação ({0}): títulos, aproveitamento, metas cumpridas e o tamanho dos clubes que você dirigiu.','Who has you in mind, based on your reputation ({0}).','Quién piensa en ti, según tu reputación ({0}).','Qui pense à vous, selon votre réputation ({0}).','Chi pensa a te, secondo la tua reputazione ({0}).','Wer an dich denkt, nach deinem Ruf ({0}).'],
 ['it47None','Nenhum clube interessado no momento.','No interest right now.','Ningún interés ahora.','Aucun intérêt pour l’instant.','Nessun interesse ora.','Gerade kein Interesse.'],
 ['it47L1','Sondagem','Monitoring','Sondeo','Veille','Sondaggio','Beobachtung'],['it47L2','Interesse','Interested','Interés','Intérêt','Interesse','Interesse'],['it47L3','Muito interesse','Very interested','Mucho interés','Très intéressé','Molto interesse','Großes Interesse'],
 ['it47W_fit','Perfil combina com o clube','Good fit for the club','Encaja en el club','Profil adapté','Profilo adatto','Passt zum Klub'],['it47W_project','Quer liderar um projeto','Wants you to lead a project','Quiere un proyecto','Projet à mener','Vuole un progetto','Will ein Projekt'],
 ['it47W_wins','Gosta do seu aproveitamento','Likes your win rate','Le gusta tu efectividad','Apprécie vos résultats','Apprezza i risultati','Mag deine Bilanz'],['it47W_bad','Campanha abaixo do esperado','Underperforming this season','Temporada por debajo','Saison décevante','Stagione deludente','Enttäuschende Saison'],['it47W_titles','Procura um técnico campeão','Wants a proven winner','Busca un técnico ganador','Cherche un gagnant','Cerca un vincente','Sucht einen Sieger'],
 ['jo47Acc','Aceitar','Accept','Aceptar','Accepter','Accetta','Annehmen'],['jo47Q','Aceitar a proposta do {0}? Você deixa o seu clube agora.','Accept {0}’s offer? You leave your club now.','¿Aceptar la oferta del {0}?','Accepter l’offre de {0} ?','Accettare l’offerta del {0}?','Angebot von {0} annehmen?'],['jo47Y','Aceitar','Accept','Aceptar','Accepter','Accetta','Annehmen'],
 ['un47T','Desempregado','Unemployed','Sin club','Sans club','Senza squadra','Ohne Job'],['un47Res','Você pediu demissão','You resigned','Dimitiste','Vous avez démissionné','Ti sei dimesso','Du bist zurückgetreten'],['un47Days','Sem clube há {0} dias','Unemployed for {0} days','Sin club hace {0} días','Sans club depuis {0} jours','Senza squadra da {0} giorni','Seit {0} Tagen ohne Job'],
 ['un47Wait','Nenhuma proposta ainda. Avance os dias: quanto mais tempo e maior a sua reputação, mais clubes chamam.','No offers yet. Advance time: the longer it is and the better your reputation, the more clubs call.','Aún sin ofertas. Avanza los días.','Pas encore d’offre. Avancez le temps.','Nessuna offerta. Avanza i giorni.','Noch keine Angebote. Zeit vorspulen.'],
 ['un47Week','Avançar 1 semana','Advance 1 week','Avanzar 1 semana','Avancer d’une semaine','Avanza 1 settimana','1 Woche weiter'],['un47Until','Até uma proposta','Until an offer','Hasta una oferta','Jusqu’à une offre','Fino a un’offerta','Bis zum Angebot'],
 ['un47Got','Chegou proposta de emprego!','A job offer arrived!','¡Llegó una oferta!','Une offre est arrivée !','È arrivata un’offerta!','Ein Angebot ist da!'],['un47NoYet','{0} dias e nenhuma proposta ainda','{0} days, no offer yet','{0} días sin ofertas','{0} jours sans offre','{0} giorni senza offerte','{0} Tage ohne Angebot'],['un47Go','Ver propostas','See offers','Ver ofertas','Voir les offres','Vedi offerte','Angebote ansehen'],
 ['ofb47Buy','Proposta de transferência do {0}','Transfer offer from {0}','Oferta de traspaso del {0}','Offre de transfert de {0}','Offerta di trasferimento dal {0}','Transferangebot von {0}'],['ofb47Loan','Proposta de empréstimo do {0}','Loan offer from {0}','Oferta de cesión del {0}','Offre de prêt de {0}','Offerta di prestito dal {0}','Leihangebot von {0}'],
 ['ofb47Sp','Proposta especial do {0}!','Special offer from {0}!','¡Oferta especial del {0}!','Offre spéciale de {0} !','Offerta speciale dal {0}!','Sonderangebot von {0}!'],['ofb47MBuy','{0} fez proposta por {1}','{0} bid for {1}','{0} ofertó por {1}','{0} offre pour {1}','{0} offre per {1}','{0} bietet für {1}'],
 ['ofb47MLoan','{0} quer {1} emprestado','{0} want {1} on loan','{0} quiere a {1} cedido','{0} veut {1} en prêt','{0} vuole {1} in prestito','{0} will {1} leihen'],['ofb47Job','Proposta de emprego do {0}','Job offer from {0}','Oferta de trabajo del {0}','Offre d’emploi de {0}','Offerta di lavoro dal {0}','Jobangebot von {0}'],
 ['ofb47More','e mais {0}','and {0} more','y {0} más','et {0} autre(s)','e altre {0}','und {0} weitere'],['ofb47Go','Ver propostas','See offers','Ver ofertas','Voir','Vedi','Ansehen']
].forEach(K47);
