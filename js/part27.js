/* ================= PARTE 27: TELA DO TIME =================
   Cartinhas no campo na formação, reservas embaixo e o painel com abas: Escalação, Formação, Funções, Instruções e Tática.
   Técnico (carreira de técnico, modo Liga e partidas em que você comanda o time): muda tudo.
   Carreira de jogador: só vê o time que o técnico escolheu.
   Abre no hub (Tática/Escalação), antes do jogo (na escolha de uniformes) e na pausa/intervalo. */
let TMS={sel:null,tab:'sq',role:null,ctx:'hub',src:null,back:null};
const TM_TABS=['sq','fm','rl','in','tc'],TM_ROLES=['cap','pk','fk','ck'];
const anyW=()=>{try{return(typeof matchW==='function'&&matchW())||(typeof camp!=='undefined'&&camp&&camp.w)||null}catch(e){return null}};
const lineOf=pos=>POS_LINE[pos]??2;

/* ---------- jogadores (descritores) ---------- */
function tmFace(w,id){const A=pAttrs(w,id),keys=A.gk?GK_FACE:FACE_KEYS;return{gk:A.gk,face:keys.map(k=>[t('f_'+k),A.face[k]])}}
function tmPW(w,id,T,day){const b=pbase(w,id),d=w.pl[id],f=tmFace(w,id);
 return{key:b.n,id,nm:b.n,pos:b.pos,o:Math.floor(d.o),look:plook(w,id),num:d.n,nat:pNat(w,id),face:f.face,gk:f.gk,en:1-curFat(w,id,day),fm:formOf(d.l),T}}
function tmWorldFace(id,nm){const w=anyW();if(w&&id!=null&&w.pl[id]&&pbase(w,id)&&surname(pbase(w,id).n)===surname(nm||''))return{w,...tmFace(w,id),nat:pNat(w,id)};return null}
function tmPM(p,T){const nm=p.nm||('#'+p.num),pos=p.npos||p.pos,W=tmWorldFace(p.pid,p.nm);
 return{key:nm,id:p.pid,nm,pos,o:Math.floor(p.o||60),look:lookP(p),num:p.num,nat:W?W.nat:(T&&!T.g?T.s:null),face:W?W.face:estFace({...p,pos}),gk:W?W.gk:pos==='GK',en:p.cond??1,fm:p.fm,T,off:!!p.off,p}}
function tmPC(c,T){const nm=c.nm||('#'+c.num),W=tmWorldFace(c.id,c.nm);
 return{key:nm,id:c.id,nm,pos:c.pos,o:Math.floor(c.o||60),look:{sk:c.sk,hc:c.hc,hs:c.hs,bd:c.bd,ey:c.ey,fc:c.fc,gl:c.gl,sl:c.sl,so:c.so,tu:c.tu,bc:c.bc},num:c.num,nat:W?W.nat:(T&&!T.g?T.s:null),
  face:W?W.face:estFace({o:c.o,pos:c.pos,nm:c.nm}),gk:W?W.gk:c.pos==='GK',en:1-(c.fat||0)*.5,fm:c.fm,T,c}}
// melhor encaixe de 11 jogadores nas posições de uma formação (goleiro primeiro, depois quem tem menos opções)
function tmRefit(list,F,posOf,ovOf){const left=list.slice(),out=new Array(F.length).fill(null);
 const order=F.map((f,i)=>i).sort((a,b)=>(F[a][3]===0?-1:0)-(F[b][3]===0?-1:0));
 for(const i of order){const sp=slotPos(F[i]);let bi=-1,bs=1e9;left.forEach((x,k)=>{const s=fitPen(posOf(x),sp)*10-(ovOf(x)||0)*.1;if(s<bs){bs=s;bi=k}});if(bi>=0)out[i]=left.splice(bi,1)[0]}
 return out}

/* ---------- onde ficam as escolhas ---------- */
function tmStoreMatch(m){m=m||M;if(!m)return null;const t0=m.teams[0].i;
 if(m.pro||m.spect)return null;
 if(HB.k==='mc'&&typeof mc!=='undefined'&&mc&&!mc.fired&&t0===mc.lg.team)return{k:'mc',o:mc};
 if(HB.k==='liga'&&typeof camp!=='undefined'&&camp&&camp.mode==='liga'&&t0===camp.team)return{k:'liga',o:(camp.tm=camp.tm||{})};
 S.tprefs=S.tprefs||{};const code=TEAMS[t0]&&TEAMS[t0].s;if(!code)return null;return{k:'pref',o:(S.tprefs[code]=S.tprefs[code]||{})}}
