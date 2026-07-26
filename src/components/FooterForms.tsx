import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

type Tab = "subscribe" | "contact" | "callback";

const field =
  "w-full rounded-button border border-white bg-transparent px-[22px] py-[16px] text-[16px] text-white " +
  "placeholder:text-white/70 focus:outline-none focus:ring-2 focus:ring-ring";

/**
 * The dark panel in the footer. Three tabs swap the form in place — the panel
 * animates its height so the footer never jumps.
 */
const FooterForms = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("subscribe");

  const tabs: { id: Tab; label: string; blurb: string }[] = [
    { id: "subscribe", label: t.footerTabs.subscribe, blurb: t.footerTabs.subscribeBlurb },
    { id: "contact", label: t.footerTabs.contact, blurb: t.footerTabs.contactBlurb },
    { id: "callback", label: t.footerTabs.callback, blurb: t.footerTabs.callbackBlurb },
  ];

  const active = tabs.find((x) => x.id === tab)!;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(tab === "subscribe" ? "/thank-you?type=subscribe" : "/thank-you");
  };

  return (
    <div className="flex w-full flex-col gap-5 rounded-button bg-dark-surface p-[20px] sm:p-[32px] lg:max-w-[560px]">
      {/* Tabs */}
      <div role="tablist" aria-label={t.footer.contactUs} className="flex flex-wrap gap-2">
        {tabs.map((item) => (
          <button
            key={item.id}
            role="tab"
            type="button"
            aria-selected={tab === item.id}
            aria-controls={`footer-panel-${item.id}`}
            id={`footer-tab-${item.id}`}
            onClick={() => setTab(item.id)}
            className={cn(
              "rounded-button px-4 py-2 text-[15px] transition-all duration-200 sm:text-[16px]",
              tab === item.id
                ? "bg-primary text-primary-foreground"
                : "border border-white/40 text-white hover:border-white",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <p className="text-[15px] text-white/70">{active.blurb}</p>

      <form
        onSubmit={submit}
        role="tabpanel"
        id={`footer-panel-${tab}`}
        aria-labelledby={`footer-tab-${tab}`}
        className="flex animate-fade-in flex-col gap-4"
        key={tab}
      >
        {tab === "subscribe" && (
          <>
            <label htmlFor="f-sub-email" className="sr-only">
              {t.footer.emailPlaceholder}
            </label>
            <input
              id="f-sub-email"
              type="email"
              required
              placeholder={t.footer.emailPlaceholder}
              className={field}
            />
            <Button type="submit" variant="lime">
              {t.footer.subscribe}
            </Button>
          </>
        )}

        {tab === "contact" && (
          <>
            <label htmlFor="f-con-email" className="sr-only">
              {t.footer.emailPlaceholder}
            </label>
            <input
              id="f-con-email"
              type="email"
              required
              placeholder={t.footer.emailPlaceholder}
              className={field}
            />
            <label htmlFor="f-con-msg" className="sr-only">
              {t.footerTabs.messagePlaceholder}
            </label>
            <textarea
              id="f-con-msg"
              rows={3}
              required
              placeholder={t.footerTabs.messagePlaceholder}
              className={cn(field, "resize-none")}
            />
            <Button type="submit" variant="lime">
              {t.footerTabs.send}
            </Button>
          </>
        )}

        {tab === "callback" && (
          <>
            <label htmlFor="f-cb-name" className="sr-only">
              {t.footerTabs.namePlaceholder}
            </label>
            <input
              id="f-cb-name"
              required
              placeholder={t.footerTabs.namePlaceholder}
              className={field}
            />
            <div className="flex flex-col gap-4 sm:flex-row">
              <label htmlFor="f-cb-phone" className="sr-only">
                {t.footerTabs.phonePlaceholder}
              </label>
              <input
                id="f-cb-phone"
                type="tel"
                required
                placeholder={t.footerTabs.phonePlaceholder}
                className={field}
              />
              <label htmlFor="f-cb-time" className="sr-only">
                {t.footerTabs.timePlaceholder}
              </label>
              <input
                id="f-cb-time"
                placeholder={t.footerTabs.timePlaceholder}
                className={field}
              />
            </div>
            <Button type="submit" variant="lime">
              {t.footerTabs.request}
            </Button>
          </>
        )}
      </form>
    </div>
  );
};

export default FooterForms;
