#!/bin/bash
# Builds Stochastica.apk without Android Studio.   SDK=/path/to/sdk mobile-app/tools/make-apk.sh VERSION_NUMBER
# The key can stand elsewhere: KEY=/path/to/stochastica.keystore PASS=/path/to/password.txt
# Needs a JDK and, in $SDK, the folders build-tools/* and platform-35 (or platforms/android-35) from Google.
set -e
cd "$(dirname "$0")/.."; V=${1:-1}; A=android; O=$(mktemp -d)
BT=$(ls -d $SDK/build-tools/* | tail -1); JAR=$(ls $SDK/platform*/android-35/android.jar | head -1); KEY=${KEY:-$A/signing/stochastica.keystore}; PASS=${PASS:-$(dirname "$KEY")/password.txt}
node tools/make-www.mjs
chmod -R u=rwX,go=rX www; mkdir -p $O/assets $O/cls $O/dex; cp -r www $O/assets/www; rm -f $O/assets/www/sw.js
$BT/aapt2 compile --dir $A/res -o $O/res.zip
$BT/aapt2 link -o $O/base.apk -I $JAR --manifest $A/AndroidManifest.xml -A $O/assets --min-sdk-version 26 --target-sdk-version 34 --version-code $V --version-name "1.$V" $O/res.zip
javac -nowarn --release 11 -cp $JAR -d $O/cls $(find $A/src -name '*.java')
$BT/d8 --release --min-api 26 --lib $JAR --output $O/dex $(find $O/cls -name '*.class')
(cd $O/dex && zip -q ../base.apk classes.dex)
$BT/zipalign -f 4 $O/base.apk $O/aligned.apk
# the signing key: keep it and keep it private. Updates install only when they are signed with the same key.
[ -f "$KEY" ] || { mkdir -p $A/signing; P=$(head -c 24 /dev/urandom | base64 | tr -dc A-Za-z0-9); echo "$P" > $A/signing/password.txt; keytool -genkeypair -keystore $KEY -storepass "$P" -alias stochastica -keyalg RSA -keysize 3072 -validity 12000 -dname "CN=Stochastica"; }
$BT/apksigner sign --ks "$KEY" --ks-pass "file:$PASS" --out Stochastica.apk $O/aligned.apk
rm -f Stochastica.apk.idsig; rm -rf $O; ls -la Stochastica.apk
