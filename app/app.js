/* The phone app around the site: bars, chapter views, home and chapter list. Runs after the page's own scripts are loaded. */
(function(){
'use strict';
Q.chartScale=innerHeight<700?.52:.6;
const R=document.body.dataset.root||'',path=location.pathname.replace(/\/$/,'/index.html'),file=path.split('/').pop(),dir=/\/concepts\//.test(path)?'c':/\/puzzles\//.test(path)?'p':/\/simulators\//.test(path)?'s':/\/paths\//.test(path)?'w':'',idx=file==='index.html';
const I={home:'M4 11l8-7 8 7v9h-5v-6H9v6H4z',learn:'M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z',play:'M4 20V4M4 20h16M7 16l4-6 4 3 5-8',f:'M17 5H7l6 7-6 7h10',you:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6',back:'M15 5l-7 7 7 7',ok:'M5 12.5l4.5 4.5L19 7.5'},ic=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]}"/></svg>`;
const tab=dir==='c'||dir==='w'||file==='manual.html'?1:dir?2:file==='formulas.html'?3:/account|level-test|library|privacy|get-app/.test(file)?4:0;
const el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild;};

/* files made in the page (backup, CSV): the Android shell saves them, a browser does it by itself */
if(window.QLApp){const click=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(this.download&&this.href.startsWith('blob:'))fetch(this.href).then(r=>r.text()).then(t=>QLApp.save(this.download,t));else click.call(this);};}

const last=()=>{const id=Q.mem.get('last',null),all=Q.pages();return id&&all.includes(id)&&!Q.read.has(id)?id:null;};
const next=()=>{const w=Q.path.on(),s=w&&Q.path.next(w);if(s)return s;const all=Q.pages(),t=Q.mem.get('test',null),from=t&&all.includes(t.start)?all.indexOf(t.start):0;return last()||all.slice(from).find(x=>!Q.read.has(x))||all.find(x=>!Q.read.has(x));};

Q.welcome=function(){const m=document.getElementById('app'),V=[['Where a price can go','the range widens with time'],['What protection costs','volatility by strike and expiry'],['What a choice is worth','a call option near its expiry'],['How a machine learns','walking downhill on the error']];
  const day=Math.floor(Date.now()/864e5),open=Q.puzzles.filter(p=>!Q.store.get().includes(p.id)),pz=open.length?open[day%open.length]:null;
  const draw=()=>{const id=next(),all=Q.pages(),k=all.filter(Q.read.has).length,w=id&&Q.where(id);document.getElementById('cards').innerHTML=`${id?`<a class="card" href="concepts/${id}.html"><small>${last()?'Continue':k?'Up next':'Start here'}, chapter ${w.n}</small><h2>${Q.meta(id).title}</h2><p>${Q.meta(id).tease}</p><span class="prog"><i style="--p:${k/all.length*100}%"></i>${k} of ${all.length}</span></a>`:''}
    ${Q.mem.get('test',null)?'':'<a class="card" href="level-test.html"><small>Not sure where to start?</small><h2>Find your level</h2><p>A short test that shows your gaps and the best first chapter.</p></a>'}
    ${pz?`<a class="card" href="puzzles/${pz.id}.html"><small>Puzzle of the day</small><h2>${pz.title||'Think first'}</h2><p>${pz.tease||''}</p></a>`:''}`;};
  m.innerHTML=`<main class="wrap"><div class="sheet"><canvas id="sheet" role="img" aria-label="A turning surface. Drag sideways to rotate it."></canvas></div><span class="cap" id="cap"></span><div id="cards"></div></main>`;
  draw();Q.onsync=draw;const cap=document.getElementById('cap'),show=k=>cap.innerHTML=`<b>${V[k][0]}</b>: ${V[k][1]}.`;show(0);Q.surface(document.getElementById('sheet'),{onpick:show,oy:.06,near:3.5});};

Q.manual=function(){const m=document.getElementById('app'),nx=next(),cur=location.hash.slice(1)||(nx?Q.where(nx).part.id:'');
  const draw=()=>{m.innerHTML=`<main class="wrap">${(w=>`<a class="card" href="paths/${w?w.id+'.html':'index.html'}"><small>${w?'Your path':'Too many chapters?'}</small><h2>${w?w.name:'Choose a path'}</h2><p>${w?`${Q.path.done(w)} of ${Q.path.ids(w).length} chapters understood.`:'The chapters you need for one purpose, in the right order.'}</p></a>`)(Q.path.on())}${Q.parts.map((p,i)=>{const k=p.pages.filter(Q.read.has).length;return`<details class="pt2" id="${p.id}"${p.id===cur?' open':''}><summary><i>${i+1}</i><h2>${p.name}</h2><span class="k">${k?k+' of ':''}${p.pages.length}</span></summary><p class="can">Afterwards you can ${Q.outcomes[p.id]}</p>${p.pages.map(id=>`<a class="row2${id===nx?' next':''}" href="concepts/${id}.html"><i>${Q.where(id).n}</i><span><b>${Q.meta(id).title}</b><small>${Q.meta(id).tease}</small></span>${Q.read.has(id)?ic('ok'):''}</a>`).join('')}</details>`;}).join('')}</main>`;m.querySelectorAll('.pt2').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)history.replaceState(null,'','#'+d.id);}));};
  draw();Q.onsync=draw;if(location.hash){const e=document.getElementById(cur);if(e&&e.getBoundingClientRect().top>innerHeight*.5)e.scrollIntoView();}};

