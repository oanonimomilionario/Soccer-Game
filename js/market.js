// SoccerGame — mercado entre clubes da IA: negociam o ano todo, mas só transferem com a janela aberta
// janelas da Premier League: verão 15 jun–1 set, inverno 1 jan–1 fev
function tWins(season){return[{s:`${season}-06-15`,e:`${season}-09-01`,k:'summer'},{s:`${season+1}-01-01`,e:`${season+1}-02-01`,k:'winter'},{s:`${season+1}-06-15`,e:`${season+1}-09-01`,k:'summer'}]}
function winAt(season,iso){return tWins(season).find(W=>iso>=W.s&&iso<=W.e)||null}
function winNext(season,iso){return tWins(season).find(W=>W.s>iso)||null}
const dDiff=(a,b)=>Math.round((pDate(b)-pDate(a))/864e5);
function mkInit(w,season,lock,late){if(!w.mk)w.mk={log:[],deals:[],bud:{},last:null,lock:[],bs:null};const mk=w.mk;if(lock)mk.lock=lock;
 const fresh=mk.bs!==season;
 if(fresh||ALLC.some(c=>mk.bud[c]==null)){if(fresh){mk.bs=season;mk.jan=false}
  // orçamento por força dentro de cada liga (LaLiga tem menos dinheiro fora dos 3 grandes)
  for(const lg of LG_KEYS){const order=LEAGUES[lg].ids.slice().sort((a,b)=>clubStr(w,b)-clubStr(w,a));
   order.forEach((c,i)=>{if(!fresh&&mk.bud[c]!=null)return;const T=lg==='pl'?[[4,130,70],[8,80,50],[14,45,35],[99,25,25]]:[[3,100,70],[7,35,25],[12,18,15],[99,10,10]],[,base,span]=T.find(x=>i<x[0]);mk.bud[c]=Math.round((base+rnd()*span)*1e6*(late?.3:1))})}
  {const order=OT.slice().sort((a,b)=>clubStr(w,b)-clubStr(w,a));order.forEach((c,i)=>{if(!fresh&&mk.bud[c]!=null)return;const[base,span]=i<2?[120,60]:i<6?[45,40]:i<12?[18,18]:[6,8];mk.bud[c]=Math.round((base+rnd()*span)*1e6*(late?.3:1))})}
  mk.rank=ALLC.slice().sort((a,b)=>clubStr(w,b)-clubStr(w,a))}
 return mk}
const LINE_MIN=[2,6,5,4];
function lineCount(w,club,l){return clubIds(w,club).filter(id=>POS_LINE[pbase(w,id).pos]===l).length}
function freeNum(w,club,pref,pos){const tk=takenNums(w,club,null);if(pref&&!tk[pref])return pref;const order=pos==='GK'?[13,12,31,40]:[];for(const n of order)if(!tk[n])return n;for(let n=14;n<100;n++)if(!tk[n])return n;return 99}
// tenta fechar um negócio: o comprador busca reforçar o setor mais fraco do time titular
function tryDeal(L,x,W,nx){const w=L.w,mk=w.mk,clubs=ALLC.filter(c=>!mk.lock.includes(c));
 const tot=clubs.reduce((s,c)=>s+Math.max(0,mk.bud[c]||0),0);if(tot<5e6)return null;let r=rnd()*tot,buyer=clubs[0];for(const c of clubs){r-=Math.max(0,mk.bud[c]||0);if(r<=0){buyer=c;break}}
 if(clubIds(w,buyer).length>=(typeof MK_CAP==='number'?MK_CAP:34))return null;
 const xi=pickXI(w,buyer,clubForm(buyer)).filter(id=>id!=null),busy=new Set(mk.deals.filter(d=>!d.done).map(d=>d.id));
 const weak=xi.slice().sort((a,b)=>w.pl[a].o-w.pl[b].o)[(rnd()*3)|0];if(weak==null)return null;
 const wp=pbase(w,weak).pos,wl=POS_LINE[wp],th=w.pl[weak].o+2,bs=clubStr(w,buyer),top6=c=>mk.rank&&mk.rank.indexOf(c)<6,winter=W&&W.k==='winter';let best=null,bsc=-1e9;
 for(const c of clubs){if(c===buyer)continue;const sxi=new Set(pickXI(w,c,clubForm(c))),cs=clubStr(w,c),size=clubIds(w,c).length;if(size<=20)continue;
  for(const id of clubIds(w,c)){if(id==='me'||busy.has(id))continue;const b=pbase(w,id),d=w.pl[id];if(POS_LINE[b.pos]!==wl||d.o<th||d.a>31)continue;
   if(d.tr===L.season)continue;if(wl>0&&fitPen(b.pos,wp)>=6)continue;const st=sxi.has(id);if(st&&(cs>bs-1||(top6(c)&&rnd()>.15)))continue;if(lineCount(w,c,wl)<=LINE_MIN[wl])continue;
   const v=pvalue(w,id);if(winter&&v>70e6&&rnd()>.2)continue;const fee=Math.round(v*(1+rnd()*.25)*(st?1.1:.9)/1e5)*1e5;if(fee>mk.bud[buyer])continue;
   const sc=(d.o-th)+(st?0:1.5)+rnd()*3-fee/Math.max(v,1)+(d.a<=24?1:0);if(sc>bsc){bsc=sc;best={id,from:c,fee}}}}
 if(!best)return null;
 const eff=W?addDays(x,1+((rnd()*9)|0)):nx.s,deal={id:best.id,from:best.from,to:buyer,fee:best.fee,ag:x,eff:W&&eff>W.e?W.e:eff,done:false};
 mk.bud[buyer]-=best.fee;mk.bud[best.from]=(mk.bud[best.from]||0)+best.fee*.55;mk.deals.push(deal);
 if(!W&&L.news)mkNews(L,deal,'nAgreed');return deal}
