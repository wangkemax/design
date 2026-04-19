# Feiliks Design System 飞力达设计系统

A design language, token library, and UI kit for **Feiliks / 飞力达** — a China-based, data- and technology-driven supply-chain management company serving the intelligent-manufacturing sector. Feiliks operates >1,000,000 m² of warehouse space across China and Southeast Asia, with a strong sustainability / green-logistics positioning.

This system supports the creation of internal ops tooling, customer-facing web & mobile dashboards, carbon / ESG reporting surfaces, and corporate decks — all with a consistent, pragmatic, and professional look.

---

## Sources & provenance

- **Logo**: `uploads/logo_upload-1776586581848.jpg` — official Feiliks wordmark (Latin + 飞力达 in Simplified Chinese), clean-cut from the corporate master.
  - Derivatives saved in `assets/logo-*.png`.
- **Company profile deck**: `uploads/reference_upload-1776586679401.pdf` (14 pages, Shanghai, Jan 2024) — corporate vision/mission, service philosophy, network map, ESG roadmap, sustainability case studies. This is the primary source for tone, copywriting style, and content patterns.
- **Design-system GitHub repo** (`wangkemax/design`) — attached but currently contains only a stub README; no code, tokens, or components were available to import. The system below was therefore authored fresh against brand fundamentals drawn from the logo + corporate deck.
- **Aesthetic brief**: Max (owner) requested a clean & minimal direction in the Linear / Vercel family.

## Products covered

1. **Web app / dashboard** — logistics ops console: fleet, warehouses, shipments, carbon tracking. (`ui_kits/web/`)
2. **Mobile app** — field / driver / warehouse-operator companion. (`ui_kits/mobile/`)
3. **Slide template** — sample corporate slides for sales, investor, and sustainability decks. (`slides/`)

---

## Folder index

| Path | What's in it |
|---|---|
| `README.md` | This file — content fundamentals, visual foundations, iconography. |
| `colors_and_type.css` | All design tokens: color, type, spacing, radii, shadow, motion. Import at the root of every artifact. |
| `SKILL.md` | Agent-Skill-compatible descriptor so Claude Code / prototype agents can invoke this system. |
| `assets/` | Logos (color, transparent, white), brand imagery, icon references. |
| `preview/` | Small HTML cards (one concept each) that render in the Design System review tab. |
| `ui_kits/web/` | Web app dashboard — index.html + JSX components. |
| `ui_kits/mobile/` | Mobile app — index.html + JSX components. |
| `slides/` | 16:9 deck template (`index.html`): title · section · values · scale · network map · sustainability · case study · closing. Uses `<deck-stage>` for scaling, keyboard nav, print-to-PDF. |
| `fonts/` | Notes on webfont strategy. Live fonts load from Google Fonts at runtime. |

---

## CONTENT FUNDAMENTALS

How Feiliks writes — based on the corporate deck.

### Voice
- **Corporate, measured, quietly confident.** Sentences are declarative; there is no joking, no slang, no emoji, no rhetorical questions to the reader.
- **We / our** (company first-person plural) for self-reference; **you / your customers** only in sales contexts. Never **I**. In ops dashboards, use impersonal third-person (`3 shipments delayed`, not `you have 3 shipments delayed`).
- **Outcome-framed.** Numeric benefits come first: `1,218 T/year reduction in carbon emissions`, `space utilization +30%`, `warehousing efficiency +30%`, `accuracy 100%`. Follow the deck's pattern of leading with the metric, then the mechanism.
- **Pragmatic, not aspirational-fluffy.** "Be thoughtful and perform better." "Keep evolving." Short, direct phrases. Avoid flowery marketing adjectives ("revolutionary", "game-changing").

### Tone & register examples
From the corporate deck, verbatim:
- Vision: "To be a data & technology-driven supply chain management expert in the field of intelligent manufacturing."
- Mission: "provide green supply chain logistics service and create value by improving supply chain efficiencies"
- Service philosophy: "Be thoughtful and perform better"
- Enterprise spirit: "Infinite transcendence toward perfection"
- Employee spirit: "Keep evolving"
- Core values: "Integrity, pragmatism, growth, innovation, win-win"

