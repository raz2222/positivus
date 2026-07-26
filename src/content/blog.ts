import type { Lang } from "@/i18n/translations";

export const POST_SLUGS = [
  "seo-is-not-a-project",
  "stop-reporting-impressions",
  "the-only-ppc-metric",
  "content-that-compounds",
  "server-side-tracking-explained",
  "choosing-fewer-channels",
] as const;

export type PostSlug = (typeof POST_SLUGS)[number];

/** Shared, language-independent metadata. */
export const POST_META: {
  slug: PostSlug;
  date: string;
  readingMinutes: number;
  author: string;
}[] = [
  { slug: "seo-is-not-a-project", date: "2025-11-18", readingMinutes: 6, author: "Michael Brown" },
  { slug: "stop-reporting-impressions", date: "2025-10-30", readingMinutes: 5, author: "Jane Doe" },
  { slug: "the-only-ppc-metric", date: "2025-10-07", readingMinutes: 4, author: "Emily Johnson" },
  { slug: "content-that-compounds", date: "2025-09-22", readingMinutes: 7, author: "Sarah Kim" },
  { slug: "server-side-tracking-explained", date: "2025-09-03", readingMinutes: 8, author: "John Smith" },
  { slug: "choosing-fewer-channels", date: "2025-08-14", readingMinutes: 5, author: "Brian Williams" },
];

export interface PostCopy {
  title: string;
  category: string;
  excerpt: string;
  /** Body sections; a heading followed by one or more paragraphs. */
  sections: { heading: string; paragraphs: string[] }[];
}

