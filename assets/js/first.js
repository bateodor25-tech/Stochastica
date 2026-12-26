/* First in the engine. A tab opened before the site moved to assets/dist (24 December 2026) has an older router that would start this engine beside its own.
   Then this file stops here, and the last step of that router fails, which it answers with an ordinary visit to the page. */
if(window.Q&&window.Q.begin){window.Q.shown=()=>{throw new Error('a newer version of the site');};throw new Error('An older engine is running here: the page opens again');}
/* A link from an email that was asked for in the app comes to the first page, because the server does not know the inner address of the app. The account page is the one that
   can read it: it asks whose account this is and lets the reader choose a new password. The keys stand after the #, so they never leave the browser. */
if(/[#&](access_token|error_description)=/.test(location.hash)&&!/\/account(\.html)?$/.test(location.pathname))location.replace((document.body&&document.body.dataset.root||'')+'account.html'+location.hash);
