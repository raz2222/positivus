import Button from "@/components/ui/Button";
import Highlight from "@/components/ui/Highlight";
import { useLanguage } from "@/i18n/LanguageProvider";
import contactIllustration from "@/assets/contact-illustration.svg";

/**
 * Page opener for /about. Mirrors the home hero's rhythm — 531px copy column
 * on the left, artwork on the right — but leads with the lime label used by
 * every section heading in the design system.
 */
const AboutHero = () => {
  const { t } = useLanguage();

  return (
    <section className="container-positivus mt-[40px] sm:mt-[50px] lg:mt-[70px]">
      <div className="flex flex-col items-start justify-between gap-[40px] lg:flex-row lg:items-center lg:gap-10">
        <div className="flex w-full flex-col items-start gap-[25px] sm:gap-[35px] lg:max-w-[560px]">
          <p className="animate-fade-up text-[30px] font-medium sm:text-[40px]">
            <Highlight>{t.about.label}</Highlight>
          </p>
          <h1
            className="animate-fade-up text-[34px] font-medium sm:text-[46px] lg:text-[52px] xl:text-[60px]"
            style={{ animationDelay: "100ms" }}
          >
            {t.about.title}
          </h1>
          <p
            className="max-w-[520px] animate-fade-up text-[16px] sm:text-[18px] lg:text-[20px] lg:leading-7"
            style={{ animationDelay: "200ms" }}
          >
            {t.about.body}
          </p>
          <div
            className="w-full animate-fade-up sm:w-auto"
            style={{ animationDelay: "300ms" }}
          >
            <Button className="w-full sm:w-auto">{t.about.cta}</Button>
          </div>
        </div>

        <div
          dir="ltr"
          className="flex w-full animate-fade-in justify-center lg:w-[480px] lg:shrink-0"
        >
          <img
            src={contactIllustration}
            alt=""
            aria-hidden="true"
            className="w-[260px] animate-sway sm:w-[360px] lg:w-full"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
