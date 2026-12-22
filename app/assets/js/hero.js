/* The two moving pictures: Q.surface (welcome page, WebGL2) and Q.fan (manual page, canvas). Both show real models. */
(function(){
'use strict';
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,TAU=2*Math.PI,ease=x=>x*x*x*(x*(6*x-15)+10),clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
/* run only while visible; dt is capped so that a sleeping tab does not jump */
function loop(cv,f){let on=true,last=0,id=0;const go=t=>{id=0;if(!on||document.hidden)return;const dt=last?Math.min((t-last)/1000,.05):.016;last=t;f(dt);ask();},ask=()=>{if(!id&&on&&!document.hidden)id=requestAnimationFrame(go);};
  if('IntersectionObserver'in window)new IntersectionObserver(e=>{on=e[e.length-1].isIntersecting;last=0;ask();}).observe(cv);document.addEventListener('visibilitychange',()=>{last=0;ask();});ask();}

/* ---- the fan of futures ----
   A Brownian path is a sum of waves with independent normal weights (Karhunen-Loeve):
     W(t) = sum over k of  z_k sqrt(2) sin((k-1/2) pi t) / ((k-1/2) pi).
   Turning each weight slowly, z = a cos(wt) + b sin(wt), keeps it standard normal. So the picture flows, and at every instant it is an honest sample. */
Q.fan=function(cv,hv,lab){const K=56,n=132,N=innerWidth<800?90:170,g=M.gauss(11),B=new Float32Array(K*(n+1)),w=new Float32Array(N*K),a=new Float32Array(N*K),b=new Float32Array(N*K),W=new Float32Array(n+1),c=cv.getContext('2d');
  for(let k=0;k<K;k++)for(let i=0;i<=n;i++)B[k*(n+1)+i]=Math.SQRT2*Math.sin((k+.5)*Math.PI*i/n)/((k+.5)*Math.PI);
  for(let j=0;j<N*K;j++){a[j]=g();b[j]=g();w[j]=(.13+.012*(j%K))*(j%2?1:-1)*(1+.25*Math.sin(j));}
  let shown=N,slow=0,T=0,s=+hv.value,grow=calm()?1:0,shine=0,W0=0,H0=0,d=1;const size=()=>{d=Math.min(devicePixelRatio||1,2);W0=cv.clientWidth;H0=cv.clientHeight;cv.width=W0*d;cv.height=H0*d;};
  const draw=()=>{const small=W0<800,x0=small?-4:W0*.44,y0=H0*(small?.55:.52),sx=W0-x0+4,sy=H0*(small?.24:.42),end=grow*n,last=Math.min(n,Math.ceil(end));c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W0,H0);if(end<=0)return;c.save();if(grow<1){c.beginPath();c.rect(x0-2,0,sx*grow,H0);c.clip();}
    /* a soft crest of light travels from today into the future */
    const p=(shine%1)*1.5-.25,G=c.createLinearGradient(x0,0,x0+sx,0);for(let q=0;q<=20;q++){const u=q/20,z=(u-p)/.13;G.addColorStop(u,`rgba(255,255,255,${(.115+.15*Math.exp(-z*z)).toFixed(3)})`);}
    c.lineJoin='round';c.lineCap='round';
    for(let k=shown-1;k>=0;k--){W.fill(0);for(let m=0;m<K;m++){const j=k*K+m,z=a[j]*Math.cos(w[j]*T)+b[j]*Math.sin(w[j]*T),o=m*(n+1);for(let i=1;i<=last;i++)W[i]+=z*B[o+i];}
      c.beginPath();let px=x0,py=y0;c.moveTo(px,py);for(let i=1;i<=last;i++){const t=i/n,x=x0+sx*t,y=y0-sy*(Math.exp((.06-s*s/2)*t+s*W[i])-1);c.quadraticCurveTo(px,py,(px+x)/2,(py+y)/2);px=x;py=y;}c.lineTo(px,py);c.strokeStyle=k?G:'#fff';c.lineWidth=k?1:2;c.stroke();}
    c.setLineDash([7,7]);c.strokeStyle='#f5b83d';c.lineWidth=1.7;c.beginPath();for(let i=0;i<=n;i++){const t=i/n;c.lineTo(x0+sx*t,y0-sy*(Math.exp(.06*t)-1));}c.stroke();c.setLineDash([]);c.restore();};
  const show=()=>{lab.textContent=Math.round(hv.value*100)+'%';hv.style.setProperty('--p',((hv.value-hv.min)/(hv.max-hv.min)*100)+'%');};
  let grown=0;hv.oninput=()=>{show();if(calm()){s=+hv.value;draw();}};show();size();addEventListener('resize',()=>{size();draw();});draw();if(calm())return;
  loop(cv,dt=>{T+=dt;shine+=dt/9;grown=Math.min(1,grown+dt/2.4);grow=ease(grown);s+=(+hv.value-s)*(1-Math.exp(-dt*5));draw();if(dt>.03){if(++slow>50&&shown>70){shown=Math.round(shown*.7);slow=0;}}else slow=Math.max(0,slow-1);});};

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
precision highp float;in vec2 q;in vec3 n;in float y;uniform vec3 uE;uniform float uG;out vec4 o;
float line(float v,float k,float w){float f=fwidth(v*k),g=abs(fract(v*k-.5)-.5)/max(f,1e-5);return (1.-smoothstep(w-.5,w+.5,g))*clamp(1.35-f*1.6,0.,1.)+clamp(f*1.6-.35,0.,1.)*.28;}
void main(){vec3 N=normalize(n),V=normalize(uE-vec3(q.x*1.25,y,q.y*1.25));float d=max(dot(N,normalize(vec3(-.55,.75,.35))),0.),r=pow(1.-max(dot(N,V),0.),3.);
 float edge=smoothstep(1.,.86,abs(q.x))*smoothstep(1.,.84,abs(q.y)),lift=smoothstep(-.05,.95,y);
 float a=line(q.y,17.,.55)*(.3+.75*lift+.35*d),b=line(q.x,17.,.45)*(.1+.2*lift+.12*d);
 vec3 c=vec3(.012)+vec3(.105,.11,.12)*d*(.4+lift)+vec3(.10,.105,.115)*r+vec3(.96)*max(a,b);o=vec4(c*edge*uG,1.);}`;
const RV=`#version 300 es
precision highp float;in vec4 v;in vec2 s;out vec2 k;void main(){k=s;gl_Position=v;}`,RF=`#version 300 es
precision highp float;in vec2 k;uniform float uF,uG;out vec4 o;void main(){float e=1.-smoothstep(.45,1.,abs(k.y)),z=(k.x-uF)/.09,t=.86+.14*exp(-z*z),f=smoothstep(0.,.05,k.x)*smoothstep(1.,.95,k.x);o=vec4(mix(vec3(.96,.72,.24),vec3(1.,.9,.66),exp(-z*z)*.7)*t,1.)*e*f*uG;}`;
const mul=(a,b)=>{const r=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];r[i*4+j]=s;}return r;};
Q.surface=function(cv,{onpick,oy:lift=.32,near=5.9}={}){const L=180;/* points of the amber line */
  let A=0,B=0,m=0,T=8,yaw=-.62,pit=.46,pull=.2,vy=0,vp=0,ty=0,tp=0,fl=0,auto=true,hold=0,grow=calm()?1:0,asp=1,small=false,W0=0,H0=0,dpr=1,P,E,drag=null;
  /* the amber line of each model */
  const g=M.gauss(23),z1=Array.from({length:9},()=>[g(),g()]),wave=(u,s)=>{let r=0;for(let k=0;k<9;k++){const f=(k+.5)*Math.PI,q=T*(.16+.03*k);r+=(z1[k][0]*Math.cos(q)+z1[k][1]*Math.sin(q))*Math.SQRT2*Math.sin(f*u)/f;}return clamp(r*s,-.92,.92);};
  let hill=null,hillT=-1;const descend=()=>{/* gradient descent with momentum, from a new start each time */const th=T*.05+2.2,p=[.93*Math.cos(th),.93*Math.sin(th)],v=[0,0],f=H[3],e=.004,a=[p.slice()];for(let i=0;i<260;i++){const gx=(f(p[0]+e,p[1],T)-f(p[0]-e,p[1],T))/(2*e),gz=(f(p[0],p[1]+e,T)-f(p[0],p[1]-e,T))/(2*e);v[0]=.86*v[0]-.0036*gx;v[1]=.86*v[1]-.0036*gz;p[0]=clamp(p[0]+v[0],-.97,.97);p[1]=clamp(p[1]+v[1],-.97,.97);a.push(p.slice());}return a;};
  const path=[u=>[wave(u,.3)+.12*u,2*u-1],u=>[2*u-1,.05+.72*Math.sin(T*.28)],u=>[wave(u,.42),2*u-1],u=>{const i=u*(hill.length-1),j=Math.min(hill.length-2,Math.floor(i)),f=i-j;return[hill[j][0]*(1-f)+hill[j+1][0]*f,hill[j][1]*(1-f)+hill[j+1][1]*f];}];
  const VIEW=[[-.62,.46],[-.75,.4],[.42,.3],[-.5,.74]],mixAt=x=>ease(clamp(m*1.7-(x+1)*.35,0,1)),top=(x,z)=>{const a=H[A](x,z,T);return m<=0?a:a+(H[B](x,z,T)-a)*mixAt(x);};
  const pt=u=>{let p=path[A](u);if(m>0){const q=path[B](u),e=ease(clamp(m,0,1));p=[p[0]+(q[0]-p[0])*e,p[1]+(q[1]-p[1])*e];}return[p[0]*1.25,top(p[0],p[1])+.008,p[1]*1.25];};
  const cam=()=>{const f=1/Math.tan((small?.62:.5)/1),D=small?near:4.25,y=yaw+ty,x=pit+tp;E=[D*Math.cos(x)*Math.sin(y),D*Math.sin(x)+.18,D*Math.cos(x)*Math.cos(y)];const c=[0,.18,0],z=[E[0]-c[0],E[1]-c[1],E[2]-c[2]],l=Math.hypot(...z);z.forEach((v,i)=>z[i]=v/l);const r=Math.hypot(z[0],z[2]),X=[z[2]/r,0,-z[0]/r],Y=[z[1]*X[2]-z[2]*X[1],z[2]*X[0]-z[0]*X[2],z[0]*X[1]-z[1]*X[0]],t=v=>-(v[0]*E[0]+v[1]*E[1]+v[2]*E[2]);
    const view=[X[0],Y[0],z[0],0,X[1],Y[1],z[1],0,X[2],Y[2],z[2],0,t(X),t(Y),t(z),1],n=1,F=20,ox=small?0:-.4,oy=small?lift:.08,pr=[f/asp,0,0,0,0,f,0,0,ox,oy,(F+n)/(n-F),-1,0,0,2*F*n/(n-F),0];P=mul(pr,view);};
  const proj=p=>[P[0]*p[0]+P[4]*p[1]+P[8]*p[2]+P[12],P[1]*p[0]+P[5]*p[1]+P[9]*p[2]+P[13],P[2]*p[0]+P[6]*p[1]+P[10]*p[2]+P[14],P[3]*p[0]+P[7]*p[1]+P[11]*p[2]+P[15]];
  const size=()=>{W0=cv.clientWidth;H0=cv.clientHeight;asp=W0/H0;small=W0<900;cv.width=Math.round(W0*dpr);cv.height=Math.round(H0*dpr);};
  let draw;const gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});
  if(gl){const prog=(v,f)=>{const p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(([t,s])=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o);});gl.linkProgram(p);return new Proxy({p,c:{}},{get:(o,k)=>k==='p'?o.p:o.c[k]||(o.c[k]=gl.getUniformLocation(o.p,k))});};
    const s=prog(VS,FS),r=prog(RV,RF),n=200,v=new Float32Array((n+1)*(n+1)*2),ix=new Uint32Array(n*n*6);let k=0;for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){v[k++]=2*i/n-1;v[k++]=2*j/n-1;}k=0;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const o=j*(n+1)+i;ix.set([o,o+1,o+n+1,o+1,o+n+2,o+n+1],k);k+=6;}
    const va=gl.createVertexArray();gl.bindVertexArray(va);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);const l=gl.getAttribLocation(s.p,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);
    const vr=gl.createVertexArray(),rb=gl.createBuffer(),R=new Float32Array((L+1)*12);gl.bindVertexArray(vr);gl.bindBuffer(gl.ARRAY_BUFFER,rb);gl.bufferData(gl.ARRAY_BUFFER,R.byteLength,gl.DYNAMIC_DRAW);[['v',4,0],['s',2,16]].forEach(([a,c,o])=>{const l=gl.getAttribLocation(r.p,a);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,c,gl.FLOAT,false,24,o);});
    gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,1);
    draw=()=>{cam();const G=ease(grow);gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.disable(gl.BLEND);gl.useProgram(s.p);gl.uniform1f(s.uT,T);gl.uniform1f(s.uM,m);gl.uniform1i(s.uA,A);gl.uniform1i(s.uB,B);gl.uniform1f(s.uG,G);gl.uniform3fv(s.uE,E);gl.uniformMatrix4fv(s.uP,false,P);gl.bindVertexArray(va);gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_INT,0);
      const q=[];for(let i=0;i<=L;i++)q.push(proj(pt(i/L)));const hw=2.1;for(let i=0;i<=L;i++){const a=q[Math.max(0,i-1)],b=q[Math.min(L,i+1)],c=q[i];let dx=(b[0]/b[3]-a[0]/a[3])*W0,dy=(b[1]/b[3]-a[1]/a[3])*H0;const l=Math.hypot(dx,dy)||1,nx=-dy/l*2*hw/W0*c[3],ny=dx/l*2*hw/H0*c[3],z=c[2]-.012*c[3];R.set([c[0]+nx,c[1]+ny,z,c[3],i/L,1,c[0]-nx,c[1]-ny,z,c[3],i/L,-1],i*12);}
      gl.enable(gl.BLEND);gl.useProgram(r.p);gl.uniform1f(r.uF,fl*1.3-.15);gl.uniform1f(r.uG,G);gl.bindVertexArray(vr);gl.bindBuffer(gl.ARRAY_BUFFER,rb);gl.bufferSubData(gl.ARRAY_BUFFER,0,R);gl.drawArrays(gl.TRIANGLE_STRIP,0,(L+1)*2);};
    cv.addEventListener('webglcontextlost',e=>{e.preventDefault();draw=()=>{};});
  }else{/* no WebGL2: the same sheet as slices, far to near */const c=cv.getContext('2d');draw=()=>{cam();c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle='#000';c.fillRect(0,0,W0,H0);const xy=p=>{const q=proj(p);return[(q[0]/q[3]+1)/2*W0,(1-q[1]/q[3])/2*H0];},n=34,dir=Math.cos(yaw+ty)>0?1:-1;c.globalAlpha=ease(grow);
      for(let j=0;j<=n;j++){const z=dir*(2*j/n-1),e=Math.min(1,(1-Math.abs(z))*6+.05);c.beginPath();for(let i=0;i<=70;i++){const x=2*i/70-1;c.lineTo(...xy([x*1.25,top(x,z),z*1.25]));}c.fillStyle='#000';c.fill();c.strokeStyle=`rgba(255,255,255,${(.7*e).toFixed(2)})`;c.lineWidth=1;c.stroke();}
      c.beginPath();for(let i=0;i<=L;i++)c.lineTo(...xy(pt(i/L)));c.strokeStyle='#f5b83d';c.lineWidth=2;c.stroke();c.globalAlpha=1;};}
  const pick=(k,user)=>{if(user)auto=false;if(k===(m>0?B:A))return;if(m>0){if(m>.5)A=B;m=0;}B=k;if(k===3)hill=descend();if(calm()){A=k;m=0;hill=hill||descend();draw();}else m=1e-4;pull=1.5;hold=0;if(onpick)onpick(k);};
  cv.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button)return;drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId);cv.classList.add('held');pull=0;});
  cv.addEventListener('pointermove',e=>{if(drag){vy=-(e.clientX-drag[0])*.0052;vp=e.pointerType==='touch'?0:(e.clientY-drag[1])*.0036;drag=[e.clientX,e.clientY];yaw+=vy;pit=clamp(pit+vp,.16,1.1);vy*=60;vp*=60;if(calm())draw();}});
  ['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,()=>{drag=null;cv.classList.remove('held');}));let mx=0,my=0;addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;}},{passive:true});
  dpr=Math.min(devicePixelRatio||1,2);size();new ResizeObserver(()=>{size();draw();}).observe(cv);draw();
  let slow=0;if(!calm())loop(cv,dt=>{T+=dt;fl=(fl+dt/5.5)%1;grow=Math.min(1,grow+dt/1.8);if(m>0){m+=dt/2.6;if(m>=1){A=B;m=0;}}else if(auto&&(hold+=dt)>9)pick((A+1)%4);
    if(!drag){yaw+=vy*dt+dt*.05*Math.cos(T*.11);{const k=1-Math.exp(-dt*pull),v=VIEW[m>0?B:A];yaw+=(v[0]-yaw)*k;pit+=(v[1]-pit)*k;pull+=(.2-pull)*(1-Math.exp(-dt*.7));}pit=clamp(pit+vp*dt,.16,1.1);const f=Math.exp(-dt*3.2);vy*=f;vp*=f;}const f=1-Math.exp(-dt*2.5);ty+=(mx*-.22-ty)*f;tp+=(my*.12-tp)*f;const t0=performance.now();draw();
    /* a weak graphics chip gets fewer pixels, never fewer frames */if(dt>.034||performance.now()-t0>24){if(++slow>40&&dpr>1){dpr=1;size();slow=0;}}else slow=Math.max(0,slow-1);});
  return{pick,get now(){return m>0?B:A;}};};
Q.surface.H=H;
})();
