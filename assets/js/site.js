/* What every page has around it: the menu, the search box, the footer.
   The search index (assets/js/search-index.js, written by tools/build.mjs) is loaded when somebody first opens the search. */
(function(){
'use strict';
const Q=window.Q,root=()=>document.body.dataset.root||'',$=(s,r=document)=>r.querySelector(s),esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
/* key for "you are here", address, name, what it is */
const MENU=[['Learn',[['c','manual.html','Manual','Every chapter, in the order of the book'],['w','paths/index.html','Paths','The chapters for one goal, in the right order'],['m','map.html','Knowledge map','What each idea is built on, and what it opens'],['t','level-test.html','Level test','Where to start, and what you can skip'],['l','library.html','Library','The books and papers behind it all']]],
 ['Practice',[['s','simulators/index.html','Laboratory','Decide, live with the result, read the debrief'],['3','simulators/index.html#3d','3D experiments','Ideas that a flat picture hides'],['p','puzzles/index.html','Puzzles','Interview questions you can test yourself'],['f','formulas.html','Formulas','One sheet, searchable, printable']]]];
Q.menuList=MENU;
/* the rooms of the laboratory */
Q.labs=[{id:'desk',name:'Trading desk',blurb:'Quote, hedge, buy and sell while the clock runs.'},{id:'risk',name:'Portfolios and risk',blurb:'Decisions that take years to answer.'},{id:'model',name:'Models and data',blurb:'Build it, test it, and find out if you fooled yourself.'},{id:'3d',name:'Experiments in 3D',blurb:'Ideas with three quantities. Turn them, cut them, walk on them.'},{id:'skill',name:'Games of skill',blurb:'Short rounds for a quick head and a cool one.'}];
const GLASS='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>';
Q.menu=cur=>{const r=root(),here=k=>k===cur?' aria-current="true"':'',me=Q.account&&Q.account.session()?'Account':'Sign in';
  return`<header class="hdr"><div class="wrap"><nav class="nav" aria-label="Main"><a class="brand" href="${r}index.html">Stochastica</a>
  <button type="button" class="ask" data-find aria-label="Search the site">${GLASS}<span>Search</span><kbd aria-hidden="true">/</kbd></button>
  <button type="button" class="burger" aria-expanded="false" aria-controls="menu"><span>Menu</span></button>
  <div class="menu" id="menu">${MENU.map(([n,l],i)=>`<div class="drop"><button type="button" aria-expanded="false" aria-controls="pop${i}"${l.some(x=>x[0]===cur)?' data-here':''}>${n}</button><div class="pop" id="pop${i}">${l.map(x=>`<a href="${r}${x[1]}"${here(x[0])}><b>${x[2]}</b><small>${x[3]}</small></a>`).join('')}</div></div>`).join('')}<a class="droid" href="${r}get-app.html"${here('g')}>Android app</a><a class="mine" href="${r}account.html"${here('a')}>${me}</a></div></nav></div></header>`;};
Q.footer=()=>{const r=root();return`<div class="wrap"><footer><div class="fcol">${MENU.map(([n,l])=>`<div><b>${n}</b>${l.map(x=>`<a href="${r}${x[1]}">${x[2]}</a>`).join('')}</div>`).join('')}<div><b>Stochastica</b><a href="${r}get-app.html">Android and iPhone app</a><a href="${r}account.html">Your account</a><a href="${r}privacy.html">Privacy</a></div></div><p>For learning only. Nothing here is investment advice. Simulated data unless a page says otherwise.</p></footer></div>`;};

/* ---- menus: open on hover with a mouse, on click with anything ---- */
if(document.addEventListener&&window.matchMedia){
 const set=(d,v)=>{d.classList.toggle('open',v);d.firstElementChild.setAttribute('aria-expanded',v);},shut=x=>document.querySelectorAll('.drop.open').forEach(d=>d!==x&&set(d,false)),big=()=>matchMedia('(min-width:861px)').matches;let t=0;
 const burger=v=>{const b=$('.burger');if(!b)return;b.setAttribute('aria-expanded',v);document.documentElement.classList.toggle('menuon',v);};
 document.addEventListener('click',e=>{const b=e.target.closest('.drop>button'),g=e.target.closest('.burger');if(g)return burger(g.getAttribute('aria-expanded')!=='true');
   if(b){const d=b.parentElement;if(!big())return;/* a mouse has already opened it by pointing */const v=!d.classList.contains('open')||d._h;d._h=false;shut(d);set(d,v);return;}if(!e.target.closest('.pop'))shut();if(e.target.closest('.menu a'))burger(false);if(e.target.closest('[data-find]')){e.preventDefault();Q.find();}});
 document.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse'||!big()||!e.target.closest)return;const d=e.target.closest('.drop');clearTimeout(t);if(d){if(!d.classList.contains('open')){shut(d);set(d,true);d._h=true;setTimeout(()=>d._h=false,400);}}else if($('.drop.open'))t=setTimeout(shut,220);});
 document.addEventListener('keydown',e=>{const typing=e.target.closest&&e.target.closest('input,textarea,select,[contenteditable]');
   if((e.key==='k'||e.key==='K')&&(e.ctrlKey||e.metaKey)||e.key==='/'&&!typing&&!e.ctrlKey&&!e.metaKey){e.preventDefault();return Q.find();}
   if(e.key==='Escape'){const d=$('.drop.open');if(d){set(d,false);d.firstElementChild.focus();}burger(false);}
   const d=e.target.closest&&e.target.closest('.drop');if(d&&(e.key==='ArrowDown'||e.key==='ArrowUp')){e.preventDefault();if(big())set(d,true);const l=[...d.querySelectorAll('.pop a')],i=l.indexOf(document.activeElement);l[(i+(e.key==='ArrowDown'?1:-1)+l.length)%l.length].focus();}});
 document.addEventListener('focusout',e=>{const d=e.target.closest&&e.target.closest('.drop');if(d&&big()&&!d.contains(e.relatedTarget)&&e.relatedTarget)set(d,false);});}

/* ---- search: pure part, tested in tests/site.test.mjs ---- */
const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'').replace(/[^a-z0-9*+]+/g,' ').trim();
/* what people type, and what the book calls it. The second half is Romanian. */
const SAME={bs:'black scholes',bsm:'black scholes',capm:'capm beta',var:'value at risk',cvar:'value at risk expected shortfall',es:'expected shortfall',pca:'principal components',gbm:'geometric brownian motion',svm:'support vector',hmm:'hidden markov',ols:'linear regression',garch:'volatility clustering',arch:'volatility clustering',lstm:'sequence',rnn:'sequence',nn:'neural networks',ai:'machine learning',ml:'machine learning',mc:'monte carlo',ev:'expected value',dcf:'valuing share',markowitz:'efficient frontier',mpt:'efficient frontier',pde:'finite differences',sde:'differential',heston:'stochastic volatility',vasicek:'short rate',cir:'short rate',iv:'implied volatility',vol:'volatility',stock:'share',stocks:'share',equity:'share',greeks:'greeks',backtesting:'backtest',lasso:'regularization',ridge:'regularization',xgboost:'gradient boosting',kmeans:'clustering',girsanov:'change measure',gaussian:'normal',bell:'normal',
 volatilitate:'volatility',optiuni:'options',optiune:'option',probabilitate:'probability',probabilitati:'probability',risc:'risk',actiuni:'share',actiune:'share',obligatiuni:'bond',obligatiune:'bond',regresie:'regression',derivate:'derivatives',derivata:'derivatives',integrale:'integrals',integrala:'integrals',matrice:'matrices',matrici:'matrices',portofoliu:'portfolio',dobanda:'interest rate',dobanzi:'interest rates',arbitraj:'arbitrage',medie:'mean',media:'mean',varianta:'variance',corelatie:'correlation',covarianta:'covariance',simulare:'simulation',limita:'limits',limite:'limits',logaritm:'logs',logaritmi:'logs',vectori:'vectors',lanturi:'chains',estimare:'estimation',ipoteze:'tests',teste:'tests',bilant:'company accounts',frontiera:'efficient frontier',martingale:'martingales',retele:'networks',neuronale:'neural',jocuri:'game',banca:'bank',credite:'credit',randament:'yield',durata:'duration'};
const own=w=>Object.prototype.hasOwnProperty.call(SAME,w);
const near=(a,b)=>{/* one letter wrong, missing, extra or swapped */const n=a.length,m=b.length;if(Math.abs(n-m)>1)return false;let i=0;while(i<n&&i<m&&a[i]===b[i])i++;return a.slice(i+1)===b.slice(i+1)||a.slice(i)===b.slice(i+1)||a.slice(i+1)===b.slice(i)||a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2);};
const hit=(w,ts)=>{let s=0;for(const t of ts){if(t===w)return 10;if(w.length>3&&(t===w+'s'||w===t+'s')){s=9;continue;}if(t.startsWith(w))s=Math.max(s,w.length>1?7:3);else if(w.length>3&&t.includes(w))s=Math.max(s,4);else if(w.length>3&&near(w,t)||w.length>4&&t.length>w.length&&near(w,t.slice(0,w.length)))s=Math.max(s,3);}return s;};
const BONUS={c:3,s:2,t:2,w:1,p:0,f:-1.5,g:1};
/* list: [type, address, title, line below, more words]. Every word asked for must be somewhere. */
Q.lookup=(list,q,max=24)=>{const p=plain(q);if(!p)return[];const ws=p.split(' '),alt=ws.map(w=>[[w],...(own(w)?[SAME[w].split(' ')]:[])]),all=own(p.replace(/ /g,''))?SAME[p.replace(/ /g,'')]:'';if(all&&ws.length>1)ws.length=0;
  const out=[];for(const e of list){const k=e._k||(e._k=[plain(e[2]).split(' '),plain(e[3]+' '+(e[4]||'')).split(' ')]);let s=0,ok=true;
    for(const a of ws.length?alt:[[all.split(' ')]]){let best=0;a.forEach((v,j)=>{let z=0;for(const w of v){const x=hit(w,k[0]),y=x>=7?0:hit(w,k[1])*.35,b=Math.max(x,y);/* a short form with a known meaning is not the beginning of another word: VaR is not variance */if(!b||!j&&a.length>1&&w.length<5&&b<10){z=0;break;}z+=b/v.length;}best=Math.max(best,j?z*.98:z);});if(!best){ok=false;break;}s+=best;}
    if(!ok)continue;const t=k[0].join(' ').replace(/^the /,'');s=s/(ws.length||1)+(t===p?6:t.startsWith(p)?2:0)+BONUS[e[0]]-k[0].length*.05;out.push([s,e]);}
  return out.sort((a,b)=>b[0]-a[0]).slice(0,max).map(x=>x[1]);};

