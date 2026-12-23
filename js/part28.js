/* ================= PARTE 28 =================
   1) Apresentação dos times antes do jogo: dois campos com as cartinhas na formação, entrando animadas.
   2) Botão de pular o replay do gol legível e controles do replay numa gaveta que desce (tela cheia).
   3) Nota ao vivo (carreira de jogador): círculo que enche/esvazia de forma fluida, cor pela nota,
      um motivo por vez ao lado e tendência: depois de um lance bom sem lances ruins a nota segue subindo.
   4) Estilos de jogo de verdade: times fortes trocam passes e controlam o jogo, fracos sofrem para sair jogando. */

K('tsPos','Posse de bola','Possession','Posesión','Possession','Possesso palla','Ballbesitz');
K('tsPrs','Pressão alta','High press','Presión alta','Pressing haut','Pressing alto','Hohes Pressing');
K('tsCtr','Contra-ataque','Counter-attack','Contragolpe','Contre-attaque','Contropiede','Konter');
K('tsDir','Bola longa','Long ball','Balón largo','Jeu long','Palla lunga','Lange Bälle');
K('tsBus','Retranca','Park the bus','Autobús','Bloc bas','Catenaccio','Abwehrriegel');
K('tsBal','Equilibrado','Balanced','Equilibrado','Équilibré','Equilibrato','Ausgewogen');
K('l2Bench','Banco','Bench','Banquillo','Banc','Panchina','Bank');
K('rvHide','Tela cheia','Full screen','Pantalla completa','Plein écran','Schermo intero','Vollbild');
K('rvShow','Controles','Controls','Controles','Commandes','Comandi','Steuerung');

/* ---------- 4) perfil de jogo de cada time ---------- */
const TS_ID={pos:['MCI','BAR','ARS','PSG','BAY','NAP','B04','ESP','BRI','CHE','AJA','POR','HOL','ALE','RSO','FCP','SCP','PSV','BRA'],
 prs:['LIV','BVB','TOT','RBL','ATA','SLB','FEY','LEV','ING','JAP','CRO','BOU'],
 ctr:['RMA','ATM','INT','MIL','JUV','MUN','NEW','AVL','FRA','ARG','URU','MAR','ITA','ROM','CLT','LAZ','BEL','MEX','EUA','CRY','WOL']};
const TS_OF={};for(const k in TS_ID)for(const s of TS_ID[k])TS_OF[s]=k;
const TS_FX={ // ritmo de passe, distância do passe, linha, pressão, compactação, largura, chutão sob pressão, recicla a posse
 pos:{pr:.08,pd:140,sh:.04,ps:1,cm:1,wd:1.08,hf:0,rc:.55},
 prs:{pr:.03,pd:165,sh:.07,ps:2,cm:.95,wd:1,hf:.08,rc:.3},
 ctr:{pr:-.03,pd:230,sh:-.04,ps:0,cm:.9,wd:.95,hf:.32,rc:.06},
 dir:{pr:-.05,pd:270,sh:-.02,ps:0,cm:.95,wd:1,hf:.55,rc:0},
 bus:{pr:-.04,pd:250,sh:-.09,ps:-1,cm:.78,wd:.85,hf:.65,rc:0},
 bal:{pr:0,pd:175,sh:0,ps:0,cm:1,wd:1,hf:.15,rc:.2}};
const tsAvg=ps=>ps.reduce((a,p)=>a+(p.o||60),0)/Math.max(1,ps.length);
function tsStyle(code,q,rel){let st=TS_OF[code];
 if(!st)st=q>=80.5?'pos':q<70?'dir':'bal';
 if(rel<-7&&st!=='pos')st=rel<-10?'bus':'ctr';
 if(rel<-12&&st==='pos'&&q<76)st='ctr';
 return st}
