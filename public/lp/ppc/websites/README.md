# Landing page — /ppc/websites

Standalone PPC landing page for the **website design & development** Google Ads
campaign (India first, then US).

## How it is wired

| Piece | Where |
|---|---|
| Page | `public/lp/ppc/websites/index.html` (self-contained: inline CSS + JS) |
| Assets | `public/lp/ppc/websites/assets/` (referenced by absolute path) |
| Pretty URL | `next.config.ts` → `rewrites.beforeFiles` maps `/ppc/websites` here |
| i18n bypass | `src/middleware.ts` matcher excludes `ppc/` and `lp/` |

It is intentionally **outside the Next app shell**: no site header/footer and no
global Tailwind, so the campaign page cannot be altered by site-wide style
changes, and site changes cannot silently break a page that is taking paid traffic.

Third-party runtime: GSAP + ScrollTrigger + Lenis and Google Fonts, all via CDN.

## Before spending on ads

1. **Lead form** — wired to the CRM form `ppc-website-lead-form`
   (`FormConfigID-4bb7ff0e-...`) via the official widget. It collects first name, last name,
   phone and email, and auto-captures `utm_*` / `gclid` / `fbclid` / `msclkid` from the URL.

   Two things to know before editing this page:

   - **The widget renders inside a shadow root.** Page CSS cannot reach its inputs.
     Styling lives in `crm-form.css`, which the page copies into the shadow root at runtime;
     paste the same file into the form's *Design → Custom CSS* panel in the CRM to have it
     applied at render time instead (no unstyled first frame).
   - **Lenis must stay an ES module.** Its minified UMD build leaks single-letter globals,
     including `_`, which it sets to a number. The widget bundles jsonform/underscore and
     calls `_.defaults()`, so the UMD build makes the lead form render *silently empty*.
     Loading Lenis via `+esm` keeps those bindings in module scope. Do not swap it back.

   There is no thank-you page: the page listens for the CRM's own submission XHR, fires
   `generate_lead`, and swaps in its own thank-you panel.

2. **Webchat** — the AiMT webchat SDK (widget `9d64c14d-…`, the same one the main site loads in
   `[locale]/layout.tsx`) is deferred at the end of the page. It renders as a single fixed
   iframe at `z-index: 2147483639`, which on mobile sits directly on top of the sticky
   Call / "Free homepage concept" bar. `chatClearsCTA()` in the page lifts the launcher above
   that bar while it is on screen, and drops the offset again once the chat panel is expanded
   so the panel is never clipped. Desktop is untouched. If the sticky bar's height changes,
   nothing needs updating — the offset is measured from the bar itself.
3. **Conversion tracking** — GTM container **`GTM-PLJK9KNR`**, installed with the standard
   snippet in `<head>` plus the noscript iframe after `<body>`.

   This is deliberately **not** the container the rest of the site uses. `[locale]/layout.tsx`
   loads `GTM-MKX25755` for the app; this page is scoped to `GTM-PLJK9KNR` alone, so campaign
   data stays separate from sitewide traffic. Confirmed intended — do not "align" the two.
   Because the page sits outside the app shell it inherits nothing from that layout, so only
   one container ever loads here (verified: a single `gtm.js` request, one registered container).

   Loaded with the normal async snippet rather than `lazyOnload` (which the app uses for its
   own container): this page takes paid traffic, and a container that initialises late can miss
   a fast phone tap or CTA click.

   There is **no thank-you page**, so the Google Ads conversion must trigger inside GTM on the
   **`generate_lead`** custom event, not on a pageview. Also available on `dataLayer`:
   `phone_click`, `cta_click`, `finder_complete`, `lead_form_step`, and the webchat's own
   `inbx_web_chat_widget_impression` / `inbx_web_chat_clicked_fab_openclose_widget`.
4. **Placeholder proof** — the four case studies and three testimonials are illustrative.
   Replace with real, permissioned work or remove the sections before running ads
   (Google's misrepresentation policy).
5. `<meta name="robots" content="noindex, follow">` is deliberate for a PPC page.
   Remove it if this should also rank organically.

## Editing

Edit `index.html` directly. Keep: no prices/currency (quotes are per project),
the Bricolage Grotesque / Fraunces / Schibsted Grotesk / Martian Mono type system,
and the white canvas.
