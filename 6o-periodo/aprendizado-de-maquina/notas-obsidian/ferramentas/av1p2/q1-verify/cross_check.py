import json,re,subprocess
from fractions import Fraction as F
out=open('/tmp/parte2-out/q1-verify/harness_out.txt',encoding='utf8').read()
j=json.loads([l for l in out.splitlines() if l.startswith('{"maeX"')][0])
real=[100,200,50,150]; X=[110,180,60,150]; Y=[105,195,45,175]
def met(p):
    a=[abs(r-q) for r,q in zip(real,p)]; s=[x*x for x in a]
    return F(sum(a),4),F(sum(s),4),sum(F(100*x,r) for x,r in zip(a,real))/4,a,s
mx,my=met(X),met(Y)
chk={
 'maeX':str(mx[0]),'maeY':str(my[0]),'mseX':str(mx[1]),'mseY':str(my[1]),'mapeX':str(mx[2]),'mapeY':str(my[2]),
 'shareSq':'25/28','shareAbs':'5/8','save3':525,'eMape':float(F(135,4)),
}
ok=True
for k,v in chk.items():
    got=j[k]; 
    if isinstance(got,dict): got=f"{got['n']}/{got['d']}"
    good=(got==v) if not isinstance(v,float) else abs(got-v)<1e-9
    ok&=good; print(f"{k:9s} JS={got} PY={v} {'OK' if good else 'DIFERE'}")
import math
for k,m in [('rmseX',mx),('rmseY',my)]:
    good=abs(j[k]-math.sqrt(m[1]))<1e-12; ok&=good; print(k,j[k],'OK' if good else 'DIFERE')
print('eRmse',j['eRmse'],'PY',math.sqrt(525),abs(j['eRmse']-math.sqrt(525))<1e-12)
print('TUDO CONFERE' if ok else 'HA DIVERGENCIA')
