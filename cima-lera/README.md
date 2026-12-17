# Cima Lèra

An independent hotel website designed by Amer Kallajo. This fictional Alpine retreat has three suites, an illustrated walking guide and a working itinerary planner. The rates and room inventory illustrate how direct stay planning could work for a hotel. No hotel is represented and no reservation or payment is processed.

[English](https://amerkallajo.github.io/work/cima-lera/?lang=en) · [Deutsch](https://amerkallajo.github.io/work/cima-lera/?lang=de) · [العربية](https://amerkallajo.github.io/work/cima-lera/?lang=ar)

## Explore the lodge

- [Compare suites](https://amerkallajo.github.io/work/cima-lera/?lang=en#suites) by price, size, bed type, capacity and outlook. Each room has a separate page with an illustrated floor plan.
- Switch from breakfast to dinner in [the kitchen](https://amerkallajo.github.io/work/cima-lera/?lang=en#dining). Take a look at [the spa](https://amerkallajo.github.io/work/cima-lera/?lang=en#spa) or [plan an arrival](https://amerkallajo.github.io/work/cima-lera/?lang=en#arrival) with a transfer from Bolzano.
- Follow one of four paths on [the valley map](https://amerkallajo.github.io/work/cima-lera/?lang=en#valley). This illustration cannot be used for navigation.
- Turn on the optional forest soundscape. The browser generates the sound locally using Web Audio. Playback pauses when the tab is hidden.

## Plan a stay

The calendar uses dates in Europe/Rome and whole calendar nights. Choose one suite for 1–4 guests and 1–14 nights over the next year. In the illustrative inventory Pine, Ridge and Summit are unavailable on the 8th, 17th and 26th of each month respectively. The departure night does not count. Breakfast is included. Each optional extra is charged once per group.

The planner needs no names or contact details. Save one plan in browser storage, edit or delete it, or export a printable itinerary or tentative calendar event. Only the guest can choose to send a plan link. The link contains the dates, guest count, room and extras. Anyone with the link can read those details. The site has no third-party trackers or application server.

## Design and credits

The custom crest, illustrated layouts, cut paths on the walking map and line icons are SVG. The lodge, food, rooms, landscapes and underlying map illustration use original AI-generated imagery. The rooms and floor plans are illustrative. Cormorant Garamond, Amiri, Manrope and Noto Sans Arabic are hosted locally from Fontsource under the SIL Open Font License 1.1. See [credits and licences](media/FONT-LICENSES.txt).

## Verification

Serve this folder with `python3 -m http.server 4211 --bind 127.0.0.1` and visit `http://127.0.0.1:4211/?lang=de`. No build is required. Run `node --test stay.test.mjs planner-data.test.mjs` for the inventory, date arithmetic, link validation and calendar tests.

To exercise the alternative dates flow, try the 25th to the 27th for four guests. Then reduce to two guests and select Pine. The estimate should be €560 before extras.

With Playwright and Chromium available and the server running, use `node --test journey.test.cjs`. Set `CHROMIUM_PATH` for a system browser or `DEMO_URL` for another base URL ending in a slash.
