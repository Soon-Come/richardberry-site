# richard-site

Personal consultancy site for **Richard Berry**, Growth & Conversion Product Consultant.

Plain static HTML/CSS/JS. No build step, no dependencies.

## Structure

```
index.html   Single-page site (hero, problems, offer, ways of working, case studies, about, contact)
styles.css   All styles (mobile-first, responsive)
main.js      Accessible case-study modals (native <dialog>: close button, Esc, click-outside, focus return)
vercel.json  Vercel config (clean URLs)
```

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy on Vercel

1. Push this repo to GitHub.
2. In Vercel: **Add New → Project**, import the repo.
3. Framework preset: **Other**. Leave build command and output directory empty (the root is served as-is).
4. Deploy. Every push to `main` redeploys automatically; pull requests get preview URLs.

## Editing content

- All copy lives in `index.html`.
- Case studies: each summary card has a **Read more** button with `data-open="<id>"` that opens the matching `<dialog id="<id>">` further down the page.
- Only use metrics that come from the Master CV / Career Evidence Bank.
