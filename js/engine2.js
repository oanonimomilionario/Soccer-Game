// SoccerGame — motor, parte 2: atributos de corrida e arrancada, stamina, faltas e cartões com árbitro,
// cobranças animadas (o jogador vai buscar a bola, ergue o braço, orienta os companheiros),
// faltas diretas e pênaltis com câmera atrás do cobrador e chute desenhado com o dedo (com curva)

/* ---------- uniformes: padrão da camisa, calção e meião ---------- */
// p: plain, vstripes (listras verticais), hoops (horizontais), halves (meio a meio), sleeves (mangas de outra cor),
// sash (faixa diagonal), checks (xadrez), band (faixa no peito), cband (faixa vertical central)
const KITS={ARS:{p:'sleeves',sh:'#ffffff',so:'#ffffff'},AVL:{p:'sleeves',sh:'#ffffff',so:'#95bfe5'},BOU:{p:'vstripes',sh:'#111111',so:'#111111'},BRE:{p:'vstripes',sh:'#111111',so:'#111111'},
 BHA:{p:'vstripes',sh:'#0057b8',so:'#ffffff'},CHE:{sh:'#034694',so:'#ffffff'},COV:{sh:'#59c3f2',so:'#59c3f2'},CRY:{p:'vstripes',sh:'#1b458f',so:'#1b458f'},EVE:{sh:'#ffffff',so:'#ffffff'},
 FUL:{sh:'#111111',so:'#ffffff'},HUL:{p:'vstripes',sh:'#111111',so:'#f18a01'},IPS:{sh:'#ffffff',so:'#0044a9'},LEE:{sh:'#ffffff',so:'#ffffff'},LIV:{sh:'#c8102e',so:'#c8102e'},
 MCI:{sh:'#ffffff',so:'#6cabdd'},MUN:{sh:'#ffffff',so:'#111111'},NEW:{p:'vstripes',sh:'#111111',so:'#111111'},NFO:{sh:'#ffffff',so:'#dd0000'},SUN:{p:'vstripes',sh:'#111111',so:'#eb172b'},TOT:{sh:'#132257',so:'#f4f4f4'},
 ALA:{p:'vstripes',sh:'#0761af',so:'#0761af'},ATH:{p:'vstripes',sh:'#111111',so:'#111111'},ATM:{p:'vstripes',sh:'#1c2c5b',so:'#cb3524'},BAR:{p:'vstripes',sh:'#004d98',so:'#004d98'},
 BET:{p:'vstripes',sh:'#ffffff',so:'#00954c'},CEL:{sh:'#ffffff',so:'#8ac3ee'},DEP:{p:'vstripes',sh:'#0067b1',so:'#0067b1'},ELC:{p:'band',sh:'#05642c',so:'#ffffff'},RCD:{p:'vstripes',sh:'#007fc8',so:'#007fc8'},
 GET:{sh:'#005999',so:'#005999'},LEV:{p:'vstripes',sh:'#004d98',so:'#b4053f'},MAL:{p:'vstripes',sh:'#ffffff',so:'#6dafdf'},OSA:{sh:'#0a346f',so:'#0a346f'},RAC:{sh:'#111111',so:'#ffffff'},
 RAY:{p:'sash',sh:'#ffffff',so:'#ffffff'},RMA:{sh:'#f5f5f5',so:'#f5f5f5'},RSO:{p:'vstripes',sh:'#ffffff',so:'#0067b1'},SEV:{sh:'#ffffff',so:'#ffffff'},VAL:{sh:'#111111',so:'#111111'},VIL:{sh:'#ffe114',so:'#ffe114'},
 PSG:{p:'cband',sh:'#004170',so:'#004170'},BAY:{sh:'#dc052d',so:'#dc052d'},INT:{p:'vstripes',sh:'#111111',so:'#111111'},BVB:{sh:'#111111',so:'#fde100'},NAP:{sh:'#ffffff',so:'#12a0d7'},ROM:{sh:'#ffffff',so:'#8e1f2f'},
 COM:{sh:'#ffffff',so:'#1c3f94'},RBL:{sh:'#ffffff',so:'#ffffff'},VFB:{p:'band',sh:'#ffffff',so:'#ffffff'},LIL:{sh:'#ffffff',so:'#dc052d'},RCL:{p:'vstripes',sh:'#111111',so:'#ffd400'},FCP:{p:'vstripes',sh:'#1f4fa5',so:'#ffffff'},
 SCP:{p:'hoops',sh:'#111111',so:'#0b8a3e'},PSV:{p:'sleeves',sh:'#111111',so:'#dd0000'},FEY:{p:'halves',sh:'#111111',so:'#111111'},BRU:{p:'vstripes',sh:'#111111',so:'#111111'},GAL:{p:'halves',sh:'#a90432',so:'#a90432'},
 FEN:{p:'vstripes',sh:'#ffffff',so:'#ffffff'},SHK:{p:'vstripes',sh:'#111111',so:'#ff6d00'},SLA:{p:'halves',sh:'#ffffff',so:'#ffffff'},SLO:{sh:'#ffffff',so:'#ffffff'},AEK:{sh:'#111111',so:'#111111'},
 LAS:{p:'vstripes',sh:'#111111',so:'#111111'},BOD:{sh:'#111111',so:'#ffd400'},VIK:{p:'halves',sh:'#1d3f94',so:'#1d3f94'},SAB:{sh:'#ffffff',so:'#ffffff'},
 BRA:{sh:'#1f4fb5',so:'#ffffff'},ARG:{p:'vstripes',sh:'#1c1f4a',so:'#ffffff'},FRA:{sh:'#ffffff',so:'#c8102e'},ALE:{sh:'#151515',so:'#ffffff'},ESP:{sh:'#1c2c5b',so:'#c8102e'},ING:{sh:'#1c2c5b',so:'#ffffff'},
 POR:{sh:'#0f6b3a',so:'#9b1b30'},ITA:{sh:'#ffffff',so:'#1f5fd1'},MEX:{sh:'#ffffff',so:'#c8102e'},URU:{sh:'#111111',so:'#111111'},HOL:{sh:'#ffffff',so:'#ff6200'},CRO:{p:'checks',sh:'#ffffff',so:'#171796'},
 PAR:{p:'vstripes',sh:'#1d3f94',so:'#1d3f94'},EUA:{sh:'#f4f4f4',so:'#f4f4f4'},COL:{sh:'#003893',so:'#ffffff'},BEL:{sh:'#c8102e',so:'#c8102e'},JAP:{sh:'#ffffff',so:'#0b2f8a'},
 SEN:{sh:'#ffffff',so:'#ffffff'},MAR:{sh:'#006233',so:'#c1272d'},AUT:{sh:'#ffffff',so:'#ed2939'},SUI:{sh:'#ffffff',so:'#d52b1e'},TUR:{sh:'#ffffff',so:'#e30a17'},NOR:{sh:'#ffffff',so:'#00205b'},
 SUE:{sh:'#006aa7',so:'#fecc02'},ESC:{sh:'#ffffff',so:'#0b1c48'},GHA:{sh:'#ffffff',so:'#ffffff'},CIV:{sh:'#ffffff',so:'#009e60'},EQU:{sh:'#034ea2',so:'#ffd100'},COR:{sh:'#111111',so:'#d6001c'},
 TCH:{sh:'#ffffff',so:'#d7141a'},CAN:{sh:'#d52b1e',so:'#d52b1e'},AUS:{sh:'#00843d',so:'#ffcd00'},EGI:{sh:'#ffffff',so:'#111111'},ALG:{sh:'#ffffff',so:'#ffffff'}};
