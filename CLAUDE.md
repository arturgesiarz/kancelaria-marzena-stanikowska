# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev        # Start dev server at localhost:3000
pnpm build      # Production build
pnpm lint       # Run ESLint
```

Package manager is **pnpm** (see `pnpm-workspace.yaml`).

## Architecture

Single-page marketing website for a Polish law firm built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

### Page structure

`app/page.tsx` composes one linear page of section components in this order:
`Navbar → Hero → About → Services → WhyUs → Testimonials → Contact → Footer`

### Content & configuration

All user-facing text lives in **`app/lib/content.ts`** (exported as `content`) — a single typed object keyed by section. Contact details, nav links, and company metadata are in **`app/lib/siteConfig.ts`** (exported as `contact`, `company`, `navLinks`). Edit these two files to change copy, stats, testimonials, services, etc.

### Components

- **`app/components/`** — one file per page section (e.g. `Hero.tsx`, `Services.tsx`).
- **`app/components/ui/`** — shared sub-components used by sections:
  - `ContactForm.tsx` — Formik + Yup form; `onSubmit` is a placeholder (no backend wired yet).
  - `TestimonialsSlider.tsx` — CSS-transform slider with auto-advance (5 s), responsive visible-count, and dot/arrow controls.
  - `OptionSelect.tsx`, `StarRating.tsx`, `LogoBrand.tsx`

### Hooks (`app/lib/hooks/`)

| Hook | Purpose |
|---|---|
| `useBreakpoint` | Returns `"sm" \| "md" \| "lg"` based on window width |
| `useRevealOnScroll` | IntersectionObserver-based reveal; returns `{ ref, visible }` |
| `useCountUp` | Animates numbers (used in Hero stats) |
| `useScrollDirection` | Detects scroll direction (used in Navbar hide/show) |

### Design tokens

Custom Tailwind colors defined in `app/globals.css` via `@theme inline`:
- `navy-950/900/800/700/600` — dark navy palette (primary brand)
- `gold-500/400/300` — gold accent (`#c9a84c` base)
- `cream-50/100` — off-white backgrounds

Font: **Plus Jakarta Sans** loaded via `next/font/google`.

### Conventions

- Components that use browser APIs or React state are marked `"use client"`.
- Section components are server components by default; interactive sub-components are extracted into `ui/` with `"use client"`.
- The contact form submission is currently a stub — `onSubmit` in `ContactForm.tsx` only sets local state; integrate with an email/backend service when needed.
- All anchor navigation uses hash links (`#o-kancelarii`, `#zakres-uslug`, etc.) defined in `siteConfig.ts`.
