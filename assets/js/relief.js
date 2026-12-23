/* Q.relief: a landscape of lines on a plain canvas, to turn with the finger. For the first page and for pages that need a picture. The laboratory uses stage.js instead.
   o: {f(x,y,p) with x and y from -1 to 1, amber(p): points [x,y] of the bright line, p: the parameter, pitch, yaw, h: height} */
(function(){
'use strict';
Q.relief=(cv,o)=>{const c=cv.getContext('2d'),N=o.rows||44,K=72;let W=0,H=0,p=o.p,goal=o.p,yaw=o.yaw||.6,vy=0,drag=null,raf=0,last=0,on=true,grow=Q.calm()?1:0,t=0;const base=yaw;
  const draw=()=>{const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;if(!W)return;if(cv.width!==Math.round(W*d)||cv.height!==Math.round(H*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d);}c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W,H);
    const a=yaw,cs=Math.cos(a),sn=Math.sin(a),pt=o.pitch||.5,sp=Math.sin(pt),cp=Math.cos(pt),S=Math.min(W*.36,H*.5),g=1-Math.pow(1-grow,3);
    /* v grows towards the eye, so the far rows come first */const Z=(x,y)=>{const u=x*cs+y*sn,v=-x*sn+y*cs,k=3.6/(3.6-v),z=o.f(x,y,p)*g*(o.h||1);return[W/2+u*S*1.12*k,H*(o.mid||.62)+(v*sp-z*cp)*S*k,z];};
    let was=null;for(let j=0;j<=N;j++){const y=-1+2*j/N,row=[];for(let i=0;i<=K;i++)row.push(Z(-1+2*i/K,y));if(was){c.beginPath();was.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));for(let i=K;i>=0;i--)c.lineTo(row[i][0],row[i][1]);c.closePath();c.fillStyle='#000';c.fill();}
      let top=0;row.forEach(q=>top=Math.max(top,q[2]));const e=Math.min(1,(1-Math.abs(y))*7+.12);c.beginPath();row.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.strokeStyle=`rgba(255,255,255,${(e*(.2+.55*Math.min(1,top/(o.h||1)))).toFixed(3)})`;c.lineWidth=1;c.stroke();was=row;}
    const l=o.amber(p,t);c.beginPath();l.forEach((q,i)=>{const r=Z(q[0],q[1]);i?c.lineTo(r[0],r[1]-1):c.moveTo(r[0],r[1]-1);});c.strokeStyle='#f5b83d';c.lineWidth=2.6;c.lineJoin='round';c.stroke();};
  const go=now=>{raf=0;const dt=last?Math.min(.05,(now-last)/1000):.016;last=now;t+=dt;grow=Math.min(1,grow+dt/1.2);p+=(goal-p)*(1-Math.exp(-dt*9));if(!drag){yaw+=vy*dt;vy*=Math.exp(-dt*3);if(Math.abs(vy)<.02)yaw+=(base+.22*Math.sin(t*.35)-yaw)*(1-Math.exp(-dt*.8));}yaw=Math.max(-1.25,Math.min(1.25,yaw));draw();ask();},ask=()=>{if(!raf&&on&&!document.hidden&&!Q.calm())raf=requestAnimationFrame(go);};
  cv.style.cursor='grab';cv.style.touchAction='pan-y';cv.addEventListener('pointerdown',e=>{drag=e.clientX;cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing';});cv.addEventListener('pointermove',e=>{if(drag===null)return;const d=(e.clientX-drag)*.008;drag=e.clientX;yaw=Math.max(-1.25,Math.min(1.25,yaw+d));vy=d*50;if(Q.calm())draw();});['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,()=>{drag=null;cv.style.cursor='grab';}));
  if('IntersectionObserver'in window)new IntersectionObserver(e=>{on=e[e.length-1].isIntersecting;last=0;ask();}).observe(cv);document.addEventListener('visibilitychange',()=>{last=0;ask();});if('ResizeObserver'in window)new ResizeObserver(draw).observe(cv);draw();ask();
  return{set(v){goal=v;if(Q.calm()){p=v;draw();}}};};
/* two landscapes with real formulas: the joint density of two shares, and a call option over price and time */
Q.reliefs={
  joint:{p:.6,h:1.1,mid:.56,yaw:.75,f:(x,y,r)=>{const u=x*2.6,v=y*2.6,w=1-r*r;return Math.exp(-(u*u-2*r*u*v+v*v)/(2*w));},amber:r=>{const l=[];for(let i=0;i<=60;i++){const x=-1+i/30,y=r*x;l.push([x,y]);}return l;}},
  /* share 60 to 140, strike 100, one year on the far side, expiry at the front; no interest */
  option:{p:.3,h:1.15,mid:.72,yaw:-.85,pitch:.36,f:(x,y,s)=>{const S=100+40*x,T=Math.max(1e-6,(1-y)/2),q=s*Math.sqrt(T),d=(Math.log(S/100)+q*q/2)/q;return(S*M.cdf(d)-100*M.cdf(d-q))/48;},amber:()=>{const l=[];for(let i=0;i<=60;i++)l.push([0,-1+i/30]);return l;}}};
})();
