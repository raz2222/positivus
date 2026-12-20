import { Fragment } from "react";
import { NavLink } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/layout/PageHero";
import Highlight from "@/components/ui/Highlight";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import {
  LEGAL,
  LEGAL_KEYS,
  LEGAL_PATHS,
  OPERATOR_EMAIL,
  type LegalBlock,
  type LegalKey,
} from "@/content/legal";
import { cn } from "@/lib/utils";

/** Turns the operator's address into a mailto link wherever it appears. */
const WithEmail = ({ text }: { text: string }) => {
  const parts = text.split(OPERATOR_EMAIL);
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {part}
          {i < parts.length - 1 && (
            <a
              href={`mailto:${OPERATOR_EMAIL}`}
              dir="ltr"
              className="underline decoration-solid underline-offset-2 hover:bg-primary"
            >
              {OPERATOR_EMAIL}
            </a>
          )}
        </Fragment>
      ))}
    </>
  );
};

const Block = ({ block }: { block: LegalBlock }) =>
  typeof block === "string" ? (
    <p>
      <WithEmail text={block} />
    </p>
  ) : (
    <ul className="flex flex-col gap-3">
      {block.list.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-[9px] h-2.5 w-2.5 shrink-0 rounded-full bg-dark" />
          <span>
            <WithEmail text={item} />
          </span>
        </li>
      ))}
    </ul>
  );

/**
 * Privacy, terms, cookies and accessibility: one template, four routes.
 * The copy lives in `src/content/legal.ts`, which says why it must stay true.
 */
const Legal = ({ doc }: { doc: LegalKey }) => {
  const { t, lang } = useLanguage();
  const all = LEGAL[lang];
  const page = all[doc];
  const { chrome } = all;

  return (
    <PageLayout title={page.metaTitle} description={page.metaDescription}>
      <PageHero
        label={page.label}
        title={page.title}
        description={page.intro}
        crumbs={[{ label: t.nav.home, to: "/" }, { label: page.title }]}
      />

      <section className="container-positivus mt-[50px] lg:mt-[90px]">
        <div className="flex flex-col gap-[40px] lg:flex-row lg:items-start lg:gap-[80px]">
          <article className="flex w-full max-w-[760px] flex-col gap-[40px] text-[16px] leading-7 sm:text-[18px]">
            <p className="text-[15px] text-foreground/70 sm:text-[16px]">{chrome.updated}</p>

            {page.sections.map((section) => (
              <Reveal key={section.heading} variant="up">
                <section className="flex flex-col gap-4">
                  <h2 className="text-[24px] font-medium sm:text-[30px]">{section.heading}</h2>
                  {section.body.map((block, i) => (
                    <Block key={i} block={block} />
                  ))}
                </section>
              </Reveal>
            ))}

            <div className="card-positivus flex flex-col gap-3 bg-grey p-[30px] sm:p-[40px]">
              <h2 className="text-[22px] font-medium sm:text-[26px]">
                <Highlight>{chrome.contactHeading}</Highlight>
              </h2>
              <p>
                <WithEmail text={chrome.contactBody} />
              </p>
              <p className="text-[15px] text-foreground/70 sm:text-[16px]">{chrome.notLawyer}</p>
            </div>
          </article>

          <nav
            aria-label={chrome.otherPages}
            className="card-positivus w-full bg-primary p-[30px] lg:sticky lg:top-[120px] lg:w-[320px] lg:shrink-0"
          >
            <h2 className="text-[20px] font-medium">{chrome.otherPages}</h2>
            <ul className="mt-4 flex flex-col gap-3 text-[17px]">
              {LEGAL_KEYS.map((key) => (
                <li key={key}>
                  <NavLink
                    to={LEGAL_PATHS[key]}
                    className={({ isActive }) =>
                      cn(
                        "underline decoration-solid underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                        isActive && "font-medium no-underline",
                      )
                    }
                  >
                    {all[key].title}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </PageLayout>
  );
};

export default Legal;
