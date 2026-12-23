/* ================= PARTE 24: atributos completos mandam no jogo e na força coletiva =================
   Simulações: cada jogador vale pelos atributos da função que ocupa (goleiro, defesa, meio, ataque) e o time é a soma dos setores:
   ataque contra defesa decide os gols, fora de posição custa caro. Na partida: domínio e jogo aéreo pelos atributos, goleiro pelo
   reflexo/mergulho, e o seu jogador entra em campo com os pontos de evolução, altura e peso. */
const ATT_C=new Map();
function plAttrs(w,id){if(id==='me')return pAttrs(w,'me');const d=w.pl[id];if(!d)return null;const k=id+'|'+Math.round(d.o)+'|'+d.a;let A=ATT_C.get(k);
 if(!A){A=pAttrs(w,id);ATT_C.set(k,A);if(ATT_C.size>30000)ATT_C.clear()}return A}
// nota do jogador para a função da vaga
function roleRaw(A,slot){const f=A.face,a=A.a;
 if(A.gk)return slot==='GK'?.3*a.gdv+.25*a.grf+.2*a.ghn+.15*a.gpo+.1*a.gkc:38;
 switch(slot){case'GK':return 32;
  case'CB':return .42*f.def+.28*f.phy+.15*f.pac+.15*f.pas;
  case'LB':case'RB':return .34*f.def+.26*f.pac+.2*f.pas+.1*f.dri+.1*f.phy;
  case'DM':return .36*f.def+.3*f.pas+.2*f.phy+.14*f.dri;
  case'CM':return .36*f.pas+.2*f.dri+.2*f.def+.14*f.phy+.1*f.sho;
  case'AM':return .34*f.pas+.3*f.dri+.26*f.sho+.1*f.pac;
  case'LW':case'RW':return .3*f.pac+.3*f.dri+.2*f.sho+.2*f.pas;
  case'ST':return .46*f.sho+.2*f.pac+.14*f.dri+.2*f.phy;
  default:return(f.pac+f.sho+f.pas+f.dri+f.def+f.phy)/6}}
// diferença média entre a nota da função e o overall, para manter tudo na escala do overall
let ROLE_BIAS=null;
function roleBias(){if(ROLE_BIAS)return ROLE_BIAS;const S={},N={};let n=0;
 for(const p of PDB){if(!p||!p.pos||n>2500)continue;n++;const A=attrsCore(p.n,p.pos,p.ovr||70,p.age||25,null);const r=roleRaw(A,p.pos);S[p.pos]=(S[p.pos]||0)+(r-(p.ovr||70));N[p.pos]=(N[p.pos]||0)+1}
 ROLE_BIAS={};for(const k in S)ROLE_BIAS[k]=S[k]/N[k];return ROLE_BIAS}
function roleRate(w,id,slot){const d=w.pl[id];if(!d)return 60;const A=plAttrs(w,id);if(!A)return d.o;const B=roleBias(),b=pbase(w,id);
 let r=roleRaw(A,slot)-(B[slot]!=null?B[slot]:(B[b.pos]||0));
 if(b.pos!==slot)r-=Math.min(14,fitPen(b.pos,slot))*.55;
 return r+(d.f-6.6)*.8}
function xiUnits(w,xi){const F=xi&&xi._f&&FORMS[xi._f]?FORMS[xi._f].map(slotPos):null,U={g:[],d:[],m:[],a:[]};let n=0;
 xi.forEach((id,i)=>{if(id==null||!w.pl[id])return;n++;const slot=F?F[i]:pbase(w,id).pos,L=POS_LINE[slot],r=roleRate(w,id,slot);U[L===0?'g':L===1?'d':L===2?'m':'a'].push(r)});
 const av=(a,def)=>a.length?a.reduce((x,y)=>x+y,0)/a.length:def;
 return{gk:av(U.g,45),def:av(U.d,55)-(U.d.length<3?5:0),mid:av(U.m,55)-(U.m.length<2?5:0),att:av(U.a,55)-(U.a.length<1?7:0),n}}
