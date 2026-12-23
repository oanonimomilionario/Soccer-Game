/* ================= PARTE 11: chuteiras novas (5 linhas × 5 modelos), listas para escolher, cor da barba e sobrancelhas,
   luvas e lista de comemorações com prévia ================= */
K('fcolL','Cor da barba e sobrancelhas','Beard & brow colour','Color de barba y cejas','Couleur barbe et sourcils','Colore barba e sopracciglia','Bart- und Brauenfarbe');
K('fcSame','Igual ao cabelo','Same as hair','Igual que el pelo','Comme les cheveux','Come i capelli','Wie die Haare');
K('gloves','Luvas','Gloves','Guantes','Gants','Guanti','Handschuhe');K('glOff','Sem luvas','No gloves','Sin guantes','Sans gants','Senza guanti','Ohne');K('glOn','Luvas pretas','Black gloves','Guantes negros','Gants noirs','Guanti neri','Schwarze Handschuhe');
K('optSee','Ver lista','See list','Ver lista','Voir la liste','Vedi elenco','Liste');K('btClassic','Clássicas do jogo','Game classics','Clásicas del juego','Classiques du jeu','Classiche del gioco','Spiel-Klassiker');
K('celNewT','NOVA','NEW','NUEVA','NOUVEAU','NUOVA','NEU');

/* ---------- 1. chuteiras: linhas inventadas, cada uma no estilo de uma categoria (velocidade, controle, força, agilidade, couro clássico) ---------- */
// desenhos em coordenadas 0–100 (x: calcanhar → bico, y: cano → sola); recortados no formato da chuteira
const BP={
 chrome:c=>[{p:[[4,30],[96,42],[96,50],[4,39]],f:'#ffffff',o:.42}],
 tip:c=>[{p:[[76,-5],[106,-5],[106,106],[70,106]],f:c.c2}],
 heel:c=>[{p:[[-5,-5],[24,-5],[20,106],[-5,106]],f:c.c2}],
 split:c=>[{p:[[-5,-5],[106,-5],[106,46],[-5,38]],f:c.c2}],
 band:c=>[{p:[[42,-5],[58,-5],[42,106],[26,106]],f:c.c2}],
 stripe:c=>[{p:[[4,49],[97,41],[97,47],[4,55]],f:c.c2}],
 stripes3:c=>[0,1,2].map(i=>({p:[[30+i*9,-5],[35+i*9,-5],[27+i*9,106],[22+i*9,106]],f:c.c2})),
 zig:c=>[{p:[[2,52],[14,42],[26,52],[38,42],[50,52],[62,42],[74,52],[86,42],[98,52],[98,60],[86,50],[74,60],[62,50],[50,60],[38,50],[26,60],[14,50],[2,60]],f:c.c2}],
 flame:c=>[{p:[[106,16],[64,30],[78,38],[52,46],[70,52],[40,62],[62,68],[30,80],[106,96]],f:c.c2}],
 fins:c=>[44,52,60,68,76,84].map(x=>({p:[[x,16],[x+3,16],[x+10,72],[x+7,72]],f:c.c2})),
 dots:c=>{const r=[];for(let x=14;x<96;x+=9)for(let y=26;y<74;y+=11)r.push({c:[x+(y%22?4:0),y,2.2],f:c.c2});return r},
 collar:c=>[{p:[[-5,-5],[42,-5],[40,13],[-5,15]],f:c.c3}],
 laces:c=>[40,47,54,61].map(x=>({p:[[x,14],[x+5,12],[x+6,19],[x+1,21]],f:'#f4f4f4'})),
 fold:c=>[{p:[[32,-2],[72,6],[80,36],[38,28]],f:c.c2},{p:[[34,22],[78,30],[80,36],[38,28]],f:'#000000',o:.18}],
 fade:c=>[{g:1}]};
