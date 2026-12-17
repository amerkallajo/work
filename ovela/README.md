# Ovela Dental Studio

[English](https://amerkallajo.github.io/work/ovela/?lang=en) · [Deutsch](https://amerkallajo.github.io/work/ovela/?lang=de) · [العربية](https://amerkallajo.github.io/work/ovela/?lang=ar) · [Case study](https://amerkallajo.github.io/portfolio/en/case-studies/ovela/)

Ovela is an independent design and development project for an imagined Berlin dental studio. It explores what a nervous first-time visitor might want to know before speaking to a practice. The imagery is generated for the project. The people and studio scenes are illustrative.

## Try a visit

1. Open the studio tour. Use the arrow keys, swipe, or pause to inspect a room. The tour starts in manual mode with reduced motion.
2. [Compare two visits](https://amerkallajo.github.io/work/ovela/?lang=en#care) and open a treatment. The time ranges illustrate what a first appointment could involve.
3. Choose **Plan a visit**. Pick questions and a preferred time, then check items off, print the list or download it as text.
4. [Turn the molar](https://amerkallajo.github.io/work/ovela/?lang=en#tooth) and select the enamel, dentin or pulp to see how they fit together.

The planner keeps choices in memory. It sends nothing, books no appointments and uses no analytics or browser storage. A saved file or a copied message stays under the visitor’s control. Clinical descriptions and the simplified anatomy are for general education. A real practice would review the copy, replace the illustrative content and connect its own scheduling system.

## Implementation

- Static HTML, CSS and JavaScript modules. Language comes from the `lang` query parameter. Hash routes support direct links and browser history.
- Original procedural geometry, lighting and WebGL viewer. A worker builds surfaces when the model approaches the viewport. Pre-rendered views of the same model provide rotation without WebGL.
- Locally hosted DM Sans, Instrument Serif and Alexandria. SIL Open Font License texts are in [fonts](fonts/).
- The portfolio reuses the [standalone anatomy view](https://amerkallajo.github.io/work/ovela/?lang=en#tooth) in a same-origin frame.

## Local review

Serve the repository from its root with `python3 -m http.server 4210 --bind 127.0.0.1` and open [Ovela](http://127.0.0.1:4210/ovela/). No build or API keys are needed.

With Node 24, run the checks below from the repository root. The browser test requires Playwright and its Chromium binary. Set `CHROMIUM_PATH` to use an installed Chromium instead.

```sh
node --test ovela/locales.test.mjs ovela/tooth/surfaces.test.mjs
DEMO_URL=http://127.0.0.1:4210/ovela/ node --test ovela/journey.test.cjs
```
