---
name: TascaLab
description: Fixed-price lead, CRM and support automation from one specialist, on warm off-white with deep indigo and one violet-to-cyan signal gradient.
colors:
  indigo-ink: "hsl(248 56% 36%)"
  page-cream: "hsl(40 33% 97%)"
  text-ink: "hsl(248 28% 12%)"
  text-slate: "hsl(248 14% 36%)"
  card-white: "hsl(0 0% 100%)"
  tint-indigo: "hsl(248 38% 96%)"
  chip-indigo: "hsl(248 38% 95%)"
  hairline: "hsl(248 22% 88%)"
  input-edge: "hsl(248 16% 58%)"
  footer-indigo: "hsl(248 44% 13%)"
  footer-text: "hsl(248 30% 96%)"
  gradient-violet: "hsl(258 70% 44%)"
  gradient-blue: "hsl(230 64% 46%)"
  gradient-cyan: "hsl(197 90% 32%)"
  alert-red: "hsl(0 72% 44%)"
typography:
  display:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "2.6rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.4
  price:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1
  body:
    fontFamily: "Outfit, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Outfit, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.25
rounded:
  sm: "8px"
  md: "10px"
  lg: "12px"
  2xl: "16px"
  nav: "22px"
  card: "24px"
  panel: "28px"
  hero: "32px"
  full: "9999px"
---

# Design System: TascaLab

## Overview

**Creative North Star: "The Bright Ledger"**

Dial: ENERGY 2 / RHYTHM 1 / MOTION 1. Uniform section headers are a deliberate choice (decided
19 December 2026); motion is hover and focus states plus the menu, dialog and booking bar.

A warm off-white page, near-black indigo ink, and one luminous violet-to-cyan gradient
that marks what matters: the booking button, the process numerals, the featured package
and the highlighted phrase in the hero. Content sits on white cards with soft, cool shadows.
Sections alternate between the warm cream canvas and a faint indigo tint, so the page
reads in calm bands. The footer closes the page as the one deep-indigo surface.

The mood is **bright, precise and trustworthy**. Credibility still comes from legibility:
clear prices, clear packages, real reviews, named recent work. Roman stays visible in the
hero note, the founder panel, the contact panel and the booking dialog.

**Key characteristics:**
- Warm off-white canvas (`page-cream`), near-black indigo body text (`text-ink`)
- Deep indigo (`indigo-ink`) as the primary action/signal color
- A violet → blue → deep-cyan gradient reserved for CTAs, gradient numerals,
  the featured-card border and one highlighted phrase
- White cards with 24–28px corners and one soft resting shadow. Only cards that are links
  react to hover
- Alternating section tints (`tint-indigo`) instead of hairline dividers
- Space Grotesk headings, Outfit body. No eyebrow labels above section titles: the title
  says it. Labels are set in normal case, never uppercase with wide tracking
- Icons sit bare beside or above their title, never inside a tinted tile

## Dark mode

Dark mode follows the visitor's system preference (`prefers-color-scheme: dark`) —
no toggle. Only the CSS tokens change, in `src/index.css`: the canvas becomes deep
indigo-black (`hsl(248 30% 8%)`), cards `hsl(248 26% 12%)`, primary brightens to a
light indigo (`hsl(248 90% 77%)`) so icons, prices and links keep ≥ 4.5:1, and the
text gradient brightens its stops for the same reason. The CTA gradient keeps its
deep stops, since white text passes AA on them regardless of canvas. Chip colors
are tokens (`--chip-bg`, `--chip-border`) redefined in the dark `:root` block, so a
component rule can never win the cascade over the dark value. The few remaining
light-theme literals (section tint, nav glass, scrollbar) carry their own dark overrides
next to their light definitions. `:root` declares `color-scheme` (light, or dark in the
dark block) so native pickers, selects and scrollbars follow the theme.

## Color rules

- **The Gradient Rule.** The violet-to-cyan gradient appears only on: CTA fills
  (`--gradient-accent`, every stop ≥ 4.5:1 with white text), gradient text
  (`--gradient-text`, every stop ≥ 4.5:1 on the cream canvas: process numerals, one
  highlighted phrase, and the category label above an article or tool title), and the
  featured pricing card's border. Never on paragraphs, never as a background under body text.
