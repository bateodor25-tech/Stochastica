# Stochastica for phones

The whole site as an app: a bar at the bottom, chapters in three views (Explore, Theory, Exercises), charts that stay in view while you move their controls. Everything is on the phone, so it works offline. The internet is used only for signing in and saving progress.

**Android:** send `Stochastica.apk` to the phone and open it. Android asks once for permission to install from this source.

**iPhone:** publish the folder `www` on any https host (GitHub Pages works), open it in Safari, Share, *Add to Home Screen*. The same address also installs on Android and on a computer.

**After changing the site**, from the site folder:

    node mobile-app/tools/make-www.mjs                 # refreshes www
    SDK=/path/to/sdk mobile-app/tools/make-apk.sh 4    # refreshes www and builds the APK; raise the number each time

- `src/` app layout, home screen, icons. Edit here, never in `www/` (generated).
- `android/` the Android shell: one Java file.
- `android/signing/` the signing key and its password. **Keep a copy and never publish it.** Without it, updates cannot be installed over the old app.
