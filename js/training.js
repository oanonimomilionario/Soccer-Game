// SoccerGame — treino da carreira de jogador: 1 vez antes de cada jogo (3 dias antes), 3 desafios da posição,
// 3 chances em cada, com tutorial antes. O resultado mexe na confiança do técnico.
const TR_SET={GK:['save','reflex','gkick'],CB:['tackle','header','longpass'],LB:['tackle','cross','dribble'],RB:['tackle','cross','dribble'],
 DM:['intercept','tackle','shortpass'],CM:['shortpass','longpass','intercept'],AM:['through','dribble','longshot'],
 LW:['dribble','cross','finish'],RW:['dribble','cross','finish'],ST:['finish','dribble','header']};
const TR_KIND={finish:'aim',longshot:'aim',shortpass:'aim',through:'aim',longpass:'aim',gkick:'aim',cross:'aim',
 tackle:'timing',header:'timing',intercept:'timing',reflex:'timing',dribble:'lanes',save:'save'};
const TR_GAIN=[-3,-2,-1,0,2,3,5,7,9,12];// confiança por acertos (0 a 9)
const TRW=1000,TRH=560;
let TR=null;
function trKey(L){return L.season+'-'+L.round}
function isoAdd(iso,d){const x=new Date(iso+'T12:00:00Z');x.setUTCDate(x.getUTCDate()+d);return x.toISOString().slice(0,10)}
function trAvail(C){if(C.k!=='pc'||!pc||C.L.done||!fixtureOf(C.L,C.club))return null;const k=trKey(C.L);return{k,done:pc.tr&&pc.tr.k===k?pc.tr:null,d:isoAdd(C.L.dates[C.L.round],-3)}}
/* ---------- botão no painel do próximo jogo ---------- */
{const _nm=nextMatchPanel;nextMatchPanel=function(C){let h=_nm(C);const a=trAvail(C);if(!a)return h;
 const row=a.done?`<div class="trdone">${ico('train')}<span>${t('trDone',a.done.s)}</span><b class="${a.done.g>=0?'up':'dn'}">${a.done.g>=0?'+':''}${a.done.g}</b></div>`:
  btn(t('trBtn'),'trOpen',{cls:'trb',ico:'train',sub:t('trSub',fmtD(a.d,{weekday:'short',day:'numeric',month:'short'})),chev:true});
 return h.replace('<div class="tag">',row+'<div class="tag">')}}
TI.train='<path d="M10 40h6V28h-6zm38 0h6V28h-6zM18 46h6V22h-6zm22 0h6V22h-6zM26 36h12v-8H26z"/>';
/* ---------- confiança: quem chega como o mais fraco do elenco começa do zero; sem treino quase não sobe ---------- */
{const _ci=ccInit;ccInit=function(w,club){const d=w.pl.me;if(d){const o=clubIds(w,club).filter(id=>id!=='me');if(o.length&&o.every(id=>w.pl[id].o>d.o))return 0}return _ci(w,club)}}
{const _ca=ccAfter;ccAfter=function(w,cs,rt){if(rt==null){const old=pc.cc;pc.cc=clamp(pc.cc+.5,0,100);return{old,dv:pc.cc-old,st:ccStat()}}return _ca(w,cs,rt)}}
/* ---------- telas ---------- */
ACT.trOpen=()=>{const C=hctx(),a=trAvail(C);if(!a||a.done)return;const pos=pbase(C.w,'me').pos,set=TR_SET[pos]||TR_SET.CM;
 TR={k:a.k,pos,set,ci:0,res:set.map(()=>[]),look:plook(C.w,'me'),kit:TEAMS[C.club]};
 const items=set.map((id,i)=>`<div class="trit"><b>${i+1}</b><div><span>${t('trc_'+id)}</span><small>${t('trt_'+id)}</small></div></div>`).join('');
 scr(layout({title:t('trTitle'),back:'hback',body:pnl(t('trPlan',posS(pos)),`<div class="trl">${items}</div><p class="note">${t('trRule')}</p>`,{cls:'grow'}),foot:btn(t('trGo'),'trNext',{cls:'p big',chev:true,af:true})}),{cls:'sub'})};
ACT.trNext=()=>{if(!TR)return;if(TR.ci>=TR.set.length){trFinish();return}trOverlay(TR.set[TR.ci])};
function trFinish(){const s=TR.res.reduce((a,r)=>a+r.filter(Boolean).length,0),g=TR_GAIN[s],L=pc.lg,w=L.w,o0=ccStat();
 pc.cc=clamp(pc.cc+g,0,100);w.pl.me.o=Math.min(99,w.pl.me.o+s*.015);pc.tr={k:TR.k,s,g};const o1=ccStat();
 if(o1!==o0)addNews(L,o1==='xi'?'nCcXi':o1==='sub'?'nCcUp':'nCcOut',esc(pc.name));persist();
 const rows=TR.set.map((id,i)=>`<div class="trit"><b>${TR.res[i].map(x=>x?'✔':'✖').join(' ')}</b><div><span>${t('trc_'+id)}</span></div></div>`).join('');
 const msg=s>=8?'trC4':s>=6?'trC3':s>=4?'trC2':'trC1';TR=null;
 scr(layout({title:t('trTitle'),back:'hback',body:pnl(t('trRes',s),`<div class="trsum"><b class="${g>=0?'up':'dn'}">${g>=0?'+':''}${g}</b><small>${t('trConf')}</small></div><div class="trl">${rows}</div><p class="verdict">“${t(msg)}”</p>${ccBar()}`,{cls:'grow'}),foot:btn(t('continue'),'hback',{cls:'p big',chev:true,af:true})}),{cls:'sub'})}
