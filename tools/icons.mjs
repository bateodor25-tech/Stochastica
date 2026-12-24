// The mark of Stochastica: the normal density with its right tail cut off at about one standard deviation.
// Writes every icon of the site and of the phone app: node tools/icons.mjs (needs Playwright)
import fs from'node:fs';import path from'node:path';import{createRequire}from'node:module';import{fileURLToPath}from'node:url';
const R=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),require=createRequire(import.meta.url),at=f=>path.join(R,f);
const AMBER='#f5b83d',WHITE='#fff',GROUND='#0b0b0c',n=v=>+v.toFixed(2);
// box 0..100; small: larger, for a tab; its base and its cut lie on whole pixels at 16, 32 and 48. Both stay inside the circle of radius 50
export const mark=small=>{const[k,h,y,gap,end,cut]=small?[13.6,62,75,.23,2.8,1.149]:[12.6,56,74,.15,3,1.02],curve=(a,b)=>Array.from({length:41},(_,i)=>{const t=a+(b-a)*i/40;return`${n(50+t*k)} ${n(y-h*Math.exp(-t*t/2))}`;}).join('L'),X=t=>n(50+t*k);
 return`<path fill="${AMBER}" d="M${curve(-end,cut-gap)}V${y}H${X(-end)}Z"/><path fill="${WHITE}" d="M${curve(cut+gap,end)}V${y}H${X(cut+gap)}Z"/>`;};
// r: round corners of the ground, null for no ground. box: how much of the picture the mark's box fills
export const svg=({small=false,r=0,box=100}={})=>{const o=n((box-100)/2);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-o} ${-o} ${box} ${box}">${r===null?'':`<rect${o?` x="${-o}" y="${-o}"`:''} width="${box}" height="${box}"${r?` rx="${r}"`:''} fill="${GROUND}"/>`}${mark(small)}</svg>`;};
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 let pw;try{pw=require('playwright');}catch{pw=createRequire('/opt/node22/lib/node_modules/')('playwright');}
 const b=await pw.chromium.launch(),p=await b.newPage();
 const png=async(px,o)=>{await p.setViewportSize({width:px,height:px});await p.setContent(`<style>*{margin:0}svg{display:block;width:${px}px;height:${px}px}</style>${svg(o)}`);return p.screenshot({omitBackground:true});};
 const tab={small:true,r:20};fs.writeFileSync(at('favicon.svg'),svg(tab)+'\n');
 const ico=[];for(const s of[16,32,48])ico.push([s,await png(s,tab)]);
 const head=Buffer.alloc(6+16*ico.length);head.writeUInt16LE(1,2);head.writeUInt16LE(ico.length,4);let off=head.length;ico.forEach(([s,d],i)=>{const q=6+16*i;head[q]=head[q+1]=s;head.writeUInt16LE(1,q+4);head.writeUInt16LE(32,q+6);head.writeUInt32LE(d.length,q+8);head.writeUInt32LE(off,q+12);off+=d.length;});
 fs.writeFileSync(at('favicon.ico'),Buffer.concat([head,...ico.map(x=>x[1])]));
 const put=async(f,px,o)=>fs.writeFileSync(at(f),await png(px,o));
 await put('favicon-96.png',96,tab);await put('apple-touch-icon.png',180);
 for(const s of[180,192,512])await put(`mobile-app/src/icon-${s}.png`,s);
 // Android shows the middle 72 of 108 units of an adaptive icon
 const A='mobile-app/android/res/mipmap-xxxhdpi/';await put(A+'ic_fg.png',432,{r:null,box:150});await put(A+'ic_launcher.png',192,{r:22});
 await b.close();console.log('icons written');
}
