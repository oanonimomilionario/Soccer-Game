// SoccerGame — inicialização
function boot(data){
 loadSave(data&&data.sv);document.documentElement.lang=S.lang||'pt';
 resize();rotTexts();orientCheck();newDemo();requestAnimationFrame(tm=>{last=tm;frame(tm)});
 loading(()=>langScreen('menu'));
 window.claude?.hot?.snapshot?.(()=>({sv:{S,camp,pc,mc}}));
}
window.__F={get M(){return M},step,newMatch,ACT,I,get pc(){return pc},get mc(){return mc},GAL};
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{});
