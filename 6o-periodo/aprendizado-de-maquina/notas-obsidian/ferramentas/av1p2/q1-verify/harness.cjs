const NM='/Users/agvms/Developer/never-paying-excalidraw-again/node_modules/';
const esbuild=require(NM+'esbuild');
const React=require(NM+'react');
const {renderToStaticMarkup}=require(NM+'react-dom/server');
const fs=require('fs');
const src=fs.readFileSync('page.jsx','utf8');
const code=esbuild.transformSync(src,{loader:'jsx'}).code+`
return { Gabarito, WhatIf, MX, MY, TRUTH, LETRA, STAGES, SHARE, SAVE, SAVE3, E_RMSE, E_MAPE, WRONG_X, WRONG_Y, whatIf, fStr, fmt };`;
const stubDoc={getElementById:()=>({})};
const stubReactDOM={createRoot:()=>({render:()=>{}})};
const win={__REVEAL_ALL__:true, addEventListener(){}, removeEventListener(){}};
global.window=win;
const api=new Function('React','ReactDOM','document','window',code)(React,stubReactDOM,stubDoc,win);
const shell=api.Gabarito();
const steps=shell.props.steps;
let bad=0, total=0; const dump=[];
steps.forEach((s,i)=>{
  const html=renderToStaticMarkup(React.createElement('div',null,s.body));
  total+=html.length; dump.push('=== PASSO '+(i+1)+': '+s.title+'\n'+html.replace(/<\/(p|li|tr|div|h2|ul|ol)>/g,'\n').replace(/<[^>]+>/g,' ').replace(/[ \t]+/g,' ').replace(/\n\s+/g,'\n'));
  const flags=['NaN','undefined','[object','Infinity','null','�'].filter(f=>html.includes(f));
  const q=[...html.matchAll(/.{18}\?.{10}/g)].map(m=>m[0].replace(/<[^>]+>/g,'')).filter(t=>!/= \?/.test(t));
  console.log('passo',i+1,'|',s.title.slice(0,60),'| bytes',html.length,'| flags',flags.join(',')||'-','| "?" suspeitos:',q.length?JSON.stringify(q):'-');
  if(flags.length) bad++;
});
// WhatIf com varios valores (renderiza sem erro e mostra a divergencia certa)
for (const p of [175,160,150,190,100]) {
  const M=api.whatIf(p); 
  console.log('whatIf p=',p,'MAE',M.mae,'RMSE',M.rmse.toFixed(3),'MAPE',M.mape.toFixed(3));
}
console.log('WhatIf renderiza:',renderToStaticMarkup(React.createElement(api.WhatIf)).includes('Há divergência'));
console.log(JSON.stringify({
  maeX:api.fStr(api.MX.maeFr), maeY:api.fStr(api.MY.maeFr), mseX:api.fStr(api.MX.mseFr), mseY:api.fStr(api.MY.mseFr),
  rmseX:api.MX.rmse, rmseY:api.MY.rmse, mapeX:api.fStr(api.MX.mapeFr), mapeY:api.fStr(api.MY.mapeFr),
  truth:api.TRUTH, letra:api.LETRA, stages:api.STAGES, shareSq:api.SHARE.sqFr, shareAbs:api.SHARE.absFr, shareAbsF:api.SHARE.abs, shareSqF:api.SHARE.sq, sharePct:api.SHARE.pct,
  save:api.SAVE, save3:api.SAVE3, eRmse:api.E_RMSE, eMape:api.E_MAPE, wrongX:api.WRONG_X, wrongY:api.WRONG_Y, passos:steps.length
}));
fs.writeFileSync('steps.txt',dump.join('\n'));
console.log('passos com flag:',bad,'| total html:',total);
