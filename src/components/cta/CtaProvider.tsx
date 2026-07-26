import { createContext, useCallback, useContext, useMemo, useState } from "react";
import ContactModal, { type ContactIntent } from "./ContactModal";
import CalculatorModal from "./CalculatorModal";

type Dialog = { kind: "contact"; intent: ContactIntent } | { kind: "calculator" } | null;

interface CtaContextValue {
  /** Opens the lead form. `intent` picks the heading and default topic. */
  openContact: (intent?: ContactIntent) => void;
  openCalculator: () => void;
  close: () => void;
}

const CtaContext = createContext<CtaContextValue | null>(null);

/**
 * Owns the two site-wide dialogs so any CTA button can open one without
 * every page wiring up its own state.
 */
export const CtaProvider = ({ children }: { children: React.ReactNode }) => {
  const [dialog, setDialog] = useState<Dialog>(null);

  const close = useCallback(() => setDialog(null), []);
  const openContact = useCallback(
    (intent: ContactIntent = "contact") => setDialog({ kind: "contact", intent }),
    [],
  );
  const openCalculator = useCallback(() => setDialog({ kind: "calculator" }), []);

  const value = useMemo(
    () => ({ openContact, openCalculator, close }),
    [openContact, openCalculator, close],
  );

  return (
    <CtaContext.Provider value={value}>
      {children}
      <ContactModal
        open={dialog?.kind === "contact"}
        intent={dialog?.kind === "contact" ? dialog.intent : "contact"}
        onClose={close}
      />
      <CalculatorModal
        open={dialog?.kind === "calculator"}
        onClose={close}
        onRequestContact={() => openContact("quote")}
      />
    </CtaContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCta = () => {
  const ctx = useContext(CtaContext);
  if (!ctx) throw new Error("useCta must be used inside a CtaProvider");
  return ctx;
};
