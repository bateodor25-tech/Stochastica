import{load}from'/home/claude/stochastica/tools/load.mjs';import fs from'node:fs';const{M,Q}=load();const fs_=fs;const src=fs.readFileSync('/home/claude/stochastica/assets/js/index.js','utf8');
const g=M.gauss(41),ST=8,CN=74,px=[0];for(let i=1;i<=CN*ST;i++)px.push(px[i-1]+g()*.31+.012+(.35*Math.sin(i/47)*.05));
const G=Q.graph();fs.writeFileSync('/home/claude/video/tik/data.json',JSON.stringify({px,ids:G.ids,need:G.need,lv:G.lv,part:G.ids.map(i=>Q.where(i).i),title:G.ids.map(i=>Q.meta(i).title)}));console.log(px.length,G.ids.length);
