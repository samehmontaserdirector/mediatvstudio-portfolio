import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FileCard } from '@instinct/files';
import { designs } from './designs';
import { PHONE_E164, PHONE_DISPLAY, SHARE_APP_URL } from './appConfig';
import { introSrc, introPoster } from './media';
import { pressEntries } from './press';
import { works, type Category, type Work } from './works';
import { CATEGORIES, CAT_LABEL, CHANNEL_LABEL, COPY, EMAIL, MONTHS, type Copy, type Lang } from './copy';

const YT = (id: string) => `https://www.youtube.com/watch?v=${id}`;

type ChannelFilter = 'all' | 'sameh' | 'studio';
type CatFilter = 'all' | Category;
type View = '' | 'about' | 'press' | 'designs' | 'design' | 'w';

type Route = { lang: Lang; view: View; param: string; q: URLSearchParams };

function parseRoute(hash: string): Route {
    const raw = String(hash || '').replace(/^#\/?/, '');
    const [path, search] = raw.split('?');
    const parts = path.split('/').filter(Boolean);
    const lang: Lang = parts[0] === 'en' ? 'en' : 'ar';
    const view: View = parts[1] === 'about' || parts[1] === 'press' || parts[1] === 'designs' || parts[1] === 'design' || parts[1] === 'w' ? parts[1] : '';
    const param = (view === 'w' || view === 'design') && parts[2] ? decodeURIComponent(parts[2]) : '';
    return { lang, view, param, q: new URLSearchParams(search || '') };
}

function hashFor(lang: Lang, view: View, param: string, filters?: { q?: string; ch?: string; cat?: string }) {
    let out = `#/${lang}`;
    if (view === 'about' || view === 'press' || view === 'designs') out += `/${view}`;
    if (view === 'design' && param) out += `/design/${encodeURIComponent(param)}`;
    if (view === 'w' && param) out += `/w/${encodeURIComponent(param)}`;
    const p = new URLSearchParams();
    if (filters?.q) p.set('q', filters.q);
    if (filters?.ch && filters.ch !== 'all') p.set('ch', filters.ch);
    if (filters?.cat && filters.cat !== 'all') p.set('cat', filters.cat);
    const s = p.toString();
    return s ? `${out}?${s}` : out;
}

function formatDate(iso: string, lang: Lang) {
    const [year, month, day] = iso.split('-').map(Number);
    return lang === 'ar' ? `${day} ${MONTHS.ar[month - 1]} ${year}` : `${day} ${MONTHS.en[month - 1]} ${year}`;
}

async function copyText(text: string) {
    try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(text);
            return true;
        }
    } catch (err) { /* fall through to the old path */ }
    try {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', 'readonly');
        area.style.position = 'fixed';
        area.style.top = '-1000px';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(area);
        return ok;
    } catch (err) {
        return false;
    }
}

function Icon({ children, filled = true }: { children: React.ReactNode; filled?: boolean }) {
    return <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" fill={filled ? 'currentColor' : 'none'} stroke={filled ? 'none' : 'currentColor'} strokeWidth={filled ? 0 : 1.6} strokeLinecap="round" strokeLinejoin="round">{children}</svg>;
}

const YT_GLYPH = <Icon><path d="M23 12s0-3.5-.45-5.2a2.8 2.8 0 0 0-2-2C18.9 4.3 12 4.3 12 4.3s-6.9 0-8.55.5a2.8 2.8 0 0 0-2 2C1 8.5 1 12 1 12s0 3.5.45 5.2a2.8 2.8 0 0 0 2 2c1.65.5 8.55.5 8.55.5s6.9 0 8.55-.5a2.8 2.8 0 0 0 2-2C23 15.5 23 12 23 12z" /><path d="M9.9 15.5v-7L15.7 12z" fill="#101010" /></Icon>;

