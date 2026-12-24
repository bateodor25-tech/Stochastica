"""Joins the parts of a film, adds the voice, writes video/<id>.mp4, .vtt and .jpg (poster)."""
import json,os,re,subprocess,sys
W=os.environ.get('VIDEO_WORK','/home/claude/video/work');here=os.path.dirname(os.path.abspath(__file__));out=os.path.join(here,'../../video');os.makedirs(out,exist_ok=True)
run=lambda *a:subprocess.run(a,check=True)
ts=lambda t:'%02d:%02d:%06.3f'%(t//3600,t%3600//60,t%60)
for id in sys.argv[1:]:
    d=f'{W}/{id}';J=json.loads(open(d+'/timing.js').read().split('=',1)[1]);T=J['total']
    parts=sorted(f for f in os.listdir(d) if re.fullmatch(r'p\d+\.mp4',f));open(d+'/l.txt','w').write(''.join(f"file '{p}'\n" for p in parts))
    run('ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',d+'/l.txt','-i',d+'/voice.wav','-map','0:v','-map','1:a','-c:v','copy','-af',f'loudnorm=I=-16:TP=-1.5:LRA=11,aresample=44100,apad=whole_dur={T:.2f}','-ac','1','-c:a','aac','-b:a','72k','-movflags','+faststart',f'{out}/{id}.mp4')
    if os.path.getsize(f'{out}/{id}.mp4')>9e6: # a scene where everything moves: encode the whole film once more, tighter
        os.rename(f'{out}/{id}.mp4',d+'/big.mp4');run('ffmpeg','-v','error','-y','-i',d+'/big.mp4','-c:v','libx264','-crf','25','-preset','slow','-g','90','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart',f'{out}/{id}.mp4')
    o='WEBVTT\n\n'
    for l in J['lines']:
        q=[]
        for x in re.split(r'(?<=[.:?])\s+',l['text']):
            w=x.split()
            while len(w)>14:
                k=len(w)//2 if len(w)<=26 else 13;q.append(' '.join(w[:k]));w=w[k:]
            q.append(' '.join(w))
        t=l['start'];D=l['end']-t;S=sum(map(len,q))
        for p in q:
            u=D*len(p)/S;o+=f'{ts(t)} --> {ts(t+u)}\n{p}\n\n';t+=u
    open(f'{out}/{id}.vtt','w').write(o)
    cues=[[round(sum(float(v)*60**(2-i) for i,v in enumerate(a.split(':'))),2) for a in m[:2]]+[m[2]] for m in re.findall(r'([\d:.]+) --> ([\d:.]+)\n(.+)\n',o)]
    open(f'{out}/{id}.js','w').write(f"Q.cue('{id}',{T:.1f},"+json.dumps(cues,ensure_ascii=False,separators=(',',':'))+');\n')
    i,f=json.load(open(f'{here}/films/{id}.json'))['poster'];l=J['lines'][i];p=l['start']+(l['end']-l['start'])*f
    run('ffmpeg','-v','error','-y','-ss',f'{p:.2f}','-i',f'{out}/{id}.mp4','-frames:v','1','-vf','scale=640:-1','-q:v','4',f'{out}/{id}.jpg')
    run('python3',f'{here}/../posters.py',id)
    dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{out}/{id}.mp4'],capture_output=True,text=True).stdout)
    # an almost empty screen for more than a second and a half means a scene starts too late
    e=subprocess.run(['ffmpeg','-hide_banner','-i',f'{out}/{id}.mp4','-an','-vf','scale=480:-1,blackdetect=d=1.5:pix_th=0.12:pic_th=0.9995','-f','null','-'],capture_output=True,text=True).stderr
    for g in re.findall(r'black_start:([\d.]+) black_end:([\d.]+)',e):print('  empty screen in',id,'from',g[0],'to',g[1])
    print(id,round(dur,1),'of',round(T,1),'s',round(os.path.getsize(f'{out}/{id}.mp4')/1e6,1),'MB')
