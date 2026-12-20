import { useNavigate } from "react-router-dom";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { submitLead, LIMITS, type LeadSource, type LeadInput } from "@/lib/leads";
import HoneypotField, { HONEYPOT_NAME } from "@/components/HoneypotField";
import { cn } from "@/lib/utils";

export type ContactIntent = "contact" | "quote" | "consult";

const field =
  "w-full rounded-button border border-black bg-white px-[20px] py-[14px] text-[16px] text-foreground placeholder:text-placeholder " +
  "transition-[transform,box-shadow] duration-300 ease-smooth " +
  "focus:-translate-y-[2px] focus:shadow-[0px_4px_0px_0px_hsl(var(--dark))] focus:outline-none";

const ContactModal = ({
  open,
  intent,
  estimate,
  onClose,
}: {
  open: boolean;
  intent: ContactIntent;
  estimate?: LeadInput["estimate"];
  onClose: () => void;
}) => {
  const { t, lang } = useLanguage();
  const navigate = useNavigate();
  const [sending, setSending] = useState(false);

  const copy = {
    contact: { title: t.modal.contactTitle, blurb: t.modal.contactBlurb },
    quote: { title: t.modal.quoteTitle, blurb: t.modal.quoteBlurb },
    consult: { title: t.modal.consultTitle, blurb: t.modal.consultBlurb },
  }[intent];

  const SOURCE: Record<ContactIntent, LeadSource> = {
    contact: "contact_modal",
    quote: "quote_modal",
    consult: "consult_modal",
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    const data = new FormData(e.currentTarget as HTMLFormElement);
    await submitLead(
      {
        source: SOURCE[intent],
        trap: (data.get(HONEYPOT_NAME) as string | null) ?? undefined,
        name: data.get("name") as string,
        email: data.get("email") as string,
        message: data.get("message") as string,
        estimate,
      },
      lang,
    );
    setSending(false);
    onClose();
    navigate("/thank-you");
  };

  return (
    <Modal open={open} onClose={onClose} title={copy.title} blurb={copy.blurb}>
      <form onSubmit={handleSubmit} className="relative flex flex-col gap-5">
        <HoneypotField />
        <div className="flex flex-col gap-[5px]">
          <label htmlFor="modal-name" className="text-[15px]">
            {t.contact.name}
          </label>
          <input
            id="modal-name"
            name="name"
            required
            maxLength={LIMITS.name}
            autoComplete="name"
            placeholder={t.contact.namePlaceholder}
            className={field}
          />
        </div>

        <div className="flex flex-col gap-[5px]">
          <label htmlFor="modal-email" className="text-[15px]">
            {t.contact.email}
          </label>
          <input
            id="modal-email"
            name="email"
            type="email"
            required
            maxLength={LIMITS.email}
            autoComplete="email"
            placeholder={t.contact.emailPlaceholder}
            className={field}
          />
        </div>

        <div className="flex flex-col gap-[5px]">
          <label htmlFor="modal-message" className="text-[15px]">
            {t.contact.message}
          </label>
          <textarea
            id="modal-message"
            name="message"
            rows={4}
            required
            maxLength={LIMITS.message}
            placeholder={t.contact.messagePlaceholder}
            className={cn(field, "resize-none")}
          />
        </div>

        <Button type="submit" className="w-full" disabled={sending}>
          {t.contact.send}
        </Button>
      </form>
    </Modal>
  );
};

export default ContactModal;
