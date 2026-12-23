/* The account page: create an account, sign in, reset the password, see and move your progress. */
(function(){
'use strict';
const A=Q.account,esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ago=t=>{if(!t)return'not yet';const m=Math.round((Date.now()-t)/6e4);return m<1?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short'});};
Q.accountPage=function(){const m=document.getElementById('app'),$=x=>document.getElementById(x);let mode=location.hash==='#in'?'in':'new',msg='',good=false;
  const shell=(h,p,right)=>{m.innerHTML=Q.nav('a')+`<main class="wrap acc"><div><h1>${h}</h1>${p}</div><div class="pane up">${right}</div></main>`+Q.foot();};
  const progress=()=>{const read=Q.read.all().filter(id=>Q.where(id)),t=Q.mem.get('test',null),n=Q.pages().length,solved=Q.store.get().length;return`<dl class="stats" style="margin-top:36px"><div><dt>Chapters understood</dt><dd>${read.length} of ${n}</dd></div><div><dt>Puzzles solved</dt><dd>${solved}</dd></div><div><dt>Level test</dt><dd>${t&&t.on?esc(new Date(t.on).toLocaleDateString('en-GB',{day:'numeric',month:'short'})):'Not taken'}</dd></div></dl>`;};
  const files=`<div class="util"><button class="link" type="button" id="save">Download a backup</button><button class="link" type="button" id="load">Restore from a backup</button><input type="file" id="file" accept=".json,application/json" hidden></div>`;
  const wire=()=>{$('save').onclick=()=>A.save();$('load').onclick=()=>$('file').click();$('file').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const n=A.load(await f.text());tell(`Backup restored. It holds ${n} understood chapters.`,true);}catch(x){tell(x.message);}};};
  const tell=(t,ok)=>{msg=t;good=!!ok;draw();};
  const note=()=>`<p class="verdict${good?' ok':''}" id="msg" role="status">${esc(msg)}</p>`;
  const bars=()=>`<div style="margin-top:34px">${Q.parts.map((p,i)=>{const k=p.pages.filter(Q.read.has).length;return`<a class="pf" href="manual.html#${p.id}"><span>${i+1} ${p.name}</span><i class="pb"><b style="width:${k/p.pages.length*100}%"></b></i><span class="dim">${k} of ${p.pages.length}</span></a>`;}).join('')}</div>`;
  const field=(id,l,t,ac,x='')=>`<div class="fld"><label for="${id}">${l}</label><input id="${id}" type="${t}" autocomplete="${ac}" required ${x}></div>`;
  function draw(){const s=A.session();if(mode==='reset'&&s)return reset();if(s)return inside(s);
    const off=A.on()?'':' disabled',T={new:['Create an account','Create account'],in:['Sign in','Sign in'],lost:['Reset your password','Send me a link']}[mode];
    shell('Keep your progress',`<p>An account saves the chapters you understood, your exercises, notes and exams, the puzzles you solved and your level test, and brings them to every device you use.</p><p class="dim">Everything works without an account too. Then your progress stays in this browser only.</p>${progress()}${files}`,
     `${A.on()?'':'<div class="warn"><p>Accounts are not switched on for this copy of the site. Your progress is saved in this browser, and you can move it with a backup file.</p></div>'}<div class="seg" role="group" aria-label="Account"><button type="button" data-m="new" aria-pressed="${mode==='new'}">Register</button><button type="button" data-m="in" aria-pressed="${mode!=='new'}">Sign in</button></div>
      <form id="f"><h2>${T[0]}</h2><fieldset${off}>${field('em','Email','email','email','inputmode="email" maxlength="200"')}${mode==='lost'?'':field('pw','Password','password',mode==='new'?'new-password':'current-password',mode==='new'?'minlength="8" maxlength="72"':'')}${mode==='new'?'<p class="dim">At least 8 characters. A few unrelated words are easy to remember and hard to guess. We store your email and your progress, nothing else: <a class="ref" href="privacy.html">privacy</a>.</p>':''}
      <div class="row"><button class="btn solid" id="go">${T[1]}</button>${mode==='in'?'<button class="link" type="button" data-m="lost">I forgot my password</button>':''}</div></fieldset></form>${note()}`);
    wire();m.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const e=$('em').value;mode=b.dataset.m;msg='';draw();$('em').value=e;});
    $('f').onsubmit=async ev=>{ev.preventDefault();const e=$('em').value.trim(),p=$('pw')?$('pw').value:'';$('go').disabled=true;$('msg').textContent='One moment.';
      try{if(mode==='new'){if(await A.signUp(e,p)==='confirm'){mode='in';return tell(`We sent a link to ${e}. Open it to finish, then sign in here.`,true);}return tell('Your account is ready. Your progress is saved in it.',true);}
        if(mode==='lost'){await A.recover(e);mode='in';return tell(`If ${e} has an account, a link to choose a new password is on its way.`,true);}
        await A.signIn(e,p);tell('',true);}catch(x){tell(x.message);if($('em'))$('em').value=e;}};}
  function reset(){shell('Choose a new password','<p>You are signed in through the link in your email. Pick a new password and you are done.</p>',`<form id="f"><fieldset>${field('pw','New password','password','new-password','minlength="8" maxlength="72"')}<div class="row"><button class="btn solid">Save the new password</button></div></fieldset></form>${note()}`);
    $('f').onsubmit=async ev=>{ev.preventDefault();try{await A.setPassword($('pw').value);mode='in';tell('Your new password is saved.',true);}catch(x){tell(x.message);}};}
  function inside(s){const next=Q.pages().find(id=>!Q.read.has(id)),st=()=>({busy:'Saving',offline:'No connection. Saved in this browser for now',error:'The last save failed. Saved in this browser for now',changed:'Saving soon'}[A.state]||'Saved '+ago(A.synced()));
    shell('Your progress',`<p>Signed in as <b>${esc(s.email||'')}</b>.</p><p class="dim" id="st">${st()}.</p>${progress()}<div class="row">${next?`<a class="btn solid" href="concepts/${next}.html">Continue at ${Q.where(next).n}</a>`:''}<button class="btn" type="button" id="sync">Save now</button></div>${note()}`,`${bars()}<div class="util"><button class="link" type="button" id="out">Sign out</button></div>${files}<details class="grp" style="margin-top:34px"><summary>Delete my account</summary><p class="dim">This removes the account and the progress stored on the server, for good. The copy in this browser stays.</p><div class="row"><button class="btn" type="button" id="del">Delete the account</button></div></details>`);
    wire();$('sync').onclick=()=>A.sync().then(()=>tell('',true)).catch(x=>tell(x.message));
    $('out').onclick=async()=>{const safe=await A.signOut();mode='in';tell(safe?'You are signed out. Your progress is safe in your account and no longer in this browser.':'You are signed out. The server could not be reached, so your latest progress stays in this browser.',true);};
    let sure=false;$('del').onclick=async()=>{if(!sure){sure=true;$('del').textContent='Yes, delete it for good';return;}try{await A.remove();mode='new';tell('The account is deleted.',true);}catch(x){tell(x.message);}};
    A.listen(()=>{const e=$('st');if(e)e.textContent=st()+'.';});}
  Q.onsync=()=>{if(A.session()&&mode!=='reset'&&!m.querySelector('#f'))draw();};
  if(A.on())A.fromLink().then(t=>{if(t==='recovery')mode='reset';if(t)tell(t==='recovery'?'':'Your email is confirmed and you are signed in.',true);}).catch(x=>{mode='in';tell(x.message);});
  draw();};
})();
