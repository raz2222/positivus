import SectionHeading from "@/components/SectionHeading";
import Highlight from "@/components/ui/Highlight";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

import arrowDark from "@/assets/arrow-link-dark.svg";
import arrowLight from "@/assets/arrow-link-light.svg";
import svcSeo from "@/assets/svc-seo.png";
import svcPpc from "@/assets/svc-ppc.png";
import svcSocial from "@/assets/svc-social.png";
import svcEmail from "@/assets/svc-email.png";
import svcContent from "@/assets/svc-content.png";
import svcAnalytics from "@/assets/svc-analytics.png";

type CardTheme = "grey" | "lime" | "dark";

interface Service {
  theme: CardTheme;
  image: string;
  /** Aspect ratio of the illustration frame inside the 210px column. */
  frame: string;
  /** Figma crops each PNG inside its frame — these are those exact values. */
  crop: { width: string; height: string; left: string; top: string };
  flipX?: boolean;
}

const SERVICES: Service[] = [
  {
    theme: "grey",
    image: svcSeo,
    frame: "210/166.047",
    crop: { width: "148.84%", height: "188.24%", left: "-24.42%", top: "-44.12%" },
  },
  {
    theme: "lime",
    image: svcPpc,
    frame: "210/147.624",
    crop: { width: "126.73%", height: "180.28%", left: "-13.37%", top: "-40.14%" },
  },
  {
    theme: "dark",
    image: svcSocial,
    frame: "210/210",
    crop: { width: "141.44%", height: "140.66%", left: "-20.99%", top: "-20.33%" },
  },
  {
    theme: "grey",
    image: svcEmail,
    frame: "210/192.68",
    crop: { width: "140.67%", height: "153.3%", left: "-24.42%", top: "-26.69%" },
    flipX: true,
  },
  {
    theme: "lime",
    image: svcContent,
    frame: "210/195.915",
    crop: { width: "132.08%", height: "141.26%", left: "-15.76%", top: "-20.47%" },
  },
  {
    theme: "dark",
    image: svcAnalytics,
    frame: "210/170",
    crop: { width: "108.36%", height: "134.02%", left: "-4.07%", top: "-16.88%" },
  },
];

const CARD_BG: Record<CardTheme, string> = {
  grey: "bg-grey",
  lime: "bg-primary",
  dark: "bg-dark",
};

/** Which colour the highlighter behind the title uses on each card. */
const LABEL_TONE: Record<CardTheme, "lime" | "white"> = {
  grey: "lime",
  lime: "white",
  dark: "lime",
};

const ServiceCard = ({
  service,
  lines,
  learnMore,
}: {
  service: Service;
  lines: [string, string];
  learnMore: string;
}) => {
  const isDark = service.theme === "dark";
  const tone = LABEL_TONE[service.theme];

  return (
    <article
      className={cn(
        "card-positivus card-hover group/card flex h-full items-center justify-between gap-4 overflow-hidden",
        "p-[30px] sm:p-[50px]",
        CARD_BG[service.theme],
      )}
    >
      <div className="flex flex-col items-start justify-center gap-[50px] sm:gap-[93px]">
        <h3 className="flex flex-col items-start gap-[6px] text-[24px] font-medium sm:text-[30px]">
          <Highlight tone={tone}>{lines[0]}</Highlight>
          <Highlight tone={tone}>{lines[1]}</Highlight>
        </h3>

        <a
          href="#services"
          className={cn(
            "group flex items-center gap-[15px] text-[20px] leading-7",
            isDark ? "text-dark-foreground" : "text-foreground",
          )}
        >
          {/* The arrow points along the reading direction, so it mirrors
              in Hebrew via the `flip-rtl` helper. */}
          <span className="flip-rtl shrink-0">
            <img
              src={isDark ? arrowLight : arrowDark}
              alt=""
              className="h-[41px] w-[41px] transition-transform duration-300 ease-springy group-hover:rotate-45 group-hover:scale-110"
            />
          </span>
          <span className="link-underline whitespace-nowrap">{learnMore}</span>
        </a>
      </div>

      {/* Illustration column — fixed 210px in Figma, shrinks below `sm`. */}
      <div
        className="relative w-[125px] shrink-0 overflow-hidden sm:w-[210px]"
        style={{ aspectRatio: service.frame }}
      >
        <img
          src={service.image}
          alt=""
          className={cn(
            "absolute max-w-none transition-transform duration-500 ease-smooth",
            service.flipX
              ? "-scale-x-100 group-hover/card:-scale-x-[1.07] group-hover/card:scale-y-[1.07]"
              : "group-hover/card:scale-[1.07]",
          )}
          style={service.crop}
        />
      </div>
    </article>
  );
};

const Services = () => {
  const { t } = useLanguage();

  return (
    <section id="services" className="container-positivus mt-[60px] lg:mt-[140px]">
      <SectionHeading
        title={t.services.heading}
        description={t.services.description}
        descriptionClassName="md:max-w-[580px]"
      />

      <div className="mt-10 grid grid-cols-1 gap-[30px] lg:mt-20 lg:grid-cols-2 lg:gap-10">
        {SERVICES.map((service, i) => (
          <Reveal key={i} variant="up" delay={(i % 2) * 110} className="h-full">
            <ServiceCard
              service={service}
              lines={t.services.items[i]}
              learnMore={t.services.learnMore}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Services;
