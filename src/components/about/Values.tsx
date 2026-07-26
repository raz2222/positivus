import SectionHeading from "@/components/SectionHeading";
import Ltr from "@/components/ui/Ltr";
import Highlight from "@/components/ui/Highlight";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

const NUMBERS = ["01", "02", "03", "04"];

/** Values grid — numbered cards echoing the working-process section. */
const Values = () => {
  const { t } = useLanguage();

  return (
    <section className="container-positivus mt-[60px] lg:mt-[140px]">
      <SectionHeading
        title={t.about.values.heading}
        description={t.about.values.description}
        descriptionClassName="md:max-w-[440px]"
      />

      <div className="mt-10 grid grid-cols-1 gap-[30px] lg:mt-20 lg:grid-cols-2 lg:gap-10">
        {t.about.values.items.map((item, i) => {
          const dark = i % 3 === 1;
          return (
            <Reveal key={item.title} variant="up" delay={(i % 2) * 110} className="h-full">
              <article
                className={cn(
                  "card-positivus card-hover flex h-full flex-col items-start gap-6 p-[30px] sm:p-[50px]",
                  dark ? "bg-dark" : "bg-grey",
                )}
              >
                <span
                  className={cn(
                    "text-[40px] font-medium leading-none sm:text-[60px]",
                    dark ? "text-white" : "text-foreground",
                  )}
                >
                  <Ltr>{NUMBERS[i]}</Ltr>
                </span>

                <h3 className="text-[22px] font-medium sm:text-[30px]">
                  <Highlight>{item.title}</Highlight>
                </h3>

                <p
                  className={cn(
                    "text-[16px] sm:text-[18px]",
                    dark ? "text-white" : "text-foreground",
                  )}
                >
                  {item.body}
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export default Values;