/* ---------- minijogo ---------- */
function trOverlay(id){let el=$('trn');if(!el){el=document.createElement('div');el.id='trn';document.body.appendChild(el)}
 el.hidden=false;el.innerHTML=`<canvas id="trc"></canvas><div class="trhud"><b id="trnm"></b><span id="trat"></span></div><div class="trmsg" id="trmsg"></div><div class="trtut" id="trtut"></div>`;
 const cv=$('trc'),c=cv.getContext('2d');const G={id,kind:TR_KIND[id],att:0,res:[],c,cv,demo:true,phase:'demo',t:0,msgT:0};TR.g=G;
 const fit=()=>{const d=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*d;cv.height=innerHeight*d;cv.style.width=innerWidth+'px';cv.style.height=innerHeight+'px';G.s=Math.min(cv.width/TRW,cv.height/TRH);G.ox=(cv.width-TRW*G.s)/2;G.oy=(cv.height-TRH*G.s)/2};fit();G.fit=fit;addEventListener('resize',fit);
 $('trnm').textContent=t('trc_'+id);trAttLbl();
 $('trtut').innerHTML=`<div class="trbox"><b>${t('trc_'+id)}</b><p>${t('trh_'+id)}</p><small>${t('trWatch')}</small><div class="trbtns">${btn(t('trStart'),'trBegin',{cls:'p',dis:true})}</div></div>`;
 const pt=e=>{const r=cv.getBoundingClientRect(),d=cv.width/r.width;return[((e.clientX-r.left)*d-G.ox)/G.s,((e.clientY-r.top)*d-G.oy)/G.s]};
 cv.onpointerdown=e=>{if(G.demo||G.busy)return;cv.setPointerCapture(e.pointerId);G.down=pt(e);G.cur=G.down;trInput(G,'down',G.down)};
 cv.onpointermove=e=>{if(!G.down)return;G.cur=pt(e)};
 cv.onpointerup=e=>{if(!G.down)return;const p=pt(e);trInput(G,'up',p,G.down);G.down=null};
 el.querySelector('.trtut').onclick=e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled)return;sfx.click();if(b.dataset.act==='trBegin'){$('trtut').innerHTML='';G.demo=false;G.att=0;G.res=[];trSetup(G);trAttLbl()}else if(b.dataset.act==='trAfter'){trClose()}};
 trSetup(G);let last=performance.now();
 const loop=now=>{if(TR&&TR.g===G&&!el.hidden){const dt=Math.min(.05,(now-last)/1000);last=now;trStep(G,dt);trDraw(G);requestAnimationFrame(loop)}};requestAnimationFrame(loop)}
function trAttLbl(){const G=TR&&TR.g;if(!G)return;$('trat').innerHTML=G.demo?t('trDemo'):[0,1,2].map(i=>`<i class="${G.res[i]===true?'ok':G.res[i]===false?'no':i===G.att?'cur':''}"></i>`).join('')}
function trClose(){const el=$('trn');if(el){el.hidden=true;el.innerHTML=''}TR.res[TR.ci]=TR.g.res.slice();TR.ci++;TR.g=null;ACT.trNext()}
function trMsg(G,txt,ok){const m=$('trmsg');if(!m)return;m.textContent=txt;m.className='trmsg on '+(ok?'ok':'no');G.msgT=1.1}
// fim de uma tentativa
function trDone(G,ok,txt){if(G.over)return;G.over=true;G.busy=true;const tk=G.tok;trMsg(G,txt||(ok?t('trOk'):t('trMiss')),ok);
 setTimeout(()=>{if(!TR||TR.g!==G||G.tok!==tk)return;G.busy=false;G.over=false;
  if(G.demo){const b=$('trtut').querySelector('[data-act="trBegin"]');if(b){b.disabled=false;b.focus()}G.demoN=(G.demoN||0)+1;if(G.demoN<2)trSetup(G);else G.idle=true;return}
  G.res.push(ok);G.att++;trAttLbl();
  if(G.att>=3){const n=G.res.filter(Boolean).length;$('trtut').innerHTML=`<div class="trbox"><b>${t('trc_'+G.id)}</b><p class="trbig">${n}/3</p><div class="trbtns">${btn(TR.ci+1>=TR.set.length?t('trSee'):t('trNextC'),'trAfter',{cls:'p'})}</div></div>`;return}
  trSetup(G)},1100)}
const trRnd=(a,b)=>a+Math.random()*(b-a);
function trSetup(G){const id=G.id,k=G.demo?0:G.att;G.tok=(G.tok||0)+1;G.busy=false;G.t=0;G.over=false;G.idle=false;G.ball=null;G.hand=null;G.auto=G.demo?{t:0}:null;
 if(G.kind==='aim'){const A={};G.A=A;
  if(id==='finish'||id==='longshot'){A.mode='goal';A.bx=id==='finish'?trRnd(600,680):trRnd(400,460);A.by=trRnd(200,360);A.kp={y:280,v:(90+k*35)*(Math.random()<.5?1:-1),w:id==='finish'?20+k*3:24+k*3};A.min=id==='finish'?.3:.55}
  else if(id==='shortpass'){A.mode='mate';A.bx=200;A.by=280;A.mate={x:560,y:trRnd(140,420),vx:0,vy:(110+k*40)*(Math.random()<.5?1:-1),r:26};A.defs=[0,1].map(i=>({x:trRnd(330,450),y:trRnd(130,430),vy:(60+k*20)*(i?1:-1)}))}
  else if(id==='through'){A.mode='mate';A.bx=260;A.by=280;A.mate={x:420,y:trRnd(150,410),vx:210+k*30,vy:0,r:30};A.defs=[{x:560,y:A.mate.y-60,vy:0},{x:560,y:A.mate.y+70,vy:0}]}
  else{A.mode='zone';const gk=id==='gkick',cr=id==='cross';A.bx=gk?70:cr?800:220;A.by=gk?280:cr?60:280;
   A.zone=cr?{x:trRnd(845,900),y:trRnd(230,330),r:44-k*5}:{x:gk?trRnd(620,820):trRnd(700,880),y:trRnd(110,450),r:62-k*7}}
  G.ball={x:A.bx,y:A.by,z:0,vx:0,vy:0,vz:0,on:false}}
 else if(G.kind==='timing'){G.T={pos:0,dir:1,spd:.85+k*.33,w:.24-k*.05,c:trRnd(.32,.68),tap:null}}
 else if(G.kind==='lanes'){const L={lane:1,ly:280,x:0,spd:300+k*55,obs:[],end:0};let x=700;
  for(let i=0;i<6;i++){const free=(Math.random()*3)|0,both=Math.random()<.45;for(let l=0;l<3;l++)if(l!==free&&(both||l===(free+1+((Math.random()*2)|0))%3))L.obs.push({x,l});x+=330-k*25}
  L.end=x+120;G.L=L}
 else if(G.kind==='save'){G.S={side:(Math.random()*3)|0,shot:false,tShot:.9+Math.random()*.5,fly:.6-k*.07,pick:null,ky:280}}
 const m=$('trmsg');if(m)m.className='trmsg'}
