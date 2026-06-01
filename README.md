# MAISON NOIR — Luxury Barber & Grooming House

A premium, Awwwards-grade marketing site and **frontend-only appointment booking flow** for a fictional luxury barber brand. Built from scratch with a dark “black · charcoal · gold” aesthetic, Apple-level polish and Framer-style micro-interactions.

> Reimagined from the original [Angels salon](https://www.angelsns.com/) brief into a luxury grooming house concept.

## ✦ Stack

- **[Astro 5](https://astro.build/)** — content-first, ships almost no JS
- **Vite** — bundling & dev server (built into Astro)
- **TypeScript** — strict, across data, domain logic & interactions
- **Tailwind CSS v4** — via the `@tailwindcss/vite` plugin, themed with `@theme` tokens
- **Zero UI dependencies** — all animations & the booking state machine are hand-written vanilla TS

## ✦ Getting started

```bash
npm install
npm run dev      # http://localhost:4321
```

Build & preview production output:

```bash
npm run build
npm run preview
```

## ✦ What’s inside

### Sections

`Hero` · `Services` · `Why Choose Us` · `Gallery` · `Testimonials` · `Team` · `Contact & Location`, with a sticky `Navbar` (scroll-progress + animated mobile menu) and a `Footer`.

### The booking flow (the centerpiece)

A complete **6-step** reservation experience, frontend-only, opened from any **“Book”** button on the page:

1. **Service** — choose a ritual
2. **Barber** — pick a master or “no preference”
3. **Date** — interactive calendar with **disabled past dates** and Sundays (closed)
4. **Time** — slots from `08:00`–`16:00`
5. **Review** — live summary + contact details with validation
6. **Success** — animated check-draw, confetti-style pulse & a generated booking reference

The “confirm” step **simulates** an async request (loading spinner → success). No backend, no network — everything lives in a small TypeScript state machine (`src/lib/booking-flow.ts`).

Smart entry points: clicking **Book this ritual** on a service card pre-selects it and jumps to the barber step; **Book with {barber}** pre-selects the barber.

### Premium details

- Custom blended cursor (dot + magnetic ring), disabled on touch
- Magnetic buttons & 3D tilt cards
- Scroll-reveal + clip-reveal choreography via `IntersectionObserver`
- Count-up statistics, parallax glows, infinite marquee
- Hero parallax, auto-advancing testimonial slider
- Film-grain overlay, gold-gradient typography (Fraunces + Inter)
- Full `prefers-reduced-motion` support & keyboard/`Esc` handling

## ✦ Folder structure

```
src/
├─ components/        # Astro UI components
│  ├─ Navbar.astro  Hero.astro  Services.astro  WhyChooseUs.astro
│  ├─ Gallery.astro  Testimonials.astro  Team.astro  Contact.astro
│  ├─ Footer.astro  Marquee.astro  SectionHeading.astro
│  ├─ Icon.astro  ImageFrame.astro      # reusable primitives
│  └─ BookingModal.astro                # booking UI shell
├─ data/             # typed content (services, barbers, testimonials, site)
├─ lib/
│  ├─ booking.ts        # types, time slots, pure date helpers
│  ├─ booking-flow.ts   # booking state machine / controller
│  └─ interactions.ts   # cursor, reveal, magnetic, count-up, nav
├─ layouts/Layout.astro
├─ pages/index.astro
└─ styles/global.css    # design tokens + component classes + keyframes
```

## ✦ Customisation

- **Brand / contact details:** `src/data/site.ts`
- **Services, barbers, testimonials:** the matching files in `src/data/`
- **Colours, fonts, radii:** the `@theme` block at the top of `src/styles/global.css`
- **Time slots / closed days:** `TIME_SLOTS` and `isClosed()` in `src/lib/booking.ts`

### Imagery

Photography uses Unsplash CDN URLs with a graceful gold-gradient fallback (`ImageFrame.astro`) — if an image fails to load, an elegant placeholder shows instead. Swap the URLs in `src/data/barbers.ts`, `Hero.astro`, `Gallery.astro` and `WhyChooseUs.astro` with your own assets for production.

---

Crafted with intent. © MAISON NOIR.
