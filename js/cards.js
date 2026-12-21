// SoccerGame — atributos detalhados (até 99), cartinhas (bronze, prata, ouro, preto épico) e perfil do jogador
/* ================= ATRIBUTOS ================= */
const ATTR_GROUPS={pac:['acc','spr'],sho:['fin','shp','lsh','pen','fkc'],pas:['spa','lpa','crs','vis'],dri:['dri','ctl','agi','bal'],def:['mrk','tck','sld','itc'],phy:['str','stm','jmp','agr']};
const GK_GROUPS={div:['gdv'],han:['ghn'],kic:['gkc'],ref:['grf'],spd:['acc','spr'],gps:['gpo']};
// diferença de cada grupo para o overall, por posição
const ATTR_PROF={
 ST:{pac:2,sho:7,pas:-9,dri:2,def:-36,phy:1},LW:{pac:9,sho:-2,pas:-3,dri:7,def:-38,phy:-12},RW:{pac:9,sho:-2,pas:-3,dri:7,def:-38,phy:-12},
 AM:{pac:0,sho:0,pas:6,dri:7,def:-30,phy:-13},CM:{pac:-6,sho:-5,pas:6,dri:1,def:-6,phy:-1},DM:{pac:-9,sho:-13,pas:1,dri:-6,def:4,phy:4},
 CB:{pac:-11,sho:-32,pas:-13,dri:-19,def:6,phy:5},LB:{pac:5,sho:-21,pas:-4,dri:-4,def:1,phy:-5},RB:{pac:5,sho:-21,pas:-4,dri:-4,def:1,phy:-5},
 GK:{div:1,han:-1,kic:-13,ref:3,spd:-30,gps:0}};
// pequenas diferenças dentro do grupo (ex.: centroavante finaliza melhor do que chuta de longe)
const ATTR_FINE={fin:3,shp:1,lsh:-4,pen:-3,fkc:-7,spa:2,lpa:-2,crs:-3,vis:0,dri:1,ctl:2,agi:-1,bal:-3,mrk:0,tck:1,sld:-4,itc:1,str:0,stm:1,jmp:-2,agr:-4};
const ATTR_POSF={LW:{crs:7,fin:-3,fkc:3},RW:{crs:7,fin:-3,fkc:3},LB:{crs:9,stm:5},RB:{crs:9,stm:5},CB:{jmp:8,str:6,sld:4},ST:{fin:3,jmp:2},CM:{vis:3,stm:4},AM:{vis:6,lsh:4,fkc:6},DM:{itc:5,stm:3}};
function attrHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
// atributos de um jogador do mundo: id da base ou 'me'
function pAttrs(w,id){const b=pbase(w,id),d=w.pl[id];return attrsCore(b.n,b.pos||'CM',d?d.o:(b.ovr||70),d?d.a:(b.age||25),id==='me'&&d?d.tb:null)}
function attrsCore(name,pos,o,age,tb){const gk=pos==='GK';
 const key=(name||'x')+'|'+pos,h=attrHash(key),R=k=>(((h>>>(k%27))^(h*(k+7)))>>>0)%1000/1000-.5;
 const prof=ATTR_PROF[pos]||ATTR_PROF.CM,G=gk?GK_GROUPS:ATTR_GROUPS,out={},face={};let k=0;
 const ageP=age<=23?4:age<=27?2:age<=30?-1:age<=33?-5:-9;// juventude dá arrancada, idade tira
 // estilo do jogador: um grupo forte e um mais fraco, para nem todos serem iguais
 const gk_=Object.keys(G),hi=gk_[h%gk_.length],lo=gk_[(h>>>5)%gk_.length];
 for(const g of gk_){let base=o+(prof[g]||0)+(g===hi?4:0)-(g===lo&&lo!==hi?4:0);if(g==='pac'||g==='spd')base+=ageP;if(g==='phy'&&age>=30)base+=2;
  const vals=[];for(const a of G[g]){let v=base+(ATTR_FINE[a]||0)+((ATTR_POSF[pos]||{})[a]||0)+R(k++)*(a==='fkc'||a==='pen'?20:9);
   if(tb&&tb[a])v+=tb[a];out[a]=clamp(Math.round(v),18,99);vals.push(out[a])}
  face[g]=clamp(Math.round(vals.reduce((x,y)=>x+y,0)/vals.length),18,99)}
 // atributos de goleiro para jogadores de linha (e vice-versa) ficam baixos, só para a lista completa
 return{a:out,face,gk}}
