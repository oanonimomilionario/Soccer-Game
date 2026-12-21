// SoccerGame — clubes da Europa League e da Conference League sem liga no jogo (entram em "Outros")
// Alguns nomes conhecidos por clube; o restante do elenco é gerado com nomes do país.
// Formato dos jogadores: "Nome|posição|número|overall|idade|aparência|seleção"
const EU_TEAMS=[
 {s:'SLB',n:'Benfica',c1:'#e30613',c2:'#ffffff',a1:'#111111',a2:'#e30613',r:80,logo:'sl-benfica',y:'pt'},
 {s:'SCB',n:'Braga',c1:'#e2001a',c2:'#ffffff',a1:'#f4f4f4',a2:'#e2001a',r:75,logo:'sc-braga',y:'pt'},
 {s:'TRR',n:'Torreense',c1:'#e30613',c2:'#111111',a1:'#f4f4f4',a2:'#e30613',r:66,logo:'scu-torreense',y:'pt'},
 {s:'CLT',n:'Celtic',c1:'#018749',c2:'#ffffff',a1:'#111111',a2:'#f4c300',r:76,logo:'celtic',y:'sco',kp:'hoops'},
 {s:'HEA',n:'Hearts',c1:'#7a1b2e',c2:'#ffffff',a1:'#f4f4f4',a2:'#7a1b2e',r:69,logo:'heart-of-midlothian',y:'sco'},
 {s:'OLP',n:'Olympiacos',c1:'#e30613',c2:'#ffffff',a1:'#f4f4f4',a2:'#e30613',r:77,logo:'olympiacos',y:'gr',kp:'vstripes'},
 {s:'PAO',n:'Panathinaikos',c1:'#007a3d',c2:'#ffffff',a1:'#f4f4f4',a2:'#007a3d',r:73,logo:'panathinaikos',y:'gr'},
 {s:'OFI',n:'OFI Creta',c1:'#111111',c2:'#ffffff',a1:'#f4f4f4',a2:'#111111',r:66,logo:'ofi-crete',y:'gr'},
 {s:'BJK',n:'Beşiktaş',c1:'#111111',c2:'#ffffff',a1:'#f4f4f4',a2:'#111111',r:77,logo:'besiktas',y:'tr'},
 {s:'TS',n:'Trabzonspor',c1:'#7b1e3a',c2:'#5bb4e5',a1:'#f4f4f4',a2:'#7b1e3a',r:74,logo:'trabzonspor',y:'tr'},
 {s:'AND',n:'Anderlecht',c1:'#4b2f8f',c2:'#ffffff',a1:'#f4f4f4',a2:'#4b2f8f',r:73,logo:'rsc-anderlecht',y:'be'},
 {s:'USG',n:'Union Saint-Gilloise',c1:'#ffd100',c2:'#1d4e9e',a1:'#1d4e9e',a2:'#ffd100',r:75,logo:'union-saint-gilloise',y:'be'},
 {s:'GNT',n:'Gent',c1:'#0057a8',c2:'#ffffff',a1:'#f4f4f4',a2:'#0057a8',r:71,logo:'kaa-gent',y:'be'},
 {s:'STV',n:'Sint-Truiden',c1:'#ffd200',c2:'#0b2a5b',a1:'#0b2a5b',a2:'#ffd200',r:68,logo:'sint-truiden',y:'be'},
 {s:'RBS',n:'Red Bull Salzburg',c1:'#f4f4f4',c2:'#d6001c',a1:'#0c2043',a2:'#d6001c',r:75,logo:'red-bull-salzburg',y:'dach'},
 {s:'STU',n:'Sturm Graz',c1:'#f4f4f4',c2:'#111111',a1:'#111111',a2:'#f4f4f4',r:72,logo:'sk-sturm-graz',y:'dach'},
 {s:'LUG',n:'Lugano',c1:'#111111',c2:'#ffffff',a1:'#f4f4f4',a2:'#111111',r:69,logo:'fc-lugano',y:'dach'},
 {s:'THU',n:'Thun',c1:'#e30613',c2:'#ffffff',a1:'#f4f4f4',a2:'#e30613',r:67,logo:'fc-thun',y:'dach'},
 {s:'SPP',n:'Sparta Praha',c1:'#8b1e2d',c2:'#ffffff',a1:'#f4f4f4',a2:'#8b1e2d',r:73,logo:'sparta-praha',y:'east'},
 {s:'PLZ',n:'Viktoria Plzeň',c1:'#d50032',c2:'#1d3f8f',a1:'#f4f4f4',a2:'#1d3f8f',r:71,logo:'viktoria-plzen',y:'east',kp:'hoops'},
 {s:'JAB',n:'Jablonec',c1:'#00703c',c2:'#ffffff',a1:'#f4f4f4',a2:'#00703c',r:66,logo:'fk-jablonec',y:'east'},
 {s:'FTC',n:'Ferencváros',c1:'#00843d',c2:'#ffffff',a1:'#f4f4f4',a2:'#00843d',r:72,logo:'ferencvaros-tc',y:'east',kp:'vstripes'},
 {s:'LPO',n:'Lech Poznań',c1:'#004b9b',c2:'#ffffff',a1:'#f4f4f4',a2:'#004b9b',r:70,logo:'lech-poznan',y:'east'},
 {s:'JAG',n:'Jagiellonia',c1:'#f6d100',c2:'#d50032',a1:'#d50032',a2:'#f6d100',r:68,logo:'jagiellonia-bialystok',y:'east'},
 {s:'CRA',n:'Universitatea Craiova',c1:'#0b4ea2',c2:'#ffffff',a1:'#f4f4f4',a2:'#0b4ea2',r:68,logo:'csu-craiova',y:'east'},
 {s:'LEV',n:'Levski Sofia',c1:'#0047ab',c2:'#ffffff',a1:'#f4f4f4',a2:'#0047ab',r:67,logo:'levski-sofia',y:'east'},
 {s:'CSK',n:'CSKA Sofia',c1:'#d50032',c2:'#ffffff',a1:'#f4f4f4',a2:'#d50032',r:67,logo:'cska-sofia',y:'east'},
 {s:'RIG',n:'Riga FC',c1:'#0b2a5b',c2:'#ffffff',a1:'#f4f4f4',a2:'#0b2a5b',r:63,logo:'riga-fc',y:'east'},
 {s:'KAU',n:'Kauno Žalgiris',c1:'#00843d',c2:'#ffffff',a1:'#f4f4f4',a2:'#00843d',r:62,logo:'fk-kauno-zalgiris',y:'east'},
 {s:'DZG',n:'Dinamo Zagreb',c1:'#0046ad',c2:'#ffffff',a1:'#f4f4f4',a2:'#0046ad',r:73,logo:'gnk-dinamo-zagreb',y:'balk'},
 {s:'HAJ',n:'Hajduk Split',c1:'#ffffff',c2:'#0b2a5b',a1:'#0b2a5b',a2:'#d50032',r:68,logo:'hnk-hajduk-split',y:'balk'},
 {s:'CZV',n:'Estrela Vermelha',c1:'#d50032',c2:'#ffffff',a1:'#f4f4f4',a2:'#d50032',r:73,logo:'red-star-belgrade',y:'balk',kp:'vstripes'},
 {s:'CEJ',n:'Celje',c1:'#f6c700',c2:'#0b2a5b',a1:'#0b2a5b',a2:'#f6c700',r:66,logo:'nk-celje',y:'balk'},
 {s:'BOR',n:'Borac Banja Luka',c1:'#d50032',c2:'#0b2a5b',a1:'#f4f4f4',a2:'#0b2a5b',r:63,logo:'fk-borac-banja-luka',y:'balk'},
 {s:'EGN',n:'Egnatia',c1:'#d50032',c2:'#111111',a1:'#f4f4f4',a2:'#d50032',r:61,logo:'kf-egnatia',y:'balk'},
 {s:'FCK',n:'Copenhague',c1:'#ffffff',c2:'#0b2a8f',a1:'#0b2a8f',a2:'#ffffff',r:73,logo:'fc-copenhagen',y:'nord'},
 {s:'FCM',n:'Midtjylland',c1:'#111111',c2:'#d50032',a1:'#f4f4f4',a2:'#d50032',r:72,logo:'fc-midtjylland',y:'nord'},
 {s:'FCN',n:'Nordsjælland',c1:'#e30613',c2:'#f6d100',a1:'#f4f4f4',a2:'#e30613',r:68,logo:'fc-nordsjaelland',y:'nord'},
 {s:'AGF',n:'AGF Aarhus',c1:'#ffffff',c2:'#4b2f8f',a1:'#4b2f8f',a2:'#ffffff',r:68,logo:'agf-aarhus',y:'nord'},
 {s:'BRN',n:'Brann',c1:'#d50032',c2:'#ffffff',a1:'#f4f4f4',a2:'#d50032',r:68,logo:'sk-brann',y:'nord'},
 {s:'LSK',n:'Lillestrøm',c1:'#f6d100',c2:'#111111',a1:'#111111',a2:'#f6d100',r:65,logo:'lillestrom-sk',y:'nord'},
 {s:'MJA',n:'Mjällby',c1:'#f6d100',c2:'#111111',a1:'#111111',a2:'#f6d100',r:65,logo:'mjallby-aif',y:'nord'},
 {s:'KUP',n:'KuPS',c1:'#f6d100',c2:'#111111',a1:'#111111',a2:'#f6d100',r:62,logo:'kups',y:'nord'},
 {s:'OMO',n:'Omonia',c1:'#00843d',c2:'#ffffff',a1:'#f4f4f4',a2:'#00843d',r:66,logo:'ac-omonia-nicosia',y:'mix'},
 {s:'PAF',n:'Pafos',c1:'#0b4ea2',c2:'#ffffff',a1:'#f4f4f4',a2:'#0b4ea2',r:68,logo:'pafos-fc',y:'mix'},
 {s:'HBS',n:'Hapoel Beer Sheva',c1:'#d50032',c2:'#ffffff',a1:'#f4f4f4',a2:'#d50032',r:66,logo:'hapoel-beer-sheva',y:'mix'},
 {s:'ARA',n:'Ararat-Armenia',c1:'#f6d100',c2:'#0b2a5b',a1:'#0b2a5b',a2:'#f6d100',r:62,logo:'fc-ararat-armenia',y:'mix'},
 {s:'KAI',n:'Kairat',c1:'#f6d100',c2:'#111111',a1:'#111111',a2:'#f6d100',r:64,logo:'kairat-almaty',y:'mix'},
 {s:'IBE',n:'Iberia 1999',c1:'#0b2a5b',c2:'#d50032',a1:'#f4f4f4',a2:'#0b2a5b',r:61,logo:'fc-iberia-1999',y:'mix'},
 {s:'IES',n:"Inter d'Escaldes",c1:'#111111',c2:'#0b4ea2',a1:'#f4f4f4',a2:'#0b4ea2',r:57,logo:'inter-club-descaldes',y:'mix'},
 {s:'LRI',n:'Lincoln Red Imps',c1:'#d50032',c2:'#ffffff',a1:'#f4f4f4',a2:'#d50032',r:57,logo:'lincoln-red-imps',y:'mix'}];
