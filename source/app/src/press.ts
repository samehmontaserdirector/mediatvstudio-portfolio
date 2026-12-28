import type { Lang } from './copy';

type Localized = Record<Lang, string>;
export type PressSource = { name: Localized; url: string };
export type PressEntry = { id: string; date: string; headline: Localized; sources: PressSource[] };

export const pressEntries: PressEntry[] = [
    {
        "id": "press-16",
        "date": "2026-12-03",
        "headline": {
            "ar": "سامح منتصر..مخرج مصري حول شغفه بالصورة إلى مشروعات سينمائية إبداعية في السينما والإعلانات والإنتاج الموسيقي",
            "en": "Sameh Montaser: An Egyptian director who turned his passion for images into creative projects in film, advertising and music production"
        },
        "sources": [
            {
                "name": {
                    "ar": "جريدة اكستيرا الان",
                    "en": "Extra News"
                },
                "url": "https://exteranews.com/%D8%B3%D8%A7%D9%85%D8%AD-%D9%85%D9%86%D8%AA%D8%B5%D8%B1-%D9%85%D8%AE%D8%B1%D8%AC-%D9%85%D8%B5%D8%B1%D9%8A-%D8%AD%D9%88%D9%84-%D8%B4%D8%BA%D9%81%D9%87-%D8%A8%D8%A7%D9%84%D8%B5%D9%88%D8%B1%D8%A9-%D8%A5/"
            },
            {
                "name": {
                    "ar": "لمحه",
                    "en": "Lamha"
                },
                "url": "https://llamha.com/?p=765"
            }
        ]
    },
    {
        "id": "press-01",
        "date": "2025-11-13",
        "headline": {
            "ar": "السيرة الذاتية للمخرج سامح منتصر",
            "en": "A biography of director Sameh Montaser"
        },
        "sources": [
            {
                "name": {
                    "ar": "المصري الوطني",
                    "en": "Al Masry Al Watany"
                },
                "url": "https://elmasryelwatany.com/8890"
            }
        ]
    },
    {
        "id": "press-06",
        "date": "2025-11-05",
        "headline": {
            "ar": "سامح منتصر يطلق أول فيلم وثائقي مصري بالذكاء الاصطناعي بعنوان “مصر الحضارة” احتفالًا بافتتاح المتحف المصري الكبير",
            "en": "Sameh Montaser launches “Egypt of Civilization,” Egypt’s first AI documentary, to mark the opening of the Grand Egyptian Museum"
        },
        "sources": [
            {
                "name": {
                    "ar": "بوابة مشاهير العرب",
                    "en": "Mashaher Al Arab"
                },
                "url": "https://mashaher.net/148988"
            }
        ]
    },
    {
        "id": "press-03",
        "date": "2018-08-29",
        "headline": {
            "ar": "بالأسماء.. 16 فيلما قصيرا بالقائمة النهائية لمهرجان «سواسية» بالسويس",
            "en": "The 16 short films shortlisted for the Sawasya Festival in Suez"
        },
        "sources": [
            {
                "name": {
                    "ar": "بوابة الشروق",
                    "en": "Al Shorouk"
                },
                "url": "https://www.shorouknews.com/news/view.aspx?cdate=29082018&id=bb361328-6999-44ad-aea0-9c9f5f4d5528"
            }
        ]
    },
    {
        "id": "press-07",
        "date": "2018-08-29",
        "headline": {
            "ar": "بالأسماء.. 16 فيلما تتنافس على جوائز مهرجان سواسية السينمائي الأول",
            "en": "The 16 films competing for awards at the first Sawasya Film Festival"
        },
        "sources": [
            {
                "name": {
                    "ar": "فيتو",
                    "en": "Veto"
                },
                "url": "https://www.vetogate.com/3285059"
            }
        ]
    },
    {
        "id": "press-09",
        "date": "2013-10-27",
        "headline": {
            "ar": "\"إصلاح السويس\" تنتج كليباً غنائياً على السمسمية من تأليف الكابتن غزالى",
            "en": "“Islah Al Suez” produces a simsimiyya music video written by Captain Ghazaly"
        },
        "sources": [
            {
                "name": {
                    "ar": "اليوم السابع",
                    "en": "Youm7"
                },
                "url": "https://www.youm7.com/story/2013/10/27/%D8%A5%D8%B5%D9%84%D8%A7%D8%AD-%D8%A7%D9%84%D8%B3%D9%88%D9%8A%D8%B3-%D8%AA%D9%86%D8%AA%D8%AC-%D9%83%D9%84%D9%8A%D8%A8%D8%A7%D9%8B-%D8%BA%D9%86%D8%A7%D8%A6%D9%8A%D8%A7%D9%8B-%D8%B9%D9%84%D9%89-%D8%A7%D9%84%D8%B3%D9%85%D8%B3%D9%85%D9%8A%D8%A9-%D9%85%D9%86-%D8%AA%D8%A3%D9%84%D9%8A%D9%81-%D8%A7%D9%84%D9%83%D8%A7%D8%A8%D8%AA%D9%86/1313990"
            }
        ]
    },
    {
        "id": "press-04",
        "date": "2013-10-24",
        "headline": {
            "ar": "فيلم تسجيلى يحكى تاريخ السويس النضالى للمخرج سامح منتصر",
            "en": "A documentary by Sameh Montaser tells the story of Suez’s resistance"
        },
        "sources": [
            {
                "name": {
                    "ar": "بوابة روز اليوسف",
                    "en": "Rose Al Youssef"
                },
                "url": "https://www.rosaelyoussef.com/54005"
            }
        ]
    },
    {
        "id": "press-08",
        "date": "2013-10-24",
        "headline": {
            "ar": "طائرات حربية بسماء السويس احتفالا بالعيد القومى الأربعين للمحافظة.. والمحافظ يضع الزهور على النصب التذكارى.. ويقدم درعا تكريميا لقائد الجيش الثالث.. وعرض فيلم لـ\"سامح منتصر\" عن تاريخ نضال المدينة",
            "en": "Warplanes fly over Suez for its 40th national day; the governor lays flowers at the memorial and honors the Third Army commander; a film by Sameh Montaser tells the story of the city’s resistance"
        },
        "sources": [
            {
                "name": {
                    "ar": "اليوم السابع",
                    "en": "Youm7"
                },
                "url": "https://www.youm7.com/story/2013/10/24/%D8%B7%D8%A7%D8%A6%D8%B1%D8%A7%D8%AA-%D8%AD%D8%B1%D8%A8%D9%8A%D8%A9-%D8%A8%D8%B3%D9%85%D8%A7%D8%A1-%D8%A7%D9%84%D8%B3%D9%88%D9%8A%D8%B3-%D8%A7%D8%AD%D8%AA%D9%81%D8%A7%D9%84%D8%A7-%D8%A8%D8%A7%D9%84%D8%B9%D9%8A%D8%AF-%D8%A7%D9%84%D9%82%D9%88%D9%85%D9%89-%D8%A7%D9%84%D8%A3%D8%B1%D8%A8%D8%B9%D9%8A%D9%86-%D9%84%D9%84%D9%85%D8%AD%D8%A7%D9%81%D8%B8%D8%A9-%D9%88%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D9%81%D8%B8/1310496"
            }
        ]
    },
    {
        "id": "press-05",
        "date": "2013-10-24",
        "headline": {
            "ar": "اليوم.. عرض فيلم لـ\"سامح منتصر\" عن تاريخ السويس فى عيدها القومى",
            "en": "Today: Sameh Montaser’s film about the history of Suez screens on its national day"
        },
        "sources": [
            {
                "name": {
                    "ar": "اليوم السابع",
                    "en": "Youm7"
                },
                "url": "https://www.youm7.com/story/2013/10/24/%D8%A7%D9%84%D9%8A%D9%88%D9%85-%D8%B9%D8%B1%D8%B6-%D9%81%D9%8A%D9%84%D9%85-%D9%84%D9%80-%D8%B3%D8%A7%D9%85%D8%AD-%D9%85%D9%86%D8%AA%D8%B5%D8%B1-%D8%B9%D9%86-%D8%AA%D8%A7%D8%B1%D9%8A%D8%AE-%D8%A7%D9%84%D8%B3%D9%88%D9%8A%D8%B3-%D9%81%D9%89/1309752"
            }
        ]
    },
    {
        "id": "press-02",
        "date": "2012-04-15",
        "headline": {
            "ar": "فيلم سينمائي عن الموهوبين بالسويس",
            "en": "A film about local talent in Suez"
        },
        "sources": [
            {
                "name": {
                    "ar": "صدى البلد",
                    "en": "Sada El Balad"
                },
                "url": "https://www.elbalad.news/136698"
            }
        ]
    }
];
