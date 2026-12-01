import fs from 'fs'; import { createRequire } from 'module';
const NM='/Users/agvms/Developer/never-paying-excalidraw-again/node_modules/'; const require=createRequire(NM+'x.js');
const esbuild=require('esbuild'); const React=require('react'); const RDS=require('react-dom/server');
const OUT="/Users/agvms/Library/Mobile Documents/com~apple~CloudDocs/ObsidianVault/Machine Learning/aulas-html/";
const f=process.argv[2], pick=process.argv[3];
const html=fs.readFileSync(OUT+f+".html","utf8"); const src=html.match(/<script type="text\/babel">([\s\S]*)<\/script>/)[1].replace(/ReactDOM\.createRoot[\s\S]*$/,"");
const js=esbuild.transformSync(`(function(React,ReactDOM){ ${src.replace('const { useState } = React;','const {useState}=React;')} return {DATA,Blocks}; })`,{loader:'jsx',jsxFactory:'React.createElement',jsxFragment:'React.Fragment'}).code;
const {DATA,Blocks}=eval(js)(React,{});
const steps = DATA.versoes ? DATA.versoes.find(v=>v.id===pick).steps : DATA.exs ? DATA.exs[Number(pick)].steps : DATA.steps;
for(const s of steps){ const h=RDS.renderToStaticMarkup(React.createElement(Blocks,{blocks:s.blocks,widgets:{}})); console.log("\n## "+s.title+"\n"+h.replace(/<\/(tr|p|div|pre|li|h3)>/g,"\n").replace(/<\/t[dh]>/g," | ").replace(/<[^>]+>/g,"").replace(/&gt;/g,">").replace(/&lt;/g,"<").replace(/\n\s*\n+/g,"\n")); }