const lightC=c=>{const[r,g,b]=rgb(c);return r*.3+g*.59+b*.11>170};
function kitFor(i,away){const T=TEAMS[i],k=KITS[T.s]||{},pat=away?'plain':(k.p||T.kit||'plain');
 const c1=away?T.a1:T.c1,c2=away?T.a2:T.c2;
 const sh=away?(lightC(c1)?'#f2f2f2':c1):(k.sh||(lightC(c2)?'#f2f2f2':c2)),so=away?c1:(k.so||c1);
 return{c1,c2,pat,sh,so,logo:T.logo||null}}

/* ---------- atributos físicos (velocidade, arrancada, fôlego) ---------- */
function hashN(s){let h=2166136261;s=String(s);for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return((h>>>0)%1000)/1000}
const PAC_B={GK:50,CB:65,LB:79,RB:79,DM:67,CM:71,AM:76,LW:85,RW:85,ST:79},ACC_B={GK:53,CB:62,LB:79,RB:79,DM:66,CM:72,AM:80,LW:86,RW:86,ST:78},STA_B={GK:60,CB:72,LB:83,RB:83,DM:85,CM:85,AM:77,LW:79,RW:79,ST:72};
function physAttrs(c){const pos=c.pos||'CM',o=c.o||75,age=c.a||26,key=(c.nm||'')+pos;
 const ag=age<=23?3:age>=31?-(age-30)*1.6:0;
 return{pac:clamp(Math.round(PAC_B[pos]+(o-75)*.55+ag+(hashN(key)-.5)*16),35,97),acc:clamp(Math.round(ACC_B[pos]+(o-75)*.5+ag+(hashN(key+'a')-.5)*16),35,97),
  sta:clamp(Math.round(STA_B[pos]+(o-75)*.3-(age>30?(age-30)*1.2:0)+(hashN(key+'s')-.5)*14),35,97)}}

const _newMatch=newMatch;
newMatch=function(t0,t1,opt={}){const m=_newMatch(t0,t1,opt);
 const alt=clash(TEAMS[t0].c1,TEAMS[t1].c1);
 m.teams[0].kit={...m.teams[0].kit,...kitFor(t0,false)};m.teams[1].kit={...m.teams[1].kit,...kitFor(t1,alt)};
 for(let t=0;t<2;t++){const lu=t?opt.lu1:opt.lu0;m.tp[t].forEach((p,i)=>{const c=(lu&&lu[i])||{nm:p.nm||('#'+p.num+TEAMS[m.teams[t].i].s),pos:p.pos,o:p.o};
  const A=physAttrs({...c,o:p.o});p.pac=A.pac;p.acl=A.acc;p.sta=A.sta;p.age=c.a||null;
  p.spd=(.78+A.pac*.0028)*(.99+rnd()*.02);p.accK=3.4+A.acc*.052;p.en=1;p.yc=0;p.down=0;p.dz=0})}
 m.all=m.players.slice();m.offp=[];m.cards=[];m.fouls=[0,0];m.sp=null;m.spCam=0;m.pkShot=null;m.foul=null;m.rtw=null;
 m.ref={x:W/2-60,y:H/2+90,vx:0,vy:0,fx:1,fy:0,ph:0,pose:0,poseT:0,skin:(rnd()*4)|0,hair:(rnd()*3)|0,hs:[0,1,2,3][(rnd()*4)|0],bd:(rnd()*3)|0,num:'',role:9,team:-1,sl:0,so:0,tu:1,bc:0,cel:1,card:null,cardT:0};
 return m};

/* ---------- movimento com fôlego ---------- */
function move(p,dt){
 const T=M.teams[p.team];
 p.kickCd-=dt;p.protect-=dt;if(p.en==null)p.en=1;
 if(p.down>0){p.down-=dt;const f=Math.max(0,1-5*dt);p.vx*=f;p.vy*=f;p.x+=p.vx*dt;p.y+=p.vy*dt;p.en=Math.min(1,p.en+dt*.2);return}
 if(p.gd){gkDiveStep(p,dt);return}
 if(M.state==='restart'&&M.ball.owner===p){p.vx=p.vy=0;p.en=Math.min(1,p.en+dt*.24);return}
 if(p.slide>0){p.slide-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const f=1-2.4*dt;p.vx*=f;p.vy*=f;slideHit(p);if(p.slide<=0)p.stun=.3;p.ph+=dt*2;return}
 let bs=RUN*p.spd*((!M.demo&&p===M.ctrl)?1:T.ai.spd);
 if(p.role===0)bs*=(.9+T.ai.gk*.35)*(p.dive?1.8:1);
 const en=p.en,spr=p.sprint&&en>.04&&p.role!==0;
 if(en<.3)bs*=.86+en*.47;bs*=.8+.2*(p.cond??1);// cansado: até o trote fica mais lento
 if(spr)bs*=1+.45*clamp((en-.04)/.3,0,1);
 if(M.ball.owner===p)bs*=p.feint>0?1:.86;
 let dx=0,dy=0;
 if(p.manual){dx=p.mx;dy=p.my;const m=hyp(dx,dy);if(m>.01){const k=(p.sprint?1:m<.6?.42:.8)/m;dx*=k;dy*=k}}
 else if(p.want){const ex=p.tx-p.x,ey=p.ty-p.y,dd=hyp(ex,ey);if(dd>2){const s=Math.min(1,dd/25);dx=ex/dd*s;dy=ey/dd*s}}
 // física de movimento com inércia: aceleração limitada (arrancada do jogador), frenagem mais forte que a arrancada,
 // e quem está em velocidade não vira na hora: precisa frear antes de mudar de direção
 const tvx=dx*bs,tvy=dy*bs,ex=tvx-p.vx,ey=tvy-p.vy,em=hyp(ex,ey);
 if(em>.01){const cur=hyp(p.vx,p.vy),dot=cur>1?(p.vx*ex+p.vy*ey)/(cur*em):1,acc=(p.accK||6.2)*RUN*p.spd*.85*(M.ball.owner===p?.85:1);
  const amax=acc*(dot<-.2?1.55:dot<.3?1.15:1)*(hyp(tvx,tvy)<1?1.35:1),st=Math.min(em,amax*dt);p.vx+=ex/em*st;p.vy+=ey/em*st}
 p.x+=p.vx*dt;p.y+=p.vy*dt;
 const sp=hyp(p.vx,p.vy),base=RUN*p.spd;
 // fôlego: o pique gasta; andando recupera rápido, trotando recupera devagar
 if(spr&&sp>base*.95)p.en=Math.max(0,en-dt*(.2-(p.sta||75)*.0012));
 else if(sp<base*.55)p.en=Math.min(1,en+dt*.25);else p.en=Math.min(1,en+dt*.07);
 if(sp>6){const k2=Math.min(1,10*dt);p.fx+=(p.vx/sp-p.fx)*k2;p.fy+=(p.vy/sp-p.fy)*k2;const n=hyp(p.fx,p.fy)||1;p.fx/=n;p.fy/=n}
 else if(M.ball.owner!==p&&M.state!=='kickoff'){const b=M.ball,ex=b.x-p.x,ey=b.y-p.y,n=hyp(ex,ey)||1,k2=Math.min(1,4*dt);p.fx+=(ex/n-p.fx)*k2;p.fy+=(ey/n-p.fy)*k2;const m=hyp(p.fx,p.fy)||1;p.fx/=m;p.fy/=m}
 // passada: no pique ela fica mais longa (menos passos por metro)
 p.ph+=sp*dt*(spr?.155:.19);
 p.x=clamp(p.x,-25,W+25);p.y=clamp(p.y,-25,H+25);
}

