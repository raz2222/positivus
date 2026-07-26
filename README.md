# Positivus — landing page

Pixel-accurate build of the [Positivus Figma design](https://www.figma.com/design/4jhkeUhtdxLSYcn44u6uC7/Positivus-Landing-Page-Design--Community-?node-id=330-762),
extended into a full bilingual (English / Hebrew) marketing site.

## Stack

Vite · React 18 · TypeScript · Tailwind CSS · React Router — the Lovable default
stack, so the project can be imported there without changes.

```bash
npm install
npm run dev     # http://localhost:8080
npm run build
```

> **Requires Node 18+.** Vite 5 will not start on older runtimes.

## Design tokens

Every colour, radius and shadow from the Figma file lives as a CSS variable in
[`src/index.css`](src/index.css) and is exposed through
[`tailwind.config.ts`](tailwind.config.ts). Nothing is hardcoded in components.

| Token | Figma | Use |
| --- | --- | --- |
| `--primary` | `#B9FF66` | Lime highlight, accent cards |
| `--dark` | `#191A23` | Ink, dark cards, 5px card shadow |
| `--grey` | `#F3F3F3` | Neutral card fill |
| `--dark-surface` | `#292A32` | Footer subscribe panel |
| `--placeholder` | `#898989` | Form placeholders |

Shared component classes: `.container-positivus` (1440 frame, 100px gutters),
`.card-positivus` (1px outline + `0 5px 0` shadow), `.label-highlight`,
`.card-hover`, `.grid-collapse`, `.flip-rtl`.

Line height is set to `normal` on `body` because that is what the Figma text
layers use; only the places the design pins to `28px` override it.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home — the Figma frame, section for section |
| `/about` | About: story, values, stats, team |
| `/services`, `/services/:slug` | Service index + detail template |
| `/use-cases`, `/use-cases/:slug` | Case-study index + detail template |
| `/pricing` | Tiers + FAQ accordion |
| `/blog`, `/blog/:slug` | Article index (filterable) + article template |
| `*` | 404 |

## Internationalisation

`src/i18n/` holds the provider and all UI strings; `src/content/` holds the
collections (services, case studies, pricing, posts) keyed by language.
Switching language updates `<html lang>` and `<html dir>`, and the choice
persists in `localStorage`.

RTL is handled with CSS logical properties (`[inset-inline-start:…]`,
`[padding-inline-start:…]`) plus a `.flip-rtl` helper for directional artwork
(arrows, the speech-bubble tail). Latin lockups — the logo, step numbers,
prices, stat figures — are pinned `dir="ltr"`.

Type: Space Grotesk for Latin, **Assistant** for Hebrew, resolved per-glyph
from a single font stack.

## Motion

Scroll reveals use a small `IntersectionObserver` hook
([`src/hooks/useInView.ts`](src/hooks/useInView.ts)) driving
[`<Reveal>`](src/components/ui/Reveal.tsx) — transform and opacity only, always
ending on an identity transform so animation can never shift the final layout.
Horizontal variants mirror under RTL.

Everything is disabled under `prefers-reduced-motion` via a global guard in
`index.css`.

Note: where an element carries a keyframe animation, any Tailwind transform
lives on a wrapper — keyframe `transform` would otherwise overwrite Tailwind's
transform variables.

## Known gaps from the source file

- **Two team photos** (Brian Williams, Sarah Kim) resolve to empty 32×32
  placeholders in the community Figma file. They use Figma's own rendered
  98×98 composites instead, so they are 1× only. Drop real source images into
  `src/assets/` and give them a `frame` in `src/components/Team.tsx` to match
  the other four.
- **Working-process copy** — the Figma file only contains body text for step
  01; steps 02–06 are written to match its voice.
- **Inner-page content** (about, services detail, case studies, pricing, blog)
  is not in the Figma file. It is original copy built on the same design
  system, and is meant to be replaced with real content.
