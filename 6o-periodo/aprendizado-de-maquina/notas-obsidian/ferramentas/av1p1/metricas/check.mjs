import fs from 'fs'; import { createRequire } from 'module';
const NM = '/Users/agvms/Developer/never-paying-excalidraw-again/node_modules/';
const require = createRequire(NM + 'x.js');
const esbuild = require('esbuild'); const React = require('react'); const RDS = require('react-dom/server');
const OUT = "/Users/agvms/Library/Mobile Documents/com~apple~CloudDocs/ObsidianVault/Machine Learning/aulas-html/";
const files = ["conceito-metricas-matriz-confusao","conceito-metricas-acuracia-precisao-recall-f1","conceito-metricas-multiclasse-averaging","calculo-metricas-completo","gabarito-av1-q3"];
let bad = 0;
for (const f of files) {
  const html = fs.readFileSync(OUT + f + ".html", "utf8");
  const m = html.match(/<script type="text\/babel">([\s\S]*)<\/script>/);
  const src = m[1].replace(/ReactDOM\.createRoot[\s\S]*$/, "");
  const wrapped = `(function(React, ReactDOM){ const {useState}=React; ${src.replace('const { useState } = React;','')}
    return { DATA, Blocks, App, WIDGETS: (typeof WIDGETS!=='undefined'?WIDGETS:{}), computeMetrics, Calculator: (typeof Calculator!=='undefined'?Calculator:null) }; })`;
  let js;
  try { js = esbuild.transformSync(wrapped, { loader: 'jsx', jsxFactory: 'React.createElement', jsxFragment: 'React.Fragment' }).code; }
  catch (e) { console.log("PARSE FAIL", f, e.message.slice(0, 400)); bad++; continue; }
  console.log("eval", f); const mod = eval(js)(React, {});
  const { DATA, Blocks, App, WIDGETS: WG } = mod;
  const stepLists = DATA.steps ? [DATA.steps] : DATA.exs ? DATA.exs.map(e => e.steps) : DATA.versoes.map(v => v.steps);
  let n = 0, chars = 0;
  for (const steps of stepLists) for (const s of steps) {
    const h = RDS.renderToStaticMarkup(React.createElement(Blocks, { blocks: s.blocks, widgets: WG })); n++; chars += h.length;
    for (const w of ["undefined", "NaN", "[object", "null"]) if (h.includes(w)) { console.log("  SUSPEITO", f, JSON.stringify(s.title), w); bad++; }
  }
  const full = RDS.renderToStaticMarkup(React.createElement(App)); 
  for (const w of ["undefined", "NaN", "[object"]) if (full.includes(w)) { console.log("  SUSPEITO App", f, w); bad++; }
  console.log("OK", f, "passos:", n, "chars:", chars, "app:", full.length, "fffd:", html.includes("�"));
  if (mod.computeMetrics) {
    const mats = { s23: [[8,2,0],[2,9,1],[0,1,7]], pdf: [[11,5,0],[2,9,8],[0,5,11]], A: [[16,2,0],[4,8,2],[0,4,9]], B: [[13,3,0],[2,10,4],[0,3,13]], bin: [[40,10],[20,30]], rain: [[40,15],[10,35]], imb: [[679,0],[21,0]] };
    if (f === "calculo-metricas-completo") { const out = {}; for (const [k, M] of Object.entries(mats)) { const r = mod.computeMetrics(M); out[k] = { acc: r.acc, macroP: r.macro.P, macroR: r.macro.R, macroF1: r.macro.F1, wP: r.weighted.P, wR: r.weighted.R, wF1: r.weighted.F1, cls: r.classes.map(c => [c.P, c.R, c.S, c.F1]) }; } fs.writeFileSync("/tmp/build-metricas/js_out.json", JSON.stringify(out)); }
  }
}
console.log(bad ? "PROBLEMAS: " + bad : "SEM PROBLEMAS");