function chapter(){const id=file.replace('.html',''),main=document.querySelector('main'),prose=main.querySelector('.prose'),ex=document.getElementById('ex');Q.mem.set('last',id);
  if(ex){const b=document.createElement('div');b.id='exbox';prose.insertBefore(b,ex);const stop=document.getElementById('reading');while(b.nextSibling&&b.nextSibling!==stop)b.appendChild(b.nextSibling);}
  const side=main.querySelector('.side');if(side){const d=el('<details class="side"><summary>In this chapter</summary></details>'),n=side.querySelector('nav');n.querySelectorAll('a[href="#ex"]').forEach(a=>a.remove());d.appendChild(n);side.replaceWith(d);d.addEventListener('click',e=>{if(e.target.closest('a'))d.open=false;});}
  /* first chart and its controls share a box, so the chart can stay in view exactly as long as the controls do */
  const lab=main.querySelector('.lab'),box=el('<div class="stick"></div>'),c=document.querySelector('#charts .chart');lab.prepend(box);box.append(document.getElementById('warn'),c,document.getElementById('rail'));
  const n=(Q.theories[id].ex||[]).length,sw=el(`<div class="sw" role="group" aria-label="Views"><button data-g="explore">Explore</button><button data-g="theory">Theory</button><button data-g="ex">Exercises ${n}</button></div>`),pos={};main.prepend(sw);
  const go=(v,keep)=>{pos[document.body.dataset.v]=scrollY;document.body.dataset.v=v;sw.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===v));if(!keep)scrollTo(0,pos[v]||0);};
  sw.onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.g);};go(location.hash==='#theory'?'theory':'explore',true);if(location.hash==='#theory')scrollTo(0,0);
  /* the tick in the bar is the button at the end of the page */
  const done=document.getElementById('done'),t=document.querySelector('.abar button'),paint=()=>{const on=Q.read.has(id);t.classList.toggle('on',on);t.setAttribute('aria-pressed',on);};t.onclick=()=>{done.click();paint();};done.addEventListener('click',()=>setTimeout(paint));paint();dispatchEvent(new Event('resize'));}

function bars(){const w=dir==='c'?Q.where(file.replace('.html','')):null,h1=document.querySelector('h1'),up={c:'manual.html'+(w?'#'+w.part.id:''),p:'puzzles/index.html',s:'simulators/index.html',w:idx?'manual.html':'paths/index.html'}[dir],sub=(dir&&(!idx||dir==='w'))||/library|level-test|privacy|get-app/.test(file);
  const name=w?`<small>${w.n}</small>${w.part.name}`:dir==='w'?'Paths':dir&&!idx?(h1?h1.innerHTML:''):['Stochastica','Learn','Practice','Formulas','You'][tab];
  document.body.prepend(el(`<header class="abar${sub?'':' root'}">${sub?`<a href="${R}${up||'account.html'}" aria-label="Back">${ic('back')}</a>`:''}<b>${/privacy/.test(file)?'Privacy':/get-app/.test(file)?'Phone app':/library/.test(file)?'Library':/level/.test(file)?'Level test':name}</b>${w?`<button type="button" aria-label="I understand this chapter">${ic('ok')}</button>`:''}</header>`));
  document.body.append(el(`<nav class="tabs" aria-label="Main">${[['index.html','home','Home'],['manual.html','learn','Learn'],['puzzles/index.html','play','Practice'],['formulas.html','f','Formulas'],['account.html','you','You']].map((t,i)=>`<a href="${R}${t[0]}"${i===tab?' aria-current="page"':''}>${ic(t[1])}${t[2]}</a>`).join('')}</nav>`));
  if((dir==='p'||dir==='s')&&idx){const m=document.querySelector('main');m.prepend(el(`<div class="sw"><a href="../puzzles/index.html"${dir==='p'?' aria-current="page"':''}>Puzzles</a><a href="../simulators/index.html"${dir==='s'?' aria-current="page"':''}>Simulators</a></div>`));}}
const extras=()=>{const a=document.querySelector('.acc');if(a&&!a.querySelector('.more'))a.append(el(`<div class="more"><a class="card" href="level-test.html"><small>Placement</small><h2>Level test</h2></a><a class="card" href="library.html"><small>Books and papers</small><h2>Library</h2></a><a class="card" href="privacy.html"><small>What is stored</small><h2>Privacy</h2></a></div>`));};
document.addEventListener('DOMContentLoaded',()=>{bars();if(dir==='c')chapter();if(file==='account.html'){extras();new MutationObserver(extras).observe(document.getElementById('app'),{childList:true});}});
/* coming back with the back button: show fresh progress */
addEventListener('pageshow',e=>{if(e.persisted&&(tab<2)&&!dir)location.reload();});
if('serviceWorker'in navigator&&!window.QLApp&&isSecureContext)navigator.serviceWorker.register(R+'sw.js').catch(()=>{});
})();
