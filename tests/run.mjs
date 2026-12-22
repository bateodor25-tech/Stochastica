/* node tests/run.mjs   runs every *.test.mjs next to this file, a few at a time */
import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import{execFile}from'node:child_process';import{fileURLToPath}from'node:url';
const d=path.dirname(fileURLToPath(import.meta.url)),q=fs.readdirSync(d).filter(f=>f.endsWith('.test.mjs')).sort();let bad=0;
const next=async()=>{for(let f;f=q.shift();)await new Promise(done=>execFile(process.execPath,[path.join(d,f)],{encoding:'utf8',maxBuffer:1e8},(e,out,err)=>{const o=(out||'').trim().split('\n');console.log(f.padEnd(26),o[o.length-1]);if(e){bad++;console.log(o.filter(l=>l.startsWith('FAIL')).join('\n'),(err||'').slice(0,800));}done();}));};
await Promise.all(Array.from({length:Math.max(1,Math.min(6,os.cpus().length))},next));process.exit(bad?1:0);
