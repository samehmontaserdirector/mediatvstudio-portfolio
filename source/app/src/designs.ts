// Design work: posters, shown on their own, separate from the films.
// Each poster is a plain file in src/posters/. To swap a poster, replace the file with the same name
// and keep its `ratio` (width / height) up to date here. No other code needs to change.

import type { Lang } from './copy';

import p01 from './posters/p01.jpg';
import p02 from './posters/p02.jpg';
import p03 from './posters/p03.jpg';
import p04 from './posters/p04.jpg';
import p05 from './posters/p05.jpg';
import p06 from './posters/p06.jpg';
import p07 from './posters/p07.jpg';
import p08 from './posters/p08.jpg';
import p09 from './posters/p09.jpg';
import p10 from './posters/p10.jpg';
import p11 from './posters/p11.jpg';
import p12 from './posters/p12.jpg';
import p13 from './posters/p13.jpg';
import p14 from './posters/p14.jpg';
import p15 from './posters/p15.jpg';
import p16 from './posters/p16.jpg';
import p17 from './posters/p17.jpg';
import p18 from './posters/p18.jpg';
import p19 from './posters/p19.jpg';
import p20 from './posters/p20.jpg';
import p21 from './posters/p21.jpg';
import p22 from './posters/p22.jpg';
import p23 from './posters/p23.jpg';
import p24 from './posters/p24.jpg';
import p25 from './posters/p25.jpg';
import p26 from './posters/p26.jpg';
import p27 from './posters/p27.jpg';
import p28 from './posters/p28.jpg';
import p29 from './posters/p29.jpg';

export type Design = {
    id: string;
    title: Record<Lang, string>;
    sub?: Record<Lang, string>;
    ratio: number; // width / height
    src: string;
};

