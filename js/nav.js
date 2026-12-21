// SoccerGame — navegação dos modos: "voltar" leva à tela inicial do modo; fechar o modo pede confirmação
function confirmBox(msg,yes,onYes){let desc=t('closeModeD');if(typeof yes==='function'){onYes=yes;yes=t('confirm');desc=''}// aceita (pergunta, ação) e (pergunta, rótulo, ação)
 let el=$('cfm');if(!el){el=document.createElement('div');el.id='cfm';document.body.appendChild(el)}
 el.hidden=false;el.innerHTML=`<div class="cfb"><b>${msg}</b>${desc?`<p>${desc}</p>`:''}<div class="row">${btn(t('cancel'),'cfNo',{cls:'ghost'})}${btn(yes,'cfYes',{cls:'p'})}</div></div>`;
 el.onclick=e=>{const b=e.target.closest('[data-act]');if(e.target===el||b&&b.dataset.act==='cfNo'){el.hidden=true;return}if(b&&b.dataset.act==='cfYes'){el.hidden=true;if(typeof onYes==='function')onYes()}}}
// põe o botão fechar (X) na barra e troca o voltar
function navBar(backAct,closeAct){const bar=document.querySelector('#ui .bar');if(!bar)return;const bk=bar.querySelector('.back');if(bk)bk.dataset.act=backAct;
 if(!bar.querySelector('.xclose')){const x=document.createElement('button');x.className='xclose';x.dataset.act=closeAct;x.setAttribute('aria-label',t('closeMode'));x.textContent='✕';bar.appendChild(x)}}
// carreiras e liga
{const _rh=renderHub;renderHub=function(keep){const r=_rh(keep);if(document.querySelector('#ui .hub'))navBar('hubBack','hubClose');return r}}
ACT.hubBack=()=>{if(HB.tab!=='home'){HB.tab='home';renderHub()}else ACT.hubClose()};
ACT.hubClose=()=>{const k=HB.k;confirmBox(t('closeModeQ'),t('closeMode'),()=>{persist();k==='liga'?ACT.modes():ACT.career()})};
// Champions, Copa do Mundo e copa
{const _uh=uclHub;uclHub=function(keep){const r=_uh(keep);navBar('modeClose','modeClose');return r}}
{const _wh=wcHubFor;wcHubFor=function(C,w,back){const r=_wh(C,w,back);if(!back)navBar('modeClose','modeClose');return r}}
{const _ch=cupHub;cupHub=function(){const r=_ch();navBar('modeClose','modeClose');return r}}
ACT.modeClose=()=>confirmBox(t('closeModeQ'),t('closeMode'),()=>{persist();ACT.modes()});
[['closeMode','Fechar modo','Close mode','Cerrar modo','Fermer le mode','Chiudi modalità','Modus schließen'],
 ['closeModeQ','Fechar este modo de jogo?','Close this game mode?','¿Cerrar este modo de juego?','Fermer ce mode de jeu ?','Chiudere questa modalità?','Diesen Spielmodus schließen?'],
 ['closeModeD','Seu progresso fica salvo e você pode continuar depois pelo menu.','Your progress is saved and you can continue later from the menu.','Tu progreso queda guardado y puedes seguir luego desde el menú.','Votre progression est sauvegardée, vous pourrez reprendre depuis le menu.','I progressi restano salvati e puoi continuare dal menu.','Dein Fortschritt bleibt gespeichert, du kannst später im Menü weitermachen.'],
 ['cancel','Cancelar','Cancel','Cancelar','Annuler','Annulla','Abbrechen']].forEach(a=>{if(!DICT[a[0]])K(...a)});
