<div align="center">
  <img src="readme-assets/banner.svg" alt="Oshay Jackson — Engineering, Operations, Leadership" width="100%" />
  <br /><br />
  <a href="https://oshayjackson.github.io/"><strong>Explore my portfolio ↗</strong></a> &nbsp;·&nbsp;
  <a href="https://oshayjackson.github.io/freqlab/"><strong>Launch FreqLab ↗</strong></a> &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/oshayjackson">LinkedIn</a>
</div>

---

## A little about me

I'm a software development engineer and Marine Corps veteran. My background spans aviation program management, cross-functional leadership, continuous improvement, and software development. I enjoy building useful tools, simplifying complex systems, and improving how people and processes work together.

## Featured project

<a href="https://oshayjackson.github.io/freqlab/">
  <img src="readme-assets/freqlab.svg" alt="FreqLab: open the interactive ten-band audio spectrum analyzer" width="100%" />
</a>

**FreqLab** is a browser-local audio spectrum analyzer. Open an audio or video recording, play it, and choose the default ten-band or alternate eight-band reference layout, and see the spectrum move in real time. Track current levels, peaks, minimums, and energy averages. Export your results to CSV. No installation, server upload, or AI required.

| 01 · Load | 02 · Analyze | 03 · Review |
| :--- | :--- | :--- |
| Choose an audio or video clip | Watch the live spectrum and peak hold | Compare band statistics or export CSV |

[**Try FreqLab now →**](https://oshayjackson.github.io/freqlab/)

## System design · animated flow

<a href="https://oshayjackson.github.io/readme-assets/freqlab-architecture.svg">
  <img src="readme-assets/freqlab-architecture.svg" alt="FreqLab architecture: local recording, browser media element, unmodified audio output, stereo band filters, RMS measurement, session statistics, React visualization and CSV export" width="100%" />
</a>

[**Open the full-size animated diagram ↗**](https://oshayjackson.github.io/readme-assets/freqlab-architecture.svg)

Cyan paths show decoded audio. Purple paths carry frequency statistics. The direct playback branch does not modify the audio, and the separate metering branch is silent. The entire signal path stays inside the device. Diagram design inspired by [AWS reference architecture diagrams](https://docs.aws.amazon.com/reference-architecture-diagrams/) and [ByteByteGo system design](https://bytebytego.com/courses/system-design-interview/a-framework-for-system-design-interviews); FreqLab does not use AWS services.

## Deployment architecture · animated flow

<a href="https://oshayjackson.github.io/readme-assets/github-pages-architecture.svg"><img src="readme-assets/github-pages-architecture.svg" alt="Two React projects build with Vite, are copied to the public repository and delivered through GitHub Pages to the browser" width="100%" /></a>

[**Open the full-size deployment diagram ↗**](https://oshayjackson.github.io/readme-assets/github-pages-architecture.svg)

The two projects build separately, then their static assets are copied into this repository. GitHub Pages publishes the portfolio at `/` and FreqLab at `/freqlab/`; no backend is required.

## Built with

| **React** | **TypeScript** | **Vite** | **Web Audio API** | **Canvas** |
| :---: | :---: | :---: | :---: | :---: |
| UI & components | Typed application logic | Static build | Audio measurement | Live visualization |

## Repository structure

```text
oshayjackson.github.io/
├── portfolio/       React + TypeScript portfolio source
├── freqlab/         Published analyzer build
├── assets/          Published portfolio assets
├── readme-assets/   Custom README graphics
└── index.html       Portfolio entry point
```

The FreqLab development repository is maintained separately. This repository hosts the deployable static builds on GitHub Pages.

<details>
<summary><strong>Run the portfolio locally</strong></summary>

```sh
cd portfolio
npm ci
npm run dev
```

Before publishing, run `npm run typecheck` and `npm run build`. Copy the tested `dist/` contents to the repository root, preserving `freqlab/` and `readme-assets/`.

</details>

---

<div align="center">
  <sub>Designed around simplicity, curiosity, and continuous improvement.</sub><br />
  <strong>OJ.</strong>
</div>
