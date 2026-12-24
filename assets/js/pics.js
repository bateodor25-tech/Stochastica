/* Draws the small pictures of the lists. They were drawn once by tools/pics.mjs and written down as lines, dots and boxes, one file for each part, shelf or room. */
(function(){
'use strict';
const A=[...Array(95)].map((_,i)=>String.fromCharCode(32+i)).filter(c=>!'"\\<'.includes(c)).join(''),N={};[...A].forEach((c,i)=>N[c]=i);
Q.pics=Q.pics||{};
/* the shapes of one stroke or fill: lines, closed lines, circles, boxes */
const trace=(c,s)=>{let i=0;const get=()=>{let v=N[s[i++]];if(v===91){v=N[s[i]]*8464+N[s[i+1]]*92+N[s[i+2]]+60+31*92;i+=3;}else if(v>=60)v=(v-60)*92+N[s[i++]]+60;return v&1?-(v+1)/2:v/2;};
  c.beginPath();while(i<s.length){const h=get();if(h===2){const x=get()/4,y=get()/4,r=get()/8;c.moveTo(x+r,y);c.arc(x,y,r,0,7);}else if(h===3){const x=get()/4,y=get()/4;c.rect(x,y,get()/4-x,get()/4-y);}else{let x=0,y=0;for(let k=0,n=h>>2;k<n;k++){x+=get();y+=get();k?c.lineTo(x/4,y/4):c.moveTo(x/4,y/4);}if(h&1)c.closePath();}}};
Q.paint=(cv,pic)=>{const d=Math.min(window.devicePixelRatio||1,2),w=cv.clientWidth||300,c=cv.getContext('2d'),k=w*d/260;cv.width=Math.round(w*d);cv.height=Math.round(w*.625*d);c.setTransform(k,0,0,k,0,0);c.lineJoin='round';c.save();
  for(const[o,col,a,x,y,sh]of pic){if(o==='c'){c.restore();c.save();if(col!==undefined){c.beginPath();c.rect(col,a,x,y);c.clip();}continue;}
    c.globalAlpha=a;if(o==='t'){c.fillStyle=col;c.font=x[3];c.textAlign=x[4];c.textBaseline=x[5];c.fillText(x[0],x[1],x[2]);continue;}
    if(o==='s'){c.strokeStyle=col;c.lineWidth=x*d/k;/* a line keeps its width on a wider tile */c.setLineDash(y||[]);}else c.fillStyle=col;for(const s of Array.isArray(sh)?sh:[sh]){trace(c,s);o==='s'?c.stroke():c.fill();}}
  c.restore();};
})();