function trInput(G,ev,p,p0){if(G.over)return;
 if(G.kind==='aim'&&ev==='up'&&!G.ball.on){const dx=p[0]-p0[0],dy=p[1]-p0[1],len=Math.hypot(dx,dy);if(len<25)return;trShoot(G,dx/len,dy/len,clamp(len/320,.15,1.25))}
 else if(G.kind==='timing'&&ev==='down'&&G.T.tap==null){G.T.tap=G.T.pos;const ok=Math.abs(G.T.pos-G.T.c)<=G.T.w/2;G.T.ok=ok;G.T.at=G.t;const tk=G.tok;setTimeout(()=>{if(G.tok===tk)trDone(G,ok,ok?t('tro_'+G.id):t('trf_'+G.id))},650)}
 else if(G.kind==='lanes'&&ev==='down'){const L=G.L;L.lane=clamp(L.lane+(p[1]<L.ly?-1:1),0,2)}
 else if(G.kind==='save'&&ev==='down'&&G.S.pick==null){G.S.pick=p[1]<220?0:p[1]>340?2:1;G.S.pt=G.t}}
// chute/passe: força (0..1.25) e direção
function trShoot(G,ux,uy,pw){const A=G.A,b=G.ball;b.on=true;b.pw=pw;
 if(A.mode==='zone'){const d=120+780*pw;b.tx=A.bx+ux*d;b.ty=A.by+uy*d;b.T=.55+pw*.7;b.t0=G.t;b.sx=A.bx;b.sy=A.by}
 else{const sp=320+820*pw;b.vx=ux*sp;b.vy=uy*sp}}
function trStep(G,dt){G.t+=dt;if(G.msgT>0){G.msgT-=dt;if(G.msgT<=0){const m=$('trmsg');if(m)m.className='trmsg'}}if(G.idle)return;
 const id=G.id;
 if(G.kind==='aim'){const A=G.A,b=G.ball;
  if(A.kp){A.kp.y+=A.kp.v*dt;if(A.kp.y<215||A.kp.y>345){A.kp.v*=-1;A.kp.y=clamp(A.kp.y,215,345)}}
  if(A.mate&&!(b.on&&b.hit)){const m=A.mate;m.x+=m.vx*dt;m.y+=m.vy*dt;if(m.y<120||m.y>440){m.vy*=-1;m.y=clamp(m.y,120,440)}if(m.x>900)m.vx=0}
  if(A.defs)for(const d of A.defs){d.y+=d.vy*dt;if(d.y<120||d.y>440){d.vy*=-1;d.y=clamp(d.y,120,440)}}
  if(G.auto&&!b.on){G.auto.t+=dt;const[tx,ty,pw]=trIdeal(G);const dx=tx-A.bx,dy=ty-A.by,l=Math.hypot(dx,dy)||1,len=pw*320;
   const f=clamp((G.auto.t-.5)/.7,0,1);G.hand=[A.bx+dx/l*len*f,A.by+dy/l*len*f,f>0];if(f>=1){G.hand=null;trShoot(G,dx/l,dy/l,pw)}}
  if(!b.on||G.over)return;
  if(A.mode==='zone'){const f=clamp((G.t-b.t0)/b.T,0,1);b.x=b.sx+(b.tx-b.sx)*f;b.y=b.sy+(b.ty-b.sy)*f;b.z=Math.sin(f*Math.PI)*(90+b.pw*80);
   if(f>=1){const ok=Math.hypot(b.x-A.zone.x,b.y-A.zone.y)<=A.zone.r;trDone(G,ok,ok?t('tro_'+id):Math.hypot(b.tx-A.bx,b.ty-A.by)<Math.hypot(A.zone.x-A.bx,A.zone.y-A.by)?t('trShort'):t('trLong'))}return}
  const fr=A.mode==='goal'?.995:.985;b.vx*=Math.pow(fr,dt*60);b.vy*=Math.pow(fr,dt*60);b.x+=b.vx*dt;b.y+=b.vy*dt;const sp=Math.hypot(b.vx,b.vy);
  if(A.mode==='goal'){if(b.x>=930&&Math.abs(b.y-A.kp.y)<A.kp.w+8&&b.x<955){trDone(G,false,t('trSaved'));b.vx*=-.3;return}
   if(b.x>=960){const ok=b.y>202&&b.y<358;trDone(G,ok,ok?t('trGoal'):b.y>194&&b.y<366?t('trPost'):t('trWide'));return}
   if(sp<120||b.pw<A.min&&b.x>880){trDone(G,false,t('trWeak'));return}if(b.y<0||b.y>TRH||b.x<0){trDone(G,false,t('trWide'));return}}
  else{for(const d of A.defs)if(Math.hypot(b.x-d.x,b.y-d.y)<22){trDone(G,false,t('trCut'));return}
   const m=A.mate;if(Math.hypot(b.x-m.x,b.y-m.y)<m.r){b.hit=true;trDone(G,true,t('tro_'+id));return}
   if(sp<60||b.x>TRW||b.x<0||b.y<0||b.y>TRH){trDone(G,false,t('trMiss'));return}}}
 else if(G.kind==='timing'){const T=G.T;if(T.tap==null){T.pos+=T.dir*T.spd*dt;if(T.pos>1){T.pos=1;T.dir=-1}if(T.pos<0){T.pos=0;T.dir=1}
   if(G.auto&&Math.abs(T.pos-T.c)<T.w*.2&&G.t>.6){trInput(G,'down',[0,0]);G.hand=[500,500,true]}
   if(G.t>5.5&&!G.demo){T.tap=-1;T.ok=false;T.at=G.t;trDone(G,false,t('trLate'))}}}
 else if(G.kind==='lanes'){const L=G.L;if(G.over)return;L.x+=L.spd*dt;const ty=160+L.lane*120;L.ly+=(ty-L.ly)*Math.min(1,dt*14);
  if(G.auto){const near=L.obs.filter(o=>o.x-L.x>-45&&o.x-L.x<330);if(near.length){const first=near[0].x,blk=new Set(near.map(o=>o.l)),blk1=new Set(near.filter(o=>o.x===first).map(o=>o.l));
   const ok=[0,1,2].filter(l=>!blk.has(l)),ok1=[0,1,2].filter(l=>!blk1.has(l)),pool=ok.length?ok:ok1;
   if(!pool.includes(L.lane)&&pool.length){const f=pool.sort((a,b)=>Math.abs(a-L.lane)-Math.abs(b-L.lane))[0];const imm=new Set(L.obs.filter(o=>o.x-L.x>-45&&o.x-L.x<95).map(o=>o.l)),d=Math.sign(f-L.lane);if(Math.abs(L.ly-(160+L.lane*120))<20&&!imm.has(L.lane+d)){L.lane+=d;G.hand=[500,d<0?150:410,true]}}}}
  for(const o of L.obs){const ox=o.x-L.x+220;if(Math.abs(ox-220)<34&&Math.abs(160+o.l*120-L.ly)<46){trDone(G,false,t('trf_dribble'));return}}
  if(L.x+220>L.end){trDone(G,true,t('tro_dribble'))}}
 else if(G.kind==='save'){const S=G.S;if(G.auto&&S.shot&&S.pick==null&&G.t>S.tShot+.12){S.pick=S.side;S.pt=G.t;G.hand=[880,[200,280,360][S.side],true]}
  if(!S.shot&&G.t>=S.tShot)S.shot=true;
  const want=[205,280,355][S.pick!=null?S.pick:1];S.ky+=(want-S.ky)*Math.min(1,dt*(S.pick!=null?16:4));
  if(S.shot&&G.t>=S.tShot+S.fly&&!G.over){const ok=S.pick===S.side&&S.pt<=S.tShot+S.fly;trDone(G,ok,ok?t('tro_save'):S.pick==null?t('trLate'):t('trf_save'))}}}
