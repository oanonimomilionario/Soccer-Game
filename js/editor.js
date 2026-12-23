/* ================= EDITOR DE JOGO: times, logos, cores, jogadores, números, transferências e jogadores novos =================
   A edição fica salva no aparelho e vale para tudo que for criado depois (carreiras, amistosos, modos).
   Cada carreira guarda uma cópia da edição com que foi criada (w.ed), então continua igual mesmo se a edição for apagada. */
K('edT','Editor','Editor','Editor','Éditeur','Editor','Editor');K('edSub','Times, logos, jogadores e transferências','Teams, crests, players and transfers','Equipos, escudos, jugadores y fichajes','Équipes, logos, joueurs et transferts','Squadre, loghi, giocatori e trasferimenti','Teams, Logos, Spieler und Transfers');
K('edTitle','Editor de jogo','Game editor','Editor del juego','Éditeur de jeu','Editor di gioco','Spiel-Editor');
K('edInfo','O que você muda aqui vale para as carreiras e partidas criadas a partir de agora. Carreiras já criadas continuam com os dados com que foram criadas.','Changes apply to careers and matches you create from now on. Existing careers keep the data they were created with.','Los cambios valen para lo que crees a partir de ahora. Las carreras ya creadas conservan sus datos.','Les changements valent pour ce que vous créez désormais. Les carrières existantes gardent leurs données.','Le modifiche valgono per ciò che crei da ora. Le carriere esistenti mantengono i loro dati.','Änderungen gelten für alles, was du ab jetzt erstellst. Bestehende Karrieren behalten ihre Daten.');
K('edCount','{0} times · {1} logos · {2} jogadores · {3} transferências · {4} criados','{0} teams · {1} crests · {2} players · {3} transfers · {4} created','{0} equipos · {1} escudos · {2} jugadores · {3} fichajes · {4} creados','{0} équipes · {1} logos · {2} joueurs · {3} transferts · {4} créés','{0} squadre · {1} loghi · {2} giocatori · {3} trasferimenti · {4} creati','{0} Teams · {1} Logos · {2} Spieler · {3} Transfers · {4} erstellt');
K('edNone','Nenhuma edição ainda: escolha uma liga e um time.','No edits yet: pick a league and a team.','Sin cambios todavía: elige liga y equipo.','Aucune modification : choisissez une ligue et une équipe.','Nessuna modifica: scegli lega e squadra.','Noch keine Änderungen: Liga und Team wählen.');
K('edDel','Apagar edição','Delete edits','Borrar edición','Supprimer les modifications','Elimina modifiche','Änderungen löschen');
K('edDelQ','Apagar toda a edição e voltar tudo ao original? As carreiras criadas com ela continuam funcionando.','Delete all edits and restore the original data? Careers created with them keep working.','¿Borrar todo y volver al original? Las carreras creadas con la edición siguen funcionando.','Tout supprimer et revenir à l’original ? Les carrières créées avec continuent de fonctionner.','Eliminare tutto e tornare all’originale? Le carriere create restano valide.','Alles löschen und Original wiederherstellen? Damit erstellte Karrieren funktionieren weiter.');
K('edDone','Edição apagada: tudo voltou ao original','Edits deleted: everything is back to the original','Edición borrada: todo volvió al original','Modifications supprimées','Modifiche eliminate','Änderungen gelöscht');
K('edTeamName','Nome do time','Team name','Nombre del equipo','Nom de l’équipe','Nome della squadra','Teamname');K('edHome','Uniforme 1','Home kit','Local','Domicile','Casa','Heim');K('edAway','Uniforme 2','Away kit','Visitante','Extérieur','Trasferta','Auswärts');
K('edLogo','Trocar logo','Change crest','Cambiar escudo','Changer le logo','Cambia logo','Logo ändern');K('edLogoRm','Logo original','Original crest','Escudo original','Logo d’origine','Logo originale','Original-Logo');
K('edReset','Restaurar time','Restore team','Restaurar equipo','Restaurer l’équipe','Ripristina squadra','Team zurücksetzen');K('edSquad','Elenco · toque no número para trocar','Squad · tap a number to change it','Plantilla · toca el número para cambiarlo','Effectif · touchez le numéro pour le changer','Rosa · tocca il numero per cambiarlo','Kader · Nummer antippen zum Ändern');
K('edNew','Criar jogador','Create player','Crear jugador','Créer un joueur','Crea giocatore','Spieler erstellen');K('edMove','Transferir','Transfer','Transferir','Transférer','Trasferisci','Transfer');K('edEdit','Editar','Edit','Editar','Modifier','Modifica','Bearbeiten');
K('edMoveT','Transferir {0} para…','Transfer {0} to…','Transferir a {0} a…','Transférer {0} vers…','Trasferisci {0} a…','{0} wechseln zu…');K('edMoved','{0} agora joga no {1}','{0} now plays for {1}','{0} ahora juega en {1}','{0} joue maintenant à {1}','{0} ora gioca nel {1}','{0} spielt jetzt bei {1}');
K('edPName','Nome','Name','Nombre','Nom','Nome','Name');K('edPos','Posição','Position','Posición','Poste','Ruolo','Position');K('edNum','Número','Number','Número','Numéro','Numero','Nummer');
K('edOvr','Overall','Overall','Media','Note','Overall','Gesamt');K('edAge','Idade','Age','Edad','Âge','Età','Alter');K('edNat','Nacionalidade','Nationality','Nacionalidad','Nationalité','Nazionalità','Nationalität');
K('edSave','Salvar','Save','Guardar','Enregistrer','Salva','Speichern');K('edOrig','Voltar ao original','Restore original','Volver al original','Revenir à l’original','Ripristina','Original');K('edRmP','Apagar jogador','Delete player','Borrar jugador','Supprimer le joueur','Elimina giocatore','Spieler löschen');
K('edSaved','Salvo','Saved','Guardado','Enregistré','Salvato','Gespeichert');K('edNewP','Novo jogador','New player','Nuevo jugador','Nouveau joueur','Nuovo giocatore','Neuer Spieler');K('edCreated','criado','created','creado','créé','creato','erstellt');
K('edEdited','editado','edited','editado','modifié','modificato','geändert');K('edNoNat','Sem seleção definida','Not set','Sin definir','Non défini','Non impostata','Nicht gesetzt');
K('edBig','Logo muito grande ou inválido','Crest too large or invalid','Escudo inválido','Logo invalide','Logo non valido','Ungültiges Logo');

