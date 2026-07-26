import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useCta } from "@/components/cta/CtaProvider";
import { SERVICE_VISUALS, SERVICE_COPY } from "@/content/services";
import { cn } from "@/lib/utils";
import arrowDark from "@/assets/arrow-link-dark.svg";

/**
 * The Services entry in the top nav. Opens a panel of all six services with
 * their illustration as an icon, plus a card that launches the calculator.
 *
 * Opens on hover and on focus, closes on Escape, outside click or blur — so
 * it works with a mouse, a keyboard and a touch tap alike.
 */
const MegaMenu = ({ pinned }: { pinned: boolean }) => {
  const { t, lang } = useLanguage();
  const { openCalculator } = useCta();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number>();

  const services = SERVICE_COPY[lang];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  // Close whenever the route changes underneath us.
  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const cancelClose = () => window.clearTimeout(closeTimer.current);
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpen(false), 160);
  };

  return (
    <div
      ref={wrapRef}
      className="relative"
      onMouseEnter={() => {
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        onFocus={() => setOpen(true)}
        className="nav-link link-underline flex items-center gap-2 whitespace-nowrap text-[18px] leading-7 xl:text-[20px]"
      >
        {t.nav.services}
        <svg
          width="11"
          height="7"
          viewBox="0 0 11 7"
          aria-hidden="true"
          className={cn("transition-transform duration-300 ease-smooth", open && "rotate-180")}
        >
          <path
            d="M1 1l4.5 4.5L10 1"
            stroke="currentColor"
            strokeWidth="1.8"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {/* Panel */}
      <div
        className={cn(
          "absolute z-50 pt-4 transition-all duration-200 ease-smooth",
          // centred under the trigger, clamped to the viewport
          "left-1/2 w-[min(900px,calc(100vw-40px))] -translate-x-1/2",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0",
        )}
        style={{ top: pinned ? "100%" : "100%" }}
        aria-hidden={!open}
      >
        <div className="rounded-card border border-dark bg-background p-[24px] shadow-card sm:p-[30px]">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <div>
              <p className="text-[18px] font-medium">{t.megaMenu.heading}</p>
              <p className="text-[15px] text-foreground/60">{t.megaMenu.blurb}</p>
            </div>
            <Link
              to="/services"
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className="link-underline shrink-0 whitespace-nowrap text-[15px]"
            >
              {t.megaMenu.viewAll}
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_VISUALS.map((visual, i) => (
              <Link
                key={visual.slug}
                to={`/services/${visual.slug}`}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className="group/item flex items-start gap-3 rounded-button p-3 transition-colors duration-200 hover:bg-primary/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span
                  className="relative block h-[42px] w-[42px] shrink-0 overflow-hidden rounded-[10px] bg-grey transition-transform duration-300 ease-springy group-hover/item:scale-110"
                  aria-hidden="true"
                >
                  <img
                    src={visual.image}
                    alt=""
                    className="absolute max-w-none"
                    style={visual.crop}
                  />
                </span>
                <span className="flex flex-col">
                  <span className="text-[16px] font-medium leading-snug">
                    {services[i].title}
                  </span>
                  <span className="mt-1 line-clamp-2 text-[14px] text-foreground/60">
                    {services[i].summary}
                  </span>
                </span>
              </Link>
            ))}
          </div>

          {/* Calculator promo */}
          <button
            type="button"
            tabIndex={open ? 0 : -1}
            onClick={() => {
              setOpen(false);
              openCalculator();
            }}
            className="group/calc mt-5 flex w-full items-center justify-between gap-4 rounded-button bg-primary p-4 text-start transition-transform duration-300 ease-smooth hover:-translate-y-[3px]"
          >
            <span className="flex flex-col">
              <span className="text-[16px] font-medium">{t.megaMenu.featuredLabel}</span>
              <span className="text-[14px] text-foreground/70">{t.megaMenu.featuredBody}</span>
            </span>
            <span className="flip-rtl shrink-0">
              <img
                src={arrowDark}
                alt=""
                className="h-[38px] w-[38px] transition-transform duration-300 ease-springy group-hover/calc:rotate-45"
              />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MegaMenu;
