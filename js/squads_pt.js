// SoccerGame — Liga Portugal 2026/27 (18 clubes). Benfica, Porto, Sporting e Braga saem de "Outros" com os elencos que já tinham;
// os outros 14 clubes têm elenco completado pela base, com nomes gerados (portugueses e brasileiros) — dá para trocar no Editor de jogo.
// Marítimo e Académico de Viseu sobem no lugar de Tondela e AFS.
const PT_TEAMS=[
 {s:'VSC',n:'Vitória SC',c1:'#f4f4f4',c2:'#111111',a1:'#111111',a2:'#f4f4f4',r:72,logo:'vitoria-sc',sh:'#111111',so:'#f4f4f4',f:'4-3-3'},
 {s:'FAM',n:'Famalicão',c1:'#18467c',c2:'#f4f4f4',a1:'#f4f4f4',a2:'#18467c',r:73,logo:'fc-famalicao',sh:'#f4f4f4',so:'#18467c',f:'4-2-3-1'},
 {s:'GIL',n:'Gil Vicente',c1:'#e3262b',c2:'#1f3a8a',a1:'#f4f4f4',a2:'#1f3a8a',r:72,logo:'gil-vicente',sh:'#1f3a8a',so:'#e3262b',f:'4-3-3'},
 {s:'SCL',n:'Santa Clara',c1:'#d9291c',c2:'#f4f4f4',a1:'#f4f4f4',a2:'#d9291c',r:70,logo:'cd-santa-clara',sh:'#f4f4f4',so:'#d9291c',f:'3-4-3'},
 {s:'MOR',n:'Moreirense',c1:'#145f25',c2:'#f4f4f4',a1:'#f4f4f4',a2:'#145f25',r:70,logo:'moreirense',sh:'#f4f4f4',so:'#145f25',f:'4-3-3'},
 {s:'RAV',n:'Rio Ave',c1:'#009036',c2:'#f4f4f4',a1:'#f4f4f4',a2:'#009036',r:69,logo:'rio-ave',kp:'vstripes',sh:'#f4f4f4',so:'#009036',f:'4-4-2'},
 {s:'ARO',n:'Arouca',c1:'#f2d000',c2:'#1d3f8f',a1:'#1d3f8f',a2:'#f2d000',r:69,logo:'fc-arouca',sh:'#1d3f8f',so:'#f2d000',f:'4-2-3-1'},
 {s:'ESL',n:'Estoril Praia',c1:'#ffe302',c2:'#2b55a2',a1:'#2b55a2',a2:'#ffe302',r:69,logo:'estoril-praia',sh:'#2b55a2',so:'#ffe302',f:'4-3-3'},
 {s:'CPA',n:'Casa Pia',c1:'#111111',c2:'#f4f4f4',a1:'#f4f4f4',a2:'#e40b1d',r:68,logo:'casa-pia',sh:'#111111',so:'#111111',f:'3-5-2'},
 {s:'CDN',n:'Nacional',c1:'#111111',c2:'#f4f4f4',a1:'#ebbd04',a2:'#111111',r:68,logo:'cd-nacional-madeira',kp:'vstripes',sh:'#111111',so:'#111111',f:'4-4-2'},
 {s:'EAM',n:'Estrela da Amadora',c1:'#df362a',c2:'#3f9153',a1:'#f4f4f4',a2:'#3f9153',r:67,logo:'estrela-amadora',kp:'vstripes',sh:'#f4f4f4',so:'#df362a',f:'4-2-3-1'},
 {s:'ALV',n:'Alverca',c1:'#d51a10',c2:'#f5c518',a1:'#f4f4f4',a2:'#314f92',r:67,logo:'fc-alverca',sh:'#f4f4f4',so:'#d51a10',f:'4-3-3'},
 {s:'CSM',n:'Marítimo',c1:'#c8102e',c2:'#0a7a3d',a1:'#f4f4f4',a2:'#0a7a3d',r:66,logo:'maritimo',kp:'halves',sh:'#f4f4f4',so:'#c8102e',f:'4-4-2'},
 {s:'ACV',n:'Académico de Viseu',c1:'#111111',c2:'#f4f4f4',a1:'#f4f4f4',a2:'#111111',r:65,logo:'academico-de-viseu',sh:'#111111',so:'#111111',f:'4-4-2'}];
