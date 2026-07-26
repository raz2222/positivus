import SectionHeading from "@/components/SectionHeading";
import Ltr from "@/components/ui/Ltr";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

/** Same card language as the services grid: 1px outline + 5px solid shadow. */
const CARD_STYLES = [
  "bg-grey text-foreground",
  "bg-primary text-primary-foreground",
  "bg-dark text-dark-foreground",
  "bg-background text-foreground",
];

const Stats = () => {
  const { t } = useLanguage();

  return (
    <section className="container-positivus mt-[60px] lg:mt-[140px]">
      <SectionHeading
        title={t.about.stats.heading}
        description={t.about.stats.description}
        descriptionClassName="md:max-w-[420px]"
      />

      <div className="mt-10 grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-10">
        {t.about.stats.items.map((item, i) => (
          <Reveal key={item.label} variant="up" delay={i * 100} className="h-full">
            <article
              className={cn(
                "card-positivus card-hover flex h-full flex-col items-start justify-between gap-6 p-[30px] sm:p-[35px]",
                CARD_STYLES[i],
              )}
            >
              <p className="text-[44px] font-medium leading-none sm:text-[54px]">
                <Ltr>{item.value}</Ltr>
              </p>
              <p className="text-[16px] sm:text-[18px]">{item.label}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Stats;
