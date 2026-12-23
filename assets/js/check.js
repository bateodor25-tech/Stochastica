/* Three questions at the end of a chapter. All three right, and the chapter counts as understood: shown, not only claimed.
   The questions live in assets/js/quiz/<part>.js (rules: docs/QUIZ.md). Best result per chapter: Q.mem 'quiz', {id: 0 to 3}. */
(function(){
'use strict';
const Q=window.Q,L={};Q.quiz=(id,l)=>{L[id]=l;};Q.quizOf=id=>L[id];
Q.askThree=(id,box,done)=>{const l=L[id];if(!l){box.hidden=true;return;}const T=Q.ui.T,all=()=>Q.mem.get('quiz',{});let seed=Date.now()%1e6;
 const draw=()=>{const r=M.rng(seed),ord=l.map(()=>{const a=[0,1,2,3];for(let i=3;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}),got=[],best=all()[id];
  box.innerHTML=`<header><h2>Three questions</h2><p>${best===3?'You have answered all three right. Take them again whenever you like.':'Answer all three right and the chapter is marked as understood.'}</p></header><div>${l.map((q,k)=>`<div class="q1" data-q="${k}"><div class="qq">${T(q.q)}</div><div class="opts">${ord[k].map((o,i)=>`<button type="button" class="opt" data-o="${o}"><i>${i+1}</i><span>${T(q.o[o])}</span></button>`).join('')}</div><div class="why" role="status"></div></div>`).join('')}<div class="res" role="status" hidden></div></div>`;
  box.querySelectorAll('.q1').forEach(b=>{const k=+b.dataset.q,q=l[k];b.querySelectorAll('.opt').forEach(o=>o.onclick=()=>{if(got[k]!==undefined)return;const c=+o.dataset.o;got[k]=c===0;b.querySelectorAll('.opt').forEach(x=>{x.disabled=true;x.classList.toggle('yes',x.dataset.o==='0');x.classList.toggle('mine',x===o);});b.querySelector('.why').innerHTML=`<b class="${c?'':'ok'}">${c?'Not this one.':'Right.'}</b>${T(q.why)}`;
    if(got.filter(x=>x!==undefined).length===l.length){const n=got.filter(Boolean).length,s=box.querySelector('.res');Q.mem.set('quiz',{...all(),[id]:Math.max(n,all()[id]||0)});s.hidden=false;s.innerHTML=n===3?'<p>Three of three. You have understood this chapter.</p>':`<p>${n} of three. Read the reasons above, look at the theory once more, and try again.</p><p class="row"><button type="button" class="btn solid" data-again>Try again</button><a class="btn" href="#theory">Back to the theory</a></p>`;const a=s.querySelector('[data-again]');if(a)a.onclick=()=>{seed+=7;draw();box.scrollIntoView({block:'start'});};done(n);}});});};draw();};
/* chapters whose three questions were all right */
Q.proven=()=>{const q=Q.mem.get('quiz',{});return Object.keys(q).filter(i=>q[i]===3);};
})();