/* ---------- faltas ---------- */
function isBehind(p,c){const dx=p.x-c.x,dy=p.y-c.y,d=hyp(dx,dy)||1;return(c.fx*dx+c.fy*dy)/d<-.35}
function lastMan(f,v){const d=M.teams[v.team].dir,gx=d>0?W:0;if(Math.abs(v.y-H/2)>200)return false;
 for(const q of M.tp[f.team]){if(q===f||q.role===0)continue;if((q.x-v.x)*d>0&&Math.abs(q.y-v.y)<160)return false}return true}
function attemptTackle(p,c){const ai=M.teams[p.team].ai;
 let pr=ai.tkP*clamp(1+((p.tkv||p.o)-(c.drv||c.o))/40+(p.role===1||p.pos==='DM'?.12:0),.5,1.6);
 const bh=isBehind(p,c);if(c.sprint&&c.vx*(c.x-p.x)+c.vy*(c.y-p.y)>0)pr*=.75;if(c.feint>0)pr*=.4;
 p.tkCd=ai.tkCd*(.8+rnd()*.5);
 const ex=M.ball.x-p.x,ey=M.ball.y-p.y,n=hyp(ex,ey)||1;p.vx+=ex/n*55;p.vy+=ey/n*55;
 if(rnd()<pr){if(bh&&M.state==='play'&&rnd()<.14)foul(p,c,{slide:false,bh});else winBall(p,c)}
 else{if(M.state==='play'&&rnd()<(bh?.32:.12)*(p.agf||1))foul(p,c,{slide:false,bh});else p.stun=.28}}
function slideHit(p){
 const b=M.ball;if(b.z>10)return;
 const o=b.owner;
 // carrinho que pega o adversário antes da bola
 if(o&&o.team!==p.team&&!(M.state==='restart'||o.rt)&&!(o.role===0&&o.hold>0)&&hyp(o.x-p.x,o.y-p.y)<14&&M.state==='play'){
  const bh=isBehind(p,o),ballFirst=rnd()<(bh?.32:.6)*clamp(1+((p.tkv||p.o)-(o.drv||o.o))/50,.7,1.3);
  if(!ballFirst&&rnd()<(bh?.85:.55)){foul(p,o,{slide:true,bh});p.slide=Math.min(p.slide,.1);return}}
 if(hyp(b.x-p.x-p.fx*6,b.y-p.y-p.fy*6)>15)return;
 if(o&&o.team===p.team)return;
 if(o&&(M.state==='restart'||o.rt))return;
 if(o&&o.role===0&&o.hold>0)return;
 if(o){o.stun=.7;p.st.tk++;if(M.rt){if(p===M.pro)rtAdd('tk');else if(o===M.pro)rtAdd('lost')}}
 if(rnd()<.5){take(p);p.slide=0;p.stun=.12;p.vx*=.3;p.vy*=.3}
 else{b.owner=null;b.vx=p.fx*170+(rnd()-.5)*80;b.vy=p.fy*170+(rnd()-.5)*80;b.last=p.team;b.intended=null;b.kind='';p.slide=Math.min(p.slide,.12)}
 sfx.touch();
}
function foul(f,v,inf){
 const def=f.team,att=v.team,fx=v.x,fy=v.y,pk=inOwnBox(fx,fy,def)&&v.role!==0&&Math.abs(fx-(M.teams[def].dir>0?0:W))<BXD;
 const gx=M.teams[att].dir>0?W:0,dog=hyp(gx-fx,H/2-fy)<340&&lastMan(f,v);
 let py=inf.slide?(inf.bh?.45:.22):(inf.bh?.18:.05),pr=inf.slide&&inf.bh?.08:.01;if(dog)pr+=inf.slide?.42:.22;if(pk&&!inf.slide)pr*=.4;
 const r=rnd();let card=r<pr?'r':r<pr+py?'y':null;
 if(card==='y'&&f.yc>=1)card='yr';if(f.role===0&&card!=='y')card=card?'y':null;
 f.st.fl=(f.st.fl||0)+1;M.fouls[def]++;
 if(card==='y')f.yc++;
 if(card)M.cards.push({t:def,pid:f.pid,nm:f.nm,c:card,m:Math.min(Math.floor(curMin())+1,M.period<=2?90:120)});
 if(M.rt){if(f===M.pro){rtAdd('foul');if(card==='y')rtAdd('yc');else if(card)rtAdd('rc');if(pk)rtAdd('pkc')}else if(v===M.pro){rtAdd(pk?'pkw':'fwon')}}
 const b=M.ball;b.owner=null;b.vx*=.2;b.vy*=.2;b.intended=null;b.kind='';
 v.down=1.4;v.vx=(v.x-f.x)*3+v.vx*.3;v.vy=(v.y-f.y)*3+v.vy*.3;v.stun=0;f.stun=.4;f.slide=Math.min(f.slide,.05);
 M.state='foul';M.stateT=0;M.charging=false;M.foul={f,v,x:clamp(fx,4,W-4),y:clamp(fy,4,H-4),pk,card,att,def,shown:false};
 if(!M.demo){sfx.whistle(1);showMsg(t_(pk?'mPen':'mFoul'),false,1.4)}}
function foulStep(dt){const F=M.foul,R=M.ref;if(!F)return;
 // árbitro chega correndo e mostra o cartão; quem fez a falta reclama
 if(F.card&&!F.shown&&M.stateT>.85){F.shown=true;R.card=F.card==='y'?'y':'r';R.cardT=1.6;R.pose=13;R.poseT=0;F.f.cardT=2.2;F.f.card=R.card;F.f.pose=9;F.f.poseT=0;
  if(!M.demo){sfx.whistle(1);showMsg(t_(F.card==='y'?'mYellow':F.card==='yr'?'mYellow2':'mRed'),false,1.8,F.f.nm||('#'+F.f.num))}}
 const wait=F.card?2.5:1.25;
 if(M.stateT>wait){M.foul=null;R.pose=0;F.f.pose=0;F.v.down=0;
  if(F.card==='r'||F.card==='yr')sendOff(F.f);
  if(F.pk)startSpot('pk',F.att);else setRestart('fk',F.att,F.x,F.y)}}
function sendOff(p){const t=p.team;M.players=M.players.filter(q=>q!==p);M.tp[t]=M.tp[t].filter(q=>q!==p);M.offp.push(p);p.off=true;p.x=-600;p.y=-600;p.vx=p.vy=0;
 if(M.ctrl===p)M.ctrl=null;if(M.ball.owner===p)M.ball.owner=null;if(M.pro===p){M.proOff=p;M.pro=null;if(M.rt)M.rtOff=true}}

/* ---------- árbitro ---------- */
function refStep(dt){const R=M.ref;if(!R)return;const b=M.ball;R.poseT+=dt;if(R.cardT>0){R.cardT-=dt;if(R.cardT<=0){R.card=null;if(R.pose===13)R.pose=0}}
 let tx,ty;
 if(M.foul){tx=M.foul.x+(M.foul.x<W/2?28:-28);ty=M.foul.y+(M.foul.y<H/2?22:-22)}
 else if(M.state==='goal'||M.state==='break'||M.state==='end'){tx=W/2;ty=H/2+40}
 else{const d=b.owner?M.teams[b.owner.team].dir:1;tx=b.x-d*70;ty=b.y+(b.y<H/2?85:-85)}
 tx=clamp(tx,10,W-10);ty=clamp(ty,10,H-10);
 const ex=tx-R.x,ey=ty-R.y,dd=hyp(ex,ey),sp=dd>120?RUN*1.25:dd>30?RUN*.9:dd>8?RUN*.45:0,k=Math.min(1,4*dt);
 R.vx+=((dd>1?ex/dd:0)*sp-R.vx)*k;R.vy+=((dd>1?ey/dd:0)*sp-R.vy)*k;R.x+=R.vx*dt;R.y+=R.vy*dt;
 const s=hyp(R.vx,R.vy);if(s>6){R.fx=R.vx/s;R.fy=R.vy/s}else{const fx=b.x-R.x,fy=b.y-R.y,n=hyp(fx,fy)||1;R.fx=fx/n;R.fy=fy/n}
 R.ph+=s*dt*.19}

