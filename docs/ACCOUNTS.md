# Switching accounts on

The site is a set of files, so passwords and progress need a service that keeps them. Stochastica uses Supabase (free plan). The site talks to it directly: nothing to install, no server to run.

This copy already points to the Supabase project (step 1 and step 5 are done). The steps below are for that project or for a new one.

1. Create a project at supabase.com. Pick a region in Europe and keep the database password somewhere safe. The site never needs it.
2. Open **SQL Editor**, paste the whole of `docs/accounts.sql`, press **Run**.
3. In **Authentication**, under the email sign-in settings, choose one of these:
   - **Simple:** turn *Confirm email* off. New readers are in at once. Password reset by email will not work.
   - **Complete:** keep it on and connect your own email sender (custom SMTP). The sender that comes with Supabase only writes to members of your own Supabase team, so readers would never get the link.
4. In **Authentication**, **URL Configuration**, set *Site URL* to the address of your `account.html` and add the same address to *Redirect URLs*. Only needed for the links in emails.
5. In the project's API settings copy the **Project URL** and the **publishable** key (or the older **anon** key) into `assets/js/config.js`. Never use a `secret` or `service_role` key there.
6. Open `account.html` and register. In **Table Editor**, `progress`, one row should appear.

Good to know
- Free projects are paused after a week without activity. You restart them from the dashboard. Until then the site keeps saving in the browser and catches up later.
- If other people register, you hold their email addresses. Add a short privacy note that says what is stored (email, progress) and how to delete it (the button on the account page).

How saving works: every change is written in the browser first, with its time. When signed in, the browser fetches the server copy, keeps the newest change of every entry, and sends the result back. Two devices never overwrite each other, and an undo counts as a change. The code is in `assets/js/cloud.js`.
