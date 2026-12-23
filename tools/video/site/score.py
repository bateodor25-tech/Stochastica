"""Music for the short film: 62 beats at 84.84 a minute, D minor, made here from sines, saws and noise, so no licence is needed. An own piece: it shares only tempo and turns with the picture.
   10 the bass falls in, 25.3 a breath, 26 again, 38.3 the floor disappears, 42 it returns, 57.2 silence, 58 the last chord.     python3 score.py out.wav"""
import sys,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
R=44100;Q=.70725;LEN=43.85;N=int(LEN*R);t=np.arange(N)/R;rng=np.random.default_rng(7);dry=np.zeros((N,2));wet=np.zeros((N,2));syn=np.zeros((N,2));swet=np.zeros((N,2))
f=lambda m:440*2**((m-69)/12);T=lambda s:np.arange(int(s*R))/R
def flt(x,c,k='low',o=2):return sosfilt(butter(o,c,k,fs=R,output='sos'),x,axis=0)
def put(x,q,g=1,pan=0,send=.2,bus=0):
    i=int(q*Q*R)
    if i>=N or i<0:return
    x=x[:N-i];x=x if x.ndim==2 else np.stack([x*np.cos((pan+1)*np.pi/4),x*np.sin((pan+1)*np.pi/4)],1);d,w=(syn,swet) if bus else (dry,wet);d[i:i+len(x)]+=x*g;w[i:i+len(x)]+=x*g*send
def saw(w,u,p=0):
    x=(w*u+p)%1;d=w/R;y=2*x-1;a=x<d;b=x>1-d;y[a]-=(2*x[a]/d-(x[a]/d)**2-1);y[b]-=((x[b]-1)/d)**2+2*(x[b]-1)/d+1;return y
