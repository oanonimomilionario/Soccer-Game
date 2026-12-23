/* ================= PARTE 26 =================
   1. botão PULAR em todas as animações (tocar na tela não pula mais)
   2. câmera: botão amarelo sem a bola fixa a visão na bola ou no jogador (zoom não muda)
   3. cartinhas novas (nota e posição, rosto, nome, 6 atributos, bandeira, liga e escudo)
   4. cartinhas na partida só enquanto a câmera está no jogador
   5. antes do jogo: escolha dos uniformes com os melhores jogadores dos dois times */

/* ---------- 1. pular ---------- */
K('skipBtn','Pular','Skip','Saltar','Passer','Salta','Überspringen');
K('cnSkip','','','','','','');// o aviso desenhado na tela some: agora é o botão
const skipB=(cls='',id='')=>`<button type="button" class="skipb ${cls}" ${id?`id="${id}"`:''}><span>${t('skipBtn')}</span><i>›</i></button>`;
// só o botão (ou outro botão de verdade) reage; tocar no resto da tela não faz nada
const SKIP_PD=['pre','cntap','uclv','bdo'],SKIP_CK=['arr'];
function skipGuard(ids,e){const t0=e.target;if(!t0||!t0.closest)return;for(const id of ids){const box=t0.closest('#'+id);if(!box)continue;
 if(t0.closest('.skipb,[data-act],.arrw,button,input,a'))return;e.stopPropagation();if(e.cancelable)e.preventDefault();return}}
addEventListener('pointerdown',e=>skipGuard(SKIP_PD,e),true);addEventListener('click',e=>skipGuard(SKIP_CK,e),true);
// apresentação antes do jogo (#pre): o "toque para continuar" vira botão
function preFix(){const el=$('pre');if(!el||el.hidden)return;const p=el.querySelector('div.pskip');if(p)p.outerHTML=skipB('pskb')}
// cenas da partida (#cntap): botão próprio, por cima da camada que segura os toques
function cnSkipBtn(){let b=$('cnskip');if(!b){document.body.insertAdjacentHTML('beforeend',skipB('cnsk','cnskip'));b=$('cnskip');
  b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();try{sfx.click()}catch(x){}const C=M&&M.cine;if(C&&C.skip!==false){if(C.onSkip)C.onSkip();else C.t=1e9}})}
 return b}
// vídeos (sorteio, abertura da Champions): botão em vez de dois toques
function vidSkipBtn(){const ov=$('uclv');if(!ov||$('vskip'))return;ov.insertAdjacentHTML('beforeend',skipB('vsk','vskip'));
 $('vskip').addEventListener('pointerdown',e=>{e.preventDefault();try{sfx.click()}catch(x){}const h=ov.onpointerdown;if(h)h(e)})}// o segundo toque chega pelo próprio vídeo: conta como os dois toques
vidSkipBtn();
// chegada ao clube
{const _ar=arrival;arrival=function(...a){const r=_ar.apply(this,a);try{const s=$('arr').querySelector('.arrskip');if(s)s.outerHTML=skipB('arrsk')}catch(e){}return r}}
// Bola de Ouro
{const _bs=bdoShow;bdoShow=function(...a){const r=_bs.apply(this,a);try{const ov=$('bdo');if(ov&&!ov.querySelector('.skipb'))ov.insertAdjacentHTML('beforeend',skipB('bdosk'))}catch(e){}return r}}

/* ---------- 2. câmera ---------- */
// a câmera fica presa no jogador (o mesmo zoom de sempre): só o ponto que ela acompanha muda
{const _ls=liveScene;liveScene=function(){const sc=_ls();try{if(M&&!M.demo&&!M.cine&&!M.intro&&S.camF==='player'&&(M.state==='play'||M.state==='kickoff'||M.state==='restart')&&!M.spCam){
  const c=M.pro||M.ctrl,b=M.ball;if(c){sc.fx=c.x*.92+b.x*.08;sc.fy=c.y*.92+b.y*.08}}}catch(e){}return sc}}

