// SoccerGame — parte 41: correções da varredura de telas das carreiras
// calendário: abre sempre no mês de hoje (antes ficava preso no primeiro mês aberto, ex.: agosto em novembro)
{const _c=TABF.cal;TABF.cal=C=>{try{const L=C.L,td=hubToday(L);if(HB._cmT!==td||HB.cm==null){const ms=seasonMonths(L.season),d=pDate(td);let i=ms.findIndex(([y,m])=>y===d.getFullYear()&&m===d.getMonth());
 if(i<0)i=td<isoD(new Date(ms[0][0],ms[0][1],1,12))?0:ms.length-1;HB.cm=i;HB._cmT=td}}catch(e){}return _c(C)}}
{const _ht=ACT.htab;ACT.htab=v=>{if(v==='cal'&&HB.tab!=='cal')HB._cmT=null;return _ht(v)}}
// competições: ao abrir a seção sempre começa na próxima competição (não na última vista)
{const _hg=ACT.hgrp;ACT.hgrp=v=>{if(v==='comp'){HB.cmpV='main'}return _hg(v)}}
// pausa (aba Partida): as 8 câmeras em duas linhas, com o nome inteiro (antes ficavam espremidas numa linha só)
{const _pm=pauseMenu;pauseMenu=function(...a){const r=_pm(...a);try{for(const b of document.querySelectorAll('#ui .seg > [data-act=pcam]')){const s=b.parentElement;if(!s.closest('.cm4l'))s.classList.add('cam8')}}catch(e){}return r}}
