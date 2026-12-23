// SoccerGame — parte 15: jogador criado com overall pela idade e posição, personalidade da posição,
// altura e peso (mudam atributos, o overall inicial e o tamanho do jogador em campo).

/* ================= PERSONALIDADES POR POSIÇÃO ================= */
// [chave, bônus de atributos, ajuste no overall inicial, altura ideal (opcional), IMC ideal (opcional)]
const PERS={
 GK:[['wall',{grf:5,ghn:4,gdv:2,gkc:-3},1],['sweeper',{gkc:5,gpo:3,acc:4,ghn:-3},0,186],['pkstop',{gdv:6,grf:3,gpo:-3},0]],
 CB:[['sheriff',{mrk:5,str:5,agr:4,tck:2,acc:-3,spr:-3},1,190,24.5],['builder',{spa:5,lpa:5,vis:3,agr:-3,str:-2},0],['quickcb',{acc:5,spr:5,itc:2,str:-4,jmp:-2},0,184,22.5]],
 LB:[['attfb',{crs:5,dri:4,stm:3,mrk:-4,tck:-2},0],['deffb',{tck:5,mrk:4,itc:3,crs:-4},1],['engine',{stm:6,spr:3,acc:2,ctl:-3},0]],
 DM:[['guard',{tck:5,itc:4,agr:4,spa:-2,vis:-3},1],['regista',{spa:5,lpa:5,vis:4,tck:-3,agr:-2},0],['lungs',{stm:6,itc:3,str:2,dri:-3},0]],
 CM:[['maestro',{vis:6,spa:4,lpa:3,tck:-3,str:-2},1],['b2b',{stm:5,tck:3,lsh:3,vis:-2,ctl:-1},0],['grinder',{agr:5,tck:4,stm:3,vis:-3,dri:-2},0]],
 AM:[['ten',{vis:5,dri:4,ctl:3,str:-4},1],['shadow',{fin:5,lsh:4,shp:2,vis:-3,spa:-2},0],['trick',{dri:6,agi:4,bal:2,str:-3,stm:-2},0,172]],
 LW:[['speedw',{acc:6,spr:6,crs:-2,ctl:-3},0,174],['dribw',{dri:6,agi:4,ctl:2,str:-4},1],['invw',{fin:5,shp:3,lsh:2,crs:-4},0]],
 ST:[['poacher',{fin:6,ctl:2,shp:2,spa:-3,stm:-3},1],['target',{str:6,jmp:6,shp:2,acc:-4,agi:-3},0,190,24.5],['runner',{acc:6,spr:5,fin:1,str:-4,jmp:-2},0,176],['false9',{spa:5,vis:5,dri:3,str:-3,jmp:-3},0]]};
PERS.RB=PERS.LB;PERS.RW=PERS.LW;
const H_IDEAL={GK:190,CB:188,LB:178,RB:178,DM:183,CM:179,AM:175,LW:175,RW:175,ST:183};
function persOf(pos,k){const L=PERS[pos]||PERS.CM;return L.find(x=>x[0]===k)||L[0]}
function bodyDef(pos){const h=H_IDEAL[pos]||180;return{ht:h,wt:Math.round(23*(h/100)**2)}}
function pcBody(F){const pos=F.pos||'ST',d=bodyDef(pos);if(F.ht==null)F.ht=d.ht;if(F.wt==null)F.wt=d.wt;if(!F.per||!(PERS[pos]||PERS.CM).some(x=>x[0]===F.per))F.per=(PERS[pos]||PERS.CM)[0][0];return F}
const bmiOf=(ht,wt)=>wt/((ht/100)**2);

/* ================= OVERALL INICIAL ================= */
const AGE_OVR={16:56,17:57.5,18:59,19:60.5,20:62,21:63,22:64,23:65,24:65.5,25:66,26:66,27:66,28:66,29:65.5,30:65,31:64,32:63,33:62};
const POS_OVR={GK:-1,CB:0,LB:-.5,RB:-.5,DM:.5,CM:.5,AM:0,LW:0,RW:0,ST:0};
function ovrParts(age,F){pcBody(F);const pos=F.pos||'ST',P=persOf(pos,F.per),a=clamp(age,16,33);
 const hi=P[3]||H_IDEAL[pos]||180,dh=Math.abs(F.ht-hi),hFit=dh<=4?1:dh<=9?0:dh<=15?-1:-2;
 const bmi=bmiOf(F.ht,F.wt),bi=P[4]||23,db=Math.abs(bmi-bi),wFit=db<=1.4?0.5:db<=2.6?0:db<=4?-1:-2;
 const parts=[['ovAge',AGE_OVR[a]||60],['ovPos',POS_OVR[pos]||0],['ovPers',P[2]],['ovHt',hFit],['ovWt',wFit]];
 return{parts,o:clamp(parts.reduce((s,x)=>s+x[1],0),54,70)}}
