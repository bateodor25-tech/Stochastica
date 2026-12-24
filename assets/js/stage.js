/* The stage: interactive figures in three dimensions, for the simulators of kind '3d'.

   const s=Q.stage(box,{label,x:{r:[a,b],l,f,t},y:{…},z:{…},size:[half width,half depth,height],yaw,pitch,h,probe,ready});
   Data coordinates: x and y lie on the floor, z stands up. Objects keep their data, so every call works before Three.js has arrived,
   and the same data feed a plain 2D drawing when the browser has no WebGL.
     s.surface({f,n,lines,amber,alpha})   s.line({pts,c,w,a,dash,top,ghost})   s.segs({list,…})   s.dots({pts,c,r,col})   s.quads({list,c,a})   s.wall({pts,base,c,a})
     s.label({at,text,c})   s.handle({at,label,path,range,step,move} | {at,label,free,move})
   Each returns {set(options),show(bool)}. When the number of points stays the same, a new shape is reached by moving, not by jumping.
     s.look(yaw,pitch,zoom)   s.play(ms,f,done)   s.snap(f)   s.cut(surface,axis,value)   s.say(text)   s.draw()   s.dispose()
   Nothing is drawn while nothing moves. Nothing here runs at load time, so the tests can read this file without a browser. */
(function(){
'use strict';
const TAU=2*Math.PI,RAD=Math.PI/180,COL=()=>Plot.C,hex=c=>{const h=COL()[c]||c||'#f2f2f2',n=parseInt(h.slice(1),16);return[(n>>16)/255,(n>>8&255)/255,(n&255)/255];};
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],norm=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l];};

/* ---- the camera: pure maths, shared by WebGL, the labels, the pointer and the 2D drawing ---- */
const FOV=26*RAD;
function camera(yaw,pitch,D,target,W,H){const cp=Math.cos(pitch),Z=[cp*Math.sin(yaw),Math.sin(pitch),cp*Math.cos(yaw)],X=[Math.cos(yaw),0,-Math.sin(yaw)],Y=[-Math.sin(pitch)*Math.sin(yaw),cp,-Math.sin(pitch)*Math.cos(yaw)],E=[0,1,2].map(i=>target[i]+Z[i]*D),f=1/Math.tan(FOV/2),asp=W/H;
  return{E,X,Y,Z,D,project(w){const v=[w[0]-E[0],w[1]-E[1],w[2]-E[2]],d=-dot(v,Z);return[(dot(v,X)*f/asp/d+1)/2*W,(1-dot(v,Y)*f/d)/2*H,d];},
    ray(px,py){const a=(px/W*2-1)*asp/f,b=(1-py/H*2)/f;return{o:E,d:norm([0,1,2].map(i=>X[i]*a+Y[i]*b-Z[i]))};}};}
/* the distance from which the box fits for every turn, so that turning never zooms */
function fit(pitch,size,target,W,H,pad){const f=1/Math.tan(FOV/2),asp=W/H,kx=(1-2*pad[0]/W)*asp/f,up=(1-2*pad[1]/H)/f,dn=(1-2*pad[2]/H)/f,cp=Math.cos(pitch),sp=Math.sin(pitch);let D=1;
  for(let a=0;a<24;a++){const y=a/24*TAU,X=[Math.cos(y),0,-Math.sin(y)],Z=[cp*Math.sin(y),sp,cp*Math.cos(y)],Y=[-sp*Math.sin(y),cp,-sp*Math.cos(y)];for(let i=0;i<8;i++){const p=[(i&1?1:-1)*size[0]-target[0],(i&4?size[2]:0)-target[1],(i&2?1:-1)*size[1]-target[2]],c=dot(p,Y);D=Math.max(D,dot(p,Z)+Math.abs(dot(p,X))/kx,dot(p,Z)+(c>0?c/up:-c/dn));}}return D;}
function ticks(a,b,n){const raw=(b-a)/n,m=Math.pow(10,Math.floor(Math.log10(raw))),r=raw/m,s=(r<1.5?1:r<3.2?2:r<7?5:10)*m,o=[];for(let v=Math.ceil(a/s-1e-9)*s;v<=b+s*1e-6;v+=s)o.push(Math.abs(v)<s*1e-9?0:v);const d=Math.max(0,Math.ceil(-Math.log10(s)-1e-9));return{o,f:v=>v.toFixed(d).replace('-','−')};}
/* walk along a ray until it goes through the sheet: h(x,z) is the height above the floor, NaN outside */
function march(ray,h,a,b){let was=NaN,step=(b-a)/160;for(let t=a;t<b;t+=step){const at=t=>ray.o[1]+ray.d[1]*t-h(ray.o[0]+ray.d[0]*t,ray.o[2]+ray.d[2]*t),d=at(t);if(was*d<0){let p=t-step,q=t;for(let i=0;i<14;i++){const m=(p+q)/2;if(at(m)*was>0)p=m;else q=m;}return[ray.o[0]+ray.d[0]*q,ray.o[2]+ray.d[2]*q];}was=d;}return null;}

/* ---- loading: one script tag, once, from the same folder ---- */
const load=()=>window.THREE3?Promise.resolve(window.THREE3):Q.js('vendor/three.min.js').then(()=>window.THREE3||Promise.reject());

