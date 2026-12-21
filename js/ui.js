// SoccerGame — peças da interface em tela cheia: moldura, páginas sem rolagem, seletores ‹ ›, ícones
const PGS={};
// moldura de tela: cabeçalho + palco que ocupa o resto + rodapé opcional
function layout(o){return`<div class="scr ${o.cls||''}">${o.head||bar(o.title,o.back)}<div class="stage ${o.stage||''}">${o.body}</div>${o.foot?`<div class="foot">${o.foot}</div>`:''}</div>`}
function spin(label,val,act,o={}){return`<div class="spn ${o.cls||''}"><button class="spb" data-act="${act}" data-v="-1" aria-label="${esc(label)} ‹">‹</button><span class="spc">${label?`<span class="spl">${label}</span>`:''}<b class="spv">${val}</b></span><button class="spb" data-act="${act}" data-v="1" aria-label="${esc(label)} ›">›</button></div>`}
function pgc(k){return`<div class="pgc" data-k="${k}" style="visibility:hidden"><button disabled>‹</button><span>1 / 1</span><button disabled>›</button></div>`}
function pnl(title,html,o={}){return`<section class="pnl ${o.cls||''}" ${o.st?`style="${o.st}"`:''}>${title!=null||o.right?`<h3 class="ph"><span>${title||''}</span>${o.right||''}</h3>`:''}${html}</section>`}
// lista paginada: itens com classe .pi; k = chave da página; col = preenche por colunas
function pgList(k,items,o={}){return`<div class="pg ${o.col?'col':''} ${o.c2?'c2':''} ${o.cls||''}" data-k="${k}">${o.head||''}<div class="pgb" ${o.gc?`style="--gc:${o.gc}"`:''}>${items.join('')}</div></div>`}
function lrow(cells,o={}){return`<div class="pi lr ${o.cls||''}" ${o.act?`data-act="${o.act}" data-v="${o.v}" role="button" tabindex="0"`:''}>${cells.map(c=>`<span>${c}</span>`).join('')}</div>`}
function lhead(cells,two){const h=`<div class="lr lh">${cells.map(c=>`<span>${c}</span>`).join('')}</div>`;return`<div class="lhh">${h}${two?h:''}</div>`}

function paginate(){if(!ui.classList.contains('on'))return;
 ui.querySelectorAll('.pg').forEach(el=>{const k=el.dataset.k||'pg',box=el.querySelector('.pgb')||el,items=[...box.querySelectorAll(':scope>.pi')],ctl=ui.querySelector(`.pgc[data-k="${k}"]`);
  box.style.removeProperty('--rows');items.forEach(i=>i.hidden=false);
  if(!items.length){if(ctl)ctl.style.visibility='hidden';return}
  const flow=el.classList.contains('col'),cs=getComputedStyle(box),gap=parseFloat(cs.rowGap)||0,H=box.clientHeight;
  let cols=1;if(flow)cols=Math.max(1,parseInt(getComputedStyle(el).getPropertyValue('--cols'))||1);else{const t0=items[0].offsetTop;cols=items.filter(i=>i.offsetTop===t0).length||1}
  const ih=Math.max(1,...items.slice(0,Math.min(items.length,cols)).map(i=>i.offsetHeight));
  const rows=Math.max(1,Math.floor((H+gap+.5)/(ih+gap))),per=rows*cols,pages=Math.max(1,Math.ceil(items.length/per));
  const p=clamp(PGS[k]|0,0,pages-1);PGS[k]=p;
  const n=Math.min(per,items.length-p*per);if(flow)box.style.setProperty('--rows',Math.max(1,Math.min(rows,Math.ceil(n/cols))));
  items.forEach((it,i)=>{it.hidden=i<p*per||i>=(p+1)*per});
  if(ctl){ctl.style.visibility=pages<2?'hidden':'visible';if(pages>1)ctl.innerHTML=`<button data-act="pg" data-v="${k}:-1" ${p?'':'disabled'} aria-label="‹">‹</button><span>${p+1} / ${pages}</span><button data-act="pg" data-v="${k}:1" ${p<pages-1?'':'disabled'} aria-label="›">›</button>`}
  if(!el._sw){el._sw=1;let sx=0,sy=0,on=false;
   el.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;on=true},{passive:true});
   el.addEventListener('pointerup',e=>{if(!on)return;on=false;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)>46&&Math.abs(dx)>Math.abs(dy)*1.4){pageBy(el.dataset.k,dx<0?1:-1);swallowClick()}},{passive:true})}})}
function pageBy(k,d){const was=PGS[k]|0;PGS[k]=Math.max(0,was+d);paginate();if((PGS[k]|0)!==was)sfx.move()}
function swallowClick(){const f=e=>{e.stopPropagation();e.preventDefault()};addEventListener('click',f,{capture:true,once:true});setTimeout(()=>removeEventListener('click',f,{capture:true}),60)}
ACT.pg=v=>{const i=v.lastIndexOf(':');pageBy(v.slice(0,i),+v.slice(i+1))};
addEventListener('resize',()=>{clearTimeout(paginate.tm);paginate.tm=setTimeout(paginate,80)});
if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',()=>paginate());
addEventListener('keydown',e=>{if(!ui.classList.contains('on'))return;if(e.code==='PageDown'||e.code==='PageUp'){const el=ui.querySelector('.pg');if(el){e.preventDefault();pageBy(el.dataset.k,e.code==='PageDown'?1:-1)}}});

