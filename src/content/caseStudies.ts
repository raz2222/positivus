import type { Lang } from "@/i18n/translations";

export const CASE_SLUGS = [
  "local-restaurant-ppc",
  "b2b-software-seo",
  "national-retail-social",
  "fintech-lifecycle-email",
  "marketplace-content-engine",
  "healthcare-analytics-rebuild",
] as const;

export type CaseSlug = (typeof CASE_SLUGS)[number];

export interface CaseCopy {
  client: string;
  industry: string;
  service: string;
  summary: string;
  challenge: string;
  approach: string[];
  results: { value: string; label: string }[];
  quote: { text: string; author: string; role: string };
}

const en: CaseCopy[] = [
  {
    client: "Mesa & Co.",
    industry: "Hospitality",
    service: "Pay-per-click advertising",
    summary:
      "For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.",
    challenge:
      "Mesa & Co. was spending on broad-match search terms that filled the top of the funnel with people looking for recipes rather than reservations. Covers were flat despite a rising ad bill.",
    approach: [
      "Rebuilt the account around booking intent and dropped every informational keyword.",
      "Split campaigns by service area so budget followed the postcodes that actually converted.",
      "Rewrote landing pages to put the reservation widget above the fold on mobile.",
      "Connected the booking system to conversion tracking so spend could be judged on covers, not clicks.",
    ],
    results: [
      { value: "+50%", label: "Website traffic" },
      { value: "+25%", label: "Sales" },
      { value: "-38%", label: "Cost per booking" },
    ],
    quote: {
      text: "We had been told our ads were working for two years. Within a month Positivus showed us which half was wasted, and the other half got better.",
      author: "Marta Ruiz",
      role: "Owner, Mesa & Co.",
    },
  },
  {
    client: "Northwind Systems",
    industry: "B2B software",
    service: "Search engine optimization",
    summary:
      "For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.",
    challenge:
      "Northwind had a large blog that ranked for nothing commercial. Their product pages were thin, slow, and invisible for the terms their sales team heard on every call.",
    approach: [
      "Audited and consolidated 340 overlapping blog posts down to 90 canonical pages.",
      "Mapped each product page to the exact query buyers used, and rewrote them to match.",
      "Fixed render-blocking scripts that were costing two seconds on first load.",
      "Earned coverage in four industry publications to establish topical authority.",
    ],
    results: [
      { value: "+200%", label: "Organic traffic" },
      { value: "14", label: "First-page keywords" },
      { value: "+61%", label: "Organic pipeline" },
    ],
    quote: {
      text: "They deleted three quarters of our content and our traffic tripled. That took some convincing, and they were right.",
      author: "Alicia Warren",
      role: "Head of Growth, Northwind",
    },
  },
  {
    client: "Halden Retail Group",
    industry: "Retail",
    service: "Social media marketing",
    summary:
      "For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.",
    challenge:
      "Halden posted daily across five platforms with almost no engagement. Content was produced centrally and felt like it, while regional stores had audiences nobody was serving.",
    approach: [
      "Cut from five platforms to two and tripled the production budget on each.",
      "Built a regional content template so individual stores could contribute within brand.",
      "Turned the three best-performing organic posts each month into paid campaigns.",
      "Set up a shoppable feed so discovery and checkout stopped being separate journeys.",
    ],
    results: [
      { value: "+25%", label: "Followers" },
      { value: "+20%", label: "Online sales" },
      { value: "4.1x", label: "Return on ad spend" },
    ],
    quote: {
      text: "Doing less on fewer channels was the advice we did not want and absolutely needed.",
      author: "Tom Aldridge",
      role: "Brand Director, Halden",
    },
  },
  {
    client: "Kestrel Pay",
    industry: "Fintech",
    service: "Email marketing",
    summary:
      "A lifecycle email programme that lifted activation by 34% and cut first-90-day churn by nearly a fifth.",
    challenge:
      "Kestrel acquired users efficiently but lost them in week one. There was a single welcome email, no onboarding sequence and no re-engagement of dormant accounts.",
    approach: [
      "Mapped the activation moment to a measurable in-product event.",
      "Built a seven-message onboarding flow triggered by behaviour rather than time.",
      "Added a dormancy flow that reached accounts before they went cold, not after.",
      "Fixed authentication and list hygiene to recover inbox placement.",
    ],
    results: [
      { value: "+34%", label: "Activation rate" },
      { value: "-19%", label: "90-day churn" },
      { value: "99.1%", label: "Inbox placement" },
    ],
    quote: {
      text: "Our onboarding emails now do the work an entire success hire was going to do.",
      author: "Priya Nandakumar",
      role: "VP Product, Kestrel Pay",
    },
  },
  {
    client: "Brightpath Labs",
    industry: "Marketplace",
    service: "Content creation",
    summary:
      "An editorial engine that took a marketplace from zero organic presence to 120,000 monthly readers in eleven months.",
    challenge:
      "Brightpath had no content function and no organic acquisition. Every new customer came from paid, and the cost of that was rising every quarter.",
    approach: [
      "Chose eight topic clusters where buyer intent and search demand overlapped.",
      "Hired and briefed specialist writers with real experience in the vertical.",
      "Published on a fixed weekly cadence for eleven months without missing a slot.",
      "Rewrote and republished underperforming pieces quarterly instead of abandoning them.",
    ],
    results: [
      { value: "120k", label: "Monthly readers" },
      { value: "-44%", label: "Blended acquisition cost" },
      { value: "8", label: "Topic clusters ranking" },
    ],
    quote: {
      text: "Content was the line item we kept postponing. It is now our cheapest source of customers.",
      author: "Daniel Okoye",
      role: "Founder, Brightpath Labs",
    },
  },
  {
    client: "Ardenne Health",
    industry: "Healthcare",
    service: "Analytics and tracking",
    summary:
      "A measurement rebuild that reconciled marketing reporting with finance for the first time in the company's history.",
    challenge:
      "Three teams reported three different conversion numbers. Nobody trusted the dashboard, so budget decisions were made on instinct and seniority.",
    approach: [
      "Ran a definitions workshop and documented every event before touching a tag.",
      "Replaced client-side tracking with a server-side implementation resistant to blockers.",
      "Integrated the CRM so marketing-reported leads could be matched to closed revenue.",
      "Built three dashboards — executive, marketing, channel — from one source of truth.",
    ],
    results: [
      { value: "1", label: "Source of truth" },
      { value: "±2%", label: "Variance vs finance" },
      { value: "-60%", label: "Time spent reporting" },
    ],
    quote: {
      text: "The arguments about whose number was right simply stopped. That alone paid for the project.",
      author: "Dr. Helen Marsh",
      role: "Commercial Director, Ardenne",
    },
  },
];