- **Indigo is the working accent:** icons, links, check marks, prices, focus rings,
  the package-button text.
- **The footer is the one dark surface.** `footer-indigo` background,
  `footer-text` at 70–100% for its links and headings; focus rings there switch to
  `footer-text`, since the indigo ring is only 1.8:1 on it.
- **Form fields keep a visible edge.** `--input` (`hsl(248 16% 58%)`, dark
  `hsl(248 16% 48%)`) holds ≥ 3:1 against cards, canvas and tint; focus draws a 2px
  solid primary edge.
- **Contrast floor is WCAG AA.** `text-ink` ≈ 15:1 on cream; `text-slate` ≈ 7:1 on
  cream, the tint and white (6.98:1 on the tint); gradient text stops ≥ 4.5:1 on cream.

## Surfaces

The old dark-glass class names survive with light definitions, so every page restyles at once:
- `.glass` — white card, 1px `hairline` border, soft shadow (`--shadow-card`)
- `.glass-panel` — feature panel: white-to-indigo-tint gradient, larger shadow
- `.glass-chip` — `chip-indigo` pill for status chips and outlined buttons (colors from `--chip-bg` / `--chip-border`)
- `.glass-nav` — floating chrome: cream at 85% with backdrop blur (nav, phone booking bar)
- `.glass-solid` — the booking dialog: solid white, the largest shadow
- `.glass-hover`: only on cards that are links (blog, tools hub, case studies, service links)
  and on FAQ rows. On hover the border shifts to indigo 35% and the shadow deepens
- `.gradient-border` — the featured pricing card: 1.5px violet-to-cyan border via two
  background layers

## Layout & motion

- Section rhythm `py-16 md:py-24`; the `Section` component renders the shared header: Space Grotesk headline and optional
  slate lead. Homepage sections pass no eyebrow.
- Homepage order: hero, reviews, services, recent work, how it works (large gradient
  numerals), fit, why me (founder panel), pricing (Health Check banner, then the Lead & CRM
  group, featured card with gradient border, then Support, then the Custom banner), data,
  FAQ, contact. Pricing names are real headings (h3 groups, h4 packages).
- The hero is open on the canvas (no panel): headline with one gradient phrase, intro,
  sector line, CTAs, the founder call note, then the highlights row. No pill or dot above
  the headline.
  (The integrations strip was removed.)
- Articles (`SeoPage`): running text capped at `33em` (about 69 characters per line), headings
  and tables use the full column. The closing TascaLab section renders as the handoff panel
  (`glass-panel`: the section's own heading and text, then portrait, `seo.ctaTitle`, booking
  button) before the FAQ, so the action sits right after the advice. One de-duplicated "Read
  next" list follows the article. The TOC marks the current section (`aria-current`); below
  `lg` it is an "On this page" disclosure under the header.
- Calculators: the one-time build is a highlighted row pinned at the top of the vendor
  table, on the same bar track as the vendors, so lengths compare honestly.
- Motion: 300ms hover and focus transitions, the mobile menu, the booking dialog and the phone
  booking bar. Nothing fades in on load or on scroll: content is there when the page paints, and
  the hero headline is the page's Largest Contentful Paint. Everything honors
  `prefers-reduced-motion`. No popups, no countdowns.

## Don'ts

- Don't put the gradient under or behind paragraphs, and don't set body copy in gradient text.
- Don't add a second accent hue; weight comes from size, the tint, or the featured border.
- Don't use pure black; text is `text-ink`, borders are `hairline`.
- Don't make anything glow at rest; shadows deepen only on hover/focus.
- No blurred blooms or orbs behind sections.
- Don't put a label, pill or dot above a heading that already says the same thing.
- Don't give a card hover lift unless the whole card is a link.
- Don't hide server-rendered content with framer-motion `initial={{ opacity: 0 }}`.
- Don't report booking outcomes in toasts; they live inside the dialog.
