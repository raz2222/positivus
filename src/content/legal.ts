import type { Lang } from "@/i18n/translations";

/**
 * Privacy policy, terms of use, cookie policy and accessibility statement.
 *
 * Every sentence here has to stay TRUE of the code. It was written on
 * 2026-12-20 against what the site actually does: the fields each form sends
 * (`src/lib/leads.ts`), the two Supabase tables they land in, the one
 * localStorage key (`positivus.lang`, `LanguageProvider`), the admin's
 * sessionStorage key, and the only third party the browser talks to on load
 * (Google Fonts, `index.html`). A new field, cookie, tracker or embed changes
 * this file in the same commit.
 */

export type LegalKey = "privacy" | "terms" | "cookies" | "accessibility";

export const LEGAL_KEYS: LegalKey[] = ["privacy", "terms", "cookies", "accessibility"];

export const LEGAL_PATHS: Record<LegalKey, string> = {
  privacy: "/privacy",
  terms: "/terms",
  cookies: "/cookies",
  accessibility: "/accessibility",
};

export const OPERATOR_EMAIL = "hello@madebyraz.co.il";

/** A paragraph, or a bulleted list. */
export type LegalBlock = string | { list: string[] };

export interface LegalSection {
  heading: string;
  body: LegalBlock[];
}

export interface LegalDoc {
  label: string;
  title: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  sections: LegalSection[];
}

export interface LegalChrome {
  updated: string;
  otherPages: string;
  notLawyer: string;
  contactHeading: string;
  contactBody: string;
}

const UPDATED_EN = "Last updated: 20 December 2026.";
const UPDATED_HE = "עודכן לאחרונה: 20 בדצמבר 2026.";

