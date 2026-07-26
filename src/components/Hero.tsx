import Button from "@/components/ui/Button";
import HeroIllustration from "@/components/HeroIllustration";
import { useCta } from "@/components/cta/CtaProvider";
import { useLanguage } from "@/i18n/LanguageProvider";

/** Above the fold, so the entrance runs on mount rather than on scroll. */
const Hero = () => {
  const { t } = useLanguage();
  const { openContact } = useCta();

  return (
    <section className="container-positivus mt-[40px] sm:mt-[50px] lg:mt-[70px]">
      <div className="flex flex-col items-start justify-between gap-[40px] sm:gap-[50px] lg:flex-row lg:gap-10">
        <div className="flex w-full flex-col items-start gap-[25px] sm:gap-[35px] lg:max-w-[531px]">
          <h1 className="animate-fade-up text-[34px] font-medium sm:text-[46px] lg:text-[52px] xl:text-[60px]">
            {t.hero.title}
          </h1>
          <p
            className="max-w-[498px] animate-fade-up text-[16px] sm:text-[18px] lg:text-[20px] lg:leading-7"
            style={{ animationDelay: "120ms" }}
          >
            {t.hero.body}
          </p>
          <div
            className="w-full animate-fade-up sm:w-auto"
            style={{ animationDelay: "240ms" }}
          >
            <Button className="w-full sm:w-auto" onClick={() => openContact("consult")}>
              {t.hero.cta}
            </Button>
          </div>
        </div>

        {/* The collage is a single artwork, so it keeps its LTR composition
            in both reading directions. */}
        <div
          dir="ltr"
          className="flex w-full animate-fade-in justify-center lg:w-[600.46px] lg:shrink-0"
        >
          <HeroIllustration />
        </div>
      </div>
    </section>
  );
};

export default Hero;
