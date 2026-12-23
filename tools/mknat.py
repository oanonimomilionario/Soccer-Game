#!/usr/bin/env python3
# gera js/squads_nat.js (seleções novas + elencos gerados) e o pacote de escudos js/logopack_nat.js
import sys,os,json,subprocess
sys.path.insert(0,os.path.dirname(__file__));from natdata import N,OLD
SRC='/tmp/zwq';OUT='tools/packsrc/nat'
os.makedirs(OUT,exist_ok=True)
for slug in N:
    f=f'{SRC}/{slug}-national-team-logo-footylogos.svg';png=f'{OUT}/{slug}-national-team.png'
    if not os.path.exists(png) and os.path.exists(f):
        subprocess.run(['rsvg-convert','-w','120','-h','120','--keep-aspect-ratio',f,'-o','/tmp/_n.png'],check=True)
        subprocess.run(['convert','/tmp/_n.png','-background','none','-gravity','center','-extent','128x128',png],check=True)
POOLS={
 'nord':[['Mikkel','Jonas','Rasmus','Emil','Oliver','Lukas','Aron','Gylfi','Teemu','Joel','Rúnar','Kasper','Mads','Jesper'],['Hansen','Nielsen','Jensen','Andersen','Larsen','Sigurdsson','Gudmundsson','Virtanen','Korhonen','Mäkinen','Poulsen','Olsen','Nyman','Jónsson','Christensen']],
 'pol':[['Jakub','Kamil','Piotr','Mateusz','Bartosz','Krzysztof','Łukasz','Michał','Przemysław','Sebastian','Tomasz','Karol','Damian','Szymon'],['Kowalski','Nowak','Wiśniewski','Zieliński','Kamiński','Lewandowski','Wójcik','Kowalczyk','Szymański','Dąbrowski','Mazur','Krawczyk','Piątek','Grabowski','Pawlak']],
 'esl':[['Oleksandr','Andriy','Dmytro','Mykola','Vitaliy','Artem','Taras','Yevhen','Ilya','Pavel','Denis','Maksim','Vladislav','Roman'],['Shevchenko','Bondarenko','Kovalenko','Tkachenko','Kravchenko','Melnyk','Boyko','Lysenko','Moroz','Ivanov','Sidorov','Volkov','Hrytsenko','Marchenko','Savchuk']],
 'yu':[['Marko','Nikola','Luka','Stefan','Milan','Filip','Aleksandar','Bojan','Nemanja','Dušan','Jan','Žan','Stefan','Darko','Miloš'],['Petrović','Jovanović','Nikolić','Marković','Đorđević','Stojanović','Ilić','Kovač','Horvat','Novak','Krajnc','Trajkovski','Stojanovski','Vuković','Radović']],
 'bul':[['Georgi','Ivan','Dimitar','Nikolay','Kiril','Martin','Stanislav','Todor','Petar','Radoslav','Valentin','Atanas'],['Ivanov','Dimitrov','Georgiev','Petrov','Nikolov','Todorov','Stoyanov','Kostov','Hristov','Angelov','Marinov','Popov','Iliev','Kolev']],
 'cz':[['Tomáš','Martin','Peter','Marek','Lukáš','Ján','Ondrej','Matúš','Dávid','Róbert','Patrik','Juraj','Milan','Stanislav'],['Kováč','Horváth','Varga','Tóth','Nagy','Baláž','Molnár','Szabó','Hrubý','Lobotka','Šimko','Mak','Duda','Hancko','Benko']],
 'slav':[['Marko','Nikola','Luka','Stefan','Jakub','Kamil','Piotr','Oleksandr','Andriy','Dmytro','Milan','Filip','Ivan','Aleksandar','Bojan'],['Kowalski','Nowak','Lewandowski','Zieliński','Shevchenko','Bondarenko','Kovalenko','Petrović','Jovanović','Nikolić','Horvat','Novak','Ivanov','Dimitrov','Kolář']],
 'balt':[['Karl','Mart','Rasmus','Kristers','Jānis','Artūrs','Lukas','Domantas','Justas','Edgaras','Henri','Markus'],['Tamm','Saar','Kask','Ozols','Bērziņš','Kalniņš','Kazlauskas','Jankauskas','Petrauskas','Vaitkus','Mets','Liepa']],
 'hun':[['Dominik','Ádám','Bence','Roland','Dániel','Milos','Balázs','Zsolt','Attila','Péter'],['Nagy','Szabó','Kovács','Tóth','Horváth','Varga','Kiss','Molnár','Németh','Farkas','Balogh','Lang']],
 'rom':[['Andrei','Alexandru','Ionuț','Răzvan','Florin','Nicolae','Vlad','Denis','Radu','Ion'],['Popescu','Ionescu','Stanciu','Marin','Dumitru','Rusu','Munteanu','Ciobanu','Lungu','Constantin','Moldovan','Tănase']],
 'gre':[['Giorgos','Dimitris','Kostas','Nikos','Christos','Vangelis','Andreas','Panagiotis','Stelios','Anastasios'],['Papadopoulos','Pavlidis','Konstantelias','Tzolis','Mavropanos','Bakasetas','Georgiou','Christodoulou','Ioannou','Nikolaou','Vlachos','Siopis']],
 'alb':[['Arbër','Ermir','Elseid','Kristjan','Armando','Taulant','Milot','Vedat','Leart','Florent','Arlind'],['Hoxha','Berisha','Krasniqi','Gashi','Shala','Rashica','Muriqi','Bajrami','Uzuni','Hysaj','Asllani','Ramadani']],
 'cauc':[['Giorgi','Levan','Otar','Lasha','Tigran','Aram','Narek','Ramil','Emin','Davit','Zurab','Khvicha'],['Beridze','Mikautadze','Chakvetadze','Kvaratskhelia','Mamardashvili','Barseghyan','Grigoryan','Hovhannisyan','Mahmudov','Aliyev','Huseynov','Kashia']],
 'heb':[['Eran','Oscar','Manor','Dor','Liel','Yonatan','Itamar','Shon','Omri','Eli'],['Zahavi','Gloukh','Solomon','Peretz','Abada','Dasa','Glazer','Biton','Cohen','Levi','Mizrahi','Baribo']],
 'casia':[['Islam','Bakhtiyar','Dauren','Askhat','Ruslan','Timur','Nurlan','Azamat','Batyr','Farkhod','Shokhrukh'],['Zhaksylykov','Seitzhanov','Tagybergen','Kairov','Satpaev','Sadybekov','Murodov','Rakhimov','Annaev','Ergashev','Bakirov','Tursunov']],
 'fra':[['Mamadou','Moussa','Ibrahima','Abdoulaye','Cheick','Bertrand','Serge','Yves','Ousmane','Issa','Lassana','Didier','Fabrice'],['Traoré','Diallo','Keita','Coulibaly','Koné','Sangaré','Touré','Camara','Sylla','Ouattara','Mbemba','Aboubakar','Nkoudou','Diarra','Sow']],
 'engaf':[['Victor','Samuel','Ademola','Patson','Emmanuel','Michael','Kelvin','Godfrey','Musa','Joshua','Daniel','Brian','Lameck'],['Osimhen','Lookman','Iwobi','Daka','Banda','Phiri','Musona','Mwape','Kipchoge','Wanyama','Otieno','Okello','Mbeki','Chilufya','Onyango']],
 'ptaf':[['Gelson','Fredy','Mabululu','Zito','Geny','Reinildo','Mexer','Dálcio','Clésio','Beto','Hélder','Nuno'],['Dala','Catamo','Mandava','Luvumbo','Gaspar','Bangura','Fernandes','Mendes','Djaló','Baldé','Cassamá','Sá']],
 'carib':[['Leon','Shamar','Ravel','Kemar','Andre','Michail','Damion','Dexter','Shandon','Kevin','Levi','Junior'],['Bailey','Nicholson','Morrison','Antonio','Gordon','Joseph','Phillips','Williams','Thomas','Charles','Baptiste','Lewis','Francis','Henry','James']],
 'chn':[['Wei','Lei','Hao','Jun','Peng','Yu','Tao','Chen','Kai','Ming','Bo','Xiang'],['Wang','Zhang','Wu','Li','Liu','Chen','Yang','Zhao','Huang','Zhou','Lin','Xu','Wei','Gao']],
 'kor':[['Kwang-song','Il-gwan','Jong-hyok','Chol-min','Kuk-chol','Song-hyok','Hyon-jin','Myong-guk'],['Han','Jong','Kim','Ri','Pak','Kang','Choe','Jang','Ryang']],
 'sea':[['Nguyen','Teerasil','Supachok','Egy','Witan','Pratama','Safawi','Faisal','Arif','Rizky','Hoang','Thanh'],['Văn Toàn','Quang Hải','Dangda','Sarachat','Maulana','Rasid','Akbar','Saputra','Halim','Suarez','Ramos','Santos','Tan','Lim']],
 'sasia':[['Sunil','Ashique','Sandesh','Jamal','Rahim','Imran','Anirudh','Mohammad','Farshad','Lallianzuala'],['Chhetri','Jhingan','Kuruniyan','Bhuiyan','Ahmed','Khan','Thapa','Singh','Hamid','Rahman','Ali','Fernando']],
 'pac':[['Roy','Bill','Atkin','Raphael','Georges','Alwin','Tommy','Junior','Joel','Kavaia','Luke','Jacob'],['Krishna','Tuiloma','Kakoa','Hnamuko','Kaltak','Wadriako','Tutizama','Semy','Tavita','Faitala','Bolakoro','Waqa']]}
