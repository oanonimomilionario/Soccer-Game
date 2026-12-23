/* ================= PARTE 7: correções, comemorações novas e acabamento ================= */

/* ---------- 5 comemorações novas (8 a 12) ---------- */
K('cel8','Robô','The Robot','Robot','Le robot','Il robot','Roboter');
K('cel8D','Dança do robô: braços duros mudando de posição em passos secos.','Robot dance: stiff arms snapping between positions.','Baile del robot: brazos rígidos que cambian de posición a golpes.','Danse du robot : bras raides qui changent de position par à-coups.','Ballo del robot: braccia rigide che cambiano posizione a scatti.','Roboter-Tanz: steife Arme, die ruckartig die Position wechseln.');
K('cel9','Silêncio','Shush','Silencio','Chut','Silenzio','Psst');
K('cel9D','Para na frente da torcida rival com o dedo nos lábios.','Stops in front of the away fans with a finger on his lips.','Se para ante la afición rival con el dedo en los labios.','S’arrête devant les supporters adverses, le doigt sur la bouche.','Si ferma davanti ai tifosi avversari con il dito sulle labbra.','Bleibt vor den gegnerischen Fans stehen, den Finger auf den Lippen.');
K('cel10','Mortal','Backflip','Mortal','Salto arrière','Salto mortale','Rückwärtssalto');
K('cel10D','Pega impulso e dá um salto mortal para trás.','Gathers speed and lands a backflip.','Toma impulso y hace un mortal hacia atrás.','Prend son élan et enchaîne un salto arrière.','Prende la rincorsa e fa un salto mortale all’indietro.','Holt Schwung und springt einen Rückwärtssalto.');
K('cel11','Continência','Salute','Saludo militar','Salut militaire','Saluto militare','Salutieren');
K('cel11D','Fica firme e bate continência para a torcida.','Stands to attention and salutes the crowd.','Se cuadra y hace el saludo militar a la grada.','Se met au garde-à-vous et salue le public.','Si mette sull’attenti e saluta il pubblico.','Steht stramm und salutiert vor den Fans.');
K('cel12','Beija o escudo','Kiss the badge','Besa el escudo','Embrasse l’écusson','Bacia lo stemma','Wappen küssen');
K('cel12D','Puxa a camisa, beija o escudo e aponta para o céu.','Grabs the shirt, kisses the badge and points to the sky.','Agarra la camiseta, besa el escudo y señala al cielo.','Attrape le maillot, embrasse l’écusson et pointe le ciel.','Afferra la maglia, bacia lo stemma e indica il cielo.','Greift ans Trikot, küsst das Wappen und zeigt zum Himmel.');
K('celNew','NOVO','NEW','NUEVO','NOUVEAU','NUOVO','NEU');
K('drwDone','Continuar','Continue','Continuar','Continuer','Continua','Weiter');

