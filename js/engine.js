// SoccerGame — motor da partida (física, IA, regras, pênaltis)
const W=1050,H=680,GW=92,GH=26,GD=22,BXD=165,BXW=403,SXD=55,SXW=183,G=300,RUN=56;
const rnd=Math.random,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,gauss=()=>(rnd()+rnd()+rnd()-1.5)*1.15;

const TEAMS=[
{s:'BRA',n:'Brasil',c1:'#ffd400',c2:'#0b8a3e',a1:'#1f4fb5',a2:'#ffd400',r:88},
{s:'ARG',n:'Argentina',c1:'#8fc9f2',c2:'#ffffff',a1:'#1c1f4a',a2:'#8fc9f2',r:87},
{s:'FRA',n:'França',c1:'#213a8f',c2:'#ffffff',a1:'#f4f4f4',a2:'#213a8f',r:86},
{s:'ALE',n:'Alemanha',c1:'#f4f4f4',c2:'#151515',a1:'#1a1a1a',a2:'#e23b3b',r:85},
{s:'ESP',n:'Espanha',c1:'#c8102e',c2:'#ffc400',a1:'#f4f4f4',a2:'#c8102e',r:85},
{s:'ING',n:'Inglaterra',c1:'#f4f4f4',c2:'#cf142b',a1:'#cf142b',a2:'#f4f4f4',r:84},
{s:'POR',n:'Portugal',c1:'#9b1b30',c2:'#0f6b3a',a1:'#f0f0f0',a2:'#9b1b30',r:84},
{s:'ITA',n:'Itália',c1:'#1f5fd1',c2:'#ffffff',a1:'#f4f4f4',a2:'#1f5fd1',r:83},
{s:'ARS',n:'Arsenal',c1:'#ef0107',c2:'#ffffff',a1:'#f5d10a',a2:'#1b2a4a',r:88,g:'pl',logo:'arsenal'},
{s:'AVL',n:'Aston Villa',c1:'#670e36',c2:'#95bfe5',a1:'#f4f4f4',a2:'#670e36',r:82,g:'pl',logo:'aston-villa'},
{s:'BOU',n:'Bournemouth',c1:'#da291c',c2:'#111111',a1:'#f4f4f4',a2:'#111111',r:79,g:'pl',logo:'afc-bournemouth'},
{s:'BRE',n:'Brentford',c1:'#e30613',c2:'#ffffff',a1:'#111111',a2:'#ffd200',r:78,g:'pl',logo:'brentford'},
{s:'BHA',n:'Brighton',c1:'#0057b8',c2:'#ffffff',a1:'#ffd200',a2:'#0057b8',r:80,g:'pl',logo:'brighton-and-hove-albion'},
{s:'CHE',n:'Chelsea',c1:'#034694',c2:'#ffffff',a1:'#f4f4f4',a2:'#034694',r:85,g:'pl',logo:'chelsea'},
{s:'COV',n:'Coventry City',c1:'#59c3f2',c2:'#ffffff',a1:'#1a1a1a',a2:'#59c3f2',r:74,g:'pl',logo:'coventry-city'},
{s:'CRY',n:'Crystal Palace',c1:'#1b458f',c2:'#c4122e',a1:'#f4f4f4',a2:'#c4122e',r:80,g:'pl',logo:'crystal-palace'},
{s:'EVE',n:'Everton',c1:'#003399',c2:'#ffffff',a1:'#f4f4f4',a2:'#003399',r:78,g:'pl',logo:'everton'},
{s:'FUL',n:'Fulham',c1:'#f4f4f4',c2:'#111111',a1:'#111111',a2:'#cc0000',r:78,g:'pl',logo:'fulham'},
{s:'HUL',n:'Hull City',c1:'#f18a01',c2:'#111111',a1:'#f4f4f4',a2:'#f18a01',r:73,g:'pl',logo:'hull-city'},
{s:'IPS',n:'Ipswich Town',c1:'#0044a9',c2:'#ffffff',a1:'#de2c37',a2:'#ffffff',r:74,g:'pl',logo:'ipswich-town'},
{s:'LEE',n:'Leeds United',c1:'#f4f4f4',c2:'#0060a9',a1:'#0060a9',a2:'#ffe003',r:76,g:'pl',logo:'leeds-united'},
{s:'LIV',n:'Liverpool',c1:'#c8102e',c2:'#ffffff',a1:'#f4f4f4',a2:'#c8102e',r:87,g:'pl',logo:'liverpool-fc'},
{s:'MCI',n:'Manchester City',c1:'#6cabdd',c2:'#ffffff',a1:'#1c2c5b',a2:'#6cabdd',r:87,g:'pl',logo:'manchester-city'},
{s:'MUN',n:'Manchester United',c1:'#da291c',c2:'#111111',a1:'#f4f4f4',a2:'#da291c',r:83,g:'pl',logo:'manchester-united'},
{s:'NEW',n:'Newcastle',c1:'#1a1a1a',c2:'#ffffff',a1:'#3fa9f5',a2:'#111111',r:83,g:'pl',logo:'newcastle-united'},
{s:'NFO',n:'Nottingham Forest',c1:'#dd0000',c2:'#ffffff',a1:'#f4f4f4',a2:'#dd0000',r:79,g:'pl',logo:'nottingham-forest'},
{s:'SUN',n:'Sunderland',c1:'#eb172b',c2:'#ffffff',a1:'#111111',a2:'#eb172b',r:76,g:'pl',logo:'sunderland'},
{s:'TOT',n:'Tottenham',c1:'#f4f4f4',c2:'#132257',a1:'#132257',a2:'#f4f4f4',r:82,g:'pl',logo:'tottenham-hotspur'},
{s:'ALA',n:'Alavés',c1:'#0761af',c2:'#ffffff',a1:'#1a1a1a',a2:'#f2b705',r:74,g:'ll',logo:'deportivo-alaves'},
{s:'ATH',n:'Athletic Club',c1:'#ee2523',c2:'#ffffff',a1:'#1a1a1a',a2:'#ee2523',r:82,g:'ll',logo:'athletic-club-bilbao'},
{s:'ATM',n:'Atlético de Madrid',c1:'#cb3524',c2:'#ffffff',a1:'#1c2c4c',a2:'#cb3524',r:85,g:'ll',logo:'atletico-madrid'},
{s:'BAR',n:'Barcelona',c1:'#a50044',c2:'#004d98',a1:'#f4d03f',a2:'#a50044',r:88,g:'ll',logo:'fc-barcelona'},
{s:'BET',n:'Real Betis',c1:'#00954c',c2:'#ffffff',a1:'#1a1a1a',a2:'#00954c',r:80,g:'ll',logo:'real-betis-balompie'},
{s:'CEL',n:'Celta de Vigo',c1:'#8ac3ee',c2:'#ffffff',a1:'#c8102e',a2:'#ffffff',r:77,g:'ll',logo:'celta-vigo'},
{s:'DEP',n:'Deportivo',c1:'#f4f4f4',c2:'#0067b1',a1:'#1a1a1a',a2:'#0067b1',r:73,g:'ll',logo:'deportivo-la-coruna'},
{s:'ELC',n:'Elche',c1:'#f4f4f4',c2:'#05642c',a1:'#05642c',a2:'#ffffff',r:74,g:'ll',logo:'elche-cf'},
{s:'RCD',n:'Espanyol',c1:'#007fc8',c2:'#ffffff',a1:'#1a1a1a',a2:'#007fc8',r:75,g:'ll',logo:'rcd-espanyol-barcelona'},
{s:'GET',n:'Getafe',c1:'#005999',c2:'#ffffff',a1:'#d91a21',a2:'#ffffff',r:75,g:'ll',logo:'getafe-cf'},
{s:'LEV',n:'Levante',c1:'#b4053f',c2:'#004d98',a1:'#f4f4f4',a2:'#b4053f',r:73,g:'ll',logo:'levante-ud'},
{s:'MAL',n:'Málaga',c1:'#6dafdf',c2:'#ffffff',a1:'#1a1a1a',a2:'#6dafdf',r:71,g:'ll',logo:'malaga-cf'},
{s:'OSA',n:'Osasuna',c1:'#d91a21',c2:'#0a346f',a1:'#f4f4f4',a2:'#0a346f',r:76,g:'ll',logo:'osasuna'},
{s:'RAC',n:'Racing Santander',c1:'#f4f4f4',c2:'#00754a',a1:'#1a1a1a',a2:'#00754a',r:73,g:'ll',logo:'racing-santander'},
{s:'RAY',n:'Rayo Vallecano',c1:'#f4f4f4',c2:'#e53027',a1:'#1a1a1a',a2:'#e53027',r:76,g:'ll',logo:'rayo-vallecano'},
{s:'RMA',n:'Real Madrid',c1:'#f5f5f5',c2:'#1f3f8f',a1:'#1a1a2e',a2:'#f5c518',r:88,g:'ll',logo:'real-madrid'},
{s:'RSO',n:'Real Sociedad',c1:'#0067b1',c2:'#ffffff',a1:'#f4f4f4',a2:'#0067b1',r:80,g:'ll',logo:'real-sociedad'},
{s:'SEV',n:'Sevilla',c1:'#f4f4f4',c2:'#d81e05',a1:'#d81e05',a2:'#f4f4f4',r:77,g:'ll',logo:'sevilla-fc'},
{s:'VAL',n:'Valencia',c1:'#f4f4f4',c2:'#111111',a1:'#ee7c22',a2:'#111111',r:77,g:'ll',logo:'valencia-cf'},
{s:'VIL',n:'Villarreal',c1:'#ffe114',c2:'#005187',a1:'#10305e',a2:'#ffe114',r:82,g:'ll',logo:'villarreal-cf'},
{s:'PSG',n:'Paris Saint-Germain',c1:'#004170',c2:'#da291c',a1:'#f4f4f4',a2:'#004170',r:88,g:'ot',logo:'paris-saint-germain-psg'},
{s:'BAY',n:'Bayern de Munique',c1:'#dc052d',c2:'#ffffff',a1:'#1a1a1a',a2:'#dc052d',r:88,g:'ot',logo:'bayern-munich'},
{s:'INT',n:'Inter de Milão',c1:'#0068a8',c2:'#111111',a1:'#f4f4f4',a2:'#0068a8',r:85,g:'ot',logo:'inter-milan'},
{s:'BVB',n:'Borussia Dortmund',c1:'#fde100',c2:'#111111',a1:'#111111',a2:'#fde100',r:83,g:'ot',logo:'borussia-dortmund'},
{s:'NAP',n:'Napoli',c1:'#12a0d7',c2:'#ffffff',a1:'#f4f4f4',a2:'#12a0d7',r:83,g:'ot',logo:'napoli'},
{s:'ROM',n:'Roma',c1:'#8e1f2f',c2:'#f0bc42',a1:'#f4f4f4',a2:'#8e1f2f',r:80,g:'ot',logo:'roma'},
{s:'COM',n:'Como',c1:'#1c3f94',c2:'#ffffff',a1:'#f4f4f4',a2:'#1c3f94',r:79,g:'ot',logo:'como-1907'},
{s:'RBL',n:'RB Leipzig',c1:'#f4f4f4',c2:'#dd0741',a1:'#0c2043',a2:'#dd0741',r:80,g:'ot',logo:'rb-leipzig'},
{s:'VFB',n:'Stuttgart',c1:'#f4f4f4',c2:'#e32219',a1:'#e32219',a2:'#ffffff',r:79,g:'ot',logo:'vfb-stuttgart'},
{s:'LIL',n:'Lille',c1:'#e01e13',c2:'#1d2a5b',a1:'#f4f4f4',a2:'#1d2a5b',r:79,g:'ot',logo:'losc-lille'},
{s:'RCL',n:'Lens',c1:'#fbe200',c2:'#ed1c24',a1:'#111111',a2:'#fbe200',r:78,g:'ot',logo:'rc-lens'},
{s:'FCP',n:'Porto',c1:'#1f4b9e',c2:'#ffffff',a1:'#f4f4f4',a2:'#1f4b9e',r:80,g:'ot',logo:'fc-porto'},
{s:'SCP',n:'Sporting',c1:'#008057',c2:'#ffffff',a1:'#111111',a2:'#008057',r:81,g:'ot',logo:'sporting-cp'},
{s:'PSV',n:'PSV',c1:'#ed1c24',c2:'#ffffff',a1:'#111111',a2:'#ed1c24',r:79,g:'ot',logo:'psv-eindhoven'},
{s:'FEY',n:'Feyenoord',c1:'#e0001b',c2:'#ffffff',a1:'#111111',a2:'#e0001b',r:77,g:'ot',logo:'feyenoord'},
{s:'BRU',n:'Club Brugge',c1:'#0067b1',c2:'#111111',a1:'#f4f4f4',a2:'#0067b1',r:77,g:'ot',logo:'club-brugge'},
{s:'GAL',n:'Galatasaray',c1:'#a90432',c2:'#fdb912',a1:'#f4f4f4',a2:'#a90432',r:80,g:'ot',logo:'galatasaray'},
{s:'FEN',n:'Fenerbahçe',c1:'#1c2c5b',c2:'#ffed00',a1:'#f4f4f4',a2:'#1c2c5b',r:79,g:'ot',logo:'fenerbahce'},
{s:'SHK',n:'Shakhtar',c1:'#f47b20',c2:'#111111',a1:'#f4f4f4',a2:'#f47b20',r:75,g:'ot',logo:'shakhtar-donetsk'},
{s:'SLA',n:'Slavia Praha',c1:'#e4001b',c2:'#ffffff',a1:'#111111',a2:'#e4001b',r:74,g:'ot',logo:'slavia-praha'},
{s:'SLO',n:'Slovan Bratislava',c1:'#6cace4',c2:'#ffffff',a1:'#1c2c5b',a2:'#ffffff',r:70,g:'ot',logo:'sk-slovan-bratislava'},
{s:'AEK',n:'AEK Atenas',c1:'#f9dd16',c2:'#111111',a1:'#111111',a2:'#f9dd16',r:74,g:'ot',logo:'aek-athens'},
{s:'LAS',n:'LASK',c1:'#111111',c2:'#ffffff',a1:'#f4f4f4',a2:'#111111',r:72,g:'ot',logo:'lask'},
{s:'BOD',n:'Bodø/Glimt',c1:'#ffdd00',c2:'#111111',a1:'#f4f4f4',a2:'#111111',r:74,g:'ot',logo:'fk-bodo-glimt'},
{s:'VIK',n:'Viking',c1:'#1f3c88',c2:'#ffffff',a1:'#f4f4f4',a2:'#1f3c88',r:70,g:'ot',logo:'viking-fk'},
{s:'SAB',n:'Sabah',c1:'#6a1b4d',c2:'#ffffff',a1:'#f4f4f4',a2:'#6a1b4d',r:68,g:'ot',logo:'sabah-fk'}];
const SEL=TEAMS.map((t,i)=>i).filter(i=>!TEAMS[i].g),PL=TEAMS.map((t,i)=>i).filter(i=>TEAMS[i].g==='pl');
const LL=TEAMS.map((t,i)=>i).filter(i=>TEAMS[i].g==='ll'),CLUBS=PL.concat(LL),OT=TEAMS.map((t,i)=>i).filter(i=>TEAMS[i].g==='ot'),ALLC=CLUBS.concat(OT);
// ligas do jogo: cada uma com seus 20 clubes
const LEAGUES={pl:{n:'Premier League',logo:'premier-league-white',ids:PL},ll:{n:'LaLiga',logo:'laliga-white',ids:LL}};
// ligas que têm campeonato no jogo; "Outros" agrupa os clubes da Champions sem liga (por enquanto)
const LG_KEYS=Object.keys(LEAGUES);
const GROUPS={...LEAGUES,ot:{n:'Outros',logo:'ucl-white',ids:OT}};
const lgOf=club=>TEAMS[club]&&TEAMS[club].g;

