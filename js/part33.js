/* ================= PARTE 33: APARÊNCIA REALISTA DE TODOS OS JOGADORES =================
   - Os mais conhecidos têm pele, cabelo, cor do cabelo, barba, olhos e altura escolhidos à mão (looks2.js).
   - Os demais ganham um visual coerente com a origem (nacionalidade ou nome), o tom de pele do elenco, a idade e a posição,
     usando os 106 cabelos 3D e as 104 barbas. Sempre o mesmo visual para o mesmo jogador.
   - Altura e peso para todos: o boneco fica mais alto ou mais baixo na partida e a altura ajuda no jogo aéreo. */
K('htwt','Altura e peso','Height & weight','Altura y peso','Taille et poids','Altezza e peso','Größe & Gewicht');

// ---------- origem ----------
const RG_OF={NORD:['NOR','SUE','DIN','ISL','FIN','FAR'],BRIT:['ING','ESC','GAL','IRL','NIR'],WEU:['ALE','HOL','BEL','AUT','SUI','LUX','FRA'],
 MED:['ESP','ITA','POR','GRE','MLT','CHP','AND'],EEU:['POL','TCH','SVK','HUN','CRO','SER','BOS','SLO','UCR','RUS','ROM','BUL','ALB','MNE','MKD','KOS','GEO','ARM','EST','LET','LIT','BLR','MDA'],
 LAT:['BRA','ARG','URU','COL','CHI','PER','EQU','PAR','VEN','BOL','MEX','CRC','PAN','HON','GUA','SLV','JAM','HAI','CUB','DOM','TRI','CUR','SUR'],NAM:['EUA','CAN'],
 AFR:['SEN','CIV','NIG','GHA','CMR','MLI','RDC','GUI','BFA','GAB','CGO','AFS','CPV','ANG','MOZ','ZAM','ZIM','KEN','UGA','TOG','BEN','GAM','SLE','LBR','GNB','GEQ','TAN','ETI','SUD','MTN','NIA'],
 NAF:['MAR','ALG','TUN','EGI','LBA'],MEA:['TUR','IRA','KSA','CAT','EAU','JOR','IRQ','SIR','LIB','ISR','AZE','UZB','KAZ','OMA','BAH','KUW'],
 EAS:['JAP','COR','CHN','PRK','TAI','VIE','THA','IDN','MAS','PHI'],OCE:['AUS','NZL']};
const RG_N={};for(const k in RG_OF)for(const c of RG_OF[k])RG_N[c]=k;
const RG_LG={pl:'BRIT',ch:'BRIT',ll:'MED',ll2:'MED',de:'WEU',de2:'WEU',it:'MED',it2:'MED',l1:'WEU',l2:'WEU',nl:'WEU',nl2:'WEU',pt:'MED',sel:null,ot:null};
// pistas pelo nome quando não sabemos a nacionalidade
const RG_RX=[[/(sen|son|ström|strom|berg|lund|qvist|gaard|dahl|vik|heim|holm|ø|å|æ)\b/i,'NORD'],[/(ić|ovic|ović|ski|ska|wicz|czyk|enko|ov|ev|č|ž|š|ł|ń)\b|[čžšłńřů]/i,'EEU'],
 [/(oğlu|[ğışç])|\b(yıl|kaya|demir|öz)/i,'MEA'],[/\b(ben|el|al|abd|abdel|mohamed|mohammed|youssef|yassine|hakim|amine|karim|achraf|ismael|hamza|bilal|nayef)\b/i,'NAF'],
 [/\b(diallo|traor[eé]|kon[eé]|tour[eé]|camara|ke[iï]ta|ndiaye|diop|sarr|sow|okafor|mensah|boateng|owusu|adjei|kouassi|kouam[eé]|bamba|ciss[eé]|fofana|doucour[eé]|sangar[eé]|ba|dia|niang|gueye|mbaye|onyeka|ekong|osimhen|nwa|chukwu|oluwa|adebayo|mbappé|mendy|kanté|sissoko)\b/i,'AFR'],
 [/\b(kim|lee|park|son|hwang|jeong|cho|seol|yang|kang|takumi|takefusa|kaoru|ritsu|daichi|ko|ayase|hiroki|wataru|junya|kyogo|daizen|yuki|kenta|shota|takuma|yuto|sota)\b|(moto|yama|mura|kawa|saki|naka)\b/i,'EAS'],
 [/(ão|inho|ões|eira)\b|\b(silva|santos|souza|oliveira|pereira|costa|ferreira|almeida|carvalho|gonçalves|rodrigues)\b/i,'LAT'],
 [/(ez|ñ)\b|\b(garcía|martín|fernández|lópez|sánchez|pérez|gómez|díaz|ruiz|moreno|navarro)\b/i,'MED'],[/(ini|etti|elli|one|acci|ucci|olo|ino|esco)\b/i,'MED'],
 [/\bvan\b|\bde\b [a-z]|(sma|stra|ink|huis|dijk|ijn)\b/i,'WEU'],[/(mann|ner|tz|sch|ß|ü|ö|ä)/i,'WEU'],[/(eau|ois|ier|aux|ault)\b/i,'WEU']];
