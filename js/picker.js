// SoccerGame — escolher time: logo grande da liga (setas ou deslize para os lados), depois a lista de times rolando para baixo
const PK_ORDER=['pl','ll','de','it','l1','nl','ot','sel'];
function pkGroup(i){return TEAMS[i].g||'sel'}
function pkInfo(k){if(k==='sel')return{n:t('nations'),logo:'wc26'};if(k==='ot')return{n:GROUPS.ot.n==='Outros'?t('others'):GROUPS.ot.n,logo:'ucl-white'};return LEAGUES[k]}
openPicker=function(o){PICK={...o,step:'lg'};const gs=pkGroups();PICK.gk=o.sel!=null&&gs.includes(pkGroup(o.sel))?pkGroup(o.sel):gs[0];pickerScreen()};
function pkGroups(){const s=new Set(PICK.list.map(pkGroup));return PK_ORDER.filter(k=>s.has(k))}
pickerScreen=function(){const o=PICK,gs=pkGroups(),k=o.gk,I=pkInfo(k),ids=o.list.filter(i=>pkGroup(i)===k);
 if(o.step==='lg'){const dots=gs.map(x=>`<i class="${x===k?'on':''}"></i>`).join('');
  scr(layout({title:o.title,back:'pickBack',body:`<div class="lgcar" id="lgcar"><button class="lgar" data-act="pkLg" data-v="-1" aria-label="‹">‹</button>
   <button class="lgbig" data-act="pkOpen"><img src="logos/${I.logo}.png" alt=""><b>${esc(I.n)}</b><small>${t('nTeams',ids.length)}</small></button>
   <button class="lgar" data-act="pkLg" data-v="1" aria-label="›">›</button></div><div class="lgdots">${dots}</div>`,foot:btn(t('seeTeams'),'pkOpen',{cls:'p big',chev:true,af:true})}),{cls:'sub'});
  const el=$('lgcar');let x0=null;el.addEventListener('pointerdown',e=>{x0=e.clientX});el.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>45){pkMove(dx<0?1:-1);e.stopPropagation()}});return}
 const rows=ids.slice().sort((a,b)=>(TEAMS[b].r||0)-(TEAMS[a].r||0)).map(i=>`<button class="pkr ${i===o.sel?'sel':''}" data-act="pickSet" data-v="${i}" ${i===o.dis?'disabled':''}>${chip(TEAMS[i])}<b>${tn(i)}</b><span class="stars">${stars(TEAMS[i].r)}</span><em>${TEAMS[i].r}</em></button>`).join('');
 scr(layout({title:o.title,back:'pkLgBack',body:pnl(null,`<div class="pkh"><img src="logos/${I.logo}.png" alt=""><b>${esc(I.n)}</b></div><div class="pklist">${rows}</div>`,{cls:'fill'})}),{cls:'sub'});
 const s=document.querySelector('.pklist .sel');if(s)s.scrollIntoView({block:'center'})};
function pkMove(d){const gs=pkGroups(),i=gs.indexOf(PICK.gk);PICK.gk=gs[(i+d+gs.length)%gs.length];pickerScreen();const b=document.querySelector('.lgbig');if(b){b.classList.add(d>0?'inR':'inL')}}
ACT.pkLg=v=>pkMove(+v);
ACT.pkOpen=()=>{PICK.step='teams';pickerScreen()};
ACT.pkLgBack=()=>{PICK.step='lg';pickerScreen()};
// carreira de jogador: o clube inicial também usa o seletor
{const _pcs=pcClubScreen;pcClubScreen=function(){_pcs();const left=document.querySelector('#ui .stage .pnl');if(!left)return;const T=TEAMS[PCF.club];
 left.innerHTML=`<div class="pkcur"><span class="ph0">${t('startClub')}</span><button class="lgbig sm" data-act="pcClubPick">${chip(T)}<b>${tn(PCF.club)}</b><small>${esc(pkInfo(pkGroup(PCF.club)).n)}</small></button>${btn(t('chooseTeam'),'pcClubPick',{cls:'p',chev:true})}</div>`}}
ACT.pcClubPick=()=>openPicker({title:t('pickClub'),list:CLUBS.concat(OT),sel:PCF.club,dis:-1,back:pcClubScreen,cb:i=>{PCF.club=i;PCF.lg=lgOf(i);pcClubScreen()}});
[['nTeams','{0} times','{0} teams','{0} equipos','{0} équipes','{0} squadre','{0} Teams'],['seeTeams','Ver os times','See the teams','Ver equipos','Voir les équipes','Vedi le squadre','Teams ansehen'],
 ['nations','Seleções','National teams','Selecciones','Sélections','Nazionali','Nationalteams'],['others','Outros','Others','Otros','Autres','Altri','Andere'],['startClub','Clube inicial','Starting club','Club inicial','Club de départ','Club iniziale','Startverein']].forEach(a=>K(...a));
// amistoso/liga/champions: seu time pode vir de qualquer liga do modo; o adversário segue a liga escolhida
{const _op=openPicker;openPicker=function(o){_op(o);if(pkGroups().length===1){PICK.step='teams';PICK.single=true;pickerScreen()}}}
ACT.pkLgBack=()=>{if(PICK.single){ACT.pickBack();return}PICK.step='lg';pickerScreen()};
ACT.tpick=()=>{const gs=[...document.querySelectorAll('[data-act="grp"]')].map(b=>b.dataset.v),g0=SU.g,list=[];
 if(gs.length){for(const g of gs){SU.g=g;for(const i of grp())if(!list.includes(i))list.push(i)}SU.g=g0}else list.push(...grp());
 openPicker({title:t('yourTeam'),list,sel:SU.team,dis:-1,back:setup,cb:i=>{if(gs.length){const g=gs.find(g=>{SU.g=g;return grp().includes(i)});SU.g=g||g0}SU.team=i;ensure();setup()}})};
