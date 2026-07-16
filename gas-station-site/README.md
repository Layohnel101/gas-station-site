# Ridgeline Fuel & Go — Website

Placeholder brand, real structure. Static site, no build step required — open `index.html` directly or deploy the folder as-is to any static host.

## File structure
```
gas-station-site/
├── index.html          Home
├── services.html        Fuel / store / car wash
├── promotions.html      Current deals + email signup
├── location.html        3 locations, embedded maps, hours
├── contact.html          Contact form
├── css/
│   └── styles.css       Design tokens + all component styles
├── js/
│   └── main.js          Nav toggle, hours highlighting, form handling
├── assets/
│   ├── images/          Drop real photography here (hero, store, wash bay)
│   └── icons/           Drop a real favicon / logo files here
└── README.md
```

Everything references relative paths (`css/styles.css`, `js/main.js`, `assets/...`), so the whole folder can be zipped, moved, or deployed without editing any links.

## Hosting — pick one

**Fastest (drag and drop):**
- Netlify Drop (app.netlify.com/drop) — drag the `gas-station-site` folder in, live in seconds.
- Vercel — `vercel` CLI from inside the folder, or drag-and-drop via the dashboard.

**GitHub Pages:**
1. Push this folder to a GitHub repo.
2. Repo Settings → Pages → set source to the branch/root.
3. Site is live at `https://<username>.github.io/<repo>/`.

**Any traditional host (cPanel, etc.):**
- Upload the whole folder via FTP/SFTP into `public_html/` (or equivalent). No server-side language required.

## Before going live — replace these placeholders
- [ ] Real brand name, logo (swap the inline SVG mark in each `<header>`), and color values in `css/styles.css` `:root`
- [ ] Real addresses/phone numbers (search-and-replace `Placeholder`, `555-010-0100`, etc.)
- [ ] Real fuel prices and car wash pricing in `services.html`
- [ ] Real Google Maps embeds — the current `iframe src` uses a keyless address-search embed; swap in a Google Maps Embed API key/place ID for production reliability
- [ ] Contact form: wire `contact.html`'s form to a real endpoint (Formspree, Netlify Forms, or your own serverless function) — see the comment in `contact.html` and the submit handler in `js/main.js`
- [ ] `og:image` meta tag and a real favicon once logo art exists
- [ ] JSON-LD schema blocks in `index.html` and `location.html` — fill in real NAP (name/address/phone) data per location for local SEO

## Notes
- Fonts load from Google Fonts CDN (Archivo Black, Inter, IBM Plex Mono) — swap for self-hosted files if you need to avoid third-party requests.
- All interactive elements (nav, forms, focus states) are keyboard-accessible; motion (fuel-gauge needle) respects `prefers-reduced-motion`.
- No framework/build tooling — safe to hand this folder to any host or developer without a build pipeline.
