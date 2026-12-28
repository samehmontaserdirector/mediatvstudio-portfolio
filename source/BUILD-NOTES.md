# Media TV Studio portfolio — Android APK build (1.2)

Written 27 Dec 2026 by the task agent that built 1.2.

## What this is

A WebView wrapper around the React/Vite portfolio app (the same source that is published as
the portfolio File, generation 19). Package `com.mediatvstudio.portfolio`, label "Media TV Studio",
minSdk 24, targetSdk 34, portrait, no INTERNET permission (fully offline).

## Layout

- `/workspace/apkbuild/app/src` — the app source, with these additions over generation 19:
  - `appConfig.ts` — `PHONE_E164` (+201229694155), `PHONE_DISPLAY`, `SHARE_APP_URL` (empty = the
    share control falls back to the page address).
  - `media/` — the intro reel (`intro.mp4`) and its poster frame (`intro-poster.jpg`).
  - `files-shim.tsx` — stand-in for `@instinct/files` (FileRouter/FileCard); that package only
    exists inside the File viewer.
  - `App.tsx`, `copy.ts`, `style.css` — share-the-app pill in the top bar, WhatsApp + call buttons
    in the contact block, intro reel block at the very top.
- `/workspace/apkbuild/build.sh` — the whole build: aapt2 -> javac -> d8 -> zipalign -> apksigner.
  Refuses to package if `src/media/intro.mp4` is shorter than 20 s (placeholder guard).
  `SKIP_REEL_CHECK=1 ./build.sh` overrides it for test builds.
- `/workspace/apkbuild/android/` — the Android project itself: `AndroidManifest.xml`,
  `src/com/mediatvstudio/portfolio/MainActivity.java`, `res/` (icons, strings, theme, adaptive icon)
  and `make-icons.py`. `assets/` is not kept here; it is filled from the web bundle at build time.
- `/workspace/apkbuild/bootstrap.sh` — re-creates the throwaway toolchain in `/tmp/and` after a
  sandbox reset (downloads JDK 17, build-tools 34, platform 34, and copies the project in).
- `/workspace/apkbuild/keystore/` — `mediatvstudio-release.jks` and `mediatvstudio-release.pass`
  (the password file the build reads). 2048-bit RSA, CN=Media TV Studio, valid 30 years.
  **1.2 is signed with this new key, so it does not install over 1.1**; the phone has to uninstall
  1.1 first. Keep this keystore: 1.3 and later must use it to install as an update.

## Toolchain (not in /workspace — it is ~1 GB, over the volume budget)

In `/tmp/and`: `jdk` (Temurin 17), `bt/android-14` (build-tools 34), `sdk/platforms/android-34`
(android.jar), `proj` (the Android project: manifest, MainActivity.java, res/, assets/),
`build/` (output), `keys/`. All of it is re-creatable:

    curl -sL -o bt.zip https://dl.google.com/android/repository/build-tools_r34-linux.zip
    curl -sL -o plat.zip https://dl.google.com/android/repository/platform-34-ext7_r02.zip
    curl -sL -o jdk.tgz "https://api.adoptium.net/v3/binary/latest/17/ga/linux/x64/jdk/hotspot/normal/eclipse?project=jdk"

(the command-line tools + sdkmanager route needs Java 17 to even start; the direct platform zip
above avoids it.)

## Rebuilding from scratch

1. Web bundle (needs `npm i react@18 react-dom@18 esbuild@0.19` in the app dir):

        ./node_modules/.bin/esbuild src/main.tsx --bundle --format=iife --target=es2017 --minify \
          --alias:@instinct/files=./src/files-shim.tsx \
          --loader:.jpg=file --loader:.woff2=file --loader:.mp4=file \
          --asset-names=assets/[name]-[hash] --outfile=dist/app.js
        cp index.html dist/index.html

2. Copy `dist/*` into `/tmp/and/proj/assets/`, then `./build.sh`.


## Sharing the app itself (1.2)

The "share the app" control hands out the app's own APK, not a link:

- `MainActivity$Bridge.shareApk(text)` is exposed to the page as `window.MediaTVApp.shareApk`.
  It copies `ApplicationInfo.sourceDir` into `cacheDir/shared/MediaTVStudio-Portfolio-<version>.apk`
  (older copies deleted first), then opens an `ACTION_SEND` chooser with
  `type=application/vnd.android.package-archive`, `EXTRA_STREAM` + clipData on a `content://` URI,
  and `FLAG_GRANT_READ_URI_PERMISSION` on both the intent and the chooser.
- `ApkProvider` (framework `ContentProvider`, authority `com.mediatvstudio.portfolio.apkshare`)
  serves exactly one file: the first `.apk` in `cache/shared`. The URI path is ignored on purpose,
  so no caller can reach anything else in the app. Declared `exported="false"` with
  `grantUriPermissions="true"`.
