import json,base64,numpy as np,cv2,struct
from playwright.sync_api import sync_playwright
# text, centre y, size, start beat, end beat, beats between words, last word amber
L=[["This is a price.",400,118,-1.5,3.6,.36,1],["Follow it.",400,124,4.4,8.7,.8,1],["It can go",350,112,10.0,14.6,.4,0],["anywhere.",475,132,11.2,14.6,.4,1],
["But chance",350,112,16.1,21.2,.45,0],["has a shape.",475,124,17,21.2,.45,1],["Fear",350,118,23.2,28.9,.45,0],["has a price.",475,124,24,28.9,.45,1],
["Some markets",350,110,31.6,37.6,.5,0],["move together.",475,116,33,37.6,.5,1],["Machines hunt",350,110,40.6,46.4,.5,0],["for patterns.",475,118,42,46.4,.5,1],
["And every idea",350,108,48.2,54.4,.5,0],["is connected.",475,118,49.6,54.4,.5,1],["Learn to see it.",400,118,56,59.6,.55,1],
["Stochastica",975,142,60.7,75,.1,2],["learnstochastica.com",1100,54,62.6,75,.1,3]]
tags=[["Sums",40],["Black-Scholes",40],["Kelly",40],["Random forests",40],["Markov chains",40]]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page();g.goto('file:///home/claude/stochastica/index.html');g.evaluate("document.fonts.load('300 100px Epilogue').then(()=>document.fonts.load('400 40px Geist'))");g.wait_for_timeout(500)
    J="""([s,z,w,f])=>{const c=document.createElement('canvas'),x=c.getContext('2d');x.font=`${w} ${z}px ${f}`;const m=x.measureText(s).width;c.width=Math.ceil(m)+20;c.height=Math.ceil(z*1.5);const y=c.getContext('2d');y.font=`${w} ${z}px ${f}`;y.fillStyle='#fff';y.fillText(s,10,Math.round(z*1.08));return[m,c.width,c.height,c.toDataURL()]}"""
    out=open('text.bin','wb');items=[]
    def word(s,z,w=300,f='Epilogue'):
        m,W,H,u=g.evaluate(J,[s,z,w,f]);a=cv2.imdecode(np.frombuffer(base64.b64decode(u.split(',')[1]),np.uint8),-1)[:,:,3].astype(np.float32)/255;return m,a
    def put(a,x,y,s,e,col):
        P=48;a=np.pad(a,P);lv=[a]+[cv2.GaussianBlur(a,(0,0),k) for k in(2.5,6,13)];items.append((a.shape[1],a.shape[0],x-P-10,y-P,s,e,col,np.stack(lv)))
    for s,y,z,a,e,ea,last in L:
        ws=s.split(' ');sp=z*.27;font=('Epilogue',400 if last==2 else 300) if last!=3 else('Geist',400);R=[word(w,z,font[1],font[0]) for w in ws];T=sum(r[0] for r in R)+sp*(len(R)-1);x=540-T/2;print(s,round(T))
        for i,(m,im) in enumerate(R):put(im,x,y-z*.72,a+i*ea,e+i*.05,1 if (last==1 and i==len(ws)-1) or last==3 else 0);x+=m+sp
    n=len(items)
    for t,z in tags:
        m,im=word(t,z,400,'Geist');put(im,-m/2,-z*1.08,0,0,2)
    out.write(struct.pack('ii',n,len(items)))
    for W,H,x,y,s,e,col,lv in items:out.write(struct.pack('iiffffi',W,H,x,y,s,e,col));out.write(lv.astype(np.float32).tobytes())
    out.close();b.close();print(n,len(items))
