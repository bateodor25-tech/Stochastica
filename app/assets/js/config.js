/* Accounts. Empty means: no accounts, progress is kept in the browser only.
   The two values come from the Supabase project; docs/ACCOUNTS.md explains the setup.
   Both are public by design. Never put a secret or service_role key here. */
Q.cloud={url:'https://kkgssnoxckilbpdxxpki.supabase.co',key:'sb_publishable_RozgB3H-KauXk3W-VFROXA_9vpVFlT7'};

Q.filmHost='https://bateodor25-tech.github.io/Stochastica/video/';
/* films made after this app was installed */
try{Q.moreFilms=JSON.parse(localStorage.getItem('stochastica-films')||'{}');}catch(e){}
if(navigator.onLine)fetch(Q.filmHost+'films.json').then(r=>r.ok?r.json():null).then(j=>{if(j)localStorage.setItem('stochastica-films',JSON.stringify(j));}).catch(()=>{});