function rgOf(p,grp){if(p.nat&&RG_N[p.nat])return RG_N[p.nat];const n=p.n||'';for(const[rx,r]of RG_RX)if(rx.test(n))return r;return RG_LG[grp]||'WEU'}

// ---------- sorteio estável ----------
const lkR=(h,k)=>((Math.imul(h^(k*2654435761),2246822519)>>>0)%100000)/100000;
const lkPick=(h,k,a)=>a[Math.floor(lkR(h,k)*a.length)%a.length];
function lkW(h,k,list){let s=0;for(const[,w]of list)s+=w;let x=lkR(h,k)*s;for(const[v,w]of list){if((x-=w)<=0)return v}return list[list.length-1][0]}
const lkN=(h,k)=>(lkR(h,k)+lkR(h,k+1)+lkR(h,k+2)-1.5)/.5;// ~normal (-3..3)

// ---------- altura ----------
const HT_POS={GK:190,CB:188,LB:178,RB:178,DM:182,CM:180,AM:177,LW:176,RW:176,ST:184};
const HT_RG={NORD:2.5,BRIT:.5,WEU:1.5,MED:-1,EEU:1.5,LAT:-1.5,NAM:.5,AFR:.5,NAF:0,MEA:-1,EAS:-2.5,OCE:1};
const HT_NAT={HOL:2,SER:1.5,BOS:1.5,CRO:1,MNE:2,DIN:.5,ISL:.5,ESP:-.5,MEX:-1.5,JAP:-.5,SEN:1,ARG:.5,ITA:.5};
function lkHeight(p,rg,h){const base=HT_POS[p.pos]||181,off=(HT_RG[rg]||0)+(HT_NAT[p.nat]||0),sd=p.pos==='GK'?4:5.2;return clamp(Math.round(base+off+lkN(h,40)*sd),160,204)}
function lkWeight(p,ht,h){const bmi=(p.pos==='GK'||p.pos==='CB'||p.pos==='ST'?23.6:22.9)+lkN(h,44)*.9;return clamp(Math.round(bmi*(ht/100)*(ht/100)),55,102)}

// ---------- visual gerado ----------
const UP_HS={0:[48,50,98,64],1:[46,47,49],3:[86,87],4:[72,71],5:[81,84],6:[53,54],7:[61,60],8:[69,67],9:[91,93],10:[89],11:[84,83],12:[49,54],13:[66,98],14:[50,98],15:[67,68],16:[56,57],
 17:[64],18:[62],19:[87],20:[79],21:[77],22:[92],23:[31,34],24:[97],25:[47],27:[51],28:[104],29:[85]};
