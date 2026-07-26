import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import Highlight from "@/components/ui/Highlight";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import { SERVICE_VISUALS, SERVICE_COPY, type CardTheme } from "@/content/services";
import { cn } from "@/lib/utils";

import arrowDark from "@/assets/arrow-link-dark.svg";
import arrowLight from "@/assets/arrow-link-light.svg";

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
  index,
  learnMore,
}: {
  index: number;
  learnMore: string;
}) => {
  const { lang } = useLanguage();
  const visual = SERVICE_VISUALS[index];
  const copy = SERVICE_COPY[lang][index];
  const isDark = visual.theme === "dark";
  const tone = LABEL_TONE[visual.theme];

  return (
    <Link
      to={`/services/${visual.slug}`}
      className={cn(
        "card-positivus card-hover group/card flex h-full items-center justify-between gap-4 overflow-hidden",
        "p-[30px] sm:p-[50px]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        CARD_BG[visual.theme],
      )}
    >
      <div className="flex flex-col items-start justify-center gap-6 sm:gap-8">
        <h3 className="flex flex-col items-start gap-[6px] text-[24px] font-medium sm:text-[30px]">
          <Highlight tone={tone}>{copy.lines[0]}</Highlight>
          <Highlight tone={tone}>{copy.lines[1]}</Highlight>
        </h3>

        {/* One-line description of the service, so the card says what it is. */}
        <p
          className={cn(
            "max-w-[300px] text-[15px] sm:text-[17px]",
            isDark ? "text-white/85" : "text-foreground/75",
          )}
        >
          {copy.summary}
        </p>

        <span
          className={cn(
            "flex items-center gap-[15px] text-[18px] leading-7 sm:text-[20px]",
            isDark ? "text-dark-foreground" : "text-foreground",
          )}
        >
          {/* The arrow points along the reading direction, so it mirrors
              in Hebrew via the `flip-rtl` helper. */}
          <span className="flip-rtl shrink-0">
            <img
              src={isDark ? arrowLight : arrowDark}
              alt=""
              className="h-[41px] w-[41px] transition-transform duration-300 ease-springy group-hover/card:rotate-45 group-hover/card:scale-110"
            />
          </span>
          <span className="link-underline whitespace-nowrap">{learnMore}</span>
        </span>
      </div>

      {/* Illustration column — fixed 210px in Figma, shrinks below `sm`. */}
      <div
        className="relative w-[110px] shrink-0 self-center overflow-hidden sm:w-[190px]"
        style={{ aspectRatio: visual.frame }}
      >
        <img
          src={visual.image}
          alt=""
          className={cn(
            "absolute max-w-none transition-transform duration-500 ease-smooth",
            visual.flipX
              ? "-scale-x-100 group-hover/card:-scale-x-[1.07] group-hover/card:scale-y-[1.07]"
              : "group-hover/card:scale-[1.07]",
          )}
          style={visual.crop}
        />
      </div>
    </Link>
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
        {SERVICE_VISUALS.map((visual, i) => (
          <Reveal key={visual.slug} variant="up" delay={(i % 2) * 110} className="h-full">
            <ServiceCard index={i} learnMore={t.services.learnMore} />
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Services;