const BOOT_LINES=[
 {k:'raio',n:'Raio',d:'vel',m:[['Volt','#d7ff3a','#0e0e10','#1a1a1a',['chrome','tip']],['Rosa Choque','#ff3c8e','#ff8a1f','#2a1020',['fade','stripe']],['Gelo','#eef5ff','#2f7dff','#9fb4d8',['fade','dots']],['Noite','#121214','#d8b13a','#d8b13a',['stripe','heel']],['Fogo','#e0242b','#ffb21a','#1a1a1a',['flame']]]},
 {k:'cmd',n:'Comando',d:'ctl',m:[['Sangue','#b3121a','#111111','#111111',['fins','collar']],['Branco','#f4f4f4','#111111','#c8102e',['fins','collar']],['Oceano','#0f2a5c','#35d0ff','#35d0ff',['fins','fade']],['Areia','#e8dcc4','#7a5a3a','#c79a5a',['fins','heel']],['Vulcão','#16161a','#ff6a00','#ff6a00',['zig','collar']]]},
 {k:'fera',n:'Fera',d:'pow',m:[['Verde Ácido','#8cff2e','#0e0e10','#0e0e10',['band','collar']],['Laranja Azul','#ff7a1a','#1d4ed8','#1d4ed8',['split','band']],['Roxo','#6b2fd6','#21d4b4','#21d4b4',['fade','stripes3']],['Cinza Neon','#8a919c','#ff4fa3','#1a1a1a',['heel','stripe']],['Ouro','#d8b13a','#141414','#141414',['split','tip']]]},
 {k:'lince',n:'Lince',d:'agi',m:[['Royal','#1f4fd6','#ffffff','#ffffff',['zig']],['Coral','#ff6f61','#14213d','#14213d',['dots','tip']],['Menta','#7ff5c9','#111111','#111111',['tip','stripe']],['Vinho','#6d1a2f','#d8b13a','#d8b13a',['stripe','heel']],['Neon','#f8ff2e','#111111','#2a2a2a',['band','dots']]]},
 {k:'cls',n:'Clássica',d:'cls',m:[['Preta','#121212','#f4f4f4','#f4f4f4',['fold','stripes3']],['Couro','#6b4226','#3b2414','#c9a15a',['fold','laces']],['Branca','#f4f4f4','#c8102e','#111111',['heel','laces']],['Marinho','#14213d','#f4f4f4','#f4f4f4',['fold','stripe']],['Retrô','#141414','#e0242b','#f4f4f4',['stripes3','heel']]]}];
const BOOT_D={},BOOT_L0=BOOTS.length;
for(const L of BOOT_LINES)for(const[mn,c1,c2,c3,pats]of L.m){const i=BOOTS.length;BOOTS.push(c1);const key='btx'+i,nm=L.n+' '+mn;K(key,nm,nm,nm,nm,nm,nm);BOOT_N.push(key);BOOT_D[i]={c1,c2,c3,pats,line:L.k}}
LIM.bc=BOOTS.length;
const bpts=a=>a.map(q=>q[0]+','+q[1]).join(' ');
function bootPatSVG(D,id){let o='';for(const k of D.pats)for(const s of(BP[k]?BP[k](D):[])){
  if(s.g){o+=`<defs><linearGradient id="${id}bg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="0"><stop offset=".15" stop-color="${D.c1}"/><stop offset=".9" stop-color="${D.c2}"/></linearGradient></defs><rect x="-5" y="-5" width="112" height="112" fill="url(#${id}bg)"/>`;continue}
  if(s.c){o+=`<circle cx="${s.c[0]}" cy="${s.c[1]}" r="${s.c[2]}" fill="${s.f}"${s.o?` opacity="${s.o}"`:''}/>`;continue}
  o+=`<polygon points="${bpts(s.p)}" fill="${s.f}"${s.o?` opacity="${s.o}"`:''}/>`}return o}
// chuteira de lado no boneco do menu (mesmo formato da antiga)
const BSHOE='M63.5 175.5Q62 184 64.5 188.5L85 188.8Q90.5 188.4 89.6 184.2Q88.4 180.6 79.5 179.2Q75.2 178 73.8 175Z';
function bootShoeSVG(bc,id){const D=BOOT_D[bc];if(!D)return null;const sid=id+'b'+bc;
 return`<defs><clipPath id="${sid}c"><path d="${BSHOE}"/></clipPath></defs><path d="${BSHOE}" fill="${D.c1}"/><g clip-path="url(#${sid}c)"><g transform="matrix(.28 0 0 .155 62 175)">${bootPatSVG(D,sid)}</g></g>`+
  `<path d="${BSHOE}" fill="none" stroke="#000" stroke-opacity=".25" stroke-width=".5"/><path d="M63.8 186.2H89.3Q89 189.6 85 190.2H65.2Q63.6 189 63.8 186.2Z" fill="${D.c3}"/><path d="M66.5 190.2v1.4M72 190.2v1.4M78 190.2v1.4M84 190.2v1.4" stroke="${D.c3}" stroke-width="1.6"/>`}