function campTm(){return camp.tm=camp.tm||{}}
// modo Liga: formação e titulares escolhidos valem nos jogos do seu time
{const _cf=clubForm;clubForm=function(club){try{if(HB.k==='liga'&&typeof camp!=='undefined'&&camp&&camp.mode==='liga'&&club===camp.team&&camp.tm&&camp.tm.form&&FORMS[camp.tm.form])return camp.tm.form}catch(e){}return _cf(club)}}
function ligaSlots(w){const club=camp.team,T=campTm(),f=clubForm(club),F=FORMS[f],ok=a=>a&&a.length===F.length&&new Set(a).size===a.length&&a.every(id=>w.pl[id]&&w.pl[id].c===club&&!isBan(w,w._comp||lgOf(club),id));
 if(!ok(T.slots))T.slots=pickXI(w,club,f);return T.slots}
{const _xf=xiFor;xiFor=function(k,w,club){try{if(k==='liga'&&camp&&club===camp.team&&camp.tm&&camp.tm.slots){const s=ligaSlots(w);if(s.every(id=>id!=null))return s.slice()}}catch(e){}return _xf(k,w,club)}}
{const _pm=playMatch;playMatch=function(a,b,opt,onEnd){try{if(HB.k==='liga'&&camp&&camp.mode==='liga'&&a===camp.team&&camp.tm&&camp.tm.tac&&opt)opt={...opt,tac0:camp.tm.tac}}catch(e){}return _pm(a,b,opt,onEnd)}}

/* ---------- modelos ---------- */
function tmAutoRoles(list){const by=(f)=>list.filter(P=>!P.gk&&!P.off).sort((a,b)=>f(b)-f(a))[0];const v=(P,i)=>P.face&&P.face[i]?P.face[i][1]:P.o;
 return{cap:(list.slice().sort((a,b)=>b.o-a.o)[0]||{}).key,pk:(by(P=>v(P,1)+P.o*.3)||{}).key,fk:(by(P=>v(P,2)+v(P,1)*.5)||{}).key,ck:(by(P=>v(P,2)+v(P,3)*.3)||{}).key}}
function tmModel(){const src=TMS.src;
 if(src==='match'){const T=M.teams[0],TT=TEAMS[T.i],pre=M.preKO||M.kitSel,edit=!M.pro&&!M.spect;
  const xi=M.tp[0].map(p=>tmPM(p,TT)),bench=((M.bench2&&M.bench2[0])||[]).map(c=>tmPC(c,TT)),st=tmStoreMatch()||{o:{}};
  return{src,edit,pre,team:T.i,kit:{c1:T.kit.c1,c2:T.kit.c2,pat:T.kit.pat,logo:T.kit.logo},gkc:T.kit.gk,form:T.fk,pts:M.tp[0].map(p=>[p.kx,p.ky,p.bx,p.role]),xi,bench,
   subs:pre?null:Math.max(0,5-((M.subsN||[0])[0]||0)),tac:T.tac||(st.k==='mc'?mcTac():st.o.tac)||tacOf('bal'),style:st.k==='mc'?mc.style:(st.o.style||'bal'),roles:{...tmAutoRoles(xi),...(T.roles||{})},ins:T.ins||{}}}
 const C=hctx(),{w,club}=C,TT=TEAMS[club],kit={c1:TT.c1,c2:TT.c2,s:TT.s,logo:TT.logo,kit:TT.kit},day=typeof hubToday==='function'?hubToday(C.L):null;
 let form,F,ids,edit=true,tac,style,store;
 if(src==='mc'){form=mc.form;F=mcForm();ids=mcSlots(w);tac=mcTac();style=mc.style||'bal';store=mc}
 else if(src==='liga'){store=campTm();form=clubForm(club);F=FORMS[form];ids=ligaSlots(w);tac=store.tac||tacOf(store.style||'bal');style=store.style||'bal'}
 else{edit=false;form=clubForm(club);F=FORMS[form]||FORMS['4-3-3'];ids=xiFor('pc',w,club);tac=tacOf('bal');style='bal';store={}}
 const xs=new Set(ids),xi=ids.map(id=>id!=null?tmPW(w,id,TT,day):null),bench=clubIds(w,club).filter(id=>!xs.has(id)).sort((a,b)=>lineOf(pbase(w,a).pos)-lineOf(pbase(w,b).pos)||w.pl[b].o-w.pl[a].o).map(id=>tmPW(w,id,TT,day));
 return{src,edit,team:club,kit,form,pts:F,xi,bench,subs:null,tac,style,roles:{...tmAutoRoles(xi.filter(Boolean)),...(store.roles||{})},ins:store.ins||{},w}}

/* ---------- ações ---------- */
function tmPersistM(fn){const st=tmStoreMatch();if(st)fn(st.o,st.k);persist()}
function tmSetSlot(p,f){p.kx=f[0];p.ky=f[1];p.bx=f[2];p.role=f[3];p._b={kx:f[0],ky:f[1],bx:f[2]}}
function tmApplyIns(m,tm){m=m||M;const T=m.teams[tm],ins=T.ins||{};
 for(const p of m.tp[tm]){if(!p._b)p._b={kx:p.kx,ky:p.ky,bx:p.bx};const b=p._b,I=ins[p.nm||('#'+p.num)]||{},a=I.a|0,wd=I.w|0;p.kx=b.kx;p.ky=b.ky;p.bx=b.bx;if(p.role===0)continue;
  const ln=lineOf(slotPos([b.kx,b.ky,b.bx,p.role]));if(ln===1){p.kx+=a*.02;p.bx+=a*.08}else if(ln===2){p.kx+=a*.02;p.bx+=a*.07}else{p.kx+=a*.07;p.bx+=a*.03}
  if(wd)p.ky=clamp(.5+(b.ky-.5)*(1+wd*.35),.04,.96)}}
