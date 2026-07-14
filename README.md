# LOVY — Shopify Online Store 2.0 Homepage

A native **Shopify Online Store 2.0** homepage for the LOVY / UroControl brand, built
from a Figma design. Pure **Liquid + semantic HTML5 + CSS + vanilla JS** — no React,
Vue, Tailwind, Bootstrap, jQuery, or other frameworks.

Every merchant-facing value (headings, paragraphs, buttons, URLs, images, colors,
products, spacing) is editable through each section's `{% schema %}`.

## Sections (top → bottom)

1. **Announcement bar** — sale message + live countdown timer
2. **Header** — centered logo, mobile drawer, search/cart icons
3. **Trust marquee** — infinite CSS scroll of value props (used twice)
4. **Hero** — rating, headline, CTA, guarantee, full-height product image
5. **Shop Our Products** — merchant-curated product carousel
6. **About** — "Feel Confident. Every Day." feature card
7. **Shop Best Products** — tabbed benefit cards
8. **Why Choose** — image collage + checklist comparison
9. **Real Stories** — testimonial carousel
10. **FAQ** — accessible `<details>` accordion
11. **Footer** — localization selector, payment icons, policy links

## Structure

```
sections/    11 OS 2.0 sections (lovy-*.liquid)
snippets/    reusable partials (button, icon, rating, product card, …)
assets/      lovy-base.css (design tokens) + vanilla JS modules + hero image
templates/   index.json — wires all sections in order with default content
preview.html static browser preview (DEV ONLY — not part of the theme)
```

## Design system

- **Font:** Plus Jakarta Sans (loaded via `snippets/lovy-head.liquid` with preconnect)
- **Tokens:** colors, radii, shadows, spacing as CSS variables in `assets/lovy-base.css`
- **Namespacing:** all classes prefixed `lovy-` so nothing leaks into the host theme

## Performance & accessibility

- Responsive images via `image_url` / `image_tag` with `widths`/`sizes` + width/height
- Hero image eager + `fetchpriority="high"`; everything below lazy-loaded
- Deferred, minimal vanilla JS that re-inits in the theme editor
- WCAG-minded: ARIA tabs/accordion, focus-trapped mobile drawer, AA contrast

## Using it in a store

These files are **section-only** — drop them into a complete theme to run:

```bash
npm install -g @shopify/cli
shopify theme init lovy-theme          # pulls Dawn as a base
# copy sections/ snippets/ assets/ into lovy-theme, replace templates/index.json
cd lovy-theme
shopify theme dev --store your-store.myshopify.com
```

Then add the sections in the theme editor and pick your products/images.

## Preview

`preview.html` reproduces the homepage in a plain browser (Liquid can't render locally).
It's a throwaway dev aid — **delete it before deploying**.

---

Built with [Claude Code](https://claude.com/claude-code).