// dificuldade da CPU: tkP = chance de cada desarme dar certo, tkCd = intervalo entre botes, slide = carrinhos, crea = criatividade
const DIFFS=[
{react:.6,spd:.86,tkP:.16,tkCd:1.6,slide:.02,shotErr:.2,passErr:.17,gk:.4,press:1,passRate:.22,penMiss:.25,crea:.4},
{react:.45,spd:.91,tkP:.24,tkCd:1.3,slide:.05,shotErr:.15,passErr:.12,gk:.52,press:1,passRate:.28,penMiss:.18,crea:.6},
{react:.32,spd:.96,tkP:.32,tkCd:1.05,slide:.09,shotErr:.11,passErr:.08,gk:.63,press:2,passRate:.34,penMiss:.12,crea:.85},
{react:.22,spd:1,tkP:.41,tkCd:.85,slide:.14,shotErr:.075,passErr:.05,gk:.74,press:2,passRate:.4,penMiss:.08,crea:1},
{react:.15,spd:1.04,tkP:.5,tkCd:.7,slide:.2,shotErr:.05,passErr:.035,gk:.84,press:3,passRate:.46,penMiss:.04,crea:1.2}];
const MATE={react:.28,spd:.96,tkP:.32,tkCd:1,slide:.05,shotErr:.1,passErr:.06,gk:.66,press:1,passRate:.34,penMiss:.1,crea:.85};

// formações: [kx, ky, bx, papel]  papel 0 GOL 1 DEF 2 MEI 3 ATA
const GKR=[.03,.5,.03,0],D4=[[.2,.14,.2,1],[.17,.38,.17,1],[.17,.62,.17,1],[.2,.86,.2,1]];
const FORMS={
 '4-4-2':[GKR,...D4,[.36,.16,.44,2],[.33,.4,.4,2],[.33,.6,.4,2],[.36,.84,.44,2],[.45,.38,.62,3],[.45,.62,.62,3]],
 '4-3-3':[GKR,...D4,[.33,.3,.42,2],[.3,.5,.34,2],[.33,.7,.42,2],[.44,.18,.64,3],[.46,.5,.66,3],[.44,.82,.64,3]],
 '3-5-2':[GKR,[.18,.25,.18,1],[.16,.5,.16,1],[.18,.75,.18,1],[.36,.1,.48,2],[.32,.32,.42,2],[.3,.5,.35,2],[.32,.68,.42,2],[.36,.9,.48,2],[.45,.38,.62,3],[.45,.62,.62,3]],
 '4-2-3-1':[GKR,...D4,[.28,.38,.33,2],[.28,.62,.33,2],[.38,.18,.5,3],[.39,.5,.5,2],[.38,.82,.5,3],[.46,.5,.66,3]]};
const STYLES={def:{shift:-.06,press:0,pass:-.04},bal:{shift:0,press:0,pass:0},att:{shift:.06,press:0,pass:.05},hp:{shift:.04,press:1,pass:.02}};
const SKIN=['#ffdbac','#f1c27d','#e0ac69','#c68642','#8d5524','#5c3a1e','#f7d7c4','#3e2718'];
const EYES=['#3a2416','#5e3a1f','#7d6a3c','#4f7d45','#3f74ad','#7c8c99'];
const HAIR=['#141414','#3a2414','#6b4a2b','#c9a15a','#a0522d','#cfcfcf','#efe3a0','#b2441c','#f6f2e8'];
const BOOTS=['#141414','#f4f4f4','#d8b13a','#ff4fa3','#2f7dff','#ff7a1a','#b6ff3b'];
const N_HS=46,N_BD=14,N_CEL=12;
const POS_SPD={GK:.9,CB:.97,LB:1.04,RB:1.04,DM:.98,CM:1,AM:1.01,LW:1.05,RW:1.05,ST:1.02};

let S={diff:2,dur:5,sound:true,cam:'tv',autoReplay:true,btn:1,mini:true,lang:null};
let M=null;

/* ---------- som ---------- */
const sfx=(()=>{let ac=null,buf=null,cg=null,lvl=0;
 function init(){if(ac||!S.sound)return;try{ac=new(window.AudioContext||window.webkitAudioContext)();const n=ac.sampleRate*2;buf=ac.createBuffer(1,n,ac.sampleRate);const d=buf.getChannelData(0);for(let i=0;i<n;i++)d[i]=rnd()*2-1;
  const s=ac.createBufferSource();s.buffer=buf;s.loop=true;const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=650;f.Q.value=.5;cg=ac.createGain();cg.gain.value=0;s.connect(f).connect(cg).connect(ac.destination);s.start();crowd(lvl)}catch(e){ac=null}}
 function ok(){return ac&&S.sound}
 function nz(dur,freq,g){if(!ok())return;const s=ac.createBufferSource();s.buffer=buf;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=freq;const gn=ac.createGain();const t=ac.currentTime;gn.gain.setValueAtTime(g,t);gn.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f).connect(gn).connect(ac.destination);s.start(t,rnd()*1.5);s.stop(t+dur+.02)}
 function tone(fr,dur,g,type,delay=0,vib=0){if(!ok())return;const t=ac.currentTime+delay;const o=ac.createOscillator();o.type=type;o.frequency.value=fr;const gn=ac.createGain();gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(g,t+.02);gn.gain.setValueAtTime(g,t+dur-.05);gn.gain.linearRampToValueAtTime(0,t+dur);
  if(vib){const l=ac.createOscillator();l.frequency.value=32;const lg=ac.createGain();lg.gain.value=vib;l.connect(lg).connect(o.frequency);l.start(t);l.stop(t+dur)}o.connect(gn).connect(ac.destination);o.start(t);o.stop(t+dur+.02)}
 function crowd(v,ramp=.6){lvl=v;if(!ok()||!cg)return;const t=ac.currentTime;cg.gain.cancelScheduledValues(t);cg.gain.setValueAtTime(cg.gain.value,t);cg.gain.linearRampToValueAtTime(v,t+ramp)}
 return{init,crowd,
  kick(sp){nz(.09,250+sp*1.4,Math.min(.55,.15+sp/1000))},
  touch(){nz(.05,500,.12)},
  post(){tone(820,.3,.18,'triangle');nz(.08,1800,.3)},
  click(){tone(660,.05,.05,'square')},
  move(){tone(440,.04,.035,'sine')},
  shutter(){nz(.12,4000,.25);tone(1500,.05,.05,'square',.06)},
  whistle(n=1){for(let i=0;i<n;i++)tone(2850,n>2&&i===n-1?.7:.26,.09,'sine',i*.34,140)},
  goal(){if(!ok())return;crowd(.42,.25);setTimeout(()=>crowd(.05,2.5),1800)},
  set(on){S.sound=on;if(on){init();crowd(lvl)}else if(cg&&ac){cg.gain.value=0}}};
})();