const KIND={c:'Chapter',f:'Formula',s:'Laboratory',p:'Puzzle',g:'Meaning',w:'Path',t:'Page'};
let dlg=null,list=[],at=0;
const load=()=>new Promise((ok,no)=>{if(Q.found)return ok();const s=document.createElement('script');s.src=root()+'assets/js/search-index.js';s.onload=()=>ok();s.onerror=no;document.head.appendChild(s);});
Q.find=(q='')=>{
  if(!dlg){dlg=document.createElement('dialog');dlg.className='find2';dlg.setAttribute('aria-label','Search');dlg.innerHTML=`<form method="dialog"><label>${GLASS}<input type="search" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="An idea, a formula, a puzzle" aria-label="Search the site" role="combobox" aria-expanded="true" aria-controls="hits"></label><button value="x" aria-label="Close">Close</button></form><div id="hits" role="listbox" aria-label="Results"></div>`;document.body.appendChild(dlg);
    const i=$('input',dlg),h=$('#hits',dlg),mark=()=>{const l=[...h.querySelectorAll('a')];l.forEach((a,j)=>{a.setAttribute('aria-selected',j===at);if(j===at){i.setAttribute('aria-activedescendant',a.id);a.scrollIntoView({block:'nearest'});}});};
    const row=(e,j)=>`<a role="option" id="hit${j}" href="${root()}${e[1]}"><small>${KIND[e[0]]}</small><span><b>${esc(e[2])}</b>${e[3]?`<i>${esc(e[3])}</i>`:''}</span></a>`;
    const show=()=>{const v=i.value;at=0;if(!plain(v)){const a=Q.advise?Q.advise():null;list=[...(a&&a.id?[['c',`concepts/${a.id}.html`,Q.meta(a.id).title,a.why]]:[]),['t','map.html','Knowledge map','See how the ideas depend on each other'],['t','level-test.html','Level test','Where to start, and what you can skip'],['t','simulators/index.html','Laboratory','Decide, live with the result, read the debrief']];h.innerHTML=(a&&a.id?'<p>Next for you, and some places to go</p>':'')+list.map(row).join('');}
      else if(!Q.found){h.innerHTML='<p>Loading</p>';return;}else{list=Q.lookup(Q.found,v);h.innerHTML=list.length?list.map(row).join(''):`<p>Nothing found for “${esc(v)}”. Try one word, or another name for it.</p>`;}mark();};
    dlg._show=show;i.oninput=show;i.onkeydown=e=>{const n=list.length;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();at=(at+(e.key==='ArrowDown'?1:-1)+n)%(n||1);mark();}if(e.key==='Enter'){e.preventDefault();const a=h.querySelectorAll('a')[at];if(a)a.click();}};
    dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('a'))dlg.close();});}
  const i=$('input',dlg);if(!dlg.open)dlg.showModal();i.value=q;i.focus();dlg._show();load().then(()=>dlg.open&&dlg._show()).catch(()=>{$('#hits',dlg).innerHTML='<p>The search could not load. Check the connection and try again.</p>';});};
})();
