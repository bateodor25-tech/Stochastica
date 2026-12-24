/* Working through a chapter: hints and marks for the exercises, derivations to redo, notes, the place where you stopped, and the plan for the week.
   The rules are in docs/STUDY.md. The first half is pure and tested in tests/site.test.mjs; the second half touches one chapter page.
   The page "My study" is in study-page.js, the exams are in exam.js. */
(function(){
'use strict';
const Q=window.Q,H={};
Q.hints=(id,l)=>{H[id]=l;};Q.exams=Q.exams||{};
/* offered once a whole part is understood */
Q.examLine=(part,up)=>{const e=Q.exams[part];return e&&!Q.mem.get('exam-'+part,null)?`<p class="thread on"><b>You have the whole part</b>Prove it to yourself: <a class="ref" href="${up}exams/${part}.html">the exam on ${Q.parts.find(p=>p.id===part).name}</a>, ${e.n} problems on paper in ${e.mins} minutes.</p>`:'';};
/* the top-level blocks of a written solution, in order */
Q.blocksOf=s=>{const out=[];let d=0,a=0,m;const re=/<(\/?)(p|table|ol|ul|div)\b[^>]*>/g,put=(i,j)=>{const x=s.slice(i,j).trim();if(x)out.push(x);};while(m=re.exec(s)){if(!m[1]){if(!d){put(a,m.index);a=m.index;}d++;}else if(!--d){put(a,re.lastIndex);a=re.lastIndex;}}put(a,s.length);return out;};

/* ---- days, as whole numbers in the reader's own time zone. Weeks begin on Monday ---- */
const DAY=864e5,today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/DAY),week=d=>Math.floor((d+3)/7),monday=w=>w*7-3;
Q.day={today,week,monday,say:(d,year)=>new Date(d*DAY).toLocaleDateString('en-GB',{day:'numeric',month:'long',timeZone:'UTC',...(year?{year:'numeric'}:{})})};

/* ---- marks. ex-<chapter>: {"0": [mark, day], "d1": …}. 2 on my own, 1 with help, 0 again later ---- */
const WAIT=[7,21],plainObj=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};
const marks=id=>Object.fromEntries(Object.entries(plainObj(Q.mem.get('ex-'+id,{}))).filter(([k,v])=>/^d?\d{1,2}$/.test(k)&&Array.isArray(v)&&[0,1,2].includes(v[0])&&isFinite(v[1])));
Q.work={marks,back:v=>v[0]===2?null:v[1]+WAIT[v[0]],
  set(id,k,m){const o=marks(id);if(m===null)delete o[k];else o[k]=[m,today()];Q.mem.set('ex-'+id,o);},
  /* the same answer on the same day takes it back; on a later day it is a new try */
  press(id,k,m){const v=marks(id)[k];Q.work.set(id,k,v&&v[0]===m&&v[1]===today()?null:m);},
  done:id=>Object.keys(marks(id)).filter(k=>k[0]!=='d').length,
  /* everything that comes back, the oldest first */
  list:()=>Q.pages().flatMap(id=>Object.entries(marks(id)).filter(([,v])=>v[0]<2).map(([k,v])=>({id,k,m:v[0],at:Q.work.back(v)}))).sort((a,b)=>a.at-b.at)};

/* ---- notes. nt-<chapter>: {heading: {t: its words, n: note, q: 1 when it is not clear yet}} ---- */
const MAXN=2000;
Q.notes={max:MAXN,of:id=>Object.fromEntries(Object.entries(plainObj(Q.mem.get('nt-'+id,{}))).filter(([k,v])=>/^s-[a-z0-9-]{1,60}$/.test(k)&&v&&typeof v==='object'&&(v.n||v.q)).map(([k,v])=>[k,{t:String(v.t||''),n:String(v.n||'').slice(0,MAXN),q:v.q?1:0}])),
  /* false when the browser could not keep it */put(id,k,v){const o=Q.notes.of(id);if(v.n||v.q)o[k]=v;else delete o[k];return Q.mem.set('nt-'+id,o)!==false;}};
/* where the reader stopped, if that chapter is still open */
Q.stop=()=>{const s=Q.mem.get('stop',null);return s&&Q.where(s.id)&&!Q.read.has(s.id)&&/^(s-[a-z0-9-]{1,60}|ex)$/.test(s.h)?s:null;};

