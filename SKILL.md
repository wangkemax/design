---
name: Feiliks Design System
description: Tokens, type, color, components, UI kits (web + mobile), and a slide template for Feiliks (飞力达) — a China-based supply-chain management company serving intelligent manufacturing. Navy/red brand, Linear-adjacent clean & minimal, bilingual (EN + Simplified Chinese) capable.
---

# Using the Feiliks Design System

## Start here
1. Read `README.md` — the source of truth for content voice, visual foundations, and iconography.
2. Import `colors_and_type.css` at the root of every artifact. It defines every color, type, spacing, radius, shadow, and motion token.
3. Build on top of the tokens — never hard-code hexes, pixel sizes, or font stacks.

## What Feiliks is
- Chinese logistics / supply-chain management brand; nearly 30 years in market.
- Serves intelligent-manufacturing, automotive, electronics, FMCG customers.
- Strong sustainability positioning: ISO 14001, 3-star Green Warehouse, CDP B-level (target A), EATNS Carbon Management partnership with Fudan University.
- Corporate voice: measured, outcome-first, numeric. No emoji. No marketing hype.

## Key tokens at a glance
- **Brand**: `--feiliks-navy #1A2188` (primary), `--feiliks-red #B51F24` (secondary), `--eco #2F7A54` (ESG-only).
- **Type**: `Inter` (Latin) + `Noto Sans SC` (Chinese) + `JetBrains Mono` (code/IDs). Compact 13px base for ops UIs; 48–96px for decks.
- **Radii**: 6px buttons, 8–12px cards. No fully-rounded controls (B2B, not consumer).
- **Motion**: 120ms micro, 180ms base. Ease-out, no springs.

## Folder map
- `preview/` — per-token reference cards (colors, type, spacing, radii, components).
- `ui_kits/web/` — React dashboard: Overview, Shipment detail, Warehouses, Carbon.
- `ui_kits/mobile/` — driver/warehouse companion app (login, today, scan, detail).
- `slides/` — 16:9 deck template built on `<deck-stage>`; open `slides/index.html`.
- `assets/` — logos (color, transparent, official white reversed).

## When building new artifacts
- Put `<link rel="stylesheet" href="colors_and_type.css">` at the top.
- Use `var(--feiliks-navy)` for primary emphasis; keep navy coverage ≤ ~15% of any screen.
- Reach for mono type for waybill/container IDs, coordinates, and timestamps.
- For bilingual content, put English first then Chinese: `Shanghai 上海`.
- Never introduce new hues — stick to the 4 brand anchors + 3 semantic + eco.
- Never use emoji in UI or marketing copy.

## Substitution flags
- Fonts load from Google Fonts at runtime. If self-hosting is required, see `fonts/README.md`.
- If Feiliks licenses a bespoke typeface, swap the `@import` and update `--font-sans`.
- No Feiliks-specific icon set exists; Lucide is the house library until one is delivered.
