# Sir Muhammad Yousuf Memon (MYM)

Website concept for Sir Yousuf Memon and Forte Institute, by Nexlyr Solutions. Plain HTML, CSS and JavaScript, so it runs on Vercel or GitHub Pages with no build step.

## Editing
- Text, fees, results and pages: edit `build.py`, then run `python3 build.py`. It rewrites every `.html` file, so do not edit those by hand.
- Styles: `css/site.css`. Interactions: `js/site.js`. 3D hero: `js/hero.js`.
- Pencil drawings: `img/art-*.webp`, one transparent file per scene. The page shows them in graphite, colours them in on scroll and turns them into chalk on dark. 3D icons are `img/i3-*.webp`, voices are in `audio/`.
- Pages are written in `build.py`, `parts.py` (header, footer, icons) and `portals.py`. Run `python3 build.py` after a change.
- Registration and portal accounts are a preview: they are kept in the visitor's own browser until a backend is connected.
- Hero photo: replace `img/yousuf-memon.webp` with another transparent image.

## Before launch
1. Set `SITE` at the top of `build.py` to the real domain and rebuild (used by the share image, canonical links and sitemap).
2. Connect the AI answer check. Until then it shows a saved example.
3. Portals are demos with sample data and no login.
4. Get approval for the photo, student names and the quote.

- Page addresses have no `.html`. Names are set in `NAMES` in `parts.py`; `vercel.json` is written by the build and redirects the old addresses.
