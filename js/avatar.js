// SoccerGame — jogador de frente em SVG (editor, cartões e a cabeça usada dentro da partida):
// rosto com olhos coloridos, sobrancelhas, nariz, lábios e sombra; 30 cabelos, 14 barbas e 6 cores de olhos
const CEL_KEYS=['plane','knee','siu','sky','fist','dance','heart'];
let FIG_N=0;
function hexMix(a,b,t){const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')}
const HAIR_LIGHT=new Set([3,5,6,8]);
function figHair(hs,hc){
 const cap=`<path d="M42 38Q41 17 60 17Q79 17 78 38Q75 27 60 27Q45 27 42 38Z" fill="${hc}"/>`,
  fade=`<path d="M42.6 40Q41 18 60 17.5Q79 18 77.4 40Q76 31 72 29Q60 26 48 29Q44 31 42.6 40Z" fill="${hc}" opacity=".4"/>`,
  crop=(c)=>`<path d="M45.5 30Q45 16.5 60 16Q75 16.5 74.5 30Q73 27 69 27.5L66 26L62 28L58 26L54 28L50 26.5Q47 27 45.5 30Z" fill="${c}"/>`;
 switch(+hs){
  case 1:return{f:`<path d="M43 36Q43 19 60 19Q77 19 77 36Q73 27 60 27Q47 27 43 36Z" fill="${hc}" opacity=".55"/>`};
  case 2:return{f:`<ellipse cx="54" cy="25" rx="6" ry="3" fill="#fff" opacity=".18"/>`};
  case 3:return{b:`<circle cx="60" cy="13" r="7.5" fill="${hc}"/>`,f:cap};
  case 4:return{b:`<circle cx="60" cy="30" r="25" fill="${hc}"/>`,f:`<path d="M43 34Q47 25 60 25Q73 25 77 34Q74 22 60 21Q46 22 43 34Z" fill="${hc}"/>`};
  case 5:return{b:`<path d="M44 40L41 70M47 42L46 72M76 40L79 70M73 42L74 72" stroke="${hc}" stroke-width="4" stroke-linecap="round"/>`,f:cap+`<path d="M52 19L50 33M60 17V31M68 19L70 33" stroke="#000" stroke-opacity=".28" stroke-width="2"/>`};
  case 6:return{f:`<path d="M42 38Q41 20 56 18Q58 6 72 9Q66 12 70 17Q79 22 78 38Q75 27 62 26Q46 26 42 38Z" fill="${hc}"/>`};
  case 7:return{f:`<path d="M43 36Q43 19 60 19Q77 19 77 36Q73 27 60 27Q47 27 43 36Z" fill="${hc}" opacity=".3"/><path d="M54 30L55 6Q60 3 65 6L66 30Q60 27 54 30Z" fill="${hc}"/>`};
  case 8:return{f:cap+[44,49,55,60,65,71,76].map((x,i)=>`<circle cx="${x}" cy="${[30,23,19,18,19,23,30][i]}" r="5.5" fill="${hc}"/>`).join('')};
  case 9:return{b:`<path d="M40 30Q40 16 60 16Q80 16 80 30V66Q72 70 66 62H54Q48 70 40 66Z" fill="${hc}"/>`,f:`<path d="M42 40Q41 17 60 17Q79 17 78 40Q74 26 62 25L60 30L58 25Q46 26 42 40Z" fill="${hc}"/>`};
  case 10:return{b:`<path d="M74 26Q88 34 82 58Q79 46 72 40Z" fill="${hc}"/>`,f:cap.replace('Q75 27','Q75 25')+`<rect x="74" y="25" width="5" height="4" rx="2" fill="#e0457b"/>`};
  case 11:return{b:[42,46,50,70,74,78].map((x,i)=>`<path d="M${x} 34L${x+(i<3?-4:4)} 68" stroke="${hc}" stroke-width="4.5" stroke-linecap="round"/>`).join(''),f:cap+[47,54,60,66,73].map(x=>`<circle cx="${x}" cy="${x<52||x>68?26:21}" r="3.6" fill="${hc}"/>`).join('')};
  case 12:return{f:`<path d="M43 36Q43 19 60 19Q77 19 77 36Q73 27 60 27Q47 27 43 36Z" fill="${hc}" opacity=".35"/><path d="M45 28Q46 11 62 11Q76 12 75 28Q68 22 60 22Q51 22 45 28Z" fill="${hc}"/>`};
  case 13:return{f:`<path d="M42 38Q41 17 60 17Q79 17 78 38L76 33L72 30L68 32L64 29L59 32L55 29L51 32L47 30L44 34Z" fill="${hc}"/>`};
  // novos
  case 14:return{f:fade+crop(hc)};// degradê com franja curta
  case 15:return{f:fade+[[47,25],[52,20],[58,18],[64,18],[70,20],[73,25],[50,25.5],[55,23.5],[61,22.5],[67,23.5],[71,26]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.3" fill="${hc}"/>`).join('')+[[52,21],[60,19],[67,21],[56,24],[64,24]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.2" fill="#000" opacity=".18"/>`).join('')};// cachos em cima
  case 16:return{f:`<path d="M42.5 37Q41.5 16 60 15Q78.5 16 77.5 37Q76 27 69 25Q60 22.5 51 25Q44 27 42.5 37Z" fill="${hc}"/><path d="M50 22Q60 17 70 22M52 25Q60 20.5 68 25" stroke="#fff" stroke-opacity=".2" stroke-width="1.2" fill="none"/>`};// penteado para trás
  case 17:return{f:`<path d="M42.3 38Q41 17 58 15.5Q79.5 15.5 78 37Q76.5 27 68 25.5Q60 24.5 54.5 27.5L53.5 23Q47 27.5 42.3 38Z" fill="${hc}"/><path d="M53.5 23L55.5 16.5" stroke="#000" stroke-opacity=".25" stroke-width="1"/>`};// risca lateral
  case 18:return{f:`<path d="M42.2 39Q40.5 16 60 15.5Q79.5 16 77.8 39Q77 31 73.5 28Q68 25 61.5 29L60 25.5L58.5 29Q52 25 46.5 28Q43 31 42.2 39Z" fill="${hc}"/><path d="M58.6 28.5Q52 29 47 36Q50 30 56 29.5ZM61.4 28.5Q68 29 73 36Q70 30 64 29.5Z" fill="${hc}"/>`};// repartido no meio
  case 19:return{b:`<circle cx="60" cy="12.5" r="6.2" fill="${hc}"/>`,f:fade+`<path d="M45 29Q45 17 60 16.5Q75 17 75 29Q71 24 60 24Q49 24 45 29Z" fill="${hc}"/><path d="M60 16.5V24" stroke="#000" stroke-opacity=".15" stroke-width="1"/>`};// coque com undercut
  case 20:return{f:`<path d="M42.5 38Q41 18 60 17.5Q79 18 77.5 38Q75 28.5 60 28.5Q45 28.5 42.5 38Z" fill="${hc}"/>`+[46,51,56,64,69,74].map(x=>`<path d="M${x} ${x<50||x>70?33:29}Q${x+(x-60)*.12} 22 ${(60+(x-60)*.55).toFixed(1)} 17.5" stroke="#000" stroke-opacity=".3" stroke-width="1.1" fill="none"/>`).join('')};// tranças rente (cornrows)
  case 21:return{f:fade+[18,22.5,27].map((y,r)=>[0,1,2,3,4,5,6].filter(i=>r<2||i>0&&i<6).map(i=>`<ellipse cx="${46.5+i*4.5}" cy="${y+(Math.abs(i-3)>2?2:0)}" rx="2" ry="3.2" fill="${hc}" stroke="#000" stroke-opacity=".18" stroke-width=".5"/>`).join('')).join('')};// twists curtos
  case 22:return{b:`<path d="M42 30Q40 16 60 16Q80 16 78 30V58Q71 62 66 58Q60 62 54 58Q49 62 42 58Z" fill="${hc}"/><path d="M41 36Q38 52 42 62Q45 68 43 74Q51 70 51 60L49 40ZM79 36Q82 52 78 62Q75 68 77 74Q69 70 69 60L71 40Z" fill="${hc}"/>`,f:`<path d="M42 40Q40 16 60 15.5Q80 16 78 40Q77 52 75 56Q75 40 72 31Q67 26 61 29L60 26L59 29Q53 26 48 31Q45 40 45 56Q43 52 42 40Z" fill="${hc}"/>`};// longo ondulado
  case 23:return{b:`<path d="M44 40Q42 56 46 62Q52 60 54 54H66Q68 60 74 62Q78 56 76 40Z" fill="${hc}"/>`,f:`<path d="M42.5 38Q41 17 60 16.5Q79 17 77.5 38Q75 26.5 60 26Q45 26.5 42.5 38Z" fill="${hc}"/>`};// mullet
  case 24:return{f:`<path d="M42.5 37Q41 18 52 16L54 12L58 15.5L62 11.5L65 15.5L70 13.5L70.5 17.5Q79 21 77.5 37Q76 29 71 27L67 30L64 26.5L60 30L56 26.5L52 30L48 27Q44 29 42.5 37Z" fill="${hc}"/>`};// bagunçado
  case 25:return{f:`<path d="M43 36Q43 19 60 19Q77 19 77 36Q73 27 60 27Q47 27 43 36Z" fill="${hc}" opacity=".6"/><path d="M50.5 21L53.5 28" stroke="#fff" stroke-opacity=".55" stroke-width="1"/>`};// máquina com risco
  case 26:return{f:`<path d="M42.8 37Q42 18 60 17.5Q78 18 77.2 37Q76.5 28 71.5 27Q68.5 22.5 64.5 24.5Q60 22.8 55.5 24.5Q51.5 22.5 48.5 27Q43.5 28 42.8 37Z" fill="${hc}" opacity=".85"/>`};// entradas
  case 27:return{f:fade+crop(hc==='#efe3a0'||hc==='#c9a15a'?'#f6f2e8':'#efe3a8')};// topo descolorido
  case 28:return{b:`<path d="M41 30Q39 16 60 16Q81 16 79 30L80 62Q70 66 60 62Q50 66 40 62Z" fill="${hc}"/>`,f:`<path d="M42 39Q41 17 60 17Q79 17 78 39L77 52Q75 40 73 31Q60 27 47 31Q45 40 43 52Z" fill="${hc}"/><path d="M43.5 27Q60 19 76.5 27" stroke="#f4f4f4" stroke-width="2.6" fill="none" stroke-linecap="round"/>`};// longo com tiara
  case 29:return{b:[[50,4],[54,1.5],[58,0],[62,0],[66,1.5],[70,4]].map(([x,y])=>`<path d="M60 17L${x} ${y}" stroke="${hc}" stroke-width="3.3" stroke-linecap="round"/>`).join(''),f:fade+`<path d="M45 30Q45 18 60 17.5Q75 18 75 30Q70 25 60 25Q50 25 45 30Z" fill="${hc}"/><rect x="56" y="13.5" width="8" height="3" rx="1.5" fill="#c9a15a"/>`};// dreads presos no alto
  default:return{f:cap};
 }}
function figBeard(bd,hc){const jaw=`M43 38Q44 57 60 58Q76 57 77 38Q76 47 70 49Q60 53 50 49Q44 47 43 38Z`,mus=`M53 46Q60 42 67 46Q64 48 60 46Q56 48 53 46Z`,gt=`M55 51Q60 49 65 51Q65 59 60 60Q55 59 55 51Z`;
 switch(+bd){
  case 1:return`<path d="${jaw}" fill="${hc}" opacity=".32"/>`;
  case 2:return`<path d="${jaw}" fill="${hc}"/><path d="${mus}" fill="${hc}"/>`;
  case 3:return`<path d="${gt}" fill="${hc}"/>`;
  case 4:return`<path d="${mus}" fill="${hc}"/>`;
  case 5:return`<path d="${jaw}" fill="${hc}"/><path d="M49 52Q60 57 71 52Q70 66 60 70Q50 66 49 52Z" fill="${hc}"/><path d="${mus}" fill="${hc}"/>`;
  case 6:return`<path d="${mus}" fill="${hc}"/><path d="${gt}" fill="${hc}"/>`;
  case 7:return`<path d="${jaw}" fill="${hc}" opacity=".55"/><path d="${mus}" fill="${hc}" opacity=".55"/>`;// barba por fazer cheia
  case 8:return`<path d="M44 40Q45 55 60 56Q75 55 76 40Q75 47 70 49Q60 52.5 50 49Q45 47 44 40Z" fill="${hc}"/><path d="${mus}" fill="${hc}"/>`;// barba curta aparada
  case 9:return`<path d="M43.5 39Q45 55 60 56.5Q75 55 76.5 39" fill="none" stroke="${hc}" stroke-width="2.6"/>`;// barba de contorno
  case 10:return`<path d="${jaw}" fill="${hc}"/><path d="M46.5 50Q60 58 73.5 50Q73 67 60 71Q47 67 46.5 50Z" fill="${hc}"/><path d="M52 46.5Q60 41.5 68 46.5Q64 49 60 47Q56 49 52 46.5Z" fill="${hc}"/>`;// barba cheia grande
  case 11:return`<path d="${mus}" fill="${hc}"/><path d="M53 51Q60 49 67 51Q67 54 64 55L62 60H58L56 55Q53 54 53 51Z" fill="${hc}"/>`;// âncora
  case 12:return`<path d="M58.5 51.5H61.5L60.8 55H59.2Z" fill="${hc}"/>`;// cavanhaque mínimo
  case 13:return`<path d="${jaw}" fill="${hc}" opacity=".3"/><path d="${mus}" fill="${hc}"/>`;// bigode e barba rala
 }return''}
// rosto de frente: orelhas, sombra, olhos com íris, sobrancelhas, nariz e boca
function faceSVG(b,id){const sk=SKIN[b.sk|0]||SKIN[1],hc0=HAIR[b.hc|0]||HAIR[0],fcI=b.fc!=null&&b.fc>=0?b.fc|0:b.hc|0,hc=HAIR[fcI]||hc0,ey=EYES[b.ey|0]||EYES[0];
 const dk=hexMix(sk,'#000000',.22),lipU=hexMix(sk,'#6e2626',.5),lipL=hexMix(sk,'#a24848',.38),brow=HAIR_LIGHT.has(fcI)?hexMix(hc,'#4a3520',.35):hc;
 const eye=(cx,s)=>`<path d="M${cx-3.4} 38.3Q${cx} 35.5 ${cx+3.4} 38.3Q${cx} 40.6 ${cx-3.4} 38.3Z" fill="#f5f1ea"/><circle cx="${cx+s*.15}" cy="38.2" r="1.65" fill="${ey}"/><circle cx="${cx+s*.15}" cy="38.2" r=".75" fill="#0c0c0c"/><circle cx="${cx+s*.15+.55}" cy="37.6" r=".45" fill="#fff"/><path d="M${cx-3.6} 38.3Q${cx} 35.2 ${cx+3.6} 38.3" fill="none" stroke="#24160f" stroke-width=".95" stroke-linecap="round"/>`;
 return`<defs><radialGradient id="${id}s" cx=".42" cy=".36" r=".72"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".65" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></radialGradient></defs>`+
  `<rect x="54" y="48" width="12" height="10" fill="${sk}"/><rect x="54" y="52" width="12" height="4" fill="#000" opacity=".14"/>`+
  `<circle cx="42.5" cy="40" r="3.4" fill="${sk}"/><circle cx="77.5" cy="40" r="3.4" fill="${sk}"/><path d="M41.6 38.4Q43.2 38.6 43.3 41M78.4 38.4Q76.8 38.6 76.7 41" stroke="${dk}" stroke-width=".9" fill="none"/>`+
  `<circle cx="60" cy="38" r="17" fill="${sk}"/><circle cx="60" cy="38" r="17" fill="url(#${id}s)"/>`+
  `<path d="M49.8 33.8Q53.4 31.6 57.3 33.1M62.7 33.1Q66.6 31.6 70.2 33.8" stroke="${brow}" stroke-width="1.8" stroke-linecap="round" fill="none"/>`+
  eye(53.5,1)+eye(66.5,-1)+
  `<path d="M59.4 39.2Q58.6 43.4 57.5 44.6Q59.8 46.1 62.5 44.6" fill="none" stroke="${dk}" stroke-width="1" stroke-linecap="round"/><ellipse cx="58.3" cy="44.9" rx=".8" ry=".45" fill="#000" opacity=".25"/><ellipse cx="61.7" cy="44.9" rx=".8" ry=".45" fill="#000" opacity=".25"/>`+
  figBeard(b.bd|0,hc)+
  `<path d="M55.4 48.6Q57.8 47.4 60 48.2Q62.2 47.4 64.6 48.6Q60 49.5 55.4 48.6Z" fill="${lipU}"/><path d="M56.2 48.9Q60 51.8 63.8 48.9Q60 49.8 56.2 48.9Z" fill="${lipL}"/>`}
// b: {sk,hc,hs,bd,ey,sl,so,tu,bc}; kit: {c1,c2,logo}; o: {num, cel (1..7 anima), crop (busto), w}
function figureSVG(b,kit,o={}){
 const id='fg'+(++FIG_N),sk=SKIN[b.sk|0]||SKIN[1],hc=HAIR[b.hc|0]||HAIR[0],c1=kit.c1,c2=kit.c2,sh=kit.shc||((c2==='#ffffff'||c2==='#f4f4f4')?'#f2f2f2':c2),boot=BOOTS[b.bc|0]||BOOTS[0];
 const hair=figHair(b.hs|0,hc),bootLt=lightC(boot),bootD=bootLt?'#3a3f47':'#050505',bootA=bootLt?'#1d4ed8':'#f2f2f2',
  // chuteira igual à do campo: calcanhar arredondado, cano baixo, bico afinando, solado com travas e o risco da marca
  shoe=(typeof bootShoeSVG==='function'&&bootShoeSVG(b.bc|0,id))||`<path d="M63.5 175.5Q62 184 64.5 188.5L85 188.8Q90.5 188.4 89.6 184.2Q88.4 180.6 79.5 179.2Q75.2 178 73.8 175Z" fill="${boot}"/><path d="M63.8 186.2H89.3Q89 189.6 85 190.2H65.2Q63.6 189 63.8 186.2Z" fill="${bootD}"/><path d="M66.5 190.2v1.4M72 190.2v1.4M78 190.2v1.4M84 190.2v1.4" stroke="${bootD}" stroke-width="1.6"/><path d="M66 183.4Q74 185.6 84 182" fill="none" stroke="${bootA}" stroke-width="1.5" stroke-linecap="round"/>`,
  shoeR=shoe,shoeL=`<g transform="translate(120 0) scale(-1 1)">${shoe}</g>`;
 const sockTop=b.so==1?128:b.so==2?156:146,legs=`<g class="legs"><path d="M44 124H56L55 180H46Z" fill="${sk}"/><path d="M64 124H76L74 180H65Z" fill="${sk}"/><path d="M45 ${sockTop}H56L55 180H46Z" fill="${c1}"/><path d="M64 ${sockTop}H75L74 180H65Z" fill="${c1}"/><path d="M45 ${sockTop+3}H56M64 ${sockTop+3}H75" stroke="${c2}" stroke-width="2.4"/>${shoeL}${shoeR}</g>`;
 const shorts=`<path d="M40 ${b.tu?100:104}H80L83 130H62L60 122L58 130H37Z" fill="${sh}"/><path d="M40 ${b.tu?103:107}H80" stroke="#000" stroke-opacity=".15" stroke-width="2"/>`;
 const arm=(s)=>{const x0=s<0?40:80,sleeve=b.sl?`<path d="M${x0} 60L${x0+s*9} 64L${x0+s*11} 104L${x0+s*5} 104Z" fill="${c1}"/><path d="M${x0+s*5} 100L${x0+s*11} 100" stroke="${c2}" stroke-width="3"/>`:`<path d="M${x0+s*4} 78L${x0+s*10} 76L${x0+s*11} 104L${x0+s*5} 104Z" fill="${sk}"/><path d="M${x0} 60L${x0+s*10} 64L${x0+s*11} 80L${x0+s*3} 82Z" fill="${c1}"/><path d="M${x0+s*3} 81L${x0+s*11} 79" stroke="${c2}" stroke-width="2.6"/>`;
  return`<g class="arm ${s<0?'aL':'aR'}" style="transform-origin:${x0+s*3}px 64px">${sleeve}<circle cx="${x0+s*8}" cy="108" r="4.6" fill="${b.gl?'#15171b':sk}"/>${b.gl?`<path d="M${x0+s*4.2} 104.6H${x0+s*11.6}" stroke="#3a3f48" stroke-width="1.6"/>`:''}</g>`};
 // escudo no peito esquerdo de quem veste (à direita de quem olha)
 const crest=kit.nocrest?'':kit.logo?`<image href="logos/${kit.logo}.png" x="65" y="64" width="10" height="10"/>`:`<circle cx="70" cy="70" r="3.6" fill="${c2}" opacity=".9"/>`;
 const torso=`<path d="M40 58Q60 52 80 58L82 ${b.tu?102:110}Q60 ${b.tu?106:114} 38 ${b.tu?102:110}Z" fill="${c1}"/>${kitPatSVG(kit,b.tu,id)}<path d="M52 55Q60 62 68 55" fill="none" stroke="${c2}" stroke-width="3.2"/><path d="M40 60L38 ${b.tu?102:110}M80 60L82 ${b.tu?102:110}" stroke="${c2}" stroke-width="2.4" opacity=".8"/>${o.num!=null?`<text x="60" y="94" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="18" fill="${lightC(c1)?'#1a1a1a':'#ffffff'}" stroke="${lightC(c1)?'#ffffff':'#000000'}" stroke-opacity=".5" stroke-width="1.4" paint-order="stroke">${o.num}</text>`:''}${crest}`;
 const heart=`<path class="hrt" d="M60 84C50 76 52 68 57 68C59 68 60 70 60 71C60 70 61 68 63 68C68 68 70 76 60 84Z" fill="#ff3b5c"/>`;
 const vb=o.crop?'22 0 76 78':'14 0 92 196';
 return`<svg class="fig ${o.cel?'cel'+o.cel:''}" viewBox="${vb}" ${o.w?`width="${o.w}"`:''} aria-hidden="true"><ellipse cx="60" cy="191" rx="30" ry="4" fill="#000" opacity=".28"/><g class="body">${legs}<g class="up">${shorts}${hair.b||''}${arm(-1)}${arm(1)}${torso}${o.cel==7?heart:''}<g class="head">${faceSVG(b,id)}${hair.f||''}</g></g></g></svg>`}
// listras e faixas da camisa no boneco de frente
function kitPatSVG(kit,tu,id){const P=(typeof KITS!=='undefined'&&KITS[kit.s]&&KITS[kit.s].p)||kit.kit||kit.pat;if(!P||P==='plain')return'';const c=kit.c2,y1=tu?102:110;
 let r='';switch(P){case'vstripes':for(let x=44;x<80;x+=8)r+=`<rect x="${x}" y="56" width="4" height="${y1-54}"/>`;break;
  case'hoops':for(let y=64;y<y1;y+=12)r+=`<rect x="38" y="${y}" width="44" height="6"/>`;break;
  case'halves':r=`<rect x="60" y="54" width="22" height="${y1-52}"/>`;break;
  case'diag':r=`<path d="M82 56L82 ${y1}L38 ${y1}Z"/>`;break;
  case'band':r=`<rect x="38" y="70" width="44" height="9"/>`;break;
  case'cband':r=`<rect x="56" y="55" width="8" height="${y1-53}"/>`;break;
  case'cross':r=`<rect x="56" y="55" width="8" height="${y1-53}"/><rect x="38" y="70" width="44" height="8"/>`;break;
  case'sash':r=`<path d="M40 60L48 57L82 96L82 106L74 106L38 66Z"/>`;break;
  case'checks':for(let i=0;i<4;i++)for(let j=0;j<5;j++)if((i+j)%2)r+=`<rect x="${38+i*11}" y="${56+j*11}" width="11" height="11"/>`;break;
  case'sleeves':return'';}
 return`<clipPath id="${id}k"><path d="M40 58Q60 52 80 58L82 ${y1}Q60 ${y1+4} 38 ${y1}Z"/></clipPath><g fill="${c}" clip-path="url(#${id}k)">${r}</g>`}
function bustSVG(b,kit,sz=64,num){return`<span class="bust" style="width:${sz}px;height:${sz}px">${figureSVG(b,kit,{crop:true,num})}</span>`}

/* ===== cabeça para a partida: a mesma do menu, vira imagem e é desenhada no canvas ===== */
// visão de frente (rosto) ou de costas (nuca); camada 'b' = cabelo atrás do corpo
function backHair(hs,hc){const full=`<path d="M42.4 40Q40.6 17.5 60 17.5Q79.4 17.5 77.6 40Q77.3 49 71 52.5Q60 56.5 49 52.5Q42.7 49 42.4 40Z" fill="${hc}"/>`,
  short=o=>`<path d="M42.6 40Q41 18.5 60 18.5Q79 18.5 77.4 40Q76 46 72 47Q60 49 48 47Q44 46 42.6 40Z" fill="${hc}" opacity="${o}"/>`;
 switch(+hs){case 2:return`<ellipse cx="60" cy="27" rx="7" ry="3.5" fill="#fff" opacity=".15"/>`;case 1:case 25:return short(.6);
  case 14:case 15:case 19:case 21:case 27:case 29:return short(.42)+`<path d="M45 30Q45 17 60 16.5Q75 17 75 30Q60 26 45 30Z" fill="${hs===27?'#efe3a8':hc}"/>`;
  case 20:return full+[48,53,58,62,67,72].map(x=>`<path d="M${x} 20Q${x} 36 ${x+(x-60)*.12} 50" stroke="#000" stroke-opacity=".3" stroke-width="1.1" fill="none"/>`).join('');
  case 26:return short(.85);
  case 12:return short(.4)+`<path d="M45 28Q46 11 62 11Q76 12 75 28Q60 24 45 28Z" fill="${hc}"/>`;
  case 7:return short(.3)+`<path d="M55 34L55 6Q60 3 65 6L65 34Z" fill="${hc}"/>`;
  case 28:return full+`<path d="M43.5 27Q60 19 76.5 27" stroke="#f4f4f4" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  default:return full}}
function headSVG(b,view,layer){const sk=SKIN[b.sk|0]||SKIN[1],hc=HAIR[b.hc|0]||HAIR[0],hair=figHair(b.hs|0,hc);let inner='';
 if(layer==='b')inner=view==='f'?(hair.b||''):'';
 else if(view==='f')inner=faceSVG(b,'hd'+(++FIG_N))+(hair.f||'');
 else inner=`<rect x="54" y="46" width="12" height="12" fill="${sk}"/><circle cx="42.5" cy="40" r="3.4" fill="${sk}"/><circle cx="77.5" cy="40" r="3.4" fill="${sk}"/><circle cx="60" cy="38" r="17" fill="${sk}"/>${backHair(b.hs|0,hc)}${hair.b||''}`;
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="28 -4 64 84" width="128" height="168">${inner}</svg>`}
const HEADIMG={};
function headImg(p,view,layer){const k=`${p.skin|0}.${p.hair|0}.${p.hs|0}.${p.bd|0}.${p.ey|0}.${p.fc==null?-1:p.fc}.${view}.${layer}`;let im=HEADIMG[k];
 if(!im){im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(headSVG({sk:p.skin,hc:p.hair,hs:p.hs,bd:p.bd,ey:p.ey,fc:p.fc},view,layer));HEADIMG[k]=im}
 return im.complete&&im.naturalWidth?im:null}
// desenha a cabeça-imagem centrada em (hx,hy) com raio r (o círculo da cabeça no SVG tem raio 17)
function drawHeadImg(p,hx,hy,r,view,layer){const im=headImg(p,view,layer);if(!im)return false;const s=r/17;ctx.drawImage(im,hx-32*s,hy-42*s,64*s,84*s);return true}
