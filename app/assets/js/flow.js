/* How the site moves. Small and quiet: a header that gets out of the way, a mark for the section you read, dots for progress.
   Reveals, page changes and the reading line are pure CSS (noir.css, "flow"). Everything is off when the reader prefers less motion. */
(function(){
'use strict';
const Q=window.Q,html=document.documentElement;
Q.calm=()=>!!window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
/* header: leaves while you read on, returns when you turn back */
let y0=0;addEventListener('scroll',()=>{const y=scrollY,d=y-y0;if(Math.abs(d)<6)return;html.classList.toggle('down',d>0&&y>260);html.classList.toggle('off',y>8);y0=y;},{passive:true});
document.addEventListener('focusin',e=>{if(e.target.closest&&e.target.closest('.hdr'))html.classList.remove('down');});
/* one dot for each chapter of a part: filled when understood, ringed when it is the one to read now */
Q.dots=(ids,{up='',now='',links=true}={})=>`<span class="dots">${ids.map(id=>{const w=Q.where(id),t=`${w.n} ${Q.meta(id).title}`,c=`dot${Q.read.has(id)?' on':''}${id===now?' now':''}`;return links?`<a class="${c}" href="${up}concepts/${id}.html" aria-label="${t}" data-tip="${t.replace(/"/g,'&quot;')}"></a>`:`<i class="${c}"></i>`;}).join('')}</span>`;
/* contents beside a long text: mark where you are */
Q.spy=nav=>{if(!nav||!('IntersectionObserver'in window))return;const by={};nav.querySelectorAll('a').forEach(a=>by[a.getAttribute('href').slice(1)]=a);const on=new Set(),order=Object.keys(by),io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?on.add(e.target.id):on.delete(e.target.id));const k=order.filter(i=>on.has(i)).pop();if(k)order.forEach(i=>by[i].classList.toggle('here',i===k));},{rootMargin:'0px 0px -65% 0px'});
  /* a heading counts from where it stands until the next one arrives */
  order.forEach(i=>{const h=document.getElementById(i);if(h)io.observe(h);});};
})();
