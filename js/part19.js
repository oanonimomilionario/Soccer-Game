/* ================= PARTE 19: escolher time por país → divisão → clube, com o botão "Voltar" grande no canto esquerdo ================= */
if(!FLAGS.nl)FLAGS.nl='<svg viewBox="0 0 60 42"><rect width="60" height="14" fill="#ae1c28"/><rect y="14" width="60" height="14" fill="#fff"/><rect y="28" width="60" height="14" fill="#21468b"/></svg>';
// país: bandeira, cores da faixa do cartão e as ligas na ordem 1ª, 2ª divisão
const PK_CTY=[{k:'eng',f:'en',c:['#ce1124','#ffffff','#ce1124'],lgs:['pl','ch']},{k:'esp',f:'es',c:['#aa151b','#f1bf00','#aa151b'],lgs:['ll','ll2']},
 {k:'ger',f:'de',c:['#111111','#dd0000','#ffce00'],lgs:['de','de2']},{k:'ita',f:'it',c:['#009246','#ffffff','#ce2b37'],lgs:['it','it2']},
 {k:'fra',f:'fr',c:['#0055a4','#ffffff','#ef4135'],lgs:['l1','l2']},{k:'ned',f:'nl',c:['#ae1c28','#ffffff','#21468b'],lgs:['nl','nl2']},
 {k:'sel',f:null,c:['#0f9a5a','#e3b23c','#0b3b2a'],lgs:['sel']},{k:'ot',f:null,c:['#2457e6','#7fd3ff','#0b1f4d'],lgs:['ot']}];
function pkCtys(){const gs=pkGroups();return PK_CTY.map(c=>({...c,lgs:c.lgs.filter(k=>gs.includes(k))})).filter(c=>c.lgs.length)}
function pkCtyOf(gk){const c=PK_CTY.find(x=>x.lgs.includes(gk));return c?pkCtys().find(x=>x.k===c.k)||null:null}
function pkIds(gk){return PICK.list.filter(i=>pkGroup(i)===gk)}
function pkInt(ids){if(!PICK._pc||PCF.mode==='edit'||typeof clubWants!=='function')return'';const n=ids.filter(clubWants).length;return`<span class="nintc ${n?'':'zero'}">${t('interestLg',n)}</span>`}
function pkLogo(k){const I=pkInfo(k);return I&&I.logo?`<img src="logos/${I.logo}.png" alt="">`:''}
function pkFlag(c){return c.f&&FLAGS[c.f]?`<span class="pcfl">${FLAGS[c.f]}</span>`:`<span class="pcfl pclg">${pkLogo(c.lgs[0])}</span>`}
function pkSteps(n,cty){const st=[t('pkStepCty'),t('pkStepDiv'),t('pkStepClub')];if(cty)st[0]=cty;
 return`<div class="pkstep">${st.map((s,i)=>`${i?`<span class="pkln ${i<=n?'on':''}"></span>`:''}<span class="pkdot ${i<n?'ok':i===n?'on':''}">${i<n?'✓':i+1}</span><span class="pkst ${i===n?'on':''}">${esc(s)}</span>`).join('')}</div>`}
// botão voltar grande: seta + "Voltar"
function pkBigBack(){const b=document.querySelector('#ui .bar .back');if(b&&!b.classList.contains('bk2')){b.classList.add('bk2');b.innerHTML=`<span class="bkar">‹</span><span class="bktx">${t('back')}</span>`}}
function pkCtyScreen(){const o=PICK,cs=pkCtys(),cur=pkCtyOf(o.gk);
 const cards=cs.map(c=>{const ids=c.lgs.flatMap(pkIds),one=c.lgs.length===1&&(c.k==='sel'||c.k==='ot');
  const sub=one?'':c.lgs.map(k=>esc(pkInfo(k).n)).join(' · ');
  return`<button class="pcc ${cur&&cur.k===c.k?'cur':''} ${one?'one':''}" data-act="pkCty" data-v="${c.k}" style="--f1:${c.c[0]};--f2:${c.c[1]};--f3:${c.c[2]}">
   <span class="pcst"></span><span class="pctop">${pkFlag(c)}<span class="pctx"><b>${t('cty_'+c.k)}</b>${sub?`<small>${sub}</small>`:''}<em>${t('nTeams',ids.length)}${pkInt(ids)}</em></span></span>
   <span class="pcbot"><span class="pclgs">${one?'':c.lgs.map(k=>`<span>${pkLogo(k)}</span>`).join('')}</span><span class="pcgo">›</span></span></button>`}).join('');
 scr(layout({title:o.title,back:'pickBack',body:`${pkSteps(0)}<div class="pccg n${cs.length}">${cards}</div>`}),{cls:'sub pkx2'});
 // na criação de jogador o filtro de interesse entra logo depois de abrir: redesenha uma vez para mostrar a contagem
 if(!o._pc&&!o._ctyWait){o._ctyWait=1;setTimeout(()=>{if(PICK===o&&o._pc&&o.step==='cty')pickerScreen()},0)}}
