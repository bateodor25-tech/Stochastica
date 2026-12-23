/* Progress and accounts.
   Everything the reader does is saved in this browser first. With an account it is also merged with the copy on the server.
   Each entry carries the time of its last change, so two devices can be merged entry by entry: the newest change wins, also when it is an undo. */
(function(){
'use strict';
/* saving goes on when the page changes, so it keeps the timer of the browser (router.js stops the timers of a page) */const setTimeout=window.setTimeout&&window.setTimeout.bind(window);
const LS=(()=>{try{const s=window.localStorage;s.setItem('ql-probe','1');s.removeItem('ql-probe');return s;}catch(e){return null;}})();
const LISTS=['read','solved'],LOCAL=['session','stamp','dirty','owner','synced','open','shelf','testrun','seenq','examrun'],cfg=()=>Q.cloud||{},on=()=>!!(cfg().url&&cfg().key);
const raw={get(k,d){try{const v=JSON.parse(LS.getItem('ql-'+k));return v==null?d:v;}catch(e){return d;}},set(k,v){try{v===null?LS.removeItem('ql-'+k):LS.setItem('ql-'+k,JSON.stringify(v));}catch(e){}}};
const keys=()=>{const a=[];try{for(let i=0;i<LS.length;i++){const k=LS.key(i);if(k.startsWith('ql-')&&!LOCAL.includes(k.slice(3)))a.push(k.slice(3));}}catch(e){}return a;};
const stamps=()=>{const s=raw.get('stamp',{});return{lists:s.lists||{},vals:s.vals||{}};};

/* every write goes through here */
Q.mem={get:raw.get,set(k,v){if(!LOCAL.includes(k)){const s=stamps(),t=Date.now();if(LISTS.includes(k)){const old=raw.get(k,[]),m=s.lists[k]=s.lists[k]||{};v.filter(x=>!old.includes(x)).forEach(x=>m[x]=[1,t]);old.filter(x=>!v.includes(x)).forEach(x=>m[x]=[0,t]);}else s.vals[k]=t;raw.set('stamp',s);raw.set(k,v);touched();}else raw.set(k,v);}};

const bundle=()=>{const s=stamps(),b={v:1,lists:{},vals:{}};LISTS.forEach(k=>{const m=b.lists[k]={...(s.lists[k]||{})};raw.get(k,[]).forEach(x=>{if(!m[x])m[x]=[1,1];});});keys().filter(k=>!LISTS.includes(k)).forEach(k=>b.vals[k]=[raw.get(k,null),s.vals[k]||1]);return b;};
const okId=x=>/^[a-z0-9-]{1,60}$/.test(x),pair=(p,f)=>Array.isArray(p)&&p.length===2&&isFinite(p[1])&&f(p[0]);
const clean=b=>{const r={v:1,lists:{},vals:{}};if(!b||typeof b!=='object')b={};LISTS.forEach(k=>{r.lists[k]={};Object.entries((b.lists||{})[k]||{}).forEach(([x,p])=>{if(okId(x)&&pair(p,v=>v===0||v===1))r.lists[k][x]=[p[0],+p[1]];});});Object.entries(b.vals||{}).forEach(([k,p])=>{if(okId(k)&&!LOCAL.includes(k)&&!LISTS.includes(k)&&pair(p,()=>true))r.vals[k]=[p[0],+p[1]];});return r;};
const newer=(a,b)=>!a?b:!b?a:b[1]>a[1]||(b[1]===a[1]&&b[0]===1)?b:a;
const merge=(a,b)=>{const r={v:1,lists:{},vals:{}};a=clean(a);b=clean(b);LISTS.forEach(k=>{r.lists[k]={};new Set([...Object.keys(a.lists[k]),...Object.keys(b.lists[k])]).forEach(x=>r.lists[k][x]=newer(a.lists[k][x],b.lists[k][x]));});new Set([...Object.keys(a.vals),...Object.keys(b.vals)]).forEach(k=>r.vals[k]=newer(a.vals[k],b.vals[k]));/* the best result of each chapter counts, whichever device it came from */const x=a.vals.quiz,y=b.vals.quiz;if(x&&y&&x[0]&&y[0]&&typeof x[0]==='object'&&typeof y[0]==='object'){const m={...x[0]};Object.entries(y[0]).forEach(([k,v])=>m[k]=Math.max(m[k]||0,v));r.vals.quiz=[m,Math.max(x[1],y[1])];}return r;};
const seen=()=>JSON.stringify(keys().filter(k=>k!=='stop'&&k!=='last').sort().map(k=>[k,raw.get(k,null)]));
const apply=b=>{const before=seen(),s={lists:b.lists,vals:{}};LISTS.forEach(k=>{const had=raw.get(k,[]),yes=Object.keys(b.lists[k]).filter(x=>b.lists[k][x][0]);raw.set(k,[...had.filter(x=>yes.includes(x)),...yes.filter(x=>!had.includes(x))]);});Object.entries(b.vals).forEach(([k,p])=>{raw.set(k,p[0]);s.vals[k]=p[1];});raw.set('stamp',s);return before!==seen();};
const wipe=()=>{keys().forEach(k=>raw.set(k,null));['stamp','dirty','owner','synced'].forEach(k=>raw.set(k,null));};
const same=(a,b)=>{const f=o=>JSON.stringify(o,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort((x,y)=>x[0]<y[0]?-1:1)):v);return f(a)===f(b);};

/* ---- the server: Supabase Auth and one table, over plain HTTPS ---- */
const SAY={invalid_credentials:'The email or the password is not right.',user_already_exists:'There is already an account with this email. Sign in instead.',email_exists:'There is already an account with this email. Sign in instead.',email_not_confirmed:'Open the link in the confirmation email first, then sign in.',weak_password:'This password is too easy to guess. Use a longer one.',same_password:'This is your current password. Choose a new one.',over_email_send_rate_limit:'Too many emails were sent. Wait a few minutes and try again.',over_request_rate_limit:'Too many tries. Wait a few minutes and try again.',email_address_not_authorized:'The site cannot send email to this address yet.',email_address_invalid:'This email address does not look right.','54000':'Too many messages arrived in the last hour. Please write by email instead.','22023':'Write a few more words, please.',validation_failed:'Check the email address and the password.',signup_disabled:'New accounts are closed at the moment.'};
const call=async(path,{method='POST',body,token,headers={},keepalive=false}={})=>{let r;const h={apikey:cfg().key,...headers};if(body!==undefined)h['Content-Type']='application/json';if(token)h.Authorization='Bearer '+token;
  try{r=await fetch(cfg().url.replace(/\/+$/,'')+path,{method,headers:h,body:body===undefined?undefined:JSON.stringify(body),keepalive});}catch(e){throw Object.assign(new Error('The server cannot be reached. Your progress is still saved in this browser.'),{offline:true});}
  const t=await r.text();let j=null;try{j=t?JSON.parse(t):null;}catch(e){}if(!r.ok){const c=j&&(j.error_code||j.code||j.error);throw Object.assign(new Error(SAY[c]||(j&&(j.msg||j.message||j.error_description))||'The server answered with an error ('+r.status+').'),{status:r.status,code:c});}return j;};
const keep=j=>{const s={at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000,email:j.user?j.user.email:(raw.get('session',{})||{}).email,uid:j.user?j.user.id:(raw.get('session',{})||{}).uid};raw.set('session',s);return s;};
const session=()=>on()?raw.get('session',null):null;
const lock=f=>navigator.locks?navigator.locks.request('ql-token',f):f();
const token=async()=>{const s=session();if(!s)return null;if(s.exp-60000>Date.now())return s.at;/* one tab at a time: a refresh token works once */
  return lock(async()=>{const n=session();if(!n)return null;if(n.exp-60000>Date.now())return n.at;try{return keep(await call('/auth/v1/token?grant_type=refresh_token',{body:{refresh_token:n.rt}})).at;}catch(e){if(!e.offline&&e.status<500){raw.set('session',null);say('out');e.message='You were signed out. Sign in again to keep syncing.';}throw e;}});};
const listeners=[];let state='idle',timer=0,busy=null,again=false;const say=s=>{state=s;listeners.forEach(f=>f(s));};
const touched=()=>{raw.set('dirty',1);say('changed');if(session()){clearTimeout(timer);timer=setTimeout(()=>sync().catch(()=>{}),1500);}};
async function once(keepalive){const t=await token();if(!t)return false;const s=session();say('busy');
  if(raw.get('owner',null)&&raw.get('owner',null)!==s.uid)wipe();/* another person's progress on a shared computer */
  const rows=await call('/rest/v1/progress?select=data',{method:'GET',token:t}),remote=clean(rows&&rows[0]&&rows[0].data),all=merge(remote,bundle()),fresh=apply(all);raw.set('dirty',null);raw.set('owner',s.uid);
  if(!same(all,remote))try{await call('/rest/v1/progress?on_conflict=user_id',{token:t,body:{user_id:s.uid,data:all,updated_at:new Date().toISOString()},headers:{Prefer:'resolution=merge-duplicates,return=minimal'},keepalive});}catch(e){raw.set('dirty',1);throw e;}
  raw.set('synced',Date.now());say('done');if(fresh&&Q.onsync)Q.onsync();return true;}
function sync(keepalive){if(!session())return Promise.resolve(false);if(busy){again=true;return busy;}busy=once(keepalive).catch(e=>{say(e.offline?'offline':'error');throw e;}).finally(()=>{busy=null;if(again){again=false;sync().catch(()=>{});}});return busy;}
const back=()=>/^https?:$/.test(location.protocol)?'?redirect_to='+encodeURIComponent(location.origin+location.pathname.replace(/\/([\w-]+)$/,'/$1.html')):'';
/* the contact form: one function on the server, nothing can be read back (docs/messages.sql) */
Q.send=async m=>call('/rest/v1/rpc/send_message',{body:{p_topic:m.topic||'',p_name:m.name||'',p_email:m.email||'',p_body:m.body,p_page:m.page||''}});
Q.account={on,session,sync,bundle,merge,clean,wipe,listen(f){listeners.push(f);},get state(){return state;},synced:()=>raw.get('synced',null),
  async signUp(email,password){const j=await call('/auth/v1/signup'+back(),{body:{email,password}});if(!j||!j.access_token)return'confirm';keep(j);await sync().catch(()=>{});return'in';},
  async signIn(email,password){keep(await call('/auth/v1/token?grant_type=password',{body:{email,password}}));await sync().catch(()=>{});},
  /* leaving takes the progress off this browser, but only after the server has it */
  async signOut(){let safe=true;try{await sync();}catch(e){safe=false;}const t=(session()||{}).at;try{await call('/auth/v1/logout?scope=local',{token:t});}catch(e){}raw.set('session',null);if(safe)wipe();say('out');return safe;},
  recover:email=>call('/auth/v1/recover'+back(),{body:{email}}),
  async setPassword(password){await call('/auth/v1/user',{method:'PUT',token:await token(),body:{password}});},
  async remove(){await call('/rest/v1/rpc/delete_me',{token:await token(),body:{}});raw.set('session',null);raw.set('owner',null);raw.set('synced',null);say('out');},
  /* links in emails come back with the session after the # */
  async fromLink(){const h=new URLSearchParams(location.hash.slice(1));if(!h.get('access_token')&&!h.get('error_description'))return null;history.replaceState(null,'',location.pathname);if(h.get('error_description'))throw new Error('This link no longer works: '+h.get('error_description')+'.');
    const at=h.get('access_token'),u=await call('/auth/v1/user',{method:'GET',token:at});keep({access_token:at,refresh_token:h.get('refresh_token'),expires_in:+h.get('expires_in')||3600,user:u});await sync().catch(()=>{});return h.get('type');},
  save(){const b=new Blob([JSON.stringify(bundle(),null,1)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='stochastica-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);},
  load(text){let j;try{j=JSON.parse(text);}catch(e){throw new Error('This file is not a Stochastica backup.');}if(!j||j.v!==1||!j.lists)throw new Error('This file is not a Stochastica backup.');const n=clean(j);apply(merge(bundle(),n));touched();return Object.values(n.lists.read).filter(x=>x[0]).length;}};
if(LS&&window.fetch){addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&raw.get('dirty',null)&&session())sync(true).catch(()=>{});});const go=()=>setTimeout(()=>{if(session()&&(raw.get('dirty',null)||Date.now()-(raw.get('synced',0)||0)>12e4))sync().catch(()=>{});},300);if(document.prerendering)document.addEventListener('prerenderingchange',go,{once:true});else go();}
})();
