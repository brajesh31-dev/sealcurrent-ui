# Sealcurrent UI

![An illustrated stone seal above an offset vermilion proof beside a silk field](docs/visuals/hero.svg)

**A print atelier you can operate, not just watch.**

Lower the seal and wait for contact before the red proof remains. Add water to the ink and compare the feathered edges. Draw tension across silk and watch the threads settle separately from the brace. Sealcurrent pairs original procedural art with eight real browser controls and no runtime dependency.

[**Live studio**](https://brajesh31-dev.github.io/sealcurrent-ui/) · [Collection](#collection) · [Quickstart](#quickstart) · [Technical documents](docs/README.md) · [Distribution](#distribution)

## Collection

| Component | Element | Studio action | Install command, after publication |
| --- | --- | --- | --- |
| [Seal Impression](https://brajesh31-dev.github.io/sealcurrent-ui/seal-impression/) · [API](seal-impression/README.md) | `<sealcurrent-seal-impression>` | Set a carved stone onto paper; a warm contact flash precedes the lasting red impression. | `npm install @brajesh31-dev/sealcurrent-ui-seal-impression` |
| [Ink Dilution](https://brajesh31-dev.github.io/sealcurrent-ui/ink-dilution/) · [API](ink-dilution/README.md) | `<sealcurrent-ink-dilution>` | Change the water fraction and compare concentric ink separation in a paper well. | `npm install @brajesh31-dev/sealcurrent-ui-ink-dilution` |
| [Silk Tension](https://brajesh31-dev.github.io/sealcurrent-ui/silk-tension/) · [API](silk-tension/README.md) | `<sealcurrent-silk-tension>` | Tighten the brace and watch the woven threads settle after the anchor moves. | `npm install @brajesh31-dev/sealcurrent-ui-silk-tension` |
| [Layer Proof](https://brajesh31-dev.github.io/sealcurrent-ui/layer-proof/) · [API](layer-proof/README.md) | `<sealcurrent-layer-proof>` | Toggle three individually printed relief layers and inspect how their overlaps build an image. | `npm install @brajesh31-dev/sealcurrent-ui-layer-proof` |
| [Burnish Traverse](https://brajesh31-dev.github.io/sealcurrent-ui/burnish-traverse/) · [API](burnish-traverse/README.md) | `<sealcurrent-burnish-traverse>` | Advance or reverse a pressure foot; the visible print transfers behind it section by section. | `npm install @brajesh31-dev/sealcurrent-ui-burnish-traverse` |
| [Stone Cradle](https://brajesh31-dev.github.io/sealcurrent-ui/stone-cradle/) · [API](stone-cradle/README.md) | `<sealcurrent-stone-cradle>` | Turn and tilt a raised stone, exposing independent facets and a moving cast shadow. | `npm install @brajesh31-dev/sealcurrent-ui-stone-cradle` |
| [Grain Loupe](https://brajesh31-dev.github.io/sealcurrent-ui/grain-loupe/) · [API](grain-loupe/README.md) | `<sealcurrent-grain-loupe>` | Move the loupe between mulberry pulp, bamboo pulp and plain silk; inspect separate fiber structures. | `npm install @brajesh31-dev/sealcurrent-ui-grain-loupe` |
| [Paste Gate](https://brajesh31-dev.github.io/sealcurrent-ui/paste-gate/) · [API](paste-gate/README.md) | `<sealcurrent-paste-gate>` | Open a pigment reservoir. The gate clears before the bead gathers and the paper bed darkens. | `npm install @brajesh31-dev/sealcurrent-ui-paste-gate` |

## Choreography study

![Chromium sample frames showing stone, pigment and fabric responding to input](docs/visuals/contact-study.png)

A seal's mark is output, not an ornament. Likewise the proof layers represent independent choices, the loupe gives separate optical views, and the burnisher reveals only the portion it traverses. The motion is illustrative, not an accurate historical tool simulation or an external confirmation. See [material notes and sources](docs/MATERIALS.md).

## Quickstart

Play with the development Pages URL without a package:

~~~html
<script type="module" src="https://brajesh31-dev.github.io/sealcurrent-ui/seal-impression/seal-impression.js"></script>
<sealcurrent-seal-impression></sealcurrent-seal-impression>
~~~

That URL is a moving preview, not a pinned release. For a local checkout, run `python3 -m http.server 8000 --bind 127.0.0.1` and open the gallery or any of its standalone routes. Use a browser entry point; do not import these element classes during SSR.

~~~js
await import('./layer-proof/layer-proof.js');
const proof = document.querySelector('sealcurrent-layer-proof');
proof.addEventListener('sealcurrent-change', (event) => {
  console.log(event.detail.layers);
});
~~~

## Distribution

| Channel | Status |
| --- | --- |
| GitHub Pages | Workflow prepared; publication and live test pending |
| Reviewed source / local npm pack | Independently packable; no authentication needed |
| GitHub Releases | No release yet; do not treat locals as published |
| GitHub Packages | Workflow staged; no registry package claimed |
| Public npm | Not published; verify separately |

Run `npm pack ./layer-proof --ignore-scripts` from the root to get a standalone tarball, then install that local path in a browser app. The umbrella `@brajesh31-dev/sealcurrent-ui` registers all eight or exposes one subpath per control.

## Development and verification

~~~sh
npm ci --ignore-scripts
npm test
npm run build
npm run test:packages
npm run test:browser
~~~

The browser test uses Chromium and the built Pages routes. Set `CHROME_PATH` if necessary. For keyboard and reduced-motion support see [ACCESSIBILITY](ACCESSIBILITY.md). The [API](docs/API.md) documents initial values, user events and integration limits. Read [RELEASE](RELEASE.md) before publishing.

Original code and procedural artwork © 2026 [Brajesh Kumar](https://github.com/brajesh31-dev), [MIT](LICENSE). Museum sources are linked for design context only; collection images and inscriptions are not used.
