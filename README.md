# Sir Muhammad Yousuf Memon (MYM)

Website concept for Sir Yousuf Memon and Forte Institute, by Nexlyr Solutions. Plain HTML, CSS and JavaScript, so it runs on Vercel or GitHub Pages with no build step.

## Editing
- Text, fees, results and pages: edit `build.py`, then run `python3 build.py`. It rewrites every `.html` file, so do not edit those by hand.
- Styles: `css/site.css`. Interactions: `js/site.js`. 3D hero: `js/hero.js`.
- Pencil drawings: `art/*.svg` draw themselves beside sections, `img/art-*.webp` are the same scenes for cards and the gallery.
- Hero photo: replace `img/yousuf-memon.webp` with another transparent image.

## Before launch
1. Set `SITE` at the top of `build.py` to the real domain and rebuild (used by the share image, canonical links and sitemap).
2. Connect the AI answer check. Until then it shows a saved example.
3. Portals are demos with sample data and no login.
4. Get approval for the photo, student names and the quote.
