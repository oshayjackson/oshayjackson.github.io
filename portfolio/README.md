# Portfolio source

This is the React + TypeScript portfolio. Run `npm ci`, then `npm run dev`. Run `npm run typecheck` and `npm run build` before publishing. The output is `dist/`; its generated HTML and assets go to the GitHub Pages repository root. The existing FreqLab path is a separate build and must be preserved.

React components are in `src/Portfolio.tsx`, entry point in `src/main.tsx`, visual styles in `src/style.css`.

The animated FreqLab architecture is rendered from `readme-assets/freqlab-architecture.svg` at the site root. The source SVG is the maintained diagram: update it when the actual application architecture changes. It includes a reduced-motion fallback.