const en: PostCopy[] = [
  {
    title: "SEO is not a project, it is a maintenance habit",
    category: "SEO",
    excerpt:
      "Treating search as a one-off build is why most sites peak six months after launch and then quietly decline.",
    sections: [
      {
        heading: "The launch trap",
        paragraphs: [
          "Most organisations buy SEO the way they buy a website: a defined scope, a delivery date, an invoice, and then silence. For about two quarters this looks like it works. Rankings climb, traffic rises, and everyone concludes the project was a success.",
          "Then competitors publish. Search intent shifts. A framework upgrade changes how pages render. None of these are dramatic events, but together they erode a position that took months to build.",
        ],
      },
      {
        heading: "What maintenance actually means",
        paragraphs: [
          "Maintenance is not writing a blog post every week. It is checking, monthly, whether the pages that earn you money still answer the question people are asking, and whether they still load quickly enough to be worth serving.",
          "In practice that is four recurring jobs: monitor index coverage, refresh pages whose rankings slipped, retire pages that never earned their keep, and keep the internal link graph pointing at what matters commercially.",
        ],
      },
      {
        heading: "A reasonable cadence",
        paragraphs: [
          "Weekly: check for crawl errors and sudden ranking drops. Monthly: refresh the three pages with the steepest decline. Quarterly: audit the whole content library and cut what is not working.",
          "That is a few days of work a month. It is dramatically cheaper than rebuilding a position you already had.",
        ],
      },
    ],
  },
  {
    title: "Stop reporting impressions to people who care about revenue",
    category: "Analytics",
    excerpt:
      "If your monthly report leads with reach, you are training your leadership to ignore marketing.",
    sections: [
      {
        heading: "The credibility problem",
        paragraphs: [
          "Impressions are real, measurable and almost entirely useless to a finance director. Reporting them as a headline signals that you either cannot measure anything better, or would rather not.",
          "The cost of this is not one awkward meeting. It is that marketing becomes the department whose numbers nobody checks, which means the budget becomes the one nobody defends.",
        ],
      },
      {
        heading: "Report on the chain, not the top of it",
        paragraphs: [
          "A useful report follows one chain: spend, qualified leads, opportunities, closed revenue. Every number should be traceable to a system that someone outside marketing already trusts — usually the CRM.",
          "Keep impressions and reach. Put them in an appendix, where they belong, as diagnostics for why the numbers above moved.",
        ],
      },
      {
        heading: "The reconciliation test",
        paragraphs: [
          "Once a quarter, sit with finance and compare your reported conversions against their recognised revenue. If the two are more than a few percent apart, fix the tracking before you spend another month reporting.",
          "Teams that pass this test get their budgets approved faster, because nobody has to take the numbers on faith.",
        ],
      },
    ],
  },
  {
    title: "The only PPC metric that survives contact with the CFO",
    category: "Paid media",
    excerpt:
      "Click-through rate is a diagnostic. Cost per qualified lead is the number that decides whether you keep the budget.",
    sections: [
      {
        heading: "Why CTR misleads",
        paragraphs: [
          "A high click-through rate means your ad matched the query. It says nothing about whether the person clicking can buy, will buy, or is worth the cost of the click.",
          "We routinely find accounts where the highest-CTR campaign is also the least profitable, because it attracts researchers rather than purchasers.",
        ],
      },
      {
        heading: "Defining qualified",
        paragraphs: [
          "Qualified has to mean something specific and agreed with sales before the campaign launches. Usually it is a lead that meets firmographic criteria and takes one meaningful action.",
          "Write the definition down. Put it in the tracking plan. Anything looser and you will end up optimising toward form fills from students and competitors.",
        ],
      },
      {
        heading: "Using it to make decisions",
        paragraphs: [
          "Once cost per qualified lead is trustworthy, budget decisions get simple: scale anything below target, investigate anything near it, stop anything above it for two consecutive months.",
          "That is a policy you can hand to someone else to run, which is the real test of a good metric.",
        ],
      },
    ],
  },
  {
    title: "Content that compounds versus content that expires",
    category: "Content",
    excerpt:
      "Two pieces can cost the same to produce and differ by an order of magnitude in what they return.",
    sections: [
      {
        heading: "The difference",
        paragraphs: [
          "Expiring content is tied to a moment: a product launch, a conference, a trend. It performs for two weeks and then does nothing forever.",
          "Compounding content answers a question people will still be asking in three years. It earns links slowly, climbs steadily, and gets more valuable the longer it exists.",
        ],
      },
      {
        heading: "How to tell them apart before you commission",
        paragraphs: [
          "Ask one question: will someone search for this next year? If the answer depends on a date, a version number or a news cycle, it is expiring content. Publish it if you have a reason, but do not count it as an investment.",
          "The healthiest ratio we see is roughly three compounding pieces for every expiring one.",
        ],
      },
      {
        heading: "Maintaining the compounding half",
        paragraphs: [
          "Compounding content still decays if ignored. Revisit each piece annually: update the examples, replace the dead links, and check that the advice still holds.",
          "An updated three-year-old article almost always outperforms a new one on the same topic, because it has history the new one cannot buy.",
        ],
      },
    ],
  },
  {
    title: "Server-side tracking, explained without the jargon",
    category: "Analytics",
    excerpt:
      "What it actually is, what it fixes, and the three things it will not solve for you.",
    sections: [
      {
        heading: "What it is",
        paragraphs: [
          "Ordinarily, tracking runs in the visitor's browser: a script fires and sends data straight to the analytics platform. Server-side tracking moves that step onto a server you control, which then forwards the data.",
          "The visitor's browser talks to your server. Your server talks to the platforms. That is the whole idea.",
        ],
      },
      {
        heading: "What it fixes",
        paragraphs: [
          "It substantially reduces data loss from ad blockers and browser privacy restrictions, because the requests are first-party. It also gives you a single place to clean and enrich data before it reaches any platform, and it moves heavy scripts off the page, which usually improves load time.",
        ],
      },
      {
        heading: "What it will not fix",
        paragraphs: [
          "It does not create consent where none was given, and it does not exempt you from privacy law — if anything it makes your obligations more explicit, because you are now the one holding the data.",
          "It also will not rescue a bad measurement plan. If your event definitions are vague, server-side tracking will collect vague data more reliably.",
        ],
      },
    ],
  },
  {
    title: "Why we tell most clients to use fewer channels",
    category: "Strategy",
    excerpt:
      "Spreading a fixed budget across five platforms usually produces five underfunded failures.",
    sections: [
      {
        heading: "The arithmetic",
        paragraphs: [
          "Every channel has a threshold below which it cannot work: enough spend to exit the learning phase, enough content to be credible, enough attention to iterate. Split a modest budget five ways and you clear that threshold nowhere.",
          "Concentrate the same money on two channels and both have a real chance of paying back.",
        ],
      },
      {
        heading: "Choosing which to keep",
        paragraphs: [
          "Pick on evidence, not fashion. Which channel already produces your cheapest qualified lead? Where does your audience demonstrably spend attention? Which do you have the internal capability to feed?",
          "If a channel fails all three tests, it is not a gap in your strategy — it is a distraction from it.",
        ],
      },
      {
        heading: "Revisiting the decision",
        paragraphs: [
          "This is not permanent. Once two channels are producing reliably and the budget has grown, adding a third is a reasonable next step.",
          "The mistake is starting with five and hoping one works out.",
        ],
      },
    ],
  },
];