Derived UI copywriting patterns:
- Buttons: `Track shipment`, `Export report`, `Mark delivered`, `Assign driver`. Verb-first, object-second, title case for primary actions, sentence case for secondary.
- Empty states: `No active shipments.` `No alerts — all lanes on time.` Period at the end. One sentence.
- Confirmations: `Shipment SH-8831 dispatched.` Neutral past-tense, ID surfaced.
- Errors: `Route not found. Check the waybill number.` State the problem, then the fix.

### Casing & punctuation
- **Title Case** for navigation labels, primary buttons, card titles, and deck slide titles.
- **Sentence case** for body copy, tooltips, form labels, inline help.
- **ALL CAPS** only for section eyebrows / overlines, with `letter-spacing: 0.08em` — never for body text or long headings.
- Oxford comma: yes.
- En-dash for numeric ranges (`2–3 days`); em-dash for asides.
- Bilingual context: when rendering alongside Chinese, put English first, space, then Chinese in parentheses or a smaller weight: `Shanghai (上海)`, or stack `总吞吐量 / Total throughput`.

### Vibe
Corporate-credible. Think B2B logistics partner for Fortune-500 manufacturers — not a consumer app. Numbers are the hero; the design frames them.

### Never
- Never use emoji in product copy or marketing.
- Never use exclamation marks except in destructive-action confirmations ("Route deleted!" — and even then, prefer a dry past-tense).
- No ALL-CAPS SHOUTING, no rhetorical questions, no imperative marketing hype.
- No mixing Traditional and Simplified characters. Feiliks uses **Simplified Chinese** only.

---

## VISUAL FOUNDATIONS

### Colors
- **Feiliks Navy** `#1A2188` — primary. Used for the wordmark, primary buttons, active-nav indicators, hero headlines, key-metric emphasis. Aim for ~10–15% coverage on any screen — it's a serious anchor color, not a background wash.
- **Feiliks Red** `#B51F24` — secondary. Used sparingly: 飞力达 characters in the logo lockup, destructive actions, critical alerts, carbon "over budget" states. Never as a surface; red always sits on white.
- **Ink neutrals** — 12-step scale from `#FFFFFF` to `#0B0D1F` (a near-black with a navy cast so blacks feel related to the brand blue). Most UI weight lives here.
- **Semantic** — success green `#1E8E5C`, warning amber `#C78A16`, danger = brand red, info = navy-500. Plus an **eco green** `#2F7A54` specifically for sustainability / carbon-metric contexts (Feiliks has a real ESG practice — this gets its own dedicated hue).
- **No purple, no teal, no pink.** Palette is disciplined: navy + red + neutrals + 3 semantic hues + eco.

### Typography
- **Primary**: Inter — neo-grotesque sans, excellent at small sizes, Linear/Vercel-adjacent. Weights 400, 500, 600, 700.
- **CJK**: Noto Sans SC — harmonizes with Inter's x-height, official Google pairing. Used automatically via the `font-sans` stack when Chinese glyphs appear.
- **Mono**: JetBrains Mono — for waybill numbers, container IDs, coordinates, code. Tabular numerals.
- **Scale**: compact (13px base) — this is an ops tool, not a marketing site. Headlines go big (48–64px) only on decks and marketing pages.
- **Display treatment**: tight tracking (−0.02em) on large headings; wide tracking (+0.08em) on uppercase eyebrows.
- **Font files**: webfonts load from Google Fonts. No local `.ttf` files ship with this system — see `fonts/README.md` for swap instructions if self-hosting is required.

### Spacing
- 4px base grid. Tokens `--sp-1` (4px) through `--sp-24` (96px).
- **Density targets**: 32px row height for dense tables, 40px for comfortable lists, 48px for primary nav items.
- **Gutters**: 16px inside cards, 24px between cards, 32–48px between major sections.

