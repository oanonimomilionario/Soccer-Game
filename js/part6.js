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
// criação de carreira e virada de temporada: mesmo cache (antes 8,5 s ao assinar o contrato)
let CS2=null;
{const _cs=clubStr;clubStr=function(w,c,...a){if(CS2&&!a.length&&w){let m=CS2.get(w);if(!m)CS2.set(w,m=new Map());const v=m.get(c);if(v!==undefined)return v;const r=_cs(w,c);m.set(c,r);return r}return _cs(w,c,...a)}}
function fastScope(f){return function(...a){const was=CS2;if(!was)CS2=new WeakMap();CI_ON++;CI=null;try{return f.apply(this,a)}finally{CI_ON--;CI=null;if(!was)CS2=null}}}
for(const n of['newLeague','ensureLeagues','rolloverWorld','mkInit','clFinish','ctSeasonEnd'])if(typeof window[n]==='function')window[n]=fastScope(window[n]);