/* ---------- entrada (estado compartilhado) ---------- */
const I={sx:0,sy:0,wx:0,wy:0,held:{},down:{},up:{}};
function press(b){if(!I.held[b]){I.held[b]=true;I.down[b]=true}}
function release(b){if(I.held[b]){I.held[b]=false;I.up[b]=true}}
function clearInp(){I.down={};I.up={}}
function t_(k){return typeof t==='function'?t(k):k}

/* ---------- cores ---------- */
function rgb(h){const n=parseInt(h.slice(1),16);return[n>>16,(n>>8)&255,n&255]}
function clash(a,b){const x=rgb(a),y=rgb(b);return hyp(x[0]-y[0],x[1]-y[1],x[2]-y[2])<125}

/* ---------- partida ---------- */
// opt: {knock, demo, onEnd, form0, form1, style0, lu0, lu1 (fichas dos 11 na ordem da formação), proId}
function genCard(T,f,i){const r=f[3],o=Math.round(T.d.r-4+(r===3?1:0)+gauss()*2.5);
 return{id:null,nm:'',pos:r===0?'GK':r===1?'CB':r===2?'CM':'ST',num:i===0?1:i+1,o,sk:(rnd()*6)|0,hc:(rnd()*3)|0,hs:[0,0,1,1,2,4,5,6,8,12][(rnd()*10)|0],bd:(rnd()*4)|0,sl:rnd()<.15?1:0,so:rnd()<.15?1:0,tu:rnd()<.35?1:0,bc:(rnd()*7)|0,cel:1+((rnd()*N_CEL)|0),f:6.6}}
function newMatch(t0,t1,opt={}){
 const A=TEAMS[t0],B=TEAMS[t1];
 const k0={c1:A.c1,c2:A.c2,gk:'#ff9f1c'};
 const alt=clash(A.c1,B.c1);
 const k1={c1:alt?B.a1:B.c1,c2:alt?B.a2:B.c2,gk:clash('#2ec4b6',k0.c1)?'#c84bff':'#2ec4b6'};
 const demo=!!opt.demo,st0=STYLES[opt.style0||'bal'];
 const ai0=demo?DIFFS[2]:{...MATE,passRate:MATE.passRate+st0.pass};
 M={demo,knock:!!opt.knock,agg:opt.agg||null,onEnd:opt.onEnd||null,
  teams:[{i:t0,d:A,dir:1,kit:k0,ai:ai0,form:FORMS[opt.form0||'4-4-2'],fk:opt.form0||'4-4-2',shift:st0.shift,pressAdd:st0.press},
         {i:t1,d:B,dir:-1,kit:k1,ai:demo?DIFFS[2]:DIFFS[S.diff],form:FORMS[opt.form1||'4-4-2'],fk:opt.form1||'4-4-2',shift:0,pressAdd:0}],
  score:[0,0],players:[],tp:[[],[]],near:[[],[]],ol:[W,0],
  ball:{x:W/2,y:H/2,z:0,vx:0,vy:0,vz:0,owner:null,last:0,intended:null,kickT:9,gkTry:null,rot:0,kicker:null,kind:''},
  period:1,clock:0,half:(demo?3:S.dur)*30,state:'kickoff',stateT:0,ctrl:null,charge:0,charging:false,swCd:0,goals:[],view:'field',
  paused:false,pens:null,pk:null,lastScorer:0,ended:false,time:0,call:0,pro:null,replay:null,stepN:0};
 M.et=M.half/3;
 for(let t=0;t<2;t++){const T=M.teams[t],lu=t?opt.lu1:opt.lu0;for(let i=0;i<11;i++){const f=T.form[i],c=(lu&&lu[i])||genCard(T,f,i);
  const o=c.o;
  const p={team:t,i,role:f[3],kx:f[0],ky:f[1],bx:f[2],x:0,y:0,vx:0,vy:0,fx:T.dir,fy:0,ph:rnd()*6,stun:0,slide:0,kickCd:0,protect:0,dec:rnd()*.3,hold:0,
   tx:0,ty:0,want:0,manual:false,mx:0,my:0,sprint:false,dive:false,jx:0,jy:0,rt:null,
   pid:c.id,nm:c.nm||'',pos:c.pos,o,skin:clamp(c.sk|0,0,SKIN.length-1),ey:clamp(c.ey|0,0,EYES.length-1),hair:clamp(c.hc|0,0,HAIR.length-1),hs:clamp(c.hs|0,0,N_HS-1),bd:clamp(c.bd|0,0,N_BD-1),num:c.num||(i+1),
   sl:c.sl|0,so:c.so|0,tu:c.tu|0,bc:clamp(c.bc|0,0,BOOTS.length-1),fc:c.fc==null?-1:c.fc|0,gl:c.gl|0,cel:clamp(c.cel||1,1,N_CEL),pose:0,poseT:0,_cm:false,_mate:false,
   spd:(.92+(o-75)*.006)*(POS_SPD[c.pos]||1)*(.98+rnd()*.04),acc:clamp(1.35-(o-60)*.014,.55,1.35),pas:clamp(1.35-(o-60)*.014,.55,1.35),tq:clamp((o-60)/30,0,1),
   tkCd:rnd(),feint:0,fdir:1,run:0,supT:rnd(),sx:0,sy:0,assistFrom:null,assistT:-99,st:{g:0,a:0,pa:0,pc:0,tk:0,sh:0,sot:0,sv:0}};
  M.players.push(p);M.tp[t].push(p)}}
 if(opt.proId!=null){M.pro=M.tp[0].find(p=>p.pid===opt.proId)||null}
 setKickoff(0);
 // entrada no segundo tempo (reserva): o jogo começa no minuto da substituição, com o placar simulado até ali
 if(opt.start){const s0=opt.start;M.period=2;for(const T of M.teams)T.dir*=-1;M.clock=clamp((s0.min-45)/45,0,.98)*M.half;M.score=s0.score.slice();M.goals=s0.goals.slice();setKickoff(1);M.subIn=s0.min}
 if(typeof rtInit==='function')rtInit();
 if(opt.pre&&!opt.start&&!demo)M.intro={ph:'lu',t:0,pre:opt.pre};
 return M;
}
function wxp(T,n){return T.dir>0?n*W:W-n*W}
function wyp(T,n){return T.dir>0?n*H:H-n*H}
function gkOf(t){return M.tp[t][0]}

function setKickoff(team){
 const b=M.ball;M.rtk=null;M.cel=null;for(const p of M.players){p.pose=0;p.poseT=0;p._cm=false;p._mate=false}
 for(const p of M.players){const T=M.teams[p.team];p.x=wxp(T,p.kx);p.y=wyp(T,p.ky);p.vx=p.vy=0;p.stun=p.slide=0;p.fx=T.dir;p.fy=0;p.hold=0;p.rt=null;p.want=0;p.manual=false;p.kickCd=0;p.run=0;p.feint=0;
  if(p.team!==team&&hyp(p.x-W/2,p.y-H/2)<100){p.x=W/2-T.dir*100}}
 const T=M.teams[team],tp=M.tp[team];
 const fw=tp.filter(p=>p.role===3).sort((a,c)=>Math.abs(a.ky-.5)-Math.abs(c.ky-.5)),k=fw[0]||tp[10],m=fw[1]||tp.filter(p=>p.role===2).sort((a,c)=>c.kx-a.kx)[0];
 k.x=W/2-T.dir*12;k.y=H/2;m.x=W/2-T.dir*10;m.y=H/2+(T.dir>0?60:-60);
 b.x=W/2;b.y=H/2;b.z=b.vx=b.vy=b.vz=0;b.intended=null;b.owner=null;
 _rtq=true;take(k);_rtq=false;k.rt='kickoff';k.dec=.25;k.protect=1.5;
 b.x=k.x+k.fx*10;b.y=k.y;
 // saída do adversário: o controle fica com o nosso atacante, nunca com o jogador deles
 if(!M.demo)M.ctrl=M.pro||(team===0?k:(M.tp[0].filter(p=>p.role===3&&!p.off).sort((a,c)=>Math.abs(a.ky-.5)-Math.abs(c.ky-.5))[0]||M.tp[0].find(p=>p.role!==0&&!p.off)));
 M.state='kickoff';M.stateT=0;M.charge=0;M.charging=false;
}

function curMin(){const c=M.clock;switch(M.period){case 1:return c/M.half*45;case 2:return 45+c/M.half*45;case 3:return 90+c/M.et*15;default:return 105+c/M.et*15}}

function step(dt){
 M.stepN++;
 if(M.intro){if(typeof introStep==='function')introStep(dt);else M.intro=null;clearInp();return}
 if(M.state==='pens'){pensStep(dt);clearInp();return}
 if(M.replay){M.replay.t+=dt;if(M.replay.t>=M.replay.dur||I.down.a||I.down.b){M.replay=null;M.stateT=99}}
 M.stateT+=dt;
 const st=M.state;
 if(st==='kickoff'){if(M.stateT>1.1){M.state='play';M.stateT=0;if(!M.demo)sfx.whistle(1)}}
 else if(st==='restart'){const k=M.rtk;if(!k||M.ball.owner!==k){M.state='play';M.stateT=0;if(k){k.rt=null;k.protect=.25}M.rtk=null}}
 else if(st==='break'){if(M.stateT>2.6)nextPeriod()}
 else if(st==='goal'){const cd=M.demo?2.8:3.6;if(M.stateT>cd&&!M.replayDone&&!M.demo&&S.autoReplay&&typeof startGoalReplay==='function'){M.replayDone=true;startGoalReplay()}
  if(M.stateT>cd+.25&&!M.replay){M.replayDone=false;setKickoff(M.lastScorer^1)}}
 else if(st==='end'){if(M.stateT>2.4&&!M.ended){M.ended=true;finishMatch()}}
 if(M.state==='play'||M.state==='restart'){M.clock+=dt;M.time+=dt;if(M.call>0)M.call-=dt;const pl=M.period<=2?M.half:M.et;if(M.clock>=pl&&(M.state==='play'||M.stateT>.5)){M.clock=pl;endPeriod()}}
 if(!M.replay){sim(dt);if(M.rt)rtTick(dt)}
 if(typeof recFrame==='function'&&M.state!=='pens'&&!M.replay&&M.stepN%2===0)recFrame();
 clearInp();
}
function sim(dt){
 const st=M.state,active=st==='play'||st==='restart';
 if(active){assign();if(!M.demo)updateCtrl(dt);for(const p of M.players)think(p,dt)}
 else if(st==='goal')celebrate(dt);
 else for(const p of M.players){p.want=0;p.manual=false;p.sprint=false}
 for(const p of M.players)if(!p._cm)move(p,dt);
 if(active)separate();
 if(st==='restart')keepOff();
 else if(active){const o=M.ball.owner;if(o&&o.role===0&&o.hold>0)keepAway(o,44)}
 ballStep(dt,active);
}
function endPeriod(){
 const p=M.period;
 if(p===1||p===3){M.state='break';M.stateT=0;if(!M.demo){sfx.whistle(2);showMsg(t_(p===1?'mHalf':'mSwitch'),true,2.4)}return}
 const lvl=()=>M.score[0]+(M.agg?M.agg[0]:0)===M.score[1]+(M.agg?M.agg[1]:0);
 if(p===2){if(M.knock&&lvl()){M.state='break';M.stateT=0;if(!M.demo){sfx.whistle(3);showMsg(t_('mET'),false,2.4)}}else endMatch();return}
 if(lvl())startPens();else endMatch();
}
function nextPeriod(){M.period++;M.clock=0;for(const T of M.teams)T.dir*=-1;setKickoff((M.period-1)%2)}
function endMatch(){M.state='end';M.stateT=0;if(!M.demo){sfx.whistle(3);showMsg(t_('mFull'),false,2.2)}}

