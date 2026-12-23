// SoccerGame — três uniformes por time (principal, reserva e terceiro), desenho da camisa e escolha antes do jogo.
// Cores dos uniformes 2026/27 dos clubes grandes (camisa, detalhe, padrão, calção, meião); os outros times usam as
// cores do clube para o principal e o reserva, e o terceiro é escolhido para não parecer com os outros dois.
// Padrões: plain, vstripes (listras), pin (listras finas), hoops (faixas), thoops (faixas finas), halves (metades),
// diag, band (faixa no peito), cband (faixa central), cross, sash (faixa diagonal), checks (xadrez), sleeves (mangas), fade (degradê)
const KIT3={
 // Premier League (camisa, detalhe, padrão, calção, meião)
 ARS:['#e30613 #ffffff sleeves #ffffff #e30613','#1b2a4a #f2c12e diag #1b2a4a #1b2a4a','#f3e7a1 #1b2a4a plain #1b2a4a #f3e7a1'],
 AVL:['#670e36 #95bfe5 sleeves #ffffff #95bfe5','#111111 #d4af37 plain #111111 #111111','#a9d4ef #670e36 plain #a9d4ef #a9d4ef'],
 BOU:['#da291c #111111 vstripes #111111 #111111','#7d5bbe #ffffff diag #7d5bbe #7d5bbe','#efe8d4 #111111 plain #111111 #efe8d4'],
 BRE:['#e30613 #ffffff vstripes #111111 #111111','#14213d #efe6d2 pin #14213d #14213d',null],
 BHA:['#0057b8 #ffffff pin #ffffff #0057b8','#f4f4f4 #0057b8 pin #f4f4f4 #f4f4f4','#0b4f5c #2fd6c9 plain #0b4f5c #0b4f5c'],
 CHE:['#034694 #d4af37 plain #034694 #ffffff','#111111 #d4af37 plain #111111 #111111',null],
 COV:['#59c3f2 #ffffff vstripes #59c3f2 #59c3f2','#efe8da #f26b4f plain #1b2a4a #efe8da','#7b3fc4 #ffffff plain #7b3fc4 #7b3fc4'],
 CRY:['#f4f4f4 #c4122e sash #1b458f #f4f4f4','#111111 #c4122e plain #111111 #111111','#1b458f #c4122e vstripes #1b458f #1b458f'],
 EVE:['#003399 #ffd200 plain #ffffff #ffffff','#f4f4f4 #1b2a4a pin #1b2a4a #f4f4f4','#6b7148 #f28c28 plain #6b7148 #6b7148'],
 FUL:['#f4f4f4 #cc0000 plain #111111 #f4f4f4','#cc0000 #111111 checks #111111 #111111','#9fd3f0 #ff6fae plain #9fd3f0 #9fd3f0'],
 HUL:['#f18a01 #111111 vstripes #111111 #f18a01','#f4f4f4 #f18a01 plain #111111 #f4f4f4','#111111 #f18a01 plain #111111 #111111'],
 IPS:['#0044a9 #ffffff plain #ffffff #0044a9','#efe6d2 #0044a9 pin #efe6d2 #efe6d2',null],
 LEE:['#f4f4f4 #0060a9 thoops #f4f4f4 #f4f4f4','#ffcd00 #111111 plain #ffcd00 #ffcd00','#111111 #c0c6cc plain #111111 #111111'],
 LIV:['#a6192e #ffffff plain #a6192e #a6192e','#f4f4f4 #c8102e plain #f4f4f4 #f4f4f4','#111111 #7a1f2b plain #111111 #111111'],
 MCI:['#6cabdd #ffffff fade #9cc9ea #6cabdd','#111111 #f2c12e plain #111111 #111111','#f4f4f4 #6cabdd cband #f4f4f4 #f4f4f4'],
 MUN:['#da291c #ffffff plain #ffffff #111111','#1e4fb5 #da291c plain #1e4fb5 #1e4fb5','#f3eedf #7a1f2b plain #f3eedf #f3eedf'],
 NEW:['#1a1a1a #ffffff vstripes #111111 #111111','#6f8399 #ffffff plain #6f8399 #6f8399','#c9a3c9 #4b1f5c plain #c9a3c9 #c9a3c9'],
 NFO:['#dd0000 #ffffff plain #ffffff #dd0000','#1f4d36 #dd0000 plain #1f4d36 #1f4d36','#8ecae6 #ffffff plain #8ecae6 #8ecae6'],
 SUN:['#eb172b #ffffff vstripes #111111 #eb172b','#f28cb1 #111111 plain #111111 #f28cb1','#111111 #b87333 plain #111111 #111111'],
 TOT:['#f4f4f4 #132257 plain #132257 #f4f4f4','#132257 #ff3e9a diag #132257 #132257','#5b2a86 #ffffff plain #5b2a86 #5b2a86'],
 // outros grandes da Europa
 BAR:['#a50044 #004d98 vstripes #004d98 #004d98','#1a1a2e #6a3d9a fade #1a1a2e #1a1a2e','#b9e3c6 #5f7f64 halves #1b2a4a #b9e3c6'],
 RMA:['#f5f5f5 #0f4d3a plain #f5f5f5 #f5f5f5','#0f4d3a #efeee5 plain #0f4d3a #0f4d3a','#e8559b #f3efe3 plain #e8559b #e8559b'],
 ATM:['#cb3524 #ffffff vstripes #1c2c5b #cb3524','#1c2c5b #cb3524 plain #1c2c5b #1c2c5b',null],
 BAY:['#c8102e #d4af37 plain #c8102e #c8102e','#f4f4f4 #c8102e plain #f4f4f4 #f4f4f4',null],
 BVB:['#fde100 #111111 plain #111111 #fde100','#2b2b2b #fde100 plain #111111 #111111',null],
 B04:['#e32221 #111111 band #111111 #e32221','#f4f4f4 #e32221 plain #f4f4f4 #f4f4f4',null],
 MIL:['#c8102e #111111 vstripes #ffffff #111111','#f4f4f4 #c8102e plain #f4f4f4 #f4f4f4',null],
 INT:['#0068a8 #111111 vstripes #111111 #111111','#f4f4f4 #0068a8 pin #f4f4f4 #f4f4f4',null],
 JUV:['#f4f4f4 #111111 vstripes #ffffff #f4f4f4','#f4a7c2 #111111 plain #111111 #f4a7c2',null],
 NAP:['#12a0d7 #ffffff plain #ffffff #12a0d7','#f4f4f4 #12a0d7 plain #f4f4f4 #f4f4f4',null],
 ROM:['#8e1f2f #f0bc42 plain #ffffff #111111','#f4f4f4 #8e1f2f plain #f4f4f4 #f4f4f4',null],
 PSG:['#004170 #da291c cband #004170 #004170','#f4f4f4 #004170 cband #f4f4f4 #f4f4f4',null],
 OLM:['#f4f4f4 #2faee0 plain #f4f4f4 #f4f4f4','#2faee0 #ffffff plain #2faee0 #2faee0',null],
 AJA:['#f4f4f4 #d2122e cband #f4f4f4 #f4f4f4','#111111 #d2122e plain #111111 #111111',null],
 PSV:['#ed1c24 #ffffff vstripes #111111 #ed1c24','#111111 #ed1c24 plain #111111 #111111',null],
 FEY:['#e0001b #ffffff halves #111111 #111111','#111111 #e0001b plain #111111 #111111',null],
 FCP:['#1f4b9e #ffffff vstripes #1f4b9e #1f4b9e','#f4f4f4 #1f4b9e plain #f4f4f4 #f4f4f4',null],
 SCP:['#008057 #ffffff hoops #111111 #008057','#111111 #008057 plain #111111 #111111',null],
 SLB:['#e30613 #ffffff plain #ffffff #e30613','#111111 #e30613 plain #111111 #111111',null],
 CLT:['#0a8a3c #ffffff hoops #ffffff #ffffff','#a9c2b0 #111111 vstripes #111111 #111111',null],
 // seleções
 BRA:['#ffdc02 #009739 plain #1b46a1 #ffffff','#1b46a1 #ffdc02 plain #ffffff #1b46a1',null],
 ARG:['#75aadb #ffffff vstripes #111111 #ffffff','#1b2a4a #75aadb plain #1b2a4a #1b2a4a',null],
 POR:['#c8102e #0a7a3d plain #0a7a3d #c8102e','#f4f4f4 #0a7a3d plain #f4f4f4 #f4f4f4',null],
 ESP:['#c60b1e #ffc400 plain #1b2a4a #1b2a4a','#f4f4f4 #c60b1e plain #f4f4f4 #f4f4f4',null],
 FRA:['#1b2a6b #ffffff plain #ffffff #c8102e','#f4f4f4 #1b2a6b plain #f4f4f4 #f4f4f4',null],
 ALE:['#f4f4f4 #111111 plain #111111 #f4f4f4','#1b2a4a #e30613 plain #1b2a4a #1b2a4a',null],
 ING:['#f4f4f4 #1b2a4a plain #1b2a4a #f4f4f4','#c8102e #1b2a4a plain #c8102e #c8102e',null],
 ITA:['#1f5bc4 #ffffff plain #ffffff #1f5bc4','#f4f4f4 #1f5bc4 plain #f4f4f4 #f4f4f4',null],
 HOL:['#f36c21 #1b2a4a plain #f36c21 #f36c21','#1b2a4a #f36c21 plain #1b2a4a #1b2a4a',null],
 CRO:['#f4f4f4 #d71920 checks #f4f4f4 #1b2a4a','#1b2a4a #d71920 plain #1b2a4a #1b2a4a',null],
 URU:['#5cbfeb #111111 plain #111111 #111111','#f4f4f4 #5cbfeb plain #f4f4f4 #f4f4f4',null],
 BEL:['#c8102e #111111 plain #c8102e #c8102e','#f4f4f4 #c8102e plain #f4f4f4 #f4f4f4',null],
 MEX:['#0a6b3d #ffffff plain #ffffff #c8102e','#f4f4f4 #0a6b3d plain #f4f4f4 #f4f4f4',null],
 EUA:['#f4f4f4 #1b2a6b plain #f4f4f4 #f4f4f4','#1b2a6b #c8102e plain #1b2a6b #1b2a6b',null],
 JAP:['#1b2a6b #ffffff plain #1b2a6b #1b2a6b','#f4f4f4 #1b2a6b plain #f4f4f4 #f4f4f4',null]};
