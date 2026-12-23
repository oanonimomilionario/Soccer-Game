// SoccerGame — parte 34: contrato com o jogador certo e tela nova (time, escalação, destaques e assinatura animada),
// notícias do mercado (50 matérias), propostas com a ficha do clube, calendário que não abre nada sozinho e banco sem cansar

/* ================= 0. UTILIDADES ================= */
const c34h=s=>{let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
function c34Rng(seed){let x=(seed>>>0)||1;return()=>{x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;return(x%1000003)/1000003}}
function c34Hex(c){const m=/^#?([0-9a-f]{6})$/i.exec(c||'');if(!m)return[60,60,60];const n=parseInt(m[1],16);return[n>>16&255,n>>8&255,n&255]}
function c34Lum(c){const[r,g,b]=c34Hex(c);return(r*299+g*587+b*114)/1000}
// cor de fundo do clube: a mais escura das duas, para o texto branco ficar legível
function c34Deep(i){const T=TEAMS[i],a=T.c1||'#1b2a4a',b=T.c2||'#0b1220';return c34Lum(a)<=c34Lum(b)?a:b}
function c34Acc(i){const T=TEAMS[i],a=T.c1||'#1b2a4a',b=T.c2||'#ffffff';return c34Lum(a)<=c34Lum(b)?b:a}
function gkKit(i){const T=TEAMS[i],[r,g,b]=c34Hex(T.c1);const green=g>r+30&&g>b+30;return{c1:green?'#f59e0b':'#22c55e',c2:'#111827',s:T.s,logo:T.logo}}
function c34LgName(i){const g=TEAMS[i]&&TEAMS[i].g,L=g&&LEAGUES[g];return L?L.n:t('c34Abroad')}
function c34LgLogo(i){const g=TEAMS[i]&&TEAMS[i].g,L=g&&LEAGUES[g];return L&&L.logo?`<img class="lgi" src="logos/${L.logo}.png" alt="">`:''}

/* ================= 1. ELENCO DE UM CLUBE (COM OU SEM CARREIRA) ================= */
// antes da carreira não existe mundo: monta um mundo só com o elenco do clube, a partir da base de jogadores
const CD_PW={};
function cdSrc(club,first){
 if(!first&&typeof pc!=='undefined'&&pc&&pc.lg&&pc.lg.w){const w=pc.lg.w;return{w,ids:clubIds(w,club).filter(id=>id!=='me'),live:true}}
 const code=TEAMS[club].s;let w=CD_PW[code];
 if(!w){w={pl:{},gx:{},_comp:'_cd'};for(const p of PDB)if(p&&p.code===code)w.pl[p.id]={c:club,o:p.ovr,a:p.age,n:p.num,f:6.6,s:[0,0,0,0,0,0],l:[]};CD_PW[code]=w}
 return{w,ids:Object.keys(w.pl).map(Number),live:false}}
function cdXI(src,club,me){const{w,ids}=src,f=clubForm(club),F=FORMS[f]||FORMS['4-4-2'],slots=F.map(slotPos);
 let xi=new Array(F.length).fill(null);try{if(ids.length)xi=pickXI(w,club,FORMS[f]?f:'4-4-2',{ids})}catch(e){}
 let mi=-1;if(me){let bs=1e9;slots.forEach((s,i)=>{const pen=fitPen(me.pos,s);if(pen>=99)return;const o=xi[i]!=null&&w.pl[xi[i]]?w.pl[xi[i]].o:0,sc=pen*100+o;if(sc<bs){bs=sc;mi=i}})}
 return{f,F,slots,xi,mi}}
function cdTop(src,n){const{w,ids}=src;return ids.filter(id=>w.pl[id]).sort((a,b)=>w.pl[b].o-w.pl[a].o||String(a).localeCompare(String(b))).slice(0,n)}
function cdLines(src,club){const X=cdXI(src,club),{w}=src,L=[[],[],[],[]];
 X.xi.forEach(id=>{if(id==null||!w.pl[id])return;const l=POS_LINE[pbase(w,id).pos]||0;L[l].push(w.pl[id].o)});
 const av=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):0;return{att:av(L[3]),mid:av(L[2]),def:av([...L[1],...L[0]]),all:av(X.xi.filter(id=>id!=null&&w.pl[id]).map(id=>w.pl[id].o))}}
// campinho com a escalação provável (de baixo para cima); "me" entra na posição dele quando é titular
function cdPitch(src,club,o={}){const{w}=src,X=cdXI(src,club,o.me),kit=kitOf(club),gk=gkKit(club),sz=o.sz||28;
 const nodes=X.F.map((fp,i)=>{const isMe=i===X.mi,id=X.xi[i],pos=X.slots[i];let look,nm,ov;
  if(isMe){look=o.me.look;nm=t('c34You');ov=o.me.ovr}else if(id!=null&&w.pl[id]){const b=pbase(w,id);look=plook(w,id);nm=surname(b.n);ov=Math.floor(w.pl[id].o)}else return'';
  const x=o.hz?7+fp[0]*188:9+fp[1]*82,y=o.hz?10+fp[1]*80:88-fp[0]*160;
  return`<div class="mnp ${isMe?'me':''}" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;--d:${(i*45)}ms">${bustSVG(look,pos==='GK'?gk:kit,sz)}<b>${esc(nm)}</b><i class="t-${cardTier(ov)}">${ov}</i></div>`}).join('');
 return`<div class="mnpitch ${o.hz?'hz':''}"><div class="mnf"><i class="mnhl"></i><i class="mncc"></i><i class="mnb1"></i><i class="mnb2"></i></div><span class="mnform">${X.f}</span>${nodes||`<p class="note">${t('c34NoSq')}</p>`}</div>`}
function cdRank(src,club,n){const{w}=src,kit=kitOf(club),gk=gkKit(club),top=cdTop(src,n);
 if(!top.length)return`<p class="note">${t('c34NoSq')}</p>`;
 return`<div class="cdrk">${top.map((id,i)=>{const b=pbase(w,id),d=w.pl[id],ov=Math.floor(d.o);let nat='';try{nat=natFlagMini(pNat(w,id))}catch(e){}
  return`<div class="cdr" style="--d:${i*35}ms"><span class="cdn ${i<3?'m'+(i+1):''}">${i+1}</span>${bustSVG(plook(w,id),b.pos==='GK'?gk:kit,34)}<div class="cdi"><b>${esc(b.n)}</b><small>${nat}${posS(b.pos)} · ${t('c34Age',d.a)}</small></div><span class="cdv">${money(pvalue(w,id))}</span><span class="cdo t-${cardTier(ov)}">${ov}</span></div>`}).join('')}</div>`}
function cdBars(S){return`<div class="cdst">${[['c34Att',S.att],['c34Mid',S.mid],['c34Def',S.def]].map(([k,v])=>`<div><span>${t(k)}</span><u><i style="width:${clamp((v-50)*2.2,4,100)}%"></i></u><b>${v||'–'}</b></div>`).join('')}</div>`}

/* ---------- abas da ficha do clube (escolha do primeiro time e propostas) ---------- */
let CDT='info',CD_RE=null;
function cdTabsHTML(club,o){const tabs=[['info',t('c34TInfo')],['xi',t('c34TXi')],['rk',t('c34TRk')]];
 const bar=`<div class="cdtabs">${tabs.map(([k,l])=>`<button class="${CDT===k?'sel':''}" data-act="cdTab" data-v="${k}">${l}</button>`).join('')}</div>`;
 let body;
 if(CDT==='xi'){const S=cdLines(o.src,club);body=`<div class="cdxi">${cdPitch(o.src,club,{me:o.me,sz:21,hz:true})}<div class="cdxs"><small>${t('c34Avg')}</small><b class="cdav">${S.all||'–'}</b>${cdBars(S)}${o.me&&o.meNote?`<p class="note">${o.meNote}</p>`:''}</div></div>`}
 else if(CDT==='rk')body=cdRank(o.src,club,14);
 else body=o.info;
 return bar+`<div class="cdbody cd-${CDT}">${body}</div>`}
ACT.cdTab=v=>{CDT=v;if(CD_RE)try{CD_RE()}catch(e){console.error(e)}};
// transforma a ficha (teamInfoHTML) já desenhada: cabeçalho fica, o resto vira a aba "Clube"
function cdTransform(ti,club,o){if(!ti)return;const hd=ti.querySelector('.tihd'),ft=ti.querySelector('.tift');
 const mid=[...ti.children].filter(e=>e!==hd&&e!==ft);const info=mid.map(e=>e.outerHTML).join('');mid.forEach(e=>e.remove());
 const wrap=document.createElement('div');wrap.className='cdwrap';wrap.innerHTML=cdTabsHTML(club,{...o,info:(o.strip||'')+info});
 if(ft)ti.insertBefore(wrap,ft);else ti.appendChild(wrap);ti.classList.add('cdti')}
{const _f=pkInfoFill;pkInfoFill=function(){_f();try{const o=PICK,box=$('pkinfo');if(!o||!box)return;const i=o.cur;if(i==null||!TEAMS[i])return;
 cdTransform(box.querySelector('.tinfo'),i,{src:cdSrc(i,true)});CD_RE=pkInfoFill}catch(e){console.error(e)}}}

/* ================= 2. CONTRATO ================= */
// o primeiro contrato (jogador criado) nunca usa a carreira antiga que ainda está salva
let CT_FIRST=false;
{const _s=ACT.pcStart;ACT.pcStart=(...a)=>{const f=CT_FIRST;CT_FIRST=PCF.mode!=='edit';try{return _s(...a)}finally{CT_FIRST=f}}}
{const _o=ctOffer;ctOffer=function(club,o){if(!CT_FIRST)return _o(club,o);const sv=pc;pc=null;try{return _o(club,o)}finally{pc=sv}}}
function ctMe(of){const first=!!of._first,live=!first&&typeof pc!=='undefined'&&pc&&pc.lg&&pc.lg.w;
 if(live){const w=pc.lg.w,d=w.pl.me,b=pbase(w,'me');let nat=null;try{nat=pNat(w,'me')}catch(e){}
  let num=d.n;try{if(of.club!==d.c){const tk=takenNums(w,of.club,'me');if(tk[num]||(typeof numOk==='function'&&!numOk(num).ok))num=rookieNum(w,of.club)}}catch(e){}
  return{look:plook(w,'me'),name:pc.name||b.n,pos:b.pos,ovr:Math.floor(d.o),age:d.a,num,nat,first:false}}
 let age=18;try{age=ageAt(PCF.dd,PCF.mm,PCF.yy,seasonDates(2026)[0])}catch(e){}
 let num=31;try{num=pcNumOk()}catch(e){}
 try{const src=cdSrc(of.club,true),tk=new Set(src.ids.map(id=>src.w.pl[id].n));while(tk.has(num)&&num<99)num++}catch(e){}
 return{look:pcLook(),name:((PCF.name||'').trim()||t('pNamePh')).slice(0,18),pos:PCF.pos||'ST',ovr:Math.round(startOvr(age)),age,num,nat:PCF.nat,first:true}}
function ctSig(seed){const R=c34Rng(seed);let x=6,y=24,d=`M${x} ${y}`;for(let i=0;i<7;i++){const nx=x+10+R()*14,ny=12+R()*22,cx=x+(nx-x)/2+R()*8-4,cy=R()<.5?2+R()*10:30+R()*8;d+=` Q${cx.toFixed(1)} ${cy.toFixed(1)} ${nx.toFixed(1)} ${ny.toFixed(1)}`;x=nx;y=ny}
 d+=` M8 ${30+R()*4} Q${x/2} ${36+R()*4} ${x+4} ${26+R()*6}`;return`<svg viewBox="0 0 ${Math.ceil(x+8)} 40" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="#14316b" stroke-width="1.6" stroke-linecap="round"/></svg>`}
function ctFacts(club){const T=TEAMS[club],H=(typeof HIST!=='undefined'&&HIST[T.s])||[];let tot=0;try{tot=hTrofList(club).reduce((a,x)=>a+x.n,0)}catch(e){}
 const f=[[t('hFounded'),H[0]],[t('hStadium'),H[2]],[t('hTitles'),tot]].filter(x=>x[1]!=null&&x[1]!=='');
 return f.length?`<div class="ct2fx">${f.map(([a,b])=>`<span><small>${esc(a)}</small><b>${esc(String(b))}</b></span>`).join('')}</div>`:''}
ctScreen=function(of,onSign,onBack){if(CT_FIRST&&of._first==null)of._first=true;
 CT={of,onSign,onBack};RER=()=>ctScreen(of,onSign,onBack);const club=of.club,T=TEAMS[club],me=ctMe(of),kit=kitOf(club);
 const roles=['young','sub','rot','start','star'],ri=Math.max(0,roles.indexOf(of.role)),season=me.first?2026:(pc&&pc.lg?pc.lg.season:2026);
 const src=cdSrc(club,me.first),starter=ri>=3,S=cdLines(src,club);
 const dur=of.loan?t(of.loan===6?'ln6':'ln12'):t('ctYears',of.yrs),until=of.loan?'':t('c34Until',season+of.yrs);
 const tile=(ic,l,v,cls='')=>`<div class="ct2t ${cls}"><i>${ic}</i><small>${l}</small><b>${v}</b></div>`;
 const tiles=[tile('✎',t('ctType'),of.loan?t('ctLoan'):of.fee?t('ctTransfer'):t('ctFirst'),'wide'),tile('€',t('ctSal'),money(of.sal)+'<em>/'+t('ctWeek')+'</em>'),tile('⌛',t('ctDur'),dur+(until?`<em>${until}</em>`:'')),
  ...(of.fee?[tile('⇄',of.loan?t('ctLoanFee'):t('fee'),money(of.fee))]:[]),...(of.bonus?[tile('★',t('ctBonus'),money(of.bonus))]:[]),...(of.loan?[]:[tile('⚖',t('ctClause'),money(of.clause))]),
  tile('♥',t('ctCc'),Math.round(of.cc)+'%')].join('');
 const no=String(1000+c34h(me.name+'|'+club+'|'+season)%9000)+'/'+season;
 let nat='';try{nat=natFlagMini(me.nat)}catch(e){}
 const top=cdTop(src,3),gk=gkKit(club);
 const top3=top.map((id,i)=>{const w=src.w,b=pbase(w,id),d=w.pl[id],ov=Math.floor(d.o);
  return`<div class="ct2p" style="--d:${300+i*120}ms"><span class="ct2m m${i+1}">${i+1}</span>${bustSVG(plook(w,id),b.pos==='GK'?gk:kit,44)}<div><b>${esc(surname(b.n))}</b><small>${posS(b.pos)} · ${t('c34Age',d.a)}</small></div><span class="cdo t-${cardTier(ov)}">${ov}</span></div>`}).join('');
 const hero=`<section class="ct2hero"><div class="ct2tag">${me.first?t('c34TagFirst'):of.loan?t('c34TagLoan'):t('c34TagNew')}</div>
  <div class="ct2fig"><i class="ct2glow"></i>${figureSVG(me.look,kit,{num:me.num})}</div>
  <div class="ct2pl"><span class="ct2ov t-${cardTier(me.ovr)}"><b>${me.ovr}</b><small>${posS(me.pos)}</small></span><div><b class="ct2nm">${esc(me.name)}</b><small>${nat}${t('c34Age',me.age)} · ${t('c34Shirt',me.num)}</small></div></div>
  <div class="ct2imp"><small>${t('ctImp')}</small><div class="ctbar">${roles.map((r,i)=>`<i class="${i<=ri?'on':''}"></i>`).join('')}</div><b>${t('ctR_'+of.role)}</b><p>${t('ctRD_'+of.role)}</p></div></section>`;
 const doc=`<section class="ct2doc"><header><span class="ct2crest">${chip(T)}</span><div><small>${of.loan?t('c34DocLoan'):t('c34DocT')}</small><b>${esc(tn(club))}</b></div><span class="ct2no">Nº ${no}</span></header>
  <div class="ct2terms">${tiles}</div>
  <div class="ct2sig"><div class="ct2s1">${ctSig(c34h(T.s+'pres'))}<i></i><small>${t('c34SigClub')}</small></div><div class="ct2s2"><span class="ct2pen">${esc(me.name)}</span><i></i><small>${t('c34SigMe')}</small></div>
   <div class="ct2stamp"><span>${chip(T)}</span><b>${t('c34Stamp')}</b></div></div>
  <div class="ct2btns">${btn(t('c34Sign'),'ctSign',{cls:'p big ct2go',ico:'play',af:true})}${btn(t('ctBack'),'ctBack',{cls:'big ct2bk'})}</div></section>`;
 const side=`<section class="ct2club"><div class="ct2ch">${c34LgLogo(club)}<div><b>${esc(c34LgName(club))}</b><small><span class="stars">${stars(T.r)}</span> · ${t('c34Avg')} ${S.all||'–'}</small></div></div>
  <div class="ct2cg"><div class="ct2pw"><h4>${t('c34XiT')}${starter?`<em>${t('c34InXi')}</em>`:''}</h4>${cdPitch(src,club,{me:starter?me:null,sz:24})}</div>
   <div class="ct2tp"><h4>${t('c34Top3')}</h4>${top3||`<p class="note">${t('c34NoSq')}</p>`}${ctFacts(club)}${cdBars(S)}</div></div></section>`;
 const st=`--k1:${c34Deep(club)};--k2:${c34Acc(club)}`;
 scr(layout({title:t('ctT'),back:'ctBack',stage:'ct2st',body:`<div class="ct2" style="${st}">${T.logo?`<img class="ct2wm" src="logos/${T.logo}.png" alt="">`:''}<div class="ct2g">${hero}${doc}${side}</div></div>`}),{cls:'sub ctscr ct2scr'})};
// assinar: a caneta escreve o nome, o carimbo do clube desce e solta confete; dá para pular
{const _cs=ACT.ctSign,_cb=ACT.ctBack;let tm=null;
 const fin=()=>{if(tm){clearTimeout(tm);tm=null}_cs()};
 ACT.ctSign=()=>{const r=document.querySelector('#ui .ct2');if(!r||!CT)return _cs();if(r.classList.contains('signing')){fin();return}
  r.classList.add('signing');const cols=[getComputedStyle(r).getPropertyValue('--k1'),getComputedStyle(r).getPropertyValue('--k2'),'#ffd23f','#ffffff'];
  const R=c34Rng(Date.now()&0xffff);let cf='';for(let i=0;i<46;i++)cf+=`<i style="left:${(R()*100).toFixed(1)}%;background:${cols[i%4]};--dl:${(900+R()*500)|0}ms;--dx:${((R()-.5)*120)|0}px;--rt:${(R()*720-360)|0}deg"></i>`;
  r.insertAdjacentHTML('beforeend',`<div class="ct2cf">${cf}</div><button type="button" class="skipb ct2sk" data-act="ctSkip"><span>${t('skipBtn')}</span><i>›</i></button>`);
  try{sfx.init();sfx.whistle&&sfx.whistle(0)}catch(e){}
  tm=setTimeout(fin,2400)};
 ACT.ctSkip=()=>{if(tm)fin()};
 ACT.ctBack=()=>{if(tm){clearTimeout(tm);tm=null}_cb()}}

/* ================= 3. PROPOSTAS: LISTA + FICHA DO CLUBE ================= */
const OF2={k:null,i:0};
function of2Items(){const L=[];(pc.offers||[]).forEach((x,i)=>L.push({k:'o',i,c:x.c,fee:x.fee}));if(pc.loanList&&!pc.loan)(pc.loanOff||[]).forEach((x,i)=>L.push({k:'l',i,c:x.c,dur:x.dur,fee:x.fee||0}));return L}
function of2Cur(items){let c=items.find(x=>x.k===OF2.k&&x.i===OF2.i);if(!c){c=items[0];OF2.k=c.k;OF2.i=c.i}return c}
function of2Role(w,c){try{return ctRole(lnMeGap(w,c))}catch(e){return'rot'}}
function of2Panel(it){const w=pc.lg.w,c=it.c,T=TEAMS[c],role=of2Role(w,c),roles=['young','sub','rot','start','star'],ri=Math.max(0,roles.indexOf(role));
 const me={look:plook(w,'me'),name:pc.name,pos:pbase(w,'me').pos,ovr:Math.floor(w.pl.me.o)},starter=ri>=3;
 const strip=`<div class="of2s"><span><small>${t('ctType')}</small><b>${it.k==='l'?t('ctLoan')+' · '+t(it.dur===6?'ln6':'ln12'):t('ctTransfer')}</b></span>${it.fee?`<span><small>${t('fee')}</small><b>${money(it.fee)}</b></span>`:''}<span><small>${t('c34Role')}</small><b class="ctrole r${ri}">${t('ctR_'+role)}</b></span></div>`;
 const foot=`<div class="tift of2f">${btn(t('c34SeeCt'),'of2Go',{cls:'p big',chev:true,sub:t('c34SeeCtS')})}</div>`;
 const tmp=document.createElement('div');tmp.innerHTML=teamInfoHTML(c,{foot,cls:'of2ti'});const ti=tmp.querySelector('.tinfo');
 cdTransform(ti,c,{src:cdSrc(c,false),me:starter?me:null,meNote:starter?t('c34MeXi'):t('c34MeBench'),strip});return tmp.innerHTML}
function of2Fill(){const box=$('of2info');if(!box||!pc)return;const items=of2Items();if(!items.length)return;const it=of2Cur(items);box.innerHTML=of2Panel(it);
 document.querySelectorAll('#ui .of2r').forEach(r=>r.classList.toggle('cur',r.dataset.v===it.k+':'+it.i))}
{const _of=TABF.offers;TABF.offers=C=>{if(C.k!=='pc'||!pc||!pc.lg||pc.move||pc.loan)return _of(C);const items=of2Items();if(!items.length)return _of(C);
 const cur=of2Cur(items),w=pc.lg.w;CD_RE=of2Fill;
 const rows=items.map(it=>{const role=of2Role(w,it.c),ri=['young','sub','rot','start','star'].indexOf(role);
  return`<button class="of2r ${it===cur?'cur':''}" data-act="of2Tap" data-v="${it.k}:${it.i}">${chip(TEAMS[it.c])}<span class="of2n"><b>${esc(tn(it.c))}</b><small>${it.k==='l'?t('c34LoanS',t(it.dur===6?'ln6':'ln12')):money(it.fee)} · <em class="ctrole r${ri}">${t('ctR_'+role)}</em></small></span><span class="of2k ${it.k==='l'?'ln':''}">${it.k==='l'?t('c34TagL'):t('c34TagO')}</span><span class="chev">›</span></button>`}).join('');
 const dec=[(pc.offers||[]).length?btn(t('declineAll'),'pcDecline',{cls:'ghost sm'}):'',pc.loanList&&(pc.loanOff||[]).length?btn(t('c34DecLoans'),'lnDecline',{cls:'ghost sm'}):''].join('');
 const left=`<section class="pnl of2l"><h3 class="ph"><span>${t('tab_offers')} (${items.length})</span></h3><p class="note">${t('c34OfNote')}</p><div class="of2list">${rows}</div><div class="row of2d">${dec}</div></section>`;
 const right=`<section class="pnl of2side" id="of2info">${of2Panel(cur)}</section>`;
 return{b:`<div class="of2">${left}${right}</div>`}}}
ACT.of2Tap=v=>{const[k,i]=String(v).split(':');if(OF2.k===k&&OF2.i===+i){ACT.of2Go();return}OF2.k=k;OF2.i=+i;of2Fill()};
ACT.of2Go=()=>{if(!pc)return;const items=of2Items();if(!items.length)return;const it=of2Cur(items);if(it.k==='l')ACT.lnPick(it.i);else ACT.pcOffer(it.i)};

/* ================= 4. CALENDÁRIO: AVANÇA E PARA, SEM ABRIR NADA ================= */
// "Avançar" só leva até o dia do treino ou do jogo; lá o botão vira Treinar ou Jogar e a pessoa decide
ACT.nxGo=v=>{if(ADV)return;const C=hctx(),e=nxNext(C);if(!e)return;const td=hubToday(C.L);
 if(e.d>td){ADV_THEN=null;advAnim(e.d);return}nxRun(C,e,v==='sim')};
{const _nx=nxHTML;nxHTML=function(C,e){const h=_nx(C,e);if(e.d===hubToday(C.L))return h;return h.replace(/<button[^>]*data-act="nxGo"[^>]*data-v="sim"[\s\S]*?<\/button>/,'')}}

/* ================= 5. BANCO: SEM MINUTO DA ENTRADA E SEM CANSAÇO ================= */
{const _u=ffSubUI;ffSubUI=function(){_u();const b=$('ffsub');if(b)b.textContent='⏩ '+t('ffSub')}}
// quem entra vem descansado: não herda a condição do titular que saiu
{const _di=doSubIn;doSubIn=function(){const c=M&&M.subCard,r=_di();try{const p=M&&M.pro;if(p){p.cond=1-((c&&c.fat)||0)*.5;p.en=1}}catch(e){}return r}}
{const _do=doSubOff;doSubOff=function(){const c=M&&M.bench0&&M.bench0[0],p0=M&&M.pro,r=_do();try{if(p0&&c&&p0.pid===c.id){p0.cond=1-(c.fat||0)*.5;p0.en=1}}catch(e){}return r}}
