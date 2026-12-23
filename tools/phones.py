"""python3 tools/phones.py   the three phones on get-app.html: assets/app/<name>.webp. Needs node mobile-app/tools/make-www.mjs and a server on the site folder: python3 -m http.server 8123"""
import os,base64
from playwright.sync_api import sync_playwright
from PIL import Image
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');A='http://localhost:8123/mobile-app/www/'
SEED="""()=>{const set=(k,v)=>localStorage.setItem('ql-'+k,JSON.stringify(v)),P=Q.parts,read=[...P[0].pages,...P[1].pages,...P[2].pages.slice(0,6),...P[3].pages.slice(0,4),...P[4].pages.slice(0,4),...P[5].pages.slice(0,2),...P[6].pages.slice(0,3)];set('read',read);set('plan',{h:5});set('exam-math',{s:84,d:20790,weak:[],n:1});set('exam-probability',{s:71,d:20800,weak:['fat-tails'],n:1});read.forEach((i,k)=>set('ex-'+i,Object.fromEntries([0,1,2,3].slice(0,2+k%3).map(j=>[j,[2,20800]]))));}"""
SHOTS=[('home','index.html',2600,None),('lab','simulators/joint-3d.html',2200,None),('study','study.html',2200,None)]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--enable-unsafe-swiftshader']);c=b.new_context(viewport={'width':390,'height':772},is_mobile=True,has_touch=True,device_scale_factor=2,service_workers='block');g=c.new_page();g.goto(A+'about.html');g.evaluate(SEED)
    f=b.new_page(viewport={'width':418,'height':860},device_scale_factor=2)
    for n,u,w,_ in SHOTS:
        g.goto(A+u);g.wait_for_timeout(w);d=base64.b64encode(g.screenshot()).decode()
        f.set_content(f"""<style>body{{margin:0;background:transparent;font:600 15px system-ui,sans-serif;color:#f2f2f2}}.p{{box-sizing:border-box;width:418px;height:860px;padding:11px;border-radius:66px;background:linear-gradient(150deg,#4a4a4f,#1b1b1e 30%,#101012 70%,#3a3a3f);position:relative}}.s{{width:396px;height:838px;border-radius:56px;overflow:hidden;background:#09090a;position:relative}}img{{position:absolute;left:3px;top:44px;width:390px;height:772px}}.t{{position:absolute;left:34px;top:15px}}.c{{position:absolute;left:50%;top:13px;width:92px;height:25px;margin-left:-46px;border-radius:20px;background:#000}}.b{{position:absolute;right:32px;top:18px;width:25px;height:12px;border:1.5px solid #b9b9bd;border-radius:4px;box-sizing:border-box}}.b::before{{content:'';position:absolute;inset:1.5px 6px 1.5px 1.5px;background:#f2f2f2;border-radius:1.5px}}.h{{position:absolute;left:50%;bottom:7px;width:124px;height:4px;margin-left:-62px;border-radius:4px;background:#8b8b90}}</style><div class=p><div class=s><img src="data:image/png;base64,{d}"><span class=t>9:41</span><i class=c></i><i class=b></i><i class=h></i></div></div>""")
        f.wait_for_timeout(200);f.screenshot(path='/tmp/phone.png',omit_background=True);Image.open('/tmp/phone.png').resize((720,1481),Image.LANCZOS).save(f'{R}/assets/app/{n}.webp',quality=88)
    b.close()
