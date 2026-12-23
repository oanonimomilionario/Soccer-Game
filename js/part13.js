/* ================= PARTE 13: fundo parado (sem partida rodando atrás das telas) e botões novos com ícone e arte ================= */
/* ---------- 1. a partida de fundo não roda mais: só um estádio vazio parado, desenhado de vez em quando ---------- */
{const _st=step;step=function(dt){if(M&&M.demo)return;return _st(dt)}}
let BG_T=0,BG_F=true;
{const _ds=drawScene;drawScene=function(sc,mode,clean){if(M&&M.demo&&!RV){const now=performance.now();if(!BG_F&&now-BG_T<2000)return;BG_T=now;BG_F=false;
  return _ds({...sc,players:[],ball:{x:-9999,y:-9999,z:0,rot:0,vx:0,vy:0},ref:null,ctrl:null,charge:0,fx:W/2,fy:H*.46,snap:true},'tv',true)}return _ds(sc,mode,clean)}}
addEventListener('resize',()=>{BG_F=true});
{const _nd=newDemo;newDemo=function(...a){const r=_nd(...a);BG_F=true;return r}}

/* ---------- 2. ícones novos ---------- */
Object.assign(TI,{
 check:'<path d="M25 47L8 30l6-6 11 11 25-25 6 6z"/>',
 arrow:'<path d="M10 27h30L28 15l6-6 23 23-23 23-6-6 12-12H10z"/>',
 back:'<path d="M54 27H24l12-12-6-6L7 32l23 23 6-6-12-12h30z"/>',
 eye:'<path d="M32 14C18 14 7 24 3 32c4 8 15 18 29 18s25-10 29-18C57 24 46 14 32 14zm0 30a12 12 0 110-24 12 12 0 010 24z"/><circle cx="32" cy="32" r="6"/>',
 pen:'<path d="M45 5l14 14-31 31-17 5 5-17zM6 58h52v4H6z"/>',
 edit:'<path d="M43 7l14 14-32 32H11V39zM8 58h48v4H8z"/>',
 cart:'<path d="M3 8h11l7 30h29l7-22H19" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="25" cy="51" r="5.5"/><circle cx="46" cy="51" r="5.5"/>',
 money:'<rect x="3" y="15" width="58" height="34" rx="6"/><circle cx="32" cy="32" r="10" fill="#000" fill-opacity=".32"/><path d="M29.5 24h5v16h-5z"/>',
 hand:'<path d="M2 27l13-11 11 6 8-6 13 4 15 11-7 9-4-2-13 13c-2 2-5 2-7 0l-2-2-2 2c-2 2-5 2-7 0L9 38 2 35z"/>',
 trash:'<path d="M14 18h36l-3 40H17zM9 10h46v6H9zM25 4h14v6H25z"/>',
 ball:'<circle cx="32" cy="32" r="27"/><path d="M32 17l11 8-4 13H25l-4-13z" fill="#000" fill-opacity=".4"/><path d="M32 17V7M43 25l9-4M39 38l7 9M25 38l-7 9M21 25l-9-4" stroke="#000" stroke-opacity=".35" stroke-width="3"/>',
 shirt:'<path d="M21 6L5 14l7 15 6-3v33h28V26l6 3 7-15-16-8c-2 6-6 9-11 9s-9-3-11-9z"/>',
 star:'<path d="M32 3l8.5 18 19.5 2.4-14.5 13.4 3.9 19.6L32 46.6 14.6 56.4l3.9-19.6L4 23.4l19.5-2.4z"/>',
 stop:'<rect x="13" y="13" width="38" height="38" rx="6"/>',
 door:'<path d="M8 5h28v54H8z"/><circle cx="30" cy="33" r="3" fill="#000" fill-opacity=".4"/><path d="M42 29h11l-5-5 4-4 11 12-11 12-4-4 5-5H42z"/>',
 refresh:'<path d="M32 7a25 25 0 0122.5 14L60 17v20H40l7-7a16 16 0 101 15l8 4A25 25 0 1132 7z"/>',
 chart:'<path d="M6 54h52v5H6zM10 35h9v16h-9zM27 22h9v29h-9zM44 9h9v42h-9z"/>',
 boot:'<path d="M7 16h19l4 15c9 2 19 4 25 11 3 3 1 8-3 8H9c-3 0-4-2-4-4z"/><path d="M11 52h5v7h-5zM24 52h5v7h-5zM39 52h5v7h-5z"/>',
 band:'<rect x="5" y="19" width="54" height="26" rx="7"/><path d="M41 25.5a10.5 10.5 0 100 13l-4.2-3.2a5.2 5.2 0 110-6.6z" fill="#000" fill-opacity=".42"/>',
 whistle:'<path d="M7 31a19 19 0 1038 0v-6h16v-9H27A19 19 0 007 31z"/><circle cx="26" cy="32" r="6.5" fill="#000" fill-opacity=".35"/>',
 info:'<circle cx="32" cy="32" r="27"/><path d="M28.5 27h7v22h-7zM28.5 15h7v7h-7z" fill="#000" fill-opacity=".45"/>'});

