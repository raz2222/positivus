import { Link, useSearchParams } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/layout/PageHero";
import Highlight from "@/components/ui/Highlight";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import ctaIllustration from "@/assets/cta-illustration.svg";
import arrowDark from "@/assets/arrow-link-dark.svg";

/**
 * Post-submit confirmation. `?type=subscribe` swaps the copy for the
 * newsletter flow; everything else gets the generic message confirmation.
 */
const ThankYou = () => {
  const { t } = useLanguage();
  const [params] = useSearchParams();
  const subscribed = params.get("type") === "subscribe";

  const title = subscribed ? t.thankYou.subscribedTitle : t.thankYou.title;
  const body = subscribed ? t.thankYou.subscribedBody : t.thankYou.body;

  return (
    <PageLayout title={t.thankYou.metaTitle} description={t.thankYou.metaDescription}>
      <PageHero
        label={t.thankYou.label}
        title={title}
        description={body}
        crumbs={[{ label: t.nav.home, to: "/" }, { label: t.thankYou.label }]}
        media={
          <img
            src={ctaIllustration}
            alt=""
            aria-hidden="true"
            className="w-[220px] animate-sway lg:w-[320px]"
          />
        }
      />

      <section className="container-positivus mt-[50px] lg:mt-[90px]">
        <Reveal variant="right">
          <h2 className="text-[26px] font-medium sm:text-[34px]">
            <Highlight>{t.thankYou.nextHeading}</Highlight>
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-[30px] md:grid-cols-3 lg:gap-10">
          {t.thankYou.next.map((item, i) => (
            <Reveal key={item.title} variant="up" delay={i * 110} className="h-full">
              <Link
                to={item.to}
                className={`card-positivus card-hover group/card flex h-full flex-col justify-between gap-6 p-[30px] sm:p-[35px] ${
                  i === 1 ? "bg-primary" : "bg-grey"
                }`}
              >
                <div className="flex flex-col gap-3">
                  <h3 className="text-[20px] font-medium sm:text-[24px]">{item.title}</h3>
                  <p className="text-[16px] sm:text-[17px]">{item.body}</p>
                </div>
                <span className="flex items-center gap-3 text-[17px]">
                  <span className="flip-rtl shrink-0">
                    <img
                      src={arrowDark}
                      alt=""
                      className="h-[36px] w-[36px] transition-transform duration-300 ease-springy group-hover/card:rotate-45"
                    />
                  </span>
                  <span className="link-underline">{item.cta}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal variant="up" className="mt-10">
          <Link to="/">
            <Button variant="outline">{t.thankYou.backHome}</Button>
          </Link>
        </Reveal>
      </section>
    </PageLayout>
  );
};

export default ThankYou;
