# BusyHands website

Marketing site for BusyHands, a missed-call text-back for owners who work with their hands. Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `product.html` | Product and MVP walkthrough |
| `solutions.html` | Problems, customer segments, value propositions |
| `pricing.html` | Pilot and premium trial, FAQ |
| `about.html` | Value proposition statement, channels, status, team |
| `get-started.html` | Sign-up form |

Shared files: `style.css` (all styles and the light/dark colour tokens), `theme.js` (light/dark switch, saved in the browser, dark by default), `app.js` (sign-up form).

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Set up the sign-up form (Formspree)

1. Create a free account at https://formspree.io and create a new form.
2. Copy the form endpoint, which looks like `https://formspree.io/f/abcdwxyz`.
3. In `app.js`, replace `https://formspree.io/f/YOUR_FORM_ID` with your endpoint.
4. Submit the form once from the live site and confirm the email arrives. Formspree asks you to confirm your email address on the first submission.

Until the endpoint is set, the form shows a "copy your details" box and does not claim anything was sent. Formspree sends each sign-up to the email on the account, so use an address the whole team can read. A hidden `_gotcha` field filters out simple spam bots.

## Deploy to Vercel (Hobby plan)

1. Create a new project at https://vercel.com/new.
2. Upload this folder, or push it to GitHub and import the repository.
3. Framework preset: **Other**. Leave the build command and output directory empty.
4. Deploy. The site is served at a `*.vercel.app` address.

The Hobby plan is for personal, non-commercial use. Move to a paid plan or another host if BusyHands starts charging customers.

## Colours and fonts

- Palette is Quo-style: near-black and off-white with one highlighter-yellow accent (`#EDFC47`) used for emphasis only, never for buttons.
- Dark is the default. The light palette applies when `data-theme="light"` is set on `<html>`. Edit the tokens at the top of `style.css`.
- Fonts load from Google Fonts: DM Sans for headings, Inter for body text.

## Content rules

- No testimonials, customer logos, usage numbers, response-time guarantees or price figures. None are supported by evidence yet.
- Features marked **Early access** are not built yet. Keep the labels accurate.
- Claims about the interviews and the November 2026 pilot must match the team's report.
- The footer says "Early-stage pilot". Update it if the status changes.
