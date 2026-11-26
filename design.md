---
version: "alpha"
name: "FondTech Innovation"
description: "Clean, high-trust health-tech visual identity extracted from https://www.fondtechinno.com/ — pairing crisp white surfaces, deep navy-slate ink, and signature FondTech teal-mint accents."
colors:
  primary: "#0D9488"
  primary-hover: "#0F766E"
  primary-bright: "#2DD4BF"
  primary-container: "#CCFBF1"
  on-primary: "#FFFFFF"
  dark-blue: "#0F172A"
  dark-blue-mid: "#1E293B"
  dark-blue-soft: "#334155"
  surface: "#FFFFFF"
  surface-alt: "#F9FAFB"
  surface-muted: "#F3F4F6"
  border: "#E5E7EB"
  border-strong: "#D1D5DB"
  text-primary: "#111827"
  text-secondary: "#374151"
  text-muted: "#4B5563"
  status-success: "#16A34A"
  status-success-bg: "#DCFCE7"
  status-warning: "#CA8A04"
  status-warning-bg: "#FEF9C3"
  status-danger: "#DC2626"
  status-danger-bg: "#FEE2E2"
typography:
  display-lg:
    fontFamily: "IBM Plex Sans Thai, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: 3rem
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.02em
  h1:
    fontFamily: "IBM Plex Sans Thai, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: 2.25rem
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.015em
  h2:
    fontFamily: "IBM Plex Sans Thai, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: 1.875rem
    fontWeight: 700
    lineHeight: 1.3
  h3:
    fontFamily: "IBM Plex Sans Thai, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: 1.25rem
    fontWeight: 700
    lineHeight: 1.35
  body-lg:
    fontFamily: "IBM Plex Sans Thai, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.65
  body-md:
    fontFamily: "IBM Plex Sans Thai, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: 0.95rem
    fontWeight: 400
    lineHeight: 1.6
  label-sm:
    fontFamily: "IBM Plex Sans Thai, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: 0.875rem
    fontWeight: 600
    lineHeight: 1.4
  caption:
    fontFamily: "IBM Plex Sans Thai, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: 0.75rem
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: 8px
  md: 12px
  lg: 16px
  pill: 9999px
spacing:
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: 80px
motion:
  hover-color:
    duration: 150ms
    timingFunction: ease-in-out
  hover-elevate:
    duration: 250ms
    timingFunction: ease-out
  scale-pop:
    duration: 300ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
components:
  navbar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-secondary}"
    height: 68px
    padding: 16px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    padding: 12px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-dark:
    backgroundColor: "{colors.dark-blue}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.pill}"
    padding: 10px
  card-elevated:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: 24px
  step-badge:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.pill}"
    size: 56px
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.sm}"
    padding: 12px
---

## Overview

FondTech Innovation (`https://www.fondtechinno.com/`) embodies a **modern clinical health-tech** visual identity: crisp, trustworthy, and approachable. Rather than dark futuristic dashboards packed with dense prose, FondTech communicates complex medical and veterinary sensor engineering through **generous white space, alternating light neutral bands, bold circular step indicators, clean elevated cards, and decisive teal-mint highlights** anchored by deep dark-blue typography.

- **Brand personality:** Scientific precision meets human (and veterinary) warmth.
- **Core visual rhythm:** Alternating `#FFFFFF` and `#F9FAFB` sections (`max-w-7xl` / `1280px` container), punctuated by high-contrast `#0D9488 → #0F766E` teal-mint highlight bands and `#0F172A` dark-blue authority surfaces.
- **Information philosophy:** Visual-first scannability — lead with icons, numbered badges, diagrams, and crisp metrics; keep text short and punchy.

## Colors

FondTech's palette pairs clinical clarity with high-contrast legibility:

- **White Canvas (`#FFFFFF`, `#F9FAFB`, `#F3F4F6`):** Primary page surface and alternating section bands keep layouts airy and reduce cognitive load.
- **FondTech Mint / Teal (`#0D9488`, `#0F766E`, `#2DD4BF`, `#CCFBF1`):** Primary interactive and brand accent used for CTAs, active states, numbered milestone circles, diagram flows, and positive progress.
- **Deep Dark Blue (`#0F172A`, `#1E293B`, `#111827`):** High-contrast heading ink, executive KPI anchors, dark simulator/footer surfaces, and PetGuard ICU primary track accents.
- **Semantic Status Colors:** Used sparingly for operational guardrails — success (`#16A34A` on `#DCFCE7`), caution (`#CA8A04` on `#FEF9C3`), and stop-loss / open-blocker alerts (`#DC2626` on `#FEE2E2`).

## Typography

FondTech uses a clean geometric/system sans-serif stack paired with **IBM Plex Sans Thai** for crisp Thai and English bilingual legibility.

- **Hierarchy:** Strong contrast between bold section headings (`1.875rem–3rem`, weight `700`, color `#111827`) and relaxed body copy (`0.95rem–1.125rem`, `line-height: 1.65`, color `#4B5563`).
- **Scannability rule:** Headings stay concise (3–8 words). Data points, budgets, and timelines use `font-weight: 700` with tabular figures so numbers align cleanly.
- **Micro-labels:** Uppercase/pill tags (`0.75rem–0.875rem`, weight `600`) in `#0D9488` on `#CCFBF1` introduce every section.

