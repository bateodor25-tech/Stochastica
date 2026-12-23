/* Shared by the simulators, not a simulator itself: finger-sized controls, one amber button for the next step, and a guard for hasty clicks. */
(function(){
'use strict';
const CSS=`.skit .btn.go{background:var(--amber);border-color:var(--amber);color:#000;font-weight:500} .skit .btn.go:hover{filter:brightness(1.12)} .skit .next{font-size:17px;line-height:1.5;margin:0 0 14px;color:var(--ink)} .skit select{width:100%;background:#000;color:var(--ink);border:1px solid var(--line2);padding:8px;border-radius:4px;min-height:44px} .skit details.grp{margin-top:18px} .skit .btn{min-height:44px}
@media (pointer:coarse),(max-width:980px){.skit .seg{gap:0 16px} .skit .seg button{min-height:44px;min-width:44px} .skit .ctl{margin-bottom:6px} .skit .ctl .top{align-items:center;margin:0} .skit .ctl .val{height:44px} .skit input[type=range]{height:44px;margin-top:-8px} .skit .link{min-height:44px;padding-right:10px} .skit summary{min-height:44px;padding:11px 0;margin:0}}`;
const kit=Q.kit={
  dress(root){root.classList.add('skit');if(!document.getElementById('skit-css'))document.head.appendChild(Q.ui.el('style',{id:'skit-css'},CSS));},
  /* the button that ended a round becomes the button for a new one. A second, hasty click must not throw the debrief away */
  hold(b,ms=1000){b.disabled=true;setTimeout(()=>{b.disabled=false;},ms);},
  more(box,name='More'){const d=box.appendChild(Q.ui.el('details',{className:'grp'}));d.appendChild(Q.ui.el('summary',{},name));return d;},
  /* a new round, or the same random numbers once more */
  again(box,fresh,same,a='New round',b='Same round again'){const r=box.appendChild(Q.ui.el('div',{className:'row'}));[[a,fresh,'btn go'],[b,same,'btn']].forEach(([t,f,c])=>{const e=r.appendChild(Q.ui.el('button',{type:'button',className:c},t));e.onclick=f;});return r;},
  show(e){e.scrollIntoView({behavior:Q.calm&&Q.calm()?'auto':'smooth',block:'start'});},
  seed(){return 1+Math.floor(Date.now()%1e7);}
};
})();