function bootThumb(bc,w=68){const D=BOOT_D[bc],id='bt'+(++FIG_N);let inner;
 if(D)inner=bootShoeSVG(bc,id);else{const c=BOOTS[bc]||BOOTS[0],lt=lightC(c),dk=lt?'#3a3f47':'#050505',ac=lt?'#1d4ed8':'#f2f2f2';
  inner=`<path d="${BSHOE}" fill="${c}"/><path d="M63.8 186.2H89.3Q89 189.6 85 190.2H65.2Q63.6 189 63.8 186.2Z" fill="${dk}"/><path d="M66.5 190.2v1.4M72 190.2v1.4M78 190.2v1.4M84 190.2v1.4" stroke="${dk}" stroke-width="1.6"/><path d="M66 183.4Q74 185.6 84 182" fill="none" stroke="${ac}" stroke-width="1.5" stroke-linecap="round"/>`}
 return`<svg class="btth" viewBox="61 173 31 20" width="${w}" height="${Math.round(w*20/31)}" aria-hidden="true">${inner}</svg>`}
// na partida: de lado (com o desenho) e de frente/de costas
let BOOT_CUR=null;
{const _dm=drawMan;drawMan=function(p,kit,sx,sy,k,dirO){const prev=BOOT_CUR;BOOT_CUR=p.role===9||p.suit?null:(p.bc|0);try{return _dm(p,kit,sx,sy,k,dirO)}finally{BOOT_CUR=prev}}}
function bootPatCanvas(D){for(const k of D.pats)for(const s of(BP[k]?BP[k](D):[])){ctx.globalAlpha=s.o||1;
  if(s.g){const g=ctx.createLinearGradient(0,0,100,0);g.addColorStop(.15,D.c1);g.addColorStop(.9,D.c2);ctx.fillStyle=g;ctx.fillRect(-5,-5,112,112)}
  else if(s.c){ctx.fillStyle=s.f;ctx.beginPath();ctx.arc(s.c[0],s.c[1],s.c[2],0,7);ctx.fill()}
  else{ctx.fillStyle=s.f;ctx.beginPath();s.p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.fill()}}ctx.globalAlpha=1}
{const _db=drawBoot;drawBoot=function(x,y,dir,u,col,ang){const D=BOOT_CUR!=null&&BOOT_D[BOOT_CUR];if(!D)return _db(x,y,dir,u,col,ang);
 ctx.save();ctx.translate(x,y+.05*u);ctx.rotate(ang||0);ctx.scale(dir,1);
 const shape=()=>{ctx.beginPath();ctx.moveTo(-.55*u,-1.05*u);ctx.quadraticCurveTo(-1.2*u,-.85*u,-1.05*u,-.05*u);ctx.quadraticCurveTo(-1*u,.32*u,-.6*u,.34*u);ctx.lineTo(1.85*u,.34*u);ctx.quadraticCurveTo(2.55*u,.3*u,2.45*u,-.12*u);ctx.quadraticCurveTo(2.25*u,-.5*u,1.35*u,-.68*u);ctx.quadraticCurveTo(.65*u,-.82*u,.35*u,-1.1*u);ctx.closePath()};
 shape();ctx.fillStyle=D.c1;ctx.fill();
 if(u>.9){ctx.save();shape();ctx.clip();ctx.transform(3.75*u/100,0,0,1.5*u/100,-1.15*u,-1.12*u);bootPatCanvas(D);ctx.restore()}
 ctx.fillStyle=D.c3;ctx.beginPath();ctx.moveTo(-.95*u,.12*u);ctx.lineTo(2.35*u,.14*u);ctx.quadraticCurveTo(2.5*u,.3*u,1.85*u,.42*u);ctx.lineTo(-.6*u,.42*u);ctx.quadraticCurveTo(-.95*u,.38*u,-.95*u,.12*u);ctx.fill();
 if(u>1.6)for(const sx of[-.55,.35,1.15,1.85])ctx.fillRect((sx-.12)*u,.4*u,.24*u,.22*u);
 ctx.restore()}}
{const _dfb=drawBootFB;drawBootFB=function(x,y,u,col,view,s){const D=BOOT_CUR!=null&&BOOT_D[BOOT_CUR];if(!D)return _dfb(x,y,u,col,view,s);
 const rr=(a,b,w,h,r)=>{ctx.beginPath();if(ctx.roundRect)ctx.roundRect(a,b,w,h,r);else ctx.rect(a,b,w,h)};const x0=x-.82*u,y0=y-1.1*u,w=1.64*u,h=view==='f'?1.55*u:1.4*u;
 ctx.fillStyle=D.c1;rr(x0,y0,w,h,[.55*u,.55*u,.75*u,.75*u]);ctx.fill();ctx.save();rr(x0,y0,w,h,[.55*u,.55*u,.75*u,.75*u]);ctx.clip();ctx.fillStyle=D.c2;
 const P=D.pats;
 if(view==='f'&&(P.includes('tip')||P.includes('flame')||P.includes('fade')))ctx.fillRect(x0,y0+h*.55,w,h);
 if(view==='b'&&P.includes('heel'))ctx.fillRect(x0,y0,w,h*.6);
 if(P.includes('split'))ctx.fillRect(x0,y0,w,h*.42);
 if(P.includes('stripe')||P.includes('zig')||P.includes('band'))ctx.fillRect(x0,y0+h*.42,w,h*.16);
 if(P.includes('stripes3')||P.includes('fins'))for(let i=0;i<3;i++)ctx.fillRect(x0+w*(.18+i*.26),y0,w*.1,h*.7);
 if(P.includes('dots')){ctx.beginPath();ctx.arc(x-.3*u,y-.5*u,.17*u,0,7);ctx.arc(x+.3*u,y-.5*u,.17*u,0,7);ctx.fill()}
 if(P.includes('chrome')){ctx.fillStyle='rgba(255,255,255,.4)';ctx.fillRect(x0,y0+h*.25,w,h*.12)}
 if(P.includes('collar')){ctx.fillStyle=D.c3;ctx.fillRect(x0,y0,w,h*.2)}
 ctx.restore();ctx.fillStyle=D.c3;ctx.fillRect(x0,y+(view==='f'?.2:.08)*u,w,.3*u)}}

