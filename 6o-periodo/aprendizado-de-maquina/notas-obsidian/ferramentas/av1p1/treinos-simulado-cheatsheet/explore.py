from fractions import Fraction as F
from math import log2
from collections import Counter
def gini(rows,t=-1):
    n=len(rows); c=Counter(r[t] for r in rows); return 1-sum(F(v,n)**2 for v in c.values())
def ent(rows,t=-1):
    n=len(rows); c=Counter(r[t] for r in rows); return -sum((v/n)*log2(v/n) for v in c.values())
def split(rows,i):
    d={}
    for r in rows: d.setdefault(r[i],[]).append(r)
    return d
def wg(groups):
    n=sum(len(g) for g in groups); return sum(F(len(g),n)*gini(g) for g in groups)
def show(rows,attrs,depth=0):
    g=gini(rows); pad="  "*depth
    if g==0: print(pad,"folha",rows[0][-1],len(rows)); return
    best=None
    for i,a in enumerate(attrs):
        if i in used: continue
    print(pad,"no",len(rows),"gini",g)
    cands=[(wg(list(split(rows,i).values())),i) for i in range(len(attrs)) if len(split(rows,i))>1]
    cands.sort()
    print(pad," cand",[(attrs[i],str(w)) for w,i in cands])
    if not cands or cands[0][0]>=g: print(pad," sem ganho"); return
    i=cands[0][1]
    for v,g2 in split(rows,i).items():
        print(pad," ramo",attrs[i],v); show(g2,attrs,depth+1)
used=set()
D=[("Alta","Bom","Sim"),("Alta","Ruim","Sim"),("Alta","Ruim","Não"),("Média","Bom","Sim"),("Média","Ruim","Não"),("Baixa","Bom","Não"),("Baixa","Ruim","Não"),("Média","Bom","Sim")]
show(D,["Renda","Histórico"])
