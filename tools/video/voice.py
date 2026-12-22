"""Reads films/<id>.json aloud with Kokoro (Apache-2.0) and writes work/<id>/voice.wav and timing.js.
   python3 voice.py id ...            the whole narration
   python3 voice.py --patch id 3 7    only lines 3 and 7 of a finished film, fitted into the time they already have, so nothing is recorded again
   lexicon.json holds the right pronunciation of names and terms that the voice gets wrong. Add to it before making a film."""
import json,os,re,sys,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
here=os.path.dirname(os.path.abspath(__file__));M=os.environ.get('KOKORO','/home/claude/video');W=os.environ.get('VIDEO_WORK','/home/claude/video/work')
LX=json.load(open(here+'/lexicon.json'));LL={a.lower():b for a,b in LX.items()};RX=re.compile(r"\b("+'|'.join(re.escape(w) for w in sorted(LX,key=len,reverse=True))+r")('s)?(?![\w])",re.I)
SAY=[(" n. "," N. "),("N of d two","N of D two"),("N of d one","N of D one")]
k=Kokoro(M+'/kokoro-v1.0.onnx',M+'/voices-v1.0.bin');sr=24000;ph=lambda s:k.tokenizer.phonemize(s,'en-us') if s.strip() else ''
def phones(x):
    for a,b in SAY:x=x.replace(a,b)
    out='';i=0
    for m in RX.finditer(x):
        out+=' '+ph(x[i:m.start()]);w=LL[m[1].lower()]
        if m[2]:w+='s' if w[-1] in 'ptkfθ' else 'z'
        out+=' '+w;i=m.end()
    out+=' '+ph(x[i:]) if x[i:i+1].isalnum() or x[i:i+1]==' ' else ph(x[i:])
    return re.sub(r'\s+([,.?!:;])',r'\1',re.sub(r'\s+',' ',out)).strip()
def say(x,sp=.98):
    a,_=k.create(phones(x),voice='am_michael',speed=sp,lang='en-us',is_phonemes=True);nz=np.where(np.abs(a)>.002)[0];return a[max(0,nz[0]-1200):nz[-1]+1800]
def whole(id):
    out=[np.zeros(int(.7*sr))];t=.7;T=[]
    for x,p in json.load(open(f'{here}/films/{id}.json'))['lines']:
        a=say(x);d=len(a)/sr;T.append(dict(text=x,start=round(t,3),end=round(t+d,3)));n=int(p*sr);out+=[a,np.zeros(n)];t+=d+n/sr
    os.makedirs(f'{W}/{id}',exist_ok=True);sf.write(f'{W}/{id}/voice.wav',np.concatenate(out),sr);open(f'{W}/{id}/timing.js','w').write('const TIMING='+json.dumps(dict(lines=T,total=t),ensure_ascii=False));print(id,round(t,1),'words',sum(len(l['text'].split()) for l in T),flush=True)
def patch(id,nums):
    f=f'{W}/{id}/voice.wav';v,_=sf.read(f);J=json.loads(open(f'{W}/{id}/timing.js').read().split('=',1)[1]);L=J['lines']
    for n in nums:
        s=L[n]['start'];nx=L[n+1]['start'] if n+1<len(L) else J['total'];room=nx-s-.12;sp=.98
        while True:
            a=say(L[n]['text'],sp)
            if len(a)/sr<=room or sp>1.12:break
            sp+=.03
        i,j=int((s-.02)*sr),int((nx-.05)*sr);a=a[:j-i];v[i:j]=0;v[i:i+len(a)]=a;print(id,n,'speed',round(sp,2),'was',round(L[n]['end']-s,2),'now',round(len(a)/sr,2),flush=True)
    sf.write(f,v,sr)
if __name__=='__main__':
    if sys.argv[1]=='--patch':patch(sys.argv[2],[int(n) for n in sys.argv[3:]])
    elif sys.argv[1]=='--phones':print(phones(' '.join(sys.argv[2:])))
    else:[whole(i) for i in sys.argv[1:]]
