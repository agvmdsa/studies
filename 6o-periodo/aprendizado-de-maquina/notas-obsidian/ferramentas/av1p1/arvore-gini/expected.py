from fractions import Fraction as F
from math import log2
import json
SPAM=[("Contém","Sim","Novo","Spam"),("Não contém","Não","Novo","Spam"),("Não contém","Sim","Antigo","Não spam"),("Contém","Não","Novo","Não spam"),("Contém","Sim","Novo","Spam"),("Contém","Sim","Antigo","Spam"),("Não contém","Não","Antigo","Não spam"),("Contém","Sim","Antigo","Spam"),("Não contém","Sim","Antigo","Não spam"),("Não contém","Sim","Antigo","Não spam")]
ESP=[("Ensolarado","Alta","Fraco","Não"),("Ensolarado","Alta","Forte","Não"),("Nublado","Alta","Fraco","Sim"),("Chuvoso","Baixa","Fraco","Sim"),("Chuvoso","Alta","Forte","Não")]
ENCH=[("Alto","Forte","Não"),("Alto","Fraca","Sim"),("Médio","Forte","Sim"),("Médio","Fraca","Sim"),("Baixo","Forte","Não"),("Baixo","Fraca","Sim")]
def gini(rows):
    n=len(rows); cl={r[-1] for r in rows}
    return 1-sum(F(sum(1 for r in rows if r[-1]==c),n)**2 for c in cl)
def ent(rows):
    n=len(rows); h=0.0
    for c in {r[-1] for r in rows}:
        p=sum(1 for r in rows if r[-1]==c)/n; h-=p*log2(p)
    return h+0.0
def groups(rows,i): 
    vals=[];[vals.append(r[i]) for r in rows if r[i] not in vals]
    return {v:[r for r in rows if r[i]==v] for v in vals}
def report(name,rows,attrs):
    print("==",name,"n=",len(rows),"gini raiz",gini(rows),float(gini(rows)),"H raiz",round(ent(rows),4))
    out={}
    for i,a in enumerate(attrs):
        g=groups(rows,i); n=len(rows)
        wg=sum(F(len(x),n)*gini(x) for x in g.values()); we=sum(len(x)/n*ent(x) for x in g.values())
        print(f"  {a}: n_v={[ (v,len(x)) for v,x in g.items()]} gini_v={[str(gini(x)) for x in g.values()]} wGini={wg}={float(wg):.4f} dGini={gini(rows)-wg}={float(gini(rows)-wg):.4f} | H_v={[round(ent(x),4) for x in g.values()]} wH={we:.4f} ganho={ent(rows)-we:.4f}")
        out[a]={"wgini":str(wg),"dgini":str(gini(rows)-wg),"ganho":round(ent(rows)-we,6)}
    return out
exp={}
exp["spam"]=report("spam",SPAM,["Palavras-chave","Links Externos","Domínio"])
exp["esporte"]=report("esporte",ESP,["Tempo","Umidade","Vento"])
exp["enchente"]=report("enchente",ENCH,["Nível","Chuva"])
# slide checks
print("slide: Gini(0.8/0.2)=",1-(F(4,5)**2+F(1,5)**2),"| H(.8)=",round(ent([(0,'a')]*4+[(0,'b')]),4),"| H(1/3)=",round(-(1/3)*log2(1/3)-(2/3)*log2(2/3),4),"| H(5/6)=",round(-(5/6)*log2(5/6)-(1/6)*log2(1/6),4),"| H(.75)=",round(-(.75*log2(.75)+.25*log2(.25)),4),"H(4/7)=",round(-(4/7*log2(4/7)+3/7*log2(3/7)),4))
print("slide 33 gains: Domínio .12 | Links .03 | Palavras .28 -> ",exp["spam"])
print("log2(.8)=",log2(.8),"log2(.2)=",log2(.2))
json.dump(exp,open("/tmp/arvore-build/expected.json","w"),ensure_ascii=False,indent=1)