function assign(){const b=M.ball,px=b.x+b.vx*.25,py=b.y+b.vy*.25;
 for(let t=0;t<2;t++){const a=[];for(const p of M.tp[t])if(p.role!==0){p._d=hyp(p.x-px,p.y-py);a.push(p)}a.sort((x,y)=>x._d-y._d);M.near[t]=a}
 // linha de impedimento de cada time atacante = último defensor adversário (ou a bola, se estiver mais à frente)
 for(let t=0;t<2;t++){const d=M.teams[t].dir;let l=d>0?W/2:W/2;for(const o of M.tp[t^1]){if(o.role===0)continue;if(d>0?o.x>l:o.x<l)l=o.x}if(d>0?b.x>l:b.x<l)l=b.x;M.ol[t]=l}}

function updateCtrl(dt){
 const b=M.ball;M.swCd-=dt;
 if(M.pro){M.ctrl=M.pro;return}
 if(b.owner&&b.owner.team===0&&b.owner.role!==0){M.ctrl=b.owner;return}
 if(!M.ctrl||M.ctrl.role===0){M.ctrl=M.near[0][0];return}
 if(b.intended&&b.intended.team===0)return;
 if(M.swCd>0)return;
 const n=M.near[0][0];if(!n||n===M.ctrl)return;
 const dc=hyp(M.ctrl.x-b.x,M.ctrl.y-b.y),dn=hyp(n.x-b.x,n.y-b.y),idle=hyp(I.wx,I.wy)<.2;
 if((idle&&dc>dn+45)||dc>dn+220){M.ctrl=n;M.swCd=.7}
}
function switchCtrl(){if(M.pro){M.call=2.5;return}const b=M.ball;let best=null,bd=1e9;for(const p of M.tp[0]){if(p.role===0||p===M.ctrl)continue;const d=hyp(p.x-b.x-b.vx*.2,p.y-b.y-b.vy*.2);if(d<bd){bd=d;best=p}}if(best){M.ctrl=best;M.swCd=1}}

function think(p,dt){
 p.manual=false;p.dive=false;if(p.tkCd>0)p.tkCd-=dt;if(p.run>0)p.run-=dt;
 if(p.stun>0){p.stun-=dt;p.want=0;p.sprint=false;return}
 if(p.slide>0)return;
 if(!M.demo&&p===M.ctrl){userThink(p,dt);return}
 if(p.role===0){gkThink(p,dt);return}
 if(M.ball.owner===p){carrierThink(p,dt);return}
 offBall(p,dt);
}

/* ---------- jogador controlado ---------- */
function userThink(p,dt){
 const b=M.ball,has=b.owner===p,m=hyp(I.wx,I.wy);
 p.sprint=!!I.held.sprint;
 if(M.state==='restart'&&has){p.want=0;p.sprint=false;M.charging=false;if(!p.rt||M.stateT<.35)return;
  const aim=hyp(I.wx,I.wy)>.3?[I.wx,I.wy]:null;
  if(I.down.b)restartKick(p,aim,false);else if(I.down.c||I.down.a)restartKick(p,aim,true);else if(M.stateT>9)restartKick(p,null,false);return}
 const opp=b.owner&&b.owner.team!==p.team;
 if(!has&&I.held.sprint&&(opp||!b.owner)&&m<.55){if(opp)pressBall(p,0,dt,true);else intercept(p);p.sprint=true}
 else if(!has&&b.intended===p&&m<.2)intercept(p);
 else{p.want=0;p.manual=true;p.mx=I.wx;p.my=I.wy}
 if(has){
  if(I.down.a){M.charging=true;M.charge=0}
  if(M.charging&&I.held.a)M.charge=Math.min(1,M.charge+dt/1.6);
  if(M.charging&&I.up.a){if(I.chip&&typeof userChip==='function')userChip(p,Math.max(.25,M.charge));else userShoot(p,Math.max(.25,M.charge));I.chip=false;M.charge=0;M.charging=false;return}
  if(I.act){const A=I.act;I.act=null;if(A.k==='thru'&&typeof userThrough==='function')userThrough(p,A.lob,A.pw);else userPass(p,A.lob,A.pw);return}
 }else{
  M.charging=false;M.charge=0;
  if(I.down.a&&p.kickCd<=0&&M.state!=='restart')startSlide(p,I.wx,I.wy);
  else if(I.down.b)switchCtrl();
 }
}
function startSlide(p,dx,dy){if(hyp(dx,dy)<.2){const b=M.ball;dx=b.x-p.x;dy=b.y-p.y;if(hyp(dx,dy)>60){dx=p.fx;dy=p.fy}}const n=hyp(dx,dy)||1;dx/=n;dy/=n;p.fx=dx;p.fy=dy;p.slide=.42;p.vx=dx*175;p.vy=dy*175;sfx.touch()}
function userPass(p,lob){
 let dx=I.wx,dy=I.wy;if(hyp(dx,dy)<.25){dx=p.fx;dy=p.fy}const n=hyp(dx,dy)||1;dx/=n;dy/=n;
 let best=null,bs=-1e9;
 for(const q of M.tp[0]){if(q===p)continue;const vx=q.x-p.x,vy=q.y-p.y,d=hyp(vx,vy);if(d<25)continue;const c=(vx*dx+vy*dy)/d;if(c<(lob?.62:.45))continue;
  const open=laneOpen(p,q);let s=c*3+Math.min(open,40)/40;s+=lob?Math.min(d,520)/260:-Math.abs(d-170)/260;if(q.role===0)s-=1.5;if(s>bs){bs=s;best=q}}
 if(best)passTo(p,best,lob,.025*p.pas);
 else kickAt(p,M.ball.x+dx*100,M.ball.y+dy*100,lob?360:280,lob?110:0,.02,'pass');
 p.run=1.1;
}
function userShoot(p,pow){
 const T=M.teams[0],gx=T.dir>0?W:0;let aim;
 if(Math.abs(I.wy)>.3)aim=Math.sign(I.wy)*.72;else aim=p.y<H/2-40?.55:p.y>H/2+40?-.55:(rnd()<.5?-.5:.5);
 const ty=H/2+aim*GW/2,d=hyp(gx-p.x,ty-p.y);
 const err=(.02+d/9000+(pow>.85?(pow-.85)*.9:0))*p.acc;
 kickAt(p,gx,ty,320+pow*300,12+pow*70+rnd()*20+(pow>.9?(pow-.9)*400:0),err,'shot');
}
function intercept(p){const b=M.ball,d=hyp(b.x-p.x,b.y-p.y),t=Math.min(.9,d/160);p.tx=b.x+b.vx*t*.7;p.ty=b.y+b.vy*t*.7;p.want=1;p.sprint=d>30}

/* ---------- utilidades táticas ---------- */
function nearestOppDist(p){let m=1e9;for(const o of M.tp[p.team^1]){const d=hyp(o.x-p.x,o.y-p.y);if(d<m)m=d}return m}
function minOppAt(x,y,team){let m=1e9;for(const o of M.tp[team^1]){const d=hyp(o.x-x,o.y-y);if(d<m)m=d}return m}
function laneTo(ax,ay,bx,by,team){const vx=bx-ax,vy=by-ay,L2=vx*vx+vy*vy||1;let m=99;
 for(const o of M.tp[team^1]){const t=((o.x-ax)*vx+(o.y-ay)*vy)/L2;if(t<.05||t>1)continue;const d=hyp(ax+vx*t-o.x,ay+vy*t-o.y);if(d<m)m=d}return m}
function laneOpen(p,q){return laneTo(p.x,p.y,q.x,q.y,p.team)}
function inOwnBox(x,y,t){const gx=M.teams[t].dir>0?0:W;return Math.abs(x-gx)<BXD+4&&Math.abs(y-H/2)<BXW/2+4}
function inOppBox(x,y,t){const gx=M.teams[t].dir>0?W:0;return Math.abs(x-gx)<BXD+20&&Math.abs(y-H/2)<BXW/2}

/* ---------- chutes e passes ---------- */
function kickAt(p,tx,ty,sp,vz,err,kind){
 const b=M.ball,a=Math.atan2(ty-b.y,tx-b.x)+gauss()*err;
 b.owner=null;b.vx=Math.cos(a)*sp;b.vy=Math.sin(a)*sp;b.vz=vz;b.z=vz>0?.5:0;b.last=p.team;b.kicker=p;b.kickT=0;b.gkTry=null;b.intended=null;b.kind=kind||'';b.kx=b.x;b.ky=b.y;
 if(kind==='pass')p.st.pa++;else if(kind==='shot')p.st.sh++;
 p.kickCd=.28;p.hold=0;p.rt=null;sfx.kick(sp);
}
function passSpeed(d,lob){return lob?clamp(d*.78+120,220,440):clamp(d*1.1+110,170,470)}
// cobranças: lateral com as mãos, escanteio curto ou na área
// goleiro com a bola nas mãos: ninguém encosta (evita a bola bater no atacante e entrar)
function keepAway(k,r){const b=M.ball;for(const p of M.tp[k.team^1]){if(p.role===0)continue;const dx=p.x-b.x,dy=p.y-b.y,d=hyp(dx,dy);if(d<r){const n=d||1;p.x=b.x+dx/n*r;p.y=b.y+dy/n*r;const vr=(p.vx*dx+p.vy*dy)/n;if(vr<0){p.vx-=dx/n*vr;p.vy-=dy/n*vr}}}}
function keepOff(){const k=M.rtk;if(!k)return;const b=M.ball,r=M.rtR;
 for(const p of M.tp[k.team^1]){if(p.role===0&&M.rtType!=='goalkick')continue;const dx=p.x-b.x,dy=p.y-b.y,d=hyp(dx,dy);
  if(d<r){const n=d||1;p.x=b.x+dx/n*r;p.y=clamp(b.y+dy/n*r,-20,H+20);const vr=(p.vx*dx+p.vy*dy)/n;if(vr<0){p.vx-=dx/n*vr;p.vy-=dy/n*vr}}}}