// força geral do time (escala do overall): todos os setores contam
xiStr=function(w,xi){const u=xiUnits(w,xi);return .12*u.gk+.28*u.def+.32*u.mid+.28*u.att-Math.max(0,11-u.n)*3};
const xiAtt=u=>.5*u.att+.35*u.mid+.15*u.def,xiDef=u=>.45*u.def+.2*u.mid+.35*u.gk;
// gols: o ataque de um contra a defesa do outro
function simGoalsAD(dA,dB,home){const k=.052,h=home?.17:0,nA=gauss()*1.3,nB=gauss()*1.3;
 return[pois(1.36*Math.exp(k*clamp(dA+nA,-22,22)+h)),pois(1.18*Math.exp(k*clamp(dB+nB,-22,22)))]}
simDetailed_=function(w,a,b,opt={}){
 const xa=opt.xiA||pickXI(w,a,opt.formA||clubForm(a),opt.optA||{}),xb=opt.xiB||pickXI(w,b,opt.formB||clubForm(b),opt.optB||{});
 const ua=xiUnits(w,xa),ub=xiUnits(w,xb),mA=opt.modA||0,mB=opt.modB||0;
 const[ga,gb]=simGoalsAD((xiAtt(ua)+mA)-(xiDef(ub)+mB),(xiAtt(ub)+mB)-(xiDef(ua)+mA),!opt.neutral);
 const ev=[];for(const[t,n,xi]of[[0,ga,xa],[1,gb,xb]])for(let k=0;k<n;k++){const sc=wpick(w,xi,WG);ev.push({t,p:sc,as:rnd()<.78?wpick(w,xi,WA,sc):null,m:1+((rnd()*90)|0)})}
 ev.sort((x,y)=>x.m-y.m);
 const r={a,b,ga,gb,pa:null,pb:null,ev};
 if(opt.knock&&ga===gb){let pa=0,pb=0,i=0;const pk=xi=>{const g=xi.find(id=>id!=null&&pbase(w,id).pos==='GK');const ts=xi.filter(id=>id!=null).map(id=>{const A=plAttrs(w,id);return A&&!A.gk?A.a.pen:50});return{gk:g!=null&&plAttrs(w,g)?plAttrs(w,g).a.gdv:60,tk:ts.length?ts.reduce((x,y)=>x+y,0)/ts.length:60}};
  const A=pk(xa),B=pk(xb),pA=clamp(.76+(A.tk-B.gk)*.004,.6,.9),pB=clamp(.76+(B.tk-A.gk)*.004,.6,.9);
  while(true){if(rnd()<pA)pa++;if(rnd()<pB)pb++;i++;if(i>=5&&pa!==pb)break}r.pa=pa;r.pb=pb}
 applyResult(w,r,[xa,xb],null,opt.sk);return r};
// quem marca e quem dá o passe: finalização e passe de cada um
wpick=function(w,xi,tab,excl){let tot=0;const sh=tab===WG;
 const ws=xi.map(id=>{if(id==null||id===excl)return 0;const d=w.pl[id],A=plAttrs(w,id);let q=d.o;
  if(A&&!A.gk)q=sh?.65*A.face.sho+.15*A.face.pac+.2*d.o:.55*A.face.pas+.2*A.face.dri+.25*d.o;
  const v=(tab[pbase(w,id).pos]||0)*Math.pow(Math.max(30,q)/80,3.4)*Math.pow(d.f/6.6,1.5);tot+=v;return v});
 let r=rnd()*tot;for(let i=0;i<xi.length;i++){r-=ws[i];if(r<=0&&ws[i]>0)return xi[i]}return xi.find(x=>x!=null)};

