/* Loads the whole site into a sandbox without a browser. Used by the build, the checks and the tests. */
import fs from 'node:fs';import vm from 'node:vm';import path from 'node:path';import{fileURLToPath}from'node:url';
export const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
export const parts=['math','probability','statistics','processes','rates','options','risk','trading','ml'];
export const engine=['math.js','markowitz-math.js','plot.js','lab.js','config.js','cloud.js','bridges.js','manual.js','library.js','glossary.js','paths.js','site.js','guide.js','study.js','flow.js','widgets.js','router.js'];
const has=f=>fs.existsSync(path.join(root,'assets/js',f));
/* a part may be split over several files: ml.js, ml-2.js */
const ls=d=>fs.readdirSync(path.join(root,'assets/js',d)).filter(f=>f.endsWith('.js')).sort();
export const filesOf=(d,p)=>ls(d).filter(f=>f===p+'.js'||new RegExp('^'+p+'-\\d+\\.js$').test(f)).map(f=>`${d}/${f}`);
export const concepts=parts.flatMap(p=>filesOf('concepts',p)),theory=parts.flatMap(p=>filesOf('theory',p)),sims=fs.readdirSync(path.join(root,'assets/js/sims')).filter(f=>f.endsWith('.js')).sort().map(f=>'sims/'+f),puzzles=ls('puzzles').sort((a,b)=>a.length-b.length||(a<b?-1:1)).map(f=>'puzzles/'+f);
export function load(realTex){const noop=()=>{},w={document:{compatMode:'CSS1Compat',addEventListener:noop,body:{dataset:{}},createElement:()=>({}),getElementById:()=>null},addEventListener:noop,console,location:{hash:'',hostname:'',pathname:''}};w.window=w;w.self=w;vm.createContext(w);const run=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),w,{filename:f});
  if(realTex)run('assets/vendor/katex.min.js');else w.katex={renderToString:s=>s};
  for(const f of engine)run('assets/js/'+f);w.skipped=[];for(const f of[...concepts,...theory,...puzzles,...sims])try{run('assets/js/'+f);}catch(e){w.skipped.push(f);console.error(`Skipped ${f}: ${e.message}`);}
  w.Q.index=[...w.Q.concepts].map(c=>({id:c.id,title:c.title,tease:c.tease,needs:(w.Q.theories[c.id]||{}).needs||[]}));return w;}