const FACE_KEYS=['pac','sho','pas','dri','def','phy'],GK_FACE=['div','han','kic','ref','spd','gps'];
/* ================= POSIÇÕES QUE SABE JOGAR ================= */
const POS_ALT={GK:[],CB:['DM','RB','LB'],LB:['LW','CB','CM'],RB:['RW','CB','CM'],DM:['CM','CB'],CM:['DM','AM'],AM:['CM','ST','LW','RW'],LW:['RW','AM','ST','LB'],RW:['LW','AM','ST','RB'],ST:['AM','LW','RW']};
function pPositions(w,id){const b=pbase(w,id),pos=b.pos||'CM',h=attrHash((b.n||'')+'#'),alt=POS_ALT[pos]||[],n=pos==='GK'?0:1+(h%2);
 const out=[pos];for(let i=0;i<alt.length&&out.length<1+n;i++){const c=alt[(h>>>(i*3))%alt.length];if(!out.includes(c))out.push(c)}return out}
/* ================= NACIONALIDADE ================= */
let NAT_REV=null;
function pNat(w,id){const b=pbase(w,id);if(b.nat)return b.nat;
 if(!NAT_REV){NAT_REV={};if(typeof NAT_PL!=='undefined')for(const c in NAT_PL)for(const n of NAT_PL[c])NAT_REV[n]=c;
  if(typeof WC_SQ!=='undefined')for(const c in WC_SQ)for(const row of WC_SQ[c].split(';')){const n=row.split('|')[0];if(n&&!NAT_REV[n])NAT_REV[n]=c}}
 return NAT_REV[b.n]||null}
/* ================= CARTINHA ================= */
function cardTier(o){return o>=86?'epic':o>=76?'gold':o>=66?'silver':'bronze'}
function surname(n){const p=String(n||'').trim().split(' ');return p.length>1&&p[p.length-1].length<=2?p.slice(-2).join(' '):p[p.length-1]}
// cartinha estilo FUT: overall e posição no alto, jogador com o número pequeno ao lado, nome e os 6 atributos
function fifaCard(w,id,o={}){const b=pbase(w,id),d=w.pl[id],ov=Math.floor(d.o),A=pAttrs(w,id),tier=cardTier(ov),T=TEAMS[d.c],nat=pNat(w,id);
 const look=plook(w,id),kit={c1:T.c1,c2:T.c2,s:T.s,logo:T.logo,kit:T.kit};
 const keys=A.gk?GK_FACE:FACE_KEYS,st=keys.map(k=>`<span><b>${A.face[k]}</b><i>${t('f_'+k)}</i></span>`).join('');
 const nT=nat?TEAMS[natIdx(nat)]:null,flag=nT&&nT.logo?`<img src="logos/${nT.logo}.png" alt="">`:nat&&NAT_FLAG[nat]?`<span class="flg">${FLAGS[NAT_FLAG[nat]]}</span>`:'';
 return`<div class="fcard t-${tier} ${o.cls||''}" ${o.act?`data-act="${o.act}" data-v="${id}"`:''}><div class="fc-in">
  <div class="fc-l"><b class="fc-ov">${ov}</b><span class="fc-ps">${posS(b.pos)}</span>${flag?`<span class="fc-fl">${flag}</span>`:''}${T.logo?`<span class="fc-cl"><img src="logos/${T.logo}.png" alt=""></span>`:''}</div>
  <div class="fc-fig">${figureSVG(look,kit,{crop:true})}<span class="fc-num">${d.n}</span></div>
  <div class="fc-nm">${esc(surname(b.n))}</div><div class="fc-st">${st}</div></div></div>`}
