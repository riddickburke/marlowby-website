# Marlowby

A responsive, multi-page launch preview for Marlowby, a city discovery box subscription concept. The site uses plain HTML, CSS, and JavaScript so it can be hosted directly on GitHub Pages and expanded without a build step.

## Preview locally

Open `index.html` in a browser, or run a static server from this directory:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Make it your own

- Main page content is split into `index.html`, `how-it-works.html`, `cities.html`, individual `city-*.html` pages, `about.html`, `membership.html`, `signup.html`, and `checkout.html`.
- Add or edit example city and plan content in `site-data.js`. The city and plan cards use this shared data.
- Shared colors and typography live in `styles.css`; the page layouts live in `pages.css`.
- `script.js` builds the shared header and footer and handles the navigation and demo interactions.
- Photo cards use real Unsplash photographs and link to their source pages. Check `site-data.js` and the photo credits shown with each image when changing them.
- City cards are styled as tilted Polaroids. Selecting one animates it forward and opens a larger photo and city note; each city also has a full detail page.
- `data/demo-signups.txt` contains fictional `.test` example records only. The signup and checkout forms are demos: they do not send or save any visitor data, and they do not process payment.
- Before a real launch, connect a secure signup provider and payment processor. Never put visitor details, API keys, or card information in this public repository.

## Publish

GitHub Pages publishes the repository root from the `main` branch. Every push to `main` publishes the static files.
