// SoccerGame — playlist do jogo: começa quando você escolhe o idioma, ordem aleatória sem repetir nenhuma antes de tocar
// todas, continua tocando nos menus e modos e só para durante as partidas. Player com voltar, pausar e pular;
// importar músicas do celular, remover músicas e restaurar as do jogo.

/* ---------- textos ---------- */
[['musT','Música','Music','Música','Musique','Musica','Musik'],
 ['musNow','Tocando agora','Now playing','Sonando ahora','En cours','In riproduzione','Läuft gerade'],
 ['musPaused','Pausada','Paused','En pausa','En pause','In pausa','Pausiert'],
 ['musHold','Pausada durante a partida','Paused during the match','En pausa durante el partido','En pause pendant le match','In pausa durante la partita','Pausiert während des Spiels'],
 ['musSoundOff','O som do jogo está desligado','Game sound is off','El sonido del juego está apagado','Le son du jeu est coupé','L’audio del gioco è spento','Der Spielton ist aus'],
 ['musSoundOn','Ligar o som','Turn sound on','Activar sonido','Activer le son','Attiva audio','Ton einschalten'],
 ['musList','Playlist','Playlist','Playlist','Playlist','Playlist','Playlist'],
 ['musShuf','Ordem aleatória: nenhuma música se repete antes de tocar todas','Shuffle: no song repeats until all have played','Aleatorio: ninguna canción se repite hasta sonar todas','Aléatoire : aucun titre ne se répète avant la fin','Casuale: nessun brano si ripete prima di averli ascoltati tutti','Zufällig: kein Song wiederholt sich, bevor alle liefen'],
 ['musImport','Importar do celular','Import from phone','Importar del móvil','Importer du téléphone','Importa dal telefono','Vom Handy importieren'],
 ['musRestore','Restaurar músicas do jogo','Restore game songs','Restaurar canciones del juego','Restaurer les titres du jeu','Ripristina brani del gioco','Spiel-Songs wiederherstellen'],
 ['musDelQ','Remover “{0}” da playlist?','Remove “{0}” from the playlist?','¿Quitar «{0}» de la playlist?','Retirer « {0} » de la playlist ?','Rimuovere “{0}” dalla playlist?','„{0}“ aus der Playlist entfernen?'],
 ['musDel','Remover','Remove','Quitar','Retirer','Rimuovi','Entfernen'],
 ['musMine','Sua','Yours','Tuya','À vous','Tua','Deins'],
 ['musEmpty','A playlist está vazia. Importe músicas do seu celular ou restaure as do jogo.','The playlist is empty. Import songs from your phone or restore the game songs.','La playlist está vacía. Importa canciones del móvil o restaura las del juego.','La playlist est vide. Importez des titres ou restaurez ceux du jeu.','La playlist è vuota. Importa brani o ripristina quelli del gioco.','Die Playlist ist leer. Importiere Songs oder stelle die Spiel-Songs wieder her.'],
 ['musAdded','{0} música(s) adicionada(s) à playlist','{0} song(s) added to the playlist','{0} canción(es) añadida(s)','{0} titre(s) ajouté(s)','{0} brano/i aggiunto/i','{0} Song(s) hinzugefügt'],
 ['musReading','Lendo músicas…','Reading songs…','Leyendo canciones…','Lecture des titres…','Lettura brani…','Songs werden gelesen…'],
 ['musBad','Não deu para ler: {0}','Could not read: {0}','No se pudo leer: {0}','Lecture impossible : {0}','Impossibile leggere: {0}','Nicht lesbar: {0}'],
 ['musNote','A música para sozinha quando a partida começa e volta nos menus.','Music stops when a match starts and comes back in the menus.','La música se detiene al empezar el partido y vuelve en los menús.','La musique s’arrête pendant les matchs et revient dans les menus.','La musica si ferma durante le partite e torna nei menu.','Die Musik stoppt im Spiel und läuft in den Menüs weiter.'],
 ['musVol','Volume','Volume','Volumen','Volume','Volume','Lautstärke'],
 ['musN','{0} músicas','{0} songs','{0} canciones','{0} titres','{0} brani','{0} Songs']].forEach(a=>K(...a));