/* ---------- 3. cartinhas novas ---------- */
const LOGO_REV={};try{for(const k in LOGO_LIGHTBG)LOGO_REV[LOGO_LIGHTBG[k]]=k}catch(e){}
function lgLogoOn(lg,dark){if(!lg)return null;if(dark)return(typeof LOGO_DARKBG!=='undefined'&&LOGO_DARKBG[lg])||LOGO_REV[lg]||lg;return(typeof LOGO_LIGHTBG!=='undefined'&&LOGO_LIGHTBG[lg])||lg}
function cardV2(o){const tier=o.tier||cardTier(o.ov),dark=tier==='epic',lg=lgLogoOn(o.lg,dark);
 const st=(o.stats||[]).map(([l,v])=>`<span><i>${l}</i><b>${v}</b></span>`).join('');
 const bt=[o.flag||'',lg?`<img src="logos/${lg}.png" alt="">`:'',o.club?`<img src="logos/${o.club}.png" alt="">`:''].filter(Boolean).map(x=>`<span>${x}</span>`).join('');
 return`<div class="fcard v2 t-${tier} ${o.cls||''}" ${o.act?`data-act="${o.act}" data-v="${o.v}"`:''}><div class="fc-in"><i class="fc-gl"></i><i class="fc-lo"></i>
  <div class="fc-l"><b class="fc-ov">${o.ov}</b><span class="fc-ps">${o.pos||''}</span></div>
  <div class="fc-fig">${figureSVG(o.look,o.kit,{crop:true})}</div>
  <div class="fc-nm ${(o.name||'').length>12?'nxl':(o.name||'').length>8?'nl':''}">${esc(o.name||'')}</div>${st?`<div class="fc-st">${st}</div>`:''}${bt?`<div class="fc-bt">${bt}</div>`:''}</div></div>`}
function natFlagMini(code){if(!code)return'';try{if(typeof flagSVG==='function'){const f=flagSVG(code);if(f)return`<span class="fc-flg">${f}</span>`}}catch(e){}
 const i=natIdx(code),T=i>=0?TEAMS[i]:null;return T&&T.logo?`<img src="logos/${T.logo}.png" alt="">`:''}
fifaCard=function(w,id,o={}){const b=pbase(w,id),d=w.pl[id],ov=Math.floor(d.o),A=pAttrs(w,id),T=TEAMS[d.c]||null,nat=pNat(w,id);
 const kit=T?{c1:T.c1,c2:T.c2,s:T.s,logo:T.logo,kit:T.kit}:{c1:'#1b2a4a',c2:'#ffffff'},keys=A.gk?GK_FACE:FACE_KEYS;
 return cardV2({ov,pos:posS(b.pos),look:plook(w,id),kit,name:surname(b.n),stats:keys.map(k=>[t('f_'+k),A.face[k]]),flag:natFlagMini(nat),
  lg:T&&T.g&&LEAGUES[T.g]?LEAGUES[T.g].logo:null,club:T&&T.g?T.logo:null,cls:o.cls,act:o.act,v:id})};
// jogador da partida sem ficha no mundo do jogo: atributos estimados pelo overall e pela posição
function estFace(p){const o=p.o||65,pos=p.pos||'CM',gk=pos==='GK',r=(k,b)=>clamp(Math.round(o+b+(hashN((p.nm||'')+k)-.5)*8),30,97);
 if(gk)return GK_FACE.map(k=>[t('f_'+k),r(k,{div:1,han:0,kic:-6,ref:2,spd:-18,gps:-2}[k])]);
 const B={ST:{pac:2,sho:5,pas:-6,dri:0,def:-40,phy:0},LW:{pac:6,sho:-2,pas:-3,dri:4,def:-38,phy:-10},RW:{pac:6,sho:-2,pas:-3,dri:4,def:-38,phy:-10},AM:{pac:-2,sho:-1,pas:3,dri:4,def:-30,phy:-12},
  CM:{pac:-6,sho:-6,pas:2,dri:-1,def:-8,phy:-3},DM:{pac:-10,sho:-12,pas:-1,dri:-6,def:0,phy:2},CB:{pac:-12,sho:-30,pas:-12,dri:-16,def:3,phy:3},LB:{pac:2,sho:-22,pas:-6,dri:-6,def:-2,phy:-6},RB:{pac:2,sho:-22,pas:-6,dri:-6,def:-2,phy:-6}}[pos]||{};
 return FACE_KEYS.map(k=>[t('f_'+k),k==='pac'&&p.pac?p.pac:r(k,B[k]||0)])}