/* ---- the plan. It walks along the path or the goal the reader chose, or through the whole book ---- */
Q.plan={
  scope(v){const[a,b]=(v||'').split(':'),p=v===undefined?Q.path.on():a==='path'?Q.path.get(b):null,g=v===undefined?Q.mem.get('goal',''):a==='goal'?b:'';return p?{key:'path:'+p.id,name:p.name,ids:Q.path.ids(p)}:Q.where(g)?{key:'goal:'+g,name:Q.meta(g).title,goal:g}:{key:'all',name:'the whole manual',ids:Q.pages()};},
  left(k=Q.known(),s=Q.plan.scope()){return s.goal?Q.wayTo(s.goal,k):s.ids.filter(i=>!k.has(i));},
  mins:l=>l.reduce((a,i)=>a+(Q.meta(i).mins||75),0),
  /* a chapter belongs to the week in which it is begun */
  weeks(left,hours,mins=i=>Q.meta(i).mins||75){const w=[];let t=0;for(const i of left){const k=Math.floor(t/(hours*60)+1e-9);while(w.length<=k)w.push([]);w[k].push(i);t+=mins(i);}return w;},
  /* this week is fixed when it begins, so that a chapter done on Tuesday stays on the list. It is dealt again on Monday, or when the aim or the hours change */
  now(){const p=Q.mem.get('plan',null);if(!p||!(p.h>0))return null;const s=Q.plan.scope(),w=week(today());if(p.w!==w||p.key!==s.key||p.was!==p.h||!Array.isArray(p.ids)){const q={h:p.h,was:p.h,w,key:s.key,ids:Q.plan.weeks(Q.plan.left(),p.h)[0]||[]};Q.mem.set('plan',q);return q;}return{...p,ids:p.ids.filter(i=>Q.where(i))};},
  set(h){const p=Q.mem.get('plan',null)||{};Q.mem.set('plan',h?{...p,h}:null);return h?Q.plan.now():null;},
  /* week number of the last chapter begun */
  end(p){const k=Q.known(),rest=Q.plan.left(k).filter(i=>!p.ids.includes(i));return p.w+Q.plan.weeks(rest,p.h).length;}};

/* ==== one chapter page ==== */
/* lists of steps that are a procedure or a list of cases: there is nothing to derive in them */
const PLAIN=new Set(['bootstrap#0','markets-and-instruments#1','markets-and-instruments#3','learning-from-data#3','regularization#3','judging-a-classifier#0','clustering#2','sequence-models#2','company-accounts#0','sums-and-limits#1']);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SAY=['Again later','With help','On my own'],state=v=>v?v[0]===2?'Done on my own':Q.work.back(v)<=today()?'Time to do it again':v[0]===1?`With help. Back on ${Q.day.say(Q.work.back(v))}`:`Back on ${Q.day.say(Q.work.back(v))}`:'';
const went=v=>`<div class="went" role="group" aria-label="How did it go?"><span>How did it go?</span>${[2,1,0].map(m=>`<button type="button" class="link" data-m="${m}" aria-pressed="${!!v&&v[0]===m}">${SAY[m]}</button>`).join('')}</div>`;

