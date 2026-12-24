// SoccerGame — parte 45: goleiros que defendem de verdade e defesa que volta e fecha os espaços, volta do intervalo
// sem mostrar o campo antes da vinheta, técnico que reorganiza o time depois de um vermelho, câmera atrás do
// jogador na carreira de jogador e propostas de transferência e empréstimo com dinheiro de verdade.

/* ================= 1. GOLEIROS ================= */
// onde a bola cruza a linha do gol: mesma física do jogo (efeito, quique, atrito no chão). Antes a conta tratava
// o chute rasteiro como se afundasse no gramado e o goleiro nem pulava ("vai para fora").
function pred45(b,gx){let x=b.x,y=b.y,z=b.z,vx=b.vx,vy=b.vy,vz=b.vz,spin=b.spin||0;const dt=1/60,d=gx>W/2?1:-1;
 for(let i=1;i<=160;i++){
  if(spin){const s=hyp(vx,vy);if(s<30)spin=0;else{vx+=-vy/s*spin*dt;vy+=vx/s*spin*dt;if(z<=0)spin*=Math.max(0,1-4*dt)}}
  const px=x,py=y,pz=z;x+=vx*dt;y+=vy*dt;
  if(z>0||vz>0){vz-=G*dt;z+=vz*dt;const f=1-.1*dt;vx*=f;vy*=f;if(z<=0){z=0;if(vz<-60){vz=-vz*.42;vx*=.82;vy*=.82}else vz=0}}
  else{const f=Math.max(0,1-dt);vx*=f;vy*=f;if(hyp(vx,vy)<4)return null}
  if((x-gx)*d>=0){const k=(gx-px)/((x-px)||1e-6);return{y:py+(y-py)*k,z:Math.max(0,pz+(z-pz)*k),tt:i*dt,v:hyp(vx,vy)}}}
 return null}
// chance de defender: distância do chute (de longe quase sempre), qualidade do goleiro, canto, força e tempo de reação
function gkSaveP45(g,T,dist,P){const sk=T.ai.gk,lat=Math.abs(P.y-g.y),high=P.z>GH*.6;
 let p=clamp(.46+(dist-50)*.0028,.42,.95);
 p+=((g.gkv||g.o||75)-75)*.011+(sk-.63)*.35;
 p-=lat/(GW/2)*.18+(high&&lat>20?.08:0);
 p-=Math.max(0,(P.v-420)/900);
 if(P.tt<.26)p-=(.26-P.tt)*1.2;
 return clamp(p,.1,.95)}
gkReact=function(){const b=M.ball;if(b.owner||b.kind!=='shot'||b.gkPlan||M.pkShot)return;
 const t=b.last^1,g=gkOf(t);if(!g||g.gd||g.role!==0)return;const T=M.teams[t],gx=T.dir>0?0:W,dir=gx>W/2?1:-1;
 if(b.vx*dir<=0)return;const dist=Math.abs(gx-b.x);if(dist>460)return;
 const P=pred45(b,gx);if(!P||Math.abs(P.y-H/2)>GW/2+3||P.z>GH+3){b.gkPlan='off';return}
 const sk=T.ai.gk,save=rnd()<gkSaveP45(g,T,hyp(gx-b.x,H/2-b.y),P);b.gkPlan=save?'save':'beat';b.gkTry=g;
 const ty=save?P.y:P.y+(P.y>g.y?-1:1)*(13+rnd()*14);
 g.gd={y0:g.y,y1:clamp(ty,H/2-GW/2-6,H/2+GW/2+6),z:clamp(P.z,0,GH),t:0,dur:clamp(P.tt*.72,.15,.42),del:clamp(.1-sk*.07,.02,.1)};
 M.gkShot={type:'gk',g,gx,d:dir,so:false,taker:b.kicker}};
// posição: na linha entre a bola e o centro do gol, um pouco à frente (fecha o ângulo dos dois lados)
{const _g=gkThink;gkThink=function(p,dt){_g(p,dt);try{if(p.up43||p.dive||p.sprint||p.gd||M.ball.owner===p||M.state!=='play')return;
 const T=M.teams[p.team],d=T.dir,gx=d>0?0:W,b=M.ball,ex=b.x-gx,ey=b.y-H/2,db=hyp(ex,ey);if(db<1||ex*d<=0)return;
 const r=clamp(9+db*.06,10,32);let tx=gx+ex/db*r,ty=H/2+ey/db*r;ty=clamp(ty,H/2-GW/2+3,H/2+GW/2-3);if((tx-gx)*d<6)tx=gx+d*6;
 p.tx=tx;p.ty=ty;p.want=1}catch(e){}}}

