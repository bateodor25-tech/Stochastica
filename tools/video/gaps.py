"""python3 gaps.py id ...   looks at two moments a second, before recording, and names stretches where the screen is almost empty"""
import asyncio,sys,os,io
from playwright.async_api import async_playwright
from PIL import Image
W=os.environ.get('VIDEO_WORK','/home/claude/video/work');here=os.path.dirname(os.path.abspath(__file__))
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for id in sys.argv[1:]:
      g=await b.new_page(viewport={'width':1920,'height':1080});g.on('pageerror',lambda e:print('ERROR',e));await g.goto(f'file://{here}/film.html?id={id}&work=file://{W}');await g.wait_for_function('window.READY')
      n=int(await g.evaluate('TIMING.total')*2);q=[]
      for i in range(1,n-1):
        await g.evaluate(f'draw({i/2})');m=Image.open(io.BytesIO(await g.screenshot(type='jpeg',quality=60))).convert('L').resize((480,270));q.append(sum(m.histogram()[45:])<70)
      s=None;L=[]
      for i,v in enumerate(q+[False]):
        if v and s is None:s=i
        if not v and s is not None:
          if i-s>=3:L.append(((s+1)/2,(i+1)/2))
          s=None
      names=[await g.evaluate(f'L.findLastIndex(l=>l.start<={a}+.3)') for a,_ in L];print(id,[f'line {k}: {a} to {z}' for k,(a,z) in zip(names,L)]);await g.close()
    await b.close()
asyncio.run(main())
