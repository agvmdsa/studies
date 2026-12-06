const path = "/Users/agvms/Developer/never-paying-excalidraw-again/node_modules/";
const React = require(path + "react");
const Server = require(path + "react-dom/server");
const fs = require("fs");
global.React = React;
global.window = { __REVEAL_ALL__: true, addEventListener() {}, removeEventListener() {} };
let captured = null;
global.document = { getElementById: () => ({}) };
global.ReactDOM = { createRoot: () => ({ render: (el) => { captured = el; } }) };
const code = fs.readFileSync("page.compiled.js", "utf8");
new Function(code)();
const html = Server.renderToStaticMarkup(captured);
fs.writeFileSync("rendered.html", html);
const text = html.replace(/<[^>]+>/g, " ");
const bad = ["NaN", "undefined", "[object", "�", "Infinity", "null"].filter((b) => text.includes(b));
console.log("render ok, chars:", html.length, "| problemas:", bad.length ? bad : "nenhum");
for (const b of bad) { const i = text.indexOf(b); console.log(b, "→", text.slice(Math.max(0, i - 120), i + 60)); }
console.log("passos:", (html.match(/Passo \d+ —/g) || []).length, "| reveals abertos:", (html.match(/border-emerald-300 bg-emerald-50/g) || []).length, "| questões:", (html.match(/id="q\d+"/g) || []).length);
