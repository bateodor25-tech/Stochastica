"""Music for the short film: 96 beats at 128 a minute, F G Am C, made here from saws, sines and noise, so no licence is needed.
   Its turns are those of the picture: 16 the futures burst, 28 the sheet rises, 40 the name, 59 one number moves, 72 why, 80 quick cuts, 91 home.
   python3 score.py out.wav"""
import sys,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
R=44100;Q=60/128;LEN=46.4;N=int(LEN*R);t=np.arange(N)/R;rng=np.random.default_rng(4);dry=np.zeros((N,2));wet=np.zeros((N,2));syn=np.zeros((N,2));swet=np.zeros((N,2))
f=lambda m:440*2**((m-69)/12)
def flt(x,c,k='low',o=2):return sosfilt(butter(o,c,k,fs=R,output='sos'),x,axis=0)
def put(x,q,g=1,pan=0,send=.2,bus=0):
    i=int(q*Q*R)
    if i>=N:return
    x=x[:N-i];x=x if x.ndim==2 else np.stack([x*np.cos((pan+1)*np.pi/4),x*np.sin((pan+1)*np.pi/4)],1);d,w=(syn,swet) if bus else (dry,wet);d[i:i+len(x)]+=x*g;w[i:i+len(x)]+=x*g*send
T=lambda s:np.arange(int(s*R))/R
def saw(w,u,p=0):
    x=(w*u+p)%1;d=w/R;y=2*x-1;a=x<d;b=x>1-d;y[a]-=(2*x[a]/d-(x[a]/d)**2-1);y[b]-=((x[b]-1)/d)**2+2*(x[b]-1)/d+1;return y