function restartKick(p,aim,long){
 const T=M.teams[p.team],ai=T.ai,d=T.dir,b=M.ball;
 if(p.rt==='throw'){throwIn(p,aim,long);return}
 if(p.rt==='corner'){
  if(aim||(p.team===0&&!M.demo&&p===M.ctrl)){userPass(p,long);return}
  if(rnd()<.2*ai.crea&&aiPass(p,'safe'))return;
  aiPass(p,'cross');return}
 if(!aiPass(p,'any'))kickAt(p,p.x+d*200,H/2,320,80,.2,'pass');
}
function throwIn(p,aim,long){
 const b=M.ball,T=M.teams[p.team],d=T.dir,max=long?330:250,user=p.team===0&&!M.demo&&p===M.ctrl;
 let best=null,bs=-1e9;
 for(const q of M.tp[p.team]){if(q===p||q.role===0)continue;const dx=q.x-b.x,dy=q.y-b.y,dd=hyp(dx,dy);if(dd<40||dd>max)continue;
  let s;
  if(aim){const n=hyp(aim[0],aim[1])||1,c=(dx*aim[0]+dy*aim[1])/(dd*n);if(c<.55)continue;s=c*4-dd/400}
  else{s=dx*d/90+Math.min(nearestOppDist(q),60)/22+Math.min(laneOpen(p,q),40)/18-Math.abs(dd-(long?240:130))/160+rnd()*.6+(q===M.pro&&M.call>0?3:0)+(q===M.pro?.4:0);if(user&&!long)s-=dd/300}
  if(s>bs){bs=s;best=q}}
 let tx,ty;
 if(best){const t0=hyp(best.x-b.x,best.y-b.y)/220;tx=best.x+best.vx*t0*.6;ty=best.y+best.vy*t0*.6}
 else{let ax=aim?aim[0]:d*.6,ay=aim?aim[1]:p.fy;const n=hyp(ax,ay)||1;ax/=n;ay/=n;if(ay*p.fy<.2){ay=p.fy*.5}const L=long?230:120;tx=b.x+ax*L;ty=b.y+ay*L}
 ty=clamp(ty,12,H-12);
 const dd=hyp(tx-b.x,ty-b.y),sp=clamp(dd*1.05+70,140,long?360:300),tt=dd/sp,z0=18,vz=(G*tt*tt/2-z0)/tt;
 kickAt(p,tx,ty,sp,Math.max(vz,8),.035,'pass');b.z=z0;b.intended=best;if(M.call>0&&best===M.pro)M.call=0;
 if(best&&p.team===0&&!M.demo&&!M.pro&&best.role!==0){M.ctrl=best;M.swCd=.5}
}
function passTo(p,q,lob,err){
 const b=M.ball;let d0=hyp(q.x-b.x,q.y-b.y),sp=passSpeed(d0,lob);
 const t=d0/sp;const tx=q.x+q.vx*t*.8,ty=q.y+q.vy*t*.8,d=hyp(tx-b.x,ty-b.y);
 sp=passSpeed(d,lob);const vz=lob?G*(d/sp*.9)/2:0;
 kickAt(p,tx,ty,sp,vz,err,'pass');b.intended=q;
 if(p.team===0&&!M.demo&&!M.pro&&q.role!==0){M.ctrl=q;M.swCd=.4}
}
function passToPoint(p,q,tx,ty,lob,err){const b=M.ball,d=hyp(tx-b.x,ty-b.y),sp=passSpeed(d,lob)*.92,vz=lob?G*(d/sp*.9)/2:0;kickAt(p,tx,ty,sp,vz,err,'pass');b.intended=q;if(p.team===0&&!M.demo&&!M.pro){M.ctrl=q;M.swCd=.5}}
function aiPass(p,mode){
 const T=M.teams[p.team],d=T.dir,ai=T.ai;let best=null,bs=-1e9;
 for(const q of M.tp[p.team]){if(q===p||q.role===0)continue;
  const dx=q.x-p.x,dy=q.y-p.y,dist=hyp(dx,dy);if(dist<45||dist>(mode==='gk'?580:440))continue;
  const fw=dx*d;if(mode==='fwd'&&fw<20)continue;
  if((mode==='cross'||mode==='box')&&!inOppBox(q.x,q.y,p.team))continue;
  const open=laneOpen(p,q),sp=nearestOppDist(q);
  if(mode==='safe'&&(open<20||sp<34))continue;
  if(mode==='gk'&&(open<34||sp<48||fw<30||minOppAt(p.x+(q.x-p.x)*.5,p.y+(q.y-p.y)*.5,p.team)<40))continue;
  let s=fw/75+Math.min(open,50)/20+Math.min(sp,70)/30-Math.abs(dist-180)/200+rnd()*.7*ai.crea+(q.run>0?.8:0)+(q===M.pro?.6:0)+(inOppBox(q.x,q.y,p.team)?.8:0);
  if(open<12&&dist<260)s-=3;if(s>bs){bs=s;best=q}}
 if(!best){if(mode==='cross'){const gx=d>0?W:0;kickAt(p,gx-d*(90+rnd()*40),H/2+(rnd()-.5)*90,380,140,ai.passErr,'pass');return true}return false}
 const dist=hyp(best.x-p.x,best.y-p.y);
 passTo(p,best,mode==='cross'||dist>270||laneOpen(p,best)<12,ai.passErr*p.pas);p.run=mode==='fwd'||mode==='any'?(rnd()<.4*ai.crea?1.3:0):0;return true;
}
function throughBall(p){const T=M.teams[p.team],d=T.dir;let best=null,bs=-1e9,bt=null;
 for(const q of M.tp[p.team]){if(q===p||q.run<=0||q.role===0)continue;const fw=(q.x-p.x)*d;if(fw<20)continue;
  const tx=clamp(q.x+d*55,30,W-30),ty=clamp(q.y+q.vy*.4,40,H-40),dd=hyp(tx-p.x,ty-p.y);if(dd>420)continue;
  const ln=laneTo(p.x,p.y,tx,ty,p.team),sp=minOppAt(tx,ty,p.team);if(ln<16||sp<22)continue;
  const s=ln/20+sp/30+fw/150;if(s>bs){bs=s;best=q;bt=[tx,ty]}}
 if(!best)return false;passToPoint(p,best,bt[0],bt[1],laneTo(p.x,p.y,bt[0],bt[1],p.team)<22,T.ai.passErr*p.pas);return true}
function spaceAhead(p){const d=M.teams[p.team].dir;let m=200;for(const o of M.tp[p.team^1]){const ox=(o.x-p.x)*d,oy=Math.abs(o.y-p.y);if(ox>0&&oy<ox*.8+20){const dd=hyp(ox,oy);if(dd<m)m=dd}}return m}
function clearBall(p){const d=M.teams[p.team].dir;kickAt(p,W/2+d*W*.25,p.y<H/2?90:H-90,470,150,.18,'clear')}
function shotQ(p,gx){const dG=hyp(gx-p.x,H/2-p.y);let q=clamp(1.25-dG/230,0,1);const ang=Math.abs(Math.atan2(p.y-H/2,Math.abs(gx-p.x)+1));q*=clamp(1.2-ang*.9,.2,1);
 let n=0;for(const o of M.tp[p.team^1]){if(o.role===0)continue;const vx=gx-p.x,vy=H/2-p.y,L2=vx*vx+vy*vy,tt=((o.x-p.x)*vx+(o.y-p.y)*vy)/L2;if(tt<0||tt>1)continue;if(hyp(p.x+vx*tt-o.x,p.y+vy*tt-o.y)<14)n++}
 return q*Math.pow(.7,n)}
function aiShoot(p){
 const T=M.teams[p.team],d=T.dir,gx=d>0?W:0,gk=gkOf(p.team^1);
 let side=gk.y<H/2?1:-1;if(rnd()<.3)side=-side;
 const ty=H/2+side*(GW/2-7)*(.6+rnd()*.4);
 kickAt(p,gx,ty,420+rnd()*180,8+rnd()*45,T.ai.shotErr*p.acc*(.7+hyp(gx-p.x,H/2-p.y)/400),'shot');
}

/* ---------- IA com a bola ---------- */
function carrierThink(p,dt){
 const T=M.teams[p.team],ai=T.ai,d=T.dir,gx=d>0?W:0;
 if(M.state==='restart'){p.want=0;p.sprint=false;if(p.rt&&M.stateT>p.rtWait)restartKick(p,null,false);return}
 p.dec-=dt;if(p.feint>0)p.feint-=dt;
 const dG=hyp(gx-p.x,H/2-p.y),pr=nearestOppDist(p),depth=d>0?p.x/W:1-p.x/W;
 if(M.pro&&p.team===0&&M.call>0&&!p.rt){const q=M.pro,dd=hyp(q.x-p.x,q.y-p.y);if(dd<420&&dd>30&&laneOpen(p,q)>9){passTo(p,q,dd>260,ai.passErr);M.call=0;return}}
 if(p.dec<=0){
  // com espaço o jogador conduz mais; pressionado decide rápido
  p.dec=ai.react*(.6+rnd()*.7)+(pr>55?.45+rnd()*.5:pr>35?.2:0);p.hold+=1;
  const xg=shotQ(p,gx);
  if(xg>.3-rnd()*.15||(dG<175&&xg>.07)){aiShoot(p);return}
  if(p.o>=78&&dG<320&&xg>.05&&rnd()<.14*ai.crea){aiShoot(p);return}
  if(depth>.66&&spaceAhead(p)>38&&rnd()<.8)return;
  const wide=Math.abs(p.y-H/2);
  if(wide>140&&Math.abs(gx-p.x)<230&&rnd()<.5&&aiPass(p,'cross'))return;
  if(depth<.3&&pr<34){if(!aiPass(p,'safe'))clearBall(p);return}
  if(depth>.62&&rnd()<.45&&aiPass(p,'box'))return;
  if(rnd()<.28*ai.crea&&throughBall(p))return;
  if(pr<26){if(rnd()<.45*ai.crea*(.4+p.tq)&&p.feint<=0){p.feint=.4;p.fdir=rnd()<.5?1:-1;p.protect=Math.max(p.protect,.25)}else if(rnd()<.8&&aiPass(p,'any'))return}
  else if(pr<45&&rnd()<.3&&aiPass(p,'any'))return;
  if(spaceAhead(p)>70&&rnd()<.75)return;
  if(rnd()<ai.passRate*(pr>60?.35:.7)*(p.hold>2?1.6:1)&&aiPass(p,'fwd'))return;
 }
 if(p.rt){p.want=0;return}
 let ax=gx-p.x,ay=(H/2-p.y)*(depth>.6?1.1:.6);const n=hyp(ax,ay)||1;ax/=n;ay/=n;const bx=ax,by=ay;
 for(const o of M.tp[p.team^1]){const ox=o.x-p.x,oy=o.y-p.y,od=hyp(ox,oy);if(od>85||od<1||ox*bx+oy*by<0)continue;
  const w=(85-od)/85*1.6;if(bx*oy-by*ox>0){ax+=by*w;ay-=bx*w}else{ax-=by*w;ay+=bx*w}}
 if(p.feint>0){ax+=-by*1.6*p.fdir;ay+=bx*1.6*p.fdir}
 if(p.y<45)ay+=.6;if(p.y>H-45)ay-=.6;
 const m=hyp(ax,ay)||1;p.tx=p.x+ax/m*60;p.ty=p.y+ay/m*60;p.want=1;p.sprint=pr>55||p.feint>0;
}