- Why not `androidx.core.content.FileProvider`: this build has no gradle and no AndroidX, and
  pulling androidx.core in by hand would add ~1 MB of dex plus untestable transitive dependencies
  (no emulator in this environment). The custom provider gives the same guarantee and is pure
  framework code.
- If the bridge is missing (the page opened in a browser) or refuses, the page falls back to
  `navigator.share`, then to copying `SHARE_APP_URL` (or the page address) to the clipboard.

Verified: manifest xmltree shows the provider with exported=false / grantUriPermissions=true and
the APK declares no permissions at all; the dex contains ApkProvider, MediaTVApp, shareApk and the
APK MIME type; the page calls the bridge with the right text and falls back correctly when it
returns false or is absent. NOT verifiable here: the chooser opening on a real phone (no Android
emulator in this environment).



## 1.4 (28 Dec 2026) — same as 1.3, lighter

- `dist/MediaTVStudio-Portfolio-1.4.apk` — 27,780,679 bytes,
  sha256 22a47c588d4669f285c051ad3ad50bdf842ba52fab1e36c8fcbaf08b2b59de88,
  md5 1c7b89157ff3c1288b03221ac362ebba. Delivered via https://gofile.io/d/jT6uYlhd.
  versionCode 5, versionName 1.4, same keystore.
- Only the two videos changed: intro 15.31 -> 6.96 MB, reel 15.80 -> 7.32 MB
  (H.264 High, CRF 30, preset veryfast, AAC 48 kHz 128k, faststart; same 1080x1920,
  same frame count, same durations 95.73 s / 39.81 s). All other 145 packaged files are
  byte-identical to 1.3; app.js differs only in minified symbol names.
- Re-encode commands (from the originals, not from the previous encodes):
    ffmpeg -i <original> -c:v libx264 -preset veryfast -crf 30 -profile:v high \
      -pix_fmt yuv420p -c:a aac -b:a 128k -ar 48000 -movflags +faststart out.mp4

## 1.3 (28 Dec 2026)

- `dist/MediaTVStudio-Portfolio-1.3.apk` — 44,607,047 bytes,
  sha256 4e6b0cd803ba89271bc4340cef8d819871326e9bcd6067c5116e21b1a037c79e,
  md5 6e2f6d63f940e415efabd159d9f7cadc. Delivered via https://gofile.io/d/TG8xLBpF.
  versionCode 4, versionName 1.3, same keystore as 1.2, so it installs as an update over 1.2.
- `src/media/intro.mp4` is now Sameh's 95.7 s film (video stream copied untouched; audio
  re-encoded from 96 kHz to 48 kHz AAC 160k for phone decoder compatibility).
  `src/media/intro-poster.jpg` is the film's closing name card.
- The 40-second poster reel moved to `src/media/reel.mp4` (+ `reel-poster.jpg`) and is a work:
  `works.ts` entry `local-reel-designs`, category `designs`, `video:` field, last in the list.
  Works with a `video` open in the in-app focus player instead of YouTube and carry no share button.
- New copy keys: `CATEGORIES` gained `designs`; `openWork`, `playsHere`; Work type gained
  `displayEn?`, `note?`, `video?`.
- `build.sh` now checks both `intro.mp4` and `reel.mp4` exist and are >= 20 s.

## The delivered 1.2 build (27 Dec 2026)

- `dist/MediaTVStudio-Portfolio-1.2.apk` — 29,152,678 bytes,
  sha256 0aac23e194381267baffa488d081a51a58d8fd95a229daa0cc5f5735074e4ab4,
  md5 8aedd09d0883edb8593fb74b5adffde2. Delivered via https://gofile.io/d/cBJNYJck
  (public, expires ~10 days).
- Intro reel: `src/media/intro.mp4` is Sameh's approved 39.8 s 1080x1920 clip, packaged byte-identical.
  `src/media/intro-poster.jpg` is the MEDIA TV STUDIO title card frame (1.5 s).
- The reel renders only on the home view (above the dhikr strip and the top bar), so it plays as the
  app opens and its sound stops when you leave home.

## Verified on 1.2

- aapt2 badging: package com.mediatvstudio.portfolio, versionCode 3, versionName 1.2,
  label "Media TV Studio", minSdk 24, targetSdk 34, launcher .MainActivity, no uses-permission.
- apksigner: Verifies, v2 + v3 true, single signer CN=Media TV Studio.
- The packaged assets are byte-identical to the built bundle; 29 designs in the section,
  Arabic and English routes, share control, WhatsApp/call buttons all checked in real Chrome at
  412x900 against the assets extracted from the APK.