// terceiros uniformes possíveis: cores que costumam aparecer e que destacam das cores do clube
const KIT_POOL=['#111111','#1b2a4a','#f4f4f4','#7a1f3d','#1f5c45','#5b2a86','#f2c230','#5cb8e6','#e8642a','#8a9099','#f3a6c4','#1f9e94','#c9b37a','#2b4fa0'];
const KIT_NAMES=['kit_0','kit_1','kit_2'];
function kitParse(s){const[c1,c2,pat,sh,so]=s.split(' ');return{c1,c2,pat:pat||'plain',sh:sh||c1,so:so||c1}}
function rgbDist(a,b){const x=rgb(a),y=rgb(b);return hyp(x[0]-y[0],x[1]-y[1],x[2]-y[2])}
function kitThird(T,h,a){const n=KIT_POOL.length,s0=Math.floor(hashN(T.s+'3k')*n);
 for(let k=0;k<n;k++){const c=KIT_POOL[(s0+k)%n];if(rgbDist(c,h.c1)>150&&rgbDist(c,a.c1)>150&&rgbDist(c,h.c2)>90){
   const lt=lightC(c),c2=[T.c1,T.c2,T.a2].find(x=>x&&rgbDist(x,c)>170)||(lt?'#111111':'#ffffff');return{c1:c,c2,pat:hashN(T.s+'p')<.22?'band':'plain',sh:c,so:c}}}
 return{c1:'#8a9099',c2:'#111111',pat:'plain',sh:'#111111',so:'#8a9099'}}