/* ---------- goleiro ---------- */
function gkThink(p,dt){
 const b=M.ball,T=M.teams[p.team],d=T.dir,gx=d>0?0:W,sk=T.ai.gk;
 p.sprint=false;
 if(b.owner===p){p.want=0;p.vx=p.vy=0;p.fx=d;p.fy=0;p.hold-=dt;if(p.hold<=0&&(M.state==='play'||(M.state==='restart'&&M.rtk===p)))gkDistribute(p);return}
 let tx=gx+d*12,ty=H/2+clamp((b.y-H/2)*.35,-GW/2+8,GW/2-8);
 const db=hyp(b.x-gx,b.y-H/2);
 if(b.owner&&b.owner.team!==p.team&&db<230){const k=(230-db)/230*.3;tx=gx+(b.x-gx)*k+d*12*(1-k);ty=H/2+clamp((b.y-H/2)*Math.max(k,.35),-GW/2-10,GW/2+10);
  if(db<70&&inOwnBox(b.x,b.y,p.team)){tx=b.x;ty=b.y;p.sprint=true}}
 if(!b.owner&&b.vx*-d>120&&b.kickT>.34-sk*.3){const t=(gx+d*10-b.x)/b.vx;if(t>0&&t<1.6){const y=b.y+b.vy*t;if(Math.abs(y-H/2)<GW/2+25){ty=clamp(y,H/2-GW/2-6,H/2+GW/2+6);tx=gx+d*10;p.dive=true;p.sprint=true}}}
 else if(!b.owner&&inOwnBox(b.x,b.y,p.team)&&hyp(b.vx,b.vy)<220){const n=M.near[p.team][0];if(!n||hyp(p.x-b.x,p.y-b.y)<n._d+20){tx=b.x;ty=b.y;p.sprint=true}}
 p.tx=tx;p.ty=ty;p.want=1;
}
// reposição segura: mão curta para quem está livre, senão chutão para o ataque; nunca passe arriscado na área
function gkDistribute(p){const T=M.teams[p.team],d=T.dir;
 if(aiPass(p,'gk'))return;
 let best=null,bs=-1e9;for(const q of M.tp[p.team]){if(q.role===0)continue;const fw=(q.x-p.x)*d;if(fw<200)continue;const sp=nearestOppDist(q);const s=sp/20+fw/300;if(s>bs){bs=s;best=q}}
 if(best)passTo(p,best,true,T.ai.passErr*1.5);else kickAt(p,W/2+d*140,H*(.25+rnd()*.5),470,160,.12,'clear')}

/* ---------- IA sem a bola ---------- */
function offBall(p,dt){
 const b=M.ball,T=M.teams[p.team],ai=T.ai,poss=b.owner?b.owner.team:-1,near=M.near[p.team];
 const ctrl=(p.team===0&&!M.demo)?M.ctrl:null;
 p.sprint=false;
 if(b.intended===p&&!b.owner){intercept(p);return}
 if(!b.owner&&b.kind==='pass'&&b.last!==p.team&&p._d<170){const ip=interceptPt(p);if(ip){p.tx=ip[0];p.ty=ip[1];p.want=1;p.sprint=true;return}}
 if(poss===-1){
  let c=null;for(const q of near)if(q!==ctrl){c=q;break}
  if(c===p){const dc=ctrl?hyp(ctrl.x-b.x,ctrl.y-b.y):1e9;if(!ctrl||M.pro||p._d<dc-15){intercept(p);return}}
 }else if(poss!==p.team){
  const n=Math.max(1,(ctrl&&!M.pro?1+(I.held.c?1:0):ai.press)+(T.pressAdd||0));let k=0;
  for(const q of near){if(q===ctrl)continue;if(q===p){pressBall(p,k,dt);return}if(++k>=n)break}
  defend(p);return
 }
 if(poss===p.team){support(p,dt,b.owner);return}
 const h=homeXY(p,b.last===p.team);p.tx=h[0];p.ty=h[1];p.want=1;p.sprint=hyp(p.tx-p.x,p.ty-p.y)>110;
}
function interceptPt(p){const b=M.ball;if(b.z>14)return null;const sp=RUN*1.4*p.spd;
 for(let t=.15;t<=.9;t+=.15){const k=1-Math.exp(-t),x=b.x+b.vx*k,y=b.y+b.vy*k;if(x<0||x>W||y<0||y>H)return null;if(hyp(x-p.x,y-p.y)/sp<=t+.05)return[x,y]}return null}
function homeXY(p,att){
 const T=M.teams[p.team],b=M.ball,d=T.dir,bd=d>0?b.x/W:1-b.x/W;
 const line=clamp(bd*.5+(att?.1:0)+(T.shift||0)+.02,.07,.58);
 let depth;
 if(p.role===1){depth=line;const fy=wyp(T,p.ky);if(att&&Math.abs(p.ky-.5)>.25&&(fy-H/2)*(b.y-H/2)>0)depth+=.12}
 else if(p.role===2)depth=line+(att?.17:.12)*(T.cmp||1)+(p.bx-.4)*.6;
 else depth=line+(att?.33:.26)*(T.cmp||1)+(p.bx-.62)*.4;
 depth=clamp(depth,.05,.95);
 let x=d>0?depth*W:W-depth*W,y=wyp(T,p.ky);y=H/2+(y-H/2)*(att?1.08:.8)*(T.wid||1);y+=(b.y-H/2)*(att?.18:.32)*(2-(T.cmp||1));y=clamp(y,8,H-8);
 return[x,clamp(y,15,H-15)]}
const SUP=[[0,0],[45,0],[-35,0],[0,50],[0,-50],[40,40],[40,-40],[-25,45],[-25,-45]];
function support(p,dt,carrier){
 const T=M.teams[p.team],d=T.dir,ol=M.ol[p.team];
 p.supT-=dt;
 if(p.supT<=0){p.supT=.6+rnd()*.6;
  const h=homeXY(p,true);let best=h,bs=-1e9;
  for(const o of SUP){let x=clamp(h[0]+o[0]*d,20,W-20),y=clamp(h[1]+o[1],20,H-20);if((x-ol)*d>-4)x=ol-d*6;
   const sp=minOppAt(x,y,p.team),ln=carrier?laneTo(carrier.x,carrier.y,x,y,p.team):30;
   const s=Math.min(sp,70)/14+Math.min(ln,40)/10-hyp(x-h[0],y-h[1])/30+(x-h[0])*d/60*(p.role>=2?1:.3);if(s>bs){bs=s;best=[x,y]}}
  p.sx=best[0];p.sy=best[1];
  if(p.role>=2&&carrier&&carrier!==p&&p.run<=0&&(p.role===3?.4:.12)*T.ai.crea>rnd()){p.run=1.5;p.sx=clamp(ol+d*75,30,W-30);p.sy=clamp(p.y+(rnd()-.5)*110,60,H-60)}}
 if(p.run>0){p.tx=p.sx;p.ty=p.sy}else{p.tx=p.sx;p.ty=p.sy;if((p.tx-ol)*d>-4)p.tx=ol-d*6}
 p.want=1;p.sprint=p.run>0||hyp(p.tx-p.x,p.ty-p.y)>110;
}
function defend(p){
 const T=M.teams[p.team],h=homeXY(p,false),c=M.ball.owner;let x=h[0],y=h[1];
 if(p.role===1||p.role===2){let best=null,bd=p.role===1?95:80;
  for(const q of M.tp[p.team^1]){if(q.role===0||q===c)continue;const dd=hyp(q.x-h[0],q.y-h[1]);if(dd<bd){bd=dd;best=q}}
  if(best){const gx=T.dir>0?0:W;if(p.role===1){x=best.x+(gx-best.x)*.1;y=best.y+(H/2-best.y)*.1}else if(c){x=best.x+(c.x-best.x)*.35;y=best.y+(c.y-best.y)*.35}}}
 p.tx=x;p.ty=y;p.want=1;p.sprint=hyp(x-p.x,y-p.y)>90;
}
function pressBall(p,k,dt,user){
 const c=M.ball.owner,T=M.teams[p.team],ai=T.ai,gx=T.dir>0?0:W;if(!c)return;
 const ex=gx-c.x,ey=H/2-c.y,n=hyp(ex,ey)||1,off=k===0?4:38;
 if(k===1){let tg=null,bd=1e9;for(const q of M.tp[c.team]){if(q===c||q.role===0)continue;const dd=hyp(q.x-c.x,q.y-c.y);if(dd<bd&&dd>40){bd=dd;tg=q}}
  if(tg){p.tx=c.x+(tg.x-c.x)*.45;p.ty=c.y+(tg.y-c.y)*.45;p.want=1;p.sprint=true;return}}
 p.tx=c.x+ex/n*off;p.ty=c.y+ey/n*off;p.want=1;p.sprint=hyp(p.x-p.tx,p.y-p.ty)>30;
 if(user||k!==0||M.state==='restart')return;
 const db=hyp(p.x-M.ball.x,p.y-M.ball.y);if(p.tkCd>0||c.protect>0||(c.role===0&&c.hold>0))return;
 if(db<15)attemptTackle(p,c);
 else if(db<34&&hyp(c.vx,c.vy)>45&&ai.slide&&rnd()<ai.slide*dt*4){startSlide(p,M.ball.x-p.x,M.ball.y-p.y);p.tkCd=ai.tkCd*1.6}
}
function attemptTackle(p,c){const ai=M.teams[p.team].ai;
 let pr=ai.tkP*clamp(1+((p.tkv||p.o)-(c.drv||c.o))/40+(p.role===1||p.pos==='DM'?.12:0),.5,1.6);
 if(c.sprint&&c.vx*(c.x-p.x)+c.vy*(c.y-p.y)>0)pr*=.75;if(c.feint>0)pr*=.4;
 p.tkCd=ai.tkCd*(.8+rnd()*.5);
 const ex=M.ball.x-p.x,ey=M.ball.y-p.y,n=hyp(ex,ey)||1;p.vx+=ex/n*55;p.vy+=ey/n*55;
 if(rnd()<pr)winBall(p,c);else p.stun=.28}
function winBall(p,c){const b=M.ball;c.stun=.35;p.st.tk++;if(M.rt){if(p===M.pro)rtAdd('tk');else if(c===M.pro)rtAdd('lost')}
 if(rnd()<.62)take(p);else{b.owner=null;b.vx=(b.x-c.x)*8+(rnd()-.5)*100;b.vy=(b.y-c.y)*8+(rnd()-.5)*100;b.last=p.team;b.kind='';p.kickCd=.15}
 p.protect=.5;sfx.touch()}

