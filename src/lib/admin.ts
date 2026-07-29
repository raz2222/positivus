import { supabase } from "./supabase";
import type { LeadSource } from "./leads";

export type LeadStatus = "new" | "contacted" | "qualified" | "closed" | "spam";

export interface LeadRow {
  id: string;
  created_at: string;
  source: LeadSource;
  status: LeadStatus;
  name: string | null;
  email: string | null;
  phone: string | null;
  message: string | null;
  intent: string | null;
  best_time: string | null;
  estimate_amount: number | null;
  estimate_currency: string | null;
  estimate_input: Record<string, unknown> | null;
  locale: string | null;
  page_path: string | null;
  referrer: string | null;
  user_agent: string | null;
}

export interface SubscriberRow {
  id: string;
  created_at: string;
  email: string;
  locale: string | null;
  unsubscribed_at: string | null;
}

/**
 * Every call passes the password through to Postgres, where a SECURITY DEFINER
 * function verifies it against a bcrypt hash before returning anything.
 *
 * The browser never holds a privileged key, and `anon` has no SELECT on these
 * tables — so a wrong password (or a poke at the REST API) yields nothing.
 */
const rpc = async <T>(fn: string, args: Record<string, unknown>) => {
  if (!supabase) throw new Error("not-configured");
  const { data, error } = await supabase.rpc(fn, args);
  if (error) {
    // 28000 is what the function raises for a bad password
    if (error.code === "28000" || /invalid password/i.test(error.message)) {
      throw new Error("bad-password");
    }
    throw new Error(error.message);
  }
  return (data ?? []) as T;
};

export const fetchLeads = (password: string) =>
  rpc<LeadRow[]>("admin_list_leads", { p_password: password });

export const fetchSubscribers = (password: string) =>
  rpc<SubscriberRow[]>("admin_list_subscribers", { p_password: password });

export const setLeadStatus = (password: string, id: string, status: LeadStatus) =>
  rpc<null>("admin_set_lead_status", {
    p_password: password,
    p_id: id,
    p_status: status,
  });

export const changePassword = (current: string, next: string) =>
  rpc<null>("admin_change_password", { p_current: current, p_new: next });

/** Verifies by attempting a read — the cheapest way to check credentials. */
export const verifyPassword = async (password: string) => {
  await fetchLeads(password);
  return true;
};
