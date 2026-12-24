/* Page builder. A concept or puzzle is one plain object; this file turns it into a page.
   Text helpers: $...$ and $$...$$ are LaTeX, [[key|label]] is a hover term from glossary.js,
   {{page-id|label}} links to a page of the manual. Write a dollar sign as &#36; */
(function(){
'use strict';
const Q=window.Q={concepts:[],puzzles:[],sims:[],gloss:{},lib:{},theories:{},parts:[],index:[]};
Q.theory=(id,o)=>{Q.theories[id]=o;};
/* a file of assets/ that is fetched only when it is needed, once. Its mark (?v=…) comes from tools/pack.mjs */
const got={};Q.js=f=>got[f]=got[f]||new Promise((ok,no)=>{const s=document.createElement('script');s.src=(document.body.dataset.root||'')+'assets/'+f+(Q.marks[f]?'?v='+Q.marks[f]:'');s.onload=()=>ok();s.onerror=()=>{delete got[f];s.remove();no(new Error('could not load '+f));};document.head.appendChild(s);});
const F=Plot.F,C=Plot.C,root=()=>document.body.dataset.root||'';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tex=(s,d)=>{if(!window.katex)console.error('A formula on a page without KaTeX: '+s);try{return katex.renderToString(s,{displayMode:!!d,throwOnError:false});}catch(e){return'<code>'+esc(s)+'</code>';}};
const T=Q.T=s=>String(s==null?'':s).replace(/\$\$([^$]+)\$\$/g,(m,x)=>'<div class="eq">'+tex(x,true)+'</div>').replace(/\$([^$]+)\$([.,;:!?)]*)/g,(m,x,e)=>e&&x.length<42?`<span class="nw${x.length>18?' w':''}">${tex(x)}${e}</span>`:tex(x)+e).replace(/\{\{([a-z0-9-]+)(?:\|([^}]+))?\}\}/g,(m,k,l)=>`<a class="ref" href="${root()}concepts/${k}.html">${l||Q.meta(k).title}</a>`).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g,(m,k,l)=>`<span class="term" tabindex="0" data-tip="@${k}">${l}</span>`);
const el=(t,a,h)=>{const e=document.createElement(t);for(const k in a||{})k in e&&k!=='list'?e[k]=a[k]:e.setAttribute(k,a[k]);if(h!==undefined)e.innerHTML=h;return e;};

/* ---- tooltips ---- */
const Tip=window.Tip={
  html(t){if(typeof t==='string'&&t[0]==='@')t=Q.gloss[t.slice(1)]||'';if(!t)return'';if(typeof t==='string')return T(t);
    return(t.t?`<div class="h">${T(t.t)}</div>`:'')+(t.b?`<div>${T(t.b)}</div>`:'')+(t.f?tex(t.f,true):'')+(t.s?`<div class="s">${T(t.s)}</div>`:'');},
  box:null,
  show(x,y,h,gap=16){if(!h)return this.hide();const b=this.box||(this.box=document.body.appendChild(el('div',{className:'tip',id:'tip',role:'tooltip'})));if(b._h!==h){b.innerHTML=h;b._h=h;}b.style.display='block';const w=b.offsetWidth,H=b.offsetHeight,vw=innerWidth,vh=innerHeight;let X=x+gap,Y=y+gap;if(X+w>vw-8)X=x-w-gap;if(X<8)X=M.clamp(x-w/2,8,Math.max(8,vw-w-8));if(Y+H>vh-8)Y=y-H-gap;b.style.left=X+'px';b.style.top=Math.max(8,Y)+'px';},
  hide(){if(this.box)this.box.style.display='none';}
};
const tips=new WeakMap();
const bindTip=(e,t)=>{if(t){tips.set(e,t);e.classList.add('term');e.tabIndex=0;e.dataset.tip='';}return e;};
const tipOf=e=>e.dataset.tip?e.dataset.tip:tips.get(e);
document.addEventListener('click',ev=>{const a=ev.target.closest&&ev.target.closest('.side a');if(a){ev.preventDefault();document.getElementById(a.getAttribute('href').slice(1)).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});}});
const near=ev=>ev.target.closest&&ev.target.closest('[data-tip]');
const showEl=e=>{const r=e.getBoundingClientRect();Tip.show(r.left-10,r.bottom-8,Tip.html(tipOf(e)));};
document.addEventListener('pointerover',ev=>{const e=near(ev);if(e)showEl(e);});
document.addEventListener('pointerout',ev=>{if(near(ev))Tip.hide();});
document.addEventListener('focusin',ev=>{const e=near(ev);if(e&&e.matches(':focus-visible'))showEl(e);});
document.addEventListener('focusout',()=>Tip.hide());
document.addEventListener('click',ev=>{const e=near(ev);if(e)showEl(e);});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape')Tip.hide();});
addEventListener('scroll',()=>Tip.hide(),{passive:true});