## Layout

Derived directly from `fondtechinno.com`'s Tailwind layout structure:

- **Container:** Centered `max-w-7xl` (`1280px`) with responsive horizontal padding (`16px` mobile → `24px` tablet → `32px` desktop).
- **Section Rhythm:** Alternate `bg-white` (`#FFFFFF`) and `bg-gray-50` (`#F9FAFB`) full-bleed bands with generous vertical padding (`56px–80px`) so each topic feels like a distinct visual chapter.
- **Grid Systems:**
  - 4-column metric/feature grids (`grid-cols-1 md:grid-cols-2 lg:grid-cols-4`, `gap: 24px–32px`).
  - 2-column balanced comparisons (`grid-cols-1 md:grid-cols-2`, `gap: 32px–48px`).
  - Centered section headers (`text-align: center`, `max-width: 720px`) for clear reading anchors.

## Elevation & Depth

FondTech favors **clean surface elevation** over heavy borders:

- **Navbar:** Subtle `0 1px 3px rgba(15, 23, 42, 0.08)` sticky white header.
- **Elevated Cards:** `0 10px 25px -5px rgba(15, 23, 42, 0.08), 0 4px 10px -4px rgba(15, 23, 42, 0.04)` (`shadow-lg`), lifting to `shadow-xl` on hover.
- **Featured Panels / Diagrams:** `0 20px 40px -12px rgba(15, 23, 42, 0.14)` (`shadow-2xl`) for hero visuals and the dark-blue Stop-Loss simulator.

## Shapes

- **Cards & Diagrams:** Softly rounded `12px` (`rounded-xl`) or `16px` (`rounded-2xl`) corners for a friendly, modern health-tech feel.
- **Buttons & Inputs:** `8px` (`rounded-lg`) for form fields and action buttons; `9999px` (`rounded-full`) for filter pills, status chips, and milestone circles.
- **Circular Step Badges:** `48px–64px` perfect circles filled with `#0D9488` and white bold numbers/emojis — a signature motif on `fondtechinno.com`.

## Motion & Micro-interaction

- **Color transitions (`150ms ease-in-out`):** Nav links shift from `#374151` to `#0D9488`; buttons deepen from `#0D9488` to `#0F766E`.
- **Card hover lift (`250ms ease-out`):** Interactive cards gently lift (`translateY(-3px)`) and deepen shadow (`shadow-lg → shadow-xl`).
- **Diagram selection (`300ms`):** Clicking timeline nodes, TRL steps, or architecture blocks smoothly highlights active strokes with `#2DD4BF` glow rings and swaps detail panels without page jumps.

## Voice & Content Strategy

- **Show, don't write walls of text:** Replace long paragraphs with **visual diagrams, emoji-anchored scannable cards, 1-line bullet takeaways, and progressive disclosure** (click to inspect details).
- **Bilingual precision:** Write user-facing labels in clear, natural Thai while retaining exact technical/program identifiers (`TRL 3–7`, `NPD 02_VOC`, `Stop-Loss`, `PetGuard ICU`, `Pressing Sense`, `TED Fund`).
- **Action-oriented clarity:** Every card answers *who*, *what*, and *when* in under 3 seconds of scanning.

## Components

- **Top Navigation Bar** — Sticky white bar (`#FFFFFF`) with FondTech brand mark, centered links (`hover:text-teal-600`), and internal status pill.
- **Hero Band** — Light gradient canvas (`#F9FAFB → #F3F4F6`) with bold dark-blue display heading, teal accent span, visual program illustration diagram, and 4 elevated KPI cards.
- **Circular Milestone Nodes (Time Stones)** — Signature FondTech `rounded-full` teal/dark-blue circles with emojis + month badges along a horizontal progress track.
- **Elevated Feature & Comparison Cards** — White `rounded-xl shadow-lg` cards with top accent bars (`#0F172A` for PetGuard ICU, `#0D9488` for Pressing Sense) and concise icon-led bullet lists.
- **Teal & Dark-Blue Highlight Bands** — Full-bleed `linear-gradient(135deg, #0D9488, #0F766E)` or `#0F172A` sections for key program takeaways and the interactive Stop-Loss simulator.
- **Interactive SVG Diagrams** — Consistent palette (`#0F172A` navy, `#0D9488` teal, `#2DD4BF` mint, `#FFFFFF` white) with clickable nodes and concise visual callouts.

## Do's and Don'ts

- **Do** alternate `#FFFFFF` and `#F9FAFB` section bands with generous whitespace (`py-14` to `py-20`).
- **Do** use `#0D9488` (mint/teal) for primary actions, active states, and circular step badges, and `#0F172A` (dark blue) for headings and authority blocks.
- **Do** pair every major concept with an emoji, icon badge, or SVG diagram so readers grasp the plan at a glance.
- **Do** keep card copy short (1–2 lines per bullet) and use clickable tabs/nodes to reveal deeper details on demand.
- **Don't** fill pages with dense multi-sentence paragraphs or wide text-heavy tables when visual cards or diagrams can communicate faster.
- **Don't** overuse red/yellow warning colors — reserve them strictly for true blockers, open seats, and Stop-Loss breaches.
- **Don't** place low-contrast gray text on mint or dark-blue backgrounds; always verify crisp readability (`#FFFFFF` or `#CCFBF1` on dark/teal surfaces).
