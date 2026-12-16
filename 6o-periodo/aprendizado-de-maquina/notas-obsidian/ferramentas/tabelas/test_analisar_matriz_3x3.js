const N = require('./nucleo.js');
const exp = {
 q11:{n:110,R:[50,30,30],C:[90,10,10],ac:60,err:50,dom:0,neg:[1,2],cl:[[50,0,40,20],[5,25,5,75],[5,25,5,75]],max:[20,[[1,0],[2,0]]],macro:4/9},
 q12:{n:150,R:[50,50,50],C:[100,20,30],ac:75,err:75,dom:0,neg:[1],cl:[[45,5,55,45],[10,40,10,90],[20,30,10,90]],max:[30,[[1,0]]],macro:1/2},
 prova:{n:51,R:[16,19,16],C:[13,19,19],ac:31,err:20,dom:2,neg:[1],cl:[[11,5,2,33],[9,10,10,22],[11,5,8,27]],max:[8,[[1,2]]],macro:281/456}};
let bad=0;
for (const k of Object.keys(exp)) {
  const A=N.analisar(N.PRESETS[k].M), e=exp[k];
  const chk=(nome,a,b)=>{ if(JSON.stringify(a)!==JSON.stringify(b)){bad++;console.log('DIVERGE',k,nome,JSON.stringify(a),JSON.stringify(b));} };
  chk('n',A.n,e.n); chk('R',A.R,e.R); chk('C',A.C,e.C); chk('acertos',A.acertos,e.ac); chk('erros',A.erros,e.err); chk('dom',A.dom,e.dom); chk('neg',A.neg,e.neg);
  chk('cl',A.cl.map(c=>[c.vp,c.fn,c.fp,c.vn]),e.cl); chk('max',[A.maxConf,A.maxCells],e.max);
  if (Math.abs(A.macro-e.macro)>1e-12){bad++;console.log('DIVERGE macro',k,A.macro,e.macro);}
  for (const sel of [0,1,2]) for (const cell of [[0,0],[1,0],[2,1]]) {
    const S=N.passos(N.PRESETS[k],A,{cls:sel,cell});
    const txt=S.map(s=>s.t+' '+s.b).join(' ').replace(/<[^>]+>/g,' ');
    for (const w of ['NaN','undefined','null','[object','Infinity']) if (txt.includes(w)) {bad++;console.log('TEXTO RUIM',k,sel,w);}
    if (S.length!==9){bad++;console.log('passos',S.length);}
  }
}
// textos-chave da Q11 (passo 7 e diagnóstico)
const A=N.analisar(N.PRESETS.q11.M), S=N.passos(N.PRESETS.q11,A,{cls:0}), t=S.map(s=>s.b).join(' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
for (const w of ['previu A 90 vezes','recall 1)','40 caem na coluna A','5 acertos em 30','recall 1/6 ≈ 0,167','60 ÷ 110','6/11 ≈ 0,545','5/11 ≈ 0,455','= 0,444','Há empate','B (1/6 ≈ 0,167) e C (1/6 ≈ 0,167), empatadas']) if(!t.includes(w)){bad++;console.log('FALTA TEXTO',w);}
// matriz com linha zerada (classe ausente): não pode quebrar
const P0={rot:'t',cls:['X','Y','Z'],M:[[20,3,2],[0,0,0],[4,1,25]]}, A0=N.analisar(P0.M); const t0=N.passos(P0,A0,{cls:1}).map(s=>s.b).join(' ').replace(/<[^>]+>/g,' ');
for (const w of ['NaN','undefined','Infinity']) if (t0.includes(w)) {bad++;console.log('linha zero quebra',w);}
console.log(bad?('FALHAS: '+bad):'todos os testes passaram');
