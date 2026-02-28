# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev        # Start development server at http://localhost:3000
pnpm build      # Production build
pnpm start      # Start production server
pnpm lint       # Run ESLint
```

## Architecture

**Next.js 16 App Router** one-page website (Polish) for law firm Kancelaria Marzena Stanikowska. Package manager: **pnpm**.

### Key files
- `app/layout.tsx` — Root layout, uses **Plus Jakarta Sans** from Google Fonts (`--font-plus-jakarta-sans`)
- `app/globals.css` — Tailwind CSS v4 (`@import "tailwindcss"`), custom color tokens in `@theme inline`
- `app/page.tsx` — Composes all section components in order
- `app/components/` — One file per section: `Navbar`, `Hero`, `About`, `Services`, `WhyUs`, `Testimonials`, `Contact`, `Footer`

### Color palette (defined in globals.css `@theme inline`)
| Token | Value | Use |
|---|---|---|
| `navy-900` | `#0d1a2a` | Primary dark (navbar, dark sections) |
| `gold-500` | `#c9a84c` | Accent / CTA |
| `cream-50` | `#faf9f6` | Alternating section backgrounds |

### Notable patterns
- **Smooth scroll**: Navbar and buttons call `window.scrollTo` with an 80px offset for the fixed navbar
- **Count-up animation** (`Hero.tsx`): `useCountUp` hook driven by `IntersectionObserver` — fires once when stats bar enters viewport
- **Testimonials slider** (`Testimonials.tsx`): CSS `translateX` slider, 3 cards visible on desktop, auto-advances every 5 s, controlled by dots + prev/next arrows
- All `"use client"` components are isolated; `About`, `Services`, `WhyUs`, `Footer` are pure server components

### Public assets
Images live in `/public/`: `hero.jpg`, `logo-with-name.png`, `logo-full.png`, `about.jpg`, `services.jpg`

**TypeScript paths:** `@/*` maps to the project root.
