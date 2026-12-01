import { createRequire } from 'module';
import fs from 'fs';
const req = createRequire('/Users/agvms/Developer/never-paying-excalidraw-again/package.json');
const React = req('react'); const { renderToStaticMarkup } = req('react-dom/server');
const jsx = fs.readFileSync('/tmp/parte2-build/page.jsx', 'utf8');
// 1) bloco de cálculo puro -> JSON normalizado
const calcSrc = jsx.split('// ==CALC-START==')[1].split('// ==CALC-END==')[0].split('\n').slice(1).join('\n');
const calc = new Function(calcSrc + '\nreturn { calcAll, Fr, frStr };')();
const S = (f) => (f ? calc.frStr(f) : null);
const norm = (K) => ({
  models: K.models.map((m) => ({ id: m.id, gap: m.gap, ratio: S(m.ratio) })),
  bestTrain: K.bestTrain, bestTest: K.bestTest, worstTest: K.worstTest, AF: [K.AF1, K.AF2, K.AF3, K.AF4], SEQ: K.SEQ, LETRA: K.LETRA,
  drop: S(K.drop), R: { adj: K.R.adj, fut: K.R.fut, adjTotal: K.R.adjTotal, futTotal: K.R.futTotal, train: K.R.train },
  T: { adj: K.T.adj, fut: K.T.fut, adjTotal: K.T.adjTotal, futTotal: K.T.futTotal, train: K.T.train },
  folds: K.folds, tsTest: K.tsTest, smallApe: S(K.small.ape), bigApe: S(K.big.ape), apes: K.set4.map((r) => S(r.ape)),
  mae4: S(K.mae4), mse4: S(K.mse4), rmse4: K.rmse4, mapeAll: S(K.mapeAll), mapeBig: S(K.mapeBig),
});
fs.writeFileSync('/tmp/parte2-build/js.json', JSON.stringify({ base: norm(calc.calcAll()), hip: { bestTest: calc.calcAll(500).bestTest, AF1: calc.calcAll(500).AF1 } }, null, 1));
// 2) renderização no servidor dos passos (veredito fechado e aberto)
const comp = fs.readFileSync('/tmp/parte2-build/page.compiled.js', 'utf8').replace(/ReactDOM\.createRoot[\s\S]*$/, '');
for (const open of [false, true]) {
  const code = open ? comp.replace('const [open, setOpen] = useState(false);', 'const [open, setOpen] = useState(true);') : comp;
  if (open && code === comp) throw new Error('patch do Reveal não aplicou');
  const { makeSteps } = new Function('React', code + '\nreturn { makeSteps };')(React);
  const { steps } = makeSteps();
  let bad = [];
  steps.forEach((st, i) => {
    const html = renderToStaticMarkup(React.createElement(React.Fragment, null, st.body)) + renderToStaticMarkup(React.createElement('span', null, st.title));
    const text = html.replace(/<[^>]+>/g, ' ');
    for (const w of ['NaN', 'undefined', '[object', '�', 'Infinity', '>null<']) if (html.includes(w)) bad.push([i + 1, w]);
    if (open) fs.writeFileSync(`/tmp/parte2-build/step${String(i + 1).padStart(2, '0')}.txt`, text.replace(/\s+/g, ' '));
  });
  console.log(`SSR (veredito ${open ? 'aberto' : 'fechado'}): ${steps.length} passos, problemas:`, JSON.stringify(bad));
}
