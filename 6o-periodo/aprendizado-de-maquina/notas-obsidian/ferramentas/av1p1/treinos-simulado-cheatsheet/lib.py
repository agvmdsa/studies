# Biblioteca do gerador (agente 5). Gera HTML autocontido (Tailwind CDN + JS puro, sem React/Babel).
import re, html as _h
from fractions import Fraction as F

AULAS = "/Users/agvms/Library/Mobile Documents/com~apple~CloudDocs/ObsidianVault/Machine Learning/aulas-html"

def _nav():
    src = open(AULAS + "/simulado-av1-parte2-completo.html", encoding="utf-8").read()
    m = re.search(r"<nav .*?</nav>", src, flags=re.S)
    return m.group(0)
NAV = _nav()

# ---------- formatação pt-BR ----------
def dec(x, d=3):
    """Número em pt-BR (vírgula decimal). Aceita Fraction/float/int."""
    v = float(x)
    s = f"{v:.{d}f}".replace(".", ",")
    return s.replace("-", "−")

def fr(x):
    """Fração exata como texto n/d (ou inteiro)."""
    x = F(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"

def both(x, d=3):
    """'4/9 ≈ 0,444'"""
    x = F(x)
    if x.denominator == 1:
        return str(x.numerator)
    return f"{fr(x)} ≈ {dec(x, d)}"

def pct(x, d=1):
    return dec(F(x) * 100, d) + "%"

# ---------- tags de origem ----------
def src(kind, text=None):
    labels = {"enun": "do enunciado", "form": "fórmula", "prev": "do passo anterior",
              "tab": "da tabela", "slide": "do slide", "comp": "complemento"}
    cls = {"enun": "t-enun", "form": "t-form", "prev": "t-prev", "tab": "t-enun", "slide": "t-slide", "comp": "t-comp"}[kind]
    return f'<span class="tag {cls}">{text or labels[kind]}</span>'

def sub(base, s):
    return f"{base}<sub>{s}</sub>"

def table(header, rows, cls="data", hl=None):
    out = [f'<table class="{cls}"><thead><tr>' + "".join(f"<th>{c}</th>" for c in header) + "</tr></thead><tbody>"]
    for i, r in enumerate(rows):
        c = ' class="hl"' if hl is not None and i in hl else ""
        out.append(f"<tr{c}>" + "".join(f"<td>{x}</td>" for x in r) + "</tr>")
    out.append("</tbody></table>")
    return "".join(out)

# ---------- componentes ----------
def gab(steps, label="Mostrar gabarito passo a passo"):
    """steps = [(titulo, html), ...] -> gabarito animado."""
    body = "".join(
        f'<div class="step hidden"><div class="step-title"><span class="step-n">{i+1}</span>{t}</div><div class="step-body">{b}</div></div>'
        for i, (t, b) in enumerate(steps))
    return (f'<div class="gab" data-total="{len(steps)}">'
            f'<button type="button" class="btn btn-dark" data-act="start">{label}</button>'
            f'<div class="gab-body hidden">{body}'
            f'<div class="gab-ctl"><button type="button" class="btn" data-act="prev">← Anterior</button>'
            f'<span class="gab-count"></span>'
            f'<button type="button" class="btn btn-blue" data-act="next">Próximo passo →</button>'
            f'<button type="button" class="btn" data-act="all">Mostrar tudo</button>'
            f'<button type="button" class="btn" data-act="hide">Esconder</button></div></div></div>')

def item(label, pts, prompt, steps):
    p = f' <span class="pts">({dec(pts, 2)})</span>' if pts is not None else ""
    return f'<div class="item"><p class="prompt"><b>{label}</b>{p} {prompt}</p>{gab(steps)}</div>'

def box(kind, text, label=None):
    names = {"def": "Definição", "warn": "Pegadinha", "form": "Fórmula", "conn": "Conexão", "comp": "Complemento"}
    return f'<div class="box box-{kind}"><b>{label or names[kind]}:</b> {text}</div>'

def vf_block(qid, stmts, options, correct_letter, extra_prompt=""):
    """stmts = [(texto, verdade_bool, steps)], options = {'A': 'V-F-V-F', ...}."""
    seq = "-".join("V" if s[1] else "F" for s in stmts)
    assert options[correct_letter] == seq, (qid, options, seq)
    rom = ["I", "II", "III", "IV", "V", "VI"]
    out = ['<div class="vf">']
    for i, (txt, truth, steps) in enumerate(stmts):
        out.append(f'<div class="item"><p class="prompt"><b>{rom[i]}.</b> {txt}</p>'
                   + gab(steps + [("Veredito", f'<p class="verdict {"v" if truth else "f"}">Afirmativa {rom[i]}: {"VERDADEIRA" if truth else "FALSA"}</p>')],
                         "Calcular e justificar esta afirmativa") + "</div>")
    out.append('<div class="alts" data-correct="%s" data-qid="%s"><p class="prompt"><b>Alternativas</b> %s</p>' % (correct_letter, qid, extra_prompt))
    for L, s in options.items():
        out.append(f'<label class="alt"><input type="radio" name="{qid}" value="{L}"> <b>{L})</b> {s}</label>')
    out.append(f'<button type="button" class="btn btn-blue" data-act="check">Conferir minha alternativa</button>'
               f'<p class="check-out"></p>'
               f'<p class="hidden check-ans">Correta: <b>{correct_letter}) {options[correct_letter]}</b>. Confira cada afirmativa acima pelos passos — a prova pede o cálculo que justifica cada uma.</p></div></div>')
    return "".join(out)

CSS = """
body{font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif}
table.data{border-collapse:collapse;margin:6px 0;font-size:14px}
table.data th,table.data td{border:1px solid #a3a3a3;padding:4px 10px;text-align:left}
table.data th{background:#e5e5e5}
table.data tr.hl td{background:#fef3c7}
.mono{font-family:ui-monospace,Menlo,monospace}
pre.tree{background:#f0f0f0;border:1px solid #ccc;border-radius:4px;padding:8px 12px;font-size:13px;line-height:1.5;overflow-x:auto}
.ex{border:1px solid #d4d4d4;border-radius:8px;background:#fff;padding:18px 20px;margin:22px 0}
.ex h2{font-size:20px;font-weight:700;margin-bottom:6px}
.item{margin:14px 0;padding-top:10px;border-top:1px dashed #d4d4d4}
.prompt{margin-bottom:8px;line-height:1.55}
.pts{color:#92400e;font-weight:600}
.btn{border:1px solid #a3a3a3;background:#f5f5f5;border-radius:6px;padding:4px 12px;font-size:13px;cursor:pointer}
.btn:hover{background:#e5e5e5}.btn:disabled{opacity:.4;cursor:not-allowed}
.btn-dark{background:#262626;color:#fff;border-color:#262626}.btn-dark:hover{background:#404040}
.btn-blue{background:#4338ca;color:#fff;border-color:#4338ca}.btn-blue:hover{background:#3730a3}
.gab-body{margin-top:10px;background:#fafafa;border:1px solid #e5e5e5;border-radius:8px;padding:12px}
.step{margin:10px 0;animation:fadein .45s ease both}
.step.hidden{display:none}
@keyframes fadein{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.step-title{font-weight:700;margin-bottom:4px}
.step-n{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:#4338ca;color:#fff;font-size:12px;margin-right:8px}
.step-body{margin-left:30px;font-size:14.5px;line-height:1.6}
.step-body p{margin:4px 0}
.gab-ctl{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:12px;border-top:1px solid #e5e5e5;padding-top:10px}
.gab-count{font-size:13px;color:#525252;min-width:90px;text-align:center}
.hidden{display:none}
.tag{display:inline-block;font-size:11px;border-radius:10px;padding:0 7px;margin:0 2px;font-weight:600;vertical-align:1px}
.t-enun{background:#dbeafe;color:#1e40af}.t-form{background:#fef3c7;color:#92400e}
.t-prev{background:#dcfce7;color:#166534}.t-slide{background:#e0e7ff;color:#3730a3}.t-comp{background:#f3e8ff;color:#6b21a8}
.box{border-left:4px solid;border-radius:4px;padding:8px 12px;margin:8px 0;font-size:14px}
.box-def{border-color:#10b981;background:#ecfdf5}.box-warn{border-color:#ef4444;background:#fef2f2}
.box-form{border-color:#f59e0b;background:#fffbeb}.box-conn{border-color:#3b82f6;background:#eff6ff}
.box-comp{border-color:#a855f7;background:#faf5ff}
.alts{margin-top:16px;padding:12px;background:#f5f5f5;border-radius:8px}
.alt{display:block;margin:4px 0;font-size:15px}
.check-out{margin-top:8px;font-weight:700}
.verdict{font-weight:700;font-size:16px}.verdict.v{color:#15803d}.verdict.f{color:#b91c1c}
.frac{display:inline-block;vertical-align:middle;text-align:center}
.frac>span{display:block;padding:0 4px}.frac>span:first-child{border-bottom:1px solid #404040}
.code{font-family:ui-monospace,Menlo,monospace;background:#f5f5f5;padding:1px 5px;border-radius:3px}
.cs td,.cs th{vertical-align:top}
"""

JS = """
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
"""

def page(title, subtitle, body, legend=True):
    leg = ""
    if legend:
        leg = ('<div class="box box-conn"><b>Como usar:</b> resolva no papel antes de abrir o gabarito (como na prova). '
               'Cada gabarito abre <b>um passo por vez</b>. Etiquetas de origem: '
               + src("enun") + " " + src("form") + " " + src("prev") + " " + src("slide") + " " + src("comp")
               + ' — <i>complemento</i> = não está nos slides do professor (veio de fora, marcado para você saber).</div>')
    return f"""<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} — Aprendizado de Máquina</title>
<script src="https://cdn.tailwindcss.com"></script>
<style>{CSS}</style>
</head>
<body class="bg-neutral-50 text-neutral-900">
{NAV}
<div class="ml-52">
<div class="max-w-4xl mx-auto px-6 py-10">
<h1 class="text-2xl font-bold">{title}</h1>
<p class="text-neutral-600 mb-4">{subtitle}</p>
{leg}
{body}
</div>
</div>
<script>{JS}</script>
</body>
</html>
"""

def write(name, content):
    with open(f"{AULAS}/{name}", "w", encoding="utf-8") as f:
        f.write(content)
    print("escrito", name, len(content))
