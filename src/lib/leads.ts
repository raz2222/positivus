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

const clean = (v?: string) => {
  const t = v?.trim();
  return t ? t : null;
};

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
  if (!supabase) return { ok: false, error: "supabase not configured" };

  const { error } = await supabase.from("leads").insert({
    source: input.source,
    name: clean(input.name),
    email: clean(input.email),
    phone: clean(input.phone),
    message: clean(input.message),
    intent: clean(input.intent),
    best_time: clean(input.bestTime),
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
): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false, error: "supabase not configured" };

  const { error } = await supabase
    .from("newsletter_subscribers")
    .insert({ email: email.trim(), locale });

  if (error && error.code !== "23505") {
    console.error("[newsletter] insert failed:", error.message);
    return { ok: false, error: error.message };
  }
  return { ok: true };
}