/* ---------- reposições animadas: o cobrador vai até a bola ---------- */
const _setRestart=setRestart;
setRestart=function(type,team,x,y){const b=M.ball;b.owner=null;b.vx=b.vy=b.vz=0;b.z=0;b.x=x;b.y=y;b.intended=null;b.kind='';b.spin=0;
 let tk=null;
 if(type==='goalkick')tk=gkOf(team);
 else if(type==='fk'&&directFk(team,x,y))tk=bestKicker(team,'fk');
 else{let bd=1e9;for(const p of M.tp[team]){if(p.role===0)continue;const d=hyp(p.x-x,p.y-y);if(d<bd){bd=d;tk=p}}}
 if(!tk){_setRestart(type==='fk'?'throw':type,team,x,y);return}
 // onde o cobrador para: lateral = na linha; escanteio/falta = atrás da bola
 let ax,ay;if(type==='throw'){ax=x;ay=y<H/2?-2:H+2}else{const cx=W/2-x,cy=H/2-y,n=hyp(cx,cy)||1;ax=x-cx/n*9;ay=y-cy/n*9}
 const far=hyp(tk.x-ax,tk.y-ay);if(far>110){const n=far||1;tk.x=ax+(tk.x-ax)/n*110;tk.y=ay+(tk.y-ay)/n*110}
 tk.slide=0;tk.stun=0;tk.down=0;tk.pose=0;
 for(const p of M.tp[team^1]){if(p.role===0&&type!=='goalkick')continue;const dx=p.x-x,dy=p.y-y,d=hyp(dx,dy)||1,r=type==='fk'?95:type==='corner'?95:type==='goalkick'?BXD+12:40;if(d<r){p.x=clamp(x+dx/d*r,5,W-5);p.y=clamp(y+dy/d*r,5,H-5)}}
 M.rtw={tk,type,team,x,y,ax,ay,t:0};M.state='walk';M.stateT=0;M.rtk=null;
 if(!M.demo){sfx.whistle(1);showMsg(t_(type==='throw'?'mThrow':type==='corner'?'mCorner':type==='fk'?'mFk':'mGoalKick'),true,.9)}};
function walkStep(dt){const R=M.rtw;R.t+=dt;const tk=R.tk,d=hyp(tk.x-R.ax,tk.y-R.ay);
 for(const p of M.players){if(p===tk){p.want=1;p.tx=R.ax;p.ty=R.ay;p.sprint=d>45;p.manual=false}else{p.want=0;p.manual=false;p.sprint=false}}
 if(d<4||R.t>1.6){M.rtw=null;arrive(R)}}
function arrive(R){const{tk,type,team,x,y}=R;
 if(type==='fk'&&directFk(team,x,y)){startSpot('fk',team,x,y,tk);return}
 _setRestart(type,team,x,y);
 if(type==='fk'){// falta indireta: bola no chão, adversários a 9,15 m
  M.rtR=92;if(!M.demo)showMsg(t_('mFk'),true,.9);
  for(const p of M.tp[team^1]){const dx=p.x-x,dy=p.y-y,d=hyp(dx,dy)||1;if(d<92&&p.role!==0){p.x=x+dx/d*92;p.y=clamp(y+dy/d*92,5,H-5)}}}
 // gestos: lateral com a bola acima da cabeça, escanteio com o braço erguido, falta e tiro de meta orientando o time
 const k=M.rtk;if(k){k.pose=type==='throw'?10:type==='corner'?12:11;k.poseT=0;if(type==='throw')k.rtWait=Math.max(k.rtWait,1.1)}}
const _kickAt=kickAt;
kickAt=function(p,tx,ty,sp,vz,err,kind){_kickAt(p,tx,ty,sp,vz,err,kind);if(p.pose>=10)p.pose=0;M.ball.spin=0};

/* ---------- faltas diretas e pênaltis ---------- */
function directFk(team,x,y){const gx=M.teams[team].dir>0?W:0;return hyp(gx-x,H/2-y)<330&&Math.abs(y-H/2)<230}
function bestKicker(team,kind){let best=null,bs=-1e9;for(const p of M.tp[team]){if(p.role===0||p.off)continue;const s=(kind==='pk'?p.pen:p.fkc)||(p.o+({ST:2,AM:3,LW:2,RW:2,CM:1}[p.pos]||-3));if(s>bs){bs=s;best=p}}return best}
function userSide(team){return team===0&&!M.demo}
function startSpot(type,team,x,y,tk){
 const T=M.teams[team],d=T.dir,gx=d>0?W:0,b=M.ball;
 if(type==='pk'){x=gx-d*110;y=H/2;tk=tk||bestKicker(team,'pk')}
 tk=tk||bestKicker(team,type==='pk'?'pk':'fk');
 const g=gkOf(team^1);b.owner=null;b.x=x;b.y=y;b.z=0;b.vx=b.vy=b.vz=0;b.spin=0;b.kind='';b.intended=null;
 const ux=(gx-x),uy=(H/2-y),un=hyp(ux,uy)||1,fx=ux/un,fy=uy/un;
 const side=rnd()<.5?-1:1;tk.x=x-fx*13-fy*14*side;tk.y=y-fy*13+fx*14*side;tk.fx=fx;tk.fy=fy;tk.vx=tk.vy=0;tk.pose=0;tk.slide=0;tk.down=0;
 g.x=gx-d*3;g.y=H/2;g.fx=-d;g.fy=0;g.vx=g.vy=0;g.gd=null;g.dz=0;
 if(type==='pk'){// todos fora da área e da meia-lua
  for(const p of M.players){if(p===tk||p===g)continue;const ex=d>0?gx-BXD-14-rnd()*40:gx+BXD+14+rnd()*40;p.x=ex;p.y=H/2+(p.ky-.5)*BXW*.95;p.vx=p.vy=0;p.slide=0;p.down=0;p.pose=0;p.fx=d;p.fy=0}}
 else{// barreira a 9,15 m na linha bola–gol, o resto se posiciona na área
  const wn=hyp(gx-x,H/2-y)<220?4:3,defs=M.tp[team^1].filter(p=>p.role!==0).sort((a,c)=>hyp(a.x-x,a.y-y)-hyp(c.x-x,c.y-y));
  const wx=x+fx*92,wy=y+fy*92,px=-fy,py=fx,shift=(H/2-y)>0?-1:1;
  defs.slice(0,wn).forEach((p,i)=>{const o=(i-(wn-1)/2)*8.5+shift*6;p.x=wx+px*o;p.y=wy+py*o;p.fx=-fx;p.fy=-fy;p.vx=p.vy=0;p.wall=true;p.slide=0;p.down=0});
  const rest=defs.slice(wn),atk=M.tp[team].filter(p=>p!==tk&&p.role!==0);
  atk.forEach((p,i)=>{const tx=gx-d*(40+(i%3)*28+rnd()*20),ty=H/2+(i-atk.length/2)*26;p.x+= (tx-p.x)*.7;p.y+=(ty-p.y)*.7;p.vx=p.vy=0});
  rest.forEach((p,i)=>{const q=atk[i%Math.max(1,atk.length)];if(q){p.x=q.x+d*-6;p.y=q.y+6}});
  // ninguém entre a câmera e a bola: quem está perto vai para a área
  for(const p of M.players){if(p===tk||p.wall||p.role===0)continue;const al=(p.x-x)*fx+(p.y-y)*fy;if(al<120){const nx=x+fx*(150+rnd()*110)+(-fy)*(rnd()-.5)*230,ny=y+fy*(150+rnd()*110)+fx*(rnd()-.5)*230;p.x=clamp(nx,10,W-10);p.y=clamp(ny,10,H-10);p.vx=p.vy=0}}
  g.y=H/2+clamp((y-H/2)*-.25,-20,20)}
 const user=userSide(team)&&(!M.pro||tk===M.pro),udef=userSide(team^1);
 M.sp={type,team,taker:tk,g,gx,d,x,y,phase:'aim',t:0,user,udef,path:null,shot:null,dive:null,so:false};
 M.state='setp';M.stateT=0;M.spCam=1;M.charging=false;M.charge=0;M.ctrl=user?tk:M.ctrl;
 if(!M.demo){showMsg(t_(type==='pk'?'mPen':'mFkDirect'),true,1.2)}}