SKIN={'nord':0,'slav':0,'pol':0,'esl':0,'yu':0,'bul':0,'cz':0,'balt':0,'hun':0,'rom':0,'gre':1,'alb':1,'cauc':1,'heb':1,'casia':1,'fra':5,'engaf':5,'ptaf':5,'carib':5,'chn':0,'kor':0,'sea':1,'sasia':3,'pac':4,'eur':0,'eng':0,'lat':2,'ara':3}
rows=[];conf={}
for slug,(code,name,cf,r,reg,c1,c2) in N.items():
    conf[code]=cf
    if name is None: continue
    rows.append([code,name,c1,c2,r,slug+'-national-team',reg])
for cf,cs in OLD.items():
    for c in cs.split(): conf[c]=cf
js=f'''// gerado por tools/mknat.py — seleções das eliminatórias que não tinham elenco no jogo (elencos gerados pelo país)
const NAT2={json.dumps(rows,ensure_ascii=False,separators=(',',':'))};
const NAT_CONF={json.dumps(conf,separators=(',',':'))};
const NAT_YN2={json.dumps(POOLS,ensure_ascii=False,separators=(',',':'))};
const NAT_SKIN={json.dumps(SKIN,separators=(',',':'))};
(function(){{const ti=TEAMS.findIndex(T=>!T.g&&T.s==='ITA');if(ti>=0&&!TEAMS[ti].logo)TEAMS[ti].logo='italy-national-team';
 const byName={{}};for(const p of PDB)if(p.code!=='EXT'&&!byName[p.n])byName[p.n]=p;
 let seed=4242;const sr=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const pos=['GK','GK','GK','CB','CB','CB','CB','LB','LB','RB','RB','DM','DM','CM','CM','CM','AM','LW','LW','RW','RW','ST','ST','ST'];
 for(const[s,n,c1,c2,r,logo,reg]of NAT2){{if(TEAMS.some(T=>!T.g&&T.s===s))continue;TEAMS.push({{s,n,c1,c2,a1:c2==='#ffffff'?'#1b2540':'#f4f4f4',a2:c1,r,logo,kit:'plain'}});SEL.push(TEAMS.length-1);NAT_CODES.push(s);
  const P=NAT_YN2[reg]||WC_YN[reg]||WC_YN.eur,F=P[0],L=P[1],sk0=NAT_SKIN[reg]||0;
  const ord=pos.map((_,i)=>i).sort(()=>sr()-.5);
  const mine=new Set();
  pos.forEach((ps,i)=>{{let nm,t=0;const bad=x=>byName[x]||mine.has(x);do nm=F[(sr()*F.length)|0]+' '+L[(sr()*L.length)|0];while(bad(nm)&&++t<60);
   if(bad(nm))for(const a of F){{for(const b of L)if(!bad(a+' '+b)){{nm=a+' '+b;break}}if(!bad(nm))break}}mine.add(nm);
   const sk=Math.max(0,Math.min(5,sk0+(sr()<.25?(sr()<.5?-1:1):0)));
   const p={{id:PDB.length,n:nm,pos:ps,num:0,ovr:Math.max(38,Math.round(r+2-ord[i]*.55+(sr()-.5)*3)),age:19+((sr()*15)|0),sk,hc:sk>=3?0:(sr()*3)|0,hs:(sr()*5)|0,bd:(sr()*3)|0,code:'EXT',nat:s}};
   PDB.push(p)}})}}
}})();
'''
open('js/squads_nat.js','w').write(js)
print('squads_nat.js',len(rows),'seleções',os.path.getsize('js/squads_nat.js')//1024,'KB')
