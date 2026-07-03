# ColorCraft Painting — Premium Landing Page

A production-ready, premium landing page for a residential & commercial painting company.
Built with **Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide Icons · React Hook Form**.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve production build
```

Requires Node.js 18.17+.

## Project structure

```
colorcraft/
├── app/
│   ├── layout.tsx        # Fonts, SEO metadata, OG/Twitter, JSON-LD LocalBusiness
│   ├── page.tsx          # Home page — sections lazy loaded via next/dynamic
│   └── globals.css       # Tailwind layers, glass/gradient utilities, cursor, a11y
├── components/
│   ├── Navbar.tsx        # Sticky transparent → glass navbar + mobile drawer
│   ├── Hero.tsx          # Parallax hero, dark overlay, floating decor, mouse glow
│   ├── Services.tsx      # 8 hover-animated service cards
│   ├── WhyChooseUs.tsx   # Split layout with animated checklist
│   ├── Gallery.tsx       # 8-image grid, hover zoom, animated lightbox (keyboard nav)
│   ├── Process.tsx       # Alternating animated 6-step timeline
│   ├── Testimonials.tsx  # Autoplay slider, 6 reviews, dots + arrows
│   ├── Stats.tsx         # Animated counters (easeOutCubic, in-view trigger)
│   ├── Brands.tsx        # Seamless logo marquee, pauses on hover
│   ├── Pricing.tsx       # 3 tiers, highlighted "Most Popular"
│   ├── FAQ.tsx           # Accessible animated accordion (9 questions)
│   ├── Contact.tsx       # React Hook Form with validation + success state
│   ├── Footer.tsx        # Links, services, hours, contact, socials
│   ├── FloatingButtons.tsx # WhatsApp, floating CTA, back-to-top
│   ├── ScrollProgress.tsx  # Gradient scroll indicator bar
│   ├── CustomCursor.tsx    # Dot + trailing ring (fine pointers only)
│   ├── Preloader.tsx       # Brand loading animation
│   └── ui/shared.tsx       # Reveal wrapper, SectionHeading, useRipple hook
├── lib/data.ts           # ALL copy, images, reviews, pricing, FAQs — edit here
├── tailwind.config.ts    # Brand palette, fonts, shadows, keyframes
└── next.config.mjs       # Image optimization (Unsplash/AVIF/WebP)
```

## Customization

- **All content** (services, reviews, FAQs, pricing, contact details, WhatsApp number)
  lives in `lib/data.ts` — no need to touch components for copy changes.
- **Brand colors** are defined once in `tailwind.config.ts`
  (`primary #0F172A`, `secondary #2563EB`, `accent #F97316`).
- **Contact form**: `components/Contact.tsx → onSubmit` currently logs the payload.
  Point it at an API route, email service, or an **n8n webhook**:

  ```ts
  await fetch("https://your-n8n.example.com/webhook/colorcraft-quote", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  ```

- **Images**: placeholder photos come from Unsplash via `next/image` remote patterns.
  Replace URLs in `lib/data.ts` and `Hero.tsx` / `WhyChooseUs.tsx` with your own,
  or drop files in `/public` and use local paths.
- **OG image**: add `public/og-image.jpg` (1200×630) for social sharing cards.

## Performance & accessibility

- Below-the-fold sections are code-split with `next/dynamic`; images lazy load
  with responsive `sizes` and AVIF/WebP.
- `prefers-reduced-motion` disables animations and the custom cursor.
- Semantic HTML, ARIA labels on all interactive controls, visible keyboard focus,
  keyboard navigation in the lightbox.
- Fonts are self-hosted by `next/font` with `display: swap` (no layout shift, no
  external font requests).