startOvr=function(age){try{if(PCF&&PCF.mode!=='edit')return ovrParts(age,PCF).o}catch(e){}return clamp(60+(age-17)*1.1,58,68)};

/* ================= ATRIBUTOS: personalidade, altura e peso ================= */
function bodyMods(b){if(!b||b.ht==null)return null;const m={},add=(k,v)=>{m[k]=(m[k]||0)+v};
 const hz=clamp((b.ht-181)/5,-4,4);add('jmp',Math.round(hz*1.3));add('str',Math.round(hz*1));add('agi',Math.round(-hz));add('bal',Math.round(-hz));add('acc',Math.round(-hz*.6));
 if(b.pos==='GK'){add('ghn',Math.round(hz*.6));add('gdv',Math.round(hz*.4))}
 const bz=clamp(bmiOf(b.ht,b.wt)-23,-4,4);add('str',Math.round(bz*1.4));add('stm',Math.round(-bz*.9));add('acc',Math.round(-bz*.7));add('agi',Math.round(-bz*.5));
 if(b.per){const P=persOf(b.pos||'ST',b.per);for(const k in P[1])add(k,P[1][k])}
 for(const k in m)if(!m[k])delete m[k];return m}
let ATTR_X=null;
{const _ac=attrsCore;attrsCore=function(name,pos,o,age,tb){if(!ATTR_X)return _ac(name,pos,o,age,tb);const t2={...(tb||{})};for(const k in ATTR_X)t2[k]=(t2[k]||0)+ATTR_X[k];return _ac(name,pos,o,age,t2)}}
{const _pa=pAttrs;pAttrs=function(w,id){if(id!=='me')return _pa(w,id);const b=pbase(w,'me'),m=bodyMods(b);if(!m)return _pa(w,id);const prev=ATTR_X;ATTR_X=m;try{return _pa(w,id)}finally{ATTR_X=prev}}}

/* ================= CRIAÇÃO: grava altura, peso e personalidade ================= */
{const _pl=pcLook;pcLook=function(){const r=_pl();if(PCF&&PCF.mode!=='edit'){pcBody(PCF);r.ht=PCF.ht;r.wt=PCF.wt;r.per=PCF.per}return r}}
{const _s=ACT.pcStart;ACT.pcStart=(...a)=>{if(PCF&&PCF.mode!=='edit')pcBody(PCF);const r=_s(...a);try{const d=pc&&pc.lg&&pc.lg.w.pl.me;if(d&&d.b&&PCF.mode!=='edit'&&d.b.ht==null){d.b.ht=PCF.ht;d.b.wt=PCF.wt;d.b.per=PCF.per;persist()}}catch(e){}return r}}

/* ================= EDITOR: aba "Físico" ================= */
function persChips(P){return Object.entries(P[1]).map(([k,v])=>`<i class="${v>0?'up':'dn'}">${v>0?'+':''}${v} ${t('a_'+k)}</i>`).join('')}
function bodyTabHTML(){pcBody(PCF);const pos=PCF.pos,P=persOf(pos,PCF.per),age=ageAt(PCF.dd,PCF.mm,PCF.yy,'2026-08-22'),R=ovrParts(age,PCF),bmi=bmiOf(PCF.ht,PCF.wt);
 const sgn=v=>v>0?`+${+v.toFixed(1)}`:v<0?`${+v.toFixed(1)}`:'0';
 return`<div class="bdy">
  <div class="sgrid">${spin(t('height'),`<b>${(PCF.ht/100).toFixed(2).replace('.',',')} m</b>`,'pcHt')}${spin(t('weight'),`<b>${PCF.wt} kg</b><small class="bmi">IMC ${bmi.toFixed(1)}</small>`,'pcWt')}</div>
  ${spin(t('persT',posS(pos)),`<b>${t('per_'+P[0])}</b>`,'pcPer')}
  <div class="perd"><p>${t('perD_'+P[0])}</p><div class="perc">${persChips(P)}</div></div>
  <div class="ovb"><div class="ovbig"><b>${Math.round(R.o)}</b><small>${t('ovStart')}</small></div><div class="ovps">${R.parts.map(([k,v],i)=>`<span><u>${t(k)}</u><b class="${i&&v>0?'up':i&&v<0?'dn':''}">${i?sgn(v):Math.round(v)}</b></span>`).join('')}</div></div>
 </div>`}