/* ---- one chart on the page: legend, canvas, hover layer, drag ---- */
class Chart{
  constructor(spec,get,set){this.spec=spec;this.get=get;this.box=el('div',{className:'chart'});this.leg=this.box.appendChild(el('div',{className:'legend'}));const st=this.box.appendChild(el('div',{className:'stage'}));
    this.cv=st.appendChild(el('canvas',{role:'img','aria-label':spec.label||'Interactive chart'}));this.ov=st.appendChild(el('canvas',{'aria-hidden':'true'}));this.g=new Plot(this.cv,{h:Math.max(Math.min(spec.h||430,170),Math.round((spec.h||430)*(Q.chartScale||(innerWidth<640?.8:1))))});this.sig='';
    const pos=ev=>{const r=this.ov.getBoundingClientRect();return[ev.clientX-r.left,ev.clientY-r.top];};let drag=false;
    if(spec.drag){this.ov.style.cursor='ew-resize';const go=ev=>{const[x]=pos(ev);set(spec.drag.k,(spec.drag.f||(v=>v))(this.g.iX(M.clamp(x,this.g.L,this.g.L+this.g.pw))));};
      this.ov.addEventListener('pointerdown',ev=>{drag=true;this.ov.setPointerCapture(ev.pointerId);go(ev);});this.ov.addEventListener('pointermove',ev=>{if(drag)go(ev);});['pointerup','pointercancel'].forEach(n=>this.ov.addEventListener(n,()=>drag=false));}
    this.ov.addEventListener('pointermove',ev=>{const[x,y]=pos(ev);this.last=[x,y,ev.clientX,ev.clientY];this.hover();});this.ov.addEventListener('pointerdown',ev=>{const[x,y]=pos(ev);this.last=[x,y,ev.clientX,ev.clientY];this.hover();});
    this.ov.addEventListener('pointerleave',()=>{this.last=null;this.hover();Tip.hide();});}
  hover(){const g=this.g,o=this.ov,c=o.getContext('2d'),d=g.cv.width/g.W;if(o.width!==g.cv.width||o.height!==g.cv.height){o.width=g.cv.width;o.height=g.cv.height;o.style.height=g.cv.style.height;}c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,g.W,g.H);if(!this.last||!g.a)return;
    const r=g.probe(this.last[0],this.last[1]);if(!r)return Tip.hide();if(r.x!==undefined){c.strokeStyle='#6a6a6a';c.setLineDash([2,3]);c.beginPath();c.moveTo(r.x,g.T);c.lineTo(r.x,g.T+g.ph);c.stroke();c.setLineDash([]);r.marks.forEach(m=>{c.fillStyle='#000';c.beginPath();c.arc(m[0],m[1],5.5,0,7);c.fill();c.fillStyle=m[2];c.beginPath();c.arc(m[0],m[1],3.5,0,7);c.fill();});}
    Tip.show(this.last[2],this.last[3],r.html);}
  draw(...a){const g=this.g.begin();g.H1=null;this.spec.draw(g,...a);const s=JSON.stringify(g.legend.map(l=>[l.name,l.col,l.k]));if(s!==this.sig){this.sig=s;this.leg.innerHTML='';g.legend.forEach(l=>{const k=el('span',{className:'key'},`<i class="${l.k}" style="${l.k==='line'||l.k==='dash'?'border-color':'background'}:${l.col}"></i>`);k.appendChild(bindTip(el('span',{},T(l.name)),l.tip));this.leg.appendChild(k);});if(this.spec.drag)this.leg.appendChild(el('span',{className:'drag'},this.spec.drag.hint||'Drag the chart'));}
    if(this.last)this.hover();}
}