TI.plus=TI.plus||'<path d="M28 10h8v18h18v8H36v18h-8V36H10v-8h18z"/>';TI.cam=TI.cam||'<path d="M22 14l4-6h12l4 6h10a4 4 0 014 4v28a4 4 0 01-4 4H12a4 4 0 01-4-4V18a4 4 0 014-4zm10 8a10 10 0 100 20 10 10 0 000-20z"/>';TI.x=TI.x||'<path d="M16 12l16 16 16-16 4 4-16 16 16 16-4 4-16-16-16 16-4-4 16-16-16-16z"/>';
const ED_KEY='soccergame.edit1',ED_POS=['GK','CB','LB','RB','DM','CM','AM','LW','RW','ST'];
const edEmpty=()=>({teams:{},logos:{},players:{},moves:{},added:[],seq:0});
function edLoad(){try{const o=JSON.parse(localStorage.getItem(ED_KEY)||'null');return o&&o.teams?Object.assign(edEmpty(),o):null}catch(e){return null}}
function edCount(E){if(!E)return 0;return Object.keys(E.teams||{}).length+Object.keys(E.logos||{}).length+Object.keys(E.players||{}).length+Object.keys(E.moves||{}).length+(E.added||[]).length}
let ED=edLoad(),ED_ON=null;
function edSave(){try{if(ED&&edCount(ED))localStorage.setItem(ED_KEY,JSON.stringify(ED));else{localStorage.removeItem(ED_KEY)}}catch(e){toast(t('edBig'))}}
const ED_BK=new Map(),ED_SQ={},LOGO_MAP={},CREST_CX={};
function edPut(ty,i,f,v){const o=ty==='T'?TEAMS[i]:PDB[i];if(!o)return;const k=ty+'|'+i+'|'+f;if(!ED_BK.has(k))ED_BK.set(k,o[f]);o[f]=v}
function edOrig(ty,i,f){const k=ty+'|'+i+'|'+f;const o=ty==='T'?TEAMS[i]:PDB[i];return ED_BK.has(k)?ED_BK.get(k):o&&o[f]}
function edRestore(){for(const[k,v]of ED_BK){const[ty,i,f]=k.split('|'),o=ty==='T'?TEAMS[+i]:PDB[+i];if(!o)continue;if(v===undefined)delete o[f];else o[f]=v}ED_BK.clear();
 for(const c in ED_SQ){SQUADS[c]=ED_SQ[c];delete ED_SQ[c]}for(const k in LOGO_MAP)delete LOGO_MAP[k]}
