/* The forest of the page itself (its data, trees and errors), saved for the film.   node tools/video/data-forest.mjs */
import fs from 'node:fs';import path from 'node:path';import{root,load}from'../load.mjs';
const{Q}=load(),s=Q.concepts.find(c=>c.id==='random-forests'),P={B:100,m:3,mn:5,n:150,s:3,seed:s.seed||1},r=a=>Array.from(a,v=>+v.toFixed(3)),B={};let S0;for(const b of[1,2,5,10,20,50,100]){const S=s.compute({...P,B:b});B[b]=r(S.avg);S0=S;}
fs.writeFileSync(path.join(root,'tools/video/films/random-forests.data.js'),'const FOREST='+JSON.stringify({xs:r(S0.xs),each:S0.each.map(r),avg:B,e1:S0.f.e1,c:S0.f.c})+';\n');console.log('seed',P.seed,'one tree',S0.f.e1.toFixed(2),'common',S0.f.c.toFixed(2));