/* ================= 2. DEFESA QUE VOLTA E FECHA OS ESPAÇOS ================= */
// quem foi passado volta correndo para o lado do gol; perto da área a linha fecha o meio e ninguém fica parado
// marcação: a cada passo, cada atacante perigoso (nos últimos ~43 m) ganha um marcador — o zagueiro mais perto
// (volante/meia se não houver) — que fica do lado do gol dele, colado; quem sobra guarda a zona na frente da área
const DA45={n:-1,m:null,map:new Map()};
function defAssign45(){if(DA45.n===M.stepN&&DA45.m===M)return DA45.map;DA45.n=M.stepN;DA45.m=M;const map=DA45.map;map.clear();const c=M.ball.owner;
 if(!c)return map;const t=c.team^1,d=M.teams[t].dir,gx=d>0?0:W;
 const thr=M.tp[c.team].filter(q=>q!==c&&q.role!==0&&!q.off&&(q.x-gx)*d<430).sort((a,b)=>hyp(a.x-gx,a.y-H/2)-hyp(b.x-gx,b.y-H/2));
 const mk=M.tp[t].filter(p=>(p.role===1||p.role===2)&&!p.off&&!(p===M.ctrl&&!M.demo&&!M.spect)),used=new Set();
 for(const q of thr){let best=null,bc=1e9;for(const p of mk){if(used.has(p))continue;const cs=hyp(p.x-q.x,p.y-q.y)*(p.role===1?1:1.35);if(cs<bc){bc=cs;best=p}}
  if(best&&bc<300){used.add(best);map.set(best,q)}}
 return map}
function def45(p){const T=M.teams[p.team],d=T.dir,gx=d>0?0:W,c=M.ball.owner;if(!c||c.team===p.team||p.role===0||p.role===3)return;
 const cd=(c.x-gx)*d,pd=(p.x-gx)*d,dg=hyp(c.x-gx,c.y-H/2);
 // passado pelo atacante no nosso campo: corrida de recuperação para ficar entre a bola e o gol
 if(cd<W*.55&&cd<pd-12&&(p.role===1||dg<380)){const k=p.role===1?.5:.32;p.tx=c.x+(gx-c.x)*k;p.ty=c.y+(H/2-c.y)*k;p.want=1;p.sprint=true;return}
 const q=defAssign45().get(p);
 if(q){const ux=gx-q.x,uy=H/2-q.y,n=hyp(ux,uy)||1,k=clamp(8+n*.03,9,16),bx=c.x-q.x,by=c.y-q.y,bn=hyp(bx,by)||1;
  p.tx=q.x+ux/n*k+bx/bn*4;p.ty=q.y+uy/n*k+by/bn*4;p.want=1;p.sprint=hyp(p.tx-p.x,p.ty-p.y)>22;return}
 if(p.role===1&&dg<340){
  // zagueiros sem marcação: sempre do lado do gol em relação à bola e fechando o meio
  if((p.tx-gx)*d>cd-8)p.tx=c.x-d*10;
  const central=Math.abs(p.ky-.5)<.2;p.ty=H/2+(p.ty-H/2)*(central?.7:.85);
  if(central)p.ty=clamp(p.ty,H/2-GW*1.4,H/2+GW*1.4)}
 if(cd<W*.5&&hyp(p.tx-p.x,p.ty-p.y)>40)p.sprint=true}
{const _df=defend;defend=function(p){_df(p);try{def45(p)}catch(e){}}}
// com o atacante perto da área, mais um vai junto na marcação da bola
{const _ob=offBall;offBall=function(p,dt){const c=M.ball.owner;if(c&&c.team!==p.team&&p.role!==0){const T=M.teams[p.team],gx=T.dir>0?0:W;
  if(hyp(c.x-gx,c.y-H/2)<300){const o=T.pressAdd||0;T.pressAdd=o+1;try{return _ob(p,dt)}finally{T.pressAdd=o}}}
 return _ob(p,dt)}}
// chutes um pouco menos violentos (os de longe principalmente): continuam fortes, mas defensáveis
// e menos certeiros: a maioria vai no canto e boa parte sai (na vida real só uns 35–45% vão no gol)
{const _k=kickAt;kickAt=function(p,tx,ty,sp,vz,err,kind){if(kind==='shot'&&M&&M.state!=='pens'&&!M.sp){const gx=M.teams[p.team].dir>0?W:0,dd=hyp(gx-M.ball.x,H/2-M.ball.y);sp*=dd>200?.78:dd>120?.82:.88;
  const user=!M.demo&&(p===M.ctrl||p===M.pro),opp=M.tp[p.team^1];let near=1e9;for(const o of opp)if(o.role!==0){const e=hyp(o.x-p.x,o.y-p.y);if(e<near)near=e}
  // marcador em cima atrapalha o chute; e parte dos chutes sobe demais (isolada), mais ainda de longe
  if(err!=null)err*=(user?1.3:2.4+Math.min(.6,dd/500))*(near<15?1.35:near<30?1.15:1);
  vz=(vz||0)+Math.abs(gauss())*(4+dd/16)*clamp(p.acc||1,.4,1.6)*(user?.6:1)*(near<20?1.3:1)}
 return _k(p,tx,ty,sp,vz,err,kind)}}
// mira da CPU: no canto, rente à trave (às vezes passa raspando por fora), em vez de sempre no meio do canto
aiShoot=function(p){const T=M.teams[p.team],d=T.dir,gx=d>0?W:0,gk=gkOf(p.team^1);
 let side=gk.y<H/2?1:-1;if(rnd()<.3)side=-side;
 const ty=H/2+side*(GW/2-3)*(.76+rnd()*.42);
 kickAt(p,gx,ty,420+rnd()*180,8+rnd()*45,T.ai.shotErr*p.acc*(.7+hyp(gx-p.x,H/2-p.y)/400),'shot')};

