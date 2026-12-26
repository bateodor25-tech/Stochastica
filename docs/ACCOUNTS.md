# Switching accounts on

The site is a set of files, so passwords and progress need a service that keeps them. Stochastica uses Supabase (free plan). The site talks to it directly: nothing to install, no server to run.

This copy already points to the Supabase project (step 1 and step 5 are done). The steps below are for that project or for a new one.

1. Create a project at supabase.com. Pick a region in Europe and keep the database password somewhere safe. The site never needs it.
2. Open **SQL Editor**, paste the whole of `docs/accounts.sql`, press **Run**.
3. In **Authentication**, under the email sign-in settings, choose one of these:
   - **Simple:** turn *Confirm email* off. New readers are in at once. Password reset by email will not work.
   - **Complete:** keep it on and connect your own email sender (custom SMTP). The sender that comes with Supabase only writes to members of your own Supabase team, so readers would never get the link.
   - **What this site does:** its own sender (Resend, domain `mail.learnstochastica.com`, region Ireland) is entered in Supabase under Emails, SMTP Settings, and *Confirm email* stays off, so new readers are in at once and a password can still be reset. The key of Resend stands only in Supabase. Keep click and open tracking off in Resend: it rewrites the links. The privacy page names Resend.
   - **Texts of the emails:** `docs/emails/new-password.html` goes into Authentication, Emails, *Reset password*. `docs/emails/welcome.html` thanks a new reader; `docs/welcome.sql` sends it (switched on; the key stands in the Vault as `resend_key`). Answers of Resend can be read for six hours in `net._http_response`.
4. In **Authentication**, **URL Configuration**, set *Site URL* to the address of your `account.html` and add the same address to *Redirect URLs*. Only needed for the links in emails. A link asked for in the app lands on the first page (the server does not know the inner address of the app); `first.js` hands it to the account page.
5. In the project's API settings copy the **Project URL** and the **publishable** key (or the older **anon** key) into `assets/js/config.js`. Never use a `secret` or `service_role` key there.
6. Open `account.html` and register. In **Table Editor**, `progress`, one row should appear.

Good to know
- Free projects are paused after a week without activity. You restart them from the dashboard. Until then the site keeps saving in the browser and catches up later.
- If other people register, you hold their email addresses. Add a short privacy note that says what is stored (email, progress) and how to delete it (the button on the account page).

How saving works: every change is written in the browser first, with its time. When signed in, the browser fetches the server copy, keeps the newest change of every entry, and sends the result back. An undo counts as a change. The code is in `assets/js/cloud.js`, the tests are in `tests/cloud.test.mjs`.

What is an entry
- Each chapter understood and each puzzle solved. For the three questions the better result of each chapter counts.
- Each note and each mark of an exercise or derivation. Their times stand beside the values in `at`, for example `at: {"nt-derivatives": {"s-the-question": 1798070000000}}`. A time without its entry means that the reader took it away, so it does not come back from another device.
- Everything else (goal, path, plan, the place where you stopped, the result of an exam, the level test) is one value: the newest one wins as a whole.

Limits
- One account holds about 1 MB (the check in `accounts.sql`). When a notebook grows larger, the site says so and keeps the changes in the browser.
- When the browser itself has no room, the reader is told, and the time of the change is not kept either, so an old text never covers a newer one.
- If the same note is changed on two devices before they meet, the later text stays and the earlier one is gone.
- Several accounts in one browser never mix: signing out empties the browser once everything is saved, and deleting an account empties it as well. Another device that was signed in keeps its copy until another account is opened there.
- A copy saved by an older version (the app up to version 7) has no times for single entries. Where both copies have an entry, the one from the chapter that was changed last stays; a note deleted in such an app can come back.
- Clocks: signing in shows the time of the server, and a device whose clock is more than a minute wrong is corrected by the difference. A change is always counted later than the one before it, and no time counts for more than a day ahead.

A link with a session in it (from an email, or from anybody) opens nothing by itself: the account page names the account and waits for a yes. If another account is open, its progress is saved there first.