### Corners / radii
- Controls and small cards: **6px** (`--r-md`).
- Large cards, modals, sheets: **8–12px** (`--r-lg` / `--r-xl`).
- Pills, avatars, status dots: `--r-pill`.
- **Never** fully rounded on buttons — this is B2B, not consumer. `--r-md` for buttons.

### Elevation
Two-layer shadow system — a tight contact shadow plus a softer diffuse shadow. No colored shadows. Shadows are subtle: Feiliks relies more on `1px` borders (`--border` / `--border-strong`) than on shadow for card separation. Modals and popovers use `--shadow-lg`; hover-raised cards use `--shadow-md`.

### Borders
- **Default**: `1px solid var(--border)` (`#E5E7EF`). This is the workhorse — tables, cards, inputs.
- **Strong**: `1px solid var(--border-strong)` (`#D9DBE6`) — section dividers, hovered card outlines.
- **Focus**: 3px outer ring in navy-500 at 30% alpha. Never a plain browser outline.

### Backgrounds
- Canvas: `--bg` (`#F7F8FB`) — off-white with a cool cast.
- Surface: pure white `#FFFFFF` for cards.
- **No gradients** by default in product UI. The one exception: hero sections on the marketing page and slide deck may use a *very* subtle navy→navy-700 linear gradient for depth.
- **No repeating patterns, no grain, no textures.** Feiliks is clean. If imagery is needed, use real photography of warehouses, ports, trucks, solar installations — treated in color (warm daylight) with a slight desaturation to keep it corporate.
- Full-bleed imagery appears only on slide deck title/section slides and marketing-page hero, never in product UI.

### Imagery mood
- Warm daylight, moderately desaturated, slight warmth in highlights.
- Subjects: warehouses (rows of racks, AGV robots, shelving), trucks / containers on highways, ports at dawn, solar panels on warehouse roofs, workers in hi-viz vests (safety-compliant, always with PPE on).
- Not aesthetic lifestyle shots. Every image should visibly communicate "logistics operation."
- No people-faces-front stock photography. If humans appear, they are at work, mid-action, often from behind or in profile.

### Motion
- **Subtle and fast.** `120ms` for micro-interactions, `180ms` for page transitions, `280ms` only for large entrances (modals, sheets).
- Easing: `cubic-bezier(0.2, 0.8, 0.2, 1)` (ease-out) as default — things arrive, they don't bounce.
- **No bouncy spring animations.** No confetti. No animated illustrations.
- Fade + 4–8px slide is the house transition. Expand/collapse uses height animation with ease-in-out.
- Prefers-reduced-motion is honored everywhere; animations collapse to instant state changes.

### Hover states
- Buttons: background darkens one step (navy → navy-700; white-bordered → ink-050 fill).
- Cards: border goes `--border` → `--border-strong`; shadow goes none → `--shadow-md`. No lift / scale.
- Links: underline appears.
- Icon buttons: background goes transparent → `ink-100`.
- **Never opacity-based hover** (e.g. `opacity: 0.8`). Always explicit color changes so it reads cleanly in both light and imagined dark themes.

### Press / active states
- Buttons: one step darker than hover, plus a subtle inset (`transform: translateY(0.5px)` — barely perceptible).
- **No shrink animation**. Feiliks is not a consumer app; buttons feel solid, not rubbery.

### Focus states
- 3px outer ring in `color-mix(in oklab, --feiliks-navy-500 30%, transparent)`.
- Ring is outside the element (not inset) with 2px offset for inputs, 0 offset for buttons.
- Skipping focus styles is a bug — every interactive element gets the same treatment.

### Cards
- White surface.
- 1px `--border` outline.
- 8–12px radius.
- No shadow by default; `--shadow-md` on hover when the card is clickable.
- Interior padding: 16px small, 20–24px standard, 32px spacious.
- Section headers inside cards: 14px semibold, ink-900, with an optional overline above.

