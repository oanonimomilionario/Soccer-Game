// SoccerGame — aparência dos atletas: cabelo, barba e cor dos olhos.
// Os craques têm o visual de verdade (no estilo do jogo); os demais ganham um visual coerente com
// tom de pele, idade e nacionalidade, sempre o mesmo para o mesmo nome.
// Formato: 'hs,bd,ey' ou 'hs,bd,ey,hc' ou 'hs,bd,ey,hc,sk'
// hs: 0 curto 1 máquina 2 careca 3 coque 4 black power 5 dreads 6 topete 7 moicano 8 cacheado 9 longo 10 rabo 11 tranças
//     12 alto 13 franja 14 degradê+franja 15 cachos em cima 16 para trás 17 risca lateral 18 repartido 19 coque+undercut
//     20 tranças rente 21 twists 22 longo ondulado 23 mullet 24 bagunçado 25 máquina+risco 26 entradas 27 topo descolorido
//     28 longo com tiara 29 dreads presos
// bd: 0 nada 1 rala 2 cheia 3 cavanhaque 4 bigode 5 longa 6 bigode+cavanhaque 7 por fazer 8 curta 9 contorno 10 cheia grande
//     11 âncora 12 mosca 13 bigode+rala   ey: 0 castanho-escuro 1 castanho 2 mel 3 verde 4 azul 5 cinza
// hc: 0 preto 1 castanho-escuro 2 castanho 3 loiro 4 ruivo 5 grisalho 6 loiro-claro 7 acobreado 8 platinado
const APPEAR={
// Premier League
'Erling Haaland':'19,1,4,3,0','Mohamed Salah':'4,2,0,0,4','Bukayo Saka':'14,0,0,0,4','Martin Ødegaard':'18,1,5,2,1','Declan Rice':'17,1,4,2,0',
'Cole Palmer':'24,0,2,7,0','Phil Foden':'14,0,4,2,0','Virgil van Dijk':'1,8,1,0,4','Alexander Isak':'8,1,0,0,4','Bruno Fernandes':'14,7,1,1,1',
'Rodri':'0,8,1,1,1','Alisson Becker':'17,8,3,1,1','Gabriel Magalhães':'14,8,1,0,2','William Saliba':'21,1,0,0,5','David Raya':'17,8,1,0,1',
'Gabriel Martinelli':'8,0,1,0,2','Bruno Guimarães':'8,8,1,0,2','Moisés Caicedo':'14,0,0,0,4','Enzo Fernández':'16,0,1,1,1','Marc Cucurella':'22,7,1,1,1',
'Ollie Watkins':'14,8,0,0,4','Alexis Mac Allister':'18,7,2,2,0','Dominik Szoboszlai':'16,0,4,3,0','Florian Wirtz':'17,0,2,2,0','Hugo Ekitiké':'14,0,0,0,4',
'Ryan Gravenberch':'21,0,0,0,4','Ibrahima Konaté':'1,7,0,0,5','Jeremie Frimpong':'14,0,0,0,4','Josko Gvardiol':'17,8,4,2,0','Joško Gvardiol':'17,8,4,2,0',
'Jack Grealish':'16,7,4,1,0','Bernardo Silva':'24,7,1,1,1','Gianluigi Donnarumma':'17,8,1,0,1','Rúben Dias':'14,8,1,0,1','Omar Marmoush':'14,8,0,0,3',
'Morgan Rogers':'14,0,0,0,4','Antoine Semenyo':'1,7,0,0,4','Bryan Mbeumo':'1,8,0,0,4','Benjamin Šeško':'17,0,4,2,0','Matheus Cunha':'14,1,1,0,3',
'Amad Diallo':'15,0,0,0,4','Mason Mount':'17,0,4,2,0','Viktor Gyökeres':'14,8,4,2,0','Eberechi Eze':'15,7,0,0,4','Micky van de Ven':'17,0,4,3,0',
'Dejan Kulusevski':'18,0,2,2,0','James Maddison':'17,7,2,2,0','Xavi Simons':'21,0,1,0,3','Pedro Porro':'14,7,1,0,1','Reece James':'1,0,0,0,3',
'Jordan Pickford':'14,1,4,2,0','Nick Pope':'17,1,4,2,0','Kai Havertz':'14,0,4,2,0','Noni Madueke':'15,0,0,0,4','João Pedro':'14,0,1,0,2',
'Estêvão':'14,0,0,0,3','Liam Delap':'14,0,4,2,0','Anthony Gordon':'14,0,4,2,0','Sandro Tonali':'22,7,1,1,1','Murillo':'14,0,0,0,4',
// LaLiga
'Kylian Mbappé':'2,0,1,0,4','Vinícius Júnior':'21,12,0,0,4','Jude Bellingham':'15,0,0,0,3','Federico Valverde':'14,2,2,1,1','Aurélien Tchouaméni':'1,9,0,0,4',
'Eduardo Camavinga':'29,0,0,0,4','Rodrygo':'14,0,0,0,3','Thibaut Courtois':'17,7,3,1,0','Antonio Rüdiger':'2,8,0,0,5','Éder Militão':'14,8,1,0,3',
'Trent Alexander-Arnold':'15,7,1,0,3','Dean Huijsen':'17,0,1,1,1','Arda Güler':'17,0,1,1,1','Franco Mastantuono':'18,0,1,1,1','Endrick':'14,0,0,0,4',
'Lamine Yamal':'15,0,0,0,3','Pedri':'16,0,1,0,1','Gavi':'18,0,1,1,1','Raphinha':'14,6,1,0,2','Robert Lewandowski':'17,0,5,1,0','Frenkie de Jong':'18,0,4,2,0',
'Ronald Araújo':'14,8,1,0,2','Pau Cubarsí':'17,0,1,1,1','Jules Koundé':'14,1,0,0,3','Marc-André ter Stegen':'17,1,4,3,0','Joan García':'17,1,1,0,1',
'Fermín López':'17,1,1,1,1','Dani Olmo':'17,7,2,1,0','Ferran Torres':'17,7,1,1,0','Alejandro Balde':'21,0,0,0,4','Marcus Rashford':'1,1,0,0,4',
'Julián Álvarez':'14,0,1,1,1','Antoine Griezmann':'28,7,2,2,0','Jan Oblak':'17,8,4,1,0','Koke':'17,8,1,1,1','Alexander Sørloth':'18,8,4,3,0',
'Giuliano Simeone':'17,0,1,1,1','Pablo Barrios':'17,0,1,1,1','Mikel Oyarzabal':'17,7,1,1,1','Nico Williams':'21,0,0,0,4','Iñaki Williams':'21,12,0,0,5',
'Isco':'14,8,1,1,1','Mikel Merino':'17,8,1,1,1','Álex Baena':'17,0,1,1,1','Gerard Moreno':'14,8,1,1,1','Unai Simón':'14,8,1,1,1',
// Ligue 1 e outros
'Ousmane Dembélé':'21,12,0,0,4','Achraf Hakimi':'14,7,0,0,3','Marquinhos':'14,8,1,0,2','Khvicha Kvaratskhelia':'8,1,2,1,0','Vitinha':'14,0,1,0,1',
'João Neves':'8,0,1,1,1','Désiré Doué':'14,0,0,0,4','Bradley Barcola':'14,0,0,0,4','Nuno Mendes':'21,0,0,0,4','Lucas Chevalier':'17,1,4,2,0',
'Mason Greenwood':'15,0,1,0,3','Pierre-Emerick Aubameyang':'1,7,0,0,4','Gerónimo Rulli':'17,8,1,1,1','Pierre-Emile Højbjerg':'14,7,4,2,0',
// Bundesliga
'Harry Kane':'17,0,4,2,0','Jamal Musiala':'15,0,1,0,3','Joshua Kimmich':'17,0,4,2,0','Manuel Neuer':'26,0,4,3,0','Michael Olise':'14,0,0,0,4',
'Luis Díaz':'8,4,0,0,3','Dayot Upamecano':'1,9,0,0,5','Jonathan Tah':'1,8,0,0,4','Serge Gnabry':'14,8,0,0,3','Leon Goretzka':'16,8,4,2,0',
'Konrad Laimer':'17,2,2,3,0','Aleksandar Pavlović':'17,0,1,1,0','Alphonso Davies':'21,0,0,0,5','Lennart Karl':'14,0,2,2,0',
'Gregor Kobel':'17,7,4,2,0','Serhou Guirassy':'1,9,0,0,5','Julian Brandt':'17,1,4,3,0','Karim Adeyemi':'21,0,0,0,4','Nico Schlotterbeck':'17,8,4,3,0',
'Emre Can':'14,8,1,1,1','Maximilian Beier':'17,0,4,2,0','Felix Nmecha':'14,0,0,0,4','Jobe Bellingham':'15,0,0,0,3','Waldemar Anton':'17,8,4,2,0',
'Alejandro Grimaldo':'17,8,1,1,1','Patrik Schick':'17,0,4,2,0','Exequiel Palacios':'14,8,1,1,1','Malik Tillman':'14,0,1,1,3','Lukáš Hrádecký':'26,8,4,3,0',
'Deniz Undav':'14,8,1,1,1','Ermedin Demirović':'14,8,1,1,1','Chris Führich':'17,7,4,2,0','Angelo Stiller':'17,0,4,2,0','Alexander Nübel':'17,7,4,2,0',
'Mohamed Amoura':'14,0,0,0,3','Can Uzun':'17,0,1,1,1','Robin Koch':'17,8,4,3,0','Ritsu Doan':'14,0,0,1,1','Kevin Trapp':'17,8,4,2,0',
'Vincenzo Grifo':'17,8,1,1,1','Andrej Kramarić':'14,8,2,1,0','Oliver Baumann':'26,7,4,2,0','Tim Kleindienst':'26,8,4,2,0','Rocco Reitz':'17,0,4,3,0',
'Mitchell Weiser':'17,8,4,2,0','Romano Schmid':'14,0,1,1,1','Jonas Hector':'26,8,4,2,0','Nadiem Amiri':'14,8,1,1,1','Jonathan Burkardt':'17,0,4,2,0',
// Série A
'Lautaro Martínez':'14,8,0,0,2','Nicolò Barella':'14,8,1,1,0','Hakan Çalhanoğlu':'16,8,1,1,1','Alessandro Bastoni':'17,7,2,2,0','Federico Dimarco':'14,8,1,1,0',
'Marcus Thuram':'11,7,0,0,4','Yann Sommer':'26,8,4,2,0','Denzel Dumfries':'1,8,0,0,5','Henrikh Mkhitaryan':'2,8,1,0,1','Francesco Pio Esposito':'14,0,1,1,1',
'Dušan Vlahović':'19,8,1,1,0','Kenan Yıldız':'18,0,1,1,1','Gleison Bremer':'14,8,0,0,3','Teun Koopmeiners':'17,7,4,3,0','Manuel Locatelli':'16,8,1,1,0',
'Jonathan David':'1,0,0,0,4','Weston McKennie':'1,0,1,0,3','Khéphren Thuram':'21,0,0,0,4','Michele Di Gregorio':'17,8,1,1,0','Andrea Cambiaso':'17,7,1,1,0',
'Rafael Leão':'21,12,0,0,4','Christian Pulisic':'17,1,2,2,0','Luka Modrić':'28,1,5,3,0','Mike Maignan':'1,8,0,0,5','Santiago Giménez':'18,8,1,1,1',
'Adrien Rabiot':'19,8,2,2,0','Fikayo Tomori':'21,0,0,0,4','Christopher Nkunku':'1,7,0,0,4','Youssouf Fofana':'1,0,0,0,5','Ruben Loftus-Cheek':'1,8,0,0,4',
'Kevin De Bruyne':'17,1,4,7,0','Scott McTominay':'17,7,4,2,0','Romelu Lukaku':'1,8,0,0,5','Rasmus Højlund':'17,0,4,3,0','Stanislav Lobotka':'17,7,1,1,0',
'Giovanni Di Lorenzo':'17,8,1,1,0','Alex Meret':'17,7,2,2,0','Frank Anguissa':'1,9,0,0,5','André-Frank Zambo Anguissa':'1,9,0,0,5','Amir Rrahmani':'14,8,1,1,0',
'David Neres':'21,0,0,0,4','Matteo Politano':'14,8,1,1,0','Sam Beukema':'17,0,4,3,0','Noa Lang':'21,0,0,0,3',
'Paulo Dybala':'14,7,2,1,0','Lorenzo Pellegrini':'17,7,1,1,0','Mile Svilar':'17,7,4,3,0','Evan Ndicka':'1,0,0,0,5','Matías Soulé':'17,0,1,1,1',
'Bryan Cristante':'17,8,1,2,0','Gianluca Mancini':'17,8,1,1,0','Artem Dovbyk':'14,8,4,2,0',
'Nico Paz':'18,0,1,1,1','Álvaro Morata':'17,8,1,1,0','Assane Diao':'14,0,0,0,4',
'Charles De Ketelaere':'24,0,4,3,0','Ademola Lookman':'14,0,0,0,4','Gianluca Scamacca':'17,8,1,1,0','Marten de Roon':'17,8,4,2,0','Éderson':'14,8,1,0,3',
'Mattia Zaccagni':'17,8,1,1,0','Pedro':'14,7,1,1,1','Ivan Provedel':'26,8,1,1,0','Nicolò Rovella':'17,0,1,1,0',
'Moise Kean':'21,0,0,0,4','David de Gea':'17,8,1,1,1','Albert Guðmundsson':'17,0,4,2,0','Robin Gosens':'22,8,4,2,0',
'Riccardo Orsolini':'6,1,1,3,1','Lewis Ferguson':'17,7,4,7,0','Santiago Castro':'14,0,1,1,1','Federico Chiesa':'17,1,1,1,0',
'Ciro Immobile':'17,8,1,1,0','Lorenzo Lucca':'17,1,1,1,0','Domenico Berardi':'17,8,1,1,1',
// Eredivisie
'Luuk de Jong':'17,1,4,3,0','Ivan Perišić':'17,7,4,2,0','Joey Veerman':'16,8,4,7,0','Guus Til':'17,7,4,2,0','Ismael Saibari':'14,7,0,0,3',
'Kenneth Taylor':'17,0,4,2,0','Steven Berghuis':'17,8,4,2,0','Wout Weghorst':'17,8,4,3,0','Jordan Henderson':'26,7,4,2,0',
'Gernot Trauner':'2,8,4,0,0','Anis Hadj Moussa':'14,0,0,0,3','Sem Steijn':'17,0,4,3,0','Troy Parrott':'14,7,2,2,0','Bart Verbruggen':'17,0,4,2,0',
// seleções
'Lionel Messi':'17,8,1,1,1','Cristiano Ronaldo':'14,0,2,0,1','Neymar':'14,13,1,0,2','Son Heung-min':'17,0,0,0,1','Christian Eriksen':'17,0,4,3,0',
'Takefusa Kubo':'17,0,0,0,1','Kaoru Mitoma':'17,0,0,0,1','Kim Min-jae':'17,0,0,0,1','Achraf Bennaceur':'14,8,0,0,3','Sadio Mané':'1,8,0,0,5',
'Kalidou Koulibaly':'1,8,0,0,5','Hirving Lozano':'14,0,0,1,2','Raúl Jiménez':'19,8,1,0,2','Edson Álvarez':'14,7,1,0,2','Santiago Bueno':'14,8,1,1,1',
'Darwin Núñez':'19,7,1,0,2','Luis Suárez':'14,8,1,0,1','Weston McKennie ':'1,0,1,0,3','Tyler Adams':'1,0,0,0,3'};
const EYE_NORTH=new Set(['ALE','HOL','ING','NOR','SUE','DIN','BEL','SUI','AUT','ESC','ISL','FIN','IRL','GAL','POL','TCH','CRO','SER','UKR','RUS','EUA','CAN','AUS','NZL','ESL','SVK','HUN','BOS','EST','LET','LIT','ISR']);
function nameHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
// visual coerente para quem não está na lista; base = {sk,hc,hs,bd} vindos do elenco
function genLook(base,name,age,nat,grp){const h=nameHash(name||'x'),R=k=>((h>>>k)%1000)/1000,pick=(a,k)=>a[Math.floor(R(k)*a.length)];
 const sk=base.sk|0,dark=sk===4||sk===5||sk===7,mid=sk===3,old=base.hs|0;let hs=old,bd=base.bd|0,ey;
 if(dark)hs={0:pick([1,14,15,21,0,25,14],3),1:pick([1,25,14,1],4),8:pick([15,21,8],5),11:pick([11,20,29,5],6),6:pick([14,6],7)}[old]??old;
 else if(mid)hs={0:pick([0,14,16,17,24,15],3),1:pick([1,14,25],4),8:pick([8,15],5),6:pick([6,16],7)}[old]??old;
 else hs={0:pick([0,14,16,17,18,24,0,17],3),1:pick([1,14,25,1],4),6:pick([6,16],5),9:pick([9,22],6),3:pick([3,19],7),13:pick([13,24],8)}[old]??old;
 if(!dark&&age>=31&&(hs===0||hs===17)&&R(9)<.35)hs=26;
 bd={0:age>=24&&R(10)<.3?7:0,1:pick([1,7,13],11),2:pick([2,8,10],12),3:pick([3,11,6],13),5:pick([5,10],14)}[bd]??bd;
 const e=R(15);
 if(dark)ey=0;else if(mid||sk===2)ey=e<.65?0:e<.9?1:2;
 else{const north=nat?EYE_NORTH.has(nat):(grp==='pl'||grp==='de'||grp==='nl');
  ey=north?(e<.35?4:e<.45?5:e<.57?3:e<.72?2:e<.85?1:0):(e<.35?0:e<.65?1:e<.82?2:e<.92?3:4)}
 return{hs,bd,ey}}
function applyLook(p,grp){if(!p._b0)p._b0={sk:p.sk|0,hc:p.hc|0,hs:p.hs|0,bd:p.bd|0};const a=APPEAR[p.n];
 if(a){const v=a.split(',').map(Number);p.hs=v[0];p.bd=v[1];p.ey=v[2];if(v.length>3)p.hc=v[3];if(v.length>4)p.sk=v[4];return}
 const g=genLook(p,p.n,p.age||25,p.nat,grp);p.hs=g.hs;p.bd=g.bd;p.ey=g.ey}
(function(){for(const p of PDB){const T=TEAMS.find(x=>x.s===p.code);applyLook(p,T&&T.g)}})();
