# Cima Lèra

An independent concept for a fictional mountain lodge in South Tyrol. Every room, date, inventory decision and price is illustrative. There is no payment processing, reservation service or submission of personal details.

[English](https://amerkallajo.github.io/work/cima-lera/?lang=en) · [Deutsch](https://amerkallajo.github.io/work/cima-lera/?lang=de) · [العربية](https://amerkallajo.github.io/work/cima-lera/?lang=ar)

## Art direction

The ridge and sun emblem, line icons, typography and interface form a custom identity. The exterior and all three interiors are original AI-generated illustrations of the fictional lodge. No hotel or guest endorsement is implied.

Cormorant Garamond and Amiri are used for display text. Manrope and Noto Sans Arabic are used for controls and reading text. WOFF2 subsets are hosted locally from Fontsource under the SIL Open Font License 1.1. See [font credits and licences](media/FONT-LICENSES.txt).

## Local verification

From this directory, run `python3 -m http.server 4211 --bind 127.0.0.1` and visit `http://127.0.0.1:4211/?lang=de`. Use `node --test stay.test.mjs` for the booking model. No build or application dependency is required.

The model uses dates in Europe/Rome and whole calendar nights. The demo offers one suite for 1–4 guests and a 1–14 night stay over the next year. In this fictional inventory Pine, Ridge and Summit are unavailable on the 8th, 17th and 26th of each month respectively. The checkout night does not count. Prices include breakfast. Spa and transfer are optional and charged once per stay.

To exercise a sold-out state, try the 25th to the 27th for four guests. Then change to two guests, select Pine and check that the total is €560 before extras. Change languages while reviewing and verify that the same details are shown in the printable itinerary. No sample reservation is sent or stored.

For the optional browser regression test, make Playwright and Chromium available in the test environment, start the server above, then run `node --test journey.test.cjs`. Set `CHROMIUM_PATH` for a system browser or `DEMO_URL` to test a different base URL ending in a slash.