// clubes que já existiam no jogo e passam a jogar a liga
const PT_MOVE=['SLB','FCP','SCP','SCB'];
const PT_YN={f:['João','Diogo','Tiago','Rúben','Gonçalo','Rafael','Pedro','André','Bruno','Miguel','Nuno','Ricardo','Hugo','Samuel','Leandro','Rodrigo','Francisco','Afonso','Martim','Tomás','Duarte','Vasco'],
 l:['Silva','Santos','Ferreira','Pereira','Oliveira','Costa','Rodrigues','Martins','Sousa','Fernandes','Gonçalves','Gomes','Lopes','Marques','Carvalho','Almeida','Ribeiro','Pinto','Teixeira','Moreira','Mendes','Correia','Vieira','Monteiro','Neves','Cunha']};
const PT_BR={f:['Gabriel','Lucas','Matheus','Vinícius','Felipe','Gustavo','Thiago','Caio','Igor','Wesley','Kauã','Renan'],l:['Souza','Almeida','Ribeiro','Barbosa','Araújo','Cardoso','Nascimento','Batista','Rocha','Dias']};

(function(){const lg='pt';
 for(const T of PT_TEAMS){if(TEAMS.some(x=>x.s===T.s))continue;const{f,kp,sh,so,...t}=T;TEAMS.push({...t,g:lg,kit:kp});X_FORM[T.s]=f;X_KITS[T.s]={...(kp?{p:kp}:{}),sh,so}}
 for(const c of PT_MOVE){const T=TEAMS.find(x=>x.s===c);if(T)T.g=lg}
 const ids=TEAMS.map((t,i)=>i).filter(i=>TEAMS[i].g===lg);
 for(let k=OT.length-1;k>=0;k--)if(TEAMS[OT[k]].g===lg)OT.splice(k,1);
 for(const i of ids)if(!CLUBS.includes(i))CLUBS.push(i);
 LEAGUES[lg]={n:'Liga Portugal',logo:'liga-portugal-white',ids};if(!LG_KEYS.includes(lg))LG_KEYS.push(lg);GROUPS[lg]=LEAGUES[lg];
 ALLC.length=0;ALLC.push(...CLUBS,...OT);
 const byName={};for(const p of PDB)if(!byName[p.n])byName[p.n]=p;
 let seed=351;const sr=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const need=['GK','GK','GK','CB','CB','CB','CB','LB','RB','DM','CM','CM','CM','AM','LW','RW','ST','ST','CB','CM','RW','LW','ST','RB','LB'];
 const fill=[...PT_TEAMS.map(T=>[T,24]),...PT_MOVE.map(c=>[TEAMS.find(x=>x.s===c),23]).filter(x=>x[0])];
 for(const[T,max]of fill){const code=T.s,ids=(SQUADS[code]=SQUADS[code]||[]);if(ids.length>=max)continue;const pos=ids.map(id=>PDB[id].pos),used=new Set(ids.map(id=>PDB[id].num));let k=0;
  while(ids.length<max){const ps=need[k%need.length];k++;const cnt=pos.filter(x=>x===ps).length,want=need.filter(x=>x===ps).length;if(cnt>=want&&k<need.length)continue;
   const br=sr()<.28,N=br?PT_BR:PT_YN;let nm,tries=0;do nm=N.f[(sr()*N.f.length)|0]+' '+(br?PT_BR:PT_YN).l[(sr()*(br?PT_BR:PT_YN).l.length)|0];while(byName[nm]&&++tries<60);
   let num=ps==='GK'&&!used.has(1)?1:1+((sr()*39)|0);while(used.has(num))num++;used.add(num);
   const sk=br?(sr()<.45?5:sr()<.5?3:1):(sr()<.12?5:sr()<.2?3:1),star=k<=4&&sr()<.5?2:0;
   const p={id:PDB.length,n:nm,pos:ps,num,ovr:Math.min(T.r+3,Math.max(56,T.r-3-((sr()*6)|0)+star)),age:18+((sr()*15)|0),sk,hc:sk>=3?0:(sr()*3)|0,hs:(sr()*4)|0,bd:(sr()*2)|0,code,nat:br?'BRA':'POR'};
   PDB.push(p);byName[nm]=p;ids.push(p.id);pos.push(ps)}}
})();
