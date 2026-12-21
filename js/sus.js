// SoccerGame — cartões e suspensões nas carreiras, com a regra de cada competição
// Premier League: 5, 10 e 15 amarelos = 1, 2 e 3 jogos; vermelho direto = 3 jogos.
// LaLiga: a cada 5 amarelos = 1 jogo; vermelho direto = 2 jogos.
// Champions: 3 amarelos = 1 jogo e depois a cada 2; vermelho = 1 jogo. Segundo amarelo = 1 jogo em todas.
const SUS_RULE={pl:{y:n=>n===5?1:n===10?2:n===15?3:0,r:3},ll:{y:n=>n%5===0?1:0,r:2},ot:{y:n=>n%5===0?1:0,r:2},cl:{y:n=>n===3||(n>3&&(n-3)%2===0)?1:0,r:1}};SUS_RULE.el=SUS_RULE.ecl=SUS_RULE.cl;SUS_RULE.cup={y:n=>n%2===0?1:0,r:1};const SK2C={cs:'cl',es:'el',us:'ecl',ks:'cup'};
function susOf(w,cmp){w.sus=w.sus||{};return w.sus[cmp]||(w.sus[cmp]={})}
function isBan(w,cmp,id){const S=w.sus&&w.sus[cmp];const s=S&&S[id];return!!(s&&s.b>0)}
function genCards(w,xis){const out=[];xis.forEach((xi,tm)=>{const ok=xi.filter(x=>x!=null);if(!ok.length)return;const ny=pois(1.6);
 for(let k=0;k<ny;k++)out.push({t:tm,p:wpick(w,ok,{CB:3,DM:3,CM:2,LB:2,RB:2,AM:1,LW:1,RW:1,ST:1,GK:.2}),c:'y',m:1+((rnd()*90)|0)});
 if(rnd()<.04)out.push({t:tm,p:wpick(w,ok,{CB:3,DM:3,CM:2,LB:2,RB:2,ST:1,GK:.1}),c:rnd()<.5?'yr':'r',m:30+((rnd()*60)|0)})});return out}
function susApply(w,r,xis,sk){const cmp=SK2C[sk]||lgOf(r.a);if(!cmp||!SUS_RULE[cmp])return;const S=susOf(w,cmp),R=SUS_RULE[cmp];w.susN=(w.susN||0)+1;const N=w.susN;
 // quem estava suspenso cumpre este jogo do seu clube
 for(const tm of[0,1]){const club=tm?r.b:r.a;for(const id in S){const s=S[id],k=id==='me'?'me':+id;if(s.b>0&&s.n<N&&w.pl[k]&&w.pl[k].c===club)s.b--}}
 if(!r.cards)r.cards=genCards(w,xis);
 const seen=new Set();for(const c of r.cards){if(c.p==null||!w.pl[c.p])continue;const s=S[c.p]||(S[c.p]={y:0,b:0,n:0});
  if(c.c==='y'){if(seen.has(c.p))continue;s.y++;const ban=R.y(s.y);if(ban){s.b+=ban;s.n=N}}
  else{seen.add(c.p);s.b+=c.c==='r'?R.r:1;s.n=N}}}
// virada de temporada: amarelos e suspensões zeram (simplificação: a suspensão não passa de uma temporada para outra)
function susReset(w){w.sus={}}
function bannedOf(w,club,cmp){const S=w.sus&&w.sus[cmp];if(!S)return[];return Object.keys(S).filter(id=>S[id].b>0&&w.pl[id==='me'?'me':+id]&&w.pl[id==='me'?'me':+id].c===club).map(id=>pname(w,id==='me'?'me':+id))}
