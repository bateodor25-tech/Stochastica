import asyncio,sys,subprocess,os,base64
from playwright.async_api import async_playwright
W=os.environ.get('VIDEO_WORK','/home/claude/video/work');here=os.path.dirname(os.path.abspath(__file__));id,part,parts=sys.argv[1],int(sys.argv[2]),int(sys.argv[3])
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome');g=await b.new_page(viewport={'width':1920,'height':1080});await g.goto(f'file://{here}/film.html?id={id}&work=file://{W}');await g.wait_for_function('window.READY')
    n=round(await g.evaluate('TIMING.total')*30);a,z=n*part//parts,n*(part+1)//parts;s=await g.context.new_cdp_session(g);out=f'{W}/{id}/p{part}.mp4';tmp=f'{W}/{id}/tmp{part}.mp4'
    f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=out_range=tv,format=yuv420p','-c:v','libx264','-crf','19','-preset','veryfast','-g','90','-pix_fmt','yuv420p',tmp],stdin=subprocess.PIPE)
    for i in range(a,z):
      await g.evaluate(f'draw({i/30})');r=await s.send('Page.captureScreenshot',{'format':'jpeg','quality':92,'optimizeForSpeed':True});f.stdin.write(base64.b64decode(r['data']))
    f.stdin.close();assert f.wait()==0;os.rename(tmp,out);await b.close()
asyncio.run(main())