mcardHTML=function(p){const w=matchW()||(typeof camp!=='undefined'&&camp&&camp.w)||null,id=p.pid;
 if(w&&id!=null&&w.pl[id]&&pbase(w,id)&&(p.nm?surname(pbase(w,id).n)===surname(p.nm):true))return fifaCard(w,id,{cls:'mcd'});
 const T=M.teams[p.team]||M.teams[0],TT=TEAMS[T.i]||{},kit={c1:T.kit.c1,c2:T.kit.c2,pat:T.kit.pat,logo:T.kit.logo},look={sk:p.skin,hc:p.hair,hs:p.hs,bd:p.bd,ey:p.ey,fc:p.fc,gl:p.gl,sl:p.sl,so:p.so,tu:p.tu,bc:p.bc};
 return cardV2({ov:Math.floor(p.o||60),pos:p.pos?posS(p.pos):'',look,kit,name:surname(p.nm||''),stats:estFace(p),flag:TT.g?'':(TT.logo?`<img src="logos/${TT.logo}.png" alt="">`:''),
  lg:TT.g&&LEAGUES[TT.g]?LEAGUES[TT.g].logo:null,club:TT.g?TT.logo:null,cls:'mcd'})};

/* ---------- 4. cartinha só com a câmera no jogador ---------- */
function camOnPlayer(){if(!M||M.demo)return false;if(M.state==='goal'&&M.cel&&M.cel.p&&M.stateT>.5)return true;
 const C=M.cine;return!!(C&&C.cam&&((C.cam.vw||999)<=300||['sub','fight','coach','warm','inv'].includes(C.kind)))}
{const _ms=mcShow;mcShow=function(...a){if(!camOnPlayer())return;return _ms.apply(this,a)}}
{const _st=step;step=function(dt){if(M&&M.kitSel)return;_st(dt);try{if(!M||M.demo)return;
 if(M.intro)preFix();
 const b=cnSkipBtn(),C=M.cine;b.hidden=!(C&&C.skip!==false);
 const el=$('mcards');if(el&&!camOnPlayer()){M._mcOff=(M._mcOff||0)+dt;if(M._mcOff>.25)for(const d of el.querySelectorAll('.mcw:not(.out)')){d.classList.add('out');setTimeout(()=>d.remove(),320)}}else M._mcOff=0}catch(e){}}}
{const _ce=cineEnd;cineEnd=function(...a){const r=_ce.apply(this,a);try{$('cnskip').hidden=true}catch(e){}return r}}

/* ---------- 5. escolha dos uniformes antes do jogo ---------- */
K('ksTitle','Uniformes','Kits','Uniformes','Maillots','Divise','Trikots');K('ksHome','Casa','Home','Local','Domicile','Casa','Heim');K('ksAway','Fora','Away','Visitante','Extérieur','Trasferta','Auswärts');
K('ksClash','As cores estão parecidas: escolha outro uniforme','The kits look alike: pick another one','Los colores se parecen: elige otro','Les couleurs se ressemblent : choisis un autre maillot','I colori si somigliano: scegline un altro','Die Farben ähneln sich: wähle ein anderes');
K('ksLineup','Escalação','Line-up','Alineación','Composition','Formazione','Aufstellung');K('ksGo','Jogar','Play','Jugar','Jouer','Gioca','Spielen');K('ksReady','Pronto','Ready','Listo','Prêt','Pronto','Bereit');
function ksBest(tm){const P=(M.tp[tm]||[]).filter(p=>p.role!==0&&!p.off).sort((a,b)=>(b.o||0)-(a.o||0));return P[0]||M.tp[tm][0]}
const lookP=p=>({sk:p.skin,hc:p.hair,hs:p.hs,bd:p.bd,ey:p.ey,fc:p.fc,gl:p.gl,sl:p.sl,so:p.so,tu:p.tu,bc:p.bc});
function ksBox(tm){const T=M.teams[tm],i=T.i,L=kitsOf(i),k=M.kitSel.k[tm],n=L.length,at=j=>L[(j+n)%n];
 return`<div class="ksb ${tm?'a':'h'}"><h4><span>${tm?t('ksAway'):t('ksHome')}</span>${chip(TEAMS[i])}<b>${esc(tn(i))}</b></h4>
  <div class="kscar"><button class="ksar" data-act="ksPrev" data-v="${tm}" aria-label="‹">‹</button>
   <div class="ksshs"><span class="kssm" data-act="ksPrev" data-v="${tm}">${shirtSVG(at(k-1))}</span><span class="ksbig">${shirtSVG(at(k))}</span><span class="kssm" data-act="ksNext" data-v="${tm}">${shirtSVG(at(k+1))}</span></div>
   <button class="ksar" data-act="ksNext" data-v="${tm}" aria-label="›">›</button></div>
  <div class="ksnm">${[0,1,2].map(j=>`<i class="${j===k?'on':''}"></i>`).join('')}<b>${t(KIT_NAMES[k])}</b></div></div>`}
