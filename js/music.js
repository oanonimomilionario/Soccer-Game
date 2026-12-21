// SoccerGame — música do menu: ao abrir o app sorteia uma faixa (chances iguais entre as da lista),
// toca em loop no menu e some suavemente quando o jogador entra num modo de jogo.
// Para adicionar outra faixa, coloque o .mp3 em assets/music/ e o nome nesta lista.
const MUSIC_TRACKS=['assets/music/neffex-cold.mp3'];
const MUS={a:null,vol:.55,state:'idle',raf:0};
function musStart(){if(MUS.state!=='idle'||!S.sound||!MUSIC_TRACKS.length)return;
 const src=MUSIC_TRACKS[Math.floor(Math.random()*MUSIC_TRACKS.length)];
 const a=new Audio(src);a.loop=true;a.volume=0;a.preload='auto';MUS.a=a;MUS.state='playing';
 const p=a.play();if(p&&p.catch)p.catch(()=>{MUS.state='idle';MUS.a=null});
 musRamp(MUS.vol,1.5)}
// muda o volume aos poucos (s = segundos)
function musRamp(to,s,done){const a=MUS.a;if(!a)return;cancelAnimationFrame(MUS.raf);const from=a.volume,t0=performance.now();
 const f=now=>{const k=Math.min(1,(now-t0)/(s*1000)),e=k*k*(3-2*k);a.volume=Math.max(0,Math.min(1,from+(to-from)*e));
  if(k<1)MUS.raf=requestAnimationFrame(f);else if(done)done()};MUS.raf=requestAnimationFrame(f)}
// entrou num modo: abaixa o volume suavemente e para
function musFadeOut(){if(MUS.state!=='playing')return;MUS.state='done';musRamp(0,2.8,()=>{if(MUS.a){MUS.a.pause();MUS.a=null}})}
// o navegador só deixa tocar depois do primeiro toque; no APK toca direto
addEventListener('pointerdown',()=>{if(MUS.state==='idle')musStart()},{capture:true});
addEventListener('keydown',()=>{if(MUS.state==='idle')musStart()},{capture:true});
setTimeout(musStart,300);
// abrir um modo de jogo
for(const k of['kick','mLiga','mCopa','mUcl','wc','pcGo','mcGo']){const f=ACT[k];if(f)ACT[k]=(...a)=>{musFadeOut();return f(...a)}}
{const _oh=openHub;openHub=function(...a){musFadeOut();return _oh.apply(this,a)}}
{const _nm=newMatch;newMatch=function(t0,t1,opt={}){if(!opt.demo)musFadeOut();return _nm(t0,t1,opt)}}
if(typeof hub==='function'){const _h=hub;hub=function(...a){musFadeOut();return _h.apply(this,a)}}
// botão de som do menu: desligar silencia a música; ligar volta a tocar se ainda estiver no menu
{const _snd=ACT.sound;ACT.sound=(...a)=>{_snd(...a);if(!S.sound){if(MUS.a){MUS.a.pause();MUS.a=null}if(MUS.state==='playing')MUS.state='idle'}else if(MUS.state==='idle')musStart()}}
// app em segundo plano: pausa; ao voltar, continua
document.addEventListener('visibilitychange',()=>{if(!MUS.a||MUS.state!=='playing')return;if(document.hidden)MUS.a.pause();else MUS.a.play().catch(()=>{})});
