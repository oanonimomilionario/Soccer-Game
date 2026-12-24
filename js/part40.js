// SoccerGame — parte 40: jogo mais leve e fluido, bola que não sai pela linha de fundo sem motivo, passes e chutes mais fortes,
// botão amarelo sempre na tela e câmeras novas com foto prévia de cada visão.

/* ================= textos ================= */
[['cam_wide','Ampla','Wide','Amplia','Large','Ampia','Weit'],
 ['cam_pro','Dinâmica','Dynamic','Dinámica','Dynamique','Dinamica','Dynamisch'],
 ['cam_tele','Tele','Telephoto','Tele','Télé','Tele','Tele'],
 ['cam_low','Beira do campo','Pitchside','Pie de campo','Bord du terrain','Bordo campo','Spielfeldrand'],
 ['camd_wide','Lateral, de longe: o campo quase todo na tela','Side-on from far away: almost the whole pitch on screen','Lateral, desde lejos: casi todo el campo','De côté, de loin : presque tout le terrain','Laterale, da lontano: quasi tutto il campo','Seitlich, von weit weg: fast das ganze Feld'],
 ['camd_pro','Mais baixa e perto, segue o lance com emoção','Lower and closer, follows the play with energy','Más baja y cerca, sigue la jugada con emoción','Plus basse et proche, suit l’action','Più bassa e vicina, segue l’azione','Tiefer und näher, folgt dem Spielzug'],
 ['camd_tele','Bem de longe com zoom: perspectiva achatada de TV','Far away with zoom: flat TV perspective','Muy lejos con zoom: perspectiva plana de TV','De très loin avec zoom : perspective TV aplatie','Da lontano con zoom: prospettiva TV piatta','Weit weg mit Zoom: flache TV-Perspektive'],
 ['camd_low','Rente ao gramado, do lado do campo','Close to the grass, from the side of the pitch','A ras de césped, desde la banda','Au ras de la pelouse, depuis le bord','Raso erba, dal lato del campo','Knapp über dem Rasen, vom Spielfeldrand'],
 ['cam40T','Câmeras','Cameras','Cámaras','Caméras','Telecamere','Kameras'],
 ['cam40Now','Em uso','In use','En uso','Active','In uso','Aktiv'],
 ['cam40Hint','A foto mostra como fica a partida em cada câmera.','The picture shows how the match looks with each camera.','La foto muestra cómo se ve el partido con cada cámara.','L’image montre le match avec chaque caméra.','La foto mostra la partita con ogni telecamera.','Das Bild zeigt das Spiel mit jeder Kamera.']
].forEach(a=>{if(!DICT[a[0]])K(...a)});

/* ================= 1. DESEMPENHO ================= */
// 1a. o jogo de fundo dos menus fica parado: desenha uma vez (e de novo só quando a tela muda de tamanho) e não simula mais nada
const uiCovers=()=>{try{return ui.classList.contains('on')&&!!ui.firstElementChild}catch(e){return false}};
{const _st=step;step=function(dt){if(M&&M.demo&&!RV&&uiCovers())return;return _st(dt)}}
{const _ds=drawScene;drawScene=function(sc,mode,clean){if(typeof M!=='undefined'&&M&&M.demo&&!RV&&!CAM40.gen&&typeof BG_F!=='undefined'&&!BG_F&&uiCovers())return;return _ds(sc,mode,clean)}}
// 1b. celulares de 90/120 Hz: a partida desenha no máximo 60 vezes por segundo (o resto é calor e bateria)
let F40_LAST=0;const F40_IV=1000/60;
{const _f=frame;frame=function(now){const el=now-F40_LAST;if(F40_LAST&&el<13){requestAnimationFrame(frame);return}F40_LAST=el>40||!F40_LAST?now:F40_LAST+F40_IV*Math.max(1,Math.round(el/F40_IV));return _f(now)}}
// 1c. resolução: se a partida passar de ~19 ms por quadro, a imagem baixa um pouco sozinha (antes só baixava acima de 27 ms)
(function dpr40(){let ft=[],last=0;const f=t=>{const live=typeof M!=='undefined'&&M&&!M.demo&&!M.paused&&!document.hidden&&M.state==='play';
 if(live&&last){const d=t-last;if(d<250)ft.push(d);if(ft.length>=150){ft.sort((a,b)=>a-b);const med=ft[75];ft=[];
  if(med>19&&typeof DPR_CAP!=='undefined'&&DPR_CAP>1.05&&(devicePixelRatio||1)>1){DPR_CAP=Math.max(1,Math.round((Math.min(DPR_CAP,devicePixelRatio)-.25)*100)/100);try{localStorage.setItem('sg.dprcap',DPR_CAP)}catch(e){}try{resize()}catch(e){}}}}else if(!live)ft=[];
 last=t;requestAnimationFrame(f)};requestAnimationFrame(f)})();
