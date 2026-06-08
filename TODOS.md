# TODOS — Avisa

## Design

- [ ] **Run /design-consultation** — establish exact color tokens (hex values), spacing scale,
  and type scale before writing UI code. The plan specifies the direction (warm accent,
  humanist sans-serif, warm white background) but leaves exact values open. Without this,
  implementer will guess and screens will be inconsistent. Depends on: design decisions in DESIGN.md.

- [ ] **Full WCAG 2.1 AA accessibility audit** — run after the first working build before sharing
  beyond Eximar. Plan specifies minimums (44px touch targets, 4.5:1 contrast, ARIA labels on
  mic button) but a systematic audit catches gaps. Retrofitting a11y after launch costs 3-5x
  more than building it correctly from the start. Depends on: working build.

- [ ] **Generate Avisa app icon (PWA manifest)** — a real icon in the manifest before sharing
  with Eximar. Without it, she installs a blank or browser-auto-generated icon on her home
  screen — feels unfinished and erodes trust. A simple 'A' monogram or mic icon in the
  accent color. Effort: ~30 min. Depends on: accent color decision from /design-consultation.
