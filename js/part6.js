/* ================= PARTE 6: fluidez e acabamento ================= */
// partida de fundo dos menus: desenha em 30 quadros por segundo (os menus ficam mais leves e a bateria dura mais)
{const _ds=drawScene;let n=0;drawScene=function(...a){if(M&&M.demo&&!RV&&(++n&1))return;return _ds(...a)}}