/* ---- controls ---- */
const flat=cs=>cs.flatMap(c=>c.group?c.items:[c]);
const defaults=s=>Object.fromEntries(flat(s.controls||[]).filter(c=>c.k).map(c=>[c.k,c.val]));
Q.defaults=defaults;
function buildControls(box,spec,P,changed){const sync={};
  const one=(c,into)=>{const w=into.appendChild(el('div',{className:'ctl'}));
    if(c.seg){w.appendChild(bindTip(el('label',{},T(c.name)),c.tip));const s=w.appendChild(el('div',{className:'seg',role:'group','aria-label':c.name}));c.seg.forEach(([v,l])=>{const b=s.appendChild(el('button',{type:'button'},T(l)));b.onclick=()=>changed(c.k,v);b._v=v;});sync[c.k]=()=>[...s.children].forEach(b=>b.setAttribute('aria-pressed',b._v===P[c.k]));sync[c.k]();return;}
    const t=w.appendChild(el('div',{className:'top'})),id='c-'+c.k,lb=t.appendChild(bindTip(el('label',{htmlFor:id},T(c.name)),c.tip));lb.tabIndex=c.tip?0:-1;
    const v=t.appendChild(el('input',{className:'val',type:'text',inputMode:'decimal','aria-label':c.name.replace(/[$\\]/g,'')+' value'})),r=w.appendChild(el('input',{type:'range',id}));
    const set=c.set;/* a fixed list of allowed values */r.min=set?0:c.min;r.max=set?set.length-1:c.max;r.step=set?1:c.step;const dec=c.pct?Math.max(0,Math.round(-Math.log10(c.step*100)+.49)):Math.max(0,Math.round(-Math.log10(c.step||1)+.49));
    const show=x=>c.fmt?c.fmt(x):c.pct?(x*100).toFixed(dec)+'%':x.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec});
    sync[c.k]=()=>{const x=P[c.k];r.value=set?set.indexOf(x):x;if(document.activeElement!==v)v.value=show(x);r.setAttribute('aria-valuetext',show(x));r.style.setProperty('--p',((r.value-r.min)/(r.max-r.min)*100)+'%');};
    r.oninput=()=>changed(c.k,set?set[+r.value]:+r.value);v.onchange=()=>{let x=parseFloat(v.value.replace(/[,%\s]/g,'').replace('−','-'));if(isFinite(x)){if(c.pct)x/=100;if(set)x=set.reduce((a,b)=>Math.abs(b-x)<Math.abs(a-x)?b:a);else x=M.clamp(Math.round(x/c.step)*c.step,c.min,c.max);changed(c.k,+x.toFixed(10));}v.blur();sync[c.k]();};v.onfocus=()=>v.select();sync[c.k]();};
  (spec.controls||[]).forEach(c=>{if(c.group){const d=box.appendChild(el('details',{className:'grp',open:!!c.open}));d.appendChild(el('summary',{},c.group));c.items.forEach(i=>one(i,d));}else one(c,box);});
  return()=>Object.values(sync).forEach(f=>f());}
const constrain=(spec,k,v)=>{const c=flat(spec.controls||[]).find(c=>c.k===k);if(!c||c.seg)return v;if(c.set)return c.set.reduce((a,b)=>Math.abs(b-v)<Math.abs(a-v)?b:a);return+M.clamp(Math.round(v/c.step)*c.step,c.min,c.max).toFixed(10);};

function readHash(spec,P){try{new URLSearchParams(location.hash.slice(1)).forEach((v,k)=>{if(k in P)P[k]=typeof P[k]==='number'?constrain(spec,k,+v||0):v;});flat(spec.controls||[]).forEach(c=>{if(c.seg&&!c.seg.some(s=>s[0]===P[c.k]))P[c.k]=c.val;});}catch(e){}}
let hashT;const writeHash=(D,P)=>{clearTimeout(hashT);hashT=setTimeout(()=>{const u=new URLSearchParams();for(const k in P)if(P[k]!==D[k])u.set(k,P[k]);const s=u.toString();try{history.replaceState(null,'',s?'#'+s:location.pathname+location.search);}catch(e){}},250);};

function renderStats(dl,list){const sig=list.map(s=>s.l+(s.hot?1:0)).join('|');if(dl._s!==sig){dl._s=sig;dl.innerHTML='';list.forEach(s=>{const d=dl.appendChild(el('div',{className:s.hot?'hot':''})),t=d.appendChild(el('dt'));t.appendChild(bindTip(el('span',{},T(s.l)),s.tip));d.appendChild(el('dd'));});}
  list.forEach((s,i)=>{const d=dl.children[i].lastChild;if(d.textContent!==s.v)d.textContent=s.v;});}

