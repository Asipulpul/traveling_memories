# Sekeluarga — Family Memory Archive

A cinematic, documentary-style travel memory archive built with Next.js 16,
TypeScript, Tailwind CSS v4, and Framer Motion.

This was built from a detailed creative brief and is production-ready — it
uses placeholder photography so you can see the full experience immediately,
and it's structured so swapping in your real family photos/videos is a
five-minute job (no design changes needed).

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy it (easiest: Vercel)

**Option A — no terminal needed:**
1. Push this folder to a new GitHub repo.
2. Go to vercel.com -> "Add New Project" -> import that repo.
3. Leave all settings as default (Vercel auto-detects Next.js) -> Deploy.
4. You'll get a live URL in about a minute.

**Option B — from your terminal:**
```bash
npm install -g vercel
vercel
```
Follow the prompts. That's it.

## Replacing the placeholder photos & videos

Everything lives in one file: **`lib/data.ts`**.

Every trip, person, and place currently points to a placeholder image from
`picsum.photos` (a stable placeholder photo service — that's why every photo
looks like real photography and not a gray box). To use your real family
photos:

1. Upload your photos/videos somewhere with a public URL — easiest options:
   - Drop them into the `public/` folder (e.g. `public/trips/bandung/01.jpg`)
     and reference them as `"/trips/bandung/01.jpg"`.
   - Or use Cloudinary / Vercel Blob / an S3 bucket if you want them off
     GitHub (better for large video files).
2. In `lib/data.ts`, replace the `img("seed", w, h)` calls with your real
   URLs. Keep the same `width`/`height`/`size` fields so the photo grid still
   lays out nicely.
3. If a photo isn't hosted on `picsum.photos`, add its domain to
   `next.config.ts` under `images.remotePatterns` (or just use local files in
   `public/`, which need no config at all).

### Adding a brand-new trip
Copy one of the existing objects in the `trips` array in `lib/data.ts`,
change the `slug`, `title`, dates, photos, people, and places — it will
automatically appear in the homepage timeline and get its own page at
`/trips/your-slug`.

## What's built vs. what's still a placeholder

**Fully built:**
- Home: cinematic parallax hero, featured memory, editorial year-by-year
  timeline
- Trip detail: hero, story, asymmetric photo story with fullscreen lightbox
  (swipe + keyboard), video section (autoplays muted on scroll into view,
  gracefully shows a poster image if no video file is set yet), places
  (hover/tap to reveal), people, favorite moment, closing
- About page
- Sticky nav that hides on scroll-down / reappears on scroll-up, mobile menu
- Custom cursor on desktop (auto-disabled on touch devices)
- Full responsive layout, reduced-motion support

**Intentionally left as-is for v1** (per the brief's own instructions not to
let backend work block the visual build):
- No `/admin` CMS yet — trips are edited by hand in `lib/data.ts`. The data
  model (`lib/types.ts`) is already shaped so a future admin panel or CMS
  (Sanity, Notion API, a simple Google Sheet, etc.) could slot in without
  changing any page/component code.
- Photos use a placeholder image service until you swap in real files.

## Project structure

```
app/
  page.tsx                Home
  about/page.tsx           About
  trips/[slug]/page.tsx    Trip detail (dynamic)
  layout.tsx, globals.css
components/                All UI building blocks (Hero, PhotoStory, Lightbox, etc.)
lib/
  types.ts                 Trip / Photo / Video / Person / Place types
  data.ts                  All trip content — edit this to add your own trips
```