function tsApply(m){if(!m||m.demo)return;
 for(let t=0;t<2;t++){const T=m.teams[t],ps=m.tp[t];if(!T||!ps||T.prof)continue;
  const q=tsAvg(ps),qo=tsAvg(m.tp[t^1]||ps),rel=q-qo,Q=clamp((q-72)/12,-1,1),code=TEAMS[T.i]&&TEAMS[T.i].s;
  const own=!!T.tac,st=own?'bal':tsStyle(code,q,rel),F=TS_FX[st];
  const ai=T.ai={...T.ai};
  ai.passErr*=1-.3*Q;ai.react=clamp(ai.react*(1-.12*Q),.08,.9);ai.crea=Math.max(.1,ai.crea*(1+.25*Q+(st==='ctr'?.15:0)));
  ai.tkP*=1+.12*Q+(st==='prs'?.15:0);
  ai.passRate=clamp(ai.passRate+F.pr+.04*Q,.08,.62);
  if(!own){T.pdist=F.pd;T.shift=(T.shift||0)+F.sh+.02*Q;T.pressAdd=(T.pressAdd||0)+F.ps;T.cmp=(T.cmp||1)*F.cm;T.wid=(T.wid||1)*F.wd}
  const Rl=clamp(rel/12,-1,1);ai.passRate=clamp(ai.passRate+.03*Rl,.08,.62);
  T.prof={st,Q,q:Math.round(q),hoof:clamp(F.hf+.25*Math.max(0,-Q)+.2*Math.max(0,-Rl),0,.85),recyc:clamp(F.rc+.15*Math.max(0,Q)+.2*Math.max(0,Rl),0,.8),pp:1+.9*Math.max(0,.3-Q)+.3*Math.max(0,-Rl)}}}
{const _nm=newMatch;newMatch=function(t0,t1,opt={}){const m=_nm(t0,t1,opt);try{tsApply(m)}catch(e){}return m}}
const tsUser=p=>p===M.ctrl||(M.pro&&p===M.pro);
function tsHoof(p){const T=M.teams[p.team],d=T.dir;let best=null,bx=-1e9;
 for(const q of M.tp[p.team]){if(q===p||q.role===0)continue;const fw=(q.x-p.x)*d;if(fw>bx){bx=fw;best=q}}
 if(best&&bx>140)passTo(p,best,true,T.ai.passErr*2.2+.07);else clearBall(p)}
{const _ct=carrierThink;carrierThink=function(p,dt){
 const T=M.teams[p.team],P=T&&T.prof;
 if(P&&M.state==='play'&&!p.rt&&p.role!==0&&!tsUser(p)&&p.dec-dt<=0&&!(M.pro&&p.team===M.pro.team&&(M.call>0||M.askShot>0))){
  const d=T.dir,depth=d>0?p.x/W:1-p.x/W,pr=nearestOppDist(p),re=()=>{p.dec=T.ai.react*(.6+rnd()*.7);p.hold+=1};
  // time fraco pressionado no próprio campo: não consegue sair jogando, dá o chutão
  if(depth<.5&&pr<(depth<.3?50:38)&&rnd()<P.hoof){re();tsHoof(p);return}
  // time forte pressionado: segura a bola e toca para o lado/para trás
  if(depth<.74&&pr<42&&rnd()<P.recyc&&aiPass(p,'safe')){re();return}}
 return _ct(p,dt)}}
// erro de passe sob pressão pesa mais para quem tem menos qualidade
{const _pt=passTo;passTo=function(p,q,lob,err){const T=M&&M.teams[p.team],P=T&&T.prof;
 if(P&&P.pp>1&&!tsUser(p)&&nearestOppDist(p)<36)err*=P.pp;return _pt(p,q,lob,err)}}
// goleiro: quem joga com posse sai curto, quem joga direto manda longe
{const _gd=gkDistribute;gkDistribute=function(p){const T=M.teams[p.team],P=T&&T.prof;
 if(P&&!tsUser(p)){if(P.st==='pos'||P.st==='prs'){if(aiPass(p,'safe'))return}
  else if(rnd()<P.hoof*.9){const d=T.dir;kickAt(p,W/2+d*(60+rnd()*160),H*(.2+rnd()*.6),470,170+rnd()*30,.1+.06*(P.pp-1),'clear');return}}
 return _gd(p)}}

