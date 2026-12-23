/* Writes the HTML shells and assets/js/index.js (titles for links). Run after adding or renaming a page:
     node tools/build.mjs
   The site itself needs no build step to run. */
import fs from 'node:fs';import path from 'node:path';import{root,parts,engine,concepts,theory,sims,puzzles,filesOf,load}from'./load.mjs';
const w=load(),{Q}=w,here=f=>fs.existsSync(path.join(root,'assets/js',f));
const plain=s=>s.replace(/<[^>]+>/g,' ').replace(/\$[^$]*\$/g,'').replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g,'$1').replace(/\{\{[^|}]+\|([^}]+)\}\}/g,'$1').replace(/\s+/g,' ').trim(),q=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const SITE=Q.site,dates=JSON.parse(fs.readFileSync(path.join(root,'tools/video/dates.json'),'utf8')),pic=id=>fs.existsSync(path.join(root,`assets/cover/${id}.jpg`))?`assets/cover/${id}.jpg`:'assets/cover/site.jpg',urls=[];
/* The text of a page, for search engines and readers that do not run JavaScript. The page's own script replaces it at once, and until then it is hidden (class js).
   Formulas are MathML here, which is short and needs no fonts. */
const v=load(true),R=v.Q,kt=v.katex.renderToString;v.katex.renderToString=(x,o)=>kt(x,{...o,output:'mathml'}).replace(/<annotation[\s\S]*?<\/annotation>/g,'');
const link=(h,t)=>`<a href="${h}">${t}</a>`,li=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`,menu=up=>`<nav>${[['index.html','Stochastica'],['manual.html','Manual'],['paths/index.html','Paths'],['map.html','Knowledge map'],['simulators/index.html','Laboratory'],['puzzles/index.html','Puzzles'],['formulas.html','Formulas'],['level-test.html','Level test'],['library.html','Library']].map(x=>link(up+x[0],x[1])).join(' ')}</nav>`;
const still=(up,f)=>{v.document.body.dataset.root=up;return`<!--text--><div class="still">${menu(up)}<main>${f(R.T)}</main></div><!--/text-->`;};
/* o: {url, text, image, data (JSON-LD), files, call} */
const page=(up,title,desc,files,call,o={})=>{const url=SITE+(o.url||'').replace(/(^|\/)index\.html$/,'$1'),img=SITE+(o.image||'assets/cover/site.jpg');if(o.url!==undefined&&!o.hide)urls.push(url);desc=desc.length>300?desc.slice(0,desc.lastIndexOf('. ',300)+1)||desc.slice(0,297)+'...':desc;return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${q(title)}</title>
<meta name="description" content="${q(desc)}">
<meta name="theme-color" content="#000000">
${o.hide?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${url}">
<meta property="og:site_name" content="Stochastica">
<meta property="og:type" content="${o.data?'article':'website'}">
<meta property="og:title" content="${q(title.replace(/ \| Stochastica$/,''))}">
<meta property="og:description" content="${q(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">`}
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32'/%3E%3Cpath d='M3 24C10 24 11 7 16 7s6 17 13 17' fill='none' stroke='%23f5b83d' stroke-width='3'/%3E%3C/svg%3E">
<link rel="expect" href="#ready" blocking="render">
<script type="speculationrules">{"prefetch":[{"where":{"and":[{"href_matches":"/*"},{"not":{"href_matches":"/*.(apk|mp4)"}}]},"eagerness":"moderate"}]}</script>
<link rel="stylesheet" href="${up}assets/vendor/vendor.css">
<link rel="stylesheet" href="${up}assets/css/noir.css">
${o.data?`<script type="application/ld+json">${JSON.stringify(o.data).replace(/</g,'\\u003c')}</script>\n`:''}${o.text?`<!--text--><script>document.documentElement.className='js'</script><!--/text-->\n`:''}</head>
<body data-root="${up}">
<div id="app">${o.text||'<noscript>This page draws live charts and needs JavaScript.</noscript>'}</div>
${['../vendor/katex.min.js',...files].map(f=>`<script src="${up}assets/${f.startsWith('../')?f.slice(3):'js/'+f}"></script>`).join('\n')}
<script>${call}</script>
<i id="ready" hidden></i>
</body>
</html>
`;};
const crumbs=l=>({'@type':'BreadcrumbList',itemListElement:l.map((x,i)=>({'@type':'ListItem',position:i+1,name:x[0],item:SITE+x[1]}))}),iso=s=>`PT${Math.floor(s/60)}M${Math.round(s%60)}S`,graph=(...x)=>({'@context':'https://schema.org','@graph':x.filter(Boolean)});
const ttl=id=>{const c=R.concepts.find(c=>c.id===id);return c?c.title:id.replace(/-/g,' ');};
const out=(f,s)=>{fs.mkdirSync(path.dirname(path.join(root,f)),{recursive:true});fs.writeFileSync(path.join(root,f),s);};
const base=[...engine,'index.js'],order=Q.parts.flatMap(p=>p.pages);
/* what to practise after a chapter: a puzzle or two and a simulator that lean on it. An easy puzzle comes first */
const use=id=>[...R.puzzles.filter(p=>(p.links||[]).includes(id)).sort((a,b)=>a.level-b.level).slice(0,3).map(p=>['p',p.id,p.title]),...R.sims.filter(s=>s.links.includes(id)).sort((a,b)=>(b.cat==='3d')-(a.cat==='3d')||a.links.indexOf(id)-b.links.indexOf(id)).slice(0,3).map(s=>['s',s.id,s.title])];
out('assets/js/index.js','/* generated by tools/build.mjs */\nQ.index='+JSON.stringify(order.map(id=>{const c=Q.concepts.find(c=>c.id===id);return{id,title:c?c.title:id.replace(/-/g,' '),tease:c?plain(c.tease):'',needs:(R.theories[id]||{}).needs||[],use:use(id)};}))+';\n');
/* lessons that have a video, with the length in seconds */
const vd=path.join(root,'video'),films=Object.fromEntries((fs.existsSync(vd)?fs.readdirSync(vd):[]).filter(f=>f.endsWith('.js')).map(f=>[f.slice(0,-3),+fs.readFileSync(path.join(vd,f),'utf8').match(/^Q\.cue\('[^']+',([\d.]+)/)[1]]).filter(([id])=>order.includes(id)));
fs.appendFileSync(path.join(root,'assets/js/index.js'),'Q.films='+JSON.stringify(films)+';\n');
if(Object.keys(films).length)fs.writeFileSync(path.join(vd,'films.json'),JSON.stringify(films));
let n=0;const miss=[];
for(const p of Q.parts)for(const id of p.pages){const c=R.concepts.find(c=>c.id===id);if(!c){miss.push(id);continue;}n++;const t=R.theories[id]||{},w=Q.where(id),i=order.indexOf(id),ways=Q.paths.filter(x=>Q.path.ids(x).includes(id));
  const text=still('../',T=>`<p>${link(`../manual.html#${p.id}`,`${w.n} ${p.name}`)}</p><h1>${c.title}</h1><p>${T(c.lede)}</p>${films[id]?`<p>${link(`../video/${id}.mp4`,'Watch the lesson')}, ${Math.round(films[id]/60*10)/10} minutes.</p>`:''}<h2>What to notice</h2>${li(c.see.map(T))}<h2>The formula</h2><p>${v.katex.renderToString(c.tex,{displayMode:true,throwOnError:false})}</p><p>${T(c.where)}</p><h2>Where it breaks</h2><p>${T(c.breaks)}</p><h2>The theory</h2>${T(t.body)}${t.ex?`<h2>Exercises</h2>${t.ex.map((e,k)=>`<h3>Exercise ${k+1}</h3>${T(e[0])}<h4>Solution</h4>${T(e[1])}`).join('')}`:''}${t.read?`<h2>Reading</h2>${li(t.read.map(r=>`${R.cite(r[0])} ${T(r[1]||'')}`))}`:''}<p>${i?`Previous: ${link(order[i-1]+'.html',ttl(order[i-1]))}. `:''}${order[i+1]?`Next: ${link(order[i+1]+'.html',ttl(order[i+1]))}.`:''}</p>${ways.length?`<p>On the paths ${ways.map(x=>link(`../paths/${x.id}.html`,x.name)).join(', ')}.</p>`:''}`);
  const url=`concepts/${id}.html`,desc=plain(c.lede);
  out(url,page('../',`${c.title} | Stochastica`,desc,[...base,...filesOf('concepts',p.id),...filesOf('theory',p.id),...(here(`quiz/${p.id}.js`)?['check.js',`quiz/${p.id}.js`]:[])],`Q.concept('${id}')`,{url,text,image:pic(id),data:graph({'@type':'LearningResource',name:c.title,description:desc,url:SITE+url,image:SITE+pic(id),inLanguage:'en',isAccessibleForFree:true,learningResourceType:'Lesson',educationalLevel:'University',about:p.name,isPartOf:{'@type':'Course',name:'Stochastica',description:'A quant finance manual with live charts, films, full theory and solved exercises.',url:SITE,provider:{'@type':'Organization',name:'Stochastica',url:SITE}}},crumbs([['Manual','manual.html'],[c.title,url]]),films[id]&&dates[id]&&{'@type':'VideoObject',name:c.title,description:desc,thumbnailUrl:[SITE+`video/${id}.jpg`],uploadDate:dates[id]+'T12:00:00+02:00',duration:iso(films[id]),contentUrl:SITE+`video/${id}.mp4`,inLanguage:'en'})}));}
const name=Object.fromEntries([...Q.puzzles,...Q.sims].map(x=>[x.id,x.title]));
for(const p of Q.paths){const ids=Q.path.ids(p),url=`paths/${p.id}.html`,desc=`${p.who} Afterwards you can ${p.gain}`;let k=0;
  out(url,page('../',`${p.name}: a path in ${ids.length} chapters | Stochastica`,desc,base,`Q.pathPage('${p.id}',${JSON.stringify({names:Object.fromEntries([...p.puzzles,...p.sims].map(x=>[x,name[x]])),leans:Q.path.leans(p)})})`,{url,text:still('../',()=>`<h1>${p.name}</h1><p>${desc}</p>${p.stages.map(s=>`<h2>${s[0]}</h2>${li(s[1].map(([x,y])=>`${++k}. ${link(`../concepts/${x}.html`,ttl(x))}. ${y}`))}`).join('')}<h2>Practise</h2>${li([...p.puzzles.map(x=>link(`../puzzles/${x}.html`,name[x])),...p.sims.map(x=>link(`../simulators/${x}.html`,name[x]))])}`),data:graph({'@type':'ItemList',name:p.name,description:desc,itemListElement:ids.map((x,i)=>({'@type':'ListItem',position:i+1,name:ttl(x),url:SITE+`concepts/${x}.html`}))},crumbs([['Paths','paths/'],[p.name,url]]))}));}
out('paths/index.html',page('../','Learning paths in quant finance | Stochastica',`${Q.paths.length} ordered paths through ${order.length} chapters: options, investing, risk, machine learning, the quant interview and more.`,base,'Q.pathList()',{url:'paths/index.html',text:still('../',()=>`<h1>Paths through the manual</h1>${Q.paths.map(p=>`<h2>${link(p.id+'.html',p.name)}</h2><p>${p.who} Afterwards you can ${p.gain}</p>`).join('')}`)}));
/* a simulator page loads only its own file. Files that others lean on name them in `with` */
const fileOf={};for(const f of sims){const x=fs.readFileSync(path.join(root,'assets/js',f),'utf8').match(/Q\.sims\.push\(\{\s*id:'([^']+)'/);if(x)fileOf[x[1]]=f;}
const shared=sims.filter(f=>!Object.values(fileOf).includes(f));
const simFiles=s=>[...shared,...(s.cat==='3d'&&here('stage.js')?['stage.js']:[]),...(s.with||[]).map(k=>fileOf[k]),fileOf[s.id]];
for(const s of R.sims)out(`simulators/${s.id}.html`,page('../',`${s.title}, ${s.cat==='3d'?'a 3D experiment':'a simulator'} | Stochastica`,plain(s.lede),[...base,'pages.js','puzzles-count.js',...simFiles(s)],`Q.sim('${s.id}')`,{url:`simulators/${s.id}.html`,text:still('../',T=>`<h1>${s.title}</h1><p>${T(s.lede)}</p><h2>How to play</h2>${li(s.how.map(T))}<h2>How it works</h2>${T(s.theory)}<p>In the manual: ${s.links.map(k=>link(`../concepts/${k}.html`,ttl(k))).join(', ')}</p>`)}));
out('simulators/index.html',page('../','The laboratory: trading, risk and 3D experiments | Stochastica','Run an options book or a bank, build a portfolio, size your bets, train a model, and turn ideas around in 3D. You decide, the market answers.',[...base,'pages.js','stage.js',...sims],'Q.simList()',{url:'simulators/index.html',text:still('../',()=>`<h1>The laboratory</h1>${li(Q.sims.map(s=>`${link(s.id+'.html',s.title)}. ${s.tease}`))}`)}));
for(const p of R.puzzles)out(`puzzles/${p.id}.html`,page('../',`${p.title}, a quant puzzle | Stochastica`,plain(p.tease).length<70?plain(p.ask):plain(p.tease),[...base,...puzzles],`Q.puzzle('${p.id}')`,{url:`puzzles/${p.id}.html`,text:still('../',T=>`<p>${link('index.html','Puzzles')}</p><h1>${p.title}</h1>${T(p.ask)}<h2>Hints</h2>${li(p.hints.map(T))}<h2>Solution</h2><p>${p.show}</p>${T(p.solve)}${p.wrong?`<h3>Why the tempting answer is wrong</h3>${T(p.wrong)}`:''}${p.more?`<h3>The bigger picture</h3>${T(p.more)}`:''}<p>In the manual: ${(p.links||[]).map(k=>link(`../concepts/${k}.html`,ttl(k))).join(', ')}</p>`)}));
out('puzzles/index.html',page('../','Quant puzzles with live experiments | Stochastica','Probability and quant interview puzzles, each with a picture you can play with, hints and a full solution.',[...base,...puzzles,'pages.js'],'Q.puzzleList()',{url:'puzzles/index.html',text:still('../',()=>`<h1>Quant puzzles you can test yourself</h1>${Q.cats.map(c=>`<h2>${c.name}</h2>${li(Q.puzzles.filter(p=>(p.cat||Q.catOf[p.id])===c.id).map(p=>`${link(p.id+'.html',p.title)}. ${p.tease}`))}`).join('')}`)}));
out('formulas.html',page('','Quant finance formula sheet | Stochastica','Every formula of the manual on one searchable, printable page.',[...base,...theory,'pages.js'],'Q.formulas()',{url:'formulas.html',text:still('',T=>`<h1>Formula sheet</h1>${Q.parts.map(p=>`<h2>${p.name}</h2>${p.pages.map(id=>((R.theories[id]||{}).f||[]).length?`<h3>${link(`concepts/${id}.html`,ttl(id))}</h3>${R.theories[id].f.map(f=>`<p><b>${T(f[0])}</b> ${v.katex.renderToString(f[1],{displayMode:false,throwOnError:false})} ${T(f[2]||'')}</p>`).join('')}`:'').join('')}`).join('')}`)}));
out('library.html',page('','Books and papers on quant finance | Stochastica','The books and papers behind the manual, and which of them are free to read.',[...base,...theory,'pages.js'],'Q.library()',{url:'library.html',text:still('',()=>`<h1>Library</h1>${li(Object.keys(R.lib).map(k=>R.cite(k)))}`)}));
if(here('level-test.js'))out('level-test.html',page('','Find your level | Stochastica','A short adaptive test that shows where to start and what you are missing.',[...base,'level-test.js'],'Q.levelTest()',{url:'level-test.html'}));
const whole=up=>Q.parts.map((p,i)=>`<h2>${i+1} ${p.name}</h2><p>${p.blurb}</p>${li(p.pages.map(id=>`${link(`${up}concepts/${id}.html`,`${Q.where(id).n} ${ttl(id)}`)}. ${plain((R.concepts.find(c=>c.id===id)||{}).tease||'')}`))}`).join('');
out('index.html',page('','Stochastica: learn quant finance with live charts and films',`A free quant finance manual: ${order.length} chapters from the first sum to machine learning, each with a chart you can move, a short film, full theory and solved exercises.`,[...base,'hero.js','puzzles-count.js','pages.js','home.js'],'Q.welcome()',{url:'',text:still('',()=>`<h1>Quant finance, from the first sum to machine learning</h1><p>${order.length} chapters in ${Q.parts.length} parts, each with a chart you can move, a short film, the full theory and exercises with complete solutions.</p><h2>Paths</h2>${li(Q.paths.map(p=>`${link(`paths/${p.id}.html`,p.name)}. ${p.who}`))}${whole('')}`),data:graph({'@type':'WebSite',name:'Stochastica',url:SITE,inLanguage:'en',description:'A free quant finance manual with live charts, films and solved exercises.'})}));
out('assets/js/puzzles-count.js','/* generated by tools/build.mjs: just enough for the welcome page */\nQ.puzzles='+JSON.stringify(Q.puzzles.map(p=>({id:p.id})))+';Q.simList2='+JSON.stringify(Q.sims.map(s=>({id:s.id,title:s.title,tease:plain(s.tease),cat:s.cat||'model',mins:s.mins||10,goal:plain(s.goal||'')})))+';\n');
out('manual.html',page('','The quant finance manual | Stochastica',`${order.length} chapters from first maths to machine learning, each with a live chart.`,[...base,'hero.js',...concepts,'pages.js'],'Q.manual()',{url:'manual.html',text:still('',()=>`<h1>The manual</h1>${whole('')}`)}));
out('map.html',page('','Knowledge map of quant finance | Stochastica',`How ${order.length} ideas of quant finance depend on each other: what each one is built on, and what it opens.`,base,'Q.mapPage()',{url:'map.html',text:still('',()=>`<h1>Knowledge map</h1>${li(order.map(id=>`${link(`concepts/${id}.html`,ttl(id))}${((R.theories[id]||{}).needs||[]).length?`, built on ${R.theories[id].needs.map(k=>link(`concepts/${k}.html`,ttl(k))).join(', ')}`:''}`))}`)}));
/* the search index: [type, address, title, line below, more words]. Loaded when the search is first opened */
{const sym={sigma:'σ',mu:'μ',lambda:'λ',rho:'ρ',beta:'β',alpha:'α',gamma:'γ',Delta:'Δ',Gamma:'Γ',theta:'θ',pi:'π',sqrt:'√',times:'×',approx:'≈',le:'≤',ge:'≥'},bare=x=>String(x||'').replace(/\$([^$]*)\$/g,(m,t)=>t.replace(/\\(text|mathrm|operatorname)\{([^}]*)\}/g,'$2').replace(/\\([a-zA-Z]+)\s?/g,(z,n)=>sym[n]||n).replace(/[\\{}]/g,'')).replace(/<[^>]+>/g,' ').replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g,'$1').replace(/\{\{[^|}]+\|([^}]+)\}\}/g,'$1').replace(/\s+/g,' ').trim(),heads=b=>[...String(b||'').matchAll(/<h[34]>([\s\S]*?)<\/h[34]>/g)].map(m=>bare(m[1])).join(' '),all=order.map(id=>[id,JSON.stringify(R.theories[id]||{})+JSON.stringify(R.concepts.find(c=>c.id===id)||{})]),
 home=k=>{let b=null,n=0;for(const[id,t]of all){const c=t.split(`[[${k}|`).length-1;if(c>n){n=c;b=id;}}return b;};
 const L=[...order.map(id=>['c',`concepts/${id}.html`,ttl(id),plain((R.concepts.find(c=>c.id===id)||{}).tease||''),heads((R.theories[id]||{}).body)+' '+Q.where(id).part.name]),...Q.paths.map(p=>['w',`paths/${p.id}.html`,p.name,p.who]),...R.sims.map(s=>['s',`simulators/${s.id}.html`,s.title,plain(s.tease),plain(s.lede)+' simulator']),...R.puzzles.map(p=>['p',`puzzles/${p.id}.html`,p.title,plain(p.tease)]),
  ...order.flatMap(id=>((R.theories[id]||{}).f||[]).map(f=>['f',`formulas.html#${id}`,bare(f[0]),`Formula in ${Q.where(id).n} ${ttl(id)}`])),...Object.entries(R.gloss).map(([k,g])=>[k,g,home(k)]).filter(x=>x[2]).map(([k,g,h])=>['g',`concepts/${h}.html`,bare(g.t),bare(g.b)]),
  ['t','map.html','Knowledge map','How the ideas depend on each other'],['t','level-test.html','Level test','Where to start, and what you can skip'],['t','simulators/index.html','Laboratory','All simulators and 3D experiments'],['t','puzzles/index.html','Puzzles','Interview questions you can test yourself'],['t','formulas.html','Formula sheet','Every formula, printable'],['t','library.html','Library','Books and papers'],['t','get-app.html','Phone app','Android and iPhone','download apk install mobile'],['t','about.html','Who we are','Teodor Baciu, contact','about author email contact linkedin'],['t','account.html','Your account','Save your progress, sign in']];
 out('assets/js/search-index.js','/* generated by tools/build.mjs */\nQ.found='+JSON.stringify(L)+';\n');}
out('privacy.html',page('','Privacy | Stochastica','What Stochastica stores about you, and how to delete it.',[...base,'info.js'],'Q.privacy()',{url:'privacy.html'}));
out('about.html',page('','Who we are | Stochastica','Who makes Stochastica, why, and how to write to us.',[...base,'info.js'],'Q.about()',{url:'about.html'}));
out('get-app.html',page('','The phone app | Stochastica','Install Stochastica on Android or iPhone.',[...base,'info.js'],'Q.getApp()',{url:'get-app.html'}));
out('account.html',page('','Your account | Stochastica','Save your progress and take it to every device.',[...base,'account.js'],'Q.accountPage()',{hide:true}));
out('404.html',page('/','Not found | Stochastica','This page does not exist.',[...base,'info.js'],'Q.notFound()',{hide:true}));
/* for search engines */
out('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`<url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
out('robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
console.log(`${n} manual pages, ${Q.sims.length} simulators, ${Q.puzzles.length} puzzles`+(miss.length?`\nNot written yet: ${miss.join(', ')}`:''));
