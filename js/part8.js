/* ================= PARTE 8: só clubes interessados contratam o jogador; papel no time = confiança do técnico ================= */
K('noInterest','Sem interesse','Not interested','Sin interés','Pas intéressé','Nessun interesse','Kein Interesse');
K('noInterestT','{0} não tem interesse em você: há jogadores melhores na sua posição.','{0} are not interested: they have better players in your position.','{0} no tiene interés: hay mejores jugadores en tu posición.','{0} n’est pas intéressé : il y a mieux à votre poste.','{0} non è interessato: ha giocatori migliori nel tuo ruolo.','{0} hat kein Interesse: Auf deiner Position gibt es Bessere.');
K('interestN','{0} clubes interessados','{0} clubs interested','{0} clubes interesados','{0} clubs intéressés','{0} club interessati','{0} interessierte Klubs');

// quantos jogadores da mesma linha são melhores que você nesse clube
function squadEst(club,ovr,pos,w){const ln=POS_LINE[pos],slots=[1,4,4,2][ln];let os=[];
 if(w){for(const id of clubIds(w,club)){if(id==='me')continue;if(POS_LINE[pbase(w,id).pos]===ln)os.push(w.pl[id].o)}}
 else{const code=TEAMS[club].s;for(const p of PDB)if(p.code===code&&POS_LINE[p.pos]===ln)os.push(p.ovr)}
 const better=os.filter(o=>o>ovr).length,top=os.length?Math.max(...os):0;
 let role=better===0&&ovr>=top+2?'star':better<slots?'start':better<=slots+1?'rot':better<=slots+3?'sub':'young';
 // clube muito acima do seu nível não aposta em você (ele te emprestaria logo de cara)
 if(ovr<(TEAMS[club].r||70)-12)role='young';return{role,better,slots}}
const ROLE_CC={star:86,start:78,rot:60,sub:48,young:30};
function meOvrPos(){if(pc&&pc.lg&&pc.lg.w.pl.me){const w=pc.lg.w;return{o:Math.floor(w.pl.me.o),pos:pbase(w,'me').pos,w}}
 const age=ageAt(PCF.dd,PCF.mm,PCF.yy,seasonDates(2026)[0]);return{o:Math.round(startOvr(age)),pos:PCF.pos,w:null}}
function clubWants(club){if(PCF.mode==='edit'||PCF.real||PCF.any)return true;const m=meOvrPos();return squadEst(club,m.o,m.pos,null).role!=='young'}

// contrato: a importância mostrada é a mesma que o técnico vai dar
{const _c=ctOffer;ctOffer=function(club,o={}){const of=_c(club,o);try{const m=meOvrPos(),e=squadEst(club,o.ovr||m.o,m.pos,m.w);of.role=e.role;of.cc=ROLE_CC[e.role]}catch(e){}return of}}

let PK_MO=null;
// criação do jogador: clubes sem interesse ficam apagados e não podem ser escolhidos
function markInterest(){if(PCF.mode==='edit')return;let n=0;for(const b of document.querySelectorAll('.pkr[data-v]')){const i=+b.dataset.v;if(clubWants(i)){n++;continue}
 b.classList.add('noint');if(!b.querySelector('.nint'))b.insertAdjacentHTML('beforeend',`<small class="nint">${t('noInterest')}</small>`)}
 const h=document.querySelector('.pkh,.pk h2,.pkt');if(h&&!h.querySelector('.nintc'))h.insertAdjacentHTML('beforeend',` <small class="nintc ${n?'':'zero'}">· ${t('interestN',n)}</small>`)}
{const _p=ACT.pcClubPick;ACT.pcClubPick=()=>{_p();if(PICK&&PCF.mode!=='edit'){const cb=PICK.cb;PICK.cb=i=>{if(!clubWants(i)){toast(t('noInterestT',tn(i)));ACT.pcClubPick();return}cb(i)};PICK._pc=1;
 setTimeout(markInterest,0);if(PK_MO)PK_MO.disconnect();PK_MO=new MutationObserver(()=>{if(!PICK||!PICK._pc){PK_MO.disconnect();PK_MO=null;return}markInterest()});PK_MO.observe($('ui'),{childList:true,subtree:true})}}}
{const _s=ACT.pcStart;ACT.pcStart=(...a)=>{if(PCF.mode!=='edit'&&!PCF.real&&PCF.picked!==false&&PCF.club!=null&&!clubWants(PCF.club)){toast(t('noInterestT',tn(PCF.club)));ACT.pcClubPick();return}
 const before=pc&&pc.lg;const r=_s(...a);
 // carreira começou agora: a confiança inicial segue o papel do contrato
 try{if(pc&&pc.lg&&pc.lg!==before&&pc.lg.w.pl.me){const w=pc.lg.w,c=w.pl.me.c,e=squadEst(c,Math.floor(w.pl.me.o),pbase(w,'me').pos,w);pc.cc=ROLE_CC[e.role]+rnd()*4;pc.joinC=c;pc.joinD=hubToday(pc.lg);persist();renderHub&&HB.k==='pc'&&renderHub(true)}}catch(e){}
 return r}}
// transferência no meio da carreira: mesma regra
{const _o=ACT.pcOffer;ACT.pcOffer=v=>{const w=pc&&pc.lg&&pc.lg.w,c0=w&&w.pl.me.c,o=pc&&pc.offers&&pc.offers[+v];const r=_o(v);
 try{const w2=pc.lg.w,c=w2.pl.me.c;if(c!==c0&&!(o&&o.loan)){const e=squadEst(c,Math.floor(w2.pl.me.o),pbase(w2,'me').pos,w2);pc.cc=ROLE_CC[e.role]+rnd()*4}}catch(e){}return r}}
// ao criar o jogador, o clube inicial sugerido já é um que quer você (o mais forte entre os interessados)
function bestWanting(){const ok=CLUBS.filter(i=>LEAGUES[lgOf(i)]&&clubWants(i)).sort((a,b)=>(TEAMS[b].r||0)-(TEAMS[a].r||0));return ok[0]}
{const _c=ACT.pcCreate;ACT.pcCreate=(...a)=>{const r=_c(...a);try{if(PCF.mode!=='edit'&&!clubWants(PCF.club)){const b=bestWanting();if(b!=null){PCF.club=b;PCF.lg=lgOf(b);PCF.picked=true;if(typeof pcEditor==='function'&&document.querySelector('.scr'))RER&&RER()}}}catch(e){}return r}}
{const _sp=ACT.pcSpin_pos;if(_sp)ACT.pcSpin_pos=v=>{_sp(v);try{if(!clubWants(PCF.club)){const b=bestWanting();if(b!=null){PCF.club=b;PCF.lg=lgOf(b);pcEditor()}}}catch(e){}}}
// lista de clubes: abre na liga onde há clubes interessados
{const _p=ACT.pcClubPick;ACT.pcClubPick=()=>{_p();try{if(PICK&&PCF.mode!=='edit'&&PICK.gk&&LEAGUES[PICK.gk]&&!LEAGUES[PICK.gk].ids.some(clubWants)){const g=lgOf(PCF.club);if(g&&g!==PICK.gk){PICK.gk=g;pickerScreen()}}}catch(e){}}}
