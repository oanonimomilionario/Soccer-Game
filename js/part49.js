// SoccerGame — parte 49: partidas sem pesar mais a cada jogo (limpeza dos caches de rostos e chuteiras,
// letreiros parados durante o lance, resolução sem sobe-e-desce) e barra de força que enche em 1 segundo.

/* ================= 1. CACHES DE ROSTOS E CHUTEIRAS ================= */
// cada partida guardava as imagens das cabeças (SVG decodificado + bitmap) de todos os jogadores que já entraram
// em campo, para sempre: depois de vários jogos eram centenas de imagens na memória e o celular começava a engasgar.
// Agora, quando uma partida começa, fica só o que é dos jogadores dela; o resto é liberado.
const look49=p=>`${p.skin|0}.${p.hair|0}.${p.hs|0}.${p.bd|0}.${p.ey|0}.${p.fc==null?-1:p.fc}`;
const kLook49=(k,o)=>String(k).split('.').slice(o,o+6).join('.');
const free49=c=>{try{if(c&&c.getContext){c.width=0;c.height=0}else if(c&&c.src!=null&&String(c.src).startsWith('data:'))c.src=''}catch(e){}};
function prune49(m){const keep=new Set();try{for(const p of(m&&m.players)||[])keep.add(look49(p));if(m&&m.ref)keep.add(look49(m.ref))}catch(e){}
 try{if(typeof pc!=='undefined'&&pc&&pc.look)keep.add(look49(pc.look))}catch(e){}
 const objs=[];try{objs.push(H3IMG)}catch(e){}try{objs.push(HEADIMG)}catch(e){}
 for(const o of objs)for(const k of Object.keys(o))if(!keep.has(kLook49(k,0))){free49(o[k]);delete o[k]}
 try{for(const k of[...HBMP.keys()])if(!keep.has(kLook49(k,1))){free49(HBMP.get(k));HBMP.delete(k)}}catch(e){}
 try{while(BPC.size>24){const k=BPC.keys().next().value;free49(BPC.get(k));BPC.delete(k)}}catch(e){}}
// (a partida de fundo dos menus não limpa nada: só uma partida de verdade decide o que fica)
{const _nm=newMatch;newMatch=function(...a){const m=_nm.apply(this,a);setTimeout(()=>{try{if(m&&!m.demo)prune49(m)}catch(e){console.error(e)}},0);return m}}
// limite também dentro da partida (antes eram até 420 bitmaps de 128×168)
{const _hp=hbPut;hbPut=function(k,im){const c=_hp(k,im);try{while(HBMP.size>180){const o=HBMP.keys().next().value;free49(HBMP.get(o));HBMP.delete(o)}}catch(e){}return c}}

/* ================= 2. LETREIROS PARADOS DURANTE O LANCE ================= */
// o placar e o relógio mudam toda hora e cada mudança fazia o jogo medir os textos da tela durante a partida;
// com a partida rolando (sem menu aberto) a medição espera e roda tudo de uma vez quando um menu abrir
{const _mk=mq46Kick;mq46Kick=function(full){const live=typeof M!=='undefined'&&M&&!M.demo&&!document.querySelector('#ui:not(:empty)');
 if(live){MQ46.pend49=true;if(MQ46.q.size>60)MQ46.q.clear();return}
 if(MQ46.pend49){MQ46.pend49=false;full=true}return _mk(full)}}

/* ================= 3. RESOLUÇÃO SEM SOBE-E-DESCE ================= */
// três vigias de quadros mexiam na resolução: um baixava, outro voltava a subir e cada troca recriava a tela inteira
// (um engasgo). Depois de baixar, ela só volta a subir 3 minutos depois.
const DPR49={last:typeof DPR_CAP!=='undefined'?DPR_CAP:2,dn:0};
{const _rz=resize;resize=function(...a){try{if(typeof DPR_CAP!=='undefined'){const now=performance.now();
  if(DPR_CAP<DPR49.last-.01)DPR49.dn=now;
  else if(DPR_CAP>DPR49.last+.01&&DPR49.dn&&now-DPR49.dn<180000){DPR_CAP=DPR49.last;try{localStorage.setItem('sg.dprcap',DPR_CAP)}catch(e){}return}
  DPR49.last=DPR_CAP}}catch(e){}return _rz.apply(this,a)}}

/* ================= 4. FORÇA DO PASSE ================= */
// a barra enche em 1 segundo de verdade (o motor roda a 80% do tempo, por isso dt/.8 no chute); toque rápido = passe curto e fraco, segurar = passe longo e forte
userPass=function(p,lob,pw){if(pw==null)pw=.45;let dx=I.wx,dy=I.wy;if(hyp(dx,dy)<.25){dx=p.fx;dy=p.fy}const n=hyp(dx,dy)||1;dx/=n;dy/=n;
 const ideal=lob?170+pw*380:70+pw*320,reach=lob?240+pw*420:120+pw*430;let best=null,bs=-1e9;
 for(const q of M.tp[p.team]){if(q===p)continue;const vx=q.x-p.x,vy=q.y-p.y,d=hyp(vx,vy);if(d<25)continue;const c=(vx*dx+vy*dy)/d;if(c<(lob?.55:.4))continue;
  let s=c*3+Math.min(laneOpen(p,q),40)/40-Math.abs(d-ideal)/170-Math.max(0,d-reach)/60;if(q.role===0)s-=1.5;if(s>bs){bs=s;best=q}}
 PW49=pw;try{if(best)passTo(p,best,lob,(.025+(pw>.9?(pw-.9)*.3:0))*(p.pas||1));
  else{const sp=200+pw*420;kickAt(p,p.x+dx*(120+pw*300),p.y+dy*(120+pw*300),sp,lob?90+pw*60:0,.03,'pass')}}finally{PW49=null}};
let PW49=null;
// o passe rasteiro sai mais macio no toque rápido e mais firme com a barra cheia
{const _k=kickAt;kickAt=function(p,tx,ty,sp,vz,err,kind){if(PW49!=null&&kind==='pass'&&!vz)sp*=clamp(.82+PW49*.26,.82,1.08);return _k.call(this,p,tx,ty,sp,vz,err,kind)}}
