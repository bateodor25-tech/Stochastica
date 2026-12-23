/* node tests/site.test.mjs   The map of dependencies, the advice "next for you", and the search */
import{load,root}from'../tools/load.mjs';import fs from'node:fs';import vm from'node:vm';
const w=load(),{Q}=w;let n=0,bad=0;const yes=(name,v)=>{n++;if(!v)bad++;console.log(`${v?'ok  ':'FAIL'} ${name}`);};
vm.runInContext(fs.readFileSync(root+'/assets/js/index.js','utf8'),w);vm.runInContext(fs.readFileSync(root+'/assets/js/search-index.js','utf8'),w);
const g=Q.graph(),all=[...g.ids],pos=Object.fromEntries(all.map((x,i)=>[x,i]));
/* the map */
yes('every arrow points forward in the book',all.every(i=>g.need[i].every(k=>pos[k]<pos[i])));
yes('one root only, the first chapter',all.filter(i=>!g.need[i].length).join()===all[0]);
yes('a chapter stands below everything it needs',all.every(i=>[...g.below(i)].every(k=>g.lv[k]<g.lv[i])));
{const reach=i=>{const s=new Set(),go=x=>g.lines.filter(l=>l[1]===x).forEach(l=>{if(!s.has(l[0])){s.add(l[0]);go(l[0]);}});go(i);return s;};
 yes('the drawing leaves out arrows but loses no dependency',all.every(i=>{const r=reach(i),b=g.below(i);return r.size===b.size&&[...b].every(x=>r.has(x));}));yes('below and above are mirrors',all.every(i=>[...g.above(i)].every(k=>g.below(k).has(i))));}
/* the way to a goal */
{const k=Q.known(['sums-and-limits','exponentials-and-logs'],null),l=Q.wayTo('black-scholes',k),have=new Set(k);yes('the way to a goal can be walked: nothing is missing at any step',[...l].every(i=>{const ok=g.need[i].every(x=>have.has(x));have.add(i);return ok;})&&l[l.length-1]==='black-scholes');yes('and holds nothing superfluous',[...l].slice(0,-1).every(i=>g.below('black-scholes').has(i)));}
/* advice */
const A=(o)=>Q.advise({read:[],test:null,path:'',goal:'',...o});
yes('a new reader starts at 1.1',A({}).id===all[0]);
{const r=M=>{let s=M;return()=>(s=(s*16807)%2147483647)/2147483647;},rnd=r(77);let ok=true,why=true,alt=true;for(let t=0;t<400;t++){const read=all.filter(()=>rnd()<rnd());const k=Q.known(read,null),a=A({read});if(k.size===all.length){ok=ok&&a.id===null;continue;}ok=ok&&!k.has(a.id)&&g.need[a.id].every(x=>k.has(x));why=why&&/\.$/.test(a.why)&&!/undefined/.test(a.why);alt=alt&&a.alt.every(x=>x.id!==a.id&&!k.has(x.id)&&g.need[x.id].every(y=>k.has(y)));}
 yes('400 random readers: the advice is new to them and they have all it needs',ok);yes('the reason is a full sentence',why);yes('the alternatives obey the same rule',alt);}
{let read=[],steps=0;while(steps<200){const a=A({read});if(!a.id)break;read=[...read,a.id];steps++;}yes('who follows the advice reads the whole book, each chapter once',steps===all.length&&new Set(read).size===all.length);}
yes('who marks a late chapter is not sent back to the first sums',!g.below('black-scholes').has(A({read:['black-scholes']}).id));
{const p=Q.paths.find(p=>p.id==='options'),ids=[...Q.path.ids(p)];yes('on a path the path decides',A({read:[],path:'options'}).id===ids[0]);yes('and goes on where it stopped',A({read:ids.slice(0,3),path:'options'}).id===ids.find(x=>!Q.known(ids.slice(0,3),null).has(x)));}
{const a=A({goal:'kelly-criterion'});yes('with a goal: the first missing step towards it',a.by==='goal'&&a.id===Q.wayTo('kelly-criterion',new Set())[0]);yes('a goal that was reached is forgotten',A({read:['kelly-criterion'],goal:'kelly-criterion'}).by!=='goal');}
{const read={};Q.parts.forEach(p=>read[p.id]=p.id==='math'||p.id==='probability'?[]:[...p.pages]);const t={read,gap:[]},k=Q.known([],t);yes('chapters that the test says you can skip count as known',Q.parts[0].pages.every(i=>k.has(i))&&!k.has('linear-regression'));yes('so the advice begins after them',Q.where(A({test:t}).id).i>=2);
 const t2={read,gap:['optimization']};yes('a question missed in the test comes first',A({test:t2}).id==='optimization'&&A({test:t2}).by==='gap');yes('your own mark beats the test',Q.known(['optimization'],t2).has('optimization'));}
/* search */
const L=JSON.parse(JSON.stringify(w.Q.found)),first=(q,k=1)=>Q.lookup(L,q).slice(0,k).map(x=>x[1]),want=(q,u,k=1)=>yes(`search “${q}” finds ${u}`,first(q,k).includes(u));
all.forEach(i=>{if(!first(Q.meta(i).title,3).includes(`concepts/${i}.html`))yes(`the title of ${i} finds it`,false);});yes('every chapter is found by its title',true);
want('kelly','concepts/kelly-criterion.html');want('black scholes','concepts/black-scholes.html');want('blak scholes','concepts/black-scholes.html');want('VaR','concepts/value-at-risk.html');want('pca','concepts/principal-components.html');want('garch','concepts/volatility-clustering.html');want('ito','concepts/ito-lemma.html',2);want('monty hall','puzzles/monty-hall.html');want('order book','simulators/order-book.html',3);want('markowitz','concepts/efficient-frontier.html',3);want('regresie','concepts/linear-regression.html',3);want('Dobândă','concepts/time-value.html',24);want('opțiuni','concepts/option-payoffs.html',8);want('level','level-test.html');want('apk','get-app.html');want('monte carlo','concepts/monte-carlo-pricing.html',2);yes('“constructor” is only a word',Array.isArray(Q.lookup(L,'constructor')));
yes('nonsense finds nothing',!Q.lookup(L,'qzxwv').length);yes('an empty question finds nothing',!Q.lookup(L,'  ').length);
yes('every address in the search exists',L.every(e=>fs.existsSync(root+'/'+e[1].split('#')[0])));yes('no formula marks are left in the search',L.every(e=>!/[$\\]|\[\[|undefined/.test(e[2]+(e[3]||''))));
{const t=performance.now();for(let i=0;i<50;i++)Q.lookup(L,'expected value of a portfolio');const ms=(performance.now()-t)/50;yes(`a search takes under 25 ms (${ms.toFixed(1)})`,ms<25);}
console.log(`\n${n-bad} of ${n} passed`);process.exit(bad?1:0);