const nav=c=>Q.menu(c);/* site.js */
const foot=()=>Q.footer();
function pager(list,i,dir){const a=list[i-1],b=list[i+1];const n=x=>{const w=Q.where(x.id);return w?w.n+' ':'';};return`<nav class="pager" aria-label="More">${a?`<a href="${a.id}.html"><small>Previous ${n(a)}</small>${a.title}</a>`:''}${b?`<a href="${b.id}.html"><small>Next ${n(b)}</small>${b.title}</a>`:`<a href="${dir}"><small>Finished</small>Back to the list</a>`}</nav>`;}

/* ---- progress ---- */
const mem={get:(k,d)=>Q.mem.get(k,d),set:(k,v)=>Q.mem.set(k,v)};/* cloud.js */
Q.read={all:()=>mem.get('read',[]),has:id=>mem.get('read',[]).includes(id),toggle(id){const a=mem.get('read',[]),i=a.indexOf(id);i<0?a.push(id):a.splice(i,1);mem.set('read',a);return i<0;}};
Q.pages=()=>Q.parts.flatMap(p=>p.pages);

/* ---- the theory of a page: prose, exercises with full solutions, reading ---- */
Q.cite=k=>{const b=Q.lib[k];return b?`${b.a} (${b.y}). ${b.url?`<a class="ref" href="${b.url}" rel="noopener">${b.t}</a>`:`<cite>${b.t}</cite>`}${/\.$/.test(b.t)?'':'.'} ${b.p}.${b.free?' Free online.':''}`:k;};
function theory(t,id){if(!t)return'';let n=0;const hs=Q.headsOf(t.body),heads=[],body=T(t.body).replace(/<h3>([\s\S]*?)<\/h3>/g,(m,h)=>{const x=hs[n++];heads.push([x.k,h]);return`<h3 id="${x.k}" data-t="${esc(x.t)}">${h}</h3>`;});if(t.ex)heads.push(['ex','Exercises']);if(t.read)heads.push(['reading','Reading']);
  return`<section class="theory" id="theory"><div class="side"><h2>The theory</h2><nav aria-label="Sections">${heads.map(h=>`<a href="#${h[0]}">${h[1]}</a>`).join('')}</nav></div><article class="prose">${t.thread?`<p class="thread">${t.thread}</p>`:''}${body}
   ${t.ex?`<h3 id="ex">Exercises</h3><p class="dim">Work each one out on paper first. Take a hint before you take the solution.</p>${Q.exercises(id,t.ex,T)}`:''}
   ${t.read?`<h3 id="reading">Reading</h3><ul class="reads">${t.read.map(r=>`<li>${Q.cite(r[0])}${r[1]?` <b>${T(r[1])}.</b>`:''}${r[2]?` ${T(r[2])}`:''}</li>`).join('')}</ul>`:''}</article></section>`;}

/* ---- concept page ---- */
Q.order=()=>Q.pages().map(id=>Q.concepts.find(c=>c.id===id)).filter(Boolean);
/* ---- lesson video: one quiet row above the chart, the player opens in place ----
   video/<id>.mp4, .jpg and .js (length and subtitles) are made by tools/video. Subtitles come from the script, so they also work from file://. */
