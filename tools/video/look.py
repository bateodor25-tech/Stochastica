"""python3 look.py id ...   reads the layout of a film without anybody looking at it. Works before the voice exists (timing is then estimated).
   Names: text over text or formula, text over a curve or shape, text outside the frame, a dark screen at the start of a line, and script errors.
   python3 look.py --sheet id   also saves a small contact sheet, the end of each line, in /tmp/<id>.png"""
import asyncio,json,os,sys,io
from playwright.async_api import async_playwright
from PIL import Image
W=os.environ.get('VIDEO_WORK','/home/claude/video/work');here=os.path.dirname(os.path.abspath(__file__))
JS=r'''()=>{const P=CanvasRenderingContext2D.prototype,F=P.fillText,cv=document.getElementById('c'),g=cv.getContext('2d',{willReadFrequently:true}),n=TIMING.lines.length-1,out={};let rec=[],mute=false;
P.fillText=function(s,x,y){if(!mute&&String(s).trim()){const m=this.measureText(s);rec.push({s:String(s),a:this.globalAlpha,dark:/^#[0-3]/.test(this.fillStyle)&&this.fillStyle!=='#3a3a3a',l:x-m.actualBoundingBoxLeft,r:x+m.actualBoundingBoxRight,t:y-m.actualBoundingBoxAscent,b:y+m.actualBoundingBoxDescent});}if(!mute)F.apply(this,arguments);};
const say=(k,w)=>{(out[k]??=[]).push(w);};
for(let i=0;i<n;i++)for(const f of[.02,.25,.5,.75,.97]){const t=f===.02?Math.max(L[i].start+.9,.9):at(i,f),w=i+':'+(f===.02?'start':f);rec=[];mute=false;draw(t);
 const q=rec.filter(o=>o.a>.3);for(const[k,d]of Object.entries(K))if(+d.style.opacity>.3){const e=(d.querySelector('.katex-html')||d).getBoundingClientRect(),h=e.height;q.push({s:'formula '+k,a:1,k:1,l:e.left,r:e.right,t:e.top+h*.08,b:e.bottom-h*.08});}
 const px=g.getImageData(0,0,1920,1080).data;let lit=0;for(let p=0;p<px.length;p+=64)if(Math.max(px[p],px[p+1])*px[p+3]/255>100)lit++;if(f===.02&&lit<25&&!q.some(o=>o.k))say('DARK at the start of line '+i,w);
 mute=true;draw(t);const p2=g.getImageData(0,0,1920,1080).data;mute=false;
 q.forEach((o,j)=>{if(o.l<60||o.r>1880||o.t<50||o.b>1050)say(`OUTSIDE "${o.s}" x ${o.l|0}..${o.r|0} y ${o.t|0}..${o.b|0}`.replace(/\d+\.\.\d+ y.*/,m=>m),w);
  for(let k=j+1;k<q.length;k++){const z=q[k],dx=Math.min(o.r,z.r)-Math.max(o.l,z.l),dy=Math.min(o.b,z.b)-Math.max(o.t,z.t);if(dx>-6&&dy>-3&&!(o.s===z.s&&Math.abs(o.l-z.l)<2))say(`TEXT ON TEXT "${o.s}" / "${z.s}"`,w);}
  if(!o.dark){let c=0,N=0;for(let y=Math.max(0,o.t|0);y<Math.min(1080,o.b);y+=2)for(let x=Math.max(0,o.l|0);x<Math.min(1920,o.r);x+=2){const u=(y*1920+x)*4;N++;if(Math.max(p2[u],p2[u+1],p2[u+2])*p2[u+3]/255>100)c++;}if(c>4)say(`TEXT ON DRAWING "${o.s.replace(/[\d.]+/g,'#')}" near x ${o.l|0} y ${o.b|0}`.replace(/near.*/,''),w+` (${o.l|0},${o.b|0}, ${Math.round(100*c/N)}%)`);}});}
return Object.entries(out).map(([k,v])=>k+'  '+(v.length>3?v.slice(0,2).join(' ')+` and ${v.length-2} more`:v.join(' ')));}'''
async def main():
  sheet='--sheet' in sys.argv
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for id in [a for a in sys.argv[1:] if a!='--sheet']:
      w=W;est=''
      if not os.path.exists(f'{W}/{id}/timing.js'):
        w='/tmp/look';est=' (timing estimated)';t=.7;T=[]
        for x,z in json.load(open(f'{here}/films/{id}.json'))['lines']:
          d=len(x)*.063+.2;T.append(dict(text=x,start=t,end=t+d));t+=d+z
        os.makedirs(f'{w}/{id}',exist_ok=True);open(f'{w}/{id}/timing.js','w').write('const TIMING='+json.dumps(dict(lines=T,total=t)))
      g=await b.new_page(viewport={'width':1920,'height':1080});g.on('pageerror',lambda e:print('ERROR',e));await g.goto(f'file://{here}/film.html?id={id}&work=file://{w}')
      try:await g.wait_for_function('window.READY',timeout=20000)
      except Exception:print(id,'does not start');continue
      J=json.load(open(f'{here}/films/{id}.json'))['lines'];r=await g.evaluate(JS);print(f'## {id}{est}: {len(J)} lines, {sum(len(l[0].split()) for l in J)} words, {len(r)} remarks');[print('  '+x) for x in r];print('  CHK',await g.evaluate('JSON.stringify(window.CHK||null,(k,v)=>typeof v==="number"?+v.toPrecision(5):v)'))
      if sheet:
        n=len(J)-1;q=[]
        for i in range(n):await g.evaluate(f'draw(at({i},.95))');q.append(Image.open(io.BytesIO(await g.screenshot(type='jpeg',quality=85))).convert('RGB').resize((480,270)))
        S=Image.new('RGB',(4*484,((n+3)//4)*274),(70,70,70));[S.paste(m,((i%4)*484,(i//4)*274)) for i,m in enumerate(q)];S.save(f'/tmp/{id}.png')
      await g.close()
    await b.close()
asyncio.run(main())