const UP_BD={1:[47,48],2:[74,80],3:[30],4:[27,14],5:[88],6:[31],7:[48,49],8:[59,58],9:[62,61],10:[75,86],11:[38],12:[54],13:[50]};
function lkGen(p,grp){const b=p._b0||{sk:p.sk|0,hc:p.hc|0,hs:p.hs|0,bd:p.bd|0},h=nameHash((p.n||'x')+'|lk2'),rg=rgOf(p,grp),age=p.age||25;
 // pele: o tom do elenco, com nuances da origem
 let sk=b.sk|0;if(sk===0)sk=(rg==='NORD'||rg==='BRIT')?(lkR(h,1)<.55?6:0):rg==='EEU'||rg==='WEU'?(lkR(h,1)<.28?6:0):rg==='MED'||rg==='LAT'||rg==='MEA'?(lkR(h,1)<.5?1:0):0;
 else if(sk===1&&(rg==='MED'||rg==='LAT'||rg==='MEA'||rg==='NAF'))sk=lkR(h,1)<.35?2:1;
 else if(sk===5&&(rg==='AFR')&&lkR(h,1)<.4)sk=7;
 else if(sk===4&&lkR(h,1)<.2)sk=lkR(h,2)<.5?3:5;
 const dark=sk>=4&&sk!==6,mix=sk===3,eas=rg==='EAS';
 // cor do cabelo
 let hc=b.hc|0;if(dark||eas)hc=hc<=2?(lkR(h,3)<.35?9:0):hc;
 else hc={0:lkPick(h,3,[0,0,10]),1:lkPick(h,3,[1,1,10,2]),2:lkPick(h,3,[2,11,2,12]),3:lkPick(h,3,[3,13,14,12]),4:lkPick(h,3,[7,4,15,16]),5:lkPick(h,3,[5,18]),6:lkPick(h,3,[6,14,13])}[hc]??hc;
 if(!dark&&age>=34&&lkR(h,4)<.3)hc=lkR(h,5)<.5?5:18;
 // cabelo: tipo de fio + estilo do elenco + idade
 let hs;const bs=b.hs|0,young=age<=22,old=age>=31;
 if(dark){const fam={0:[[47,4],[68,5],[67,4],[46,3],[76,2],[72,2],[49,1],[75,.4],[77,1]],1:[[47,5],[46,4],[76,1],[2,.4]],2:[[46,3],[47,2],[2,2]],3:[[85,3],[80,2],[82,1]],4:[[72,3],[71,2],[73,2],[74,1],[105,.3]],
   5:[[83,3],[84,3],[85,2],[77,2],[78,1],[79,1.4],[81,1],[39,.6]],6:[[68,3],[74,2],[77,2],[60,.5]]}[bs]||[[47,4],[68,4],[67,3]];hs=lkW(h,6,fam);if(young&&lkR(h,7)<.14)hs=lkPick(h,8,[38,39,40,41,102,59])}
 else if(mix){const fam={0:[[67,4],[68,3],[47,3],[50,2],[98,2],[69,2],[54,1]],1:[[47,4],[46,3],[49,2]],2:[[46,3],[2,2]],3:[[86,2],[87,2],[85,1]],4:[[69,3],[72,2],[67,2]],5:[[83,2],[84,2],[77,2]],6:[[54,3],[53,2],[68,2]]}[bs]||[[67,3],[50,2]];hs=lkW(h,6,fam)}
 else if(eas)hs=lkW(h,6,[[98,5],[64,3],[62,2],[50,2],[53,1],[97,1],[66,1],[48,1]]);
 else{const fam={0:[[50,4],[98,4],[64,3],[48,3],[54,2],[53,2],[56,1.5],[57,1.5],[96,1.4],[62,1.2],[52,1],[97,1],[49,1],[34,.6],[31,.6]],1:[[46,4],[48,4],[49,3],[47,2]],2:[[46,3],[26,2],[2,2]],
   3:[[86,3],[87,2],[88,1],[89,1]],4:[[69,3],[70,2],[67,2],[101,1]],5:[[84,2],[83,2],[85,1]],6:[[53,3],[54,2],[55,1],[57,2],[60,.6]]}[bs]||[[50,3],[98,3]];hs=lkW(h,6,fam);
  if(bs===0&&age>=20&&age<=31&&lkR(h,9)<.04)hs=lkPick(h,10,[91,92,93,63,94,90]);if(bs===0&&young&&lkR(h,11)<.12)hs=lkPick(h,12,[30,31,32,33,34,37,43,45,62,69,101]);
  if(old&&(bs===0||bs===1)&&lkR(h,13)<.3)hs=lkR(h,14)<.6?26:46}
 // barba
 const bb=b.bd|0;let bd;
 if(bb===0)bd=age<21?(lkR(h,15)<.85?0:46):age<26?lkW(h,15,[[0,5],[46,3],[47,2],[50,.4]]):lkW(h,15,[[0,3.5],[46,2],[47,2.5],[48,2],[49,1],[59,1],[64,.8],[50,.5],[54,.3]]);
 else if(bb===1)bd=lkW(h,15,[[47,3],[48,3],[49,2],[53,1.5],[59,2],[64,1.5],[61,1],[62,.8],[50,.8],[51,.6],[60,.6],[30,.4],[36,.4],[31,.3],[42,.3]]);
 else bd=lkW(h,15,[[74,4],[59,3],[58,2],[80,2],[75,1.5],[61,1.5],[86,1],[60,1],[82,.8],[77,.6],[65,.6],[78,.4],[88,.2],[36,.5]]);
 if((rg==='MEA'||rg==='NAF')&&bd===0&&age>=24&&lkR(h,16)<.45)bd=lkPick(h,17,[59,74,49,61]);
 // olhos
 const e=lkR(h,18);let ey;
 if(dark||eas)ey=0;else if(mix)ey=e<.7?0:e<.92?1:2;
 else if(rg==='NORD')ey=e<.48?4:e<.6?5:e<.72?3:e<.84?2:e<.94?1:0;
 else if(rg==='BRIT'||rg==='WEU'||rg==='EEU'||rg==='NAM'||rg==='OCE')ey=e<.36?4:e<.44?5:e<.56?3:e<.7?2:e<.86?1:0;
 else ey=e<.38?0:e<.68?1:e<.84?2:e<.93?3:4;
 if(hc===7||hc===16||hc===15)ey=e<.55?4:e<.8?3:2;
 const ht=lkHeight(p,rg,h);return{sk,hs,hc,bd,ey,ht,wt:lkWeight(p,ht,h),rg}}