function tmMatchForm(m,tm,f){const F=FORMS[f];if(!F)return;const T=m.teams[tm],P=m.tp[tm].filter(p=>!p.off),off=m.tp[tm].filter(p=>p.off);
 const fit=tmRefit(P,F,p=>p.npos||p.pos,p=>p.o);fit.forEach((p,i)=>{if(p)tmSetSlot(p,F[i])});T.fk=f;T.form=F;tmApplyIns(m,tm)}
function benchCardOf(p){return{id:p.pid,nm:p.nm,pos:p.npos||p.pos,o:p.o,num:p.num,sk:p.skin,hc:p.hair,hs:p.hs,bd:p.bd,ey:p.ey,fc:p.fc,gl:p.gl,sl:p.sl,so:p.so,tu:p.tu,bc:p.bc,cel:p.cel,fat:Math.max(0,(1-(p.cond??1))*2),fm:p.fm,a:p.age}}
const TMA={
 swapX(m,i,j){if(i===j)return;
  if(m.src==='match'){const a=M.tp[0][i],b=M.tp[0][j];if(!a||!b||a.off||b.off)return;const fa=[a.kx,a.ky,a.bx,a.role],fb=[b.kx,b.ky,b.bx,b.role],ba=a._b,bb=b._b;
   tmSetSlot(a,bb?[bb.kx,bb.ky,bb.bx,fb[3]]:fb);tmSetSlot(b,ba?[ba.kx,ba.ky,ba.bx,fa[3]]:fa);if(m.pre){const x=a.x,y=a.y;a.x=b.x;a.y=b.y;b.x=x;b.y=y}tmApplyIns(M,0);return}
  const s=(m.src==='mc'?mcSlots(m.w):ligaSlots(m.w)).slice();[s[i],s[j]]=[s[j],s[i]];if(m.src==='mc'){mc.slots=s;mc.xi=s.slice()}else campTm().slots=s;persist()},
 swapB(m,i,bi){const B=m.bench[bi];if(!B)return;
  if(m.src==='match'){const p=M.tp[0][i],arr=M.bench2[0],c=arr[bi];if(!p||!c||p.off)return;
   if(m.pre){const old=benchCardOf(p);swapIn(p,c);M.subOff.pop();arr[bi]=old;p.npos=c.pos;p.cond=1-(c.fat||0)*.5;p.fm=c.fm}
   else{if(m.subs<=0){toast(t('noMoreSubs'));return}arr.splice(bi,1);swapIn(p,c);p.npos=c.pos;p.cond=1-(c.fat||0)*.5;p.fm=c.fm;M.subsN[0]++;toast(t('subMsg'))}
   try{capRefresh()}catch(e){}return}
  const s=(m.src==='mc'?mcSlots(m.w):ligaSlots(m.w)).slice();s[i]=B.id;if(m.src==='mc'){mc.slots=s;mc.xi=s.slice()}else campTm().slots=s;persist()},
 form(m,f){if(!FORMS[f])return;
  if(m.src==='match'){tmMatchForm(M,0,f);tmPersistM((o,k)=>{if(k==='mc'){mc.form=f;mc.slots=null;mc.cust=null}else o.form=f});return}
  const w=m.w,ids=m.xi.map(P=>P&&P.id).filter(x=>x!=null),fit=tmRefit(ids,FORMS[f],id=>pbase(w,id).pos,id=>w.pl[id].o);
  if(m.src==='mc'){mc.form=f;mc.cust=null;mc.slots=fit;mc.xi=fit.slice()}else{const T=campTm();T.form=f;T.slots=fit}persist()},
 auto(m){if(m.src==='match'){if(!m.pre)return;const P=M.tp[0].concat([]);tmMatchForm(M,0,M.teams[0].fk);return}
  const w=m.w;if(m.src==='mc'){mc.slots=pickXI(w,m.team,mc.form);mc.xi=mc.slots.slice()}else{const T=campTm();T.slots=pickXI(w,m.team,clubForm(m.team))}persist()},
 style(m,s){const tac=tacOf(s);this.tacAll(m,tac,s)},
 tacAll(m,tac,s){if(m.src==='match'){const T=M.teams[0];if(!T.ai0)T.ai0={...T.ai};T.ai={...T.ai0};T.pressAdd=0;T.shift=0;applyTac(T,[],tac);tmPersistM((o,k)=>{if(k==='mc'){mc.tac={...tac};if(s)mc.style=s}else{o.tac={...tac};if(s)o.style=s}});return}
  if(m.src==='mc'){mc.tac={...tac};if(s)mc.style=s}else{const T=campTm();T.tac={...tac};if(s)T.style=s}persist()},
 tac(m,k,v){const tac={...m.tac,[k]:+v};this.tacAll(m,tac,null)},
 role(m,r,key){const set=o=>{(o.roles=o.roles||{})[r]=key};
  if(m.src==='match'){const T=M.teams[0];T.roles={...(T.roles||{}),[r]:key};if(r==='cap')tmCapApply(M);tmPersistM(o=>set(o));return}
  set(m.src==='mc'?mc:campTm());persist()},
 ins(m,key,f,v){const set=o=>{o.ins=o.ins||{};o.ins[key]={...(o.ins[key]||{}),[f]:+v}};
  if(m.src==='match'){const T=M.teams[0];T.ins={...(T.ins||{})};T.ins[key]={...(T.ins[key]||{}),[f]:+v};tmApplyIns(M,0);tmPersistM(o=>set(o));return}
  set(m.src==='mc'?mc:campTm());persist()}};

