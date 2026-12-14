# Digikern website

New website for Digikern LLC — industrial automation and IoT solutions in Georgia.
Static HTML/CSS/JS, hosted on GitHub Pages. Georgian (default) and English.

## Structure
- `index.html` — homepage (hero, industries, products, services, about, partners, contact)
- `shop.html` — 3D printers and scanners, each with a "Request a quote" button
- `assets/css/style.css` — all styles (brand blue `#156082` + white)
- `assets/js/main.js` — language switch (Georgian texts are here), mobile menu, contact form
- `assets/img/` — logo, photos, partner logos

## Publish on GitHub Pages
1. Create a repository (for example `digikern-website`) and upload all files in this folder.
2. Repository → Settings → Pages → Source: "Deploy from a branch", Branch: `main`, folder `/ (root)` → Save.
3. After about a minute the site is live at `https://<your-account>.github.io/digikern-website/`.

## Use digikern.com later
1. Settings → Pages → Custom domain: `digikern.com` → Save (GitHub adds a `CNAME` file).
2. At your domain provider set DNS:
   - `A` records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - `CNAME` for `www`: `<your-account>.github.io`
3. Tick "Enforce HTTPS" once it is available.
Only switch DNS when the new site is ready, because this replaces the current WordPress site.

## Editing texts
- English: edit the text directly in the HTML.
- Georgian: edit the matching key in `KA` at the top of `assets/js/main.js`.

## Contact form
GitHub Pages can't send email by itself, so the form currently opens the visitor's email app addressed to sales@digikern.com.
To receive form submissions directly, connect a free form service (for example Formspree) later.

## Font
FiraGO (SIL Open Font License, by bBox Type) — self-hosted in `assets/fonts`, subset to Latin + Georgian.
