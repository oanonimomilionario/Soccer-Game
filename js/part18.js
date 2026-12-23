// SoccerGame — parte 18: logos de liga sem caixinha (versão certa para fundo claro ou escuro)
// e número da camisa na criação do jogador (a partir do 31: quem está começando não pega número baixo).

/* ================= 1. LOGOS: PNG limpo, a versão que aparece no fundo ================= */
// "-white" = desenho claro (para fundo escuro); "-navy" = mesmo logo em azul-marinho (para fundo claro).
// 2. Bundesliga: o PNG normal tem texto preto (fundo claro) e o "-white" tem texto branco (fundo escuro).
const LOGO_LIGHTBG={'premier-league-white':'premier-league-navy','laliga-white':'laliga-navy','bundesliga-white':'bundesliga-navy','serie-a-white':'serie-a-navy',
 'eredivisie-white':'eredivisie-navy','ligue1-white':'ligue1-navy','ucl-white':'ucl-navy','uel-white':'uel-navy','uecl-white':'uecl-navy'};
const LOGO_DARKBG={'bundesliga2':'bundesliga2-white'};
const LOGO_BACK={};for(const k in LOGO_LIGHTBG)LOGO_BACK[LOGO_LIGHTBG[k]]=k;for(const k in LOGO_DARKBG)LOGO_BACK[LOGO_DARKBG[k]]=k;
function lgParse(s){if(!s)return null;let m=s.match(/rgba?\(([^)]+)\)/);if(m){const p=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);return{r:p[0],g:p[1],b:p[2],a:p.length>3?p[3]:1}}
 m=s.match(/color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)(?: \/ ([\d.]+))?\)/);if(m)return{r:m[1]*255,g:m[2]*255,b:m[3]*255,a:m[4]!=null?+m[4]:1};return null}
// o fundo por trás da imagem é claro?
function bgIsLight(el){let e=el.parentElement;while(e&&e!==document.documentElement){if(e===ui||e===document.body)return document.body.classList.contains('lt');const cs=getComputedStyle(e);
  const bi=cs.backgroundImage;if(bi&&bi!=='none'){if(/url\(/.test(bi)&&!/gradient/.test(bi))return false;
   // só as cores firmes do degradê contam (as transparentes deixam ver o que está atrás)
   const cols=[...bi.matchAll(/rgba?\([^)]+\)|color\(srgb[^)]+\)/g)].map(x=>lgParse(x[0])).filter(c=>c&&c.a>.5);
   if(cols.length){const L=cols.reduce((s,c)=>s+(.2126*c.r+.7152*c.g+.0722*c.b)/255,0)/cols.length;return L>.55}}
  const bc=lgParse(cs.backgroundColor);if(bc&&bc.a>.5)return(.2126*bc.r+.7152*bc.g+.0722*bc.b)/255>.55;e=e.parentElement}
 return document.body.classList.contains('lt')}
function logoFix(root){const R=root||document;for(const im of R.querySelectorAll('img[src*="logos/"]')){const m=im.getAttribute('src').match(/logos\/([^/?#]+)\.png/);if(!m)continue;
 const cur=m[1],base=LOGO_BACK[cur]||cur;if(!LOGO_LIGHTBG[base]&&!LOGO_DARKBG[base])continue;
 const light=bgIsLight(im);let want=base;if(light&&LOGO_LIGHTBG[base])want=LOGO_LIGHTBG[base];if(!light&&LOGO_DARKBG[base])want=LOGO_DARKBG[base];
 if(want!==cur)im.setAttribute('src',im.getAttribute('src').replace(`logos/${cur}.png`,`logos/${want}.png`))}}
let LOGO_RAF=0;const logoQueue=()=>{if(LOGO_RAF)return;LOGO_RAF=requestAnimationFrame(()=>{LOGO_RAF=0;try{logoFix(ui);const a=$('advx');if(a)logoFix(a);const o=$('optov');if(o)logoFix(o)}catch(e){}})};
new MutationObserver(logoQueue).observe(ui,{childList:true,subtree:true});
{const _t=thApply;thApply=function(...a){const r=_t(...a);logoQueue();return r}}

/* ================= 2. NÚMERO DA CAMISA NA CRIAÇÃO ================= */
const NUM_MIN=31;
function numWarn(){let ov=$('nwarn');if(ov)ov.remove();ov=document.createElement('div');ov.id='nwarn';ov.className='nwarn';
 ov.innerHTML=`<div class="nwbox"><div class="nwic">✋</div><b>${t('numCalmT')}</b><p>${t('numCalmD',NUM_MIN-1)}</p><button class="btn p big" data-nw="1"><span class="tx">${t('numCalmOk')}</span></button></div>`;
 ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('[data-nw]')){try{sfx.click()}catch(x){}ov.remove()}});document.body.appendChild(ov)}
