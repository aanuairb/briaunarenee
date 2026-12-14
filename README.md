# Briauna Renee: UGC portfolio

A plain static site with no build step: `index.html`, `styles.css`, `script.js`.
Hosted on Cloudflare Pages. Pushing to `main` updates the live site; pushing to `preview` updates the preview link.

## What's on the page (v4, Dec 2026)
Hero → samples ("Every sample has a job") → hook examples → product stills → how I work → rates → about → FAQ → brief form → footer.

## Samples
Videos live in `assets/videos/`, cover images in `assets/images/` with the same name.
The list of samples (name, what it proves, what it's for) is at the top of the samples part of `script.js` (search for `const jobs`).

| Sample | File name |
|---|---|
| The takedown (hair) | `hair-pin-curls` |
| The routine (skincare) | `skincare-moisture-routine` |
| The face-wash test | `skincare-face-wash` |
| The texture shot | `skincare-water-gel` |
| The ritual (body care) | `body-butter-ritual` |
| The reset (lifestyle) | `midday-planning` |

Phone videos must be converted before they go here (720px wide MP4, under 8 MB). Ask Claude to do it.
Older files (`morning-cleanser`, `evening-body-butter`, `anyday-flex-disc`) are kept in the folders but not shown. The Flex sample stays hidden until Flex says it can be shown.

## Rates
Rates, add-ons and terms are in `index.html` (search for `the single`). Keep them matching the rate card in BR Work → Rate Card.

## Brief form
The form opens the brand's email app with the brief filled in and sends it to briaunarenee@outlook.com. No form service needed.

## Share image
`assets/og-image.jpg` (1200×630). If you replace it, bump `?v=3` to `?v=4` in the two lines at the top of `index.html`.

## Kind words
Only add real client quotes, with permission.