// k = 0 principal, 1 reserva, 2 terceiro
function kitsOf(i){const T=TEAMS[i];if(!T)return[];const key=[T.c1,T.c2,T.a1,T.a2,T.logo,T.kit].join('|');if(T._k3&&T._k3k===key)return T._k3;T._k3k=key;const O=KIT3[T.s]||[];
 const base=kitFor(i,false),away=kitFor(i,true);
 const h=O[0]?kitParse(O[0]):{c1:base.c1,c2:base.c2,pat:base.pat||'plain',sh:base.sh,so:base.so};
 let a=O[1]?kitParse(O[1]):{c1:away.c1||'#f4f4f4',c2:away.c2||T.c1,pat:'plain',sh:away.c1||'#f4f4f4',so:away.c1||'#f4f4f4'};
 if(rgbDist(a.c1,h.c1)<110)a={c1:lightC(h.c1)?'#1b2a4a':'#f4f4f4',c2:h.c1,pat:'plain',sh:lightC(h.c1)?'#1b2a4a':'#f4f4f4',so:lightC(h.c1)?'#1b2a4a':'#f4f4f4'};
 const th=O[2]?kitParse(O[2]):kitThird(T,h,a);
 T._k3=[h,a,th].map(k=>({...k,logo:T.logo||null}));return T._k3}
