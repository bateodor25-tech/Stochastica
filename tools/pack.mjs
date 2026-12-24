/* Joins and shrinks the files that the pages load: assets/js/… (written by hand) becomes assets/dist/… (generated, never edit it).
   Every address carries a mark of its content (?v=…), so a page never meets an older version of a file it needs. */
import fs from'node:fs';import path from'node:path';import crypto from'node:crypto';import{execSync}from'node:child_process';import{root}from'./load.mjs';
let es;try{es=await import('esbuild');}catch(e){console.log('Installing esbuild, once');execSync('npm ci --no-audit --no-fund',{cwd:root,stdio:'inherit'});es=await import('esbuild');}
const D=path.join(root,'assets/dist'),mark=b=>crypto.createHash('sha256').update(b).digest('hex').slice(0,8),read=f=>fs.readFileSync(path.join(root,'assets',f),'utf8');
/* address inside assets/ -> mark */
export const marks={};
const small=(code,loader='js')=>es.transformSync(code,{loader,minify:true,charset:'utf8',legalComments:'none',...(loader==='js'?{target:'es2020'}:{})}).code.trim();
const put=(f,s)=>{const p=path.join(D,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s+'\n');marks['dist/'+f]=mark(s);};
export const clear=()=>fs.rmSync(D,{recursive:true,force:true});
/* name in dist, sources in assets/js, and code made by the build */
export const pack=(f,from,extra='')=>put(f,[...from.map(x=>small(read('js/'+x))),...(extra?[small(extra)]:[])].join('\n'));
export const sheet=(f,from)=>put(f,from.map(x=>small(read(x).replace(/url\(fonts\//g,'url(../vendor/fonts/'),'css')).join('\n'));
/* files that are used as they are */
export const keep=f=>{marks[f]=mark(fs.readFileSync(path.join(root,'assets',f)));};
export const src=f=>{if(!marks[f])throw new Error('not packed: '+f);return`assets/${f}?v=${marks[f]}`;};
