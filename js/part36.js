// SoccerGame — parte 36: botão Voltar antes da partida (uniformes e banco), uniforme também no banco, e desempenho
// (cabeças em bitmap, logos em blob, quadros mais leves, telas que não travam)

/* ================= 1. VOLTAR ANTES DA PARTIDA ================= */
// opções do banco: o Voltar grande, igual ao da escolha de time
{const _h=ACT.hplay;ACT.hplay=(...a)=>{const r=_h(...a);try{if(document.querySelector('#ui [data-act="bnPick"]')&&typeof pkBigBack==='function')pkBigBack()}catch(e){}return r}}
// quem começa no banco também escolhe o uniforme (assistindo do banco ou pulando até entrar)
{const _pm=playMatch;playMatch=function(a,b,opt,onEnd){const bp=HB.benchPick;const r=_pm(a,b,opt,onEnd);
 try{if(M&&!M.demo){if(bp)M._bn=bp;if(bp&&!M.kitSel&&M.view!=='pens')ksOpen()}}catch(e){console.error(e)}return r}}
// botão Voltar na escolha de uniforme: desfaz a partida (não conta) e volta para onde estava
{const _r=ksRender;ksRender=function(){_r();try{const hd=document.querySelector('#kitsel .kshd');if(hd&&!hd.querySelector('.ksbk'))hd.insertAdjacentHTML('afterbegin',`<button type="button" class="btn ksbk" data-act="ksBack"><span class="tx">${t('back')}</span></button>`)}catch(e){}}}
ACT.ksBack=()=>{if(!M||M.demo)return;const bn=M._bn,k=HB.k;const el=$('kitsel');if(el)el.remove();document.body.classList.remove('kitsel','spect');M.kitSel=null;
 for(const id of['pre','tmov','ffsub'])try{const x=$(id);if(x){if(id==='tmov')x.remove();else x.hidden=true}}catch(e){}
 try{if(typeof sfx!=='undefined'&&sfx.crowd)sfx.crowd(0)}catch(e){}
 ACT.quit();if(bn&&k==='pc')setTimeout(()=>{try{if(hctx().k==='pc'&&ccStat()==='sub')ACT.hplay()}catch(e){}},0)};
// voltar do aparelho na escolha de uniforme também volta (antes começava a partida)
{const _sb=window.sgBack;window.sgBack=function(){if(typeof M!=='undefined'&&M&&M.kitSel&&!$('tmov')){ACT.ksBack();return true}return _sb?_sb.apply(this,arguments):false}}

/* ================= 2. DESEMPENHO ================= */
// 2a. cabeças: eram imagens SVG redesenhadas (rasterizadas) a cada quadro, em tamanhos diferentes — o maior custo da partida.
// Agora cada cabeça vira um bitmap uma vez só; nos closes grandes continua o SVG nítido.
const HBMP=new Map(),HBMP_MAX=420;
function hbGet(k){const c=HBMP.get(k);if(c){HBMP.delete(k);HBMP.set(k,c)}return c||null}
function hbPut(k,im){const c=document.createElement('canvas');c.width=128;c.height=168;try{c.getContext('2d').drawImage(im,0,0,128,168)}catch(e){return null}
 HBMP.set(k,c);if(HBMP.size>HBMP_MAX)HBMP.delete(HBMP.keys().next().value);return c}
const hbKey=(p,a,b)=>`${p.skin|0}.${p.hair|0}.${p.hs|0}.${p.bd|0}.${p.ey|0}.${p.fc==null?-1:p.fc}.${a}.${b}`;
{const _h3=head3Img;h3draw=function(p,hx,hy,r,layer){const s=r/17,yaw=H3CUR.yaw,k='3.'+hbKey(p,yaw,layer),big=64*s*(dpr||1)>132;
 let im=null;if(big){im=_h3(p,yaw,layer)||hbGet(k)}else{im=hbGet(k);if(!im){const sv=_h3(p,yaw,layer);if(sv)im=hbPut(k,sv)}}
 if(!im)return false;ctx.drawImage(im,hx-32*s,hy-42*s,64*s,84*s);return true}}
{const _hi=headImg;headImg=function(p,view,layer){const k='2.'+hbKey(p,view,layer);let c=hbGet(k);if(c)return c;const sv=_hi(p,view,layer);return sv?hbPut(k,sv)||sv:null}}
// 2b. escudos no peito: a imagem grande reduzida a cada quadro vira uma miniatura pronta
{const CRB={};const _ci=crestImg;crestImg=function(logo){if(!logo)return null;const c=CRB[logo];if(c)return c;const im=_ci(logo);if(!im)return null;
 const cv2=document.createElement('canvas');cv2.width=cv2.height=40;try{const g=cv2.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,0,0,40,40)}catch(e){return im}CRB[logo]=cv2;return cv2}}