/* ================= 3. VOLTA DO INTERVALO ================= */
// antes: ao tocar em "2º tempo" o menu sumia e o campo vazio com os botões aparecia antes da vinheta.
// agora a vinheta cobre a tela primeiro; no meio dela o menu sai e o 2º tempo já começa (com a entrada dos times)
{const _hg=ACT.hfGo;ACT.hfGo=()=>{if(W44.on&&!W44.pend){W44.on=false;try{w44El().className=''}catch(e){}}if(!M||M.state!=='break'||W44.on)return _hg();
 const was=M.paused;M.paused=false;if(!w44OK()){M.paused=was;return _hg()}
 trans44('sting',()=>{_hg();try{if(M&&M.state==='break')nextPeriod()}catch(e){console.error(e)}})}}

/* ================= 4. CARTÃO VERMELHO: O TÉCNICO ARRUMA O TIME ================= */
// com um a menos o técnico decide: fechar o meio (4-4-1), segurar o resultado (5-3-1) ou ir para cima (4-3-2).
// se o buraco ficou na defesa e ainda há trocas, tira um atacante e põe um zagueiro; as linhas são refeitas
// (cada jogador na linha que conhece) e o outro time, com um a mais, adianta um pouco a marcação.
const RC45_NAT={GK:0,CB:1,LB:1.15,RB:1.15,DM:1.7,CM:2,AM:2.4,LW:2.8,RW:2.8,ST:3.2};
const RC45_T={1:{2:[[.33,.18],[.67,.18]],3:[[.25,.18],[.5,.16],[.75,.18]],4:[[.14,.2],[.38,.17],[.62,.17],[.86,.2]],5:[[.1,.24],[.3,.18],[.5,.15],[.7,.18],[.9,.24]]},
 2:{1:[[.5,.36]],2:[[.38,.36],[.62,.36]],3:[[.3,.42],[.5,.35],[.7,.42]],4:[[.16,.44],[.4,.4],[.6,.4],[.84,.44]],5:[[.1,.48],[.32,.42],[.5,.35],[.68,.42],[.9,.48]]},
 3:{1:[[.5,.64]],2:[[.38,.62],[.62,.62]],3:[[.18,.64],[.5,.66],[.82,.64]]}};
function rcNat45(p){return RC45_NAT[p.npos||p.pos]??(p.role+.0)}
function rcLine45(p){const n=rcNat45(p);return n<1.5?1:n<2.6?2:3}
function rcSlots45(role,n){const T=RC45_T[role]&&RC45_T[role][n];if(T)return T;const out=[];for(let i=0;i<n;i++)out.push([(i+1)/(n+1),role===1?.18:role===2?.4:.63]);return out}
function rcPlan45(t){const T=M.teams[t],fp=M.tp[t].filter(p=>p.role!==0&&!p.off),n=fp.length;if(n<3||n>=10)return null;
 const d=M.score[t]-M.score[t^1],full=M.period<=2?90:120,left=full-curMin(),od=T.form.filter(f=>f[3]===1).length;
 const mode=d<0&&left<35?'chase':d>0&&left<25?'hold':'compact';let tg;
 if(n===9)tg=mode==='chase'?(od===3?[3,4,2]:[4,3,2]):mode==='hold'?[5,3,1]:(od===3?[3,5,1]:[4,4,1]);
 else if(n===8)tg=mode==='chase'?[3,3,2]:mode==='hold'?[5,2,1]:[4,3,1];
 else{const nd=Math.max(2,Math.round(n*.45));tg=[nd,Math.max(1,n-nd-1),1];if(tg[0]+tg[1]+tg[2]>n)tg[1]=n-tg[0]-1}
 return{tg,mode,n}}
// substituição tática: a linha que ficou com gente de menos recebe alguém do banco no lugar de quem sobra
function rcSub45(t,P){if(M.demo||(M.subsN||[0,0])[t]>=5)return null;const B=M.bench2&&M.bench2[t];if(!B||!B.length)return null;
 if((M.period<=2?90:120)-curMin()<4)return null;
 const fp=M.tp[t].filter(p=>p.role!==0&&!p.off),cnt=[0,0,0,0];for(const p of fp)cnt[rcLine45(p)]++;
 const need=[1,2,3].find(l=>cnt[l]<P.tg[l-1]&&B.some(c=>POS_LINE[c.pos]===l));if(!need)return null;
 const extra=[3,2,1].filter(l=>l!==need&&cnt[l]>P.tg[l-1]);if(!extra.length)return null;
 const out=fp.filter(p=>extra.includes(rcLine45(p))&&p!==M.pro&&!(p===M.ctrl&&!M.spect&&t===0)).sort((a,b)=>(a.o*(a.cond??1))-(b.o*(b.cond??1)))[0];if(!out)return null;
 const bi=B.findIndex(c=>POS_LINE[c.pos]===need);const c=B.splice(bi,1)[0];const onm=out.nm;
 swapIn(out,c);out.npos=c.pos;out.cond=1-(c.fat||0)*.5;out.en=1;M.subsN[t]++;
 try{const op=out.pos;out.pos=c.pos;applyAttrs(out);out.pos=op}catch(e){}
 return{out:onm,inn:c.nm||''}}
