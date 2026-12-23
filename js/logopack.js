// SoccerGame — logos embutidos: "logos/nome.png" que estiver em LOGO_PACK vira a imagem embutida (WebP),
// em qualquer <img> (HTML, src= ou setAttribute) e em <image href> de SVG. O nome original fica em data-lg.
const LOGO_PACK={};
(function(){const RX=/(^|\/)logos\/([a-z0-9\-]+)\.png(?:[?#].*)?$/i;
 const res=v=>{if(typeof v!=='string'||v.startsWith('data:'))return null;const m=v.match(RX);if(!m)return null;const d=LOGO_PACK[m[2]];return d?{d,n:m[2]}:null};
 const sa=Element.prototype.setAttribute;
 const D=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');
 Object.defineProperty(HTMLImageElement.prototype,'src',{configurable:true,enumerable:true,get(){return D.get.call(this)},
  set(v){const r=res(v);if(r){sa.call(this,'data-lg',r.n);D.set.call(this,r.d)}else D.set.call(this,v)}});
 Element.prototype.setAttribute=function(k,v){if((k==='src'&&this.tagName==='IMG')||((k==='href'||k==='xlink:href')&&this.tagName==='image')){const r=res(v);if(r){sa.call(this,'data-lg',r.n);return sa.call(this,k,r.d)}}return sa.call(this,k,v)};
 const fix=el=>{const k=el.tagName==='IMG'?'src':'href',s=el.getAttribute(k)||el.getAttribute('xlink:href');const r=res(s);if(r){sa.call(el,'data-lg',r.n);sa.call(el,k,r.d)}};
 const scan=n=>{if(n.nodeType!==1)return;if(n.tagName==='IMG'||n.tagName==='image')fix(n);else if(n.querySelectorAll)for(const e of n.querySelectorAll('img[src*="logos/"],image[href*="logos/"]'))fix(e)};
 new MutationObserver(ms=>{for(const m of ms){if(m.type==='attributes')fix(m.target);else for(const n of m.addedNodes)scan(n)}})
  .observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src','href']});
 // HTML montado em texto (innerHTML, insertAdjacentHTML, outerHTML): troca antes de o navegador ler, assim nem tenta buscar o arquivo
 const RXH=/\b(src|href)=(["'])((?:\.\/)?logos\/([a-z0-9\-]+)\.png)\2/gi;
 const html=v=>typeof v==='string'&&v.indexOf('logos/')>=0?v.replace(RXH,(m,a,q,u,n)=>{const d=LOGO_PACK[n];return d?`data-lg=${q}${n}${q} ${a}=${q}${d}${q}`:m}):v;
 for(const k of['innerHTML','outerHTML']){const P=Object.getOwnPropertyDescriptor(Element.prototype,k);if(P&&P.set)Object.defineProperty(Element.prototype,k,{configurable:true,enumerable:P.enumerable,get:P.get,set(v){P.set.call(this,html(v))}})}
 const ia=Element.prototype.insertAdjacentHTML;Element.prototype.insertAdjacentHTML=function(w,v){return ia.call(this,w,html(v))};
 // canvas e telas que montam imagens soltas também passam por aqui
 window.logoSrc=n=>LOGO_PACK[n]||`logos/${n}.png`;
 // pacote carregado depois (assíncrono): troca o que já estava na tela
 window.logoRescan=()=>{try{scan(document.documentElement)}catch(e){}};})();
