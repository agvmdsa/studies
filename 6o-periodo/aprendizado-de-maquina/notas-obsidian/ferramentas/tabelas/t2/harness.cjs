const path = '/Users/agvms/Developer/never-paying-excalidraw-again/node_modules/';
const React = require(path + 'react'); const RDS = require(path + 'react-dom/server');
const fs = require('fs'); const vm = require('vm');
let fail = 0;
for (const name of ['ler-tabela-arvore', 'ler-tabela-validacao']) {
  let code = fs.readFileSync(name + '.js', 'utf8') + '\nglobalThis.__T = { makeSteps, App, CONF, buildQuiz };';
  let captured = null;
  const ctx = { React, console, Math, JSON, Set, Array, Object, String, Number, isFinite,
    window: { __REVEAL_ALL__: true, addEventListener() {}, removeEventListener() {} },
    document: { getElementById: () => ({}) }, setInterval, clearInterval,
    ReactDOM: { createRoot: () => ({ render: (el) => { captured = el; } }) } };
  ctx.globalThis = ctx; vm.createContext(ctx); vm.runInContext(code, ctx);
  const T = ctx.__T;
  if (T.CONF.length) { console.log(name, 'CONF divergência:', T.CONF); fail++; }
  const app = RDS.renderToString(captured);
  console.log(name, 'App ok', app.length, 'chars');
  for (const ver of ['pdf', 'A', 'B']) {
    const steps = T.makeSteps(ver); let tot = 0;
    steps.forEach((s, i) => {
      const h = RDS.renderToString(React.createElement('div', null, s.body)); tot += h.length;
      const bad = ['NaN', 'undefined', '[object', '�', 'Infinity'].filter((b) => h.includes(b));
      if (bad.length) { console.log('  PROBLEMA', name, ver, 'passo', i + 1, bad, h.slice(Math.max(0, h.indexOf(bad[0]) - 120), h.indexOf(bad[0]) + 60)); fail++; }
      if (ver === 'pdf') fs.writeFileSync(`out-${name}-${i + 1}.txt`, h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
    });
    console.log(' ', ver, steps.length, 'passos,', tot, 'chars');
  }
  const qs = T.buildQuiz(); qs.forEach((q, i) => { if (!(q.correct >= 0 && q.correct < q.options.length)) { console.log('  quiz', i, 'resposta fora das opções', q); fail++; } });
  console.log('  quiz:', qs.map((q) => q.options[q.correct]).join(' | '));
}
console.log(fail ? 'FALHAS: ' + fail : 'tudo ok');
