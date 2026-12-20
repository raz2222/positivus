import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import CtaProposal from "@/components/CtaProposal";
import { useLanguage } from "@/i18n/LanguageProvider";
import { POST_META, POST_COPY } from "@/content/blog";
import { cn } from "@/lib/utils";
import svcContent from "@/assets/svc-content.png";
import caseArrow from "@/assets/case-arrow.svg";

const Blog = () => {
  const { t, lang } = useLanguage();
  const page = t.pages.blog;
  const posts = POST_COPY[lang];
  const [category, setCategory] = useState<string | null>(null);

  const categories = useMemo(
    () => Array.from(new Set(posts.map((p) => p.category))),
    [posts],
  );

  const dateFormatter = new Intl.DateTimeFormat(lang === "he" ? "he-IL" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const visible = POST_META.map((meta, i) => ({ meta, copy: posts[i] })).filter(
    (item) => !category || item.copy.category === category,
  );

  return (
    <PageLayout title={page.metaTitle} description={page.metaDescription}>
      <PageHero
        label={page.label}
        title={page.title}
        description={page.description}
        crumbs={[{ label: t.nav.home, to: "/" }, { label: page.label }]}
        media={
          <img
            src={svcContent}
            alt=""
            aria-hidden="true"
            className="w-[220px] animate-float lg:w-[320px]"
          />
        }
      />

      {/* Category filter */}
      <section className="container-positivus mt-[50px] lg:mt-[80px]">
        <div className="flex flex-wrap gap-3" role="group" aria-label={page.label}>
          <button
            type="button"
            onClick={() => setCategory(null)}
            aria-pressed={category === null}
            className={cn(
              "rounded-button border border-dark px-5 py-3 text-[16px] transition-colors duration-200 sm:text-[18px]",
              category === null ? "bg-dark text-dark-foreground" : "hover:bg-dark/10",
            )}
          >
            {page.allCategories}
          </button>
          {categories.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => setCategory(name)}
              aria-pressed={category === name}
              className={cn(
                "rounded-button border border-dark px-5 py-3 text-[16px] transition-colors duration-200 sm:text-[18px]",
                category === name ? "bg-dark text-dark-foreground" : "hover:bg-dark/10",
              )}
            >
              {name}
            </button>
          ))}
        </div>
      </section>

      {/* Post grid */}
      <section className="container-positivus mt-[30px] lg:mt-[50px]">
        {visible.length === 0 ? (
          <p className="text-[18px]">{page.empty}</p>
        ) : (
          <div className="grid grid-cols-1 gap-[30px] md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {visible.map((item, i) => (
              <Reveal key={item.meta.slug} variant="up" delay={(i % 3) * 110} className="h-full">
                <Link
                  to={`/blog/${item.meta.slug}`}
                  className={cn(
                    "card-positivus card-hover group/card flex h-full flex-col justify-between gap-6 p-[30px] sm:p-[35px]",
                    i % 4 === 1 ? "bg-primary" : i % 4 === 3 ? "bg-grey" : "bg-background",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  )}
                >
                  <div className="flex flex-col gap-4">
                    <span className="inline-flex w-fit rounded-label border border-dark px-3 py-1 text-[14px]">
                      {item.copy.category}
                    </span>
                    <h2 className="text-[20px] font-medium sm:text-[24px]">{item.copy.title}</h2>
                    <p className="text-[16px] sm:text-[17px]">{item.copy.excerpt}</p>
                  </div>

                  <div className="flex flex-col gap-4">
                    <p className="text-[14px] text-foreground/70">
                      <time dateTime={item.meta.date}>
                        {dateFormatter.format(new Date(item.meta.date))}
                      </time>
                      {" · "}
                      {item.meta.readingMinutes} {t.pages.common.readingTime}
                    </p>

                    <span className="flex items-center gap-[12px] text-[17px] leading-7 sm:text-[18px]">
                      <span className="link-underline">{t.pages.common.readArticle}</span>
                      <span className="flip-rtl inline-block">
                        <span className="relative block h-[10px] w-[17.321px] transition-transform duration-300 ease-springy group-hover/card:translate-x-2">
                          <img
                            src={caseArrow}
                            alt=""
                            className="absolute block max-w-none [filter:invert(1)]"
                            style={{
                              top: "-49.94%",
                              right: "-8.66%",
                              bottom: "-45.4%",
                              left: "-8.66%",
                            }}
                          />
                        </span>
                      </span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <CtaProposal />
    </PageLayout>
  );
};

export default Blog;