/* ---------- 3. cada botão ganha o ícone e a arte do que ele faz ---------- */
// [ícone, categoria de cor]
const BMAP={hplay:['play','go'],natPlay:['play','go'],wcPlay:['play','go'],clPlay:['play','go'],cupPlay:['play','go'],start:['play','go'],bnPick:['play','go'],resume:['play','go'],rpLive:['play','go'],
 hsim:['sim','sim'],natSim:['sim','sim'],wcSim:['sim','sim'],clSim:['sim','sim'],bnSim:['sim','sim'],trSim:['sim','sim'],trSimBest:['sim','sim'],
 watchOut:['eye','sim'],watchOutCl:['eye','sim'],mcWatch:['eye','sim'],mcWatchCl:['eye','sim'],bnWatch:['eye','sim'],askSub:['swap','sim'],
 trOpen:['train','train'],trBegin:['train','train'],trNext:['arrow','train'],trAfter:['arrow','train'],evoOpen:['chart','train'],
 pcEdit:['edit','edit'],btnEdit:['edit','edit'],edLogo:['cam','edit'],photo:['cam','edit'],numPick:['shirt','edit'],natNumPick:['shirt','edit'],mcNum:['shirt','edit'],
 xiAuto:['tactic','edit'],pcClubPick:['club','edit'],pkOpen:['club','edit'],
 edLogoRm:['refresh','edit'],edTeamRm:['refresh','edit'],edPOrig:['refresh','edit'],btnReset:['refresh','edit'],tacReset:['refresh','edit'],
 edPSave:['check','go'],pcSave:['check','go'],btnSave:['check','go'],capPkOk:['check','go'],cfYes:['check','go'],rpSaveLive:['check','go'],lsel:['check','go'],edNewP:['plus','go'],wcNew:['plus','go'],uclNew:['plus','go'],
 cfNo:['x','bad'],pcDecline:['x','bad'],lnDecline:['x','bad'],edDelAll:['trash','bad'],edPRm:['trash','bad'],galDel:['trash','bad'],quit:['door','bad'],advStop:['stop','bad'],
 ctSign:['pen','gold'],pcStart:['pen','gold'],mcStart:['pen','gold'],rpStart:['pen','gold'],mcJob:['pen','gold'],pcOffer:['pen','gold'],
 capPickOpen:['band','gold'],clDraw:['ball','gold'],ttOpen:['cup','gold'],pcWc:['flag','gold'],
 mkBuy:['cart','money'],mkSell:['money','money'],mkLoan:['hand','money'],reqSale:['money','money'],reqLoan:['hand','money'],lnPick:['hand','money'],
 cont:['arrow','go'],arrNext:['arrow','go'],pcNext:['arrow','go'],mcNext:['arrow','go'],hfGo:['arrow','go'],drawBack:['arrow','go'],capClose:['arrow','go'],bdoClose:['arrow','go'],galDl:['arrow','go'],
 hback:['back','neutral'],wcBack:['back','neutral'],ctBack:['back','neutral'],trClose:['x','neutral'],divClose:['x','neutral'],divShow:['table','neutral'],
 advGo:['cal','sim'],uclAdv:['cal','sim'],wcAdv:['cal','sim'],setup:['opts','neutral'],optLang:['globe','neutral']};
