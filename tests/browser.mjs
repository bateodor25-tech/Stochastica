/* node tests/browser.mjs [word]   What only a browser can show: pages reached by a click as well as opened directly, and the buttons on them.
   Needs Playwright with Chromium, so it is not part of run.mjs. The local server answers /manual with manual.html, as GitHub Pages does, and
   Chromium is told that learnstochastica.com is this machine, so short addresses and router.js are at work. Nothing ever reaches the account server:
   each check that needs it brings its own answers. */
import http from'node:http';import fs from'node:fs';import path from'node:path';import{createRequire}from'node:module';import{fileURLToPath}from'node:url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),only=process.argv[2]||'';let chromium;
try{chromium=createRequire(import.meta.url)('playwright').chromium;}catch(e){console.log('Playwright is not installed: nothing was checked');process.exit(0);}
const TYPE={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.mp4':'video/mp4'};
/* late(address) gives the milliseconds to wait before an answer */
let late=()=>0;const srv=http.createServer(async(q,r)=>{const u=decodeURIComponent(new URL(q.url,'http://x').pathname);let f=path.join(root,u);if(u.endsWith('/'))f+='index.html';else if(!path.extname(f)&&fs.existsSync(f+'.html'))f+='.html';await new Promise(k=>setTimeout(k,late(u)));if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404,{'content-type':'text/html'});return r.end('<h1>404</h1>');}r.writeHead(200,{'content-type':TYPE[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
await new Promise(k=>srv.listen(0,'127.0.0.1',k));const at=`http://learnstochastica.com:${srv.address().port}`;
const b=await chromium.launch({args:['--host-resolver-rules=MAP learnstochastica.com 127.0.0.1']});let n=0,bad=0;
const yes=(name,v,more='')=>{n++;if(!v)bad++;console.log(`${v?'ok  ':'FAIL'} ${name}${v?'':' '+more}`);};
/* one reader with an empty browser. page.errs collects what goes wrong on the page; cloud answers for the account server */
const reader=async(o={})=>{const c=await b.newContext({viewport:{width:1280,height:900},...o});await c.route(/supabase\.co/,r=>o.cloud?o.cloud(r):r.abort());const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));p.open=async u=>{await p.goto(at+u);await p.waitForSelector('#ready',{state:'attached'});};
  /* asks again and again from outside: a page that leaves takes its timers with it, those of Playwright too */
  p.till=async(f,x,ms=8000)=>{for(const t=Date.now();Date.now()-t<ms;){if(await p.evaluate(f,x).catch(()=>false))return;await new Promise(k=>setTimeout(k,40));}throw new Error('waited in vain for '+f);};
  /* a visit by a click, through router.js */
  p.click2=async u=>{await p.evaluate(u=>{window.__same=1;const a=document.createElement('a');a.href=u;a.id='__go';a.textContent='go';document.getElementById('app').append(a);a.click();},u);await p.till(u=>location.pathname.replace(/\.html$/,'')===u.replace(/[?#].*$/,'').replace(/\.html$/,'')&&!document.getElementById('__go'),u);};p.set=(k,v)=>p.evaluate(([k,v])=>Q.mem.set(k,v),[k,v]);return p;};
const part=async(name,f)=>{if(only&&!name.includes(only))return;try{await f();}catch(e){yes(name+': runs to its end',false,e.message.split('\n')[0]);}late=()=>0;for(const c of b.contexts())await c.close();};

await part('stopped',async()=>{for(const id of['sums-and-limits','derivatives','ito-lemma','black-scholes','diversification'])for(const how of['open','click2']){const p=await reader();await p.open('/concepts/'+id);const h=await p.evaluate(()=>{const h=[...document.querySelectorAll('.prose h3[id^="s-"]')][3];scrollTo({top:h.getBoundingClientRect().top+scrollY-200,behavior:'instant'});dispatchEvent(new Event('pagehide'));return h.id;});
  yes(`${id}: the place where you stopped is kept`,await p.evaluate(()=>(Q.mem.get('stop',{})||{}).h)===h);await p.open('/about');await p[how]('/concepts/'+id);
  const s=await p.evaluate(()=>({c:document.querySelectorAll('#charts canvas').length,i:document.querySelectorAll('#ctls input,#ctls button,#ctls select').length,b:(document.querySelector('.head .backto')||{}).textContent||''}));yes(`${id}: a second visit (${how==='open'?'direct':'by a click'}) has its chart, its controls and the way back`,s.c>0&&s.i>0&&/^You stopped at/.test(s.b)&&!p.errs.length,JSON.stringify(s)+p.errs);await p.context().close();}});

await b.close();srv.close();console.log(`\n${n-bad} of ${n} passed`);process.exit(bad?1:0);