/* ---------- funções em campo: capitão, pênalti, falta, escanteio ---------- */
function tmFindP(tm,key){if(!key)return null;return M.tp[tm].find(p=>!p.off&&(p.nm||('#'+p.num))===key)||null}
function tmCapApply(m){m=m||M;for(let tm=0;tm<2;tm++){const r=m.teams[tm].roles;if(!r||!r.cap)continue;const p=m.tp[tm].find(q=>!q.off&&(q.nm||('#'+q.num))===r.cap);if(p){for(const q of m.tp[tm])q.cap=false;p.cap=true}}}
{const _cr=capRefresh;capRefresh=function(...a){const r=_cr.apply(this,a);try{if(M&&!M.demo)tmCapApply(M)}catch(e){}return r}}
{const _bk=bestKicker;bestKicker=function(team,kind){try{const r=M.teams[team].roles,p=r&&tmFindP(team,kind==='pk'?r.pk:r.fk);if(p)return p}catch(e){}return _bk(team,kind)}}
{const _sr=setRestart;setRestart=function(type,team,...a){const r=_sr(type,team,...a);try{if(type==='corner'&&M.rtw&&M.rtw.tk){const R=M.teams[team].roles,p=R&&tmFindP(team,R.ck);if(p&&p!==M.rtw.tk)M.rtw.tk=p}}catch(e){}return r}}
// começo da partida: posição natural de cada um, escolhas salvas do seu time
{const _nm=newMatch;newMatch=function(t0,t1,opt={}){const m=_nm(t0,t1,opt);try{if(m&&!m.demo){
  for(let tm=0;tm<2;tm++){const lu=tm?opt.lu1:opt.lu0;m.tp[tm].forEach((p,i)=>{p.npos=(lu&&lu[i]&&lu[i].pos)||p.pos;p._b={kx:p.kx,ky:p.ky,bx:p.bx}})}
  m.preKO=true;const st=tmStoreMatch(m);
  if(st){const o=st.k==='mc'?{roles:mc.roles,ins:mc.ins}:st.o;
   if(st.k==='pref'&&o.form&&FORMS[o.form]&&o.form!==m.teams[0].fk)tmMatchForm(m,0,o.form);
   if(st.k==='pref'&&o.tac&&!opt.tac0)applyTac(m.teams[0],m.tp[0],o.tac);
   m.teams[0].roles={...(o.roles||{})};m.teams[0].ins={...(o.ins||{})};tmApplyIns(m,0);tmCapApply(m)}}}catch(e){console.error(e)}return m}}
{const _st=step;step=function(dt){_st(dt);if(M&&M.preKO&&M.state==='play')M.preKO=false}}

/* ---------- desenho ---------- */
function radarSVG(face){const n=face.length,R=40,cx=50,cy=50,pt=(i,r)=>{const a=-Math.PI/2+i*2*Math.PI/n;return[cx+Math.cos(a)*r,cy+Math.sin(a)*r]};
 const ring=f=>face.map((_,i)=>pt(i,R*f).map(v=>v.toFixed(1)).join(',')).join(' '),val=face.map(([l,v],i)=>pt(i,R*clamp(v,20,99)/99).map(v=>v.toFixed(1)).join(',')).join(' ');
 const lab=face.map(([l,v],i)=>{const[x,y]=pt(i,R+9);return`<text x="${x.toFixed(1)}" y="${(y+3).toFixed(1)}" text-anchor="middle">${l}</text>`}).join('');
 return`<svg class="tmrad" viewBox="-4 -4 108 108"><polygon points="${ring(1)}" class="r1"/><polygon points="${ring(.66)}" class="r2"/><polygon points="${ring(.33)}" class="r2"/>
  ${face.map((_,i)=>{const[x,y]=pt(i,R);return`<line x1="50" y1="50" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`}).join('')}<polygon points="${val}" class="rv"/>${lab}</svg>`}
function tmMini(P,m,o={}){if(!P)return'<div class="fcard v2 mini t-bronze tmempty"></div>';const k=P.gk&&m.gkc?{c1:m.gkc,c2:'#111111',logo:m.kit.logo}:m.kit;
 return cardV2({ov:P.o,pos:posS(P.pos),look:P.look,kit:k,name:'',stats:[],flag:natFlagMini(P.nat),club:P.T&&P.T.g?P.T.logo:null,cls:'mini'})}
function tmBadges(P,m){if(!P)return'';const r=m.roles,k=P.key,b=[];if(r.cap===k)b.push('<i class="bc">C</i>');if(r.pk===k)b.push('<i class="bp">P</i>');if(r.fk===k)b.push('<i class="bf">F</i>');if(r.ck===k)b.push('<i class="bk">E</i>');
 const I=m.ins[k];if(I&&(I.a||I.w))b.push('<i class="bi">!</i>');return b.length?`<span class="tmbd">${b.join('')}</span>`:''}
