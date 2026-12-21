// SoccerGame — jogador de frente em SVG (editor e cartões): cabelos, barbas, uniforme, comemorações animadas
const CEL_KEYS=['plane','knee','siu','sky','fist','dance','heart'];
let FIG_N=0;
function figHair(hs,hc){
 const cap=`<path d="M42 38Q41 17 60 17Q79 17 78 38Q75 27 60 27Q45 27 42 38Z" fill="${hc}"/>`;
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
  default:return{f:cap};
 }}
function figBeard(bd,hc){const jaw=`M43 38Q44 57 60 58Q76 57 77 38Q76 47 70 49Q60 53 50 49Q44 47 43 38Z`;
 switch(+bd){
  case 1:return`<path d="${jaw}" fill="${hc}" opacity=".32"/>`;
  case 2:return`<path d="${jaw}" fill="${hc}"/>`;
  case 3:return`<path d="M55 51Q60 49 65 51Q65 59 60 60Q55 59 55 51Z" fill="${hc}"/>`;
  case 4:return`<path d="M53 46Q60 42 67 46Q64 48 60 46Q56 48 53 46Z" fill="${hc}"/>`;
  case 5:return`<path d="${jaw}" fill="${hc}"/><path d="M49 52Q60 57 71 52Q70 66 60 70Q50 66 49 52Z" fill="${hc}"/>`;
  case 6:return`<path d="M53 46Q60 42 67 46Q64 48 60 46Q56 48 53 46Z" fill="${hc}"/><path d="M55 51Q60 49 65 51Q65 59 60 60Q55 59 55 51Z" fill="${hc}"/>`;
 }return''}