// refaz as linhas: os mais defensivos de ofício atrás; cada linha em leque, mantendo quem é da esquerda na esquerda
function rcShape45(t,P){const fp=M.tp[t].filter(p=>p.role!==0&&!p.off);
 const ord=fp.slice().sort((a,b)=>rcNat45(a)-rcNat45(b)||a.role-b.role||a.bx-b.bx),lines={1:[],2:[],3:[]};
 ord.forEach((p,i)=>{const r=i<P.tg[0]?1:i<P.tg[0]+P.tg[1]?2:3;lines[r].push(p)});
 // o seu jogador (carreira) não muda de função: troca com alguém da linha dele
 const pro=M.pro&&M.pro.team===t?M.pro:null;
 if(pro){const now=[1,2,3].find(r=>lines[r].includes(pro));if(now!==pro.role&&lines[pro.role]&&lines[pro.role].length){const sw=lines[pro.role].slice().sort((a,b)=>Math.abs(rcNat45(a)-now)-Math.abs(rcNat45(b)-now))[0];
  lines[now][lines[now].indexOf(pro)]=sw;lines[pro.role][lines[pro.role].indexOf(sw)]=pro}}
 for(const r of[1,2,3]){const L=lines[r].sort((a,b)=>a.ky-b.ky),S=rcSlots45(r,L.length);
  L.forEach((p,i)=>{p.role=r;p.ky=S[i][0];p.bx=S[i][1];p.kx=r===1?(Math.abs(S[i][0]-.5)>.3?.2:.17):r===2?(Math.abs(S[i][0]-.5)>.3?.36:.33):.45})}
 const T=M.teams[t];if(T._sh45==null)T._sh45=T.shift||0;T.shift=T._sh45+(P.mode==='chase'?.03:P.mode==='hold'?-.06:-.035);
 const O=M.teams[t^1];if(O._sh45==null)O._sh45=O.shift||0;if(M.score[t^1]<=M.score[t]+1)O.shift=O._sh45+.025;
 return P.tg.join('-')}
function rcRun45(t){const P=rcPlan45(t);if(!P)return null;const sub=rcSub45(t,P),form=rcShape45(t,P);return{form,sub,mode:P.mode}}
{const _so=sendOff;sendOff=function(p){const tm=p.team;_so(p);try{
 if(typeof cineFull==='function'&&cineFull()&&!M.ffSub&&(M.speed||1)<=1){M.rc45q={t:tm,clk:M.time||0}}
 else{const R=rcRun45(tm);if(R&&!M.demo&&!M.ff){const nm=TEAMS[M.teams[tm].i].s;showMsg(t('rc45Msg',nm,R.form),true,2.6,R.sub?surname(R.sub.out||'')+' ⇄ '+surname(R.sub.inn||''):t('rc45M_'+R.mode))}}}catch(e){console.error(e)}}}
// com cenas: na bola parada seguinte o técnico aparece orientando (balão com o esquema), depois vem a troca
function rcCine45(Q){const tm=Q.t,R=rcRun45(tm);if(!R)return;const co=coachOf(tm),g=R.mode==='chase'?40:42;
 setP(co,g);co.say=t('rc45Say_'+R.mode,R.form);co.sayT=2.8;co.fx=tm?-.4:.4;co.fy=.9;co._view='f';
 const sb=R.sub?' · '+surname(R.sub.out||'')+' ⇄ '+surname(R.sub.inn||''):'';
 cineStart({kind:'coach',dur:2.6,cap:t('rc45Msg',TEAMS[M.teams[tm].i].s,R.form)+sb,capT:2.6,cam:{x:co.x,y:co.y-8,h:52,back:150,vw:120,lerp:.25},cut:true,run(dt,T){co.poseT+=0}})}
{const _st=step;step=function(dt){if(M&&M.rc45q&&!M.demo){const Q=M.rc45q;
  if(!M.cine&&!M.hold44&&!M.paused&&!M.intro&&(M.state==='restart'||M.state==='walk'||M.state==='setp')){M.rc45q=null;try{rcCine45(Q)}catch(e){console.error(e)}}
  else if(M.state==='play'&&(M.time||0)-Q.clk>3){M.rc45q=null;try{const R=rcRun45(Q.t);if(R)showMsg(t('rc45Msg',TEAMS[M.teams[Q.t].i].s,R.form),true,2.4,R.sub?surname(R.sub.out||'')+' ⇄ '+surname(R.sub.inn||''):t('rc45M_'+R.mode))}catch(e){}}}
 return _st(dt)}}
[['rc45Msg','{0} se reorganiza: {1}','{0} reorganise: {1}','{0} se reorganiza: {1}','{0} se réorganise : {1}','{0} si riorganizza: {1}','{0} stellt um: {1}'],
 ['rc45M_compact','Com um a menos: time compacto','A man down: staying compact','Con uno menos: equipo compacto','À dix : bloc compact','In dieci: squadra compatta','In Unterzahl: kompakt stehen'],
 ['rc45M_hold','Com um a menos: segurando o resultado','A man down: protecting the lead','Con uno menos: aguantando el resultado','À dix : on protège le score','In dieci: difendere il risultato','In Unterzahl: Ergebnis halten'],
 ['rc45M_chase','Com um a menos, mas indo para cima','A man down but still pushing','Con uno menos, pero al ataque','À dix, mais on attaque','In dieci, ma all’attacco','In Unterzahl, aber nach vorn'],
 ['rc45Say_compact','Fechem o meio! {0}','Close the middle! {0}','¡Cierren el medio! {0}','Fermez l’axe ! {0}','Chiudete il centro! {0}','Mitte zu! {0}'],
 ['rc45Say_hold','Segura! {0}','Hold it! {0}','¡Aguanten! {0}','On tient ! {0}','Tenete! {0}','Halten! {0}'],
 ['rc45Say_chase','Pra cima mesmo com dez! {0}','Push on, even with ten! {0}','¡Arriba aunque seamos diez! {0}','On y va, même à dix ! {0}','Avanti anche in dieci! {0}','Nach vorn, auch zu zehnt! {0}']
].forEach(a=>{if(!DICT[a[0]])K(...a)});

