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
- The HTML is written in Georgian (default language). All texts in both languages are in `I18N` (`ka` and `en`) at the top of `assets/js/main.js`.
- To change a Georgian text, change it in `main.js` and in the HTML. To change an English text, change it only in `main.js`.

## Contact form
GitHub Pages can't send email by itself, so the form currently opens the visitor's email app addressed to sales@digikern.com.
To receive form submissions directly, connect a free form service (for example Formspree) later.

## Font
FiraGO (SIL Open Font License, by bBox Type) — self-hosted in `assets/fonts`, subset to Latin + Georgian.

## News (Digikern's own posts)
Posts are Markdown files in `_posts` (GitHub Pages builds them with Jekyll). Step-by-step guide in Georgian: `NEWS-GUIDE.md`.
- `news.html` — all posts with topic filter; `news.json` — latest posts for the homepage; `_layouts/post.html` — post page.
- When moving to digikern.com, set `baseurl: ""` in `_config.yml`.

## IPC2U news and articles (automatic)
`scripts/fetch_ipc2u.py` reads the latest items from ipc2u.com/news and ipc2u.com/articles and writes `data/ipc2u.json`.
`.github/workflows/ipc2u-feed.yml` runs it daily and commits changes. Manual run: Actions → Update IPC2U news → Run workflow.
