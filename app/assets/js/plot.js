/* A small canvas plotter: axes, lines, bands, histograms, dots, geometry, hover and drag. */
(function(){
'use strict';
const C={white:'#f2f2f2',amber:'#f5b83d',steel:'#7fb0db',grey:'#8c8c8c',dim:'#5a5a5a',line:'#262626'};
const FONT='500 13px Geist, system-ui, sans-serif';
const F={
  num:v=>{const a=Math.abs(v);return a>=1e6?(v/1e6).toFixed(a>=1e7?0:1)+'m':a>=1e4?Math.round(v).toLocaleString('en-US'):a>=100?v.toFixed(0):a>=10?v.toFixed(1):a>=.1||a===0?v.toFixed(2):a>=.001?v.toFixed(4):v.toExponential(1);},
  pct:v=>{const a=Math.abs(v*100);return (v*100).toFixed(a>=10?1:a>=.1||a===0?2:3)+'%';},
  int:v=>Math.round(v).toLocaleString('en-US'),
  usd:v=>(v<0?'−$':'$')+Math.abs(v).toLocaleString('en-US',{maximumFractionDigits:Math.abs(v)<100?2:0,minimumFractionDigits:Math.abs(v)<100?2:0})
};
const fm=f=>typeof f==='function'?f:F[f||'num'];
function ticks(a,b,n){const raw=(b-a)/n,m=Math.pow(10,Math.floor(Math.log10(raw))),r=raw/m,s=(r<1.5?1:r<3?2:r<7?5:10)*m,o=[];for(let v=Math.ceil(a/s-1e-9)*s;v<=b+s*1e-6;v+=s)o.push(Math.abs(v)<s*1e-9?0:v);return{o,s};}
function tickFmt(f,s){if(f==='pct'){const d=Math.max(0,Math.ceil(-Math.log10(s*100)-1e-9));return v=>(v*100).toFixed(d)+'%';}
  if(!f||f==='num'){const d=Math.max(0,Math.ceil(-Math.log10(s)-1e-9));return v=>Math.abs(v)>=1e6?(v/1e6)+'m':v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
  return fm(f);}

class Plot{
  constructor(cv,o={}){this.cv=cv;this.c=cv.getContext('2d');this.thumb=!!o.thumb;this.h=o.h||420;}
  begin(){const d=Math.min(window.devicePixelRatio||1,2),w=this.cv.clientWidth||300,h=this.thumb?Math.round(w*.625):this.h;
    if(!this.thumb)this.cv.style.height=h+'px';const W=Math.round(w*d),H=Math.round(h*d);if(this.cv.width!==W)this.cv.width=W;if(this.cv.height!==H)this.cv.height=H;
    this.W=w;this.H=h;this.c.setTransform(d,0,0,d,0,0);this.c.clearRect(0,0,w,h);this.c.lineJoin='round';this.series=[];this.hots=[];this.legend=[];this.a=null;return this;}
  /* o: x:[a,b], y:[a,b], xl, yl labels, xf, yf formats, xlog, ylog, bare, equal, xt custom ticks */
  axes(o){this.a=o;const c=this.c,t=this.thumb,sm=this.W<520;let L=2,R=t||o.bare?2:14,T=t||o.bare?4:o.yl?26:10,B=t||o.bare?4:o.xl?42:26;
    if(o.bare&&!t){L=R=T=B=10;}
    let[x0,x1]=o.x,[y0,y1]=o.y;if(!(x1>x0))x1=x0+1;if(!(y1>y0)){y0-=.5;y1+=.5;}
    const dec=(a,b)=>{const r=[],lo=Math.ceil(Math.log10(a)-1e-9),hi=Math.floor(Math.log10(b)+1e-9),st=Math.max(1,Math.ceil((hi-lo)/6));for(let i=lo;i<=hi;i+=st)r.push(Math.pow(10,i));return r;};let yt=[],yf;
    if(!t&&!o.bare){if(o.ylog){yt=dec(y0,y1);if(yt.length<2)yt=ticks(y0,y1,4).o.filter(v=>v>0);yf=fm(o.yf);}else{const k=ticks(y0,y1,this.H<240?3:5);yt=o.yt||k.o;yf=tickFmt(o.yf,k.s);}c.font=FONT;L=Math.max(30,...yt.map(v=>c.measureText(yf(v)).width+13));}
    if(o.equal){const pw=this.W-L-R,ph=this.H-T-B,k=Math.max((x1-x0)/pw,(y1-y0)/ph),cx=(x0+x1)/2,cy=(y0+y1)/2;x0=cx-k*pw/2;x1=cx+k*pw/2;y0=cy-k*ph/2;y1=cy+k*ph/2;}
    const lx=o.xlog?Math.log:v=>v,ly=o.ylog?Math.log:v=>v,X0=lx(x0),X1=lx(x1),Y0=ly(y0),Y1=ly(y1),pw=this.W-L-R,ph=this.H-T-B;
    Object.assign(this,{L,R,T,B,pw,ph,x0,x1,y0,y1});
    this.X=v=>L+(lx(v)-X0)/(X1-X0)*pw;this.Y=v=>T+(1-(ly(v)-Y0)/(Y1-Y0))*ph;
    this.iX=p=>{const u=X0+(p-L)/pw*(X1-X0);return o.xlog?Math.exp(u):u;};this.iY=p=>{const u=Y0+(1-(p-T)/ph)*(Y1-Y0);return o.ylog?Math.exp(u):u;};
    if(t||o.bare)return this;
    c.font=FONT;c.lineWidth=1;
    let xt,xf;if(o.xt){xt=o.xt;xf=fm(o.xf);}else if(o.xlog){xt=dec(x0,x1);if(xt.length<2)xt=ticks(x0,x1,4).o;xf=fm(o.xf||'int');}else{const k=ticks(x0,x1,sm?4:7);xt=k.o;xf=tickFmt(o.xf,k.s);}
    c.textAlign='right';c.textBaseline='middle';
    let was=1e9;yt.forEach(v=>{const y=Math.round(this.Y(v))+.5,near=Math.abs(was-y)<13;/* two labels never stand on each other */if(!near)was=y;c.strokeStyle=v===0&&y0<0?'#4a4a4a':'#1c1c1c';c.beginPath();c.moveTo(L,y);c.lineTo(L+pw,y);c.stroke();c.fillStyle='#9a9a9a';if(!near)c.fillText(yf(v),L-8,y);});
    c.strokeStyle='#4a4a4a';c.beginPath();c.moveTo(L,T+ph+.5);c.lineTo(L+pw,T+ph+.5);c.stroke();
    c.textAlign='center';c.textBaseline='top';c.fillStyle='#9a9a9a';xt.forEach(v=>{const x=this.X(v);if(x<L-1||x>L+pw+1)return;const s=xf(v);c.fillText(s,Math.min(x,this.W-c.measureText(s).width/2-1),T+ph+7);});
    c.fillStyle='#c4c4c4';if(o.xl){c.textAlign='right';c.textBaseline='alphabetic';c.fillText(o.xl,L+pw,this.H-4);}
    if(o.yl){c.textAlign='left';c.textBaseline='alphabetic';c.fillText(o.yl,2,13);}
    return this;}
  clip(f){const c=this.c;c.save();c.beginPath();c.rect(this.L,this.T-1,this.pw,this.ph+2);c.clip();f(c);c.restore();}
  leg(o,k){if(o.name&&!this.legend.some(l=>l.name===o.name))this.legend.push({name:o.name,tip:o.tip,col:C[o.c]||o.c||C.white,k:o.dash?'dash':k});}
  line(xs,ys,o={}){const f=typeof ys==='function'?xs.map(ys):ys;this.clip(c=>{c.strokeStyle=C[o.c]||o.c||C.white;c.lineWidth=(o.w||2)*(this.thumb?.7:1);c.globalAlpha=o.a||1;c.setLineDash(o.dash?(o.dash===true?[6,5]:o.dash):[]);c.beginPath();let on=false;for(let i=0;i<xs.length;i++){const y=f[i];if(!isFinite(y)){on=false;continue;}const px=this.X(xs[i]),py=this.Y(y);if(!isFinite(py)){on=false;continue;}if(on)o.step?(c.lineTo(px,this.Y(f[i-1])),c.lineTo(px,py)):c.lineTo(px,py);else c.moveTo(px,py);on=true;}c.stroke();});
    this.leg(o,'line');if(o.name)this.series.push({xs,ys:f,name:o.name,c:C[o.c]||C.white,quiet:o.quiet});return this;}
  fn(f,o={},n=240){return this.line(this.a.xlog?M.logspace(this.x0,this.x1,n):M.lin(this.x0,this.x1,n),f,o);}
  paths(xs,list,o={}){this.clip(c=>{c.strokeStyle=C[o.c]||o.c||'#fff';c.lineWidth=o.w||1;c.globalAlpha=o.a||.22;for(const ys of list){c.beginPath();for(let i=0;i<xs.length;i++){const x=this.X(xs[i]),y=this.Y(ys[i]);i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();}});this.leg({...o,c:o.c||'grey'},'line');return this;}
  band(xs,lo,hi,o={}){const g=v=>typeof v==='function'?v:(x,i)=>v[i],a=g(lo),b=g(hi);this.clip(c=>{c.fillStyle=C[o.c]||o.c||'#fff';c.globalAlpha=o.a||.12;c.beginPath();xs.forEach((x,i)=>{const X=this.X(x),Y=this.Y(b(x,i));i?c.lineTo(X,Y):c.moveTo(X,Y);});for(let i=xs.length-1;i>=0;i--)c.lineTo(this.X(xs[i]),this.Y(a(xs[i],i)));c.closePath();c.fill();});this.leg(o,'box');return this;}
  hist(h,o={}){this.clip(c=>{const base=this.a.ylog?this.y0:0;h.d.forEach((v,i)=>{if(!(v>0))return;const x=h.x0+i*h.dx,X=this.X(x),w=this.X(x+h.dx)-X,y=this.Y(v);c.fillStyle=typeof o.col==='function'?(C[o.col(x+h.dx/2)]||o.col(x+h.dx/2)):C[o.c]||o.c||'#8c8c8c';c.globalAlpha=o.a||.6;c.fillRect(X+.5,y,Math.max(w-1,.7),this.Y(base)-y);});});this.leg({c:'grey',...o},'box');this.H1={h,o};return this;}
  bars(xs,ys,o={}){const w=o.w||.7;this.clip(c=>xs.forEach((x,i)=>{const a=this.X(x-w/2),b=this.X(x+w/2),y=this.Y(ys[i]),z=this.Y(this.a.ylog?this.y0:0);c.fillStyle=C[o.col?o.col(x,i):o.c]||(o.col?o.col(x,i):o.c)||C.grey;c.globalAlpha=o.a||.8;c.fillRect(a,Math.min(y,z),Math.max(b-a,1),Math.max(Math.abs(z-y),.5));if(o.hover!==false)this.hots.push({x:(a+b)/2,y:(y+z)/2,rx:Math.max((b-a)/2,4),ry:Math.abs(z-y)/2+6,html:()=>o.html?o.html(x,ys[i],i):`<b>${fm(this.a.yf)(ys[i])}</b> at ${fm(this.a.xf)(x)}`});}));this.leg({c:'grey',...o},'box');return this;}
  dots(xs,ys,o={}){this.clip(c=>{c.globalAlpha=o.a||.7;for(let i=0;i<xs.length;i++){c.fillStyle=o.col?(C[o.col(i)]||o.col(i)):C[o.c]||o.c||C.grey;c.beginPath();c.arc(this.X(xs[i]),this.Y(ys[i]),(o.r||2.4)*(this.thumb?.6:1),0,7);c.fill();if(o.html)this.hots.push({x:this.X(xs[i]),y:this.Y(ys[i]),rx:5,ry:5,html:()=>o.html(i)});}});this.leg({c:'grey',...o},'dot');return this;}
  /* one emphasised point */
  pt(x,y,o={}){const X=this.X(x),Y=this.Y(y),c=this.c;if(!isFinite(X)||!isFinite(Y)||X<this.L-6||X>this.L+this.pw+6||Y<this.T-6||Y>this.T+this.ph+6)return this;const col=C[o.c]||o.c||C.amber,r=(o.r||5.5)*(this.thumb?.6:1);c.beginPath();c.arc(X,Y,r,0,7);if(o.hollow){c.fillStyle='#000';c.fill();c.strokeStyle=col;c.lineWidth=2;c.stroke();}else{c.fillStyle='#000';c.arc(X,Y,r+2.5,0,7);c.fill();c.beginPath();c.arc(X,Y,r,0,7);c.fillStyle=col;c.fill();}
    if(o.label&&!this.thumb){const dx=o.dx===undefined?11:o.dx,dy=o.dy||0;c.font=FONT;const w=c.measureText(o.label).width,bx=X+dx-(o.al==='right'?w:o.al==='center'?w/2:0);c.fillStyle='rgba(0,0,0,.72)';c.fillRect(bx-3,Y+dy-9,w+6,18);this.txt(x,y,o.label,{c:col,dx,dy,al:o.al});}if(o.tip)this.hots.push({x:X,y:Y,rx:12,ry:12,pri:1,html:()=>window.Tip.html(o.tip)});return this;}
  vl(x,o={}){const c=this.c,X=this.X(x);if(!(X>=this.L-1&&X<=this.L+this.pw+1))return this;c.save();c.strokeStyle=C[o.c]||o.c||C.grey;c.lineWidth=o.w||1.4;if(o.dash)c.setLineDash([5,5]);c.beginPath();c.moveTo(X,this.T);c.lineTo(X,this.T+this.ph);c.stroke();c.restore();if(o.label&&!this.thumb){c.font=FONT;const w=c.measureText(o.label).width,right=o.side?o.side==='r':X+w+12<this.W;c.textAlign=right?'left':'right';c.textBaseline='top';const y=this.T+2+(o.row||0)*18;const bx=right?X+6:X-6-w;c.fillStyle='rgba(0,0,0,.75)';c.fillRect(bx-3,y-1,w+6,17);c.fillStyle=C[o.c]||o.c||C.grey;c.fillText(o.label,right?X+6:X-6,y);}this.leg(o,'line');return this;}
  hl(y,o={}){const c=this.c,Y=this.Y(y);if(!(Y>=this.T-1&&Y<=this.T+this.ph+1))return this;c.save();c.strokeStyle=C[o.c]||o.c||C.grey;c.lineWidth=o.w||1.4;if(o.dash)c.setLineDash([5,5]);c.beginPath();c.moveTo(this.L,Y);c.lineTo(this.L+this.pw,Y);c.stroke();c.restore();if(o.label&&!this.thumb){c.font=FONT;c.textAlign=o.left?'left':'right';c.textBaseline=o.below?'top':'bottom';const w=c.measureText(o.label).width,x=o.left?this.L+6:this.L+this.pw-4,yy=Y+(o.below?4:-4);c.fillStyle='rgba(0,0,0,.75)';c.fillRect(o.left?x-3:x-w-3,o.below?yy-1:yy-16,w+6,17);c.fillStyle=C[o.c]||o.c||C.grey;c.fillText(o.label,x,yy);}this.leg(o,'line');return this;}
  txt(x,y,s,o={}){if(this.thumb&&!o.keep)return this;const c=this.c;c.font=o.font||(o.size?'500 '+o.size+'px Geist, system-ui, sans-serif':FONT);c.fillStyle=C[o.c]||o.c||C.white;c.textAlign=o.al||'left';c.textBaseline='middle';let px=this.X(x)+(o.dx||0),py=this.Y(y)+(o.dy||0);/* a label stays on the picture */const tw=c.measureText(s).width,W=this.W-3,end=o.al==='right'?0:o.al==='center'?tw/2:tw,beg=tw-end;if(px+end>W){if(!o.al&&o.dx>0&&this.X(x)-o.dx-tw>2){c.textAlign='right';px=this.X(x)-o.dx;}else px=W-end;}else if(px-beg<2)px=2+beg;c.fillText(s,px,py);return this;}
  seg(a,b,x,y,o={}){const c=this.c;c.save();c.globalAlpha=o.a||1;c.strokeStyle=C[o.c]||o.c||C.white;c.lineWidth=(o.w||1.5)*(this.thumb?.7:1);if(o.dash)c.setLineDash([5,5]);c.beginPath();c.moveTo(this.X(a),this.Y(b));c.lineTo(this.X(x),this.Y(y));c.stroke();c.restore();this.leg(o,'line');return this;}
  circ(x,y,r,o={}){const c=this.c,R=Math.abs(this.X(x+r)-this.X(x));c.save();c.globalAlpha=o.a||1;c.beginPath();c.arc(this.X(x),this.Y(y),R,0,7);if(o.fill){c.fillStyle=C[o.fill]||o.fill;c.fill();}if(o.c||!o.fill){c.strokeStyle=C[o.c]||o.c||C.white;c.lineWidth=o.w||1.3;c.stroke();}c.restore();return this;}
  rect(x,y,w,h,o={}){const c=this.c,X=this.X(x),Y=this.Y(y+h),W=this.X(x+w)-X,H=this.Y(y)-Y;c.save();c.globalAlpha=o.a||1;if(o.fill){c.fillStyle=C[o.fill]||o.fill;c.fillRect(X,Y,W,H);}if(o.c){c.strokeStyle=C[o.c]||o.c;c.lineWidth=o.w||1.3;c.strokeRect(X,Y,W,H);}c.restore();if(o.tip)this.hots.push({x:X+W/2,y:Y+H/2,rx:W/2,ry:H/2,html:()=>o.tip});return this;}
  poly(p,o={}){const c=this.c;c.save();c.globalAlpha=o.a||1;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(this.X(x),this.Y(y)):c.moveTo(this.X(x),this.Y(y)));if(!o.open)c.closePath();if(o.fill){c.fillStyle=C[o.fill]||o.fill;c.fill();}if(o.c){c.strokeStyle=C[o.c]||o.c;c.lineWidth=o.w||1.4;c.stroke();}c.restore();this.leg(o,'box');return this;}

  /* hover: returns {html, marks, x} for a pointer position */
  probe(px,py){let best=null;for(const h of this.hots){const dx=Math.abs(px-h.x),dy=Math.abs(py-h.y);if(dx<=h.rx&&dy<=h.ry){const s=dx+dy-(h.pri?40:0);if(!best||s<best.s)best={h,s};}}
    if(best)return{html:best.h.html(),ring:best.h};
    if(!this.a||this.a.bare||px<this.L||px>this.L+this.pw||py<this.T-6||py>this.T+this.ph+6)return null;
    const x=this.iX(px),rows=[],marks=[];
    for(const s of this.series){if(s.quiet)continue;const n=s.xs.length,a=s.xs[0],b=s.xs[n-1];if(x<Math.min(a,b)||x>Math.max(a,b))continue;let lo=0,hi=n-1;const up=b>=a;while(hi-lo>1){const m=hi+lo>>1;(s.xs[m]<=x)===up?lo=m:hi=m;}const k=(x-s.xs[lo])/((s.xs[hi]-s.xs[lo])||1),y=s.ys[lo]+(s.ys[hi]-s.ys[lo])*k;if(!isFinite(y))continue;rows.push([s.name,fm(this.a.yf)(y)]);const Y=this.Y(y);if(Y>=this.T-1&&Y<=this.T+this.ph+1)marks.push([px,Y,s.c]);}
    if(!rows.length&&!this.H1)return null;
    return{x:px,marks,html:`<div class="h">${this.a.xl?this.a.xl+': ':''}${fm(this.a.xf)(x)}</div>`+(rows.length?'<table>'+rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')+'</table>':'')};}
}
Plot.C=C;Plot.F=F;
window.Plot=Plot;
})();