// jogadores que já tinham visual escolhido: troca só o desenho pelos equivalentes 3D
function lkUp(p,grp){const h=nameHash((p.n||'x')+'|up'),o={sk:p.sk|0,hc:p.hc|0,ey:p.ey|0},rg=rgOf(p,grp);
 const H=UP_HS[p.hs|0];o.hs=H?lkPick(h,1,H):p.hs|0;const B=UP_BD[p.bd|0];o.bd=B?lkPick(h,2,B):p.bd|0;o.ht=lkHeight(p,rg,nameHash((p.n||'x')+'|lk2'));o.wt=lkWeight(p,o.ht,h);return o}
function lkApply(p,grp){let L;const a=APPEAR3[p.n];
 if(a){const v=a.split(' ').map(Number);L={sk:v[0],hs:v[1],hc:v[2],bd:v[3],ey:v[4],ht:v[5]};L.wt=lkWeight(p,L.ht,nameHash(p.n+'|lk2'))}
 else if(APPEAR[p.n])L=lkUp(p,grp);else L=lkGen(p,grp);
 if(L.hs>=N_HSX)L.hs=50;if(L.bd>=N_BDX)L.bd=0;
 p.sk=L.sk;p.hs=L.hs;p.hc=L.hc;p.bd=L.bd;p.ey=L.ey;p.ht=L.ht;p.wt=L.wt;p._lk2=1}
