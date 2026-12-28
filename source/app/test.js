const puppeteer = require('puppeteer-core');
const BASE = process.env.BASE || 'http://127.0.0.1:8765';
(async () => {
  const browser = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
    args:['--no-sandbox','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required']});
  const page = await browser.newPage();
  await page.setViewport({width:412,height:900,deviceScaleFactor:2});
  const errors = [];
  page.on('console', m => { if (m.type()==='error') errors.push('console: '+m.text()); });
  page.on('pageerror', e => errors.push('pageerror: '+e.message));
  page.on('requestfailed', r => errors.push('reqfail: '+r.url()+' '+r.failure().errorText));

  const out = {};
  await page.goto(BASE+'/', {waitUntil:'networkidle2'});
  await page.evaluate(()=>window.scrollTo(0,0));
  out.title = await page.title();
  out.intro = await page.evaluate(()=>{
    const sec = document.querySelector('.pf-reel');
    const v = sec && sec.querySelector('video');
    const img = sec && sec.querySelector('img');
    return {hasSection: !!sec, video: v? {src:v.currentSrc||v.src, dur:v.duration, w:v.videoWidth}:null,
      poster: img? {src: img.src, w: img.naturalWidth, h: img.naturalHeight}:null};
  });
  out.works = await page.evaluate(()=>{
    const cards=[...document.querySelectorAll('.pf-card')];
    return {count: cards.length, countText: (document.querySelector('.pf-count')||{}).innerText,
      reelCard: !!document.querySelector('a[href*="local-reel-designs"]'),
      reelText: document.body.innerText.includes('ريل أعمالي'),
      focusVideo: !!document.querySelector('.pf-focus-video')};
  });
  await page.screenshot({path:'/tmp/live-home.png', fullPage:false});

  // scroll whole list, check every thumb loaded
  out.thumbs = await page.evaluate(async ()=>{
    const step=()=>window.scrollBy(0,600);
    for(let i=0;i<80;i++){step(); await new Promise(r=>setTimeout(r,60));}
    const imgs=[...document.querySelectorAll('.pf-thumb img')];
    return {total:imgs.length, broken: imgs.filter(i=>!i.naturalWidth).map(i=>i.src).slice(0,5)};
  });
  // open a work
  await page.evaluate(()=>window.scrollTo(0,0));
  const href = await page.evaluate(()=>{const a=document.querySelector('.pf-card'); a.click(); return a.getAttribute('href');});
  await new Promise(r=>setTimeout(r,1500));
  out.focus = await page.evaluate(()=>({href:location.hash, hasImg: !!document.querySelector('.pf-focus-img'),
     yt: (document.querySelector('.pf-btn-primary')||{}).href||null,
     hasFocusVideo: !!document.querySelector('.pf-focus-video'), openWork: document.body.innerText.includes('بيتفرج عليه')}));
  await page.screenshot({path:'/tmp/live-focus.png'});

  // designs section
  await page.goto(BASE+'/#/ar/designs', {waitUntil:'networkidle2'});
  await page.evaluate(()=>window.scrollTo(0,0));
  await new Promise(r=>setTimeout(r,800));
  out.designs = await page.evaluate(async ()=>{
    const step=()=>window.scrollBy(0,700);
    for(let i=0;i<60;i++){step(); await new Promise(r=>setTimeout(r,60));}
    const imgs=[...document.querySelectorAll('.pf-designs-grid .pf-design img')];
    return {cards: document.querySelectorAll('.pf-designs-grid .pf-design').length,
      imgs: imgs.length, broken: imgs.filter(i=>!i.naturalWidth).length};
  });
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.screenshot({path:'/tmp/live-designs.png'});

  // English
  await page.goto(BASE+'/#/en', {waitUntil:'networkidle2'});
  await new Promise(r=>setTimeout(r,800));
  out.english = await page.evaluate(()=>({dir: document.querySelector('.pf-app') ? document.querySelector('.pf-app').getAttribute('dir') : null,
    lang: document.documentElement.lang, hasEnglish: document.body.innerText.includes('Photography') || document.body.innerText.includes('Commercials'),
    works: document.querySelectorAll('.pf-card').length}));
  await page.screenshot({path:'/tmp/live-en.png'});

  out.errors = errors;
  console.log(JSON.stringify(out,null,1));
  await browser.close();
})().catch(e=>{console.error('FATAL',e); process.exit(1);});