// leitura do deslize: ponto final mira no gol; a barriga do traço vira curva; velocidade do gesto vira força
function swipeShot(path){if(!path||path.length<2)return null;const s=path[0],e=path[path.length-1],L=hyp(e[0]-s[0],e[1]-s[1]);if(L<25||e[1]>s[1]-12)return null;
 const dur=Math.max(60,e[2]-s[2]),vel=L/dur;let dev=0;for(const q of path){const c=((q[0]-s[0])*(e[1]-s[1])-(q[1]-s[1])*(e[0]-s[0]))/L;if(Math.abs(c)>Math.abs(dev))dev=c}
 const tg=unprojGoal(e[0],e[1]);if(!tg)return null;
 const pw=clamp(vel*.95+L/(ch*1.6),.35,1.3),curl=clamp(dev/L,-.45,.45);return{ty:tg[0],tz:Math.max(0,tg[1]),pw,curl}}
function swipeDive(path){if(!path||!path.length)return null;const s=path[0],e=path[path.length-1];const tg=unprojGoal(e[0],e[1]);if(!tg)return null;return{ty:tg[0],tz:clamp(tg[1],0,GH)}}
function aiSpotShot(sp){const tk=sp.taker,side=rnd()<.5?-1:1,o=tk.o;
 if(sp.type==='pk'){const r=rnd();const ty=H/2+side*(r<.15?rnd()*10:GW/2-8-rnd()*14),tz=rnd()<.6?2+rnd()*8:10+rnd()*12;return{ty,tz,pw:.85+rnd()*.25,curl:0}}
 return{ty:H/2+side*(GW/2-6-rnd()*10),tz:14+rnd()*9,pw:.85+rnd()*.2,curl:side*(.12+rnd()*.15)*(sp.d>0?1:-1)*((sp.y<H/2)?1:-1)}}
function doSpotKick(sp,s){const b=M.ball,tk=sp.taker,d=sp.d,gx=sp.gx;
 const skill=clamp((((sp.type==='pk'?tk.pen:tk.fkc)||tk.o)-60)/35,0,1),err=.035-skill*.025+(s.pw>1.05?(s.pw-1.05)*.12:0);
 let ty=s.ty+gauss()*err*120,tz=s.tz+Math.abs(gauss())*err*60+(s.pw>1.05?(s.pw-1.05)*40:0);
 const D=Math.abs(gx-b.x),sp0=(sp.type==='pk'?320:300)+clamp(s.pw,.35,1.3)*(sp.type==='pk'?250:270),Tt=hyp(D,ty-b.y)/sp0;
 const a=clamp(-s.curl*1300,-420,420)*(sp.type==='pk'?.35:1);// aceleração lateral (efeito)
 // mira desviada para o lado de onde a curva volta
 const dirx=gx-b.x,diry=ty-b.y,dn=hyp(dirx,diry)||1,px=-diry/dn,py=dirx/dn,lat=a*Tt*Tt/2;
 const ax=gx-px*lat,ay=ty-py*lat,ang=Math.atan2(ay-b.y,ax-b.x);
 b.owner=null;b.vx=Math.cos(ang)*sp0;b.vy=Math.sin(ang)*sp0;b.vz=(tz+G*Tt*Tt/2)/Tt;b.z=.5;b.spin=a;
 b.last=tk.team;b.kicker=tk;b.kickT=0;b.gkTry=sp.type==='pk'||sp.so?sp.g:null;b.intended=null;b.kind='shot';b.kx=b.x;b.ky=b.y;tk.st.sh++;tk.kickCd=.4;tk.pose=0;sfx.kick(sp0+150);
 // goleiro: escolhe o canto (ou o usuário escolheu com o deslize)
 const g=sp.g,gk=M.teams[g.team].ai.gk;let tgt;
 if(sp.dive)tgt=sp.dive;else if(sp.type==='pk'){const right=rnd()<gk*.5?Math.sign(ty-H/2):(rnd()<.5?-1:1);tgt=rnd()<.12?{ty:H/2,tz:6}:{ty:H/2+right*(GW/2-12),tz:rnd()<.6?5:14}}
 if(tgt)g.gd={y0:g.y,y1:clamp(tgt.ty,H/2-GW/2-4,H/2+GW/2+4),z:clamp(tgt.tz,0,GH),t:0,dur:.36,del:sp.dive?.02:.08+rnd()*.08};
 for(const p of M.players)p.wall=false;
 sp.phase='flight';sp.t=0;M.pkShot=sp.type==='pk'||sp.so?sp:null}
function gkDiveStep(g,dt){const D=g.gd;D.t+=dt;const f=clamp((D.t-D.del)/D.dur,0,1),e=1-(1-f)*(1-f);g.y=D.y0+(D.y1-D.y0)*e;g.dz=D.z*e*.85;g.vx=g.vy=0;
 if(D.t>D.del+D.dur+.9){g.gd=null;g.dz=0;g.stun=.2}}
// a bola cruza a linha do gol: gol, defesa, trave ou fora
function spotResolve(sp,dt){const b=M.ball,gx=sp.gx,d=sp.d;if(b.owner||b.vx*d<=0)return null;
 const nx=b.x+b.vx*dt;if((nx-gx)*d<0)return null;
 const tt=(gx-b.x)/b.vx,y=b.y+b.vy*tt,z=Math.max(0,b.z+b.vz*tt-G*tt*tt/2),ay=Math.abs(y-H/2);
 const g=sp.g,gy=g.y,gz=(g.dz||0)+8,reach=g.gd?11:8.5;
 if(ay<GW/2+1&&z<GH+1&&hyp(y-gy,(z-gz)*.75)<reach){const catchIt=hyp(b.vx,b.vy)<380&&Math.abs(y-gy)<5;
  if(catchIt&&!sp.so){b.x=gx-d*6;take(g);g.hold=1.3}else{b.x=gx-d*4;b.vx=-b.vx*.28;b.vy=(y-gy)*5+(rnd()<.5?-1:1)*90;b.vz=50;b.spin=0;b.last=g.team;b.kind=''}
  g.st.sv++;sfx.touch();return'save'}
 if((Math.abs(ay-GW/2)<2.2&&z<GH+1)||(Math.abs(z-GH)<1.8&&ay<GW/2+1)){b.x=gx-d*3;b.vx=-b.vx*.45;b.vy+=(rnd()<.5?-1:1)*60;b.vz=Math.abs(b.vz)*.3;b.spin=0;sfx.post();return'post'}
 if(ay<GW/2&&z<GH)return'goal';return'miss'}
