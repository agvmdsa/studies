// DOM falso mínimo para rodar o script completo da página
const els={}; function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',disabled:false,onclick:null,classList:{_s:new Set(['hid']),add(c){this._s.add(c)},remove(c){this._s.delete(c)},toggle(c){this._s.has(c)?this._s.delete(c):this._s.add(c);return this._s.has(c)},contains(c){return this._s.has(c)}}});}
const listeners={}; global.window=global; global.document={getElementById:el,querySelectorAll:()=>[],addEventListener:(t,f)=>{listeners[t]=f}};
require('vm').runInThisContext(require('fs').readFileSync('full.js','utf8'));
const S=els.steps.innerHTML; console.log('render inicial ok:', S.length>1000, '| passos:', window.__N, '| pos:', els.pos.textContent, '| anterior desabilitado:', els.bprev.disabled);
els.bnext.onclick(); els.bnext.onclick(); console.log('após 2x próximo:', els.pos.textContent);
els.ball.onclick(); console.log('mostrar todos:', els.pos.textContent, '| seções visíveis:', (els.steps.innerHTML.match(/class="card"/g)||[]).length);
listeners.click({target:{dataset:{preset:'q12'},tagName:'BUTTON',closest:()=>null}}); console.log('preset q12 aplicado:', els.steps.innerHTML.includes('Questão 12 (Lista 2)'), '| q11 aviso no passo 9:', els.steps.innerHTML.includes('Estas respostas são da'));
console.log('NaN/undefined no HTML final:', /NaN|undefined/.test(els.steps.innerHTML.replace(/<script[\s\S]*?<\/script>/g,'')));