const css=`.x3{position:relative;outline:0;user-select:none;-webkit-user-select:none}.x3 canvas{display:block;width:100%;touch-action:pan-y;cursor:grab}.x3.held canvas{cursor:grabbing}.x3:focus-visible{outline:2px solid var(--amber);outline-offset:3px;border-radius:2px}
.x3 i,.x3 b{position:absolute;left:0;top:0;font:500 13px/16px Geist,system-ui,sans-serif;white-space:nowrap;pointer-events:none;will-change:transform;color:#9a9a9a}.x3 i.t{color:#c4c4c4}.x3 b{background:rgba(0,0,0,.74);padding:1px 5px;border-radius:3px;font-weight:500}.x3 b.pin{width:9px;height:9px;padding:0;border-radius:50%;background:#fff;box-shadow:0 0 0 2.5px #000}
.x3 button.hd{position:absolute;left:0;top:0;width:44px;height:44px;margin:-22px 0 0 -22px;padding:0;border:0;background:none;touch-action:none;cursor:grab;outline:0}.x3 button.hd::before{content:"";position:absolute;inset:13px;border-radius:50%;background:var(--amber);box-shadow:0 0 0 3px #000,0 0 0 4.5px var(--amber);transition:inset .15s}.x3 button.hd:hover::before,.x3 button.hd:focus-visible::before{inset:11px}.x3 button.hd:focus-visible::before{box-shadow:0 0 0 3px #000,0 0 0 5px #fff}.x3 button.hd:active{cursor:grabbing}
.x3bar{display:flex;flex-wrap:wrap;gap:0 22px;font-size:14px}.x3bar button{min-height:44px;background:none;border:0;padding:0;color:var(--mut);cursor:pointer}.x3bar button:hover{color:var(--ink)}.x3bar .x3hint{margin-left:auto;align-self:center;color:var(--dim)}.x3say{color:var(--mut);font-size:15px;line-height:1.5;min-height:46px;max-width:78ch;margin:2px 0 14px}.x3no{color:var(--mut);font-size:14px;padding:4px 0}
.x3now{display:flex;gap:14px;align-items:baseline;font-size:18px;line-height:1.5;margin:0 0 14px;max-width:76ch}.x3now small{color:var(--amber);font-size:14px;white-space:nowrap}.x3task{border-top:1px solid var(--line);padding:16px 0 20px;margin-bottom:18px}.x3task:first-child{border-top:0;padding-top:0}.x3task p+p{margin-top:10px}.x3task .btn,.x3out .btn{min-height:44px;margin:14px 10px 0 0}.x3task .link{min-height:44px;margin:6px 16px 0 0}.btn.amb{background:var(--amber);border-color:var(--amber);color:#000;font-weight:500}.btn.amb:hover{background:#ffc95a}.x3task .ctl,.x3ctl .ctl{margin-top:14px}.x3ctl .seg button,.x3task .seg button{min-height:44px}.x3out{border-top:1px solid var(--line);margin-top:44px;padding-top:28px}.x3out h2{font-size:34px;margin-bottom:16px}.x3ctl details summary{min-height:44px;display:flex;align-items:center}
.x3sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
@media(max-width:980px){.x3bar{gap:0 18px;margin-top:4px}.x3bar .x3hint{margin-left:0;width:100%}.x3now{flex-direction:column;gap:0}.x3now{font-size:17px}.x3task{border-top:0;padding-top:4px}.x3out{margin-top:30px}}`;
const style=()=>{if(!document.getElementById('x3css')){const e=document.createElement('style');e.id='x3css';e.textContent=css;document.head.appendChild(e);}};