const SOCIAL: { key: keyof Copy['social']; handle: string; href: string; note?: string; icon: React.ReactNode }[] = [
    { key: 'sameh', handle: '@SamehMontaserDirector', href: 'https://youtube.com/@SamehMontaserDirector', icon: YT_GLYPH },
    { key: 'studio', handle: '@mediatvstudio2012', href: 'https://youtube.com/@mediatvstudio2012', icon: YT_GLYPH },
    {
        key: 'dailymotion', handle: '@sameh.montaser', href: 'https://www.dailymotion.com/sameh.montaser',
        icon: <Icon><path d="M21.823 7.327a11.928 11.928 0 0 0-2.606-3.814 12.126 12.126 0 0 0-3.866-2.57A12.246 12.246 0 0 0 10.617 0H1.831a.602.602 0 0 0-.609.603v3.764c0 .162.064.312.179.426l4.164 4.123a.612.612 0 0 0 .439.177h4.56c.806 0 1.56.313 2.125.88.557.559.856 1.296.843 2.075-.029 1.571-1.343 2.849-2.931 2.849h-6.74a.613.613 0 0 0-.432.176.619.619 0 0 0-.178.427v3.764c0 .162.063.312.178.427l4.139 4.099a.647.647 0 0 0 .476.21h2.572a12.276 12.276 0 0 0 4.733-.945 12.145 12.145 0 0 0 3.866-2.571 11.959 11.959 0 0 0 2.607-3.813c.633-1.479.956-3.051.956-4.67 0-1.619-.321-3.19-.956-4.669l.001-.005ZM2.441 4.118V1.982l2.945 2.755.001 2.297-2.946-2.916Zm4.975 17.813-2.945-2.917v-2.137l2.945 2.755v2.299Zm-2.004-5.832h5.19c2.248 0 4.107-1.807 4.147-4.03a4.027 4.027 0 0 0-1.192-2.937 4.203 4.203 0 0 0-2.996-1.239H6.606V5.216h3.996c1.831 0 3.553.706 4.849 1.986a6.724 6.724 0 0 1-.152 9.736 6.875 6.875 0 0 1-4.697 1.84H8.275L5.412 16.1v-.001Zm15.289.1a10.753 10.753 0 0 1-2.345 3.431 10.91 10.91 0 0 1-3.48 2.314 11.018 11.018 0 0 1-4.26.847H8.633v-2.814h1.916c2.145 0 4.161-.802 5.675-2.254a7.88 7.88 0 0 0 2.451-5.728c0-2.177-.87-4.21-2.451-5.728-1.514-1.454-3.528-2.254-5.675-2.254h-4.16L3.383 1.202h7.234c1.479 0 2.911.285 4.259.847a10.957 10.957 0 0 1 3.48 2.313 10.769 10.769 0 0 1 2.345 3.432c.571 1.33.86 2.743.86 4.202 0 1.46-.289 2.873-.86 4.203Z" /></Icon>,
    },
    {
        key: 'vimeo', handle: 'samehmontaser', href: 'https://vimeo.com/samehmontaser',
        icon: <Icon><path d="M23.9765 6.4168c-.105 2.338-1.739 5.5429-4.894 9.6088-3.2679 4.247-6.0258 6.3699-8.2898 6.3699-1.409 0-2.578-1.294-3.553-3.881l-1.9179-7.1138c-.719-2.584-1.488-3.878-2.312-3.878-.179 0-.806.378-1.8809 1.132l-1.129-1.457a315.06 315.06 0 003.501-3.1279c1.579-1.368 2.765-2.085 3.5539-2.159 1.867-.18 3.016 1.1 3.447 3.838.465 2.953.789 4.789.971 5.5069.5389 2.45 1.1309 3.674 1.7759 3.674.502 0 1.256-.796 2.265-2.385 1.004-1.589 1.54-2.797 1.612-3.628.144-1.371-.395-2.061-1.614-2.061-.574 0-1.167.121-1.777.391 1.186-3.8679 3.434-5.7568 6.7619-5.6368 2.4729.06 3.6279 1.664 3.4929 4.7969z" /></Icon>,
    },
    {
        key: 'tiktok', handle: '@.sameh.montaser', href: 'https://www.tiktok.com/@.sameh.montaser',
        icon: <Icon><path d="M16.6 1h-3.1v13.2a2.7 2.7 0 1 1-2.3-2.7V8.3a5.8 5.8 0 1 0 5.4 5.8V8.4a6.4 6.4 0 0 0 3.7 1.2V6.5a3.6 3.6 0 0 1-3.7-3.5z" /></Icon>,
    },
    {
        key: 'facebook', handle: 'SamehMontaserTheDirector', href: 'https://facebook.com/SamehMontaserTheDirector',
        icon: <Icon><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.7-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z" /></Icon>,
    },
    {
        key: 'instagram', handle: '@sameh.montaaser', href: 'https://instagram.com/sameh.montaaser',
        icon: <Icon filled={false}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" /></Icon>,
    },
    {
        key: 'linkedin', handle: 'samehmontaserdirector', href: 'https://linkedin.com/in/samehmontaserdirector',
        icon: <Icon><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-1 1.83-2 3.75-2 4 0 4.4 2.4 4.4 5.6V21h-4v-5.9c0-1.4-.03-3.2-2-3.2s-2.3 1.5-2.3 3.1V21h-4z" /></Icon>,
    },
    {
        key: 'blog', handle: 'samehmontaser.blogspot.com', href: 'https://samehmontaser.blogspot.com',
        icon: <Icon filled={false}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.4 3.8 5.6 3.8 9s-1.3 6.6-3.8 9c-2.5-2.4-3.8-5.6-3.8-9S9.5 5.4 12 3z" /></Icon>,
    },
    {
        key: 'x', handle: '@Sameh_montaser', href: 'https://x.com/Sameh_montaser',
        icon: <Icon><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93zm-1.29 19.5h2.04L6.49 3.24H4.3z" /></Icon>,
    },
    {
        key: 'email', handle: EMAIL, note: EMAIL, href: `mailto:${EMAIL}`,
        icon: <Icon filled={false}><rect x="2.5" y="4.5" width="19" height="15" rx="2.5" /><path d="M3.5 6.5l8.5 6 8.5-6" /></Icon>,
    },
];