// aplica uma edição sobre os dados originais (ou volta ao original com null)
function edApply(E){if(ED_ON===E&&E!==ED)return;edRestore();ED_ON=E||null;
 if(E){for(const s in E.teams){const i=CODE2T[s];if(i==null)continue;for(const f of['n','c1','c2','a1','a2'])if(E.teams[s][f]!=null)edPut('T',i,f,E.teams[s][f])}
  for(const s in E.logos){const i=CODE2T[s];if(i==null)continue;LOGO_MAP['cx_'+s]=E.logos[s];edPut('T',i,'logo','cx_'+s)}
  for(const id in E.players){if(!PDB[+id])continue;for(const f in E.players[id])edPut('P',+id,f,E.players[id][f])}
  for(const id in E.moves){const p=PDB[+id];if(!p)continue;const old=p.code,nw=E.moves[id];if(old===nw)continue;
   for(const c of[old,nw])if(SQUADS[c]&&!ED_SQ[c])ED_SQ[c]=SQUADS[c].slice();if(SQUADS[old])SQUADS[old]=SQUADS[old].filter(x=>x!==+id);if(SQUADS[nw])SQUADS[nw].push(+id);edPut('P',+id,'code',nw)}}
 try{if(typeof mcNew!=='undefined')mcNew.w=null;if(typeof RP!=='undefined'&&RP)RP.w=null}catch(e){}}
// cópia da edição guardada dentro de cada mundo novo (carreiras e partidas) + jogadores criados entram no elenco
const edSnap=E=>JSON.parse(JSON.stringify({teams:E.teams,logos:E.logos,players:E.players,moves:E.moves}));
{const _nw=newWorld;newWorld=function(){const w=_nw();try{const E=ED_ON;if(E&&edCount(E)){w.ed=edSnap(E);
  for(const a of E.added||[]){const c=CODE2T[a.code];if(c==null)continue;const id=1e5+(w.gn=(w.gn||0)+1);
   w.gx[id]={n:a.n,pos:a.pos,num:a.num,sk:a.sk|0,hc:a.hc|0,hs:a.hs|0,bd:a.bd|0,ey:a.ey|0,code:a.code,nat:a.nat||null,ed:1};
   w.pl[id]={c,o:a.ovr,a:a.age,n:a.num,f:6.6,s:[0,0,0,0,0,0],l:[],pt:potOf(id,a.ovr,a.age),o0:a.ovr}}}}catch(e){console.error(e)}return w}}
