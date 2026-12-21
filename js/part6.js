/* ================= PARTE 6: fluidez e acabamento ================= */
// partida de fundo dos menus: desenha em 30 quadros por segundo (os menus ficam mais leves e a bateria dura mais)
{const _ds=drawScene;let n=0;drawScene=function(...a){if(M&&M.demo&&!RV&&(++n&1))return;return _ds(...a)}}
// mercado da IA: a força de cada clube é calculada uma vez por rodada de mercado (antes: milhares de vezes)
let CS_MEMO=null;
{const _cs=clubStr;clubStr=function(w,c,...a){if(CS_MEMO&&!a.length&&CS_MEMO.w===w){const v=CS_MEMO.m.get(c);if(v!==undefined)return v;const r=_cs(w,c);CS_MEMO.m.set(c,r);return r}return _cs(w,c,...a)}}
{const _mr=marketRun;marketRun=function(L,...a){const was=CS_MEMO;CS_MEMO={w:L.w,m:new Map()};try{return _mr(L,...a)}finally{CS_MEMO=was}}}
{const _sm=summerMarket;summerMarket=function(L,...a){const was=CS_MEMO;CS_MEMO={w:L.w,m:new Map()};try{return _sm(L,...a)}finally{CS_MEMO=was}}}
// elenco de cada clube: índice montado uma vez por rodada (antes varria os 7.800 jogadores a cada consulta)
let CI=null,CI_ON=0;
function ciBuild(w){const m=new Map();for(const id in w.pl){const c=w.pl[id].c;let a=m.get(c);if(!a)m.set(c,a=[]);a.push(id==='me'?'me':+id)}CI={w,m}}
{const _ci=clubIds;clubIds=function(w,club){if(!CI_ON)return _ci(w,club);if(!CI||CI.w!==w)ciBuild(w);const a=CI.m.get(club);return a?a.filter(id=>{const d=w.pl[id];return d&&d.c===club}):[]}}
{const _ar=advanceRound;advanceRound=function(...a){CI_ON++;CI=null;try{return _ar(...a)}finally{CI_ON--;CI=null}}}
for(const n of['execDeal','youthIntake','lnAccept','lnReturn','ctSeasonEnd','retireAll'])if(typeof window[n]==='function'){const f=window[n];window[n]=function(...a){CI=null;try{return f.apply(this,a)}finally{CI=null}}}