const SQUAD_EU={
SLB:`Anatoliy Trubin|GK|1|82|25|0100;Nicolás Otamendi|CB|30|80|38|1001|ARG;António Silva|CB|4|80|22|1000|POR;Tomás Araújo|CB|44|79|24|1000|POR;Fredrik Aursnes|CM|8|80|30|0200;Vangelis Pavlidis|ST|14|81|27|1001;Andreas Schjelderup|LW|21|78|22|0200`,
CLT:`Kasper Schmeichel|GK|1|77|39|0201;Cameron Carter-Vickers|CB|20|77|28|5010;Callum McGregor|CM|42|78|33|0101;Arne Engels|CM|27|77|22|0100;Daizen Maeda|LW|38|79|28|1000`,
OLP:`Konstantinos Tzolakis|GK|88|76|23|1000;Panagiotis Retsos|CB|45|74|27|1001;Chiquinho|AM|22|77|26|3010;Ayoub El Kaabi|ST|9|79|32|3011`,
BJK:`Ersin Destanoğlu|GK|30|74|25|1001;Orkun Kökçü|CM|10|80|25|1001;Rafa Silva|AM|27|79|33|1001|POR;Tammy Abraham|ST|9|77|28|5010`,
RBS:`Alexander Schlager|GK|1|74|30|0100;Mads Bidstrup|CM|18|73|25|0200;Karim Onisiwo|ST|9|71|34|5010`,
FCK:`Dominik Kotarski|GK|1|73|26|0100;Mohamed Elyounoussi|LW|10|74|31|3011;Jordan Larsson|ST|11|74|29|0200`,
DZG:`Ivan Nevistić|GK|33|72|27|0100;Dario Špikić|RW|18|72|26|0100;Sandro Kulenović|ST|17|72|26|0100`,
CZV:`Omri Glazer|GK|18|71|30|1001;Mirko Ivanić|AM|4|74|33|0101;Cherif Ndiaye|ST|9|73|29|5010`,
USG:`Kjell Scherpen|GK|1|73|26|0100;Promise David|ST|12|74|24|5010;Anouar Ait El Hadj|AM|10|73|24|3010`,
AND:`Colin Coosemans|GK|26|72|33|0101;Yari Verschaeren|AM|10|74|25|0100;Kasper Dolberg|ST|12|74|28|0200`,
PAO:`Alban Lafont|GK|40|74|27|1000;Tete|RW|7|73|26|5010;Fotis Ioannidis|ST|7|73|26|1001`,
TS:`Uğurcan Çakır|GK|1|76|30|1001;Paul Onuachu|ST|30|74|32|5011`,
SPP:`Peter Vindahl|GK|1|71|28|0200;Lukáš Haraslín|LW|22|73|29|0101`,
FTC:`Dénes Dibusz|GK|90|71|35|0101;Barnabás Varga|ST|19|72|31|0101`};
const EU_YN={
 pt:{f:['João','Diogo','Tiago','Rúben','Gonçalo','Rafael','Pedro','André','Bruno','Miguel','Nuno','Ricardo','Hugo','Samuel','Leandro'],l:['Silva','Santos','Ferreira','Pereira','Oliveira','Costa','Rodrigues','Martins','Sousa','Fernandes','Gonçalves','Gomes','Lopes','Marques','Carvalho']},
 sco:{f:['Callum','Lewis','Ryan','Scott','Jack','Kieran','Liam','Craig','Ross','Jamie','Euan','Fraser','Connor','Lennon','Aaron'],l:['Smith','Brown','Wilson','Campbell','Stewart','Robertson','Thomson','Anderson','MacDonald','Scott','Reid','Murray','Taylor','Clark','Ross']},
 gr:{f:['Giorgos','Dimitris','Kostas','Nikos','Giannis','Panagiotis','Vasilis','Christos','Thanasis','Michalis','Stelios','Lazaros','Andreas','Petros','Manolis'],l:['Papadopoulos','Georgiou','Nikolaidis','Pappas','Konstantinou','Vlachos','Dimitriou','Christodoulou','Ioannou','Karagiannis','Makris','Oikonomou','Antoniou','Kostas','Mavropanos']},
 tr:{f:['Emre','Arda','Kerem','Mert','Burak','Ozan','Yusuf','Cengiz','Okay','Barış','Cenk','Hakan','Kaan','Berkay','Efe'],l:['Yılmaz','Kaya','Demir','Şahin','Çelik','Yıldız','Aydın','Öztürk','Arslan','Doğan','Kılıç','Aslan','Çetin','Kara','Koç']},
 be:{f:['Arthur','Louis','Noah','Jules','Lucas','Victor','Milan','Mathis','Senne','Jarne','Wout','Thibo','Romeo','Ilias','Bilal'],l:['Peeters','Janssens','Maes','Jacobs','Mertens','Willems','Claes','Goossens','Wouters','De Smet','Dubois','Lambert','Dupont','Vermeulen','Hermans']},
 dach:{f:['Lukas','David','Florian','Simon','Fabian','Noah','Nicolas','Luca','Marco','Dominik','Jonas','Elias','Kevin','Leon','Andrin'],l:['Gruber','Huber','Bauer','Wagner','Pichler','Steiner','Moser','Mayer','Hofer','Leitner','Meier','Keller','Brunner','Frei','Baumann']},
 east:{f:['Jakub','Tomáš','Adam','Kamil','Bence','Ádám','Andrei','Mihai','Ivan','Georgi','Martin','Dominik','Patrik','Kristaps','Mantas'],l:['Novák','Svoboda','Dvořák','Kowalski','Nowak','Wiśniewski','Nagy','Kovács','Szabó','Popescu','Ionescu','Petrov','Georgiev','Bērziņš','Kazlauskas']},
 balk:{f:['Luka','Marko','Ivan','Nikola','Stefan','Filip','Mateo','Petar','Josip','Nemanja','Amar','Edin','Klevis','Žan','Lazar'],l:['Horvat','Kovačević','Babić','Marić','Jovanović','Petrović','Nikolić','Popović','Hodžić','Begić','Krasniqi','Hoxha','Novak','Kranjc','Ilić']},
 nord:{f:['Mathias','Oliver','Magnus','Emil','Jonas','Lucas','Sebastian','Elias','Viktor','Isak','Anton','Aleksi','Eetu','Kasper','Sander'],l:['Jensen','Nielsen','Hansen','Pedersen','Andersen','Larsen','Johansson','Karlsson','Nilsson','Berg','Haugen','Johansen','Virtanen','Korhonen','Lindqvist']},
 mix:{f:['Andreas','Marios','Omer','Itay','Aram','Narek','Dauren','Nurlan','Giorgi','Levan','Marc','Pau','Liam','Kyle','Ethan'],l:['Charalambous','Kyriakou','Cohen','Levi','Mizrahi','Harutyunyan','Petrosyan','Abdullayev','Seitkali','Beridze','Kvaratskhelia','Vila','Rubio','Bardon','Casciaro']}};
