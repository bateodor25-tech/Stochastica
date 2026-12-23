/* How the site moves. Small and quiet: a header that gets out of the way, a mark for the section you read, dots for progress.
   Reveals, page changes and the reading line are pure CSS (noir.css, "flow"). Everything is off when the reader prefers less motion. */
(function(){
'use strict';
const Q=window.Q,html=document.documentElement;
Q.calm=()=>!!window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
/* header: leaves while you read on, returns when you turn back */
let y0=0;addEventListener('scroll',()=>{const y=scrollY,d=y-y0;if(Math.abs(d)<6)return;html.classList.toggle('down',d>0&&y>260);html.classList.toggle('off',y>8);y0=y;},{passive:true});
document.addEventListener('focusin',e=>{if(e.target.closest&&e.target.closest('.hdr'))html.classList.remove('down');});
/* a headline that answers: the letters near the pointer take the colour of what you control, and let go slowly */
Q.glow=h=>{if(!h||!window.matchMedia||!matchMedia('(hover:hover)').matches)return;const say=h.textContent.trim(),words=h.querySelector('span')?[...h.children]:null,cut=w=>[...w].map(x=>`<span class="l">${x}</span>`).join('');h.setAttribute('aria-label',say);if(words)words.forEach(w=>{w.setAttribute('aria-hidden','true');w.innerHTML=cut(w.textContent);});else h.innerHTML=say.split(/\s+/).map(w=>`<span class="w" aria-hidden="true">${cut(w)}</span>`).join(' ');
  const ls=[...h.querySelectorAll('.l')];let at=null,id=0,hot=false,e=null;const place=()=>{const r=h.getBoundingClientRect();at=ls.map(l=>{const q=l.getBoundingClientRect();return[q.left+q.width/2-r.left,q.top+q.height/2-r.top];});at.w=r.width;};
  const go=()=>{id=0;const r=h.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,R=parseFloat(getComputedStyle(h).fontSize)*.95,near=x>-R&&y>-R&&x<r.width+R&&y<r.height+R;if(!near&&!hot)return;if(!at||at.w!==r.width)place();hot=near;ls.forEach((l,i)=>{const d=Math.hypot(at[i][0]-x,(at[i][1]-y)*1.15)/R,v=near?Math.max(0,1-d*d):0;l.classList.toggle('lit',v>.02);l.style.color=v>.02?`color-mix(in srgb,var(--amber) ${Math.round(Math.min(1,v*1.5)*100)}%,var(--ink))`:'';});};
  addEventListener('pointermove',ev=>{if(ev.pointerType!=='mouse')return;e=ev;if(!id)id=requestAnimationFrame(go);},{passive:true});};
/* one dot for each chapter of a part: filled when understood, ringed when it is the one to read now */
Q.dots=(ids,{up='',now='',links=true}={})=>`<span class="dots">${ids.map(id=>{const w=Q.where(id),t=`${w.n} ${Q.meta(id).title}`,c=`dot${Q.read.has(id)?' on':''}${id===now?' now':''}`;return links?`<a class="${c}" href="${up}concepts/${id}.html" aria-label="${t}" data-tip="${t.replace(/"/g,'&quot;')}"></a>`:`<i class="${c}"></i>`;}).join('')}</span>`;
/* contents beside a long text: mark where you are */
Q.spy=nav=>{if(!nav||!('IntersectionObserver'in window))return;const by={};nav.querySelectorAll('a').forEach(a=>by[a.getAttribute('href').slice(1)]=a);const on=new Set(),order=Object.keys(by),io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?on.add(e.target.id):on.delete(e.target.id));const k=order.filter(i=>on.has(i)).pop();if(k)order.forEach(i=>by[i].classList.toggle('here',i===k));},{rootMargin:'0px 0px -65% 0px'});
  /* a heading counts from where it stands until the next one arrives */
  order.forEach(i=>{const h=document.getElementById(i);if(h)io.observe(h);});};
})();
