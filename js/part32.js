/* ================= PARTE 32: EDITOR DO JOGADOR COM PÁGINAS DE ESCOLHA =================
   Cada opção da criação/edição abre uma página que rola para cima e para baixo, com miniaturas de todas as opções
   e uma prévia grande que muda na hora ao tocar. "Escolher" confirma; a seta volta sem mudar nada. */
K('epOk','Escolher','Choose','Elegir','Choisir','Scegli','Wählen');K('epBeardNone','Sem barba','Clean shaven','Sin barba','Rasé','Senza barba','Glatt rasiert');
K('epHint','Toque para ver na prévia','Tap to preview','Toca para ver la vista previa','Touchez pour prévisualiser','Tocca per l’anteprima','Tippen für Vorschau');
K('fcolB','Cor da barba','Beard colour','Color de la barba','Couleur de la barbe','Colore della barba','Bartfarbe');
K('celAll','Todas as comemorações','All celebrations','Todas las celebraciones','Toutes les célébrations','Tutte le esultanze','Alle Jubel');
K('celOld','Clássicas','Classics','Clásicas','Classiques','Classiche','Klassiker');K('celNew2','Novas','New','Nuevas','Nouvelles','Nuove','Neu');
const EP={k:null,sel:null,orig:null,iv:null,raf:null,obs:null};
const epKit=()=>PCF.mode==='edit'?kitOf(PCF.club):NOCLUB_KIT;
const epNum=()=>PCF.mode==='edit'&&typeof pc!=='undefined'&&pc&&pc.lg?pc.lg.w.pl.me.n:(PCF.num||31);
const sw=(c,cls='')=>`<i class="epsw ${cls}" style="background:${c}"></i>`;
function epLook(o){return{...pcLook(),...o}}
// miniatura de cabeça (cabelos 3D de frente; os outros pelo boneco recortado)
function epHead(look,ps=0,w=64){if(isH3(look.hs))return head3Wrap(head3SVG(look,ps,'hb'),w,Math.round(w*84/64));return`<span class="epbust">${figureSVG(look,epKit(),{crop:true})}</span>`}
// imagem estática de uma comemoração nova (cache por visual)
const CELTH={};
function celThumb(cel,look,kit){const k=cel+'|'+JSON.stringify(look)+'|'+kit.c1;if(CELTH[k])return CELTH[k];const c=document.createElement('canvas');c.width=120;c.height=150;
 try{const X=CELX[cel];celFrame(c.getContext('2d'),120,150,look,kit,cel,X?X.dur*.55:1.4,{u:4.6,num:epNum()});CELTH[k]=c.toDataURL('image/png')}catch(e){CELTH[k]=''}return CELTH[k]}