(function(){
 const byName={};for(const p of PDB)if(!byName[p.n])byName[p.n]=p;
 let seed=97;const sr=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const need=['GK','GK','CB','CB','CB','LB','RB','DM','CM','CM','AM','LW','RW','ST','ST','CB','CM','RW','LW','ST','RB','LB'];
 for(const E of EU_TEAMS){if(TEAMS.some(x=>x.s===E.s))continue;const{y,kp,...t}=E;const i=TEAMS.length;TEAMS.push({...t,g:'ot',kit:kp});OT.push(i);ALLC.push(i);
  const code=E.s,ids=(SQUADS[code]=SQUADS[code]||[]),pos=[],N=EU_YN[y];
  for(const row of (SQUAD_EU[code]||'').split(';')){const[n,ps,num,ovr,age,look,nat]=row.split('|');if(!n||+ovr===0)continue;
   const ex=byName[n];if(ex&&ex.code!=='EXT')continue;
   const p=ex&&ex.code==='EXT'?ex:{id:PDB.length};Object.assign(p,{n,pos:ps,num:+num,ovr:+ovr,age:+age,sk:+look[0],hc:+look[1],hs:+look[2],bd:+look[3],code});if(nat)p.nat=nat;
   if(p.id===PDB.length)PDB.push(p);byName[n]=p;ids.push(p.id);pos.push(ps)}
  const used=new Set(ids.map(id=>PDB[id].num));let k=0;
  while(ids.length<24){const ps=need[k%need.length];k++;const cnt=pos.filter(x=>x===ps).length,want=need.filter(x=>x===ps).length;if(cnt>=want&&k<need.length)continue;
   let nm,tries=0;do nm=N.f[(sr()*N.f.length)|0]+' '+N.l[(sr()*N.l.length)|0];while(byName[nm]&&++tries<50);
   let num=1+((sr()*39)|0);while(used.has(num))num++;used.add(num);const sk=sr()<.15?5:sr()<.2?3:1;
   const p={id:PDB.length,n:nm,pos:ps,num,ovr:Math.max(52,E.r-2-((sr()*6)|0)),age:19+((sr()*13)|0),sk,hc:sk>=3?0:(sr()*3)|0,hs:(sr()*4)|0,bd:(sr()*2)|0,code};
   PDB.push(p);byName[nm]=p;ids.push(p.id);pos.push(ps)}}
})();