// jogada ideal (usada no tutorial)
function trIdeal(G){const A=G.A;if(A.mode==='goal'){const pw=A.min+.35,tt=(960-A.bx)/(320+820*pw),py=A.kp.y+A.kp.v*tt;const ty=py>280?222:338;return[960,ty,pw]}
 if(A.mode==='zone')return[A.zone.x,A.zone.y,(Math.hypot(A.zone.x-A.bx,A.zone.y-A.by)-120)/780];
 const m=A.mate,d=Math.hypot(m.x-A.bx,m.y-A.by),pw=.7,sp=320+820*pw,tt=d/sp*1.15;return[m.x+m.vx*tt,clamp(m.y+m.vy*tt,125,435),pw]}
/* ---------- desenho ---------- */
function trDraw(G){const c=G.c,s=G.s;c.setTransform(1,0,0,1,0,0);c.fillStyle='#0b2416';c.fillRect(0,0,G.cv.width,G.cv.height);c.setTransform(s,0,0,s,G.ox,G.oy);
 for(let i=0;i<10;i++){c.fillStyle=i%2?'#2f7d45':'#2a7340';c.fillRect(i*100,0,100,TRH)}
 c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=3;c.strokeRect(6,6,TRW-12,TRH-12);
 const id=G.id,me={skin:TR.look.sk,hair:TR.look.hc,hs:TR.look.hs,bd:TR.look.bd,ey:TR.look.ey},kit=TR.kit;
 let mi=0;const man=(x,y,col,isMe,dir=1)=>{if(typeof trManMatch==='function'){trManMatch(c,x,y,col,isMe,dir,isMe?'me':'m'+(mi++),s);return}c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(x,y+22,16,6,0,0,7);c.fill();c.fillStyle=col;c.beginPath();c.ellipse(x,y+6,14,17,0,0,7);c.fill();
  const im=isMe?headImg(me,'f','h'):null;if(im)c.drawImage(im,x-32*.6,y-14-42*.6,64*.6,84*.6);else{c.fillStyle='#e0ac69';c.beginPath();c.arc(x,y-12,10,0,7);c.fill()}
  if(isMe){c.strokeStyle='#ffd23f';c.lineWidth=3;c.beginPath();c.ellipse(x,y+24,18,7,0,0,7);c.stroke()}};
 const goal=(x)=>{c.fillStyle='rgba(255,255,255,.14)';c.fillRect(x,200,34,160);c.strokeStyle='#fff';c.lineWidth=5;c.beginPath();c.moveTo(x+34,200);c.lineTo(x,200);c.lineTo(x,360);c.lineTo(x+34,360);c.stroke();
  c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1;for(let i=1;i<6;i++){c.beginPath();c.moveTo(x,200+i*26.6);c.lineTo(x+34,200+i*26.6);c.stroke()}};
 const ball=(x,y,z=0)=>{c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(x,y+4,8,3,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x,y-z*.55,8+z*.03,0,7);c.fill();c.strokeStyle='#333';c.lineWidth=1.2;c.stroke()};
 if(G.kind==='aim'){const A=G.A,b=G.ball;
  if(A.mode==='goal'){c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=3;c.strokeRect(820,120,174,320);goal(960);man(948,A.kp.y,'#22c55e',false,-1)}
  if(A.zone){if(id==='cross'){c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=3;c.strokeRect(820,120,174,320);goal(960)}
   c.fillStyle='rgba(255,210,63,.22)';c.strokeStyle='#ffd23f';c.lineWidth=3;c.beginPath();c.arc(A.zone.x,A.zone.y,A.zone.r,0,7);c.fill();c.stroke();if(id!=='gkick')man(A.zone.x,A.zone.y,kit.c1,false)}
  if(A.mate)man(A.mate.x,A.mate.y,kit.c1,false);if(A.defs)for(const d of A.defs)man(d.x,d.y,'#4b5563',false);
  if(id==='gkick')goal(-28);
  man(A.bx-22,A.by-4,id==='gkick'?'#22c55e':kit.c1,true);
  if(G.down&&!b.on){const dx=G.cur[0]-G.down[0],dy=G.cur[1]-G.down[1],l=Math.hypot(dx,dy),pw=clamp(l/320,.15,1.25);if(l>10){const ux=dx/l,uy=dy/l,len=A.mode==='zone'?120+780*pw:160+260*pw;
   c.setLineDash([12,10]);c.strokeStyle=pw>1?'#ef4444':'#ffd23f';c.lineWidth=4;c.beginPath();c.moveTo(A.bx,A.by);c.lineTo(A.bx+ux*len,A.by+uy*len);c.stroke();c.setLineDash([]);
   c.fillStyle='rgba(0,0,0,.5)';c.fillRect(A.bx-40,A.by+30,80,10);c.fillStyle=pw>1?'#ef4444':'#ffd23f';c.fillRect(A.bx-40,A.by+30,80*Math.min(1,pw/1.25),10)}}
  ball(b.x,b.y,b.z||0)}
 else if(G.kind==='timing'){const T=G.T,f=T.tap!=null?1:0,ph=clamp(G.t/3,0,1);
  if(id==='tackle'){const ax=760-ph*300;man(380,280,kit.c1,true);man(T.tap!=null&&T.ok?ax+40:ax,280,'#4b5563',false);ball(T.tap!=null&&T.ok?400:ax-26,296)}
  else if(id==='intercept'){man(140,150,'#4b5563',false);man(860,420,'#4b5563',false);man(500,300,kit.c1,true);const bx=140+ph*720,by=150+ph*270;ball(T.tap!=null&&T.ok?500:bx,T.tap!=null&&T.ok?318:by)}
  else if(id==='header'){c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=3;c.strokeRect(820,120,174,320);goal(960);man(860,280,kit.c1,true);man(948,280,'#22c55e',false);const bx=700+ph*160,z=Math.sin(ph*Math.PI*.9)*160;ball(bx,120+ph*160,T.tap!=null&&T.ok?60:z)}
  else{goal(960);man(948,280,'#22c55e',true);man(520,280,'#4b5563',false);ball(560+ph*370,280,0)}
  // barra do tempo certo
  const bx=250,bw=500,by=500;c.fillStyle='rgba(0,0,0,.55)';c.fillRect(bx-6,by-6,bw+12,32);c.fillStyle='#3ecf6e';c.fillRect(bx+(T.c-T.w/2)*bw,by,T.w*bw,20);c.fillStyle='rgba(255,255,255,.15)';c.fillRect(bx,by,bw,20);
  const nx=bx+(T.tap!=null&&T.tap>=0?T.tap:T.pos)*bw;c.fillStyle='#ffd23f';c.fillRect(nx-4,by-10,8,40)}
 else if(G.kind==='lanes'){const L=G.L;c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=2;for(const y of[220,340]){c.setLineDash([20,16]);c.beginPath();c.moveTo(0,y);c.lineTo(TRW,y);c.stroke()}c.setLineDash([]);
  for(const o of L.obs){const x=o.x-L.x+220;if(x>-40&&x<TRW+40)man(x,160+o.l*120,'#4b5563',false,-1)}
  const ex=L.end-L.x+220;if(ex<TRW+40){c.fillStyle='rgba(255,210,63,.4)';c.fillRect(ex,10,14,TRH-20)}
  man(220,L.ly,kit.c1,true);ball(246,L.ly+14);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(0,0,TRW,6);c.fillStyle='#ffd23f';c.fillRect(0,0,TRW*clamp(L.x/(L.end-220),0,1),6)}
 else if(G.kind==='save'){const S=G.S;c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=3;c.strokeRect(820,120,174,320);goal(960);
  for(let i=0;i<3;i++){c.fillStyle='rgba(255,255,255,'+(S.pick===i?.18:.05)+')';c.fillRect(860,[120,240,330][i],134,[100,80,110][i])}
  const rx=S.shot?560:440+clamp(G.t/S.tShot,0,1)*120;man(rx,280,'#4b5563',false);man(930,S.ky,'#22c55e',true);
  const f=S.shot?clamp((G.t-S.tShot)/S.fly,0,1):0;ball(S.shot?585+f*360:rx+26,S.shot?280+([205,280,355][S.side]-280)*f:296)}
 if(G.hand&&G.hand[2]){const[hx,hy]=G.hand;c.font='44px serif';c.textAlign='center';c.fillText('👆',hx,hy+30)}}
