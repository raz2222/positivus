import { useLanguage } from "@/i18n/LanguageProvider";
import { LANGUAGES } from "@/i18n/translations";
import { cn } from "@/lib/utils";

/** Compact EN / עב switch that mirrors the button styling from the design. */
const LanguageToggle = ({ className }: { className?: string }) => {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      className={cn(
        "inline-flex shrink-0 items-center rounded-button border border-dark p-[3px]",
        className,
      )}
      role="group"
      aria-label={t.nav.language}
    >
      {LANGUAGES.map((option) => {
        const active = option.code === lang;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLang(option.code)}
            aria-pressed={active}
            lang={option.code}
            className={cn(
              "min-w-[42px] rounded-[11px] px-3 py-[6px] text-[16px] leading-6",
              "transition-colors duration-200",
              active
                ? "bg-dark text-dark-foreground"
                : "text-foreground hover:bg-dark/10",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
};

export default LanguageToggle;
