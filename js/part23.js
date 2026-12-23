/* ================= PARTE 23: Liga Portugal e Taça de Portugal ligadas a todo o jogo ================= */
// seletor de times, cores, logos e país
if(!PK_ORDER.includes('pt'))PK_ORDER.splice(Math.max(0,PK_ORDER.indexOf('sel')),0,'pt');
CUP_INFO.pt=['Taça de Portugal','cup-pt'];
EL_N.pt=2;ECL_N.pt=1;
LG_TH.pt='#1f2a4c';
CMP_COL.pt=['#101a3c','#2a3f8f','#ffd166'];CMP_COL.cup_pt=['#073d25','#0aa86b','#ff4a4a'];
LG_NAT.pt='POR';LG_CTY.pt='por';if(!LG_ALL.includes('pt'))LG_ALL.push('pt');
{const i=PK_CTY.findIndex(c=>c.k==='sel');PK_CTY.splice(i<0?PK_CTY.length:i,0,{k:'por',f:'pt',c:['#006600','#ff0000','#ffcc00'],lgs:['pt']})}
LOGO_LIGHTBG['liga-portugal-white']='liga-portugal-navy';LOGO_DARKBG['cup-pt']='cup-pt-white';
LOGO_BACK['liga-portugal-navy']='liga-portugal-white';LOGO_BACK['cup-pt-white']='cup-pt';
K('cty_por','Portugal','Portugal','Portugal','Portugal','Portogallo','Portugal');

// vagas na Champions: os dois primeiros de Portugal (os outros países como antes)
clQualify=function(L){const set=new Set();const tbs={[L.lg]:table(L)};for(const k in L.ox||{})tbs[k]=table(L.ox[k]);
 for(const k of LG_KEYS)if(tbs[k])tbs[k].slice(0,{pl:5,ll:5,de:4,it:4,l1:4,nl:2,pt:2}[k]||4).forEach(r=>set.add(r.i));for(const c of OT)set.add(c);
 const ch=L.cl&&L.cl.ch;if(ch!=null&&!set.has(ch)){const weak=OT.slice().sort((a,b)=>clubStr(L.w,a)-clubStr(L.w,b))[0];set.delete(weak);set.add(ch)}
 const arr=[...set];while(arr.length>36){const weak=arr.filter(i=>lgOf(i)==='ot').sort((a,b)=>clubStr(L.w,a)-clubStr(L.w,b))[0];if(weak==null)break;arr.splice(arr.indexOf(weak),1)}
 return arr};
// Taça de Portugal: os 18 da liga e o Torreense, campeão da Taça em 2026
{const _mc=mkCup;mkCup=function(L,k){if(k!=='pt')return _mc(L,k);const ids0=LEAGUES.pt.ids,trr=TEAMS.findIndex(t=>t.s==='TRR');
 if(trr<0||ids0.includes(trr))return _mc(L,k);LEAGUES.pt.ids=ids0.concat(trr);try{return _mc(L,k)}finally{LEAGUES.pt.ids=ids0}}}
// outras competições: copas de todos os países com liga
cmpOthersList=function(C){const mine=new Set(cmpMine(C)),L=C.L,out=[];
 for(const k of LG_ALL)if(!mine.has(k)&&cmpInfo(C,k))out.push(k);
 for(const k of LG_KEYS.map(x=>'cup_'+x))if(!mine.has(k)&&L[k]&&L[k].teams)out.push(k);
 for(const u of['cl','el','ecl'])if(!mine.has(u)&&(u==='cl'?L.cl:L[u]))out.push(u);return out};

