import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  blurb?: string;
  children: React.ReactNode;
  /** Wider variant for the calculator. */
  size?: "md" | "lg";
}

/**
 * Accessible dialog: portalled to <body>, focus trapped, Escape to close,
 * background scroll locked, and click-outside to dismiss.
 */
const Modal = ({ open, onClose, title, blurb, children, size = "md" }: ModalProps) => {
  const { t, dir } = useLanguage();
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    restoreRef.current = document.activeElement as HTMLElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const focusable = () =>
      Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href],button:not([disabled]),input:not([disabled]):not([tabindex="-1"]),select,textarea,[tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((el) => el.offsetParent !== null);

    focusable()[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflow;
      restoreRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      dir={dir}
      className="fixed inset-0 z-[100] flex items-end justify-center overflow-y-auto p-0 sm:items-center sm:p-6"
    >
      <div
        className="fixed inset-0 animate-fade-in bg-dark/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn(
          "relative my-0 w-full animate-fade-up bg-background",
          "rounded-t-card border border-dark shadow-card sm:my-8 sm:rounded-card",
          "max-h-[92vh] overflow-y-auto p-[24px] sm:p-[40px]",
          size === "lg" ? "sm:max-w-[760px]" : "sm:max-w-[560px]",
        )}
      >
        <div className="flex items-start justify-between gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-[24px] font-medium sm:text-[30px]">{title}</h2>
            {blurb && <p className="text-[16px] text-foreground/70 sm:text-[17px]">{blurb}</p>}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.modal.close}
            className="-mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-dark transition-transform duration-300 ease-springy hover:scale-110 hover:bg-dark hover:text-dark-foreground"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path
                d="M1 1l14 14M15 1L1 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="mt-8">{children}</div>
      </div>
    </div>,
    document.body,
  );
};

export default Modal;
