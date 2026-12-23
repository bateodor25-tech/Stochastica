/* The guide: which chapter needs which, what the reader has, and what to read next.
   The arrows are the "needs" of the chapters (written into index.js by tools/build.mjs), so the map can never disagree with the book.
   Everything that decides is pure and tested in tests/site.test.mjs. */
(function(){
'use strict';
const Q=window.Q,uniq=a=>[...new Set(a)];let G=null;
const graph=Q.graph=()=>{if(G)return G;const ids=Q.pages(),o=()=>Object.create(null),need=o(),open=o(),lv=o(),memo=o(),memd=o();ids.forEach(i=>{need[i]=(Q.meta(i).needs||[]).filter(x=>ids.includes(x));open[i]=[];});ids.forEach(i=>need[i].forEach(k=>open[k].push(i)));
  const below=i=>memo[i]||(memo[i]=new Set(need[i].flatMap(k=>[k,...below(k)]))),above=i=>memd[i]||(memd[i]=new Set(open[i].flatMap(k=>[k,...above(k)])));
  ids.forEach(i=>lv[i]=need[i].length?1+Math.max(...need[i].map(k=>lv[k])):0);/* the order of the book guarantees that lv[k] exists */
  /* arrows that say nothing new are left out of the drawing: a to c, when a to b to c is there */
  const lines=ids.flatMap(i=>need[i].filter(k=>!need[i].some(z=>z!==k&&below(z).has(k))).map(k=>[k,i]));
  return G={ids,need,open,lv,below,above,lines,deep:Math.max(...ids.map(i=>lv[i]))};};

/* What you have: chapters you marked, what the level test says you can skip, and everything under a chapter you marked.
   A question you missed in the test beats a guess, but not your own mark. */
Q.known=(read=Q.read.all(),test=Q.mem.get('test',null))=>{const g=graph(),k=new Set(read.filter(i=>g.need[i])),gap=test&&test.gap||[];const under=new Set([...k].flatMap(i=>[...g.below(i)]));
  if(test&&test.read)Q.parts.forEach(p=>{const l=test.read[p.id];if(l)p.pages.forEach(i=>{if(!l.includes(i))under.add(i);});});under.forEach(i=>{if(!gap.includes(i))k.add(i);});return k;};
/* the shortest honest way to a chapter: everything under it that you do not have, in the order of the book, then the chapter */
Q.wayTo=(id,k=Q.known())=>{const g=graph(),b=g.below(id);return g.ids.filter(i=>(b.has(i)||i===id)&&!k.has(i));};

const T=i=>Q.meta(i).title,and=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' and '+l[l.length-1];
/* {id, why, alt:[{id,why}], all}. st lets the tests put in any reader */
Q.advise=(st={})=>{const g=graph(),read=st.read||Q.read.all(),test='test'in st?st.test:Q.mem.get('test',null),pid='path'in st?st.path:Q.mem.get('path',''),goal='goal'in st?st.goal:Q.mem.get('goal',''),k=Q.known(read,test),gap=test&&test.gap||[],last=read.filter(i=>g.need[i]).slice(-1)[0];
  const ready=g.ids.filter(i=>!k.has(i)&&g.need[i].every(x=>k.has(x)));
  const news=i=>g.open[i].filter(x=>!k.has(x)),opens=i=>{const n=[...g.above(i)].filter(x=>!k.has(x)).length;return n?` ${n===1?'One later chapter leans':n+' later chapters lean'} on it.`:'';};
  const why=i=>gap.includes(i)?'You missed a question on this in the level test, and you have what it needs.'+opens(i):!g.need[i].length?'It needs only school algebra.'+opens(i):last&&g.need[i].includes(last)?`It follows from ${T(last)}, which you just finished.`+opens(i):`You have what it needs: ${and(g.need[i].slice(-2).map(T))}.`+opens(i);
  const score=i=>(gap.includes(i)?4:0)+(last&&g.need[i].includes(last)?2:0)+(last&&Q.where(last).i===Q.where(i).i?.8:0)+Math.min(2,[...g.above(i)].filter(x=>!k.has(x)).length/20)-g.ids.indexOf(i)*.03;
  const sorted=ready.slice().sort((a,b)=>score(b)-score(a)),others=i=>{const seen=new Set([Q.where(i).i]),l=[];for(const x of sorted)if(x!==i&&!seen.has(Q.where(x).i)&&l.length<2){seen.add(Q.where(x).i);l.push({id:x,why:why(x)});}return l;};
  if(k.size>=g.ids.length)return{id:null,why:'',alt:[]};
  const way=pid&&Q.paths.find(p=>p.id===pid);if(way){const l=Q.path.ids(way),i=l.find(x=>!k.has(x));if(i){const miss=g.need[i].filter(x=>!k.has(x)&&!l.includes(x));return{id:i,by:'path',why:`Step ${l.indexOf(i)+1} of ${l.length} on your path, ${way.name}.${miss.length?` It leans on ${and(miss.map(T))}. Open that first if you get stuck.`:''}`,alt:others(i)};}}
  if(goal&&g.need[goal]&&!k.has(goal)){const l=Q.wayTo(goal,k),i=l[0];return{id:i,by:'goal',why:i===goal?'This is the goal you set, and you have everything it needs.':`${l.length} chapters lie between you and your goal, ${T(goal)}. This is the first.`,alt:others(i)};}
  const i=sorted[0];return{id:i,by:gap.includes(i)?'gap':'next',why:why(i),alt:others(i)};};
/* one thing to try your hand at, near what you read last */
Q.practise=(read=Q.read.all(),solved=Q.store.get())=>{for(const i of read.slice().reverse()){const l=(Q.meta(i).use||[]).filter(x=>!(x[0]==='p'&&solved.includes(x[1])));if(l.length){const x=l[(read.length)%l.length];return{href:(x[0]==='p'?'puzzles/':'simulators/')+x[1]+'.html',title:x[2],kind:x[0]==='p'?'Puzzle':'Laboratory',from:i};}}return null;};
/* the box "Next for you", used on the first page, at the end of a chapter and after the test */
Q.nextBox=(up='',o={})=>{const a=Q.advise();if(!a.id)return'<div class="nextbox"><p class="nk">Next for you</p><p>You have understood every chapter. The laboratory and the harder puzzles are yours.</p></div>';const d=Q.practise(),l=i=>`<a class="ref" href="${up}concepts/${i}.html">${Q.where(i).n} ${T(i)}</a>`;
  return`<div class="nextbox"><p class="nk">Next for you</p><a class="nt" href="${up}concepts/${a.id}.html"><span class="num">${Q.where(a.id).n}</span> ${T(a.id)}</a><p>${a.why}</p><p class="row"><a class="btn solid" href="${up}concepts/${a.id}.html">Open the chapter</a><a class="btn" href="${up}map.html#${a.id}">See it on the map</a></p>${a.alt.length||d?`<p class="na">${a.alt.length?`Or go somewhere else: ${a.alt.map(x=>l(x.id)).join(', ')}.`:''}${d?` Or practise: <a class="ref" href="${up}${d.href}">${d.title}</a>.`:''}</p>`:''}</div>`;};

/* ---- the drawing. flat: a small picture with parts as rows. otherwise: the map, read from top to bottom ---- */
const NS='http://www.w3.org/2000/svg';
const curve=(a,b,flat)=>{if(flat){const m=(a.x+b.x)/2;return`M${a.x} ${a.y}C${m} ${a.y} ${m} ${b.y} ${b.x} ${b.y}`;}const d=b.y-a.y,bow=a.x===b.x&&d>70?-Math.min(26,8+d*.03):0;return`M${a.x} ${a.y}C${a.x+bow} ${a.y+d*.45} ${b.x+bow} ${b.y-d*.45} ${b.x} ${b.y}`;};
Q.drawMap=(box,{flat=false,onpick,up=''}={})=>{const g=graph(),el=(t,c)=>{const e=document.createElement(t);e.className=c;return e;};box.classList.add('kmap',flat?'flat':'tall');const svg=document.createElementNS(NS,'svg');svg.setAttribute('aria-hidden','true');box.append(svg);
  const cell={},stack={};g.ids.forEach(i=>{const k=Q.where(i).i+'-'+g.lv[i];cell[i]=(stack[k]=stack[k]||[]).push(i)-1;});const tall=Array.from({length:g.deep+1});
  const node={},pos={};g.ids.forEach(i=>{const a=el('a','kn');a.href=flat?up+'map.html#'+i:'#'+i;a.dataset.id=i;a.innerHTML=`<i></i><span>${T(i)}</span>`;if(flat){a.tabIndex=-1;a.setAttribute('aria-hidden','true');}box.append(a);node[i]=a;});
  const line=g.lines.map(([a,b])=>{const p=document.createElementNS(NS,'path');svg.append(p);return{a,b,p};});let sel=null,aim='';
  const lay=()=>{const W=box.clientWidth;if(!W)return;let H;if(flat){const gut=W<700?26:190,rw=W<700?30:46,sx=(W-gut-14)/(g.deep+.6);H=rw*Q.parts.length;g.ids.forEach(i=>{const w=Q.where(i),n=stack[w.i+'-'+g.lv[i]].length,c=cell[i];pos[i]={x:gut+sx*(g.lv[i]+.3),y:rw*(w.i+.5)+(n>1?(c-(n-1)/2)*Math.min(11,rw/n):0)};node[i].classList.toggle('r',pos[i].x>W-150);});box.style.setProperty('--rw',rw+'px');}
    else{const small=W<760,lw=W/9,gap=small?14:28;box.style.setProperty('--lw',lw+'px');/* a long title takes the room it needs */const hs={};g.ids.forEach(i=>hs[i]=small?36:Math.max(36,node[i].lastChild.offsetHeight+10));let y=small?20:26;
      tall.forEach((_,l)=>{let most=0;Q.parts.forEach((_,j)=>{let h=0;(stack[j+'-'+l]||[]).forEach(i=>{pos[i]={x:Math.round(lw*j+(small?lw/2:9)),y:y+h+(small?0:8)};h+=hs[i];});most=Math.max(most,h);});y+=most+gap;});H=y;}
    box.style.height=H+'px';svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('width',W);svg.setAttribute('height',H);g.ids.forEach(i=>node[i].style.transform=`translate(${pos[i].x}px,${pos[i].y}px)`);line.forEach(l=>l.p.setAttribute('d',curve(pos[l.a],pos[l.b],flat)));};
  /* the goal keeps its mark, and the way to it stays drawn, until it is changed or removed */
  const paint=()=>{const k=Q.known(),nx=Q.advise().id;aim=Q.mem.get('goal','');if(!g.need[aim])aim='';const b=aim?g.below(aim):new Set();line.forEach(l=>l.aim=!!aim&&(l.b===aim||b.has(l.b)));g.ids.forEach(i=>node[i].classList.toggle('goal',i===aim));lay();light(sel);g.ids.forEach(i=>{const s=k.has(i)?'have':g.need[i].every(x=>k.has(x))?'ready':'later';node[i].dataset.s=s;node[i].classList.toggle('nx',i===nx);if(!flat)node[i].setAttribute('aria-label',`${Q.where(i).n} ${T(i)}. ${i===aim?'Your goal. ':''}${s==='have'?'You have this.':s==='ready'?'Ready for you.':'Needs other chapters first.'}`);});};
  const light=i=>{box.classList.toggle('lit',!!i);const b=i?g.below(i):0,a=i?g.above(i):0;g.ids.forEach(x=>{node[x].classList.toggle('dn',!!i&&b.has(x));node[x].classList.toggle('up',!!i&&a.has(x));node[x].classList.toggle('me',x===i);});line.forEach(l=>{const d=i&&(l.b===i||b.has(l.b))&&b.has(l.a),u=i&&(l.a===i||a.has(l.a))&&a.has(l.b);l.p.setAttribute('class',d?'dn':u?'up':l.aim?'aim':'');if(d||u||l.aim)svg.append(l.p);});};
  const pick=i=>{sel=i;light(i);if(onpick)onpick(i);};let mouse=false;
  box.addEventListener('pointerover',e=>{mouse=e.pointerType==='mouse';const a=e.target.closest('.kn');if(mouse&&a&&!sel)light(a.dataset.id);});box.addEventListener('pointerleave',()=>{if(!sel)light(null);});
  box.addEventListener('pointerout',e=>{if(mouse&&!sel&&!(e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest('.kn')))light(null);});
  if(!flat){box.addEventListener('click',e=>{const a=e.target.closest('.kn');if(a){e.preventDefault();pick(a.dataset.id===sel?null:a.dataset.id);}else if(sel)pick(null);});box.addEventListener('focusin',e=>{const a=e.target.closest('.kn');if(a&&!sel&&a.matches(':focus-visible'))light(a.dataset.id);});}
  if('ResizeObserver'in window)new ResizeObserver(lay).observe(box);lay();if(document.fonts)document.fonts.ready.then(lay);paint();return{pick,paint,light,node,get sel(){return sel;}};};

Q.mapPage=function(){const m=document.getElementById('app'),g=graph(),$=x=>document.getElementById(x);
  m.innerHTML=Q.nav('m')+`<main class="wrap mapp"><header class="lead"><h1>Knowledge map</h1><p>Read it from top to bottom: every chapter stands below the ones it needs. Choose a dot, and you see everything it is built on and everything it opens.</p></header>
   <div class="mapbar"><label for="goal">Where do you want to get to?</label><select id="goal"><option value="">Choose your goal</option>${Q.parts.map((p,i)=>`<optgroup label="${i+1} ${p.name}">${p.pages.map(x=>`<option value="${x}">${Q.where(x).n} ${T(x)}</option>`).join('')}</optgroup>`).join('')}</select><p class="key"><span class="k1">You have this</span><span class="k2">Ready for you</span><span class="k3">Needs others first</span></p></div><div id="aims" role="status"></div>
   <div class="lanes" aria-hidden="true">${Q.parts.map((p,i)=>`<span><b>${i+1}</b> <i>${p.name}</i></span>`).join('')}</div><div id="km"></div></main><aside class="mapsheet" id="sheet" aria-live="polite" hidden></aside>`+Q.foot();
  const sh=$('sheet'),link=i=>`<a class="ref" href="concepts/${i}.html">${Q.where(i).n} ${T(i)}</a>`;
  const goalNow=()=>{const i=Q.mem.get('goal','');return g.need[i]?i:'';};
  const bar=()=>{const i=goalNow(),n=i?Q.wayTo(i).length:0;$('goal').value=i;$('aims').innerHTML=i?`<p class="aims"><span>Your goal</span><b>${Q.where(i).n} ${T(i)}</b><i>${n?`${n} chapter${n===1?'':'s'} to go`:'reached'}</i><button type="button" class="link" data-g="show">Show it</button><button type="button" class="link" data-g="drop">Remove goal</button></p>`:'';};
  /* a new goal decides what comes next, so it takes over from a path you followed */
  const setGoal=i=>{Q.mem.set('goal',i);if(i)Q.mem.set('path','');bar();M1.paint();};
  $('aims').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;if(b.dataset.g==='show')go(goalNow(),true);else{setGoal('');if(M1.sel)tell(M1.sel);}};
  const tell=i=>{sh.hidden=!i;document.documentElement.classList.toggle('sheeton',!!i);if(!i){history.replaceState(null,'',location.pathname);return;}history.replaceState(null,'','#'+i);const k=Q.known(),b=g.below(i),way=Q.wayTo(i,k),rest=way.filter(x=>x!==i),op=g.open[i],goal=goalNow()===i;
    sh.innerHTML=`<div class="wrap"><button type="button" class="link" id="shut">Close</button><div class="s1"><h2><span class="num">${Q.where(i).n}</span> ${T(i)}</h2><p>${Q.meta(i).tease}</p><p class="row"><a class="btn solid" href="concepts/${i}.html">Open the chapter</a>${k.has(i)&&!goal?'':`<button type="button" class="btn${goal?' isgoal':''}" id="aim">${goal?'Remove goal':'Make it my goal'}</button>`}</p></div>
     <div class="s2"><h3>${!b.size?'It needs nothing but school algebra':!rest.length?'You have everything it needs':rest.length===b.size?`Learn first: ${b.size===1?'the one chapter':`all ${b.size} chapters`} under it`:`Learn first: ${rest.length} of the ${b.size} chapters under it`}</h3>${rest.length?`<ol tabindex="0" aria-label="Chapters to learn first">${rest.map(x=>`<li>${link(x)}</li>`).join('')}</ol>`:''}</div>
     <div class="s3"><h3>${op.length?'It opens directly':'Nothing later depends on it'}</h3>${op.length?`<ul tabindex="0" aria-label="Chapters it opens">${op.map(x=>`<li>${link(x)}</li>`).join('')}</ul>`:''}</div></div>`;
    $('shut').onclick=()=>M1.pick(null);const a=$('aim');if(a)a.onclick=()=>{setGoal(goal?'':i);tell(i);$('aim')&&$('aim').focus();};};
  const M1=Q.drawMap($('km'),{onpick:tell}),go=(i,move)=>{if(!g.need[i])return;M1.pick(i);if(move){const n=M1.node[i].getBoundingClientRect();scrollTo({top:scrollY+n.top-innerHeight*(innerWidth<760?.27:.36),behavior:'instant'});}};bar();
  $('goal').onchange=e=>{const i=e.target.value;setGoal(i);if(i)go(i,true);else M1.pick(null);};addEventListener('hashchange',()=>go(location.hash.slice(1),true));Q.onsync=()=>{M1.paint();bar();};addEventListener('pageshow',e=>{if(e.persisted)Q.onsync();});addEventListener('keydown',e=>{if(e.key==='Escape'&&M1.sel)M1.pick(null);});
  const h=location.hash.slice(1);if(g.need[h])requestAnimationFrame(()=>go(h,true));};
})();