// cada carreira usa a edição com que foi criada; o menu usa a edição atual
function edFor(k){try{const L=k==='pc'?pc&&pc.lg:k==='mc'?mc&&mc.lg:camp;const w=L&&(L.w||null);return w?(w.ed||null):ED}catch(e){return ED}}
{const _oh=openHub;openHub=function(k,...a){try{edApply(edFor(k||HB.k))}catch(e){}return _oh(k,...a)}}
if(typeof uclHub==='function'){const _u=uclHub;uclHub=function(...a){try{edApply(camp&&camp.w?camp.w.ed||null:ED)}catch(e){}return _u(...a)}}
{const _m=menu;menu=function(...a){try{edApply(ED)}catch(e){}return _m(...a)}}
// logos enviados: troca o caminho das imagens pelo arquivo guardado
function cxSrc(v){const m=/logos\/(cx_[A-Za-z0-9_]+)\.png/.exec(v||'');return m&&LOGO_MAP[m[1]]}
function edFix(el){try{if(el.tagName==='IMG'){const d=cxSrc(el.getAttribute('src'));if(d)el.setAttribute('src',d)}else if(el.tagName==='image'){const d=cxSrc(el.getAttribute('href'));if(d)el.setAttribute('href',d)}}catch(e){}}
new MutationObserver(ms=>{if(!Object.keys(LOGO_MAP).length)return;for(const m of ms){if(m.type==='attributes')edFix(m.target);else for(const n of m.addedNodes)if(n.nodeType===1){edFix(n);if(n.querySelectorAll)n.querySelectorAll('img,image').forEach(edFix)}}})
 .observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src','href']});
{const _ci=crestImg;crestImg=function(logo){const d=logo&&LOGO_MAP[logo];if(!d)return _ci(logo);let im=CREST_CX[logo];if(!im||im._d!==d){im=new Image();im.src=d;im._d=d;CREST_CX[logo]=im}return im.complete&&im.naturalWidth?im:null}}
// cor dos pelos do rosto também para jogadores da base
{const _pl=plook;plook=function(w,id){const r=_pl(w,id);try{const b=pbase(w,id);if(b&&b.fc!=null&&r.fc==null)return{...r,fc:b.fc}}catch(e){}return r}}
edApply(ED);

/* ---------- telas ---------- */
const EDV={lg:'pl',team:null,pid:null,f:null};
function edLeagues(){const ks=(typeof PK_ORDER!=='undefined'?PK_ORDER:Object.keys(LEAGUES)).filter(k=>LEAGUES[k]&&k!=='sel');for(const k of(typeof L2_KEYS!=='undefined'?L2_KEYS:[]))if(LEAGUES[k]&&!ks.includes(k))ks.push(k);return ks}
function edEnsure(){if(!ED)ED=edEmpty();edApply(ED)}
function edSquad(i){const s=TEAMS[i].s,ids=(SQUADS[s]||[]).slice(),out=ids.map(id=>({k:'p',id,p:PDB[id]}));for(const a of ED.added)if(a.code===s)out.push({k:'a',id:'a'+a.k,p:a});
 const ord={GK:0,CB:1,LB:2,RB:3,DM:4,CM:5,AM:6,LW:7,RW:8,ST:9};return out.sort((x,y)=>(ord[x.p.pos]-ord[y.p.pos])||(y.p.ovr-x.p.ovr))}
function edPAdded(v){return typeof v==='string'&&v[0]==='a'?ED.added.find(a=>'a'+a.k===v):null}
function edMark(i){const s=TEAMS[i].s;return!!(ED&&(ED.teams[s]||ED.logos[s]||ED.added.some(a=>a.code===s)||(SQUADS[s]||[]).some(id=>ED.players[id]||ED.moves[id])))}
ACT.editor=()=>{edEnsure();RER=ACT.editor;const lgs=edLeagues();if(!lgs.includes(EDV.lg))EDV.lg=lgs[0];const L=LEAGUES[EDV.lg],n=edCount(ED);
 const tabs=`<div class="edlgs">${lgs.map(k=>`<button class="${k===EDV.lg?'sel':''}" data-act="edLg" data-v="${k}">${LEAGUES[k].logo?`<img src="logos/${LEAGUES[k].logo}.png" alt="">`:''}<span>${esc(LEAGUES[k].n)}</span></button>`).join('')}</div>`;
 const teams=`<div class="edtg">${L.ids.map(i=>`<button class="edtm ${edMark(i)?'mk':''}" data-act="edTeam" data-v="${i}">${chip(TEAMS[i])}<b>${esc(TEAMS[i].n)}</b></button>`).join('')}</div>`;
 const left=pnl(t('edTitle'),`<p class="note">${t('edInfo')}</p><div class="edcnt">${n?t('edCount',Object.keys(ED.teams).length,Object.keys(ED.logos).length,Object.keys(ED.players).length,Object.keys(ED.moves).length,ED.added.length):t('edNone')}</div><div class="col mt-auto">${btn(t('edDel'),'edDelAll',{cls:'danger',ico:'x',dis:!n})}</div>`,{cls:'grow'});
 const right=pnl(null,tabs+teams,{cls:'grow edright'});
 scr(layout({title:t('edTitle'),back:'menu',stage:'g12',body:left+right}),{cls:'sub'})};
