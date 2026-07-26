import type { Lang } from "@/i18n/translations";

import svcSeo from "@/assets/svc-seo.png";
import svcPpc from "@/assets/svc-ppc.png";
import svcSocial from "@/assets/svc-social.png";
import svcEmail from "@/assets/svc-email.png";
import svcContent from "@/assets/svc-content.png";
import svcAnalytics from "@/assets/svc-analytics.png";

export type CardTheme = "grey" | "lime" | "dark";

/** Presentation that is identical in both languages. */
export interface ServiceVisual {
  slug: string;
  theme: CardTheme;
  image: string;
  /** Aspect ratio of the illustration frame inside the 210px column. */
  frame: string;
  /** Figma crops each PNG inside its frame — these are those exact values. */
  crop: { width: string; height: string; left: string; top: string };
  flipX?: boolean;
}

export const SERVICE_VISUALS: ServiceVisual[] = [
  {
    slug: "search-engine-optimization",
    theme: "grey",
    image: svcSeo,
    frame: "210/166.047",
    crop: { width: "148.84%", height: "188.24%", left: "-24.42%", top: "-44.12%" },
  },
  {
    slug: "pay-per-click-advertising",
    theme: "lime",
    image: svcPpc,
    frame: "210/147.624",
    crop: { width: "126.73%", height: "180.28%", left: "-13.37%", top: "-40.14%" },
  },
  {
    slug: "social-media-marketing",
    theme: "dark",
    image: svcSocial,
    frame: "210/210",
    crop: { width: "141.44%", height: "140.66%", left: "-20.99%", top: "-20.33%" },
  },
  {
    slug: "email-marketing",
    theme: "grey",
    image: svcEmail,
    frame: "210/192.68",
    crop: { width: "140.67%", height: "153.3%", left: "-24.42%", top: "-26.69%" },
    flipX: true,
  },
  {
    slug: "content-creation",
    theme: "lime",
    image: svcContent,
    frame: "210/195.915",
    crop: { width: "132.08%", height: "141.26%", left: "-15.76%", top: "-20.47%" },
  },
  {
    slug: "analytics-and-tracking",
    theme: "dark",
    image: svcAnalytics,
    frame: "210/170",
    crop: { width: "108.36%", height: "134.02%", left: "-4.07%", top: "-16.88%" },
  },
];

export interface ServiceCopy {
  /** Two-line title as it appears in the lime marker boxes. */
  lines: [string, string];
  /** Single-line title for breadcrumbs and detail pages. */
  title: string;
  summary: string;
  intro: string;
  deliverables: { title: string; body: string }[];
  outcomes: string[];
}