/* ================= 5. CÂMERA ATRÁS DO JOGADOR (CARREIRA DE JOGADOR) ================= */
// fica sempre atrás do seu jogador olhando para o gol que você ataca, desliza junto (sem tremer) e recua um pouco
// quando a bola está atrás de você. O direcional gira junto: para cima é sempre para o gol adversário.
// O botão amarelo sem a bola troca entre ficar atrás de você e ficar atrás da bola.
const BK45={x:0,y:0,eb:0,init:false,t:0,p:null,snap:false,on:false,live:false,d:1,fwd:0};
function bk45Usable(){return typeof pc!=='undefined'&&!!(M&&M.pro&&!M.demo)||CAM40.gen}
function bk45Focus(){if(!M)return null;
 if(CAM40.gen){const p=M.pro||M.tp[0].filter(q=>q.role===3).sort((a,b)=>Math.abs(a.ky-.5)-Math.abs(b.ky-.5))[0]||M.tp[0][9];return p||null}
 if(M.demo||!M.pro||M.cine||M.replay||(typeof RV!=='undefined'&&RV)||(typeof PH!=='undefined'&&PH)||M.view==='pens'||M.intro)return null;
 if(!['play','kickoff','restart','walk','setp','foul'].includes(M.state))return null;
 return M.pro}
function bk45Fb(){const c=S.camPrev;return c&&c!=='back'&&CAM_ORDER.includes(c)?c:'tv'}
function setupBack45(p,snap){const T=M.teams[p.team],d=T.dir,b=M.ball,now=performance.now(),dt=BK45.t?clamp((now-BK45.t)/1000,0,.1):.016;BK45.t=now;BK45.d=d;
 const onBall=!CAM40.gen&&S.camF==='ball',fx=onBall?b.x:p.x,fy=onBall?b.y:p.y*.8+b.y*.2;
 const behind=onBall?0:Math.max(0,(p.x-b.x)*d),eb=Math.min(behind*.42,170);
 if(snap||!BK45.init||!cam.init||Math.abs(BK45.d0-d)>0){BK45.x=fx;BK45.y=fy;BK45.eb=eb;BK45.init=true;cam.init=true;BK45.d0=d}
 else{const k=1-Math.exp(-dt*6.5),k2=1-Math.exp(-dt*3.2),k3=1-Math.exp(-dt*1.8);BK45.x+=(fx-BK45.x)*k;BK45.y+=(fy-BK45.y)*k2;BK45.eb+=(eb-BK45.eb)*k3}
 const back=(portrait?120:100)+BK45.eb,hz=(portrait?48:40)+BK45.eb*.3,ahead=portrait?220:180;
 cam.fxh=d;cam.fyh=0;cam.rx=0;cam.ry=d;cam.Cx=BK45.x-d*back;cam.Cy=BK45.y;cam.Cz=hz;
 const pm=Math.atan2(hz,back+ahead);cam.ca=Math.cos(pm);cam.sa=Math.sin(pm);
 const depP=back*cam.ca+hz*cam.sa,vw=(portrait?165:250)+BK45.eb*.7;cam.F=cw*depP/vw;cam.cy=ch*(portrait?.44:.42);
 cam.x=BK45.x+d*ahead;cam.ty=BK45.y}
