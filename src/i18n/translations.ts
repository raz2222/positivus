export type Lang = "en" | "he";

export const LANGUAGES: { code: Lang; label: string; dir: "ltr" | "rtl" }[] = [
  { code: "en", label: "EN", dir: "ltr" },
  { code: "he", label: "עב", dir: "rtl" },
];

/**
 * Every string on the page lives here. English is the source of truth taken
 * from the Figma file; Hebrew is the localised equivalent.
 */
const en = {
  meta: {
    title: "Positivus — Navigating the digital landscape for success",
    description:
      "Positivus is a digital marketing agency helping businesses grow and succeed online through SEO, PPC, social media marketing and content creation.",
  },
  nav: {
    about: "About us",
    services: "Services",
    useCases: "Use Cases",
    pricing: "Pricing",
    blog: "Blog",
    requestQuote: "Request a quote",
    home: "Positivus home",
    toggleMenu: "Toggle navigation menu",
    language: "Language",
  },
  hero: {
    title: "Navigating the digital landscape for success",
    body: "Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.",
    cta: "Book a consultation",
  },
  brands: { label: "Trusted by" },
  services: {
    heading: "Services",
    description:
      "At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:",
    learnMore: "Learn more",
    items: [
      ["Search engine", "optimization"],
      ["Pay-per-click", "advertising"],
      ["Social Media", "Marketing"],
      ["Email", "Marketing"],
      ["Content", "Creation"],
      ["Analytics and", "Tracking"],
    ] as [string, string][],
  },
  proposal: {
    title: "Let’s make things happen",
    body: "Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.",
    cta: "Get your free proposal",
  },
  cases: {
    heading: "Case Studies",
    description:
      "Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies",
    learnMore: "Learn more",
    items: [
      "For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.",
      "For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.",
      "For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.",
    ],
  },
  process: {
    heading: "Our Working Process",
    description: "Step-by-Step Guide to Achieving Your Business Goals",
    steps: [
      {
        title: "Consultation",
        body: "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
      },
      {
        title: "Research and Strategy Development",
        body: "We conduct in-depth market and competitor research, then translate the findings into a channel strategy, messaging framework and measurable KPIs for your campaign.",
      },
      {
        title: "Implementation",
        body: "Our specialists launch the agreed campaigns — building landing pages, ad sets, content calendars and tracking — so every channel goes live with the strategy behind it.",
      },
      {
        title: "Monitoring and Optimization",
        body: "We continuously monitor performance data, run A/B tests and reallocate budget toward the channels and creatives that deliver the strongest return.",
      },
      {
        title: "Reporting and Communication",
        body: "You receive clear monthly reports covering traffic, conversions and spend, plus a walkthrough call so you always know exactly what the numbers mean.",
      },
      {
        title: "Continual Improvement",
        body: "Digital marketing is never finished. We revisit the strategy each quarter, fold in new insights, and keep refining the programme as your business grows.",
      },
    ],
  },
  team: {
    heading: "Team",
    description:
      "Meet the skilled and experienced team behind our successful digital marketing strategies",
    seeAll: "See all team",
    linkedin: "on LinkedIn",
    members: [
      {
        name: "John Smith",
        role: "CEO and Founder",
        bio: ["10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy"],
      },
      {
        name: "Jane Doe",
        role: "Director of Operations",
        bio: ["7+ years of experience in project management and team leadership. Strong organizational and communication skills"],
      },
      {
        name: "Michael Brown",
        role: "Senior SEO Specialist",
        bio: ["5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization"],
      },
      {
        name: "Emily Johnson",
        role: "PPC Manager",
        bio: ["3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis"],
      },
      {
        name: "Brian Williams",
        role: "Social Media Specialist",
        bio: ["4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement"],
      },
      {
        name: "Sarah Kim",
        role: "Content Creator",
        bio: [
          "2+ years of experience in writing and editing",
          "Skilled in creating compelling, SEO-optimized content for various industries",
        ],
      },
    ],
  },
  testimonials: {
    heading: "Testimonials",
    description:
      "Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services",
    previous: "Previous testimonial",
    next: "Next testimonial",
    showFrom: "Show testimonial from",
    items: [
      {
        quote:
          "“We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.”",
        name: "John Smith",
        role: "Marketing Director at XYZ Corp",
      },
      {
        quote:
          "“Positivus rebuilt our entire acquisition funnel in under a quarter. Cost per lead dropped by a third while volume doubled, and we finally have reporting the whole leadership team actually understands and trusts.”",
        name: "Alicia Warren",
        role: "Head of Growth at Northwind",
      },
      {
        quote:
          "“What sets them apart is how closely they work with your team. They learned our product properly before writing a single ad, and it shows in every campaign they have shipped for us since.”",
        name: "Daniel Okoye",
        role: "Founder at Brightpath Labs",
      },
    ],
  },
  contact: {
    heading: "Contact Us",
    description: "Connect with Us: Let’s Discuss Your Digital Marketing Needs",
    legend: "What can we help you with?",
    sayHi: "Say Hi",
    getQuote: "Get a Quote",
    name: "Name",
    email: "Email*",
    message: "Message*",
    namePlaceholder: "Name",
    emailPlaceholder: "Email",
    messagePlaceholder: "Message",
    send: "Send Message",
  },
  footer: {
    contactUs: "Contact us:",
    email: "Email: info@positivus.com",
    phone: "Phone: 555-567-8901",
    addressLine1: "Address: 1234 Main St",
    addressLine2: "Moonstone City, Stardust State 12345",
    emailPlaceholder: "Email",
    subscribe: "Subscribe to news",
    social: "Social media",
    copyright: "© 2023 Positivus. All Rights Reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    cookies: "Cookie Policy",
    accessibility: "Accessibility",
    navLabel: "Footer",
    legalLabel: "Legal",
    madeBy: "Made by RAZ",
    newTab: "(opens in a new tab)",
  },
  about: {
    metaTitle: "About us — Positivus",
    metaDescription:
      "Meet Positivus: the strategists, analysts and creators behind digital marketing programmes that compound month after month.",
    label: "About us",
    title: "The team behind the growth",
    body: "We started Positivus because too many good businesses were buying marketing they could not measure. Today we run search, social and content programmes for brands in twelve markets — and every one of them can see exactly what their budget bought.",
    cta: "Work with us",
    stats: {
      heading: "By the numbers",
      description: "A decade of compounding results for the brands we partner with",
      items: [
        { value: "12+", label: "Years in business" },
        { value: "500+", label: "Campaigns launched" },
        { value: "98%", label: "Client retention" },
        { value: "4.9/5", label: "Average client rating" },
      ],
    },
    story: {
      heading: "Our Story",
      description: "How a two-person consultancy became a full-service growth partner",
      paragraphs: [
        "Positivus began in 2013 as two consultants sharing a desk and a stubborn belief: marketing spend should be as accountable as any other line on the balance sheet.",
        "Our first clients were local businesses who had been burned by agencies that reported impressions instead of income. We built our reporting around revenue from day one, and word travelled.",
        "Twelve years on we are a team of thirty-four across strategy, paid media, SEO, content and analytics. The belief has not changed — we just have far better tools to act on it.",
      ],
      missionLabel: "Our mission",
      mission:
        "To make digital marketing legible. Every campaign we run should be explainable to the person paying for it, in numbers they already care about.",
    },
    values: {
      heading: "What We Value",
      description: "The four principles that decide how we work, hire and say no",
      items: [
        {
          title: "Clarity over jargon",
          body: "If we cannot explain a tactic in a sentence, it is not a strategy. Every report we send is written to be read by a founder, not a specialist.",
        },
        {
          title: "Evidence over instinct",
          body: "Opinions start the conversation; data ends it. We test before we scale, and we retire what stops working — including our own favourite ideas.",
        },
        {
          title: "Partnership over hand-off",
          body: "We learn your product properly before we write a single ad. The teams that get the best results from us are the ones we talk to weekly.",
        },
        {
          title: "Compounding over spikes",
          body: "A viral month is nice. A channel that pays back reliably for three years is the actual goal, and it is what we optimise for.",
        },
      ],
    },
  },
  pages: {
    common: {
      readMore: "Read more",
      readArticle: "Read article",
      viewCaseStudy: "View case study",
      backToServices: "All services",
      backToCases: "All case studies",
      backToBlog: "All articles",
      relatedArticles: "More articles",
      relatedCases: "More case studies",
      whatYouGet: "What you get",
      outcomes: "What success looks like",
      theChallenge: "The challenge",
      ourApproach: "Our approach",
      theResults: "The results",
      client: "Client",
      industry: "Industry",
      service: "Service",
      published: "Published",
      readingTime: "min read",
      writtenBy: "Written by",
      notFoundTitle: "We could not find that",
      notFoundBody: "The page you asked for does not exist, or has been renamed.",
    },
    services: {
      metaTitle: "Services — Positivus",
      metaDescription:
        "SEO, paid search, social, email, content and analytics — the six services Positivus runs, and exactly what each one delivers.",
      label: "Services",
      title: "Six channels, run as one programme",
      description:
        "We only offer services we can measure. Each one below lists what you get, what it costs you in attention, and what success looks like in numbers.",
      cta: "Request a quote",
    },
    useCases: {
      metaTitle: "Case studies — Positivus",
      metaDescription:
        "Real engagements, real numbers: how Positivus grew traffic, cut acquisition cost and rebuilt measurement for clients across six industries.",
      label: "Case Studies",
      title: "Work we can show you the numbers for",
      description:
        "Every case below reports the metric the client actually cared about, including the ones that took longer than we hoped.",
      cta: "Start a project",
    },
    pricing: {
      metaTitle: "Pricing — Positivus",
      metaDescription:
        "Transparent monthly pricing for Positivus engagements, with no markup on media spend and no long lock-in.",
      label: "Pricing",
      title: "Plain pricing, no markup on your media",
      description:
        "Fees cover our work. Ad budget goes straight to the platforms. You will always be able to see which is which.",
      faqHeading: "Common questions",
      faqDescription: "The things prospects ask us before signing, answered in full",
      note: "All prices exclude VAT. Media budget is paid directly to the advertising platforms.",
    },
    blog: {
      metaTitle: "Blog — Positivus",
      metaDescription:
        "Practical writing on SEO, paid media, content and analytics from the Positivus team.",
      label: "Blog",
      title: "What we have learned, written down",
      description:
        "No thought leadership. Just the working notes behind how we run channels, measure them, and decide what to stop.",
      allCategories: "All",
      empty: "Nothing published in this category yet.",
    },
  },
  megaMenu: {
    heading: "What we do",
    blurb: "Six channels, run as one measurable programme.",
    viewAll: "See all services",
    featuredLabel: "Not sure where to start?",
    featuredBody: "Answer four questions and get an indicative monthly budget in under a minute.",
    featuredCta: "Open the calculator",
    close: "Close menu",
  },
  modal: {
    close: "Close",
    contactTitle: "Tell us about your project",
    contactBlurb: "We reply within one business day, with a named strategist on the thread.",
    quoteTitle: "Request a quote",
    quoteBlurb: "Give us the shape of the work and we will come back with a scoped proposal.",
    consultTitle: "Book a consultation",
    consultBlurb: "A 30-minute call to work out whether we are a fit. No deck, no pitch.",
  },
  calculator: {
    title: "Budget calculator",
    blurb: "An indicative monthly fee based on scope. Nothing is sent anywhere until you ask.",
    servicesLabel: "Which channels do you need?",
    scopeLabel: "How much ground does it cover?",
    contentLabel: "Do you need content produced?",
    reportingLabel: "How deep should reporting go?",
    scopes: [
      { label: "One market, one language", hint: "A single audience and site" },
      { label: "Several markets", hint: "Two to four regions or languages" },
      { label: "International", hint: "Five or more, with local nuance" },
    ],
    contentOptions: [
      { label: "No — we produce our own" },
      { label: "Some — a few pieces a month" },
      { label: "Yes — full editorial programme" },
    ],
    reportingOptions: [
      { label: "Standard dashboard" },
      { label: "Custom dashboards" },
      { label: "Attribution modelling" },
    ],
    estimateLabel: "Indicative monthly fee",
    perMonth: "/ month",
    disclaimer:
      "An estimate, not a quote. Media budget is separate and paid directly to the platforms.",
    empty: "Pick at least one channel to see an estimate.",
    cta: "Send this to us",
    reset: "Start over",
  },
  thankYou: {
    metaTitle: "Thank you — Positivus",
    metaDescription: "We have received your message and will reply within one business day.",
    label: "Thank you",
    title: "Got it — your message is with us",
    body: "A named strategist will reply within one business day. If it is urgent, call 555-567-8901 and ask for the growth team.",
    nextHeading: "While you wait",
    next: [
      { title: "Read a case study", body: "See the numbers behind six real engagements.", cta: "Case studies", to: "/use-cases" },
      { title: "Browse the services", body: "What each channel delivers, and what success looks like.", cta: "Services", to: "/services" },
      { title: "Check the pricing", body: "Plain monthly fees with no markup on your media.", cta: "Pricing", to: "/pricing" },
    ],
    backHome: "Back to home",
    subscribedTitle: "You are on the list",
    subscribedBody: "We send one email a month — practical notes, no filler. Unsubscribe any time.",
  },
  notFoundPage: {
    metaTitle: "404 — Positivus",
    label: "404",
    title: "This page went off-plan",
    body: "The link is broken or the page has been renamed. Here is where most people were heading.",
    backHome: "Back to home",
    popular: "Popular pages",
  },
  footerTabs: {
    subscribe: "Newsletter",
    contact: "Message us",
    callback: "Call me back",
    subscribeBlurb: "One email a month. Practical notes, no filler.",
    contactBlurb: "Send a short brief and we will reply within a business day.",
    callbackBlurb: "Leave a number and a good time — we will ring you.",
    namePlaceholder: "Name",
    phonePlaceholder: "Phone number",
    messagePlaceholder: "What do you need?",
    timePlaceholder: "Best time to call",
    send: "Send",
    request: "Request a call",
  },
  admin: {
    metaTitle: "Admin — Positivus",
    metaDescription: "Internal.",
    title: "Submissions",
    loginBlurb: "Enter the admin password to view form submissions.",
    passwordLabel: "Password",
    signIn: "Open",
    signOut: "Sign out",
    checking: "Checking\u2026",
    refresh: "Refresh",
    wrongPassword: "Wrong password.",
    loadError: "Could not load submissions.",
    tabLeads: "Enquiries",
    tabSubscribers: "Newsletter",
    totalLeads: "Total enquiries",
    newLeads: "New",
    quoteLeads: "With an estimate",
    subscribers: "Subscribers",
    filterAll: "All",
    empty: "Nothing here yet.",
    noName: "(no name given)",
    estimate: "Estimate",
    source: "Source",
    bestTime: "Best time",
    locale: "Language",
    page: "Page",
    status: {
      new: "New",
      contacted: "Contacted",
      qualified: "Qualified",
      closed: "Closed",
      spam: "Spam",
    },
  },
  notFound: {
    body: "We couldn’t find that page. It may have been moved or never existed.",
    back: "Back to home",
  },
};