const BODY_SCALE=b=>{if(!b||b.ht==null)return null;const hs=clamp(b.ht/181,.88,1.13),ws=clamp(Math.sqrt(bmiOf(b.ht,b.wt)/23),.9,1.14)*Math.pow(hs,.35);return{hs,ws}};
{const _pe=pcEditor;pcEditor=function(...a){if(PCF.tab==='body'&&PCF.mode==='edit')PCF.tab='prof';const r=_pe(...a);try{
 const seg=document.querySelector('#ui .etabs');if(seg&&PCF.mode!=='edit'&&!seg.querySelector('[data-v="body"]')){const pb=seg.querySelector('[data-v="prof"]');if(pb)pb.insertAdjacentHTML('afterend',`<button class="${PCF.tab==='body'?'sel':''}" data-act="pcTab" data-v="body">${t('tabBody')}</button>`)}
 if(PCF.tab==='body'){const eb=document.querySelector('#ui .ebody');if(eb){eb.className='ebody bdyb';eb.innerHTML=bodyTabHTML()}}
 // o boneco do editor fica do tamanho e do porte escolhidos
 const sc=BODY_SCALE(PCF.mode==='edit'&&pc&&pc.lg?pbase(pc.lg.w,'me'):pcBody(PCF)),f=document.querySelector('#ui .figbox .fig');if(f&&sc){f.style.transformOrigin='50% 100%';f.style.transform=`scale(${sc.ws.toFixed(3)},${sc.hs.toFixed(3)})`}
 // perfil: linha do overall com o novo cálculo
 if(PCF.tab==='prof'&&PCF.mode!=='edit'){const n=[...document.querySelectorAll('#ui .ebody .note')].pop();const age=ageAt(PCF.dd,PCF.mm,PCF.yy,'2026-08-22');if(n)n.innerHTML=t('ageLine',age,Math.round(startOvr(age)))+` · <a data-act="pcTab" data-v="body" class="lnk">${t('tabBody')} ›</a>`}
 }catch(e){console.error(e)}return r}}
ACT.pcHt=v=>{pcKeep();pcBody(PCF);PCF.ht=clamp(PCF.ht+(+v),158,206);pcEditor()};
ACT.pcWt=v=>{pcKeep();pcBody(PCF);PCF.wt=clamp(PCF.wt+(+v),52,108);pcEditor()};
ACT.pcPer=v=>{pcKeep();pcBody(PCF);const L=PERS[PCF.pos]||PERS.CM,i=L.findIndex(x=>x[0]===PCF.per);PCF.per=L[(i+(+v)+L.length)%L.length][0];pcEditor()};
// trocar de posição: altura/peso padrão da nova posição se o jogador ainda não mexeu, e personalidade válida
{const _sp=ACT.pcSpin_pos;ACT.pcSpin_pos=v=>{const old=PCF.pos,d0=bodyDef(old),moved=PCF.ht!=null&&(PCF.ht!==d0.ht||PCF.wt!==d0.wt);_sp(v);if(!moved){PCF.ht=null;PCF.wt=null}PCF.per=null;pcBody(PCF);pcEditor()}}
// segurar a seta acelera (altura e peso)
{let hold=null;document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('[data-act="pcHt"],[data-act="pcWt"]');if(!b)return;const act=b.dataset.act,v=b.dataset.v;let n=0;
 clearInterval(hold);hold=setTimeout(function rep(){n++;try{ACT[act](v)}catch(x){}hold=setTimeout(rep,n>6?45:110)},420);
 const stop=()=>{clearTimeout(hold);removeEventListener('pointerup',stop);removeEventListener('pointercancel',stop)};addEventListener('pointerup',stop);addEventListener('pointercancel',stop)})}

