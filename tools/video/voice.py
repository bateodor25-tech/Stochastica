"""Reads films/<id>.json aloud with Kokoro (Apache-2.0) and writes work/<id>/voice.wav and timing.js."""
import json,os,sys,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
here=os.path.dirname(os.path.abspath(__file__));M=os.environ.get('KOKORO','/home/claude/video');W=os.environ.get('VIDEO_WORK','/home/claude/video/work')
SAY=[("Itô","Eetoh"),("Black and Scholes","Black and Shoals"),("Markowitz","Markowits"),(" n. "," N. "),("N of d two","N of D two"),("N of d one","N of D one"),("mu, minus","mew, minus")]
k=Kokoro(M+'/kokoro-v1.0.onnx',M+'/voices-v1.0.bin');sr=24000
for id in sys.argv[1:]:
    out=[np.zeros(int(.7*sr))];t=.7;T=[]
    for x,p in json.load(open(f'{here}/films/{id}.json'))['lines']:
        y=x
        for a,b in SAY:y=y.replace(a,b)
        a,_=k.create(y,voice='am_michael',speed=.98,lang='en-us');nz=np.where(np.abs(a)>.002)[0];a=a[max(0,nz[0]-1200):nz[-1]+1800];d=len(a)/sr
        T.append(dict(text=x,start=round(t,3),end=round(t+d,3)));n=int(p*sr);out+=[a,np.zeros(n)];t+=d+n/sr
    os.makedirs(f'{W}/{id}',exist_ok=True);sf.write(f'{W}/{id}/voice.wav',np.concatenate(out),sr);open(f'{W}/{id}/timing.js','w').write('const TIMING='+json.dumps(dict(lines=T,total=t),ensure_ascii=False))
    print(id,round(t,1),'words',sum(len(l['text'].split()) for l in T))
