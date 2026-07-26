import { Link, useParams } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/layout/PageHero";
import Highlight from "@/components/ui/Highlight";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import CtaProposal from "@/components/CtaProposal";
import ContactSection from "@/components/ContactSection";
import { useLanguage } from "@/i18n/LanguageProvider";
import { CASE_SLUGS, CASE_COPY } from "@/content/caseStudies";
import bubble from "@/assets/testimonial-bubble.svg";
import contactIllustration from "@/assets/contact-illustration.svg";

/** Template for /use-cases/:slug. */
const CaseStudyDetail = () => {
  const { slug } = useParams();
  const { t, lang } = useLanguage();
  const common = t.pages.common;

  const index = CASE_SLUGS.findIndex((s) => s === slug);
  const item = index >= 0 ? CASE_COPY[lang][index] : null;

  if (!item) {
    return (
      <PageLayout title={common.notFoundTitle} description={common.notFoundBody}>
        <section className="container-positivus py-[80px] text-center">
          <h1 className="text-[36px] font-medium">{common.notFoundTitle}</h1>
          <p className="mx-auto mt-6 max-w-[420px] text-[18px]">{common.notFoundBody}</p>
          <Link to="/use-cases" className="mt-8 inline-block">
            <Button>{common.backToCases}</Button>
          </Link>
        </section>
      </PageLayout>
    );
  }

  const others = CASE_SLUGS.map((s, i) => ({ slug: s, copy: CASE_COPY[lang][i] }))
    .filter((o) => o.slug !== slug)
    .slice(0, 3);

  return (
    <PageLayout title={`${item.client} — Positivus`} description={item.summary}>
      <PageHero
        label={t.pages.useCases.label}
        title={item.client}
        description={item.summary}
        crumbs={[
          { label: t.nav.home, to: "/" },
          { label: t.pages.useCases.label, to: "/use-cases" },
          { label: item.client },
        ]}
        media={
          <img
            src={contactIllustration}
            alt=""
            aria-hidden="true"
            className="w-[220px] animate-sway lg:w-[320px]"
          />
        }
      />

      {/* Fact strip */}
      <section className="container-positivus mt-[40px] lg:mt-[60px]">
        <Reveal variant="up">
          <dl className="grid grid-cols-1 gap-[20px] sm:grid-cols-3">
            {[
              { term: common.client, value: item.client },
              { term: common.industry, value: item.industry },
              { term: common.service, value: item.service },
            ].map((fact) => (
              <div
                key={fact.term}
                className="card-positivus flex flex-col gap-2 bg-grey p-[24px] sm:p-[30px]"
              >
                <dt className="text-[14px] uppercase tracking-wide text-foreground/60">
                  {fact.term}
                </dt>
                <dd className="text-[18px] font-medium sm:text-[20px]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* Results */}
      <section className="container-positivus mt-[60px] lg:mt-[100px]">
        <Reveal variant="right">
          <h2 className="text-[30px] font-medium sm:text-[40px]">
            <Highlight>{common.theResults}</Highlight>
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-[30px] sm:grid-cols-3 lg:gap-10">
          {item.results.map((result, i) => (
            <Reveal key={result.label} variant="up" delay={i * 110} className="h-full">
              <div
                className={`card-positivus card-hover flex h-full flex-col gap-3 p-[30px] sm:p-[40px] ${
                  i === 1 ? "bg-primary" : "bg-background"
                }`}
              >
                <span dir="ltr" className="text-[44px] font-medium leading-none sm:text-[54px]">
                  {result.value}
                </span>
                <span className="text-[16px] sm:text-[18px]">{result.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Challenge + approach */}
      <section className="container-positivus mt-[60px] lg:mt-[100px]">
        <div className="grid grid-cols-1 gap-[30px] lg:grid-cols-2 lg:gap-10">
          <Reveal variant="up" className="h-full">
            <div className="card-positivus flex h-full flex-col gap-5 bg-grey p-[30px] sm:p-[50px]">
              <h2 className="text-[24px] font-medium sm:text-[30px]">
                <Highlight>{common.theChallenge}</Highlight>
              </h2>
              <p className="text-[16px] sm:text-[18px]">{item.challenge}</p>
            </div>
          </Reveal>

          <Reveal variant="up" delay={120} className="h-full">
            <div className="card-positivus flex h-full flex-col gap-5 bg-dark p-[30px] sm:p-[50px]">
              <h2 className="text-[24px] font-medium sm:text-[30px]">
                <Highlight>{common.ourApproach}</Highlight>
              </h2>
              <ol className="flex flex-col gap-4">
                {item.approach.map((step, i) => (
                  <li key={step} className="flex items-start gap-4 text-[16px] text-white sm:text-[18px]">
                    <span
                      dir="ltr"
                      aria-hidden="true"
                      className="shrink-0 text-[18px] font-medium text-primary"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Client quote */}
      <section className="container-positivus mt-[60px] lg:mt-[100px]">
        <Reveal variant="scale">
          <div className="overflow-hidden rounded-card bg-dark px-[20px] py-[40px] sm:px-[60px] sm:py-[60px]">
            <div className="mx-auto flex w-full max-w-[606px] flex-col items-end gap-5">
              <div className="relative w-full">
                <img src={bubble} alt="" aria-hidden="true" className="flip-rtl block w-full" />
                <p className="absolute inset-x-[8.4%] top-[15%] text-[12px] leading-[1.35] text-white sm:top-[20%] sm:text-[16px] lg:text-[18px] lg:leading-[1.4]">
                  {item.quote.text}
                </p>
              </div>
              <div className="w-full text-start [padding-inline-start:52px]">
                <p className="text-[18px] font-medium text-primary lg:text-[20px]">
                  {item.quote.author}
                </p>
                <p className="text-[16px] text-white lg:text-[18px]">{item.quote.role}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* More cases */}
      <section className="container-positivus mt-[60px] lg:mt-[100px]">
        <Reveal variant="right">
          <h2 className="text-[26px] font-medium sm:text-[34px]">
            <Highlight>{common.relatedCases}</Highlight>
          </h2>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-[20px] sm:grid-cols-3">
          {others.map((other) => (
            <Link
              key={other.slug}
              to={`/use-cases/${other.slug}`}
              className="card-positivus card-hover flex flex-col gap-2 bg-grey p-[24px] sm:p-[30px]"
            >
              <span className="text-[14px] text-foreground/60">{other.copy.industry}</span>
              <span className="text-[18px] font-medium sm:text-[20px]">{other.copy.client}</span>
            </Link>
          ))}
        </div>
      </section>

      <CtaProposal />
      <ContactSection />
    </PageLayout>
  );
};

export default CaseStudyDetail;