// 1d. desenho das chuteiras: o padrão de cada modelo vira uma imagem pronta (antes eram ~800 círculos desenhados a cada quadro)
const BPC=new Map();
function bootPatImg(D){let c=BPC.get(D);if(c)return c;c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');g.scale(96/112,96/112);g.translate(6,6);
 for(const k of D.pats)for(const s of(BP[k]?BP[k](D):[])){g.globalAlpha=s.o||1;
  if(s.g){const gr=g.createLinearGradient(0,0,100,0);gr.addColorStop(.15,D.c1);gr.addColorStop(.9,D.c2);g.fillStyle=gr;g.fillRect(-5,-5,112,112)}
  else if(s.c){g.fillStyle=s.f;g.beginPath();g.arc(s.c[0],s.c[1],s.c[2],0,7);g.fill()}
  else{g.fillStyle=s.f;g.beginPath();s.p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()}}
 g.globalAlpha=1;BPC.set(D,c);return c}
bootPatCanvas=function(D){try{ctx.drawImage(bootPatImg(D),-6,-6,112,112)}catch(e){}};

/* ================= 2. LANCES COM LÓGICA: A BOLA NÃO SAI PELA LINHA DE FUNDO SEM MOTIVO ================= */
// distância que a bola percorre (mesma física do jogo: voo, quiques e rolagem)
function ballTravel(sp,vz){let vx=sp,v=vz>0?vz:0,z=v>0?.5:0,x=0;const dt=1/60;
 for(let i=0;i<1200;i++){x+=vx*dt;if(z>0||v>0){v-=G*dt;z+=v*dt;vx*=1-.1*dt;if(z<=0){z=0;if(v<-60){v=-v*.42;vx*=.82}else v=0}}else{vx*=Math.max(0,1-dt);if(vx<4)break}}return x}
const K40={on:true,cut:0,tot:0};
function kickGuard(p,tx,ty,sp,vz,kind){const b=M.ball,a=Math.atan2(ty-b.y,tx-b.x),ca=Math.cos(a),sa=Math.sin(a),D=ballTravel(sp,vz);
 let lim=D;const mx=30,my=10;
 if(ca>.02)lim=Math.min(lim,(W-mx-b.x)/ca);else if(ca<-.02)lim=Math.min(lim,(mx-b.x)/ca);
 if(sa>.02)lim=Math.min(lim,(H-my-b.y)/sa);else if(sa<-.02)lim=Math.min(lim,(my-b.y)/sa);
 if(lim>=D-1||lim<20)return null;
 let lo=.3,hi=1;for(let i=0;i<9;i++){const k=(lo+hi)/2;if(ballTravel(sp*k,vz*k)>lim)hi=k;else lo=k}
 return lo}
