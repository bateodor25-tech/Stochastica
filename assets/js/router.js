/* From page to page without a new document, the way most large sites do it. The next page is fetched while the old one stays on the screen,
   then its content takes the place of the old content in one step, so the browser never has an empty window to show.
   Every page is still a complete page of its own: a direct visit, a reload, a search engine, the app and a folder on disk never need this file.
   Whatever goes wrong here ends in an ordinary visit to the address.

   A page may listen to window and document, start timers and watch elements as if it were alone. All of that is noted down between
   Q.begin() and the next change, and taken back when the page leaves. Files of the engine and top-level code of page files run once and stay. */
(function(){
'use strict';
const Q=window.Q,html=document.documentElement;
if(!window.fetch||!window.DOMParser||!/^https?:$/.test(location.protocol)||/\/(app|www)\//.test(location.pathname)||location.hostname==='appassets.androidplatform.net')return;

/* the icons are named relative to the first page: from another folder the same words would lead nowhere */
document.querySelectorAll('link[rel~=icon],link[rel=apple-touch-icon]').forEach(l=>{l.href=l.href;});

/* ---- what a page leaves behind ---- */
const clock=window.setTimeout.bind(window);/* a timer that belongs to no page */
let gen=0,page=false;/* code that runs while a file loads belongs to the file, not to the page */const mine=()=>page&&!(document.currentScript&&document.currentScript.src);let heard=[],ticks=[],eyes=[],gl=[];
[window,document,html].forEach(t=>{const add=t.addEventListener;t.addEventListener=function(n,f,o){if(mine())heard.push([t,n,f,o]);return add.call(t,n,f,o);};});
const own=f=>{const g=gen;return typeof f==='function'?function(...a){if(g===gen)return f.apply(this,a);}:f;};
['requestAnimationFrame','setTimeout'].forEach(k=>{const was=window[k].bind(window);window[k]=(f,...a)=>was(own(f),...a);});
{const was=window.setInterval.bind(window);window.setInterval=(f,...a)=>{const i=was(f,...a);if(mine())ticks.push(i);return i;};}
['IntersectionObserver','ResizeObserver','MutationObserver'].forEach(k=>{const C=window[k];if(C)window[k]=class extends C{constructor(...a){super(...a);if(mine())eyes.push(this);}};});
{const p=HTMLCanvasElement.prototype,was=p.getContext;p.getContext=function(k,...a){const c=was.call(this,k,...a);if(c&&/^webgl/.test(k)&&!gl.includes(c))gl.push(c);return c;};}
Q.begin=()=>{page=true;};
const leave=()=>{/* a page that wants to save something when it is left hears it now, as it would from the browser */const bye=new Event('pagehide');heard.filter(([t,n])=>t===window&&n==='pagehide').forEach(([,,f])=>{try{f.call?f.call(window,bye):f.handleEvent(bye);}catch(e){console.warn(e);}});
  gen++;page=false;heard.forEach(([t,n,f,o])=>t.removeEventListener(n,f,o));ticks.forEach(clearInterval);eyes.forEach(e=>e.disconnect());document.querySelectorAll('#app video').forEach(v=>v.pause());
  /* a browser keeps only a few 3D pictures alive at a time */
  gl.forEach(c=>{const x=c.getExtension('WEBGL_lose_context');if(x)x.loseContext();});heard=[];ticks=[];eyes=[];gl=[];Q.onsync=null;if(window.Tip)Tip.hide();document.querySelectorAll('dialog[open]').forEach(d=>d.close());html.classList.remove('down','off','menuon','sheeton');};

/* ---- fetching: starts when the pointer rests on a link, so that a click finds everything ready ---- */
const abs=(s,b)=>new URL(s,b).href,bare=u=>u.origin+u.pathname+u.search,have=new Set([...document.scripts].filter(s=>s.src).map(s=>s.src)),store=new Map(),fail=m=>{throw new Error(m);};
const get=url=>{const k=bare(url),o=store.get(k);if(o&&Date.now()-o.t<3e5)return o.p;
  const stop=window.AbortController?new AbortController():null,late=stop&&clock(()=>stop.abort(),1e4);/* ten seconds without an answer: the browser tries by itself */
  const p=fetch(k,{credentials:'same-origin',signal:stop?stop.signal:undefined}).then(async r=>{if(!r.ok||!/html/.test(r.headers.get('content-type')||''))fail(r.status);const d=new DOMParser().parseFromString(await r.text(),'text/html'),at=r.url||k,call=[...d.querySelectorAll('body script:not([src])')].map(s=>s.textContent.trim()).find(s=>/^Q\.(?!begin|shown)\w+\(/.test(s));if(!call||!d.getElementById('app'))fail('not a page of the site');
    return{at,call,title:d.title,root:d.body.dataset.root||'',css:[...d.querySelectorAll('link[rel=stylesheet]')].map(s=>abs(s.getAttribute('href'),at)),head:['meta[name=description]','link[rel=canonical]','meta[name=robots]'].map(s=>[s,d.querySelector(s)]),files:[...d.querySelectorAll('body script[src]')].map(s=>abs(s.getAttribute('src'),at))};});
  p.catch(()=>store.delete(k)).then(()=>clearTimeout(late));store.set(k,{t:Date.now(),p});return p;};
/* the site was published again while this tab was open: a page made for other versions of the files gets a visit of its own, so that old and new code never meet */
const path=f=>f.split('?')[0],fresh=p=>{const mine=new Map([...have,...[...document.querySelectorAll('link[rel=stylesheet]')].map(l=>l.href)].map(f=>[path(f),f]));if([...p.files,...p.css].some(f=>mine.has(path(f))&&mine.get(path(f))!==f))fail('a newer version of the site');return p;};
const need=p=>p.files.filter(f=>!have.has(f)),early=new Set(),warm=url=>get(url).then(p=>need(p).forEach(f=>{if(early.has(f))return;early.add(f);const l=document.createElement('link');l.rel='prefetch';l.as='script';l.href=f;document.head.append(l);})).catch(()=>{});
/* every file once, also when a second click asks for it while it is still on its way */
const files=new Map(),load=p=>Promise.all(need(p).map(f=>{if(!files.has(f))files.set(f,new Promise((ok,no)=>{const s=document.createElement('script');s.async=false;s.src=f;s.onload=()=>{have.add(f);ok();};s.onerror=()=>{files.delete(f);s.remove();no();};document.head.append(s);}));return files.get(f);}));

/* ---- the line at the top, and the curve when it takes longer ---- */
const bar=document.createElement('div');bar.id='pass';bar.setAttribute('aria-hidden','true');const say=document.createElement('p');say.className='vh';say.setAttribute('role','status');
let slow=0;const start=()=>{bar.className='';void bar.offsetWidth;bar.className='a';clearTimeout(slow);slow=setTimeout(()=>html.classList.add('leave'),700);},stop=()=>{clearTimeout(slow);html.classList.remove('leave');bar.className='b';};

/* ---- the change itself ---- */
const spots=new Map();let turn=0,here=bare(location);
async function go(url,{back=false}={}){const me=++turn;start();
  try{const p=fresh(await get(url));await load(p);if(me!==turn)return;/* another link was clicked meanwhile */
    spots.set(here,scrollY);leave();if(!back)history.pushState(null,'',Q.short?Q.short(url):url.href);here=bare(location);
    document.title=p.title;p.head.forEach(([s,n])=>{const o=document.head.querySelector(s);if(o)o.remove();if(n)document.head.append(document.importNode(n,true));});document.body.dataset.root=p.root;html.classList.add('in');scrollTo({top:0,behavior:'instant'});page=true;(0,eval)(p.call);Q.shown();
    const y=back?spots.get(here):0,h=decodeURIComponent(url.hash.slice(1)),e=h&&document.getElementById(h);if(y)scrollTo({top:y,behavior:'instant'});else if(e&&scrollY<2)e.scrollIntoView({behavior:'instant'});dispatchEvent(new Event('scroll'));
    stop();/* the keyboard and a screen reader go on from the new page: from the place the address names, or from the title. Not when the page itself has already chosen a field */const f=document.activeElement;if(!f||f===document.body||!f.closest('#app')){const t=!y&&e||document.querySelector('#app h1');if(f&&f!==document.body)f.blur();if(t){if(!t.matches('a,button,input,select,textarea,[tabindex]'))t.tabIndex=-1;t.focus({preventScroll:true});say.textContent='';}else say.textContent=p.title.replace(/ \| Stochastica$/,'');}
  }catch(e){if(me!==turn)return;if(e instanceof Error&&e.message&&!/^\d+$/.test(e.message))console.warn('Ordinary visit instead:',e.message);if(back||bare(location)===bare(url))location.reload();else location.href=url.href;}}

const link=e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||a.target&&a.target!=='_self'||a.hasAttribute('download')||a.origin!==location.origin||/\.(?!html$)\w+$|\/app\//.test(a.pathname)||a.pathname===location.pathname&&a.search===location.search)return null;return new URL(a.href);};
Q.travels=e=>!!link(e);
document.addEventListener('click',e=>{if(e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;const u=link(e);if(!u)return;e.preventDefault();go(u);});
let rest=0,on=null;document.addEventListener('pointerover',e=>{const u=link(e);clearTimeout(rest);on=u;if(u&&!(navigator.connection||{}).saveData)rest=setTimeout(()=>{if(on===u)warm(u);},60);});
document.addEventListener('pointerdown',e=>{const u=link(e);if(u&&!e.button)warm(u);});
history.scrollRestoration='manual';addEventListener('popstate',()=>{if(bare(location)===here){/* back on the page that is still shown: whatever was being fetched is not wanted any more */turn++;stop();return;}go(new URL(location.href),{back:true});});
addEventListener('pagehide',()=>{try{sessionStorage.setItem('st-y',JSON.stringify([here,scrollY]));}catch(e){}});
addEventListener('DOMContentLoaded',()=>{document.body.append(bar,say);html.classList.add('routed');
  /* a reload comes back to the same place */try{const[k,y]=JSON.parse(sessionStorage.getItem('st-y')||'[]'),n=performance.getEntriesByType('navigation')[0];if(k===here&&y&&n&&n.type!=='navigate')scrollTo({top:y,behavior:'instant'});}catch(e){}});
})();