const EPDEF={
 sk:{t:'skin',pv:'face',g:()=>[{items:SKIN.map((c,i)=>({v:i,sw:c}))}]},
 hs:{t:'hairS',pv:'head',g:()=>HS_CAT.map(([k,a])=>({h:t(k),items:a.filter(v=>v<N_HSX).map(v=>({v,head:1,nm:t('hs'+v)}))}))},
 hc:{t:'hairC',pv:'head',g:()=>[{items:HAIR.map((c,i)=>({v:i,sw:c,nm:t('hcol'+i)}))}]},
 bd:{t:'beard',pv:'face',g:()=>[{items:[{v:0,beard:1,nm:t('epBeardNone')}]},...BD_CAT.map(([k,a])=>({h:t(k),items:a.map(v=>({v,beard:1,nm:t('bd'+v)}))}))]},
 fc:{t:'fcolB',pv:'face',g:()=>[{items:[{v:-1,sw:HAIR[PCF.hc|0],nm:t('fcSame'),cls:'same'},...HAIR.map((c,i)=>({v:i,sw:c,nm:t('hcol'+i)}))]}]},
 ey:{t:'eyes',pv:'face',g:()=>[{items:EYES.map((c,i)=>({v:i,sw:c,nm:t('ey'+i)}))}]},
 sl:{t:'sleeves',pv:'fig',g:()=>[{items:[0,1].map(v=>({v,fig:{sl:v},nm:t('sl'+v)}))}]},
 so:{t:'socks',pv:'fig',g:()=>[{items:[0,1,2].map(v=>({v,fig:{so:v},nm:t('so'+v)}))}]},
 tu:{t:'shirtT',pv:'fig',g:()=>[{items:[0,1].map(v=>({v,fig:{tu:v},nm:t('tu'+v)}))}]},
 bc:{t:'boots',pv:'boot',g:()=>{const it=i=>({v:i,boot:1,nm:t(BOOT_N[i])}),G=[{h:t('btClassic'),items:[...Array(BOOT_L0).keys()].map(it)}];let i=BOOT_L0;for(const L of BOOT_LINES)G.push({h:L.n,items:L.m.map(()=>it(i++))});return G}},
 gl:{t:'gloves',pv:'fig',g:()=>[{items:GLOVES.map((c,i)=>({v:i,sw:c||'transparent',nm:glName(i),cls:c?'':'none'}))}]},
 cel:{t:'celebration',pv:'cel',g:()=>[{h:t('celNew2'),items:Array.from({length:N_CELX-12},(_,i)=>({v:13+i,cel:1,nm:t('cel'+(13+i))}))},{h:t('celOld'),items:Array.from({length:12},(_,i)=>({v:i+1,cel:1,nm:t('cel'+(i+1))}))}]},
 pos:{t:'pPos',pv:'text',g:()=>[{items:PRO_POS.map(v=>({v,txt:1,nm:t('pos_'+v),sub:posS(v)}))}]},
 nat:{t:'nationality',pv:'nat',g:()=>[{items:NAT_CODES.slice().sort((a,b)=>tn(natIdx(a)).localeCompare(tn(natIdx(b)))).map(v=>({v,nat:1}))}]},
 per:{t:'persT',pv:'text',g:()=>[{items:(PERS[PCF.pos]||PERS.CM).map(x=>({v:x[0],txt:1,nm:t('per_'+x[0]),sub:t('perD_'+x[0])}))}]},
 num:{t:'shirtNum',pv:'fig',g:()=>[{items:Array.from({length:99},(_,i)=>({v:i+1,numT:1,lock:i+1<(typeof NUM_MIN!=='undefined'?NUM_MIN:1)}))}]}};
function epTile(it,k){const sel=String(it.v)===String(PCF[k]==null&&k==='fc'?-1:PCF[k]);let inner='';
 if(it.sw!=null)inner=`${sw(it.sw,it.cls||'')}${it.nm?`<small>${esc(it.nm)}</small>`:''}`;
 else if(it.head||it.beard||it.fig||it.boot||it.cel)inner=`<span class="epth" data-l="1"></span><small>${esc(it.nm||'')}</small>`;
 else if(it.nat)inner=`<span class="epnat">${natLbl(it.v)}</span>`;
 else if(it.numT)inner=`<b class="epnum ${it.lock?'lk':''}">${it.v}</b>${it.lock?'<i>🔒</i>':''}`;
 else inner=`<b>${esc(it.nm)}</b>${it.sub?`<small>${esc(it.sub)}</small>`:''}`;
 const cls=it.sw!=null?'sw':it.head||it.beard?'hd':it.fig?'fg':it.boot?'bt':it.cel?'cl':it.nat?'nt':it.numT?'nm':'tx';
 return`<button class="ept ${cls} ${sel?'sel':''}" data-act="epPick" data-v="${esc(String(it.v))}">${inner}${it.cel&&it.v>=13?`<i class="epnew">${t('celNewT')}</i>`:''}</button>`}
function epThumb(btn){const k=EP.k,v=btn.dataset.v,box=btn.querySelector('.epth');if(!box||box.dataset.done)return;box.dataset.done=1;const kit=epKit();
 try{if(k==='hs')box.innerHTML=epHead(epLook({hs:+v}),0,62);
  else if(k==='bd')box.innerHTML=epHead(epLook({bd:+v}),0,62);
  else if(k==='sl'||k==='so'||k==='tu')box.innerHTML=figureSVG(epLook({[k]:+v}),kit,{num:epNum(),w:46});
  else if(k==='bc')box.innerHTML=bootThumb(+v,74);
  else if(k==='cel'){const c=+v;if(c>=CELX0){const u=celThumb(c,epLook({}),kit);box.innerHTML=u?`<img src="${u}" alt="">`:''}else box.innerHTML=figureSVG({...epLook({}),cel:c},kit,{cel:c,w:40,num:epNum()})}}catch(e){console.error(e)}}
