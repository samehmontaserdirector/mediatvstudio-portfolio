#!/bin/bash
# Media TV Studio portfolio APK build (no gradle): aapt2 + javac + d8 + zipalign + apksigner
set -e
export JAVA_HOME=/tmp/and/jdk
export PATH=$JAVA_HOME/bin:$PATH
BT=/tmp/and/bt/android-14
AJ=/tmp/and/sdk/platforms/android-34/android.jar
P=/tmp/and/proj
B=/tmp/and/build
K=/tmp/and/keys
# Guard: the packaged intro reel must be a real reel, not a placeholder clip.
for NAME in intro reel; do
  CLIP=/tmp/app/src/media/$NAME.mp4
  [ -f "$CLIP" ] || { echo "REFUSING TO PACKAGE: missing $CLIP"; exit 1; }
  if [ "${SKIP_REEL_CHECK:-0}" != "1" ]; then
    DUR=$(/opt/instinct/media/bin/ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "$CLIP")
    echo "$NAME.mp4 duration: ${DUR}s"
    python3 -c "import sys; sys.exit(0 if float('$DUR') >= 20 else 1)" || { echo "REFUSING TO PACKAGE: $NAME.mp4 is ${DUR}s (under 20s)"; exit 1; }
  fi
done
OUT=${1:-$B/MediaTVStudio-Portfolio-1.4.apk}
rm -rf $B; mkdir -p $B/gen $B/classes $B/dex
cd $P
$BT/aapt2 compile --dir res -o $B/res.zip
$BT/aapt2 link -o $B/base.apk -I $AJ --manifest AndroidManifest.xml -A assets \
  --java $B/gen --min-sdk-version 24 --target-sdk-version 34 $B/res.zip
javac --release 8 -nowarn -classpath $AJ -d $B/classes \
  $B/gen/com/mediatvstudio/portfolio/R.java $(find src -name '*.java')
$BT/d8 --lib $AJ --min-api 24 --output $B/dex $B/classes/com/mediatvstudio/portfolio/*.class
cp $B/base.apk $B/unsigned.apk
(cd $B/dex && zip -q -X $B/unsigned.apk classes.dex)
$BT/zipalign -f -p 4 $B/unsigned.apk $B/aligned.apk
$BT/apksigner sign --ks $K/mediatvstudio-release.jks --ks-key-alias mediatvstudio \
  --ks-pass file:$K/mediatvstudio-release.pass --min-sdk-version 24 \
  --v1-signing-enabled false --v2-signing-enabled true --v3-signing-enabled true \
  --out "$OUT" $B/aligned.apk
$BT/apksigner verify --verbose "$OUT" | head -4
ls -la "$OUT"
