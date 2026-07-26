import { Link } from "react-router-dom";
import Button from "@/components/ui/Button";
import Highlight from "@/components/ui/Highlight";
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

            <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 sm:gap-x-10">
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

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-5 rounded-button bg-dark-surface px-[20px] py-[30px] sm:px-[40px] sm:py-[58px] md:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                {t.footer.emailPlaceholder}
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder={t.footer.emailPlaceholder}
                className="w-full rounded-button border border-white bg-transparent px-[25px] py-[18px] text-[16px] text-white placeholder:text-white focus:outline-none focus:ring-2 focus:ring-ring sm:px-[35px] sm:py-[22px] sm:text-[18px] md:w-[285px]"
              />
              <Button type="submit" variant="lime" className="shrink-0">
                {t.footer.subscribe}
              </Button>
            </form>
          </div>
        </div>

        <div className="flex flex-col gap-[30px] lg:gap-[50px]">
          <div aria-hidden="true" className="h-px w-full bg-white" />
          <div className="flex flex-col items-center gap-[15px] text-[16px] leading-7 text-white sm:flex-row sm:gap-10 sm:text-[18px]">
            <p>{t.footer.copyright}</p>
            <a
              href="#privacy"
              className="underline decoration-solid underline-offset-2 transition-colors duration-300 hover:text-primary"
            >
              {t.footer.privacy}
            </a>
          </div>
        </div>
      </footer>
    </Reveal>
  );
};

export default Footer;