ROOT=[41,43,45,48];CH=[[65,69,72,76],[67,71,74,79],[64,69,72,76],[64,67,72,79]]
bar=lambda q:int(q//4)%4
def stab(q,g,dur,cut):
    u=T(dur*Q+.12);out=np.zeros((len(u),2))
    for m in CH[bar(q)]+[CH[bar(q)][0]-12]:
        for k in range(6):
            x=saw(f(m+(k-2.5)*.075),u,rng.random());p=(k-2.5)/2.7;out[:,0]+=x*(1-p)/2;out[:,1]+=x*(1+p)/2
    e=np.minimum(u/.004,1)*np.where(u<dur*Q,np.exp(-u*2.2),np.exp(-u*2.2)*np.exp(-(u-dur*Q)*40));put(flt(flt(out*e[:,None],cut,'low',4),180,'high'),q,g*.052,0,.32,1)
KICK=[]
def kick(q,g=.95):
    u=T(.34);put((np.sin(2*np.pi*(48*u+ (150/38)*(1-np.exp(-38*u))))*np.exp(-u*9)+.25*rng.standard_normal(len(u))*np.exp(-u*420)),q,g,0,.02);KICK.append(q)
def clap(q,g=.34):
    u=T(.28);n=flt(rng.standard_normal((len(u),2)),[900,7500],'band');e=sum(np.where(u>d,np.exp(-(u-d)*(90 if d<.02 else 19)),0) for d in(0,.011,.022));put(n*e[:,None],q,g,0,.35)
def hat(q,g=.1,o=False,pan=0):
    u=T(.22 if o else .05);put(flt(rng.standard_normal(len(u)),8500,'high')*np.exp(-u*(16 if o else 85)),q,g,pan,.08)
def bass(q,m,d=.42,g=.4):
    u=T(d*Q+.03);x=np.tanh(1.8*np.sin(2*np.pi*f(m)*u)+.55*flt(saw(f(m),u),750));put(x*np.minimum(u/.004,1)*np.minimum((d*Q+.03-u)/.03,1)*np.exp(-u*1.5),q,g,0,0,1)
def pluck(q,m,g=.15,pan=0,send=.6):
    u=T(.75);w=f(m);x=flt(saw(w,u)*.5+saw(w*1.006,u,.3)*.5,5200)*np.exp(-u*9)+.5*np.sin(2*np.pi*w*2*u)*np.exp(-u*14);put(x*np.minimum(u/.002,1),q,g,pan,send,1);put(x*np.minimum(u/.002,1),q+.75,g*.32,-pan or .4,send,1)
def rise(q,d,g=.2):
    n=int(d*Q*R);u=np.linspace(0,1,n);x=rng.standard_normal((n,2));put((flt(x,1200)*(1-u)[:,None]+flt(x,3500,'high')*u[:,None])*(u**2.2)[:,None],q-d,g,0,.3);v=np.cumsum(f(57)*2**(u*2))/R;put(np.sin(2*np.pi*v)*u**3*.35,q-d,g,0,.5)
def boom(q,g=.7):
    u=T(2.4);put(np.sin(2*np.pi*(38*u+(90/9)*(1-np.exp(-9*u))/1.0*.6))*np.exp(-u*2.2),q,g*.8,0,.1);v=T(2.8);put(flt(rng.standard_normal((len(v),2)),3200,'high')*np.exp(-v*2.3)[:,None],q,g*.16,0,.5)
HOOK=[(0,76),(.75,77),(1.5,79),(2.5,76),(3,74),(4,74),(4.75,76),(5.5,79),(6.5,83),(7,81),(8,81),(8.75,79),(9.5,76),(10.5,72),(11,74),(12,76),(12.75,79),(13.5,84),(14.5,83),(15,79)]
RH=[(0,.55),(.75,.4),(1.5,.55),(2.5,.4),(3.25,.55)]
def groove(a,z,full=1,cut=(3000,3000),hook=True,clps=True):
    for q in np.arange(a,z,1):
        kick(q);bass(q+.5,ROOT[bar(q)],.42,.36*full);bass(q+.75,ROOT[bar(q)]+(12 if q%4==3 else 0),.22,.26*full);hat(q+.5,.15,True,.15)
        for k in(.25,.75):hat(q+k,.07,False,-.3)
        if clps and q%2==1:clap(q)
    for b in np.arange(a-a%4,z,4):
        for d,l in RH:
            if a<=b+d<z:stab(b+d,.95*full,l,np.interp(b+d,[a,z],cut))
    if hook:
        for b in np.arange(a-a%16,z,16):
            for d,m in HOOK:
                if a<=b+d<z:pluck(b+d,m,.17,.35*np.sin(d*4))
# intro: riff and heartbeat, brighter bar by bar
for q in range(0,16):
    if q<14:kick(q,.8 if q%2==0 or q>=8 else .0001)
    if q>=4:hat(q+.5,.12,True)
    if q>=8 and q%2:clap(q,.26)
for i in range(64):
    q=i/4
    if q<15.5:ch=CH[bar(q)];pluck(q,ch[[0,2,1,3,2,3,1,2][i%8]]+(12 if i%16 in(6,11,14) else 0),np.interp(q,[0,16],[.09,.17]),.6*np.sin(i*2.1),.45)
for b in(0,4,8,12):
    for d,l in RH:stab(b+d,.75,l,np.interp(b+d,[0,16],[380,2600]))
for q in np.arange(14,16,.25):clap(q,.12+.09*(q-14))
rise(16,6,.24);boom(0,.4);boom(16,.8);groove(16,24,1,(4200,5200))
# the shape: the floor drops away, then builds
for b in(24,):
    for d,l in RH:stab(b+d,.8,l,900)
kick(24);boom(24.5,.45)
for i in range(16):pluck(24+i/4,CH[bar(24+i/4)][i%4]+12,.13,.6*np.sin(i),.7)
for i,q in enumerate(np.arange(26,28,.25)):clap(q,.1+.03*i)
rise(28,3.5,.22);boom(28,.6);groove(28,38,.95,(1800,5200))
for a in(31.6,33.6,35.6):boom(a,.35)
for i,q in enumerate(np.arange(38,39.5,.125)):clap(q,.07+.02*i);pluck(q,76+i,.09,0,.4)
rise(40,4,.32)
# the name, and the flight
boom(40,1.0);groove(40,59,1.1,(5200,8500));rise(48,2,.12);rise(59,3,.2);boom(48,.4)
# one number: every jump of the slider is a hit
boom(59,.5);groove(60,64.5,.75,(1300,1700),False,False)
for q in(60.8,62,63,64):pluck(q,88,.2,0,.8);clap(q,.3)
rise(65,1.2,.16);boom(65,.5);groove(65,72,1,(2400,6500))
# why: three steps and an answer
rise(72,1.2,.14)
for q in(72,73.5,74.5,75.5):kick(q);boom(q,.3)
for i,m in enumerate((72,76,79)):
    for k in(0,12):pluck(73.5+i,m+k,.2,0,.8)
for i in range(16):pluck(72+i/4,CH[bar(72)][i%4],.07,.5*np.sin(i),.6)
rise(77,2.4,.26);boom(77,.9)
for m in(65,69,72,77,81,84):pluck(77,m,.16,(m%5-2)/3,.9)
groove(77,80,1,(5500,7500));rise(80,1,.15)
# quick cuts, then home
groove(80,88,1.1,(6500,9000),False)
for q in range(80,88):boom(q,.28);pluck(q,[84,86,88,91,93,91,96,98][q-80],.2,0,.7)
for i,q in enumerate(np.arange(88,90.5,.125)):pluck(q,72+i,.10,-.6+i*.06,.6);
for q in(88,89,90):kick(q)
rise(91,3,.34);boom(91,1.1)
groove(91,95,1.05,(9000,7000),False);kick(95);boom(95,.8)
u=T(3.2);o=np.zeros((len(u),2))
for m in(36,48,60,64,67,72,76,79,84):
    for k in(-.06,.05):x=saw(f(m+k),u,rng.random());o[:,0]+=x*(.5+k*6);o[:,1]+=x*(.5-k*6)
put(flt(o*(np.minimum(u/.004,1)*np.exp(-u*1.5))[:,None],5200),95,.045,0,.6,1)
for i,m in enumerate((76,79,84,88)):pluck(95+i*.25,m,.17,.4*(-1)**i,.9)
duck=np.ones(N)
for q in KICK:
    i=int(q*Q*R);m=min(N-i,int(.32*R));duck[i:i+m]=np.minimum(duck[i:i+m],1-.72*np.exp(-np.arange(m)/(.085*R)))
n=int(1.7*R);ir=rng.standard_normal((n,2))*np.exp(-np.arange(n)/(.38*R))[:,None];ir=flt(flt(ir,320,'high'),7000);ir/=np.sqrt((ir**2).sum(0));rv=lambda w:np.stack([fftconvolve(w[:,k],ir[:,k])[:N] for k in(0,1)],1)
mix=dry*.8+rv(wet)*.5+(syn+rv(swet)*.55)*duck[:,None]*1.9;mix=flt(mix,30,'high');mix=mix-.5*flt(mix,130)+.55*flt(mix,3500,'high');mix/=np.percentile(np.abs(mix),99.7);mix=np.tanh(mix*1.15)*np.interp(t,[0,.01,LEN-1,LEN],[0,1,1,0])[:,None]
wavfile.write(sys.argv[1],R,(mix/np.abs(mix).max()*.92*32767).astype(np.int16))
