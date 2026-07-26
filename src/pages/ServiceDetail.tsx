import { Link, useParams } from "react-router-dom";
import Ltr from "@/components/ui/Ltr";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/layout/PageHero";
import Highlight from "@/components/ui/Highlight";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import CtaProposal from "@/components/CtaProposal";
import ContactSection from "@/components/ContactSection";
import { useLanguage } from "@/i18n/LanguageProvider";
import { SERVICE_VISUALS, SERVICE_COPY } from "@/content/services";
import { cn } from "@/lib/utils";

/** Template for /services/:slug — one page per offering. */
const ServiceDetail = () => {
  const { slug } = useParams();
  const { t, lang } = useLanguage();
  const common = t.pages.common;

  const index = SERVICE_VISUALS.findIndex((s) => s.slug === slug);
  const visual = index >= 0 ? SERVICE_VISUALS[index] : null;
  const service = index >= 0 ? SERVICE_COPY[lang][index] : null;

  if (!visual || !service) {
    return (
      <PageLayout title={common.notFoundTitle} description={common.notFoundBody}>
        <section className="container-positivus py-[80px] text-center">
          <h1 className="text-[36px] font-medium">{common.notFoundTitle}</h1>
          <p className="mx-auto mt-6 max-w-[420px] text-[18px]">{common.notFoundBody}</p>
          <Link to="/services" className="mt-8 inline-block">
            <Button>{common.backToServices}</Button>
          </Link>
        </section>
      </PageLayout>
    );
  }

  const others = SERVICE_VISUALS.map((v, i) => ({ v, copy: SERVICE_COPY[lang][i] })).filter(
    (o) => o.v.slug !== visual.slug,
  );

  return (
    <PageLayout
      title={`${service.title} — Positivus`}
      description={service.summary}
    >
      <PageHero
        label={t.pages.services.label}
        title={service.title}
        description={service.summary}
        crumbs={[
          { label: t.nav.home, to: "/" },
          { label: t.pages.services.label, to: "/services" },
          { label: service.title },
        ]}
        cta={{ label: t.pages.services.cta, to: "/#contact" }}
        media={
          <div
            className="relative w-[220px] overflow-hidden lg:w-[340px]"
            style={{ aspectRatio: visual.frame }}
          >
            <img
              src={visual.image}
              alt=""
              aria-hidden="true"
              className={cn("absolute max-w-none", visual.flipX && "-scale-x-100")}
              style={visual.crop}
            />
          </div>
        }
      />

      {/* Intro */}
      <section className="container-positivus mt-[50px] lg:mt-[90px]">
        <Reveal variant="up">
          <div className="card-positivus bg-grey p-[30px] sm:p-[50px]">
            <p className="max-w-[860px] text-[18px] sm:text-[20px] sm:leading-8">
              {service.intro}
            </p>
          </div>
        </Reveal>
      </section>

      {/* Deliverables */}
      <section className="container-positivus mt-[60px] lg:mt-[100px]">
        <Reveal variant="right">
          <h2 className="text-[30px] font-medium sm:text-[40px]">
            <Highlight>{t.pages.common.whatYouGet}</Highlight>
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-[30px] md:grid-cols-2 lg:gap-10">
          {service.deliverables.map((item, i) => (
            <Reveal key={item.title} variant="up" delay={(i % 2) * 110} className="h-full">
              <article
                className={cn(
                  "card-positivus card-hover flex h-full flex-col gap-4 p-[30px] sm:p-[40px]",
                  i % 3 === 1 ? "bg-dark text-white" : "bg-background",
                )}
              >
                <span
                  className={cn(
                    "text-[28px] font-medium leading-none",
                    i % 3 === 1 ? "text-primary" : "text-foreground/40",
                  )}
                >
                  <Ltr>{String(i + 1).padStart(2, "0")}</Ltr>
                </span>
                <h3 className="text-[20px] font-medium sm:text-[24px]">{item.title}</h3>
                <p className="text-[16px] sm:text-[18px]">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Outcomes */}
      <section className="container-positivus mt-[60px] lg:mt-[100px]">
        <Reveal variant="scale">
          <div className="card-positivus flex flex-col gap-8 bg-primary p-[30px] sm:p-[50px]">
            <h2 className="text-[26px] font-medium sm:text-[34px]">
              {t.pages.common.outcomes}
            </h2>
            <ul className="flex flex-col gap-5">
              {service.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-4 text-[16px] sm:text-[18px]">
                  <span
                    aria-hidden="true"
                    className="mt-[6px] h-3 w-3 shrink-0 rounded-full bg-dark"
                  />
                  {outcome}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Other services */}
      <section className="container-positivus mt-[60px] lg:mt-[100px]">
        <Reveal variant="right">
          <h2 className="text-[26px] font-medium sm:text-[34px]">
            <Highlight>{t.pages.services.label}</Highlight>
          </h2>
        </Reveal>
        <div className="mt-8 flex flex-wrap gap-3">
          {others.map((other) => (
            <Link
              key={other.v.slug}
              to={`/services/${other.v.slug}`}
              className="rounded-button border border-dark px-5 py-3 text-[16px] transition-colors duration-200 hover:bg-dark hover:text-dark-foreground sm:text-[18px]"
            >
              {other.copy.title}
            </Link>
          ))}
        </div>
      </section>

      <CtaProposal />
      <ContactSection />
    </PageLayout>
  );
};

export default ServiceDetail;
