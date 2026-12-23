"""python3 tools/covers.py [id ...]   the pictures that WhatsApp, LinkedIn and search engines show for a link: assets/cover/<id>.jpg, 1200x630.
   A lesson: a moment of its film, its number and its title. Without ids: everything that is missing. Then run tools/build.mjs."""
import json,os,re,subprocess,sys,glob,base64
from playwright.sync_api import sync_playwright
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');O=R+'/assets/cover';os.makedirs(O,exist_ok=True)
J=json.loads(subprocess.run(['node','-e',"import('./tools/load.mjs').then(({load})=>{const{Q}=load();console.log(JSON.stringify(Q.pages().map(i=>[i,Q.where(i).n,(Q.concepts.find(c=>c.id===i)||{}).title||''])))})"],cwd=R,capture_output=True,text=True).stdout.strip().split('\n')[-1])
todo=[x for x in J if (x[0] in sys.argv[1:] or (len(sys.argv)<2 and not os.path.exists(f'{O}/{x[0]}.jpg'))) and os.path.exists(f'{R}/video/{x[0]}.mp4')]
def frame(i):
    T=json.loads(open(f'{R}/tools/video/timing/{i}.js').read().split('=',1)[1])['lines'];a,f=json.load(open(f'{R}/tools/video/films/{i}.json'))['poster'];t=T[a]['start']+(T[a]['end']-T[a]['start'])*f
    b=subprocess.run(['ffmpeg','-v','error','-ss',f'{t:.2f}','-i',f'{R}/video/{i}.mp4','-frames:v','1','-q:v','3','-f','image2pipe','-c:v','mjpeg','-'],capture_output=True).stdout;return 'data:image/jpeg;base64,'+base64.b64encode(b).decode()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':1200,'height':630})
    css=f'<link rel="stylesheet" href="file://{os.path.abspath(R)}/assets/vendor/vendor.css"><link rel="stylesheet" href="file://{os.path.abspath(R)}/assets/css/noir.css"><style>body{{margin:0;background:#000;width:1200px;height:630px;overflow:hidden;position:relative}}.p{{position:absolute;right:0;top:0;width:836px;height:470px;object-fit:cover}}.t{{position:absolute;left:56px;bottom:46px;right:56px}}.t b{{display:block;font:300 60px/1.08 var(--disp);color:#f2f2f2;letter-spacing:-.01em}}.t i{{font:500 25px/1 var(--body);font-style:normal;color:#f5b83d;display:block;margin-bottom:16px}}.s{{position:absolute;left:56px;top:46px;font:500 28px/1 var(--disp);color:#f2f2f2}}</style>'
    def shot(h,o):
        open('/tmp/cover.html','w').write('<!DOCTYPE html><html><head><meta charset="utf-8">'+css+'</head><body>'+h+'</body></html>');g.goto('file:///tmp/cover.html');g.evaluate('document.fonts.ready');g.wait_for_timeout(60);g.screenshot(path=o,type='jpeg',quality=84)
    for i,n,t in todo:shot(f'<img class="p" src="{frame(i)}"><div class="s">Stochastica</div><div class="t"><i>Lesson {n}</i><b{" style='font-size:50px'" if len(t)>36 else ''}>{t}</b></div>',f'{O}/{i}.jpg')
    if len(sys.argv)<2 and not os.path.exists(O+'/site.jpg') or 'site' in sys.argv:
        q=b.new_page(viewport={'width':1200,'height':630});q.goto(f'file://{os.path.abspath(R)}/index.html');q.wait_for_timeout(2500);q.add_style_tag(content='.nav,.views,.intro p,.intro .row{display:none!important}.intro h1{font-size:74px!important}.intro .wrap{padding-left:56px}');q.wait_for_timeout(400);q.evaluate("(()=>{const d=document.createElement('div');d.textContent='Stochastica';d.style.cssText='position:absolute;left:56px;top:46px;font:500 28px/1 var(--disp);z-index:9';document.body.append(d)})()");q.screenshot(path=O+'/site.jpg',type='jpeg',quality=86)
    b.close()
print(len(todo),'covers')