/* ================= EM CAMPO: o jogador criado tem o tamanho dele ================= */
function meBody(){try{if(typeof pc!=='undefined'&&pc&&pc.lg){const b=pc.lg.w.pl.me&&pc.lg.w.pl.me.b;return BODY_SCALE(b)}}catch(e){}return null}
{const _dm=drawMan;drawMan=function(p,kit,sx,sy,k,dirO){if(!p||p.pid!=='me'||p.suit||!M||M.demo)return _dm(p,kit,sx,sy,k,dirO);
 if(p._bsM!==M){p._bsM=M;p._bs=(HB.k==='pc'||(M.pro&&M.pro===p))?meBody():null}const s=p._bs;if(!s)return _dm(p,kit,sx,sy,k,dirO);
 ctx.save();ctx.translate(sx,sy);ctx.scale(s.ws,s.hs);ctx.translate(-sx,-sy);try{return _dm(p,kit,sx,sy,k,dirO)}finally{ctx.restore()}}}

/* ================= PERFIL: altura, peso e personalidade ================= */
{const _pp=profileScreen;profileScreen=function(id,...a){const r=_pp(id,...a);try{if(id!=='me')return r;const w=hctx().w,b=pbase(w,'me');if(!b||b.ht==null)return r;
 const box=document.querySelector('#ui .pfi');if(!box||box.querySelector('.pfbody'))return r;
 const P=persOf(b.pos||'ST',b.per);box.insertAdjacentHTML('beforeend',`<div class="pfbody"><span><small>${t('height')}</small><b>${(b.ht/100).toFixed(2).replace('.',',')} m</b></span><span><small>${t('weight')}</small><b>${b.wt} kg</b></span><span><small>${t('persS')}</small><b>${t('per_'+P[0])}</b></span></div>`)}catch(e){}return r}}