ACT.edLg=v=>{EDV.lg=v;ACT.editor()};
ACT.edDelAll=()=>confirmBox(t('edDelQ'),()=>{ED=null;edSave();edApply(null);ED=edEmpty();toast(t('edDone'));ACT.editor()});
ACT.edTeam=v=>{EDV.team=+v;edTeamScr()};
function edTeamScr(){edEnsure();RER=edTeamScr;const i=EDV.team,T=TEAMS[i],s=T.s,E=ED.teams[s]||{},sq=edSquad(i);
 const col=(f)=>`<label class="edc"><input type="color" data-ed="tc" data-f="${f}" value="${(T[f]||'#888888').slice(0,7)}"><i style="background:${T[f]||'#888'}"></i></label>`;
 const left=pnl(null,`<div class="edcr">${chip(T)}<div class="col">${btn(t('edLogo'),'edLogo',{cls:'sm',ico:'cam'})}${ED.logos[s]?btn(t('edLogoRm'),'edLogoRm',{cls:'sm'}):''}</div></div>
  <label class="edl">${t('edTeamName')}<input class="edi" data-ed="tn" maxlength="28" value="${esc(T.n)}"></label>
  <div class="edkits"><div><small>${t('edHome')}</small>${col('c1')}${col('c2')}</div><div><small>${t('edAway')}</small>${col('a1')}${col('a2')}</div><div class="edkit">${bustSVG({sk:2,hc:0,hs:0,bd:0},{c1:T.c1,c2:T.c2,s:T.s,logo:T.logo,kit:T.kit},50,10)}</div></div>
  <div class="col mt-auto">${btn(t('edNew'),'edNewP',{cls:'p',ico:'plus'})}${E.n||E.c1||E.c2||E.a1||E.a2||ED.logos[s]?btn(t('edReset'),'edTeamRm',{cls:'sm'}):''}</div>`,{cls:'grow'});
 const rows=sq.map(r=>{const p=r.p,ed=r.k==='a'?'cr':ED.players[r.id]||ED.moves[r.id]?'ed':'';
  return`<div class="edrow ${ed}"><input class="ednum" type="number" min="1" max="99" data-ed="num" data-v="${r.id}" value="${p.num||''}"><span class="edps">${posS(p.pos)}</span><b>${esc(p.n)}</b>${ed?`<em>${t(ed==='cr'?'edCreated':'edEdited')}</em>`:''}<span class="edov">${p.ovr}</span>
   <button class="edb" data-act="edP" data-v="${r.id}" aria-label="${t('edEdit')}">✎</button><button class="edb" data-act="edMv" data-v="${r.id}" aria-label="${t('edMove')}">⇄</button></div>`}).join('');
 const right=pnl(t('edSquad'),`<div class="edsq">${rows}</div>`,{cls:'grow edright'});
 scr(layout({title:esc(T.n),back:'editor',stage:'g12',body:left+right}),{cls:'sub'})}
