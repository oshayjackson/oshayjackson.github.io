# Portfolio source

React + TypeScript portfolio, styled as a leather-bound 3D book in a quiet forest clearing. Run `npm ci`, then `npm run dev`. Run `npm test`, `npm run typecheck` and `npm run build` before publishing. The output is `dist/`; its generated HTML and assets go to the GitHub Pages repository root. The existing FreqLab path is a separate build and must be preserved.

- `src/Portfolio.tsx`: immersive background and book-only layout.
- `src/PortfolioBook.tsx`: closed tabletop book, cover reveal, chapter contents, direct pointer gestures, and keyboard/corner navigation.
- `src/pageMotion.ts` and `tests/pageMotion.test.ts`: drag thresholds and bounded spring math, with tests for cancellation, completion and settling.
- `src/PageCurl.tsx`: double-sided sheet geometry with continuous drag and spring settling; brief swipes complete, partial drags return unless committed.
- `src/ForestAtmosphere.tsx`: subtle 30 fps procedural firelight, buoyant sparks, diffused rays and drifting occlusion. This is a lightweight lighting simulation, not hardware ray tracing.
- `src/book.css` and `src/style.css`: typography, 3D binding, responsive scenery and feathered foliage animation.
- `public/forest-reading.webp` and mobile scene: original AI-generated landscape/portrait plates locally stored as optimized WebP. Motion is silent and can be paused in the book contents; reduced-motion and hidden-page preferences are respected.

The animated FreqLab architecture is rendered from `readme-assets/freqlab-architecture.svg` at the site root. The source SVG is the maintained diagram: update it when the actual application architecture changes. It includes a reduced-motion fallback.