/* ---------- 1) apresentação com as cartinhas na formação ---------- */
function l2Card(p,T,i,best){const TT=TEAMS[T.i];let P;try{P=tmPM(p,TT)}catch(e){P=null}
 const gk=p.role===0,kit=gk?{c1:T.kit.gk||'#22c55e',c2:'#111111',logo:T.kit.logo}:T.kit;
 const card=cardV2({ov:Math.floor(p.o||60),pos:posS(p.npos||p.pos),look:lookP(p),kit,name:'',stats:[],flag:P?natFlagMini(P.nat):'',club:TT&&TT.g?TT.logo:null,cls:'mini'});
 const left=(5+clamp(p.ky,0,1)*90).toFixed(1),top=(gk?88.5:clamp(84-((p.bx??.03)-.03)*113,9,84)).toFixed(1);
 return`<div class="l2c ${p===best?'l2s':''}" style="left:${left}%;top:${top}%;--i:${i}">${card}${p.cap?'<i class="l2cap">C</i>':''}<span class="l2n"><em>${p.num??''}</em>${esc(surname(p.nm||''))}</span></div>`}
function l2Team(t_){const T=M.teams[t_],pr=M.intro&&M.intro.pre||{},ps=M.tp[t_].slice().sort((a,b)=>a.role-b.role||a.ky-b.ky);
 const avg=Math.round(tsAvg(ps)),best=ps.reduce((a,p)=>(p.o||0)>(a.o||0)?p:a,ps[0]),P=T.prof;
 const st=P?t('ts'+P.st[0].toUpperCase()+P.st.slice(1)):'',pos=pr.pos&&pr.pos[t_]?pr.pos[t_]:'';
 const bn=((M.bench2&&M.bench2[t_])||[]).slice(0,12).map(c=>`<span><b>${esc(surname(c.nm||''))}</b><i>${posS(c.pos)}</i></span>`).join('');
 return`<div class="l2t ${t_?'r':''}" style="--c:${T.kit.c1};--c2:${T.kit.c2}">
  <div class="l2h"><span class="crx">${chip(TEAMS[T.i])}</span><div class="l2hn"><b>${tn(T.i)}</b><small>${[pos,T.fk,st].filter(Boolean).map(esc).join(' · ')}</small></div><span class="l2ov t-${cardTier(avg)}"><b>${avg}</b><i>OVR</i></span></div>
  <div class="l2p">${ps.map((p,i)=>l2Card(p,T,i,best)).join('')}</div>${bn?`<div class="l2b"><small>${t('l2Bench')}</small>${bn}</div>`:''}</div>`}
introLineup=function(t_){if(t_===0)queueMicrotask(()=>{const el=$('pre');if(el&&el.classList.contains('lu')&&el.querySelector('.l2t'))el.classList.add('lu2')});return l2Team(t_)};

/* ---------- 2) replay: gaveta dos controles ---------- */
let RVH=false;
function rvDrawerUI(){const r=$('rv');if(!r)return;r.classList.toggle('rvh',RVH);const b=r.querySelector('.rvdr');if(b)b.innerHTML=`<i>${RVH?'▴':'▾'}</i><span>${t(RVH?'rvShow':'rvHide')}</span>`}
(function(){const r=$('rv');if(!r||r.querySelector('.rvdr'))return;const b=document.createElement('button');b.type='button';b.className='rvdr';b.dataset.act='rvDrawer';r.prepend(b);rvDrawerUI();
 let y0=null;r.addEventListener('pointerdown',e=>{if(e.target.closest('input,button:not(.rvdr)'))return;y0=e.clientY});
 r.addEventListener('pointerup',e=>{if(y0==null)return;const dy=e.clientY-y0;y0=null;if(dy>36&&!RVH){RVH=true;rvDrawerUI()}else if(dy<-36&&RVH){RVH=false;rvDrawerUI()}})})();
ACT.rvDrawer=()=>{RVH=!RVH;rvDrawerUI()};
{const _o=openRV;openRV=function(...a){const r=_o.apply(this,a);rvDrawerUI();return r}}

/* ---------- 3) nota ao vivo em círculo ---------- */
const RT2={v:null,tv:6,bump:0,t:0,init:false,last:null};
(function(){const g=$('rtg');if(!g||$('rtr'))return;const v=$('rtv');const r=document.createElement('div');r.id='rtr';
 r.innerHTML='<svg viewBox="0 0 64 64" aria-hidden="true"><circle class="rtb" cx="32" cy="32" r="27"/><circle class="rtt" cx="32" cy="32" r="27" pathLength="100"/><circle id="rta" cx="32" cy="32" r="27" pathLength="100"/></svg><i id="rtx"></i>';
 g.insertBefore(r,g.firstChild);if(v)r.appendChild(v)})();