function kitN(i,k){const L=kitsOf(i);return L[k]||L[0]}
// reserva padrão para não confundir: o visitante usa o primeiro que não parece com o do mandante
function kitAuto(home,hk,away){const H=kitN(home,hk),L=kitsOf(away);for(let k=0;k<L.length;k++)if(!clash(H.c1,L[k].c1)&&rgbDist(H.c1,L[k].c1)>140)return k;return 1}

/* ---------- camisa desenhada (vitrine dos uniformes) ---------- */
let SH_N=0;
function kitPatBody(P,c,id){let r='';switch(P){
 case'vstripes':for(let x=30;x<72;x+=9)r+=`<rect x="${x}" y="0" width="4.5" height="100"/>`;break;
 case'pin':for(let x=30;x<72;x+=4)r+=`<rect x="${x}" y="0" width=".9" height="100"/>`;break;
 case'hoops':for(let y=16;y<96;y+=13)r+=`<rect x="0" y="${y}" width="100" height="6.5"/>`;break;
 case'thoops':for(let y=14;y<96;y+=6)r+=`<rect x="0" y="${y}" width="100" height="1.6"/>`;break;
 case'halves':r=`<rect x="50" y="0" width="50" height="100"/>`;break;
 case'diag':r=`<path d="M100 0V100H0Z"/>`;break;
 case'band':r=`<rect x="0" y="34" width="100" height="11"/>`;break;
 case'cband':r=`<rect x="44" y="0" width="12" height="100"/>`;break;
 case'cross':r=`<rect x="45" y="0" width="10" height="100"/><rect x="0" y="34" width="100" height="10"/>`;break;
 case'sash':r=`<path d="M26 14L38 8L76 82L76 96L64 96L26 28Z"/>`;break;
 case'checks':for(let i=0;i<6;i++)for(let j=0;j<9;j++)if((i+j)%2)r+=`<rect x="${26+i*8}" y="${8+j*10}" width="8" height="10"/>`;break}
 return r}
