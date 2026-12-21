// SoccerGame — ajustes da carreira de jogador: treino no botão principal, assistir jogos fora da lista
// (com 3×, formações na pausa e "simular até o fim"), jogador "sem clube" até escolher, boneco do treino igual ao da partida.

/* ---------- treino no mesmo botão de ir para o jogo ---------- */
{const _nm=nextMatchPanel;nextMatchPanel=function(C){let h=_nm(C);if(C.k!=='pc'||!pc)return h;const a=trAvail(C);
 if(a&&!a.done&&ccStat()!=='out'){h=h.replace(/<button class="btn trb"[\s\S]*?<\/button>/,'');const today=hubToday(C.L)>=a.d;
  h=h.replace(/<button class="btn p big" data-act="hplay"[\s\S]*?<\/button>/,btn(t('trBtn'),'trGo',{cls:'p big',ico:'train',sub:today?t('trNow'):t('trSub',fmtD(a.d,{weekday:'short',day:'numeric',month:'short'})),af:true}))}
 // fora dos relacionados: dá para assistir o jogo
 if(ccStat()==='out'&&fixtureOf(C.L,C.club)&&!h.includes('data-act="watchOut"'))h=h.replace(/<button[^>]*data-act="hsim"/,m=>btn(t('watchOut'),'watchOut',{cls:'p big',ico:'play',sub:t('watchOutSub')})+m);
 return h}}
ACT.trGo=()=>{const C=hctx(),a=trAvail(C);if(!a||a.done){ACT.hplay();return}if(hubToday(C.L)<a.d){ACT.advGo();return}ACT.trOpen()};
// Champions/Europa/Conference/Copa fora da lista também
{const _p=clMatchPanel;clMatchPanel=function(C,cm){let h=_p(C,cm);if(C.k==='pc'&&ccStat()==='out'&&!h.includes('watchOutCl'))h=h.replace(/<button[^>]*data-act="clSim"/,m=>btn(t('watchOut'),'watchOutCl',{cls:'p big',ico:'play',sub:t('watchOutSub')})+m);return h}}
function watchAs(fn){const o=ccStat;HB.watchOut=true;ccStat=()=>'watch';try{fn()}finally{ccStat=o;HB.watchOut=false}}
ACT.watchOut=()=>watchAs(()=>ACT.hplay());
ACT.watchOutCl=()=>watchAs(()=>ACT.clPlay());
{const _pm=playMatch;playMatch=function(a,b,opt,onEnd){if(HB.watchOut&&opt){const C=hctx(),w=C&&C.w;HB.watchOut=false;const ids=(opt.lu0||[]).map(c=>c&&c.id).filter(x=>x!=null&&x!=='me');
  const lu0=(opt.lu0||[]).filter(c=>c&&c.id!=='me');opt={...opt,lu0:lu0.length===11?lu0:opt.lu0,proId:null,start:null,spect:true,bench0:w?clubIds(w,C.club).filter(id=>id!=='me'&&!ids.includes(id)).slice(0,5).map(id=>pcard(w,id)):opt.bench0}}
 return _pm(a,b,opt,onEnd)}}
// assistindo: botão de simular até o fim (com resultado, estatísticas e melhores lances no final)
{const _su=spdUI;spdUI=function(){_su();let f=$('ffb');const s=$('spd');if(!f&&s){f=document.createElement('button');f.id='ffb';f.className=s.className;f.dataset.act='ffSim';f.textContent='⏭';f.title=t('bnSim');s.after(f)}
 if(f)f.hidden=!(M&&M.spect&&!M.demo&&!M.ff)}}
ACT.ffSim=()=>{if(M&&M.spect&&!M.ff){M.paused=false;fastSim()}};