// i18n
[['trBtn','Treino','Training','Entrenamiento','Entraînement','Allenamento','Training'],
 ['trSub','{0} · 3 desafios','{0} · 3 challenges','{0} · 3 desafíos','{0} · 3 défis','{0} · 3 sfide','{0} · 3 Aufgaben'],
 ['trDone','Treino feito: {0}/9','Training done: {0}/9','Entrenamiento hecho: {0}/9','Entraînement fait : {0}/9','Allenamento fatto: {0}/9','Training erledigt: {0}/9'],
 ['trTitle','Treino','Training','Entrenamiento','Entraînement','Allenamento','Training'],
 ['trPlan','Treino de {0} · 3 dias antes do jogo','{0} training · 3 days before the match','Entrenamiento de {0} · 3 días antes','Entraînement {0} · 3 jours avant','Allenamento {0} · 3 giorni prima','{0}-Training · 3 Tage vorher'],
 ['trRule','3 desafios, 3 chances em cada. Antes de cada um você vê como se faz. Quanto mais acertos, mais o técnico confia em você.','3 challenges, 3 tries each. You see how it is done first. The more you hit, the more the coach trusts you.','3 desafíos, 3 intentos cada uno. Antes ves cómo se hace. Cuantos más aciertos, más confía el técnico.','3 défis, 3 essais chacun. Vous voyez d\'abord comment faire. Plus vous réussissez, plus le coach vous fait confiance.','3 sfide, 3 tentativi ciascuna. Prima vedi come si fa. Più centri, più il mister si fida.','3 Aufgaben, je 3 Versuche. Vorher siehst du, wie es geht. Je mehr Treffer, desto mehr Vertrauen.'],
 ['trGo','Começar o treino','Start training','Empezar','Commencer','Inizia','Training starten'],['trStart','Começar (3 chances)','Start (3 tries)','Empezar (3 intentos)','Commencer (3 essais)','Inizia (3 tentativi)','Start (3 Versuche)'],
 ['trWatch','Assista à demonstração e depois é a sua vez.','Watch the demo, then it is your turn.','Mira la demostración y luego es tu turno.','Regardez la démo, puis à vous.','Guarda la dimostrazione, poi tocca a te.','Sieh dir die Demo an, dann bist du dran.'],
 ['trDemo','Demonstração','Demo','Demostración','Démo','Dimostrazione','Demo'],['trNextC','Próximo desafio','Next challenge','Siguiente desafío','Défi suivant','Prossima sfida','Nächste Aufgabe'],['trSee','Ver resultado','See result','Ver resultado','Voir le résultat','Vedi risultato','Ergebnis'],
 ['trRes','Resultado: {0}/9 acertos','Result: {0}/9','Resultado: {0}/9','Résultat : {0}/9','Risultato: {0}/9','Ergebnis: {0}/9'],['trConf','confiança do técnico','coach confidence','confianza del técnico','confiance du coach','fiducia del mister','Trainervertrauen'],
 ['trC1','Precisa melhorar muito. Assim fica difícil ganhar espaço.','You need to improve a lot.','Tienes que mejorar mucho.','Il faut beaucoup progresser.','Devi migliorare molto.','Da musst du viel besser werden.'],
 ['trC2','Razoável. Quero ver mais intensidade.','Fair. I want more intensity.','Aceptable. Quiero más intensidad.','Correct. Je veux plus d\'intensité.','Discreto. Voglio più intensità.','Ordentlich. Mehr Intensität!'],
 ['trC3','Bom treino! Continue assim.','Good session! Keep it up.','¡Buen entrenamiento!','Bonne séance !','Bell\'allenamento!','Gutes Training!'],
 ['trC4','Excelente! Você está pedindo passagem.','Excellent! You are knocking on the door.','¡Excelente! Estás pidiendo paso.','Excellent ! Vous frappez à la porte.','Eccellente! Ti stai facendo notare.','Hervorragend! Du drängst dich auf.'],
 ['trOk','Boa!','Nice!','¡Bien!','Bien !','Bene!','Gut!'],['trMiss','Errou','Missed','Fallaste','Raté','Sbagliato','Daneben'],['trGoal','GOL!','GOAL!','¡GOL!','BUT !','GOL!','TOR!'],['trSaved','O goleiro pegou','Saved','Parada','Arrêté','Parata','Gehalten'],
 ['trPost','Na trave!','Off the post!','¡Al palo!','Sur le poteau !','Palo!','Pfosten!'],['trWide','Para fora','Wide','Fuera','À côté','Fuori','Vorbei'],['trWeak','Fraco demais','Too weak','Muy flojo','Trop faible','Troppo debole','Zu schwach'],
 ['trCut','Interceptado','Intercepted','Interceptado','Intercepté','Intercettato','Abgefangen'],['trShort','Ficou curto','Too short','Corto','Trop court','Corto','Zu kurz'],['trLong','Passou do ponto','Too long','Largo','Trop long','Lungo','Zu lang'],['trLate','Atrasado','Too late','Tarde','Trop tard','In ritardo','Zu spät'],
 ['trc_finish','Finalização','Finishing','Definición','Finition','Finalizzazione','Abschluss'],['trt_finish','Chute no canto, longe do goleiro','Shoot into the corner, away from the keeper','Tira al rincón','Tirez dans le coin','Tira all\'angolo','Schieß ins Eck'],
 ['trh_finish','Deslize o dedo da bola para onde quer chutar. Deslize mais longo = chute mais forte. Mire no canto oposto ao goleiro.','Swipe from the ball towards the target. Longer swipe = harder shot. Aim away from the keeper.','Desliza desde el balón hacia donde quieras tirar. Más largo = más fuerte. Apunta lejos del portero.','Glissez du ballon vers la cible. Plus long = plus fort. Visez loin du gardien.','Scorri dalla palla verso il bersaglio. Più lungo = più forte. Mira lontano dal portiere.','Wische vom Ball zum Ziel. Länger = fester. Ziel weg vom Torwart.'],
 ['trc_longshot','Chute de longe','Long shot','Tiro lejano','Tir de loin','Tiro da fuori','Fernschuss'],['trt_longshot','Força e precisão de fora da área','Power and accuracy from distance','Potencia y precisión de lejos','Puissance et précision de loin','Potenza e precisione da lontano','Kraft und Präzision aus der Ferne'],
 ['trh_longshot','Igual à finalização, mas de longe: precisa de deslize forte (barra amarela quase cheia) e mirar no canto.','Like finishing but from distance: swipe hard (yellow bar nearly full) and aim for the corner.','Como la definición pero de lejos: desliza fuerte y apunta al rincón.','Comme la finition mais de loin : glissez fort et visez le coin.','Come la finalizzazione ma da lontano: scorri forte e mira all\'angolo.','Wie Abschluss, aber aus der Ferne: kräftig wischen, ins Eck zielen.'],
 ['trc_shortpass','Passe curto','Short passing','Pase corto','Passe courte','Passaggio corto','Kurzpass'],['trt_shortpass','Acertar o companheiro em movimento','Find the moving team-mate','Encuentra al compañero en movimiento','Trouvez le coéquipier en mouvement','Trova il compagno in movimento','Mitspieler in Bewegung finden'],
 ['trh_shortpass','Deslize da bola para o companheiro. Ele está se movendo: mire um pouco à frente dele e fuja dos marcadores cinza.','Swipe from the ball to your team-mate. He is moving: aim slightly ahead and avoid the grey markers.','Desliza hacia el compañero, un poco por delante, evitando a los rivales grises.','Glissez vers le coéquipier, un peu devant lui, en évitant les adversaires gris.','Scorri verso il compagno, un po\' davanti, evitando gli avversari grigi.','Wische zum Mitspieler, etwas vor ihn, an den grauen Gegnern vorbei.'],
 ['trc_through','Passe em profundidade','Through ball','Pase al hueco','Passe en profondeur','Filtrante','Steilpass'],['trt_through','Lançar o atacante que corre','Find the runner in behind','Habilita al que corre','Lancez l\'appel','Lancia chi scatta','Den Läufer schicken'],
 ['trh_through','O companheiro corre para frente. Deslize mirando o espaço à frente dele, entre os dois zagueiros.','Your team-mate runs forward. Swipe into the space ahead of him, between the two defenders.','Tu compañero corre. Desliza al espacio delante de él, entre los dos defensas.','Votre coéquipier court. Glissez dans l\'espace devant lui, entre les deux défenseurs.','Il compagno corre. Scorri nello spazio davanti a lui, tra i due difensori.','Dein Mitspieler läuft. Wische in den Raum vor ihm, zwischen die Verteidiger.'],
 ['trc_longpass','Lançamento','Long ball','Pase largo','Longue passe','Lancio lungo','Langer Ball'],['trt_longpass','Colocar a bola na área marcada','Land the ball in the marked area','Pon el balón en la zona','Placez le ballon dans la zone','Metti la palla nella zona','Ball in die Zone spielen'],
 ['trh_longpass','A bola vai pelo alto. A direção do deslize é o rumo e o tamanho é a distância: faça a bola cair no círculo amarelo.','The ball goes in the air. Swipe direction is the aim and length is the distance: land it in the yellow circle.','El balón va por alto. Dirección = rumbo, largo = distancia. Que caiga en el círculo amarillo.','Ballon aérien. Direction = cap, longueur = distance. Faites-le tomber dans le cercle jaune.','Palla alta. Direzione = mira, lunghezza = distanza. Falla cadere nel cerchio giallo.','Hoher Ball. Richtung = Ziel, Länge = Weite. Lande im gelben Kreis.'],
 ['trc_gkick','Reposição','Distribution','Saque','Relance','Rinvio','Abstoß'],['trt_gkick','Tiro de meta no companheiro','Goal kick to a team-mate','Saque de puerta al compañero','Dégagement vers un coéquipier','Rinvio sul compagno','Abstoß zum Mitspieler'],
 ['trh_gkick','Deslize da bola em direção ao círculo amarelo. Quanto mais longo o deslize, mais longe a bola vai.','Swipe from the ball towards the yellow circle. Longer swipe, longer kick.','Desliza hacia el círculo amarillo. Más largo, más lejos.','Glissez vers le cercle jaune. Plus long, plus loin.','Scorri verso il cerchio giallo. Più lungo, più lontano.','Wische zum gelben Kreis. Länger = weiter.'],
 ['trc_cross','Cruzamento','Crossing','Centro','Centre','Cross','Flanke'],['trt_cross','Cruzar na cabeça do atacante','Cross onto the striker\'s head','Centro a la cabeza del delantero','Centre sur la tête de l\'attaquant','Cross sulla testa dell\'attaccante','Flanke auf den Kopf des Stürmers'],
 ['trh_cross','Você está na linha de fundo. Deslize na direção do atacante na área; o tamanho do deslize é a distância. Faça a bola cair no círculo.','You are on the byline. Swipe towards the striker in the box; swipe length is distance. Land it in the circle.','Estás en la línea de fondo. Desliza hacia el delantero; el largo es la distancia.','Vous êtes sur la ligne de but. Glissez vers l\'attaquant ; la longueur = la distance.','Sei sul fondo. Scorri verso l\'attaccante; la lunghezza è la distanza.','Du bist an der Grundlinie. Wische zum Stürmer; Länge = Weite.'],
 ['trc_tackle','Desarme','Tackling','Entrada','Tacle','Contrasto','Zweikampf'],['trt_tackle','Roubar a bola no tempo certo','Win the ball at the right moment','Roba en el momento justo','Récupérez au bon moment','Ruba palla al momento giusto','Im richtigen Moment den Ball erobern'],
 ['trh_tackle','O atacante vem driblando. Toque na tela quando a marca amarela estiver na faixa verde. Cedo ou tarde demais é falta ou drible.','The attacker dribbles at you. Tap when the yellow marker is in the green band. Too early or late and he gets past.','Toca cuando la marca amarilla esté en la franja verde.','Touchez quand le repère jaune est dans la zone verte.','Tocca quando il segno giallo è nella fascia verde.','Tippe, wenn die gelbe Marke im grünen Bereich ist.'],
 ['trc_header','Cabeceio','Heading','Cabezazo','Tête','Colpo di testa','Kopfball'],['trt_header','Subir no tempo certo','Jump at the right time','Salta a tiempo','Sautez au bon moment','Salta al momento giusto','Im richtigen Moment springen'],
 ['trh_header','A bola vem pelo alto. Toque quando a marca amarela passar pela faixa verde para subir e cabecear.','The ball comes in high. Tap when the yellow marker crosses the green band to jump and head it.','Toca cuando la marca pase por la franja verde para saltar.','Touchez quand le repère passe dans la zone verte pour sauter.','Tocca quando il segno passa nella fascia verde per saltare.','Tippe im grünen Bereich, um zu springen.'],
 ['trc_intercept','Interceptação','Interception','Intercepción','Interception','Intercetto','Abfangen'],['trt_intercept','Cortar o passe do adversário','Cut out the pass','Corta el pase','Coupez la passe','Taglia il passaggio','Den Pass abfangen'],
 ['trh_intercept','O adversário vai passar. Toque quando a marca amarela estiver no verde para dar o bote e cortar a bola.','The opponent is passing. Tap when the marker is in the green to step in and cut it out.','Toca en el verde para cortar el pase.','Touchez dans le vert pour couper la passe.','Tocca nel verde per tagliare il passaggio.','Tippe im Grünen, um den Pass abzufangen.'],
 ['trc_reflex','Reflexo','Reflexes','Reflejos','Réflexes','Riflessi','Reflexe'],['trt_reflex','Reagir a um chute forte','React to a fierce shot','Reacciona a un tiro fuerte','Réagissez à une frappe','Reagisci a un tiro forte','Auf einen harten Schuss reagieren'],
 ['trh_reflex','Chute forte de perto. Toque quando a marca amarela estiver na faixa verde para fazer a defesa.','A fierce close-range shot. Tap when the marker is in the green to make the save.','Toca en el verde para atajar.','Touchez dans le vert pour arrêter.','Tocca nel verde per parare.','Tippe im Grünen für die Parade.'],
 ['trc_dribble','Drible','Dribbling','Regate','Dribble','Dribbling','Dribbling'],['trt_dribble','Passar pelos marcadores','Get past the defenders','Supera a los defensores','Passez les défenseurs','Supera i difensori','An den Verteidigern vorbei'],
 ['trh_dribble','Você corre com a bola. Toque acima do seu jogador para ir para cima e abaixo para ir para baixo, desviando dos marcadores até a linha amarela.','You run with the ball. Tap above your player to move up and below to move down, dodging defenders until the yellow line.','Toca arriba o abajo de tu jugador para esquivar a los rivales.','Touchez au-dessus ou en dessous de votre joueur pour éviter les défenseurs.','Tocca sopra o sotto il tuo giocatore per evitare i difensori.','Tippe über oder unter deinen Spieler, um auszuweichen.'],
 ['trc_save','Defesa de chute','Shot stopping','Parada','Arrêt','Parata','Schussparade'],['trt_save','Escolher o canto certo','Pick the right side','Elige el lado correcto','Choisissez le bon côté','Scegli il lato giusto','Die richtige Ecke wählen'],
 ['trh_save','O atacante vai chutar. Toque na parte de cima, no meio ou embaixo do gol para pular para esse lado. Espere o chute para ler a direção.','The striker will shoot. Tap the top, middle or bottom of the goal to dive there. Wait for the shot to read it.','Toca arriba, en medio o abajo de la portería para lanzarte.','Touchez en haut, au milieu ou en bas du but pour plonger.','Tocca in alto, al centro o in basso della porta per tuffarti.','Tippe oben, Mitte oder unten am Tor, um zu hechten.'],
 ['tro_finish','GOL!','GOAL!','¡GOL!','BUT !','GOL!','TOR!'],['tro_longshot','Golaço!','Screamer!','¡Golazo!','Quel but !','Golazo!','Traumtor!'],['tro_shortpass','Passe certo!','Good pass!','¡Buen pase!','Bonne passe !','Bel passaggio!','Guter Pass!'],['tro_through','Deixou na cara do gol!','Put him through!','¡Lo dejó solo!','Il est lancé !','Lanciato a rete!','Durchgesteckt!'],
 ['tro_longpass','Na medida!','Spot on!','¡A la medida!','Parfait !','Perfetto!','Punktgenau!'],['tro_gkick','Na medida!','Spot on!','¡A la medida!','Parfait !','Perfetto!','Punktgenau!'],['tro_cross','Cruzamento perfeito!','Perfect cross!','¡Centro perfecto!','Centre parfait !','Cross perfetto!','Perfekte Flanke!'],
 ['tro_tackle','Desarmou!','Won it!','¡Robada!','Récupéré !','Palla rubata!','Ball erobert!'],['trf_tackle','Passou por você','He got past you','Te superó','Il vous a passé','Ti ha saltato','Vorbei'],['tro_header','Cabeceou firme!','Great header!','¡Buen cabezazo!','Belle tête !','Bel colpo di testa!','Starker Kopfball!'],['trf_header','Perdeu o tempo da bola','Mistimed','Mal sincronizado','Mal synchronisé','Tempo sbagliato','Falsches Timing'],
 ['tro_intercept','Cortou!','Cut out!','¡Cortado!','Coupé !','Intercettato!','Abgefangen!'],['trf_intercept','A bola passou','It got through','Pasó','Elle est passée','È passata','Durchgekommen'],['tro_reflex','Que defesa!','What a save!','¡Paradón!','Quel arrêt !','Che parata!','Was für eine Parade!'],['trf_reflex','Gol','Goal','Gol','But','Gol','Tor'],
 ['tro_dribble','Passou por todos!','Beat them all!','¡Los superó a todos!','Il les a tous passés !','Li ha saltati tutti!','Alle ausgespielt!'],['trf_dribble','Perdeu a bola','Lost the ball','Perdió el balón','Ballon perdu','Palla persa','Ball verloren'],['tro_save','Defendeu!','Saved!','¡Atajada!','Arrêt !','Parata!','Gehalten!'],['trf_save','Pulou para o lado errado','Wrong way','Lado equivocado','Mauvais côté','Lato sbagliato','Falsche Ecke']].forEach(a=>K(...a));