function epPrevHTML(){const k=EP.k,D=EPDEF[k],look=epLook({}),kit=epKit();
 if(D.pv==='head'||D.pv==='face'){const big=isH3(look.hs)?`<div class="epbig h3">${head3Wrap(head3SVG(look,0,'hb'),150,197)}</div><div class="epturn">${[45,90,180,270,315].map(a=>head3Wrap(head3SVG(look,a,'hb'),38,50)).join('')}</div>`:`<div class="epbig">${figureSVG(look,kit,{crop:true})}</div>`;return big}
 if(D.pv==='fig')return`<div class="epbig fig">${figureSVG(look,kit,{num:epNum()})}</div>`;
 if(D.pv==='boot')return`<div class="epbig fig">${figureSVG(look,kit,{num:epNum()})}</div><div class="epboot">${bootThumb(PCF.bc|0,150)}</div>`;
 if(D.pv==='cel')return`<div class="epbig cel"><canvas class="epcv" width="300" height="360"></canvas></div><p class="epdesc">${esc(t('cel'+PCF.cel+'D'))}</p>`;
 if(D.pv==='nat')return`<div class="epbig nat">${natLbl(PCF.nat)}</div>`;
 const cur=k==='pos'?t('pos_'+PCF.pos):k==='per'?t('per_'+PCF.per):'';const sub=k==='per'?t('perD_'+PCF.per):k==='pos'?posS(PCF.pos):'';
 return`<div class="epbig txt"><b>${esc(cur)}</b><small>${esc(sub)}</small></div>`}
function epCurName(){const k=EP.k,v=PCF[k];switch(k){case'hs':return t('hs'+v);case'bd':return v?t('bd'+v):t('epBeardNone');case'hc':return t('hcol'+v);case'fc':return v<0?t('fcSame'):t('hcol'+v);
 case'ey':return t('ey'+v);case'sl':case'so':case'tu':return t(k+v);case'bc':return t(BOOT_N[v]);case'gl':return glName(v);case'cel':return t('cel'+v);case'pos':return t('pos_'+v);case'per':return t('per_'+v);
 case'nat':return tn(natIdx(v));case'num':return'#'+v;default:return''}}
function epPrevUpdate(){const ov=$('epov');if(!ov)return;ov.querySelector('.eppv').innerHTML=epPrevHTML();ov.querySelector('.epcur').textContent=epCurName();epCelLoop()}
function epCelLoop(){cancelAnimationFrame(EP.raf);const cv=document.querySelector('#epov .epcv');if(!cv)return;const g=cv.getContext('2d'),t0=performance.now(),look=epLook({}),kit=epKit();
 const fr=()=>{if(!document.body.contains(cv))return;try{celFrame(g,300,360,look,kit,PCF.cel|0||1,(performance.now()-t0)/1000,{u:11,num:epNum()})}catch(e){}EP.raf=requestAnimationFrame(fr)};fr()}
