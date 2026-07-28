import { useMemo, useState } from "react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Ltr from "@/components/ui/Ltr";
import { useLanguage } from "@/i18n/LanguageProvider";
import { SERVICE_VISUALS, SERVICE_COPY } from "@/content/services";
import { cn } from "@/lib/utils";

/** Base monthly fee per channel, indexed to SERVICE_VISUALS order. */
const CHANNEL_BASE = [1400, 1600, 1200, 900, 1300, 1100];

/** Multipliers for market scope, content production and reporting depth. */
const SCOPE_MULTIPLIER = [1, 1.45, 2.1];
const CONTENT_ADDON = [0, 900, 2200];
const REPORTING_ADDON = [0, 600, 1500];

/** Bundling discount — running more channels together costs less per channel. */
const bundleFactor = (n: number) => (n <= 1 ? 1 : n === 2 ? 0.95 : n === 3 ? 0.9 : 0.85);

const CURRENCY = { en: { code: "USD", locale: "en-US" }, he: { code: "ILS", locale: "he-IL" } };
/** Rough USD -> ILS so the Hebrew figures read sensibly. */
const RATE = { en: 1, he: 3.7 };

const CalculatorModal = ({
  open,
  onClose,
  onRequestContact,
}: {
  open: boolean;
  onClose: () => void;
  onRequestContact: (estimate?: {
    amount: number;
    currency: string;
    input: Record<string, unknown>;
  }) => void;
}) => {
  const { t, lang } = useLanguage();
  const c = t.calculator;
  const services = SERVICE_COPY[lang];

  const [channels, setChannels] = useState<number[]>([0]);
  const [scope, setScope] = useState(0);
  const [content, setContent] = useState(0);
  const [reporting, setReporting] = useState(0);

  const toggle = (i: number) =>
    setChannels((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));

  const reset = () => {
    setChannels([0]);
    setScope(0);
    setContent(0);
    setReporting(0);
  };

  const estimate = useMemo(() => {
    if (channels.length === 0) return null;
    const base = channels.reduce((sum, i) => sum + CHANNEL_BASE[i], 0);
    const total =
      base * SCOPE_MULTIPLIER[scope] * bundleFactor(channels.length) +
      CONTENT_ADDON[content] +
      REPORTING_ADDON[reporting];
    const converted = total * RATE[lang];
    // round to the nearest 100 so it reads as an estimate, not a quote
    return Math.round(converted / 100) * 100;
  }, [channels, scope, content, reporting, lang]);

  const money = (v: number) =>
    new Intl.NumberFormat(CURRENCY[lang].locale, {
      style: "currency",
      currency: CURRENCY[lang].code,
      maximumFractionDigits: 0,
    }).format(v);

  const Chip = ({
    active,
    onClick,
    children,
  }: {
    active: boolean;
    onClick: () => void;
    children: React.ReactNode;
  }) => (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-button border border-dark px-4 py-3 text-start text-[15px] transition-all duration-200",
        active
          ? "bg-dark text-dark-foreground shadow-[0px_3px_0px_0px_hsl(var(--primary))]"
          : "bg-background hover:bg-dark/5",
      )}
    >
      {children}
    </button>
  );

  return (
    <Modal open={open} onClose={onClose} title={c.title} blurb={c.blurb} size="lg">
      <div className="flex flex-col gap-8">
        {/* Channels */}
        <fieldset className="flex flex-col gap-3">
          <legend className="mb-2 text-[17px] font-medium">{c.servicesLabel}</legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SERVICE_VISUALS.map((visual, i) => {
              const active = channels.includes(i);
              return (
                <button
                  key={visual.slug}
                  type="button"
                  onClick={() => toggle(i)}
                  aria-pressed={active}
                  className={cn(
                    "flex items-center gap-3 rounded-button border border-dark p-3 text-start transition-all duration-200",
                    active
                      ? "bg-primary shadow-[0px_3px_0px_0px_hsl(var(--dark))]"
                      : "bg-background hover:bg-primary/25",
                  )}
                >
                  <span
                    className="relative block h-[38px] w-[38px] shrink-0 overflow-hidden"
                    aria-hidden="true"
                  >
                    <img
                      src={visual.image}
                      alt=""
                      className="absolute max-w-none"
                      style={visual.crop}
                    />
                  </span>
                  <span className="text-[15px] font-medium">{services[i].title}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Scope */}
        <fieldset className="flex flex-col gap-3">
          <legend className="mb-2 text-[17px] font-medium">{c.scopeLabel}</legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {c.scopes.map((s, i) => (
              <Chip key={s.label} active={scope === i} onClick={() => setScope(i)}>
                <span className="block font-medium">{s.label}</span>
                <span className="block text-[13px] opacity-70">{s.hint}</span>
              </Chip>
            ))}
          </div>
        </fieldset>

        {/* Content + reporting */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          <fieldset className="flex flex-col gap-3">
            <legend className="mb-2 text-[17px] font-medium">{c.contentLabel}</legend>
            <div className="flex flex-col gap-3">
              {c.contentOptions.map((o, i) => (
                <Chip key={o.label} active={content === i} onClick={() => setContent(i)}>
                  {o.label}
                </Chip>
              ))}
            </div>
          </fieldset>

          <fieldset className="flex flex-col gap-3">
            <legend className="mb-2 text-[17px] font-medium">{c.reportingLabel}</legend>
            <div className="flex flex-col gap-3">
              {c.reportingOptions.map((o, i) => (
                <Chip key={o.label} active={reporting === i} onClick={() => setReporting(i)}>
                  {o.label}
                </Chip>
              ))}
            </div>
          </fieldset>
        </div>

        {/* Result */}
        <div className="rounded-card border border-dark bg-dark p-[24px] text-white shadow-card sm:p-[32px]">
          {estimate === null ? (
            <p className="text-[17px]">{c.empty}</p>
          ) : (
            <>
              <p className="text-[15px] text-white/70">{c.estimateLabel}</p>
              <p className="mt-2 flex flex-wrap items-end gap-2">
                <span className="text-[40px] font-medium leading-none text-primary sm:text-[52px]">
                  <Ltr>{money(estimate)}</Ltr>
                </span>
                <span className="text-[16px] text-white/70">{c.perMonth}</span>
              </p>
              <p className="mt-4 text-[14px] text-white/60">{c.disclaimer}</p>
            </>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button
              variant="lime"
              className="w-full sm:w-auto"
              onClick={() => {
                onClose();
                onRequestContact(
                  estimate === null
                    ? undefined
                    : {
                        amount: estimate,
                        currency: CURRENCY[lang].code,
                        input: {
                          channels: channels.map((i) => SERVICE_VISUALS[i].slug),
                          scope,
                          content,
                          reporting,
                        },
                      },
                );
              }}
              disabled={estimate === null}
            >
              {c.cta}
            </Button>
            <button
              type="button"
              onClick={reset}
              className="rounded-button border border-white px-6 py-4 text-[16px] text-white transition-colors duration-200 hover:bg-white hover:text-dark"
            >
              {c.reset}
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default CalculatorModal;