function PlayGlyph() {
    return <svg viewBox="0 0 10 12" width="9" height="11" aria-hidden="true" focusable="false"><path d="M0 0l10 6-10 6z" fill="#F5B900" /></svg>;
}

function ShareGlyph() {
    return <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"><path d="M12 15V3" /><path d="M8 6.5L12 2.5l4 4" /><path d="M5.5 12.5v7a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5v-7" /></svg>;
}

function PhoneGlyph() {
    return <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" focusable="false" fill="currentColor"><path d="M6.6 10.8c1.2 2.4 3.2 4.4 5.6 5.6l1.9-1.9c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.4.6.6 0 1 .4 1 1V19c0 .6-.4 1-1 1C10.6 20 4 13.4 4 5c0-.6.4-1 1-1h3.1c.6 0 1 .4 1 1 0 1.2.2 2.3.6 3.4.1.4 0 .8-.2 1l-1.9 1.4z" /></svg>;
}

function WhatsAppGlyph() {
    return <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" focusable="false" fill="currentColor"><path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2 22l5.36-1.4c1.44.78 3.06 1.2 4.68 1.2h.01c5.43 0 9.84-4.4 9.84-9.84S17.47 2 12.04 2zm0 17.94h-.01c-1.44 0-2.86-.39-4.1-1.12l-.29-.17-3.05.8.81-2.97-.19-.31a8.1 8.1 0 0 1-1.24-4.33c0-4.5 3.67-8.16 8.18-8.16 2.18 0 4.23.85 5.77 2.39a8.11 8.11 0 0 1 2.39 5.78c0 4.51-3.67 8.16-8.17 8.16zm4.48-6.11c-.24-.12-1.45-.71-1.67-.79-.22-.08-.38-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06-.24-.12-1.03-.38-1.96-1.21-.72-.65-1.21-1.44-1.35-1.68-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.81-.2-.47-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.52.1.46-.07 1.45-.59 1.65-1.17.2-.57.2-1.06.14-1.17-.06-.1-.22-.16-.46-.28z" /></svg>;
}