(function(){const grpOf={};for(const T of TEAMS)grpOf[T.s]=T.g;for(const p of PDB){try{lkApply(p,grpOf[p.code])}catch(e){}}})();
// jovens da base (gerados durante a carreira): ganham visual novo na primeira vez que aparecem
{const _pb=pbase;pbase=function(w,id){const b=_pb(w,id);if(b&&b.yth&&!b._lk2&&id!=='me'){try{if(!b._b0)b._b0={sk:b.sk|0,hc:b.hc|0,hs:b.hs|0,bd:b.bd|0};lkApply(b,TEAMS.find(x=>x.s===b.code)?.g)}catch(e){}}return b}}

// ---------- altura na partida ----------
{const _pc=pcard;pcard=function(w,id){const c=_pc(w,id);try{const b=pbase(w,id);if(b){if(b.ht)c.ht=b.ht;if(b.wt)c.wt=b.wt;if(id==='me'&&typeof PCF!=='undefined'){}}}catch(e){}return c}}
function lkPH(p){if(p.ht)return p.ht;const b=typeof p.pid==='number'&&PDB[p.pid]&&PDB[p.pid].n===p.nm?PDB[p.pid]:null;if(b&&b.ht){p.ht=b.ht;p.wt=b.wt;return p.ht}
 const h=nameHash((p.nm||'#'+p.num)+'|lk2');p.ht=lkHeight({pos:p.pos||'CM',nat:null},'WEU',h);p.wt=lkWeight({pos:p.pos},p.ht,h);return p.ht}
{const _nm=newMatch;newMatch=function(t0,t1,opt={}){const m=_nm(t0,t1,opt);try{for(let t=0;t<2;t++){const lu=opt['lu'+t];for(const p of m.tp[t]){const c=lu&&(lu.find(x=>x&&x.id!=null&&x.id===p.pid)||lu[p.i]);
  if(c&&c.ht){p.ht=c.ht;p.wt=c.wt}lkPH(p);if(p.pid!=='me')p.aer=(p.aer||70)+(p.ht-182)*.35}}}catch(e){}return m}}
// o boneco cresce ou encolhe a partir dos pés (o jogador criado já tem o corpo próprio)
{const _dm=drawMan;drawMan=function(p,kit,sx,sy,k,dirO){if(!p||p.pid==='me'||p.role===9||p.actor||!p.ht)return _dm(p,kit,sx,sy,k,dirO);
 const hs=clamp(p.ht/182,.9,1.11),bmi=(p.wt||75)/((p.ht/100)*(p.ht/100)),ws=clamp(1+(bmi-23)*.025,.94,1.08);if(Math.abs(hs-1)<.01&&Math.abs(ws-1)<.01)return _dm(p,kit,sx,sy,k,dirO);
 ctx.save();ctx.translate(sx,sy);ctx.scale(ws,hs);ctx.translate(-sx,-sy);try{return _dm(p,kit,sx,sy,k,dirO)}finally{ctx.restore()}}}

// ---------- altura e peso no perfil ----------
{const _ps=profileScreen;profileScreen=function(id,...a){const r=_ps(id,...a);try{if(id==='me')return r;const w=hctx().w,b=pbase(w,id);if(!b||!b.ht)return r;
 const rows=document.querySelectorAll('#ui .pfr');if(!rows.length||[...rows].some(x=>x.dataset.ht))return r;const ref=rows[1]||rows[0];
 ref.insertAdjacentHTML('afterend',`<div class="pfr" data-ht="1"><small>${t('htwt')}</small><b>${(b.ht/100).toFixed(2).replace('.',S.lang==='en'?'.':',')} m · ${b.wt} kg</b></div>`)}catch(e){}return r}}