/* ---------- estado ---------- */
const PLM={all:[],bag:[],hist:[],cur:null,a:null,started:false,want:false,userPause:false,hold:false,ready:false,broken:new Set(),url:null,raf:0,toastT:0};
const PL_BASE=[];
const plVol=()=>{const v=S.musVol;return v==null?.55:clamp(+v,0,1)};
function plOff(){try{return JSON.parse(localStorage.getItem('sg.mus.off')||'[]')}catch(e){return[]}}
function plSetOff(a){try{localStorage.setItem('sg.mus.off',JSON.stringify(a))}catch(e){}}
function plAvail(){const off=new Set(plOff());return PLM.all.filter(x=>x.user||!off.has(x.id))}
const plGet=id=>PLM.all.find(x=>x.id===id)||null;

/* ---------- músicas importadas: ficam guardadas no aparelho (IndexedDB) ---------- */
let PL_DB=null;
function plDB(){if(PL_DB)return PL_DB;PL_DB=new Promise((res,rej)=>{if(!window.indexedDB){rej('noidb');return}const r=indexedDB.open('sgmusic',1);
 r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('tracks'))r.result.createObjectStore('tracks',{keyPath:'id'})};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});return PL_DB}
function plIdb(mode,fn){return plDB().then(db=>new Promise((res,rej)=>{const tx=db.transaction('tracks',mode),st=tx.objectStore('tracks');let out;const r=fn(st);if(r)r.onsuccess=()=>{out=r.result};tx.oncomplete=()=>res(out);tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error)}))}
function plLoad(){const man=new Promise(res=>{if(window.PL_EXTRA){res(window.PL_EXTRA);return}const sc=document.createElement('script');sc.src='assets/music/pl/list.js';sc.async=true;
  sc.onload=()=>res(window.PL_EXTRA||[]);sc.onerror=()=>res([]);document.head.appendChild(sc);setTimeout(()=>res(window.PL_EXTRA||[]),6000)});
 const mine=plIdb('readonly',st=>st.getAll()).catch(()=>[]);
 return Promise.all([man,mine]).then(([m,u])=>{const base=PL_BASE.concat((m||[]).filter(x=>x&&x.f).map(x=>({id:x.id||('b:'+x.f),src:x.f,t:x.t||x.f,a:x.a||'',d:x.d||0})));
  const us=(u||[]).sort((a,b)=>(a.added||0)-(b.added||0)).map(x=>({id:x.id,user:true,blob:x.blob,t:x.t,a:x.a,d:x.d||0}));
  PLM.all=base.concat(us);PLM.ready=true;if(PLM.want)plBegin();plUI()})}

/* ---------- leitura do nome da música (etiquetas do arquivo, senão o nome do arquivo) ---------- */
function plTxt(b,enc){try{if(enc===1||enc===2){const le=enc===1?!(b[0]===0xFE&&b[1]===0xFF):false;const s=enc===1&&(b[0]===0xFF||b[0]===0xFE)?2:0;return new TextDecoder(le?'utf-16le':'utf-16be').decode(b.subarray(s))}
 return new TextDecoder(enc===3?'utf-8':'latin1').decode(b)}catch(e){return''}}
function plTags(buf){const u=new Uint8Array(buf),out={};
 // MP3 (ID3v2)
 if(u[0]===0x49&&u[1]===0x44&&u[2]===0x33){const v=u[3],sz=(u[6]<<21)|(u[7]<<14)|(u[8]<<7)|u[9];let p=10;
  while(p+10<Math.min(u.length,sz+10)){const id=String.fromCharCode(u[p],u[p+1],u[p+2],u[p+3]);if(!/^[A-Z0-9]{4}$/.test(id))break;
   const fs=v===4?((u[p+4]<<21)|(u[p+5]<<14)|(u[p+6]<<7)|u[p+7]):((u[p+4]<<24)|(u[p+5]<<16)|(u[p+6]<<8)|u[p+7]);if(fs<=0)break;
   if(id==='TIT2'||id==='TPE1'){const s=plTxt(u.subarray(p+11,p+10+fs),u[p+10]).replace(/\0+$/,'').split('\0')[0].trim();if(s)out[id==='TIT2'?'t':'a']=s}p+=10+fs}}
 // M4A/MP4 (©nam, ©ART)
 const find=(a,b,c,d)=>{for(let i=0;i+16<u.length;i++)if(u[i]===a&&u[i+1]===b&&u[i+2]===c&&u[i+3]===d&&u[i+8]===0x64&&u[i+9]===0x61&&u[i+10]===0x74&&u[i+11]===0x61){const ln=(u[i+4]<<24)|(u[i+5]<<16)|(u[i+6]<<8)|u[i+7];if(ln<17||ln>600)continue;return plTxt(u.subarray(i+20,i+4+ln),3).trim()}return''};
 if(!out.t&&u.length>12&&u[4]===0x66&&u[5]===0x74&&u[6]===0x79&&u[7]===0x70){const t=find(0xA9,0x6E,0x61,0x6D),a=find(0xA9,0x41,0x52,0x54);if(t)out.t=t;if(a)out.a=a}
 return out}
