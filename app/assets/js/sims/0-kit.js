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
  /* a small landscape with light on it, for the pictures on the tiles. o: {f, x:[a,b], y:[a,b], yaw, pitch, z: height of f=1, mid, n, line: points [x,y] drawn in amber, dots} */
  land(g,o){const c=g.c,n=o.n||26,[xa,xb]=o.x,[ya,yb]=o.y,cs=Math.cos(o.yaw),sn=Math.sin(o.yaw),sp=Math.sin(o.pitch||.55),cp=Math.cos(o.pitch||.55),S=Math.min(g.W*.34,g.H*.55)*(o.size||1),P=(x,y,z)=>{const a=(x-xa)/(xb-xa)*2-1,b=(y-ya)/(yb-ya)*2-1,u=a*cs+b*sn,v=-a*sn+b*cs,k=4.4/(4.4-v);return[g.W/2+u*S*1.12*k,g.H*(o.mid||.6)+(v*sp-z*o.z*cp)*S*k];},Z=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>o.f(xa+(xb-xa)*i/n,ya+(yb-ya)*j/n))),pt=Z.map((r,i)=>r.map((z,j)=>P(xa+(xb-xa)*i/n,ya+(yb-ya)*j/n,z))),cell=[];
    for(let i=0;i<n;i++)for(let j=0;j<n;j++)cell.push([-(i+.5)*sn+(j+.5)*cs,i,j]);cell.sort((a,b)=>a[0]-b[0]);c.save();c.lineJoin='round';
    for(const[,i,j]of cell){const dx=(Z[i+1][j]-Z[i][j])*o.z*n/2,dy=(Z[i][j+1]-Z[i][j])*o.z*n/2,l=Math.max(0,(.6*dx-.3*dy+.72)/Math.hypot(1,dx,dy)),v=Math.round(12+80*l*l);c.beginPath();[pt[i][j],pt[i+1][j],pt[i+1][j+1],pt[i][j+1]].forEach((q,k)=>k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=`rgb(${v},${v},${v+3})`;c.fill();c.strokeStyle=`rgba(255,255,255,${(.12+.3*l).toFixed(2)})`;c.lineWidth=.6;c.stroke();}
    if(o.line){const q=o.line.map(([x,y])=>P(x,y,o.f(x,y)));c.beginPath();q.forEach((p,i)=>i?c.lineTo(p[0],p[1]-1):c.moveTo(p[0],p[1]-1));c.strokeStyle='#f5b83d';c.lineWidth=2.4;c.stroke();if(o.dots){c.fillStyle='#f5b83d';q.forEach(p=>{c.beginPath();c.arc(p[0],p[1]-1,2.3,0,7);c.fill();});}}c.restore();},
  seed(){return 1+Math.floor(Date.now()%1e7);}
};
})();
