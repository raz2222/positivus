import { Link } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import Highlight from "@/components/ui/Highlight";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import Ltr from "@/components/ui/Ltr";
import { useLanguage } from "@/i18n/LanguageProvider";
import heroGroup from "@/assets/hero-group.svg";
import arrowDark from "@/assets/arrow-link-dark.svg";

const NotFound = () => {
  const { t } = useLanguage();
  const page = t.notFoundPage;

  const popular = [
    { label: t.nav.services, to: "/services" },
    { label: t.nav.useCases, to: "/use-cases" },
    { label: t.nav.pricing, to: "/pricing" },
    { label: t.nav.blog, to: "/blog" },
    { label: t.nav.about, to: "/about" },
  ];

  return (
    <PageLayout title={page.metaTitle} description={page.body}>
      <section className="container-positivus mt-[40px] lg:mt-[70px]">
        <div className="flex flex-col items-start justify-between gap-[40px] lg:flex-row lg:items-center lg:gap-10">
          <div className="flex w-full flex-col items-start gap-[24px] lg:max-w-[560px]">
            <p className="animate-fade-up text-[52px] font-medium leading-none sm:text-[72px]">
              <Highlight>
                <Ltr>{page.label}</Ltr>
              </Highlight>
            </p>

            <h1
              className="animate-fade-up text-[32px] font-medium sm:text-[44px] lg:text-[52px]"
              style={{ animationDelay: "100ms" }}
            >
              {page.title}
            </h1>

            <p
              className="max-w-[520px] animate-fade-up text-[16px] sm:text-[18px] lg:text-[20px]"
              style={{ animationDelay: "200ms" }}
            >
              {page.body}
            </p>

            <div
              className="w-full animate-fade-up sm:w-auto"
              style={{ animationDelay: "300ms" }}
            >
              <Link to="/">
                <Button className="w-full sm:w-auto">{page.backHome}</Button>
              </Link>
            </div>
          </div>

          <div dir="ltr" className="flex w-full animate-fade-in justify-center lg:w-[420px] lg:shrink-0">
            <img
              src={heroGroup}
              alt=""
              aria-hidden="true"
              className="w-[240px] animate-float lg:w-[380px]"
            />
          </div>
        </div>
      </section>

      <section className="container-positivus mt-[50px] lg:mt-[90px]">
        <Reveal variant="right">
          <h2 className="text-[24px] font-medium sm:text-[30px]">
            <Highlight>{page.popular}</Highlight>
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-5">
          {popular.map((item, i) => (
            <Reveal key={item.to} variant="up" delay={i * 80} className="h-full">
              <Link
                to={item.to}
                className="card-positivus card-hover group/card flex h-full items-center justify-between gap-3 bg-grey p-[20px]"
              >
                <span className="text-[17px] font-medium">{item.label}</span>
                <span className="flip-rtl shrink-0">
                  <img
                    src={arrowDark}
                    alt=""
                    className="h-[32px] w-[32px] transition-transform duration-300 ease-springy group-hover/card:rotate-45"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </PageLayout>
  );
};

export default NotFound;
