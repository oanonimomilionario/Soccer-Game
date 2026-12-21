// SoccerGame — integração com o app Android: salva o progresso também em arquivos na memória do celular
// e faz o botão voltar do Android funcionar dentro do jogo. No navegador este arquivo não faz nada.
(function(){const N=window.SGNative;if(!N)return;
 try{// restaura o que estiver salvo no aparelho e ainda não estiver no armazenamento do WebView
  const keys=JSON.parse(N.keys()||'[]');for(const k of keys){if(localStorage.getItem(k)==null){const v=N.load(k);if(v!=null)Storage.prototype.setItem.call(localStorage,k,v)}}}catch(e){}
 const set=Storage.prototype.setItem,rem=Storage.prototype.removeItem,clr=Storage.prototype.clear;
 Storage.prototype.setItem=function(k,v){set.call(this,k,v);if(this===localStorage)try{N.save(String(k),String(v))}catch(e){}};
 Storage.prototype.removeItem=function(k){rem.call(this,k);if(this===localStorage)try{N.remove(String(k))}catch(e){}};
 Storage.prototype.clear=function(){clr.call(this);if(this===localStorage)try{N.clear()}catch(e){}};
 // voltar: pausa a partida ou volta uma tela; no menu principal, o app vai para segundo plano
 window.sgBack=function(){try{if(typeof M!=='undefined'&&M&&!M.demo&&!M.ended&&document.getElementById('hud').style.display!=='none'){const pz=document.getElementById('pz');if(pz&&!M.paused){pz.click();return true}}
  const b=[...document.querySelectorAll('#ui .bar .back')].reverse().find(x=>x.offsetParent);if(b){b.click();return true}}catch(e){}return false};
})();
