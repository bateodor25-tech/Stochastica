"""python3 rec.py id parts 0 2 4 ...   records some of the equal parts of a film. After a change, record only the parts that show it.
   A frame that repeats the one before is not photographed again; a frame without formulas is read straight from the canvas (same.js)."""
import asyncio,sys,subprocess,os,base64
from playwright.async_api import async_playwright
W=os.environ.get('VIDEO_WORK','/home/claude/video/work');here=os.path.dirname(os.path.abspath(__file__));id,parts,todo=sys.argv[1],int(sys.argv[2]),[int(v) for v in sys.argv[3:]]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome');g=await b.new_page(viewport={'width':1920,'height':1080});await g.add_init_script(open(here+'/same.js').read());await g.goto(f'file://{here}/film.html?id={id}&work=file://{W}');await g.wait_for_function('window.READY')
    n=round(await g.evaluate('TIMING.total')*30);s=await g.context.new_cdp_session(g)
    for part in todo:
      a,z=n*part//parts,n*(part+1)//parts;out=f'{W}/{id}/p{part}.mp4';tmp=f'{W}/{id}/tmp{part}.mp4';last=pic=None
      f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=out_range=tv,format=yuv420p','-c:v','libx264','-crf','19','-preset','veryfast','-g','90','-pix_fmt','yuv420p',tmp],stdin=subprocess.PIPE)
      for i in range(a,z):
        sig,dom,url=await g.evaluate('([t,last])=>{const[h,d]=SIG(t);return[h,d,!d&&h!==last?document.getElementById("c").toDataURL("image/jpeg",.92).slice(23):""]}',[i/30,last])
        if sig!=last:pic=base64.b64decode(url or (await s.send('Page.captureScreenshot',{'format':'jpeg','quality':92,'optimizeForSpeed':True}))['data']);last=sig
        f.stdin.write(pic)
      f.stdin.close();assert f.wait()==0;os.rename(tmp,out)
    await b.close()
asyncio.run(main())