function plFromName(n){let s=String(n||'').replace(/\.[a-z0-9]{2,4}$/i,'').replace(/M4A[_ ]?128K$/i,'').replace(/_/g,' ')
  .replace(/\((official|lyric|lyrics|audio|video|visualizer|clipe|clip)[^)]*\)/gi,'').replace(/\b(official (music )?(video|audio)|lyrics?|visualizer)\b/gi,'').replace(/\s+/g,' ').trim();
 const m=s.split(/\s+[-–—]\s+/);return m.length>1?{a:m[0].trim(),t:m.slice(1).join(' - ').trim()}:{a:'',t:s}}
function plDur(blob){return new Promise(res=>{try{const u=URL.createObjectURL(blob),a=new Audio();a.preload='metadata';const done=d=>{URL.revokeObjectURL(u);res(isFinite(d)?Math.round(d):0)};
 a.onloadedmetadata=()=>done(a.duration);a.onerror=()=>done(0);setTimeout(()=>done(0),8000);a.src=u}catch(e){res(0)}})}
async function plImport(files){files=[...(files||[])];if(!files.length)return;toast(t('musReading'));let n=0;const bad=[];
 for(const f of files){try{const buf=await f.arrayBuffer();if(!buf.byteLength)throw 0;const type=f.type||(/\.mp3$/i.test(f.name)?'audio/mpeg':/\.(m4a|mp4|aac)$/i.test(f.name)?'audio/mp4':/\.ogg$/i.test(f.name)?'audio/ogg':/\.wav$/i.test(f.name)?'audio/wav':'audio/*');
   const blob=new Blob([buf],{type}),tg=plTags(buf),fn=plFromName(f.name),d=await plDur(blob);
   const rec={id:'u:'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),t:(tg.t||fn.t||f.name).slice(0,80),a:(tg.a||fn.a||'').slice(0,60),blob,d,added:Date.now()};
   await plIdb('readwrite',st=>st.put(rec));PLM.all.push({id:rec.id,user:true,blob,t:rec.t,a:rec.a,d});
   // entra num ponto aleatório do que ainda falta tocar
   PLM.bag.splice((Math.random()*(PLM.bag.length+1))|0,0,rec.id);n++}catch(e){bad.push(f.name)}}
 if(n)toast(t('musAdded',n));if(bad.length)setTimeout(()=>toast(t('musBad',bad.slice(0,2).join(', '))),1600);
 if(n&&PLM.started&&!PLM.cur)plNext();plUI()}
function plRemove(id){const tr=plGet(id);if(!tr)return;
 if(tr.user){PLM.all=PLM.all.filter(x=>x.id!==id);plIdb('readwrite',st=>st.delete(id)).catch(()=>{})}
 else{const o=plOff();if(!o.includes(id))o.push(id);plSetOff(o)}
 PLM.bag=PLM.bag.filter(x=>x!==id);PLM.hist=PLM.hist.filter(x=>x!==id);
 if(PLM.cur===id){PLM.cur=null;const a=PLM.a;if(a){a.pause();a.removeAttribute('src');try{a.load()}catch(e){}}if(PLM.started)plNext()}plUI()}
function plRestore(){plSetOff([]);const ids=plAvail().map(x=>x.id);for(const id of ids)if(id!==PLM.cur&&!PLM.bag.includes(id))PLM.bag.splice((Math.random()*(PLM.bag.length+1))|0,0,id);if(PLM.started&&!PLM.cur)plNext();plUI()}

