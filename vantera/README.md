# Vantera · Sola GT

A multilingual electric grand tourer showroom by Amer Kallajo.

[English](https://amerkallajo.github.io/work/vantera/?lang=en) · [Deutsch](https://amerkallajo.github.io/work/vantera/?lang=de) · [العربية](https://amerkallajo.github.io/work/vantera/?lang=ar) · [Design case study](https://amerkallajo.github.io/portfolio/en/case-studies/vantera/)

[![Vantera Sola GT in Garnet Red](media/front.webp)](https://amerkallajo.github.io/work/vantera/?lang=en)

## A route through the showroom

1. Switch paint, swipe or use the arrow keys to see three exterior views. In full screen, step into the cabin too.
2. [Compare the two motors](https://amerkallajo.github.io/work/vantera/?lang=en#performance) and choose a model. Try the 21″ wheels and see how they change the [range estimate](https://amerkallajo.github.io/work/vantera/?lang=en&spec=GTS-422-111#range).
3. [Open a configured Sola GTS](https://amerkallajo.github.io/work/vantera/?lang=en&spec=GTS-422-111#summary), save it and compare up to three builds in this browser. Download a 2160 × 2700 PNG, print a one-page sheet or copy a link.

## Implementation

- Static HTML and CSS, ES modules, no build step or external runtime dependencies. The interface supports keyboard input, touch, reduced motion and Arabic right-to-left layouts.
- Canvas processes the three base angles locally. Colour masks protect metal highlights, glass, lamps and scenery. The wheel option applies a graphite finish to the shared spoke design. Three coordinated cabin images show the leather choices.
- The URL stores a validated build code. Its three digits select the paint, wheels and upholstery. The three flags represent winter, sound and travel options. Saved codes are stored locally only when requested. A storage failure falls back to memory.
- The range tool combines charge, temperature, road type and build data. Its expandable explanation shows the formula. Figures and prices are illustrative. This independent design project accepts no orders or payments.

## Local verification

From this directory, serve the site with `python3 -m http.server 4410 --bind 127.0.0.1`. In another terminal, with Node.js 22.12 or later and Playwright with Chromium available, run

```sh
node --test car.test.mjs range/estimate.test.mjs
DEMO_URL=http://127.0.0.1:4410/ node --test journey.test.cjs
```

Set `CHROMIUM_PATH` to use an installed Chromium binary. Unit tests cover the 480 vehicle combinations, 12,768 range inputs, malformed URLs, localized catalogues and storage. Browser tests exercise the interactive journey and exports in three locales.

## Artwork

Vantera, its emblem, the Sola GT vehicle and its generated studio and road imagery were developed for this project. The mountains and route are drawn in SVG. Local Manrope, Inter Tight, IBM Plex Mono and Alexandria fonts include their SIL Open Font Licenses in [fonts](fonts/).