// b: {sk,hc,hs,bd,sl,so,tu,bc}; kit: {c1,c2}; o: {num, cel (1..7 anima), crop (busto), w}
function figureSVG(b,kit,o={}){
 const id='fg'+(++FIG_N),sk=SKIN[b.sk|0]||SKIN[1],hc=HAIR[b.hc|0]||HAIR[0],c1=kit.c1,c2=kit.c2,sh=(c2==='#ffffff'||c2==='#f4f4f4')?'#f2f2f2':c2,boot=BOOTS[b.bc|0]||BOOTS[0];
 const hair=figHair(b.hs|0,hc),bootLt=lightC(boot),bootD=bootLt?'#3a3f47':'#050505',bootA=bootLt?'#1d4ed8':'#f2f2f2',
  // chuteira igual à do campo: calcanhar arredondado, cano baixo, bico afinando, solado com travas e o risco da marca
  shoe=`<path d="M63.5 175.5Q62 184 64.5 188.5L85 188.8Q90.5 188.4 89.6 184.2Q88.4 180.6 79.5 179.2Q75.2 178 73.8 175Z" fill="${boot}"/><path d="M63.8 186.2H89.3Q89 189.6 85 190.2H65.2Q63.6 189 63.8 186.2Z" fill="${bootD}"/><path d="M66.5 190.2v1.4M72 190.2v1.4M78 190.2v1.4M84 190.2v1.4" stroke="${bootD}" stroke-width="1.6"/><path d="M66 183.4Q74 185.6 84 182" fill="none" stroke="${bootA}" stroke-width="1.5" stroke-linecap="round"/>`,
  shoeR=shoe,shoeL=`<g transform="translate(120 0) scale(-1 1)">${shoe}</g>`;
 const sockTop=b.so==1?128:b.so==2?168:146,legs=`<g class="legs"><path d="M44 124H56L55 180H46Z" fill="${sk}"/><path d="M64 124H76L74 180H65Z" fill="${sk}"/><path d="M45 ${sockTop}H56L55 180H46Z" fill="${c1}"/><path d="M64 ${sockTop}H75L74 180H65Z" fill="${c1}"/><path d="M45 ${sockTop+3}H56M64 ${sockTop+3}H75" stroke="${c2}" stroke-width="2.4"/>${shoeL}${shoeR}</g>`;
 const shorts=`<path d="M40 ${b.tu?100:104}H80L83 130H62L60 122L58 130H37Z" fill="${sh}"/><path d="M40 ${b.tu?103:107}H80" stroke="#000" stroke-opacity=".15" stroke-width="2"/>`;
 const arm=(s)=>{const x0=s<0?40:80,sleeve=b.sl?`<path d="M${x0} 60L${x0+s*9} 64L${x0+s*11} 104L${x0+s*5} 104Z" fill="${c1}"/><path d="M${x0+s*5} 100L${x0+s*11} 100" stroke="${c2}" stroke-width="3"/>`:`<path d="M${x0+s*4} 78L${x0+s*10} 76L${x0+s*11} 104L${x0+s*5} 104Z" fill="${sk}"/><path d="M${x0} 60L${x0+s*10} 64L${x0+s*11} 80L${x0+s*3} 82Z" fill="${c1}"/><path d="M${x0+s*3} 81L${x0+s*11} 79" stroke="${c2}" stroke-width="2.6"/>`;
  return`<g class="arm ${s<0?'aL':'aR'}" style="transform-origin:${x0+s*3}px 64px">${sleeve}<circle cx="${x0+s*8}" cy="108" r="4.6" fill="${sk}"/></g>`};
 const torso=`<path d="M40 58Q60 52 80 58L82 ${b.tu?102:110}Q60 ${b.tu?106:114} 38 ${b.tu?102:110}Z" fill="${c1}"/><path d="M52 55Q60 62 68 55" fill="none" stroke="${c2}" stroke-width="3.2"/><path d="M40 60L38 ${b.tu?102:110}M80 60L82 ${b.tu?102:110}" stroke="${c2}" stroke-width="2.4" opacity=".8"/>${o.num!=null?`<text x="60" y="92" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="24" fill="${c2==='#ffffff'&&c1==='#ffffff'?'#222':c2}">${o.num}</text>`:''}<circle cx="70" cy="70" r="3.6" fill="${c2}" opacity=".9"/>`;
 const face=`<rect x="54" y="48" width="12" height="10" fill="${sk}"/><circle cx="42.5" cy="40" r="3.4" fill="${sk}"/><circle cx="77.5" cy="40" r="3.4" fill="${sk}"/><circle cx="60" cy="38" r="17" fill="${sk}"/>`+
  `<path d="M51 33.5h5M64 33.5h5" stroke="${b.hs==2&&b.hc>4?'#5b4a3a':hc}" stroke-width="2" stroke-linecap="round"/><circle cx="53.5" cy="38" r="1.9" fill="#1b1b1b"/><circle cx="66.5" cy="38" r="1.9" fill="#1b1b1b"/><path d="M60 39v5" stroke="#000" stroke-opacity=".18" stroke-width="2" stroke-linecap="round"/>`+
  figBeard(b.bd|0,hc)+`<path d="M55.5 48.5Q60 51.5 64.5 48.5" fill="none" stroke="#6b2e2e" stroke-width="1.8" stroke-linecap="round"/>`;
 const heart=`<path class="hrt" d="M60 84C50 76 52 68 57 68C59 68 60 70 60 71C60 70 61 68 63 68C68 68 70 76 60 84Z" fill="#ff3b5c"/>`;
 const vb=o.crop?'22 0 76 78':'14 0 92 196';
 return`<svg class="fig ${o.cel?'cel'+o.cel:''}" viewBox="${vb}" ${o.w?`width="${o.w}"`:''} aria-hidden="true"><ellipse cx="60" cy="191" rx="30" ry="4" fill="#000" opacity=".28"/><g class="body">${legs}<g class="up">${shorts}${hair.b||''}${arm(-1)}${arm(1)}${torso}${o.cel==7?heart:''}<g class="head">${face}${hair.f||''}</g></g></g></svg>`}
function bustSVG(b,kit,sz=64,num){return`<span class="bust" style="width:${sz}px;height:${sz}px">${figureSVG(b,kit,{crop:true,num})}</span>`}