// 2c. arquibancada: degradês e luzes viram imagens prontas, e cada fileira já vem com a sombra pintada (metade dos preenchimentos)
const ST_C={key:null,pats:null,bg:null,glow:null};
function stSprites(){if(ST_C.bg)return;let c=document.createElement('canvas');c.width=2;c.height=128;let g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#05070c');gr.addColorStop(1,'#141c2a');g.fillStyle=gr;g.fillRect(0,0,2,128);ST_C.bg=c;
 c=document.createElement('canvas');c.width=c.height=96;g=c.getContext('2d');gr=g.createRadialGradient(48,48,0,48,48,48);gr.addColorStop(0,'rgba(255,255,240,.9)');gr.addColorStop(.2,'rgba(255,255,220,.25)');gr.addColorStop(1,'rgba(255,255,220,0)');g.fillStyle=gr;g.fillRect(0,0,96,96);ST_C.glow=c}
function stPats(kits){const key=kits[0].c1+kits[1].c1+kits[0].c2;if(ST_C.key===key&&ST_C.pats)return ST_C.pats;ST_C.key=key;
 const base=document.createElement('canvas');base.width=512;base.height=20;const x=base.getContext('2d');x.fillStyle='#1d2430';x.fillRect(0,0,512,20);
 const cols=[kits[0].c1,kits[0].c1,kits[0].c2,kits[1].c1,'#e8e8e8','#2a3550','#c03a3a','#d8c050'];
 for(let i=0;i<300;i++){const px=Math.random()*512,py=7+Math.random()*9;x.fillStyle=cols[(Math.random()*cols.length)|0];x.fillRect(px-1.6,py,3.2,6);x.fillStyle=SKIN[(Math.random()*SKIN.length)|0];x.fillRect(px-1.1,py-2.6,2.2,2.4)}
 x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,18,512,2);
 ST_C.pats=[];for(let i=0;i<10;i++){const c=document.createElement('canvas');c.width=512;c.height=20;const g=c.getContext('2d');g.drawImage(base,0,0);if(i){g.fillStyle=`rgba(0,0,0,${.04*i})`;g.fillRect(0,0,512,20)}ST_C.pats.push(ctx.createPattern(c,'repeat'))}
 return ST_C.pats}
drawStadium=function(kits){stSprites();ctx.fillStyle='#0d121c';ctx.fillRect(0,0,cw,ch);// o fundo fica todo coberto pela arquibancada e pelo campo: cor lisa é bem mais barata
 const pats=stPats(kits);
 for(let i=9;i>=0;i--){const y=-40-i*15,z0=i*8,z1=z0+10;poly([[-500,y,z0],[W+500,y,z0],[W+500,y,z1],[-500,y,z1]]);
  const q=proj(W/2,y,z1),q0=proj(W/2,y,(z0+z1)/2);if(!q||!q0)continue;const k=q0[2],pat=pats[i];
  pat.setTransform(new DOMMatrix([k/2,0,0,cam.ca*k/2,cw/2-cam.Cx*k,q[1]]));ctx.fillStyle=pat;ctx.fill()}
 const top=proj(W/2,-40-10*15,90);if(top){ctx.fillStyle='#0a0d14';ctx.fillRect(0,0,cw,Math.max(0,top[1]));
  for(const lx of[-150,W/2-260,W/2+260,W+150]){const q=proj(lx,-200,140);if(!q)continue;const r=Math.max(6,q[2]*14);ctx.drawImage(ST_C.glow,q[0]-r*4,q[1]-r*4,r*8,r*8)}}
 const lgA=M&&M.teams&&{de:['#d20515','BUNDESLIGA'],it:['#0a6cff','SERIE A'],nl:['#0b2c5d','EREDIVISIE']}[lgOf(M.teams[0].i)]||(M&&M.teams&&lgOf(M.teams[0].i)==='ll'?['#ff4b44','LALIGA']:M&&M.teams&&lgOf(M.teams[0].i)==='l1'?['#091c3e','LIGUE 1']:M&&M.teams&&!TEAMS[M.teams[0].i].g?['#c8102e','SELEÇÕES']:['#c8102e','PREMIER']),ads=[['#1a3d8f','SOCCERGAME'],lgA,['#111','SOCCERGAME'],['#f2b705','GOL!'],['#0b8a3e','SOCCERGAME']];
 for(let i=0;i<13;i++){const x0=-60+i*100,x1=x0+98,a=ads[i%ads.length];poly([[x0,-14,0],[x1,-14,0],[x1,-14,9],[x0,-14,9]]);ctx.fillStyle=a[0];ctx.fill();
  const q=proj(x0+49,-14,4.5);if(q){const sp=adSprite(a[1],a[0]==='#f2b705'?'#111':'#fff'),fs=Math.max(6,q[2]*6.2),k2=fs/AD_FS;if(sp)ctx.drawImage(sp,q[0]-sp.width*k2/2,q[1]-sp.height*k2/2,sp.width*k2,sp.height*k2)}}
 ctx.textBaseline='alphabetic'};
