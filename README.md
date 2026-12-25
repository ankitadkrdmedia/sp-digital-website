# SP Digital — Business Growth & Scaling Partner

Marketing website for **SP Digital**, built with Next.js 16 (App Router, static export), React 19, Tailwind CSS 4 and Lucide icons. Design direction: editorial, premium agency style (cream canvas, oversized display type, italic serif accents, teal + amber palette `#000000 #16697A #FFA62B #EDE7E3 #FFFFFF`).

## Quick start

```sh
# 1. Build the static site into ./out
./build.sh

# 2. Serve it on http://localhost:3001
./start.sh
```

Open **http://localhost:3001** in your browser.

- `build.sh` runs a clean Next.js production build (`next build --webpack` → static export in `out/`).
- `start.sh` serves `out/` with `python3 -m http.server 3001`.
- No dev server is required; the static export keeps memory use low and works offline.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/page.tsx` | The single-page site: Hero, Marquee, About, Philosophy, Stats, Services accordion, Process, Work, Why SP Digital, FAQ, Contact form, Footer + JSON-LD. |
| `src/app/globals.css` | All design tokens and component styles. |
| `src/app/layout.tsx` | Fonts (Space Grotesk, Manrope, Instrument Serif) and SEO metadata (Open Graph, Twitter, canonical). |
| `src/app/icon.svg` | Favicon (SP Digital mark). |
| `public/images/sp-*.webp` | Self-hosted, optimised photos (no Unsplash dependency at runtime). |
| `public/og-image.jpg`, `robots.txt`, `sitemap.xml` | SEO assets. |
| `preview/sp-digital.html` | Standalone single-file preview (images in `preview/images/`). |
| `scripts/sync-preview-css.py` | Copies `src/app/globals.css` into the preview's `<style>` block so both never drift. |

## Sections

- **Hero** — pointer-parallax photo collage, rotating badge, animated headline underline, proof stats.
- **Marquee** — oversized scrolling pillar names.
- **About** — mission/vision cards, stamp + photo.
- **Philosophy & Stats** — five-pillar logic; animated counters (5, 6, 360°, 1).
- **Services** — interactive accordion for the 5 pillars (Strategy, Branding, Development, Growth, Scaling) with services, outcomes and photos. The CTA in each panel pre-selects that pillar in the contact form.
- **Process** — dark six-step timeline (Discover → Scale).
- **Work** — bento grid of the six solution areas (labelled "Case Study Area" — no fabricated outcomes).
- **Why SP Digital** — differentiators + audience tags.
- **FAQ** — five questions derived only from the supplied content; also emitted as FAQPage structured data.
- **Contact** — contact cards + form that opens WhatsApp with the message prefilled and shows an email fallback.
- **Footer** — quick links, service links, giant outlined wordmark.

## Motion & accessibility

- Reveal-on-scroll, staggered cards/steps, animated stat counters, marquee, hero underline, pointer parallax and work-card spotlight — all disabled or simplified under `prefers-reduced-motion`.
- Skip link, focus-visible outlines, active nav highlighting, `aria-expanded` / `aria-controls` / `inert` on accordions & FAQ, Escape closes the mobile menu, body scroll locks while it is open.
- Local images use `next/image` with `preload` + `fetchPriority="high"` for the LCP hero image.

## Before going live — replace these placeholders

1. **Contact details** (in `src/app/page.tsx` and `preview/sp-digital.html`; also Organization JSON-LD):
   - Email `hello@spdigital.in`, phone `+91 00000 00000`, WhatsApp number `910000000000` (the `WHATSAPP` constant and the `wa.me` links in both files), and the location/address line.
2. **Production domain** — `SITE_URL` in `src/app/layout.tsx`, plus URLs in JSON-LD, `public/robots.txt`, `public/sitemap.xml` and the preview `<link rel="canonical">` / `og:image`. Currently `https://spdigital.in`.
3. **Brand assets** — the logo mark is a hand-built SVG approximation (teal bars + amber rising arrow); swap in the official logo file when available. Replace photos in `public/images/` (and `preview/images/`) with real brand/project imagery if desired.
4. **Case studies** — add real, verified projects and outcomes when available; the Work section intentionally avoids invented metrics or testimonials.

## Updating the standalone preview

After editing `src/app/globals.css`, run:

```sh
python3 scripts/sync-preview-css.py
```

and mirror any markup/JS changes in `preview/sp-digital.html`.
