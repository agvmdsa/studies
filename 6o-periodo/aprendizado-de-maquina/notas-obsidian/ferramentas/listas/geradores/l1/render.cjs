// Renderiza no servidor (React real) a pagina inteira com todos os passos abertos.
const NM = '/Users/agvms/Developer/never-paying-excalidraw-again/node_modules/';
const React = require(NM + 'react');
const { renderToStaticMarkup } = require(NM + 'react-dom/server');
const fs = require('fs');
globalThis.__REVEAL_ALL__ = process.argv[2] !== 'closed';
let rootEl = null;
globalThis.React = React;
globalThis.ReactDOM = { createRoot: () => ({ render: (el) => { rootEl = el; } }) };
globalThis.document = { getElementById: () => ({}) };
const code = fs.readFileSync(__dirname + '/page.compiled.js', 'utf8');
new Function(code)();
const html = renderToStaticMarkup(rootEl);
fs.writeFileSync(__dirname + '/render-' + (globalThis.__REVEAL_ALL__ ? 'open' : 'closed') + '.html', html);
const bad = ['NaN', 'undefined', '[object', '�', 'Infinity'].filter((b) => html.includes(b));
const passos = (html.match(/Passo \d+ —/g) || []).length;
const respostas = (html.match(/<b>Resposta:<\/b>/g) || []).length;
const como = (html.match(/Como ler/g) || []).length;
console.log('bytes', html.length, '| passos', passos, '| respostas', respostas, '| "Como ler"', como, '| problemas', bad);
