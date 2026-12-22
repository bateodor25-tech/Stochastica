/* The merge of two copies of a reader's progress, and the mathematics behind the two moving pictures. */
import{load,root}from'../tools/load.mjs';import fs from 'node:fs';import vm from 'node:vm';import path from 'node:path';
const w=load();vm.runInContext(fs.readFileSync(path.join(root,'assets/js/hero.js'),'utf8'),w);const{Q,M}=w,A=Q.account;let n=0,bad=0;const ok=(m,c)=>{n++;if(!c){bad++;console.log('FAIL '+m);}},J=JSON.stringify,near=(m,a,b,t)=>ok(`${m}: ${a} vs ${b}`,Math.abs(a-b)<=t);
const b=(r,s={},v={})=>({v:1,lists:{read:r,solved:s},vals:v});
{const x=b({a:[1,5],b:[1,9]}),y=b({a:[0,7],c:[1,2]}),m=A.merge(x,y);ok('newest undo wins',J(m.lists.read.a)==='[0,7]');ok('entries of both sides stay',m.lists.read.b[0]===1&&m.lists.read.c[0]===1);const o=z=>J(Object.entries(z.lists.read).sort());ok('order does not matter',o(A.merge(x,y))===o(A.merge(y,x)));ok('merging twice changes nothing',o(A.merge(m,y))===o(m)&&o(A.merge(m,m))===o(m));const z=b({a:[1,8],d:[0,1]});ok('grouping does not matter',o(A.merge(A.merge(x,y),z))===o(A.merge(x,A.merge(y,z))));}
{const m=A.merge(b({},{},{test:[{on:'old'},3]}),b({},{},{test:[{on:'new'},4]}));ok('newest value wins',m.vals.test[0].on==='new');}
{const c=A.clean({lists:{read:{'<img onerror>':[1,1],good:[1,1],odd:[7,1],bad:'x'}},vals:{session:[{at:1},9],stamp:[1,9],test:[1,1]}});ok('strange ids and values are dropped',J(Object.keys(c.lists.read))==='["good"]');ok('a backup cannot plant a session',J(Object.keys(c.vals))==='["test"]');ok('nonsense becomes empty',J(A.clean(null))===J(A.clean(5))&&J(A.clean('x').lists)==='{"read":{},"solved":{}}');}
/* the fan: variance of the truncated wave sum is t, up to the missing tail of the series */
{const K=56;for(const t of[.1,.35,.7,1]){let v=0;for(let k=0;k<K;k++){const f=(k+.5)*Math.PI;v+=2*Math.sin(f*t)**2/(f*f);}near('variance of the path at '+t,v,t,.0045);let c=0;for(let k=0;k<K;k++){const f=(k+.5)*Math.PI;c+=2*Math.sin(f*t)*Math.sin(f*.5)/(f*f);}near('covariance with time 0.5 at '+t,c,Math.min(t,.5),.0045);}}
{const g=M.gauss(2);let s=0,q=0;const R=2e5;for(let i=0;i<R;i++){const z=g()*Math.cos(.83)+g()*Math.sin(.83);s+=z;q+=z*z;}near('a turned weight keeps mean 0',s/R,0,.01);near('a turned weight keeps variance 1',q/R,1,.01);}
/* the surface */
{const H=Q.surface.H;const area=z=>{let s=0;for(let i=0;i<4000;i++)s+=H[0](-3+6*(i+.5)/4000,z,0)*6/4000;return s;};near('every slice of the density holds the same probability',area(-1),area(1),.004);
 for(const x of[-.8,-.2,.3,.9])ok('a call is worth at least its payoff '+x,H[2](x,-1,0)>=.82*Math.max(x,0)-.006&&H[2](x,-1,0)>=H[2](x,.5,0)-.006);near('at expiry a call is its payoff',H[2](.6,1,0),.82*.6,.01);near('at expiry, out of the money',H[2](-.6,1,0),0,.01);
 ok('protection costs more than the upside',H[1](-.8,-.6,0)>H[1](.8,-.6,0));ok('the smile is steeper for near dates',H[1](-.9,-.9,0)-H[1](0,-.9,0)>2*(H[1](-.9,.9,0)-H[1](0,.9,0)));}
console.log(`${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