const en: Record<LegalKey, LegalDoc> & { chrome: LegalChrome } = {
  chrome: {
    updated: UPDATED_EN,
    otherPages: "Legal pages",
    notLawyer:
      "These pages were written by the studio that built the site and have not been reviewed by a lawyer.",
    contactHeading: "Questions",
    contactBody: `Write to ${OPERATOR_EMAIL} and a person will answer.`,
  },

  privacy: {
    label: "Privacy",
    title: "Privacy policy",
    intro:
      "What this site collects when you fill in one of its forms, where it is kept, who can read it, and how to have it deleted.",
    metaTitle: "Privacy policy · Positivus",
    metaDescription:
      "What the Positivus demo site collects through its forms, where it is stored, who can read it and how to have it deleted.",
    sections: [
      {
        heading: "Who runs this site",
        body: [
          "Positivus is not a real agency. This site is a portfolio project built by Made by RAZ (madebyraz.co.il), a web studio, from a public community design on Figma. The team, case studies, prices, address and phone number shown on it are illustrative.",
          `Made by RAZ operates the site and is responsible for anything you send through it. Contact: ${OPERATOR_EMAIL}.`,
        ],
      },
      {
        heading: "What we collect",
        body: [
          "Only what you type into a form, and only when you press send. Depending on the form, that is:",
          {
            list: [
              "Contact section: whether you want to say hi or get a quote, your name (optional), email and message.",
              "Contact, quote and consultation dialogs: name, email and message. A quote request also carries the result of the budget calculator and the choices behind it (channels, market scope, content and reporting).",
              "Footer, message tab: email and message.",
              "Footer, call back tab: name, phone number and a good time to call.",
              "Footer, newsletter tab: email address.",
            ],
          },
          "With every form submission the site also records the language you were browsing in, the page you sent it from, the page that referred you to the site (if your browser reports one) and your browser's user agent string. The newsletter signup records your email and language only.",
          "We do not ask for, and you should not send, sensitive information such as health, financial or identity documents.",
        ],
      },
      {
        heading: "Where it is kept",
        body: [
          "Submissions are stored in a Supabase database (a hosted Postgres service) in the European Union, in the Frankfurt region. The site itself is served by Vercel. Like any web host, both providers keep technical request logs, which include your IP address, for their own operation and security.",
          "Visitors can only add a submission. The database does not let the public website read, change or delete anyone's submission, including their own.",
        ],
      },
      {
        heading: "Who can read it and what it is used for",
        body: [
          "Only Made by RAZ, through a password protected page and the database console. It is used to reply to you if a reply makes sense, and to see how the demo's forms are used.",
          "Nothing is sold, shared with advertisers or used to build a profile of you. No email is sent automatically: the newsletter signup stores your address, and this demo does not currently send a newsletter.",
        ],
      },
      {
        heading: "How long it is kept",
        body: [
          "There is no automatic deletion. A submission stays until it is deleted by hand, and you can ask for that at any time.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          `You can ask to see what we hold about you, to correct it or to delete it, under the Israeli Protection of Privacy Law and, where it applies to you, the GDPR. Write to ${OPERATOR_EMAIL} from the address you used, or tell us which details to look for.`,
        ],
      },
      {
        heading: "Cookies and tracking",
        body: [
          "The site sets no cookies and runs no analytics, advertising or tracking scripts. The cookie policy lists the one thing the site does store in your browser, and the fonts it loads from Google.",
        ],
      },
      {
        heading: "Changes",
        body: [
          "If the site starts collecting something new, this page changes before it does, and the date at the top moves.",
        ],
      },
    ],
  },

  terms: {
    label: "Terms",
    title: "Terms of use",
    intro:
      "The rules for using this site. Short, because the site sells nothing.",
    metaTitle: "Terms of use · Positivus",
    metaDescription:
      "Terms of use for the Positivus demo site, a portfolio project built by Made by RAZ.",
    sections: [
      {
        heading: "A demonstration, not an agency",
        body: [
          "Positivus is a fictional digital marketing agency. This site is a portfolio project built by Made by RAZ (madebyraz.co.il) to show web design and development work. Nothing on it is an offer of services.",
          "The services, case studies, results, team members, testimonials, prices, address and phone number are illustrative. The budget calculator produces a demonstration figure, not a quote, and nothing you submit creates an agreement with anyone.",
        ],
      },
      {
        heading: "Using the forms",
        body: [
          "Messages you send reach Made by RAZ, who may or may not reply. Please do not send anything confidential. How submissions are handled is described in the privacy policy.",
        ],
      },
      {
        heading: "What you may not do",
        body: [
          {
            list: [
              "Submit forms automatically, in bulk, or with someone else's details.",
              "Try to reach the admin page, the database or any data that is not yours.",
              "Put the site under load, probe it for weaknesses without permission, or interfere with how it works.",
            ],
          },
          `If you have found a security problem, please report it to ${OPERATOR_EMAIL}.`,
        ],
      },
      {
        heading: "Intellectual property",
        body: [
          "The visual design follows the Positivus landing page community file published on Figma. The code and the text written for the inner pages belong to Made by RAZ. Brand logos that appear on the site belong to their owners, are part of the original design, and do not mean that any of those companies has a relationship with this site.",
        ],
      },
      {
        heading: "No warranty",
        body: [
          "The site is provided as it is. To the extent the law allows, Made by RAZ is not liable for any loss arising from using it or from relying on its content, which is illustrative.",
        ],
      },
      {
        heading: "Law and jurisdiction",
        body: [
          "These terms are governed by the laws of the State of Israel, and any dispute will be heard by the competent courts in Israel.",
        ],
      },
      {
        heading: "Changes",
        body: ["These terms may change. The date at the top shows the current version."],
      },
    ],
  },

  cookies: {
    label: "Cookies",
    title: "Cookie policy",
    intro: "This site sets no cookies. Here is exactly what it does store, and what it loads from elsewhere.",
    metaTitle: "Cookie policy · Positivus",
    metaDescription:
      "The Positivus demo site sets no cookies and runs no analytics. What it stores in your browser, and why.",
    sections: [
      {
        heading: "Cookies",
        body: [
          "None. The site does not set cookies, and it runs no analytics, advertising pixels, chat widgets or social media embeds. That is why there is no cookie banner: there is nothing to consent to.",
        ],
      },
      {
        heading: "What is stored in your browser",
        body: [
          {
            list: [
              "positivus.lang, in local storage: the language you chose, \"en\" or \"he\", so the site opens in it next time. It never leaves your browser and stays until you clear the site's data.",
              "positivus.admin, in session storage: used only on the password protected admin page, by the site's operator. It is removed when that browser tab closes. Visitors never get it.",
            ],
          },
        ],
      },
      {
        heading: "What is loaded from other services",
        body: [
          "Fonts come from Google Fonts (fonts.googleapis.com and fonts.gstatic.com). To send them, Google receives your IP address and browser details, as with any request on the web. Google states that the Fonts API does not set cookies.",
          "When you send a form, your browser sends it to the site's database at Supabase. Nothing is sent to Supabase before you press send.",
        ],
      },
      {
        heading: "Clearing it",
        body: [
          "Clearing this site's data in your browser settings removes the language choice. The site works the same without it and picks a language from your browser settings.",
        ],
      },
    ],
  },

  accessibility: {
    label: "Accessibility",
    title: "Accessibility statement",
    intro:
      "What was done to make this site usable for everyone, how it was checked, and where it still falls short.",
    metaTitle: "Accessibility statement · Positivus",
    metaDescription:
      "Accessibility statement for the Positivus demo site: what was done, how it was tested, known limits and how to report a problem.",
    sections: [
      {
        heading: "What we aim for",
        body: [
          "The site aims to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at level AA, the level Israeli Standard 5568 refers to. It has not been certified against either.",
        ],
      },
      {
        heading: "What has been done",
        body: [
          {
            list: [
              "Every page has a header, navigation, a main area and a footer marked up as such, one main heading, and headings in order.",
              "The page language and direction change with the language switch, so screen readers read Hebrew as Hebrew and the layout mirrors right to left.",
              "Everything can be used with a keyboard. Links, buttons and fields show a visible focus ring. The dialogs keep focus inside them, close with Escape and return focus to the button that opened them.",
              "Every form field has a label, including the ones whose label is shown only to screen readers.",
              "Decorative illustrations are hidden from screen readers; images that carry meaning have a text alternative.",
              "Animations stop when your system is set to reduce motion.",
              "Text can be enlarged with the browser's zoom, and the layout reflows on small screens.",
            ],
          },
        ],
      },
      {
        heading: "How it was checked",
        body: [
          "On 20 December 2026 every page type was tested in English and in Hebrew with axe-core, an automated checker, against WCAG 2.1 A and AA and its best practice rules. The problems it found were fixed: low contrast on the blog's dates and categories, two navigation areas with the same name, and a form placed in a role it does not allow. After the fixes, no page reports a violation. The keyboard behaviour above was also checked by hand.",
        ],
      },
      {
        heading: "Known limits",
        body: [
          {
            list: [
              "The site has not been reviewed by a licensed accessibility auditor (מורשה נגישות), and has not been tested end to end with a screen reader such as NVDA, JAWS or VoiceOver. Automated tools find only part of the problems a person meets.",
              "The social media icons in the footer are a single picture taken from the original design, not working links.",
              "Some content, such as the blog and case studies, is illustrative and may change without its accessibility being checked again.",
            ],
          },
        ],
      },
      {
        heading: "Report a problem",
        body: [
          `If something on the site is hard or impossible to use, write to ${OPERATOR_EMAIL}. Say which page and what happened, and we will fix it or send you the information another way.`,
        ],
      },
    ],
  },
};

