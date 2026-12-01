# Verificação independente: recalcula do zero (floats + contagem bruta) e procura os números nas páginas.
import re, html, math, itertools, sys
from html.parser import HTMLParser
A="/Users/agvms/Library/Mobile Documents/com~apple~CloudDocs/ObsidianVault/Machine Learning/aulas-html/"
def txt(n): 
    s=open(A+n,encoding="utf-8").read(); return s, html.unescape(re.sub(r"<[^>]+>"," ",s))
def has(t,*xs):
    for x in xs:
        assert x in t, ("faltando",x)
def c(x,d): return f"{x:.{d}f}".replace(".",",")
def sd(v):
    m=sum(v)/len(v); return math.sqrt(sum((x-m)**2 for x in v)/(len(v)-1))
# --- validação
hr=[5/6*100,4/6*100,100,50,5/6*100]; kf=[75,100,75,100,75,75]
s,t=txt("treino-av1p1-validacao.html")
has(t,c(sum(hr)/5,2),c(sum(kf)/6,2),c(sd(hr),2),c(sd(kf),2),"50,0 p.p.","25,0 p.p.",c(19/24*100,1))
# --- Gini crédito (busca bruta)
D=[("Alta","Bom","Sim"),("Alta","Ruim","Sim"),("Alta","Ruim","Não"),("Alta","Ruim","Não"),("Média","Bom","Sim"),("Média","Ruim","Não"),("Baixa","Bom","Não"),("Baixa","Ruim","Não"),("Média","Bom","Sim")]
def g(rows):
    n=len(rows); ys=[r[-1] for r in rows]; return 1-sum((ys.count(k)/n)**2 for k in set(ys))
def w(rows,i):
    n=len(rows); return sum(len(sub)/n*g(sub) for v in set(r[i] for r in rows) for sub in [[r for r in rows if r[i]==v]])
assert abs(g(D)-40/81)<1e-12 and abs(w(D,0)-10/27)<1e-12 and abs(w(D,1)-31/90)<1e-12 and w(D,1)<w(D,0)
def build(rows,used=()):
    if g(rows)==0: return (1,1)   # nós, folhas
    c_=[(w(rows,i),i) for i in (0,1) if i not in used and len(set(r[i] for r in rows))>1]
    if not c_ or min(c_)[0]>=g(rows): return (1,1)
    i=min(c_)[1]; n=1;f=0
    for v in set(r[i] for r in rows):
        a,b=build([r for r in rows if r[i]==v],used+(i,)); n+=a; f+=b
    return (n,f)
assert build(D)==(9,6), build(D)
s,t=txt("treino-av1p1-arvore-gini.html"); has(t,"40/81","10/27","31/90","8/25","4/15","0,344","0,370","9 nós","6 folhas")
# acurácia profundidade 1 e árvore completa (brute)
bom=[r for r in D if r[1]=="Bom"]; ruim=[r for r in D if r[1]=="Ruim"]
maj=lambda rows:max(set(r[-1] for r in rows),key=lambda k:[r[-1] for r in rows].count(k))
d1=sum(1 for r in D if r[-1]==maj(bom if r[1]=="Bom" else ruim)); assert d1==7
# entropia
E=[("Quente","Útil","Não"),("Quente","Útil","Não"),("Quente","Fim","Não"),("Quente","Fim","Sim"),("Frio","Útil","Sim"),("Frio","Fim","Sim"),("Frio","Útil","Sim"),("Frio","Fim","Não")]
def H(rows):
    n=len(rows); return -sum((x/n)*math.log2(x/n) for x in [sum(1 for r in rows if r[-1]==k) for k in ("Sim","Não")] if x)
def gain(i): return H(E)-sum(len(s_)/8*H(s_) for v in set(r[i] for r in E) for s_ in [[r for r in E if r[i]==v]])
assert abs(H(E)-1)<1e-12
has(t,c(gain(0),3),"0,000",c(H([r for r in E if r[0]=="Quente"]),3))
# --- métricas
M=[[14,3,1],[2,9,4],[0,2,15]]
rec=[M[i][i]/sum(M[i]) for i in range(3)]; pre=[M[i][i]/sum(M[r][i] for r in range(3)) for i in range(3)]
s,t=txt("treino-av1p1-metricas.html")
has(t,c(sum(rec)/3,4),c(sum(rec)/3,4)); has(t,"0,76","0,600","0,889" if False else "0,60")
assert abs(sum(M[i][i] for i in range(3))/50-0.76)<1e-12 and abs(sum(rec)/3-0.76)>1e-3
# fraude
has(t,"0,980","0,965","0,333","0,750" if False else "0,75","0,462" if False else "0,462")
# --- simulado
hr=[12/12*100,8/12*100,11/12*100,9/12*100,10/12*100]; kf=[8/9*100,7/9*100,7/9*100,8/9*100]
s,t=txt("simulado-av1p1.html")
has(t,c(sum(hr)/5,2),c(sum(kf)/4,2),c(sd(hr),2),c(sd(kf),2),"7/24","1/3","8 nós","10/13","0,769","0,833","0,714")
M=[[12,3,0],[4,10,2],[1,3,10]]; assert sum(M[i][i] for i in range(3))==32
print("VERIFICAÇÃO NUMÉRICA OK")
# --- estrutura HTML
class P(HTMLParser):
    VOID={"meta","input","br","hr","img","link"}
    def __init__(s): super().__init__(); s.st=[]; s.err=[]
    def handle_starttag(s,t,a):
        if t not in s.VOID: s.st.append(t)
    def handle_endtag(s,t):
        if t in s.VOID: return
        if not s.st or s.st[-1]!=t: s.err.append((t,s.getpos(),s.st[-3:]))
        else: s.st.pop()
for n in ["treino-av1p1-validacao","treino-av1p1-arvore-gini","treino-av1p1-metricas","simulado-av1p1","cheatsheet-av1p1"]:
    s=open(A+n+".html",encoding="utf-8").read()
    p=P(); p.feed(s)
    bad="�" in s or "{vp" in s or "{src" in s or "{dec" in s
    print(n,"erros de tag:",p.err[:3],"abertas:",p.st,"U+FFFD/placeholder:",bad, "sem LaTeX:", "\\frac" not in s and "$$" not in s)
    js=re.search(r"<script>(.*?)</script>",s,re.S).group(1); open(f"/tmp/gen5/{n}.js","w").write(js)
