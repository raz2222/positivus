import { Link } from "react-router-dom";
import Ltr from "@/components/ui/Ltr";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import CtaProposal from "@/components/CtaProposal";
import ContactSection from "@/components/ContactSection";
import { useLanguage } from "@/i18n/LanguageProvider";
import { CASE_SLUGS, CASE_COPY } from "@/content/caseStudies";
import caseArrow from "@/assets/case-arrow.svg";
import ctaIllustration from "@/assets/cta-illustration.svg";

/** Case-study index. Dark cards, matching the home "Case Studies" block. */
const UseCases = () => {
  const { t, lang } = useLanguage();
  const cases = CASE_COPY[lang];
  const page = t.pages.useCases;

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
            src={ctaIllustration}
            alt=""
            aria-hidden="true"
            className="w-[220px] animate-sway lg:w-[320px]"
          />
        }
      />

      <section className="container-positivus mt-[60px] lg:mt-[100px]">
        <div className="grid grid-cols-1 gap-[30px] lg:grid-cols-2 lg:gap-10">
          {CASE_SLUGS.map((slug, i) => {
            const item = cases[i];
            return (
              <Reveal key={slug} variant="up" delay={(i % 2) * 110} className="h-full">
                <Link
                  to={`/use-cases/${slug}`}
                  className="card-positivus card-hover group/card flex h-full flex-col justify-between gap-8 bg-dark p-[30px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:p-[50px]"
                >
                  <div className="flex flex-col gap-5">
                    <div className="flex flex-wrap items-center gap-2 text-[14px] text-white/60">
                      <span>{item.industry}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.service}</span>
                    </div>
                    <h2 className="text-[24px] font-medium text-white sm:text-[30px]">
                      {item.client}
                    </h2>
                    <p className="text-[16px] text-white sm:text-[18px]">{item.summary}</p>
                  </div>

                  <div className="flex flex-col gap-6">
                    <div className="flex flex-wrap gap-x-8 gap-y-3">
                      {item.results.map((result) => (
                        <div key={result.label} className="flex flex-col">
                          <span className="text-[26px] font-medium text-primary">
                            <Ltr>{result.value}</Ltr>
                          </span>
                          <span className="text-[14px] text-white/70">{result.label}</span>
                        </div>
                      ))}
                    </div>

                    <span className="flex items-center gap-[15px] text-[18px] leading-7 text-primary sm:text-[20px]">
                      <span className="link-underline">{t.pages.common.viewCaseStudy}</span>
                      <span className="flip-rtl inline-block">
                        <span className="relative block h-[10px] w-[17.321px] transition-transform duration-300 ease-springy group-hover/card:translate-x-2">
                          <img
                            src={caseArrow}
                            alt=""
                            className="absolute block max-w-none"
                            style={{
                              top: "-49.94%",
                              right: "-8.66%",
                              bottom: "-45.4%",
                              left: "-8.66%",
                            }}
                          />
                        </span>
                      </span>
                    </span>
                  </div>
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

export default UseCases;