function tmEn(P){if(!P||P.en==null||P.en>=.995)return'';return`<u class="tmen"><i style="width:${Math.round(clamp(P.en,0,1)*100)}%;background:${P.en>.7?'#3ecf6e':P.en>.45?'#f2c94c':'#eb5757'}"></i></u>`}
function tmCell(P,m,z,i,f){const sel=TMS.sel&&TMS.sel.z===z&&TMS.sel.i===i;let chip='';
 if(f){const sp=slotPos(f),fp=P?fitPen(P.pos,sp):0;chip=`<span class="tmsp f${fp<=0?0:fp<=8?1:2}">${posS(sp)}</span>`}
 return`<div class="tmc ${z} ${sel?'sel':''} ${P&&P.off?'off':''}" data-act="tmSel" data-v="${z}:${i}" ${f?`style="left:${(5+f[1]*90).toFixed(1)}%;top:${clamp(84-(f[2]-.03)*113,10,86).toFixed(1)}%"`:''}>
  <span class="tmcw">${tmMini(P,m)}${tmBadges(P,m)}${tmEn(P)}</span><span class="tmnl"><b class="tmn">${P?esc(surname(P.nm)):''}</b>${chip}</span></div>`}
function tmSummary(m){const xs=m.xi.filter(Boolean),avg=a=>a.length?Math.round(a.reduce((s,P)=>s+P.o,0)/a.length):0,L=l=>xs.filter(P=>lineOf(P.pos)===l);
 return`<div class="tmsum"><span><small>${t('formation')}</small><b>${m.form==='MC'?mc.form:m.form}</b></span><span><small>OVR</small><b>${avg(xs)}</b></span><span><small>${t('tmAtt')}</small><b>${avg(L(3))}</b></span><span><small>${t('tmMid')}</small><b>${avg(L(2))}</b></span><span><small>${t('tmDef')}</small><b>${avg(L(1).concat(L(0)))}</b></span></div>`}
function tmSelP(m){const s=TMS.sel;if(s)return s.z==='x'?m.xi[s.i]:m.bench[s.i];return m.xi.filter(Boolean).sort((a,b)=>b.o-a.o)[0]}
function tmTabSq(m){const P=tmSelP(m);if(!P)return'';const fl=natFlagMini(P.nat);
 const bars=P.face.map(([l,v])=>`<div class="tmbar"><span>${l}</span><i><u style="width:${v}%;background:${attrCol(v)}"></u></i><b style="color:${attrCol(v)}">${v}</b></div>`).join('');
 const prof=P.id!=null&&m.w&&m.w.pl[P.id]?`<button class="btn sm ghost" data-act="tmProf" data-v="${P.id}">${t('tmProf')}</button>`:'';
 return`<div class="tmpl1"><div class="tmph">${bustSVG(P.look,P.gk&&m.gkc?{c1:m.gkc,c2:'#111'}:m.kit,46)}<div><b>${esc(P.nm)}</b><small>${fl?`<span class="tmfl">${fl}</span>`:''}${posS(P.pos)} · ${P.num!=null?'#'+P.num+' · ':''}${t('ageless')}</small></div><em class="tmov t-${cardTier(P.o)}">${P.o}</em></div>
  <div class="tmpr">${radarSVG(P.face)}<div class="tmbars">${bars}</div></div>
  <div class="tmpf"><span>${t('tmEnergy')}</span><u class="tmen big"><i style="width:${Math.round(clamp(P.en??1,0,1)*100)}%"></i></u><span>${t('tmForm')} ${formArrow(P.fm)}</span>${prof}</div>
  <p class="note">${m.edit?t(TMS.sel?(TMS.sel.z==='x'?'tmHintX':'tmHintB'):'tmHint0'):t('tmRO')}</p></div>`}
function tmTabFm(m){const cur=m.form==='MC'?mc.form:m.form;return`<div class="tmfg">${Object.keys(FORMS).filter(f=>f!=='MC').map(f=>{const F=FORMS[f];
  return`<button class="tmf ${cur===f?'sel':''}" ${m.edit?`data-act="tmForm" data-v="${f}"`:'disabled'}><span class="tmfp">${F.map(p=>`<i style="left:${(6+p[1]*88).toFixed(0)}%;top:${clamp(88-p[2]*120,4,90).toFixed(0)}%"></i>`).join('')}</span><b>${f}</b></button>`}).join('')}</div>
  ${m.edit&&m.src!=='match'?`<div class="row tmfa">${btn(t('tmAuto'),'tmAuto',{cls:'ghost sm',ico:'swap'})}${m.src==='mc'?btn(t('tmBoardB'),'tmBoard',{cls:'ghost sm',ico:'tactic',v:1}):''}</div>`:''}`}
function tmTabRl(m){const xs=m.xi.filter(P=>P&&!P.off);
 return TM_ROLES.map(r=>{const k=m.roles[r],P=xs.find(x=>x.key===k),open=TMS.role===r;
  return`<div class="tmrl ${open?'open':''}"><button class="tmrh" ${m.edit?`data-act="tmRole" data-v="${r}"`:'disabled'}><i class="tmri r-${r}">${{cap:'C',pk:'P',fk:'F',ck:'E'}[r]}</i><span><small>${t('tmR_'+r)}</small><b>${P?esc(P.nm):'—'}</b></span>${P?`<em>${P.o}</em>`:''}${m.edit?'<i class="tmrc">›</i>':''}</button>
   ${open?`<div class="tmrlist">${xs.filter(x=>r==='cap'||!x.gk).map(x=>`<button class="${x.key===k?'sel':''}" data-act="tmRoleSet" data-v="${r}|${encodeURIComponent(x.key)}">${bustSVG(x.look,m.kit,24)}<span>${esc(surname(x.nm))}</span><em>${x.o}</em></button>`).join('')}</div>`:''}</div>`}).join('')}