// ícones das abas e botões
const TI={
 home:'<path d="M8 30L32 10l24 20v24H40V40H24v14H8z"/>',
 me:'<circle cx="32" cy="20" r="11"/><path d="M10 56c2-14 11-20 22-20s20 6 22 20z"/>',
 cal:'<path d="M8 14h48v42H8z" fill="none" stroke="currentColor" stroke-width="6"/><path d="M8 14h48v10H8zM18 6h6v12h-6zM40 6h6v12h-6z"/><path d="M16 32h8v7h-8zM28 32h8v7h-8zM40 32h8v7h-8zM16 44h8v7h-8zM28 44h8v7h-8z"/>',
 table:'<path d="M8 10h48v9H8zM8 24h48v9H8zM8 38h48v9H8zM8 52h30v6H8z"/>',
 rank:'<path d="M22 8h20v14c0 8-4 13-10 13S22 30 22 22z"/><path d="M22 12H12c0 7 4 11 10 11M42 12h10c0 7-4 11-10 11" fill="none" stroke="currentColor" stroke-width="4"/><path d="M28 35h8v9h-8zM20 44h24v8H20z"/>',
 squad:'<circle cx="22" cy="20" r="9"/><circle cx="44" cy="20" r="9"/><path d="M4 54c1-12 8-18 18-18s17 6 18 18zM30 40c3-3 8-4 14-4 10 0 17 6 18 18H40"/>',
 offers:'<path d="M6 14h52v36H6z" fill="none" stroke="currentColor" stroke-width="6"/><path d="M6 16l26 20 26-20" fill="none" stroke="currentColor" stroke-width="6"/>',
 hist:'<circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="6"/><path d="M29 18h6v15l10 7-3 5-13-9z"/>',
 opts:'<path d="M27 4h10l2 8 6 3 7-4 7 7-4 7 3 6 8 2v10l-8 2-3 6 4 7-7 7-7-4-6 3-2 8H27l-2-8-6-3-7 4-7-7 4-7-3-6-8-2V27l8-2 3-6-4-7 7-7 7 4 6-3z"/><circle cx="32" cy="32" r="9" fill="#0c1420"/>',
 tactic:'<path d="M6 8h52v48H6z" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="20" cy="22" r="5"/><circle cx="44" cy="22" r="5"/><circle cx="32" cy="42" r="5"/><path d="M22 26l8 12M42 26l-8 12" stroke="currentColor" stroke-width="3"/>',
 board:'<path d="M8 20h48v34H8z"/><path d="M24 20v-8h16v8" fill="none" stroke="currentColor" stroke-width="6"/>',
 play:'<path d="M18 10l36 22-36 22z"/>',
 sim:'<path d="M8 12l22 20L8 52zM32 12l22 20-22 20z"/>',
 flag:'<path d="M10 4h5v56h-5z"/><path d="M17 8c10-5 18 5 28 0s12-3 12-3v26s-6 4-12 3c-10-1-18-8-28-2z"/>',
 swap:'<path d="M8 20h36l-8-9 5-4 15 15-15 15-5-4 8-9H8zM56 44H20l8 9-5 4L8 42l15-15 5 4-8 9h36z"/>',
 cam:'<path d="M6 18h14l5-7h14l5 7h14v34H6z"/><circle cx="32" cy="34" r="11" fill="#0c1420"/><circle cx="32" cy="34" r="6"/>',
 pad:'<path d="M16 18h32c8 0 12 6 13 14l2 12c1 7-7 11-12 6l-6-6H19l-6 6c-5 5-13 1-12-6l2-12c1-8 5-14 13-14z"/><path d="M16 28v10M11 33h10" stroke="#0c1420" stroke-width="4" stroke-linecap="round"/><circle cx="44" cy="29" r="3" fill="#0c1420"/><circle cx="50" cy="36" r="3" fill="#0c1420"/>',
 sound:'<path d="M6 24h12l16-13v42L18 40H6z"/><path d="M42 22q6 10 0 20M49 15q12 17 0 34" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',
 globe:'<circle cx="32" cy="32" r="24" fill="none" stroke="currentColor" stroke-width="5"/><path d="M8 32h48M32 8q-14 24 0 48M32 8q14 24 0 48" fill="none" stroke="currentColor" stroke-width="4"/>',
 grid:'<path d="M8 8h14v14H8zM25 8h14v14H25zM42 8h14v14H42zM8 25h14v14H8zM25 25h14v14H25zM42 25h14v14H42zM8 42h14v14H8zM25 42h14v14H25zM42 42h14v14H42z"/>'};
function ico(k,cls=''){return`<svg class="ico ${cls}" viewBox="0 0 64 64" aria-hidden="true" fill="currentColor">${TI[k]||''}</svg>`}
