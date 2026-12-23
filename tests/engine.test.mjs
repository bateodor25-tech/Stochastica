/* The merge of two copies of a reader's progress, and the mathematics behind the two moving pictures. */
import{load,root}from'../tools/load.mjs';import fs from 'node:fs';import vm from 'node:vm';import path from 'node:path';
const w=load();vm.runInContext(fs.readFileSync(path.join(root,'assets/js/hero.js'),'utf8'),w);const{Q,M}=w,A=Q.account;let n=0,bad=0;const ok=(m,c)=>{n++;if(!c){bad++;console.log('FAIL '+m);}},J=JSON.stringify,near=(m,a,b,t)=>ok(`${m}: ${a} vs ${b}`,Math.abs(a-b)<=t);
const b=(r,s={},v={})=>({v:1,lists:{read:r,solved:s},vals:v});
{const x=b({a:[1,5],b:[1,9]}),y=b({a:[0,7],c:[1,2]}),m=A.merge(x,y);ok('newest undo wins',J(m.lists.read.a)==='[0,7]');ok('entries of both sides stay',m.lists.read.b[0]===1&&m.lists.read.c[0]===1);const o=z=>J(Object.entries(z.lists.read).sort());ok('order does not matter',o(A.merge(x,y))===o(A.merge(y,x)));ok('merging twice changes nothing',o(A.merge(m,y))===o(m)&&o(A.merge(m,m))===o(m));const z=b({a:[1,8],d:[0,1]});ok('grouping does not matter',o(A.merge(A.merge(x,y),z))===o(A.merge(x,A.merge(y,z))));}
{const m=A.merge(b({},{},{test:[{on:'old'},3]}),b({},{},{test:[{on:'new'},4]}));ok('newest value wins',m.vals.test[0].on==='new');}
{const c=A.clean({lists:{read:{'<img onerror>':[1,1],good:[1,1],odd:[7,1],bad:'x'}},vals:{session:[{at:1},9],stamp:[1,9],test:[1,1]}});ok('strange ids and values are dropped',J(Object.keys(c.lists.read))==='["good"]');ok('a backup cannot plant a session',J(Object.keys(c.vals))==='["test"]');ok('nonsense becomes empty',J(A.clean(null))===J(A.clean(5))&&J(A.clean('x').lists)==='{"read":{},"solved":{}}');}
/* the live share: the chance under the pointer against a simulation, and two limits */
{const g=M.gauss(5),s=.3,d=40,v=s*Math.sqrt(d/252);for(const lv of[90,100,115]){let k=0;const R=2e5;for(let i=0;i<R;i++)if(100*Math.exp(v*g()-v*v/2)>lv)k++;near('chance to end above '+lv,Q.chance(100,lv,s,d),k/R,.005);}ok('no time, no chance',Q.chance(100,110,.2,.02)<1e-6);ok('more time, more chance to get far',Q.chance(100,130,.3,60)>Q.chance(100,130,.3,20));}
/* the surface */
{const H=Q.surface.H;const area=z=>{let s=0;for(let i=0;i<4000;i++)s+=H[0](-3+6*(i+.5)/4000,z,0)*6/4000;return s;};near('every slice of the density holds the same probability',area(-1),area(1),.004);
 for(const x of[-.8,-.2,.3,.9])ok('a call is worth at least its payoff '+x,H[2](x,-1,0)>=.82*Math.max(x,0)-.006&&H[2](x,-1,0)>=H[2](x,.5,0)-.006);near('at expiry a call is its payoff',H[2](.6,1,0),.82*.6,.01);near('at expiry, out of the money',H[2](-.6,1,0),0,.01);
 ok('protection costs more than the upside',H[1](-.8,-.6,0)>H[1](.8,-.6,0));ok('the smile is steeper for near dates',H[1](-.9,-.9,0)-H[1](0,-.9,0)>2*(H[1](-.9,.9,0)-H[1](0,.9,0)));}
console.log(`${n-bad} of ${n} checks passed`);process.exit(bad?1:0);