function epOpen(k){const D=EPDEF[k];if(!D)return;pcKeep();if(k==='nat'&&PCF.mode==='edit'&&pc&&pc.nat&&pc.nat.caps>0){toast(t('natLocked'));return}
 if(k==='per'&&typeof pcBody==='function')pcBody(PCF);if(k==='fc'&&PCF.fc==null)PCF.fc=-1;
 EP.k=k;EP.orig=PCF[k];let ov=$('epov');if(!ov){ov=document.createElement('div');ov.id='epov';document.body.appendChild(ov)}ov.className='epov ep-'+k;ov.hidden=false;
 const G=D.g();ov.innerHTML=`<div class="eph"><button class="epx" data-act="epClose" aria-label="‹">‹</button><div class="ept1"><b>${esc(t(D.t,posS(PCF.pos)))}</b><small class="epcur"></small></div><button class="epok" data-act="epOk">${t('epOk')} ✓</button></div>
  <div class="epb"><div class="eppv"></div><div class="epl">${G.map(g=>`${g.h?`<h4>${esc(g.h)}</h4>`:''}<div class="epg">${g.items.map(it=>epTile(it,k)).join('')}</div>`).join('')}</div></div>`;
 ov.onclick=e=>{const b=e.target.closest('[data-act]');if(!b||!ov.contains(b))return;e.stopPropagation();const f=ACT[b.dataset.act];if(f){try{sfx.click()}catch(x){}f(b.dataset.v,b)}};
 epPrevUpdate();const L=ov.querySelector('.epl');
 if(EP.obs)EP.obs.disconnect();EP.obs=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){epThumb(e.target);EP.obs.unobserve(e.target)}},{root:L,rootMargin:'120px'});
 L.querySelectorAll('.ept').forEach(b=>{if(b.querySelector('.epth'))EP.obs.observe(b)});
 requestAnimationFrame(()=>{const s=L.querySelector('.ept.sel');if(s)s.scrollIntoView({block:'center'})})}
function epCloseUI(){const ov=$('epov');if(ov){ov.hidden=true;ov.innerHTML=''}cancelAnimationFrame(EP.raf);if(EP.obs)EP.obs.disconnect();EP.k=null}
ACT.epOpen=v=>epOpen(v);
ACT.epPick=v=>{const k=EP.k;if(!k)return;let val=v;if(['sk','hs','hc','bd','fc','ey','sl','so','tu','bc','gl','cel','num'].includes(k))val=+v;
 if(k==='num'&&typeof NUM_MIN!=='undefined'&&val<NUM_MIN){if(typeof numWarn==='function')numWarn();return}
 PCF[k]=val;if(k==='pos'&&typeof pcBody==='function'){const L=PERS[val]||PERS.CM;if(!L.some(x=>x[0]===PCF.per))PCF.per=(L.find(x=>x[2])||L[0])[0]}
 document.querySelectorAll('#epov .ept.sel').forEach(b=>b.classList.remove('sel'));const b=[...document.querySelectorAll('#epov .ept')].find(x=>x.dataset.v===String(v));if(b)b.classList.add('sel');
 // miniaturas que dependem da cor/estilo atual ficam como estão; a prévia grande muda na hora
 epPrevUpdate()};
ACT.epOk=()=>{const k=EP.k;epCloseUI();if(k==='num'&&typeof pcNumOk==='function')pcNumOk();pcEditor()};
ACT.epClose=()=>{const k=EP.k;if(k!=null)PCF[k]=EP.orig;epCloseUI();pcEditor()};
{const _sb=window.sgBack;window.sgBack=function(){const ov=$('epov');if(ov&&!ov.hidden&&EP.k){ACT.epClose();return true}return _sb?_sb.apply(this,arguments):false}}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&EP.k){e.preventDefault();ACT.epClose()}});

/* ---------- ligações no editor ---------- */
const EP_SPIN={pcSpin_sk:'sk',pcSpin_hs:'hs',pcSpin_hc:'hc',pcSpin_bd:'bd',pcSpin_fc:'fc',pcSpin_ey:'ey',pcSpin_sl:'sl',pcSpin_so:'so',pcSpin_tu:'tu',pcSpin_bc:'bc',pcSpin_gl:'gl',pcSpin_cel:'cel',pcSpin_pos:'pos',pcSpin_nat:'nat',pcPer:'per',pcNum:'num'};
// lista de comemorações da aba: todas as 42, novas primeiro
celListHTML=function(){const look=pcLook(),kit=PCF.mode==='edit'?kitOf(PCF.club):NOCLUB_KIT;const ord=[...Array.from({length:N_CELX-12},(_,i)=>13+i),...Array.from({length:12},(_,i)=>i+1)];
 return`<div class="cellist">${ord.map(c=>`<button class="celli ${PCF.cel===c?'sel':''}" data-act="pcCel" data-v="${c}"><span class="celth" data-cel="${c}">${c<13?figureSVG({...look,cel:c},kit,{cel:c,w:46}):''}</span><span class="celtx"><b>${t('cel'+c)}</b><small>${t('cel'+c+'D')}</small></span>${c>=13?`<i class="celnw">${t('celNewT')}</i>`:''}</button>`).join('')}</div>`};
