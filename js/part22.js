/* ================= PARTE 22: listas com rolagem no lugar das páginas =================
   Listas de jogadores, rankings e tabelas rolam para cima e para baixo; grades de times deslizam para os lados.
   A posição da rolagem fica guardada enquanto você continua na mesma tela. */
function pgCenter(box,el,horiz){try{const b=box.getBoundingClientRect(),r=el.getBoundingClientRect();
 if(horiz)box.scrollLeft+=(r.left-b.left)-(b.width-r.width)/2;else box.scrollTop+=(r.top-b.top)-(b.height-r.height)/2}catch(e){}}
paginate=function(){if(!ui.classList.contains('on'))return;
 ui.querySelectorAll('.pg').forEach(el=>{const k=el.dataset.k||'pg',box=el.querySelector('.pgb')||el,items=[...box.querySelectorAll(':scope>.pi')];
  ui.querySelectorAll(`.pgc[data-k="${k}"]`).forEach(c=>c.style.display='none');
  items.forEach(i=>{i.hidden=false});if(!items.length)return;
  const tiles=box.classList.contains('cgrid')||!items[0].classList.contains('lr');el.classList.toggle('sx',tiles);el.classList.toggle('sy',!tiles);
  if(tiles){box.style.removeProperty('--sxr');const cs=getComputedStyle(box),gap=parseFloat(cs.rowGap)||0,H=box.clientHeight,ih=items[0].offsetHeight||1;
   box.style.setProperty('--sxr',Math.max(1,Math.floor((H+gap+.5)/(ih+gap))))}
  const pos=PGS[k+'@'];if(pos!=null){if(tiles)box.scrollLeft=pos;else box.scrollTop=pos}
  else if(!['cmr','rk','rkw','wqt'].includes(k)){const me=box.querySelector(':scope>.pi.me,:scope>.pi.sel,:scope>.pi.cur');if(me)pgCenter(box,me,tiles)}
  if(!box._sl){box._sl=1;box.addEventListener('scroll',()=>{PGS[k+'@']=tiles?box.scrollLeft:box.scrollTop;box.classList.toggle('scd',(tiles?box.scrollLeft:box.scrollTop)>4)},{passive:true})}
  // dica visual de que há mais para rolar
  const more=tiles?box.scrollWidth>box.clientWidth+4:box.scrollHeight>box.clientHeight+4;el.classList.toggle('more',more)})};
// páginas antigas (setas) viram rolagem de uma "tela"
pageBy=function(k,d){const el=ui.querySelector(`.pg[data-k="${k}"]`);if(!el)return;const box=el.querySelector('.pgb')||el;
 if(el.classList.contains('sx'))box.scrollBy({left:d*box.clientWidth*.9,behavior:'smooth'});else box.scrollBy({top:d*box.clientHeight*.9,behavior:'smooth'})};
// tabela da competição: centraliza o seu clube
cmpJumpMe=function(k){const pg=ui.querySelector(`.pg[data-k="${k}"]`);if(!pg||PGS[k+'@']!=null)return;const box=pg.querySelector('.pgb'),me=box&&box.querySelector(':scope>.pi.me');if(me)pgCenter(box,me,false)};
// trocar de competição/aba zera a rolagem guardada da lista
{const _o=cmpOpen;cmpOpen=function(...a){for(const k of['cmt','cmr','cl'])delete PGS[k+'@'];return _o(...a)}}
{const _k=ACT.cmpRkK;ACT.cmpRkK=v=>{delete PGS['cmr@'];return _k(v)}}
{const _h=ACT.hrk;if(_h)ACT.hrk=v=>{for(const k of['rk','rkw'])delete PGS[k+'@'];return _h(v)}}
{const _c=ACT.clTab;if(_c)ACT.clTab=v=>{delete PGS['cl@'];return _c(v)}}
{const _l=ACT.hlg;if(_l)ACT.hlg=v=>{for(const k of['tbl','rk'])delete PGS[k+'@'];return _l(v)}}
// a lista também se ajusta quando a tela muda de tamanho
addEventListener('resize',()=>{try{paginate()}catch(e){}});
// liga, copa e UEFA agora vivem dentro de "Competições": não aparecem soltas na central
{const _hg=hubGroups;hubGroups=function(k){const out=_hg(k);if(k==='ucl'||k==='wc')return out;for(const g of out)g.tabs=g.tabs.filter(x=>!CMP_REDIR.includes(x));return out.filter(g=>g.tabs.length)}}