function setpStep(dt){const sp=M.sp;if(!sp)return;sp.t+=dt;const tk=sp.taker;
 if(sp.phase==='aim'){
  if(sp.user){// teclado / botões: segura e solta o chute mirando com o direcional
   if(I.down.a){M.charging=true;M.charge=0}if(M.charging&&I.held.a)M.charge=Math.min(1,M.charge+dt/.8);
   if(M.charging&&I.up.a){M.charging=false;const gx=sp.gx;sp.shot={ty:H/2+clamp(I.wx,-1,1)*(GW/2-6),tz:clamp(-I.wy,0,1)*GH*.85+2,pw:.5+M.charge*.7,curl:0};M.charge=0}}
  else if(sp.t>(sp.type==='pk'?1.5:1.9)+(sp.udef?.6:0))sp.shot=aiSpotShot(sp);
  if(sp.udef&&I.down.a){sp.dive={ty:H/2+clamp(I.wx,-1,1)*(GW/2),tz:clamp(-I.wy,0,1)*GH*.7+3}}
  if(sp.shot){sp.phase='run';sp.t=0;sp.rx=tk.x;sp.ry=tk.y}}
 else if(sp.phase==='run'){const f=clamp(sp.t/.5,0,1),b=M.ball;tk.x=sp.rx+(b.x-6*tk.fx-sp.rx)*f;tk.y=sp.ry+(b.y-6*tk.fy-sp.ry)*f;tk.vx=(b.x-sp.rx)*2;tk.vy=(b.y-sp.ry)*2;tk.ph+=dt*9;
  if(f>=1){doSpotKick(sp,sp.shot);if(!sp.so){M.state='play';M.stateT=0;M.spCam=1.5;M.sp=null;if(sp.type==='fk')M.pkShot=null}}}}
// trilha do dedo na tela
const SW={path:null,on:false};
function swipeLayer(){const el=$('swipe');if(!el||el._ok)return;el._ok=true;
 el.addEventListener('pointerdown',e=>{if(!M||!M.sp||M.sp.phase!=='aim')return;el.setPointerCapture(e.pointerId);SW.on=true;SW.path=[[e.clientX,e.clientY,performance.now()]];M.sp.path=SW.path;e.preventDefault()});
 el.addEventListener('pointermove',e=>{if(!SW.on)return;SW.path.push([e.clientX,e.clientY,performance.now()])});
 el.addEventListener('pointerup',e=>{if(!SW.on)return;SW.on=false;const sp=M&&M.sp;if(!sp||sp.phase!=='aim')return;
  if(sp.user){const s=swipeShot(SW.path);if(s)sp.shot=s;else sp.path=null}else if(sp.udef){sp.dive=swipeDive(SW.path)}})}
function swipeUI(){const el=$('swipe');if(!el)return;const on=!!(M&&!M.demo&&!M.paused&&M.sp&&M.sp.phase==='aim'&&(M.sp.user||M.sp.udef)&&!M.replay);
 if(el.hidden===on){el.hidden=!on}document.body.classList.toggle('setp',on||!!(M&&M.spCam>0&&!M.demo));if(on)swipeLayer()}

/* ---------- disputa de pênaltis com a mesma câmera ---------- */
function startPens(){sfx.whistle(3);M.state='pens';M.view='field';M.spCam=1;M.charging=false;
 const ord=t=>M.tp[t].filter(p=>p.role!==0).sort((a,b)=>b.o+(b===M.pro?9:0)-a.o-(a===M.pro?9:0)).concat(M.tp[t].filter(p=>p.role===0));
 M.pens={k:[[],[]],phase:'intro',t:0,turn:0,ord:[ord(0),ord(1)],idx:[0,0],res:''};
 for(const p of M.players){p.vx=p.vy=0;p.slide=0;p.down=0;p.pose=0;p.gd=null;p.dz=0}
 lineUpPens();showMsg(t_('mPens'),false,1.8)}
function lineUpPens(){M.tp.forEach((tp,t)=>tp.forEach((p,i)=>{if(M.sp&&(p===M.sp.taker||p===M.sp.g))return;p.x=W/2-20+i*4;p.y=H/2-40+t*80+(i%2)*10;p.fx=1;p.fy=0;p.vx=p.vy=0}))}
function nextKick(){const P=M.pens;P.turn=P.k[0].length<=P.k[1].length?0:1;const t=P.turn,o=P.ord[t],tk=o[P.idx[t]%o.length];P.idx[t]++;
 M.teams[t].dir=1;M.teams[t^1].dir=-1;startSpot('pk',t,0,0,tk);const g=M.sp.g;lineUpPens();for(const p of[tk,g])0;M.state='pens';tk.x=M.sp.x-16;tk.y=H/2+5;tk.fx=1;tk.fy=0;g.x=W-3;g.y=H/2;g.fx=-1;g.fy=0;M.sp.so=true;M.sp.user=userSide(t);M.sp.udef=false;P.phase='kick';P.t=0;P.res='';M.spCam=1}
function pensDone(){const P=M.pens,a=P.k[0].filter(Boolean).length,b=P.k[1].filter(Boolean).length,na=P.k[0].length,nb=P.k[1].length;
 if(na<=5&&nb<=5){if(a+5-na<b||b+5-nb<a)return true;if(na===5&&nb===5)return a!==b;return false}return na===nb&&a!==b}
function pensStep(dt){const P=M.pens;P.t+=dt;
 if(P.phase==='intro'){if(P.t>1.8)nextKick();return}
 const sp=M.sp;
 if(P.phase==='kick'){setpStep(dt);
  if(sp&&sp.phase==='flight'){const r=spotResolve(sp,dt);
   for(const p of M.players)if(p.gd)gkDiveStep(p,dt);ballStepSpin(dt);
   if(r||sp.t>1.6){const goal=r==='goal'||(!r&&false);P.k[P.turn].push(goal);P.res=goal?'pGoal':r==='save'?'pSaved':'pMiss';P.phase='res';P.t=0;
    if(goal&&P.turn===0||!goal&&P.turn===1)sfx.goal();else sfx.touch();showMsg(t_(P.res),false,1.4)}}
  return}
 if(P.phase==='res'){ballStepSpin(dt);for(const p of M.players)if(p.gd)gkDiveStep(p,dt);
  if(P.t>1.7){if(pensDone()){M.pk=[P.k[0].filter(Boolean).length,P.k[1].filter(Boolean).length];M.sp=null;M.state='end';M.stateT=1;M.ended=false;sfx.whistle(3)}else nextKick()}}}
// bola livre só com física (sem regras), usada na disputa
function ballStepSpin(dt){const b=M.ball;if(b.owner)return;applySpin(b,dt);b.x+=b.vx*dt;b.y+=b.vy*dt;
 if(b.z>0||b.vz>0){b.vz-=G*dt;b.z+=b.vz*dt;if(b.z<=0){b.z=0;b.vz=b.vz<-60?-b.vz*.4:0}}else{const f=Math.max(0,1-1.2*dt);b.vx*=f;b.vy*=f}
 const gx=M.sp?M.sp.gx:W;if(Math.abs(b.x-gx)<GD&&(b.x-gx)*(M.sp?M.sp.d:1)>0){if(Math.abs(b.y-H/2)<GW/2&&b.z<GH){if(Math.abs(b.x-gx)>GD-4){b.vx*=-.15}b.vx*=.9;b.vy*=.9}}
 b.rot+=hyp(b.vx,b.vy)*dt*.15}
function applySpin(b,dt){if(!b.spin)return;const s=hyp(b.vx,b.vy);if(s<30){b.spin=0;return}b.vx+=-b.vy/s*b.spin*dt;b.vy+=b.vx/s*b.spin*dt;if(b.z<=0)b.spin*=Math.max(0,1-4*dt)}
const _ballStep=ballStep;
ballStep=function(dt,active){const b=M.ball;if(!b.owner&&b.spin)applySpin(b,dt);_ballStep(dt,active)};