function pkDivScreen(){const o=PICK,c=pkCtys().find(x=>x.k===o.cty)||pkCtyOf(o.gk);if(!c){o.step='cty';return pkCtyScreen()}
 const cards=c.lgs.map((k,i)=>{const I=pkInfo(k),ids=pkIds(k);
  return`<button class="pdv ${o.gk===k?'cur':''} d${i+1}" data-act="pkDiv" data-v="${k}"><span class="pdvn">${t(i?'div2':'div1')}</span><span class="pdlg">${pkLogo(k)}</span>
   <b>${esc(I.n)}</b><small>${t('nTeams',ids.length)}${pkInt(ids)}</small><span class="pdgo">${t('seeTeams')} ›</span></button>`}).join('');
 scr(layout({title:`${c.f&&FLAGS[c.f]?`<span class="pkhf">${FLAGS[c.f]}</span>`:''}${t('cty_'+c.k)}`,back:'pkCtyBack',body:`${pkSteps(1,t('cty_'+c.k))}<div class="pdvg">${cards}</div>`}),{cls:'sub pkx2'})}
// a tela de liga (carrossel antigo) vira país → divisão; com um país só, pula direto para a divisão
{const _ps=pickerScreen;pickerScreen=function(...a){const o=PICK;if(!o)return;
 if(o.step==='lg')o.step=o.single?'teams':'cty';
 if(o.step==='cty'){const cs=pkCtys();if(cs.length===1){o.cty=cs[0].k;o.oneCty=true;if(cs[0].lgs.length>1)o.step='div';else{o.gk=cs[0].lgs[0];o.step='teams';o.single=true}}}
 if(o.step==='cty'){pkCtyScreen();pkBigBack();return}
 if(o.step==='div'){pkDivScreen();pkBigBack();return}
 const r=_ps(...a);try{pkBigBack();const c=pkCtyOf(o.gk),h=document.querySelector('#ui .pkh');
  if(h&&c&&!h.querySelector('.pkcty')){if(c.f&&FLAGS[c.f])h.insertAdjacentHTML('afterbegin',`<span class="pkcty">${FLAGS[c.f]}</span>`);
}
  const st=document.querySelector('#ui .scr .stage');if(st&&!o.single&&!st.querySelector('.pkstep'))st.insertAdjacentHTML('afterbegin',pkSteps(2,c?t('cty_'+c.k):null));
  if(st)ui.classList.add('pkx3')}catch(e){console.error(e)}return r}}
ACT.pkCty=v=>{const o=PICK;if(!o)return;const c=pkCtys().find(x=>x.k===v);if(!c)return;o.cty=v;o.cur=null;
 if(c.lgs.length===1&&(c.k==='sel'||c.k==='ot')){o.gk=c.lgs[0];o.step='teams'}else{if(!c.lgs.includes(o.gk))o.gk=c.lgs[0];o.step='div'}pickerScreen()};
ACT.pkDiv=v=>{const o=PICK;if(!o)return;o.gk=v;o.cur=null;o.step='teams';pickerScreen()};
ACT.pkCtyBack=()=>{const o=PICK;if(!o)return;if(o.oneCty){ACT.pickBack();return}o.step='cty';pickerScreen()};
// voltar da lista de clubes: para a divisão (ou para o país, se ele só tem uma liga)
ACT.pkLgBack=()=>{const o=PICK;if(!o)return;if(o.single){ACT.pickBack();return}const c=pkCtyOf(o.gk);o.cty=c&&c.k;o.step=c&&(c.lgs.length>1||(c.k!=='sel'&&c.k!=='ot'))?'div':'cty';pickerScreen()};

[['cty_eng','Inglaterra','England','Inglaterra','Angleterre','Inghilterra','England'],['cty_esp','Espanha','Spain','España','Espagne','Spagna','Spanien'],
 ['cty_ger','Alemanha','Germany','Alemania','Allemagne','Germania','Deutschland'],['cty_ita','Itália','Italy','Italia','Italie','Italia','Italien'],
 ['cty_fra','França','France','Francia','France','Francia','Frankreich'],['cty_ned','Holanda','Netherlands','Países Bajos','Pays-Bas','Paesi Bassi','Niederlande'],
 ['cty_sel','Seleções','National teams','Selecciones','Sélections','Nazionali','Nationalteams'],['cty_ot','Outros','Others','Otros','Autres','Altri','Andere'],
 ['div1','1ª divisão','1st division','1ª división','1re division','1ª divisione','1. Liga'],['div2','2ª divisão','2nd division','2ª división','2e division','2ª divisione','2. Liga'],
 ['pkStepCty','País','Country','País','Pays','Paese','Land'],['pkStepDiv','Divisão','Division','División','Division','Divisione','Liga'],['pkStepClub','Clube','Club','Club','Club','Club','Verein']].forEach(a=>K(...a));
