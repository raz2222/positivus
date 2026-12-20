import { useCallback, useEffect, useMemo, useState } from "react";
import Button from "@/components/ui/Button";
import Highlight from "@/components/ui/Highlight";
import Ltr from "@/components/ui/Ltr";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import {
  fetchLeads,
  fetchSubscribers,
  setLeadStatus,
  type LeadRow,
  type LeadStatus,
  type SubscriberRow,
} from "@/lib/admin";
import { cn } from "@/lib/utils";

const SESSION_KEY = "positivus.admin";

const STATUSES: LeadStatus[] = ["new", "contacted", "qualified", "closed", "spam"];

const STATUS_STYLE: Record<LeadStatus, string> = {
  new: "bg-primary text-primary-foreground",
  contacted: "bg-dark text-dark-foreground",
  qualified: "bg-dark text-dark-foreground",
  closed: "bg-grey text-foreground",
  spam: "bg-grey text-foreground line-through",
};

/**
 * Hidden operator view at /admin. Not linked from anywhere, excluded from
 * indexing, and every query is password-checked inside Postgres — the browser
 * holds no privileged key.
 */
const Admin = () => {
  const { t, lang } = useLanguage();
  const a = t.admin;
  useDocumentMeta(a.metaTitle, a.metaDescription);

  // robots.txt only asks crawlers not to fetch /admin; this keeps it out of an
  // index even if a link to it leaks. vercel.json sends X-Robots-Tag as well.
  useEffect(() => {
    const meta = document.querySelector('meta[name="robots"]');
    const previous = meta?.getAttribute("content");
    meta?.setAttribute("content", "noindex, nofollow");
    return () => {
      if (previous) meta?.setAttribute("content", previous);
    };
  }, []);

  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [subs, setSubs] = useState<SubscriberRow[]>([]);
  const [tab, setTab] = useState<"leads" | "subscribers">("leads");
  const [filter, setFilter] = useState<LeadStatus | "all">("all");

  // Keep the admin signed in across a refresh, but only for this tab.
  useEffect(() => {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved) {
      setPassword(saved);
      setAuthed(true);
    }
  }, []);

  const load = useCallback(async (pw: string) => {
    const [l, s] = await Promise.all([fetchLeads(pw), fetchSubscribers(pw)]);
    setLeads(l);
    setSubs(s);
  }, []);

  useEffect(() => {
    if (!authed || !password) return;
    load(password).catch(() => {
      // stored password no longer valid (e.g. it was rotated)
      sessionStorage.removeItem(SESSION_KEY);
      setAuthed(false);
    });
  }, [authed, password, load]);

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await load(input);
      sessionStorage.setItem(SESSION_KEY, input);
      setPassword(input);
      setAuthed(true);
      setInput("");
    } catch (err) {
      setError(
        (err as Error).message === "bad-password" ? a.wrongPassword : a.loadError,
      );
    } finally {
      setBusy(false);
    }
  };

  const signOut = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setPassword("");
    setAuthed(false);
    setLeads([]);
    setSubs([]);
  };

  const updateStatus = async (id: string, status: LeadStatus) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    try {
      await setLeadStatus(password, id, status);
    } catch {
      load(password).catch(() => undefined);
    }
  };

  const dateFmt = useMemo(
    () =>
      new Intl.DateTimeFormat(lang === "he" ? "he-IL" : "en-GB", {
        dateStyle: "short",
        timeStyle: "short",
      }),
    [lang],
  );

  const visible = useMemo(
    () => (filter === "all" ? leads : leads.filter((l) => l.status === filter)),
    [leads, filter],
  );

  // ------------------------------------------------------------- login gate
  if (!authed) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-grey px-5">
        <form
          onSubmit={signIn}
          className="card-positivus w-full max-w-[420px] bg-background p-[30px] sm:p-[40px]"
        >
          <h1 className="text-[28px] font-medium sm:text-[34px]">
            <Highlight>{a.title}</Highlight>
          </h1>
          <p className="mt-4 text-[16px] text-foreground/70">{a.loginBlurb}</p>

          <label htmlFor="admin-pw" className="mt-8 block text-[15px]">
            {a.passwordLabel}
          </label>
          <input
            id="admin-pw"
            type="password"
            autoFocus
            autoComplete="current-password"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="mt-2 w-full rounded-button border border-black bg-white px-5 py-4 text-[17px] focus:outline-none focus:ring-2 focus:ring-ring"
          />

          {error && (
            <p role="alert" className="mt-3 text-[15px] text-red-600">
              {error}
            </p>
          )}

          <Button type="submit" className="mt-6 w-full" disabled={busy || !input}>
            {busy ? a.checking : a.signIn}
          </Button>
        </form>
      </main>
    );
  }

  // ----------------------------------------------------------------- panel
  return (
    <main className="min-h-screen bg-grey pb-20">
      <header className="border-b border-dark bg-background">
        <div className="container-positivus flex flex-wrap items-center justify-between gap-4 py-6">
          <h1 className="text-[24px] font-medium sm:text-[30px]">
            <Highlight>{a.title}</Highlight>
          </h1>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => load(password)}
              className="rounded-button border border-dark px-4 py-2 text-[15px] transition-colors hover:bg-dark hover:text-dark-foreground"
            >
              {a.refresh}
            </button>
            <button
              type="button"
              onClick={signOut}
              className="rounded-button border border-dark px-4 py-2 text-[15px] transition-colors hover:bg-dark hover:text-dark-foreground"
            >
              {a.signOut}
            </button>
          </div>
        </div>
      </header>

      <div className="container-positivus pt-8">
        {/* Counters */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: a.totalLeads, value: leads.length },
            { label: a.newLeads, value: leads.filter((l) => l.status === "new").length },
            {
              label: a.quoteLeads,
              value: leads.filter((l) => l.estimate_amount != null).length,
            },
            { label: a.subscribers, value: subs.length },
          ].map((card, i) => (
            <div
              key={card.label}
              className={cn(
                "card-positivus flex flex-col gap-1 p-4 sm:p-5",
                i === 1 ? "bg-primary" : "bg-background",
              )}
            >
              <span className="text-[30px] font-medium leading-none sm:text-[38px]">
                <Ltr>{String(card.value)}</Ltr>
              </span>
              <span className="text-[14px] text-foreground/70">{card.label}</span>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {(["leads", "subscribers"] as const).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              aria-pressed={tab === id}
              className={cn(
                "rounded-button border border-dark px-4 py-2 text-[15px] transition-colors",
                tab === id ? "bg-dark text-dark-foreground" : "bg-background hover:bg-dark/10",
              )}
            >
              {id === "leads" ? a.tabLeads : a.tabSubscribers}
            </button>
          ))}
        </div>

        {tab === "leads" ? (
          <>
            {/* Status filter */}
            <div className="mt-4 flex flex-wrap gap-2">
              {(["all", ...STATUSES] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setFilter(s)}
                  aria-pressed={filter === s}
                  className={cn(
                    "rounded-label border border-dark px-3 py-1 text-[14px] transition-colors",
                    filter === s ? "bg-primary" : "bg-background hover:bg-primary/25",
                  )}
                >
                  {s === "all" ? a.filterAll : a.status[s]}
                </button>
              ))}
            </div>

            {visible.length === 0 ? (
              <p className="mt-10 text-[17px]">{a.empty}</p>
            ) : (
              <div className="mt-6 flex flex-col gap-4">
                {visible.map((lead) => (
                  <article
                    key={lead.id}
                    className="card-positivus bg-background p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[18px] font-medium">
                          {lead.name || a.noName}
                        </p>
                        <p className="mt-1 flex flex-wrap gap-x-3 text-[15px] text-foreground/70">
                          {lead.email && (
                            <a href={`mailto:${lead.email}`} className="link-underline">
                              <Ltr>{lead.email}</Ltr>
                            </a>
                          )}
                          {lead.phone && (
                            <a href={`tel:${lead.phone}`} className="link-underline">
                              <Ltr>{lead.phone}</Ltr>
                            </a>
                          )}
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <span className="text-[13px] text-foreground/60">
                          <Ltr>{dateFmt.format(new Date(lead.created_at))}</Ltr>
                        </span>
                        <span
                          className={cn(
                            "rounded-label px-2 py-1 text-[13px]",
                            STATUS_STYLE[lead.status],
                          )}
                        >
                          {a.status[lead.status]}
                        </span>
                      </div>
                    </div>

                    {lead.message && (
                      <p className="mt-4 whitespace-pre-wrap text-[16px]">{lead.message}</p>
                    )}

                    {lead.estimate_amount != null && (
                      <p className="mt-3 inline-block rounded-label bg-primary px-3 py-1 text-[15px]">
                        {a.estimate}:{" "}
                        <Ltr>
                          {new Intl.NumberFormat(lang === "he" ? "he-IL" : "en-US", {
                            style: "currency",
                            currency: lead.estimate_currency || "USD",
                            maximumFractionDigits: 0,
                          }).format(lead.estimate_amount)}
                        </Ltr>
                      </p>
                    )}

                    <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-foreground/60">
                      <span>
                        {a.source}: <Ltr>{lead.source}</Ltr>
                      </span>
                      {lead.best_time && <span>{a.bestTime}: {lead.best_time}</span>}
                      {lead.locale && <span>{a.locale}: <Ltr>{lead.locale}</Ltr></span>}
                      {lead.page_path && <span>{a.page}: <Ltr>{lead.page_path}</Ltr></span>}
                    </dl>

                    <div className="mt-4 flex flex-wrap gap-2 border-t border-dark/15 pt-4">
                      {STATUSES.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => updateStatus(lead.id, s)}
                          disabled={lead.status === s}
                          className={cn(
                            "rounded-label border border-dark px-3 py-1 text-[13px] transition-colors",
                            lead.status === s
                              ? "cursor-default bg-dark text-dark-foreground"
                              : "hover:bg-primary/30",
                          )}
                        >
                          {a.status[s]}
                        </button>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="mt-6 flex flex-col gap-3">
            {subs.length === 0 ? (
              <p className="text-[17px]">{a.empty}</p>
            ) : (
              subs.map((s) => (
                <div
                  key={s.id}
                  className="card-positivus flex flex-wrap items-center justify-between gap-3 bg-background p-4 sm:p-5"
                >
                  <a href={`mailto:${s.email}`} className="link-underline text-[16px]">
                    <Ltr>{s.email}</Ltr>
                  </a>
                  <span className="text-[13px] text-foreground/60">
                    <Ltr>{dateFmt.format(new Date(s.created_at))}</Ltr>
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </main>
  );
};

export default Admin;