// sem ação conhecida: pelo texto do botão
const BWORD=[[/jogar|play|jugar|jouer|gioca|spiel/i,'play','go'],[/simul/i,'sim','sim'],[/assist|watch|ver |mirar|regard|guarda/i,'eye','sim'],[/trein|train|entren|entra[iî]n|allen/i,'train','train'],
 [/assin|contrat|sign|firm/i,'pen','gold'],[/salv|save|guard|enregistr/i,'check','go'],[/edit/i,'edit','edit'],[/compr|buy|achet|kauf/i,'cart','money'],[/vend|sell|verkauf/i,'money','money'],
 [/empr[eé]st|loan|prest|leih/i,'hand','money'],[/transf/i,'swap','money'],[/recus|declin|rechaz|refus|rifiut|ablehn|não|cancel/i,'x','bad'],[/apag|delet|borr|suppr|elimin|lösch|remov/i,'trash','bad'],
 [/sair|quit|salir|quitter|esci|beend/i,'door','bad'],[/logo|escudo|crest/i,'cam','edit'],[/criar|novo|nova|new|crear|nuevo|cr[ée]er|nuov|neu/i,'plus','go'],[/sorteio|draw|sorteo|tirage|sorteggio|auslos/i,'ball','gold'],
 [/capit/i,'band','gold'],[/t[áa]tic|tactic|forma/i,'tactic','edit'],[/n[úu]mero|camisa|number|shirt/i,'shirt','edit'],[/calend|avan[çc]|advance|avanz/i,'cal','sim'],[/continu|pr[óo]xim|next|siguiente|suivant|avanti|weiter|ok\b/i,'arrow','go'],
 [/voltar|back|volver|retour|indietro|zurück/i,'back','neutral'],[/op[çc][õo]es|options|opciones|opzioni|optionen|config/i,'opts','neutral'],[/elenco|squad|plantilla|effectif|rosa|kader/i,'squad','neutral'],
 [/tabela|table|clasif|classement|classifica|tabelle/i,'table','neutral'],[/copa|cup|coupe|coppa|pokal|t[íi]tulo|troph/i,'cup','gold'],[/sele[çc]|national|convoc/i,'flag','gold'],[/foto|photo|c[âa]mera/i,'cam','edit'],
 [/evolu|atribut|attribute|pontos/i,'chart','train'],[/oferta|offer|propost/i,'offers','money'],[/e-?mail|mensag|message/i,'mail','neutral']];
const BSKIP='.ph,.spn,.seg,.htabs,.fnav,.fsub,.xirow,.tsel,.pgb,#bted,.opti,.cpki,.celli,.edrow,.mstat,.etabs,.rsg,.chips,.lgseg,.pzt,#touch,.hud,#spd,.advp .axstrip';
function bDecorate(b){if(b.dataset.dk)return;b.dataset.dk='1';if(b.classList.contains('spb')||b.closest(BSKIP))return;
 const tx=b.querySelector('.tx');const label=(tx?tx.textContent:b.textContent)||'';if(!label.trim())return;
 let m=BMAP[b.dataset.act];if(!m){for(const[re,i,c]of BWORD)if(re.test(label)){m=[i,c];break}}
 const k=m?m[1]:'neutral',ik=m?m[0]:(b.querySelector('.ico')?null:'arrow');
 b.classList.add('dec','bk-'+k);
 const old=b.querySelector(':scope>.ico'),svg=ik&&TI[ik]?ico(ik):old?old.outerHTML:'';
 if(old)old.remove();if(svg){b.insertAdjacentHTML('afterbegin',`<span class="bbg">${svg}</span>`);b.insertAdjacentHTML('beforeend',`<span class="bart">${svg}</span>`)}}
function bScan(root){if(!root||!root.querySelectorAll)return;if(root.classList&&root.classList.contains('btn'))bDecorate(root);root.querySelectorAll('.btn:not([data-dk])').forEach(bDecorate)}
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1)bScan(n)}).observe(document.body,{subtree:true,childList:true});
bScan(document.body);
