import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

/**
 * Null when the env vars are missing, so a local checkout without a `.env`
 * still runs — forms just fall back to navigating to /thank-you without
 * persisting. Never throw at module scope over config.
 */
export const supabase =
  url && key
    ? createClient(url, key, { auth: { persistSession: false } })
    : null;

export const isSupabaseConfigured = supabase !== null;
