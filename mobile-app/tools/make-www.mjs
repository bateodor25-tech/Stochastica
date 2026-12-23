/* Copies the site into mobile-app/www and wraps every page in the app layer.   node mobile-app/tools/make-www.mjs */
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import{fileURLToPath}from'node:url';
const A=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),S=path.join(A,'..'),W=path.join(A,'www');
const list=(d,r='')=>fs.readdirSync(path.join(d,r),{withFileTypes:true}).flatMap(e=>e.isDirectory()?list(d,path.join(r,e.name)):[path.join(r,e.name)]);
const put=(f,b)=>{const p=path.join(W,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,b);};
const files=['assets','concepts','exams','paths','puzzles','simulators'].flatMap(d=>list(S,d)).concat(fs.readdirSync(S).filter(f=>f.endsWith('.html')&&f!=='404.html')).filter(f=>!/assets.(cover|app)|embedded\.css$/.test(f));
for(const f of files){let b=fs.readFileSync(path.join(S,f));if(f.endsWith('.html')){const up=/[\\/]/.test(f)?'../':'';b=b.toString().replace('initial-scale=1"','initial-scale=1, viewport-fit=cover"').replace(/<script>\/\* from a folder[^\n]*\n/,'').replace('</head>',`<link rel="stylesheet" href="${up}app.css">\n<link rel="manifest" href="${up}manifest.webmanifest">\n<link rel="apple-touch-icon" href="${up}icon-180.png">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n</head>`).replace(/<!--text-->[\s\S]*?<!--\/text-->/g,'').replace(/<script type="application\/ld\+json">.*?<\/script>\n/s,'').replace(/<script>(Q\.\w+\()/,`<script src="${up}app.js"></script>\n<script>$1`);
    if(f==='index.html')b=b.replace(/puzzles-count\.js/,'puzzles-app.js');}put(f,b);}
/* lesson videos: pictures and subtitles travel with the app, the films themselves are streamed from the site */
const V0=path.join(S,'video');if(fs.existsSync(V0))for(const f of fs.readdirSync(V0))if(/\.(jpg|js)$/.test(f))put('video/'+f,fs.readFileSync(path.join(V0,f)));
fs.appendFileSync(path.join(W,'assets/js/config.js'),"\nQ.filmHost=Q.site+'video/';\n/* films made after this app was installed */\ntry{Q.moreFilms=JSON.parse(localStorage.getItem('stochastica-films')||'{}');}catch(e){}\nif(navigator.onLine)fetch(Q.filmHost+'films.json').then(r=>r.ok?r.json():null).then(j=>{if(j)localStorage.setItem('stochastica-films',JSON.stringify(j));}).catch(()=>{});\n");
/* the home screen shows a puzzle by name */
const {load}=await import('../../tools/load.mjs');const{Q}=load();put('assets/js/puzzles-app.js','Q.puzzles='+JSON.stringify(Q.puzzles.map(p=>({id:p.id,title:p.title,tease:p.tease})))+';\n'+fs.readFileSync(path.join(S,'assets/js/puzzles-count.js'),'utf8').match(/Q\.simList2=.*/)[0]+'\n');
for(const f of fs.readdirSync(path.join(A,'src')))put(f,fs.readFileSync(path.join(A,'src',f)));
put('manifest.webmanifest',JSON.stringify({name:'Stochastica',short_name:'Stochastica',start_url:'index.html',display:'standalone',background_color:'#000000',theme_color:'#000000',icons:[{src:'icon-192.png',sizes:'192x192',type:'image/png'},{src:'icon-512.png',sizes:'512x512',type:'image/png'},{src:'icon-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'}]}));
const all=list(W).filter(f=>f!=='sw.js').map(f=>f.split(path.sep).join('/')).sort(),v=crypto.createHash('md5');all.forEach(f=>v.update(f).update(fs.readFileSync(path.join(W,f))));
put('sw.js',`/* generated: keeps the whole app on the phone, so it opens without a connection */
const V='ql-${v.digest('hex').slice(0,10)}',F=${JSON.stringify(['./',...all])};
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ql-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));});
`);
console.log(all.length+1,'files in www');
