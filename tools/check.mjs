/* Content checks. node tools/check.mjs [part or page-id ...]   With no argument it checks everything. */
import{load,parts}from'./load.mjs';
const w=load(true),{Q,katex}=w,only=process.argv.slice(2),want=p=>!only.length||only.includes(p);let bad=0,warn=0;
const err=(id,m)=>{bad++;console.log(`ERROR ${id}: ${m}`);},note=(id,m)=>{warn++;console.log(`note  ${id}: ${m}`);};
if(!only.length)w.skipped.forEach(f=>err(f,'file does not load'));
const ids=new Set(Q.parts.flatMap(p=>p.pages));
const text=(id,s,where)=>{if(s==null)return;s=String(s);let r=s.replace(/\$\$([^$]+)\$\$/g,(m,x)=>{tx(id,x,where,true);return' ';}).replace(/\$([^$]+)\$/g,(m,x)=>{tx(id,x,where);return' ';});if(r.includes('$'))err(id,`stray dollar sign in ${where}: ...${r.slice(Math.max(0,r.indexOf('$')-40),r.indexOf('$')+30)}`);
  r=r.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g,(m,k,l)=>{if(!Q.gloss[k])err(id,`glossary term ${k} does not exist (${where})`);return l;}).replace(/\{\{([^|}]+)(\|([^}]+))?\}\}/g,(m,k,a,l)=>{if(!ids.has(k))err(id,`link to unknown page ${k} (${where})`);return l||k;});
  const pl=r.replace(/<[^>]+>/g,' ');if(/—|\s–\s|\s--\s/.test(pl))err(id,`dash used as punctuation in ${where}: ${pl.match(/.{0,30}(—|\s–\s|\s--\s).{0,30}/)[0]}`);if(/\bnot (just|only|merely)\b[^.]{0,80}\b(but|also)\b/i.test(pl))err(id,`"not just X but Y" in ${where}`);if(/\\[a-z]{3,}/.test(pl))err(id,`LaTeX outside dollar signs in ${where}: ${pl.match(/.{0,20}\\[a-z]{3,}.{0,20}/)[0]}`);
  const open=(r.match(/<(p|li|ol|ul|div|table|tr|td|th|h4|b)\b/g)||[]).length,close=(r.match(/<\/(p|li|ol|ul|div|table|tr|td|th|h4|b)>/g)||[]).length;if(open!==close)err(id,`unbalanced HTML in ${where}: ${open} opened, ${close} closed`);return pl;};
const tx=(id,x,where,d)=>{try{katex.renderToString(x,{throwOnError:true,displayMode:!!d,strict:false});}catch(e){err(id,`LaTeX in ${where}: ${e.message.slice(0,140)}`);}};
const tip=(id,t,where)=>{if(!t)return;if(typeof t==='string'&&t[0]==='@'){if(!Q.gloss[t.slice(1)])err(id,`glossary key ${t} missing`);}else if(typeof t==='string')text(id,t,where);else{text(id,t.b,where);if(t.f)tx(id,t.f,where,true);}};
for(const p of Q.parts)for(const id of p.pages){if(!want(p.id)&&!only.includes(id))continue;const c=Q.concepts.find(c=>c.id===id),t=Q.theories[id];
  if(!c){err(id,'page object missing');continue;}
  for(const k of['title','tease','lede','see','tex','where','breaks','src','charts','stats','tries'])if(!c[k])err(id,`field ${k} missing`);
  if(/\$|\\/.test(c.title+c.tease))err(id,'title and tease must be plain text');['lede','where','breaks','src'].forEach(k=>text(id,c[k],k));c.see.forEach(x=>text(id,x,'see'));tx(id,c.tex,'tex',true);c.tries.forEach(x=>{text(id,x[0],'tries');text(id,x[1],'tries');});
  const fl=(c.controls||[]).flatMap(x=>x.group?x.items:[x]);fl.forEach(x=>{text(id,x.name,'control');tip(id,x.tip,'control tip');if(!x.seg&&!x.set&&!(x.val>=x.min&&x.val<=x.max))err(id,`control ${x.k}: default outside its range`);});
  /* run the page at its defaults, at every preset and at both ends of every control */
  const D={...Q.defaults(c),seed:c.seed||1},runs=[['defaults',D],...c.tries.map(x=>['preset '+x[0],{...D,...x[2]}]),...fl.flatMap(x=>(x.seg?x.seg.map(s=>s[0]):x.set?[x.set[0],x.set[x.set.length-1]]:[x.min,x.max]).map(v=>[`${x.k}=${v}`,{...D,[x.k]:v}]))];
  for(const[n,P]of runs){let S;const a=performance.now();try{S=c.compute?c.compute(P):{};}catch(e){err(id,`compute fails at ${n}: ${e.message}`);continue;}const ms=performance.now()-a;if(ms>150)note(id,`compute takes ${ms.toFixed(0)} ms at ${n}`);if(S.warn)text(id,S.warn.msg,'warning');if(S.blocked)continue;
    try{const st=c.stats(P,S);st.forEach(z=>{if(typeof z.v!=='string')err(id,`stat ${z.l} is not text at ${n}`);else if(/NaN|undefined|Infinity/.test(z.v))err(id,`stat "${z.l}" shows ${z.v} at ${n}`);text(id,z.l,'stat');tip(id,z.tip,'stat tip');});}catch(e){err(id,`stats fail at ${n}: ${e.message}`);}}
  if(!t){err(id,'theory missing');continue;}
  const pl=text(id,t.body,'theory')||'',words=pl.split(/\s+/).filter(Boolean).length;if(words<650)err(id,`theory has ${words} words outside formulas, at least 650 expected`);
  if(!/<h3>/.test(t.body))err(id,'theory has no h3 headings');for(const k of['class="eg"','class="trap"'])if(!t.body.includes(k))err(id,`theory has no block with ${k}`);
  (t.needs||[]).forEach(k=>{if(!ids.has(k))err(id,`needs unknown page ${k}`);else if(Q.pages().indexOf(k)>=Q.pages().indexOf(id))err(id,`needs ${k}, which comes later in the book`);});
  if(!t.ex||t.ex.length<3)err(id,'at least 3 exercises expected');(t.ex||[]).forEach((e,i)=>{text(id,e[0],`exercise ${i+1}`);const a=text(id,e[1],`solution ${i+1}`)||'';if(a.split(/\s+/).length<25)err(id,`solution ${i+1} is too short to explain anything`);});
  if(!t.f||!t.f.length)err(id,'no formulas for the formula sheet');(t.f||[]).forEach(f=>{text(id,f[0],'formula name');tx(id,f[1],`formula ${f[0]}`,true);text(id,f[2],'formula note');});
  if(!t.read||t.read.length<2)err(id,'at least 2 readings expected');(t.read||[]).forEach(r=>{if(!Q.lib[r[0]])err(id,`library key ${r[0]} does not exist`);text(id,r[1],'reading');text(id,r[2],'reading');});}
