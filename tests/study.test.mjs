/* node tests/study.test.mjs [part]   Hints and exams: complete, typeset, fair in form. The numbers of the exams are recomputed in exam-<part>.test.mjs */
import{load,root,parts}from'../tools/load.mjs';import fs from'node:fs';import vm from'node:vm';
const w=load(),{Q}=w,only=process.argv[2];let n=0,bad=0;const yes=(name,v)=>{n++;if(!v){bad++;console.log('FAIL '+name);}};
const H={},E={};Q.hints=(id,l)=>{yes(id+': hints only once',!H[id]);H[id]=l;};Q.exam=(id,e)=>{E[id]=e;};
for(const d of['study','exams'])for(const p of parts){const f=`${root}/assets/js/${d}/${p}.js`;if(only&&p!==only)continue;yes(`${d}/${p}.js exists`,fs.existsSync(f));if(fs.existsSync(f))vm.runInContext(fs.readFileSync(f,'utf8'),w,{filename:f});}
vm.runInContext(fs.readFileSync(root+'/assets/vendor/katex.min.js','utf8'),w);
const words=s=>s.replace(/\$[^$]*\$/g,'x').replace(/<[^>]+>/g,' ').trim().split(/\s+/).length;
const text=(id,s)=>{const c=s.replace(/&#36;/g,'');yes(`${id}: dollar signs in pairs: ${s.slice(0,60)}`,(c.match(/\$/g)||[]).length%2===0);
  for(const m of c.replace(/\$\$([^$]+)\$\$/g,'$$$1$$').matchAll(/\$([^$]*)\$/g))try{w.katex.renderToString(m[1],{throwOnError:true,strict:false});}catch(e){yes(`${id}: ${m[1]}: ${e.message}`,false);}
  const p=c.replace(/\$[^$]*\$/g,' x ').replace(/<[^>]+>/g,' ');yes(`${id}: no forbidden marks: ${(p.match(/.{0,20}(—|\s–\s|!|undefined|\bclearly\b|\bobviously\b|not just|not only).{0,20}/i)||[''])[0]}`,!/—|\s–\s|!|undefined|\bclearly\b|\bobviously\b|not just|not only/i.test(p));
  for(const m of c.matchAll(/\{\{([a-z0-9-]+)(\|[^}]*)?\}\}/g))yes(`${id}: link to ${m[1]}`,!!Q.where(m[1]));for(const m of c.matchAll(/\[\[([^|\]]+)\|/g))yes(`${id}: glossary ${m[1]}`,!!Q.gloss[m[1]]);
  for(const t of['p','table','tr','td','th','ol','ul','li','b','div','h4'])yes(`${id}: <${t}> closed`,(c.match(new RegExp(`<${t}[ >]`,'g'))||[]).length===(c.match(new RegExp(`</${t}>`,'g'))||[]).length);};
for(const p of Q.parts){if(only&&p.id!==only)continue;
  for(const id of p.pages){const l=H[id],ex=Q.theories[id].ex;yes(`${id}: a hint for each of ${ex.length} exercises`,l&&l.length===ex.length);if(!l)continue;
    l.forEach(([h,k],i)=>{text(`${id} hint ${i+1}`,h);yes(`${id} hint ${i+1}: ${words(h)} words`,words(h)>=8&&words(h)<=42);yes(`${id} hint ${i+1}: opening blocks`,Number.isInteger(k)&&k>=0&&k<=4);
      if(ex[i])yes(`${id} hint ${i+1}: something is left after the opening`,k===0||Q.blocksOf(ex[i][1]).length>k);});}
  const e=E[p.id];yes(`${p.id}: an exam`,!!e);if(!e)continue;const ch=new Set();yes(`${p.id}: ${e.mins} minutes`,e.mins>=90&&e.mins<=120);yes(`${p.id}: five problems`,e.items.length===5);
  e.items.forEach((x,i)=>{const t=`${p.id} problem ${i+1}`,own=new Set(x.marks.map(m=>m[2]));[x.t,x.q,x.sol,...x.marks.map(m=>m[1])].forEach(s=>text(t,s));yes(`${t}: 20 points, not ${x.marks.reduce((a,m)=>a+m[0],0)}`,x.marks.reduce((a,m)=>a+m[0],0)===20);yes(`${t}: 3 to 6 rows`,x.marks.length>=3&&x.marks.length<=6);yes(`${t}: joins two chapters`,own.size>=2);own.forEach(c=>{yes(`${t}: ${c} belongs to the part`,p.pages.includes(c));ch.add(c);});yes(`${t}: length of the question ${words(x.q)}`,words(x.q)<=230);});
  yes(`${p.id}: touches ${ch.size} of ${p.pages.length} chapters`,ch.size>=(p.pages.length>12?9:Math.ceil(p.pages.length*2/3)));}
console.log(`${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