/* ================= PERFIL ================= */
const ATTR_ORDER_GK=['gdv','ghn','gkc','grf','gpo','acc','spr'];
function attrCol(v){return v>=85?'#1fd17a':v>=75?'#9be15d':v>=65?'#f2c94c':v>=50?'#f2994a':'#eb5757'}
function profileScreen(id,back){const w=hctx().w,b=pbase(w,id),d=w.pl[id],A=pAttrs(w,id),nat=pNat(w,id),T=TEAMS[d.c];
 const ps=pPositions(w,id).map((p,i)=>`<span class="ppos ${i?'':'main'}">${posS(p)}</span>`).join('');
 const info=[[t('nationality'),nat?natLbl(nat):'—'],[t('ageS'),t('age',d.a)],[t('club'),`${chip(T)} ${tn(d.c)}`],[t('positionsT'),`<span class="ppl">${ps}</span>`],[t('shirt'),'#'+d.n],[t('value'),money(pvalue(w,id))]]
  .map(([k,v])=>`<div class="pfr"><small>${k}</small><b>${v}</b></div>`).join('');
 const grp=A.gk?[['gk',ATTR_ORDER_GK]]:Object.entries(ATTR_GROUPS);
 const attrs=grp.map(([g,ks])=>`<div class="pag"><h4>${t(A.gk?'f_gkAll':'g_'+g)}${A.gk?'':` <b style="color:${attrCol(A.face[g])}">${A.face[g]}</b>`}</h4>${ks.map(k=>`<div class="pat"><span>${t('a_'+k)}</span><i><u style="width:${A.a[k]}%;background:${attrCol(A.a[k])}"></u></i><b style="color:${attrCol(A.a[k])}">${A.a[k]}</b></div>`).join('')}</div>`).join('');
 RER=()=>profileScreen(id,back);
 scr(layout({title:esc(b.n),back:back||'hback',stage:'pfst',body:`<div class="pfl">${fifaCard(w,id)}</div><div class="pfm">${pnl(null,`<div class="pfn"><b>${esc(b.n)}</b><small>${t('tier_'+cardTier(Math.floor(d.o)))}</small></div>${info}`,{cls:'pfi'})}${pnl(t('attrs'),`<div class="pags">${attrs}</div>`,{cls:'pfa grow'})}</div>`+
  (HB.k==='mc'&&d.c===mc.lg.team?`<div class="pfx">${btn((mc.xi||pickXI(w,mc.lg.team,mc.form)).includes(id)?t('xiOut'):t('xiIn'),'xit',{v:id})}</div>`:'')}),{cls:'sub'})}
ACT.pprof=v=>profileScreen(v==='me'?'me':+v);
/* ================= LIGAÇÕES NAS TELAS EXISTENTES ================= */
// elenco: tocar no jogador abre o perfil (no modo técnico, titular/reserva fica dentro do perfil)
{const _sq=TABF.squad;TABF.squad=C=>{const{w,club,k}=C;if(k==='mc'){const r=_sq(C);r.b=r.b.replace(/data-act="xit"/g,'data-act="pprof"');return r}
  const ids=clubIds(w,club).slice().sort((a,b)=>POS_LINE[pbase(w,a).pos]-POS_LINE[pbase(w,b).pos]||w.pl[b].o-w.pl[a].o);let i=0;
  const _l=lrow;lrow=function(cells,o={}){const id=ids[i++];return _l(cells,id!=null&&!o.act?{...o,act:'pprof',v:id}:o)};
  try{return _sq(C)}finally{lrow=_l}}}
// aba "Eu": cartinha no lugar do cartão simples
TABF.me=C=>{const w=C.w,d=w.pl.me;
 const left=pnl(t('tab_me'),`<div class="mecard">${fifaCard(w,'me',{cls:'sm',act:'pprof'})}<div class="mecol">${proCard(w)}${ccBar()}<p class="note ccnote">${t('ccRule')}</p></div></div>`+statsRow(d.s),{cls:'grow'});
 const right=pnl(t('lastRatings'),`<div class="bars">${d.l.map(r=>`<i style="height:${clamp((r-3)/7*100,6,100)}%" class="${r>=7.5?'up':r<6?'dn':''}"><small>${r.toFixed(1)}</small></i>`).join('')||`<p class="note">${t('noGames')}</p>`}</div>
  <div class="bgrid st1">${btn(t('shirt')+' #'+d.n,'numPick',{sub:t('changeNum'),chev:true})}${btn(t('editPlayer'),'pcEdit',{sub:t('editSub'),chev:true})}</div>`,{cls:'grow'});
 return{st:'g2',b:left+right}};
