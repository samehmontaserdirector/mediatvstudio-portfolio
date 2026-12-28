# Media TV Studio — portfolio

Sameh Montaser's portfolio as one web page: the works list, the 29 designs, the press page and the
about page, in Arabic and English. It is the same app that ships as the Android APK
(`com.mediatvstudio.portfolio`), built for the browser.

The site is served by GitHub Pages from the repository root: `index.html`, `app.js`, `app.css`,
`assets/`, `favicon.png`.

## Source

`source/` holds the app source the site is built from (React, bundled with esbuild, no framework
build step). `source/BUILD.md` documents the build. The web bundle is:

    cd source/app
    npm install --no-audit --no-fund react@18 react-dom@18 esbuild@0.19
    rm -rf dist
    ./node_modules/.bin/esbuild src/main.tsx --bundle --format=iife --target=es2017 --minify \
      --alias:@instinct/files=./src/files-shim.tsx \
      --loader:.jpg=file --loader:.png=file --loader:.woff2=file \
      --asset-names=assets/[name]-[hash] --outfile=dist/app.js
    cp index.html favicon.png dist/

Then copy `dist/*` to the repository root.

## The intro film

`intro.mp4` (the 95.7 s biography film that opens the page) is not in this repository yet. While it
is missing, the intro section shows the film's poster frame and the switch in
`source/app/src/media/index.ts` is set to `''`. To finish it: put `intro.mp4` next to `index.html`
and set that switch to `'intro.mp4'`.
