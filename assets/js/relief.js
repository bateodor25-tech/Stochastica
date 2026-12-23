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
/* the joint density of two shares, as a picture for quiet pages */
Q.reliefs={
  joint:{p:.6,h:1.1,mid:.56,yaw:.75,f:(x,y,r)=>{const u=x*2.6,v=y*2.6,w=1-r*r;return Math.exp(-(u*u-2*r*u*v+v*v)/(2*w));},amber:r=>{const l=[];for(let i=0;i<=60;i++){const x=-1+i/30,y=r*x;l.push([x,y]);}return l;}}};

/* ---- a machine that learns: the height is the error, the floor holds two settings of a model, the amber path walks downhill.
   Plain gradient descent on Q.hill, tested in tests/site.test.mjs ---- */
Q.hill={f:(x,y)=>.42*((x-.25)**2+(y-.2)**2)+.3*Math.exp(-((x+.3)**2+(y-.62)**2)/.09)+.22*Math.exp(-((x-.72)**2+(y+.55)**2)/.1),
  walk(step,n=25,from=[-.86,-.78]){const f=Q.hill.f,e=1e-4,l=[from.slice()];let[x,y]=from;for(let i=0;i<n;i++){const gx=(f(x+e,y)-f(x-e,y))/2/e,gy=(f(x,y+e)-f(x,y-e))/2/e;x=Math.max(-1,Math.min(1,x-step*gx));y=Math.max(-1,Math.min(1,y-step*gy));l.push([x,y]);}return l;},
  /* the first step after which the error stays low, or 0 */
  arrives(l,low=.03){let k=0;for(let i=l.length-1;i>=0;i--){if(Q.hill.f(...l[i])-Q.hill.min>low)break;k=i;}return k;}};
{let m=9;for(let i=0;i<=200;i++)for(let j=0;j<=200;j++)m=Math.min(m,Q.hill.f(-1+i/100,-1+j/100));Q.hill.min=m;}
Q.terrain=(cv,step,say)=>{const c=cv.getContext('2d'),N=30,f=Q.hill.f,Z=.95;let W=0,H=0,yaw=.62,vy=0,drag=null,raf=0,last=0,on=true,t=0,run=Q.calm()?99:0,l=Q.hill.walk(step);const g=Array.from({length:N+1},(_,i)=>Array.from({length:N+1},(_,j)=>f(-1+2*i/N,-1+2*j/N)));
  const draw=()=>{const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;if(!W)return;if(cv.width!==Math.round(W*d)||cv.height!==Math.round(H*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d);}c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W,H);const cs=Math.cos(yaw),sn=Math.sin(yaw),S=Math.min(W*(W<420?.27:.31),H*.385),pt=.58,sp=Math.sin(pt),cp=Math.cos(pt),fs=W<420?12.5:14;
    const P=(x,y,z)=>{const u=x*cs+y*sn,v=-x*sn+y*cs,k=4.2/(4.2-v);return[W/2+u*S*1.16*k,H*.55+(v*sp-z*Z*cp)*S*k,v];};
    /* the floor and the axis of the error */
    const C=[[-1,-1],[1,-1],[1,1],[-1,1]],Q0=C.map(q=>P(q[0],q[1],0));c.strokeStyle='#3c3c40';c.lineWidth=1;c.beginPath();Q0.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.stroke();
    let li=0;Q0.forEach((q,i)=>{if(q[0]<Q0[li][0])li=i;});const top=P(C[li][0],C[li][1],1.12);c.beginPath();c.moveTo(Q0[li][0],Q0[li][1]);c.lineTo(top[0],top[1]);c.strokeStyle='#5a5a60';c.stroke();c.beginPath();c.moveTo(top[0]-4,top[1]+7);c.lineTo(top[0],top[1]);c.lineTo(top[0]+4,top[1]+7);c.stroke();
    /* the surface: far tiles first */
    const cells=[];for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=-1+2*i/N,y=-1+2*j/N,h=2/N;cells.push([-(x+h/2)*sn+(y+h/2)*cs,i,j]);}cells.sort((a,b)=>a[0]-b[0]);const pts=g.map((r,i)=>r.map((z,j)=>P(-1+2*i/N,-1+2*j/N,z)));
    for(const[,i,j]of cells){const a=pts[i][j],b=pts[i+1][j],e=pts[i+1][j+1],q=pts[i][j+1],dx=(g[i+1][j]-g[i][j])*N/2,dy=(g[i][j+1]-g[i][j])*N/2,lt=Math.max(0,(.55*dx+.35*dy+.75)/Math.hypot(1,dx,dy)),v=Math.round(16+62*lt*lt+20*g[i][j]);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(e[0],e[1]);c.lineTo(q[0],q[1]);c.closePath();c.fillStyle=`rgb(${v},${v},${v+2})`;c.fill();c.strokeStyle=`rgba(255,255,255,${(.13+.2*lt).toFixed(2)})`;c.lineWidth=.7;c.stroke();}
    /* the walk: straight from step to step along the ground, a dot for each */
    const n=Math.min(l.length-1,run*6),K=Math.floor(n),at=i=>{const a=l[Math.min(l.length-1,Math.floor(i))],b=l[Math.min(l.length-1,Math.floor(i)+1)],q=i-Math.floor(i),x=a[0]+(b[0]-a[0])*q,y=a[1]+(b[1]-a[1])*q;return P(x,y,f(x,y)+.012);};
    c.beginPath();for(let i=0;i<=n*8;i++){const q=at(i/8);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);}c.strokeStyle='#f5b83d';c.lineWidth=2.6;c.lineJoin='round';c.stroke();c.fillStyle='#f5b83d';for(let i=0;i<=K;i++){const q=at(i);c.beginPath();c.arc(q[0],q[1],2.7,0,7);c.fill();}const q=at(n);c.beginPath();c.arc(q[0],q[1],9,0,7);c.fillStyle='rgba(245,184,61,.25)';c.fill();c.beginPath();c.arc(q[0],q[1],5,0,7);c.fillStyle='#f5b83d';c.fill();
    /* words */
    c.font=`500 ${fs}px Geist,system-ui`;c.textBaseline='middle';const tag=(s,x,y,al,col='#c9c9cd')=>{c.textAlign=al;const w=c.measureText(s).width,X=Math.max(al==='right'?w+2:al==='center'?w/2+2:2,Math.min(al==='left'?W-w-2:al==='center'?W-w/2-2:W-2,x));c.lineWidth=4;c.strokeStyle='#0c0c0d';c.lineJoin='round';c.strokeText(s,X,y);c.fillStyle=col;c.fillText(s,X,y);};
    tag('Error',top[0],top[1]-13,'center');const a0=P(l[0][0],l[0][1],f(...l[0]));tag('Start',a0[0]+12,a0[1]-9,'left','#f2f2f2');
    const front=[0,1,2,3].map(i=>[C[i],C[(i+1)%4]]).map(e=>({m:P((e[0][0]+e[1][0])/2,(e[0][1]+e[1][1])/2,0),x:e[0][1]===e[1][1]})).sort((a,b)=>b.m[1]-a.m[1]).slice(0,2);front.forEach(e=>tag(e.x?'Setting A':'Setting B',e.m[0]+(e.m[0]<W/2?-10:10),e.m[1]+18,e.m[0]<W/2?'right':'left'));};
  const go=now=>{raf=0;const dt=last?Math.min(.05,(now-last)/1000):.016;last=now;t+=dt;run+=dt;if(run*6>l.length+20)run=0;if(!drag){yaw+=vy*dt;vy*=Math.exp(-dt*3);if(Math.abs(vy)<.02)yaw+=(.62+.2*Math.sin(t*.3)-yaw)*(1-Math.exp(-dt*.8));}draw();ask();},ask=()=>{if(!raf&&on&&!document.hidden&&!Q.calm())raf=requestAnimationFrame(go);};
  cv.style.cursor='grab';cv.style.touchAction='pan-y';cv.addEventListener('pointerdown',e=>{drag=e.clientX;cv.setPointerCapture(e.pointerId);});cv.addEventListener('pointermove',e=>{if(drag===null)return;const d=-(e.clientX-drag)*.008;drag=e.clientX;yaw+=d;vy=d*50;if(Q.calm())draw();});['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,()=>{drag=null;}));
  if('IntersectionObserver'in window)new IntersectionObserver(e=>{on=e[e.length-1].isIntersecting;last=0;ask();}).observe(cv);document.addEventListener('visibilitychange',()=>{last=0;ask();});if('ResizeObserver'in window)new ResizeObserver(draw).observe(cv);
  const tell=v=>{const k=Q.hill.arrives(l);say(k?`At the bottom after ${k} steps`:v<.6?'Too small: still on the way after 25 steps':'Too large: it jumps across the valley');};tell(step);draw();ask();
  return{set(v){l=Q.hill.walk(v);run=Q.calm()?99:0;tell(v);draw();}};};
})();
