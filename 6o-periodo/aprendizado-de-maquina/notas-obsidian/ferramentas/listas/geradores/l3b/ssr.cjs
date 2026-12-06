// Renderiza a página no servidor com React real, com todos os passos abertos, e exporta os números calculados.
const NM = "/Users/agvms/Developer/never-paying-excalidraw-again/node_modules/";
const React = require(NM + "react"); const RDS = require(NM + "react-dom/server");
const fs = require("fs");
globalThis.React = React; globalThis.__REVEAL_ALL__ = true;
let rootEl = null;
globalThis.ReactDOM = { createRoot: () => ({ render: (el) => { rootEl = el; } }) };
globalThis.document = { getElementById: () => ({}) };
const code = fs.readFileSync("all.js", "utf8");
new Function(code)();
const out = RDS.renderToStaticMarkup(rootEl);
fs.writeFileSync("render.html", out);
const text = out.replace(/<[^>]+>/g, " ");
const bad = ["NaN", "undefined", "[object", "�", "Infinity"].filter((b) => text.includes(b));
console.log("render bytes:", out.length, "| problemas:", bad.length ? bad : "nenhum");
console.log("passos renderizados:", (out.match(/Passo \d+ —/g) || []).length, "| respostas:", (out.match(/Resposta-modelo/g) || []).length, "| questões:", (out.match(/id="q\d+"/g) || []).length);
fs.writeFileSync("js.json", JSON.stringify(globalThis.__L3B__, null, 1));
