# MongoDB Design System

A recreation of MongoDB's dual-mode product identity: deep-teal hero bands anchoring the unmistakable bright-green CTA pill, paired with stark-white documentation and pricing surfaces. Built for prototyping MongoDB-branded marketing pages, pricing comparisons, and learning surfaces.

## Sources

This system was built from a **written design specification** (the "Design_System_MongoDB" brief), not from a codebase or Figma file. No source repository, Figma link, or binary assets were provided. Token values reflect MongoDB's public brand palette roles as described in that brief. If you have the original codebase or Figma, re-attach it and this system can be reconciled against ground truth.

## Font substitution ⚠

MongoDB's display face is **Euclid Circular A**, a proprietary license we cannot ship. It is substituted with **Onest** (Google Fonts) — a contemporary geometric sans with similar circular forms and a confident-but-not-playful tone. Code is set in **Source Code Pro** (as specified). **Please provide licensed Euclid Circular A `.woff2` files** to swap in `tokens/fonts.css`.

## Logo ⚠

No logo files were provided. Per policy we do **not** recreate MongoDB's leaf mark from memory. Everywhere a brand mark belongs, the wordmark **"MongoDB"** is rendered in type (green on dark, green-dark on light). Provide official logo SVGs to drop into `assets/`.

---

## Content fundamentals

**Voice:** Confident, developer-first, benefit-led. Copy speaks to builders — "the database developers love," "build faster." Second person ("you build," "start free") is common on marketing surfaces; product/docs copy is more neutral and instructional.

**Casing:** Sentence case for headings and body ("One data platform. Unlimited AI potential."). Micro-eyebrows and course-category tags are UPPERCASE with +1px tracking. Product names keep their capitalization: MongoDB Atlas, Enterprise Advanced, Community Edition, Atlas Vector Search.

**Tone examples:**
- Hero: "One data platform. Unlimited AI potential."
- Subtitle: "Build modern, AI-powered applications on the developer data platform trusted by millions."
- CTA: "Start Free" / "Try Free" / "Contact Sales" / "Talk to Sales"
- Pricing: "Start free. Pay only for what you use."

**Emoji:** Not used in the brand. Do not introduce them. Checkmarks (✓) and arrows (→) appear as functional UI glyphs only (feature lists, "Get Started →" links).

**Numbers & proof:** Concrete stats used sparingly and specifically ("up to 36% faster reads," "99.995% uptime SLA," "100+ free courses"). Avoid vague filler metrics.

---

## Visual foundations

**Color.** Two anchors: bright **MongoDB Green** (`--color-brand-green` #00ED64) and **deep teal** (`--color-brand-teal-deep` #001E2B). Green is reserved for CTAs, success signals, and inline links (its darker `#00684A`) — never body text or large fills. Deep teal anchors hero bands, footers, code canvases, and dark CTA banners. Four **category accents** (purple, orange, pink, blue) exist ONLY as course-category tags on University tiles — the single place saturated color appears outside the brand green. Neutrals run a navy-tinted ink→muted ramp; surfaces are near-white with a faint green cast.

**Type.** Onest (Euclid substitute) across every UI surface; Source Code Pro for code only. Display sizes carry tight leading (1.10 on 72px hero) and negative tracking (−1.5px → −0.5px). Weight 500 for display/headings, 600 reserved for buttons, badges, and small emphasis. Body runs 16px at a generous 1.55 line-height for documentation readability.

**Spacing & layout.** 4px base, 8px primary increment, up to 120px hero padding. 1280px max container with 32px gutters. Marketing surfaces breathe (96px section rhythm); pricing/learn tighten to 64px. Grids: 3-tier pricing row, 3-up course catalog, 3-up feature cards.

**Backgrounds.** No photographic hero backgrounds by default — hero energy comes from the flat deep-teal band with a terminal-aesthetic code mockup card floating over it (level-3 shadow). No gradients, no textures, no hand-drawn illustration. Atmospheric AI imagery (when present) is full-bleed 16:9.

**Corners.** Pills (`--radius-full`) on every button and status badge — the pill is a brand signature, never squared off. Cards, pricing tiers, and course tiles use 12px (`--radius-lg`). Inputs, search, and code blocks use 8px. Course category tags use 4px.

**Elevation.** Flat by default — documentation cards carry a 1px hairline border and no shadow. Depth is reserved: level-2 for feature cards on hover, level-3 for code mockups over hero bands, level-4 for modals. Shadows use a navy tint (`rgba(0,30,43,…)`).

**Borders.** 1px hairlines (`--color-hairline` #E8EDEB) divide flat cards and table rows; inputs use the stronger `--color-hairline-strong`; dividers on dark surfaces use translucent white.

**Animation.** Subtle, functional — 150–200ms ease on color/border transitions. No bounces, no elaborate motion. (Timings were not extracted from source; 150ms is the recommended default.)

**Interaction states.** Per the brand's no-hover-documentation policy, hover is left subtle; the documented states are default, focus (inputs → 2px green-dark border), and pressed (primary → `--color-primary-pressed`). Disabled buttons drop to a hairline background with muted text.

---

## Iconography

The source spec did not surface an icon set. Icons in this system are kept minimal and functional: Unicode arrows (→) for links and CTAs, checkmarks (✓) for feature lists, and macOS-style traffic-light dots on code mockup cards. **No icon font, sprite, or SVG icon set was provided.** If a project needs a broader icon set, substitute a neutral open set (e.g. **Lucide**, thin stroke) via CDN and flag the substitution — do not hand-draw brand glyphs. Emoji are never used. The MongoDB leaf logo is intentionally absent (see Logo note above).

---

## Index / manifest

**Root**
- `styles.css` — entry point; `@import`s every token + font file. Consumers link this.
- `thumbnail.html` — homepage tile.
- `readme.md` — this file.
- `SKILL.md` — Agent Skills wrapper.

**`tokens/`** — `colors.css`, `typography.css`, `spacing.css`, `radius.css`, `shadows.css`, `fonts.css`.

**`components/`** (React primitives — namespace `MongoDBDesignSystem_3d2db9`):
- **Button** (`buttons/`) — pill CTA, 6 variants (primary, secondary, on-dark, secondary-on-dark, ghost, link).
- **Badge** (`feedback/`) — status pills + course-category tags (green, green-soft, purple, orange, pink, blue, popular).
- **Card** (`cards/`) — content container (base, feature, product, dark, soft).
- **CourseCard** (`cards/`) — University catalog tile with category tag.
- **PricingCard** (`cards/`) — pricing tier, standard + featured mint highlight.
- **TextInput** (`forms/`) — text field, 44px / 56px search.
- **Tabs** (`navigation/`) — pill and segmented tab nav.
- **PromoBanner** (`navigation/`) — dark-teal strip above the nav.
- **CodeBlock** (`code/`) — terminal-aesthetic code block + hero mockup card.

**`ui_kits/`** — full-screen recreations:
- `marketing/` — homepage (hero band, code mockup, features, CTA, footer).
- `pricing/` — 3-tier comparison (Free / Flex / Dedicated) + feature table.
- `university/` — course catalog (search hero + course-tile grid).

**`guidelines/`** — foundation specimen cards (Colors, Type, Spacing, Brand) rendered in the Design System tab.

## Iterate with me

This was built from a written spec with a substituted font and no logo. **Please tell me:**
1. Can you provide **licensed Euclid Circular A** font files and the **official MongoDB logo** SVGs?
2. Are the **hex values** right, or do you have exact brand tokens to reconcile?
3. Any components or product surfaces (docs site, Atlas app UI) you want added?