/* ---------- criar jogador: preto e "sem clube" até escolher um clube ---------- */
{const _c=ACT.pcCreate;ACT.pcCreate=(...a)=>{PCF.picked=false;return _c(...a)}}
{const _cs=pcClubScreen;pcClubScreen=function(){_cs();if(PCF.mode==='edit'||PCF.picked)return;
 const b=document.querySelector('#ui .pcard .bust');if(b)b.outerHTML=bustSVG(pcLook(),NOCLUB_KIT,58);
 const cur=document.querySelector('#ui .pkcur .lgbig');if(cur)cur.innerHTML=`<span class="cr nocl"></span><b>${t('noClub')}</b><small>${t('pickClubFirst')}</small>`;
 document.querySelectorAll('#ui .pi.sel').forEach(x=>x.classList.remove('sel'));
 document.querySelectorAll('#ui .pcard .pinfo small').forEach(x=>{if(/·/.test(x.textContent)&&x.querySelector('.cr,img'))x.innerHTML=`<span class="note">${t('noClub')}</span>`})}}
{const _p=ACT.pcClubPick;ACT.pcClubPick=()=>{_p();if(PICK){const cb=PICK.cb;PICK.cb=i=>{PCF.picked=true;cb(i)};if(!PCF.picked)PICK.sel=null}}}
{const _p=ACT.pcClub;ACT.pcClub=v=>{PCF.picked=true;return _p(v)}}
{const _s=ACT.pcStart;ACT.pcStart=(...a)=>{if(PCF.picked===false&&PCF.mode!=='edit'){toast(t('pickClubFirst'));ACT.pcClubPick();return}return _s(...a)}}

/* ---------- boneco do treino: mesmo corpo e movimento da partida ---------- */
const TRM={};
function trManMatch(c,x,y,col,isMe,dir,key,s){const now=performance.now()/1000,P=TRM[key]||(TRM[key]={x,y,t:now,ph:0,vx:0,vy:0});const dt=Math.max(.001,now-P.t);
 const vx=(x-P.x)/dt,vy=(y-P.y)/dt;P.vx=P.vx*.7+vx*.3;P.vy=P.vy*.7+vy*.3;P.x=x;P.y=y;P.t=now;const sp=Math.hypot(P.vx,P.vy);P.ph+=sp*dt*.09;
 const look=isMe&&TR&&TR.look?TR.look:{sk:(key.length*3)%6,hc:key.length%4,hs:(key.length*5)%12,bd:0,ey:1};
 const p={role:key==='gk'?0:1,pose:0,poseT:0,vx:P.vx*.55,vy:P.vy*.55,fx:dir,fy:0,ph:P.ph,skin:look.sk|0,hair:look.hc|0,hs:look.hs|0,bd:look.bd|0,ey:look.ey|0,sl:0,so:0,tu:0,bc:0,num:isMe?(pc&&pc.lg?pc.lg.w.pl.me.n:9):7,_view:'s',team:0};
 const T=TR&&TR.kit,kit={c1:col,c2:T&&col===T.c1?T.c2:'#ffffff',gk:'#22c55e',so:col,sh:T&&col===T.c1?(T.c2==='#ffffff'?'#f2f2f2':T.c2):'#222'};
 // desenha no canvas da partida (fora da vista) e copia para o canvas do treino
 const S=190,k=5;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,S,S*1.3);try{drawMan(p,kit,S/2,S*1.2,k,dir)}catch(e){}ctx.restore();
 c.save();c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(x,y+22,16,6,0,0,7);c.fill();c.drawImage(cv,0,0,S,S*1.3,x-S*.5,y+24-S*1.2,S,S*1.3);
 if(isMe){c.strokeStyle='#ffd23f';c.lineWidth=3;c.beginPath();c.ellipse(x,y+24,18,7,0,0,7);c.stroke()}c.restore()}

K('trNow','Dia de treino: 3 desafios antes do jogo','Training day: 3 drills before the match','Día de entreno: 3 desafíos','Jour d’entraînement : 3 défis','Giorno di allenamento: 3 sfide','Trainingstag: 3 Übungen');
K('watchOut','Assistir ao jogo','Watch the match','Ver el partido','Regarder le match','Guarda la partita','Spiel ansehen');
K('watchOutSub','Fora da lista · 1× a 3×, formações na pausa','Not in the squad · 1×–3×, line-ups in pause','Fuera de la lista · 1× a 3×','Hors du groupe · 1× à 3×','Fuori lista · da 1× a 3×','Nicht im Kader · 1×–3×');
K('pickClubFirst','Escolha um clube para assinar','Pick a club to sign for','Elige un club para firmar','Choisis un club','Scegli un club','Wähle einen Verein');
/* ---------- botões das telas sobrepostas (capitão, Bola de Ouro, taça, ⏭) ---------- */
document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(!el||el.disabled)return;
 const own=new Set(['ui','rv','ph','pz','cb','skip','bnch','arr','spd','trn','cfm']);if(!el.isConnected||e.composedPath().some(n=>n&&n.id&&own.has(n.id)))return;// esses já têm o próprio tratamento
 try{sfx.init();sfx.click()}catch(x){}const f=ACT[el.dataset.act];if(f){e.preventDefault();f(el.dataset.v,el)}});
