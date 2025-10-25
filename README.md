# Maple & Stone Realty

A professional, classic real-estate website built with Vite + React + TypeScript + Tailwind CSS.

Brand voice: solid, trustworthy, warm. Subtle modern touches and elegant interactions.

## Tech Stack

- Vite + React 18 + TypeScript
- React Router v6
- Tailwind CSS with custom theme
- react-helmet-async for per-page SEO + JSON-LD

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the dev server:

   ```bash
   npm run dev
   ```

3. Build for production:

   ```bash
   npm run build && npm run preview
   ```

## Tailwind Theme

Colors are defined in `tailwind.config.ts`:

- `primary` `#2E2E2E` (charcoal)
- `surface` `#FFFFFF`
- `accent` `#B8860B` (soft gold)
- `textmain` `#1F1F1F`
- `neutrallight` `#F7F7F7`

Typography:

- Headings: Merriweather (serif)
- Body: Inter (sans)

Global styles and components like `.btn` and `.card` live in `src/index.css`.

## Pages & Routes

- `/` Home: Hero with parallax + quick search, featured listings, about summary, testimonials, CTA.
- `/listings`: Filterable/sortable grid.
- `/listing/:id`: Gallery, specs, description, map, inquiry form.
- `/about`: Bio, credentials, areas served.
- `/contact`: Contact form + office details + map.
- `*` 404 page.

## Components

- `Header`, `Footer`, `HeroBanner`, `ListingCard`, `FilterBar`, `Gallery`, `ContactForm`, `TestimonialCard`, `CTASection`, `BadgeRow`, `SEO`.

## Sample Data

Listings are in `src/data/listings.ts`. Replace with real data or connect your backend/IDX.

Images use Unsplash placeholders. TODOs: replace images with your own asset URLs or place files under `public/` and reference them.

## SEO

Each page sets `<title>` and description via the `SEO` component. JSON-LD schema for `RealEstateAgent` is included (see `src/components/SEO.tsx`). Update `src/config/site.ts` with your business details.

## Accessibility & Performance

- Mobile‑first, semantic markup, keyboard focus states.
- Reduced motion respected for hero animations.
- Images lazy‑load below the fold.
- Route-level code splitting via `React.lazy`.

## Customization

Update brand info in `src/config/site.ts`. To change colors/typography, edit `tailwind.config.ts` and `src/index.css`.

## Deploy

### Netlify

1. Create a new site from your repo.
2. Build command: `npm run build`
3. Publish directory: `dist`

### Vercel

1. Import the repo into Vercel.
2. Framework preset: `Vite`.
3. Build command: `npm run build`. Output: `dist`.

---

Would you like this tailored to a specific city or niche (e.g., luxury, first‑time buyers), or to integrate an IDX feed?