// no editor (SVG): a mão que fica na frente do rosto ou do peito é desenhada por cima da cabeça
const CEL_OV={
 // silêncio: cotovelo junto ao corpo, antebraço subindo até a boca, dedo sobre os lábios
 9:(sk,dk,sl,lo)=>`<g class="ovh"><path d="M80.5 63L78.5 83" stroke="${lo}" stroke-width="7.4" stroke-linecap="round"/><path d="M80.8 62.5L79.8 74" stroke="${sl}" stroke-width="10" stroke-linecap="round"/><path d="M78.5 83L64.5 57.5" stroke="${lo}" stroke-width="6.4" stroke-linecap="round"/><circle cx="62.6" cy="55" r="4.3" fill="${sk}" stroke="${dk}" stroke-width=".5"/><rect x="59" y="45.2" width="2.6" height="7.6" rx="1.3" fill="${sk}" stroke="${dk}" stroke-width=".55"/></g>`,
 // continência: braço dobrado para cima, mão espalmada na testa
 11:(sk,dk,sl,lo)=>`<g class="ovh"><path d="M81 62L92 47" stroke="${lo}" stroke-width="7" stroke-linecap="round"/><path d="M81 62L86.5 55" stroke="${sl}" stroke-width="10" stroke-linecap="round"/><path d="M92 47L76.5 27.5" stroke="${lo}" stroke-width="6.2" stroke-linecap="round"/><path d="M50 27.6L71.5 23.6Q76.6 22.8 76.2 26.6L75.2 28.8L51 31.4Q48.8 30.4 50 27.6Z" fill="${sk}" stroke="${dk}" stroke-width=".6"/></g>`,
 // beija o escudo: mão aberta sobre o escudo
 12:(sk,dk,sl,lo)=>`<g class="ovh"><path d="M81 82Q77 77 72.5 74" stroke="${lo}" stroke-width="6.5" stroke-linecap="round" fill="none"/><circle cx="70.5" cy="71.5" r="5" fill="${sk}"/><path d="M67 69.5h6M67 72h6.6M67.4 74.4h5.6" stroke="${dk}" stroke-width=".6" stroke-linecap="round"/></g>`};
{const _f=figureSVG;figureSVG=function(b,kit,o={}){let s=_f(b,kit,o);const c=o.cel|0,ov=CEL_OV[c];
 if(ov){const sk=SKIN[b.sk|0]||SKIN[1],dk=hexMix(sk,'#000000',.25),sl=kit.c1,lo=b.sl?kit.c1:sk,i=s.lastIndexOf('</g></g></g></svg>');if(i>0)s=s.slice(0,i)+'</g>'+ov(b.gl?'#15171b':sk,dk,sl,lo)+'</g></g></svg>'}
 return s}}

// na partida: poses 21 robô, 22 silêncio, 23 mortal, 24 continência, 25 beija o escudo
{const _ph=poseHands;poseHands=function(pose,pt,s,dir,u,sw){switch(pose){
 case 21:{const k=Math.floor(pt*3.2)%4,up=(k%2===0)===(s>0);return up?[s*1*u,-15*u,s*4.4*u,-19.8*u,s*4.4*u,-15*u]:[s*1*u,-15*u,s*4.6*u,-10.6*u,s*4.4*u,-15*u]}
 case 22:return s===dir?[s*.8*u,-15*u,dir*2.2*u,-17.3*u,dir*3.5*u,-13.6*u]:[s*1*u,-15*u,s*3.4*u,-11.2*u];
 case 23:return[s*.9*u,-15*u,s*2.2*u,-21.6*u];
 case 24:return s===dir?[s*.8*u,-15*u,dir*1.7*u,-20.3*u,dir*4.4*u,-17.6*u]:null;
 case 25:return s===dir?[s*.8*u,-15*u,dir*1.3*u,-13.6*u,dir*3.2*u,-11.4*u]:[s*.8*u,-15*u,s*1.2*u,-22.4*u+Math.sin(pt*6)*.7*u];
 }return _ph(pose,pt,s,dir,u,sw)}}
// mão na frente do rosto (silêncio e continência), desenhada depois da cabeça
function celOverHead(pose,pt,dir,u,low,skin,view){
 if(pose===22){ctx.fillStyle=skin;ctx.beginPath();ctx.arc(dir*2.3*u,-16.6*u+low,.78*u,0,7);ctx.fill();ctx.fillRect(dir*2.3*u-.22*u,-18.6*u+low,.44*u,2*u)}
 else if(pose===24){ctx.fillStyle=skin;ctx.beginPath();ctx.ellipse(dir*1.9*u,-19.9*u+low,1.05*u,.42*u,-dir*.25,0,7);ctx.fill()}
 else if(pose===25){ctx.fillStyle=skin;ctx.beginPath();ctx.arc(dir*1.4*u,-13.6*u+low,.8*u,0,7);ctx.fill()}}
