import math
from fractions import Fraction as F
D=[("Contém","Sim","Novo",1),("Não contém","Não","Novo",1),("Não contém","Sim","Antigo",0),("Contém","Não","Novo",0),("Contém","Sim","Novo",1),
   ("Contém","Sim","Antigo",1),("Não contém","Não","Antigo",0),("Contém","Sim","Antigo",1),("Não contém","Sim","Antigo",0),("Não contém","Sim","Antigo",0)]
def H(rows):
    n=len(rows); s=0
    for c in {r[3] for r in rows}:
        p=sum(1 for r in rows if r[3]==c)/n; s-=p*math.log2(p)
    return s
def G(rows):
    n=len(rows); return 1-sum((sum(1 for r in rows if r[3]==c)/n)**2 for c in {r[3] for r in rows})
print("raiz H",H(D),"G",G(D),"spam",sum(r[3] for r in D),"de",len(D))
for i,nome in enumerate(["Palavras-chave","Links externos","Domínio"]):
    vals=sorted({r[i] for r in D}); gs=[[r for r in D if r[i]==v] for v in vals]
    hw=sum(len(g)/len(D)*H(g) for g in gs); gw=sum(len(g)/len(D)*G(g) for g in gs)
    print(nome,[(v,len(g),sum(r[3] for r in g),round(H(g),4),round(G(g),4)) for v,g in zip(vals,gs)],"H pond",round(hw,4),"ganho",round(H(D)-hw,4),"Gini pond",round(gw,4),"ganho gini",round(G(D)-gw,4))
# slide 25 entropia exemplo
print("H(2/6)",H([("a","b","c",1)]*2+[("a","b","c",0)]*4),"H(5/6)",H([("a","b","c",1)]*5+[("a","b","c",0)]*1))
# esporte
E=[("Ensolarado","Alta","Fraco","Não"),("Ensolarado","Alta","Forte","Não"),("Nublado","Alta","Fraco","Sim"),("Chuvoso","Baixa","Fraco","Sim"),("Chuvoso","Alta","Forte","Não")]
def g2(rows):
    n=len(rows);return 1-sum((sum(1 for r in rows if r[3]==c)/n)**2 for c in {r[3] for r in rows})
print("esporte raiz G",g2(E))
for i,nome in enumerate(["Tempo","Umidade","Vento"]):
    vals=sorted({r[i] for r in E}); gs=[[r for r in E if r[i]==v] for v in vals]
    print(nome,[(v,len(g),round(g2(g),4)) for v,g in zip(vals,gs)],"pond",round(sum(len(g)/len(E)*g2(g) for g in gs),4))
