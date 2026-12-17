# Kern Sports Medicine

[English](https://amerkallajo.github.io/work/kern/?lang=en) · [Deutsch](https://amerkallajo.github.io/work/kern/?lang=de) · [العربية](https://amerkallajo.github.io/work/kern/?lang=ar) · [Project story](https://amerkallajo.github.io/portfolio/en/case-studies/kern/)

An independent portfolio project for a fictional sports physician in Munich. The doctor, rooms and athletes are illustrative, with imagery generated for this project. The practice offers no clinical services. The website contains general educational material.

## Take a tour

- [Compare four visits](https://amerkallajo.github.io/work/kern/?lang=en#care) and learn how each one works. Open the patient guide for a matching checklist and print it on a single page.
- [Explore a running stride](https://amerkallajo.github.io/work/kern/?lang=en#lab) with a custom articulated runner. Use the timeline, playback speed, joint trails and four phase controls. The movement is a simulation. It does not evaluate a person’s running or diagnose injuries.
- [Choose an appointment](https://amerkallajo.github.io/work/kern/?lang=en#appointments/stride) from six weeks of illustrative Munich times, including holiday closures. Copy a draft request or save a private, tentative calendar event with a reminder. This does not reserve a real appointment or send a request.

## Development

The project uses native JavaScript modules, HTML, CSS, SVG and Canvas. No build step, analytics, account or database. Language is selected via the `lang` query parameter. A sample slot can be reopened or switched between languages using the URL fragment. Checklist choices stay in memory while the page is open.

The runner uses original joint trajectories, fixed segment lengths and projected body shapes. It offers static phase views if Canvas is unavailable. Reduced motion starts the illustration paused. The scheduling module converts civil dates in `Europe/Berlin` to UTC, checks opening hours and folds calendar text at UTF-8 byte boundaries.

The typography uses Archivo, Hanken Grotesk, IBM Plex Mono and Alexandria. Corresponding SIL Open Font License texts are in [fonts](fonts/).

## Local review

Serve the repository root with `python3 -m http.server 4310 --bind 127.0.0.1` and open [the practice](http://127.0.0.1:4310/kern/).

Run from the repository root with Node 24. The browser test requires Playwright with Chromium. Set `CHROMIUM_PATH` to use an installed Chromium binary.

```sh
node --test kern/locale.test.mjs kern/calendar/schedule.test.mjs kern/lab/gait.test.mjs
DEMO_URL=http://127.0.0.1:4310/kern/ node --test kern/journey.test.cjs
```
