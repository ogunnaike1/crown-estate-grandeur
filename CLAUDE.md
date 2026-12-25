# The Crown Estate Grandeur

Real estate site for a brand that sells homes in Nigeria, property in the United States, leasing and land banking, mostly to families in the diaspora. The site already builds and runs. Extend it; do not restyle it.

## Commands
- `npm install`, `npm run dev`, `npm run build`, `npm run typecheck`
- Always run `npm run build` before saying a change is done.

## Stack
Next.js (App Router), TypeScript strict, Tailwind v4 tokens plus hand-written CSS in `styles/`, Lenis for desktop wheel scrolling. WebGL in `components/Hero.tsx` is plain WebGL, no three.js.

## The idea
Land is marked, then owned, then built on. The ad shows red survey flags and a gold line on bare land. Everything on the site comes from that:
- Shapes are cut like surveyed plots: four corners, none quite square (`clip-path`). No rounded cards, no pills.
- Glass is reeded (ribbed) glass. In the hero you see the next slide through it.
- Small garnet flags mark saved items, list points and plot corners.
- A brass line shows progress: slide timer, scroll steps, the buying route.

## Tokens (in `styles/base.css`)
midnight #0a1033, ink #151d4a, stone #d9d6cf, chalk #ebe9e4, brass #c6a165, umber #6d5023 (brass for text on light), garnet #6e1b18 (tiny accents only).
Display: Viaoda Libre. Text: Ysabeau Office. Both are open licence and self-hosted. Naira prices must stay in Ysabeau, because Viaoda has no ₦.

## Rules
- Never use italics. Never set text in capitals. No other fonts.
- No label above headings, no 01/02/03 unless it is a real sequence, no gradient text, no icons in circles, no equal card grids.
- No fade-up on every section. Motion must follow the finger, the scroll or a press.
- Pinning is CSS `position: sticky` with `lib/useProgress.ts`. Do not add a library that hijacks scroll on phones.
- 3D is used in one place only: the land-to-home scroll. Properties always show photographs.
- Test every change at 390 x 844 first, then 1440 x 900. Nothing may widen a 360px screen. Keep `prefers-reduced-motion` working.
- Two neighbouring hero slides never share a scene, including last to first.
- Plain words, sentence case. Never invent testimonials, numbers, licences or returns on land.

## Map
- `content/site.ts` name, phone, menu, hero slides, exchange rate
- `content/properties.ts` listings and plots (all SAMPLE data)
- `components/Hero.tsx` glass carousel and plot cut on scroll
- `components/BuildStory.tsx` land-to-home scroll sequence (72 frames in `public/build`)
- `components/Shot.tsx` photo cut like a plot, `components/Gallery.tsx` swipeable photos on a property page
- `public/homes` property photos, two sizes each (credits in `PHOTO-CREDITS.md`)
- `components/Finder.tsx`, `Clocks.tsx`, `Papers.tsx`, `Film.tsx`, `PlotMap.tsx`, `Planner.tsx`, `Route.tsx`
- `app/api/enquiry/route.ts` form delivery by Resend email, Supabase, or both
- `blender/` scripts that made the land-to-home sequence
