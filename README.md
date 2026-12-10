# Youssef Helmy: portfolio site / موقع البورتفوليو

Static bilingual (Arabic first, English toggle) portfolio for Youssef Helmy, Flutter developer.
No build step, no framework, no third-party scripts, no analytics, no forms.

## What it is / ما هو

A single-page site: intro, selected work (6 projects with real screenshots: three published store apps, three own products), one detail page per project under `work/`, products for sale
(contact by WhatsApp or email), nine store apps, skills, path, certificates, contact and CV download.

موقع من صفحة واحدة بالعربي (الافتراضي) وبزر للإنجليزي، ثابت بدون باك إند.

## Status: built vs not built

Built: all sections above; Arabic RTL and English LTR; language choice saved in the browser; phone and desktop layouts; certificates (DEPI PDF with thumbnail, Udemy image with verify link).
Not built: contact form (by design, contact is WhatsApp and email links); analytics; a custom domain; the five remaining course certificates (shown as text until images exist); the muslim app card (publisher not confirmed).
Project status labels on the page ("In build", "Running", "Trial build", "Live on Google Play") are deliberate. Keep them true.
The three Mdarj cards carry one role line each ("built at Mdarj, published under the Mdarj account") because the CV does not break down what he wrote per app. Do not add feature credit there without his word.

## Layout

```
index.html        all content, Arabic (.ar) and English (.en) spans side by side
work/             one detail page per project (screens, video block, facts, store links)
styles.css        all styling (logical properties so RTL/LTR both work)
app.js            language toggle, stored in localStorage key "yh-lang"
work.js           swaps the video placeholder for the YouTube embed when data-youtube is set
.nojekyll         tells GitHub Pages to serve files as they are
assets/           project screenshots, certificates, CV PDF
assets/store/     images taken from the store listings of the nine apps
```

## Run it locally

Any static server works. Verified command:

```
python3 -m http.server 8080
```

then open http://localhost:8080/ . There is no install step and no test suite.

## Where to change things

| What | Where |
| --- | --- |
| Texts (Arabic and English) | `index.html`, each text has `<span class="ar">` and `<span class="en">` |
| WhatsApp number and message | the `wa.me` links in the products section of `index.html` |
| Email | `mailto:` links in `index.html` |
| Colours and fonts | top of `styles.css` |
| CV | replace `assets/Youssef-Helmy-CV.pdf` |
| New certificate | add the image to `assets/`, add a `<figure class="cert">` in the `certfeat` block |
| Store app card | one `<li class="app">` per app in the `apps` list |
| Video for a project | drop `work/<slug>.mp4` next to the page (`work/rafah.html` plays `work/rafah.mp4`). The page plays it in place, muted and looping, with its own screenshot as the poster. No file: the panel keeps the poster and the "coming soon" text. Nothing else to edit, no YouTube and no account |
| A project's screens | `work/<slug>.html`, one `<figure class="shot">` per screen; say in the caption where the screen came from |

## Deploy

Publish the folder as is on any static host (GitHub Pages from the `main` branch root, Netlify, Cloudflare Pages, or any web server).
To move to your own domain: copy the files, point the domain at the host, and add the host's custom-domain setting. Nothing in the site depends on its URL.

## Known limits

- The store images and descriptions are copied from the public store listings at build time; they do not update by themselves.
- The Udemy verify link could not be opened by an automated check (Udemy blocks bots). It is the URL printed on the certificate.
- The site is not a template: change content in `index.html`, not through a config file.
