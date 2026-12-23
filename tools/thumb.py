"""python3 tools/thumb.py   the picture of the short film on the first page: video/stochastica.jpg, 1280x720. Needs a server on the site folder: python3 -m http.server 8123"""
import os
from playwright.sync_api import sync_playwright
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
with sync_playwright() as p:
    b=p.chromium.launch(args=['--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':1280,'height':720},device_scale_factor=1.5,reduced_motion='reduce')
    g.goto('http://localhost:8123/404.html');g.add_script_tag(url='http://localhost:8123/assets/js/hero.js')
    g.evaluate("""()=>{document.body.innerHTML=`<style>body{height:720px;overflow:hidden}.t{position:absolute;inset:0}.t canvas{position:absolute;inset:-40px -60px -120px -40px;width:1380px;height:880px;mix-blend-mode:screen}.t h1{position:absolute;left:64px;bottom:58px;font-size:76px;line-height:1.02;max-width:11ch;letter-spacing:-.015em}.t b{position:absolute;left:66px;top:54px;font:500 25px var(--disp)}.t i{position:absolute;right:62px;bottom:64px;font:500 19px var(--body);color:var(--mut)}.t u{position:absolute;inset:0;background:linear-gradient(75deg,rgba(4,4,5,.86) 8%,rgba(4,4,5,.3) 42%,transparent 60%)}</style><div class="t"><canvas id="c"></canvas><u></u><b>Stochastica</b><h1>See how quant finance works</h1><i>The film, 0:44</i></div>`;Q.surface(document.getElementById('c'),{}).pick(1,true);}""")
    g.evaluate('document.fonts.ready');g.wait_for_timeout(1500);g.screenshot(path=R+'/video/stochastica.jpg',type='jpeg',quality=86);b.close()