function edTeamSet(f,v){const s=TEAMS[EDV.team].s,base=edOrig('T',EDV.team,f);const E=ED.teams[s]||(ED.teams[s]={});if(v===base||v==='')delete E[f];else E[f]=v;if(!Object.keys(E).length)delete ED.teams[s];edSave();edApply(ED)}
ACT.edTeamRm=()=>{const s=TEAMS[EDV.team].s;delete ED.teams[s];delete ED.logos[s];edSave();edApply(ED);edTeamScr()};
ACT.edLogoRm=()=>{delete ED.logos[TEAMS[EDV.team].s];edSave();edApply(ED);edTeamScr()};
ACT.edLogo=()=>{const inp=document.createElement('input');inp.type='file';inp.accept='image/*';inp.style.display='none';document.body.appendChild(inp);
 inp.onchange=()=>{const f=inp.files&&inp.files[0];inp.remove();if(!f)return;const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{try{const S_=128,c=document.createElement('canvas');c.width=c.height=S_;const g=c.getContext('2d'),k=Math.min(S_/im.width,S_/im.height),w=im.width*k,h=im.height*k;
   g.drawImage(im,(S_-w)/2,(S_-h)/2,w,h);const d=c.toDataURL('image/png');if(d.length>180000){toast(t('edBig'));return}ED.logos[TEAMS[EDV.team].s]=d;edSave();edApply(ED);edTeamScr()}catch(e){toast(t('edBig'))}};im.onerror=()=>toast(t('edBig'));im.src=rd.result};rd.readAsDataURL(f)};
 inp.click()};
// número da camisa direto na lista
function edPSet(id,f,v){const a=edPAdded(id);if(a){a[f]=v;edSave();return}const base=edOrig('P',+id,f);const E=ED.players[id]||(ED.players[id]={});if(v===base)delete E[f];else E[f]=v;if(!Object.keys(E).length)delete ED.players[id];edSave();edApply(ED)}
ui.addEventListener('change',e=>{const el=e.target;if(!el.dataset||!el.dataset.ed)return;const k=el.dataset.ed;
 if(k==='tn'){edTeamSet('n',el.value.trim()||edOrig('T',EDV.team,'n'));toast(t('edSaved'))}
 else if(k==='tc'){edTeamSet(el.dataset.f,el.value);edTeamScr()}
 else if(k==='num'){const v=clamp(parseInt(el.value)||1,1,99);el.value=v;edPSet(el.dataset.v,'num',v);toast(t('edSaved'))}
 else if(k==='pf'){const f=el.dataset.f;let v=el.value;if(f==='ovr'||f==='age'||f==='num')v=+v;EDV.f[f]=v;if(f==='ovr'){const o=document.querySelector('#ui .edovv');if(o)o.textContent=v}edPPrev()}});
ui.addEventListener('input',e=>{const el=e.target;if(el.dataset&&el.dataset.ed==='pf'&&el.dataset.f==='ovr'){EDV.f.ovr=+el.value;const o=document.querySelector('#ui .edovv');if(o)o.textContent=el.value}});
// transferência
ACT.edMv=v=>{const a=edPAdded(v),p=a||PDB[+v];if(!p)return;const groups=edLeagues().map(k=>({h:LEAGUES[k].n,items:LEAGUES[k].ids.filter(i=>TEAMS[i].s!==p.code).map(i=>({v:i,html:`<span class="onl">${chip(TEAMS[i])}${esc(TEAMS[i].n)}</span>`}))}));
 optList({title:t('edMoveT',esc(p.n)),cls:'onat',sel:null,groups,cb:i=>{const code=TEAMS[+i].s;if(a){a.code=code}else{const base=edOrig('P',+v,'code');if(code===base)delete ED.moves[v];else ED.moves[v]=code}
  edSave();edApply(ED);toast(t('edMoved',p.n,TEAMS[+i].n));edTeamScr()}})};
