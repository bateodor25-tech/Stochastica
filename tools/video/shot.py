"""python3 shot.py id out.png t1 t2 ...   contact sheet of moments. A moment is seconds, or line:fraction such as 4:0.9"""
import asyncio,sys,os
from playwright.async_api import async_playwright
from PIL import Image
W=os.environ.get('VIDEO_WORK','/home/claude/video/work');here=os.path.dirname(os.path.abspath(__file__));id,out,ts=sys.argv[1],sys.argv[2],sys.argv[3:]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome');g=await b.new_page(viewport={'width':1920,'height':1080});g.on('pageerror',lambda e:print('ERROR',e))
    await g.goto(f'file://{here}/film.html?id={id}&work=file://{W}');await g.wait_for_function('window.READY',timeout=20000)
    for i,t in enumerate(ts):await g.evaluate(f'draw({"at("+t.replace(":",",")+")" if ":" in t else t})');await g.screenshot(path=f'/tmp/s{i}.png')
    print(await g.evaluate("JSON.stringify(window.CHK||null)"));await b.close()
asyncio.run(main())
n=len(ts);S=Image.new('RGB',(3*650,((n+2)//3)*368),(70,70,70))
for i in range(n):S.paste(Image.open(f'/tmp/s{i}.png').convert('RGB').resize((644,362)),((i%3)*650,(i//3)*368))
S.save(out)