function CloseGlyph() {
    return <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>;
}

export function App() {
    const [route, setRoute] = useState<Route>(() => parseRoute(window.location.hash));
    const lang = route.lang;
    const c = COPY[lang];

    const [query, setQuery] = useState(() => route.q.get('q') || '');
    const [channel, setChannel] = useState<ChannelFilter>(() => {
        const v = route.q.get('ch');
        return v === 'sameh' || v === 'studio' ? v : 'all';
    });
    const [category, setCategory] = useState<CatFilter>(() => {
        const v = route.q.get('cat');
        return v && (CATEGORIES as string[]).includes(v) ? (v as Category) : 'all';
    });
    const [toast, setToast] = useState<{ text: string; work?: Work } | null>(null);
    const toastTimer = useRef<number | undefined>(undefined);

    useEffect(() => {
        const onHash = () => {
            const next = parseRoute(window.location.hash);
            setRoute(next);
            setQuery(next.q.get('q') || '');
            const ch = next.q.get('ch');
            setChannel(ch === 'sameh' || ch === 'studio' ? ch : 'all');
            const cat = next.q.get('cat');
            setCategory(cat && (CATEGORIES as string[]).includes(cat) ? (cat as Category) : 'all');
        };
        window.addEventListener('hashchange', onHash);
        return () => window.removeEventListener('hashchange', onHash);
    }, []);

    useEffect(() => {
        const next = hashFor(lang, route.view, route.param, { q: query, ch: channel, cat: category });
        if (window.location.hash !== next) window.history.replaceState(null, '', next);
    }, [lang, route.view, route.param, query, channel, category]);

    const showToast = useCallback((text: string, work?: Work) => {
        setToast({ text, work });
        if (toastTimer.current) window.clearTimeout(toastTimer.current);
        toastTimer.current = window.setTimeout(() => setToast(null), 7000);
    }, []);

    const shareWork = useCallback(async (work: Work) => {
        const url = YT(work.id);
        const nav = navigator as Navigator & { share?: (data: { title?: string; text?: string; url?: string }) => Promise<void> };
        if (nav.share) {
            try {
                await nav.share({ title: work.display, text: work.display, url });
                return;
            } catch (err) {
                if (err && (err as { name?: string }).name === 'AbortError') return;
            }
        }
        const ok = await copyText(`${work.display}\n${url}`);
        showToast(ok ? c.toastCopiedVideo : c.toastCopyFailed, ok ? work : undefined);
    }, [c, showToast]);

    const appLink = useCallback((work: Work) => `${window.location.origin}${window.location.pathname}${hashFor(lang, 'w', work.id)}`, [lang]);

    const copyAppLink = useCallback(async (work: Work) => {
        const ok = await copyText(appLink(work));
        showToast(ok ? c.toastCopiedApp : c.toastCopyFailed, ok ? work : undefined);
    }, [appLink, c, showToast]);

    const shareApp = useCallback(async () => {
        // Inside the Android app the installed APK itself is shared (FileProvider-style content URI
        // through the MediaTVApp bridge). In a browser there is no bridge, so the link path below runs.
        const bridge = (window as unknown as { MediaTVApp?: { shareApk?: (text: string) => boolean } }).MediaTVApp;
        if (bridge && typeof bridge.shareApk === 'function') {
            try {
                if (bridge.shareApk(c.shareAppMessage)) return;
            } catch (err) { /* fall through to the link path */ }
        }
        const url = SHARE_APP_URL || `${window.location.origin}${window.location.pathname}`;
        const text = `${c.name} — MEDIA TV STUDIO`;
        const nav = navigator as Navigator & { share?: (data: { title?: string; text?: string; url?: string }) => Promise<void> };
        if (nav.share) {
            try {
                await nav.share({ title: c.name, text, url });
                return;
            } catch (err) {
                if (err && (err as { name?: string }).name === 'AbortError') return;
            }
        }
        const ok = await copyText(`${text}\n${url}`);
        showToast(ok ? c.toastCopiedAppShare : c.toastCopyFailed);
    }, [c, showToast]);

    const counts = useMemo(() => {
        const needle = query.trim().toLowerCase();
        const base = works.filter((work) => {
            if (channel !== 'all' && work.channel !== channel) return false;
            if (!needle) return true;
            return work.title.toLowerCase().includes(needle) || work.display.toLowerCase().includes(needle);
        });
        const map: Record<string, number> = { all: base.length };
        CATEGORIES.forEach((key) => { map[key] = base.filter((work) => work.category === key).length; });
        return map;
    }, [channel, query]);

    const shown = useMemo(() => {
        const needle = query.trim().toLowerCase();
        return works.filter((work) => {
            if (channel !== 'all' && work.channel !== channel) return false;
            if (category !== 'all' && work.category !== category) return false;
            if (!needle) return true;
            return work.title.toLowerCase().includes(needle) || work.display.toLowerCase().includes(needle);
        });
    }, [channel, category, query]);

    const focused = route.view === 'w' ? works.find((work) => work.id === route.param) : undefined;
    const design = route.view === 'design' ? designs.find((item) => item.id === route.param) : undefined;

    const channels: { key: ChannelFilter; label: string }[] = [
        { key: 'all', label: c.all },
        { key: 'sameh', label: CHANNEL_LABEL[lang].sameh },
        { key: 'studio', label: CHANNEL_LABEL[lang].studio },
    ];

    const wTitle = (work: Work) => work.display;

    const cardMeta = (work: Work) => (work.date ? `${formatDate(work.date, lang)} · ${CHANNEL_LABEL[lang][work.channel]}` : CHANNEL_LABEL[lang][work.channel]);

    return <FileCard dir={c.dir} lang={lang}>
        <div className="pf-app" id="pf-top" lang={lang} dir={c.dir}>
            {route.view === '' ? <section className="pf-reel" aria-label={c.introLabel}>
                {introSrc
                    ? <video
                        className="pf-reel-video"
                        src={introSrc}
                        poster={introPoster}
                        controls
                        playsInline
                        preload="metadata"
                    />
                    : <img className="pf-reel-poster" src={introPoster} alt={c.introLabel} />}
            </section> : null}

            <div className="pf-dhikr-top" dir="rtl">
                <p className="pf-dhikr-top-text">ما شاء الله، لا قوة إلا بالله</p>
            </div>

            <div className="pf-bar">
                <nav className="pf-bar-nav" aria-label={c.sectionNav}>
                    <a className="pf-bar-about" aria-current={route.view === 'about' ? 'page' : undefined} href={hashFor(lang, 'about', '', { q: query, ch: channel, cat: category })}>{c.about}</a>
                    <a className="pf-bar-about" aria-current={route.view === 'press' ? 'page' : undefined} href={hashFor(lang, 'press', '', { q: query, ch: channel, cat: category })}>{c.press.title}</a>
                    <a className="pf-bar-about" aria-current={route.view === 'designs' || route.view === 'design' ? 'page' : undefined} href={hashFor(lang, 'designs', '', { q: query, ch: channel, cat: category })}>{c.designs.title}</a>
                </nav>
                <button type="button" className="pf-bar-share" onClick={shareApp} aria-label={c.shareAppAria} title={c.shareApp}>
                    <ShareGlyph />
                    <span>{c.shareApp}</span>
                </button>
                <div className="pf-lang" role="group" aria-label="Language / اللغة">
                    <button type="button" className="pf-lang-btn" aria-pressed={lang === 'ar'} onClick={() => { window.location.hash = hashFor('ar', route.view, route.param, { q: query, ch: channel, cat: category }); }}>AR</button>
                    <span className="pf-lang-sep" aria-hidden="true">/</span>
                    <button type="button" className="pf-lang-btn" aria-pressed={lang === 'en'} onClick={() => { window.location.hash = hashFor('en', route.view, route.param, { q: query, ch: channel, cat: category }); }}>EN</button>
                </div>
            </div>

            {route.view === 'design' && design ? <section className="pf-about pf-designs pf-poster" aria-labelledby="pf-poster-title">
                <a className="pf-back" href={hashFor(lang, 'designs', '', { q: query, ch: channel, cat: category })}>{c.designs.backToDesigns}</a>
                <h1 className="pf-about-title pf-poster-title" id="pf-poster-title">{design.title[lang]}</h1>
                {design.sub ? <p className="pf-poster-sub">{design.sub[lang]}</p> : null}
                <div className="pf-rule" aria-hidden="true" />
                <img className="pf-poster-img" src={design.src} alt={design.title[lang]} />
            </section> : route.view === 'designs' ? <section className="pf-about pf-designs" aria-labelledby="pf-designs-title">
                <a className="pf-back" href={hashFor(lang, '', '', { q: query, ch: channel, cat: category })}>{c.backToWorks}</a>
                <h1 className="pf-about-title" id="pf-designs-title">{c.designs.title}</h1>
                <div className="pf-rule" aria-hidden="true" />
                <p className="pf-about-lead pf-designs-lead">{c.designs.intro}</p>
                <p className="pf-designs-note">{c.designs.note}</p>
                <div className="pf-designs-grid">
                    {designs.map((design) => <a key={design.id} className="pf-design" href={hashFor(lang, 'design', design.id, { q: query, ch: channel, cat: category })} aria-label={`${c.designs.open}: ${design.title[lang]}`}>
                        <span className="pf-design-frame">
                            <img src={design.src} alt={design.title[lang]} loading="lazy" decoding="async" style={{ aspectRatio: String(design.ratio) }} />
                        </span>
                        <span className="pf-design-title">{design.title[lang]}</span>
                        {design.sub ? <span className="pf-design-sub">{design.sub[lang]}</span> : null}
                    </a>)}
                </div>
            </section> : route.view === 'press' ? <section className="pf-about pf-press" aria-labelledby="pf-press-title">
                <a className="pf-back" href={hashFor(lang, '', '', { q: query, ch: channel, cat: category })}>{c.backToWorks}</a>
                <h1 className="pf-about-title" id="pf-press-title">{c.press.title}</h1>
                <div className="pf-rule" aria-hidden="true" />
                <p className="pf-about-lead pf-press-lead">{c.press.intro}</p>
                {c.press.note && <p className="pf-press-note">{c.press.note}</p>}
                <ul className="pf-press-list" role="list">
                    {pressEntries.map((entry) => <li className="pf-press-card" key={entry.id}>
                        <div className="pf-press-meta">
                            <time dateTime={entry.date}>{formatDate(entry.date, lang)}</time>
                            {entry.sources.length > 1 && <span className="pf-press-type">{c.press.reprint}</span>}
                        </div>
                        <h2 id={entry.id} className="pf-press-headline" dir={c.dir}>{entry.headline[lang]}</h2>
                        <div className="pf-press-links">
                            {entry.sources.map((source, index) => <a key={source.url} id={`${entry.id}-source-${index}`} className="pf-press-link" href={source.url} target="_blank" rel="noopener noreferrer" aria-labelledby={`${entry.id}-source-${index}-label ${entry.id}`}>
                                <bdi id={`${entry.id}-source-${index}-label`}>{source.name[lang]}<span className="pf-press-sr"> {c.press.newTab}</span></bdi>
                                <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 4H4a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1v-2M8 3h5v5M13 3 7 9" /></svg>
                            </a>)}
                        </div>
                    </li>)}
                </ul>
            </section> : route.view === 'about' ? <section className="pf-about">
                <a className="pf-back" href={hashFor(lang, '', '', { q: query, ch: channel, cat: category })}>{c.backToWorks}</a>
                <p className="pf-kicker">{c.aboutKicker}</p>
                <h1 className="pf-about-title">{c.aboutTitle}</h1>
                <div className="pf-rule" aria-hidden="true" />
                <p className="pf-about-lead">{c.aboutLead}</p>
                <p className="pf-about-p">{c.aboutP2}</p>
                <p className="pf-about-p">{c.aboutP3}</p>
                <h2 className="pf-about-sub">{c.servicesTitle}</h2>
                <ul className="pf-services">
                    {c.services.map((item) => <li key={item.t}>
                        <span className="pf-service-t">{item.t}</span>
                        <span className="pf-service-d">{item.d}</span>
                    </li>)}
                </ul>
                <div className="pf-contact">
                    <p className="pf-contact-title">{c.contactTitle}</p>
                    <p className="pf-contact-body">{c.contactBody}</p>
                    <div className="pf-contact-actions">
                        <a className="pf-btn pf-btn-primary" href={`mailto:${EMAIL}`}>{c.contactCta}</a>
                        {PHONE_E164 ? <>
                            <a className="pf-btn pf-btn-ghost pf-btn-wa" href={`https://wa.me/${PHONE_E164.replace(/[^0-9]/g, '')}`} rel="noopener noreferrer">
                                <WhatsAppGlyph />
                                <span>{c.contactWhatsapp}</span>
                            </a>
                            <a className="pf-btn pf-btn-ghost" href={`tel:${PHONE_E164}`}>
                                <PhoneGlyph />
                                <span>{c.contactCall}</span>
                            </a>
                        </> : null}
                    </div>
                    <p className="pf-contact-mail"><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></p>
                    {PHONE_E164 && PHONE_DISPLAY ? <p className="pf-contact-mail"><a href={`tel:${PHONE_E164}`} dir="ltr">{PHONE_DISPLAY}</a></p> : null}
                </div>
            </section> : <>
                <header className="pf-hero">
                    <p className="pf-kicker">{c.kicker}</p>
                    <h1 className="pf-name">{c.name}</h1>
                    <p className="pf-name-en">{c.nameSub}</p>
                    <div className="pf-rule" aria-hidden="true" />
                    <p className="pf-intro">{c.intro}</p>
                    <p className="pf-welcome">{c.welcomeLines.map((line, i) => <React.Fragment key={i}>{i > 0 ? <br /> : null}{line}</React.Fragment>)}</p>
                    <p className="pf-stats"><strong>{works.length}</strong> {c.statsMid}</p>
                </header>

                <section className="pf-tools" aria-label={`${c.searchLabel} · ${c.catGroup}`}>
                    <input className="pf-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={c.searchPlaceholder} aria-label={c.searchLabel} />
                    <div className="pf-chips" role="group" aria-label={c.channelGroup}>
                        {channels.map((item) => <button key={item.key} type="button" className="pf-chip" aria-pressed={channel === item.key} onClick={() => setChannel(item.key)}>{item.label}</button>)}
                    </div>
                    <div className="pf-chips pf-chips-cat" role="group" aria-label={c.catGroup}>
                        <button type="button" className="pf-chip pf-chip-cat" aria-pressed={category === 'all'} onClick={() => setCategory('all')}>{c.allCats}</button>
                        {CATEGORIES.map((key) => <button key={key} type="button" className="pf-chip pf-chip-cat" aria-pressed={category === key} onClick={() => setCategory(key)}>
                            {CAT_LABEL[lang][key]}
                            <span className="pf-chip-n">{counts[key] || 0}</span>
                        </button>)}
                    </div>
                </section>

                <p className="pf-count" aria-live="polite">
                    {shown.length} {c.of} {works.length} {c.workWord}
                    {category !== 'all' ? ` · ${CAT_LABEL[lang][category]}` : ''}
                </p>

                <div className="pf-grid">
                    {shown.map((work) => <div className="pf-cardwrap" key={work.id}>
                        <a className="pf-card" href={YT(work.id)} target="_blank" rel="noopener noreferrer" aria-label={`${wTitle(work)} — ${c.watchOnYoutube}`}>
                            <span className="pf-thumb">
                                <img src={work.photo} alt={wTitle(work)} loading="lazy" decoding="async" style={{ aspectRatio: String(work.ratio) }} />
                                <span className="pf-play"><PlayGlyph /></span>
                            </span>
                            <span className="pf-title">{wTitle(work)}</span>
                            <span className="pf-meta">{cardMeta(work)}</span>
                        </a>
                        <button type="button" className="pf-share" onClick={() => shareWork(work)} aria-label={`${c.shareAria}: ${wTitle(work)}`} title={c.share}>
                            <ShareGlyph />
                        </button>
                    </div>)}
                </div>

                {shown.length === 0 && <p className="pf-empty">{c.empty}</p>}
            </>}

            <footer className="pf-foot">
                <div className="pf-foot-rule" aria-hidden="true" />
                <h2 className="pf-follow-title">{c.followTitle}</h2>
                <p className="pf-follow-sub">{c.followSub}</p>
                <div className="pf-social">
                    {SOCIAL.map((item) => <a key={item.href} className="pf-social-item" href={item.href} target="_blank" rel="noopener noreferrer">
                        <span className="pf-social-icon">{item.icon}</span>
                        <span className="pf-social-text">
                            <span className="pf-social-label">{c.social[item.key]}</span>
                            {item.note ? <span className="pf-social-note">{item.note.split('@')[0]}<br />@{item.note.split('@')[1]}</span> : null}
                        </span>
                    </a>)}
                </div>
                <div className="pf-foot-rule pf-foot-rule-last" aria-hidden="true" />
                <p className="pf-foot-name">{c.name}</p>
                <p className="pf-foot-en">MEDIA TV STUDIO</p>
                <p className="pf-foot-note">{c.footNote}</p>
                <p className="pf-top-link"><a href="#pf-top">{c.backToTop}</a></p>
                <div className="pf-dhikr" dir="rtl">
                    <p className="pf-dhikr-line">هذا من فضل ربي</p>
                    <p className="pf-dhikr-dua">رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَدْخِلْنِي بِرَحْمَتِكَ فِي عِبَادِكَ الصَّالِحِينَ</p>
                </div>
            </footer>

            {focused ? <div className="pf-focus" role="dialog" aria-modal="true" aria-label={wTitle(focused)}>
                <div className="pf-focus-card">
                    <button type="button" className="pf-focus-close" onClick={() => { window.location.hash = hashFor(lang, '', '', { q: query, ch: channel, cat: category }); }} aria-label={c.close}>
                        <CloseGlyph />
                    </button>
                    <img className="pf-focus-img" src={focused.photo} alt={wTitle(focused)} style={{ aspectRatio: String(focused.ratio) }} />
                    <p className="pf-focus-cat">{CAT_LABEL[lang][focused.category]}</p>
                    <h2 className="pf-focus-title">{wTitle(focused)}</h2>
                    <p className="pf-focus-meta">{cardMeta(focused)}</p>
                    <a className="pf-btn pf-btn-primary" href={YT(focused.id)} target="_blank" rel="noopener noreferrer">{c.openYoutube}</a>
                    <button type="button" className="pf-btn" onClick={() => shareWork(focused)}>{c.share}</button>
                    <div className="pf-focus-links">
                        <button type="button" className="pf-btn pf-btn-ghost" onClick={() => { copyText(`${focused.display}\n${YT(focused.id)}`).then((ok) => showToast(ok ? c.toastCopiedVideo : c.toastCopyFailed)); }}>{c.copyVideo}</button>
                        <button type="button" className="pf-btn pf-btn-ghost" onClick={() => copyAppLink(focused)}>{c.copyAppLink}</button>
                    </div>
                </div>
            </div> : null}

            {toast ? <div className="pf-toast" role="status">
                <span className="pf-toast-text">{toast.text}</span>
                {toast.work ? <a className="pf-toast-link" href={hashFor(lang, 'w', toast.work.id, { q: query, ch: channel, cat: category })}>{c.toastOpenWork}</a> : null}
            </div> : null}
        </div>
    </FileCard>;
}