// placas de publicidade: o texto é desenhado uma vez numa imagem e só copiado a cada quadro
const AD_FS=44,ADSP={};
function adSprite(txt,col){const k=txt+col;if(ADSP[k])return ADSP[k];const c=document.createElement('canvas'),g=c.getContext('2d'),f=`800 ${AD_FS}px 'Barlow Condensed',sans-serif`;g.font=f;
 const w=Math.ceil(g.measureText(txt).width)+8;c.width=w;c.height=Math.ceil(AD_FS*1.3);g.font=f;g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,c.height/2+1);
 // a fonte do jogo pode chegar depois: refaz a placa quando carregar
 if(document.fonts&&document.fonts.status!=='loaded'){document.fonts.ready.then(()=>{delete ADSP[k]})}
 return ADSP[k]=c}

// 2d. bonequinhos (rosto + uniforme) nas listas, cartinhas e campinhos: cada um era um SVG enorme (~36 KB, centenas de nós)
// colado no HTML. Agora vira uma imagem pronta, guardada e reaproveitada: telas com muitos jogadores abrem muito mais rápido.
const FIGI=new Map(),FIGI_MAX=520;
const figKeyOf=(b,kit,o)=>[b.sk|0,b.hc|0,b.hs|0,b.bd|0,b.ey|0,b.fc==null?-1:b.fc,b.gl|0,b.sl|0,b.so|0,b.tu|0,b.bc|0].join('.')+'|'+JSON.stringify(kit)+'|'+(o.w||'');
function figToURL(svg){
 svg=svg.replace(/\b(href)=(["'])(?:\.\/)?logos\/([a-z0-9\-]+)\.png\2/gi,(m,a,q,n)=>`${a}=${q}${typeof logoSrc==='function'?logoSrc(n):'logos/'+n+'.png'}${q}`)
  .replace(/(\d+\.\d\d)\d+/g,'$1');
 if(!/^<svg[^>]*xmlns=/.test(svg))svg=svg.replace(/^<svg/,'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"');
 return URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}))}
{const _fs=figureSVG;figureSVG=function(b,kit,o={}){
 if(!o||!o.crop||o.num!=null||o.cel||o.inline||!b||!kit||typeof Blob==='undefined')return _fs(b,kit,o);
 const k=figKeyOf(b,kit,o);let u=FIGI.get(k);
 if(u){FIGI.delete(k);FIGI.set(k,u)}else{const s=_fs(b,kit,o);if(!/^<svg/.test(s))return s;try{u=figToURL(s)}catch(e){return s}FIGI.set(k,u);
  if(FIGI.size>FIGI_MAX){const k0=FIGI.keys().next().value,u0=FIGI.get(k0);FIGI.delete(k0);setTimeout(()=>{try{URL.revokeObjectURL(u0)}catch(e){}},60000)}}
 return`<img class="fig figi" src="${u}" alt="" decoding="async" draggable="false">`}}