const he: PostCopy[] = [
  {
    title: "קידום אורגני הוא לא פרויקט, הוא הרגל תחזוקה",
    category: "קידום אורגני",
    excerpt:
      "היחס לחיפוש כאל בנייה חד־פעמית הוא הסיבה שרוב האתרים מגיעים לשיא חצי שנה אחרי ההשקה ואז דועכים בשקט.",
    sections: [
      {
        heading: "מלכודת ההשקה",
        paragraphs: [
          "רוב הארגונים קונים קידום אורגני כמו שהם קונים אתר: היקף מוגדר, תאריך אספקה, חשבונית, ואז שקט. במשך כשני רבעונים זה נראה כאילו זה עובד. הדירוגים עולים, התנועה גדלה, וכולם מסיקים שהפרויקט הצליח.",
          "ואז המתחרים מפרסמים. כוונת החיפוש משתנה. שדרוג טכנולוגי משנה את אופן הרינדור של העמודים. אף אחד מהאירועים האלה אינו דרמטי, אבל יחד הם שוחקים עמדה שנבנתה חודשים.",
        ],
      },
      {
        heading: "מה זו תחזוקה בפועל",
        paragraphs: [
          "תחזוקה היא לא כתיבת פוסט בשבוע. היא בדיקה חודשית האם העמודים שמכניסים לכם כסף עדיין עונים על השאלה שאנשים שואלים, והאם הם עדיין נטענים מספיק מהר כדי להיות שווים הגשה.",
          "בפועל אלה ארבע משימות חוזרות: לנטר כיסוי אינדקס, לרענן עמודים שהדירוג שלהם ירד, להוציא משימוש עמודים שמעולם לא הצדיקו את עצמם, ולשמור שגרף הקישורים הפנימי מצביע על מה שחשוב מסחרית.",
        ],
      },
      {
        heading: "קצב סביר",
        paragraphs: [
          "שבועי: בדיקת שגיאות סריקה וירידות דירוג פתאומיות. חודשי: רענון שלושת העמודים עם הירידה החדה ביותר. רבעוני: אודיט של כל ספריית התוכן וגזירה של מה שלא עובד.",
          "אלה כמה ימי עבודה בחודש. זה זול בהרבה מבנייה מחדש של עמדה שכבר הייתה לכם.",
        ],
      },
    ],
  },
  {
    title: "תפסיקו לדווח על חשיפות לאנשים שאכפת להם מהכנסות",
    category: "אנליטיקה",
    excerpt:
      "אם הדוח החודשי שלכם נפתח בחשיפות, אתם מאמנים את ההנהלה להתעלם מהשיווק.",
    sections: [
      {
        heading: "בעיית האמינות",
        paragraphs: [
          "חשיפות הן נתון אמיתי, מדיד וכמעט חסר תועלת עבור סמנכ״ל כספים. דיווח עליהן ככותרת מסמן שאתם או לא יכולים למדוד משהו טוב יותר, או מעדיפים שלא.",
          "המחיר הוא לא פגישה מביכה אחת. המחיר הוא שהשיווק הופך למחלקה שאף אחד לא בודק את המספרים שלה, ולכן התקציב שלה הופך לזה שאף אחד לא מגן עליו.",
        ],
      },
      {
        heading: "דווחו על השרשרת, לא על ראשה",
        paragraphs: [
          "דוח מועיל עוקב אחרי שרשרת אחת: הוצאה, לידים מוסמכים, הזדמנויות, הכנסה שנסגרה. כל מספר צריך להיות ניתן למעקב עד למערכת שמישהו מחוץ לשיווק כבר סומך עליה — בדרך כלל ה‑CRM.",
          "השאירו את החשיפות. שימו אותן בנספח, במקום שלהן, ככלי אבחון לשאלה למה המספרים שלמעלה זזו.",
        ],
      },
      {
        heading: "מבחן ההתאמה",
        paragraphs: [
          "פעם ברבעון שבו עם הכספים והשוו את ההמרות המדווחות שלכם להכנסה שהם מכירים בה. אם הפער גדול מאחוזים בודדים, תקנו את המדידה לפני שתדווחו עוד חודש.",
          "צוותים שעוברים את המבחן הזה מקבלים אישור תקציב מהר יותר, כי אף אחד לא צריך לקחת את המספרים באמונה.",
        ],
      },
    ],
  },
  {
    title: "המדד היחיד בפרסום ממומן ששורד מפגש עם סמנכ״ל הכספים",
    category: "מדיה ממומנת",
    excerpt:
      "שיעור הקלקה הוא כלי אבחון. עלות לליד מוסמך היא המספר שקובע אם התקציב נשאר אצלכם.",
    sections: [
      {
        heading: "למה שיעור הקלקה מטעה",
        paragraphs: [
          "שיעור הקלקה גבוה אומר שהמודעה שלכם תאמה את השאילתה. הוא לא אומר דבר על כך שמי שהקליק יכול לקנות, יקנה, או שווה את עלות הקליק.",
          "אנחנו נתקלים באופן קבוע בחשבונות שבהם הקמפיין עם שיעור ההקלקה הגבוה ביותר הוא גם הרווחי הפחות, כי הוא מושך חוקרים ולא קונים.",
        ],
      },
      {
        heading: "להגדיר מהו מוסמך",
        paragraphs: [
          "״מוסמך״ חייב להיות משהו ספציפי ומוסכם עם המכירות לפני שהקמפיין עולה לאוויר. בדרך כלל זה ליד שעומד בקריטריונים ארגוניים ומבצע פעולה משמעותית אחת.",
          "כתבו את ההגדרה. שימו אותה בתוכנית המדידה. כל דבר רופף מזה יוביל לאופטימיזציה לטופסי סטודנטים ומתחרים.",
        ],
      },
      {
        heading: "איך מקבלים בעזרתו החלטות",
        paragraphs: [
          "ברגע שעלות לליד מוסמך אמינה, החלטות התקציב נעשות פשוטות: הרחיבו כל מה שמתחת ליעד, בדקו כל מה שקרוב אליו, עצרו כל מה שמעליו במשך חודשיים רצופים.",
          "זו מדיניות שאפשר למסור למישהו אחר להריץ, וזה המבחן האמיתי של מדד טוב.",
        ],
      },
    ],
  },
  {
    title: "תוכן שמצטבר מול תוכן שפג תוקפו",
    category: "תוכן",
    excerpt:
      "שני פריטים יכולים לעלות אותו דבר בהפקה ולהיבדל בסדר גודל שלם בתשואה.",
    sections: [
      {
        heading: "ההבדל",
        paragraphs: [
          "תוכן שפג תוקפו קשור לרגע: השקת מוצר, כנס, טרנד. הוא מתפקד שבועיים ואז לא עושה כלום לנצח.",
          "תוכן מצטבר עונה על שאלה שאנשים עדיין ישאלו בעוד שלוש שנים. הוא צובר קישורים לאט, מטפס בהתמדה, ונעשה בעל ערך רב יותר ככל שהוא קיים זמן רב יותר.",
        ],
      },
      {
        heading: "איך מבחינים ביניהם לפני ההזמנה",
        paragraphs: [
          "שאלו שאלה אחת: האם מישהו יחפש את זה בשנה הבאה? אם התשובה תלויה בתאריך, במספר גרסה או במחזור חדשותי — זה תוכן שפג תוקפו. פרסמו אותו אם יש סיבה, אבל אל תספרו אותו כהשקעה.",
          "היחס הבריא ביותר שאנחנו רואים הוא בערך שלושה פריטים מצטברים לכל פריט מתכלה.",
        ],
      },
      {
        heading: "תחזוקת החלק המצטבר",
        paragraphs: [
          "גם תוכן מצטבר נשחק אם מזניחים אותו. חזרו לכל פריט מדי שנה: עדכנו את הדוגמאות, החליפו קישורים מתים, ובדקו שהעצה עדיין תקפה.",
          "מאמר בן שלוש שנים שעודכן כמעט תמיד יביס מאמר חדש באותו נושא, כי יש לו היסטוריה שהחדש לא יכול לקנות.",
        ],
      },
    ],
  },
  {
    title: "מדידה בצד השרת, בלי ז׳רגון",
    category: "אנליטיקה",
    excerpt: "מה זה בעצם, מה זה מתקן, ושלושה דברים שזה לא יפתור לכם.",
    sections: [
      {
        heading: "מה זה",
        paragraphs: [
          "בדרך כלל המדידה רצה בדפדפן של המבקר: סקריפט נורה ושולח נתונים ישירות לפלטפורמת האנליטיקה. מדידה בצד השרת מעבירה את השלב הזה לשרת שבשליטתכם, שמעביר את הנתונים הלאה.",
          "הדפדפן של המבקר מדבר עם השרת שלכם. השרת שלכם מדבר עם הפלטפורמות. זה כל הרעיון.",
        ],
      },
      {
        heading: "מה זה מתקן",
        paragraphs: [
          "זה מצמצם משמעותית אובדן נתונים מחוסמי פרסומות ומהגבלות פרטיות בדפדפן, כי הבקשות הן צד ראשון. זה גם נותן לכם מקום אחד לנקות ולהעשיר נתונים לפני שהם מגיעים לפלטפורמה כלשהי, ומוריד סקריפטים כבדים מהעמוד — מה שבדרך כלל משפר את זמן הטעינה.",
        ],
      },
      {
        heading: "מה זה לא יתקן",
        paragraphs: [
          "זה לא יוצר הסכמה במקום שבו לא ניתנה, וזה לא פוטר אתכם מדיני פרטיות — אם כבר, זה הופך את החובות שלכם למפורשות יותר, כי עכשיו אתם אלה שמחזיקים בנתונים.",
          "זה גם לא יציל תוכנית מדידה גרועה. אם הגדרות האירועים שלכם מעורפלות, מדידה בצד השרת פשוט תאסוף נתונים מעורפלים בצורה אמינה יותר.",
        ],
      },
    ],
  },
  {
    title: "למה אנחנו ממליצים לרוב הלקוחות על פחות ערוצים",
    category: "אסטרטגיה",
    excerpt:
      "פיזור תקציב קבוע על חמש פלטפורמות מייצר בדרך כלל חמישה כישלונות בתת־מימון.",
    sections: [
      {
        heading: "החשבון",
        paragraphs: [
          "לכל ערוץ יש סף שמתחתיו הוא פשוט לא יכול לעבוד: מספיק תקציב כדי לצאת משלב הלמידה, מספיק תוכן כדי להיות אמין, ומספיק תשומת לב כדי לבצע איטרציות. חלקו תקציב צנוע לחמישה חלקים ולא תעברו את הסף בשום מקום.",
          "רכזו את אותו כסף בשני ערוצים, ולשניהם יהיה סיכוי אמיתי להחזיר את ההשקעה.",
        ],
      },
      {
        heading: "איך בוחרים במה להישאר",
        paragraphs: [
          "בחרו לפי ראיות, לא לפי אופנה. איזה ערוץ כבר מייצר את הליד המוסמך הזול ביותר שלכם? איפה הקהל שלכם באמת משקיע תשומת לב? את איזה ערוץ יש לכם יכולת פנימית להזין?",
          "אם ערוץ נכשל בשלושת המבחנים, הוא לא פער באסטרטגיה שלכם — הוא הסחת דעת ממנה.",
        ],
      },
      {
        heading: "לחזור להחלטה",
        paragraphs: [
          "זה לא לצמיתות. ברגע ששני ערוצים מייצרים באופן עקבי והתקציב גדל, הוספת ערוץ שלישי היא צעד סביר.",
          "הטעות היא להתחיל מחמישה ולקוות שאחד יסתדר.",
        ],
      },
    ],
  },
];

export const POST_COPY: Record<Lang, PostCopy[]> = { en, he };
