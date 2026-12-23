"""The short film about the site (video/stochastica.mp4).
  python3 render.py collect             pictures of puzzles, simulators and formulas from the site, and the counts
  python3 render.py sheet out.png t...  a contact sheet of some moments, in beats
  python3 render.py film                both halves at once, then music and poster"""
import sys,os,json,base64,subprocess,threading,functools
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
here=os.path.dirname(os.path.abspath(__file__));root=os.path.abspath(here+'/../../..');W=os.environ.get('VIDEO_WORK','/home/claude/video/work')+'/site';os.makedirs(W,exist_ok=True);LEN=46.4;PUZ=['hats','spaghetti','coupon-collector'];SIM=['options-desk','order-book','thirty-years']
class S(SimpleHTTPRequestHandler):
    def translate_path(self,p):return W+p[5:].split('?')[0] if p.startswith('/work/') else super().translate_path(p)
    def log_message(self,*a):pass
sv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S,directory=root));threading.Thread(target=sv.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{sv.server_port}/'
STEPS=[r'(1+f)^W\,(1-f)^L',r'g(f)=0.6\ln(1+f)+0.4\ln(1-f)',r'\frac{0.6}{1+f}-\frac{0.4}{1-f}=0',r'f^*=0.6-0.4=\color{#f5b83d}20\%']
def page(p,w=1920,h=1080,d=1):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=d);g.on('pageerror',lambda e:print('ERROR',e));g.on('console',lambda m:m.type=='error' and print(m.text));return g
save=lambda f,u:open(f,'wb').write(base64.b64decode(u.split(',',1)[1]))
def collect():
    with sync_playwright() as p:
        g=page(p,1500,1000,2)
        for u,k,ids in(('puzzles/index.html','p',PUZ),('simulators/index.html','s',SIM)):
            g.goto(U+u);g.wait_for_timeout(500);g.add_style_tag(content='.grid{grid-template-columns:760px!important}');g.wait_for_timeout(200)
            for i,x in enumerate(ids):save(f'{W}/{k}{i}.png',g.evaluate("id=>{const c=document.querySelector(`canvas[data-i=\"${id}\"]`);c._d();return c.toDataURL()}",x))
        g.goto(U+'index.html');g.wait_for_timeout(500);json.dump(g.evaluate("({films:Q.pages().filter(Q.filmOf),puzzles:Q.puzzles.length,sims:Q.sims.length,parts:Q.parts.map(p=>[p.name,p.pages.length])})"),open(W+'/data.json','w'))
        g=page(p,1600,400,3);g.set_content(f'<!DOCTYPE html><link rel=stylesheet href="{U}assets/vendor/vendor.css"><script src="{U}assets/vendor/katex.min.js"></script><body style="margin:0;background:transparent"><span id=x style="display:inline-block;color:#f2f2f2;font-size:44px;padding:10px"></span>');g.wait_for_function('window.katex')
        for i,s in enumerate(STEPS):g.evaluate("async s=>{katex.render(s,document.getElementById('x'),{displayMode:false});await document.fonts.ready}",r'\displaystyle '+s);g.wait_for_timeout(250);g.locator('#x').screenshot(path=f'{W}/k{i}.png',omit_background=True)
def ready(p):g=page(p);g.goto(U+'tools/video/site/film.html');g.wait_for_function('window.READY');return g
def sheet(out,ts):
    from PIL import Image;import io
    with sync_playwright() as p:
        g=ready(p);k=4;w,h=640,360;ts=[x*60/128 for x in ts];I=Image.new('RGB',(k*(w+6),-(-len(ts)//k)*(h+6)),(80,20,20))
        for i,t in enumerate(ts):I.paste(Image.open(io.BytesIO(base64.b64decode(g.evaluate("t=>{draw(t,1);return document.getElementById('c').toDataURL('image/jpeg',.9).slice(23)}",t)))).resize((w,h),Image.LANCZOS),(i%k*(w+6),i//k*(h+6)))
        I.save(out)
def half(j,parts=2):
    with sync_playwright() as p:
        g=ready(p);a,z=round(LEN*30)*j//parts,round(LEN*30)*(j+1)//parts;tmp=f'{W}/tmp{j}.mp4';f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=out_range=tv,format=yuv420p','-c:v','libx264','-crf','21','-preset','medium','-g','60','-pix_fmt','yuv420p',tmp],stdin=subprocess.PIPE)
        for i in range(a,z):f.stdin.write(base64.b64decode(g.evaluate("t=>{draw(t);return document.getElementById('c').toDataURL('image/jpeg',.93).slice(23)}",i/30)))
        f.stdin.close();assert f.wait()==0;os.rename(tmp,f'{W}/h{j}.mp4')
def film():
    q=[subprocess.Popen([sys.executable,__file__,'half',str(j)]) for j in(0,1)];assert not any([x.wait() for x in q]);join()
def join():
    open(W+'/l.txt','w').write("file 'h0.mp4'\nfile 'h1.mp4'\n");subprocess.run([sys.executable,here+'/score.py',W+'/music.wav'],check=True);o=root+'/video/stochastica'
    ff=lambda *x:subprocess.run(['ffmpeg','-v','error','-y',*x],check=True,cwd=W);V=['-c:v','libx264','-b:v','1650k','-maxrate','4500k','-bufsize','9000k','-preset','slow','-g','90','-pix_fmt','yuv420p']
    ff('-f','concat','-safe','0','-i','l.txt',*V,'-pass','1','-an','-f','null','-')
    ff('-f','concat','-safe','0','-i','l.txt','-i','music.wav','-map','0:v','-map','1:a',*V,'-pass','2','-af','loudnorm=I=-15:TP=-1.5:LRA=11,alimiter=limit=0.84:level=false,aresample=44100','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',o+'.mp4')
    ff('-ss','9.2','-i',o+'.mp4','-frames:v','1','-vf','scale=1280:-1','-q:v','4',o+'.jpg');print(round(os.path.getsize(o+'.mp4')/1e6,1),'MB')
a=sys.argv;{'collect':collect,'sheet':lambda:sheet(a[2],[float(x) for x in a[3:]]),'half':lambda:half(int(a[2])),'film':film,'join':join}[a[1]]()