const TM_INS={1:[['a','tmI_def',['tmI_back','tmI_norm','tmI_up']],['w','tmI_wid',['tmI_in','tmI_norm','tmI_out']]],2:[['a','tmI_mid',['tmI_hold','tmI_norm','tmI_box']],['w','tmI_wid',['tmI_in','tmI_norm','tmI_out']]],3:[['a','tmI_att',['tmI_help','tmI_norm','tmI_stay']],['w','tmI_wid',['tmI_in','tmI_norm','tmI_out']]]};
function tmTabIn(m){const s=TMS.sel&&TMS.sel.z==='x'?TMS.sel.i:null,P=s!=null?m.xi[s]:null;if(!P)return`<p class="note">${t('tmInsPick')}</p>`;
 const sp=slotPos(m.pts[s]),ln=lineOf(sp);if(ln===0)return`<div class="tmih">${bustSVG(P.look,m.gkc?{c1:m.gkc,c2:'#111'}:m.kit,36)}<b>${esc(P.nm)}</b></div><p class="note">${t('tmInsGk')}</p>`;
 const I=m.ins[P.key]||{};
 return`<div class="tmih">${bustSVG(P.look,m.kit,36)}<div><b>${esc(P.nm)}</b><small>${posS(sp)}</small></div></div>`+TM_INS[ln].map(([f,lbl,opts])=>`<div class="tmio"><h4>${t(lbl)}</h4><div class="seg">${opts.map((o,j)=>{const v=j-1;
   return`<button class="${(I[f]|0)===v?'sel':''}" ${m.edit?`data-act="tmIns" data-v="${f}|${v}"`:'disabled'}>${t(o)}</button>`}).join('')}</div></div>`).join('')}
function tmTabTc(m){const tac=m.tac||tacOf('bal');
 return`<div class="seg g2b tmsty">${Object.keys(STYLES).map(s=>`<button class="${m.style===s?'sel':''}" ${m.edit?`data-act="tmStyle" data-v="${s}"`:'disabled'}>${t('sty_'+s)}</button>`).join('')}</div>
  <div class="tsls tmsl">${TAC_KEYS.map(k=>`<label class="tsl"><span>${t('tac_'+k)}<small>${t('tac_'+k+'D')}</small></span><input type="range" min="0" max="100" step="5" value="${tac[k]??50}" ${m.edit?`oninput="tmTac('${k}',this.value,this)"`:'disabled'}><b>${tac[k]??50}</b></label>`).join('')}</div>`}
function tmHTML(m){const tab=TM_TABS.includes(TMS.tab)?TMS.tab:'sq';
 const pitch=`<div class="tmp"><i class="tml l1"></i><i class="tml l2"></i><i class="tml l3"></i><i class="tml l4"></i>${m.xi.map((P,i)=>tmCell(P,m,'x',i,m.pts[i])).join('')}</div>`;
 const bh=`<div class="tmb pnl"><h4>${t('bench')}${m.subs!=null?` <em>${t('tmSubsLeft',m.subs)}</em>`:m.src==='match'&&m.pre&&m.edit?` <em>${t('tmPreFree')}</em>`:''}</h4><div class="tmbl">${m.bench.map((P,i)=>tmCell(P,m,'b',i,null)).join('')||`<small class="note">${t('noBench')}</small>`}</div></div>`;
 const body=tab==='sq'?tmTabSq(m):tab==='fm'?tmTabFm(m):tab==='rl'?tmTabRl(m):tab==='in'?tmTabIn(m):tmTabTc(m);
 const tabs=`<div class="seg tmtabs">${TM_TABS.map(k=>`<button class="${tab===k?'sel':''}" data-act="tmTab" data-v="${k}">${t('tmT_'+k)}</button>`).join('')}</div>`;
 return`<div class="tmv ${m.edit?'ed':'ro'}"><div class="tml0">${pitch}${bh}</div><div class="tmr pnl">${tmSummary(m)}${m.edit?'':`<div class="tmro">👁 ${t('tmRO')}</div>`}${tabs}<div class="tmrb">${body}</div></div></div>`}

/* ---------- onde aparece ---------- */
function tmRefresh(){if(TMS.ctx==='ov')tmOvRender();else renderHub(true)}
function tmOvRender(){let el=$('tmov');if(!el){document.body.insertAdjacentHTML('beforeend','<div id="tmov"></div>');el=$('tmov')}TMS.src='match';const m=tmModel(),T=TEAMS[m.team];
 el.innerHTML=`<div class="tmhd"><span class="crx">${chip(T)}</span><b>${esc(tn(m.team))}</b><small>${t('ksLineup')}</small><button class="btn p tmok" data-act="tmClose">${ico('play')}<span class="tx">${t(TMS.back==='kit'?'tmDone':'resume')}</span></button></div>${tmHTML(m)}`}