// camisa de frente: corpo, mangas, gola, punhos, padrão e escudo
function shirtSVG(kit,o={}){const id='sh'+(++SH_N),c1=kit.c1,c2=kit.c2,P=kit.pat||'plain',sl=P==='sleeves'?c2:c1;
 const body='M30 13L41 8Q50 15 59 8L70 13L72 40L72 92Q50 96 28 92L28 40Z',slL='M30 13L10 26L18 43L28 38Z',slR='M70 13L90 26L82 43L72 38Z';
 const fade=P==='fade'?`<linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`:'';
 const pat=P!=='fade'&&P!=='sleeves'&&P!=='plain'?`<g clip-path="url(#${id}c)" fill="${c2}">${kitPatBody(P,c2,id)}</g>`:'';
 const crest=kit.logo?`<image href="logos/${kit.logo}.png" x="56" y="24" width="10" height="10"/>`:`<circle cx="61" cy="29" r="3.6" fill="${c2}"/>`;
 return`<svg class="shirt ${o.cls||''}" viewBox="6 4 88 94" aria-hidden="true"><defs><clipPath id="${id}c"><path d="${body}"/></clipPath>${fade}
  <linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".22" stop-color="#000" stop-opacity="0"/><stop offset=".78" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient></defs>
  <path d="${slL}" fill="${sl}"/><path d="${slR}" fill="${sl}"/><path d="M10 26L18 43M90 26L82 43" stroke="${P==='sleeves'?c1:c2}" stroke-width="2.6"/>
  <path d="${body}" fill="${P==='fade'?`url(#${id}f)`:c1}"/>${pat}<path d="${body}" fill="url(#${id}s)"/>
  <path d="M41 8Q50 15 59 8" fill="none" stroke="${c2}" stroke-width="2.8" stroke-linecap="round"/>${crest}
  <path d="M28 40L28 92Q50 96 72 92L72 40" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="1"/></svg>`}
// boneco de corpo inteiro com o uniforme (calção e meião do kit, mangas quando o padrão é de mangas)
function figKit(look,kit,o={}){const k={c1:kit.c1,c2:kit.c2,shc:kit.sh,pat:kit.pat==='sleeves'?'plain':kit.pat,logo:kit.logo};
 let s=figureSVG(look,k,o);const so=kit.so||kit.c1;
 s=s.replace(/(<path d="M45 \d+H56L55 180H46Z" fill=")[^"]+/,'$1'+so).replace(/(<path d="M64 \d+H75L74 180H65Z" fill=")[^"]+/,'$1'+so);
 if(kit.pat==='sleeves')s=s.replace(/(<g class="arm [^>]*>)(<path d="[^"]*" fill=")([^"]+)/g,(m,a,b)=>a+b+kit.c2);
 return s}
// padrões novos também no boneco (cartinhas, elenco) e em campo
{const _kp=kitPatSVG;kitPatSVG=function(kit,tu,id){const P=kit.pat||kit.kit;if(!kit.s&&(P==='pin'||P==='thoops'||P==='fade')){const c=kit.c2,y1=tu?102:110;let r='';
  if(P==='pin')for(let x=41;x<80;x+=3.2)r+=`<rect x="${x}" y="56" width=".8" height="${y1-54}"/>`;else if(P==='thoops')for(let y=62;y<y1;y+=5)r+=`<rect x="38" y="${y}" width="44" height="1.3"/>`;
  else return`<linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${kit.c1}" stop-opacity="0"/><stop offset="1" stop-color="${c}"/></linearGradient><path d="M40 58Q60 52 80 58L82 ${y1}Q60 ${y1+4} 38 ${y1}Z" fill="url(#${id}g)"/>`;
  return`<clipPath id="${id}k"><path d="M40 58Q60 52 80 58L82 ${y1}Q60 ${y1+4} 38 ${y1}Z"/></clipPath><g fill="${c}" clip-path="url(#${id}k)">${r}</g>`}
 return _kp(kit,tu,id)}}
{const _tp=torsoPattern;torsoPattern=function(kit,x,y,w,h,u){if(kit.pat==='pin'){ctx.fillStyle=kit.c2;for(let i=1;i<8;i++)ctx.fillRect(x+i*w/8,y,Math.max(.4,u*.18),h);return}
 if(kit.pat==='thoops'){ctx.fillStyle=kit.c2;for(let i=1;i<7;i++)ctx.fillRect(x,y+i*h/7,w,Math.max(.4,u*.2));return}
 if(kit.pat==='fade'){const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,kit.c2);ctx.fillStyle=g;ctx.fillRect(x,y,w,h);return}
 return _tp(kit,x,y,w,h,u)}}
// partida: os uniformes escolhidos (opt.kits=[k0,k1]); sem escolha, o visitante usa o primeiro que não confunde
{const _nmK=newMatch;newMatch=function(t0,t1,opt={}){const m=_nmK(t0,t1,opt);try{if(m&&!m.demo&&TEAMS[t0]&&TEAMS[t1]){const k0=opt.kits?opt.kits[0]:0,k1=opt.kits?opt.kits[1]:kitAuto(t0,k0,t1);
  m.kitIx=[k0,k1];m.teams[0].kit={...m.teams[0].kit,...kitN(t0,k0)};m.teams[1].kit={...m.teams[1].kit,...kitN(t1,k1)}}}catch(e){console.error(e)}return m}}
function kitApply(k0,k1){if(!M)return;M.kitIx=[k0,k1];M.teams[0].kit={...M.teams[0].kit,...kitN(M.teams[0].i,k0)};M.teams[1].kit={...M.teams[1].kit,...kitN(M.teams[1].i,k1)}}
[['kit_0','Principal','Home','Local','Domicile','Casa','Heim'],['kit_1','Reserva','Away','Visitante','Extérieur','Trasferta','Auswärts'],['kit_2','Terceiro','Third','Tercera','Third','Terza','Ausweich']].forEach(a=>K(...a));
