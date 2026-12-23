/* ================= PARTE 20: textos sempre legíveis (claro e escuro) e reservas com nome nas seleções ================= */
// luminância relativa de verdade (WCAG), para comparar cor de texto com o fundo
function rlum(h){const s=String(h||'');let r,g,b;if(s[0]==='#'){const x=s.length===4?s.slice(1).split('').map(c=>c+c).join(''):s.slice(1,7);const n=parseInt(x,16);if(isNaN(n))return .5;r=n>>16&255;g=n>>8&255;b=n&255}
 else{const m=s.match(/\d+(\.\d+)?/g);if(!m)return .5;[r,g,b]=m.map(Number)}
 const f=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(r)+.7152*f(g)+.0722*f(b)}
function hexOf(c){const s=String(c||'');if(/^#[0-9a-f]{6}$/i.test(s))return s;if(/^#[0-9a-f]{3}$/i.test(s))return'#'+s.slice(1).split('').map(x=>x+x).join('');const m=s.match(/\d+/g);if(m&&m.length>=3)return'#'+m.slice(0,3).map(v=>(+v).toString(16).padStart(2,'0')).join('');return'#888888'}
// clareia (fundo escuro) ou escurece (fundo claro) até o texto ter contraste
function readableOn(c,dark){c=hexOf(c);let k=0;if(dark){while(rlum(c)<.2&&k++<12)c=hexMix(c,'#ffffff',.18)}else{while(rlum(c)>.28&&k++<12)c=hexMix(c,'#0b1f4d',.2)}return c}

// cor de destaque do time (texto da sua linha nas tabelas, vitória, estrelas…): no escuro nunca fica azul-marinho sobre azul-marinho
teamAcc=function(T){const c=[T.c1,T.c2,T.a1,T.a2].filter(Boolean).map(hexOf);const ok=c.find(x=>rlum(x)>.2&&rlum(x)<.85);if(ok)return ok;
 const base=c.find(x=>rlum(x)>.02&&rlum(x)<.85);return base?readableOn(base,true):'#ffd23f'};
// barras de estatística com a cor do time: no escuro, cor escura demais fica mais clara
{const _tp=teamPaint;teamPaint=function(T,avoid){const r=_tp(T,avoid);try{if(!document.body.classList.contains('lt')&&rlum(r.main)<.09){const c=readableOn(r.main,true);
 return{main:c,css:`linear-gradient(180deg,${hexMix(c,'#ffffff',.18)},${c})`}}}catch(e){}return r}}

// seleções: o banco vem da convocação (antes vinha um reserva sem nome)
const isNatT=i=>!!TEAMS[i]&&(!TEAMS[i].g||TEAMS[i].g==='sel');
function natBench(lu,ids,w,sus){const xi=new Set((lu||[]).map(c=>c&&c.id));return ids.filter(id=>id!=='me'&&!xi.has(id)&&w.pl[id]&&!(sus&&sus[id]&&sus[id].b>0)).sort((a,b)=>w.pl[b].o-w.pl[a].o).slice(0,9).map(id=>pcard(w,id))}
{const _pm=playMatch;playMatch=function(a,b,opt,onEnd){try{if(opt&&isNatT(a)&&isNatT(b)){let src=null;
 if(HB.k==='wc'&&typeof WCX!=='undefined'&&WCX&&WCX.C&&WCX.C.sq){const{C,w}=WCX;src=i=>[C.sq[TEAMS[i].s]||[],w,C.sus]}
 else if(HB.k==='pc'&&typeof pc!=='undefined'&&pc&&pc.lg&&pc.lg.intl){const L=pc.lg,w=L.w;src=i=>{const code=TEAMS[i].s;let ids=L.intl.sq&&L.intl.sq[code];if(!ids||!ids.length){try{ids=pickSquad(w,code,L).map(x=>x.id)}catch(e){ids=[]}}return[ids,w,null]}}
 if(src){opt={...opt};if(!opt.benchA&&!opt.bench0){const[s,w,su]=src(a);const B=natBench(opt.lu0,s,w,su);if(B.length)opt.benchA=B}
  if(!opt.bench1){const[s,w,su]=src(b);const B=natBench(opt.lu1,s,w,su);if(B.length)opt.bench1=B}}}}catch(e){console.error(e)}return _pm(a,b,opt,onEnd)}}
// amistoso (clubes e seleções) e Champions: o banco também vem dos jogadores de verdade
natOpts=function(a,b){const w=newWorld(),L={w,round:0,intl:{sq:{},num:{}}};const o={form0:NAT_FORM,form1:NAT_FORM};
 [[a,'lu0','benchA'],[b,'lu1','bench1']].forEach(([i,k,bk])=>{const code=TEAMS[i].s;if(!NAT_CODES.includes(code))return;const sq=pickSquad(w,code,null);L.intl.sq[code]=sq.map(x=>x.id);L.intl.num[code]=natNums(w,sq,null);o[k]=natCards(L,code,natXI(L,code));
  try{const nums=L.intl.num[code]||{},B=natBench(o[k],L.intl.sq[code],w,null).map(c=>{if(nums[c.id]!=null)c.num=nums[c.id];return c});if(B.length)o[bk]=B}catch(e){}});
 if(o.lu0&&o.lu1)o.pre=preFor(w,o.lu0.map(c=>c.id),o.lu1.map(c=>c.id),t('kick'),null,2026);return o};
friendlyOpts=function(a,b){if(!TEAMS[a].g&&!TEAMS[b].g)return natOpts(a,b);if(!TEAMS[a].g||!TEAMS[b].g)return{};const w=newWorld(),fa=clubForm(a),fb=clubForm(b);const xa=pickXI(w,a,fa),xb=pickXI(w,b,fb);
 const lu0=xa.map(id=>pcard(w,id)),lu1=xb.map(id=>pcard(w,id)),o={form0:fa,form1:fb,lu0,lu1,pre:preFor(w,xa,xb,t('kick'),null,2026)};
 try{const A=benchFor(w,a,lu0),B=benchFor(w,b,lu1);if(A&&A.length)o.benchA=A;if(B&&B.length)o.bench1=B}catch(e){}return o};
{const _pm=playMatch;playMatch=function(a,b,opt,onEnd){try{if(opt&&HB.k==='ucl'&&typeof uclCtx==='function'&&TEAMS[a]&&TEAMS[a].g&&(!opt.benchA||!opt.bench1)){const C=uclCtx(),w=C&&C.w;
 if(w){opt={...opt};if(!opt.benchA&&!opt.bench0){const B=benchFor(w,a,opt.lu0);if(B&&B.length)opt.benchA=B}if(!opt.bench1){const B=benchFor(w,b,opt.lu1);if(B&&B.length)opt.bench1=B}}}}catch(e){console.error(e)}return _pm(a,b,opt,onEnd)}}