function tmOpenMatch(fromKit){if(!M||M.demo)return;TMS={sel:null,tab:'sq',role:null,ctx:'ov',src:'match',back:fromKit?'kit':(M.halfShown&&$('ui').querySelector('.hf')?'half':'pause')};document.body.classList.add('tmopen');tmOvRender()}
ACT.tmClose=()=>{const el=$('tmov');if(el)el.remove();document.body.classList.remove('tmopen');const b=TMS.back;TMS.ctx='hub';if(b==='kit'){if(M&&M.kitSel)ksRender()}else if(b==='half')halfMenu();else if(M&&M.paused)pauseMenu()};
ACT.tmSel=v=>{const[z,s]=v.split(':'),i=+s,cur=TMS.sel;const m=tmModel();TMS.role=null;
 if(!m.edit){TMS.sel=cur&&cur.z===z&&cur.i===i?null:{z,i};tmRefresh();return}
 if(!cur){TMS.sel={z,i};tmRefresh();return}
 if(cur.z===z&&cur.i===i){TMS.sel=null;tmRefresh();return}
 if(cur.z==='x'&&z==='x')TMA.swapX(m,cur.i,i);else if(cur.z==='x'&&z==='b')TMA.swapB(m,cur.i,i);else if(cur.z==='b'&&z==='x')TMA.swapB(m,i,cur.i);else{TMS.sel={z,i};tmRefresh();return}
 try{sfx.click()}catch(e){}TMS.sel=null;tmRefresh()};
ACT.tmTab=v=>{TMS.tab=v;TMS.role=null;tmRefresh()};
ACT.tmForm=v=>{TMA.form(tmModel(),v);TMS.sel=null;tmRefresh()};
ACT.tmAuto=()=>{TMA.auto(tmModel());TMS.sel=null;tmRefresh()};
ACT.tmStyle=v=>{TMA.style(tmModel(),v);tmRefresh()};
ACT.tmRole=v=>{TMS.role=TMS.role===v?null:v;tmRefresh()};
ACT.tmRoleSet=v=>{const[r,k]=v.split('|');TMA.role(tmModel(),r,decodeURIComponent(k));TMS.role=null;tmRefresh()};
ACT.tmIns=v=>{const s=TMS.sel;if(!s||s.z!=='x')return;const m=tmModel(),P=m.xi[s.i];if(!P)return;const[f,val]=v.split('|');TMA.ins(m,P.key,f,val);tmRefresh()};
ACT.tmProf=v=>{if(TMS.ctx==='hub')profileScreen(v==='me'?'me':+v)};
function tmTac(k,v,el){TMA.tac(tmModel(),k,v);if(el&&el.nextElementSibling)el.nextElementSibling.textContent=v}
// hub: Tática (técnico) e Escalação (jogador: só ver; modo Liga: muda)
const TAC_BOARD=TABF.tactic;
TABF.tactic=C=>{if(TMS.board){const r=TAC_BOARD(C);r.b=r.b.replace('<div class="tacr">',`<div class="tacr"><button class="btn sm tmbk" data-act="tmBoard" data-v="0">‹ ${t('tmBack')}</button>`);return r}
 if(TMS.ctx!=='hub'||TMS.src!=='mc'){TMS={sel:null,tab:TMS.tab||'sq',role:null,ctx:'hub',src:'mc'}}return{st:'tmst',b:tmHTML(tmModel())}};
ACT.tmBoard=v=>{TMS.board=v==='1';renderHub(true)};
{const _x=TABF.xi;TABF.xi=C=>{const src=C.k==='liga'?'liga':C.k==='pc'?'pc':null;if(!src)return _x(C);if(TMS.ctx!=='hub'||TMS.src!==src)TMS={sel:null,tab:'sq',role:null,ctx:'hub',src};return{st:'tmst',b:tmHTML(tmModel())}}}
{const _rh=renderHub;renderHub=function(keep,...a){if(!keep&&TMS.ctx==='hub'){TMS.sel=null;TMS.role=null}return _rh(keep,...a)}}
// pausa e intervalo: a aba Escalação abre a tela do time
{const _pt=ACT.pzTab;ACT.pzTab=v=>{if(v==='lu'){tmOpenMatch(false);return}return _pt(v)}}
{const _ht=ACT.hfTab;ACT.hfTab=v=>{if(v==='lu'){tmOpenMatch(false);return}return _ht(v)}}
{const _sb=window.sgBack;window.sgBack=function(){if($('tmov')){ACT.tmClose();return true}return _sb?_sb():false}}