/* ---------- movimento ---------- */
function move(p,dt){
 const T=M.teams[p.team];
 p.kickCd-=dt;p.protect-=dt;
 if(M.state==='restart'&&M.ball.owner===p){p.vx=p.vy=0;return}
 if(p.slide>0){p.slide-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const f=1-2.4*dt;p.vx*=f;p.vy*=f;slideHit(p);if(p.slide<=0)p.stun=.3;p.ph+=dt*2;return}
 let bs=RUN*p.spd*((!M.demo&&p===M.ctrl)?1:T.ai.spd);
 if(p.role===0)bs*=(.9+T.ai.gk*.35)*(p.dive?1.8:1);
 if(p.sprint)bs*=1.45;if(M.ball.owner===p)bs*=p.feint>0?1:.86;
 let dx=0,dy=0;
 if(p.manual){dx=p.mx;dy=p.my;const m=hyp(dx,dy);if(m>.01){const k=(p.sprint?1:m<.6?.42:.8)/m;dx*=k;dy*=k}}
 else if(p.want){const ex=p.tx-p.x,ey=p.ty-p.y,dd=hyp(ex,ey);if(dd>2){const s=Math.min(1,dd/25);dx=ex/dd*s;dy=ey/dd*s}}
 const k=Math.min(1,6*dt);p.vx+=(dx*bs-p.vx)*k;p.vy+=(dy*bs-p.vy)*k;
 p.x+=p.vx*dt;p.y+=p.vy*dt;
 const sp=hyp(p.vx,p.vy);
 if(sp>6){const k2=Math.min(1,10*dt);p.fx+=(p.vx/sp-p.fx)*k2;p.fy+=(p.vy/sp-p.fy)*k2;const n=hyp(p.fx,p.fy)||1;p.fx/=n;p.fy/=n}
 else if(M.ball.owner!==p&&M.state!=='kickoff'){const b=M.ball,ex=b.x-p.x,ey=b.y-p.y,n=hyp(ex,ey)||1,k2=Math.min(1,4*dt);p.fx+=(ex/n-p.fx)*k2;p.fy+=(ey/n-p.fy)*k2;const m=hyp(p.fx,p.fy)||1;p.fx/=m;p.fy/=m}
 p.ph+=sp*dt*.19;
 p.x=clamp(p.x,-25,W+25);p.y=clamp(p.y,-25,H+25);
}
function slideHit(p){
 const b=M.ball;if(b.z>10)return;
 if(hyp(b.x-p.x-p.fx*6,b.y-p.y-p.fy*6)>15)return;
 const o=b.owner;
 if(o&&o.team===p.team)return;
 if(o&&(M.state==='restart'||o.rt))return;
 if(o&&o.role===0&&o.hold>0)return;
 if(o){o.stun=.7;p.st.tk++;if(M.rt){if(p===M.pro)rtAdd('tk');else if(o===M.pro)rtAdd('lost')}}
 if(rnd()<.5){take(p);p.slide=0;p.stun=.12;p.vx*=.3;p.vy*=.3}
 else{b.owner=null;b.vx=p.fx*170+(rnd()-.5)*80;b.vy=p.fy*170+(rnd()-.5)*80;b.last=p.team;b.intended=null;b.kind='';p.slide=Math.min(p.slide,.12)}
 sfx.touch();
}
function separate(){const P=M.players,n=P.length,fix=M.state==='restart'?M.ball.owner:null;
 for(let i=0;i<n;i++){const a=P[i];for(let j=i+1;j<n;j++){const c=P[j],dx=c.x-a.x,dy=c.y-a.y;if(dx>15||dx<-15||dy>15||dy<-15)continue;const d=hyp(dx,dy);if(d<15&&d>.01){const f=(15-d)/d*.5;if(a===fix){c.x+=dx*f*2;c.y+=dy*f*2}else if(c===fix){a.x-=dx*f*2;a.y-=dy*f*2}else{a.x-=dx*f;a.y-=dy*f;c.x+=dx*f;c.y+=dy*f}}}}}

function take(p){const b=M.ball;
 if(M.rt&&!_rtq&&M.state==='play')rtTake(p);
 if(b.kind==='pass'&&b.kicker&&b.kicker!==p&&b.kicker.team===p.team){b.kicker.st.pc++;p.assistFrom=b.kicker;p.assistT=M.time}
 b.owner=p;b.intended=null;b.last=p.team;b.vz=0;b.z=0;b.gkTry=null;b.kind='';p.protect=.35;p.dec=M.teams[p.team].ai.react*(.5+rnd()*.6);if(p.role!==0)p.hold=0;
 if(p.role===0){p.hold=1.1;p.fx=M.teams[p.team].dir;p.fy=0}
 if(inOppBox(p.x,p.y,p.team))p.dec=Math.min(p.dec,.08);
 sfx.touch()}

/* ---------- bola ---------- */
function ballStep(dt,active){
 const b=M.ball;b.kickT+=dt;
 if(b.owner){const o=b.owner,gkh=o.role===0&&o.hold>0,thr=o.rt==='throw',r=gkh?6:thr?4:10,tx=o.x+o.fx*r,ty=o.y+o.fy*r,k=Math.min(1,18*dt);b.x+=(tx-b.x)*k;b.y+=(ty-b.y)*k;b.vx=o.vx;b.vy=o.vy;b.z=gkh?10:thr?20:0;b.vz=0}
 else{
  b.x+=b.vx*dt;b.y+=b.vy*dt;
  if(b.z>0||b.vz>0){b.vz-=G*dt;b.z+=b.vz*dt;const f=1-.1*dt;b.vx*=f;b.vy*=f;if(b.z<=0){b.z=0;if(b.vz<-60){b.vz=-b.vz*.42;b.vx*=.82;b.vy*=.82}else b.vz=0}}
  else{const f=Math.max(0,1-1.0*dt);b.vx*=f;b.vy*=f;if(hyp(b.vx,b.vy)<4)b.vx=b.vy=0}
 }
 b.rot+=hyp(b.vx,b.vy)*dt*.15;
 if(M.state==='goal'){net();return}
 if(!active)return;
 if(!b.owner){gkSave();if(!b.owner)capture()}else steal(dt);
 lines();
}
function net(){const b=M.ball;
 if(b.x<0){if(b.x<-GD+3){b.x=-GD+3;b.vx*=-.2}}else if(b.x>W){if(b.x>W+GD-3){b.x=W+GD-3;b.vx*=-.2}}
 if(b.x<0||b.x>W){const t=H/2-GW/2+3,bt=H/2+GW/2-3;if(b.y<t){b.y=t;b.vy*=-.3}if(b.y>bt){b.y=bt;b.vy*=-.3}if(b.z>GH-3){b.z=GH-3;b.vz=0}b.vx*=.94;b.vy*=.94}}
function gkSave(){const b=M.ball;
 for(let t=0;t<2;t++){const g=gkOf(t);if(g.stun>0||g.kickCd>0||b.gkTry===g)continue;if(!inOwnBox(g.x,g.y,t))continue;
  const reach=12+(g.dive?10*M.teams[t].ai.gk:3);if(hyp(g.x-b.x,g.y-b.y)>reach||b.z>GH+6)continue;
  const sp=hyp(b.vx,b.vy),sk=M.teams[t].ai.gk;
  if(b.kind==='shot'&&b.last!==t&&b.kicker){b.kicker.st.sot++;g.st.sv++;if(M.rt&&b.kicker===M.pro)rtAdd('sot')}
  const ch_=b.last===t||sp<240?1:clamp(sk*1.25-(sp-240)/480,.1,.95);
  if(rnd()<ch_){take(g);g.hold=1.3;g.vx=g.vy=0}
  else{b.vx=-b.vx*.35;b.vy=b.vy*.4+(rnd()<.5?-1:1)*(110+rnd()*110);b.vz=45;b.z=Math.max(b.z,1);b.gkTry=g;b.last=t;b.kind='';g.kickCd=.4;sfx.touch();if(!M.demo)showMsg(t_('mSave'),true,.9)}
  return}}
function capture(){const b=M.ball;if(b.z>16)return;
 let best=null,bd=13;
 for(const p of M.players){if(p.kickCd>0||p.stun>0)continue;if(p.role===0&&inOwnBox(p.x,p.y,p.team))continue;const d=hyp(p.x-b.x,p.y-b.y);if(d<bd){bd=d;best=p}}
 if(!best)return;
 if(hyp(b.vx,b.vy)<380||rnd()<.35)take(best);
 else{// desvio: a bola perde força e muda de lado, mas segue em frente (nunca volta contra o gol de quem chutou)
  b.vx*=.3;b.vy=b.vy*.3+(rnd()<.5?-1:1)*(70+rnd()*90);best.kickCd=.25;b.last=best.team;b.intended=null;b.kind=''}}
// desarme por aproximação do jogador controlado (a CPU desarma com botes em pressBall)
function steal(dt){const b=M.ball,o=b.owner;if(M.state==='restart'||o.rt)return;if(o.role===0&&o.hold>0)return;if(o.protect>0)return;
 const q=!M.demo&&M.ctrl&&M.ctrl.team!==o.team?M.ctrl:null;if(!q||q.stun>0||q.slide>0)return;if(hyp(q.x-b.x,q.y-b.y)>13)return;
 let rate=1.6*clamp(1+((q.tkv||q.o)-(o.drv||o.o))/40,.6,1.5);if(o.feint>0)rate*=.4;
 if(rnd()<rate*dt)winBall(q,o)}
function lines(){const b=M.ball;
 if(b.owner&&M.state==='restart')return;
 if(b.owner&&(b.x<0||b.x>W)){const right=b.x>W,def=M.teams[0].dir>0?(right?1:0):(right?0:1);
  if(b.owner.team===def){b.x=clamp(b.x,3,W-3);b.owner.x=clamp(b.owner.x,8,W-8);return}}
 if(!b.owner&&(b.x<0||b.x>W)){const gx=b.x<0?0:W,s=gx?-1:1;
  if(Math.abs(b.x-gx)<8){
   if(Math.abs(b.y-H/2)<GW/2&&b.z>GH-2&&b.z<GH+4){b.x=gx+s;b.vx*=-.45;b.vz=-Math.abs(b.vz)*.4;sfx.post();return}
   for(const py of[H/2-GW/2,H/2+GW/2])if(Math.abs(b.y-py)<5&&b.z<GH){b.x=gx+s;b.vx*=-.5;b.vy+=(b.y-py)*25;sfx.post();return}}}
 if(b.x<0||b.x>W){const right=b.x>W,inGoal=Math.abs(b.y-H/2)<GW/2&&b.z<GH;
  const def=M.teams[0].dir>0?(right?1:0):(right?0:1),att=def^1;
  if(inGoal){goalScored(att);return}
  if(M.rt&&b.kicker===M.pro){if(b.kind==='shot'&&M.pro.team===att)rtAdd('off');else if(b.kind==='pass')rtAdd('bad')}
  if(b.last===def)setRestart('corner',att,right?W-3:3,b.y<H/2?3:H-3);
  else setRestart('goalkick',def,right?W-52:52,H/2);return}
 if(b.y<0||b.y>H){if(M.rt&&!b.owner&&b.kind==='pass'&&b.kicker===M.pro)rtAdd('bad');setRestart('throw',b.last^1,clamp(b.x,8,W-8),b.y<0?2:H-2)}
}
function goalScored(att){const b=M.ball;
 const sc=b.kicker&&b.kicker.team===att?b.kicker:null,as=sc&&sc.assistFrom&&sc.assistFrom!==sc&&M.time-sc.assistT<12?sc.assistFrom:null;
 if(sc){sc.st.g++;if(b.kind==='shot')sc.st.sot++}if(as)as.st.a++;
 b.owner=null;b.intended=null;M.score[att]++;M.lastScorer=att;M.state='goal';M.stateT=0;M.replayDone=false;M.goalStep=M.stepN;
 M.goals.push({t:att,m:Math.min(Math.floor(curMin())+1,M.period<=2?90:120),pid:sc?sc.pid:null,nm:sc?sc.nm:'',apid:as?as.pid:null,anm:as?as.nm:'',pro:!!sc&&sc===M.pro,ast:!!as&&as===M.pro});
 if(M.rt&&M.pro){const pr=M.pro;if(sc===pr)rtAdd('goal');if(as===pr)rtAdd('ast');if(att!==pr.team&&pr.role<=2)rtAdd('conc',pr.role===1?1:.4)}
 celebStart(sc,att);
 if(!M.demo){showMsg(t_('mGoal'),false,1.6,sc&&sc.nm);sfx.goal()}}