const en: ServiceCopy[] = [
  {
    lines: ["Search engine", "optimization"],
    title: "Search engine optimization",
    summary:
      "Earn durable, compounding visibility for the searches your buyers actually make.",
    intro:
      "SEO is the slowest channel to start and the cheapest to sustain. We build the technical foundation, the content that answers real intent, and the authority signals that keep you ranking after the work stops.",
    deliverables: [
      { title: "Technical audit", body: "Crawl, index and Core Web Vitals issues found, prioritised by revenue impact and fixed with your engineers." },
      { title: "Keyword and intent mapping", body: "Every commercially relevant query mapped to a page, with gaps turned into a concrete content plan." },
      { title: "On-page optimisation", body: "Titles, structure, internal linking and schema rebuilt so each page can compete for its target term." },
      { title: "Digital PR and links", body: "Editorial coverage from publications your customers read — no directories, no private networks." },
    ],
    outcomes: [
      "First-page rankings for the terms that convert, not just the ones with volume",
      "Organic traffic that keeps growing between engagements",
      "A reporting line that ties rankings to pipeline",
    ],
  },
  {
    lines: ["Pay-per-click", "advertising"],
    title: "Pay-per-click advertising",
    summary: "Buy demand profitably, with a cost per acquisition you can forecast.",
    intro:
      "Paid search is the fastest way to test whether a market wants what you sell. We structure accounts so spend follows evidence, and so you can see the moment a campaign stops paying for itself.",
    deliverables: [
      { title: "Account restructure", body: "Campaigns rebuilt around intent and margin instead of legacy naming, so budget can move where it earns." },
      { title: "Creative and landing pages", body: "Ad copy and landing experiences tested as a pair, because the click is only half the conversion." },
      { title: "Bid and budget strategy", body: "Automated bidding configured against your real margin data, not platform-default conversion counts." },
      { title: "Conversion tracking", body: "Server-side tracking that survives cookie loss, so reported conversions match your CRM." },
    ],
    outcomes: [
      "A predictable cost per qualified lead",
      "Wasted spend identified within the first month",
      "Clear evidence for when to scale and when to stop",
    ],
  },
  {
    lines: ["Social Media", "Marketing"],
    title: "Social media marketing",
    summary: "Build an audience that recognises you before they ever need you.",
    intro:
      "Social is where preference is formed long before a search happens. We run organic and paid social as one programme so the brand you build is the brand your ads convert against.",
    deliverables: [
      { title: "Channel strategy", body: "An honest assessment of which platforms deserve your effort, and which you should leave." },
      { title: "Content calendar", body: "A month of planned, produced and scheduled posts, built around formats each platform actually rewards." },
      { title: "Community management", body: "Replies, DMs and comment moderation handled in your voice, within agreed response times." },
      { title: "Paid social", body: "Audience testing and creative iteration that turn your best organic posts into reliable acquisition." },
    ],
    outcomes: [
      "Follower growth that correlates with branded search volume",
      "A repeatable content system your team can run",
      "Paid social that reaches people who already know you",
    ],
  },
  {
    lines: ["Email", "Marketing"],
    title: "Email marketing",
    summary: "Turn the list you already own into your most profitable channel.",
    intro:
      "Email is the only channel where you own the relationship outright. We design lifecycle programmes that keep earning long after they are built, and we protect deliverability while doing it.",
    deliverables: [
      { title: "Lifecycle mapping", body: "Every stage from first touch to win-back mapped, with the messages each one needs." },
      { title: "Automation build", body: "Welcome, nurture, abandonment and re-engagement flows built and QA'd in your platform." },
      { title: "Campaign production", body: "Designed, written and tested sends on a schedule your audience can rely on." },
      { title: "Deliverability care", body: "Authentication, list hygiene and reputation monitoring so your mail reaches the inbox." },
    ],
    outcomes: [
      "Revenue per subscriber tracked and rising",
      "Automated flows that earn while you sleep",
      "Inbox placement you can actually verify",
    ],
  },
  {
    lines: ["Content", "Creation"],
    title: "Content creation",
    summary: "Publish work worth ranking, sharing and citing.",
    intro:
      "Most content fails because nobody decided who it was for. We start with the question your buyer is actually asking, then produce the piece that answers it better than anything currently ranking.",
    deliverables: [
      { title: "Editorial strategy", body: "Themes, formats and cadence chosen against search demand and sales objections." },
      { title: "Writing and editing", body: "Long-form articles, landing copy and product pages written by specialists who research your field." },
      { title: "Design and production", body: "Diagrams, imagery and formatting that make a long piece genuinely readable." },
      { title: "Distribution", body: "A plan for where each piece goes after publication, so good work is not left to chance." },
    ],
    outcomes: [
      "Pages that rank and keep ranking",
      "Sales enablement your team actually sends to prospects",
      "A library that compounds instead of expiring",
    ],
  },
  {
    lines: ["Analytics and", "Tracking"],
    title: "Analytics and tracking",
    summary: "Measure what happened, so the next decision is not a guess.",
    intro:
      "Marketing that cannot be measured cannot be defended. We build the tracking layer first, so every other channel we run reports into numbers your finance team recognises.",
    deliverables: [
      { title: "Measurement plan", body: "Agreed definitions for every event and conversion, documented before a single tag is written." },
      { title: "Implementation", body: "GA4, server-side tagging and CRM integration built and validated end to end." },
      { title: "Dashboards", body: "One view per audience — executive, marketing and channel — refreshed automatically." },
      { title: "Attribution modelling", body: "A realistic account of which touchpoints contributed, with the assumptions made explicit." },
    ],
    outcomes: [
      "Reported numbers that reconcile with your CRM",
      "Faster decisions, because nobody is arguing about the data",
      "A measurement layer that outlives any single campaign",
    ],
  },
];