/* ---------- tocar ---------- */
function plAudio(){if(PLM.a)return PLM.a;const a=new Audio();a.preload='auto';PLM.a=a;
 a.addEventListener('ended',()=>plNext());
 a.addEventListener('error',()=>{if(!PLM.cur||!a.getAttribute('src'))return;PLM.broken.add(PLM.cur);const n=plAvail().filter(x=>!PLM.broken.has(x.id)).length;if(n)setTimeout(()=>plNext(),250);else{PLM.cur=null;plUI()}});
 a.addEventListener('timeupdate',plProg);a.addEventListener('loadedmetadata',()=>{const tr=plGet(PLM.cur);if(tr&&!tr.d&&isFinite(a.duration))tr.d=Math.round(a.duration);plProg()});
 a.addEventListener('play',plUI);a.addEventListener('pause',plUI);return a}
function plShuffle(ids,avoid){const a=ids.slice();for(let i=a.length-1;i>0;i--){const j=(Math.random()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]]}
 if(avoid&&a.length>1&&a[0]===avoid){const j=1+((Math.random()*(a.length-1))|0);[a[0],a[j]]=[a[j],a[0]]}return a}
function plNextId(){const ids=plAvail().map(x=>x.id).filter(id=>!PLM.broken.has(id));if(!ids.length)return null;
 PLM.bag=PLM.bag.filter(id=>ids.includes(id)&&id!==PLM.cur);if(!PLM.bag.length)PLM.bag=plShuffle(ids,PLM.cur);return PLM.bag.shift()}
const plCan=()=>PLM.started&&S.sound&&!PLM.userPause&&!PLM.hold&&!document.hidden;
function plRamp(to,s,done){const a=PLM.a;if(!a)return;cancelAnimationFrame(PLM.raf);const from=a.volume,t0=performance.now();
 const f=now=>{const k=Math.min(1,(now-t0)/(s*1000)),e=k*k*(3-2*k);a.volume=clamp(from+(to-from)*e,0,1);if(k<1)PLM.raf=requestAnimationFrame(f);else if(done)done()};PLM.raf=requestAnimationFrame(f)}
function plLoadTrack(tr){const a=plAudio();let src=tr.src;if(PLM.url){try{URL.revokeObjectURL(PLM.url)}catch(e){}PLM.url=null}
 if(tr.user){PLM.url=URL.createObjectURL(tr.blob);src=PLM.url}a.src=src;try{a.currentTime=0}catch(e){}}
function plPlay(id,o={}){const tr=plGet(id);if(!tr)return;if(PLM.cur&&PLM.cur!==id&&!o.back){PLM.hist.push(PLM.cur);if(PLM.hist.length>60)PLM.hist.shift()}
 PLM.cur=id;plLoadTrack(tr);const a=PLM.a;if(plCan()){a.volume=o.cut?plVol():0;const p=a.play();if(p&&p.catch)p.catch(()=>{});plRamp(plVol(),o.cut?.01:1.4)}
 if(!PLM.hold)plToast(tr);plUI()}
function plNext(){const id=plNextId();if(id)plPlay(id,{cut:true});else{PLM.cur=null;plUI()}}
function plPrev(){const a=PLM.a;if(a&&a.currentTime>4){a.currentTime=0;return}const prev=PLM.hist.pop();if(!prev||!plGet(prev)){if(a)a.currentTime=0;return}
 if(PLM.cur)PLM.bag.unshift(PLM.cur);plPlay(prev,{back:true,cut:true})}
function plToggle(){if(!S.sound){ACT.musSound();return}PLM.userPause=!PLM.userPause;plSync(true);plUI()}
// aplica o estado (pausa do usuário, partida, som desligado, app minimizado)
function plSync(fast){const a=PLM.a;if(!a||!PLM.cur)return;if(plCan()){if(a.paused){a.volume=0;const p=a.play();if(p&&p.catch)p.catch(()=>{})}plRamp(plVol(),fast?.25:1.4)}
 else if(!a.paused){if(document.hidden||fast){cancelAnimationFrame(PLM.raf);a.pause()}else plRamp(0,.9,()=>{if(!plCan())a.pause()})}}
