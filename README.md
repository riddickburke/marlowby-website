# Marlowby

A responsive, static launch site for Marlowby, a city discovery box subscription concept. The site uses plain HTML, CSS, and JavaScript so it can be hosted directly on GitHub Pages and expanded without a build step.

## Preview locally

Open `index.html` in a browser, or run a static server from this directory:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Make it your own

- Update city features, maker names, membership details, and copy in `index.html`.
- Shared colors, type, spacing, responsive layouts, and reusable components live in `styles.css`.
- Small navigation and form interactions live in `script.js`.
- City entries are intentionally simple HTML blocks. Duplicate the `.city-feature` structure to add another featured city, or turn it into data-driven content when the site grows.
- Replace the preview photos with licensed Marlowby photography before launch.
- The email form is a visual launch preview only. It does not collect or store addresses; connect it to an email platform or serverless form endpoint before launch.

## Publish

GitHub Pages is configured to deploy the repository root from the `main` branch. Every push to `main` publishes the static files.