/* ================= textos ================= */
[['tabBody','Físico','Physical','Físico','Physique','Fisico','Körper'],['height','Altura','Height','Altura','Taille','Altezza','Größe'],['weight','Peso','Weight','Peso','Poids','Peso','Gewicht'],
 ['persT','Personalidade ({0})','Personality ({0})','Personalidad ({0})','Personnalité ({0})','Personalità ({0})','Persönlichkeit ({0})'],['persS','Personalidade','Personality','Personalidad','Personnalité','Personalità','Persönlichkeit'],
 ['ovStart','Overall inicial','Starting overall','Media inicial','Note de départ','Overall iniziale','Start-Gesamt'],['ovAge','Idade','Age','Edad','Âge','Età','Alter'],['ovPos','Posição','Position','Posición','Poste','Ruolo','Position'],
 ['ovPers','Personal.','Personality','Personal.','Personn.','Personal.','Typ'],['ovHt','Altura','Height','Altura','Taille','Altezza','Größe'],['ovWt','Peso','Weight','Peso','Poids','Peso','Gewicht'],
 ['per_wall','Paredão','Brick wall','Muralla','Mur','Saracinesca','Wand'],['perD_wall','Reflexos e mãos firmes; sai pouco com os pés.','Reflexes and safe hands; weaker with his feet.','Reflejos y manos seguras; flojo con los pies.','Réflexes et mains sûres ; moins bon au pied.','Riflessi e mani sicure; meno bravo coi piedi.','Reflexe und sichere Hände; schwächer am Fuß.'],
 ['per_sweeper','Goleiro-líbero','Sweeper keeper','Portero-líbero','Gardien-libéro','Portiere-libero','Mitspielender Torwart'],['perD_sweeper','Joga com os pés, sai da área e acelera o jogo.','Plays with his feet, rushes out and speeds up play.','Juega con los pies y sale del área.','Joue au pied et sort de sa surface.','Gioca coi piedi ed esce dall\'area.','Spielt mit, verlässt den Strafraum.'],
 ['per_pkstop','Pegador de pênaltis','Penalty stopper','Paradón de penaltis','Arrêteur de penalties','Para-rigori','Elfmeterkiller'],['perD_pkstop','Voa nas bolas e adivinha o canto.','Dives well and reads the corner.','Vuela y adivina el palo.','Plonge bien et devine le côté.','Vola e indovina l\'angolo.','Fliegt und ahnt die Ecke.'],
 ['per_sheriff','Xerife','Enforcer','Sheriff','Shérif','Sceriffo','Abräumer'],['perD_sheriff','Forte, marcador e duro; não é rápido.','Strong, tough marker; not quick.','Fuerte y duro marcando; poco rápido.','Fort et dur au marquage ; peu rapide.','Forte e duro in marcatura; poco veloce.','Stark und hart; nicht schnell.'],
 ['per_builder','Zagueiro construtor','Ball-playing defender','Central constructor','Défenseur relanceur','Difensore regista','Spielaufbauender Verteidiger'],['perD_builder','Sai jogando com passes longos e curtos.','Brings the ball out with short and long passes.','Saca el balón con pases cortos y largos.','Relance court et long.','Imposta con passaggi corti e lunghi.','Baut mit kurzen und langen Pässen auf.'],
 ['per_quickcb','Zagueiro veloz','Quick defender','Central rápido','Défenseur rapide','Difensore rapido','Schneller Verteidiger'],['perD_quickcb','Cobre espaço nas costas com velocidade.','Covers space in behind with pace.','Cubre la espalda con velocidad.','Couvre la profondeur grâce à sa vitesse.','Copre la profondità con la velocità.','Deckt den Raum mit Tempo ab.'],
 ['per_attfb','Lateral ofensivo','Attacking full-back','Lateral ofensivo','Latéral offensif','Terzino offensivo','Offensiver Außenverteidiger'],['perD_attfb','Apoia o ataque, cruza e dribla.','Supports attacks, crosses and dribbles.','Sube, centra y regatea.','Monte, centre et dribble.','Spinge, crossa e dribbla.','Schaltet sich ein, flankt, dribbelt.'],
 ['per_deffb','Lateral defensivo','Defensive full-back','Lateral defensivo','Latéral défensif','Terzino difensivo','Defensiver Außenverteidiger'],['perD_deffb','Fecha o lado e marca bem.','Locks down his flank.','Cierra su banda.','Verrouille son couloir.','Chiude la fascia.','Macht seine Seite dicht.'],
 ['per_engine','Ala incansável','Tireless wing-back','Carrilero incansable','Piston infatigable','Fluidificante instancabile','Unermüdlicher Flügelläufer'],['perD_engine','Sobe e desce o jogo inteiro.','Up and down all game.','Sube y baja todo el partido.','Monte et descend tout le match.','Su e giù tutta la partita.','Läuft das ganze Spiel.'],
 ['per_guard','Cão de guarda','Ball winner','Perro de presa','Récupérateur','Mastino','Zweikämpfer'],['perD_guard','Rouba bolas, intercepta e protege a zaga.','Wins the ball and shields the back line.','Roba balones y protege la defensa.','Récupère et protège la défense.','Recupera palloni e protegge la difesa.','Erobert Bälle, schützt die Abwehr.'],
 ['per_regista','Volante armador','Deep-lying playmaker','Mediocentro organizador','Meneur reculé','Regista','Tiefer Spielmacher'],['perD_regista','Organiza lá de trás com passes precisos.','Dictates play from deep.','Organiza desde atrás.','Organise depuis l\'arrière.','Organizza da dietro.','Lenkt das Spiel von hinten.'],
 ['per_lungs','Pulmão do time','Engine room','Pulmón del equipo','Poumon de l\'équipe','Polmone','Dauerläufer'],['perD_lungs','Fôlego infinito e presença física.','Endless stamina and physical presence.','Fondo infinito y físico.','Endurance infinie et physique.','Fiato infinito e fisico.','Endlose Ausdauer.'],
 ['per_maestro','Maestro','Maestro','Maestro','Maestro','Maestro','Maestro'],['perD_maestro','Visão de jogo e passe que quebra linhas.','Vision and line-breaking passes.','Visión y pases entre líneas.','Vision et passes qui cassent les lignes.','Visione e passaggi filtranti.','Übersicht und Schnittstellenpässe.'],
 ['per_b2b','Box-to-box','Box-to-box','Box-to-box','Box-to-box','Box-to-box','Box-to-Box'],['perD_b2b','Defende, chega na área e chuta de longe.','Defends, arrives in the box and shoots from range.','Defiende, llega y dispara de lejos.','Défend, arrive et frappe de loin.','Difende, si inserisce e tira da fuori.','Verteidigt, kommt mit, schießt aus der Distanz.'],
 ['per_grinder','Carregador de piano','Workhorse','Currante','Travailleur','Faticatore','Arbeiter'],['perD_grinder','Raça, desarmes e trabalho sem bola.','Grit, tackles and off-ball work.','Garra, entradas y trabajo.','Hargne, tacles et travail.','Grinta, contrasti e lavoro.','Biss, Zweikämpfe, Laufarbeit.'],
 ['per_ten','Camisa 10','Classic No. 10','Clásico 10','Numéro 10','Numero 10','Klassische 10'],['perD_ten','Cria jogadas, dribla e dá o último passe.','Creates, dribbles and plays the final pass.','Crea, regatea y da el último pase.','Crée, dribble et fait la dernière passe.','Crea, dribbla e fa l\'ultimo passaggio.','Kreiert, dribbelt, spielt den letzten Pass.'],
 ['per_shadow','Meia artilheiro','Shadow striker','Mediapunta goleador','Neuf et demi','Trequartista goleador','Hängende Spitze'],['perD_shadow','Chega de trás para finalizar.','Arrives late to finish.','Llega desde atrás para rematar.','Arrive lancé pour finir.','Arriva da dietro per segnare.','Kommt aus der Tiefe zum Abschluss.'],
 ['per_trick','Driblador','Trickster','Regateador','Dribbleur','Dribblatore','Trickser'],['perD_trick','Equilíbrio e drible curto em espaço pequeno.','Balance and close control in tight spaces.','Equilibrio y regate en corto.','Équilibre et dribble court.','Equilibrio e dribbling stretto.','Balance und enge Ballführung.'],
 ['per_speedw','Ponta veloz','Speedster','Extremo veloz','Ailier rapide','Ala veloce','Flügelflitzer'],['perD_speedw','Arranca em velocidade e ganha na corrida.','Explosive pace, wins every race.','Arranca y gana en carrera.','Explosif, gagne toutes les courses.','Scatto bruciante.','Explosives Tempo.'],
 ['per_dribw','Ponta driblador','Winger dribbler','Extremo regateador','Ailier dribbleur','Ala dribblatore','Dribbelnder Flügelspieler'],['perD_dribw','Encara o lateral e dribla no um contra um.','Takes on full-backs one-on-one.','Encara y regatea en el uno contra uno.','Provoque et dribble en un-contre-un.','Punta l\'uomo e dribbla.','Sucht das Eins-gegen-eins.'],
 ['per_invw','Ponta goleador','Inside forward','Extremo goleador','Attaquant de côté','Ala goleador','Inverser Flügel'],['perD_invw','Corta para dentro e finaliza.','Cuts inside and shoots.','Recorta hacia dentro y remata.','Repique dans l\'axe et frappe.','Rientra e calcia.','Zieht nach innen und schießt.'],
 ['per_poacher','Matador','Poacher','Killer','Renard des surfaces','Rapace d\'area','Knipser'],['perD_poacher','Vive na área e não perdoa.','Lives in the box and never forgives.','Vive en el área y no perdona.','Vit dans la surface et ne pardonne pas.','Vive in area e non perdona.','Lebt im Strafraum.'],
 ['per_target','Centroavante pivô','Target man','Delantero tanque','Point d\'appui','Centravanti boa','Zielspieler'],['perD_target','Forte, segura a bola e ganha pelo alto.','Strong, holds the ball up and wins in the air.','Fuerte, aguanta y gana por arriba.','Fort, garde le ballon, gagne de la tête.','Forte, protegge palla e vince di testa.','Stark, behauptet Bälle, kopfballstark.'],
 ['per_runner','Atacante de velocidade','Pace striker','Delantero veloz','Attaquant rapide','Attaccante veloce','Tempostürmer'],['perD_runner','Ataca o espaço nas costas da zaga.','Attacks space behind the defence.','Ataca la espalda de la defensa.','Attaque la profondeur.','Attacca la profondità.','Läuft in die Tiefe.'],
 ['per_false9','Falso 9','False 9','Falso 9','Faux 9','Falso nueve','Falsche Neun'],['perD_false9','Recua para criar e abre espaço para os outros.','Drops deep to create and open space.','Baja a crear y abre espacios.','Décroche pour créer.','Arretra per creare spazio.','Lässt sich fallen und kreiert.']].forEach(a=>K(...a));