/* ---------- 2. lista para escolher (nacionalidade, chuteiras) ---------- */
let OPT=null;
function optList(o){OPT=o;let ov=$('optov');if(!ov){ov=document.createElement('div');ov.id='optov';document.body.appendChild(ov)}
 ov.className='optov '+(o.cls||'');
 ov.innerHTML=`<div class="optbox"><div class="opth"><b>${o.title}</b><button class="optx" data-act="optClose" aria-label="✕">✕</button></div><div class="optl">${o.groups.map(g=>`${g.h?`<h4>${g.h}</h4>`:''}<div class="optg">${g.items.map(it=>`<button class="opti ${String(it.v)===String(o.sel)?'sel':''}" data-act="optPick" data-v="${it.v}">${it.html}</button>`).join('')}</div>`).join('')}</div></div>`;
 requestAnimationFrame(()=>{const s=ov.querySelector('.opti.sel');if(s)s.scrollIntoView({block:'center'})})}
ACT.optClose=()=>{const ov=$('optov');if(ov)ov.remove();OPT=null};
ACT.optPick=v=>{const o=OPT;ACT.optClose();if(o&&o.cb)o.cb(v)};
ACT.natList=()=>{if(PCF.mode==='edit'&&pc&&pc.nat&&pc.nat.caps>0){toast(t('natLocked'));return}pcKeep();
 const list=NAT_CODES.slice().sort((a,b)=>tn(natIdx(a)).localeCompare(tn(natIdx(b))));
 optList({title:t('nationality'),cls:'onat',sel:PCF.nat,groups:[{items:list.map(c=>({v:c,html:`<span class="onl">${natLbl(c)}</span>`}))}],cb:v=>{PCF.nat=v;pcEditor()}})};
ACT.bootList=()=>{pcKeep();const it=i=>({v:i,html:`${bootThumb(i,70)}<small>${t(BOOT_N[i])}</small>`});
 const groups=[{h:t('btClassic'),items:[...Array(BOOT_L0).keys()].map(it)}];let i=BOOT_L0;for(const L of BOOT_LINES){groups.push({h:L.n,items:L.m.map(()=>it(i++))})}
 optList({title:t('boots'),cls:'oboot',sel:PCF.bc,groups,cb:v=>{PCF.bc=+v;pcEditor()}})};