function plBegin(){if(PLM.started)return;PLM.started=true;const id=plNextId();if(id)plPlay(id);plUI()}
// a playlist começa quando o idioma é escolhido (primeiro toque do jogo: o navegador deixa tocar)
{const _ls=ACT.lsel;ACT.lsel=(...a)=>{const r=_ls(...a);PLM.want=true;if(PLM.ready)plBegin();return r}}
// a música antiga do menu não toca mais sozinha
musStart=function(){};musFadeOut=function(){};
const plOldStop=()=>{try{if(typeof MUS!=='undefined'){if(MUS.a){MUS.a.pause();MUS.a.removeAttribute('src');MUS.a=null}MUS.state='done'}}catch(e){}};plOldStop();setTimeout(plOldStop,400);setTimeout(plOldStop,1500)
// só para durante a partida (escolha de uniforme, jogo, pênaltis) e enquanto um vídeo toca
function plWantHold(){if(typeof M!=='undefined'&&M&&!M.demo&&M.state!=='end')return true;for(const v of document.querySelectorAll('video'))if(!v.paused&&!v.muted&&!v.ended)return true;return false}
const plToastOff=()=>{const el=$('mustoast');if(el)el.classList.remove('on')};
setInterval(()=>{const h=plWantHold();if(h!==PLM.hold){PLM.hold=h;if(h)plToastOff();plSync(false);plUI()}},400);
{const _nm=newMatch;newMatch=function(t0,t1,opt={}){const m=_nm(t0,t1,opt);if(!opt.demo){plToastOff();if(!PLM.hold){PLM.hold=true;plSync(false);plUI()}}return m}}
document.addEventListener('visibilitychange',()=>plSync(true));
// som do jogo desligado: a música também para
{const _snd=ACT.sound;ACT.sound=(...a)=>{const r=_snd(...a);plSync(true);plUI();return r}}
ACT.musSound=()=>{if(!S.sound){sfx.set(true);persist()}plSync(true);plUI();try{if(ui.querySelector('.scr.fifa'))menu()}catch(e){}};

/* ---------- aviso da música nova ---------- */
function plToast(tr){if(!tr||!PLM.started)return;{const ov=$('musov');if(ov&&!ov.hidden)return}let el=$('mustoast');if(!el){el=document.createElement('div');el.id='mustoast';document.body.appendChild(el)}
 el.innerHTML=`<span class="mteq on"><i></i><i></i><i></i></span><span class="mttx"><b>${esc(tr.t)}</b>${tr.a?`<small>${esc(tr.a)}</small>`:''}</span>`;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');
 clearTimeout(PLM.toastT);PLM.toastT=setTimeout(()=>el.classList.remove('on'),3200)}

/* ---------- player ---------- */
const MI={prev:'<path d="M10 12h6v40h-6zM54 12v40L20 32z"/>',next:'<path d="M48 12h6v40h-6zM10 12v40l34-20z"/>',play:'<path d="M18 10v44l38-22z"/>',pause:'<path d="M16 10h11v44H16zM37 10h11v44H37z"/>',
 note:'<path d="M50 6v34a9 9 0 1 1-6-8.5V18L26 22v24a9 9 0 1 1-6-8.5V12z"/>',trash:'<path d="M22 6h20l2 5h12v6H8v-6h12zM12 20h40l-3 38H15z"/>',plus:'<path d="M28 8h8v20h20v8H36v20h-8V36H8v-8h20z"/>',x:'<path d="M14 10l18 18 18-18 4 4-18 18 18 18-4 4-18-18-18 18-4-4 18-18-18-18z"/>'};
