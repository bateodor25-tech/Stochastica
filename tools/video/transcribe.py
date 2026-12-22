import json,re,sys,difflib,numpy as np,soundfile as sf
from faster_whisper import WhisperModel
import os
W=os.environ.get('VIDEO_WORK','/home/claude/video/work')
m=WhisperModel('base.en',compute_type='int8',cpu_threads=2);nz=lambda s:re.sub(r"[^a-z0-9 ]","",s.lower().replace('-',' ')).split()
for i in sys.argv[1:]:
    a,sr=sf.read(f'{W}/{i}/voice.wav',dtype='float32');n=int(len(a)*16000/sr);q=np.interp(np.arange(n)*sr/16000,np.arange(len(a)),a).astype('float32')
    h=nz(' '.join(s.text for s in m.transcribe(q)[0]));r=nz(' '.join(l['text'] for l in json.loads(open(f'{W}/{i}/timing.js').read().split('=',1)[1])['lines']))
    print('##',i,len(r),len(h));print('; '.join(f"{' '.join(r[a:b])} > {' '.join(h[c:d])}" for t,a,b,c,d in difflib.SequenceMatcher(None,r,h,autojunk=False).get_opcodes() if t!='equal'))