export const designs: Design[] = [
    {
        id: 'design-01',
        title: { ar: 'لا للتدخين — صحتك مش لعبة', en: 'No Smoking — Your Health Is Not a Game' },
        ratio: 0.5628,
        src: p01,
    },
    {
        id: 'design-02',
        title: { ar: 'لا للتدخين — حياتك غالية', en: 'No Smoking — Your Life Is Worth More' },
        ratio: 0.5628,
        src: p02,
    },
    {
        id: 'design-03',
        title: { ar: 'فيلم مصر الحضارة', en: 'Misr El Hadara' },
        sub: { ar: 'إخراج سامح منتصر', en: 'A film directed by Sameh Montaser' },
        ratio: 0.6004,
        src: p03,
    },
    {
        id: 'design-04',
        title: { ar: 'أسماء الله الحسنى', en: 'The Names of Allah' },
        sub: { ar: 'بصوت الشيخ سيد النقشبندي', en: 'Recited by Sheikh Sayed El-Naqshabandi' },
        ratio: 0.75,
        src: p04,
    },
    {
        id: 'design-05',
        title: { ar: 'مدينة العلمين الجديدة', en: 'New Alamein City' },
        ratio: 0.5628,
        src: p05,
    },
    {
        id: 'design-06',
        title: { ar: 'ميديا تي في — من الفكرة إلى الشاشة', en: 'Media TV — from the idea to the screen' },
        ratio: 0.6664,
        src: p06,
    },
    {
        id: 'design-07',
        title: { ar: 'كل براند محتاج بطل', en: 'Every Brand Needs a Hero' },
        ratio: 0.4479,
        src: p07,
    },
    {
        id: 'design-08',
        title: { ar: 'ميديا تي في ستوديو — حلول إعلامية متكاملة', en: 'Media TV Studio — integrated media solutions' },
        ratio: 0.7383,
        src: p08,
    },
    {
        id: 'design-09',
        title: { ar: 'تأكد… قبل ما تعمل مشاركة', en: 'Check before you share' },
        ratio: 0.6664,
        src: p09,
    },
    {
        id: 'design-10',
        title: { ar: 'امتلك كل خطوة', en: 'Own Your Every Step' },
        sub: { ar: 'ميديا تي في ستوديو', en: 'Media TV Studio' },
        ratio: 0.6664,
        src: p10,
    },
    {
        id: 'design-11',
        title: { ar: 'قوة الحب', en: 'The Power of Love' },
        sub: { ar: 'فيديو كليب', en: 'Music video' },
        ratio: 0.75,
        src: p11,
    },
    {
        id: 'design-12',
        title: { ar: '٥ زوايا تصوير سينمائية بالموبايل', en: '5 Mobile Cinematic Camera Angles' },
        sub: { ar: 'إنفوجرافيك', en: 'Infographic' },
        ratio: 0.7069,
        src: p12,
    },
    {
        id: 'design-13',
        title: { ar: 'The Last Distress', en: 'The Last Distress' },
        sub: { ar: 'فيلم إثارة ونجاة', en: 'A survival thriller film' },
        ratio: 0.9139,
        src: p13,
    },
    {
        id: 'design-14',
        title: { ar: 'دليل إعدادات التصوير', en: 'Photography Settings Guide' },
        sub: { ar: 'الحلقة الأولى', en: 'Season 1, Episode 1' },
        ratio: 0.8003,
        src: p14,
    },
    {
        id: 'design-15',
        title: { ar: 'إعلان جهينة', en: 'Juhayna — milk' },
        sub: { ar: 'إعلان تجاري', en: 'A TV commercial' },
        ratio: 0.5631,
        src: p15,
    },
    {
        id: 'design-16',
        title: { ar: 'امتنع عن التدخين', en: 'Stop Smoking' },
        sub: { ar: 'من أجل صحتك وصحة الآخرين', en: 'For your health and those around you' },
        ratio: 0.7081,
        src: p16,
    },
    {
        id: 'design-17',
        title: { ar: 'The Harbor', en: 'The Harbor' },
        sub: { ar: 'فيلم إخراج سامح منتصر', en: 'A film directed by Sameh Montaser' },
        ratio: 0.6667,
        src: p17,
    },
    {
        id: 'design-18',
        title: { ar: 'العيد القومي للسويس', en: 'Suez National Day' },
        sub: { ar: '٢٤ أكتوبر', en: '24 October' },
        ratio: 0.6667,
        src: p18,
    },
    {
        id: 'design-19',
        title: { ar: 'نفشخ الأسود', en: 'Nafshakh El Aswad' },
        sub: { ar: 'أغنية — كلمات فريق الخيال', en: 'A song — lyrics by El Khayal' },
        ratio: 0.6667,
        src: p19,
    },
    {
        id: 'design-20',
        title: { ar: 'Stop Smoking — Choose Life', en: 'Stop Smoking — Choose Life' },
        sub: { ar: 'حملة توعية', en: 'Awareness campaign' },
        ratio: 1.5,
        src: p20,
    },
    {
        id: 'design-21',
        title: { ar: 'إهداء للكابتن أحمد عبده ربه', en: 'A dedication to Captain Ahmed Abd Rabbo' },
        ratio: 0.8003,
        src: p21,
    },
    {
        id: 'design-22',
        title: { ar: 'قبل وبعد — تصحيح لوني', en: 'Before and after — colour grade' },
        ratio: 0.9023,
        src: p22,
    },
    {
        id: 'design-23',
        title: { ar: 'أبو حمزة للمأكولات الجميلة', en: 'Abu Hamza — good food' },
        ratio: 0.8101,
        src: p23,
    },
    {
        id: 'design-24',
        title: { ar: 'دهن العود', en: 'Dahn El Oud' },
        sub: { ar: 'أصالة تعانق الفخامة', en: 'Where tradition meets luxury' },
        ratio: 0.7469,
        src: p24,
    },
    {
        id: 'design-25',
        title: { ar: 'Sokraksa 168', en: 'Sokraksa 168' },
        sub: { ar: 'بوستر رياضي', en: 'A sports poster' },
        ratio: 0.6669,
        src: p25,
    },
    {
        id: 'design-26',
        title: { ar: 'أكاديمية الجنيني للفنون الأدائية', en: 'El Geneina Academy for Performing Arts' },
        ratio: 0.4745,
        src: p26,
    },
    {
        id: 'design-27',
        title: { ar: 'Shine Tonight', en: 'Shine Tonight' },
        sub: { ar: 'غلاف أغنية', en: 'A song cover' },
        ratio: 1.0,
        src: p27,
    },
    {
        id: 'design-28',
        title: { ar: 'إعلان Peak Burger', en: 'Peak Burger' },
        sub: { ar: 'إعلان مطعم', en: 'A restaurant ad' },
        ratio: 0.8003,
        src: p28,
    },
    {
        id: 'design-29',
        title: { ar: 'شارعك مش سلة مهملات', en: 'Your street is not a bin' },
        sub: { ar: 'توعية', en: 'An awareness poster' },
        ratio: 0.8003,
        src: p29,
    },
];