/* ---------- na partida ---------- */
function attrsToP(p,A){const a=A.a;
 if(A.gk){p.gkv=Math.round(.4*a.gdv+.35*a.grf+.25*a.gpo);p.gkh=a.ghn;p.pas=atErr(a.gkc);p.pac=a.spr;p.acl=a.acc}
 else{p.pac=a.spr;p.acl=a.acc;p.sta=a.stm;
  p.pas=atErr(.6*a.spa+.25*a.lpa+.15*a.vis);p.acc=atErr(.7*a.fin+.3*a.lsh);p.shp=a.shp;p.tq=clamp((a.dri-58)/32,0,1);
  p.tkv=Math.round(.55*a.tck+.15*a.mrk+.2*a.str+.1*a.itc);p.drv=Math.round(.5*a.dri+.25*a.ctl+.15*a.bal+.1*a.str);
  p.agf=clamp(.55+a.agr/140,.6,1.35);p.pen=a.pen;p.fkc=a.fkc;p.crs=a.crs;p.vis=a.vis||60}
 // domínio de bola e jogo aéreo
 p.ctlv=A.gk?a.ghn:Math.round(.55*a.ctl+.25*a.agi+.2*a.bal);p.aer=A.gk?a.gdv:Math.round(.5*a.jmp+.35*a.str+.15*a.agi);
 p.spd=(.78+p.pac*.0028)*(.99+rnd()*.02);p.accK=3.4+p.acl*.052}
{const _aa=applyAttrs;applyAttrs=function(p){_aa(p);if(!p||p.role===9)return;try{
 // o seu jogador: atributos com evolução, altura e peso
 if(p.pid==='me'&&typeof pc!=='undefined'&&pc&&pc.lg&&pc.lg.w&&pc.lg.w.pl.me){attrsToP(p,pAttrs(pc.lg.w,'me'));return}
 const A=attrsCore(p.nm||('#'+p.num),p.pos||'CM',p.o||70,p.age||26,null);p.ctlv=A.gk?A.a.ghn:Math.round(.55*A.a.ctl+.25*A.a.agi+.2*A.a.bal);p.aer=A.gk?A.a.gdv:Math.round(.5*A.a.jmp+.35*A.a.str+.15*A.a.agi);if(A.gk)p.gkh=A.a.ghn}catch(e){}}}
// bola solta: chega primeiro quem está perto, mas domínio (no chão) e impulsão/força (no alto) desempatam; bola forte só domina quem tem técnica
capture=function(){const b=M.ball;if(b.z>16)return;const air=b.z>5;
 let best=null,bs=1e9;
 for(const p of M.players){if(p.kickCd>0||p.stun>0)continue;if(p.role===0&&inOwnBox(p.x,p.y,p.team))continue;const d=hyp(p.x-b.x,p.y-b.y);
  const reach=13+(air?((p.aer||70)-70)*.05:0);if(d>=reach)continue;const sc=d-(air?((p.aer||70)-70)*.09:((p.ctlv||70)-70)*.04);if(sc<bs){bs=sc;best=p}}
 if(!best)return;
 if(hyp(b.vx,b.vy)<380||rnd()<clamp(.18+((best.ctlv||70)-50)/200,.14,.5))take(best);
 else{b.vx*=.3;b.vy=b.vy*.3+(rnd()<.5?-1:1)*(70+rnd()*90);best.kickCd=.25;b.last=best.team;b.intended=null;b.kind=''}};
