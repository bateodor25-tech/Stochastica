import {pathToFileURL} from 'url';import fs from 'fs';import vm from 'vm';import path from 'path';
const id=process.argv[2];
const m=await import(new URL('../load.mjs',import.meta.url));const Q=m.load().Q;
const strip=s=>String(s).replace(/<[^>]+>/g,'').replace(/\s+/g,' ');
const show=(o,k='')=>{if(o==null||typeof o==='function')return;if(typeof o!=='object'){const t=strip(o);if(t.length>24)console.log(k+': '+t);return;}if(Array.isArray(o)&&o.every(x=>typeof x!=='object')){console.log(k+': '+strip(o.join(' | ')));return;}for(const j in o)show(o[j],/^\d+$/.test(j)?k:j);};
const C=Array.isArray(Q.concepts)?Q.concepts.find(c=>c.id===id):Q.concepts[id];const T=Array.isArray(Q.theory)?Q.theory.find(c=>c.id===id):Q.theory[id];
console.log('### page');show(C);console.log('### chapter');show(T);