function execDeal(L,d,x){const w=L.w,p=w.pl[d.id];if(!p||p.c!==d.from){d.done=true;d.void=true;return}
 p.c=d.to;p.tr=L.season;if(d.loan)p.ln={from:d.from};else delete p.ln;p.n=freeNum(w,d.to,p.n,pbase(w,d.id).pos);d.done=true;d.on=x;w.mk.log.unshift({d:x,id:d.id,from:d.from,to:d.to,fee:d.fee,loan:!!d.loan});if(w.mk.log.length>120)w.mk.log.length=120;
 if(L.news){if(d.loan)addNews(L,'nLoanIn',pname(w,d.id),TEAMS[d.from].s,TEAMS[d.to].s);else mkNews(L,d,'nSigned2')}}
function mkNews(L,d,k){const mine=[L.team,typeof pc!=='undefined'&&pc&&pc.lg===L?pcClub():null].includes(d.to)||[L.team].includes(d.from)||(typeof pc!=='undefined'&&pc&&pc.lg===L&&pcClub()===d.from);
 if(mine||d.fee>=35e6)addNews(L,k,pname(L.w,d.id),TEAMS[d.from].s,TEAMS[d.to].s,money(d.fee),k==='nAgreed'?fmtD(d.eff,{day:'numeric',month:'short'}):'')}
function marketWeek(L,x){const w=L.w,mk=w.mk,W=winAt(L.season,x),nx=winNext(L.season,x);
 if(W&&W.k==='winter'&&!mk.jan){mk.jan=true;for(const c of ALLC)mk.bud[c]=(mk.bud[c]||0)+Math.round((lgOf(c)==='pl'?20e6:6e6)+rnd()*(lgOf(c)==='pl'?30e6:14e6))}
 if(W)for(const d of mk.deals)if(!d.done&&d.eff<=x)execDeal(L,d,x);
 if(W&&isPcL(L)&&pc.move&&pc.move.eff<=x)pcMoveNow(L);
 const rate=1.6*(W?(W.k==='summer'?1.7:.8):(nx&&dDiff(x,nx.s)<=56?.4:.1));let n=pois(rate);while(n-->0)tryDeal(L,x,W,nx)}
function marketRun(L,D){const w=L.w;mkInit(w,L.season);const mk=w.mk;let x=mk.last||L.dates[0];if(x>=D)return;
 while(x<D){marketWeek(L,x);x=addDays(x,7)}mk.last=D}
// janela de verão entre temporadas: fecha pendências e movimenta o mercado de junho a agosto
function summerMarket(L,newSeason){const w=L.w,fake={w,season:newSeason,team:L.team,news:null,dates:[`${newSeason}-06-15`]};mkInit(w,newSeason);
 const before=w.mk.log.length;let x=`${newSeason}-06-15`;while(x<`${newSeason}-08-22`){marketWeek(fake,x);x=addDays(x,7)}
 for(const d of w.mk.deals)if(!d.done&&d.eff<`${newSeason}-08-22`)execDeal(fake,d,d.eff<`${newSeason}-06-15`?`${newSeason}-06-15`:d.eff);
 w.mk.last=`${newSeason}-08-22`;w.mk.deals=w.mk.deals.filter(d=>!d.done);return w.mk.log.slice(0,w.mk.log.length-before)}
function pcMoveNow(L){const w=L.w,d=w.pl.me,m=pc.move;pc.move=null;d.c=m.c;L.team=m.c;if(!L.done)switchLeague(L,lgOf(m.c));const tk=takenNums(w,m.c,'me');if(tk[d.n]||!numOk(d.n).ok)d.n=rookieNum(w,m.c);pc.cc=clamp(ccInit(w,m.c)+5,0,100);
 w.mk.log.unshift({d:m.eff,id:'me',from:m.from,to:m.c,fee:m.fee});addNews(L,'nTransfer',esc(pc.name),tn(m.c),money(m.fee))}

