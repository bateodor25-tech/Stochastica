/* node tests/sims-3d.test.mjs   The stage and the six experiments in three dimensions, against closed formulas and independent routes */
import fs from'node:fs';import path from'node:path';import vm from'node:vm';import{load,root}from'../tools/load.mjs';
const w=load(),{M,Q}=w;vm.runInContext(fs.readFileSync(path.join(root,'assets/js/stage.js'),'utf8'),w);let bad=0,n=0;
const ok=(name,a,b,tol=0)=>{n++;const g=Math.abs(a-b)<=tol;if(!g)bad++;console.log(`${g?'ok  ':'FAIL'} ${name}: ${(+a).toPrecision(6)} vs ${(+b).toPrecision(6)} (tol ${tol})`);},yes=(name,v)=>ok(name,v?1:0,1);
const area=(f,a,b,k=4000)=>{let s=0;const h=(b-a)/k;for(let i=0;i<k;i++)s+=f(a+(i+.5)*h);return s*h;};
{/* ---- the stage: camera, pointer, ticks ---- */
 const{camera,fit,ticks,march}=Q.stage.math,c=camera(.7,.4,6,[0,.4,0],800,500);let e=0;for(const p of[[1,.2,-1],[-.8,.9,.3],[0,0,1.2]]){const q=c.project(p),r=c.ray(q[0],q[1]),t=(p[0]-r.o[0])/r.d[0];e=Math.max(e,Math.abs(r.o[1]+r.d[1]*t-p[1]),Math.abs(r.o[2]+r.d[2]*t-p[2]));}ok('a ray through the picture of a point meets the point',e,0,1e-9);
 {const q=c.project([0,.4,0]);ok('the target is in the middle',Math.hypot(q[0]-400,q[1]-250),0,1e-9);}
 {let out=0;for(const pit of[.05,.4,1.5]){const D=fit(pit,[1.2,1.4,.9],[0,.36,0],360,340,[20,20,40]);for(let k=0;k<40;k++){const m=camera(k/40*6.283,pit,D,[0,.36,0],360,340);for(let i=0;i<8;i++){const q=m.project([i&1?1.2:-1.2,i&4?.9:0,i&2?1.4:-1.4]);if(q[0]<17||q[0]>343||q[1]<17||q[1]>303)out++;}}}ok('the box stays inside the picture for every turn',out,0);}
 {const h=(x,z)=>.3+.2*x-.1*z,q=c.project([.4,h(.4,-.2),-.2]),r=march(c.ray(q[0],q[1]),h,2,12);ok('the pointer finds its place on a surface',Math.hypot(r[0]-.4,r[1]+.2),0,1e-3);}
 yes('ticks',ticks(-3.4,3.4,5).o.join()==='-3,-2,-1,0,1,2,3'&&ticks(0,1,5).o.length===6);}
{/* ---- two shares ---- */
 const J=Q.joint3,A={r:.6,a:1,b:2,nu:0},T={...A,nu:4};
 for(const[k,P]of[['normal',A],['fat',T]]){let s=0,xy=0;const L=k==='fat'?120:12,m=k==='fat'?2400:240,h=2*L/m;for(let i=0;i<m;i++){const x=-L+(i+.5)*h;for(let j=0;j<m;j++){const y=-L+(j+.5)*h,f=J.joint(x,y,P);s+=f;}}ok(`${k}: the volume is one`,s*h*h,1,k==='fat'?2e-3:1e-6);
  const x=-2,c=J.given(x,P),g=y=>J.joint(x,y,P),m0=area(g,-200,200,80000),m1=area(y=>y*g(y),-200,200,80000)/m0,m2=area(y=>(y-m1)**2*g(y),-3000,3000,600000)/m0;ok(`${k}: the area of a cut is the density of A`,m0,J.marginal(x,P.a,P.nu),1e-5);ok(`${k}: centre of the slice`,c.m,m1,1e-4);ok(`${k}: spread of the slice`,c.s,Math.sqrt(m2),2e-3);ok(`${k}: the slice divided by its area`,c.pdf(-1),g(-1)/m0,1e-5);}
 ok('worked numbers: centre',J.given(-2,A).m,-2.4,1e-12);ok('worked numbers: spread',J.given(-2,A).s,1.6,1e-12);ok('fat tails at three deviations: variance factor',(J.given(3,{r:.6,a:1,b:1,nu:4}).s/.8)**2,11/3,1e-9);
 {const g=M.gauss(8),y=[];for(let i=0;i<4e5;i++){const a=g(),b=2*(.6*a+.8*g());if(Math.abs(a+1.5)<.05)y.push(b);}ok('normal slice by simulation: centre',M.mean(y),-1.8,.05);ok('normal slice by simulation: spread',M.sd(y),1.6,.04);}
 ok('shared area of two bells one spread apart',J.overlap(y=>M.pdf(y),y=>M.pdf(y-1)),2*M.cdf(-.5),1e-5);}
{/* ---- the plane ---- */
 const L=Q.plane3,d=L.sample(3,.9),f=L.fit(d),b=f.b,e=d.map(p=>p[2]-b[0]-b[1]*p[0]-b[2]*p[1]);ok('errors add to zero',M.sum(e),0,1e-9);ok('errors unrelated to value',M.sum(e.map((v,i)=>v*d[i][0])),0,1e-9);ok('errors unrelated to momentum',M.sum(e.map((v,i)=>v*d[i][1])),0,1e-9);
 {let low=1/0;const r=M.rng(4);for(let i=0;i<3000;i++)low=Math.min(low,L.rss(d,b.map(v=>v+(r()-.5)*.4)));yes('no other plane is better',low>=L.rss(d,b));}
 {const many=L.redraw(d,40000,9).map(L.fit);ok('scatter of a slope: formula and 40,000 samples',L.se(d)[0],M.sd(many.map(x=>x.b[1])),.02*L.se(d)[0]);ok('unbiased',M.mean(many.map(x=>x.b[1])),L.TRUE[1],.02);ok('scatter of a prediction off the ridge',L.seAt(d,1.5,-1.5),M.sd(many.map(x=>x.b[0]+1.5*x.b[1]-1.5*x.b[2])),.02*L.seAt(d,1.5,-1.5));}
 ok('one feature explains the other: cost factor',L.se(d)[0]*Math.sqrt(f.a),1/Math.sqrt(1-f.r**2),1e-9);ok('printed: 0.97',1/Math.sqrt(1-.97**2),4.1,.02);ok('printed: 0.99',1/Math.sqrt(1-.99**2),7.1,.02);}
{/* ---- components ---- */
 const A=Q.pca3,d=A.sample('yields',2),S=A.cov(d),E=A.eig(S);let e=0;E.forEach(q=>{const v=S.map(r=>A.dot(r,q.v));v.forEach((x,i)=>e=Math.max(e,Math.abs(x-q.l*q.v[i])));});ok('S v = l v',e,0,1e-9);ok('the eigenvalues add to the total variance',E[0].l+E[1].l+E[2].l,A.trace(S),1e-9);ok('right angles',Math.abs(A.dot(E[0].v,E[1].v))+Math.abs(A.dot(E[1].v,E[2].v)),0,1e-12);
 ok('variance of the shadows',A.along(S,E[0].v),M.variance(d.map(p=>A.dot(p,E[0].v))),1e-9);{let hi=0;const g=M.gauss(5);for(let i=0;i<2e4;i++)hi=Math.max(hi,A.along(S,A.unit([g(),g(),g()])));yes('no random axis is better, some come close',hi<=E[0].l+1e-9&&hi>E[0].l*.998);}
 {const u=E[0].v,v=E[1].v,t=10*Math.PI/180,q=u.map((x,i)=>x*Math.cos(t)+v[i]*Math.sin(t));ok('ten degrees off',A.along(S,q),E[0].l-Math.sin(t)**2*(E[0].l-E[1].l),1e-9);}
 {const p=d.map(p=>p.map((x,i)=>x-A.dot(p,E[2].v)*E[2].v[i]));ok('what flattening loses',1-A.trace(A.cov(p))/A.trace(S),E[2].l/A.trace(S),1e-9);}
 {const b=A.eig(A.cov(A.sample('yields',7,60000)));ok('large cloud: printed loss of 1.6%',b[2].l/(b[0].l+b[1].l+b[2].l),1.44/91.44,.0006);const f=A.frame(E[0].v);ok('second axis stays at a right angle',Math.abs(A.dot(f[0],f[1]))+Math.abs(A.dot(f[0],f[2]))+Math.abs(A.dot(f[1],f[2])),0,1e-12);}}
{/* ---- walking downhill ---- */
 const H=Q.hill3;for(const k in H.LANDS){const L=H.LANDS[k],h=1e-5;let e=0;for(const[x,y]of[[.3,-.7],[1.2,.9]]){const g=L.g(x,y),s=L.h(x,y);e=Math.max(e,Math.abs(g[0]-(L.f(x+h,y)-L.f(x-h,y))/2/h),Math.abs(g[1]-(L.f(x,y+h)-L.f(x,y-h))/2/h),Math.abs(s[0]-(L.g(x+h,y)[0]-L.g(x-h,y)[0])/2/h),Math.abs(s[1]-(L.g(x,y+h)[0]-L.g(x,y-h)[0])/2/h),Math.abs(s[2]-(L.g(x,y+h)[1]-L.g(x,y-h)[1])/2/h));}ok(`${k}: slope and curvature`,e,0,1e-6);
  let low=1/0;for(let x=-2.1;x<=2.1;x+=.01)for(let y=-2.1;y<=2.1;y+=.01)low=Math.min(low,L.f(x,y));ok(`${k}: the lowest point`,L.fmin,low,1e-4);
  for(const m of[0,.6]){yes(`${k}: momentum ${m}: just below the limit it settles`,H.settles(k,H.limit(k,m)*.98,m));yes(`${k}: momentum ${m}: just above it does not`,!H.settles(k,H.limit(k,m)*1.02,m));}}
 ok('largest curvature of the valley',H.LANDS.valley.L,2.4,1e-9);ok('its limit',H.limit('valley',0),.8333,1e-4);
 {const L=H.LANDS.valley,t=H.tuned('valley'),far=(a,b)=>{const p=H.walk('valley',[1.7,.4],a,b,120).p;return Math.pow(Math.hypot(...p[120])/Math.hypot(...p[60]),1/60);};const k=Math.sqrt(20);ok('no momentum, best step: factor 19/21',far(2/(L.L+L.m),0),19/21,.002);ok('tuned momentum: factor near 0.63',far(t.step,t.mom),(k-1)/(k+1),.02);}
 {const p=H.walk('saddle',[0,.02],.1,0,20).p;ok('leaving the saddle',p[20][1]/.02,1.1**20,.05);}
 yes('two valleys: no walk without momentum gets across',H.walk('twin',[1.65,.9],.1,0).end==='other');{const b=H.best('twin',[1.65,.9]);yes('two valleys: some walk with momentum does',b&&H.walk('twin',[1.65,.9],b.step,b.mom).end==='arrived');}}
{/* ---- the option ---- */
 const O=Q.option3,s=.25,h=.01;for(const m of[1,12]){for(const[k,g]of[['gamma',S=>(M.bs(S+h,100,m/12,.02,s).price-2*M.bs(S,100,m/12,.02,s).price+M.bs(S-h,100,m/12,.02,s).price)/h/h],['vega',S=>M.bs(S,100,m/12,.02,s+1e-4).price-M.bs(S,100,m/12,.02,s-1e-4).price]]){let b=0,at=0;for(let S=70;S<130;S+=.05){const v=g(S);if(v>b){b=v;at=S;}}ok(`summit of ${k}, ${m} months`,O.peak(k,m,s),at,k==='gamma'?.4:.1);}ok(`delta one half, ${m} months`,O.at(O.peak('delta',m,s),m,s).delta,.5,1e-12);}
 ok('printed: 89.2',O.peak('gamma',12,s),89.2,.05);ok('printed: 99.1',O.peak('gamma',1,s),99.1,.05);
 {const a=O.at(104,5,s),t=1/365;ok('theta is the slope in time',a.theta,O.at(104,5-12*t/2,s).price-O.at(104,5+12*t/2,s).price,1e-5);ok('the equation of Black and Scholes',a.theta*365+.5*s*s*104**2*a.gamma+.02*104*a.delta-.02*a.price,0,1e-9);}
 {const x=O.walk(5,100,6,s);ok('the parts add to the change',x.delta+x.gamma+x.theta+x.rest,x.change,1e-9);let r=0,g=0,t=0;for(let i=0;i<300;i++){const y=O.walk(i,100,6,s);r+=Math.abs(y.rest)/300;g+=y.gamma/300;t+=y.theta/300;}yes('little is left unexplained',r<.5);ok('on average the bend pays for the time',g/-t,1,.15);}}
{/* ---- the density ---- */
 const D=Q.density3,base={x0:0,mu:0,sig:30,kap:0,th:0,bar:null},bar={...base,mu:10,bar:-25},pull={...base,x0:50,kap:3};
 ok('one year, no drift: absorbed, printed',D.alive(1,{...bar,mu:0}),.595,.002);ok('mass left at the barrier',area(x=>D.exact(x,1,bar),-25,300),D.alive(1,bar),1e-6);ok('zero at the barrier',D.exact(-24.999,1,bar),0,1e-5);
 ok('spread under a pull, printed',D.sd(50,pull),12.25,.01);
 for(const[k,P]of[['drift',{...base,mu:20}],['pull',pull],['barrier',bar]]){const T=[.25,1],s=D.solve(P,T),c=T.map(t=>x=>D.exact(x,t,P));let e=0;for(let x=-24;x<90;x+=3)T.forEach((t,j)=>e=Math.max(e,Math.abs(s.at(j,x)-c[j](x))));ok(`grid against formula, ${k}`,e,0,2e-4);ok(`grid mass, ${k}`,s.mass[1],k==='barrier'?D.alive(1,P):1,2e-3);}
 {const P=bar,x=8,t=.6,h=.01,f=D.exact,dt=(f(x,t+1e-5,P)-f(x,t-1e-5,P))/2e-5,dx=(f(x+h,t,P)-f(x-h,t,P))/2/h,dd=(f(x+h,t,P)-2*f(x,t,P)+f(x-h,t,P))/h/h;ok('the formula solves the equation of the crowd',dt,-P.mu*dx+450*dd,1e-6);}
 const both={...base,mu:-5,kap:2,bar:-25};for(const[k,P]of[['drift',{...base,mu:20}],['pull',pull],['barrier',bar],['pull and barrier',both]]){const p=D.paths(6,P,20000),a=p.filter(q=>!q.dead),c=D.curve(P,[1])[0];ok(`paths against density, ${k}: alive`,a.length/2e4,c.alive,.012);ok(`${k}: 10% below the lower end`,a.filter(q=>q.y[60]<D.quantile(c,.1)).length/a.length,.1,.009);ok(`${k}: middle`,a.filter(q=>q.y[60]<D.quantile(c,.5)).length/a.length,.5,.015);}
 {const c=D.curve(both,[1])[0];ok('mass inside an exact range',D.mass(c,D.quantile(c,.1),D.quantile(c,.9)),.8,1e-3);}}
{/* ---- the texts ---- */const S=Q.sims.filter(s=>s.cat==='3d');ok('six experiments',S.length,6);yes('each has time, goal and theory',S.every(s=>s.mins&&s.goal&&s.links.length>1&&/class="trap"/.test(s.theory)));}
console.log(`\n${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
