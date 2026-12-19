# Southern Star Sacco: website redesign

A modern single-page redesign built with plain HTML, CSS and JavaScript. All copy, products, requirements, branches, downloads and links come from southernstar.co.ke.

## Run it
Open `index.html` in a browser, or serve the folder (`python3 -m http.server 8000`). Content lives in `js/data.js` and renders without fetch, so it also works from `file://`. Three.js loads from the cdnjs CDN.

## Deploy
Push the folder to GitHub, then Settings, Pages, deploy from `main` and `/ (root)`.

## Brand colours: please check
The live site's CSS and logo could not be read while building, so the palette is a placeholder. Set your exact colours in the first lines of `css/style.css`:

```css
--primary:#123A8F;  /* main brand colour */
--accent:#F6B93B;   /* highlight colour */
--night:#071433;    /* dark hero / footer, a deep shade of --primary */
```

The logo is loaded from the live site, so it always matches the official one.

## Forms
There is no backend. Each form validates, then opens the visitor's email app with the details filled in (to info@ or complaints@southernstar.co.ke). To send submissions directly, point the form handler in `js/main.js` at a service such as Formspree, or your own API.

## Notes
- Images used by the original site are not copied here; add photos to `assets/images/` and reference them as needed.
- Legal pages (Privacy, Cookies, Terms, Legal) and the M-Sacco app page link to the original site.
- Loan estimator uses only the limits published on the site and is a guide, not an offer.
