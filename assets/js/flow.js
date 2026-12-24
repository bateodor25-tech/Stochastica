/* How the site moves. Small and quiet: a header that gets out of the way, a mark for the section you read, dots for progress.
   Reveals, page changes and the reading line are pure CSS (noir.css, "flow"). Everything is off when the reader prefers less motion. */
(function(){
'use strict';
const Q=window.Q,html=document.documentElement,MO=window.MutationObserver;/* kept from before router.js: these watch every page */
/* On the web an address has no .html and no index: /manual, /paths/options, /exams/. GitHub Pages serves both forms.
   The files link to each other by their full names, so that everything also works from a folder and in the app; here the links are shortened. */
Q.tidy=h=>{const m=/^([^?#]*)\.html([?#].*)?$/.exec(h||'');if(!m||/^[a-z]+:/i.test(h)||/(^|\/)app\//.test(m[1]))return h;return(/(^|\/)index$/.test(m[1])?m[1].slice(0,-5)||'./':m[1])+(m[2]||'');};
const web=!!location.hostname&&(Q.site||'').includes('//'+location.hostname+'/')&&!location.pathname.startsWith('/app/'),tidy=n=>{if(!web)return;const f=a=>{const h=a.getAttribute('href'),t=Q.tidy(h);if(t!==h)a.setAttribute('href',t);};if(n.matches&&n.matches('a[href]'))f(n);if(n.querySelectorAll)n.querySelectorAll('a[href*=".html"]').forEach(f);};
Q.short=u=>web?u.pathname.replace(/(index)?\.html$/,'')+u.search+u.hash:u.href;
if(web){addEventListener('DOMContentLoaded',()=>new MO(l=>l.forEach(m=>m.addedNodes.forEach(tidy))).observe(document.body,{childList:true,subtree:true}));}
/* what must be finished before a page is seen for the first time. The last line of every page calls Q.shown */
const first=[()=>tidy(document)];Q.before=f=>first.push(f);Q.shown=()=>{first.forEach(f=>f());html.classList.add('here');};
/* "Skip to content" (tools/build.mjs writes it into every page) */
document.addEventListener('click',e=>{if(!e.target.closest||!e.target.closest('.skip'))return;e.preventDefault();const t=document.querySelector('#app h1')||document.querySelector('#app main');if(t){t.tabIndex=-1;t.focus({preventScroll:true});t.scrollIntoView({block:'center',behavior:'instant'});}});
/* one line at the bottom for what the reader must know wherever they are. Each message once a visit */
const told=new Set();Q.tell=(key,html)=>{if(told.has(key)||!document.body)return;told.add(key);const o=document.querySelector('.notice');if(o)o.remove();const n=document.createElement('div');n.className='notice';n.setAttribute('role','alert');n.innerHTML=`<p>${html}</p><button type="button" class="link">Close</button>`;n.querySelector('button').onclick=()=>n.remove();document.body.append(n);};
Q.calm=()=>!!window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
/* header: leaves while you read on, returns when you turn back */
let y0=0;addEventListener('scroll',()=>{const y=scrollY,d=y-y0;if(Math.abs(d)<6)return;html.classList.toggle('down',d>0&&y>260);html.classList.toggle('off',y>8);y0=y;},{passive:true});
/* strips that stick below the header get their veil only while they stick */
const strips=()=>document.querySelectorAll('.jump,.lanes,.exam .clock').forEach(e=>e.classList.toggle('stuck',e.getBoundingClientRect().top<=parseFloat(getComputedStyle(e).top)+1&&scrollY>8));addEventListener('scroll',strips,{passive:true});addEventListener('resize',strips);
/* without router.js (a folder, the app): from the click until the next page is there. A quick page shows nothing; a slow one a line at the top, then the curve (noir.css, "between two pages") */
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(Q.travels||!a||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target==='_blank'||a.hasAttribute('download')||a.origin!==location.origin||/\.(apk|mp4|txt|csv|json)$/.test(a.pathname)||a.pathname===location.pathname&&a.search===location.search)return;html.classList.add('leave');setTimeout(()=>html.classList.remove('leave'),12000);});addEventListener('pageshow',()=>html.classList.remove('leave'));
document.addEventListener('focusin',e=>{if(e.target.closest&&e.target.closest('.hdr'))html.classList.remove('down');});
/* a headline that answers: the letters near the pointer take the colour of what you control, and let go slowly */
Q.glow=h=>{if(!h||!window.matchMedia||!matchMedia('(hover:hover)').matches)return;const say=h.textContent.trim(),words=h.querySelector('span')?[...h.children]:null,cut=w=>[...w].map(x=>`<span class="l">${x}</span>`).join('');h.setAttribute('aria-label',say);if(words)words.forEach(w=>{w.setAttribute('aria-hidden','true');w.innerHTML=cut(w.textContent);});else h.innerHTML=say.split(/\s+/).map(w=>`<span class="w" aria-hidden="true">${cut(w)}</span>`).join(' ');
  const ls=[...h.querySelectorAll('.l')];let at=null,id=0,hot=false,e=null;const place=()=>{const r=h.getBoundingClientRect();at=ls.map(l=>{const q=l.getBoundingClientRect();return[q.left+q.width/2-r.left,q.top+q.height/2-r.top];});at.w=r.width;};
  const go=()=>{id=0;const r=h.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,R=parseFloat(getComputedStyle(h).fontSize)*.95,near=x>-R&&y>-R&&x<r.width+R&&y<r.height+R;if(!near&&!hot)return;if(!at||at.w!==r.width)place();hot=near;ls.forEach((l,i)=>{const d=Math.hypot(at[i][0]-x,(at[i][1]-y)*1.15)/R,v=near?Math.max(0,1-d*d):0;l.classList.toggle('lit',v>.02);l.style.color=v>.02?`color-mix(in srgb,var(--amber) ${Math.round(Math.min(1,v*1.5)*100)}%,var(--ink))`:'';});};
  addEventListener('pointermove',ev=>{if(ev.pointerType!=='mouse')return;e=ev;if(!id)id=requestAnimationFrame(go);},{passive:true});};
/* one dot for each chapter of a part: filled when understood, ringed when it is the one to read now */
Q.dots=(ids,{up='',now='',links=true}={})=>`<span class="dots">${ids.map(id=>{const w=Q.where(id),t=`${w.n} ${Q.meta(id).title}`,c=`dot${Q.read.has(id)?' on':''}${id===now?' now':''}`;return links?`<a class="${c}" href="${up}concepts/${id}.html" aria-label="${t}" data-tip="${t.replace(/"/g,'&quot;')}"></a>`:`<i class="${c}"></i>`;}).join('')}</span>`;
/* contents beside a long text: mark where you are */
Q.spy=nav=>{if(!nav)return;const by=[...nav.querySelectorAll('a')].map(a=>[a,document.getElementById(a.getAttribute('href').slice(1))]).filter(x=>x[1]);let id=0;
  /* the last heading that has passed the upper third of the window, in both directions; none before the first. At the very end of the page the last one in sight */
  const set=()=>{id=0;const line=innerHeight*.35,end=innerHeight+scrollY>=document.documentElement.scrollHeight-2;let k=null;by.forEach(([a,h])=>{const t=h.getBoundingClientRect().top;if(t<(end?innerHeight:line))k=a;});by.forEach(([a])=>{const on=a===k;if(a.classList.contains('here')!==on){a.classList.toggle('here',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current');}});},ask=()=>{if(!id)id=requestAnimationFrame(set);};
  addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);ask();};
/* a formula that is a little too wide becomes a little smaller. What is still too wide can be pushed aside, and its edge fades to say so */
if('ResizeObserver'in window&&'MutationObserver'in window){const edge=e=>e.classList.toggle('toowide',e.scrollWidth-e.clientWidth-e.scrollLeft>2),fit=e=>{const w=e.clientWidth;if(!w||e._w===w&&e._f)return;e._w=w;e.style.fontSize='';const r=w/e.scrollWidth;if(r<.995){const f=parseFloat(getComputedStyle(e).fontSize);e.style.fontSize=(f*Math.max(.76,r*.985)).toFixed(2)+'px';}edge(e);},
  ro=new ResizeObserver(l=>l.forEach(x=>fit(x.target))),seen=n=>{if(n.nodeType!==1)return;const l=[...n.querySelectorAll('.eq,.prose table,.prose pre')];if(n.matches('.eq'))l.push(n);l.forEach(e=>{if(e._e)return;e._e=1;e.addEventListener('scroll',()=>edge(e),{passive:true});if(e.matches('.eq'))ro.observe(e);else new ResizeObserver(()=>edge(e)).observe(e);});};
  Q.before(()=>seen(document.body));addEventListener('DOMContentLoaded',()=>{seen(document.body);new MO(l=>l.forEach(m=>m.addedNodes.forEach(seen))).observe(document.body,{childList:true,subtree:true});if(document.fonts){/* a font arrives when a page first needs it, also long after the first page: measure again then */const all=()=>document.querySelectorAll('.eq').forEach(e=>{e._f=1;e._w=0;fit(e);});document.fonts.ready.then(all);if(document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',all);}});}
})();
