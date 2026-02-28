# Project Memory – Kancelaria Marzena Stanikowska

## Stack
- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4
- Package manager: **pnpm**
- Font: **Plus Jakarta Sans** (Google Fonts, loaded in layout.tsx)

## Color palette
- Navy dark: `#0d1a2a` (navbar, dark sections)
- Gold accent: `#c9a84c` (CTAs, highlights)
- Cream light: `#faf9f6` (alternating section backgrounds)

## Page structure (one-page)
All sections in `app/components/`:
Navbar → Hero (+ stats) → About → Services → WhyUs → Testimonials → Contact → Footer

## Key patterns
- Smooth scroll offset: 80px for sticky navbar
- Count-up: `useCountUp` hook with IntersectionObserver in `Hero.tsx`
- Testimonials slider: CSS translateX, 3 visible on desktop, auto-advance 5s
- Client components: Navbar, Hero, Testimonials, Contact
- Server components: About, Services, WhyUs, Footer

## Public assets
`/public/`: hero.jpg, logo-with-name.png, logo-full.png, about.jpg, services.jpg
Source: `/Users/arturgesiarz/Projects/kancelaria-ms-web-materials/`