// jogador: editar ou criar
ACT.edP=v=>{const a=edPAdded(v),p=a||PDB[+v];if(!p)return;EDV.pid=v;EDV.f={n:p.n,pos:p.pos,num:p.num,ovr:p.ovr,age:p.age,nat:p.nat||'',sk:p.sk|0,hc:p.hc|0,hs:p.hs|0,bd:p.bd|0,ey:p.ey|0};edPScr()};
ACT.edNewP=()=>{const T=TEAMS[EDV.team];EDV.pid='new';EDV.f={n:'',pos:'CM',num:edFreeNum(T.s),ovr:70,age:22,nat:'',sk:2,hc:0,hs:H3_0||0,bd:0,ey:0};edPScr()};
function edFreeNum(s){const used=new Set(edSquad(CODE2T[s]).map(r=>r.p.num));for(let n=2;n<99;n++)if(!used.has(n))return n;return 99}
function edPPrev(){const b=document.querySelector('#ui .edpv');if(!b)return;const T=TEAMS[EDV.team],F=EDV.f;b.innerHTML=figureSVG({sk:F.sk,hc:F.hc,hs:F.hs,bd:F.bd,ey:F.ey,sl:0,so:0,tu:0,bc:0},{c1:T.c1,c2:T.c2,s:T.s,logo:T.logo,kit:T.kit},{num:F.num,w:130})}
function edPScr(){RER=edPScr;const F=EDV.f,T=TEAMS[EDV.team],isNew=EDV.pid==='new',a=edPAdded(EDV.pid);
 const sel=(f,opts)=>`<select class="edi" data-ed="pf" data-f="${f}">${opts.map(([v,l])=>`<option value="${v}" ${String(F[f])===String(v)?'selected':''}>${l}</option>`).join('')}</select>`;
 const nats=[['',t('edNoNat')],...NAT_CODES.slice().sort((x,y)=>tn(natIdx(x)).localeCompare(tn(natIdx(y)))).map(c=>[c,tn(natIdx(c))])];
 const sp=(k,l,n,f)=>spin(l,f(F[k]),'edSp_'+k);
 const left=pnl(null,`<div class="edpv">${''}</div>`,{cls:'grow edpvp'});
 const form=`<div class="edform"><label class="edl w2">${t('edPName')}<input class="edi" data-ed="pf" data-f="n" maxlength="24" value="${esc(F.n)}"></label>
  <label class="edl">${t('edPos')}${sel('pos',ED_POS.map(p=>[p,t('pos_'+p)]))}</label><label class="edl">${t('edNum')}<input class="edi" type="number" min="1" max="99" data-ed="pf" data-f="num" value="${F.num}"></label>
  <label class="edl">${t('edOvr')} <b class="edovv">${F.ovr}</b><input type="range" min="40" max="99" data-ed="pf" data-f="ovr" value="${F.ovr}"></label><label class="edl">${t('edAge')}<input class="edi" type="number" min="15" max="45" data-ed="pf" data-f="age" value="${F.age}"></label>
  <label class="edl w2">${t('edNat')}${sel('nat',nats)}</label></div>
  <div class="edlook">${sp('sk',t('skin'),SKIN.length,i=>`<i style="background:${SKIN[i]}"></i>`)}${sp('hs',t('hairS'),N_HS,i=>t('hs'+i))}${sp('hc',t('hairC'),HAIR.length,i=>`<i style="background:${HAIR[i]}"></i>${t('hcol'+i)}`)}${sp('bd',t('beard'),N_BD,i=>t('bd'+i))}</div>
  <div class="row">${btn(t('edSave'),'edPSave',{cls:'p',chev:true})}${!isNew&&!a&&ED.players[EDV.pid]?btn(t('edOrig'),'edPOrig',{cls:'sm'}):''}${a?btn(t('edRmP'),'edPRm',{cls:'sm danger'}):''}</div>`;
 const right=pnl(isNew?t('edNewP'):esc(F.n),form,{cls:'grow edright'});
 scr(layout({title:esc(T.n),back:'edPBack',stage:'g12',body:left+right}),{cls:'sub'});edPPrev()}
