/* Drawing kit for the lesson films. A film is a pure function of time: draw(t) gives the same picture every run. */
'use strict';
const c=document.getElementById('c').getContext('2d'),A='#f5b83d',W='#f2f2f2',G='#8a8a8a',D='#3a3a3a',B='#7fb0db',L=TIMING.lines,s=i=>L[i].start,e=i=>L[i].end,at=(i,f)=>s(i)+(e(i)-s(i))*f;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),R=(t,a,d=.7)=>{const x=cl((t-a)/d);return x*x*x*(x*(6*x-15)+10);},mix=(a,b,x)=>a+(b-a)*x,win=(t,a,b,d=.45)=>R(t,a,d)*(1-R(t,b-d,d));
const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;},gau=seed=>{const r=rng(seed);return()=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(2*Math.PI*r());};
const phi=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI),lgam=x=>{if(x<.5)return Math.log(Math.PI/Math.sin(Math.PI*x))-lgam(1-x);x-=1;const g=[.99999999999980993,676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7];let a=g[0];const t=x+7.5;for(let i=1;i<9;i++)a+=g[i]/(x+i);return .5*Math.log(2*Math.PI)+(x+.5)*Math.log(t)-t+Math.log(a);};
const integ=(f,a,b,n=2000)=>{let u=0;const h=(b-a)/n;for(let i=0;i<=n;i++)u+=f(a+i*h)*(i&&i<n?(i%2?4:2):1);return u*h/3;},cdf=x=>x>0?.5+integ(phi,0,x,200):.5-integ(phi,0,-x,200);
const disp=(z,w=200)=>`${w} ${z}px "Epilogue Variable","Epilogue",sans-serif`,body=(z=38,w=400)=>`${w} ${z}px "Geist Variable","Geist",sans-serif`;
const tx=(x,y,str,{f=body(),col=W,a=1,al='left'}={})=>{if(a<=0)return;c.save();c.globalAlpha*=a;c.font=/Epilogue/.test(f)&&/\d/.test(str)?f.replace(/^\d+/,'300').replace(/"Epilogue.*$/,'"Geist Variable","Geist",sans-serif'):f;c.fillStyle=col;c.textAlign=al;c.textBaseline='alphabetic';c.fillText(str,x,y);c.restore();};
const ln=(p,col=W,w=3,a=1,dash=[])=>{if(a<=0||p.length<2)return;c.save();c.globalAlpha*=a;c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.lineCap=dash.length?'butt':'round';c.setLineDash(dash);c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();c.restore();};
const fill=(p,col,a=1)=>{if(a<=0||p.length<3)return;c.save();c.globalAlpha*=a;c.fillStyle=col;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill();c.restore();};
const dot=(x,y,r,col=A,a=1)=>{if(a<=0||r<=0)return;c.save();c.globalAlpha*=a;c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.restore();},ring=(x,y,r,col,w,a=1,p=0,q=2*Math.PI)=>{if(a<=0)return;c.save();c.globalAlpha*=a;c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(x,y,r,p,q);c.stroke();c.restore();};
const box=(x,y,w,h,col,a=1)=>{if(a<=0||w<=0)return;c.save();c.globalAlpha*=a;c.fillStyle=col;c.fillRect(x,y,w,h);c.restore();};
const arrow=(x1,y1,x2,y2,col=A,w=4,a=1)=>{if(a<=0||Math.hypot(x2-x1,y2-y1)<6)return;ln([[x1,y1],[x2,y2]],col,w,a);const u=Math.atan2(y2-y1,x2-x1),h=18;ln([[x2-h*Math.cos(u-.5),y2-h*Math.sin(u-.5)],[x2,y2],[x2-h*Math.cos(u+.5),y2-h*Math.sin(u+.5)]],col,w,a);};
/* formulas: tex(id, latex, x, y, size, align), then show(id, alpha) inside draw. Amber = what the reader controls. */
const K={};const tex=(id,src,x,y,size,al='center')=>{const d=document.createElement('div');d.className='k';d.style.cssText=`left:${x}px;top:${y}px;font-size:${size}px;transform:translate(${al==='center'?'-50%':al==='right'?'-100%':'0'},-50%)`;katex.render(src.replace(/\\a\{/g,'\\textcolor{#f5b83d}{').replace(/\\b\{/g,'\\textcolor{#7fb0db}{'),d,{displayMode:false,trust:true,strict:false});document.body.appendChild(d);K[id]=d;};
const show=(id,a)=>{K[id].style.opacity=cl(a).toFixed(3);};
/* axes: plot area l,t,r,b in pixels */
const AX=(x0,x1,y0,y1,l=200,t=200,r=1720,b=880)=>{const X=x=>l+(x-x0)/(x1-x0)*(r-l),Y=y=>b-(y-y0)/(y1-y0)*(b-t);return{X,Y,l,t,r,b,
 base(a=1,y=y0){ln([[l,Y(y)],[r,Y(y)]],D,2,a);},xt(v,a=1,y=y0){v.forEach(([x,n])=>{ln([[X(x),Y(y)-7],[X(x),Y(y)+7]],G,2,a);tx(X(x),Y(y)+52,n,{f:body(36),col:G,a,al:'center'});});},yt(v,a=1){v.forEach(([y,n])=>{ln([[l,Y(y)],[r,Y(y)]],D,2,a,[4,8]);tx(l-18,Y(y)+12,n,{f:body(36),col:G,a,al:'right'});});},
 pts(f,u=x0,v=x1,n=260){const q=[];for(let i=0;i<=n;i++){const x=u+(v-u)*i/n;q.push([X(x),Y(cl(f(x),y0-(y1-y0),y1+(y1-y0)))]);}return q;},
 curve(f,{from=x0,to=x1,col=W,w=5,a=1,dash=[],n=260}={}){if(to>from)ln(this.pts(f,from,to,n),col,w,a,dash);},
 area(f,{from=x0,to=x1,col=A,a=1,n=260,g=()=>y0}={}){if(to>from)fill([...this.pts(f,from,to,n),...this.pts(g,from,to,n).reverse()],col,a);},
 line(xs,ys,{col=W,w=4,a=1,dash=[],z=1}={}){const n=Math.max(1,Math.floor((xs.length-1)*z)),q=[];for(let i=0;i<=n&&i<xs.length;i++)q.push([X(xs[i]),Y(ys[i])]);ln(q,col,w,a,dash);return q[q.length-1];}};};
/* scene(first line, line after the last, f): fades in and out around those lines. f gets the scene's own opacity, for formulas. */
let T=0;const scene=(i,j,f)=>{const a=i?s(i)-.2:0,b=s(j)-.12,o=win(T,a,b);if(o>0){c.save();c.globalAlpha=o;f(o);c.restore();}};
const start=(film,title,chapter)=>{const n=L.length-1;window.draw=t=>{T=t;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.clearRect(0,0,1920,1080);Object.values(K).forEach(d=>d.style.opacity=0);film(t);
 const z=R(t,s(n)-.1,.8)*(1-R(t,TIMING.total-.7,.6));if(z>0){c.save();c.globalAlpha=z;tx(960,480,title,{f:disp(title.length>26?100:120),al:'center'});tx(960,575,'Chapter '+chapter,{f:body(42),col:G,al:'center'});tx(960,790,'Stochastica',{f:disp(56,400),al:'center'});c.restore();}};
 document.fonts.ready.then(async()=>{await Promise.all(['200 60px "Epilogue Variable"','400 60px "Epilogue Variable"','400 30px "Geist Variable"','500 30px "Geist Variable"','300 30px "Geist Variable"','200 60px Epilogue','400 30px Geist'].map(f=>document.fonts.load(f)));draw(0);window.READY=1;});};