// 2e. propostas da semana: comparava o seu nível com os ~300 clubes recontando os elencos a cada um (era o que mais
// pesava ao avançar a data). Agora os elencos e a força de cada clube são contados uma vez por consulta.
for(const n of['lnOffers','makeOffers'])if(typeof window[n]==='function'&&typeof fastScope==='function')window[n]=fastScope(window[n]);
// 2f. telas da carreira: dentro de um mesmo desenho de tela, elencos e artilharia são calculados uma vez só
let TOPM=null;
{const _t=topOf;topOf=function(L,kind,n=20,lg){if(!TOPM)return _t(L,kind,n,lg);const k=kind+'|'+n+'|'+(lg||'')+'|'+(L.lg||'');let m=TOPM.get(L);if(!m)TOPM.set(L,m=new Map());if(m.has(k))return m.get(k).slice();const r=_t(L,kind,n,lg);m.set(k,r);return r.slice()}}
{const _rh=renderHub;renderHub=function(...a){const top=!TOPM;if(top){TOPM=new WeakMap();CI_ON++;CI=null}try{return _rh(...a)}finally{if(top){TOPM=null;CI_ON--;CI=null}}}}
// 2g. salvar o jogo: o save tem ~1,4 MB; antes era gravado inteiro várias vezes seguidas a cada ação.
// Agora junta as gravações próximas numa só (e grava na hora se o app for fechado ou minimizado).
{const _p=persist;let tm=0,due=false;const flush=()=>{if(tm){clearTimeout(tm);tm=0}if(due){due=false;try{_p()}catch(e){}}};
 persist=function(){due=true;if(!tm)tm=setTimeout(flush,700)};window.persistNow=flush;
 addEventListener('visibilitychange',()=>{if(document.hidden)flush()});addEventListener('pagehide',flush);addEventListener('beforeunload',flush);
 document.addEventListener('pause',flush,false);// Cordova/Capacitor
}
// 2h. datas: o formatador de datas era recriado em cada data mostrada na tela
{const D=Intl.DateTimeFormat,C=new Map();const W=function(l,o){const k=String(l)+'|'+(o?JSON.stringify(o):'');let f=C.get(k);if(!f){f=new D(l,o);if(C.size<300)C.set(k,f)}return f};
 W.prototype=D.prototype;W.supportedLocalesOf=D.supportedLocalesOf.bind(D);try{Intl.DateTimeFormat=W}catch(e){}}
// 2i. visual claro: a correção de cores claras lia o estilo calculado de cada elemento, duas vezes por tela
function c36Rgb(s){s=String(s||'').trim();let m=/^#([0-9a-f]{3})$/i.exec(s);if(m){const h=m[1];return[parseInt(h[0]+h[0],16),parseInt(h[1]+h[1],16),parseInt(h[2]+h[2],16)]}
 m=/^#([0-9a-f]{6})/i.exec(s);if(m){const n=parseInt(m[1],16);return[n>>16&255,n>>8&255,n&255]}m=/^rgba?\(([^)]+)\)/i.exec(s);if(m){const a=m[1].split(/[ ,\/]+/).map(Number);return a.slice(0,3)}
 if(/^white$/i.test(s))return[255,255,255];return null}
ltInlineFix=function(root){if(!document.body.classList.contains('lt'))return;for(const el of (root||ui).querySelectorAll('.pnl [style*="color"]')){if(el._ltf)continue;el._ltf=1;const st=el.style;if(!st.color||st.background||st.backgroundColor)continue;
 if(el.closest('.tinfo,.fcard,.vsx .crx,.ft,.bnq,.lud,.pitch,.rsrt'))continue;let c=c36Rgb(st.color);if(!c){const m=getComputedStyle(el).color.match(/\d+(\.\d+)?/g);if(!m)continue;c=m.map(Number)}
 const[r,g,b]=c,Y=(.2126*r+.7152*g+.0722*b)/255;if(Y>.78)el.style.color='#0b1f4d';else if(Y>.6)el.style.filter='brightness(.7) saturate(1.3)'}};
// 2j. escudos embutidos: cada escudo entrava no HTML como texto gigante (~10 KB por imagem) e era decodificado de novo em
// cada lugar. Agora cada escudo vira um arquivo na memória (endereço curto), decodificado uma vez e reaproveitado.
const LOGO_DATA={},LREC={},LQ=[];let LQrun=false;
// conversão feita aos poucos e fora do caminho (o navegador decodifica): até ficar pronta, usa o texto embutido
function lqPump(){if(LQrun)return;LQrun=true;const step=()=>{const n=LQ.shift();if(n==null){LQrun=false;return}const r=LREC[n];if(!r||r.u){step();return}
 fetch(r.d).then(x=>x.blob()).then(bl=>{r.u=URL.createObjectURL(bl)}).catch(()=>{r.u=r.d}).finally(()=>setTimeout(step,0))};step()}