const he: ServiceCopy[] = [
  {
    lines: ["קידום אתרים", "אורגני"],
    title: "קידום אתרים אורגני",
    summary: "בונים נראות יציבה ומצטברת בדיוק בחיפושים שהלקוחות שלכם מבצעים.",
    intro:
      "קידום אורגני הוא הערוץ האיטי ביותר להתנעה והזול ביותר לתחזוקה. אנחנו בונים את התשתית הטכנית, את התוכן שעונה על כוונת חיפוש אמיתית ואת אותות הסמכות שממשיכים לדרג אתכם גם אחרי שהעבודה נגמרת.",
    deliverables: [
      { title: "אודיט טכני", body: "בעיות סריקה, אינדוקס ו‑Core Web Vitals מאותרות, מתועדפות לפי השפעה על הכנסות ומתוקנות מול המפתחים שלכם." },
      { title: "מיפוי מילות מפתח וכוונה", body: "כל שאילתה בעלת ערך מסחרי ממופה לעמוד, והפערים הופכים לתוכנית תוכן קונקרטית." },
      { title: "אופטימיזציה בתוך האתר", body: "כותרות, מבנה, קישור פנימי וסכמה נבנים מחדש כך שכל עמוד יוכל להתחרות על מילת המפתח שלו." },
      { title: "יחסי ציבור דיגיטליים וקישורים", body: "סיקור עריכתי מפרסומים שהלקוחות שלכם קוראים — בלי אינדקסים ובלי רשתות פרטיות." },
    ],
    outcomes: [
      "דירוגים בעמוד הראשון במילים שממירות, לא רק באלה עם נפח",
      "תנועה אורגנית שממשיכה לצמוח גם בין התקשרויות",
      "דיווח שמחבר בין דירוגים לצנרת מכירות",
    ],
  },
  {
    lines: ["פרסום ממומן", "בתשלום לקליק"],
    title: "פרסום ממומן בתשלום לקליק",
    summary: "קונים ביקוש ברווחיות, עם עלות רכישה שאפשר לחזות.",
    intro:
      "חיפוש ממומן הוא הדרך המהירה ביותר לבדוק אם השוק רוצה את מה שאתם מוכרים. אנחנו בונים חשבונות כך שהתקציב הולך אחרי הראיות, וכך שתראו בדיוק מתי קמפיין מפסיק להחזיר את עצמו.",
    deliverables: [
      { title: "בנייה מחדש של החשבון", body: "קמפיינים נבנים סביב כוונה ורווחיות במקום מוסכמות ישנות, כדי שהתקציב יוכל לזוז לאן שהוא מרוויח." },
      { title: "קריאייטיב ודפי נחיתה", body: "מודעות ודפי נחיתה נבדקים כזוג, כי הקליק הוא רק חצי מההמרה." },
      { title: "אסטרטגיית הצעות ותקציב", body: "הצעות אוטומטיות מוגדרות מול נתוני הרווחיות האמיתיים שלכם, לא מול ספירת המרות ברירת מחדל." },
      { title: "מדידת המרות", body: "מדידה בצד השרת שעומדת באובדן עוגיות, כך שההמרות המדווחות תואמות ל‑CRM." },
    ],
    outcomes: [
      "עלות צפויה לליד מוסמך",
      "בזבוז תקציבי מאותר כבר בחודש הראשון",
      "ראיות ברורות למתי להרחיב ומתי לעצור",
    ],
  },
  {
    lines: ["שיווק ברשתות", "החברתיות"],
    title: "שיווק ברשתות החברתיות",
    summary: "בונים קהל שמזהה אתכם עוד הרבה לפני שהוא צריך אתכם.",
    intro:
      "ברשתות החברתיות נוצרת ההעדפה הרבה לפני שמישהו מחפש. אנחנו מנהלים אורגני וממומן כתוכנית אחת, כך שהמותג שאתם בונים הוא המותג שהמודעות ממירות מולו.",
    deliverables: [
      { title: "אסטרטגיית ערוצים", body: "הערכה כנה של אילו פלטפורמות ראויות למאמץ שלכם, ומאילו כדאי לרדת." },
      { title: "לוח תוכן", body: "חודש של פוסטים מתוכננים, מופקים ומתוזמנים, סביב הפורמטים שכל פלטפורמה באמת מתגמלת." },
      { title: "ניהול קהילה", body: "תגובות, הודעות ומודרציה מטופלות בקול שלכם, בזמני תגובה מוסכמים." },
      { title: "ממומן ברשתות", body: "בדיקת קהלים ואיטרציית קריאייטיב שהופכות את הפוסטים האורגניים הטובים ביותר לרכישה עקבית." },
    ],
    outcomes: [
      "צמיחת עוקבים שמתואמת עם נפח חיפושי מותג",
      "מערכת תוכן חוזרת שהצוות שלכם יכול להפעיל",
      "ממומן שמגיע לאנשים שכבר מכירים אתכם",
    ],
  },
  {
    lines: ["שיווק", "בדוא״ל"],
    title: "שיווק בדוא״ל",
    summary: "הופכים את הרשימה שכבר יש לכם לערוץ הרווחי ביותר.",
    intro:
      "דוא״ל הוא הערוץ היחיד שבו הקשר עם הלקוח שייך לכם במלואו. אנחנו מתכננים תוכניות מחזור חיים שממשיכות להרוויח הרבה אחרי שנבנו, ושומרים תוך כדי על יכולת המסירה.",
    deliverables: [
      { title: "מיפוי מחזור חיים", body: "כל שלב מהמגע הראשון ועד להחזרת לקוח ממופה, יחד עם המסרים שכל שלב צריך." },
      { title: "בניית אוטומציות", body: "מסעות קבלת פנים, טיפוח, נטישה והחזרה נבנים ונבדקים בפלטפורמה שלכם." },
      { title: "הפקת קמפיינים", body: "דיוורים מעוצבים, כתובים ונבדקים בקצב שהקהל שלכם יכול לסמוך עליו." },
      { title: "שמירה על מסירה", body: "אימות, ניקיון רשימות וניטור מוניטין כדי שהדואר שלכם יגיע לתיבה." },
    ],
    outcomes: [
      "הכנסה לנרשם נמדדת ועולה",
      "אוטומציות שמרוויחות גם כשאתם ישנים",
      "מיקום בתיבת הדואר שאפשר באמת לאמת",
    ],
  },
  {
    lines: ["יצירת", "תוכן"],
    title: "יצירת תוכן",
    summary: "מפרסמים עבודה שראויה לדירוג, לשיתוף ולציטוט.",
    intro:
      "רוב התוכן נכשל כי אף אחד לא החליט למי הוא מיועד. אנחנו מתחילים מהשאלה שהלקוח שלכם באמת שואל, ואז מפיקים את הפריט שעונה עליה טוב יותר מכל מה שמדורג היום.",
    deliverables: [
      { title: "אסטרטגיה עריכתית", body: "נושאים, פורמטים וקצב שנבחרים מול ביקוש בחיפוש ומול התנגדויות מכירה." },
      { title: "כתיבה ועריכה", body: "מאמרים ארוכים, טקסטים לדפי נחיתה ולעמודי מוצר בכתיבת מומחים שחוקרים את התחום שלכם." },
      { title: "עיצוב והפקה", body: "תרשימים, תמונות ועימוד שהופכים פריט ארוך לקריא באמת." },
      { title: "הפצה", body: "תוכנית לאן כל פריט הולך אחרי הפרסום, כדי שעבודה טובה לא תישאר ליד המקרה." },
    ],
    outcomes: [
      "עמודים שמדורגים וממשיכים לדרג",
      "חומרים שצוות המכירות באמת שולח ללקוחות",
      "ספרייה שמצטברת במקום להתיישן",
    ],
  },
  {
    lines: ["אנליטיקה", "ומדידה"],
    title: "אנליטיקה ומדידה",
    summary: "מודדים מה קרה, כדי שההחלטה הבאה לא תהיה ניחוש.",
    intro:
      "שיווק שאי אפשר למדוד אי אפשר להגן עליו. אנחנו בונים קודם את שכבת המדידה, כך שכל ערוץ אחר שאנחנו מפעילים מדווח למספרים שמחלקת הכספים שלכם מכירה.",
    deliverables: [
      { title: "תוכנית מדידה", body: "הגדרות מוסכמות לכל אירוע והמרה, מתועדות לפני שנכתב תג אחד." },
      { title: "הטמעה", body: "GA4, תיוג בצד השרת ואינטגרציה ל‑CRM נבנים ומאומתים מקצה לקצה." },
      { title: "דשבורדים", body: "תצוגה אחת לכל קהל — הנהלה, שיווק וערוץ — מתרעננת אוטומטית." },
      { title: "מודל ייחוס", body: "תמונה מציאותית של נקודות המגע שתרמו, עם הצגה מפורשת של ההנחות." },
    ],
    outcomes: [
      "מספרים מדווחים שמתיישבים עם ה‑CRM",
      "החלטות מהירות יותר, כי אף אחד לא מתווכח על הנתונים",
      "שכבת מדידה ששורדת מעבר לכל קמפיין בודד",
    ],
  },
];

export const SERVICE_COPY: Record<Lang, ServiceCopy[]> = { en, he };
