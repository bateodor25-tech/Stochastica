/* First in the engine. A tab opened before the site moved to assets/dist (24 December 2026) has an older router that would start this engine beside its own.
   Then this file stops here, and the last step of that router fails, which it answers with an ordinary visit to the page. */
if(window.Q&&window.Q.begin){window.Q.shown=()=>{throw new Error('a newer version of the site');};throw new Error('An older engine is running here: the page opens again');}
