# Luma Atelier · Interactive lighting studio

[English](https://amerkallajo.github.io/work/luma-atelier/?lang=en) · [Deutsch](https://amerkallajo.github.io/work/luma-atelier/?lang=de) · [العربية](https://amerkallajo.github.io/work/luma-atelier/?lang=ar)

[![Brushed brass pendant and live lighting controls](https://amerkallajo.github.io/images/work/luma-atelier.webp)](https://amerkallajo.github.io/work/luma-atelier/?lang=en)

A customer choosing a pendant needs to compare more than finishes. A large shade changes the proportions of the fixture, and the same glass reads differently at night. Luma lets the customer try those decisions together and send one link to a designer.

## Try a configuration

- [Vela in brass](https://amerkallajo.github.io/work/luma-atelier/?lang=en&model=dome&finish=brass) starts in daylight. Drag the pendant to inspect its shape.
- [Orbe at night](https://amerkallajo.github.io/work/luma-atelier/?lang=en&model=globe&finish=pearl&room=night) shows how the fluted glass diffuses light. Compare warm and cool settings.
- [Linea in black](https://amerkallajo.github.io/work/luma-atelier/?lang=en&model=disc&finish=black) can be configured at three diameters. Open the specification to print it or save a PDF.

## Implementation

[The renderer](lamp.js) builds the geometry procedurally and shades the glass and metal in WebGL. [The interface](app.js) validates shared links, updates the price and produces a print view. [CSS](style.css) provides an alternate illustration where WebGL is unavailable. Fonts are self-hosted with licence notices in [fonts](fonts/).

To run this example, serve this directory with `python3 -m http.server 8080` and open [localhost](http://localhost:8080/). There is no build step or external service.

Independent design concept by [Amer Kallajo](https://amerkallajo.github.io/portfolio/en/). Dimensions and prices are illustrative. No orders or payments are processed.
