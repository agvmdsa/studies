import fs from 'fs'; import { createRequire } from 'module';
const NM = '/Users/agvms/Developer/never-paying-excalidraw-again/node_modules'; const require = createRequire(NM + '/x.js');
const esbuild = require('esbuild'); const React = require('react'); const { renderToString } = require('react-dom/server');
const html = fs.readFileSync('/tmp/parte2-out/gabarito-av1p2-q3.html', 'utf8');
let src = html.match(/<script type="text\/babel">([\s\S]*?)<\/script>/)[1].replace(/ReactDOM\.createRoot[\s\S]*$/, '') + '\nexport { ForestCalc };';
const out = esbuild.transformSync(src, { loader: 'jsx', format: 'cjs' }); globalThis.React = React;
const mod = { exports: {} }; new Function('module', 'exports', 'require', 'React', out.code)(mod, mod.exports, require, React);
for (const y0 of [105, 100, 130]) { const h = renderToString(React.createElement(mod.exports.ForestCalc, { initial: [80,100,90,120,110], y0 })); console.log('y0 =', y0, '|', h.includes('MENOR') ? 'MENOR' : h.includes('IGUAL') ? 'IGUAL' : '??', '|', (h.match(/erro médio das árvores: <b[^>]*>([^<]*)</) || [])[1], '| floresta', (h.match(/erro da floresta: <b[^>]*>([^<]*)</) || [])[1]); }
