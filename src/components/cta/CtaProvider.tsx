import { createContext, useCallback, useContext, useMemo, useState } from "react";
import ContactModal, { type ContactIntent } from "./ContactModal";
import type { LeadInput } from "@/lib/leads";
import CalculatorModal from "./CalculatorModal";

type Estimate = LeadInput["estimate"];

type Dialog =
  | { kind: "contact"; intent: ContactIntent; estimate?: Estimate }
  | { kind: "calculator" }
  | null;

interface CtaContextValue {
  /**
   * Opens the lead form. `intent` picks the heading; `estimate` attaches the
   * calculator result so it is stored alongside the submission.
   */
  openContact: (intent?: ContactIntent, estimate?: Estimate) => void;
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
    (intent: ContactIntent = "contact", estimate?: Estimate) =>
      setDialog({ kind: "contact", intent, estimate }),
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
        estimate={dialog?.kind === "contact" ? dialog.estimate : undefined}
        onClose={close}
      />
      <CalculatorModal
        open={dialog?.kind === "calculator"}
        onClose={close}
        onRequestContact={(estimate) => openContact("quote", estimate)}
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
