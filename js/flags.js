// SoccerGame — bandeiras simplificadas (SVG 30×20) das seleções do jogo, para mostrar a nacionalidade dos jogadores.
const FLG=(()=>{const R=(c,x=0,y=0,w=30,h=20)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
 const H=(cs,ws)=>{ws=ws||cs.map(()=>1);const T=ws.reduce((a,b)=>a+b,0);let y=0;return cs.map((c,i)=>{const h=20*ws[i]/T,r=R(c,0,+y.toFixed(2),30,+(h+.05).toFixed(2));y+=h;return r}).join('')};
 const V=(cs,ws)=>{ws=ws||cs.map(()=>1);const T=ws.reduce((a,b)=>a+b,0);let x=0;return cs.map((c,i)=>{const w=30*ws[i]/T,r=R(c,+x.toFixed(2),0,+(w+.05).toFixed(2),20);x+=w;return r}).join('')};
 const S=(cx,cy,r,c)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.42:r;d+=(i?'L':'M')+(cx+q*Math.cos(a)).toFixed(2)+' '+(cy+q*Math.sin(a)).toFixed(2)}return`<path d="${d}Z" fill="${c}"/>`};
 // lua crescente aberta para a direita
 const M=(cx,cy,s,c)=>{const R0=4.2*s,r=3.4*s,px=cx+3.13*s,py=2.8*s;return`<path d="M${px.toFixed(2)} ${(cy-py).toFixed(2)}A${R0} ${R0} 0 1 0 ${px.toFixed(2)} ${(cy+py).toFixed(2)}A${r} ${r} 0 1 1 ${px.toFixed(2)} ${(cy-py).toFixed(2)}Z" fill="${c}"/>`};
 const UJ=`<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#c8102e" stroke-width="1.6"/><path d="M15 0V20M0 10H30" stroke="#fff" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#c8102e" stroke-width="3.6"/>`;
 const STR=n=>{let s='';for(let i=0;i<n;i++)s+=R(i%2?'#fff':'#b22234',0,+(i*20/n).toFixed(2),30,+(20/n+.05).toFixed(2));return s};
 const CHK=()=>{let s=R('#fff',12,5,6,7.2);for(let r=0;r<6;r++)for(let c=0;c<5;c++)if((r+c)%2===0)s+=R('#ff0000',12+c*1.2,5+r*1.2,1.2,1.2);return s};
 return{
 BRA:R('#009c3b')+'<path d="M15 2.4L27.6 10 15 17.6 2.4 10z" fill="#ffdf00"/><circle cx="15" cy="10" r="4.4" fill="#002776"/><path d="M10.8 9.3q4.2-1.4 8.4 1.5" stroke="#fff" stroke-width=".7" fill="none"/>',
 ARG:H(['#74acdf','#fff','#74acdf'])+'<circle cx="15" cy="10" r="2.1" fill="#f6b40e"/>',
 FRA:V(['#0055a4','#fff','#ef4135']),ALE:H(['#000','#dd0000','#ffce00']),ESP:H(['#aa151b','#f1bf00','#aa151b'],[1,2,1]),
 ING:R('#fff')+R('#ce1124',12.5,0,5,20)+R('#ce1124',0,7.5,30,5),
 POR:R('#ff0000')+R('#006600',0,0,12,20)+'<circle cx="12" cy="10" r="3.7" fill="#ffcc00"/><circle cx="12" cy="10" r="2.3" fill="#ff0000"/>'+R('#fff',11,8.6,2,2.8),
 ITA:V(['#009246','#fff','#ce2b37']),MEX:V(['#006847','#fff','#ce1126'])+'<circle cx="15" cy="10" r="2.3" fill="#8c5a2b"/><circle cx="15" cy="10.4" r="1.1" fill="#3c8d3c"/>',
 AFS:R('#e03c31',0,0,30,10)+R('#001489',0,10,30,10)+'<path d="M0 0H4L14.5 7H30V13H14.5L4 20H0Z" fill="#fff"/><path d="M0 0H1.8L13.6 8.2H30V11.8H13.6L1.8 20H0Z" fill="#007749"/><path d="M0 3.4L9.8 10 0 16.6Z" fill="#ffb81c"/><path d="M0 4.9L7.8 10 0 15.1Z" fill="#000"/>',
 COR:R('#fff')+'<circle cx="15" cy="10" r="4.6" fill="#cd2e3a"/><path d="M10.4 10a4.6 4.6 0 0 0 9.2 0a2.3 2.3 0 0 0-4.6 0a2.3 2.3 0 0 1-4.6 0z" fill="#0047a0"/><g fill="#000">'+[[5.6,4,33],[24.4,4,-33],[5.6,16,-33],[24.4,16,33]].map(([x,y,a])=>`<rect x="${x-2.2}" y="${y-1.3}" width="4.4" height="2.6" transform="rotate(${a} ${x} ${y})"/>`).join('')+'</g>',
 TCH:R('#fff',0,0,30,10)+R('#d7141a',0,10,30,10)+'<path d="M0 0L15 10 0 20z" fill="#11457e"/>',
 CAN:V(['#d52b1e','#fff','#d52b1e'],[1,2,1])+'<path d="M15 4.4l1.2 2.4 1.6-.6-.6 3.4 2-1.8.6 1.4 1.6-.4-.8 2.2.8.6-3.6 2.4.4 1.4H15.4V18h-.8v-2.5h-2.4l.4-1.4-3.6-2.4.8-.6-.8-2.2 1.6.4.6-1.4 2 1.8-.6-3.4 1.6.6z" fill="#d52b1e"/>',
 BOS:R('#002395')+'<path d="M8 0H22V20Z" fill="#fecb00"/><g fill="#fff">'+[0,1,2,3,4,5,6].map(i=>`<circle cx="${(5.6+i*2.2).toFixed(1)}" cy="${(1.4+i*2.9).toFixed(1)}" r=".75"/>`).join('')+'</g>',
 CAT:R('#8a1538')+'<path d="M0 0H9L11 1.1 9 2.2 11 3.3 9 4.4 11 5.5 9 6.6 11 7.7 9 8.8 11 10 9 11.1 11 12.2 9 13.3 11 14.4 9 15.5 11 16.6 9 17.7 11 18.8 9 20H0Z" fill="#fff"/>',
 SUI:R('#da291c')+R('#fff',13,4,4,12)+R('#fff',9,8,12,4),
 MAR:R('#c1272d')+'<path d="M15 5.4L17.6 13.4 10.8 8.5H19.2L12.4 13.4Z" fill="none" stroke="#006233" stroke-width=".9" stroke-linejoin="round"/>',
 HAI:H(['#00209f','#d21034'])+R('#fff',11.5,7,7,6),ESC:R('#0065bd')+'<path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="3.2"/>',
 EUA:STR(13)+R('#3c3b6e',0,0,13,10.77)+'<g fill="#fff">'+[[2,2],[5,2],[8,2],[11,2],[3.5,4.5],[6.5,4.5],[9.5,4.5],[2,7],[5,7],[8,7],[11,7],[3.5,9.3],[6.5,9.3],[9.5,9.3]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".55"/>`).join('')+'</g>',
 PAR:H(['#d52b1e','#fff','#0038a8'])+'<circle cx="15" cy="10" r="2" fill="none" stroke="#0038a8" stroke-width=".7"/>',
 AUS:R('#012169')+`<g transform="scale(.5)">${UJ}</g>`+S(7.5,15.5,2,'#fff')+S(22.5,15.5,1.3,'#fff')+S(25.5,8,1.3,'#fff')+S(22.5,3.5,1.3,'#fff')+S(19.5,9,1.2,'#fff'),
 NZL:R('#012169')+`<g transform="scale(.5)">${UJ}</g>`+S(22.5,15.5,1.6,'#c8102e')+S(25.5,8.5,1.4,'#c8102e')+S(22.5,4,1.4,'#c8102e')+S(19.5,9.5,1.3,'#c8102e'),
 TUR:R('#e30a17')+M(11.5,10,1.2,'#fff')+S(19.2,10,2.2,'#fff'),
 CUR:R('#002b7f')+R('#f9e814',0,12.5,30,2.5)+S(4,4,1.3,'#fff')+S(7.5,7.4,1.7,'#fff'),
 CIV:V(['#f77f00','#fff','#009e60']),EQU:H(['#ffdd00','#034ea2','#ed1c24'],[2,1,1])+'<circle cx="15" cy="9.5" r="2" fill="#8a6d3b"/>',
 HOL:H(['#ae1c28','#fff','#21468b']),JAP:R('#fff')+'<circle cx="15" cy="10" r="6" fill="#bc002d"/>',
 SUE:R('#006aa7')+R('#fecc00',9,0,4,20)+R('#fecc00',0,8,30,4),
 TUN:R('#e70013')+'<circle cx="15" cy="10" r="5" fill="#fff"/>'+M(14.3,10,.95,'#e70013')+S(17,10,1.6,'#e70013'),
 BEL:V(['#000','#fdda24','#ef3340']),EGI:H(['#ce1126','#fff','#000'])+'<circle cx="15" cy="10" r="1.6" fill="#c09300"/>',
 IRA:H(['#239f40','#fff','#da0000'])+'<circle cx="15" cy="10" r="1.7" fill="none" stroke="#da0000" stroke-width=".7"/>',
 CPV:R('#003893')+R('#fff',0,10.6,30,3.4)+R('#cf2027',0,11.7,30,1.2)+'<circle cx="11" cy="12.3" r="4" fill="none" stroke="#f7d116" stroke-width=".9" stroke-dasharray="1 1.4"/>',
 SAU:R('#006c35')+'<path d="M8 6.6h14M9.5 8.8h11" stroke="#fff" stroke-width=".9"/><path d="M8.5 13.2h13l-1.4-1" stroke="#fff" stroke-width=".8" fill="none"/>',
 URU:R('#fff')+[1,3,5,7].map(i=>R('#0038a8',0,+(i*20/9).toFixed(2),30,2.25)).join('')+R('#fff',0,0,11,11.1)+'<circle cx="5.5" cy="5.5" r="2.6" fill="#fcd116"/>',
 SEN:V(['#00853f','#fdef42','#e31b23'])+S(15,10.3,2.6,'#00853f'),IRQ:H(['#ce1126','#fff','#000'])+'<path d="M10.5 10h9" stroke="#007a3d" stroke-width="1.1"/>',
 NOR:R('#ba0c2f')+R('#fff',8,0,6,20)+R('#fff',0,7,30,6)+R('#00205b',9.5,0,3,20)+R('#00205b',0,8.5,30,3),
 ALG:V(['#006233','#fff'])+M(14.2,10,1,'#d21034')+S(17.8,10,2,'#d21034'),AUT:H(['#ed2939','#fff','#ed2939']),
 JOR:H(['#000','#fff','#007a3d'])+'<path d="M0 0L15 10 0 20z" fill="#ce1126"/>'+S(5,10,1.4,'#fff'),
 RDC:R('#007fff')+'<path d="M0 16L24 0H30V4L6 20H0Z" fill="#f7d618"/><path d="M0 18L27 0H30V2L3 20H0Z" fill="#ce1021"/>'+S(5,4.5,2.4,'#f7d618'),
 UZB:H(['#0099b5','#fff','#1eb53a'])+R('#ce1126',0,6.4,30,.6)+R('#ce1126',0,13,30,.6)+M(4.6,3.3,.55,'#fff'),
 COL:H(['#fcd116','#003893','#ce1126'],[2,1,1]),CRO:H(['#ff0000','#fff','#171796'])+CHK(),
 GHA:H(['#ce1126','#fcd116','#006b3f'])+S(15,10.3,2.6,'#000'),
 PAN:R('#fff')+R('#da121a',15,0,15,10)+R('#072357',0,10,15,10)+S(7.5,5,2.2,'#072357')+S(22.5,15,2.2,'#da121a')}})();
function flagSVG(code){const f=FLG[code];return f?`<svg viewBox="0 0 30 20" preserveAspectRatio="none" aria-hidden="true">${f}</svg>`:''}
// bandeira da nacionalidade (com o escudo da seleção como reserva) — title com o nome do país
function natFlagH(code){if(!code)return'';const i=typeof natIdx==='function'?natIdx(code):-1,nm=i>=0&&TEAMS[i]?tn(i):code,f=flagSVG(code);
 if(f)return`<span class="nfl" title="${esc(nm)}">${f}</span>`;return i>=0&&TEAMS[i]?`<span class="nfl nflc" title="${esc(nm)}">${chip(TEAMS[i])}</span>`:''}
