import { Link } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/layout/PageHero";
import Highlight from "@/components/ui/Highlight";
import Reveal from "@/components/ui/Reveal";
import CtaProposal from "@/components/CtaProposal";
import ContactSection from "@/components/ContactSection";
import { useLanguage } from "@/i18n/LanguageProvider";
import { SERVICE_VISUALS, SERVICE_COPY, type CardTheme } from "@/content/services";
import { cn } from "@/lib/utils";
import arrowDark from "@/assets/arrow-link-dark.svg";
import arrowLight from "@/assets/arrow-link-light.svg";
import heroGroup from "@/assets/hero-group.svg";

const CARD_BG: Record<CardTheme, string> = {
  grey: "bg-grey",
  lime: "bg-primary",
  dark: "bg-dark",
};

const LABEL_TONE: Record<CardTheme, "lime" | "white"> = {
  grey: "lime",
  lime: "white",
  dark: "lime",
};

/** Services index — the home grid, made navigable. */
const Services = () => {
  const { t, lang } = useLanguage();
  const copy = SERVICE_COPY[lang];
  const page = t.pages.services;

  return (
    <PageLayout title={page.metaTitle} description={page.metaDescription}>
      <PageHero
        label={page.label}
        title={page.title}
        description={page.description}
        crumbs={[{ label: t.nav.home, to: "/" }, { label: page.label }]}
        cta={{ label: page.cta, to: "/#contact" }}
        media={
          <img
            src={heroGroup}
            alt=""
            aria-hidden="true"
            className="w-[220px] animate-float lg:w-[340px]"
          />
        }
      />

      <section className="container-positivus mt-[60px] lg:mt-[100px]">
        <div className="grid grid-cols-1 gap-[30px] lg:grid-cols-2 lg:gap-10">
          {SERVICE_VISUALS.map((visual, i) => {
            const service = copy[i];
            const isDark = visual.theme === "dark";
            const tone = LABEL_TONE[visual.theme];

            return (
              <Reveal key={visual.slug} variant="up" delay={(i % 2) * 110} className="h-full">
                <Link
                  to={`/services/${visual.slug}`}
                  className={cn(
                    "card-positivus card-hover group/card flex h-full flex-col justify-between gap-8 overflow-hidden p-[30px] sm:p-[50px]",
                    CARD_BG[visual.theme],
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="flex flex-col items-start gap-[6px] text-[24px] font-medium sm:text-[30px]">
                      <Highlight tone={tone}>{service.lines[0]}</Highlight>
                      <Highlight tone={tone}>{service.lines[1]}</Highlight>
                    </h2>

                    <div
                      className="relative w-[105px] shrink-0 overflow-hidden sm:w-[150px]"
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
                  </div>

                  <p
                    className={cn(
                      "text-[16px] sm:text-[18px]",
                      isDark ? "text-white" : "text-foreground",
                    )}
                  >
                    {service.summary}
                  </p>

                  <span
                    className={cn(
                      "group flex items-center gap-[15px] text-[18px] leading-7 sm:text-[20px]",
                      isDark ? "text-dark-foreground" : "text-foreground",
                    )}
                  >
                    <span className="flip-rtl shrink-0">
                      <img
                        src={isDark ? arrowLight : arrowDark}
                        alt=""
                        className="h-[41px] w-[41px] transition-transform duration-300 ease-springy group-hover/card:rotate-45 group-hover/card:scale-110"
                      />
                    </span>
                    <span className="whitespace-nowrap">{t.services.learnMore}</span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaProposal />
      <ContactSection />
    </PageLayout>
  );
};

export default Services;