// tiro de meta, chutão e afastamento procuram um companheiro lá na frente (ou o lado do campo) em vez de chutar a esmo
function smartClear(p){const T=M.teams[p.team],d=T.dir,b=M.ball;let best=null,bs=-1e9;
 for(const q of M.tp[p.team]){if(q===p||q.role===0||q.off)continue;const fw=(q.x-b.x)*d,dd=hyp(q.x-b.x,q.y-b.y);if(fw<60||dd<140||dd>500)continue;
  const nd=typeof nearestOppDist==='function'?nearestOppDist(q):60,s=fw/120+Math.min(nd,70)/30+(q.role===3?.6:0)-Math.abs(q.y-H/2)/700+rnd()*.6;if(s>bs){bs=s;best=q}}
 if(best){const tx=clamp(best.x+d*25,40,W-40),ty=clamp(best.y,30,H-30),dd=hyp(tx-b.x,ty-b.y),sp=passSpeed(dd,true),vz=G*(dd/sp*.9)/2;return{tx,ty,sp,vz,q:best}}
 const tx=clamp(b.x+d*300,60,W-60),ty=b.y<H/2?110:H-110,dd=hyp(tx-b.x,ty-b.y),sp=passSpeed(dd,true);return{tx,ty,sp,vz:G*(dd/sp*.9)/2,q:null}}
// passes e chutes com mais força (a física e as previsões da IA usam a mesma velocidade, então os lances continuam certos)
{const _ps=passSpeed;passSpeed=function(d,lob){const v=_ps(d,lob);return lob?Math.min(500,v*1.1):Math.min(560,v*1.18)}}
{const _k=kickAt;kickAt=function(p,tx,ty,sp,vz,err,kind){let q=null;
 try{if(M&&M.ball&&K40.on){const user=!M.demo&&(p===M.ctrl||(M.pro&&p===M.pro)),st=M.state;
  if(kind==='shot')sp*=1.15;
  else{if(kind==='clear'&&!user&&st==='play'){const r=smartClear(p);if(r){tx=r.tx;ty=r.ty;sp=r.sp;vz=r.vz;err=Math.min(err,.07);q=r.q}}
   if(st!=='pens'){K40.tot++;const k=kickGuard(p,tx,ty,sp,vz,kind);if(k!=null&&k<.995){sp*=k;vz*=k;K40.cut++}}}}}catch(e){}
 const r=_k(p,tx,ty,sp,vz,err,kind);if(q)try{M.ball.intended=q;q.rcv={x:tx,y:ty,lead:false}}catch(e){}return r}}

/* ================= 3. BOTÃO AMARELO SEMPRE NA TELA ================= */
// com a bola: enfiada; sem a bola (inclusive na carreira de jogador): troca a câmera entre a bola e o seu jogador
{const _cb=camBtnMode;camBtnMode=function(){if(!M||M.demo||M.view==='pens')return false;if(M.pro)return M.ball.owner!==M.pro;return _cb()}}

/* ================= 4. CÂMERAS: MAIS OPÇÕES E FOTO PRÉVIA ================= */
Object.assign(CAMS,{wide:{h:340,back:600,vw:800},pro:{h:185,back:300,vw:450},tele:{h:420,back:1100,vw:600},low:{h:80,back:170,vw:470}});
for(const c of['wide','pro','tele','low'])if(!CAM_ORDER.includes(c))CAM_ORDER.splice(c==='wide'?3:c==='pro'?2:CAM_ORDER.length,0,c);
// ordem: Torcida, Próxima, Dinâmica, Alta, Ampla, Aérea, Tele, Beira do campo
{const want=['tv','close','pro','high','wide','aerial','tele','low'];CAM_ORDER.sort((a,b)=>want.indexOf(a)-want.indexOf(b))}
{const _ci=camIcon;camIcon=function(c){if(['wide','pro','tele','low'].includes(c))return _ci(c==='wide'||c==='tele'?'high':'close');return _ci(c)}}
const CAM40={gen:false,shots:{},key:null};
// fotografa a cena atual em cada câmera (tudo num passo só: a tela não pisca) e guarda para as próximas vezes
function camShots(){const key=M?(M.demo?'demo':'m')+':'+(M.teams?M.teams[0].i+'-'+M.teams[1].i:''):'';if(CAM40.key===key&&Object.keys(CAM40.shots).length)return CAM40.shots;
 if(!M)return{};const keep={...cam},wasDemo=M.demo;const out={};CAM40.gen=true;M.demo=false;
 try{const sc=liveScene();for(const c of CAM_ORDER){try{cam.init=false;if(typeof BG_F!=='undefined')BG_F=true;const s2={...sc,snap:true};drawScene(s2,c,true);out[c]=thumbOf(cv,300)}catch(e){}}}catch(e){console.error(e)}
 finally{CAM40.gen=false;M.demo=wasDemo;Object.assign(cam,keep);try{if(typeof BG_F!=='undefined')BG_F=true;if(!wasDemo)drawScene({...liveScene(),snap:false},S.cam,false)}catch(e){}}
 CAM40.key=key;CAM40.shots=out;return out}
