# Rillo · Citrus soda identity

[English](https://amerkallajo.github.io/work/rillo/?lang=en) · [Deutsch](https://amerkallajo.github.io/work/rillo/?lang=de) · [العربية](https://amerkallajo.github.io/work/rillo/?lang=ar)

An independent portfolio concept by Amer Kallajo. Rillo is a fictional drink range. The packaging is illustrative and the exports are design previews.

| Packaging | Launch poster | Brand kit |
| --- | --- | --- |
| [![Orange soda can](https://amerkallajo.github.io/images/work/rillo-pack.webp)](https://amerkallajo.github.io/work/rillo/?lang=en&fruit=orange&view=pack) | [![Lime launch poster](https://amerkallajo.github.io/images/work/rillo-poster-en.webp)](https://amerkallajo.github.io/work/rillo/?lang=en&fruit=lime&view=poster) | [![Grapefruit wordmark and palette](https://amerkallajo.github.io/images/work/rillo-kit.webp)](https://amerkallajo.github.io/work/rillo/?lang=en&fruit=grapefruit&view=kit) |

## Design decisions

A slanted, single-piece wordmark and a cut citrus wheel tie the three flavours together. Every can carries a number and a name so the range remains distinguishable without colour. The same lettering and fruit geometry appear at a different scale on the launch posters. The packaging keeps its English range names across markets. Poster copy and controls follow the chosen language.

## Implementation and review

Serve this directory over HTTP using `python3 -m http.server 8080`. Open [the local preview](http://localhost:8080/). The portfolio return link targets the parent GitHub Pages site.

1. Select a flavour and a format. Copy the link, reopen it and switch languages. The two selections should persist.
2. Save the packaging or poster as a 1600 × 1600 PNG. The brand kit exports the wordmark in the selected ink colour as SVG.
3. Check keyboard navigation, narrow screens and the right-to-left layout. If clipboard access is unavailable, the address can be copied from a text field.

The illustrations are drawn locally with Canvas and SVG paths in [artwork.js](artwork.js). Files are generated in the browser. No external API or user records are involved. Space Grotesk and Alexandria are self-hosted with their licences in [fonts](fonts/).