function pcNumOk(){if(PCF.num==null||PCF.num<NUM_MIN||PCF.num>99)PCF.num=NUM_MIN;return PCF.num}
ACT.pcNum=v=>{pcKeep();pcNumOk();const n=PCF.num+(+v);if(n<NUM_MIN){numWarn();return}PCF.num=Math.min(99,n);pcEditor()};
ACT.pcNumList=()=>{pcKeep();pcNumOk();const items=[];for(let n=1;n<=99;n++)items.push({v:n,html:`<b class="${n<NUM_MIN?'nlk':''}">${n}</b>${n<NUM_MIN?'<i>🔒</i>':''}`});
 optList({title:t('shirtNum'),cls:'onum',sel:PCF.num,groups:[{items}],cb:v=>{v=+v;if(v<NUM_MIN){numWarn();return}PCF.num=v;pcEditor()}})};
// o boneco do editor mostra o número escolhido
let FIG_NUM=null;
{const _f=figureSVG;figureSVG=function(b,kit,o={}){if(FIG_NUM!=null&&o&&o.num===31)o={...o,num:FIG_NUM};return _f(b,kit,o)}}
{const _pe=pcEditor;pcEditor=function(...a){const isNew=PCF.mode!=='edit';if(isNew)FIG_NUM=pcNumOk();let r;try{r=_pe(...a)}finally{FIG_NUM=null}
 try{if(isNew&&PCF.tab==='kit'){const eb=document.querySelector('#ui .ebody');if(eb&&!eb.querySelector('[data-act="pcNum"]')){
   eb.insertAdjacentHTML('afterbegin',spin(t('shirtNum'),`<b class="pnum">${PCF.num}</b>`,'pcNum'));const sp=eb.querySelector('[data-act="pcNum"]').closest('.spn'),c=sp&&sp.querySelector('.spc');
   if(c&&!c.dataset.act){c.dataset.act='pcNumList';c.classList.add('spclist');c.insertAdjacentHTML('beforeend',`<i class="spdd">${t('optSee')} ▾</i>`)}}}}catch(e){console.error(e)}return r}}
// ao começar a carreira: usa o número escolhido (se alguém do clube já tiver, pega o próximo livre)
{const _s=ACT.pcStart;ACT.pcStart=(...a)=>{const want=PCF.mode!=='edit'?pcNumOk():null,before=pc;const r=_s(...a);try{if(want&&pc&&pc!==before&&pc.lg){const w=pc.lg.w,d=w.pl.me;if(d&&d.b&&!d.b.real&&d._numSet!==true){
  const tk=takenNums(w,d.c,'me');let n=want;if(tk[n]){let k=want+1;while(k<=99&&tk[k])k++;if(k>99){k=NUM_MIN;while(k<want&&tk[k])k++}const owner=tk[want];n=k;try{toast(t('numTaken',want,pname(w,owner),n))}catch(e){}}
  d.n=n;d._numSet=true;persist()}}}catch(e){console.error(e)}return r}}

[['shirtNum','Número da camisa','Shirt number','Dorsal','Numéro de maillot','Numero di maglia','Rückennummer'],
 ['numCalmT','Calma, campeão!','Easy, champ!','¡Calma, campeón!','Doucement, champion !','Calma, campione!','Ruhig, Champion!'],
 ['numCalmD','Você está apenas começando. Escolha um número acima de {0} para começar.','You\'re just getting started. Pick a number above {0} to begin.','Recién estás empezando. Elige un número mayor que {0} para comenzar.','Tu ne fais que commencer. Choisis un numéro au-dessus de {0}.','Sei appena all\'inizio. Scegli un numero sopra il {0}.','Du fängst gerade erst an. Wähle eine Nummer über {0}.'],
 ['numCalmOk','Entendi','Got it','Entendido','Compris','Capito','Verstanden'],
 ['numTaken','A camisa {0} já é de {1}; você começa com a {2}.','Number {0} belongs to {1}; you start with {2}.','El {0} es de {1}; empiezas con el {2}.','Le {0} appartient à {1} ; tu commences avec le {2}.','Il {0} è di {1}; inizi con il {2}.','Die {0} gehört {1}; du startest mit der {2}.']].forEach(a=>K(...a));
