import { createRequire } from "module";
import fs from "fs";
const NM="/Users/agvms/Developer/never-paying-excalidraw-again/";
const require=createRequire(NM+"package.json");
const esbuild=require("esbuild"); const React=require("react"); const {renderToStaticMarkup}=require("react-dom/server");
globalThis.React=React;
const B="/tmp/arvore-build";
const lib=fs.readFileSync(B+"/lib.jsx","utf8");
const pages=process.argv.slice(2);
let bad=0;
for(const name of pages){
  const page=fs.readFileSync(`${B}/pages/${name}.jsx`,"utf8");
  const src=lib+"\n"+page+"\nreturn {buildSteps: typeof buildSteps!=='undefined'?buildSteps:null, STEPS: typeof STEPS!=='undefined'?STEPS:null, App, DS, buildTree, treeStats, giniFr, entropyOf, evalSplit, frStr, frNum};";
  let js; try{ js=esbuild.transformSync(src,{loader:"jsx",jsx:"transform"}).code; }catch(e){ console.log("PARSE ERRO",name,e.message.slice(0,600)); bad++; continue; }
  let M; try{ M=new Function("React","ReactDOM",js)(React,{}); }catch(e){ console.log("EXEC ERRO",name,e.stack.split("\n").slice(0,4).join(" | ")); bad++; continue; }
  const check=(html,where)=>{ for(const bad_ of ["NaN","undefined","[object","Infinity","�"]) if(html.includes(bad_)){ console.log("PROBLEMA",name,where,"contém",bad_, html.slice(Math.max(0,html.indexOf(bad_)-80),html.indexOf(bad_)+80)); bad++; } };
  try{ const app=renderToStaticMarkup(React.createElement(M.App)); check(app,"App"); console.log(name,"App ok",app.length,"bytes"); }catch(e){ console.log("RENDER App ERRO",name,e.stack.split("\n").slice(0,5).join(" | ")); bad++; }
  if(M.STEPS){ M.STEPS.forEach((s,i)=>{ try{ const h=renderToStaticMarkup(React.createElement("div",null,s.title,s.body)); check(h,"passo "+(i+1)); }catch(e){ console.log("RENDER passo ERRO",name,i+1,e.stack.split("\n").slice(0,5).join(" | ")); bad++; } }); console.log(name,M.STEPS.length,"passos renderizados"); }
  if(M.buildSteps){ for(const k of ["spam","esporte","enchente"]) for(const c of ["gini","entropy"]){ const ss=M.buildSteps(k,c); ss.forEach((s2,i)=>{ try{ check(renderToStaticMarkup(React.createElement("div",null,s2.title,s2.body)),k+"/"+c+" passo "+(i+1)); }catch(e){ console.log("RENDER ERRO",k,c,i+1,e.stack.split("\n").slice(0,5).join(" | ")); bad++; } }); console.log("  ",k,c,ss.length,"passos ok"); } }
  globalThis.__M=M;
}
// ---- conferência do motor contra o Python (expected.json) ----
const exp=JSON.parse(fs.readFileSync(B+"/expected.json","utf8"));
if(globalThis.__M){ const M=globalThis.__M; const map={spam:["Palavras-chave","Links Externos","Domínio"],esporte:["Tempo","Umidade","Vento"],enchente:["Nível","Chuva"]};
  for(const k of Object.keys(map)){ const ds=M.DS[k]; const t=M.buildTree(ds,"gini"); const t2=M.buildTree(ds,"entropy");
    map[k].forEach((a,i)=>{ const g=M.evalSplit(ds,ds.rows,i,"gini"); const e=M.evalSplit(ds,ds.rows,i,"entropy"); const x=exp[k][a];
      const okG=M.frStr(g.weightedFr)===x.wgini && M.frStr(g.gainFr)===x.dgini; const okE=Math.abs(e.gainNum-x.ganho)<1e-5;
      if(!okG||!okE){ console.log("DIVERGE",k,a,M.frStr(g.weightedFr),x.wgini,M.frStr(g.gainFr),x.dgini,e.gainNum,x.ganho); bad++; } });
    console.log("motor",k,"ok; Gini:",JSON.stringify(M.treeStats(t)),"Entropia:",JSON.stringify(M.treeStats(t2))); } }
console.log(bad?("FALHAS: "+bad):"TUDO OK"); process.exit(bad?1:0);
