import { createRequire } from "module"; import fs from "fs";
const require=createRequire("/Users/agvms/Developer/never-paying-excalidraw-again/package.json");
const esbuild=require("esbuild"); const React=require("react"); const {renderToStaticMarkup}=require("react-dom/server"); globalThis.React=React;
const [page,ds,crit,...idx]=process.argv.slice(2);
const src=fs.readFileSync("lib.jsx","utf8")+"\n"+fs.readFileSync(`pages/${page}.jsx`,"utf8")+"\nreturn {buildSteps: typeof buildSteps!=='undefined'?buildSteps:null, STEPS: typeof STEPS!=='undefined'?STEPS:null};";
const M=new Function("React",esbuild.transformSync(src,{loader:"jsx"}).code)(React);
const steps=M.buildSteps?M.buildSteps(ds,crit):M.STEPS;
for(const i of idx){ const s=steps[+i]; const h=renderToStaticMarkup(React.createElement("div",null,s.body)).replace(/<svg.*?<\/svg>/gs,"[SVG]").replace(/<\/(tr|p|div|li)>/g,"\n").replace(/<\/t[dh]>/g," | ").replace(/<[^>]+>/g,"").replace(/&gt;/g,">").replace(/&lt;/g,"<").replace(/&amp;/g,"&").replace(/\n\s*\n/g,"\n"); console.log("### passo",+i+1,s.title,"\n"+h+"\n"); }