/* ---------- passo da partida ---------- */
const _step=step;
step=function(dt){if(!M)return;
 if(M.spCam>0&&M.state!=='setp'&&M.state!=='pens'){M.spCam-=dt;if(M.spCam<=0)M.spCam=0}
 if(M.state==='foul'||M.state==='walk'||M.state==='setp'){M.stepN++;M.stateT+=dt;
  if(M.state==='foul'){for(const p of M.players){p.want=0;p.manual=false;p.sprint=false}foulStep(dt)}
  else if(M.state==='walk')walkStep(dt);
  else{for(const p of M.players){p.want=0;p.manual=false;p.sprint=false}setpStep(dt)}
  if(M.state==='foul'||M.state==='walk'||M.state==='setp'){for(const p of M.players)if(!p._cm)move(p,dt);if(M.state!=='setp')separate();ballStep(dt,false)}
  refStep(dt);if(M.stepN%2===0)recFrame();swipeUI();clearInp();return}
 if(M.state==='play'&&M.pkShot){const r=spotResolve(M.pkShot,dt);if(r){const sp=M.pkShot;M.pkShot=null;if(r!=='goal'&&M.rt&&sp.taker===M.pro)rtAdd('off')}else if(M.ball.owner||M.ball.kickT>1.6)M.pkShot=null}
 for(const p of M.players){if(p.shoutT>0)p.shoutT-=dt;if(p.callT>0){p.callT-=dt;if(p.callT<=0&&(p.pose===12||p.pose===14))p.pose=0}if(p.cardT>0){p.cardT-=dt;if(p.cardT<=0)p.card=null}if(p.pose>=10&&p.pose<=12)p.poseT+=dt;if(p.pose===9&&M.state==='play'&&p.poseT>1.2)p.pose=0}
 _step(dt);if(M)refStep(dt);swipeUI()};
// o cobrador só perde a pose quando a bola sai; gravação com os 22 (expulsos ficam fora da tela)
function recFrame(){if(!REC.meta)return;const o=(REC.n%REC_CAP)*REC_STRIDE,B=REC.buf;let j=o;
 for(const p of M.all){B[j++]=p.x;B[j++]=p.y;B[j++]=p.fx;B[j++]=p.fy;B[j++]=p.pose?p.poseT:p.ph;B[j++]=hyp(p.vx,p.vy);B[j++]=(p.slide>0||p.down>0?1:0)+(p.stun>0?2:0)+(p.pose|0)*4}
 const b=M.ball;B[j++]=b.x;B[j++]=b.y;B[j++]=b.z;B[j++]=b.rot;B[j++]=M.ctrl&&!M.demo?M.all.indexOf(M.ctrl):-1;B[j++]=M.score[0];B[j++]=M.score[1];B[j++]=curMin();
 REC.n++}
function recReset(){REC.n=0;REC.meta={kits:[M.teams[0].kit,M.teams[1].kit],teams:[M.teams[0].i,M.teams[1].i],
 pl:M.all.map(p=>({team:p.team,role:p.role,skin:p.skin,hair:p.hair,hs:p.hs,bd:p.bd,ey:p.ey,num:p.num,nm:p.nm||'',sl:p.sl,so:p.so,tu:p.tu,bc:p.bc}))}}
function finishMatch(){
 if(M.demo){newDemo();return}
 const all=M.all;
 const r={a:M.teams[0].i,b:M.teams[1].i,ga:M.score[0],gb:M.score[1],pa:M.pk?M.pk[0]:null,pb:M.pk?M.pk[1]:null,goals:M.goals.slice(),cards:M.cards.slice(),
  xi:[all.filter(p=>p.team===0).map(p=>p.pid),all.filter(p=>p.team===1).map(p=>p.pid)],pst:all.filter(p=>p.pid!=null).map(p=>[p.pid,p.team,{...p.st}]),prt:M.rt?rtFinal():null,subIn:M.subIn||null};
 const f=M.onEnd;sfx.crowd(.02);if(f)f(r)}
function updateCtrl(dt){
 const b=M.ball;M.swCd-=dt;
 if(M.pro){M.ctrl=M.pro;return}
 if(M.proOff){M.ctrl=null;return}
 if(b.owner&&b.owner.team===0&&b.owner.role!==0){M.ctrl=b.owner;return}
 if(!M.ctrl||M.ctrl.role===0||M.ctrl.off){M.ctrl=M.near[0][0];return}
 if(b.intended&&b.intended.team===0)return;
 if(M.swCd>0)return;
 const n=M.near[0][0];if(!n||n===M.ctrl)return;
 const dc=hyp(M.ctrl.x-b.x,M.ctrl.y-b.y),dn=hyp(n.x-b.x,n.y-b.y),idle=hyp(I.wx,I.wy)<.2;
 if((idle&&dc>dn+45)||dc>dn+220){M.ctrl=n;M.swCd=.7}}
// rating: novos lances
Object.assign(RT_EV,{foul:[-.12,'rFoul'],yc:[-.35,'rYellow'],rc:[-1.4,'rRed'],fwon:[.1,'rFouled'],pkw:[.3,'rPkWon'],pkc:[-.45,'rPkConc']});

function rtFinal(){const R=M.rt,p=M.pro||M.proOff;if(!R||!p)return null;const gf=M.score[p.team],ga=M.score[p.team^1];
 if(gf>ga)rtAdd('win');else if(gf<ga)rtAdd('loss');
 if(ga===0&&p.role<=2&&!p.off)rtAdd('cs',p.role===1?1:.4);
 return{v:Math.round(R.v*10)/10,log:R.log.slice(),from:R.from}}
const _setKickoff=setKickoff;
setKickoff=function(team){if(M){M.sp=null;M.pkShot=null;M.spCam=0;M.foul=null;M.rtw=null;for(const p of M.players){p.gd=null;p.dz=0;p.down=0;p.wall=false;p.card=null;p.cardT=0}}_setKickoff(team)};

/* ---------- passes: adiantado para quem corre, no pé para quem está parado; quem recebe vai na bola ---------- */
function passTo(p,q,lob,err){const b=M.ball,qs=hyp(q.vx,q.vy),run=qs>RUN*.45&&q.want!==0;let tx=q.x,ty=q.y,sp=0;
 if(run){for(let k=0;k<4;k++){const d=hyp(tx-b.x,ty-b.y);sp=passSpeed(d,lob);const t=lob?d/(sp*.95):-Math.log(Math.max(.08,1-d/sp));tx=clamp(q.x+q.vx*t*.92,8,W-8);ty=clamp(q.y+q.vy*t*.92,8,H-8)}}
 const d=hyp(tx-b.x,ty-b.y);sp=passSpeed(d,lob);const vz=lob?G*(d/sp*.9)/2:0;
 kickAt(p,tx,ty,sp,vz,err,'pass');b.intended=q;q.rcv={x:tx,y:ty,lead:run};
 if(p.team===0&&!M.demo&&!M.pro&&q.role!==0){M.ctrl=q;M.swCd=.4}}