let PCPV=null;
{const _pe=pcEditor;pcEditor=function(...a){const r=_pe(...a);try{
 const eb=document.querySelector('#ui .ebody');if(!eb)return r;
 // o centro de cada opção abre a página de escolha
 eb.querySelectorAll('.spn').forEach(sp=>{const b=sp.querySelector('.spb[data-act]');const k=b&&EP_SPIN[b.dataset.act];if(!k)return;const c=sp.querySelector('.spc');if(!c)return;c.dataset.act='epOpen';c.dataset.v=k;c.classList.add('spclist');
  if(!c.querySelector('.spdd'))c.insertAdjacentHTML('beforeend',`<i class="spdd">${t('optSee')} ▾</i>`)});
 // cor da barba logo abaixo da barba
 const spOf=act=>[...eb.querySelectorAll('.spn')].find(x=>x.querySelector(`.spb[data-act="${act}"]`));const fc=spOf('pcSpin_fc'),bd=spOf('pcSpin_bd');
 if(fc&&bd&&bd.nextElementSibling!==fc){bd.after(fc);const l=fc.querySelector('.spl');if(l)l.textContent=t('fcolB')}
 // nomes novos (barbas, luvas)
 if(bd){const v=bd.querySelector('.spv');if(v)v.innerHTML=(PCF.bd|0)?t('bd'+(PCF.bd|0)):t('epBeardNone')}
 const gl=spOf('pcSpin_gl');if(gl){const v=gl.querySelector('.spv');const g=PCF.gl|0;if(v)v.innerHTML=`${g?sw(GLOVES[g]):''}${glName(g)}`}
 const hs=spOf('pcSpin_hs');if(hs){const v=hs.querySelector('.spv');if(v)v.innerHTML=`${t('hs'+(PCF.hs|0))} <small class="spn2">${HS_ORD.indexOf(PCF.hs|0)+1}/${HS_ORD.length}</small>`}
 // comemorações novas: miniaturas e prévia animada
 if(PCF.tab==='cel'){eb.querySelectorAll('.celth[data-cel]').forEach(s=>{const c=+s.dataset.cel;if(c>=13&&!s.firstChild){const u=celThumb(c,pcLook(),PCF.mode==='edit'?kitOf(PCF.club):NOCLUB_KIT);if(u)s.innerHTML=`<img src="${u}" alt="">`}});
  if(!eb.querySelector('.celall'))eb.insertAdjacentHTML('afterbegin',`<button class="celall" data-act="epOpen" data-v="cel"><b>${t('celAll')}</b><small>${t('cel'+PCF.cel)}</small><i>▾</i></button>`)}
 const fb=document.querySelector('#ui .figbox');cancelAnimationFrame(PCPV);
 if(fb&&PCF.tab==='cel'&&(PCF.cel|0)>=CELX0){const f=fb.querySelector('svg.fig');if(f){const cv=document.createElement('canvas');cv.className='celpv';cv.width=300;cv.height=380;f.replaceWith(cv);const g=cv.getContext('2d'),t0=performance.now(),look=pcLook(),kit=PCF.mode==='edit'?kitOf(PCF.club):NOCLUB_KIT;
   const fr=()=>{if(!document.body.contains(cv))return;try{celFrame(g,300,380,look,kit,PCF.cel|0,(performance.now()-t0)/1000,{u:11.5,num:epNum()})}catch(e){}PCPV=requestAnimationFrame(fr)};fr()}}
 }catch(e){console.error(e)}return r}}
// o editor de jogadores do menu também aceita os números novos
{const _b=ACT.edSp_bd;ACT.edSp_bd=v=>{if(typeof EDV==='undefined'||!EDV.f)return _b&&_b(v);edKeep();const i=Math.max(0,BD_ORD.indexOf(EDV.f.bd|0));EDV.f.bd=BD_ORD[(i+(+v)+BD_ORD.length)%BD_ORD.length];edPScr()}}
