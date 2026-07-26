import SectionHeading from "@/components/SectionHeading";
import Highlight from "@/components/ui/Highlight";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import ctaIllustration from "@/assets/cta-illustration.svg";

/**
 * Narrative block: prose on one side, a dark mission card on the other —
 * the same two-column split the CTA section uses on the home page.
 */
const Story = () => {
  const { t } = useLanguage();

  return (
    <section className="container-positivus mt-[60px] lg:mt-[140px]">
      <SectionHeading
        title={t.about.story.heading}
        description={t.about.story.description}
        descriptionClassName="md:max-w-[440px]"
      />

      <div className="mt-10 grid grid-cols-1 gap-[30px] lg:mt-20 lg:grid-cols-2 lg:gap-10">
        <Reveal variant="up" className="h-full">
          <div className="card-positivus flex h-full flex-col gap-6 bg-grey p-[30px] sm:p-[50px]">
            {t.about.story.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-[16px] sm:text-[18px]">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal variant="up" delay={120} className="h-full">
          <div className="card-positivus relative flex h-full flex-col justify-between gap-10 overflow-hidden bg-dark p-[30px] sm:p-[50px]">
            <div className="flex flex-col items-start gap-6">
              <p className="text-[24px] font-medium sm:text-[30px]">
                <Highlight>{t.about.story.missionLabel}</Highlight>
              </p>
              <p className="max-w-[420px] text-[18px] text-white sm:text-[20px]">
                {t.about.story.mission}
              </p>
            </div>

            {/* The starburst is dark-on-dark, so it is inverted to read
                against the card. */}
            <img
              src={ctaIllustration}
              alt=""
              aria-hidden="true"
              className="pointer-events-none mx-auto w-[180px] animate-sway self-end opacity-70 invert sm:w-[220px]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Story;
