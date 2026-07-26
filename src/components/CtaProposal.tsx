import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useCta } from "@/components/cta/CtaProvider";
import ctaIllustration from "@/assets/cta-illustration.svg";

/**
 * "Let's make things happen" — grey card with the star illustration
 * sitting on its right half (Figma node 336:1752).
 */
/*
 * The Figma row is 394px tall — the height of the illustration, not the 347px
 * card — so the section reserves that space and centres the card inside it.
 */
const CtaProposal = () => {
  const { t } = useLanguage();
  const { openContact } = useCta();

  return (
  <section className="container-positivus mt-[60px] lg:mt-[100px] lg:flex lg:h-[394px] lg:items-center">
    {/* The illustration deliberately overflows the card top and bottom, so
        this wrapper must not clip. */}
    <Reveal
      variant="scale"
      className="relative flex w-full flex-col gap-10 rounded-card bg-grey px-[30px] py-[40px] sm:px-[60px] lg:h-[347px] lg:flex-row lg:items-center lg:py-0"
    >
      <div className="flex max-w-[500px] flex-col items-start gap-[26px]">
        <Reveal variant="up" delay={120}>
          <h2 className="text-[26px] font-medium sm:text-[30px]">{t.proposal.title}</h2>
        </Reveal>
        <Reveal variant="up" delay={200}>
          <p className="text-[16px] sm:text-[18px]">{t.proposal.body}</p>
        </Reveal>
        <Reveal variant="up" delay={280} className="w-full sm:w-auto">
          <Button className="w-full sm:w-auto" onClick={() => openContact("quote")}>
            {t.proposal.cta}
          </Button>
        </Reveal>
      </div>

      {/* 359 x 394.269, left edge at 746/1240 of the card, vertically centred.
          Sways gently so the starburst feels alive. */}
      <div className="mx-auto w-[240px] lg:absolute lg:top-1/2 lg:mx-0 lg:w-[28.95%] lg:-translate-y-1/2 lg:[inset-inline-start:60.16%]">
        {/* The mirror lives on this wrapper so the `sway` keyframes on the
            image below aren't overwritten by a Tailwind transform. */}
        <div style={{ transform: "scaleX(-1)" }}>
          <img
            src={ctaIllustration}
            alt=""
            aria-hidden="true"
            className="w-full max-w-none animate-sway"
          />
        </div>
      </div>
    </Reveal>
  </section>
);
};

export default CtaProposal;