// i18n
[['club','Clube','Club','Club','Club','Club','Verein'],['positionsT','Posições','Positions','Posiciones','Postes','Ruoli','Positionen'],
 ['attrs','Atributos','Attributes','Atributos','Attributs','Attributi','Attribute'],['xiIn','Colocar entre os titulares','Add to starting XI','Poner de titular','Mettre titulaire','Mettere titolare','In die Startelf'],
 ['xiOut','Tirar dos titulares','Remove from starting XI','Quitar de titular','Retirer des titulaires','Togliere dai titolari','Aus der Startelf'],
 ['tier_bronze','Carta bronze','Bronze card','Carta bronce','Carte bronze','Carta bronzo','Bronzekarte'],['tier_silver','Carta prata','Silver card','Carta plata','Carte argent','Carta argento','Silberkarte'],
 ['tier_gold','Carta ouro','Gold card','Carta oro','Carte or','Carta oro','Goldkarte'],['tier_epic','Carta preta épica','Epic black card','Carta negra épica','Carte noire épique','Carta nera epica','Epische schwarze Karte'],
 ['f_pac','RIT','PAC','RIT','VIT','VEL','TEM'],['f_sho','FIN','SHO','TIR','TIR','TIR','SCH'],['f_pas','PAS','PAS','PAS','PAS','PAS','PAS'],['f_dri','DRI','DRI','REG','DRI','DRI','DRI'],
 ['f_def','DEF','DEF','DEF','DEF','DIF','DEF'],['f_phy','FÍS','PHY','FÍS','PHY','FIS','PHY'],['f_div','ELA','DIV','EST','PLO','TUF','HEC'],['f_han','MAN','HAN','PAR','PAR','PRE','BAL'],
 ['f_kic','CHU','KIC','SAQ','DÉG','RIN','ABS'],['f_ref','REF','REF','REF','RÉF','RIF','REF'],['f_spd','VEL','SPD','VEL','VIT','VEL','TEM'],['f_gps','POS','POS','POS','PLA','POS','STE'],
 ['f_gkAll','Goleiro','Goalkeeping','Portero','Gardien','Portiere','Torwart'],
 ['g_pac','Ritmo','Pace','Ritmo','Vitesse','Velocità','Tempo'],['g_sho','Finalização','Shooting','Tiro','Tir','Tiro','Schuss'],['g_pas','Passe','Passing','Pase','Passes','Passaggio','Pass'],
 ['g_dri','Drible','Dribbling','Regate','Dribble','Dribbling','Dribbling'],['g_def','Defesa','Defending','Defensa','Défense','Difesa','Verteidigung'],['g_phy','Físico','Physical','Físico','Physique','Fisico','Physis'],
 ['a_acc','Aceleração','Acceleration','Aceleración','Accélération','Accelerazione','Antritt'],['a_spr','Velocidade','Sprint speed','Velocidad','Vitesse','Velocità','Sprinttempo'],
 ['a_fin','Finalização','Finishing','Definición','Finition','Finalizzazione','Abschluss'],['a_shp','Força do chute','Shot power','Potencia','Puissance','Potenza','Schusskraft'],
 ['a_lsh','Chute de longe','Long shots','Tiros lejanos','Tirs de loin','Tiri da lontano','Fernschüsse'],['a_pen','Pênaltis','Penalties','Penaltis','Penaltys','Rigori','Elfmeter'],
 ['a_spa','Passe curto','Short passing','Pase corto','Passes courtes','Passaggio corto','Kurzpass'],['a_lpa','Passe longo','Long passing','Pase largo','Passes longues','Passaggio lungo','Langer Pass'],
 ['a_crs','Cruzamento','Crossing','Centros','Centres','Cross','Flanken'],['a_vis','Visão de jogo','Vision','Visión','Vision','Visione','Übersicht'],
 ['a_dri','Drible','Dribbling','Regate','Dribble','Dribbling','Dribbling'],['a_ctl','Controle de bola','Ball control','Control','Contrôle','Controllo','Ballkontrolle'],
 ['a_agi','Agilidade','Agility','Agilidad','Agilité','Agilità','Beweglichkeit'],['a_bal','Equilíbrio','Balance','Equilibrio','Équilibre','Equilibrio','Balance'],
 ['a_mrk','Marcação','Marking','Marcaje','Marquage','Marcatura','Manndeckung'],['a_tck','Desarme','Standing tackle','Entrada','Tacle debout','Contrasto','Zweikampf'],
 ['a_sld','Carrinho','Sliding tackle','Entrada en plancha','Tacle glissé','Scivolata','Grätsche'],['a_itc','Interceptação','Interceptions','Intercepciones','Interceptions','Intercetti','Abfangen'],
 ['a_str','Força','Strength','Fuerza','Force','Forza','Stärke'],['a_stm','Fôlego','Stamina','Resistencia','Endurance','Resistenza','Ausdauer'],
 ['a_jmp','Impulsão','Jumping','Salto','Détente','Elevazione','Sprungkraft'],['a_agr','Agressividade','Aggression','Agresividad','Agressivité','Aggressività','Aggressivität'],
 ['a_gdv','Elasticidade','Diving','Estirada','Plongeon','Tuffo','Hechten'],['a_ghn','Manejo','Handling','Paradas','Prise de balle','Presa','Ballsicherheit'],
 ['a_gkc','Reposição','Kicking','Saque','Dégagement','Rinvio','Abstoß'],['a_grf','Reflexos','Reflexes','Reflejos','Réflexes','Riflessi','Reflexe'],['a_gpo','Posicionamento','Positioning','Colocación','Placement','Piazzamento','Stellungsspiel']].forEach(a=>K(...a));