/* ---- shaders ---- */
const LINE_V=`attribute vec3 A,B;attribute vec4 C;uniform vec2 R;uniform float W,cap,pull;varying vec4 c;varying vec3 k;varying float L;
void main(){vec4 a=projectionMatrix*viewMatrix*vec4(A,1.),b=projectionMatrix*viewMatrix*vec4(B,1.);vec2 p=a.xy/a.w*R*.5,q=b.xy/b.w*R*.5,d=q-p;float l=max(length(d),1e-4),e=position.x,s=e*2.-1.,h=W*.5+1.;d/=l;vec4 v=mix(a,b,e);
v.xy+=(vec2(-d.y,d.x)*position.y*h+d*s*cap*h)/(R*.5)*v.w;v.z-=pull*v.w;k=vec3(e*l+s*cap*h,position.y*h,1.)*v.w;L=l;c=C;gl_Position=v;}`,
LINE_F=`uniform float W,cap,G;varying vec4 c;varying vec3 k;varying float L;void main(){vec2 p=k.xy/k.z;float x=cap>0.?max(max(-p.x,p.x-L),0.):0.,d=length(vec2(x,p.y));float a=c.a*G*(1.-smoothstep(W*.5-.5,W*.5+.5,d));if(a<.004)discard;gl_FragColor=vec4(c.rgb,a);}`,
DOT_V=`attribute vec4 C;attribute float S;uniform float dpr;varying vec4 c;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);gl_PointSize=(S*2.+1.)*dpr;c=C;}`,
DOT_F=`varying vec4 c;uniform float G;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p),w=fwidth(r);if(r>1.)discard;vec3 n=vec3(p.x,-p.y,sqrt(1.-r));float d=.5+.55*max(dot(n,vec3(-.42,.68,.6)),0.);gl_FragColor=vec4(c.rgb*d*(1.-.5*smoothstep(.62,1.,r)),c.a*G*(1.-smoothstep(1.-w*1.4,1.,r)));}`,
FLAT_V=`attribute vec4 C;varying vec4 c;uniform float pull;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);gl_Position.z-=pull*gl_Position.w;c=C;}`,FLAT_F=`varying vec4 c;uniform float G;void main(){gl_FragColor=vec4(c.rgb,c.a*G);}`,
SURF_V=`attribute vec3 N;attribute vec2 Q;attribute float M;varying vec3 n,w;varying vec2 q;varying float m;void main(){n=N;w=position;q=Q;m=M;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
SURF_F=`varying vec3 n,w;varying vec2 q;varying float m;uniform vec3 eye;uniform vec2 K;uniform vec4 cut;uniform float top,G,E;
float line(float v,float t){float f=fwidth(v),g=abs(fract(v-.5)-.5)/max(f,1e-5);return(1.-smoothstep(t-.5,t+.5,g))*clamp(1.3-f*1.8,0.,1.);}
void main(){if(dot(cut.xyz,w)>cut.w||w.y>top*1.003||w.y<-.003)discard;vec3 N=normalize(n),V=normalize(eye-w);if(dot(N,V)<0.)N=-N;float t=clamp(w.y/top,0.,1.),d=max(dot(N,normalize(vec3(-.5,.75,.42))),0.),r=pow(1.-max(dot(N,V),0.),3.),g=mix(.045,.56,pow(t,1.15));
vec3 c=vec3(g)*(.42+.78*d)+vec3(.05)*r;c=mix(c,vec3(.93,.68,.22)*(.3+.75*d),m*.9);float a=max(line(q.x*K.x,.6),line(q.y*K.y,.6)),e=E>0.?line(t*E,.6):0.;c=mix(c,mix(c+vec3(.2),vec3(1.),g*1.1),max(a*.62,e*.75));gl_FragColor=vec4(c,G);}`;

Q.stage=function(box,o){style();const el=Q.ui.el,calm=()=>!!(Q.calm&&Q.calm()),size=o.size||[1.25,1.25,.95],target=[0,size[2]*(o.aim||.4),0],ax={x:{...o.x},y:{...o.y},z:{...o.z}};
  const root=box.appendChild(el('div',{className:'x3',tabIndex:0,role:'group'})),cv=root.appendChild(el('canvas',{role:'img'})),bar=box.appendChild(el('div',{className:'x3bar'})),say=box.appendChild(el('p',{className:'x3say'})),live=box.appendChild(el('p',{className:'x3sr','aria-live':'polite'}));
  root.setAttribute('aria-label',(o.label||'A figure in three dimensions')+'. Arrow keys turn it, plus and minus zoom, zero resets.');cv.setAttribute('aria-label',o.label||'A figure in three dimensions');say.id='x3s'+(Q.stage.n=(Q.stage.n||0)+1);root.setAttribute('aria-describedby',say.id);
  let W=1,H=1,dpr=1,T=null,R=null,scene,lens,c2=null,gone=false,seen=true,id=0,last=0,cam=null,quad=-1,said=0,snap=0,note=null;
  const home={yaw:(o.yaw===undefined?-32:o.yaw)*RAD,pit:(o.pitch===undefined?26:o.pitch)*RAD,zoom:o.zoom||1},v={...home},go={...home};let vy=0,vp=0,free=false;
  const objs=[],labels=[],handles=[],plays=[];
  const w3=(x,y,z)=>{const a=ax.x.r,b=ax.y.r,c=ax.z.r;return[((x-a[0])/(a[1]-a[0])*2-1)*size[0],(z-c[0])/(c[1]-c[0])*size[2],(1-(y-b[0])/(b[1]-b[0])*2)*size[1]];};
  const d3=w=>{const a=ax.x.r,b=ax.y.r,c=ax.z.r;return[a[0]+(w[0]/size[0]+1)/2*(a[1]-a[0]),b[0]+(1-w[2]/size[1])/2*(b[1]-b[0]),c[0]+w[1]/size[2]*(c[1]-c[0])];};
  const P=p=>w3(p[0],p[1],p[2]);

  /* ---- objects. cur moves towards goal; both are in stage coordinates ---- */
  class Thing{constructor(q){this.o={a:1,...q};this.on=q.on!==false;this.dirty=true;objs.push(this);this.fill();draw();}
    set(q){Object.assign(this.o,q);if('on'in q){this.on=!!q.on;if(this.m)this.vis();}this.fill();draw();return this;}
    show(b){if(this.on!==!!b){this.on=!!b;if(this.m)this.vis();draw();}return this;}
    /* change how it is drawn, not its shape */
    tune(q){Object.assign(this.o,q);draw();return this;}
    vis(){this.m.forEach(x=>x.visible=this.on);}
    aim(g){this.goal=g;if(!this.cur||this.cur.length!==g.length||snap||calm()||!this.on||this.o.jump){this.cur=g.slice();this.move=false;}else this.move=true;this.dirty=true;}
    step(k){if(!this.move)return false;let m=0;const a=this.cur,b=this.goal;for(let i=0;i<a.length;i++){const d=b[i]-a[i];a[i]+=d*k;const e=Math.abs(d);if(e>m)m=e;}if(m<4e-4){a.set(b);this.move=false;}this.dirty=true;return this.move;}
    kill(){const i=objs.indexOf(this);if(i>=0)objs.splice(i,1);if(this.m)this.m.forEach(x=>{scene.remove(x);x.geometry.dispose();x.material.dispose();});this.m=null;draw();}
    mat(vs,fs,u,x={}){return new T.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms:{G:{value:1},...u},transparent:true,depthWrite:false,side:T.DoubleSide,depthTest:!this.o.top,...x});}
    add(m,order){m.frustumCulled=false;m.renderOrder=this.o.order||order;m.visible=this.on;scene.add(m);(this.m=this.m||[]).push(m);return m;}
    /* a buffer is made once and only grows */
    attr(g,name,arr,n,inst){let a=g.attributes[name];if(!a||a.array.length<arr.length){a=inst?new T.InstancedBufferAttribute(new Float32Array(arr.length),n):new T.BufferAttribute(new Float32Array(arr.length),n);a.setUsage(T.DynamicDrawUsage);g.setAttribute(name,a);}a.array.set(arr);a.needsUpdate=true;}
    /* when a buffer must grow, the old graphics memory is given back first */
    room(n){if(this.cap===undefined||n>this.cap){if(this.cap!==undefined){const g=this.m[0].geometry;g.dispose();Object.keys(g.attributes).forEach(k=>{if(k!=='position'||this.own)g.deleteAttribute(k);});}this.cap=n;}}}

  class Lines extends Thing{/* pts: one line, or list: many pieces */
    fill(){const q=this.o,g=[],col=[];const put=(a,b,i)=>{g.push(...P(a),...P(b));const c=hex(q.col?q.col(i):q.c);col.push(...c,q.alpha?q.alpha(i):q.a);};
      if(q.pts){let p=q.pts;if(q.dash){const L=[0],w=p.map(P);for(let i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(...[0,1,2].map(j=>w[i][j]-w[i-1][j])));const n=Math.max(2,Math.round(L[L.length-1]/(q.dash===true?.045:q.dash))),at=s=>{let i=1;while(i<L.length-1&&L[i]<s)i++;const f=(s-L[i-1])/((L[i]-L[i-1])||1);return p[i-1].map((x,j)=>x+(p[i][j]-x)*f);};if(L[L.length-1]>0)for(let i=0;i<n;i+=2)put(at(i/n*L[L.length-1]),at(Math.min(1,(i+1)/n)*L[L.length-1]),i);}else for(let i=1;i<p.length;i++)put(p[i-1],p[i],i-1);}
      (q.list||[]).forEach((s,i)=>put(s[0],s[1],i));this.col=new Float32Array(col);this.aim(new Float32Array(g));}
    gl(){const n=this.cur.length/6;if(!this.m){const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array([0,-1,0,1,-1,0,1,1,0,0,1,0]),3));g.setIndex([0,1,2,0,2,3]);const u=()=>({R:{value:new T.Vector2()},W:{value:1},cap:{value:this.o.a<1||this.o.butt?0:1},pull:{value:this.o.pull===undefined?.0022:this.o.pull}});this.add(new T.Mesh(g,this.mat(LINE_V,LINE_F,u())),4);if(this.o.ghost){const m=this.add(new T.Mesh(g,this.mat(LINE_V,LINE_F,u(),{depthFunc:T.GreaterDepth})),3);m.material.uniforms.G.value=.28;}}
      this.room(n);const g=this.m[0].geometry,a=new Float32Array(n*3),b=new Float32Array(n*3);for(let i=0;i<n;i++){a.set(this.cur.subarray(i*6,i*6+3),i*3);b.set(this.cur.subarray(i*6+3,i*6+6),i*3);}if(n){this.attr(g,'A',a,3,1);this.attr(g,'B',b,3,1);this.attr(g,'C',this.col,4,1);}g.instanceCount=n;}
    tick(){/* part: show only the first pieces, for a line that grows */if(this.cur.length)this.m[0].geometry.instanceCount=Math.round(this.cur.length/6*(this.o.part===undefined?1:this.o.part));this.m.forEach(m=>{const u=m.material.uniforms;u.R.value.set(W*dpr,H*dpr);u.W.value=(this.o.w||2)*dpr;});}
    flat(c){c.lineWidth=this.o.w||2;for(let i=0;i<this.cur.length*(this.o.part===undefined?1:this.o.part);i+=6){const k=i/6*4,a=cam.project(this.cur.subarray(i,i+3)),b=cam.project(this.cur.subarray(i+3,i+6));c.strokeStyle=`rgba(${[0,1,2].map(j=>Math.round(this.col[k+j]*255))},${this.col[k+3]})`;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();}}}

  class Dots extends Thing{
    fill(){const q=this.o,n=q.pts.length;this.col=new Float32Array(n*4);this.sz=new Float32Array(n);const g=new Float32Array(n*3);q.pts.forEach((p,i)=>{g.set(P(p),i*3);this.col.set([...hex(q.col?q.col(i):q.c),q.alpha?q.alpha(i):q.a],i*4);this.sz[i]=typeof q.r==='function'?q.r(i):q.r||4;});this.aim(g);}
    gl(){if(!this.m){this.own=true;this.add(new T.Points(new T.BufferGeometry(),this.mat(DOT_V,DOT_F,{dpr:{value:1}},{depthWrite:!this.o.top})),5);}const g=this.m[0].geometry,n=this.cur.length/3;this.room(n);if(n){this.attr(g,'position',this.cur,3);this.attr(g,'C',this.col,4);this.attr(g,'S',this.sz,1);}g.setDrawRange(0,n);}
    tick(){this.m[0].material.uniforms.dpr.value=dpr;}
    flat(c){const q=[];for(let i=0;i<this.sz.length;i++)q.push([...cam.project(this.cur.subarray(i*3,i*3+3)),i]);q.sort((a,b)=>b[2]-a[2]).forEach(p=>{const k=p[3]*4;c.fillStyle=`rgba(${[0,1,2].map(j=>Math.round(this.col[k+j]*255))},${this.col[k+3]})`;c.beginPath();c.arc(p[0],p[1],this.sz[p[3]],0,7);c.fill();});}}

  class Quads extends Thing{/* four corners each. pts and base: a wall that hangs from a line down to a height */
    fill(){const q=this.o,L=q.pts?q.pts.slice(1).map((p,i)=>{const a=q.pts[i],b0=typeof q.base==='function'?q.base(a):q.base||ax.z.r[0],b1=typeof q.base==='function'?q.base(p):q.base||ax.z.r[0];return[a,p,[p[0],p[1],b1],[a[0],a[1],b0]];}):q.list||[],g=new Float32Array(L.length*12);this.col=new Float32Array(L.length*16);L.forEach((k,i)=>{const c=[...hex(q.col?q.col(i):q.c),q.alpha?q.alpha(i):q.a];k.forEach((p,j)=>{g.set(P(p),i*12+j*3);this.col.set(c,i*16+j*4);});});this.aim(g);}
    gl(){const n=this.cur.length/12;if(!this.m){this.own=true;const solid=this.o.a>=1;this.add(new T.Mesh(new T.BufferGeometry(),this.mat(FLAT_V,FLAT_F,{pull:{value:this.o.pull||0}},{depthWrite:solid,transparent:!solid})),this.o.order||(solid?1:2));}const g=this.m[0].geometry,grow=this.cap===undefined||n>this.cap;this.room(n);if(grow&&n){const ix=new(n*4>65535?Uint32Array:Uint16Array)(n*6);for(let i=0;i<n;i++)ix.set([0,1,2,0,2,3].map(j=>i*4+j),i*6);g.setIndex(new T.BufferAttribute(ix,1));}if(n){this.attr(g,'position',this.cur,3);this.attr(g,'C',this.col,4);}g.setDrawRange(0,n*6);}
    tick(){}
    flat(c){for(let i=0;i<this.cur.length/12;i++){const k=i*16;c.fillStyle=`rgba(${[0,1,2].map(j=>Math.round(this.col[k+j]*255))},${this.col[k+3]})`;c.beginPath();for(let j=0;j<4;j++){const p=cam.project(this.cur.subarray(i*12+j*3,i*12+j*3+3));c.lineTo(p[0],p[1]);}c.fill();}}}

  class Surface extends Thing{
    fill(){const q=this.o,[n,m]=q.n||[72,72],xr=q.x||ax.x.r,yr=q.y||ax.y.r,K=(n+1)*(m+1),g=new Float32Array(K*2),z=ax.z.r;this.nx=n;this.ny=m;const a=w3(xr[0],yr[0],0),b=w3(xr[1],yr[1],0);this.ext=[a[0],b[0],a[2],b[2]];
      for(let j=0,k=0;j<=m;j++)for(let i=0;i<=n;i++,k++){const x=xr[0]+(xr[1]-xr[0])*i/n,y=yr[0]+(yr[1]-yr[0])*j/m,h=q.f(x,y);g[k]=M.clamp((h-z[0])/(z[1]-z[0]),-.6,1.8)*size[2]||0;g[K+k]=q.amber?Math.min(1,Math.max(0,q.amber(x,y))):0;}this.aim(g);}
    height(X,Z){const[a,b,c,d]=this.ext,n=this.nx,m=this.ny,u=(X-a)/(b-a)*n,v=(Z-c)/(d-c)*m;if(!(u>=0&&u<=n&&v>=0&&v<=m))return NaN;const i=Math.min(n-1,u|0),j=Math.min(m-1,v|0),f=u-i,g=v-j,k=j*(n+1)+i,h=this.cur;return(h[k]*(1-f)+h[k+1]*f)*(1-g)+(h[k+n+1]*(1-f)+h[k+n+2]*f)*g;}
    gl(){const n=this.nx,m=this.ny,K=(n+1)*(m+1),[a,b,c,d]=this.ext,q=this.o;if(!this.m){const g=new T.BufferGeometry(),ix=new Uint32Array(n*m*6);for(let j=0,k=0;j<m;j++)for(let i=0;i<n;i++,k+=6){const o=j*(n+1)+i;ix.set([o,o+1,o+n+1,o+1,o+n+2,o+n+1],k);}g.setIndex(new T.BufferAttribute(ix,1));const uv=new Float32Array(K*2);for(let j=0,k=0;j<=m;j++)for(let i=0;i<=n;i++){uv[k++]=i/n;uv[k++]=j/m;}g.setAttribute('Q',new T.BufferAttribute(uv,2));this.p=new Float32Array(K*3);this.nn=new Float32Array(K*3);const solid=q.a>=1;this.add(new T.Mesh(g,this.mat(SURF_V,SURF_F,{eye:{value:new T.Vector3()},K:{value:new T.Vector2(...(q.lines||[12,12]))},cut:{value:new T.Vector4(0,0,0,1)},top:{value:size[2]},E:{value:q.contour||0}},{transparent:!solid,depthWrite:solid||!!q.write,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1})),q.order||(solid?0:2));}
      const h=this.cur,p=this.p,N=this.nn,dx=(b-a)/n,dz=(d-c)/m,s=n+1;for(let j=0,k=0;j<=m;j++)for(let i=0;i<=n;i++,k++){const l=i?k-1:k,r=i<n?k+1:k,u=j?k-s:k,w=j<m?k+s:k,gx=(h[r]-h[l])/(dx*(r-l)),gz=(h[w]-h[u])/(dz*(w-u)/s),e=1/Math.sqrt(gx*gx+gz*gz+1);p[k*3]=a+dx*i;p[k*3+1]=h[k];p[k*3+2]=c+dz*j;N[k*3]=-gx*e;N[k*3+1]=e;N[k*3+2]=-gz*e;}
      const g=this.m[0].geometry;this.attr(g,'position',p,3);this.attr(g,'N',N,3);this.attr(g,'M',h.subarray(K),1);}
    tick(){const u=this.m[0].material.uniforms;u.eye.value.set(...cam.E);u.G.value=this.o.a;if(this.cutAt)u.cut.value.set(...this.cutAt);}
    flat(c){const[a,b,q,d]=this.ext,n=this.nx,m=this.ny,L=26,back=Math.cos(v.yaw)>0?(q<d?1:-1):(q<d?-1:1);for(let e=0;e<=L;e++){const j=Math.round((back>0?e:L-e)/L*m),Z=q+(d-q)*j/m;let A=0;const run=[[]];for(let i=0;i<=n;i+=2){const X=a+(b-a)*i/n,k=j*(n+1)+i;if(this.cutAt&&this.cutAt[0]*X+this.cutAt[2]*Z>this.cutAt[3]||this.cur[k]>size[2]*1.01||this.cur[k]<-.01){if(run[run.length-1].length)run.push([]);continue;}run[run.length-1].push([X,this.cur[k],Z]);A=Math.max(A,this.cur[(n+1)*(m+1)+k]);}
        for(const r of run)if(r.length>1){const p=r.map(q=>cam.project(q)),line=()=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));};if(this.o.a>=1){line();for(const q of[r[r.length-1],r[0]]){const f=cam.project([q[0],0,q[2]]);c.lineTo(f[0],f[1]);}c.fillStyle='rgba(0,0,0,.85)';c.fill();}line();c.strokeStyle=A>.5?'rgba(245,184,61,.8)':`rgba(255,255,255,${this.o.a>=1?.5:.2})`;c.lineWidth=1;c.stroke();}}}}

  /* ---- frame, grid and labels of the axes ---- */
  const frame=new Lines({list:[],a:1,butt:true,w:1,pull:0,jump:true,order:-2}),pool=[],wide={},mc=document.createElement('canvas').getContext('2d');objs.splice(objs.indexOf(frame),1);
  const tk=k=>{const a=ax[k],n=k==='z'?4:W<520?4:5,q=ticks(a.r[0],a.r[1],n);return(a.t||q.o).map(v=>[v,(a.f||q.f)(v)]);},width=s=>{if(wide[s])return wide[s];mc.font='500 13px Geist, system-ui, sans-serif';return wide[s]=mc.measureText(s).width;};
  function grid(){const x=ax.x.r,y=ax.y.r,z=ax.z.r,far=[Math.sin(v.yaw)>0?x[0]:x[1],Math.cos(v.yaw)>0?y[1]:y[0]],L=[],C=[],add=(a,b,c)=>{L.push([a,b]);C.push(c);},in_=(v,r)=>v>r[0]+1e-9*(r[1]-r[0])&&v<r[1]-1e-9*(r[1]-r[0]);
    tk('x').forEach(t=>{if(in_(t[0],x))add([t[0],y[0],z[0]],[t[0],y[1],z[0]],'#1e1e1e');});tk('y').forEach(t=>{if(in_(t[0],y))add([x[0],t[0],z[0]],[x[1],t[0],z[0]],'#1e1e1e');});
    [[x[0],y[0],x[1],y[0]],[x[1],y[0],x[1],y[1]],[x[1],y[1],x[0],y[1]],[x[0],y[1],x[0],y[0]]].forEach(e=>add([e[0],e[1],z[0]],[e[2],e[3],z[0]],'#4a4a4a'));
    if(!ax.z.off){tk('z').forEach(t=>{if(t[0]>z[0]){add([far[0],y[0],t[0]],[far[0],y[1],t[0]],'#1c1c1c');add([x[0],far[1],t[0]],[x[1],far[1],t[0]],'#1c1c1c');}});add([far[0],far[1],z[0]],[far[0],far[1],z[1]],'#2a2a2a');}
    frame.set({list:L,col:i=>C[i]});}
  function names(){let n=0;const put=(s,x,y,k,cls,bx)=>{const w=width(s),r=[x-w/2-3,y-8,x+w/2+3,y+8];if(r[0]<-2||r[2]>W+2){if(cls!=='t'&&(r[0]<-16||r[2]>W+16))return;const d=r[0]<0?-r[0]:W-r[2];if(r[0]<0||r[2]>W){x+=d;r[0]+=d;r[2]+=d;}}if(y>H-7)y=H-8;if(y<9)y=9;for(const q of bx)if(r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1])return;bx.push(r);const e=pool[n]||(pool[n]=root.appendChild(el('i',{'aria-hidden':'true'})));n++;if(e._s!==s){e._s=s;e.textContent=s;}const c=cls||'';if(e.className!==c)e.className=c;e.style.display='';e.style.transform=`translate(${Math.round(x-w/2)}px,${Math.round(y-8)}px)`;};
    const taken=[];labels.forEach(l=>{if(!l.on||!l.text){l.e.style.display='none';return;}const p=cam.project(l.cur),w=width(l.text)+10;let x=p[0]+(l.dx||0)-(l.al==='right'?w:l.al==='left'?0:w/2),y=p[1]+(l.dy===undefined?-20:l.dy)-9;x=Math.min(W-w-1,Math.max(1,x));y=Math.min(H-20,Math.max(1,y));for(let k=0;k<4;k++)for(const q of taken)if(x<q[2]&&x+w>q[0]&&y<q[3]&&y+18>q[1])y=q[3]+1;taken.push([x,y,x+w,y+18]);l.e.style.display='';l.e.style.transform=`translate(${Math.round(x)}px,${Math.round(y)}px)`;});
    const z0=ax.z.r[0],mid=k=>(ax[k].r[0]+ax[k].r[1])/2,ctr=cam.project(w3(mid('x'),mid('y'),z0));
    for(const k of['x','y']){const a=ax[k],b=ax[k==='x'?'y':'x'],at=(t,e)=>cam.project(k==='x'?w3(t,e,z0):w3(e,t,z0)),e=at(mid(k),b.r[0])[2]<at(mid(k),b.r[1])[2]?b.r[0]:b.r[1],p0=at(a.r[0],e),p1=at(a.r[1],e),L=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]);if(L<70)continue;let nx=(p1[1]-p0[1])/L,ny=-(p1[0]-p0[0])/L;const m=at(mid(k),e);if(nx*(m[0]-ctr[0])+ny*(m[1]-ctr[1])<0){nx=-nx;ny=-ny;}
      const T_=tk(k),mw=Math.max(...T_.map(t=>width(t[1]))),d1=8+Math.abs(nx)*mw/2+Math.abs(ny)*8,d2=d1+Math.abs(nx)*mw/2+Math.abs(ny)*8+5;if(a.l){const w=width(a.l),d=d2+Math.abs(nx)*w/2+Math.abs(ny)*9;put(a.l,m[0]+nx*d,m[1]+ny*d,k,'t',taken);}T_.forEach(t=>{const p=at(t[0],e);put(t[1],p[0]+nx*d1,p[1]+ny*d1,k,'',taken);});}
    if(!ax.z.off&&v.pit<68*RAD){let c=null;for(const x of ax.x.r)for(const y of ax.y.r){const p=cam.project(w3(x,y,z0));if(!c||p[0]<c[0])c=[p[0],x,y];}if(ax.z.t&&!ax.z.t.length)c=[0,Math.sin(v.yaw)>0?ax.x.r[0]:ax.x.r[1],Math.cos(v.yaw)>0?ax.y.r[1]:ax.y.r[0]];const top=cam.project(w3(c[1],c[2],ax.z.r[1]));if(ax.z.l)put(ax.z.l,Math.max(width(ax.z.l)/2+2,top[0]-(ax.z.t&&!ax.z.t.length?0:10)),top[1]-15,'z','t',taken);tk('z').forEach(t=>{const p=cam.project(w3(c[1],c[2],t[0]));put(t[1],p[0]-9-width(t[1])/2,p[1],'z','',taken);});}
    for(let i=n;i<pool.length;i++)pool[i].style.display='none';
    handles.forEach(h=>{h.e.style.display=h.on?'':'none';if(h.on){const p=cam.project(h.cur);h.p=p;h.e.style.transform=`translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`;}});}

  /* ---- the frame loop: asked for, never running for nothing ---- */
  function draw(){if(!id&&!gone&&seen&&(R||c2))id=requestAnimationFrame(tickAll);}
  function tickAll(t){id=0;if(gone||!seen)return;const dt=last&&t-last<120?(t-last)/1000:.016;last=t;let busy=false;
    for(const p of plays.slice()){p.t+=dt*1000;const u=Math.min(1,p.t/p.ms);p.f(u);if(u>=1){plays.splice(plays.indexOf(p),1);if(p.done)p.done();}else busy=true;}
    if(free){v.yaw+=vy*dt;v.pit=M.clamp(v.pit+vp*dt,.03,1.54);const f=Math.exp(-dt*5);vy*=f;vp*=f;if(Math.abs(vy)+Math.abs(vp)<.02)free=false;else busy=true;Object.assign(go,{yaw:v.yaw,pit:v.pit});}
    const e=calm()?1:1-Math.exp(-dt*7);for(const k of['yaw','pit','zoom']){const d=go[k]-v[k];if(Math.abs(d)>5e-4){v[k]+=d*e;busy=true;}else v[k]=go[k];}
    const k=1-Math.exp(-dt*11);for(const o of objs)if(o.step(k))busy=true;for(const l of[...labels,...handles])if(l.step(k))busy=true;
    paint();if(busy)draw();else last=0;}
  function paint(){const D=fit(v.pit,size,target,W,H,W<520?[25,20,40]:[52,26,42])/v.zoom/1.1;cam=camera(v.yaw,v.pit,D,target,W,H);s.cam=cam;const q=(Math.sin(v.yaw)>0?1:0)+(Math.cos(v.yaw)>0?2:0);if(q!==quad){quad=q;grid();}
    if(R){lens.aspect=W/H;lens.near=D*.25;lens.far=D*3;lens.position.set(...cam.E);lens.lookAt(...target);lens.updateProjectionMatrix();for(const o of[frame,...objs]){if(o.dirty&&(o.on||!o.m)){o.gl();o.dirty=false;}o.tick();}R.render(scene,lens);}
    else{c2.setTransform(dpr,0,0,dpr,0,0);c2.fillStyle='#000';c2.fillRect(0,0,W,H);frame.flat(c2);const rank=o=>o instanceof Surface?0:o instanceof Quads?1:o instanceof Lines?2:3;objs.filter(o=>o.on).sort((a,b)=>rank(a)-rank(b)).forEach(o=>o.flat(c2));}
    names();s.frames++;}
  function resize(){const w=root.clientWidth;if(!w)return;W=w;H=Math.round((o.h||500)*(Q.chartScale||1));if(W<640)H=Math.round(Math.min(H*.8,W*.95));dpr=Math.min(devicePixelRatio||1,2);cv.style.height=H+'px';if(R){R.setPixelRatio(dpr);R.setSize(W,H,false);}else if(c2){cv.width=W*dpr;cv.height=H*dpr;}quad=-1;draw();}

  /* ---- turning ---- */
  const pts=new Map();let pinch=0,moved=0,tap=0;const at=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top];};
  cv.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button)return;pts.set(e.pointerId,[e.clientX,e.clientY]);try{cv.setPointerCapture(e.pointerId);}catch(x){}moved=0;free=false;vy=vp=0;Object.assign(go,v);root.classList.add('held');hidePin();if(pts.size===2){const[a,b]=[...pts.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1])/v.zoom;}});
  cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p){if(e.pointerType==='mouse')probe(...at(e),e);return;}const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);if(pts.size===2){const[a,b]=[...pts.values()];v.zoom=go.zoom=M.clamp(Math.hypot(a[0]-b[0],a[1]-b[1])/pinch,.7,2.6);draw();return;}
    const t=e.timeStamp,gap=Math.max(8,t-(cv._t||t-16));cv._t=t;vy=-dx*.0062/gap*1000;vp=e.pointerType==='touch'?0:dy*.0048/gap*1000;v.yaw-=dx*.0062;if(e.pointerType!=='touch')v.pit=M.clamp(v.pit+dy*.0048,.03,1.54);go.yaw=v.yaw;go.pit=v.pit;draw();});
  const up=e=>{if(!pts.delete(e.pointerId))return;root.classList.remove('held');if(e.type==='pointercancel'){vy=vp=0;return;}if(moved<7){if(e.pointerType==='touch'){if(e.timeStamp-tap<320){tap=0;reset();return;}tap=e.timeStamp;probe(...at(e),e);clearTimeout(up.t);up.t=setTimeout(hidePin,4000);}return;}if(!calm()&&!pts.size&&e.timeStamp-(cv._t||0)<60){vy=M.clamp(vy,-5,5);vp=M.clamp(vp,-3,3);free=true;draw();}};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('dblclick',()=>reset());cv.addEventListener('pointerleave',()=>{if(!pts.size)hidePin();});cv.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();go.zoom=M.clamp(go.zoom*Math.exp(-e.deltaY*.01),.7,2.6);draw();},{passive:false});
  const look=(y,p,z)=>{free=false;if(y!==null&&y!==undefined){let a=y*RAD;while(a-v.yaw>Math.PI)a-=TAU;while(a-v.yaw<-Math.PI)a+=TAU;go.yaw=a;}if(p!==null&&p!==undefined)go.pit=M.clamp(p*RAD,.03,1.54);if(z)go.zoom=z;draw();},reset=()=>look(home.yaw/RAD,home.pit/RAD,home.zoom),turn=d=>{free=false;go.yaw+=d*RAD;draw();};
  root.addEventListener('keydown',e=>{if(e.target!==root)return;const k={ArrowLeft:()=>turn(15),ArrowRight:()=>turn(-15),ArrowUp:()=>look(null,go.pit/RAD+8),ArrowDown:()=>look(null,go.pit/RAD-8),'+':()=>look(null,null,Math.min(2.6,go.zoom*1.2)),'=':()=>look(null,null,Math.min(2.6,go.zoom*1.2)),'-':()=>look(null,null,Math.max(.7,go.zoom/1.2)),'0':reset}[e.key];if(k){e.preventDefault();k();}});
  [['From above',()=>look(o.above===undefined?0:o.above,88)],['From the side',()=>look(o.side===undefined?0:o.side,3)],['Turn',()=>turn(-45)],['Reset',reset]].forEach(b=>{bar.appendChild(el('button',{type:'button'},b[0])).onclick=b[1];});bar.appendChild(el('span',{className:'x3hint'},matchMedia('(pointer:coarse)').matches?'Slide a finger sideways to turn, pinch to zoom':'Drag to turn'));

  /* ---- what is under the pointer ---- */
  const pin=root.appendChild(el('b',{className:'pin','aria-hidden':'true'}));pin.style.display='none';let pend=0;const hidePin=()=>{pin.style.display='none';if(Tip.box&&hidePin.on)Tip.hide();hidePin.on=false;};
  function probe(px,py,e){if(!o.probe||!cam||pend)return;const X=e.clientX,Y=e.clientY;pend=requestAnimationFrame(()=>{pend=0;if(gone||pts.size)return;let hit=null,best=13;for(const d of objs)if(d instanceof Dots&&d.on&&d.o.pick)for(let i=0;i<d.sz.length;i++){const p=cam.project(d.cur.subarray(i*3,i*3+3)),r=Math.hypot(p[0]-px,p[1]-py);if(r<best){best=r;hit={i,what:d.o.pick,p:d.o.pts[i],at:p};}}
      if(!hit){const ray=cam.ray(px,py);for(const f of objs)if(f instanceof Surface&&f.on&&f.o.pick!==false){const c=f.cutAt,q=march(ray,(x,z)=>{const y=f.height(x,z);return c&&c[0]*x+c[2]*z>c[3]||y>size[2]||y<-.01?NaN:y;},cam.D*.3,cam.D*2.2);if(q){const y=f.height(q[0],q[1]);hit={what:'surface',p:d3([q[0],y,q[1]]),at:cam.project([q[0],y,q[1]]),f};break;}}}
      const h=hit&&o.probe(hit);if(!h)return hidePin();pin.style.display='';pin.style.transform=`translate(${hit.at[0]-4.5}px,${hit.at[1]-4.5}px)`;Tip.show(X,Y,h);hidePin.on=true;});}

  /* ---- labels and handles: one point each, moving like the rest ---- */
  const one=(q,list)=>{const t={on:true,...q,step(k){if(!this.going)return false;let m=0;for(let i=0;i<3;i++){const d=this.goal[i]-this.cur[i];this.cur[i]+=d*k;m=Math.max(m,Math.abs(d));}if(m<4e-4)this.going=false;return this.going;},set(q){Object.assign(this,q);if(q.at){this.goal=P(q.at);if(!this.cur||snap||calm()||!this.on)this.cur=this.goal.slice();else this.going=true;}if(this.paint)this.paint();draw();return this;},show(b){this.on=!!b;draw();return this;}};list.push(t);return t;};
  function label(q){const t=one(q,labels);t.e=root.appendChild(el('b',{'aria-hidden':'true'}));t.paint=()=>{t.e.textContent=t.text||'';t.e.style.color=COL()[t.c]||t.c||'';};return t.set(q);}
  function handle(q){const t=one(q,handles);t.e=root.appendChild(el('button',{type:'button',className:'hd','aria-label':q.label,title:q.label}));let grab=null,ev=null,wait=0;
    const nearest=(px,py)=>{const[a,b]=t.range,d=x=>{const p=cam.project(P(t.path(x)));return(p[0]-px)**2+(p[1]-py)**2;};let k=0,m=1/0;for(let i=0;i<=60;i++){const e=d(a+(b-a)*i/60);if(e<m){m=e;k=i;}}let l=a+(b-a)*Math.max(0,k-1)/60,h=a+(b-a)*Math.min(60,k+1)/60;for(let i=0;i<24;i++){const u=l+(h-l)*.382,w=l+(h-l)*.618;if(d(u)<d(w))h=w;else l=u;}return(l+h)/2;};
    const run=()=>{wait=0;if(!grab||!ev)return;const px=ev[0]-grab[0],py=ev[1]-grab[1];s.snap(()=>{if(t.path){let x=nearest(px,py);if(t.step1)x=Math.round(x/t.step1)*t.step1;t.move(x);}else if(t.over){const r=march(cam.ray(px,py),(X,Z)=>{const d=d3([X,0,Z]);const y=w3(0,0,t.over(d[0],d[1]))[1];return y>size[2]*1.01?NaN:y;},cam.D*.3,cam.D*3);if(r){const d=d3([r[0],0,r[1]]);t.move(M.clamp(d[0],...ax.x.r),M.clamp(d[1],...ax.y.r));}}else if(t.solve)t.solve(cam.ray(px,py));});};
    t.e.addEventListener('pointerdown',e=>{e.preventDefault();t.e.focus({preventScroll:true});t.e.setPointerCapture(e.pointerId);const p=at(e);grab=[p[0]-t.p[0],p[1]-t.p[1]];ev=p;hidePin();free=false;});t.e.addEventListener('pointermove',e=>{if(!grab)return;ev=at(e);if(!wait)wait=requestAnimationFrame(run);});['pointerup','pointercancel','lostpointercapture'].forEach(n=>t.e.addEventListener(n,()=>{if(grab){run();grab=null;if(t.end)t.end();}}));
    t.e.addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(!d)return;e.preventDefault();t.key(d[0]*(e.shiftKey?5:1),d[1]*(e.shiftKey?5:1));if(t.end)t.end();});return t.set(q);}

  const s={root,size,frames:0,objs,ax,w3,d3,get gl(){return R;},get view(){return{yaw:v.yaw/RAD,pitch:v.pit/RAD,zoom:v.zoom};},draw,look,reset,turn,label,handle,resize,
    surface:q=>new Surface(q),line:q=>new Lines(q),segs:q=>new Lines(q),dots:q=>new Dots(q),quads:q=>new Quads(q),wall:q=>new Quads(q),
    /* everything set inside f arrives at once: used while a finger holds a handle */
    snap(f){snap++;try{f();}finally{snap--;}},
    /* hide the part of a surface beyond a value on one axis: side 1 hides larger values, -1 smaller ones, 0 shows all */
    cut(f,axis,val,side=1){const p=axis==='x'?w3(val,0,0)[0]:w3(0,val,0)[2],k=axis==='x'?side:-side;f.cutAt=side?(axis==='x'?[k,0,0,k*p]:[0,0,k,k*p]):[0,0,0,1];draw();},
    axes(q){for(const k in q)Object.assign(ax[k],q[k]);quad=-1;draw();},
    play(ms,f,done){const p={t:0,ms,f,done};if(calm()||!(R||c2||wait)){f(1);if(done)done();return()=>{};}plays.push(p);draw();return()=>{const i=plays.indexOf(p);if(i>=0)plays.splice(i,1);};},
    say(t){if(say.textContent===t)return;say.textContent=t;clearTimeout(said);said=setTimeout(()=>{live.textContent=t;},900);},
    dispose(){if(gone)return;gone=true;cancelAnimationFrame(id);clearTimeout(said);io&&io.disconnect();ro.disconnect();hidePin();[...objs,frame].forEach(o=>o.kill());if(R){R.dispose();R.forceContextLoss();}[root,bar,say,live].forEach(e=>e.remove());if(note)note.remove();}};
  root.stage=s;const io='IntersectionObserver'in window?new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;last=0;if(seen)draw();}):null;if(io)io.observe(root);const ro=new ResizeObserver(()=>{if(Math.abs(root.clientWidth-W)>.5)resize();});ro.observe(root);
  const flat=()=>{if(gone)return;let c=cv;c2=cv.getContext('2d');if(!c2){c=el('canvas',{});cv.replaceWith(c);c2=c.getContext('2d');}note=box.insertBefore(el('p',{className:'x3no'},'This browser cannot draw in three dimensions (WebGL is missing or switched off), so you see a plain drawing of the same figure. The buttons and the controls still work.'),bar);resize();if(o.ready)o.ready(s);};
  H=o.h||500;cv.style.height=(innerWidth<640?Math.round(Math.min(H*.8,innerWidth*.86)):H)+'px';
  if(o.flat)flat();else load().then(t=>{if(gone)return;T=t;try{R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:false,powerPreference:'high-performance'});}catch(e){return flat();}R.setClearColor(0,1);scene=new T.Scene();lens=new T.PerspectiveCamera(FOV/RAD,1,.1,50);cv.addEventListener('webglcontextrestored',()=>{objs.forEach(o=>o.dirty=true);draw();});resize();if(o.ready)o.ready(s);},flat);
  return s;};
Object.assign(Q.stage,{math:{camera,fit,ticks,march,norm,dot}});

/* ---- the room around a 3D experiment: what to do now, the figure, the task, the controls, the debrief ---- */
Q.stage.room=function(root,ui){style();const el=ui.el;root.innerHTML='<p class="x3now" role="status"><small></small><span></span></p><div class="lab"><div id="main"><div class="chart x3box"></div><dl class="stats"></dl></div><aside id="rail" aria-label="Task and controls"><div class="x3task"></div><div class="x3ctl"></div></aside></div><section></section>';
  const $=q=>root.querySelector(q),R={box:$('.x3box'),task:$('.x3task'),ctl:$('.x3ctl'),out:$('section'),main:$('#main'),
    now(step,t){$('.x3now small').textContent=step;$('.x3now span').innerHTML=ui.T(t);},stats:l=>ui.stats($('.stats'),l),
    /* html, then controls (as in a chapter), then buttons [label, action, 'amb' | 'btn' | 'link'] */
    ask(html,controls,P,changed,btns){R.task.innerHTML=html?ui.T(html):'';const sync=controls&&controls.length?ui.controls(R.task,{controls},P,changed):()=>{};const b=R.task.appendChild(el('div'));(btns||[]).forEach(x=>{b.appendChild(el('button',{type:'button',className:x[2]==='link'?'link':'btn'+(x[2]==='amb'?' amb':'')},x[0])).onclick=()=>{const was=R.out.firstChild;x[1]();if(x[2]==='amb')R.show(was);};});return sync;},
    /* where the figure and the buttons do not fit on one screen: the main button brings the figure back, because that is where something happens now */
    show(was){if(innerWidth>980||R.out.firstChild&&R.out.firstChild!==was)return;requestAnimationFrame(()=>{const f=R.box.querySelector('.x3');if(!f)return;const r=f.getBoundingClientRect();if(r.top<56||r.bottom>innerHeight)f.scrollIntoView({behavior:Q.calm&&Q.calm()?'auto':'smooth',block:'center'});});},
    controls(controls,P,changed){R.ctl.innerHTML='';return controls.length?ui.controls(R.ctl,{controls},P,changed):()=>{};},
    debrief(html,btns){R.out.innerHTML=html?`<div class="x3out"><h2>Debrief</h2><div class="prose" style="max-width:76ch">${ui.T(html)}</div></div>`:'';if(html&&btns){const b=R.out.firstChild.appendChild(el('div'));btns.forEach(x=>{b.appendChild(el('button',{type:'button',className:'btn'+(x[2]==='amb'?' amb':'')},x[0])).onclick=()=>{const was=R.out.firstChild;x[1]();R.show(was);};});}if(html)R.out.scrollIntoView({behavior:Q.calm&&Q.calm()?'auto':'smooth',block:'nearest'});},
    chart(spec){const c=new ui.Chart(spec,()=>({}),()=>{});R.main.insertBefore(c.box,$('.stats'));let W=innerWidth;addEventListener('resize',()=>{if(innerWidth!==W){W=innerWidth;c.draw();}});if(document.fonts)document.fonts.ready.then(()=>c.draw());return c;}};return R;};
})();
