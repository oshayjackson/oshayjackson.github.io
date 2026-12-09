<div align="center">
  <img src="readme-assets/banner.svg" alt="Oshay Jackson — Engineering, Operations, Leadership" width="100%" />
  <br /><br />
  <a href="https://oshayjackson.github.io/"><strong>Explore my interactive portfolio</strong></a> &nbsp;·&nbsp;
  <a href="https://oshayjackson.github.io/freqlab/"><strong>Launch FreqLab</strong></a> &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/oshayjackson">LinkedIn</a>
</div>

---

## A Life in Motion

I'm a software development engineer and United States Marine Corps veteran. My background spans aviation program management, cross-functional coordination, continuous improvement, and software development. I enjoy building useful tools, simplifying complex systems, and improving how people and processes work together.

Explore seven interactive chapters through an animated, swipe-friendly card deck. The experience includes distinct ambient palettes, textured glass, original project illustrations and expandable animated architecture diagrams. The Applied AI Lab includes four conceptual case studies using fictional examples; no confidential employer data is included.

[**Open the portfolio**](https://oshayjackson.github.io/) · [Experience](https://oshayjackson.github.io/#marines) · [Projects](https://oshayjackson.github.io/#freqlab) · [Applied AI Lab](https://oshayjackson.github.io/#lab)

## Featured project: FreqLab

<a href="https://oshayjackson.github.io/freqlab/">
  <img src="readme-assets/freqlab.svg" alt="FreqLab: open the interactive ten-band audio spectrum analyzer" width="100%" />
</a>

FreqLab is a browser-local audio and video spectrum analyzer. Play a recording, choose the ten-band or alternate eight-band reference layout, track measured levels and compare full clips. An optional reference recording enables a relative tonal comparison. No server upload or AI required.

[**Launch FreqLab**](https://oshayjackson.github.io/freqlab/)

## System design · animated flow

<a href="https://oshayjackson.github.io/#freqlab">
  <img src="deck/diagrams/freqlab-portfolio.svg" alt="FreqLab browser-local audio signal path, playback, filtering, RMS measurements, session statistics and UI" width="100%" />
</a>

The direct playback branch does not modify the audio, while the separate metering branch remains silent. The entire signal path stays inside the device.

## Deployment architecture · animated flow

<a href="https://oshayjackson.github.io/#design"><img src="readme-assets/github-pages-architecture.svg" alt="Static portfolio validation and separate FreqLab build converge on GitHub Pages" width="100%" /></a>

The portfolio uses static HTML, CSS, and JavaScript. FreqLab is independently built with React, TypeScript and Vite. GitHub Pages publishes the portfolio at `/` and the analyzer at `/freqlab/`.

## Repository structure

```text
oshayjackson.github.io/
├── index.html       Current portfolio entry point
├── deck/            Ambient card presentation source and assets
│   ├── deck.css
│   ├── deck.js
│   └── diagrams/    Animated project illustrations
├── freqlab/         Published analyzer, maintained separately
├── diagrams/        Standalone architecture viewers
├── portfolio/       Previous React portfolio source (retained)
├── assets/          Previous portfolio build assets (retained)
└── readme-assets/   README artwork
```

The portfolio needs no package installation or build step. Serve the repository root with any local static HTTP server to preview it. Use the previous/next buttons, swipe, chapter menu, or arrow keys to explore. The interface respects reduced-motion preferences.

To validate an edit, check JavaScript syntax and test navigation and layout on desktop and phone-sized screens. Preserve `freqlab/` and existing architecture URLs when updating the portfolio.

---

<div align="center">
  <sub>Designed around simplicity, curiosity, and continuous improvement.</sub><br />
  <strong>OJ.</strong>
</div>