const he: typeof en = {
  meta: {
    title: "פוזיטיבוס — ניווט בעולם הדיגיטלי אל עבר הצלחה",
    description:
      "פוזיטיבוס היא סוכנות שיווק דיגיטלי שמסייעת לעסקים לצמוח ולהצליח אונליין באמצעות קידום אורגני, פרסום ממומן, שיווק ברשתות חברתיות ויצירת תוכן.",
  },
  nav: {
    about: "עלינו",
    services: "שירותים",
    useCases: "מקרי בוחן",
    pricing: "מחירים",
    blog: "בלוג",
    requestQuote: "בקשת הצעת מחיר",
    home: "לדף הבית של פוזיטיבוס",
    toggleMenu: "פתיחת תפריט ניווט",
    language: "שפה",
  },
  hero: {
    title: "מנווטים בעולם הדיגיטלי אל עבר הצלחה",
    body: "סוכנות השיווק הדיגיטלי שלנו מסייעת לעסקים לצמוח ולהצליח אונליין באמצעות מגוון שירותים, ובהם קידום אורגני, פרסום ממומן, שיווק ברשתות חברתיות ויצירת תוכן.",
    cta: "לתיאום שיחת ייעוץ",
  },
  brands: { label: "לקוחות שסומכים עלינו" },
  services: {
    heading: "שירותים",
    description:
      "בסוכנות השיווק הדיגיטלי שלנו אנחנו מציעים מגוון שירותים שיעזרו לעסק שלכם לצמוח ולהצליח אונליין. בין השירותים:",
    learnMore: "מידע נוסף",
    items: [
      ["קידום אתרים", "אורגני"],
      ["פרסום ממומן", "בתשלום לקליק"],
      ["שיווק ברשתות", "החברתיות"],
      ["שיווק", "בדוא״ל"],
      ["יצירת", "תוכן"],
      ["אנליטיקה", "ומדידה"],
    ] as [string, string][],
  },
  proposal: {
    title: "בואו נגרום לדברים לקרות",
    body: "דברו איתנו עוד היום כדי לגלות איך שירותי השיווק הדיגיטלי שלנו יכולים לעזור לעסק שלכם לצמוח ולהצליח אונליין.",
    cta: "לקבלת הצעה ללא עלות",
  },
  cases: {
    heading: "מקרי בוחן",
    description:
      "הכירו דוגמאות אמיתיות להצלחות מוכחות שלנו בשיווק דיגיטלי דרך מקרי הבוחן שלנו",
    learnMore: "מידע נוסף",
    items: [
      "עבור מסעדה מקומית הפעלנו קמפיין ממומן ממוקד שהוביל לעלייה של 50% בתנועה לאתר ולגידול של 25% במכירות.",
      "עבור חברת תוכנה בתחום ה‑B2B בנינו אסטרטגיית קידום אורגני שהביאה לדירוג בעמוד הראשון במילות מפתח מרכזיות ולעלייה של 200% בתנועה האורגנית.",
      "עבור רשת קמעונאית ארצית יצרנו קמפיין שיווק ברשתות החברתיות שהגדיל את מספר העוקבים ב‑25% והוביל לעלייה של 20% במכירות אונליין.",
    ],
  },
  process: {
    heading: "תהליך העבודה שלנו",
    description: "מדריך שלב אחר שלב להשגת היעדים העסקיים שלכם",
    steps: [
      {
        title: "שיחת ייעוץ",
        body: "בשיחת הייעוץ הראשונה נדבר על היעדים והמטרות העסקיות שלכם, על קהל היעד ועל פעילות השיווק הקיימת. כך נוכל להבין את הצרכים שלכם ולהתאים את השירותים בדיוק לדרישות.",
      },
      {
        title: "מחקר ובניית אסטרטגיה",
        body: "אנחנו מבצעים מחקר שוק ומתחרים מעמיק, ומתרגמים את הממצאים לאסטרטגיית ערוצים, מסגרת מסרים ומדדי הצלחה מדידים לקמפיין שלכם.",
      },
      {
        title: "יישום",
        body: "המומחים שלנו מעלים לאוויר את הקמפיינים שסוכמו — דפי נחיתה, סטים של מודעות, לוחות תוכן ומערך מדידה — כך שכל ערוץ יוצא לדרך עם האסטרטגיה מאחוריו.",
      },
      {
        title: "ניטור ואופטימיזציה",
        body: "אנחנו עוקבים באופן שוטף אחר נתוני הביצועים, מריצים מבחני A/B ומסיטים תקציב לערוצים ולקריאייטיבים שמניבים את התשואה הגבוהה ביותר.",
      },
      {
        title: "דיווח ותקשורת",
        body: "אתם מקבלים דוחות חודשיים ברורים על תנועה, המרות והוצאה, ובנוסף שיחת סיכום — כך שתמיד תדעו בדיוק מה עומד מאחורי המספרים.",
      },
      {
        title: "שיפור מתמיד",
        body: "שיווק דיגיטלי לעולם אינו נגמר. אנחנו בוחנים מחדש את האסטרטגיה בכל רבעון, משלבים תובנות חדשות וממשיכים לחדד את התוכנית ככל שהעסק שלכם גדל.",
      },
    ],
  },
  team: {
    heading: "הצוות",
    description:
      "הכירו את הצוות המנוסה והמקצועי שעומד מאחורי אסטרטגיות השיווק הדיגיטלי המצליחות שלנו",
    seeAll: "לכל חברי הצוות",
    linkedin: "בלינקדאין",
    members: [
      {
        name: "ג׳ון סמית׳",
        role: "מנכ״ל ומייסד",
        bio: ["מעל 10 שנות ניסיון בשיווק דיגיטלי. מומחיות בקידום אורגני, פרסום ממומן ואסטרטגיית תוכן"],
      },
      {
        name: "ג׳יין דו",
        role: "מנהלת התפעול",
        bio: ["מעל 7 שנות ניסיון בניהול פרויקטים והובלת צוותים. כישורי ארגון ותקשורת יוצאי דופן"],
      },
      {
        name: "מייקל בראון",
        role: "מומחה קידום אורגני בכיר",
        bio: ["מעל 5 שנות ניסיון בקידום אורגני ויצירת תוכן. שולט במחקר מילות מפתח ובאופטימיזציה בתוך האתר"],
      },
      {
        name: "אמילי ג׳ונסון",
        role: "מנהלת פרסום ממומן",
        bio: ["מעל 3 שנות ניסיון בפרסום ממומן בחיפוש. מיומנת בניהול קמפיינים ובניתוח ביצועים"],
      },
      {
        name: "בריאן וויליאמס",
        role: "מומחה רשתות חברתיות",
        bio: ["מעל 4 שנות ניסיון בשיווק ברשתות חברתיות. מיומן ביצירת תוכן ותזמונו, בניתוח מדדים ובבניית מעורבות"],
      },
      {
        name: "שרה קים",
        role: "יוצרת תוכן",
        bio: [
          "מעל שנתיים ניסיון בכתיבה ובעריכה",
          "מיומנת ביצירת תוכן משכנע ומותאם לקידום אורגני עבור מגוון תעשיות",
        ],
      },
    ],
  },
  testimonials: {
    heading: "המלצות",
    description:
      "שמעו מהלקוחות המרוצים שלנו: קראו את ההמלצות כדי ללמוד עוד על שירותי השיווק הדיגיטלי שלנו",
    previous: "ההמלצה הקודמת",
    next: "ההמלצה הבאה",
    showFrom: "הצגת ההמלצה של",
    items: [
      {
        quote:
          "„אנחנו עובדים עם פוזיטיבוס כבר שנה, ומאז ראינו עלייה משמעותית בתנועה לאתר ובכמות הלידים כתוצאה מהעבודה שלהם. הצוות מקצועי, זמין ובאמת אכפת לו מההצלחה של העסק שלנו. אנחנו ממליצים בחום על פוזיטיבוס לכל חברה שרוצה להגדיל את הנוכחות הדיגיטלית שלה.”",
        name: "ג׳ון סמית׳",
        role: "מנהל שיווק ב‑XYZ Corp",
      },
      {
        quote:
          "„פוזיטיבוס בנו מחדש את כל משפך הגיוס שלנו בפחות מרבעון. העלות לליד ירדה בשליש בזמן שהכמות הוכפלה, וסוף סוף יש לנו דיווח שכל הנהלת החברה מבינה וסומכת עליו.”",
        name: "אלישיה וורן",
        role: "סמנכ״לית צמיחה ב‑Northwind",
      },
      {
        quote:
          "„מה שמייחד אותם הוא כמה צמוד הם עובדים עם הצוות שלך. הם למדו את המוצר שלנו לעומק לפני שכתבו מודעה אחת, וזה ניכר בכל קמפיין שהם העלו לנו מאז.”",
        name: "דניאל אוקויה",
        role: "מייסד ב‑Brightpath Labs",
      },
    ],
  },
  contact: {
    heading: "צרו קשר",
    description: "בואו נדבר: נשמח לשמוע על צורכי השיווק הדיגיטלי שלכם",
    legend: "במה נוכל לעזור?",
    sayHi: "רק להגיד שלום",
    getQuote: "לקבלת הצעת מחיר",
    name: "שם",
    email: "דוא״ל*",
    message: "הודעה*",
    namePlaceholder: "שם",
    emailPlaceholder: "דוא״ל",
    messagePlaceholder: "הודעה",
    send: "שליחת הודעה",
  },
  footer: {
    contactUs: "צרו קשר:",
    email: "דוא״ל: info@positivus.com",
    phone: "טלפון: 555-567-8901",
    addressLine1: "כתובת: רחוב מיין 1234",
    addressLine2: "מונסטון סיטי, מדינת סטארדסט 12345",
    emailPlaceholder: "דוא״ל",
    subscribe: "הרשמה לניוזלטר",
    social: "רשתות חברתיות",
    copyright: "© 2023 פוזיטיבוס. כל הזכויות שמורות.",
    privacy: "מדיניות פרטיות",
    terms: "תנאי שימוש",
    cookies: "מדיניות עוגיות",
    accessibility: "הצהרת נגישות",
    navLabel: "ניווט בפוטר",
    legalLabel: "מידע משפטי",
    madeBy: "Made by RAZ",
    newTab: "(נפתח בכרטיסייה חדשה)",
  },
  about: {
    metaTitle: "עלינו — פוזיטיבוס",
    metaDescription:
      "הכירו את פוזיטיבוס: האסטרטגים, האנליסטים והיוצרים שמאחורי תוכניות שיווק דיגיטלי שצוברות תאוצה חודש אחר חודש.",
    label: "עלינו",
    title: "הצוות שמאחורי הצמיחה",
    body: "הקמנו את פוזיטיבוס כי יותר מדי עסקים טובים שילמו על שיווק שהם לא יכלו למדוד. היום אנחנו מנהלים תוכניות חיפוש, רשתות חברתיות ותוכן עבור מותגים בשנים־עשר שווקים — וכל אחד מהם רואה בדיוק מה התקציב שלו קנה.",
    cta: "בואו נעבוד יחד",
    stats: {
      heading: "במספרים",
      description: "עשור של תוצאות מצטברות עבור המותגים שאיתנו",
      items: [
        { value: "+12", label: "שנות פעילות" },
        { value: "+500", label: "קמפיינים שהושקו" },
        { value: "98%", label: "שימור לקוחות" },
        { value: "4.9/5", label: "דירוג לקוחות ממוצע" },
      ],
    },
    story: {
      heading: "הסיפור שלנו",
      description: "איך ייעוץ של שני אנשים הפך לשותף צמיחה מלא",
      paragraphs: [
        "פוזיטיבוס יצאה לדרך ב‑2013 כשני יועצים שחלקו שולחן ואמונה עיקשת אחת: הוצאה על שיווק צריכה להיות מדידה בדיוק כמו כל סעיף אחר במאזן.",
        "הלקוחות הראשונים שלנו היו עסקים מקומיים שנכוו מסוכנויות שדיווחו על חשיפות במקום על הכנסות. בנינו את הדיווח שלנו סביב הכנסות כבר מהיום הראשון, והשמועה עשתה את שלה.",
        "שתים־עשרה שנים אחר כך אנחנו צוות של שלושים וארבעה אנשים באסטרטגיה, מדיה ממומנת, קידום אורגני, תוכן ואנליטיקה. האמונה לא השתנתה — פשוט יש לנו כלים הרבה יותר טובים לממש אותה.",
      ],
      missionLabel: "המשימה שלנו",
      mission:
        "להפוך שיווק דיגיטלי לברור. כל קמפיין שאנחנו מריצים צריך להיות מוסבר למי שמשלם עליו, במספרים שכבר חשובים לו.",
    },
    values: {
      heading: "מה חשוב לנו",
      description: "ארבעת העקרונות שקובעים איך אנחנו עובדים, מגייסים ואומרים לא",
      items: [
        {
          title: "בהירות במקום ז׳רגון",
          body: "אם אנחנו לא מצליחים להסביר טקטיקה במשפט אחד — היא לא אסטרטגיה. כל דוח שאנחנו שולחים נכתב כדי שמייסד יקרא אותו, לא מומחה.",
        },
        {
          title: "נתונים במקום תחושות",
          body: "דעות פותחות את הדיון; נתונים סוגרים אותו. אנחנו בודקים לפני שאנחנו מרחיבים, ומוציאים משימוש כל מה שמפסיק לעבוד — כולל הרעיונות האהובים עלינו.",
        },
        {
          title: "שותפות במקום העברה",
          body: "אנחנו לומדים את המוצר שלכם לעומק לפני שאנחנו כותבים מודעה אחת. הצוותים שמקבלים מאיתנו את התוצאות הטובות ביותר הם אלה שמדברים איתנו כל שבוע.",
        },
        {
          title: "צמיחה מצטברת במקום קפיצות",
          body: "חודש ויראלי זה נחמד. ערוץ שמחזיר את ההשקעה באופן עקבי במשך שלוש שנים הוא היעד האמיתי, ולזה אנחנו מכוונים.",
        },
      ],
    },
  },
  pages: {
    common: {
      readMore: "מידע נוסף",
      readArticle: "לקריאת המאמר",
      viewCaseStudy: "למקרה הבוחן",
      backToServices: "כל השירותים",
      backToCases: "כל מקרי הבוחן",
      backToBlog: "כל המאמרים",
      relatedArticles: "עוד מאמרים",
      relatedCases: "עוד מקרי בוחן",
      whatYouGet: "מה מקבלים",
      outcomes: "איך נראית הצלחה",
      theChallenge: "האתגר",
      ourApproach: "הגישה שלנו",
      theResults: "התוצאות",
      client: "לקוח",
      industry: "תעשייה",
      service: "שירות",
      published: "פורסם",
      readingTime: "דקות קריאה",
      writtenBy: "נכתב על ידי",
      notFoundTitle: "לא מצאנו את זה",
      notFoundBody: "העמוד שביקשתם אינו קיים, או ששמו שונה.",
    },
    services: {
      metaTitle: "שירותים — פוזיטיבוס",
      metaDescription:
        "קידום אורגני, חיפוש ממומן, רשתות חברתיות, דוא״ל, תוכן ואנליטיקה — ששת השירותים שפוזיטיבוס מפעילה, ומה בדיוק כל אחד מספק.",
      label: "שירותים",
      title: "שישה ערוצים, מנוהלים כתוכנית אחת",
      description:
        "אנחנו מציעים רק שירותים שאנחנו יכולים למדוד. כל אחד מהם מפרט מה מקבלים, כמה תשומת לב הוא דורש מכם, ואיך נראית הצלחה במספרים.",
      cta: "בקשת הצעת מחיר",
    },
    useCases: {
      metaTitle: "מקרי בוחן — פוזיטיבוס",
      metaDescription:
        "התקשרויות אמיתיות, מספרים אמיתיים: איך פוזיטיבוס הגדילה תנועה, הורידה עלויות רכישה ובנתה מחדש מדידה עבור לקוחות בשש תעשיות.",
      label: "מקרי בוחן",
      title: "עבודה שאנחנו יכולים להראות לכם את המספרים שלה",
      description:
        "כל מקרה כאן מדווח על המדד שבאמת היה חשוב ללקוח, כולל אלה שלקחו יותר זמן ממה שקיווינו.",
      cta: "להתחיל פרויקט",
    },
    pricing: {
      metaTitle: "מחירים — פוזיטיבוס",
      metaDescription:
        "תמחור חודשי שקוף להתקשרויות עם פוזיטיבוס, בלי עמלה על תקציב המדיה ובלי התחייבות ארוכה.",
      label: "מחירים",
      title: "תמחור פשוט, בלי עמלה על המדיה שלכם",
      description:
        "התשלום מכסה את העבודה שלנו. תקציב הפרסום הולך ישירות לפלטפורמות. תמיד תוכלו לראות מה זה מה.",
      faqHeading: "שאלות נפוצות",
      faqDescription: "הדברים שלקוחות שואלים אותנו לפני חתימה, עם תשובות מלאות",
      note: "כל המחירים אינם כוללים מע״מ. תקציב המדיה משולם ישירות לפלטפורמות הפרסום.",
    },
    blog: {
      metaTitle: "בלוג — פוזיטיבוס",
      metaDescription:
        "כתיבה מעשית על קידום אורגני, מדיה ממומנת, תוכן ואנליטיקה מצוות פוזיטיבוס.",
      label: "בלוג",
      title: "מה שלמדנו, כתוב",
      description:
        "בלי מנהיגות מחשבתית. רק הערות העבודה שמאחורי האופן שבו אנחנו מפעילים ערוצים, מודדים אותם ומחליטים ממה להפסיק.",
      allCategories: "הכול",
      empty: "עדיין לא פורסם דבר בקטגוריה הזו.",
    },
  },
  megaMenu: {
    heading: "מה אנחנו עושים",
    blurb: "שישה ערוצים, מנוהלים כתוכנית מדידה אחת.",
    viewAll: "לכל השירותים",
    featuredLabel: "לא בטוחים מאיפה להתחיל?",
    featuredBody: "ענו על ארבע שאלות וקבלו הערכת תקציב חודשי בפחות מדקה.",
    featuredCta: "פתיחת המחשבון",
    close: "סגירת התפריט",
  },
  modal: {
    close: "סגירה",
    contactTitle: "ספרו לנו על הפרויקט שלכם",
    contactBlurb: "אנחנו חוזרים תוך יום עסקים אחד, עם אסטרטג בשם מלא בשרשור.",
    quoteTitle: "בקשת הצעת מחיר",
    quoteBlurb: "תארו לנו את היקף העבודה ונחזור אליכם עם הצעה מפורטת.",
    consultTitle: "תיאום שיחת ייעוץ",
    consultBlurb: "שיחה של 30 דקות כדי לבדוק אם יש התאמה. בלי מצגות ובלי מכירות.",
  },
  calculator: {
    title: "מחשבון תקציב",
    blurb: "הערכת תשלום חודשי לפי היקף. שום דבר לא נשלח לשום מקום עד שתבקשו.",
    servicesLabel: "אילו ערוצים אתם צריכים?",
    scopeLabel: "מה היקף הפעילות?",
    contentLabel: "צריכים שנפיק תוכן?",
    reportingLabel: "כמה עמוק הדיווח צריך להיות?",
    scopes: [
      { label: "שוק אחד, שפה אחת", hint: "קהל אחד ואתר אחד" },
      { label: "כמה שווקים", hint: "בין שניים לארבעה אזורים או שפות" },
      { label: "בינלאומי", hint: "חמישה ומעלה, עם התאמה מקומית" },
    ],
    contentOptions: [
      { label: "לא — אנחנו מפיקים בעצמנו" },
      { label: "חלקית — כמה פריטים בחודש" },
      { label: "כן — מערך תוכן מלא" },
    ],
    reportingOptions: [
      { label: "דשבורד סטנדרטי" },
      { label: "דשבורדים מותאמים" },
      { label: "מודל ייחוס" },
    ],
    estimateLabel: "הערכת תשלום חודשי",
    perMonth: "/ לחודש",
    disclaimer:
      "זו הערכה, לא הצעת מחיר. תקציב המדיה נפרד ומשולם ישירות לפלטפורמות.",
    empty: "בחרו לפחות ערוץ אחד כדי לראות הערכה.",
    cta: "שליחת הפרטים אלינו",
    reset: "התחלה מחדש",
  },
  thankYou: {
    metaTitle: "תודה — פוזיטיבוס",
    metaDescription: "קיבלנו את ההודעה שלכם ונחזור אליכם תוך יום עסקים אחד.",
    label: "תודה",
    title: "קיבלנו — ההודעה שלכם אצלנו",
    body: "אסטרטג בשם מלא יחזור אליכם תוך יום עסקים אחד. אם זה דחוף, התקשרו ל‑555-567-8901 ובקשו את צוות הצמיחה.",
    nextHeading: "בינתיים",
    next: [
      { title: "קראו מקרה בוחן", body: "המספרים שמאחורי שש התקשרויות אמיתיות.", cta: "מקרי בוחן", to: "/use-cases" },
      { title: "עברו על השירותים", body: "מה כל ערוץ מספק, ואיך נראית הצלחה.", cta: "שירותים", to: "/services" },
      { title: "בדקו את המחירים", body: "תשלום חודשי פשוט בלי עמלה על המדיה שלכם.", cta: "מחירים", to: "/pricing" },
    ],
    backHome: "חזרה לדף הבית",
    subscribedTitle: "אתם ברשימה",
    subscribedBody: "אנחנו שולחים מייל אחד בחודש — הערות מעשיות, בלי מילוי. אפשר להסיר בכל רגע.",
  },
  notFoundPage: {
    metaTitle: "404 — פוזיטיבוס",
    label: "404",
    title: "העמוד הזה ירד מהמסלול",
    body: "הקישור שבור או ששם העמוד שונה. הנה לאן רוב האנשים התכוונו להגיע.",
    backHome: "חזרה לדף הבית",
    popular: "עמודים מבוקשים",
  },
  footerTabs: {
    subscribe: "ניוזלטר",
    contact: "שליחת הודעה",
    callback: "חזרו אליי",
    subscribeBlurb: "מייל אחד בחודש. הערות מעשיות, בלי מילוי.",
    contactBlurb: "שלחו בריף קצר ונחזור אליכם תוך יום עסקים.",
    callbackBlurb: "השאירו מספר וזמן נוח — נתקשר אליכם.",
    namePlaceholder: "שם",
    phonePlaceholder: "מספר טלפון",
    messagePlaceholder: "מה אתם צריכים?",
    timePlaceholder: "זמן נוח לשיחה",
    send: "שליחה",
    request: "בקשת שיחה",
  },
  admin: {
    metaTitle: "ניהול — פוזיטיבוס",
    metaDescription: "פנימי.",
    title: "פניות",
    loginBlurb: "הזינו את סיסמת המנהל כדי לצפות בפניות מהאתר.",
    passwordLabel: "סיסמה",
    signIn: "כניסה",
    signOut: "יציאה",
    checking: "בודק\u2026",
    refresh: "רענון",
    wrongPassword: "סיסמה שגויה.",
    loadError: "לא הצלחנו לטעון את הפניות.",
    tabLeads: "פניות",
    tabSubscribers: "ניוזלטר",
    totalLeads: "סה״כ פניות",
    newLeads: "חדשות",
    quoteLeads: "עם הערכת מחיר",
    subscribers: "נרשמים",
    filterAll: "הכול",
    empty: "אין כאן כלום עדיין.",
    noName: "(לא צוין שם)",
    estimate: "הערכה",
    source: "מקור",
    bestTime: "זמן נוח",
    locale: "שפה",
    page: "עמוד",
    status: {
      new: "חדשה",
      contacted: "יצרנו קשר",
      qualified: "מתאימה",
      closed: "נסגרה",
      spam: "ספאם",
    },
  },
  notFound: {
    body: "לא הצלחנו למצוא את הדף הזה. ייתכן שהוא הועבר או שמעולם לא היה קיים.",
    back: "חזרה לדף הבית",
  },
};

export const translations = { en, he };
export type Translation = typeof en;
