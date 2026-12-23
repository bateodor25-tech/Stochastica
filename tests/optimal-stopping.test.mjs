/* node tests/optimal-stopping.test.mjs
   Checks for optimal-stopping: every formula by a second route (brute force, simulation, integration), and the numbers printed in the chapter. */
import{load}from'../tools/load.mjs';const w=load();
const{M,Q}=w,OS=Q.stoplab;const{sqrt,exp,log,PI,abs,E}=Math;
let bad=0,n=0;const ok=(name,a,b,tol)=>{n++;const g=abs(a-b)<=tol;if(!g)bad++;console.log(`${g?'ok  ':'FAIL'} ${name}: ${(+a).toPrecision(6)} vs ${(+b).toPrecision(6)} (tol ${tol})`);};
const C=(id,o={})=>{const c=Q.concepts.find(x=>x.id===id),P={...Q.defaults(c),seed:c.seed||1,...o};return{P,S:c.compute(P),c};};
const integ=(f,a,b,k=20000)=>{const h=(b-a)/k;let s=(f(a)+f(b))/2;for(let i=1;i<k;i++)s+=f(a+i*h);return s*h;};
const mean=(k,f)=>{let s=0;for(let i=0;i<k;i++)s+=f(i);return s/k;};

console.log('\nthe die');
{const f=[1,2,3,4,5,6];/* every pair of thresholds, all 216 results listed */
 const play=(a,b)=>{let s=0;for(const x of f)for(const y of f)for(const z of f)s+=x>=a?x:y>=b?y:z;return s/216;};let best=[0];for(let a=1;a<=7;a++)for(let b=1;b<=7;b++){const v=play(a,b);if(v>best[0]+1e-12)best=[v,a,b];}
 ok('three rolls by brute force',OS.die(3),best[0],1e-12);ok('keep the first from',best[1],5,0);ok('keep the second from',best[2],4,0);ok('printed 4.67',OS.die(3),4.67,.005);ok('two rolls',OS.die(2),4.25,1e-12);ok('one roll',OS.die(1),3.5,1e-12);
 let s=0;for(const x of f)for(const y of f)for(const z of f)s+=Math.max(x,y,z);ok('with looking back',s/216,4.96,.005);
 let up=1;for(let k=1;k<12;k++)if(OS.die(k+1)<OS.die(k))up=0;ok('value never falls with more rolls',up,1,0);}

console.log('\nevery look costs');
{const r=M.rng(7),sim=(a,c)=>mean(200000,()=>{let p=0;for(;;){p+=c;const x=r();if(x>=a)return x-p;}});
 for(const[a,c,v]of[[.8,.02,.8],[.6,.02,.75],[.95,.02,.575],[.5,.125,.5]]){ok(`net at a=${a}, c=${c}, formula`,OS.net(a,c),v,1e-9);ok('  simulated',sim(a,c),v,.004);}
 for(const c of[.01,.02,.125,.3]){let b=0;for(let i=0;i<=990;i++)if(OS.net(i/1000,c)>OS.net(b,c))b=i/1000;ok(`best threshold at c=${c} by search`,OS.cut(c),b,.001);const v=OS.cut(c);ok('  cost = expected improvement',integ(x=>Math.max(x-v,0),0,1),c,1e-6);ok('  value = threshold',OS.net(v,c),v,1e-12);}
 ok('more than ten looks',.8**10,.107,.0005);
 /* recall changes nothing in the endless game: value iteration on (best offer so far) */
 {const N=400,g=Array.from({length:N+1},(_,i)=>i/N);let V=g.slice();for(let k=0;k<400;k++){const t=Array(N+2).fill(0);for(let i=N;i>=0;i--)t[i]=t[i+1]+V[i]/(N+1);V=g.map((x,i)=>Math.max(x,-.02+t[i+1]+(i+1)/(N+1)*V[i]));}let i=0;while(V[i]>g[i]+1e-9)i++;ok('threshold when old offers stay open',i/N,.8,.006);}}