/* ================= ATRIBUTOS NA PARTIDA ================= */
// cada atributo vira uma capacidade em campo
const atErr=v=>clamp(1.35-(v-60)*.014,.5,1.4);
function applyAttrs(p){if(!p||p.role===9)return;const A=attrsCore(p.nm||('#'+p.num),p.pos||'CM',p.o||70,p.age||26,null),a=A.a;
 if(A.gk){p.gkv=Math.round(.4*a.gdv+.35*a.grf+.25*a.gpo);p.pas=atErr(a.gkc);p.pac=a.spr;p.acl=a.acc}
 else{p.pac=a.spr;p.acl=a.acc;p.sta=a.stm;
  p.pas=atErr(.6*a.spa+.25*a.lpa+.15*a.vis);p.acc=atErr(.7*a.fin+.3*a.lsh);p.shp=a.shp;p.tq=clamp((a.dri-58)/32,0,1);
  p.tkv=Math.round(.55*a.tck+.15*a.mrk+.2*a.str+.1*a.itc);p.drv=Math.round(.5*a.dri+.25*a.ctl+.15*a.bal+.1*a.str);
  p.agf=clamp(.55+a.agr/140,.6,1.35);p.pen=a.pen;p.fkc=a.fkc;p.crs=a.crs}
 p.spd=(.78+p.pac*.0028)*(.99+rnd()*.02);p.accK=3.4+p.acl*.052}
{const _nmA=newMatch;newMatch=function(t0,t1,opt={}){const m=_nmA(t0,t1,opt);for(const p of m.players)applyAttrs(p);return m}}
{const _sw=swapIn;swapIn=function(p,c){_sw(p,c);applyAttrs(p)}}
// força do chute pelo atributo
{const _kA=kickAt;kickAt=function(p,tx,ty,sp,vz,err,kind){if(kind==='shot'&&p&&p.shp)sp*=.84+p.shp*.0021;return _kA(p,tx,ty,sp,vz,err,kind)}}
K('a_fkc','Cobrança de falta','Free kicks','Tiros libres','Coups francs','Punizioni','Freistöße');
