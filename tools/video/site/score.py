"""Music for the short film, made here from sines, saws and noise: 26 bars at 120 beats a minute, so no licence is needed.
   python3 score.py out.wav"""
import sys,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
R=44100;N=52*R;t=np.arange(N)/R;rng=np.random.default_rng(3);L=np.zeros((N,2));wet=np.zeros((N,2))
f=lambda m:440*2**((m-69)/12)
def lp(x,c,o=2):return sosfilt(butter(o,c,fs=R,output='sos'),x,axis=0)
def hp(x,c,o=2):return sosfilt(butter(o,c,'high',fs=R,output='sos'),x,axis=0)
def put(x,at,g=1,pan=0,send=.3):
    i=int(at*R);x=x[:max(0,N-i)];s=np.stack([x*np.cos((pan+1)*np.pi/4),x*np.sin((pan+1)*np.pi/4)],1)*g;L[i:i+len(x)]+=s*(1-send*.4);wet[i:i+len(x)]+=s*send
env=lambda n,a,d:np.minimum(np.arange(n)/(a*R),1)*np.exp(-np.arange(n)/(d*R))
# chords, two bars each: A minor nine, F major seven, C, G added
CH=[[45,57,60,64,71],[41,57,60,64,69],[48,55,60,64,74],[43,55,59,62,69]]
bars=lambda b:CH[(b//2)%4]
# pad: detuned saws behind a filter that opens with the picture
pad=np.zeros((N,2))
for b in range(0,26,2):
    n=int(4.6*R);u=np.arange(n)/R;e=np.minimum(u/.7,1)*np.minimum((4.6-u)/.9,1);ch=bars(b) if b<24 else [45,57,60,64,71]
    for m in ch[1:]:
        for k,d in enumerate((-.07,.06,.0)):
            x=np.zeros(n);w=f(m+d)
            for h in range(1,9):x+=np.sin(2*np.pi*w*h*u+rng.uniform(0,6))/h
            i=b*2*R;q=x[:N-i]*e[:N-i];p=(-.7,.7,0)[k];pad[i:i+len(q),0]+=q*(1-p)/2;pad[i:i+len(q),1]+=q*(1+p)/2
dark,bright=lp(pad,420),lp(pad,2400);op=np.interp(t,[0,4,8,12,18,30,34,40,46,48,52],[.0,.35,.25,.55,.35,.6,.75,.9,.35,.7,.1])[:,None];pad=dark*(1-op)+bright*op
# kick and the breath it gives to everything else
duck=np.ones(N)
def kick(at,g=.75):
    n=int(.42*R);u=np.arange(n)/R;put(np.sin(2*np.pi*(46*u+26*(1-np.exp(-u*28))/9))*np.exp(-u*8.5),at,g,0,.05);i=int(at*R);m=min(N-i,int(.38*R));duck[i:i+m]=np.minimum(duck[i:i+m],1-.55*np.exp(-np.arange(m)/(.11*R)))
beats=[x/2 for x in range(24,92) if not 29.4<x/2<31]
for x in beats:kick(x)
for x in(4,8,12,18,47.1):kick(x,1.0)
# hats and a soft clap
for x in np.arange(14,45.9,.25):
    n=int(.07*R);put(hp(rng.standard_normal(n),7500)*np.exp(-np.arange(n)/(.013*R)),x,.05*(1.5 if x%1==.5 else .8),.3*np.sin(x*3),.15)
for x in np.arange(18.5,45.9,1):
    n=int(.2*R);put(lp(hp(rng.standard_normal(n),1100),6500)*np.exp(-np.arange(n)/(.035*R)),x,.11,0,.5)
# bass
for i in range(24,92):
    x=i/2;b=int(x//2);m=bars(b)[0]-(12 if bars(b)[0]>44 else 0);n=int(.46*R);u=np.arange(n)/R;put(np.tanh(1.6*np.sin(2*np.pi*f(m)*u)+.5*np.sin(4*np.pi*f(m)*u))*env(n,.006,.24),x+(.25 if i%2 else 0),.30,0,.03)
# plucks: sparse at first, a running figure later
def pluck(m,x,g,p):
    n=int(1.1*R);u=np.arange(n)/R;w=2*np.pi*f(m);put((np.sin(w*u)+.45*np.sin(2*w*u)*np.exp(-u*7)+.2*np.sin(3.01*w*u)*np.exp(-u*13))*env(n,.003,.22),x,g,p,.75)
for x,m in((.2,76),(1.1,72),(1.6,69),(2.4,71),(3,76),(3.5,81)):pluck(m,x,.16,.3*np.sin(x*5))
for i in range(int((45.75-4)/.25)):
    x=4+i*.25;
    if 8<=x<11.5 and i%4:continue
    ch=bars(int(x//2));o=[1,3,2,4,3,4,2,3][i%8];pluck(ch[o]+12*(1+(i%16 in(6,14))),x,.075 if x<12 else .10,.65*np.sin(i*1.7))
# the dots of the map: a rising scale; then home
for i in range(24):pluck([69,71,72,74,76,79,81,83][i%8]+12*(i//12),42.9+i*.1,.055,-.7+i*.06)
for m in(57,64,69,71,76,81,84):pluck(m,47.1+.03*(m%5),.15,(m%7-3)/5)
# noise that swells into every turn of the picture, and the low hit on the turn
def rise(at,d,g):
    n=int(d*R);u=np.linspace(0,1,n);x=rng.standard_normal(n);a,b=lp(x,900),hp(lp(x,7000),1500);put((a*(1-u)+b*u)*u**2.6,at-d,g,0,.5)
for at,d,g in((4,1.9,.13),(8,1,.06),(12,1.6,.10),(18,1.2,.07),(23.2,1,.05),(30,1.2,.06),(36,1,.07),(39,.7,.05),(42.1,.8,.05),(47.1,1.4,.12)):rise(at,d,g)
for at in(4,8.1,12,18,31,36,47.1):
    n=int(2.6*R);u=np.arange(n)/R;put(np.sin(2*np.pi*(36*u+14*(1-np.exp(-u*9))/9))*np.exp(-u*1.9),at,.42,0,.25)
# step sounds under the four formulas
for i,m in enumerate((72,76,79,84)):pluck(m,31+i,.17,0)
# room
n=int(2.4*R);ir=rng.standard_normal((n,2))*np.exp(-np.arange(n)/(.62*R))[:,None];ir=lp(hp(ir,250),5200);ir/=np.sqrt((ir**2).sum(0));room=np.stack([fftconvolve(wet[:,k],ir[:,k])[:N] for k in(0,1)],1)
mix=L+room*.55+pad*.05*duck[:,None];mix*=np.interp(t,[0,.05,50.3,52],[0,1,1,0])[:,None];mix=np.tanh(mix/np.percentile(np.abs(mix),99.9)*.95)*.89
wavfile.write(sys.argv[1],R,(mix*32767).astype(np.int16))
