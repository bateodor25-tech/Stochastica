import json,numpy as np,struct
d=json.load(open('data.json'));px=np.array(d['px'],np.float64);n=len(px)
def blur(sg):
    R=int(np.ceil(sg*3.2));w=np.exp(-np.arange(-R,R+1)**2/(2*sg*sg));w/=w.sum();e=np.concatenate([2*px[0]-px[1:R+1][::-1],px,2*px[-1]-px[-R-1:-1][::-1]]);return np.convolve(e,w,'valid')
NS,NP=1500,96;r=np.random.default_rng(8)
def path(P,k=NP):# smooth curve through points, equal steps
    P=np.array(P,float)
    if len(P)==1:P=np.vstack([P,P+1e-3])
    o=[];T=np.zeros_like(P);T[1:-1]=(P[2:]-P[:-2])/2;T[0]=(P[1]-P[0])*.6;T[-1]=(P[-1]-P[-2])*.6
    for a in range(len(P)-1):
        u=np.linspace(0,1,24,endpoint=False)[:,None];o.append((2*u**3-3*u**2+1)*P[a]+(u**3-2*u**2+u)*T[a]+(-2*u**3+3*u**2)*P[a+1]+(u**3-u**2)*T[a+1])
    o=np.vstack(o+[P[-1:]]);s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(o,axis=0),axis=1))];t=np.linspace(0,s[-1],k);return np.stack([np.interp(t,s,o[:,i]) for i in range(3)],1)
# network: layers of nodes on discs
Ls=[(5,1.18),(9,.62),(9,0.),(7,-.62),(3,-1.18)];N=[]
for i,(k,y) in enumerate(Ls):
    R=[.62,.95,.95,.8,.42][i];a=np.arange(k)*2*np.pi/k+i*.7;N.append(np.stack([R*np.cos(a),np.full(k,y),R*np.sin(a)],1))
net=[]
for j in range(NS):
    a0=2*np.pi*j/NS;c=[]
    for i in range(5):# a thread keeps roughly to its side, so that bundles form
        k=len(N[i]);an=np.arctan2(N[i][:,2],N[i][:,0]);w=np.exp(1.5*np.cos(an-a0));m=r.choice(k,p=w/w.sum());c.append(N[i][m])
    q=[]
    for i,p in enumerate(c):q.append(p+r.normal(0,.012,3))
    # vertical at the nodes, so that wires leave and arrive cleanly
    o=[]
    for a,b in zip(q[:-1],q[1:]):
        u=np.linspace(0,1,24,endpoint=False)[:,None];e=u*u*(3-2*u);o.append(np.concatenate([a[None,[0]]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*u,a[None,[2]]+(b[2]-a[2])*e],1))
    o=np.vstack(o)[:NP];net.append(o)
NN=np.vstack(N)
# the map: the real dependencies of the chapters
ids=d['ids'];ix={k:i for i,k in enumerate(ids)};lv=np.array([d['lv'][i] for i in ids],float);pt=np.array(d['part'],float);need=[[ix[k] for k in d['need'][i]] for i in ids]
M=np.stack([(pt-4)/4*1.12,1.22-2.44*lv/22,.42*np.cos((pt-4)*.9)+0*pt],1);M+=np.stack([r.normal(0,.035,len(ids)),r.normal(0,.02,len(ids)),r.normal(0,.16,len(ids))],1)
mp=[]
for j in range(NS):
    k=j%len(ids);ch=[k];
    for _ in range(r.integers(1,4)):
        if not need[ch[-1]]:break
        ch.append(need[ch[-1]][r.integers(len(need[ch[-1]]))])
    if len(ch)<2:ch=[ch[0],int(r.choice([i for i in range(len(ids)) if ch[0] in need[i]]))]
    mp.append(path([M[c]+r.normal(0,.009,3) for c in ch[::-1]]))
lab=['Sums and limits','The Black','The Kelly','Random forests','Markov'];LI=[next(i for i,t in enumerate(d['title']) if t.startswith(l)) for l in lab]
# neighbours stay neighbours: threads are ordered by where they run, so that one picture folds into the next instead of tangling
from scipy.optimize import linear_sum_assignment as LSA
net=np.array(net);mp=np.array(mp);rad=np.pi/180
def proj(w,D,az,el,f):
    ce,se,ca,sa=np.cos(el),np.sin(el),np.cos(az),np.sin(az);z=np.array([ce*ca,se,ce*sa]);x=np.array([z[2],0,-z[0]])/np.hypot(z[0],z[2]);y=np.cross(z,x);k=f/(D-w@z);return np.stack([w@x*k,-(w@y)*k],-1)
tt=np.array([0,16,32,48,64,80,95]);t=tt/95;J=np.arange(NS);v=(J+.5)/NS;r1=r.random(NS)
def twist(s):
    b=(J&1)[:,None];q=2*np.pi*v[:,None]*3+4.5*t+s*.1;a=5.6*t+b*np.pi-s*.3;A=.44+.05*np.sin(3*t+s*.3);R=.15;return np.stack([A*np.cos(a)+R*np.cos(q),np.broadcast_to((t*2-1)*1.5,q.shape),A*np.sin(a)+R*np.sin(q)],-1)
def match(P,Q):# which place of Q each thread of P should take: least way to go
    P=P.reshape(NS,-1);Q=Q.reshape(NS,-1);return LSA((P**2).sum(1)[:,None]+(Q**2).sum(1)-2*P@Q.T)[1]
net=net[match(proj(twist(39.3),4.05,125*rad,6*rad,1560),proj(net[:,tt],4.3,68*rad,17*rad,1500))]
mp=mp[match(proj(net[:,tt],3.6,120*rad,3*rad,1500),proj(mp[:,tt],3.5,58*rad,-2*rad,1440))]
an=2*np.pi*v[:,None]-1.57;e=np.stack([np.cos(an)*(.3+.6*t),np.sin(an)*(.3+.6*t)],-1)*430*np.array([1,-1]);ev=v[match(proj(mp[:,tt],4,98*rad,2*rad,1440),e)]
an=2*np.pi*ev[:,None]-1.57;e=np.stack([np.cos(an)*(.3+.6*t),np.sin(an)*(.3+.6*t)],-1)*700*np.array([1,-1]);sg=np.where(J&1,1,-1)[:,None];rb=np.stack([np.broadcast_to((t*2-1)*800,(NS,7)),np.broadcast_to(-sg*(230+110*(v[:,None]-.35)),(NS,7))],-1);p=match(e,rb);rv=v[p];rs=(p&1).astype(float)
rk=lambda a:np.argsort(np.argsort(a))/NS
ORD=np.stack([rk(net[:,48,0]),rk(mp[:,:,1].mean(1)),ev,rv,rs])
with open('shapes.bin','wb') as f:
    f.write(struct.pack('iiiii',n,NS,NP,len(NN),len(M)));[f.write(np.asarray(a,np.float32).tobytes()) for a in(px,blur(5),blur(92),net,mp,NN,M,ORD)];f.write(struct.pack('i',len(LI)));f.write(np.array(LI,np.int32).tobytes())
print(np.array(net).shape,np.array(mp).shape,LI)
