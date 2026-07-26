import type { Lang } from "@/i18n/translations";

export interface PricingTier {
  name: string;
  price: string;
  period: string;
  tagline: string;
  features: string[];
  cta: string;
  /** The middle tier is emphasised, as in the Positivus card hierarchy. */
  featured?: boolean;
  badge?: string;
}

export interface PricingFaq {
  question: string;
  answer: string;
}

const en: { tiers: PricingTier[]; faqs: PricingFaq[] } = {
  tiers: [
    {
      name: "Starter",
      price: "$1,900",
      period: "/ month",
      tagline: "One channel, run properly, with reporting you can defend.",
      features: [
        "One channel (SEO, PPC or social)",
        "Monthly strategy call",
        "Conversion tracking setup",
        "Standard dashboard",
        "Email support, 2 business days",
      ],
      cta: "Start with one channel",
    },
    {
      name: "Growth",
      price: "$4,500",
      period: "/ month",
      tagline: "The full acquisition stack for teams ready to compound.",
      featured: true,
      badge: "Most popular",
      features: [
        "Up to three channels",
        "Fortnightly strategy calls",
        "Server-side tracking and CRM integration",
        "Custom dashboards per audience",
        "Content production included",
        "Shared Slack channel",
      ],
      cta: "Book a growth call",
    },
    {
      name: "Scale",
      price: "Custom",
      period: "",
      tagline: "A senior embedded team for multi-market programmes.",
      features: [
        "Unlimited channels and markets",
        "Weekly working sessions",
        "Dedicated strategist and analyst",
        "Attribution modelling",
        "Quarterly board-ready reporting",
        "Priority support, same day",
      ],
      cta: "Talk to us",
    },
  ],
  faqs: [
    {
      question: "Is there a minimum commitment?",
      answer:
        "Three months on Starter and Growth, because nothing meaningful in search or content resolves faster than that. After the initial term both run month to month with 30 days' notice.",
    },
    {
      question: "Is ad spend included in the fee?",
      answer:
        "No. Fees cover our work only, and media budget is paid directly to the platforms. We will never mark up your ad spend or take a percentage of it.",
    },
    {
      question: "What happens in the first month?",
      answer:
        "Measurement first. We agree definitions, implement tracking and establish a baseline before we change anything, so improvements can actually be attributed.",
    },
    {
      question: "Can we change plans later?",
      answer:
        "Yes, in either direction, at the start of any billing month. Most clients begin on Starter and move to Growth once one channel is producing reliably.",
    },
    {
      question: "Who will we actually work with?",
      answer:
        "A named strategist and the specialists for your channels. The people in the pitch are the people on the account — we do not hand off after signing.",
    },
    {
      question: "Do you work with our in-house team?",
      answer:
        "Usually, yes. Our best results come from programmes where we own the strategy and execution and your team owns the product knowledge and approvals.",
    },
  ],
};

const he: { tiers: PricingTier[]; faqs: PricingFaq[] } = {
  tiers: [
    {
      name: "התחלה",
      price: "₪6,900",
      period: "/ לחודש",
      tagline: "ערוץ אחד, מנוהל כמו שצריך, עם דיווח שאפשר לעמוד מאחוריו.",
      features: [
        "ערוץ אחד (אורגני, ממומן או רשתות)",
        "שיחת אסטרטגיה חודשית",
        "הקמת מדידת המרות",
        "דשבורד סטנדרטי",
        "תמיכה בדוא״ל, עד 2 ימי עסקים",
      ],
      cta: "להתחיל עם ערוץ אחד",
    },
    {
      name: "צמיחה",
      price: "₪16,500",
      period: "/ לחודש",
      tagline: "מערך הרכישה המלא לצוותים שמוכנים לצבור תאוצה.",
      featured: true,
      badge: "הכי פופולרי",
      features: [
        "עד שלושה ערוצים",
        "שיחות אסטרטגיה דו‑שבועיות",
        "מדידה בצד השרת ואינטגרציה ל‑CRM",
        "דשבורדים מותאמים לכל קהל",
        "הפקת תוכן כלולה",
        "ערוץ סלאק משותף",
      ],
      cta: "לתיאום שיחת צמיחה",
    },
    {
      name: "סקייל",
      price: "בהתאמה",
      period: "",
      tagline: "צוות בכיר משובץ לתוכניות רב‑שוקיות.",
      features: [
        "ערוצים ושווקים ללא הגבלה",
        "פגישות עבודה שבועיות",
        "אסטרטג ואנליסט ייעודיים",
        "מודל ייחוס",
        "דיווח רבעוני ברמת דירקטוריון",
        "תמיכה בעדיפות, באותו יום",
      ],
      cta: "דברו איתנו",
    },
  ],
  faqs: [
    {
      question: "האם יש התחייבות מינימלית?",
      answer:
        "שלושה חודשים במסלולי התחלה וצמיחה, כי שום דבר משמעותי בחיפוש או בתוכן לא מתברר מהר מזה. אחרי התקופה הראשונית שני המסלולים ממשיכים מחודש לחודש עם הודעה של 30 יום.",
    },
    {
      question: "האם תקציב המדיה כלול במחיר?",
      answer:
        "לא. התשלום מכסה את העבודה שלנו בלבד, ותקציב המדיה משולם ישירות לפלטפורמות. אנחנו לעולם לא מוסיפים עמלה על תקציב הפרסום שלכם ולא לוקחים ממנו אחוזים.",
    },
    {
      question: "מה קורה בחודש הראשון?",
      answer:
        "קודם כול מדידה. אנחנו מסכימים על הגדרות, מטמיעים מעקב וקובעים נקודת ייחוס לפני שאנחנו משנים משהו, כדי שאפשר יהיה באמת לייחס שיפורים.",
    },
    {
      question: "אפשר להחליף מסלול בהמשך?",
      answer:
        "כן, לשני הכיוונים, בתחילת כל חודש חיוב. רוב הלקוחות מתחילים במסלול התחלה ועוברים לצמיחה ברגע שערוץ אחד מייצר באופן עקבי.",
    },
    {
      question: "עם מי נעבוד בפועל?",
      answer:
        "עם אסטרטג בשם מלא ועם המומחים לערוצים שלכם. האנשים שבפגישת ההיכרות הם האנשים שעל החשבון — אנחנו לא מעבירים אתכם הלאה אחרי החתימה.",
    },
    {
      question: "אתם עובדים מול הצוות הפנימי שלנו?",
      answer:
        "בדרך כלל כן. התוצאות הטובות ביותר מגיעות מתוכניות שבהן האסטרטגיה והביצוע אצלנו, וידע המוצר והאישורים אצלכם.",
    },
  ],
};

export const PRICING: Record<Lang, { tiers: PricingTier[]; faqs: PricingFaq[] }> = {
  en,
  he,
};