for(const[k,n]of[['sk',()=>SKIN.length],['hc',()=>HAIR.length],['bd',()=>N_BD]])ACT['edSp_'+k]=v=>{edKeep();EDV.f[k]=(EDV.f[k]+(+v)+n())%n();edPScr()};
ACT.edSp_hs=v=>{edKeep();const O=typeof HS_ORD!=='undefined'?HS_ORD:[...Array(N_HS).keys()],i=O.indexOf(EDV.f.hs);EDV.f.hs=O[(i+(+v)+O.length)%O.length];edPScr()};
function edKeep(){document.querySelectorAll('#ui [data-ed="pf"]').forEach(el=>{const f=el.dataset.f;let v=el.value;if(f==='ovr'||f==='age'||f==='num')v=+v;EDV.f[f]=v})}
ACT.edPBack=()=>edTeamScr();
ACT.edPSave=()=>{edKeep();const F=EDV.f;F.n=(F.n||'').trim()||t('edNewP');F.num=clamp(F.num|0,1,99);F.ovr=clamp(F.ovr|0,40,99);F.age=clamp(F.age|0,15,45);const fields=['n','pos','num','ovr','age','nat','sk','hc','hs','bd','ey'];
 if(EDV.pid==='new'){ED.seq=(ED.seq||0)+1;ED.added.push({k:ED.seq,code:TEAMS[EDV.team].s,...Object.fromEntries(fields.map(f=>[f,F[f]]))});edSave()}
 else{const a=edPAdded(EDV.pid);if(a){for(const f of fields)a[f]=F[f];edSave()}else{for(const f of fields){const v=f==='nat'&&!F[f]?undefined:F[f];const base=edOrig('P',+EDV.pid,f);const E=ED.players[EDV.pid]||(ED.players[EDV.pid]={});if(v===base||(v===undefined&&base==null))delete E[f];else if(v!==undefined)E[f]=v}
  if(ED.players[EDV.pid]&&!Object.keys(ED.players[EDV.pid]).length)delete ED.players[EDV.pid];edSave()}}
 edApply(ED);toast(t('edSaved'));edTeamScr()};
ACT.edPOrig=()=>{delete ED.players[EDV.pid];edSave();edApply(ED);edTeamScr()};
ACT.edPRm=()=>{ED.added=ED.added.filter(a=>'a'+a.k!==EDV.pid);edSave();edTeamScr()};
// botão no menu inicial
{const _m=menu;menu=function(...a){const r=_m(...a);try{const g=document.querySelector('#ui .fgrid');if(g&&!g.querySelector('[data-act="editor"]')){g.insertAdjacentHTML('beforeend',ftile({act:'editor',c:'#10b981',c2:'#063325',art:'<span class="edart">✎</span>',b:t('edT'),s:t('edSub'),cls:'sm'}));g.classList.add('g6')}}catch(e){}return r}}
// carreira com um jogador criado no editor (escolhido em "jogador existente"): mesmo fluxo e mesmas opções do jogador criado
{const _rs=ACT.rpStart;ACT.rpStart=(...a)=>{const id0=RP.id;if(!(id0>=1e5))return _rs(...a);
 try{const w0=RP.w,b0=pbase(w0,id0),club=RP.club,L=newLeague(club),w=L.w;
  let id=w.pl[id0]&&pbase(w,id0)&&pbase(w,id0).n===b0.n?id0:clubIds(w,club).find(i=>i!=='me'&&pbase(w,i)&&pbase(w,i).n===b0.n&&pbase(w,i).pos===b0.pos);
  if(id==null){toast(t('edBig'));return}
  const src=w.pl[id],b=pbase(w,id),l=plook(w,id),yy=(L.season||2026)-src.a;
  w.pl.me={c:club,o:src.o,a:src.a,n:src.n,f:src.f,s:[0,0,0,0,0,0],l:[],b:{n:b.n,pos:b.pos,nat:b.nat||null,...l,dob:[yy,4,15]}};src.c=-1;w.mk.lock=[];
  pc={name:b.n,lg:L,hist:[],offers:null,titles:0,heroics:0,car:{ap:0,g:0,a:0},last:null,real:null,nat:natInit()};pc.cc=ccInit(w,club);pc.arrive=club;
  addNews(L,'nRealStart',esc(b.n),tn(club));persist();HB.k='';RER=null;openHub('pc','home')}catch(e){console.error(e);toast(t('edBig'))}}}
