import { createRequire } from "module"; import fs from "fs";
const require=createRequire("/Users/agvms/Developer/never-paying-excalidraw-again/package.json");
const esbuild=require("esbuild"); const React=require("react"); globalThis.React=React;
const lib=fs.readFileSync("/tmp/arvore-build/lib.jsx","utf8");
const js=esbuild.transformSync(lib+"\nreturn {DS,buildTree,walk,trainHits};",{loader:"jsx"}).code;
const M=new Function("React",js)(React);
const sig=(n,ds)=> n.leaf? "L:"+n.label : ds.attrs[n.attr].label+"("+n.children.map(c=>c.value+"→"+sig(c.node,ds)).join(",")+")";
for(const k of Object.keys(M.DS)){ const ds=M.DS[k]; const a=sig(M.buildTree(ds,"gini"),ds), b=sig(M.buildTree(ds,"entropy"),ds);
  console.log(k, a===b?"MESMA árvore":"DIFERENTE", "\n  ",a);
  for(const d of [0,1,2,3]){ const t=M.buildTree(ds,"gini",{maxDepth:d}); console.log("  profundidade",d,"acertos",M.trainHits(ds,t)+"/"+ds.rows.length); } }