/* ---------- propostas do técnico: comprar, pedir emprestado e vender ---------- */
// preço pedido pelo clube: reservas saem pelo valor de mercado, titulares e os 3 melhores do elenco custam mais
function askPrice(w,id,season){const d=w.pl[id],c=d.c,v=pvalue(w,id),xi=new Set(pickXI(w,c,clubForm(c)));
 const top=clubIds(w,c).sort((a,b)=>w.pl[b].o-w.pl[a].o).slice(0,3).includes(id);
 let f=top?1.55:xi.has(id)?1.3:1;if(d.a>=31)f*=.85;if(w.mk.rank&&w.mk.rank.indexOf(c)<6)f*=1.1;
 const h=(String(id).split('').reduce((s,ch)=>(s*31+ch.charCodeAt(0))>>>0,season)%1000)/1000;f*=.95+h*.15;
 return{ask:Math.max(5e5,Math.round(v*f/1e5)*1e5),st:xi.has(id),top}}
const loanFee=(w,id)=>Math.max(1e5,Math.round(pvalue(w,id)*.06/1e5)*1e5);
function bidEval(L,id,buyer,fee,loan){const w=L.w,d=w.pl[id],mk=w.mk;if(!d||d.c<0||d.c===buyer)return{ok:false,why:'bidMoved'};const c=d.c,b=pbase(w,id),ln=POS_LINE[b.pos];
 if(clubIds(w,buyer).length>=34)return{ok:false,why:"bidFull"};
 if(d.tr===L.season||d.ln)return{ok:false,why:'bidMoved'};
 if(mk.deals.some(x=>!x.done&&x.id===id))return{ok:false,why:'bidBusy'};
 if(lineCount(w,c,ln)<=LINE_MIN[ln]||clubIds(w,c).length<=18)return{ok:false,why:'bidKey',a:[TEAMS[c].s]};
 const{ask,st,top}=askPrice(w,id,L.season);
 if(loan){if(st&&d.a>21)return{ok:false,why:'loanNo',a:[TEAMS[c].s]};const lf=loanFee(w,id);if(lf>(mk.bud[buyer]||0))return{ok:false,why:'bidNoBud'};return{ok:true,fee:lf}}
 if(top&&d.o>=84&&d.a<=30&&clubStr(w,c)>clubStr(w,buyer)+3)return{ok:false,why:'bidRefuse',a:[esc(b.n)]};
 if(fee>(mk.bud[buyer]||0))return{ok:false,why:'bidNoBud'};
 if(fee>=ask)return{ok:true,fee};
 if(fee>=ask*.8)return{ok:false,why:'bidLow',a:[TEAMS[c].s,money(ask)],ask};
 return{ok:false,why:'bidWayLow'}}
// fecha o negócio do técnico: com a janela aberta o jogador muda na hora; fora dela fica acertado para a próxima janela
function myDeal(L,id,from,to,fee,loan){const w=L.w,mk=w.mk,x=curDate(L),W=winAt(L.season,x),nx=winNext(L.season,x);
 const deal={id,from,to,fee,ag:x,eff:W?x:(nx?nx.s:x),done:false,loan:!!loan,my:true};
 mk.bud[to]=(mk.bud[to]||0)-fee;mk.bud[from]=(mk.bud[from]||0)+(mk.lock.includes(from)?fee:fee*.55);
 if(W)execDeal(L,deal,x);else{mk.deals.push(deal);addNews(L,loan?'nLoanAg':'nAgreed',pname(w,id),TEAMS[from].s,TEAMS[to].s,money(fee),fmtD(deal.eff,{day:'numeric',month:'short'}))}
 return{now:!!W,eff:deal.eff}}
// venda: o clube da IA que mais precisa do jogador e tem dinheiro faz a proposta
function sellOffer(L,id){const w=L.w,mk=w.mk,d=w.pl[id],c=d.c,b=pbase(w,id),ln=POS_LINE[b.pos],v=pvalue(w,id);
 if(d.ln)return{ok:false,why:'bidMoved'};if(lineCount(w,c,ln)<=LINE_MIN[ln])return{ok:false,why:'sellMin'};if(d.tr===L.season||mk.deals.some(x=>!x.done&&x.id===id))return{ok:false,why:'bidMoved'};
 let best=null,bs=-1e9;for(const x of ALLC){if(x===c||mk.lock.includes(x)||clubIds(w,x).length>=34||(mk.bud[x]||0)<v*.85)continue;
  const xi=pickXI(w,x,clubForm(x)).filter(i=>i!=null&&POS_LINE[pbase(w,i).pos]===ln),weak=xi.length?Math.min(...xi.map(i=>w.pl[i].o)):70,s=(d.o-weak)+rnd()*4+(mk.bud[x]||0)/5e7;
  if(d.o<weak-6)continue;if(s>bs){bs=s;best=x}}
 if(best==null)return{ok:false,why:'sellNone'};return{ok:true,to:best,fee:Math.round(v*(.85+rnd()*.3)/1e5)*1e5}}
// fim de temporada: emprestados voltam para o clube de origem
function returnLoans(w){const back=[];for(const id in w.pl){const d=w.pl[id];if(!d.ln)continue;const from=d.ln.from,to=d.c;delete d.ln;d.c=from;d.n=freeNum(w,from,d.n,pbase(w,id).pos);back.push({id,from:to,to:from})}return back}
