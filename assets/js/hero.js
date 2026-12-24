/* The two moving pictures: Q.surface (welcome page, WebGL2) and Q.market (manual page, canvas). Both show real models. */
(function(){
'use strict';
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,TAU=2*Math.PI,ease=x=>x*x*x*(x*(6*x-15)+10),clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
/* run only while visible; dt is capped so that a sleeping tab does not jump */
function loop(cv,f){let on=true,last=0,id=0;const go=t=>{id=0;if(!on||document.hidden)return;const dt=last?Math.min((t-last)/1000,.05):.016;last=t;f(dt);ask();},ask=()=>{if(!id&&on&&!document.hidden)id=requestAnimationFrame(go);};
  if('IntersectionObserver'in window)new IntersectionObserver(e=>{on=e[e.length-1].isIntersecting;last=0;ask();}).observe(cv);document.addEventListener('visibilitychange',()=>{last=0;ask();});ask();}

/* ---- a share, live ----
   Left of today: days that happened, as candles. Right of today: futures of a fair geometric Brownian motion, all starting at the live price.
   Every day is eight normal steps. When a day is over the first step of every future is used up and a new one joins at the end, so nothing ever jumps.
   Point at a price: the curve is the exact distribution on that date, the number is its area above the price. */
const SUB=8,DT=1/252;
Q.chance=(S,lv,s,days)=>{const t=Math.max(days,.01)*DT,v=s*Math.sqrt(t);return M.cdf(-(Math.log(lv/S)+v*v/2)/v);};
/* from another page of the site the pictures are there at once. They only grow for somebody who arrives */
const inside=()=>document.documentElement.classList.contains('in');
Q.market=function(cv,hv,lab,say){const c=cv.getContext('2d'),g=M.gauss(29),N=44,DAY=1.5,u=Math.sqrt(DT/SUB);let W=0,H=0,band=null,s=+hv.value,k=0,live=0,mid=0,mx=-1,my=0,glow=0,acc=0,said='',grow=calm()||inside()?1:0;
  const day=w=>{const a=[w];for(let i=0;i<SUB;i++)a.push(a[i]+g()*u);return a;},past=[];for(let i=0,w=0;i<150;i++){past.push(day(w));w=past[i][SUB];}
  const F=84,z=Array.from({length:N},()=>Float32Array.from({length:F+1},()=>g()*Math.sqrt(DT)));let head=0;
  const size=()=>{const d=Math.min(devicePixelRatio||1,1.5);W=cv.clientWidth;H=cv.clientHeight;cv.width=Math.round(W*d);cv.height=Math.round(H*d);c.setTransform(d,0,0,d,0,0);
    /* on a narrow screen the picture stands between the headline and the controls, whatever their height */
    const up=cv.getBoundingClientRect().top,h=cv.parentElement.querySelector('h1'),p=cv.parentElement.querySelector('.play');band=W<800&&h&&p?[h.getBoundingClientRect().bottom-up+30,p.getBoundingClientRect().top-up-14]:null;};
  const now=()=>{const a=past[past.length-1],q=k*SUB,i=Math.min(SUB-1,Math.floor(q));return a[i]+(a[i+1]-a[i])*(q-i);};mid=past[past.length-1][0];
  const draw=()=>{const small=W<800,x0=small?0:W*.43,xt=x0+(W-x0)*(small?.4:.46),y0=band?(band[0]+band[1])/2:H*.44,sy=band?Math.max(40,(band[1]-band[0])/2):H*.33,slot=Math.max(5,(W-xt)/54),span=.11+.86*s,w=now(),S=100*Math.exp(s*w),Y=l=>y0-(l-s*mid)/span*sy,yn=Y(s*w);
    c.clearRect(0,0,W,H);
    /* the past */
    const n=Math.min(past.length,Math.ceil((xt-x0)/slot)+2),bw=Math.max(2,slot*.58);
    for(let i=0;i<n;i++){const a=past[past.length-1-i],cur=!i,m=cur?Math.floor(k*SUB)+1:SUB+1;let hi=a[0],lo=a[0];for(let q=1;q<m;q++){if(a[q]>hi)hi=a[q];if(a[q]<lo)lo=a[q];}const e=cur?w:a[SUB];hi=Math.max(hi,e);lo=Math.min(lo,e);
      const x=cur?xt-k*slot/2:xt-(k+i-.5)*slot,b=cur?bw*(.35+.65*k):bw,up=e>=a[0],f=Math.min(1,Math.max(0,(x-x0)/(small?60:150)));if(f<=0)continue;c.globalAlpha=f*(up?.95:.6);c.fillStyle=up?'#e4e4e4':'#7a7a7a';c.fillRect(x-.5,Y(s*hi),1,Math.max(1,Y(s*lo)-Y(s*hi)));const ya=Y(s*Math.max(a[0],e)),yb=Y(s*Math.min(a[0],e));c.fillRect(x-b/2,ya,b,Math.max(1.2,yb-ya));}
    c.globalAlpha=1;
    /* the futures */
    const hd=(mx-xt)/slot,on=glow>.02&&hd>.4,lv=S*Math.exp(-(my-yn)/sy*span),ai=Math.max(1,Math.ceil(hd+k)),a0=Math.max(0,ai-1-k),af=(hd-a0)/(ai-k-a0),goal=Math.log(lv/S),cut=grow<1;if(cut){c.save();c.beginPath();c.rect(xt,0,(W-xt)*grow,H);c.clip();}c.lineWidth=1;c.lineJoin='round';
    const L=Math.min(F,Math.ceil((W-xt)/slot)+2);for(let pass=0;pass<2;pass++){if(pass&&!on)break;for(let j=0;j<N;j++){const a=z[j];const pts=draw.p;let l=0,above=false;for(let i=1;i<=L;i++){const was=l;l+=s*a[(head+i-1)%(F+1)]*(i===1?1-k:1)-s*s*DT/2;pts[i]=yn-l/span*sy;if(on&&i===ai)above=was+(l-was)*af>goal;}
        if(!!(on&&above)!==!!pass)continue;c.strokeStyle=pass?`rgba(245,184,61,${.12+.5*glow})`:`rgba(255,255,255,${on?.17-.05*glow:.19})`;c.beginPath();c.moveTo(xt,yn);for(let i=1;i<=L;i++)c.lineTo(xt+(i-k)*slot,pts[i]);c.stroke();}}
    /* today, and the fair price from here on */
    c.setLineDash([6,7]);c.strokeStyle='#f5b83d';c.globalAlpha=1-.75*glow*(on?1:0);c.lineWidth=1.5;c.beginPath();c.moveTo(xt,yn);c.lineTo(W,yn);c.stroke();c.setLineDash([]);c.globalAlpha=1;if(cut)c.restore();
    c.fillStyle='#f5b83d';c.beginPath();c.arc(xt,yn,4,0,7);c.fill();c.font='500 15px Geist,system-ui';c.textAlign='right';c.fillStyle='#f2f2f2';const top=y0-sy-(small?6:18);c.fillText(S.toFixed(2),xt-10,top);c.fillStyle='#8a8a8a';c.font='14px Geist,system-ui';c.textAlign='left';c.fillText('Today',xt+10,top);c.fillStyle='#2e2e2e';c.fillRect(xt-.5,top-14,1,y0+sy*.92-top+14);
    /* the reading under the pointer */
    let text='';if(glow>.02&&mx>=0){c.globalAlpha=glow;if(on){const t=hd*DT,v=s*Math.sqrt(t),x=mx,dir=x>W-190?-1:1,wide=Math.min(120,(W-xt)*.22),f=l=>Math.exp(-(((l+v*v/2)/v)**2)/2),q=[];for(let i=0;i<=80;i++){const l=-v*v/2+v*2.9*(i/40-1);q.push([l,x+dir*wide*f(l),yn-l/span*sy]);}
          const l0=Math.log(lv/S);c.beginPath();c.moveTo(x,my);c.lineTo(x+dir*wide*f(l0),my);q.forEach(e=>{if(e[0]>l0)c.lineTo(e[1],e[2]);});c.lineTo(x,Math.min(my,q[80][2]));c.closePath();c.fillStyle='rgba(245,184,61,.3)';c.fill();
          c.beginPath();q.forEach((e,i)=>i?c.lineTo(e[1],e[2]):c.moveTo(e[1],e[2]));c.strokeStyle='#f2f2f2';c.lineWidth=1.6;c.stroke();c.fillStyle='#4a4a4a';c.fillRect(x-.5,q[80][2],1,q[0][2]-q[80][2]);
          const p=Q.chance(S,lv,s,hd),d=Math.max(1,Math.round(hd));text=`${lv.toFixed(1)} or more in ${d} ${d===1?'day':'days'}: ${p<.005?'under 1%':p>.995?'over 99%':Math.round(p*100)+'%'}`;}
        else{const i=Math.min(past.length-1,Math.max(1,Math.ceil(-hd-k))),b=past[past.length-1-i];text=`${i} ${i===1?'day':'days'} ago it closed at ${(100*Math.exp(s*b[SUB])).toFixed(1)}`;}
        c.strokeStyle='rgba(245,184,61,.55)';c.lineWidth=1;c.beginPath();c.moveTo(Math.max(x0,0),my+.5);c.lineTo(W,my+.5);c.stroke();c.fillStyle='#f5b83d';c.beginPath();c.arc(mx,my,4.5,0,7);c.fill();
        c.font='500 16px Geist,system-ui';const tw=c.measureText(text).width,tx=Math.min(W-tw-18,Math.max(x0+8,mx-tw/2)),ty=Math.max(28,my-(small?34:20));c.fillStyle='rgba(0,0,0,.82)';c.fillRect(tx-9,ty-19,tw+18,28);c.fillStyle='#f2f2f2';c.textAlign='left';c.fillText(text,tx,ty);c.globalAlpha=1;}};
  draw.p=new Float32Array(F+2);
  const show=()=>{lab.textContent=Math.round(hv.value*100)+'%';hv.style.setProperty('--p',((hv.value-hv.min)/(hv.max-hv.min)*100)+'%');};hv.oninput=()=>{show();if(calm()){s=+hv.value;draw();}};show();size();draw();addEventListener('resize',()=>{size();draw();});if(document.fonts)document.fonts.ready.then(()=>{size();draw();});
  let want=0,off=0;const move=e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;want=mx>(W<800?0:W*.43)?1:0;clearTimeout(off);if(calm()){glow=want;draw();}},out=()=>{want=0;if(calm()){glow=0;draw();}};
  cv.addEventListener('pointermove',move);cv.addEventListener('pointerdown',e=>{move(e);if(e.pointerType==='touch')off=setTimeout(out,4000);});cv.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')out();else{clearTimeout(off);off=setTimeout(out,4000);}});
  if(calm())return;
  /* thirty pictures a second are plenty for something this slow */
  loop(cv,dt=>{acc+=dt;if(acc<.03)return;const d=acc;acc=0;grow=Math.min(1,grow+d/1.4);glow+=(want-glow)*(1-Math.exp(-d*11));s+=(+hv.value-s)*(1-Math.exp(-d*6));/* time slows down while you read */k+=d/DAY*(1-.72*glow);
    if(k>=1){k-=1;const w=past[past.length-1][SUB];past.push(day(w));past.shift();for(let j=0;j<N;j++)z[j][head]=g()*Math.sqrt(DT);head=(head+1)%(F+1);}mid+=(now()-mid)*(1-Math.exp(-d*1.1));draw();});};

/* ---- the surface ----
   One sheet, four models. x and z run over [-1,1]; the same four formulas live here and in the shader. */
const cdf=x=>1/(1+Math.exp(-1.702*x)),H=[
  (x,z,t)=>{const T=.05+.95*(z+1)/2,s=.36+.05*Math.sin(t*.35),m=.12*(z+1)/2;return .25/Math.sqrt(T)*Math.exp(-((x-m)**2)/(2*s*s*T));},
  (x,z,t)=>{const T=.1+.9*(z+1)/2;return (.24+.03*Math.sin(t*.4))*(-.55*x+.95*x*x)/Math.pow(T,.46)+.12;},
  (x,z,t)=>{const v=.02+.42*Math.sqrt(Math.max(0,(1-z)/2))*(1+.12*Math.sin(t*.4)),d=x/v;return .82*(x*cdf(d)+v*.3989*Math.exp(-d*d/2));},
  (x,z,t)=>.42*(x*x+z*z)+.13*Math.sin(5.2*x+1.1+.12*Math.sin(t*.3))*Math.cos(4.3*z-.4)+.07*Math.sin(8*z+3*x)+.02];
const SH=`float cdf(float x){return 1./(1.+exp(-1.702*x));}
float h(int k,vec2 p){float x=p.x,z=p.y;
 if(k==0){float T=.05+.95*(z+1.)/2.,s=.36+.05*sin(uT*.35),m=.12*(z+1.)/2.;return .25/sqrt(T)*exp(-(x-m)*(x-m)/(2.*s*s*T));}
 if(k==1){float T=.1+.9*(z+1.)/2.;return (.24+.03*sin(uT*.4))*(-.55*x+.95*x*x)/pow(T,.46)+.12;}
 if(k==2){float v=.02+.42*sqrt(max(0.,(1.-z)/2.))*(1.+.12*sin(uT*.4)),d=x/v;return .82*(x*cdf(d)+v*.3989*exp(-d*d/2.));}
 return .42*(x*x+z*z)+.13*sin(5.2*x+1.1+.12*sin(uT*.3))*cos(4.3*z-.4)+.07*sin(8.*z+3.*x)+.02;}
float mixAt(vec2 p){float q=clamp(uM*1.7-(p.x+1.)*.35,0.,1.);return q*q*q*(q*(6.*q-15.)+10.);}
float hh(vec2 p){float a=h(uA,p);return uM<=0.?a:mix(a,h(uB,p),mixAt(p));}`;
const VS=`#version 300 es
precision highp float;uniform float uT,uM;uniform int uA,uB;uniform mat4 uP;in vec2 p;out vec2 q;out vec3 n;out float y;
${SH}
void main(){float e=.012;y=hh(p);n=normalize(vec3(hh(p-vec2(e,0.))-hh(p+vec2(e,0.)),2.*e,hh(p-vec2(0.,e))-hh(p+vec2(0.,e))));q=p;gl_Position=uP*vec4(p.x*1.25,y,p.y*1.25,1.);}`;
const FS=`#version 300 es
precision highp float;in vec2 q;in vec3 n;in float y;uniform vec3 uE,uQ;uniform float uG;out vec4 o;
float line(float v,float k,float w){float f=fwidth(v*k),g=abs(fract(v*k-.5)-.5)/max(f,1e-5);return (1.-smoothstep(w-.5,w+.5,g))*clamp(1.35-f*1.6,0.,1.)+clamp(f*1.6-.35,0.,1.)*.28;}
void main(){vec3 N=normalize(n),V=normalize(uE-vec3(q.x*1.25,y,q.y*1.25));float d=max(dot(N,normalize(vec3(-.55,.75,.35))),0.),r=pow(1.-max(dot(N,V),0.),3.);
 float edge=smoothstep(1.,.86,abs(q.x))*smoothstep(1.,.84,abs(q.y)),lift=smoothstep(-.05,.95,y);
 float a=line(q.y,17.,.55)*(.3+.75*lift+.35*d),b=line(q.x,17.,.45)*(.1+.2*lift+.12*d);
 vec3 c=vec3(.012)+vec3(.105,.11,.12)*d*(.4+lift)+vec3(.10,.105,.115)*r+vec3(.96)*max(a,b);float w=uQ.z*exp(-dot(q-uQ.xy,q-uQ.xy)*13.);c=mix(c,vec3(.96,.72,.24)*(max(a,b)*1.25+.10),w*.85);o=vec4(c*edge*uG,1.);}`;
const RV=`#version 300 es
precision highp float;in vec4 v;in vec2 s;out vec2 k;void main(){k=s;gl_Position=v;}`,RF=`#version 300 es
precision highp float;in vec2 k;uniform float uF,uG;uniform vec3 uC;out vec4 o;void main(){float e=1.-smoothstep(.45,1.,abs(k.y)),z=(k.x-uF)/.09,t=.86+.14*exp(-z*z),f=smoothstep(0.,.05,k.x)*smoothstep(1.,.95,k.x);o=vec4(mix(uC,mix(uC,vec3(1.),.6),exp(-z*z)*.7)*t,1.)*e*f*uG;}`;
const mul=(a,b)=>{const r=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];r[i*4+j]=s;}return r;};
Q.surface=function(cv,{onpick,onprobe,oy:lift=.32,near=5.9}={}){const L=180;/* points of the amber line */
  let A=0,B=0,m=0,T=8,yaw=-.62,pit=.46,pull=.2,vy=0,vp=0,ty=0,tp=0,fl=0,auto=true,hold=0,grow=calm()||inside()?1:0,asp=1,small=false,hx=0,hz=0,gx=0,gz=0,q0=0,q1=0,mouse=null,rest=0,slope=null,W0=0,H0=0,dpr=1,P,E,drag=null;
  /* the amber line of each model */
  const g=M.gauss(23),z1=Array.from({length:9},()=>[g(),g()]),wave=(u,s)=>{let r=0;for(let k=0;k<9;k++){const f=(k+.5)*Math.PI,q=T*(.16+.03*k);r+=(z1[k][0]*Math.cos(q)+z1[k][1]*Math.sin(q))*Math.SQRT2*Math.sin(f*u)/f;}return clamp(r*s,-.92,.92);};
  let hill=null,hillT=-1;const descend=from=>{/* gradient descent with momentum, from a new start each time, or from where you point */const th=T*.05+2.2,p=from||[.93*Math.cos(th),.93*Math.sin(th)],v=[0,0],f=H[3],e=.004,a=[p.slice()];for(let i=0;i<260;i++){const gx=(f(p[0]+e,p[1],T)-f(p[0]-e,p[1],T))/(2*e),gz=(f(p[0],p[1]+e,T)-f(p[0],p[1]-e,T))/(2*e);v[0]=.86*v[0]-.0036*gx;v[1]=.86*v[1]-.0036*gz;p[0]=clamp(p[0]+v[0],-.97,.97);p[1]=clamp(p[1]+v[1],-.97,.97);a.push(p.slice());}return a;};
  const path=[u=>[wave(u,.3)+.12*u,2*u-1],u=>[2*u-1,.05+.72*Math.sin(T*.28)],u=>[wave(u,.42),2*u-1],u=>{const i=u*(hill.length-1),j=Math.min(hill.length-2,Math.floor(i)),f=i-j;return[hill[j][0]*(1-f)+hill[j+1][0]*f,hill[j][1]*(1-f)+hill[j+1][1]*f];}];
  const VIEW=[[-.62,.46],[-.75,.4],[.42,.3],[-.5,.74]],mixAt=x=>ease(clamp(m*1.7-(x+1)*.35,0,1)),top=(x,z)=>{const a=H[A](x,z,T);return m<=0?a:a+(H[B](x,z,T)-a)*mixAt(x);};
  const pt=u=>{let p=path[A](u);if(m>0){const q=path[B](u),e=ease(clamp(m,0,1));p=[p[0]+(q[0]-p[0])*e,p[1]+(q[1]-p[1])*e];}return[p[0]*1.25,top(p[0],p[1])+.008,p[1]*1.25];};
  const cam=()=>{const f=1/Math.tan((small?.62:.5)/1),D=small?near:4.25,y=yaw+ty,x=pit+tp;E=[D*Math.cos(x)*Math.sin(y),D*Math.sin(x)+.18,D*Math.cos(x)*Math.cos(y)];const c=[0,.18,0],z=[E[0]-c[0],E[1]-c[1],E[2]-c[2]],l=Math.hypot(...z);z.forEach((v,i)=>z[i]=v/l);const r=Math.hypot(z[0],z[2]),X=[z[2]/r,0,-z[0]/r],Y=[z[1]*X[2]-z[2]*X[1],z[2]*X[0]-z[0]*X[2],z[0]*X[1]-z[1]*X[0]],t=v=>-(v[0]*E[0]+v[1]*E[1]+v[2]*E[2]);
    const view=[X[0],Y[0],z[0],0,X[1],Y[1],z[1],0,X[2],Y[2],z[2],0,t(X),t(Y),t(z),1],n=1,F=20,ox=small?0:-.4,oy=small?lift:.08,pr=[f/asp,0,0,0,0,f,0,0,ox,oy,(F+n)/(n-F),-1,0,0,2*F*n/(n-F),0];P=mul(pr,view);cam.r=(nx,ny)=>{const a=(nx+ox)*asp/f,b=(ny+oy)/f;return[0,1,2].map(i=>X[i]*a+Y[i]*b-z[i]);};};
  const proj=p=>[P[0]*p[0]+P[4]*p[1]+P[8]*p[2]+P[12],P[1]*p[0]+P[5]*p[1]+P[9]*p[2]+P[13],P[2]*p[0]+P[6]*p[1]+P[10]*p[2]+P[14],P[3]*p[0]+P[7]*p[1]+P[11]*p[2]+P[15]];
  /* what lies under the pointer: walk along the ray until it crosses the sheet */
  const under=(px,py)=>{if(!cam.r)return null;const v=cam.r(px/W0*2-1,1-py/H0*2);let was=0,in0=false;for(let t=1.5;t<9;t+=.03){const at=t=>[(E[0]+v[0]*t)/1.25,(E[2]+v[2]*t)/1.25,E[1]+v[1]*t],p=at(t),inside=Math.abs(p[0])<=1&&Math.abs(p[1])<=1;if(!inside){if(in0)return null;continue;}const d=p[2]-top(p[0],p[1]);if(in0&&d*was<0){let a=t-.03,b=t;for(let i=0;i<9;i++){const m=(a+b)/2,q=at(m),e=q[2]-top(q[0],q[1]);if(e*was>0)a=m;else b=m;}const q=at(b);return[clamp(q[0],-1,1),clamp(q[1],-1,1)];}was=d;in0=true;}return null;};
  const size=()=>{W0=cv.clientWidth;H0=cv.clientHeight;asp=W0/H0;small=W0<900;cv.width=Math.round(W0*dpr);cv.height=Math.round(H0*dpr);};
  let draw;const gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});
  if(gl){const prog=(v,f)=>{const p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(([t,s])=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o);});gl.linkProgram(p);return new Proxy({p,c:{}},{get:(o,k)=>k==='p'?o.p:o.c[k]||(o.c[k]=gl.getUniformLocation(o.p,k))});};
    const s=prog(VS,FS),r=prog(RV,RF),n=200,v=new Float32Array((n+1)*(n+1)*2),ix=new Uint32Array(n*n*6);let k=0;for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){v[k++]=2*i/n-1;v[k++]=2*j/n-1;}k=0;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const o=j*(n+1)+i;ix.set([o,o+1,o+n+1,o+1,o+n+2,o+n+1],k);k+=6;}
    const va=gl.createVertexArray();gl.bindVertexArray(va);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);const l=gl.getAttribLocation(s.p,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);
    const vr=gl.createVertexArray(),rb=gl.createBuffer(),R=new Float32Array((L+1)*12);gl.bindVertexArray(vr);gl.bindBuffer(gl.ARRAY_BUFFER,rb);gl.bufferData(gl.ARRAY_BUFFER,R.byteLength,gl.DYNAMIC_DRAW);[['v',4,0],['s',2,16]].forEach(([a,c,o])=>{const l=gl.getAttribLocation(r.p,a);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,c,gl.FLOAT,false,24,o);});
    gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,1);
    const ribbon=(f,n,hw,col,gain,fl)=>{const q=[];for(let i=0;i<=L;i++)q.push(proj(f(i/L)));for(let i=0;i<=L;i++){const a=q[Math.max(0,i-1)],b=q[Math.min(L,i+1)],c=q[i];let dx=(b[0]/b[3]-a[0]/a[3])*W0,dy=(b[1]/b[3]-a[1]/a[3])*H0;const l=Math.hypot(dx,dy)||1,nx=-dy/l*2*hw/W0*c[3],ny=dx/l*2*hw/H0*c[3],z=c[2]-n*c[3];R.set([c[0]+nx,c[1]+ny,z,c[3],i/L,1,c[0]-nx,c[1]-ny,z,c[3],i/L,-1],i*12);}
      gl.uniform3fv(r.uC,col);gl.uniform1f(r.uF,fl);gl.uniform1f(r.uG,gain);gl.bufferSubData(gl.ARRAY_BUFFER,0,R);gl.drawArrays(gl.TRIANGLE_STRIP,0,(L+1)*2);};
    draw=()=>{cam();const G=ease(grow);gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.disable(gl.BLEND);gl.useProgram(s.p);gl.uniform1f(s.uT,T);gl.uniform1f(s.uM,m);gl.uniform1i(s.uA,A);gl.uniform1i(s.uB,B);gl.uniform1f(s.uG,G);gl.uniform3fv(s.uE,E);gl.uniform3f(s.uQ,hx,hz,q1);gl.uniformMatrix4fv(s.uP,false,P);gl.bindVertexArray(va);gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_INT,0);
      gl.enable(gl.BLEND);gl.useProgram(r.p);gl.bindVertexArray(vr);gl.bindBuffer(gl.ARRAY_BUFFER,rb);
      if(q1>.01){const w=[.95,.95,.95],on=(x,z)=>[x*1.25,top(x,z)+.006,z*1.25];if(slope&&A===3&&m<=0)ribbon(u=>{const i=u*(slope.length-1),j=Math.min(slope.length-2,Math.floor(i)),f=i-j;return on(slope[j][0]*(1-f)+slope[j+1][0]*f,slope[j][1]*(1-f)+slope[j+1][1]*f);},.013,1.7,w,q1*G,-9);else{ribbon(u=>on(2*u-1,hz),.01,1.5,w,q1*G*.85,-9);ribbon(u=>on(hx,2*u-1),.01,1.2,w,q1*G*.5,-9);}}
      ribbon(pt,.012,2.1,[.96,.72,.24],G,fl*1.3-.15);};
    cv.addEventListener('webglcontextlost',e=>{e.preventDefault();draw=()=>{};});
  }else{/* no WebGL2: the same sheet as slices, far to near */const c=cv.getContext('2d');draw=()=>{cam();c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle='#000';c.fillRect(0,0,W0,H0);const xy=p=>{const q=proj(p);return[(q[0]/q[3]+1)/2*W0,(1-q[1]/q[3])/2*H0];},n=34,dir=Math.cos(yaw+ty)>0?1:-1;c.globalAlpha=ease(grow);
      for(let j=0;j<=n;j++){const z=dir*(2*j/n-1),e=Math.min(1,(1-Math.abs(z))*6+.05);c.beginPath();for(let i=0;i<=70;i++){const x=2*i/70-1;c.lineTo(...xy([x*1.25,top(x,z),z*1.25]));}c.fillStyle='#000';c.fill();c.strokeStyle=`rgba(255,255,255,${(.7*e).toFixed(2)})`;c.lineWidth=1;c.stroke();}
      c.beginPath();for(let i=0;i<=L;i++)c.lineTo(...xy(pt(i/L)));c.strokeStyle='#f5b83d';c.lineWidth=2;c.stroke();c.globalAlpha=1;};}
  const pick=(k,user)=>{if(user)auto=false;if(k===(m>0?B:A))return;if(m>0){if(m>.5)A=B;m=0;}B=k;if(k===3)hill=descend();if(calm()){A=k;m=0;hill=hill||descend();draw();}else m=1e-4;pull=1.5;hold=0;if(onpick)onpick(k);};
  /* pointing: the sheet lights up there, and the page gets the place to read a value from */
  const tell=()=>{if(!onprobe)return;const p=proj([hx*1.25,top(hx,hz),hz*1.25]);onprobe({k:A,x:hx,z:hz,h:H[A](hx,hz,T),px:(p[0]/p[3]+1)/2*W0,py:(1-p[1]/p[3])/2*H0,a:m>0?0:q1});},look=()=>{const p=mouse&&!drag&&onprobe?under(mouse[0],mouse[1]):null;q0=p?1:0;if(p){gx=p[0];gz=p[1];if(q1<.03){hx=gx;hz=gz;}}};
  const point=e=>{const r=cv.getBoundingClientRect();mouse=[e.clientX-r.left,e.clientY-r.top];if(calm()){look();hx=gx;hz=gz;q1=q0;if(A===3)slope=descend([hx,hz]);draw();tell();}};if(onprobe){cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')point(e);});cv.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){mouse=null;if(calm()){q1=0;draw();tell();}}});
    let d0=null;cv.addEventListener('pointerdown',e=>{d0=[e.clientX,e.clientY];});cv.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse'&&d0&&Math.hypot(e.clientX-d0[0],e.clientY-d0[1])<8){point(e);clearTimeout(rest);rest=setTimeout(()=>{mouse=null;},4500);}});}
  cv.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button)return;drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId);cv.classList.add('held');pull=0;});
  cv.addEventListener('pointermove',e=>{if(drag){vy=-(e.clientX-drag[0])*.0052;vp=e.pointerType==='touch'?0:(e.clientY-drag[1])*.0036;drag=[e.clientX,e.clientY];yaw+=vy;pit=clamp(pit+vp,.16,1.1);vy*=60;vp*=60;if(calm())draw();}});
  ['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,()=>{drag=null;cv.classList.remove('held');}));let mx=0,my=0;addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;}},{passive:true});
  dpr=Math.min(devicePixelRatio||1,2);size();new ResizeObserver(()=>{size();draw();}).observe(cv);draw();
  let slow=0;if(!calm())loop(cv,dt=>{look();q1+=(q0-q1)*(1-Math.exp(-dt*(q0?12:5)));if(q0){const e=1-Math.exp(-dt*16);hx+=(gx-hx)*e;hz+=(gz-hz)*e;}if(q1>.01&&A===3&&m<=0)slope=descend([hx,hz]);const free=1-q1;T+=dt*(.25+.75*free);fl=(fl+dt/5.5)%1;grow=Math.min(1,grow+dt/1.8);if(m>0){m+=dt/2.6;if(m>=1){A=B;m=0;}}else if(auto&&(hold+=q0?0:dt)>9)pick((A+1)%4);
    if(!drag){yaw+=vy*dt+dt*.05*Math.cos(T*.11)*free;{const k=1-Math.exp(-dt*pull),v=VIEW[m>0?B:A];yaw+=(v[0]-yaw)*k;pit+=(v[1]-pit)*k;pull+=(.2-pull)*(1-Math.exp(-dt*.7));}pit=clamp(pit+vp*dt,.16,1.1);const f=Math.exp(-dt*3.2);vy*=f;vp*=f;}const f=1-Math.exp(-dt*2.5);ty+=(mx*-.22-ty)*f;tp+=(my*.12-tp)*f;const t0=performance.now();draw();if(q1>.004||tell.on)tell();tell.on=q1>.004;
    /* a weak graphics chip gets fewer pixels, never fewer frames */if(dt>.034||performance.now()-t0>24){if(++slow>40&&dpr>1){dpr=1;size();slow=0;}}else slow=Math.max(0,slow-1);});
  return{pick,get now(){return m>0?B:A;}};};
Q.surface.H=H;
})();