const RT_CS=[[0,[224,72,72]],[6.8,[224,72,72]],[7,[242,201,76]],[7.8,[242,201,76]],[8,[62,207,110]],[8.8,[62,207,110]],[9,[47,155,255]],[10,[64,120,255]]];
function rtRGB(v){let a=RT_CS[0],b=RT_CS[RT_CS.length-1];for(let i=1;i<RT_CS.length;i++)if(v<=RT_CS[i][0]){a=RT_CS[i-1];b=RT_CS[i];break}
 const k=b[0]>a[0]?clamp((v-a[0])/(b[0]-a[0]),0,1):1;return a[1].map((x,j)=>Math.round(x+(b[1][j]-x)*k))}
rtHudVal=function(v,d){RT2.tv=v;if(!RT2.init||RT2.v==null){RT2.v=v;RT2.init=true}if(d)RT2.bump=Math.min(1,RT2.bump+.6+Math.min(.6,Math.abs(d)))};
rtHudReset=function(){RT2.v=null;RT2.init=false;RT2.bump=0;RT2.last=null;const f=$('rtf');if(f)f.innerHTML='';const x=$('rtx');if(x)x.className=''};
rtHud=function(k,d){const f=$('rtf');rtHudVal(M.rt.v,d);if(!f)return;const now=performance.now(),L=RT2.last;
 let D=d,c=1;if(L&&L.k===k&&now-L.t<1600&&Math.sign(L.d)===Math.sign(d)){D=L.d+d;c=L.c+1}
 RT2.last={k,d:D,c,t:now};f.innerHTML='';const el=document.createElement('i');el.className=D>=0?'up':'dn';
 el.innerHTML=`<b>${D>=0?'+':'−'}${rtNum(D)}</b><span>${esc(t(RT_EV[k][1]))}${c>1?' ×'+c:''}</span>`;
 el.addEventListener('animationend',()=>el.remove());f.appendChild(el)};
rtHudTick=function(){const R=M&&M.rt;if(!R)return;const now=performance.now(),dt=Math.min(.1,RT2.t?(now-RT2.t)/1000:.016);RT2.t=now;
 RT2.tv=R.v;if(RT2.v==null)RT2.v=R.v;RT2.v+=(RT2.tv-RT2.v)*(1-Math.exp(-dt*3.2));if(Math.abs(RT2.tv-RT2.v)<.0015)RT2.v=RT2.tv;
 RT2.bump*=Math.exp(-dt*5);const v=RT2.v,[r,g,b]=rtRGB(v),col=`rgb(${r},${g},${b})`;
 const a=$('rta'),n=$('rtv'),w=$('rtr'),x=$('rtx');
 if(a){a.style.strokeDasharray=`${(clamp(v/10,0,1)*100).toFixed(2)} 100`;a.style.stroke=col}
 if(n){const s=v.toFixed(1);if(n.textContent!==s)n.textContent=s;n.style.color=col}
 if(w){w.style.setProperty('--rc',col);w.style.transform=`scale(${(1+.16*RT2.bump*Math.sin(Math.min(1,RT2.bump)*Math.PI/2)).toFixed(3)})`}
 if(x){const tr=R.tr||0,cls=tr>.04?'u':tr<-.04?'d':'';if(x.className!==cls)x.className=cls}};
// tendência: lance bom sem lance ruim depois faz a nota continuar subindo com o tempo (e o contrário)
{const _a=rtAdd;rtAdd=function(k,mul){const R=M&&M.rt,v0=R?R.v:0;_a(k,mul);if(!R||k==='win'||k==='loss'||k==='cs')return;const d=R.v-v0;if(Math.abs(d)<.005)return;
 const tr=R.tr||0;R.tr=d>0?clamp((tr<0?tr*.35:tr)+d*.5,-.8,.8):clamp((tr>0?tr*.25:tr)+d*.6,-.8,.8)}}
{const _t=rtTick;rtTick=function(dt){_t(dt);const R=M&&M.rt;if(!R)return;const m=curMin(),lm=R._lm;R._lm=m;if(lm==null||M.state!=='play')return;
 const dm=m-lm;if(dm<=0||dm>2)return;const tr=R.tr||0;if(Math.abs(tr)<.002)return;R.v=clamp(R.v+tr*.065*dm,3,10);R.tr=tr*Math.exp(-dm/9)}}