# D minor nine, B flat major seven, G minor nine, A minor seven: four beats each, counted from beat 10 and 26 and 42
CH=[[50,57,65,69,76],[46,58,62,69,74],[43,58,65,70,81],[45,57,64,67,72]];ROOT=[38,34,31,33]
bar=lambda q:int((q-2)//4)%4
def pad(q,d,g,c0,c1):
    u=T(d*Q+1.2);o=np.zeros((len(u),2));e=np.minimum(u/.5,1)*np.minimum((d*Q+1.2-u)/1.2,1)
    for m in CH[bar(q)]:
        for k,dt in enumerate((-.09,-.03,.04,.1)):
            x=saw(f(m+dt),u,rng.random());p=(-.8,-.3,.3,.8)[k];o[:,0]+=x*(1-p)/2;o[:,1]+=x*(1+p)/2
    a,b=flt(o,c0,'low',2),flt(o,c1,'low',2);w=(u/u[-1])[:,None];put(flt((a*(1-w)+b*w)*e[:,None],110,'high'),q,g*.05,0,.5,1)
KICK=[]
def kick(q,g=1.):
    u=T(.4);put(np.sin(2*np.pi*(44*u+(120/30)*(1-np.exp(-30*u))))*np.exp(-u*8)+.2*rng.standard_normal(len(u))*np.exp(-u*500),q,g*.8,0,.03);KICK.append(q)
def sub(q,m,d,g=.62,slide=0):
    u=T(d*Q);w=f(m)*2**(slide/12*np.clip((u-.6*d*Q)/(.4*d*Q),0,1));ph=2*np.pi*np.cumsum(w)/R;x=np.sin(ph);x=np.tanh(2.3*x)*.62+.16*np.tanh(3*np.sin(2*ph));put(x*np.minimum(u/.006,1)*np.minimum((d*Q-u)/.05,1)*np.exp(-u*.55),q,g,0,0,0)
def snare(q,g=.4):
    u=T(.5);n=flt(rng.standard_normal((len(u),2)),[700,8000],'band')*np.exp(-u*13)[:,None];n+=(np.sin(2*np.pi*185*u)*np.exp(-u*24)*.7)[:,None];put(n,q,g,0,.6)
def hat(q,g=.1,pan=0,o=0):
    u=T(.25 if o else .045);put(flt(rng.standard_normal(len(u)),8000,'high')*np.exp(-u*(14 if o else 95)),q,g,pan,.1)
def bell(q,m,g=.12,pan=0,send=.9):
    u=T(2.4);w=2*np.pi*f(m);x=np.sin(w*u+1.7*np.exp(-u*5)*np.sin(w*2.0*u))*np.exp(-u*2.3)+.25*np.sin(w*3.01*u)*np.exp(-u*7);x*=np.minimum(u/.004,1);put(x,q,g,pan,send,1);put(x,q+.75,g*.35,-pan,send,1);put(x,q+1.5,g*.15,pan,send,1)
def rise(q,d,g):
    n=int(d*Q*R);u=np.linspace(0,1,n);x=rng.standard_normal((n,2));put((flt(x,800)*(1-u)[:,None]+flt(x,2500,'high')*u[:,None])*(u**2.4)[:,None],q-d,g,0,.35)
def fall(q,g=.8):
    u=T(3.4);put(np.sin(2*np.pi*(30*u+(70/7)*(1-np.exp(-7*u))))*np.exp(-u*1.5),q,g*.7,0,.12);v=T(3.6);put(flt(rng.standard_normal((len(v),2)),2600,'high')*np.exp(-v*1.7)[:,None],q,g*.13,0,.6)
def groove(a,z,g=1.):
    for b in np.arange(a,z,4):
        r=ROOT[bar(b)]
        for d,l,s in((0,1.45,0),(1.5,1.2,0),(2.75,1.2,12 if b%8==a%8 else -2)):
            if b+d<z-.05:sub(b+d,r,min(l,z-.05-b-d),.62*g,s)
        for d in(0,1.5,2.75):
            if b+d<z:kick(b+d,g)
        for d in(1,3):
            if b+d<z:snare(b+d,.36*g)
        for i in range(16):
            q=b+i/4
            if q<z and i%8!=4:hat(q,(.11 if i%2==0 else .06)*g,.35*np.sin(i*1.3),1 if i==10 else 0)
        for i in range(6):
            q=b+3.5+i/12
            if q<z and (b-a)%8==4:hat(q,.05+.008*i,.4)
M1=[(0,81),(1.5,79),(2.5,76),(4,77),(5.5,74),(7,72),(8,74),(9.5,70),(10.5,69),(12,72),(13.5,76),(14.5,79)]
def tune(a,z,g,lift=0):
    for b in np.arange(a,z,16):
        for d,m in M1:
            if b+d<z:bell(b+d,m+lift,g,.5*np.sin(d*2.3))
# the price
for q in(0,2,6):pad(q,min(4,9.2-q) if q else 2,.5+.03*q,300+60*q,520+170*q)
for i,m in enumerate((69,76,74,69,72,77,76,72,69,74)):bell(.0+i*.92,m,.10+.004*i,.5*(-1)**i)
for q in(0,2,3.5,4,6,7.5,8):kick(q,.55)
for i in range(16,36):hat(i/4,.05,.3*np.sin(i))
rise(9.9,4,.17)
# the futures, the bell, the landscapes
fall(10,1.);groove(10,25.3);tune(10,25.3,.105)
for q in np.arange(10,25.3,4):pad(q,min(4,25.3-q),1.05,900,1500)
rise(25.95,1.6,.13);fall(26,.9);groove(26,38.3);tune(26,38.3,.11)
for q in np.arange(26,38.3,4):pad(q,min(4,38.3-q),1.1,1100,2100)
# why: no floor
pad(38,4,.7,1500,420)
for i,(q,m) in enumerate(((38.4,81),(39.2,77),(40,74),(40.6,72),(41.2,69))):bell(q,m,.15,.4*(-1)**i,1.)
rise(41.95,3.2,.2)
fall(42,1.1);groove(42,57.2,1.03);tune(42,57.2,.115)
for q in np.arange(42,57.2,4):pad(q,min(4,57.2-q),1.15,1300,2700)
for i in range(14):bell(55.6+i*.12,[69,72,74,76,77,79,81][i%7]+12*(i//7),.035+.003*i,-.7+i*.1)
rise(57.95,.9,.12)
# the name
fall(58,1.15);kick(58);sub(58,26,3.8,.7);pad(58,2.6,1.35,2600,500)
for i,m in enumerate((62,69,74,77,81,86)):bell(58+i*.09,m,.13,(i-2.5)/3)
duck=np.ones(N)
for q in KICK:
    i=int(q*Q*R);m=min(N-i,int(.45*R));duck[i:i+m]=np.minimum(duck[i:i+m],1-.6*np.exp(-np.arange(m)/(.13*R)))
n=int(3*R);ir=rng.standard_normal((n,2))*np.exp(-np.arange(n)/(.75*R))[:,None];ir=flt(flt(ir,260,'high'),5200);ir/=np.sqrt((ir**2).sum(0));rv=lambda w:np.stack([fftconvolve(w[:,k],ir[:,k])[:N] for k in(0,1)],1)
mix=dry*.95+rv(wet)*.55+(syn+rv(swet)*.75)*duck[:,None]*1.45;mix=flt(mix,27,'high');mix+=1.1*flt(mix,3500,'high');mix/=np.percentile(np.abs(mix),99.8);mix=np.tanh(mix*1.05)*np.interp(t,[0,.25,LEN-2.4,LEN],[0,1,1,0])[:,None]
wavfile.write(sys.argv[1],R,(mix/np.abs(mix).max()*.93*32767).astype(np.int16))