// onde dá para encontrar a bola primeiro, seguindo a trajetória real (atrito no chão, gravidade no alto)
function ballAt(t){const b=M.ball;if(b.z>0||b.vz>0){const z=b.z+b.vz*t-G*t*t/2;return[b.x+b.vx*t,b.y+b.vy*t,Math.max(0,z)]}const k=1-Math.exp(-t);return[b.x+b.vx*k,b.y+b.vy*k,0]}
function intercept(p){const b=M.ball,vmax=RUN*p.spd*(p.en>.1?1.35:1);
 if(b.owner||hyp(b.vx,b.vy)<25){p.tx=b.x;p.ty=b.y;p.want=1;p.sprint=hyp(b.x-p.x,b.y-p.y)>30;return}
 let best=null;for(let t=.05;t<=3;t+=.05){const q=ballAt(t);if(q[0]<-5||q[0]>W+5||q[1]<-5||q[1]>H+5)break;if(q[2]>15)continue;const dd=hyp(q[0]-p.x,q[1]-p.y);if(dd/vmax<=t+.04){best=[q[0],q[1],t,dd];break}}
 if(!best){const q=ballAt(3);best=[clamp(q[0],0,W),clamp(q[1],0,H),3,hyp(q[0]-p.x,q[1]-p.y)]}
 // passe adiantado: se a bola chega no ponto combinado, o recebedor continua a corrida até lá
 if(b.intended===p&&p.rcv&&p.rcv.lead){const r=p.rcv;let tr=null;for(let t=.05;t<=3;t+=.05){const q=ballAt(t);if(hyp(q[0]-r.x,q[1]-r.y)<12){tr=t;break}}if(tr&&hyp(r.x-p.x,r.y-p.y)/vmax<=tr+.1){best=[r.x,r.y,tr,hyp(r.x-p.x,r.y-p.y)]}}
 p.tx=best[0];p.ty=best[1];p.want=1;p.sprint=best[3]/Math.max(.05,best[2])>RUN*p.spd*.85||best[3]>40}

/* ---------- pedir passe e pedir chute (carreira de jogador) ---------- */
function shout(p,key,pose){p.shout=t(key);p.shoutT=1.4;p.pose=pose;p.poseT=0;p.callT=1.4}
const _userThink=userThink;
userThink=function(p,dt){const b=M.ball,has=b.owner===p,mate=b.owner&&b.owner.team===p.team&&b.owner!==p;
 if(M.pro&&p===M.pro&&mate&&M.state==='play'){
  if(I.down.b){M.call=2.5;shout(p,'shPass',12);sfx.touch&&0}
  if(I.down.a){M.askShot=1.2;shout(p,'shShoot',14)}
  I.down.a=false;I.down.b=false}
 // quem vai receber não foge da bola: corre para encontrá-la (o direcional só desvia se apontar para longe dela)
 if(!has&&b.intended===p&&!b.owner&&M.state==='play'){const m=hyp(I.wx,I.wy),dx=b.x-p.x,dy=b.y-p.y,d=hyp(dx,dy)||1,dot=m>.1?(I.wx*dx+I.wy*dy)/(m*d):1;
  if(m<.2||b.kickT<.55||dot>-.45){intercept(p);if(I.held.sprint)p.sprint=true;p.manual=false;
   if(!M.pro&&I.down.b)switchCtrl();return}}
 _userThink(p,dt)};
const _carrierThink=carrierThink;
carrierThink=function(p,dt){
 if(M.pro&&p.team===M.pro.team&&p!==M.pro&&M.state==='play'&&!p.rt){const q=M.pro;
  if(M.askShot>0){M.askShot-=dt;if(M.askShot<1.05){M.askShot=0;aiShoot(p);return}}
  if(M.call>0){const dd=hyp(q.x-p.x,q.y-p.y);if(dd>28){const ln=laneOpen(p,q);passTo(p,q,ln<10||dd>300,M.teams[p.team].ai.passErr*.8);M.call=0;return}}}
 _carrierThink(p,dt)};
const _stp=setTouchMode;
setTouchMode=function(){_stp();if(!M||!M.pro)return;const b=M.ball,mate=b.owner&&b.owner.team===M.pro.team&&b.owner!==M.pro;
 setTouchMode.k+=mate?'t':'';if(mate){$('bA').textContent=t('bAskShot');$('bB').textContent=t('bAskPass')}};
// escolha do passe olhando o ponto onde a bola vai chegar (adiantado para quem corre), não só onde o colega está
function passPt(p,q,lob){const b=M.ball,run=hyp(q.vx,q.vy)>RUN*.45&&q.want!==0;if(!run)return[q.x,q.y];let tx=q.x,ty=q.y;
 for(let k=0;k<3;k++){const d=hyp(tx-b.x,ty-b.y),sp=passSpeed(d,lob),t=lob?d/(sp*.95):-Math.log(Math.max(.08,1-d/sp));tx=clamp(q.x+q.vx*t*.92,8,W-8);ty=clamp(q.y+q.vy*t*.92,8,H-8)}return[tx,ty]}
function aiPass(p,mode){
 const T=M.teams[p.team],d=T.dir,ai=T.ai;let best=null,bs=-1e9;
 for(const q of M.tp[p.team]){if(q===p||q.role===0)continue;
  const dx=q.x-p.x,dy=q.y-p.y,dist=hyp(dx,dy);if(dist<45||dist>(mode==='gk'?580:440))continue;
  const fw=dx*d;if(mode==='fwd'&&fw<20)continue;
  if((mode==='cross'||mode==='box')&&!inOppBox(q.x,q.y,p.team))continue;
  const pt=passPt(p,q,false),open=Math.min(laneOpen(p,q),laneTo(p.x,p.y,pt[0],pt[1],p.team)),sp=Math.min(nearestOppDist(q),minOppAt(pt[0],pt[1],p.team));
  if(mode==='safe'&&(open<20||sp<34))continue;
  if(mode==='gk'&&(open<34||sp<48||fw<30||minOppAt(p.x+(q.x-p.x)*.5,p.y+(q.y-p.y)*.5,p.team)<40))continue;
  let s=fw/75+Math.min(open,50)/16+Math.min(sp,70)/26-Math.abs(dist-(T.pdist||170))/200+rnd()*.6*ai.crea+(q.run>0?.8:0)+(q===M.pro?.6:0)+(inOppBox(q.x,q.y,p.team)?.8:0)+(q===M.pro&&M.call>0?4:0);
  if(open<12&&dist<260)s-=3.5;if(open<7)s-=2;if(s>bs){bs=s;best=q}}
 if(!best){if(mode==='cross'){const gx=d>0?W:0;kickAt(p,gx-d*(90+rnd()*40),H/2+(rnd()-.5)*90,380,140,ai.passErr,'pass');return true}return false}
 const dist=hyp(best.x-p.x,best.y-p.y),pt=passPt(p,best,false);
 passTo(p,best,mode==='cross'||dist>270||laneTo(p.x,p.y,pt[0],pt[1],p.team)<11,ai.passErr*p.pas);p.run=mode==='fwd'||mode==='any'?(rnd()<.4*ai.crea?1.3:0):0;return true}

// Ligue 1: calção, meião e padrão das camisas
Object.assign(KITS,{OLM:{sh:'#ffffff',so:'#ffffff'},ASM:{p:'diag',sh:'#ffffff',so:'#e30613'},OLY:{sh:'#ffffff',so:'#ffffff'},NIC:{p:'vstripes',sh:'#111111',so:'#111111'},REN:{sh:'#111111',so:'#111111'},
 STR:{sh:'#ffffff',so:'#009fe3'},BST:{sh:'#e2001a',so:'#e2001a'},TOU:{sh:'#5c2d91',so:'#5c2d91'},PFC:{sh:'#1b2a4e',so:'#1b2a4e'},AUX:{sh:'#ffffff',so:'#ffffff'},ANG:{p:'vstripes',sh:'#111111',so:'#111111'},
 LOR:{sh:'#111111',so:'#f58220'},HAC:{p:'halves',sh:'#0b2a4a',so:'#0b2a4a'},LMF:{sh:'#e2001a',so:'#e2001a'},TRO:{sh:'#1d4f91',so:'#ffffff'},LIL:{sh:'#1d2a5b',so:'#e01e13'},PSG:{p:'cband',sh:'#004170',so:'#004170'}});
Object.assign(KITS,X_KITS);
Object.assign(KITS,{PSV:{p:'vstripes',sh:'#111111',so:'#dd0000'},VIK:{sh:'#1d3f94',so:'#1d3f94'}});
