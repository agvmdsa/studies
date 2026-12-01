import math
E=[("Ensolarado","Alta","Fraco","Não"),("Ensolarado","Alta","Forte","Não"),("Nublado","Alta","Fraco","Sim"),("Chuvoso","Baixa","Fraco","Sim"),("Chuvoso","Alta","Forte","Não")]
def H(rows):
    n=len(rows);return -sum((c/n)*math.log2(c/n) for c in [sum(1 for r in rows if r[3]==k) for k in {r[3] for r in rows}])
print("H raiz",round(H(E),4))
for i,nome in enumerate(["Tempo","Umidade","Vento"]):
    vals=sorted({r[i] for r in E}); gs=[[r for r in E if r[i]==v] for v in vals]
    hp=sum(len(g)/len(E)*H(g) for g in gs); print(nome,[(v,len(g),round(H(g),4)) for v,g in zip(vals,gs)],"H pond",round(hp,4),"ganho",round(H(E)-hp,4))
ch=[r for r in E if r[0]=="Chuvoso"]
for i,nome in [(1,"Umidade"),(2,"Vento")]:
    vals=sorted({r[i] for r in ch}); print("Chuvoso por",nome,[(v,[r[3] for r in ch if r[i]==v]) for v in vals])
print("H(0.5 split 5/5) etc: H(1/5)",round(-(0.2*math.log2(0.2)+0.8*math.log2(0.8)),4))