const mi=(k,c='')=>`<svg class="mic ${c}" viewBox="0 0 64 64" aria-hidden="true" fill="currentColor">${MI[k]}</svg>`;
const plTime=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function plState(){if(!S.sound)return'off';if(PLM.hold)return'hold';if(PLM.userPause)return'pause';return'play'}
function plOpen(){{const tt=$('mustoast');if(tt)tt.classList.remove('on')}let ov=$('musov');if(!ov){ov=document.createElement('div');ov.id='musov';document.body.appendChild(ov)}ov.hidden=false;ov.className='on';plRender()}
function plClose(){const ov=$('musov');if(ov){ov.hidden=true;ov.innerHTML='';ov.className=''}}
function plRender(){const ov=$('musov');if(!ov||ov.hidden)return;const tr=plGet(PLM.cur),st=plState(),list=plAvail(),off=plOff().length,a=PLM.a;
 const playing=st==='play'&&a&&!a.paused;
 const rows=list.map((x,i)=>`<div class="mur ${x.id===PLM.cur?'cur':''} ${PLM.broken.has(x.id)?'bad':''}" data-act="musPick" data-v="${esc(x.id)}"><span class="mun">${x.id===PLM.cur?`<span class="mteq ${playing?'on':''}"><i></i><i></i><i></i></span>`:i+1}</span>
  <span class="mut"><b>${esc(x.t)}</b><small>${esc(x.a||'')}${x.user?`<em>${t('musMine')}</em>`:''}</small></span><span class="mud">${x.d?plTime(x.d):''}</span>
  <button class="mux" data-act="musDel" data-v="${esc(x.id)}" aria-label="${t('musDel')}">${mi('trash')}</button></div>`).join('');
 const stTxt=st==='off'?t('musSoundOff'):st==='hold'?t('musHold'):st==='pause'?t('musPaused'):t('musNow');
 ov.innerHTML=`<div class="mubg" data-act="musClose"></div><div class="mubox">
  <div class="muhd"><b>${mi('note')}${t('musT')}</b><button class="muclose" data-act="musClose" aria-label="${t('c34Close')}">${mi('x')}</button></div>
  <div class="mugr"><div class="munow ${playing?'on':''}">
    <div class="muart"><span class="mudisc"><i></i></span><span class="mteq big ${playing?'on':''}"><i></i><i></i><i></i><i></i><i></i></span></div>
    <small class="must">${stTxt}</small><b class="mutt">${tr?esc(tr.t):'—'}</b><span class="muar">${tr?esc(tr.a||''):''}</span>
    <div class="mupr"><u><i id="mubar"></i></u><span><em id="mucur">0:00</em><em id="mudur">${tr&&tr.d?plTime(tr.d):'0:00'}</em></span></div>
    <div class="muctl"><button data-act="musPrev" aria-label="‹">${mi('prev')}</button><button class="mupp" data-act="${st==='off'?'musSound':'musPlay'}" aria-label="⏯">${mi(playing?'pause':'play')}</button><button data-act="musNext" aria-label="›">${mi('next')}</button></div>
    ${st==='off'?`<button class="btn p musnd" data-act="musSound"><span class="tx">${t('musSoundOn')}</span></button>`:`<label class="muvol"><span>${t('musVol')}</span><input type="range" min="0" max="100" value="${Math.round(plVol()*100)}" id="muvol"></label>`}
    <p class="munote">${t('musNote')}</p></div>
   <div class="mulist"><div class="mulh"><b>${t('musList')}</b><small>${t('musN',list.length)}</small></div><p class="mushuf">${t('musShuf')}</p>
    <div class="murs">${rows||`<p class="note">${t('musEmpty')}</p>`}</div>
    <div class="muft"><button class="btn p muimp" data-act="musImport"><span class="tx">${t('musImport')}</span></button>${off?`<button class="btn ghost" data-act="musRestore"><span class="tx">${t('musRestore')} (${off})</span></button>`:''}</div>
    <input type="file" id="musfile" accept="audio/*" multiple hidden></div></div></div>`;
 const fi=$('musfile');if(fi)fi.onchange=()=>{const fs=[...fi.files];fi.value='';plImport(fs)};
 const pr=ov.querySelector('.mupr');if(pr)pr.onclick=e=>{const a=PLM.a;if(!a)return;const r=pr.getBoundingClientRect(),d=a.duration&&isFinite(a.duration)?a.duration:0;if(d)a.currentTime=clamp((e.clientX-r.left)/r.width,0,1)*d;plProg()};
 const vr=$('muvol');if(vr)vr.oninput=()=>{S.musVol=+vr.value/100;cancelAnimationFrame(PLM.raf);if(PLM.a&&plCan())PLM.a.volume=S.musVol;persist()};
 const c=ov.querySelector('.mur.cur');if(c)c.scrollIntoView({block:'nearest'});plProg()}
function plProg(){const a=PLM.a,b=$('mubar');if(!b||!a)return;const d=a.duration&&isFinite(a.duration)?a.duration:(plGet(PLM.cur)||{}).d||0;b.style.width=(d?clamp(a.currentTime/d,0,1)*100:0)+'%';
 const c=$('mucur'),e=$('mudur');if(c)c.textContent=plTime(a.currentTime);if(e&&d)e.textContent=plTime(d)}
