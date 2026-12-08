# lovethislife (static)

Pure HTML / CSS / JS agency site. **No npm. No build.**

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/web/` | Full Stack Web & SaaS |
| `/mobile/` | Mobile Apps |
| `/ecommerce/` | Ecommerce |
| `/automation/` | AI & Automation |
| `/server/` | Server & Data |
| `/contact/` | Contact |

## Local

```bash
cd site
python3 -m http.server 3000
```

Open http://localhost:3000

## Deploy (GitHub → Vercel)

1. Push the repo.
2. In Vercel, set **Root Directory** to `site`.
3. Framework: Other / static.
4. Add domain `lovethislife.studio`.

## Design (v6 — dynamic)

Inspired by openpeaksolutions.design: **Inter Tight only** (bold display, red italic accents), ink `#0b0b0b` / paper `#fafaf8` / red `#d0112b`.
The page background switches dark/light per section (`data-tone`).

Motion: GSAP + ScrollTrigger + Lenis smooth scroll (vendored in `js/vendor/`, no CDN).
3D preloader, per-character 3D title flips, physics orb (tap it), velocity marquee, animated pen tool,
pinned 3D device showcase (laptop opens, phone + tablet fly in), 3D corridor gallery walk, expanding showreel,
pinned method stepper, magnetic buttons, cursor-follow video previews. Respects `prefers-reduced-motion`.

Source is split into `css/parts/*.css` and `js/parts/*.js`; run `./build.sh` after editing them.
Content lives in `js/data.js` (`SITE`, `STACKS`, `EDITORIAL`).
Photos: Unsplash (Unsplash License). Videos: Pexels (Pexels License), hot-linked.
Previous versions: `../site-backup-v4/`.

## v7 — creative pass
- **Hero (right):** `engine()` in `js/parts/2b-engine.js` — a 3D glass "build stack" (Interface → API → Logic/AI → Infra), packets on light pillars, typing deploy terminal, live metrics. Explodes apart on scroll; hover lifts a layer.
- **(02) Lookbook:** `showcase()` — a 3D magazine; scroll flips pages (cover → storefront → app → ops → CTA). Each spread pairs an editorial look with a live HTML UI. Polaroid product scraps drift around it.
- **(04) Rotunda:** `corridor()` — a rotating ring of arched panels (look + floating product screen), mirror-floor reflections, active plaque.
- **Stack pages:** new "(iii) Platforms" swinging hang-tags that flip (WordPress, Squarespace, Shopify, Webflow…; logos via cdn.simpleicons.org with monogram fallback). "Solutions, framed." now shows an arched editorial look + floating 3D product screen + real product hang-tag, with feature bullets and the platforms used.
- Data: `window.STACK_EXTRA` at the end of `js/data.js` (platforms, looks, items, details, built) merged into `STACKS`.

## v9 — engineering focus
- Studio: portrait + pen tool removed; replaced by a live IDE (`ide()` in `js/parts/2c-engineering.js`) that types real-looking code (checkout.ts, reply.ts, ship.yml) and runs tests.
- New (04) Engineering section: pinned horizontal pipeline (`pipeline()`): Plan → Branch → Build → Test → Review → Deploy → Observe with a drawn git graph and readout (sample values).
- Places + rotunda now use product/object photos (no people). Contact page photo replaced with a terminal card.

## v10 — IoT stack + depth flythrough
- New stack `iot` (IoT & Embedded Systems): data block at the end of `js/data.js`, page at `/iot/`, dashboard screenshots `images/product-iot-*.jpg` (rendered from an HTML mockup).
- (07) In the world: `places()` is now a pinned fly-through — 13 tiles float in 3D depth and pass the camera as you scroll; CSS in `css/parts/6-places.css`. Mobile/reduced motion falls back to a grid.

## Visitor alerts (Telegram)

`js/track.js` (on every page) → `api/track.js` (Vercel function) → Telegram.
A new visit sends an alert (location, time, source, device); the same message is edited as
they browse (pages + time on each) and ends with where they left. `api/report.js` sends a
summary of both sites every day at 13:00 UTC (5 AM PST) via the cron in `vercel.json`.

Vercel → Project → Settings → Environment Variables (same values on both projects):

| Name | Value |
| --- | --- |
| `TELEGRAM_BOT_TOKEN` | from @BotFather |
| `TELEGRAM_CHAT_ID` | your chat id |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | one free Upstash Redis DB shared by both sites |
| `CRON_SECRET` | any long random string |

Test the report: `https://lovethislife.studio/api/report?key=CRON_SECRET&dry=1`
