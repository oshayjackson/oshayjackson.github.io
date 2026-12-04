# Oshay Jackson — GitHub Pages

The [portfolio](https://oshayjackson.github.io/) and [FreqLab](https://oshayjackson.github.io/freqlab/) run on React and TypeScript. Portfolio source is in `portfolio/`; production assets are published at the repository root. The FreqLab development repository is separate, and its browser-ready build lives in `freqlab/`.

Build the portfolio: `cd portfolio && npm ci && npm run typecheck && npm run build`. Publish its tested `dist/` output at the root, preserving `freqlab/`. Build FreqLab from its own repository using its README; publish the tested output under `freqlab/`.