function camList(act,cur){const v=c=>act==='opt'?'cam:'+c:c;
 return`<div class="cm4l" data-cact="${act}">${CAM_ORDER.map(c=>`<button class="cm4i ${c===cur?'sel':''}" data-act="${act}" data-v="${v(c)}" data-cam="${c}"><span class="cm4p"><img alt="" data-cp="${c}"><i class="cm4h">${camIcon(c)}</i>${c===cur?`<em class="cm4on">✓ ${t('cam40Now')}</em>`:''}</span><b>${t('cam_'+c)}</b><small>${t('camd_'+c)}</small></button>`).join('')}</div><p class="note cm4n">${t('cam40Hint')}</p>`}
function camFill(){const imgs=document.querySelectorAll('.cm4l img[data-cp]');if(!imgs.length)return;requestAnimationFrame(()=>{let S_={};try{S_=camShots()}catch(e){}
 for(const im of document.querySelectorAll('.cm4l img[data-cp]')){const u=S_[im.dataset.cp];if(u){im.src=u;im.closest('.cm4p').classList.add('ok')}}})}
// menu de pausa da partida: a lista nova no lugar dos botões de câmera
{const _cc=camChips;camChips=function(cur,act){if(act==='pcam')return camList('pcam',cur);return _cc(cur,act)}}
{const _pm=pauseMenu;pauseMenu=function(...a){const r=_pm(...a);try{camFill()}catch(e){}return r}}
// escolher uma câmera na pausa só marca a escolhida (sem refazer a tela)
{const _pc=ACT.pcam;ACT.pcam=(v,el)=>{_pc(v,el);try{document.querySelectorAll('.cm4l .cm4i').forEach(b=>{const on=b.dataset.cam===v;b.classList.toggle('sel',on);const sp=b.querySelector('.cm4p');const e=sp.querySelector('.cm4on');if(on&&!e)sp.insertAdjacentHTML('beforeend',`<em class="cm4on">✓ ${t('cam40Now')}</em>`);else if(!on&&e)e.remove()})}catch(e){}}}
// tela de Opções → Câmera
{const _s=scr;scr=function(html,opt){if(typeof html==='string'&&html.includes('class="camg"')){html=html.replace(/<div class="camg">[\s\S]*?<\/div><p class="note">[^<]*<\/p>/,camList('opt',S.cam))}const r=_s(html,opt);try{if(ui.querySelector('.cm4l'))camFill()}catch(e){}return r}}
// 1e. textos na camisa (números e nomes): tamanhos de fonte arredondados → o celular reaproveita as letras já desenhadas
try{const P=CanvasRenderingContext2D.prototype,fd=Object.getOwnPropertyDescriptor(P,'font');if(fd&&fd.set&&typeof ctx!=='undefined'){const FQ=new Map();
 Object.defineProperty(ctx,'font',{configurable:true,get(){return fd.get.call(this)},set(v){let q=FQ.get(v);if(q===undefined){q=String(v).replace(/(\d+(?:\.\d+)?)px/,(m,n)=>{const x=+n;return(x<8?Math.round(x*2)/2:Math.round(x))+'px'});if(FQ.size<4000)FQ.set(v,q)}fd.set.call(this,q)}})}}catch(e){}
