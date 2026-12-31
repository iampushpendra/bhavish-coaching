# WITHN Advisory — Bhavish Ahuja

Current version: **2.2.0** (2026-12-31)

Static website for Bhavish Ahuja / WITHN Advisory (human transformation & conscious leadership).
Live at https://bhavishahuja.com/ via GitHub Pages (deploys on push to `main`).

## Pages
- `index.html` — The Institute (home)
- `withn.html`, `advisory.html`, `individuals.html`, `insights.html` (The Library), `about.html`, `contact.html`
- `workshop-booking.html` — group workshop booking (Formspree `mzdkbeek`), kept from v1, not in the main nav
- `assets/` — CSS, JS, images, favicon

## Notes
- Custom domain: `CNAME` file + GoDaddy DNS (Bhavish's account, delegate access). A records on `@` go to GitHub Pages, `www` is a CNAME to `iampushpendra.github.io`.
- Contact form posts to Formspree form `mojkoeev` (emails bhavishahuja@gmail.com).
- `google846fa3a21a23b5fc.html` is the Google Search Console verification file — do not delete.
- Update `sitemap.xml` `<lastmod>` and add new pages there when content changes.
- Library essays live in `essay-*.html` (generated from the `insights.html` template). New essays: copy one, edit, link the card in `insights.html`, add to `sitemap.xml`.
