/* Loaded only while recording. SIG(t) draws a frame and returns [a fingerprint of everything drawn, is any formula visible].
   Two frames with the same fingerprint are the same picture, so the recorder photographs it once. */
(()=>{
let h=0;const F=new Float64Array(1),I=new Int32Array(F.buffer);
const num=v=>{F[0]=v;h=Math.imul(h^I[0],16777619);h=Math.imul(h^I[1],16777619);};
const str=v=>{for(let i=0;i<v.length;i++)h=Math.imul(h^v.charCodeAt(i),16777619);};
const add=v=>{typeof v==='number'?num(v):typeof v==='string'?str(v):v==null||typeof v==='boolean'?num(v?1:2):v.length!==undefined?Array.from(v,add):num(3);};
const P=CanvasRenderingContext2D.prototype;
for(const k of Object.getOwnPropertyNames(P)){const d=Object.getOwnPropertyDescriptor(P,k);
  if(typeof d.value==='function'&&k!=='constructor'){const f=d.value;P[k]=function(...a){str(k);for(const v of a)add(v);return f.apply(this,a);};}
  else if(d.set){const s=d.set;Object.defineProperty(P,k,{...d,set(v){str(k);add(v);s.call(this,v);}});}}
window.SIG=t=>{h=2166136261|0;draw(t);let seen=0;for(const e of document.querySelectorAll('body *'))if(e.style&&e.style.cssText&&e.tagName!=='CANVAS'&&!e.closest('.katex')){str(e.style.cssText);if(+e.style.opacity>0)seen=1;}return[h,seen];};
})();
