from fractions import Fraction as F
import math, json
real=[100,200,50,150]; X=[110,180,60,150]; Y=[105,195,45,175]
n=4
def met(p):
    e=[r-q for r,q in zip(real,p)]; a=[abs(x) for x in e]; s=[x*x for x in e]
    pct=[F(x,r)*100 for x,r in zip(a,real)]
    return dict(e=e,a=a,s=s,pct=pct,mae=F(sum(a),n),mse=F(sum(s),n),mape=sum(pct)/n)
out={}
for nome,p in [("X",X),("Y",Y)]:
    m=met(p); m["rmse"]=math.sqrt(m["mse"])
    out[nome]=m
    print(nome,"erros",m["e"],"abs",m["a"],"quad",m["s"],"pct",[str(x) for x in m["pct"]])
    print("   sum|e|",sum(m["a"]),"sum e2",sum(m["s"]),"MAE",m["mae"],"MSE",m["mse"],"RMSE",round(m["rmse"],4),"MAPE",m["mape"],"=",float(m["mape"]))
print("RMSE>=MAE:",out["X"]["rmse"]>=out["X"]["mae"],out["Y"]["rmse"]>=out["Y"]["mae"],"| gap X",round(out["X"]["rmse"]-float(out["X"]["mae"]),3),"gap Y",round(out["Y"]["rmse"]-float(out["Y"]["mae"]),3))
# afirmacao 2: onde Y e melhor/pior em erro absoluto, e saldo dos quadrados
dif=[(i+1,out["X"]["a"][i],out["Y"]["a"][i],out["X"]["s"][i]-out["Y"]["s"][i]) for i in range(4)]
print("Y menor em",sum(1 for d in dif if d[2]<d[1]),"de 4 produtos; economia de quadrados (X-Y por produto):",[d[3] for d in dif],"saldo",sum(d[3] for d in dif))
# afirmacao 4: participacao do produto 4 de Y
a=out["Y"]["a"]; s=out["Y"]["s"]; pc=out["Y"]["pct"]
print("produto 4 de Y: |e| 25/40 =",F(25,40),float(F(25,40)),"| e2 625/700 =",F(625,700),float(F(625,700)),"| pct share",pc[3]/sum(pc),float(pc[3]/sum(pc)))
print("razoes vs erro 5: abs",F(25,5),"quad",F(625,25),"pct",pc[3]/pc[0],float(pc[3]/pc[0]))
# alternativas
alts={"A":"VVFF","B":"VFVV","C":"FVFV","D":"FFVV","E":"VFFV"}
verd="".join(["V" if out["X"]["mae"]==out["Y"]["mae"] else "F",
 "V" if out["Y"]["rmse"]<out["X"]["rmse"] else "F",
 "V" if (out["X"]["mape"]==10 and round(float(out["Y"]["mape"]),1)==8.5) else "F",
 "V" if (out["X"]["rmse"]<out["Y"]["rmse"] and out["Y"]["mape"]<out["X"]["mape"]) else "F"])
print("sequencia",verd,"->",[k for k,v in alts.items() if v==verd])
# e se mudasse: erro de Y no produto 4 = e
def Ye(e): 
    p=Y[:3]+[150+e]; m=met(p); return m, math.sqrt(m["mse"])
for e in [0,10,22,23,25,33,34,40]:
    m,r=Ye(e); print("e =",e,"MAE_Y",float(m["mae"]),"RMSE_Y",round(r,3),"MAPE_Y",round(float(m["mape"]),3),"| Y melhor RMSE?",r<out["X"]["rmse"],"| Y melhor MAPE?",m["mape"]<10)
print("limiar RMSE: e^2 = 600-75 =",600-75,"-> e =",round(math.sqrt(525),4))
print("limiar MAPE: (17.5+e/1.5)=40 -> e =",F(45,2)*F(3,2),float(F(45,2)*F(3,2)))
print("e=10 caso:", {k:(float(v) if k in('mae','mse','mape') else None) for k,v in Ye(10)[0].items() if k in('mae','mse','mape')}, "RMSE",round(Ye(10)[1],3))
