# Healthy Smiles Dental Clinic: demo website

A demo site for a fictional dental clinic in Davao City, built by Simmerly Web as a portfolio piece.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · react-icons

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Pages

| Route | What's on it |
| --- | --- |
| `/` | Hero, why-us cards, featured services, reviews, map and hours, booking call-to-action |
| `/services` | All services with "starts at ₱" prices, HMO partners, FAQ |
| `/team` | Dentist cards with specialty, years of practice and schedule |
| `/about` | Clinic story, safety standards, photo gallery |
| `/reviews` | Rating summary, review cards, "Leave a review" button |
| `/book` | Appointment request form (pre-fills service or dentist from links) |

Every page has the floating **Message us** button for Messenger.

## Customize it (or re-skin it for a real clinic)

1. **Content:** edit `src/config/site.ts`. Name, contact details, hours, services, prices, dentists, reviews and FAQ all live there.
2. **Colors:** edit the `@theme` block at the top of `src/app/globals.css`.
3. **Photos:** put images in `public/images/` and set their paths in `site.ts` (for example `hero: "/images/clinic-interior.webp"`). Until a path is set, a clean branded placeholder shows instead. See `public/images/README.txt` for what to look for.
4. **Demo labels:** set `isDemo: false` in `site.ts` to hide the demo ribbon and the "Sample reviews" badge. On a real client's site, use only genuine reviews copied from their Google or Facebook page.

## Booking form

By default the form runs in **demo mode**: it shows a success message but sends nothing.

To make it send real emails, create a free form at formspree.io, copy `.env.example` to `.env.local` and paste the endpoint:

```
NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/yourid
```

Add the same variable in your host's environment settings when you deploy.

## Deploy

Push to GitHub, then import the repo on Vercel (for the demo) or Cloudflare Pages (for a real client). No extra settings are needed.