for(const k in Q.gloss)tip('glossary '+k,Q.gloss[k],'text');
if(!only.length||only.includes('puzzles'))for(const p of Q.puzzles){text(p.id,p.ask,'question');p.hints.forEach(h=>text(p.id,h,'hint'));const a=text(p.id,p.solve,'solution')||'';if(a.split(/\s+/).length<150)err(p.id,'solution is shorter than 150 words');for(const k of['wrong','more'])if(!p[k])err(p.id,`field ${k} missing`);else text(p.id,p[k],k);(p.links||[]).forEach(k=>{if(!ids.has(k))err(p.id,`link to unknown page ${k}`);});if(!p.links)err(p.id,'links missing');}
if(!only.length||only.includes('sims'))for(const s of Q.sims){['title','tease','lede','how','theory','links','thumb','mount'].forEach(k=>{if(!s[k])err(s.id,`field ${k} missing`);});text(s.id,s.lede,'lede');s.how.forEach(h=>text(s.id,h,'how'));text(s.id,s.theory,'theory');s.links.forEach(k=>{if(!ids.has(k))err(s.id,`link to unknown page ${k}`);});(s.read||[]).forEach(r=>{if(!Q.lib[r[0]])err(s.id,`library key ${r[0]} does not exist`);text(s.id,r[1],'reading');text(s.id,r[2],'reading');});}
if(!only.length||only.includes('paths')){const F=Q.path.ids(Q.paths[0]);for(const p of Q.paths){const l=Q.path.ids(p);if(new Set(l).size!==l.length)err(p.id,'a chapter stands twice in this path');
  l.forEach((x,i)=>{if(!ids.has(x))return err(p.id,`unknown chapter ${x}`);((Q.theories[x]||{}).needs||[]).forEach(k=>{if(l.indexOf(k)>i)err(p.id,`${x} needs ${k}, which comes later in the path`);});});
  if(p===Q.paths[0]&&Q.path.leans(p).length)err(p.id,`the first path must stand alone, it leans on ${Q.path.leans(p).join(', ')}`);p.stages.forEach(z=>z[1].forEach(y=>{if(!y[1])err(p.id,`${y[0]} has no reason`);text(p.id,y[1],'reason');}));text(p.id,p.who+' '+p.gain,'text');
  p.puzzles.forEach(x=>{if(!Q.puzzles.some(z=>z.id===x))err(p.id,`unknown puzzle ${x}`);});p.sims.forEach(x=>{if(!Q.sims.some(z=>z.id===x))err(p.id,`unknown simulator ${x}`);});}}
console.log(bad?`\n${bad} errors, ${warn} notes`:`\nAll content checks passed, ${warn} notes`);process.exit(bad?1:0);