// goleiro perto da bola: mergulho/reflexo defendem, mãos seguram (senão espalma)
gkSave=function(){const b=M.ball;
 for(let t=0;t<2;t++){const g=gkOf(t);if(g.stun>0||g.kickCd>0||b.gkTry===g)continue;if(!inOwnBox(g.x,g.y,t))continue;
  const reach=12+(g.dive?10*M.teams[t].ai.gk:3)+((g.gkv||75)-75)*.06;if(hyp(g.x-b.x,g.y-b.y)>reach||b.z>GH+6)continue;
  const sp=hyp(b.vx,b.vy),sk=M.teams[t].ai.gk;
  if(b.kind==='shot'&&b.last!==t&&b.kicker){b.kicker.st.sot++;g.st.sv++;if(M.rt&&b.kicker===M.pro)rtAdd('sot')}
  const ch_=b.last===t||sp<240?1:clamp(sk*1.25+((g.gkv||75)-75)*.012-(sp-240)/480,.1,.95);
  if(rnd()<ch_){const hold=b.last===t||sp<300||rnd()<clamp(.35+((g.gkh||70)-60)/80,.25,.9);
   if(hold){take(g);g.hold=1.3;g.vx=g.vy=0;return}}
  b.vx=-b.vx*.35;b.vy=b.vy*.4+(rnd()<.5?-1:1)*(110+rnd()*110);b.vz=45;b.z=Math.max(b.z,1);b.gkTry=g;b.last=t;b.kind='';g.kickCd=.4;sfx.touch();if(!M.demo)showMsg(t_('mSave'),true,.9);
  return}};
// escalação: jogar fora do setor (atacante na lateral, zagueiro no ataque) pesa muito mais na escolha do técnico
fitPen=function(pos,slot){if(pos===slot)return 0;if(pos==='GK'||slot==='GK')return 99;const same=POS_LINE[pos]===POS_LINE[slot],cp=COMPAT[pos]&&COMPAT[pos].includes(slot);
 if(cp)return same?3:8;return same?5:26};
// depois de escolher, o técnico arruma: cada um na posição em que rende mais e o reserva certo entra no lugar de quem está improvisado
{const _px=pickXI;pickXI=function(w,club,formKey,opt={}){const xi=_px(w,club,formKey,opt);if(opt.manual||opt.force!=null||!w||!FORMS[formKey])return xi;try{
 const S=FORMS[formKey].map(slotPos),val=(id,s)=>{const d=w.pl[id];return d.o+(d.f-6.6)*1.5-fitPen(pbase(w,id).pos,s)};
 const cmp=opt.comp||w._comp||lgOf(club),inXI=new Set(xi.filter(x=>x!=null));
 const bench=(opt.ids||clubIds(w,club)).filter(id=>!inXI.has(id)&&w.pl[id]&&!(cmp&&typeof isBan==='function'&&isBan(w,cmp,id))&&!(w._day&&id!=='me'&&typeof curFat==='function'&&curFat(w,id)>=.62));
 for(let pass=0;pass<3;pass++){let ch=false;
  for(let i=0;i<11;i++)for(let j=i+1;j<11;j++){const a=xi[i],b=xi[j];if(a==null||b==null)continue;if(val(a,S[j])+val(b,S[i])>val(a,S[i])+val(b,S[j])+.5){xi[i]=b;xi[j]=a;ch=true}}
  for(let i=0;i<11;i++){if(xi[i]==null||xi[i]==='me')continue;let bi=-1,bv=val(xi[i],S[i])+.5;bench.forEach((id,k)=>{const v=val(id,S[i]);if(v>bv){bv=v;bi=k}});
   if(bi>=0){const out=xi[i];xi[i]=bench[bi];bench[bi]=out;ch=true}}
  if(!ch)break}}catch(e){console.error(e)}return xi}}
{const _pk=pickXI;pickXI=function(w,club,formKey,opt){const r=_pk(w,club,formKey,opt);try{r._f=FORMS[formKey]?formKey:'4-4-2'}catch(e){}return r}}
// elencos incompletos (clubes que subiram com muitos nomes gerados): os 14 principais ficam perto da força do clube
(function(){for(const T of TEAMS){if(!T.g||T.g==='sel'||!T.r)continue;const ids=(SQUADS[T.s]||[]).filter(id=>PDB[id]);if(ids.length<11)continue;
 const top=ids.map(id=>PDB[id]).sort((a,b)=>b.ovr-a.ovr).slice(0,14),avg=top.reduce((s,p)=>s+p.ovr,0)/top.length,gap=(T.r-4)-avg;
 if(gap>1){const add=Math.round(gap);for(const id of ids){const p=PDB[id];p.ovr=Math.min(T.r+4,p.ovr+add)}}}})();
