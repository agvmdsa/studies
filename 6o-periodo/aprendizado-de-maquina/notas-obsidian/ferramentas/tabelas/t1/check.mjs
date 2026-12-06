import { createRequire } from "module"; import fs from "fs"; import { execFileSync } from "child_process";
const NM = "/Users/agvms/Developer/never-paying-excalidraw-again/node_modules/";
const require = createRequire(NM);
const React = require("react"); const RDS = require("react-dom/server");
for (const f of ["ler-tabela-matriz-confusao.html", "ler-tabela-real-previsto.html"]) {
  const html = fs.readFileSync("/tmp/tabelas-out/" + f, "utf8");
  const src = html.match(/<script type="text\/babel">([\s\S]*?)<\/script>/)[1];
  fs.writeFileSync("/tmp/tabelas-work/t1/" + f + ".jsx", src);
  const out = execFileSync(NM + ".bin/esbuild", ["/tmp/tabelas-work/t1/" + f + ".jsx", "--loader:.jsx=jsx", "--log-level=error"]).toString();
  for (const showAll of [false, true]) {
    let rendered = null;
    const win = { __SHOW_ALL__: showAll };
    const ReactDOM = { createRoot: () => ({ render: (el) => { rendered = RDS.renderToStaticMarkup(el); } }) };
    const document = { getElementById: () => ({}) };
    new Function("React", "ReactDOM", "window", "document", out)(React, ReactDOM, win, document);
    const txt = rendered.replace(/<[^>]+>/g, " ");
    const bad = ["NaN", "undefined", "[object", "�", "Infinity"].filter((b) => txt.includes(b));
    console.log(f, showAll ? "tudo aberto" : "inicial", "| bytes", rendered.length, "| seções", (rendered.match(/<section/g) || []).length, "| problemas", bad.length ? bad : "nenhum");
    if (showAll) fs.writeFileSync("/tmp/tabelas-work/t1/" + f + ".txt", txt.replace(/\s+/g, " "));
  }
}