function drawStadiumBack45(kits){const d=BK45.d,gx=d>0?W:0;
 const g=ctx.createLinearGradient(0,0,0,ch*.6);g.addColorStop(0,'#05070c');g.addColorStop(1,'#182234');ctx.fillStyle=g;ctx.fillRect(0,0,cw,ch);
 const hy=cam.cy-cam.F*cam.sa/cam.ca;ctx.fillStyle='#226235';ctx.fillRect(0,Math.max(0,hy),cw,ch);
 const pat=crowdTexture(kits);pat.setTransform(new DOMMatrix([.7,0,0,.7,0,0]));
 for(let i=7;i>=0;i--){const z0=i*9,z1=z0+11,e=gx+d*(70+i*16);
  for(const q of[[[e,-420,z0],[e,H+420,z0],[e,H+420,z1],[e,-420,z1]],[[-300,-70-i*16,z0],[W+300,-70-i*16,z0],[W+300,-70-i*16,z1],[-300,-70-i*16,z1]],[[-300,H+70+i*16,z0],[W+300,H+70+i*16,z0],[W+300,H+70+i*16,z1],[-300,H+70+i*16,z1]]]){
   poly(q);ctx.fillStyle=pat;ctx.fill();ctx.fillStyle='rgba(0,0,0,'+(.05*i)+')';ctx.fill()}}
 const ads=[['#1a3d8f','SOCCERGAME'],['#111','SOCCERGAME'],['#0b8a3e','GOL!']];
 for(let i=0;i<9;i++){const y0=-110+i*100,a=ads[i%3],ex=gx+d*48;poly([[ex,y0,0],[ex,y0+96,0],[ex,y0+96,9],[ex,y0,9]]);ctx.fillStyle=a[0];ctx.fill();
  const q=proj(ex,y0+48,4.5);if(q){ctx.fillStyle='#fff';ctx.font=`800 ${Math.max(6,q[2]*6.2)}px 'Barlow Condensed',sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(a[1],q[0],q[1])}}
 for(const yy of[-14,H+14])for(let i=0;i<13;i++){const x0=-60+i*100,a=ads[i%3];poly([[x0,yy,0],[x0+98,yy,0],[x0+98,yy,9],[x0,yy,9]]);ctx.fillStyle=a[0];ctx.fill()}
 ctx.textBaseline='alphabetic'}
// bola fora da tela (atrás da câmera ou no canto): seta na borda apontando para ela
function bk45Ball(){const b=M.ball;if(!b)return;const q=proj(b.x,b.y,b.z||0),m=30;
 if(q&&q[0]>m&&q[0]<cw-m&&q[1]>m+30&&q[1]<ch-m)return;
 const c=camSp(b.x,b.y,b.z||0);let vx,vy;if(q&&c[2]>8){vx=q[0]-cw/2;vy=q[1]-ch/2}else{vx=c[0]*.6;vy=Math.max(120,Math.abs(c[2])*2)}
 const n=hyp(vx,vy)||1;vx/=n;vy/=n;const hw=cw/2-m-sa.l,hh=ch/2-m-12;const k=Math.min(Math.abs(vx)>1e-3?hw/Math.abs(vx):1e9,Math.abs(vy)>1e-3?hh/Math.abs(vy):1e9);
 const x=cw/2+vx*k,y=ch/2+vy*k;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.save();ctx.translate(x,y);
 ctx.fillStyle='rgba(8,12,20,.72)';ctx.beginPath();ctx.arc(0,0,15,0,7);ctx.fill();
 const im=typeof ball44==='function'?ball44(32):null;if(im)ctx.drawImage(im,-9,-9,18,18);else{ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,8,0,7);ctx.fill()}
 ctx.rotate(Math.atan2(vy,vx));ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.moveTo(24,0);ctx.lineTo(16,-6);ctx.lineTo(16,6);ctx.closePath();ctx.fill();ctx.restore()}
{const _ss=setupSetCam;setupSetCam=function(){if(BK45.on)return setupBack45(BK45.p,BK45.snap);return _ss()}}
{const _sd=drawStadiumSet;drawStadiumSet=function(k){if(BK45.on)return drawStadiumBack45(k);return _sd(k)}}
{const _rt=renderTV;renderTV=function(sc,mode,clean){if(mode!=='back')return _rt(sc,mode,clean);BK45.on=true;try{return _rt(sc,'set',clean)}finally{BK45.on=false}}}
{const _ds=drawScene;drawScene=function(sc,mode,clean){if(mode==='back'){const f=bk45Focus();
  if(f){BK45.p=f;BK45.snap=!!sc.snap||CAM40.gen;if(!CAM40.gen)BK45.live=true;const r=_ds(sc,'back',clean);if(!clean&&!CAM40.gen)try{bk45Ball()}catch(e){}return r}
  mode=bk45Fb()}
 if(!CAM40.gen&&M&&!M.demo&&mode!=='back')BK45.live=false;return _ds(sc,mode,clean)}}
// direcional e teclado giram junto com a câmera
{const _ri=readInput;readInput=function(){_ri();try{if(BK45.live&&S.cam==='back'){const d=BK45.d;I.wx=-I.sy*d;I.wy=I.sx*d}}catch(e){}}}
// a câmera só aparece na lista dentro da carreira de jogador (partida com o seu jogador ou hub da carreira)
function bk45Sync(){const want=(M&&!M.demo&&!!M.pro)||(typeof HB!=='undefined'&&HB.k==='pc'&&!(M&&!M.demo&&!M.pro));const i=CAM_ORDER.indexOf('back');
 if(want&&i<0){CAM_ORDER.unshift('back');CAM40.key=null}else if(!want&&i>=0){CAM_ORDER.splice(i,1);CAM40.key=null}}
{const _cl=camList;camList=function(act,cur){bk45Sync();return _cl(act,cur)}}
{const _cs=camShots;camShots=function(){bk45Sync();if(CAM_ORDER.includes('back')&&CAM40.shots&&!CAM40.shots.back)CAM40.key=null;return _cs()}}
{const _ci=camIcon;camIcon=function(c){if(c==='back')return'<svg viewBox="0 0 64 46" aria-hidden="true"><path d="M10 44l14-30h16l14 30z" fill="#2f8a47"/><rect x="27" y="10" width="10" height="5" fill="#fff" opacity=".85"/><circle cx="32" cy="30" r="5" fill="#ffd23f"/><path d="M27 44c0-6 2-9 5-9s5 3 5 9z" fill="#ffd23f"/></svg>';return _ci(c)}}
// guarda a última câmera "normal" para os jogos sem o seu jogador (amistoso, técnico, etc.)
{const _pc=ACT.pcam;ACT.pcam=(v,el)=>{if(v&&v!=='back')S.camPrev=v;if(v==='back'&&!S.camF)S.camF='player';BK45.init=false;return _pc(v,el)}}
{const _op=ACT.opt;ACT.opt=v=>{try{const[k,x]=String(v).split(':');if(k==='cam'&&x!=='back')S.camPrev=x;if(k==='cam')BK45.init=false}catch(e){}return _op(v)}}
// partida sem o seu jogador com a câmera atrás do jogador salva: usa a anterior
{const _nm=newMatch;newMatch=function(...a){const m=_nm(...a);try{BK45.init=false;BK45.live=false;bk45Sync()}catch(e){}return m}}
[['cam_back','Atrás do jogador','Behind the player','Detrás del jugador','Derrière le joueur','Dietro il giocatore','Hinter dem Spieler'],
 ['camd_back','Fixa atrás de você, olhando para o gol adversário. Só na carreira de jogador.','Locked behind you, facing the goal you attack. Player career only.','Fija detrás de ti, mirando a la portería rival. Solo en la carrera de jugador.','Fixée derrière vous, face au but adverse. Carrière joueur uniquement.','Fissa dietro di te, verso la porta avversaria. Solo carriera giocatore.','Fest hinter dir, Blick aufs gegnerische Tor. Nur Spielerkarriere.']
].forEach(a=>{if(!DICT[a[0]])K(...a)});

/* ================= 6. PROPOSTAS COM DINHEIRO DE VERDADE ================= */
// quanto cada clube consegue pagar numa contratação (valores de mercado reais: os gigantes chegam a ~200 mi,
// um médio da Premier a 40–55 mi, um médio da Liga Portuguesa ou Holandesa a ~20 mi, a 2ª divisão a poucos milhões)
const LGM45={pl:55,ll:30,it:32,de:34,l1:24,pt:22,nl:20,ch:18,ll2:6,de2:7,l2:5,it2:6,nl2:4,ot:20};
function cap45(c){const T=TEAMS[c];if(!T)return 0;const lg=lgOf(c);let v=(LGM45[lg]??8)*Math.exp(((T.r||70)-80)*.165);
 if((T.r||70)>=86&&lg!=='pl')v*=lg==='l1'?2.1:1.6;return Math.round(v*10)*1e5}
// preço de mercado: o valor do jogo dispara no topo (um 99 valeria 600 mi); ninguém paga isso — o teto real é ~210 mi
function mp45(v){return Math.min(2.1e8,v<=1e8?v:1e8+(v-1e8)*.45)}
const r5=x=>Math.max(1e5,Math.round(x/1e5)*1e5);
function meOvr45(w){try{return Math.floor(w.pl.me.o)}catch(e){return 70}}
// quem pode contratar: precisa ter o dinheiro e, para os muito bons, ser um clube grande
function canBuy45(w,c,mp,mult){if(c==null||!TEAMS[c])return false;const r=TEAMS[c].r||70,ovr=meOvr45(w);
 if(ovr>=86&&r<85)return false;if(ovr>=83&&r<80)return false;return cap45(c)>=mp*(mult||.9)}
function canLoan45(w,c,mp){const r=(TEAMS[c]&&TEAMS[c].r)||70,ovr=meOvr45(w);if(ovr>=86&&r<82)return false;if(ovr>=82&&r<77)return false;return cap45(c)>=mp*.2}
function buyFee45(c,mp,lo,hi){return r5(Math.min(cap45(c)*(.9+rnd()*.1),mp*(lo+rnd()*(hi-lo))))}
function loanFee45(c,mp){return r5(clamp(mp*.05,1e5,cap45(c)*.12))}
function gap45(w,c){try{return Math.floor(w.pl.me.o)-lineAvg(w,c)}catch(e){return-9}}
// troca uma proposta irreal por outra de um clube que pode pagar (ou some, se ninguém puder)
function fixBuys45(w,prev,listed,wasNull){const L=pc.offers;if(!L)return;const me=w.pl.me.c,mp=mp45(pvalue(w,'me')),mine=clubStr(w,me),seen=new Set(L.filter(o=>prev.has(o)).map(o=>o.c)),out=[];
 for(const o of L){if(prev.has(o)||o.sp45){out.push(o);seen.add(o.c);continue}let c=o.c;
  // além do dinheiro, o clube precisa querer você: alguém que entraria no time (jovem promissor pode vir de mais longe)
  const gmin=(w.pl.me.a||25)<=20?-8:-4;
  if(!canBuy45(w,c,mp)||seen.has(c)||gap45(w,c)<gmin){const pool=ALLC.filter(x=>x!==me&&!seen.has(x)&&canBuy45(w,x,mp)&&gap45(w,x)>=Math.max(gmin,-3)&&clubStr(w,x)>=mine-(listed?12:1));c=pool.length?pool[(rnd()*pool.length)|0]:null}
  if(c==null)continue;seen.add(c);out.push({...o,c,fee:buyFee45(c,mp,listed?.85:.95,listed?1.1:1.2)})}
 pc.offers=out.length||!wasNull?out:null}
function fixLoans45(w,prev){const L=pc.loanOff;if(!L)return;const me=w.pl.me.c,mp=mp45(pvalue(w,'me')),seen=new Set(L.filter(o=>prev.has(o)).map(o=>o.c)),out=[];
 for(const o of L){if(prev.has(o)){out.push(o);continue}let c=o.c;
  if(!canLoan45(w,c,mp)||seen.has(c)||gap45(w,c)<-3){const pool=ALLC.filter(x=>x!==me&&!seen.has(x)&&canLoan45(w,x,mp)&&gap45(w,x)>=-2);c=pool.length?pool[(rnd()*pool.length)|0]:null}
  if(c==null)continue;seen.add(c);out.push({...o,c,fee:loanFee45(c,mp)})}
 pc.loanOff=out}
{const _mo=makeOffers;makeOffers=function(w,avg){const prev=new Set(pc&&pc.offers||[]),wn=!(pc&&pc.offers);const r=_mo(w,avg);try{if(pc&&pc.lg)fixBuys45(w,prev,false,wn)}catch(e){console.error(e)}return r}}
{const _ln=lnOffers;lnOffers=function(L,force){const pb=new Set(pc&&pc.offers||[]),pl=new Set(pc&&pc.loanOff||[]),wn=!(pc&&pc.offers);const r=_ln(L,force);
 try{if(pc&&pc.lg){const w=L.w;fixBuys45(w,pb,true,wn);fixLoans45(w,pl)}}catch(e){console.error(e)}return r}}
// proposta irrecusável sem estar na lista: rara (no máximo uma por meia temporada), vem de um clube maior que
// quer muito você e oferece bem acima do preço — o seu clube aceita negociar e a decisão fica com você
function sp45Week(L){if(!pc||pc.move||pc.loan||pc.saleList||pc.loanList||L.done)return;const w=L.w,d=w.pl.me,today=hubToday(L),wk=wkOf(today);
 if(pc.sp45w===wk)return;pc.sp45w=wk;const half=L.season+(today>=`${L.season+1}-01-01`?'b':'a');if(pc.sp45h===half)return;
 if(pc.joinD&&today<isoAdd(pc.joinD,35))return;const s=d.s||[0],gp=s[0]||0,avg=gp?s[5]/gp:6;if(gp<4)return;
 let p=.008+(avg>=7.6?.03:avg>=7.2?.018:avg>=6.9?.008:0);if(rnd()>=p)return;
 const me=d.c,v=pvalue(w,'me'),mp=mp45(v),mine=clubStr(w,me);
 const pool=ALLC.filter(c=>c!==me&&canBuy45(w,c,mp,mp>1.5e8?.9:1.25)&&gap45(w,c)>=0&&clubStr(w,c)>=mine-2&&!(pc.offers||[]).some(o=>o.c===c));if(!pool.length)return;
 pool.sort((a,b)=>(TEAMS[b].r||0)-(TEAMS[a].r||0)+(rnd()-.5)*6);const c=pool[0],fee=r5(Math.min(cap45(c)*(.92+rnd()*.08),mp*(1.3+rnd()*.3)));
 if(fee<mp*1.2&&fee<1.8e8)return;
 pc.sp45h=half;pc.offers=(pc.offers||[]).concat([{c,fee,sp45:true}]).slice(-4);
 addNews(L,'nSp45',tn(c),money(fee),esc(pc.name),tn(me));mailAdd(L,'sp45',tn(c),money(fee),tn(me));persist()}
{const _r=renderHub;renderHub=function(...a){try{const C=hctx();if(C&&C.k==='pc'&&pc&&pc.lg&&!C.L.done)sp45Week(C.L)}catch(e){console.error(e)}return _r(...a)}}
// na aba de propostas: selo de "proposta especial"
{const _of=TABF.offers;TABF.offers=C=>{const r=_of(C);try{if(C.k==='pc'&&pc&&r&&r.b)(pc.offers||[]).forEach((o,i)=>{if(!o.sp45)return;
  r.b=r.b.replace(new RegExp(`(<button class="of2r[^"]*)(" data-act="of2Tap" data-v="o:${i}">[\\s\\S]*?<span class="of2k[^"]*">)[^<]*(</span>)`),`$1 sp45$2${t('sp45Tag')}$3`)})}catch(e){console.error(e)}return r}}
[['sp45Tag','Especial','Special','Especial','Spéciale','Speciale','Spezial'],
 ['nSp45','{0} oferece {1} por {2} e o {3} aceita negociar','{0} bid {1} for {2} and {3} are willing to sell','{0} ofrece {1} por {2} y el {3} acepta negociar','{0} offre {1} pour {2}, {3} accepte de négocier','{0} offre {1} per {2} e il {3} apre alla cessione','{0} bietet {1} für {2}, {3} ist verhandlungsbereit'],
 ['mT_sp45','Proposta especial do {0}','Special offer from {0}','Oferta especial del {0}','Offre spéciale de {0}','Offerta speciale del {0}','Sonderangebot von {0}'],
 ['mB_sp45','O {0} quer muito contar com você e ofereceu {1}, bem acima do seu preço. O {2} aceitou negociar: a decisão é sua, na aba Propostas.','{0} really want you and bid {1}, well above your price. {2} are willing to sell: it is your call, in the Offers tab.','El {0} te quiere de verdad y ofreció {1}, muy por encima de tu precio. El {2} acepta negociar: la decisión es tuya, en la pestaña Ofertas.','{0} vous veut vraiment et offre {1}, bien au-dessus de votre prix. {2} accepte de négocier : à vous de décider, onglet Offres.','Il {0} ti vuole davvero e offre {1}, ben sopra il tuo prezzo. Il {2} apre alla cessione: decidi tu, nella scheda Offerte.','{0} will dich unbedingt und bietet {1}, weit über deinem Preis. {2} ist verhandlungsbereit: Du entscheidest im Tab Angebote.']
].forEach(a=>{if(!DICT[a[0]])K(...a)});