[['tmT_sq','Jogador','Player','Jugador','Joueur','Giocatore','Spieler'],['tmT_fm','Formação','Formation','Formación','Formation','Modulo','Formation'],['tmT_rl','Funções','Roles','Funciones','Rôles','Ruoli','Rollen'],
 ['tmT_in','Instruções','Instructions','Instrucciones','Consignes','Istruzioni','Anweisungen'],['tmT_tc','Tática','Tactics','Táctica','Tactique','Tattica','Taktik'],
 ['tmAtt','ATA','ATT','DEL','ATT','ATT','ANG'],['tmMid','MEI','MID','MED','MIL','CEN','MIT'],['tmDef','DEF','DEF','DEF','DÉF','DIF','ABW'],
 ['tmProf','Ver perfil','Profile','Ver perfil','Profil','Profilo','Profil'],['tmEnergy','Energia','Energy','Energía','Énergie','Energia','Energie'],['tmForm','Forma','Form','Forma','Forme','Forma','Form'],['ageless',' ',' ',' ',' ',' ',' '],
 ['tmHint0','Toque num jogador e depois em outro para trocar de lugar (ou em um reserva para entrar).','Tap a player, then another to swap them (or a sub to bring him on).','Toca un jugador y luego otro para cambiarlos (o un suplente para que entre).','Touche un joueur puis un autre pour les échanger (ou un remplaçant).','Tocca un giocatore e poi un altro per scambiarli (o una riserva per farla entrare).','Tippe einen Spieler und dann einen anderen zum Tauschen (oder einen Ersatz).'],
 ['tmHintX','Agora toque em outro titular para trocar as posições ou num reserva para colocá-lo no lugar.','Now tap another starter to swap positions or a sub to replace him.','Ahora toca otro titular para cambiar posiciones o un suplente para reemplazarlo.','Touche un autre titulaire pour échanger ou un remplaçant pour le remplacer.','Ora tocca un altro titolare per scambiare o una riserva per sostituirlo.','Tippe jetzt einen anderen Stammspieler oder einen Ersatz.'],
 ['tmHintB','Agora toque no titular que vai sair.','Now tap the starter who comes off.','Ahora toca el titular que sale.','Touche le titulaire qui sort.','Ora tocca il titolare che esce.','Tippe jetzt den Spieler, der rausgeht.'],
 ['tmRO','Só o técnico pode mudar o time: aqui você só vê.','Only the coach can change the team: view only.','Solo el entrenador puede cambiar el equipo: solo ver.','Seul l’entraîneur peut changer l’équipe : consultation.','Solo l’allenatore può cambiare la squadra: solo visione.','Nur der Trainer kann das Team ändern: nur ansehen.'],
 ['tmAuto','Escalar os melhores','Best XI','Mejor once','Meilleur XI','Migliori 11','Beste Elf'],
 ['tmSubsLeft','trocas: {0}','subs left: {0}','cambios: {0}','changements : {0}','cambi: {0}','Wechsel: {0}'],['tmPreFree','antes do jogo: trocas livres','before kick-off: free changes','antes del partido: cambios libres','avant le match : changements libres','prima della partita: cambi liberi','vor dem Spiel: freie Wechsel'],
 ['tmBack','Voltar','Back','Volver','Retour','Indietro','Zurück'],['tmBoardB','Prancheta (posições livres)','Board (free positions)','Pizarra (posiciones libres)','Tableau (positions libres)','Lavagna (posizioni libere)','Taktiktafel (freie Positionen)'],
 ['tmDone','Pronto','Done','Listo','Terminé','Fatto','Fertig'],
 ['tmR_cap','Capitão','Captain','Capitán','Capitaine','Capitano','Kapitän'],['tmR_pk','Pênaltis','Penalties','Penaltis','Penaltys','Rigori','Elfmeter'],['tmR_fk','Faltas','Free kicks','Faltas','Coups francs','Punizioni','Freistöße'],['tmR_ck','Escanteios','Corners','Córners','Corners','Calci d’angolo','Ecken'],
 ['tmInsPick','Toque num titular no campo para dar instruções.','Tap a starter on the pitch to give instructions.','Toca un titular en el campo para darle instrucciones.','Touche un titulaire pour lui donner des consignes.','Tocca un titolare per dargli istruzioni.','Tippe einen Stammspieler für Anweisungen.'],
 ['tmInsGk','O goleiro não recebe instruções.','The goalkeeper has no instructions.','El portero no recibe instrucciones.','Le gardien n’a pas de consignes.','Il portiere non ha istruzioni.','Der Torwart hat keine Anweisungen.'],
 ['tmI_def','Apoio ao ataque','Attacking support','Apoyo al ataque','Soutien offensif','Supporto offensivo','Offensivunterstützung'],['tmI_mid','Chegada na área','Box runs','Llegada al área','Projection','Inserimenti','Strafraumläufe'],
 ['tmI_att','Sem a bola','Off the ball','Sin balón','Sans ballon','Senza palla','Ohne Ball'],['tmI_wid','Movimentação','Movement','Movimiento','Mouvement','Movimento','Bewegung'],
 ['tmI_back','Fica atrás','Stay back','Se queda atrás','Reste derrière','Resta dietro','Bleibt hinten'],['tmI_norm','Normal','Normal','Normal','Normal','Normale','Normal'],['tmI_up','Sobe sempre','Always overlap','Sube siempre','Monte toujours','Sale sempre','Immer mit vor'],
 ['tmI_hold','Segura a posição','Hold position','Mantiene la posición','Garde sa position','Tiene la posizione','Hält Position'],['tmI_box','Infiltra','Get into box','Llega al área','Va dans la surface','Si inserisce','In den Strafraum'],
 ['tmI_help','Volta para ajudar','Track back','Vuelve a ayudar','Revient aider','Torna ad aiutare','Arbeitet mit zurück'],['tmI_stay','Fica na frente','Stay forward','Se queda arriba','Reste devant','Resta avanti','Bleibt vorne'],
 ['tmI_in','Fecha por dentro','Cut inside','Cierra por dentro','Rentre à l’intérieur','Accentra','Zieht nach innen'],['tmI_out','Abre pelas pontas','Stay wide','Abre por fuera','Reste large','Resta largo','Bleibt breit']].forEach(a=>K(...a));
