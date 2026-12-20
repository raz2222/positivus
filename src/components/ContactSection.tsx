import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import { submitLead, LIMITS } from "@/lib/leads";
import HoneypotField, { HONEYPOT_NAME } from "@/components/HoneypotField";
import contactIllustration from "@/assets/contact-illustration.svg";
import { cn } from "@/lib/utils";

type Intent = "hi" | "quote";

const inputClasses =
  "w-full rounded-button border border-black bg-white px-[20px] py-[16px] text-[16px] text-foreground placeholder:text-placeholder sm:px-[30px] sm:py-[18px] sm:text-[18px] " +
  "transition-[transform,box-shadow,border-color] duration-300 ease-smooth " +
  "hover:-translate-y-[2px] focus:-translate-y-[2px] focus:shadow-[0px_4px_0px_0px_hsl(var(--dark))] " +
  "focus:outline-none focus:ring-0";

const ContactSection = () => {
  const { t, lang } = useLanguage();
  const navigate = useNavigate();
  const [intent, setIntent] = useState<Intent>("hi");
  const [sending, setSending] = useState(false);

  const options = [
    { value: "hi" as const, label: t.contact.sayHi },
    { value: "quote" as const, label: t.contact.getQuote },
  ];

  return (
    <section id="contact" className="container-positivus mt-[60px] lg:mt-[140px]">
      <SectionHeading
        title={t.contact.heading}
        description={t.contact.description}
        descriptionClassName="md:max-w-[323px]"
      />

      <Reveal
        variant="up"
        className="relative mt-10 overflow-hidden rounded-card bg-grey px-[20px] pb-[40px] pt-[30px] sm:px-[60px] sm:pb-[50px] sm:pt-[40px] lg:mt-20 lg:px-[100px] lg:pb-[80px] lg:pt-[60px]"
      >
        <form
          className="flex w-full max-w-[556px] flex-col items-start gap-8 sm:gap-10"
          onSubmit={async (e) => {
            e.preventDefault();
            if (sending) return;
            setSending(true);
            const data = new FormData(e.currentTarget);
            await submitLead(
              {
                source: "contact_section",
                trap: (data.get(HONEYPOT_NAME) as string | null) ?? undefined,
                intent,
                name: data.get("name") as string,
                email: data.get("email") as string,
                message: data.get("message") as string,
              },
              lang,
            );
            navigate("/thank-you");
          }}
        >
          <HoneypotField />
          <fieldset className="flex flex-wrap items-start gap-[20px] sm:gap-[35px]">
            <legend className="sr-only">{t.contact.legend}</legend>
            {options.map((option) => (
              <label
                key={option.value}
                className="flex cursor-pointer items-center gap-[14px] text-[16px] sm:text-[18px]"
              >
                <input
                  type="radio"
                  name="intent"
                  value={option.value}
                  checked={intent === option.value}
                  onChange={() => setIntent(option.value)}
                  className="peer sr-only"
                />
                <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full border border-black bg-white transition-shadow peer-focus-visible:ring-2 peer-focus-visible:ring-ring">
                  <span
                    className={cn(
                      "h-4 w-4 rounded-full bg-primary transition-transform duration-300 ease-springy",
                      intent === option.value ? "scale-100" : "scale-0",
                    )}
                  />
                </span>
                {option.label}
              </label>
            ))}
          </fieldset>

          <div className="flex w-full flex-col gap-[20px] sm:gap-[25px]">
            <div className="flex flex-col gap-[5px]">
              <label htmlFor="name" className="text-[16px] leading-7">
                {t.contact.name}
              </label>
              <input
                id="name"
                name="name"
                type="text"
                maxLength={LIMITS.name}
                autoComplete="name"
                placeholder={t.contact.namePlaceholder}
                className={inputClasses}
              />
            </div>

            <div className="flex flex-col gap-[5px]">
              <label htmlFor="email" className="text-[16px] leading-7">
                {t.contact.email}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={LIMITS.email}
                autoComplete="email"
                placeholder={t.contact.emailPlaceholder}
                className={inputClasses}
              />
            </div>

            <div className="flex flex-col gap-[5px]">
              <label htmlFor="message" className="text-[16px] leading-7">
                {t.contact.message}
              </label>
              <textarea
                id="message"
                name="message"
                required
                maxLength={LIMITS.message}
                placeholder={t.contact.messagePlaceholder}
                rows={5}
                className={cn(inputClasses, "h-[150px] resize-none sm:h-[190px]")}
              />
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={sending}>
            {t.contact.send}
          </Button>
        </form>

        {/* 691.57 x 648 starburst, anchored so the card edge crops it. */}
        <div className="pointer-events-none absolute top-1/2 hidden w-[55.77%] -translate-y-1/2 lg:block lg:[inset-inline-start:70.4%]">
          <img
            src={contactIllustration}
            alt=""
            aria-hidden="true"
            className="w-full max-w-none animate-sway"
          />
        </div>
      </Reveal>
    </section>
  );
};

export default ContactSection;
