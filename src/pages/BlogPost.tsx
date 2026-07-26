import { Link, useParams } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import PageHero from "@/components/layout/PageHero";
import Highlight from "@/components/ui/Highlight";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import CtaProposal from "@/components/CtaProposal";
import { useLanguage } from "@/i18n/LanguageProvider";
import { POST_META, POST_COPY } from "@/content/blog";

/** Template for /blog/:slug. */
const BlogPost = () => {
  const { slug } = useParams();
  const { t, lang } = useLanguage();
  const common = t.pages.common;

  const index = POST_META.findIndex((p) => p.slug === slug);
  const meta = index >= 0 ? POST_META[index] : null;
  const post = index >= 0 ? POST_COPY[lang][index] : null;

  if (!meta || !post) {
    return (
      <PageLayout title={common.notFoundTitle} description={common.notFoundBody}>
        <section className="container-positivus py-[80px] text-center">
          <h1 className="text-[36px] font-medium">{common.notFoundTitle}</h1>
          <p className="mx-auto mt-6 max-w-[420px] text-[18px]">{common.notFoundBody}</p>
          <Link to="/blog" className="mt-8 inline-block">
            <Button>{common.backToBlog}</Button>
          </Link>
        </section>
      </PageLayout>
    );
  }

  const dateFormatter = new Intl.DateTimeFormat(lang === "he" ? "he-IL" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const others = POST_META.map((m, i) => ({ meta: m, copy: POST_COPY[lang][i] }))
    .filter((o) => o.meta.slug !== slug)
    .slice(0, 3);

  return (
    <PageLayout title={`${post.title} — Positivus`} description={post.excerpt}>
      <PageHero
        label={post.category}
        title={post.title}
        description={post.excerpt}
        crumbs={[
          { label: t.nav.home, to: "/" },
          { label: t.pages.blog.label, to: "/blog" },
          { label: post.category },
        ]}
      />

      {/* Byline */}
      <section className="container-positivus mt-[30px]">
        <Reveal variant="fade">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-foreground/60 sm:text-[16px]">
            <span>
              {common.writtenBy} {meta.author}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={meta.date}>{dateFormatter.format(new Date(meta.date))}</time>
            <span aria-hidden="true">·</span>
            <span>
              {meta.readingMinutes} {common.readingTime}
            </span>
          </p>
        </Reveal>
      </section>

      {/* Article body */}
      <section className="container-positivus mt-[40px] lg:mt-[60px]">
        <article className="flex max-w-[760px] flex-col gap-[40px]">
          {post.sections.map((section, i) => (
            <Reveal key={section.heading} variant="up" delay={Math.min(i, 3) * 80}>
              <div className="flex flex-col gap-4">
                <h2 className="text-[24px] font-medium sm:text-[30px]">
                  <Highlight>{section.heading}</Highlight>
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-[17px] sm:text-[18px] sm:leading-[1.6]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
          ))}
        </article>

        <Reveal variant="up" className="mt-[40px]">
          <Link to="/blog">
            <Button variant="outline">{common.backToBlog}</Button>
          </Link>
        </Reveal>
      </section>

      {/* More articles */}
      <section className="container-positivus mt-[60px] lg:mt-[100px]">
        <Reveal variant="right">
          <h2 className="text-[26px] font-medium sm:text-[34px]">
            <Highlight>{common.relatedArticles}</Highlight>
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-[20px] sm:grid-cols-3">
          {others.map((other) => (
            <Link
              key={other.meta.slug}
              to={`/blog/${other.meta.slug}`}
              className="card-positivus card-hover flex flex-col gap-3 bg-grey p-[24px] sm:p-[30px]"
            >
              <span className="text-[14px] text-foreground/60">{other.copy.category}</span>
              <span className="text-[17px] font-medium sm:text-[18px]">{other.copy.title}</span>
            </Link>
          ))}
        </div>
      </section>

      <CtaProposal />
    </PageLayout>
  );
};

export default BlogPost;
