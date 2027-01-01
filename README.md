# WITHN Advisory — Bhavish Ahuja

Current version: **2.4.0** (2027-01-02)

Static website for Bhavish Ahuja / WITHN Advisory (human transformation & conscious leadership).
Live at https://bhavishahuja.com/ via GitHub Pages (deploys on push to `main`).

## Pages
- `index.html` — The Institute (home)
- `withn.html`, `advisory.html`, `individuals.html`, `insights.html` (The Library), `about.html`, `contact.html`
- `workshop-booking.html` — group workshop booking (Formspree `mzdkbeek`), kept from v1, not in the main nav
- `assets/` — CSS, JS, images, favicon

## Notes
- Custom domain: `CNAME` file + GoDaddy DNS (Bhavish's account, delegate access). A records on `@` go to GitHub Pages, `www` is a GoDaddy 301 forward to `https://bhavishahuja.com` (GitHub would not issue a certificate for it). `gowithn.com` and its `www` forward the same way.
- Contact form posts to Formspree form `mojkoeev` (emails bhavishahuja@gmail.com).
- `google846fa3a21a23b5fc.html` is the Google Search Console verification file — do not delete.
- Blog: posts are Markdown files in `_posts/`, built by GitHub Pages' built-in Jekyll. The Library page, homepage previews, `sitemap.xml`, `feed.xml` and SEO tags update automatically.
- CMS: hosted [Pages CMS](https://app.pagescms.org) (free plan), form defined in `.pages.yml`. Invite editors by email from its Collaborators page. Editor guide: `BLOG-GUIDE.md`.
- The six original essays keep their `/essay-*.html` addresses through `permalink`; new posts go to `/library/<title>/`.
- Page text and pictures live in `_data/pages/*.yml`, the logo, footer and social links in `_data/settings.yml`; all are editable in Pages CMS. The HTML pages only hold the layout. Header and footer are in `_includes/`. If you rename a field, change it in `.pages.yml`, the data file and the page.
- Bhavish edits the site through the CMS, so always pull before changing anything.
