import { Link } from "react-router-dom";
import Highlight from "@/components/ui/Highlight";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export interface Crumb {
  label: string;
  to?: string;
}

interface PageHeroProps {
  /** Lime marker label above the title. */
  label: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
  cta?: { label: string; to: string };
  /** Optional artwork rendered beside the copy on large screens. */
  media?: React.ReactNode;
  className?: string;
}

/**
 * Standard opener for every inner page: breadcrumb, lime label, H1, lead
 * paragraph and an optional CTA — the same rhythm as the home hero.
 */
const PageHero = ({
  label,
  title,
  description,
  crumbs,
  cta,
  media,
  className,
}: PageHeroProps) => (
  <section
    className={cn("container-positivus mt-[30px] sm:mt-[40px] lg:mt-[60px]", className)}
  >
    <div className="flex flex-col items-start justify-between gap-[40px] lg:flex-row lg:items-center lg:gap-10">
      <div className="flex w-full flex-col items-start gap-[22px] sm:gap-[30px] lg:max-w-[620px]">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="animate-fade-in">
            <ol className="flex flex-wrap items-center gap-2 text-[15px] text-foreground/60">
              {crumbs.map((crumb, i) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  {crumb.to ? (
                    <Link to={crumb.to} className="link-underline hover:text-foreground">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-foreground">
                      {crumb.label}
                    </span>
                  )}
                  {i < crumbs.length - 1 && <span aria-hidden="true">/</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <p className="animate-fade-up text-[28px] font-medium sm:text-[40px]">
          <Highlight>{label}</Highlight>
        </p>

        <h1
          className="animate-fade-up text-[32px] font-medium sm:text-[44px] lg:text-[52px]"
          style={{ animationDelay: "100ms" }}
        >
          {title}
        </h1>

        {description && (
          <p
            className="max-w-[560px] animate-fade-up text-[16px] sm:text-[18px] lg:text-[20px] lg:leading-7"
            style={{ animationDelay: "200ms" }}
          >
            {description}
          </p>
        )}

        {cta && (
          <div
            className="w-full animate-fade-up sm:w-auto"
            style={{ animationDelay: "300ms" }}
          >
            <Link to={cta.to}>
              <Button className="w-full sm:w-auto">{cta.label}</Button>
            </Link>
          </div>
        )}
      </div>

      {media && (
        <div
          dir="ltr"
          className="flex w-full animate-fade-in justify-center lg:w-[420px] lg:shrink-0"
        >
          {media}
        </div>
      )}
    </div>
  </section>
);

export default PageHero;
