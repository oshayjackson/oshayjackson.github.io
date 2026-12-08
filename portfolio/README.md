# Portfolio source

React + TypeScript portfolio, styled as a leather-bound book in a quiet forest clearing. Run `npm ci`, then `npm run dev`. Run `npm run typecheck` and `npm run build` before publishing. The output is `dist/`; its generated HTML and assets go to the GitHub Pages repository root. The existing FreqLab path is a separate build and must be preserved.

- `src/Portfolio.tsx`: public navigation and ambient scene.
- `src/PortfolioBook.tsx`: book content, chapter index, keyboard/swipe/corner navigation.
- `src/PageCurl.tsx`: animated, double-sided sheet geometry and hardcover movement.
- `src/book.css` and `src/style.css`: typography, paper, binding, responsive layouts and ambient animation.
- `public/forest-reading.webp` and mobile scene: original AI-generated scenic artwork, stored locally as optimized WebP. Firelight and embers animate in CSS, and the default experience is silent. The scene can be paused. The reader respects reduced-motion settings.

The animated FreqLab architecture is rendered from `readme-assets/freqlab-architecture.svg` at the site root. The source SVG is the maintained diagram: update it when the actual application architecture changes. It includes a reduced-motion fallback.
