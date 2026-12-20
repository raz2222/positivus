import { supabase } from "./supabase";

export type LeadSource =
  | "contact_section"
  | "contact_modal"
  | "quote_modal"
  | "consult_modal"
  | "footer_message"
  | "footer_callback";

export interface LeadInput {
  source: LeadSource;
  /** The honeypot's value. Anything in it means a bot filled the form. */
  trap?: string;
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  intent?: string;
  bestTime?: string;
  estimate?: {
    amount: number;
    currency: string;
    input: Record<string, unknown>;
  };
}

/** Context we attach to every submission, for attribution. */
const requestContext = (locale: string) => ({
  locale,
  page_path: typeof window === "undefined" ? null : window.location.pathname,
  referrer: typeof document === "undefined" ? null : document.referrer || null,
  user_agent: typeof navigator === "undefined" ? null : navigator.userAgent,
});

/**
 * Per-field ceilings. The inputs carry the same `maxLength`, so a person never
 * meets these; they bound what a script posting through the page can write.
 * The real limit has to live in the database (see
 * `supabase/positivus_form_throttle_PROPOSED.sql`): the publishable key ships
 * in the bundle, so anyone can insert without going through this file.
 */
export const LIMITS = {
  name: 120,
  email: 254,
  phone: 40,
  message: 4000,
  intent: 40,
  bestTime: 120,
} as const;

const clean = (v?: string, max = 4000) => {
  const t = v?.trim().slice(0, max);
  return t ? t : null;
};

/** A filled honeypot. The caller still shows success; nothing is written. */
const isTrapped = (trap?: string | null) => typeof trap === "string" && trap.trim() !== "";

/**
 * Persists a form submission.
 *
 * Returns `{ ok }` rather than throwing: a database hiccup should never stop
 * someone reaching the thank-you page, and we have no way to ask them to
 * retype it. Failures are logged for debugging.
 */
export async function submitLead(
  input: LeadInput,
  locale: string,
): Promise<{ ok: boolean; error?: string }> {
  if (isTrapped(input.trap)) return { ok: true };
  if (!supabase) return { ok: false, error: "supabase not configured" };

  const { error } = await supabase.from("leads").insert({
    source: input.source,
    name: clean(input.name, LIMITS.name),
    email: clean(input.email, LIMITS.email),
    phone: clean(input.phone, LIMITS.phone),
    message: clean(input.message, LIMITS.message),
    intent: clean(input.intent, LIMITS.intent),
    best_time: clean(input.bestTime, LIMITS.bestTime),
    estimate_amount: input.estimate?.amount ?? null,
    estimate_currency: input.estimate?.currency ?? null,
    estimate_input: input.estimate?.input ?? null,
    ...requestContext(locale),
  });

  if (error) {
    console.error("[leads] insert failed:", error.message);
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

/**
 * Newsletter signup. A repeat address is a success from the visitor's point of
 * view, so the unique-violation code is swallowed deliberately.
 */
export async function subscribe(
  email: string,
  locale: string,
  trap?: string | null,
): Promise<{ ok: boolean; error?: string }> {
  if (isTrapped(trap)) return { ok: true };
  if (!supabase) return { ok: false, error: "supabase not configured" };

  const { error } = await supabase
    .from("newsletter_subscribers")
    .insert({ email: email.trim().slice(0, LIMITS.email), locale });

  if (error && error.code !== "23505") {
    console.error("[newsletter] insert failed:", error.message);
    return { ok: false, error: error.message };
  }
  return { ok: true };
}