console.log('\nbest of n');
{/* all orders of 5, 6 and 7 listed */
 const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
 for(const k of[5,6,7]){const A=perms(Array.from({length:k},(_,i)=>i+1));for(let r=0;r<k;r++){const p=A.filter(a=>{const j=OS.pick(a,r);return j>=0&&a[j]===k;}).length/A.length;ok(`n=${k}, watch ${r}, all orders`,OS.prob(k,r),p,1e-12);}}
 [[5,2,.433],[10,3,.399],[20,7,.384],[100,37,.371],[1000,368,.368]].forEach(([k,r,p])=>{ok(`best r for n=${k}`,OS.bestR(k),r,0);ok('  chance',OS.prob(k,r),p,.0005);});
 [[30,.365],[45,.362],[50,.349],[0,.01]].forEach(([r,p])=>ok(`n=100, watch ${r}`,OS.prob(100,r),p,.0005));[.2,.417,.433,.35,.2].forEach((p,r)=>ok(`exercise 3, P(${r})`,OS.prob(5,r),p,.0005));
 let h=0;for(let k=37;k<=99;k++)h+=1/k;ok('sum from 1/37',h,1.0028,.00005);ok('without its first term',h-1/37,.976,.0005);ok('step formula',OS.prob(100,21)-OS.prob(100,20),(Array.from({length:79},(_,i)=>1/(21+i)).reduce((a,b)=>a+b)-1)/100,1e-12);
 ok('taken too soon',1-.37-OS.prob(100,37),.259,.0005);
 /* the shape of the plan: backwards over all plans that may use the place of the record */
 for(const k of[5,10,100]){let v=0,first=k;for(let j=k;j>=1;j--){const t=j/k;if(t>=v)first=j;v=Math.max(t,v)/j+(1-1/j)*v;}ok(`n=${k}, backwards over every plan`,v,OS.prob(k,OS.bestR(k)),1e-12);ok('  first record worth taking',first,OS.bestR(k)+1,0);}
 ok('limit 1/e, share',OS.bestR(3000)/3000,1/E,.001);ok('limit 1/e, chance',OS.prob(1e6,367879),1/E,1e-5);ok('−x ln x at .2',OS.prob(1e5,20000),-.2*log(.2),1e-4);
 const g=M.rng(3);ok('simulated queue of 100',mean(40000,()=>{const a=OS.perm(100,g),j=OS.pick(a,37);return j>=0&&a[j]===100?1:0;}),OS.prob(100,37),.008);}

console.log('\nexercises');
{const c=1/3;ok('ex 1 improvement',(Math.max(5-4.5,0)+1.5)/6,c,1e-12);const r=M.rng(5);ok('ex 1 simulated',mean(200000,()=>{let p=0;for(;;){p+=c;const x=1+Math.floor(6*r());if(x>=5)return x-p;}}),4.5,.01);
 ok('ex 2 threshold',280000+40000*OS.cut(.02),312000,1e-6);ok('ex 2 dear',280000+40000*OS.cut(.08),304000,1e-6);ok('ex 2 looks',1/(1-OS.cut(.08)),2.5,1e-9);
 for(const[s,z,v,m]of[[15,.902,313.5,5.5],[30,1.256,337.7,9.6]]){const Z=OS.zcut(1.5/s);ok(`ex 4 z at sigma ${s}`,Z,z,.0006);ok('  threshold',300+s*Z,v,.05);ok('  looks',1/(1-M.cdf(Z)),m,.06);ok('  integral',integ(t=>(t-Z)*exp(-t*t/2)/sqrt(2*PI),Z,12),1.5/s,1e-6);
  const G=M.gauss(9);ok('  simulated value',mean(100000,()=>{let p=0;for(;;){p+=1.5;const x=300+s*G();if(x>=300+s*Z)return x-p;}}),300+s*Z,.15);}
 ok('ex 4 difference',30*OS.zcut(.05)-15*OS.zcut(.1),24,.2);}

console.log('\nthe page');
{const a=C('optimal-stopping').S;ok('default, yours',a.you,.75,1e-9);ok('default, best',a.best,.8,1e-9);ok('dots sit on the curve',mean(30,i=>a.sim[i]-OS.net(i*.95/38,.02)),0,.03);
 const b=C('optimal-stopping',{g:'best',a:.37}).S;ok('best of 100',b.you,.371,.0005);ok('watch',b.r,37,0);ok('dots sit on the curve',mean(100,i=>b.sim[i]-b.all[i]),0,.02);const h=C('optimal-stopping',{g:'best',a:.97,n:5}).S;ok('threshold at the end',h.r,4,0);}
console.log(`\n${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
