# Fonts

This design system loads fonts from Google Fonts at runtime via `@import` in `colors_and_type.css`:

- **Inter** — primary sans, weights 400/500/600/700
- **Noto Sans SC** — CJK companion, weights 400/500/600/700
- **JetBrains Mono** — code, weights 400/500

## Self-hosting (for offline builds)

1. Download the WOFF2 subsets from [Google Fonts](https://fonts.google.com/) or [rsms.me/inter](https://rsms.me/inter/).
2. Drop them into this `fonts/` folder.
3. Replace the `@import` line at the top of `colors_and_type.css` with local `@font-face` declarations.

## Substitution flag

No fonts were delivered with the Feiliks brief — Inter + Noto Sans SC were chosen to match the clean & minimal direction and to support bilingual (English + Simplified Chinese) content. If Feiliks licenses a corporate face, swap it in and update `--font-sans`.
