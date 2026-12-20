import { Link } from "react-router-dom";
import Highlight from "@/components/ui/Highlight";
import FooterForms from "@/components/FooterForms";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import footerLogoIcon from "@/assets/footer-logo-icon.svg";
import footerLogoWordmark from "@/assets/footer-logo-wordmark.svg";
import footerSocial from "@/assets/footer-social.svg";

const Footer = () => {
  const { t } = useLanguage();

  const navLinks = [
    { label: t.nav.about, to: "/about" },
    { label: t.nav.services, to: "/services" },
    { label: t.nav.useCases, to: "/use-cases" },
    { label: t.nav.pricing, to: "/pricing" },
    { label: t.nav.blog, to: "/blog" },
  ];

  const legalLinks = [
    { label: t.footer.privacy, to: "/privacy" },
    { label: t.footer.terms, to: "/terms" },
    { label: t.footer.cookies, to: "/cookies" },
    { label: t.footer.accessibility, to: "/accessibility" },
  ];

  return (
    <Reveal variant="up" className="container-positivus mt-[60px] lg:mt-[140px]">
      <footer className="flex flex-col gap-[40px] rounded-t-card bg-dark px-[20px] pb-[30px] pt-[40px] sm:px-[60px] sm:pt-[50px] lg:gap-[50px] lg:pb-[50px] lg:pt-[55px]">
        <div className="flex flex-col gap-[40px] lg:gap-[66px]">
          {/* Logo · navigation · social */}
          <div className="flex flex-col items-center gap-[30px] lg:flex-row lg:justify-between lg:gap-[155px]">
            <Link
              to="/"
              dir="ltr"
              className="flex h-[29px] items-center gap-[6px]"
              aria-label={t.nav.home}
            >
              <img src={footerLogoIcon} alt="" className="h-full w-auto" />
              <img src={footerLogoWordmark} alt="Positivus" className="h-[79.34%] w-auto" />
            </Link>

            <nav
              aria-label={t.footer.navLabel}
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 sm:gap-x-10">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="whitespace-nowrap text-[16px] text-white underline decoration-solid underline-offset-2 transition-[color,transform] duration-300 ease-smooth hover:-translate-y-[2px] hover:text-primary sm:text-[18px]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <img
              src={footerSocial}
              alt={t.footer.social}
              className="h-[30px] w-[130px] shrink-0"
            />
          </div>

          {/* Contact details · newsletter */}
          <div className="flex flex-col gap-[40px] lg:flex-row lg:justify-between lg:gap-[154px]">
            <div className="flex flex-col items-center gap-[27px] lg:items-start">
              <h2 className="text-[20px] font-medium">
                <Highlight>{t.footer.contactUs}</Highlight>
              </h2>
              <address className="flex flex-col items-center gap-5 text-[16px] not-italic text-white sm:text-[18px] lg:items-start lg:text-start">
                <p>{t.footer.email}</p>
                <p>{t.footer.phone}</p>
                <p>
                  {t.footer.addressLine1}
                  <br />
                  {t.footer.addressLine2}
                </p>
              </address>
            </div>

            <FooterForms />
          </div>
        </div>

        <div className="flex flex-col gap-[30px] lg:gap-[50px]">
          <div aria-hidden="true" className="h-px w-full bg-white" />
          <div className="flex flex-col items-center gap-[15px] text-[16px] leading-7 text-white sm:text-[18px] lg:flex-row lg:justify-between lg:gap-10">
            <div className="flex flex-col items-center gap-[15px] sm:flex-row sm:flex-wrap sm:gap-x-10 sm:gap-y-2">
              <p>{t.footer.copyright}</p>
              <nav aria-label={t.footer.legalLabel}>
                <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:gap-x-8">
                  {legalLinks.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="underline decoration-solid underline-offset-2 transition-colors duration-300 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Studio credit. Small on purpose: it signs the work, it is not part of it. */}
            <a
              href="https://madebyraz.co.il"
              target="_blank"
              rel="noopener"
              dir="ltr"
              className="flex shrink-0 items-center gap-2 rounded-[6px] text-[14px] text-white/80 transition-colors duration-300 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
            >
              <img src="/madebyraz.svg" alt="" width={20} height={20} className="h-5 w-5" />
              <span>{t.footer.madeBy}</span>
              <span className="sr-only"> {t.footer.newTab}</span>
            </a>
          </div>
        </div>
      </footer>
    </Reveal>
  );
};

export default Footer;