// história e títulos reais (até 2025/26: Porto campeão invicto; Torreense ganhou a Taça)
Object.assign(HIST,{
 VSC:[1922,'Guimarães','D. Afonso Henriques','Conquistadores','Da cidade-berço de Portugal, tem uma das torcidas mais apaixonadas do país. Ganhou a Taça de Portugal em 2013, contra o Benfica.','Portugal'],
 FAM:[1931,'Vila Nova de Famalicão','Municipal 22 de Junho','Famalicenses','Voltou à elite em 2019 e virou presença fixa na parte de cima da tabela; terminou em quinto lugar em 2025/26.','Portugal'],
 GIL:[1924,'Barcelos','Cidade de Barcelos','Galos','Leva no escudo o galo de Barcelos. Fez em 2025/26 uma das melhores campanhas da sua história na elite.','Portugal'],
 SCL:[1927,'Ponta Delgada','São Miguel','Açorianos','O clube dos Açores na elite: joga no meio do Atlântico e já levou a ilha às competições europeias.','Portugal'],
 MOR:[1938,'Moreira de Cónegos','Comendador Joaquim de Almeida Freitas','Cónegos','Clube de uma pequena vila do Minho que ganhou a Taça da Liga em 2017 e vive na primeira divisão.','Portugal'],
 RAV:[1939,'Vila do Conde','Arcos','Vilacondenses','Clube de Vila do Conde, no litoral norte, que chegou a duas finais nacionais em 2014 e disputou a Europa League.','Portugal'],
 ARO:[1952,'Arouca','Municipal de Arouca','Arouquenses','Subiu à elite pela primeira vez em 2013 e, saindo de uma vila serrana, chegou às competições europeias.','Portugal'],
 ESL:[1939,'Estoril','António Coimbra da Mota','Canarinhos','Clube da costa de Cascais, de amarelo e azul, que revela jogadores e já disputou a Europa League.','Portugal'],
 CPA:[1920,'Lisboa','Pina Manique','Gansos','Fundado por antigos alunos da Casa Pia de Lisboa. Voltou à primeira divisão em 2022, depois de 83 anos.','Portugal'],
 CDN:[1910,'Funchal','Choupana','Alvinegros','Clube da Madeira onde Cristiano Ronaldo jogou na base antes de ir para o Sporting.','Portugal'],
 EAM:[1932,'Amadora','José Gomes','Tricolores','Clube da Amadora que ganhou a Taça de Portugal em 1990 e renasceu depois de ser refundado.','Portugal'],
 ALV:[1939,'Alverca do Ribatejo','Complexo do FC Alverca','Ribatejanos','Foi satélite do Benfica nos anos 1990 e voltou à elite em 2025.','Portugal'],
 CSM:[1910,'Funchal','Estádio do Marítimo','Verde-rubros','O maior clube da Madeira, campeão de Portugal em 1926. Volta à primeira divisão em 2026/27.','Portugal'],
 ACV:[1914,'Viseu','Fontelo','Viriatos','Clube de Viseu que volta à primeira divisão em 2026/27, 37 anos depois.','Portugal']});
for(const[c,v]of Object.entries({SLB:{lg:38,cup:26},FCP:{lg:31,cup:20},SCP:{lg:21,cup:18},SCB:{cup:3},VSC:{cup:1},EAM:{cup:1},TRR:{cup:1}}))TROF[c]=Object.assign(TROF[c]||{},v);

// logos embutidos: a troca branco/azul-marinho usa o nome guardado em data-lg
logoFix=function(root){const R=root||document;for(const im of R.querySelectorAll('img[data-lg],img[src*="logos/"]')){let cur=im.getAttribute('data-lg');
 if(!cur){const m=(im.getAttribute('src')||'').match(/logos\/([^/?#]+)\.png/);if(!m)continue;cur=m[1]}
 const base=LOGO_BACK[cur]||cur;if(!LOGO_LIGHTBG[base]&&!LOGO_DARKBG[base])continue;
 const light=bgIsLight(im);let want=base;if(light&&LOGO_LIGHTBG[base])want=LOGO_LIGHTBG[base];if(!light&&LOGO_DARKBG[base])want=LOGO_DARKBG[base];
 if(want!==cur)im.setAttribute('src',`logos/${want}.png`)}};