const he: typeof en = {
  chrome: {
    updated: UPDATED_HE,
    otherPages: "עמודים משפטיים",
    notLawyer: "העמודים האלה נכתבו על ידי הסטודיו שבנה את האתר ולא נבדקו על ידי עורך דין.",
    contactHeading: "שאלות",
    contactBody: `כתבו ל־${OPERATOR_EMAIL} ואדם אמיתי יענה.`,
  },

  privacy: {
    label: "פרטיות",
    title: "מדיניות פרטיות",
    intro: "מה האתר אוסף כשממלאים בו טופס, איפה זה נשמר, מי יכול לקרוא את זה ואיך מבקשים למחוק.",
    metaTitle: "מדיניות פרטיות · פוזיטיבוס",
    metaDescription: "מה אתר ההדגמה של פוזיטיבוס אוסף בטפסים שלו, איפה המידע נשמר, מי קורא אותו ואיך מבקשים למחוק אותו.",
    sections: [
      {
        heading: "מי מפעיל את האתר",
        body: [
          "פוזיטיבוס אינה סוכנות אמיתית. האתר הזה הוא פרויקט תיק עבודות שבנה Made by RAZ (madebyraz.co.il), סטודיו לבניית אתרים, על בסיס עיצוב קהילתי פומבי ב־Figma. הצוות, התיקים, המחירים, הכתובת ומספר הטלפון שמופיעים בו הם להמחשה בלבד.",
          `Made by RAZ מפעיל את האתר ואחראי לכל מה שנשלח דרכו. יצירת קשר: ${OPERATOR_EMAIL}.`,
        ],
      },
      {
        heading: "מה אנחנו אוספים",
        body: [
          "רק מה שמקלידים בטופס, ורק אחרי לחיצה על שליחה. לפי הטופס, זה:",
          {
            list: [
              "אזור יצירת הקשר: האם רציתם להגיד שלום או לקבל הצעת מחיר, שם (לא חובה), אימייל והודעה.",
              "חלונות יצירת קשר, הצעת מחיר וייעוץ: שם, אימייל והודעה. בקשת הצעת מחיר כוללת גם את תוצאת מחשבון התקציב ואת הבחירות שהובילו אליה (ערוצים, היקף שוק, תוכן ודיווח).",
              "הפוטר, לשונית הודעה: אימייל והודעה.",
              "הפוטר, לשונית חזרה טלפונית: שם, מספר טלפון ושעה נוחה לשיחה.",
              "הפוטר, לשונית ניוזלטר: כתובת אימייל.",
            ],
          },
          "עם כל פנייה האתר שומר גם את השפה שבה גלשתם, את העמוד שממנו שלחתם, את העמוד שהפנה אתכם לאתר (אם הדפדפן מוסר אותו) ואת מחרוזת הזיהוי של הדפדפן (user agent). ההרשמה לניוזלטר שומרת רק את האימייל והשפה.",
          "איננו מבקשים, ואין לשלוח, מידע רגיש כמו מידע רפואי, פיננסי או מסמכי זיהוי.",
        ],
      },
      {
        heading: "איפה המידע נשמר",
        body: [
          "הפניות נשמרות במסד נתונים של Supabase (שירות Postgres מנוהל) באיחוד האירופי, באזור פרנקפורט. האתר עצמו מוגש על ידי Vercel. כמו כל שירות אחסון, שני הספקים שומרים יומני בקשות טכניים, הכוללים את כתובת ה־IP שלכם, לצורך התפעול והאבטחה שלהם.",
          "מבקרים יכולים רק להוסיף פנייה. מסד הנתונים לא מאפשר לאתר הציבורי לקרוא, לשנות או למחוק אף פנייה, גם לא את הפנייה שלכם.",
        ],
      },
      {
        heading: "מי קורא את המידע ולמה",
        body: [
          "רק Made by RAZ, דרך עמוד מוגן בסיסמה ודרך ממשק מסד הנתונים. המידע משמש כדי לחזור אליכם כשיש בזה טעם, וכדי לראות איך הטפסים של ההדגמה משמשים בפועל.",
          "שום דבר לא נמכר, לא מועבר למפרסמים ולא משמש לבניית פרופיל עליכם. לא נשלח שום אימייל אוטומטי: ההרשמה לניוזלטר שומרת את הכתובת, וההדגמה הזו לא שולחת כרגע ניוזלטר.",
        ],
      },
      {
        heading: "כמה זמן המידע נשמר",
        body: ["אין מחיקה אוטומטית. פנייה נשמרת עד שמוחקים אותה ידנית, ואפשר לבקש זאת בכל עת."],
      },
      {
        heading: "הזכויות שלכם",
        body: [
          `אפשר לבקש לעיין במידע שלכם, לתקן אותו או למחוק אותו, לפי חוק הגנת הפרטיות ולפי ה־GDPR כשהוא חל עליכם. כתבו ל־${OPERATOR_EMAIL} מהכתובת שבה השתמשתם, או ציינו אילו פרטים לחפש.`,
        ],
      },
      {
        heading: "עוגיות ומעקב",
        body: [
          "האתר לא שומר עוגיות ולא מריץ כלי אנליטיקס, פרסום או מעקב. מדיניות העוגיות מפרטת את הדבר היחיד שהאתר כן שומר בדפדפן, ואת הגופנים שהוא טוען מ־Google.",
        ],
      },
      {
        heading: "שינויים",
        body: ["אם האתר יתחיל לאסוף משהו חדש, העמוד הזה ישתנה לפני כן, והתאריך בראשו יתעדכן."],
      },
    ],
  },

  terms: {
    label: "תנאים",
    title: "תנאי שימוש",
    intro: "הכללים לשימוש באתר. קצרים, כי האתר לא מוכר דבר.",
    metaTitle: "תנאי שימוש · פוזיטיבוס",
    metaDescription: "תנאי השימוש באתר ההדגמה של פוזיטיבוס, פרויקט תיק עבודות של Made by RAZ.",
    sections: [
      {
        heading: "הדגמה, לא סוכנות",
        body: [
          "פוזיטיבוס היא סוכנות שיווק דיגיטלי בדיונית. האתר הזה הוא פרויקט תיק עבודות שבנה Made by RAZ (madebyraz.co.il) כדי להציג עבודת עיצוב ופיתוח אתרים. שום דבר בו אינו הצעה למתן שירות.",
          "השירותים, התיקים, התוצאות, אנשי הצוות, ההמלצות, המחירים, הכתובת ומספר הטלפון הם להמחשה בלבד. מחשבון התקציב מציג סכום להדגמה ולא הצעת מחיר, ושום דבר שנשלח באתר לא יוצר הסכם עם אף אחד.",
        ],
      },
      {
        heading: "שימוש בטפסים",
        body: [
          "הודעות שנשלחות מגיעות ל־Made by RAZ, שעשוי לענות או שלא. אין לשלוח מידע סודי. הטיפול בפניות מתואר במדיניות הפרטיות.",
        ],
      },
      {
        heading: "מה אסור",
        body: [
          {
            list: [
              "לשלוח טפסים באופן אוטומטי, בכמויות, או עם פרטים של מישהו אחר.",
              "לנסות להגיע לעמוד הניהול, למסד הנתונים או למידע שאינו שלכם.",
              "להעמיס על האתר, לסרוק אותו לאיתור חולשות בלי רשות, או להפריע לפעולתו.",
            ],
          },
          `מצאתם בעיית אבטחה? דווחו ל־${OPERATOR_EMAIL}.`,
        ],
      },
      {
        heading: "קניין רוחני",
        body: [
          "העיצוב החזותי מבוסס על קובץ הקהילה Positivus landing page שפורסם ב־Figma. הקוד והטקסטים שנכתבו לעמודים הפנימיים שייכים ל־Made by RAZ. לוגואים של מותגים שמופיעים באתר שייכים לבעליהם, הם חלק מהעיצוב המקורי, ואין בהם כדי לומר שלחברות האלה יש קשר כלשהו לאתר.",
        ],
      },
      {
        heading: "ללא אחריות",
        body: [
          "האתר מוצג כפי שהוא. ככל שהדין מתיר, Made by RAZ לא אחראי לנזק שנובע מהשימוש באתר או מהסתמכות על התוכן שלו, שהוא להמחשה בלבד.",
        ],
      },
      {
        heading: "דין וסמכות שיפוט",
        body: ["תנאים אלה כפופים לדין הישראלי, וכל מחלוקת תידון בבתי המשפט המוסמכים בישראל."],
      },
      {
        heading: "שינויים",
        body: ["התנאים עשויים להשתנות. התאריך בראש העמוד מציין את הגרסה הנוכחית."],
      },
    ],
  },

  cookies: {
    label: "עוגיות",
    title: "מדיניות עוגיות",
    intro: "האתר לא שומר עוגיות. כאן מפורט בדיוק מה הוא כן שומר, ומה הוא טוען ממקומות אחרים.",
    metaTitle: "מדיניות עוגיות · פוזיטיבוס",
    metaDescription: "אתר ההדגמה של פוזיטיבוס לא שומר עוגיות ולא מריץ אנליטיקס. מה הוא שומר בדפדפן, ולמה.",
    sections: [
      {
        heading: "עוגיות",
        body: [
          "אין. האתר לא שומר עוגיות ולא מריץ אנליטיקס, פיקסלים של פרסום, צ׳אט או הטמעות של רשתות חברתיות. בגלל זה אין באנר עוגיות: אין למה להסכים.",
        ],
      },
      {
        heading: "מה נשמר בדפדפן",
        body: [
          {
            list: [
              "positivus.lang, באחסון המקומי (local storage): השפה שבחרתם, \"en\" או \"he\", כדי שהאתר ייפתח בה בפעם הבאה. המידע לא יוצא מהדפדפן ונשאר עד שמוחקים את נתוני האתר.",
              "positivus.admin, באחסון הסשן (session storage): משמש רק בעמוד הניהול המוגן בסיסמה, על ידי מפעיל האתר. הוא נמחק כשסוגרים את הכרטיסייה. מבקרים לא מקבלים אותו אף פעם.",
            ],
          },
        ],
      },
      {
        heading: "מה נטען משירותים אחרים",
        body: [
          "הגופנים מגיעים מ־Google Fonts (fonts.googleapis.com ו־fonts.gstatic.com). כדי לשלוח אותם, Google מקבלת את כתובת ה־IP ופרטי הדפדפן שלכם, כמו בכל בקשה ברשת. לפי Google, ממשק הגופנים לא שומר עוגיות.",
          "כששולחים טופס, הדפדפן שולח אותו למסד הנתונים של האתר ב־Supabase. שום דבר לא נשלח ל־Supabase לפני הלחיצה על שליחה.",
        ],
      },
      {
        heading: "מחיקה",
        body: [
          "מחיקת נתוני האתר בהגדרות הדפדפן מוחקת את בחירת השפה. האתר עובד בדיוק אותו דבר גם בלעדיה, ובוחר שפה לפי הגדרות הדפדפן.",
        ],
      },
    ],
  },

  accessibility: {
    label: "נגישות",
    title: "הצהרת נגישות",
    intro: "מה נעשה כדי שהאתר יהיה שמיש לכולם, איך זה נבדק, ואיפה הוא עדיין לא מספיק טוב.",
    metaTitle: "הצהרת נגישות · פוזיטיבוס",
    metaDescription: "הצהרת הנגישות של אתר ההדגמה של פוזיטיבוס: מה נעשה, איך נבדק, מגבלות ידועות ואיך מדווחים על בעיה.",
    sections: [
      {
        heading: "למה אנחנו מכוונים",
        body: [
          "האתר מכוון לעמוד בהנחיות WCAG 2.1 ברמה AA, הרמה שאליה מפנה תקן ישראלי 5568. הוא לא קיבל אישור התאמה לאף אחד מהם.",
        ],
      },
      {
        heading: "מה נעשה",
        body: [
          {
            list: [
              "בכל עמוד יש כותרת עליונה, ניווט, אזור תוכן ראשי ופוטר המסומנים ככאלה, כותרת ראשית אחת, וכותרות בסדר הנכון.",
              "שפת העמוד וכיוונו משתנים עם מתג השפה, כך שקוראי מסך קוראים עברית כעברית והפריסה מתהפכת לימין לשמאל.",
              "אפשר להשתמש בכל האתר במקלדת. קישורים, כפתורים ושדות מציגים מסגרת מיקוד גלויה. החלונות הקופצים שומרים את המיקוד בתוכם, נסגרים ב־Escape ומחזירים את המיקוד לכפתור שפתח אותם.",
              "לכל שדה בטופס יש תווית, גם לשדות שהתווית שלהם מוצגת רק לקוראי מסך.",
              "איורים דקורטיביים מוסתרים מקוראי מסך; לתמונות שמעבירות מידע יש חלופה טקסטואלית.",
              "האנימציות נעצרות כשהמערכת מוגדרת להפחתת תנועה.",
              "אפשר להגדיל טקסט בעזרת הזום של הדפדפן, והפריסה מסתדרת מחדש במסכים קטנים.",
            ],
          },
        ],
      },
      {
        heading: "איך זה נבדק",
        body: [
          "ב־20 בדצמבר 2026 כל סוגי העמודים נבדקו בעברית ובאנגלית בעזרת axe-core, כלי בדיקה אוטומטי, מול כללי WCAG 2.1 ברמות A ו־AA וכללי ההמלצה שלו. הבעיות שנמצאו תוקנו: ניגודיות נמוכה בתאריכים ובקטגוריות של הבלוג, שני אזורי ניווט עם אותו שם, וטופס שקיבל תפקיד שאינו מותר לו. אחרי התיקונים אף עמוד לא מדווח על הפרה. התנהגות המקלדת שתוארה למעלה נבדקה גם ידנית.",
        ],
      },
      {
        heading: "מגבלות ידועות",
        body: [
          {
            list: [
              "האתר לא נבדק על ידי מורשה נגישות, ולא נבדק מקצה לקצה עם קורא מסך כמו NVDA, JAWS או VoiceOver. כלים אוטומטיים מוצאים רק חלק מהבעיות שאדם נתקל בהן.",
              "אייקוני הרשתות החברתיות בפוטר הם תמונה אחת מהעיצוב המקורי, ולא קישורים פעילים.",
              "חלק מהתוכן, כמו הבלוג והתיקים, הוא להמחשה ועשוי להשתנות בלי שהנגישות שלו תיבדק מחדש.",
            ],
          },
        ],
      },
      {
        heading: "דיווח על בעיה",
        body: [
          `אם משהו באתר קשה או בלתי אפשרי לשימוש, כתבו ל־${OPERATOR_EMAIL}. ציינו באיזה עמוד ומה קרה, ונתקן או נשלח לכם את המידע בדרך אחרת.`,
        ],
      },
    ],
  },
};

export const LEGAL = { en, he } satisfies Record<Lang, typeof en>;