function plUI(){plRender();plChips()}
function plChips(){const tr=plGet(PLM.cur),st=plState();for(const el of document.querySelectorAll('.muschip')){el.classList.toggle('on',st==='play'&&!!tr);const s=el.querySelector('.mcs');if(s)s.textContent=tr?tr.t:t('musT')}}
ACT.musOpen=()=>plOpen();ACT.musClose=()=>plClose();ACT.musPlay=()=>{if(!PLM.started){PLM.want=true;if(PLM.ready)plBegin();return}if(!PLM.cur){PLM.userPause=false;plNext();return}plToggle()};
ACT.musNext=()=>{if(!PLM.started){PLM.want=true;if(PLM.ready)plBegin();return}PLM.userPause=false;plNext()};ACT.musPrev=()=>{if(!PLM.started)return;PLM.userPause=false;plPrev()};
ACT.musPick=(v,el)=>{if(!v)return;PLM.started=true;PLM.userPause=false;PLM.bag=PLM.bag.filter(x=>x!==v);plPlay(v,{cut:true})};
ACT.musDel=(v,el)=>{const tr=plGet(v);if(!tr)return;confirmBox(t('musDelQ',esc(tr.t)),()=>{plRemove(v)})};
ACT.musRestore=()=>plRestore();ACT.musImport=()=>{const fi=$('musfile');if(fi)fi.click()};
{const _sb=window.sgBack;window.sgBack=function(){const ov=$('musov');if(ov&&!ov.hidden){plClose();return true}return _sb?_sb.apply(this,arguments):false}}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const ov=$('musov');if(ov&&!ov.hidden)plClose()}});

/* ---------- botões de música: tela inicial, centrais dos modos e telas com barra ---------- */
const plChipHTML=()=>{const tr=plGet(PLM.cur);return`<button class="chip muschip ${plState()==='play'&&tr?'on':''}" data-act="musOpen" aria-label="${t('musT')}"><span class="mteq"><i></i><i></i><i></i></span><span class="mcs">${tr?esc(tr.t):t('musT')}</span></button>`};
{const _m=menu;menu=function(...a){const r=_m(...a);try{const tr=document.querySelector('#ui .scr.fifa .ftop .tr, #ui .scr .top .tr');if(tr&&!tr.querySelector('.muschip'))tr.insertAdjacentHTML('afterbegin',plChipHTML())}catch(e){}return r}}
{const _rh=renderHub;renderHub=function(...a){const r=_rh(...a);try{const nav=document.querySelector('#ui .scr.hub .htabs');if(nav&&!nav.querySelector('.musnav'))nav.insertAdjacentHTML('beforeend',`<button class="musnav muschip ${plState()==='play'&&PLM.cur?'on':''}" data-act="musOpen" aria-label="${t('musT')}">${ico('sound')}<span class="mteq"><i></i><i></i><i></i></span></button>`)}catch(e){}return r}}
{const _s=scr;scr=function(...a){const r=_s(...a);try{const b=document.querySelector('#ui .bar');if(b&&!b.querySelector('.musbar')&&!ui.querySelector('.scr.hub')){const lg=b.lastElementChild;const h=`<button class="musbar muschip ${plState()==='play'&&PLM.cur?'on':''}" data-act="musOpen" aria-label="${t('musT')}">${ico('sound')}<span class="mteq"><i></i><i></i><i></i></span></button>`;if(lg&&lg.tagName!=='BUTTON')lg.insertAdjacentHTML('beforebegin',h);else b.insertAdjacentHTML('beforeend',h)}}catch(e){}return r}}
// opções › áudio: atalho para a playlist
{const _o=opts;opts=function(...a){const r=_o(...a);try{if(typeof OSEC!=='undefined'&&OSEC==='audio'){const p=document.querySelector('#ui .stage .pnl:last-child, #ui .stage .pnl');if(p&&!p.querySelector('[data-act="musOpen"]'))p.insertAdjacentHTML('beforeend',`<div class="orow"><span>${t('musT')}</span>${btn(t('musList'),'musOpen',{cls:'sm',ico:'sound'})}</div>`)}}catch(e){}return r}}
try{if(typeof BMAP!=='undefined'){BMAP.musImport=['plus','go'];BMAP.musRestore=['swap','neutral'];BMAP.musSound=['sound','go']}}catch(e){}
try{const o=plOff().filter(x=>x!=='b:neffex-cold');plSetOff(o)}catch(e){}
plLoad();