const he: CaseCopy[] = [
  {
    client: "מסה אנד קו",
    industry: "אירוח",
    service: "פרסום ממומן בתשלום לקליק",
    summary:
      "עבור מסעדה מקומית הפעלנו קמפיין ממומן ממוקד שהוביל לעלייה של 50% בתנועה לאתר ולגידול של 25% במכירות.",
    challenge:
      "מסה אנד קו הוציאה כסף על מילות מפתח רחבות שמילאו את ראש המשפך באנשים שחיפשו מתכונים ולא הזמנת שולחן. מספר הסועדים נותר קבוע בזמן שחשבון הפרסום טיפס.",
    approach: [
      "בנינו מחדש את החשבון סביב כוונת הזמנה והורדנו כל מילת מפתח אינפורמטיבית.",
      "פיצלנו קמפיינים לפי אזור שירות כדי שהתקציב ילך לאזורים שבאמת המירו.",
      "כתבנו מחדש את דפי הנחיתה כך שרכיב ההזמנה יופיע בראש המסך בנייד.",
      "חיברנו את מערכת ההזמנות למדידת המרות כדי שאפשר יהיה לשפוט תקציב לפי סועדים ולא לפי קליקים.",
    ],
    results: [
      { value: "+50%", label: "תנועה לאתר" },
      { value: "+25%", label: "מכירות" },
      { value: "-38%", label: "עלות להזמנה" },
    ],
    quote: {
      text: "במשך שנתיים אמרו לנו שהמודעות שלנו עובדות. תוך חודש פוזיטיבוס הראו לנו איזה חצי מבוזבז, והחצי השני נעשה טוב יותר.",
      author: "מרתה רואיס",
      role: "בעלים, מסה אנד קו",
    },
  },
  {
    client: "נורת׳ווינד סיסטמס",
    industry: "תוכנה לעסקים",
    service: "קידום אתרים אורגני",
    summary:
      "עבור חברת תוכנה בתחום ה‑B2B בנינו אסטרטגיית קידום אורגני שהביאה לדירוג בעמוד הראשון במילות מפתח מרכזיות ולעלייה של 200% בתנועה האורגנית.",
    challenge:
      "לנורת׳ווינד היה בלוג גדול שלא דורג לשום מילה מסחרית. עמודי המוצר היו דלים, איטיים ובלתי נראים במילים שצוות המכירות שמע בכל שיחה.",
    approach: [
      "ביצענו אודיט ואיחדנו 340 פוסטים חופפים ל‑90 עמודים קנוניים.",
      "מיפינו כל עמוד מוצר לשאילתה המדויקת שהקונים משתמשים בה, וכתבנו אותם מחדש בהתאם.",
      "תיקנו סקריפטים חוסמי רינדור שעלו שתי שניות בטעינה הראשונה.",
      "השגנו סיקור בארבעה פרסומים מקצועיים כדי לבסס סמכות בתחום.",
    ],
    results: [
      { value: "+200%", label: "תנועה אורגנית" },
      { value: "14", label: "מילות מפתח בעמוד ראשון" },
      { value: "+61%", label: "צנרת אורגנית" },
    ],
    quote: {
      text: "הם מחקו שלושה רבעים מהתוכן שלנו והתנועה שולשה. זה דרש שכנוע, והם צדקו.",
      author: "אלישיה וורן",
      role: "סמנכ״לית צמיחה, נורת׳ווינד",
    },
  },
  {
    client: "קבוצת הולדן קמעונאות",
    industry: "קמעונאות",
    service: "שיווק ברשתות החברתיות",
    summary:
      "עבור רשת קמעונאית ארצית יצרנו קמפיין שיווק ברשתות החברתיות שהגדיל את מספר העוקבים ב‑25% והוביל לעלייה של 20% במכירות אונליין.",
    challenge:
      "הולדן פרסמה מדי יום בחמש פלטפורמות כמעט בלי מעורבות. התוכן הופק במרכז וזה הורגש, בזמן שלחנויות האזוריות היו קהלים שאיש לא שירת.",
    approach: [
      "צמצמנו מחמש פלטפורמות לשתיים ושילשנו את תקציב ההפקה בכל אחת.",
      "בנינו תבנית תוכן אזורית כדי שחנויות בודדות יוכלו לתרום בתוך גבולות המותג.",
      "הפכנו מדי חודש את שלושת הפוסטים האורגניים המובילים לקמפיינים ממומנים.",
      "הקמנו פיד רכישה כדי שגילוי ורכישה יפסיקו להיות שני מסעות נפרדים.",
    ],
    results: [
      { value: "+25%", label: "עוקבים" },
      { value: "+20%", label: "מכירות אונליין" },
      { value: "4.1x", label: "החזר על הוצאת פרסום" },
    ],
    quote: {
      text: "לעשות פחות בפחות ערוצים הייתה העצה שלא רצינו ובהחלט הייתה נחוצה.",
      author: "טום אלדריג׳",
      role: "מנהל מותג, הולדן",
    },
  },
  {
    client: "קסטרל פיי",
    industry: "פינטק",
    service: "שיווק בדוא״ל",
    summary:
      "תוכנית דוא״ל למחזור חיים שהעלתה את שיעור ההפעלה ב‑34% וקיצצה כמעט חמישית מהנטישה ב‑90 הימים הראשונים.",
    challenge:
      "קסטרל גייסה משתמשים ביעילות אבל איבדה אותם כבר בשבוע הראשון. היה מייל קבלת פנים אחד, בלי רצף הטמעה ובלי החזרה של חשבונות רדומים.",
    approach: [
      "מיפינו את רגע ההפעלה לאירוע מדיד בתוך המוצר.",
      "בנינו רצף הטמעה של שבעה מסרים שמופעל לפי התנהגות ולא לפי זמן.",
      "הוספנו מסע רדימות שמגיע לחשבונות לפני שהם מתקררים, לא אחרי.",
      "תיקנו אימות וניקיון רשימות כדי לשקם את המיקום בתיבת הדואר.",
    ],
    results: [
      { value: "+34%", label: "שיעור הפעלה" },
      { value: "-19%", label: "נטישה ב‑90 יום" },
      { value: "99.1%", label: "הגעה לתיבה" },
    ],
    quote: {
      text: "מיילי ההטמעה שלנו עושים היום את העבודה שגיוס שלם של איש הצלחת לקוח היה אמור לעשות.",
      author: "פריה ננדקומאר",
      role: "סמנכ״לית מוצר, קסטרל פיי",
    },
  },
  {
    client: "בריטפאת׳ לאבס",
    industry: "זירת מסחר",
    service: "יצירת תוכן",
    summary:
      "מנוע עריכתי שהביא זירת מסחר מאפס נוכחות אורגנית ל‑120,000 קוראים בחודש תוך אחד־עשר חודשים.",
    challenge:
      "לבריטפאת׳ לא היה מערך תוכן ולא רכישה אורגנית. כל לקוח חדש הגיע מפרסום ממומן, והעלות של זה עלתה בכל רבעון.",
    approach: [
      "בחרנו שמונה אשכולות נושא שבהם כוונת קונים וביקוש בחיפוש נפגשים.",
      "גייסנו ותדרכנו כותבים מומחים עם ניסיון אמיתי בתחום.",
      "פרסמנו בקצב שבועי קבוע במשך אחד־עשר חודשים בלי לפספס מועד.",
      "כתבנו מחדש ופרסמנו שוב פריטים חלשים מדי רבעון במקום לנטוש אותם.",
    ],
    results: [
      { value: "120k", label: "קוראים בחודש" },
      { value: "-44%", label: "עלות רכישה משוקללת" },
      { value: "8", label: "אשכולות נושא מדורגים" },
    ],
    quote: {
      text: "תוכן היה הסעיף שכל הזמן דחינו. היום הוא מקור הלקוחות הזול ביותר שלנו.",
      author: "דניאל אוקויה",
      role: "מייסד, בריטפאת׳ לאבס",
    },
  },
  {
    client: "ארדן הלת׳",
    industry: "בריאות",
    service: "אנליטיקה ומדידה",
    summary:
      "בנייה מחדש של המדידה שיישבה לראשונה בתולדות החברה בין דיווח השיווק לדיווח הכספים.",
    challenge:
      "שלושה צוותים דיווחו שלושה מספרי המרה שונים. איש לא סמך על הדשבורד, ולכן החלטות תקציב התקבלו לפי תחושה וותק.",
    approach: [
      "הרצנו סדנת הגדרות ותיעדנו כל אירוע לפני שנגענו בתג אחד.",
      "החלפנו מדידה בצד הלקוח בהטמעה בצד השרת שעמידה בפני חוסמים.",
      "חיברנו את ה‑CRM כדי שאפשר יהיה להתאים לידים מדווחים להכנסה שנסגרה.",
      "בנינו שלושה דשבורדים — הנהלה, שיווק וערוץ — ממקור אמת אחד.",
    ],
    results: [
      { value: "1", label: "מקור אמת" },
      { value: "±2%", label: "סטייה מול הכספים" },
      { value: "-60%", label: "זמן שמושקע בדיווח" },
    ],
    quote: {
      text: "הוויכוחים על מי צודק במספרים פשוט נפסקו. זה לבדו החזיר את עלות הפרויקט.",
      author: "ד״ר הלן מארש",
      role: "מנהלת מסחרית, ארדן",
    },
  },
];

export const CASE_COPY: Record<Lang, CaseCopy[]> = { en, he };