// mortal (gira o corpo em volta da cintura e sobe) e robô (passinhos secos para os lados)
{const _dm=drawMan;drawMan=function(p,kit,sx,sy,k,dirO){const pose=p.pose|0;if(pose!==23&&pose!==21)return _dm(p,kit,sx,sy,k,dirO);
 const u=k,pt=p.poseT||0,r0=p._rot,dz0=p.dz;let X=0,Y=0,rot=r0||0;
 if(pose===23){const T=pt%2.6,f=clamp((T-.22)/.78,0,1),e=f<.5?2*f*f:1-2*(1-f)*(1-f),d=dirO!=null?dirO:(p.fx>=0?1:-1),h=10*u;
  const th=-d*Math.PI*2*e,J=T<.22?0:Math.sin(f*Math.PI)*12*u;rot=th;X=-h*Math.sin(th);Y=-h-J+h*Math.cos(th);if(T<.22)Y=Math.sin(T/.22*Math.PI)*.8*u}
 else X=(Math.floor(pt*3.2)%2?.7:-.7)*u;
 try{p._rot=rot;if(Y<0)p.dz=(dz0||0)-Y/(u*.5);return _dm(p,kit,sx+X,sy+Y,k,dirO)}finally{p._rot=r0;p.dz=dz0}}}

/* ---------- amistoso não mostra a tabela da carreira ativa ---------- */
// antes: um amistoso do menu principal pegava a liga da carreira aberta e mostrava "Classificação" como se fosse rodada
let FR_GO=false;
{const _s=ACT.start;ACT.start=(...a)=>{FR_GO=SU.mode==='amistoso';try{return _s(...a)}finally{FR_GO=false}}}
{const _c=compIntroData;compIntroData=function(a,b){return FR_GO?null:_c(a,b)}}

/* ---------- sorteio: botão "Continuar" (antes a tela só tinha a setinha de voltar) ---------- */
{const _d=drawScreen;drawScreen=function(C,e){const r=_d(C,e);try{const ps=document.querySelectorAll('#ui .stage>.pnl'),last=ps[ps.length-1];
 if(last&&!last.querySelector('.drcont'))last.insertAdjacentHTML('beforeend',btn(t('drwDone'),'drawBack',{cls:'p big w mt-auto drcont',chev:true,af:true}))}catch(err){}return r}}

/* ---------- editor do jogador: palco com holofote e respiração parada ---------- */
{const _pe=pcEditor;pcEditor=function(...a){const r=_pe(...a);try{
 // aba comemoração: grade com todas as comemorações para escolher com um toque
 if(PCF.tab==='cel'){const eb=document.querySelector('#ui .ebody');if(eb&&!eb.querySelector('.celgrid'))eb.insertAdjacentHTML('beforeend',`<div class="celgrid">${Array.from({length:N_CEL},(_,i)=>`<button class="${PCF.cel===i+1?'sel':''}" data-act="pcCel" data-v="${i+1}">${i>6?`<i>${t('celNew')}</i>`:''}${t('cel'+(i+1))}</button>`).join('')}</div>`)}
const fb=document.querySelector('#ui .figbox');if(fb){fb.classList.add('stagefig');const f=fb.querySelector('.fig');if(f&&!/cel\d/.test(f.getAttribute('class')))f.classList.add('idle')}}catch(e){}return r}}

/* ---------- transição suave entre telas ---------- */
// só anima quando a tela muda de verdade (trocar uma opção no editor redesenha a mesma tela e não deve piscar)
let SCR_ID='';
{const _scr=scr;scr=function(html,opt={}){const r=_scr(html,opt);try{const h=ui.querySelector('.bar h2,.top .logo'),id=(opt.cls||'')+'|'+(h?h.textContent:'')+'|'+(ui.querySelector('.htabs .sel')?.dataset.v||'');
 if(id!==SCR_ID){SCR_ID=id;ui.classList.remove('scrin');void ui.offsetWidth;ui.classList.add('scrin');clearTimeout(scr.tm);scr.tm=setTimeout(()=>ui.classList.remove('scrin'),700)}}catch(e){}return r}}

/* ---------- aba "Escalação" sem ícone: no celular as abas mostram só o ícone e ela ficava um botão branco vazio ---------- */
TICO.xi='xi';
ACT.pcCel=v=>{PCF.cel=clamp(+v,1,N_CEL);pcEditor()};
