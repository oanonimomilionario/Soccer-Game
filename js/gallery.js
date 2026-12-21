// SoccerGame — galeria (fotos e replays) guardada no IndexedDB deste navegador
const GAL=(()=>{let dbp=null;const mem=[];let memId=1;
 function open(){if(dbp)return dbp;dbp=new Promise(res=>{try{const r=indexedDB.open('soccergame',1);r.onupgradeneeded=()=>{r.result.createObjectStore('items',{keyPath:'id',autoIncrement:true})};r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)}catch(e){res(null)}});return dbp}
 async function tx(mode,fn){const db=await open();if(!db)return null;return new Promise((res,rej)=>{try{const t=db.transaction('items',mode),s=t.objectStore('items');const r=fn(s);t.oncomplete=()=>res(r&&r.result);t.onerror=()=>rej(t.error)}catch(e){rej(e)}})}
 return{
  async add(o){o.date=Date.now();try{const id=await tx('readwrite',s=>s.add(o));if(id!=null)return id}catch(e){}o.id=memId++;mem.push(o);return o.id},
  async list(){let a=null;try{a=await tx('readonly',s=>s.getAll())}catch(e){}return(a||[]).concat(mem).sort((x,y)=>y.date-x.date)},
  async get(id){try{const r=await tx('readonly',s=>s.get(id));if(r)return r}catch(e){}return mem.find(m=>m.id===id)},
  async del(id){try{await tx('readwrite',s=>s.delete(id))}catch(e){}const i=mem.findIndex(m=>m.id===id);if(i>=0)mem.splice(i,1)}};
})();
function thumbOf(srcCanvas,w=360){const s=w/srcCanvas.width,c=document.createElement('canvas');c.width=w;c.height=Math.round(srcCanvas.height*s);c.getContext('2d').drawImage(srcCanvas,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.72)}
function canvasBlob(c,q=.88){return new Promise(r=>c.toBlob(b=>r(b),'image/jpeg',q))}
