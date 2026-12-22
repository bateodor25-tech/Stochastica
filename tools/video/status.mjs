/* Which lessons have a video.   node tools/video/status.mjs */
import fs from 'node:fs';import path from 'node:path';import{root,load}from'../load.mjs';
const{Q}=load(),has=id=>fs.existsSync(path.join(root,'video',id+'.mp4')),all=Q.pages(),done=all.filter(has);
console.log(`${done.length} of ${all.length} lessons have a video\n\nDone:`);done.forEach(id=>console.log('  '+Q.where(id).n+' '+Q.meta(id).title));
console.log('\nStill to make:');for(const p of Q.parts){const l=p.pages.filter(id=>!has(id));if(l.length)console.log(`  ${p.name}: `+l.map(id=>Q.where(id).n+' '+Q.meta(id).title).join('; '));}
