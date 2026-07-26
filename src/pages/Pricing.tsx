import { useState } from "react";
import Ltr from "@/components/ui/Ltr";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/layout/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Highlight from "@/components/ui/Highlight";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import ContactSection from "@/components/ContactSection";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useCta } from "@/components/cta/CtaProvider";
import { PRICING } from "@/content/pricing";
import { cn } from "@/lib/utils";
import plusCircle from "@/assets/plus-circle.svg";
import plusGlyph from "@/assets/plus-glyph.svg";
import minusGlyph from "@/assets/minus-glyph.svg";
import svcAnalytics from "@/assets/svc-analytics.png";

const Check = ({ dark }: { dark?: boolean }) => (
  <span
    aria-hidden="true"
    className={cn(
      "mt-[7px] h-2.5 w-2.5 shrink-0 rounded-full",
      dark ? "bg-primary" : "bg-dark",
    )}
  />
);

const Pricing = () => {
  const { t, lang } = useLanguage();
  const { openContact, openCalculator } = useCta();
  const page = t.pages.pricing;
  const { tiers, faqs } = PRICING[lang];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <PageLayout title={page.metaTitle} description={page.metaDescription}>
      <PageHero
        label={page.label}
        title={page.title}
        description={page.description}
        crumbs={[{ label: t.nav.home, to: "/" }, { label: page.label }]}
        media={
          <img
            src={svcAnalytics}
            alt=""
            aria-hidden="true"
            className="w-[220px] animate-float lg:w-[320px]"
          />
        }
      />

      {/* Tiers */}
      <section className="container-positivus mt-[60px] lg:mt-[100px]">
        <div className="grid grid-cols-1 gap-[30px] lg:grid-cols-3 lg:gap-10">
          {tiers.map((tier, i) => {
            const dark = !!tier.featured;
            return (
              <Reveal key={tier.name} variant="up" delay={i * 110} className="h-full">
                <article
                  className={cn(
                    "card-positivus card-hover relative flex h-full flex-col gap-8 p-[30px] sm:p-[40px]",
                    dark ? "bg-dark text-white" : "bg-background",
                  )}
                >
                  {tier.badge && (
                    <span className="absolute end-[24px] top-[24px] rounded-label bg-primary px-3 py-1 text-[14px] text-primary-foreground">
                      {tier.badge}
                    </span>
                  )}

                  <div className="flex flex-col gap-3">
                    <h2 className="text-[24px] font-medium sm:text-[30px]">
                      <Highlight>{tier.name}</Highlight>
                    </h2>
                    <p
                      className={cn(
                        "text-[16px] sm:text-[18px]",
                        dark ? "text-white/80" : "text-foreground/70",
                      )}
                    >
                      {tier.tagline}
                    </p>
                  </div>

                  <p className="flex items-end gap-2">
                    <span className="text-[40px] font-medium leading-none sm:text-[48px]">
                      <Ltr>{tier.price}</Ltr>
                    </span>
                    {tier.period && (
                      <span className={cn("text-[16px]", dark ? "text-white/70" : "text-foreground/60")}>
                        {tier.period}
                      </span>
                    )}
                  </p>

                  <ul className="flex flex-1 flex-col gap-4">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-[16px] sm:text-[18px]">
                        <Check dark={dark} />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={dark ? "lime" : "dark"}
                    className="w-full"
                    onClick={() => openContact("quote")}
                  >
                    {tier.cta}
                  </Button>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal variant="fade" delay={200} className="mt-8 flex flex-col gap-5">
          <Button variant="outline" className="self-start" onClick={openCalculator}>
            {t.calculator.title}
          </Button>
          <p className="text-[14px] text-foreground/60 sm:text-[16px]">{page.note}</p>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="container-positivus mt-[60px] lg:mt-[140px]">
        <SectionHeading
          title={page.faqHeading}
          description={page.faqDescription}
          descriptionClassName="md:max-w-[420px]"
        />

        <div className="mt-10 flex flex-col gap-[20px] lg:mt-20 lg:gap-[30px]">
          {faqs.map((faq, i) => {
            const open = openFaq === i;
            return (
              <Reveal key={faq.question} variant="up" delay={Math.min(i, 4) * 70}>
                <div
                  className={cn(
                    "card-positivus card-hover overflow-hidden px-[24px] py-[24px] sm:px-[50px] sm:py-[34px]",
                    "transition-[background-color,transform,box-shadow] duration-300 ease-smooth",
                    open ? "bg-primary" : "bg-grey hover:bg-primary/40",
                  )}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : i)}
                      aria-expanded={open}
                      aria-controls={`faq-panel-${i}`}
                      className="group flex w-full items-center justify-between gap-4 text-start"
                    >
                      <span className="text-[17px] font-medium sm:text-[24px]">
                        {faq.question}
                      </span>
                      <span className="relative block h-[40px] w-[40px] shrink-0 transition-transform duration-300 ease-springy group-hover:scale-110 sm:h-[48px] sm:w-[48px]">
                        <img src={plusCircle} alt="" className="absolute inset-0 h-full w-full" />
                        <img
                          src={plusGlyph}
                          alt=""
                          className={cn(
                            "absolute transition-all duration-300 ease-smooth",
                            open ? "rotate-90 opacity-0" : "rotate-0 opacity-100",
                          )}
                          style={{ top: "27.59%", right: "29.17%", bottom: "29.17%", left: "27.59%" }}
                        />
                        <img
                          src={minusGlyph}
                          alt=""
                          className={cn(
                            "absolute transition-all duration-300 ease-smooth",
                            open ? "rotate-0 opacity-100" : "-rotate-90 opacity-0",
                          )}
                          style={{ top: "44.83%", right: "34.9%", bottom: "45.45%", left: "34.48%" }}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`faq-panel-${i}`}
                    className="grid-collapse"
                    data-open={open}
                    aria-hidden={!open}
                  >
                    <div>
                      <div
                        className={cn(
                          "mt-[24px] border-t border-dark pt-[24px] transition-opacity duration-300",
                          open ? "opacity-100 delay-150" : "opacity-0",
                        )}
                      >
                        <p className="text-[16px] sm:text-[18px]">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <ContactSection />
    </PageLayout>
  );
};

export default Pricing;
