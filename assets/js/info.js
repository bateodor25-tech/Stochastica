/* Two plain pages: what is stored about a reader, and how to get the phone app. */
(function(){
'use strict';
const SITE=Q.site,REPO='https://github.com/bateodor25-tech/Stochastica',page=(h,b)=>{document.getElementById('app').innerHTML=Q.nav()+`<main class="wrap"><header class="lead"><h1>${h}</h1></header><article class="prose info">${b}</article></main>`+Q.foot();};
Q.privacy=()=>page('Privacy',`<p>Stochastica is a free learning site made by a student. It has no advertising, no analytics and no tracking cookies.</p>
<h3>Without an account</h3><p>Your progress is kept in the storage of your own browser. It is not sent to us. You can remove it at any time by clearing the data of this site in your browser.</p>
<h3>With an account</h3><p>We store your email address, your password in scrambled (hashed) form, which nobody can read back, and your progress: the chapters you marked, the puzzles you solved, your level test and your best simulator scores. This is needed to show your progress on all your devices, which is the only purpose. You ask for this service by creating the account, and that is the legal basis.</p>
<p>The data are held by Supabase, our database provider, in a data centre in Ireland. Like every such service, it keeps short technical logs with the network address of requests. We do not sell or share your data.</p>
<h3>How long, and how to delete</h3><p>We keep the data until you delete the account. Open <a class="ref" href="account.html">your account</a> and choose “Delete my account”. The account and the stored progress are removed at once, and leave the provider’s backups when those expire. The button “Download a backup” gives you a copy of your progress.</p>
<h3>Where the pages come from</h3><p>The site is hosted by GitHub Pages. GitHub may record the network address of visitors for security, under its own privacy statement.</p>
<h3>Age</h3><p>If you are under 16, please ask a parent before you create an account. Everything works without one.</p>
<h3>Questions and your rights</h3><p>You can ask what is stored about you, and have it corrected or deleted. Write through <a class="ref" href="${REPO}/issues" target="_blank" rel="noopener">the project page on GitHub</a>. What you write there is public, so leave out private details and only say that you want to be contacted. You may also complain to your data protection authority, in Romania the ANSPDCP.</p><p class="dim">Last changed on 22 December 2026.</p>`);
Q.getApp=()=>page('On your phone',`<p>The app holds the whole manual, the puzzles, the simulators and the formulas. It works without a connection. With an account, your progress is the same as on the site.</p>
<h3>Android</h3><p><a class="btn solid" href="${SITE}app/Stochastica.apk">Download for Android</a></p><p>Open the file when it has arrived. Android asks once whether you allow installing from this source, because the app does not come from the Play Store.</p>
<h3>iPhone and iPad</h3><ol class="steps"><li>Open <a class="ref" href="${SITE}app/">this address</a> in Safari.</li><li>Tap Share, then “Add to Home Screen”.</li><li>Start it from the home screen. After the first visit it also works offline.</li></ol>
<p>The same address can be installed from Chrome on Android or on a computer.</p>`);
Q.notFound=()=>page('This page does not exist',`<p>The address may have changed. The manual, the puzzles and the simulators are all still here.</p><p><a class="btn solid" href="/">To the start page</a> <a class="btn" href="/manual.html">To the manual</a></p>`);
})();