function ksMan(tm){const p=ksBest(tm),T=M.teams[tm],kit=kitN(T.i,M.kitSel.k[tm]);return`<div class="ksp ${tm?'r':'l'}"><div class="ksfig">${figKit(lookP(p),kit)}</div><div class="kspn"><b>${p.num||''}</b><span>${esc(surname(p.nm||''))}</span></div></div>`}
function ksRender(){let el=$('kitsel');if(!el){document.body.insertAdjacentHTML('beforeend','<div id="kitsel"></div>');el=$('kitsel')}
 const k=M.kitSel.k,c=clash(kitN(M.teams[0].i,k[0]).c1,kitN(M.teams[1].i,k[1]).c1);
 el.innerHTML=`<div class="ksbg"></div><div class="kshd"><b>${t('ksTitle')}</b><small>${esc((M.intro&&M.intro.pre&&M.intro.pre.lab)||'')}</small></div>
  <div class="ksw">${ksMan(0)}<div class="ksc">${ksBox(0)}${ksBox(1)}</div>${ksMan(1)}</div>
  <div class="ksft"><span class="kswarn" ${c?'':'hidden'}>⚠ ${t('ksClash')}</span><button class="btn ksl" data-act="ksLineup">${ico('tactic')}<span class="tx">${t('ksLineup')}</span></button><button class="btn p big ksgo" data-act="ksGo">${ico('play')}<span class="tx">${t('ksGo')}</span><span class="chev">›</span></button></div>`}
function ksOpen(){if(!M||M.demo)return;const k=(M.kitIx||[0,kitAuto(M.teams[0].i,0,M.teams[1].i)]).slice();M.kitSel={k};document.body.classList.add('kitsel');ksRender()}
function ksClose(){const el=$('kitsel');if(el)el.remove();document.body.classList.remove('kitsel');if(M){const k=M.kitSel&&M.kitSel.k;M.kitSel=null;if(k)kitApply(k[0],k[1]);cam.init=false;try{if(M.intro&&M.intro.ph==='lu'&&!M.cmpI)introShow()}catch(e){}preFix()}}
ACT.ksPrev=v=>{if(!M||!M.kitSel)return;const t_=+v;M.kitSel.k[t_]=(M.kitSel.k[t_]+2)%3;ksRender()};
ACT.ksNext=v=>{if(!M||!M.kitSel)return;const t_=+v;M.kitSel.k[t_]=(M.kitSel.k[t_]+1)%3;ksRender()};
ACT.ksGo=()=>ksClose();
ACT.ksLineup=()=>{if(typeof tmOpenMatch==='function')tmOpenMatch(true)};
{const _pm=playMatch;playMatch=function(a,b,opt,onEnd){const r=_pm(a,b,opt,onEnd);try{if(M&&!M.demo&&!(opt&&(opt.start||opt.noKit))&&!M.subIn&&!M.ffSub&&M.view!=='pens')ksOpen();preFix()}catch(e){console.error(e)}return r}}
// botão voltar do aparelho fecha a escolha e começa
{const _sb=window.sgBack;window.sgBack=function(){if(M&&M.kitSel&&!$('tmov')){ksClose();return true}return _sb?_sb():false}}