/* headings: an address made of their words, so that notes and links survive a new section above them */
Q.headsOf=body=>{const seen={};return[...String(body).matchAll(/<h3>([\s\S]*?)<\/h3>/g)].map(m=>{const t=m[1].replace(/<[^>]+>/g,'').replace(/\\(text|mathrm|mathbf)\{([^}]*)\}/g,'$2').replace(/[$\\{}]/g,'').replace(/&amp;/g,'&').replace(/&#36;/g,'$').replace(/\s+/g,' ').trim();let k='s-'+(t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,54).replace(/-$/,'')||'part');if(seen[k])k+='-'+(++seen[k]);else seen[k]=1;return{k,t};});};

/* the exercises of a chapter as HTML; T sets the formulas */
Q.exercises=(id,ex,T)=>{const o=marks(id);return ex.map((e,i)=>{const h=(H[id]||[])[i],b=Q.blocksOf(e[1]),n=h?h[1]:0;return`<div class="exo" id="ex${i+1}" data-k="${i}"><div class="q"><b>Exercise ${i+1}.</b> ${T(e[0])}</div><p class="st" role="status">${state(o[i])}</p>
  <div class="help">${h?'<button type="button" class="link" data-h="hint" aria-expanded="false">Hint</button>':''}${n?'<button type="button" class="link" data-h="start" aria-expanded="false">How it starts</button>':''}<button type="button" class="link main" data-h="all" aria-expanded="false">Full solution</button></div>
  ${h?`<p class="hint" hidden>${T(h[0])}</p>`:''}<div class="a" hidden>${T(b.slice(0,n).join(''))}<div class="rest"${n?' hidden':''}>${T(b.slice(n).join(''))}</div>${went(o[i])}</div></div>`;}).join('');};

Q.studyOn=(id,m)=>{const pr=m.querySelector('.prose');if(!pr)return;const $=(s,r=pr)=>r.querySelector(s),$$=(s,r=pr)=>[...r.querySelectorAll(s)];
  const count=()=>{const a=m.querySelector('.side a[href="#ex"],.side [data-ex]'),n=Q.work.done(id),all=$$('.exo').length;if(a&&n)a.innerHTML=`Exercises <small>${n} of ${all}</small>`;else if(a)a.textContent='Exercises';};
  const mark=(box,k,b)=>{const q=+b.dataset.m;Q.work.press(id,k,q);const n=marks(id)[k];$$('.went [data-m]',box).forEach(x=>x.setAttribute('aria-pressed',!!n&&n[0]===+x.dataset.m));$('.st',box).textContent=state(n);count();};
  /* exercises */
  $$('.exo').forEach(x=>{const a=$('.a',x),rest=$('.rest',x),hint=$('.hint',x),bt=k=>$(`[data-h="${k}"]`,x),show=()=>{if(hint)bt('hint').setAttribute('aria-expanded',!hint.hidden);if(bt('start')){bt('start').setAttribute('aria-expanded',!a.hidden);bt('start').hidden=!rest.hidden&&!a.hidden;}const all=!a.hidden&&!rest.hidden;bt('all').setAttribute('aria-expanded',all);bt('all').textContent=all?'Hide the solution':'Full solution';$('.went',x).hidden=!all;};
    x.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m)return mark(x,x.dataset.k,b);const k=b.dataset.h;if(k==='hint')hint.hidden=!hint.hidden;else if(k==='start'){if(a.hidden){a.hidden=false;rest.hidden=true;}else a.hidden=true;}else if(k==='all'){if(!a.hidden&&!rest.hidden)a.hidden=true;else{a.hidden=false;rest.hidden=false;}}show();});show();});count();
  /* derivations */
  $$('ol.steps').filter(o=>!o.closest('.exo')).forEach((ol,j)=>{const li=[...ol.children],lead=l=>{const p=l.firstElementChild,b=p&&(p.tagName==='B'?p:p.firstElementChild);return b&&b.tagName==='B'&&!(b.previousSibling&&b.previousSibling.textContent.trim())?b:null;};if(PLAIN.has(id+'#'+j)||li.length<2||li.some(l=>!lead(l)))return;
    const k='d'+j,box=document.createElement('div');box.className='redo';box.id=k;box.innerHTML=`<button type="button" class="link" data-r="on">Derive it yourself</button> <span class="st" role="status">${state(marks(id)[k])}</span>`;ol.before(box);const end=document.createElement('div');end.className='redo end';end.hidden=true;end.innerHTML=went(marks(id)[k]);ol.after(end);let at=-1,cut=false;
    const draw=()=>{const on=at>=0;ol.classList.toggle('cover',on);$('[data-r]',box).textContent=on?'Show all the steps':'Derive it yourself';li.forEach((l,i)=>{l.classList.toggle('hid',on&&i>at);l.classList.toggle('ask',on&&i===at);const b=$('.un',l);if(b)b.remove();if(on&&i===at){const n=document.createElement('p');n.className='un';n.innerHTML=`<button type="button" class="btn">Compare with the step</button><span>Step ${i+1} of ${li.length}. Do it on paper first.</span>`;l.append(n);}});end.hidden=!(on&&at>=li.length);};
    box.onclick=e=>{if(!e.target.closest('[data-r]'))return;if(!cut){cut=true;li.forEach(l=>{const b=lead(l),s=document.createElement('span');s.className='rest';while(b.nextSibling)s.append(b.nextSibling);b.after(s);});}at=at>=0?-1:0;draw();};
    ol.addEventListener('click',e=>{if(!e.target.closest('.un'))return;at++;draw();const b=$('.un .btn',ol)||$('[data-m]',end);if(b)b.focus({preventScroll:true});});
    end.onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;Q.work.press(id,k,+b.dataset.m);const n=marks(id)[k];$$('[data-m]',end).forEach(x=>x.setAttribute('aria-pressed',!!n&&n[0]===+x.dataset.m));$('.st',box).textContent=state(n);};});
  /* notes */
  const w=Q.where(id),title=Q.meta(id).title;$$('h3[id^="s-"]').forEach(h=>{const k=h.id,t=h.dataset.t||h.textContent,b=document.createElement('button');b.type='button';b.className='nb';h.append(b);const p=document.createElement('div');p.className='note';h.after(p);let open=false,tm=0;
    const get=()=>Q.notes.of(id)[k]||{t,n:'',q:0},draw=()=>{const v=get(),any=v.n||v.q;b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 0l.5.5a2.1 2.1 0 0 1 0 3L8.5 19z"/></svg>${any?'Edit note':'Note'}`;b.setAttribute('aria-label',`${any?'Edit your note':'Write a note'}: ${t}`);b.classList.toggle('has',!!any);b.hidden=open;p.hidden=!open&&!any;
      p.innerHTML=open?`<textarea maxlength="${MAXN}" rows="3" aria-label="Your note on: ${esc(t)}" placeholder="In your own words">${esc(v.n)}</textarea><div class="help"><button type="button" class="link" data-q aria-pressed="${!!v.q}">Not clear yet</button><a class="link" data-ask href="../about.html#contact=${encodeURIComponent(`${w.n} ${title}: ${t}`)}"${v.q?'':' hidden'}>Ask us about it</a><button type="button" class="link main" data-x>Close</button></div>`:`${v.q?'<b>Not clear yet</b>':''}${v.n?`<p>${esc(v.n)}</p>`:''}`;};
    const save=()=>{clearTimeout(tm);const a=$('textarea',p);if(a){const v=get(),n=a.value.trim();if(n!==v.n)return Q.notes.put(id,k,{t,n,q:v.q});}return true;},shut=()=>{/* a text that was not kept stays open, so that it can be copied */if(!save())return;open=false;draw();b.focus();};
    b.onclick=()=>{open=true;draw();$('textarea',p).focus({preventScroll:true});};p.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(save,700);});p.addEventListener('focusout',save);
    p.addEventListener('keydown',e=>{if(e.key==='Escape')shut();});p.addEventListener('click',e=>{if(e.target.closest('[data-x]'))return shut();const q=e.target.closest('[data-q]');if(q){save();const v=get();v.q=v.q?0:1;Q.notes.put(id,k,{...v,t});q.setAttribute('aria-pressed',!!v.q);$('[data-ask]',p).hidden=!v.q;}});draw();});
  /* the same from the contents at the side: a note on the section that is being read */
  const nav=m.querySelector('.theory .side');if(nav&&pr.querySelector('.nb')){const b=document.createElement('button');b.type='button';b.className='link sidenote';b.textContent='Write a note here';nav.append(b);b.onclick=()=>{const y=innerHeight*.45,l=$$('h3[id^="s-"]');let h=l[0];l.forEach(x=>{if(x.getBoundingClientRect().top<y)h=x;});h.scrollIntoView({block:'center',behavior:Q.calm()?'auto':'smooth'});const n=$('.nb',h);if(!n.hidden)n.click();};}
  /* where you stopped */
  const s=Q.stop(),hd=$$('h3[id^="s-"],h3#ex');if(s&&s.id===id&&document.getElementById(s.h)&&!location.hash){const n=document.createElement('p');n.className='needs backto';n.innerHTML=`You stopped at “${esc(s.t)}”. <a class="ref" href="#${s.h}">Go on from there</a>`;const d=m.querySelector('.head>div'),l=d.querySelector('.also');if(l)l.before(n);else d.append(n);}
  const keep=()=>{if(Q.read.has(id))return;const y=innerHeight*.45;let c=null;hd.forEach(h=>{if(h.offsetParent&&h.getBoundingClientRect().top<y)c=h;});if(c&&pr.getBoundingClientRect().bottom>0&&c!==hd[0]){const o=Q.mem.get('stop',null);if(!o||o.id!==id||o.h!==c.id)Q.mem.set('stop',{id,h:c.id,t:c.dataset.t||'Exercises'});}};
  addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')keep();});addEventListener('pagehide',keep);
  /* links from elsewhere to a section, an exercise or a derivation */
  const to=/^#(s-|ex|d\d)/.test(location.hash)?location.hash.slice(1):'',go=()=>{const e=to&&document.getElementById(to);if(e)e.scrollIntoView({behavior:'instant',block:'start'});};go();/* the formulas take their final size with their fonts */if(to&&document.fonts){let y=scrollY;document.fonts.ready.then(()=>{if(Math.abs(scrollY-y)<400)go();});}};
})();
