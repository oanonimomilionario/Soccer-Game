// SoccerGame — energia: fôlego (curto prazo, já existia), condição da partida (cai conforme o quanto corre),
// substituições dos técnicos por cansaço e desgaste acumulado entre jogos seguidos
const dayDiff=(a,b)=>Math.round((new Date(b)-new Date(a))/864e5);
function curFat(w,id,day){const d=w.pl[id];if(!d||!d.fat)return 0;const today=day||w._day;const rec=d.fd&&today?Math.max(0,dayDiff(d.fd,today))*.08:0;return clamp(d.fat-rec,0,1)}
// desgaste: registra a data dos jogos e soma cansaço em quem jogou
{const _ar=advanceRound;advanceRound=function(L,u,c){if(L&&L.w&&L.dates)L.w._day=L.dates[L.round];return _ar(L,u,c)}}
{const _cr=clRunEvent;clRunEvent=function(L,e,u,c){if(L&&L.w&&e&&e.d)L.w._day=e.d;return _cr(L,e,u,c)}}
{const _ap=applyResult;applyResult=function(w,r,xis,rt,sk){const out=_ap(w,r,xis,rt,sk);if(w._day)for(const xi of xis||[])for(const id of xi||[]){if(id==null)continue;const d=w.pl[id];if(!d)continue;d.fat=clamp(curFat(w,id)+.24,0,1);d.fd=w._day}return out}}
// técnicos poupam quem está esgotado (quando há reposição)
{const _px=pickXI;pickXI=function(w,club,f,opt={}){if(!opt.ids&&!opt.manual&&w&&w._day){const all=clubIds(w,club),ok=all.filter(id=>id==='me'||curFat(w,id)<.62);if(ok.length>=14&&ok.length<all.length)return _px(w,club,f,{...opt,ids:ok})}return _px(w,club,f,opt)}}
{const _pcd=pcard;pcard=function(w,id){const c=_pcd(w,id);c.fat=curFat(w,id);return c}}
// banco de reservas para os dois times
function benchFor(w,club,lu){if(!w||club==null)return null;const ids=new Set((lu||[]).map(c=>c&&c.id));return clubIds(w,club).filter(id=>!ids.has(id)&&id!=='me'&&!(typeof isBan==='function'&&isBan(w,w._comp||lgOf(club),id))).sort((a,b)=>w.pl[b].o-w.pl[a].o).slice(0,9).map(id=>pcard(w,id))}
{const _pmE=playMatch;playMatch=function(a,b,opt,onEnd){try{const C=['pc','mc','liga'].includes(HB.k)?hctx():null,w=C&&C.w;if(w&&opt){opt={...opt};if(!opt.bench1)opt.bench1=benchFor(w,b,opt.lu1);if(!opt.benchA&&!opt.bench0)opt.benchA=benchFor(w,a,opt.lu0)}}catch(e){}return _pmE(a,b,opt,onEnd)}}
{const _nmE=newMatch;newMatch=function(t0,t1,opt={}){const m=_nmE(t0,t1,opt);
 for(let t=0;t<2;t++){const lu=t?opt.lu1:opt.lu0;m.tp[t].forEach((p,i)=>{const c=lu&&lu[i];p.cond=1-((c&&c.fat)||0)*.5})}
 const gen=t=>{const T=m.teams[t];return[1,2,2,3,1,2,3].map((r,i)=>{const f=T.form.find(x=>x[3]===r)||T.form[1];return genCard(T,f,11+i)})};
 m.bench2=[m.bench0&&m.bench0.length?m.bench0:(opt.benchA||gen(0)).slice(),(opt.bench1||gen(1)).slice()];m.subsN=[0,0];m.subChkE=55;return m}}
// condição cai com a corrida (goleiro quase nada); o fôlego não passa da condição
{const _stE=step;step=function(dt){_stE(dt);if(!M||M.state==='end')return;const gm=dt*45/(M.half||90);
 for(const p of M.players){if(p.cond==null)p.cond=1;const sp=hyp(p.vx,p.vy),rk=sp/(RUN*(p.spd||1));
  let dr=.0021+.005*Math.max(0,rk-.5)+(p.sprint&&rk>.95?.006:0);if(p.role===0)dr*=.3;dr*=1.3-(p.sta||70)/220;
  p.cond=Math.max(.12,p.cond-gm*dr);if(p.en>p.cond+.12)p.en=p.cond+.12}
 // substituições por cansaço (a partir dos 55', em bola parada, até 5 por time)
 if(M.demo||M.replay)return;const mn=curMin();if(mn<M.subChkE||typeof deadBall!=='function'||!deadBall()||M.state==='foul')return;M.subChkE=mn+4;
 for(let tm=0;tm<2;tm++){if(M.subsN[tm]>=5)continue;const B=M.bench2[tm];if(!B||!B.length)continue;
  const tired=M.tp[tm].filter(p=>p.role!==0&&p!==M.pro&&p!==M.ctrl&&!p.off&&p.cond<(mn>75?.5:.42)).sort((a,b)=>a.cond-b.cond)[0];if(!tired)continue;
  const ln=POS_LINE[tired.pos]??tired.role,bi=B.findIndex(c=>POS_LINE[c.pos]===ln),k=bi>=0?bi:0,c=B.splice(k,1)[0];const out=tired.nm;
  swapIn(tired,c);tired.cond=1-(c.fat||0)*.5;tired.en=1;M.subsN[tm]++;if(!M.demo&&!M.ff)showMsg(t('subMsg'),true,1.8,`${out?surname(out):''} ⇄ ${surname(c.nm||'')}`)}}}
// perfil: condição física
{const _pfE=profileScreen;profileScreen=function(id,back){_pfE(id,back);const w=hctx().w,f=curFat(w,id,typeof hubToday==='function'?hubToday(hctx().L):null),v=Math.round(100-f*100);
 const box=document.querySelector('.pfi');if(box)box.insertAdjacentHTML('beforeend',`<div class="pfr"><small>${t('condT')}</small><b style="color:${v>75?'#3ecf6e':v>50?'#f2b33a':'#e04848'}">${v}%</b></div>`)}}
[['subMsg','Substituição','Substitution','Cambio','Remplacement','Sostituzione','Auswechslung'],['condT','Condição física','Fitness','Condición física','Condition physique','Condizione','Fitness']].forEach(a=>K(...a));
