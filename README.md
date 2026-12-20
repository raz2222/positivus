# Positivus

Pixel-accurate build of the [Positivus Figma design](https://www.figma.com/design/4jhkeUhtdxLSYcn44u6uC7/Positivus-Landing-Page-Design--Community-?node-id=330-762),
extended into a full bilingual (English / Hebrew) marketing site.

**Live:** https://positivus-landing-phi.vercel.app  
**Repo:** https://github.com/raz2222/positivus — pushes to `main` deploy automatically.

## Stack

Vite · React 18 · TypeScript · Tailwind CSS · React Router — the Lovable default
stack, so the project can be imported there without changes.

```bash
npm install
npm run dev     # http://localhost:8080
npm run build
```

> **Requires Node 18+.** A local copy lives at `~/.local/node22`; if `node -v`
> reports v12, run `export PATH="$HOME/.local/node22/bin:$PATH"` first.

## Deploying

Linked to the Vercel project `positivus` (team `razor3`).

```bash
vercel deploy --prod --yes
```

`vercel.json` supplies the SPA rewrite so deep links resolve, plus immutable
caching for hashed assets.

## Design tokens

Every colour, radius and shadow from the Figma file lives as a CSS variable in
[`src/index.css`](src/index.css) and is exposed through
[`tailwind.config.ts`](tailwind.config.ts). Nothing is hardcoded in components.

| Token | Figma | Use |
| --- | --- | --- |
| `--primary` | `#B9FF66` | Lime highlight, accent cards |
| `--dark` | `#191A23` | Ink, dark cards, 5px card shadow |
| `--grey` | `#F3F3F3` | Neutral card fill |
| `--dark-surface` | `#292A32` | Footer form panel |
| `--placeholder` | `#898989` | Form placeholders |

Shared component classes: `.container-positivus` (1440 frame, 100px gutters),
`.card-positivus` (1px outline + `0 5px 0` shadow), `.label-highlight`,
`.card-hover`, `.grid-collapse`, `.flip-rtl`, `.nav-link`.

Line height is `normal` on `body` because that is what the Figma text layers
use; only the places the design pins to `28px` override it.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home — the Figma frame, section for section |
| `/about` | Story, values, stats, team |
| `/services`, `/services/:slug` | Service index + a page per service (6) |
| `/use-cases`, `/use-cases/:slug` | Case-study index + detail template |
| `/pricing` | Tiers + FAQ accordion |
| `/blog`, `/blog/:slug` | Filterable article index + article template |
| `/thank-you` | Post-submit confirmation (`?type=subscribe` variant) |
| `/privacy`, `/terms`, `/cookies`, `/accessibility` | Legal pages, one template ([`Legal.tsx`](src/pages/Legal.tsx)), copy in [`legal.ts`](src/content/legal.ts). A form field, cookie, tracker or embed added later changes that file in the same commit. |
| `/admin` | **Hidden.** Password-gated view of every submission |
| `*` | 404 with popular-destination cards |

## Navigation and conversion

- **Mega menu** — the Services nav item opens a panel with all six services,
  each using its illustration as an icon. On mobile the drawer expands the same
  list inline. See [`MegaMenu.tsx`](src/components/MegaMenu.tsx).
- **Dialogs** — [`CtaProvider`](src/components/cta/CtaProvider.tsx) owns two
  site-wide modals so any button can open one. They are focus-trapped,
  Escape-dismissible and lock background scroll.
- **Budget calculator** —
  [`CalculatorModal`](src/components/cta/CalculatorModal.tsx) prices channels ×
  market scope × content × reporting, with a bundling discount, formatted USD
  in English and ILS in Hebrew. It opens **only** from "request a quote" CTAs.
- **Footer** — [`FooterForms`](src/components/FooterForms.tsx) swaps between
  newsletter, message and call-back forms in place.

## Internationalisation

`src/i18n/` holds the provider and UI strings; `src/content/` holds the
collections (services, case studies, pricing, posts) keyed by language.
Switching language updates `<html lang>` and `<html dir>` and persists to
`localStorage`.

RTL uses CSS logical properties (`[inset-inline-start:…]`,
`[padding-inline-start:…]`) plus `.flip-rtl` for directional artwork — arrows
and the speech-bubble tail.

Numbers need care: `dir="ltr"` on a *block* element also forces
`text-align: left`, which pushes prices and stats to the wrong edge in Hebrew.
[`<Ltr>`](src/components/ui/Ltr.tsx) wraps them in an inline
`unicode-bidi: isolate` span instead, so digits stay LTR while the block keeps
the page's alignment. Use it for any Latin/numeric run.

Type: Space Grotesk for Latin, **Assistant** for Hebrew body copy, and
**Tel Aviv Modernist** for Hebrew headings and nav — scoped to the Hebrew
`unicode-range` so Latin is untouched.

## Database

Form submissions persist to Supabase (project `positivus`, `eu-central-1`).

| Table | Written by |
| --- | --- |
| `leads` | Contact section, the three CTA dialogs, footer message, footer call-back — each tagged with a `source` |
| `newsletter_subscribers` | Footer newsletter tab; a repeat address is a no-op, not an error |

The budget calculator's result travels with a quote lead, so `estimate_amount`,
`estimate_currency` and the `estimate_input` behind it are stored together.

**Security.** RLS is enabled and `anon` holds `INSERT` only, granted
per-column. A visitor cannot read anyone's submission, cannot delete, and
cannot set `id`, `created_at` or `status` — those fall back to their defaults.
This was verified against the live site: read, delete and a forged `status`
all return `42501 insufficient privilege`.

`VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` are publishable and
ship in the browser bundle by design — row-level security is what protects the
data, not the secrecy of the key. Copy `.env.example` to `.env` locally; both
are already set on Vercel. With them missing the forms degrade gracefully to
navigate-only.

### Admin view

`/admin` lists every enquiry and newsletter signup, with status triage and
filtering. It is unlinked and `Disallow`ed in `robots.txt`.

The password is verified **inside Postgres**, not in the browser. `anon` still
has no `SELECT` on the tables; reads go through `SECURITY DEFINER` functions
(`admin_list_leads`, `admin_list_subscribers`, `admin_set_lead_status`) that
compare a bcrypt hash first. So the client never holds a privileged key, and a
UI-level bypass reveals nothing — verified live: the REST endpoints and a
wrong-password RPC both return 401/403.

Supabase's linter flags these functions as anon-executable. That is the design:
they are the gate, and they are useless without the password.

Rotate the password with:

```sql
select public.admin_change_password('1234', 'your-new-password');
```

> ⚠️ The password ships as `1234`. bcrypt (cost 10) throttles guessing to
> roughly 10 attempts a second, which still means a four-digit code falls in
> well under an hour. Change it before this handles anything real.

Read the leads at
https://supabase.com/dashboard/project/felofczxiuouojpzcytq/editor

### Ship-safe audit, 2026-12-20

- **Forms.** Every form carries a honeypot ([`HoneypotField`](src/components/HoneypotField.tsx)); a
  filled one writes nothing and still lands on `/thank-you`, because an error is
  a hint. Inputs carry `maxLength` and `src/lib/leads.ts` truncates to the same
  `LIMITS`. Neither is a control: the publishable key can insert directly.
- **Not done, needs the database:** no per-address or total rate limit and no
  length constraints exist on `leads` or `newsletter_subscribers`.
  [`supabase/positivus_form_throttle_PROPOSED.sql`](supabase/positivus_form_throttle_PROPOSED.sql)
  adds both (3 a day per email or phone, 30 an hour in total, 20 signups an
  hour), anon only, with the read-back checks. Not applied.
- **Admin.** Rotate the `1234` password to a long random one; bcrypt is the only
  brake on guessing. `/admin` now also sends `X-Robots-Tag: noindex` and sets
  the robots meta.
- **Headers.** `vercel.json` sets a CSP with no `unsafe-inline` script
  (styles keep it for React `style` attributes), `frame-ancestors 'none'`,
  `X-Frame-Options`, `nosniff`, a referrer policy, a permissions policy and
  COOP. `connect-src` names the Supabase project; a new backend host goes there.
- **Bundle.** Only `sb_publishable_` ships; `npm audit --omit=dev` reports
  react-router 6.x advisories whose fix is v7 (open redirects through
  attacker-supplied paths and SSR, neither used here). Left for a deliberate
  upgrade.
- No CAPTCHA until real spam arrives.

## Motion

Scroll reveals use a small `IntersectionObserver` hook
([`useInView`](src/hooks/useInView.ts)) driving
[`<Reveal>`](src/components/ui/Reveal.tsx) — transform and opacity only, always
ending on an identity transform so animation can never shift the final layout.
Horizontal variants mirror under RTL.

Everything is disabled under `prefers-reduced-motion` via a global guard in
`index.css`.

**Gotcha:** where an element carries a keyframe animation, any Tailwind
transform must live on a wrapper — keyframe `transform` overwrites Tailwind's
transform variables outright.

## Known gaps

- **Two team photos** (Brian Williams, Sarah Kim) resolve to empty placeholders
  in the community Figma file, so they use Figma's own rendered 98×98
  composites and are 1× only. All six avatars ship as pre-composited 196×196
  PNGs (~50KB each, down from ~350KB).
- **Working-process copy** — Figma only contains body text for step 01;
  steps 02–06 are written to match its voice.
- **Inner-page content** (about, service details, case studies, pricing, blog)
  is not in the Figma file. It is original copy on the same design system, and
  is meant to be replaced with real content.
- **No notification on a new lead.** Submissions land in Postgres but nobody
  is emailed. A Supabase Database Webhook or an Edge Function would close that.
- **Homebrew is unusable on this machine** until
  `sudo chown -R raz /usr/local/lib/pkgconfig` is run. Node and `gh` were
  installed from their official tarballs into `~/.local` instead.
