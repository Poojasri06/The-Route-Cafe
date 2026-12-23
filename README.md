# The Route Cafe — Demo Website

Demo site for The Route Cafe (Near Toll Plaza, Trichy Main Road, Elurpatty).

**Features:** hero + today's special, **realistic page-turning menu book** (with a simple List view switch), cart with WhatsApp ordering, table reservation via WhatsApp, gallery, reviews carousel, Google Maps + directions, built-in cafe assistant chatbot. Mobile-first, cozy and warm design.

## Run it

```bash
npm install
npm run dev        # local dev server
npm run build      # type-check + production build into /dist
npm run preview    # preview the production build
```

Requires Node 20 or newer (`.nvmrc` says 22).

## Before showing the client: edit these

| What | File |
| --- | --- |
| Cafe name, WhatsApp number, phone, hours, today's special | `src/data/cafe.ts` |
| Menu items and prices | `src/data/menu.ts` |
| Google reviews (copy real ones in) | `src/data/reviews.ts` |
| Gallery and slideshow photos | `src/data/photos.ts` |

The WhatsApp number in `cafe.ts` is a placeholder (`910000000000`). Orders and bookings will not reach anyone until you set the real number (country code + number, digits only).

**Dish photos:** put images in `public/img/photos/` and add the item to the `photos` list in `src/data/menu.ts`.

**Gallery photos:** put images in `public/img/photos/`, then list them in `src/data/photos.ts`.

## Home page

`src/components/HeroScene.tsx` draws the animated scene from layers in `public/hero/`: room, table, rotating plate, dishes, drops and steam. `Hero.tsx` holds the text and spotlight. To change a dish, replace its transparent `.webp` and edit the `dishes` list. Names and prices come from `src/data/menu.ts`.

## How the menu book works

- A leather-bound menu with a gold-foil cover, paper grain, and visible page-edge stacks that shrink on one side and grow on the other as you read.
- **Realistic page turn:** the page being turned is sliced into 16 thin strips that bend a few degrees against each other, so the paper curls (edge trails when lifted, leads as it settles). Lighting, a moving shadow on the page underneath, and a synthesized paper-rustle sound follow the same motion. The cover is stiffer than the pages.
- **Drag to turn:** pull a page with a finger or mouse; let go past halfway (or flick) and it finishes, otherwise it falls back. Buttons, section chips and the left/right arrow keys also work. Jumping to a section flips several pages in a row.
- Page content stays real HTML, so every Add / quantity button works. Only the page that is mid-turn is duplicated (non-interactive) for the curl.
- Code: `src/components/MenuBook.tsx` + `MenuBook.css`, no extra library. Wide screens show a two-page spread, phones show one page. Reduced-motion users get instant page changes. The speaker button mutes the page sound.
- Tune the feel at the top of the "Realistic page turn" section in `MenuBook.tsx`: `STRIPS` (smoothness), `BEND` (how much the paper curls), `LIGHT` (light angle).
- Adding a category in `menu.ts` automatically adds its pages.

## Deploy (free, static)

- **Netlify / Vercel / Cloudflare Pages:** connect the repo, build command `npm run build`, output directory `dist`.
- **GitHub Pages:** upload the contents of `dist/`. The build uses relative paths, so it works under a sub-path.

## Why it won't break later

- All dependency versions are pinned exactly (no `^`), and `package-lock.json` locks the full tree.
- No backend, no database, no API keys: it builds to plain static files.
- No third-party fonts, CDNs or UI libraries (three.js is bundled, version pinned). Only the Google Maps embed is external.
- Saved cart data is validated on load, so old data can't crash the page.
- Update dependencies deliberately (`npm update`, then `npm run build`), not automatically.

## Next upgrades (for the paid version)

- Real AI chatbot: the current assistant is rule-based (`src/lib/bot.ts`, free and reliable). To use an AI model, add a small serverless function that calls the API and have the chatbot call that function. Never put API keys in the website code.
- Admin panel for the owner to edit menu, prices and today's special (e.g. Supabase).
- Online payments (Razorpay) and order tracking.
- Instagram feed.