### Tables
- Sticky header, 12px uppercase labels, tabular numerals for numeric columns.
- Row dividers are `--border` hairlines, not alternating fills.
- Hover: row background goes `--ink-050`.
- Selected row: left 2px navy accent border + `--ink-050` fill.

### Layout rules
- Sidebar nav is fixed at 240px (collapsible to 64px icon-only rail).
- Top bar is 56px fixed.
- Content max-width on marketing pages: 1280px.
- 12-column grid for marketing; 16-column for dense ops dashboards.

### Transparency / blur
- **Used sparingly.** Only on the top bar when content scrolls beneath it (`backdrop-filter: blur(12px)` + 80% white). Not used on cards or modals.
- Modals dim the backdrop with `rgba(11, 13, 31, 0.4)` — no blur on the backdrop itself.

### Protection (gradient vs capsule)
- For text over imagery (slides), prefer a **dark-to-transparent bottom gradient** (0 → 60% navy-900) rather than a solid capsule. When the imagery is very busy, fall back to a solid navy capsule with 16px padding and 6px radius.

---

## ICONOGRAPHY

### System
- **Lucide Icons** (via CDN: `https://unpkg.com/lucide@latest/dist/umd/lucide.js`) — stroke-based, 1.5px stroke, 24×24 grid, rounded joins. Chosen for consistent weight and a large library covering logistics needs (Truck, Package, Warehouse, Plane, Ship, BarChart, MapPin, Leaf, etc.).
- **Stroke width**: 1.75px is the house default (slightly heavier than Lucide's stock 2px — looks more precise at small sizes when paired with Inter).
- **Size**: `16px` in tight UI, `20px` default, `24px` headers, `32px` hero metric cards.
- **Color**: inherits `currentColor` so icons adapt to their text context. Default is `--fg-muted`.

### Logo
- `assets/logo-full.png` — full-color wordmark on white. Primary usage.
- `assets/logo-transparent.png` — full-color wordmark on transparent bg.
- `assets/logo-white.png` — official white reversed wordmark, transparent background, for use on navy/photo backgrounds.
- **Minimum width**: 96px. Below that, use the "F" mark alone (see caveats — not yet extracted as a separate file; placeholder: just the F glyph from the wordmark).
- **Clear space**: equal to the height of the letterforms on all sides.
- **Don't**: recolor, stretch, add drop shadows, rotate, place on busy imagery without the white variant, or omit the 飞力达 characters in Chinese-language contexts.

### Custom glyphs
- The brand has no proprietary icon font. No emoji are used in product or marketing surfaces — ever.
- Unicode characters are fine in data (arrows ↑ ↓ for trend indicators, •, °, ℃ for temperature).
- Flags: use the Lucide `Globe` icon or country-code badges in navy pills — never emoji flags.

### Caveats on iconography
- Lucide is loaded from CDN; if a build needs to be fully offline, swap for `lucide-react` as a local dependency.
- No Feiliks-specific custom icon set (e.g. a "FLD-branded warehouse" glyph) exists yet. If the brand team delivers one, it should replace Lucide for the top ~20 logistics-domain concepts.

---

## Font substitution flag

The uploaded reference package included no font files. **Inter** and **Noto Sans SC** are my recommended Google Fonts matches for the visual brief (clean & minimal, bilingual-capable). Swap if the brand has a licensed typeface (e.g. a custom Feiliks sans, or a commercial face like Söhne/GT America): replace the `@import` in `colors_and_type.css` and update the `--font-sans` stack.

---

## Getting started

In any artifact:

```html
<link rel="stylesheet" href="../colors_and_type.css" />
```

Use tokens — never hard-code colors or sizes:

```css
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  padding: var(--sp-5);
}
.card:hover { border-color: var(--border-strong); box-shadow: var(--shadow-md); }
```

See `preview/` for worked examples of every token.
