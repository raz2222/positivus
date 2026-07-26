import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Button from "@/components/ui/Button";
import LanguageToggle from "@/components/ui/LanguageToggle";
import MegaMenu from "@/components/MegaMenu";
import { useCta } from "@/components/cta/CtaProvider";
import { useLanguage } from "@/i18n/LanguageProvider";
import { SERVICE_VISUALS, SERVICE_COPY } from "@/content/services";
import { cn } from "@/lib/utils";
import logoIcon from "@/assets/logo-icon.svg";
import logoWordmark from "@/assets/logo-wordmark.svg";

/**
 * Static in its Figma position at the top of the page. Once you scroll past
 * the hero it detaches into a condensed, blurred bar that slides down —
 * scrolling back up to the top restores the exact original layout.
 */
const Navbar = () => {
  const { t, lang } = useLanguage();
  const { openCalculator } = useCta();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [pinned, setPinned] = useState(false);

  const services = SERVICE_COPY[lang];

  const navLinks = [
    { label: t.nav.about, to: "/about" },
    { label: t.nav.services, to: "/services" },
    { label: t.nav.useCases, to: "/use-cases" },
    { label: t.nav.pricing, to: "/pricing" },
    { label: t.nav.blog, to: "/blog" },
  ];

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setPinned(window.scrollY > 420);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const closeDrawer = () => {
    setOpen(false);
    setServicesOpen(false);
  };

  return (
    <header
      className={cn(
        "container-positivus z-40 transition-[padding] duration-300 ease-smooth",
        pinned
          ? "fixed inset-x-0 top-0 animate-fade-in bg-background/85 py-3 shadow-[0_1px_0_0_rgba(25,26,35,0.08)] backdrop-blur-md"
          : "pt-[30px] lg:pt-[60px]",
      )}
    >
      <nav className="flex items-center justify-between gap-4">
        <Link
          to="/"
          className="group flex shrink-0 items-center py-[10px]"
          aria-label={t.nav.home}
        >
          {/* Logo: 36px star + wordmark, 219.537 x 36 total. The wordmark is a
              Latin lockup, so it stays LTR in both languages. */}
          <span
            dir="ltr"
            className="flex h-[26px] w-[159px] items-center gap-[8px] sm:h-[29px] sm:w-[177px] lg:h-[36px] lg:w-[219.537px]"
          >
            <img
              src={logoIcon}
              alt=""
              className="h-full w-auto transition-transform duration-500 ease-springy group-hover:rotate-90"
            />
            <img src={logoWordmark} alt="Positivus" className="h-[79.34%] w-auto" />
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center justify-center gap-6 lg:flex xl:gap-10">
          {navLinks.map((link) =>
            link.to === "/services" ? (
              <MegaMenu key={link.label} pinned={pinned} />
            ) : (
              <Link
                key={link.label}
                to={link.to}
                className="nav-link link-underline whitespace-nowrap text-[18px] leading-7 xl:text-[20px]"
              >
                {link.label}
              </Link>
            ),
          )}
          <LanguageToggle />
          {/* The quote CTA is the calculator's entry point. */}
          <Button variant="outline" onClick={openCalculator}>
            {t.nav.requestQuote}
          </Button>
        </div>

        {/* Mobile trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={t.nav.toggleMenu}
            className="flex h-11 w-11 flex-col items-center justify-center gap-[6px]"
          >
            <span
              className={cn(
                "h-[2px] w-7 bg-dark transition-transform duration-300 ease-smooth",
                open && "translate-y-[8px] rotate-45",
              )}
            />
            <span
              className={cn(
                "h-[2px] w-7 bg-dark transition-opacity duration-200",
                open && "opacity-0",
              )}
            />
            <span
              className={cn(
                "h-[2px] w-7 bg-dark transition-transform duration-300 ease-smooth",
                open && "-translate-y-[8px] -rotate-45",
              )}
            />
          </button>
        </div>
      </nav>

      {/* Mobile drawer — animates open without a hard-coded height. */}
      <div className="grid-collapse lg:hidden" data-open={open} aria-hidden={!open}>
        <div>
          <div className="mb-2 mt-6 flex max-h-[72vh] flex-col items-stretch gap-4 overflow-y-auto rounded-button border border-dark bg-background p-5">
            {navLinks.map((link, i) => {
              const delay = { transitionDelay: open ? `${80 + i * 45}ms` : "0ms" };
              const enter = open ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0";

              // Services expands in place, using the same icons as the
              // desktop mega menu.
              if (link.to === "/services") {
                return (
                  <div
                    key={link.label}
                    className={cn("transition-all duration-300 ease-smooth", enter)}
                    style={delay}
                  >
                    <button
                      type="button"
                      onClick={() => setServicesOpen((v) => !v)}
                      aria-expanded={servicesOpen}
                      aria-controls="mobile-services"
                      tabIndex={open ? 0 : -1}
                      className="nav-link flex w-full items-center justify-between gap-3 text-[18px] leading-7"
                    >
                      {link.label}
                      <svg
                        width="12"
                        height="8"
                        viewBox="0 0 11 7"
                        aria-hidden="true"
                        className={cn(
                          "shrink-0 transition-transform duration-300 ease-smooth",
                          servicesOpen && "rotate-180",
                        )}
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

                    <div
                      id="mobile-services"
                      className="grid-collapse"
                      data-open={servicesOpen}
                      aria-hidden={!servicesOpen}
                    >
                      <div>
                        <div className="mt-3 flex flex-col gap-1 border-s-2 border-primary ps-3">
                          {SERVICE_VISUALS.map((visual, si) => (
                            <Link
                              key={visual.slug}
                              to={`/services/${visual.slug}`}
                              onClick={closeDrawer}
                              tabIndex={open && servicesOpen ? 0 : -1}
                              className="flex items-center gap-3 rounded-button p-2 transition-colors duration-200 hover:bg-primary/25"
                            >
                              <span
                                className="relative block h-[34px] w-[34px] shrink-0 overflow-hidden rounded-[8px] bg-grey"
                                aria-hidden="true"
                              >
                                <img
                                  src={visual.image}
                                  alt=""
                                  className="absolute max-w-none"
                                  style={visual.crop}
                                />
                              </span>
                              <span className="text-[15px] font-medium">
                                {services[si].title}
                              </span>
                            </Link>
                          ))}

                          <Link
                            to="/services"
                            onClick={closeDrawer}
                            tabIndex={open && servicesOpen ? 0 : -1}
                            className="link-underline mt-1 ps-2 text-[15px]"
                          >
                            {t.megaMenu.viewAll}
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={closeDrawer}
                  tabIndex={open ? 0 : -1}
                  className={cn(
                    "nav-link text-[18px] leading-7 transition-all duration-300 ease-smooth",
                    enter,
                  )}
                  style={delay}
                >
                  {link.label}
                </Link>
              );
            })}

            <Button
              variant="outline"
              className="w-full"
              tabIndex={open ? 0 : -1}
              onClick={() => {
                closeDrawer();
                openCalculator();
              }}
            >
              {t.nav.requestQuote}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