/* ---------- 3. cor da barba e sobrancelhas, luvas ---------- */
{const _pl=pcLook;pcLook=function(){return{..._pl(),fc:PCF.fc==null?-1:PCF.fc,gl:PCF.gl|0}}}
{const _pc=pcard;pcard=function(w,id){const r=_pc(w,id);try{const l=plook(w,id);r.fc=l.fc==null?-1:l.fc;r.gl=l.gl|0}catch(e){}return r}}
LIM.gl=2;ACT.pcSpin_gl=v=>{pcKeep();PCF.gl=((PCF.gl|0)+(+v)+2)%2;pcEditor()};
ACT.pcSpin_fc=v=>{pcKeep();const n=HAIR.length+1;PCF.fc=(((PCF.fc==null?-1:PCF.fc)+1+(+v)+n)%n)-1;pcEditor()};
let PCF_FRESH=false;
{const _c=ACT.pcCreate;ACT.pcCreate=(...a)=>{PCF_FRESH=true;return _c(...a)}}

/* ---------- 4. editor: listas que abrem, novas opções e comemorações com prévia ---------- */
function celListHTML(){const look=pcLook(),kit=PCF.mode==='edit'?kitOf(PCF.club):NOCLUB_KIT;
 return`<div class="cellist">${Array.from({length:N_CEL},(_,i)=>i+1).map(c=>`<button class="celli ${PCF.cel===c?'sel':''}" data-act="pcCel" data-v="${c}"><span class="celth">${figureSVG({...look,cel:c},kit,{cel:c,w:46})}</span><span class="celtx"><b>${t('cel'+c)}</b><small>${t('cel'+c+'D')}</small></span>${c>7?`<i class="celnw">${t('celNewT')}</i>`:''}</button>`).join('')}</div>`}
{const _pe=pcEditor;pcEditor=function(...a){
 if(PCF_FRESH&&PCF.mode==='new'){PCF_FRESH=false;PCF.hs=typeof H3_0!=='undefined'?H3_0:PCF.hs;PCF.fc=-1;PCF.gl=0}
 if(PCF.fc==null)PCF.fc=-1;if(PCF.gl==null)PCF.gl=0;
 const keep=document.querySelector('#ui .cellist')?.scrollTop;
 const r=_pe(...a);try{
 const spinOf=act=>[...document.querySelectorAll('#ui .ebody .spn')].find(x=>x.querySelector(`[data-act="${act}"]`));
 const listy=(act,open)=>{const sp=spinOf(act);if(!sp)return;const c=sp.querySelector('.spc');if(c&&!c.dataset.act){c.dataset.act=open;c.classList.add('spclist');c.insertAdjacentHTML('beforeend',`<i class="spdd">${t('optSee')} ▾</i>`)}};
 if(PCF.tab==='prof')listy('pcSpin_nat','natList');
 if(PCF.tab==='look'){const h=spinOf('pcSpin_hc');if(h&&!spinOf('pcSpin_fc')){const v=PCF.fc<0?`<i style="background:${HAIR[PCF.hc|0]}"></i>${t('fcSame')}`:`<i style="background:${HAIR[PCF.fc]}"></i>${t('hcol'+PCF.fc)}`;h.insertAdjacentHTML('afterend',spin(t('fcolL'),v,'pcSpin_fc'))}}
 if(PCF.tab==='kit'){listy('pcSpin_bc','bootList');const b=spinOf('pcSpin_bc');if(b){const v=b.querySelector('.spv');if(v&&!v.querySelector('.btth')){v.querySelectorAll('i').forEach(x=>x.remove());v.insertAdjacentHTML('afterbegin',bootThumb(PCF.bc|0,34))}
   if(!spinOf('pcSpin_gl'))b.insertAdjacentHTML('afterend',spin(t('gloves'),`${PCF.gl?'<i style="background:#15171b"></i>':''}${t(PCF.gl?'glOn':'glOff')}`,'pcSpin_gl'))}}
 if(PCF.tab==='cel'){const eb=document.querySelector('#ui .ebody');if(eb){eb.innerHTML=celListHTML();eb.classList.add('celbody');const l=eb.querySelector('.cellist');
   if(l){if(keep!=null)l.scrollTop=keep;else{const s=l.querySelector('.celli.sel');if(s)s.scrollIntoView({block:'nearest'})}}}}
 }catch(e){console.error(e)}return r}}