Q.filmOf=id=>(Q.moreFilms||{})[id]||(Q.films||{})[id];Q.cue=(id,s,list)=>{Q.cues=Q.cues||{};Q.cues[id]=list;};
const mmss=s=>Math.floor(s/60)+':'+String(Math.round(s%60)).padStart(2,'0'),filmRow=id=>{const s=Q.filmOf(id);return s?`<section class="film" id="film"><button type="button" class="filmgo"><span class="shot"><img src="${root()}video/${id}.webp"${Q.filmHost?` onerror="this.onerror=null;this.src='${Q.filmHost}${id}.webp'"`:''} alt="" width="640" height="360" loading="lazy" decoding="async"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L19 12z"/></svg></span><span><b>Watch the lesson</b><small>${mmss(s)}, with subtitles</small></span></button><div class="screen" hidden></div></section>`:'';};
const filmOn=id=>{const f=document.getElementById('film');if(!f)return;const b=f.querySelector('.filmgo'),x=f.querySelector('.screen'),base=root()+'video/';
  b.onclick=()=>{b.hidden=true;x.hidden=false;x.innerHTML=`<video playsinline preload="auto" poster="${base+id}.webp" src="${(Q.filmHost||base)+id}.mp4"></video><p class="cap" aria-hidden="true"></p><p><button type="button" class="link">Close the video</button><span role="status"></span></p>`;
    const v=x.querySelector('video'),t=v.addTextTrack('subtitles','English','en');t.mode='hidden';/* shown under the picture, never over it; the player's own menu can still put them on the picture */
    t.oncuechange=()=>{const q=t.activeCues&&t.activeCues[0];x.querySelector('.cap').textContent=q&&t.mode!=='showing'?q.text:'';};const put=()=>(Q.cues[id]||[]).forEach(c=>t.addCue(new VTTCue(c[0],c[1],c[2])));
    if(Q.cues&&Q.cues[id])put();else{/* the app may be older than the film: the subtitles come from where the film comes from, and from the app only when that fails */const get=l=>{if(!l.length)return;const s=el('script',{src:l[0]+id+'.js'});s.onload=put;s.onerror=()=>get(l.slice(1));document.head.appendChild(s);};get(Q.filmHost?[Q.filmHost,base]:[base]);}
    v.onerror=()=>{x.querySelector('span').textContent='The video could not load. Check your connection and try again.';};
    x.querySelector('.link').onclick=()=>{v.pause();x.innerHTML='';x.hidden=true;b.hidden=false;b.focus();};Q.player(v,{track:t,cap:x.querySelector('.cap')});const p=v.play();if(p)p.catch(()=>{});v.focus();};};
