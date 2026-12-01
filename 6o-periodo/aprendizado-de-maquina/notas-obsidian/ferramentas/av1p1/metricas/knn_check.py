import math
from fractions import Fraction as F
train=[((F("1.0"),2),"Solitário"),((F("1.5"),8),"Social"),((F("0.8"),1),"Solitário"),((F("1.7"),9),"Social"),((F("2.0"),10),"Alerta"),((F("1.6"),9),"Social")]
test=[((F("1.9"),10),"Alerta"),((F("1.4"),8),"Social"),((F("1.0"),2),"Solitário")]
def d(a,b): return math.sqrt(float((a[0]-b[0])**2+(a[1]-b[1])**2))
for x,real in test:
    ds=sorted(((d(x,t),i,l) for i,(t,l) in enumerate(train)))
    print(x,real,[(round(a,4),l) for a,i,l in ds])
    for k in (1,3,5):
        from collections import Counter
        c=Counter(l for a,i,l in ds[:k]); print("  k",k,c.most_common())
# standardized
import statistics as st
xs=[float(t[0]) for t,_ in train]; ys=[t[1] for t,_ in train]
mx,sx=st.mean(xs),st.pstdev(xs); my,sy=st.mean(ys),st.pstdev(ys)
print("scaler",mx,sx,my,sy)
for x,real in test:
    z=((float(x[0])-mx)/sx,(x[1]-my)/sy)
    ds=sorted((math.hypot(z[0]-(float(t[0])-mx)/sx,z[1]-(t[1]-my)/sy),l) for t,l in train)
    print(real,[(round(a,3),l) for a,l in ds[:5]])
