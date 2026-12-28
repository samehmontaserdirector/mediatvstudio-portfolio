# Building Sameh's portfolio APK (1.2 → 1.4, and 1.5 onward)

Written 28 Dec 2026 by the task agent that built 1.2, 1.3 and 1.4.
This zip is the tree 1.4 was built from, minus the two video files (see "The videos" below).

## What the APK is

A WebView wrapper around the portfolio web app. Package `com.mediatvstudio.portfolio`,
label "Media TV Studio", minSdk 24, targetSdk 34, portrait, **no permissions at all**
(no INTERNET), so it runs fully offline. One activity loads `file:///android_asset/index.html`;
back walks the WebView's own history first; every non-file link (YouTube, socials, mailto,
wa.me, tel) is handed to the phone's browser or app.

Versions: 1.2 = versionCode 3, 1.3 = 4, 1.4 = 5. Version 1.2 was the first build with the
current signing key (1.0/1.1's key is lost), so 1.2+ install as updates over each other.

## Toolchain (no gradle, no Android Studio, no AndroidX)

Fetched into /tmp, never into /workspace (the volume has a 1 GB budget):

    curl -sL -o buildtools34.zip https://dl.google.com/android/repository/build-tools_r34-linux.zip
    curl -sL -o platform34.zip   https://dl.google.com/android/repository/platform-34-ext7_r02.zip
    curl -sL -o jdk17.tar.gz     "https://api.adoptium.net/v3/binary/latest/17/ga/linux/x64/jdk/hotspot/normal/eclipse?project=jdk"
    unzip -q buildtools34.zip -d bt          # -> bt/android-14/{aapt2,d8,zipalign,apksigner}
    unzip -q platform34.zip -d sdk/platforms # -> sdk/platforms/android-34/android.jar
    tar xzf jdk17.tar.gz -C jdk --strip-components=1

`bootstrap.sh` in this zip does all of that and copies the wrapper project into /tmp/and/proj.

Do NOT use the command-line tools + sdkmanager route: sdkmanager needs Java 17 to even start
and it hung for minutes here; the direct platform zip above avoids it entirely. The system Java
is 11 — use the downloaded JDK 17 for javac/d8/apksigner.

## Layout

    app/                     the web app (React source; esbuild is the whole bundler)
      index.html             shell that loads app.js / app.css
      src/App.tsx            the app: hash routing, works list, designs, contact, share control
      src/copy.ts            all Arabic + English strings
      src/works.ts           104 works; the last one is the bundled poster reel (video: field)
      src/designs.ts         29 posters
      src/appConfig.ts       PHONE_E164 / PHONE_DISPLAY / SHARE_APP_URL
      src/media/             intro.mp4, intro-poster.jpg, reel.mp4, reel-poster.jpg  (videos not in this zip)
      src/files-shim.tsx     stand-in for @instinct/files (FileRouter + FileCard); that package
                             only exists inside the File viewer, so the build aliases it here
      src/photos/            103 thumbnails, src/posters/ 29 posters, src/fonts/ 9 woff2
    android/
      AndroidManifest.xml    versionCode/versionName live here
      src/com/mediatvstudio/portfolio/MainActivity.java   WebView + JS bridge (shareApk)
      src/com/mediatvstudio/portfolio/ApkProvider.java    one-file ContentProvider for the shared APK
      res/                   icons (adaptive + legacy), strings, theme
      make-icons.py          regenerates the launcher icons (black, gold ring, Cinzel "M")
    build.sh                 the whole APK build in one script

## Step 1 — web bundle

    cd app
    npm install --no-audit --no-fund react@18 react-dom@18 esbuild@0.19 puppeteer-core@21
    rm -rf dist
    ./node_modules/.bin/esbuild src/main.tsx --bundle --format=iife --target=es2017 --minify \
      --alias:@instinct/files=./src/files-shim.tsx \
      --loader:.jpg=file --loader:.woff2=file --loader:.mp4=file \
      --asset-names=assets/[name]-[hash] --outfile=dist/app.js
    cp index.html dist/index.html

Notes: IIFE (not ESM) so `file://` has no module/CORS problem; `--loader:.mp4=file` is required
or esbuild tries to inline the video. **esbuild does not clean `dist/`** — a stale asset from an
earlier run will be packaged unless you `rm -rf dist` first. And `index.html` sits in the app root,
not in dist; that `cp` is not optional (a build once shipped without it and opened to a blank page).

## Step 2 — APK

    rm -rf /tmp/and/proj/assets && mkdir -p /tmp/and/proj/assets
    cp -r app/dist/* /tmp/and/proj/assets/
    ./build.sh /tmp/and/build/MediaTVStudio-Portfolio-1.5.apk

`build.sh` runs: aapt2 compile → aapt2 link (-A assets, --min-sdk-version 24 --target-sdk-version 34)
→ javac --release 8 against android.jar (every file under src) → d8 --min-api 24 → zip classes.dex
into the APK → zipalign -p 4 → apksigner sign (v1 off, v2+v3 on). It refuses to package if
`src/media/intro.mp4` or `reel.mp4` is missing or under 20 s, so a placeholder clip can never ship;
`SKIP_REEL_CHECK=1 ./build.sh` overrides that for test builds.

## Signing

Keystore: `/workspace/apkbuild/keystore/mediatvstudio-release.jks`, alias `mediatvstudio`,
2048-bit RSA, CN=Media TV Studio, 30 years, password in `mediatvstudio-release.pass` beside it.
Certificate SHA-256 `483f82f3deeca181ca23ba1def10c70e657e655499723e082b9d5d672cb4fa33` — identical
for 1.2, 1.3 and 1.4.

**The keystore is not in this zip**: a signing key is a private key and does not travel over the
attachment channel. If that path is not visible to you, say so before building: a build signed
with a new key cannot install over 1.2-1.4, and Sameh would have to uninstall first, which he was
told once already and should not have to repeat.

Two apksigner gotchas:
- `--ks-pass file:PATH` works, but the file must end with a newline, and you must NOT also pass
  `--key-pass file:PATH` — apksigner then reads the key password from the same file and hits EOF.
  Passing only `--ks-pass file:` is correct (the key password defaults to the store password).
- Keep `--min-sdk-version 24` so v1 signing can stay off.

## The videos (not in this zip)

`src/media/intro.mp4` (the 95.7 s biography film) and `src/media/reel.mp4` (the 39.8 s poster reel)
are 6,960,748 and 7,324,563 bytes after the 1.4 compression, and this zip has to fit an attachment
limit, so they were left out. Recover them losslessly from the delivered APK:

    unzip -j MediaTVStudio-Portfolio-1.4.apk 'assets/assets/intro-*.mp4' -d src/media/
    unzip -j MediaTVStudio-Portfolio-1.4.apk 'assets/assets/reel-*.mp4'  -d src/media/
    # then rename each to intro.mp4 / reel.mp4

To re-encode from Sameh's originals instead (this is exactly what 1.4 did):

    ffmpeg -i <original.mp4> -c:v libx264 -preset veryfast -crf 30 -profile:v high \
      -pix_fmt yuv420p -c:a aac -b:a 128k -ar 48000 -movflags +faststart out.mp4

CRF 30 was the only setting that reached the 26-28 MB APK target without visible loss on this
content; CRF 28 lands around 32 MB. The film's original audio was 96 kHz, unusual enough to be
worth normalising to 48 kHz whatever else you do.

## Verifying (done on every build)

    $BT/aapt2 dump badging $APK | head -3                  # package, versionCode, versionName, label
    $BT/aapt2 dump badging $APK | grep -c uses-permission  # must be 0
    $BT/apksigner verify --print-certs $APK                # Verifies, v2/v3 true, cert SHA-256 above
    unzip -l $APK | grep -E 'index.html|app.js|app.css|classes.dex'
    unzip -q $APK 'assets/*' -d /tmp/apkcheck              # then open /tmp/apkcheck/assets/index.html

Then in headless Chrome (google-chrome is installed) at 412x900 with deviceScaleFactor 2 — that is
824x1800 pixels, the size the promo screenshots use:
- home: `.pf-reel-video` reports videoWidth 1080, videoHeight 1920, duration 95.7, and plays
- designs: 29 cards; scroll the whole page, all 29 images end with naturalWidth > 0
- the reel work: `#/ar/w/local-reel-designs`, `.pf-focus-video` duration 39.8, plays
- contact: three buttons with hrefs mailto:, https://wa.me/201229694155, tel:+201229694155
- share: stub `window.MediaTVApp = { shareApk: t => true }` via `evaluateOnNewDocument`, click
  `.pf-bar-share`; it must call the bridge and show no toast (the fallback path shows a copy toast)

Screenshot gotchas: hash navigation keeps the scroll position, so `window.scrollTo(0,0)` after every
goto; and Chrome hides video controls after ~2.5 s, so move the mouse over the video and screenshot
straight away to capture the control bar.

## Environment gotchas that cost time

- The sandbox restarts between runs and kills background processes; /tmp (and with it the whole
  toolchain) can vanish. /workspace persists but has a 1 GB budget: keep the toolchain in /tmp, and
  sources, keystore and built APKs in /workspace/apkbuild.
- The /workspace volume is slow (tens of MB can take a minute). Upload large files from /tmp, not
  from /workspace or /downloads, or the upload times out.
- The public file host used for delivery is often unreachable at its API and web front ends from
  this sandbox while its store subdomain answers; a multipart POST of the file to the store's
  upload endpoint returns JSON with the page URL and an md5 that proves the bytes arrived. Those
  links last about 10 days; the app's own share button is the permanent channel.
- There is no Android emulator and no /dev/kvm, so no APK can be run here. Everything is verified by
  inspecting the built APK and by running its extracted assets in Chrome at phone size.

## Known 1.5 item

The reel's works-list card uses `reel-poster.jpg`, the black MEDIA TV STUDIO name card, so in the
list it reads as an empty black rectangle. The fix: point the `photo` of the `local-reel-designs`
entry in `src/works.ts` at a coloured frame from `reel.mp4` (e.g. the Misr El Hadara or Juhayna
poster around 6 s). Keep `reel-poster.jpg` for the player poster if you like. That plus
versionCode 6 / versionName 1.5 is the whole change.