function c36LogoBlobs(all){if(typeof LOGO_PACK==='undefined'||typeof Blob==='undefined'||typeof fetch!=='function')return;for(const n of Object.keys(LOGO_PACK)){const D0=Object.getOwnPropertyDescriptor(LOGO_PACK,n);if(!D0||!('value' in D0))continue;const d=D0.value;if(typeof d!=='string'||!d.startsWith('data:'))continue;
 LOGO_DATA[n]=d;const r=LREC[n]={d,u:null,q:0};
 Object.defineProperty(LOGO_PACK,n,{configurable:true,enumerable:true,get(){if(r.u)return r.u;if(!r.q){r.q=1;LQ.push(n);lqPump()}return r.d},set(v){LOGO_DATA[n]=v;delete LREC[n];Object.defineProperty(LOGO_PACK,n,{value:v,writable:true,configurable:true,enumerable:true})}})}
 if(all)for(const n in LREC){const r=LREC[n];if(!r.u&&!r.q){r.q=1;LQ.push(n)}}lqPump()}
c36LogoBlobs();addEventListener('load',()=>setTimeout(()=>c36LogoBlobs(true),1500));setTimeout(()=>c36LogoBlobs(true),6000);setTimeout(()=>c36LogoBlobs(true),15000);
// imagens SVG (bonequinhos) não podem carregar endereços blob: lá dentro vai o escudo original
figToURL=function(svg){svg=svg.replace(/\b(href)=(["'])(?:\.\/)?logos\/([a-z0-9\-]+)\.png\2/gi,(m,a,q,n)=>`${a}=${q}${LOGO_DATA[n]||(typeof LOGO_PACK!=='undefined'&&LOGO_PACK[n]&&String(LOGO_PACK[n]).startsWith('data:')?LOGO_PACK[n]:'logos/'+n+'.png')}${q}`)
  .replace(/(\d+\.\d\d)\d+/g,'$1');
 if(!/^<svg[^>]*xmlns=/.test(svg))svg=svg.replace(/^<svg/,'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"');
 return URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}))};
// 2k. estádio vazio atrás dos menus: era redesenhado a cada 2 s mesmo parado; agora só quando muda (ou a cada 10 s)
{const _ds=drawScene;drawScene=function(sc,mode,clean){if(typeof M!=='undefined'&&M&&M.demo&&!RV&&typeof BG_F!=='undefined'&&!BG_F&&performance.now()-BG_T<10000)return;return _ds(sc,mode,clean)}}
// 2l. sorteios e montagem de copas: ordenavam os clubes pela força recontando os elencos a cada comparação
for(const n of['clDoDraw','newCL','clQualify','euPick','mkCup','objFor'])if(typeof window[n]==='function'&&typeof fastScope==='function')window[n]=fastScope(window[n]);
// 2m. resolução automática da partida: depois destas melhorias, quem tinha ficado com a imagem reduzida volta a testar a resolução
// cheia uma vez; e agora ela também volta a subir sozinha quando o celular aguenta (antes só descia)
try{if(localStorage.getItem('sg.perfv')!=='36'){localStorage.setItem('sg.perfv','36');localStorage.removeItem('sg.dprcap');if(typeof DPR_CAP!=='undefined'){DPR_CAP=2;try{resize()}catch(e){}}}}catch(e){}
(function dprUp(){let ft=[],last=0;const f=t=>{const live=typeof M!=='undefined'&&M&&!M.demo&&!M.paused&&!document.hidden;
 if(live&&last){ft.push(t-last);if(ft.length>=300){ft.sort((a,b)=>a-b);const med=ft[150];ft=[];const top=Math.min(2,devicePixelRatio||1);
  if(med<15&&typeof DPR_CAP!=='undefined'&&DPR_CAP<top-.01){DPR_CAP=Math.min(top,Math.round((DPR_CAP+.25)*100)/100);try{localStorage.setItem('sg.dprcap',DPR_CAP)}catch(e){}try{resize()}catch(e){}}}}else ft=[];
 last=t;requestAnimationFrame(f)};requestAnimationFrame(f)})();