Q.concept=function(id){const list=Q.pages().map(Q.meta),i=list.findIndex(c=>c.id===id),s=Q.concepts.find(c=>c.id===id),w=Q.where(id),t=Q.theories[id],D={...defaults(s),seed:s.seed||1},P={...D};readHash(s,P);
  const m=document.getElementById('app');m.innerHTML=nav('c')+`<div class="readline" aria-hidden="true"></div><main class="wrap"><header class="head"><a class="crumb" href="${root()}manual.html#${w.part.id}">${w.n} ${w.part.name}</a>${Q.path.crumb(id)}<h1>${s.title}</h1><div><p>${T(s.lede)}</p>${Q.also([['Builds on',(t&&t.needs||[]).map(k=>`<a class="ref" href="${k}.html">${Q.meta(k).title}</a>`)],['On the map',[`<a class="ref" href="${root()}map.html#${id}">Where this chapter stands</a>`]]])}</div></header>
   ${filmRow(id)}<div class="lab"><div id="main"><div id="warn" class="warn" role="status" hidden></div><div id="charts"></div><dl class="stats" id="stats"></dl><div class="util" id="util"></div></div><aside id="rail" aria-label="Controls"><div id="ctls"></div><div class="tries"><h2>Try this</h2><div id="tries"></div></div>${(l=>l.length?`<div class="further"><h2>In the laboratory</h2>${l.map(x=>`<a href="${root()}simulators/${x[1]}.html">${x[2]}${/-3d$/.test(x[1])?', in 3D':''}</a>`).join('')}</div>`:'')((Q.meta(id).use||[]).filter(x=>x[0]==='s'))}</aside></div>
   <div class="read"><section><h2>What to notice</h2><ul>${s.see.map(x=>`<li>${T(x)}</li>`).join('')}</ul></section><section><h2>The formula</h2><div class="eq">${tex(s.tex,true)}</div><p class="where">${T(s.where)}</p></section><section><h2>Where it breaks</h2><p>${T(s.breaks)}</p></section></div>
   ${theory(t&&{...t,thread:(Q.bridge[s.id]||[])[0]},id)}<p class="src">Sources for the chart: ${T(s.src)}</p><section class="qz" id="check"></section><div class="fin"><button class="btn" id="done" type="button"></button><span id="doneNote"></span></div><p class="join1" id="join1" hidden>This is saved in this browser only. <a class="ref" href="${root()}account.html">With a free account</a> it is on every device you use.</p><div id="nextUp" hidden></div>${Q.bridge[s.id]&&!Q.path.go(id)?`<p class="thread on"><b>${i<list.length-1?'What comes next':'The end of the manual'}</b>${Q.bridge[s.id][1]}</p>`:''}${Q.path.go(id)}${pager(list,i,root()+'manual.html')}</main>`+foot();
  const db=document.getElementById('done'),paint=()=>{const on=Q.read.has(id);db.textContent=on?'Understood. Undo':'I understand this page';db.classList.toggle('solid',!on);const k=w.part.pages.filter(Q.read.has).length;document.getElementById('doneNote').innerHTML=Q.dots(w.part.pages,{now:id,links:false})+`${k} of ${w.part.pages.length} done in ${w.part.name}`;m.querySelector('.pager').classList.toggle('ready',on);document.getElementById('join1').hidden=!on||!Q.account.on()||!!Q.account.session();const nb=document.getElementById('nextUp');nb.hidden=!on;nb.innerHTML=on?Q.nextBox(root())+(k===w.part.pages.length?Q.examLine(w.part.id,root()):''):'';};db.onclick=()=>{Q.read.toggle(id);paint();const o=m.querySelector('#doneNote .dot.now');if(o&&Q.read.has(id))o.classList.add('fresh');};paint();if(Q.askThree)Q.askThree(id,document.getElementById('check'),n=>{if(n===3&&!Q.read.has(id))db.click();});filmOn(id);Q.spy(m.querySelector('.theory .side nav'));Q.studyOn(id,m);
  const $=x=>document.getElementById(x);let sync,S,q=false,gl=0,cost=0;
  const changed=(k,v)=>{cancelAnimationFrame(gl);gl=0;v=k==='seed'?v:constrain(s,k,v);if(P[k]===v)return sync();P[k]=v;mark(null);upd();};
  const upd=()=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;run();});};
  /* a preset does not jump: the numbers travel, so you see what the change does. Heavy pages jump. */
  const glide=to=>{cancelAnimationFrame(gl);gl=0;const a={...P},fl=flat(s.controls||[]),ks=Object.keys(to).filter(k=>{const c=fl.find(c=>c.k===k);return c&&!c.seg&&!c.set&&a[k]!==to[k];});Object.assign(P,to);if(Q.calm()||cost>13||!ks.length){sync();upd();return;}
    ks.forEach(k=>P[k]=a[k]);let t0=0;const step=t=>{t0=t0||t;const u=Math.min(1,(t-t0)/560),e=1-Math.pow(1-u,3);ks.forEach(k=>P[k]=u<1&&!(S&&S.blocked)?constrain(s,k,a[k]+(to[k]-a[k])*e):to[k]);gl=u<1&&!(S&&S.blocked)?requestAnimationFrame(step):0;upd();};gl=requestAnimationFrame(step);};
  const charts=s.charts.map(c=>{const x=new Chart(c,()=>P,changed);$('charts').appendChild(x.box);return x;});
  const mark=b=>[...$('tries').querySelectorAll('.t')].forEach(t=>{const on=t===b;t.classList.toggle('on',on);t.setAttribute('aria-expanded',on);t.nextSibling.hidden=!on;});
  s.tries.forEach(t=>{const b=$('tries').appendChild(el('button',{type:'button',className:'t'},T(t[0])));$('tries').appendChild(el('p',{className:'say',hidden:true},T(t[1])));b.onclick=()=>{glide({...D,seed:P.seed,...t[2]});mark(b);};});
  const util=(l,f)=>{const b=$('util').appendChild(el('button',{type:'button',className:'link'},l));b.onclick=f;};
  if(s.random)util('New random sample',()=>{P.seed++;upd();});util('Reset',()=>{glide(D);mark(null);});util('Download data (CSV)',()=>csv());
  sync=buildControls($('ctls'),s,P,changed);
  function run(){const t0=performance.now();draw();cost=cost*.6+(performance.now()-t0)*.4;}
  function draw(){sync();writeHash(D,P);S=s.compute?s.compute(P):{};const w=$('warn');if(S.warn){w.hidden=false;w.innerHTML=`<p>${T(S.warn.msg)}</p>`;(S.warn.fix||[]).forEach(f=>{const b=w.appendChild(el('button',{type:'button',className:'btn'},f[0]));b.onclick=()=>{Object.assign(P,f[1]);sync();upd();};});}else w.hidden=true;
    if(S.blocked){charts.forEach(c=>{const g=c.g.begin();c.leg.innerHTML='';c.sig='';g.axes({x:[0,1],y:[0,1],bare:true});g.txt(.5,.5,'No chart: these inputs cannot exist together',{al:'center',c:'grey',size:15});});$('stats').innerHTML='';$('stats')._s='';return;}
    charts.forEach(c=>c.draw(P,S));renderStats($('stats'),s.stats(P,S));}
  function csv(){let r;if(s.csv)r=s.csv(P,S);else{r=['chart,series,x,y'];charts.forEach((c,i)=>c.g.series.forEach(z=>z.xs.forEach((x,j)=>r.push([i+1,'"'+z.name.replace(/"/g,'')+'"',+(+x).toPrecision(8),isFinite(z.ys[j])?+z.ys[j].toPrecision(8):''].join(',')))));}
    const a=el('a',{href:URL.createObjectURL(new Blob([r.join('\n')],{type:'text/csv'})),download:s.id+'.csv'});a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
  run();let W=innerWidth;addEventListener('resize',()=>{if(innerWidth!==W){W=innerWidth;upd();}});addEventListener('hashchange',()=>{if(!location.hash.includes('='))return;Object.assign(P,D);readHash(s,P);upd();});if(document.fonts)document.fonts.ready.then(upd);
};

/* ---- puzzle page ---- */
const store={get:()=>mem.get('solved',[]),add(id){const a=this.get();if(!a.includes(id))mem.set('solved',[...a,id]);}};
Q.level=['','Warm-up','Interview','Hard'];
/* 0.25, 1/4, 25%, and the comma both ways: 1,000 and 12,50,000 are groups of digits, 0,667 and 1.234,5 have a decimal comma */
const num=t=>{let s=t.replace(/^[+-]/,'');if(/^[1-9]\d{0,2}(,\d{2,3})*,\d{3}(\.\d*)?$/.test(s))s=s.replace(/,/g,'');else if(/^[1-9]\d{0,2}(\.\d{3})+,\d+$/.test(s))s=s.replace(/\./g,'').replace(',','.');else if(/^\d*,\d+$/.test(s))s=s.replace(',','.');return/^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s)?(t[0]==='-'?-1:1)*parseFloat(s):NaN;};
Q.parse=t=>{t=t.replace(/[\s$]/g,'').replace('−','-');const m=t.split('/');return m.length===2?num(m[0])/num(m[1]):m.length>2?NaN:t.endsWith('%')?num(t.slice(0,-1))/100:num(t);};
Q.right=(p,v)=>{const ok=x=>Math.abs(x-p.answer)<=p.tol+1e-9;return ok(v)||(p.prob&&v>1&&ok(v/100));};
Q.fresh=(p,P,seed)=>{const st={n:0,sum:0,log:[],r:M.rng(seed)};if(p.init)p.init(P,st);return st;};
Q.run=(p,P,st,k)=>{for(let i=0;i<k;i++){st.n++;st.sum+=p.trial(st.r,P,st);const n=st.n;if(n<60||n%Math.ceil(n/120)===0)st.log.push([n,st.sum/n]);}st.log.push([st.n,st.sum/st.n]);};
Q.puzzle=function(id){const shelf=x=>x.cat||Q.catOf[x.id],list=Q.cats.flatMap(c=>Q.list.puzzles.filter(x=>x.cat===c.id).sort((a,b)=>a.level-b.level)),i=list.findIndex(c=>c.id===id),p=Q.puzzles.find(p=>p.id===id),P=defaults(p);let st=Q.fresh(p,P,Date.now()%1e6),open=false,h=0;
  const m=document.getElementById('app');m.innerHTML=nav('p')+`<main class="wrap"><header class="head" style="grid-template-columns:1fr"><a class="crumb" href="index.html#${shelf(p)}">${Q.cats.find(c=>c.id===shelf(p)).name}, ${Q.level[p.level].toLowerCase()}</a><h1>${p.title}</h1></header>
   <div class="puz"><div><div class="ask">${T(p.ask)}</div><form class="answer" id="f"><input id="a" autocomplete="off" aria-label="Your answer" placeholder="${p.ph||'Your answer, like 0.25 or 1/4'}"><button class="btn solid">Check</button></form><div class="verdict" id="v" role="status"></div><div class="row"><button class="btn" id="h" type="button">Show a hint</button><button class="btn" id="s" type="button">Show the solution</button></div><div id="hs"></div></div>
   <div><div id="charts"></div>${p.trial?`<div class="row" style="align-items:center;margin-top:0"><button class="btn" data-n="1" type="button">Run once</button><button class="btn" data-n="100" type="button">Run 100</button><button class="btn" data-n="10000" type="button">Run 10,000</button><button class="link" id="z" type="button">Clear</button></div><p id="cnt" style="color:var(--mut);margin:10px 0 18px"></p>`:''}<div id="ctls"></div><div id="avg"></div></div></div>
   <section class="solution" id="sol" hidden><div><h2>Solution</h2><div class="big">${p.show}</div></div><div class="prose">${T(p.solve)}${p.wrong?`<h3>Why the tempting answer is wrong</h3>${T(p.wrong)}`:''}${p.more?`<h3>The bigger picture</h3>${T(p.more)}`:''}${Q.also([['In the manual',(p.links||[]).map(k=>`<a class="ref" href="../concepts/${k}.html">${Q.meta(k).title}</a>`)]])}</div></section>${pager(list,i,'index.html')}</main>`+foot();
  const $=x=>document.getElementById(x),specs=[{h:p.h||380,label:p.alt,draw:p.draw,drag:p.drag}];
  if(p.trial)specs.push({h:190,label:'Running average of the experiment',draw(g){const n=Math.max(st.n,10),ys=st.log.map(l=>l[1]),r=p.range||[0,1];g.axes({x:[1,n],y:r,xlog:true,xl:'Runs',yl:p.avg||'Share of wins',yf:p.yf||'num'});if(open)g.hl(p.exact?p.exact(P):p.answer,{c:'amber',label:'Exact value',dash:true});if(st.n)g.line(st.log.map(l=>l[0]),ys,{name:'Running average'});else g.txt(Math.sqrt(n),r[0]+(r[1]-r[0])*.62,'Run the experiment to see the average settle',{al:'center',c:'grey'});}});
  const changed=(k,v)=>{v=constrain(p,k,v);if(P[k]===v)return;P[k]=v;st=Q.fresh(p,P,Date.now()%1e6);draw();};
  const charts=specs.map((c,j)=>{const x=new Chart(c,()=>P,changed);$(j?'avg':'charts').appendChild(x.box);return x;}),sync=buildControls($('ctls'),p,P,changed);
  function draw(){sync();charts.forEach(c=>c.draw(P,st,open));if(p.trial)$('cnt').textContent=st.n?`${st.n.toLocaleString('en-US')} runs. ${p.avg||'Share of wins'}: ${(st.sum/st.n).toFixed(p.dp||4)}`:'Commit to an answer first, then let the experiment argue with you.';}
  const reveal=()=>{open=true;$('sol').hidden=false;$('s').textContent='Solution shown below';$('s').disabled=true;draw();};
  $('f').onsubmit=e=>{e.preventDefault();const x=Q.parse($('a').value),v=$('v');v.className='verdict';if(!isFinite(x)){v.textContent='Enter a number, a fraction or a percentage.';return;}if(Q.right(p,x)){v.className='verdict ok';v.textContent='Correct. The reasoning is below.';store.add(p.id);reveal();}else v.textContent=x>1&&p.prob&&!/%/.test($('a').value)&&x<=100?'Not that. (Read as a percentage.) Try again or take a hint.':'Not that. Try again or take a hint.';};
  $('h').onclick=()=>{$('hs').appendChild(el('p',{className:'hint'},T(p.hints[h++])));if(h>=p.hints.length)$('h').disabled=true;$('h').textContent=h>=p.hints.length?'No more hints':'Show another hint';};
  $('s').onclick=()=>{reveal();$('sol').scrollIntoView({behavior:'smooth',block:'nearest'});};
  m.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{Q.run(p,P,st,+b.dataset.n);draw();});if($('z'))$('z').onclick=()=>{st=Q.fresh(p,P,Date.now()%1e6);draw();};
  draw();let W=innerWidth;addEventListener('resize',()=>{if(innerWidth!==W){W=innerWidth;draw();}});if(document.fonts)document.fonts.ready.then(draw);
};

Object.assign(Q,{ui:{el,T,tex,Chart,Tip,controls:buildControls,stats:renderStats,bindTip,defaults,constrain,F},nav,foot,pager,store});
})();
