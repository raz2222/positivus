import { Fragment } from "react";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import { CASE_SLUGS } from "@/content/caseStudies";
import caseArrow from "@/assets/case-arrow.svg";

/** 17.321 x 10 arrow whose SVG bounds overflow the box, exactly as in Figma. */
const CaseArrow = () => (
  <span className="relative block h-[10px] w-[17.321px] shrink-0">
    <img
      src={caseArrow}
      alt=""
      className="absolute block max-w-none"
      style={{ top: "-49.94%", right: "-8.66%", bottom: "-45.4%", left: "-8.66%" }}
    />
  </span>
);

const CaseStudies = () => {
  const { t } = useLanguage();
  const cases = t.cases.items;

  return (
  <section id="use-cases" className="container-positivus mt-[60px] lg:mt-[140px]">
    <SectionHeading
      title={t.cases.heading}
      description={t.cases.description}
      descriptionClassName="md:max-w-[580px]"
    />

    <Reveal
      variant="scale"
      className="mt-10 rounded-card bg-dark px-[30px] py-[40px] sm:px-[60px] sm:py-[70px] lg:mt-20"
    >
      <div className="flex flex-col gap-[30px] lg:flex-row lg:items-center lg:gap-16">
        {cases.map((text, i) => (
          <Fragment key={i}>
            <Reveal variant="up" delay={150 + i * 120} className="flex flex-1">
              <div className="flex flex-col items-start gap-5">
                <p className="text-[16px] text-white sm:text-[18px]">{text}</p>
                <Link
                  to={`/use-cases/${CASE_SLUGS[i]}`}
                  className="group flex items-center gap-[15px] text-[18px] leading-7 text-primary sm:text-[20px]"
                >
                  <span className="link-underline">{t.cases.learnMore}</span>
                  <span className="flip-rtl inline-block">
                    <span className="inline-block transition-transform duration-300 ease-springy group-hover:translate-x-2">
                      <CaseArrow />
                    </span>
                  </span>
                </Link>
              </div>
            </Reveal>

            {/* Vertical rule between columns; hidden once stacked. */}
            {i < cases.length - 1 && (
              <div
                aria-hidden="true"
                className="hidden h-[186px] w-px shrink-0 origin-top bg-white lg:block"
              />
            )}
          </Fragment>
        ))}
      </div>
    </Reveal>
  </section>
);
};

export default CaseStudies;