/* ---------- comemoração de gol ---------- */
// poses: 1 aviãozinho, 2 joelhada, 3 pulo com giro, 4 apontar pro céu, 5 soco no ar, 6 dancinha, 7 coração, 8 abraço, 9 mãos na cabeça
function celebStart(sc,att){const d=M.teams[att].dir,gx=d>0?W:0;
 for(const p of M.players){p.pose=0;p.poseT=0;p.slide=0;p.stun=0;p._cm=false;p._mate=false;p.sprint=false}
 M.cel={p:sc,t:0,ph:0,type:sc?sc.cel||1:1,team:att,tx:clamp(gx-d*(120+rnd()*70),70,W-70),ty:H-24-rnd()*16,a:0};
 if(sc){sc._cm=true;const mates=M.tp[att].filter(q=>q!==sc&&q.role!==0).sort((a,b)=>hyp(a.x-sc.x,a.y-sc.y)-hyp(b.x-sc.x,b.y-sc.y)).slice(0,4);mates.forEach((q,i)=>{q._mate=true;q._ma=i*1.57+.6})}}
function celebrate(dt){const C=M.cel;for(const p of M.players){p.manual=false;p.sprint=false}
 if(!C){for(const p of M.players)p.want=0;return}
 C.t+=dt;const s=C.p;
 if(s){const T=C.type,ex=C.tx-s.x,ey=C.ty-s.y,dd=hyp(ex,ey)||1;
  if(C.ph===0){const sp=RUN*1.5*s.spd;let vx=ex/dd*sp,vy=ey/dd*sp;
   if(T===1){const w=Math.sin(C.t*3.2)*.55,c=Math.cos(w),n=Math.sin(w);[vx,vy]=[vx*c-vy*n,vx*n+vy*c];s.pose=1;s.poseT+=dt}
   const k=Math.min(1,5*dt);s.vx+=(vx-s.vx)*k;s.vy+=(vy-s.vy)*k;
   if(dd<(T===2?95:26)||C.t>2.1){C.ph=1;s.pose=T>7?13+T:T;s.poseT=0;C.a=Math.atan2(s.vy,s.vx)}}
  else{s.poseT+=dt;
   if(T===1){C.a+=1.7*dt;s.vx=Math.cos(C.a)*72;s.vy=Math.sin(C.a)*72}
   else if(T===2){const f=Math.max(0,1-1.5*dt);s.vx*=f;s.vy*=f}
   else{const f=Math.max(0,1-7*dt);s.vx*=f;s.vy*=f}}
  const sp=hyp(s.vx,s.vy);if(sp>6){s.fx=s.vx/sp;s.fy=s.vy/sp}if((T===7||T>=9)&&C.ph===1){s.fx=s.x<W/2?1:-1;s.fy=0}
  s.x=clamp(s.x+s.vx*dt,-20,W+20);s.y=clamp(s.y+s.vy*dt,-20,H+20);s.ph+=(T===2&&C.ph===1?0:sp)*dt*.19}
 for(const p of M.players){if(p===s)continue;
  if(s&&p._mate){const late=C.ph===0?.35:0,r=13,tx=s.x+Math.cos(p._ma)*r,ty=s.y+Math.sin(p._ma)*r;p.tx=tx;p.ty=ty;p.want=C.t>late?1:0;p.sprint=hyp(p.x-tx,p.y-ty)>40;
   if(hyp(p.x-s.x,p.y-s.y)<24&&C.ph===1){p.pose=8;p.poseT+=dt}else p.pose=0;continue}
  const T=M.teams[p.team],hx=wxp(T,p.kx),hy=wyp(T,p.ky),ex=hx-p.x,ey=hy-p.y,e=hyp(ex,ey)||1;
  if(p.team!==C.team&&C.t<2.2&&p.role!==0&&hyp(p.x-(T.dir>0?0:W),p.y-H/2)<260){p.pose=9;p.poseT+=dt;p.tx=p.x+ex/e*10;p.ty=p.y+ey/e*10;p.want=1}
  else{p.pose=0;p.tx=p.x+ex/e*Math.min(e,13);p.ty=p.y+ey/e*Math.min(e,13);p.want=e>8?1:0}}}

function setRestart(type,team,x,y){
 const b=M.ball;b.owner=null;b.vx=b.vy=b.vz=0;b.z=0;b.x=x;b.y=y;b.intended=null;b.kind='';
 let tk;
 if(type==='goalkick')tk=gkOf(team);
 else{let bd=1e9;for(const p of M.tp[team]){if(p.role===0)continue;const d=hyp(p.x-x,p.y-y);if(d<bd){bd=d;tk=p}}}
 if(type==='throw'){tk.x=x;tk.y=y<H/2?-2:H+2;tk.fx=0;tk.fy=y<H/2?1:-1}
 else{const cx=W/2-x,cy=H/2-y,n=hyp(cx,cy)||1;tk.x=x-cx/n*9;tk.y=y-cy/n*9;tk.fx=cx/n;tk.fy=cy/n}
 tk.vx=tk.vy=0;tk.stun=0;tk.slide=0;tk.feint=0;
 _rtq=true;take(tk);_rtq=false;tk.protect=99;tk.rt=type;tk.rtWait=.9+rnd()*.7;M.rtk=tk;M.rtType=type;M.rtR=type==='goalkick'?BXD+10:type==='corner'?92:36;
 if(type==='goalkick'){tk.hold=1.6;tk.rt=null;tk.fx=M.teams[team].dir;tk.fy=0}
 for(const p of M.tp[team^1]){if(p.role===0&&type!=='goalkick')continue;const dx=p.x-x,dy=p.y-y,d=hyp(dx,dy)||1;const r=Math.max(M.rtR+12,type==='goalkick'?0:70);if(d<r){p.x=clamp(x+dx/d*r,5,W-5);p.y=clamp(y+dy/d*r,5,H-5);p.vx=p.vy=0;p.slide=0}}
 M.state='restart';M.stateT=0;
 if(team===0&&!M.demo&&!M.pro&&tk.role!==0)M.ctrl=tk;
 if(!M.demo){sfx.whistle(1);showMsg(t_(type==='throw'?'mThrow':type==='corner'?'mCorner':'mGoalKick'),true,.9)}
}

/* ---------- pênaltis ---------- */
function startPens(){sfx.whistle(3);M.state='pens';M.view='pens';M.pens={k:[[],[]],phase:'intro',t:0,ax:0,ay:.5,pow:0,kx:0,ky:0,ktx:0,kty:0,tx:0,ty:0,bdur:.5,dived:false,res:'',turn:0,ch:false};showMsg(t_('mPens'),false,1.8);if(typeof setTouchMode==='function')setTouchMode()}
function nextKick(){const P=M.pens;P.turn=P.k[0].length<=P.k[1].length?0:1;P.phase=P.turn===0?'aim':'def';P.t=0;P.ax=0;P.ay=P.turn===0?.5:.35;P.pow=0;P.ch=false;P.kx=0;P.ky=0;P.ktx=0;P.kty=0;P.dived=false;P.res='';if(typeof setTouchMode==='function')setTouchMode()}
function pensDone(){const P=M.pens,a=P.k[0].filter(Boolean).length,b=P.k[1].filter(Boolean).length,na=P.k[0].length,nb=P.k[1].length;
 if(na<=5&&nb<=5){if(a+5-na<b||b+5-nb<a)return true;if(na===5&&nb===5)return a!==b;return false}return na===nb&&a!==b}
function pensStep(dt){
 const P=M.pens;P.t+=dt;
 if(P.phase==='intro'){if(P.t>1.8)nextKick();return}
 if(P.phase==='aim'){P.ax=clamp(P.ax+I.sx*dt*1.3,-1.25,1.25);P.ay=clamp(P.ay-I.sy*dt*1.3,0,1.25);
  if(I.down.a)P.ch=true;if(P.ch&&I.held.a)P.pow=Math.min(1,P.pow+dt*1.1);
  if(P.ch&&I.up.a){const pw=Math.max(.3,P.pow);P.tx=P.ax+gauss()*.06;P.ty=Math.max(0,P.ay+gauss()*.05+(pw>.82?(pw-.82)*2.6*rnd():0));P.bdur=.62-pw*.3;
   const sk=M.teams[1].ai.gk,guess=rnd()<sk*.5||pw<.4;
   if(guess){P.ktx=P.tx+gauss()*.15;P.kty=clamp(P.ty+gauss()*.15,0,1)}else{P.ktx=[-.75,0,.75][(rnd()*3)|0];P.kty=rnd()*.8}
   P.phase='flight';P.t=0;sfx.kick(650)}return}
 if(P.phase==='def'){
  if(!P.dived){P.ax=clamp(P.ax+I.sx*dt*1.6,-1,1);P.ay=clamp(P.ay-I.sy*dt*1.6,0,1);if(I.down.a){P.dived=true;P.ktx=P.ax;P.kty=P.ay}}
  if(P.dived){const k=Math.min(1,dt*7);P.kx+=(P.ktx-P.kx)*k;P.ky+=(P.kty-P.ky)*k}
  if(P.t>1.8){const D=M.teams[1].ai,side=rnd()<.5?-1:1;P.tx=side*(.35+rnd()*.6);P.ty=rnd()*.95;if(rnd()<.18)P.tx=(rnd()-.5)*.5;
   if(rnd()<D.penMiss){P.tx=side*(1.08+rnd()*.3);if(rnd()<.4){P.tx*=.6;P.ty=1.15}}
   P.bdur=.45;if(!P.dived){P.ktx=0;P.kty=.15}P.phase='flight';P.t=0;sfx.kick(650)}return}
 if(P.phase==='flight'){const k=Math.min(1,dt*6.5);P.kx+=(P.ktx-P.kx)*k;P.ky+=(P.kty-P.ky)*k;
  if(P.t>=P.bdur){const inG=Math.abs(P.tx)<=1&&P.ty<=1,corner=Math.abs(P.tx)>.8&&P.ty>.75,reach=corner?.28:.42;
   const saved=inG&&hyp(P.kx-P.tx,(P.ky-P.ty)*.8)<reach,goal=inG&&!saved;
   P.k[P.turn].push(goal);P.res=goal?'pGoal':saved?'pSaved':'pMiss';P.phase='res';P.t=0;
   if(goal&&P.turn===0||!goal&&P.turn===1){sfx.goal()}else sfx.touch();showMsg(t_(P.res),false,1.4)}return}
 if(P.phase==='res'&&P.t>1.7){if(pensDone()){M.pk=[P.k[0].filter(Boolean).length,P.k[1].filter(Boolean).length];M.state='end';M.stateT=1;M.ended=false;sfx.whistle(3)}else nextKick()}
}

/* ---------- simulação simples (seleções) ---------- */
function pois(l){let L=Math.exp(-l),k=0,p=1;do{k++;p*=rnd()}while(p>L&&k<12);return k-1}
function simMatch(a,b,knock,mod=0){const ra=TEAMS[a].r+mod,rb=TEAMS[b].r;const r={a,b,ga:pois(1.3*Math.pow(ra/rb,6)),gb:pois(1.3*Math.pow(rb/ra,6)),pa:null,pb:null};
 if(knock&&r.ga===r.gb){let pa=0,pb=0,i=0;while(true){if(rnd()<.76)pa++;if(rnd()<.76)pb++;i++;if(i>=5&&pa!==pb)break;if(i>30){pa++;break}}r.pa=pa;r.pb=pb}return r}
function winnerOf(r){return r.ga>r.gb?r.a:r.gb>r.ga?r.b:r.pa>r.pb?r.a:r.b}
