
(function(){
  function render(g,n){
    var steps=g.querySelectorAll('.step'),tot=steps.length;
    n=Math.max(1,Math.min(tot,n));g.dataset.n=n;
    steps.forEach(function(s,i){s.classList.toggle('hidden',i>=n);});
    g.querySelector('.gab-count').textContent='Passo '+n+' de '+tot;
    g.querySelector('[data-act=prev]').disabled=(n<=1);
    g.querySelector('[data-act=next]').disabled=(n>=tot);
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest('[data-act]');if(!b)return;
    var act=b.dataset.act;
    if(act==='check'){
      var box=b.closest('.alts'),p=box.querySelector('input:checked'),out=box.querySelector('.check-out');
      if(!p){out.textContent='Marque uma alternativa antes de conferir.';out.style.color='#525252';return;}
      var ok=p.value===box.dataset.correct;
      out.textContent=ok?'Correta! Agora confira o cálculo de cada afirmativa — sem demonstração a prova não vale.':'Incorreta (você marcou '+p.value+'). Refaça o cálculo de cada afirmativa antes de ver a resposta.';
      out.style.color=ok?'#15803d':'#b91c1c';
      box.querySelector('.check-ans').classList.remove('hidden');
      return;
    }
    var g=b.closest('.gab');if(!g)return;
    var n=parseInt(g.dataset.n||'0',10),tot=parseInt(g.dataset.total,10);
    if(act==='start'){b.classList.add('hidden');g.querySelector('.gab-body').classList.remove('hidden');render(g,1);}
    else if(act==='next'){render(g,n+1);}
    else if(act==='prev'){render(g,n-1);}
    else if(act==='all'){render(g,tot);}
    else if(act==='hide'){g.querySelector('.gab-body').classList.add('hidden');g.querySelector('[data-act=start]').classList.remove('hidden');}
  });
  var tb=document.getElementById('timer-start');
  if(tb){var t=null,left=90*60,el=document.getElementById('timer');
    function tick(){left--;var m=Math.floor(left/60),s=left%60;el.textContent=(m<10?'0':'')+m+':'+(s<10?'0':'')+s;if(left<=0){clearInterval(t);el.textContent='Tempo esgotado';}}
    tb.addEventListener('click',function(){if(t){clearInterval(t);t=null;tb.textContent='Retomar cronômetro';}else{t=setInterval(tick,1000);tb.textContent='Pausar cronômetro';}});}
})();
