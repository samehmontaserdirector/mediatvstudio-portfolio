#!/bin/bash
# Re-create the throwaway toolchain in /tmp/and (it does not fit the /workspace budget).
# Needs ~1 GB of downloads; run once per fresh sandbox.
set -e
D=/tmp/and
mkdir -p $D/dl
cd $D/dl
[ -f buildtools34.zip ] || curl -sL -o buildtools34.zip https://dl.google.com/android/repository/build-tools_r34-linux.zip
[ -f platform34.zip ]   || curl -sL -o platform34.zip https://dl.google.com/android/repository/platform-34-ext7_r02.zip
[ -f jdk17.tar.gz ]     || curl -sL -o jdk17.tar.gz "https://api.adoptium.net/v3/binary/latest/17/ga/linux/x64/jdk/hotspot/normal/eclipse?project=jdk"
mkdir -p $D/bt $D/sdk/platforms $D/jdk
[ -x $D/bt/android-14/aapt2 ] || unzip -q -o buildtools34.zip -d $D/bt
[ -f $D/sdk/platforms/android-34/android.jar ] || unzip -q -o platform34.zip -d $D/sdk/platforms
[ -x $D/jdk/bin/java ] || tar xzf jdk17.tar.gz -C $D/jdk --strip-components=1
mkdir -p $D/proj $D/keys
cp -r /workspace/apkbuild/android/res /workspace/apkbuild/android/src /workspace/apkbuild/android/AndroidManifest.xml $D/proj/
cp /workspace/apkbuild/keystore/* $D/keys/
echo "toolchain ready in $D"
