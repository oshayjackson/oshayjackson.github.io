# Portfolio source

React + TypeScript portfolio, styled as a leather-bound book in a woodland clearing. Run `npm ci`, then `npm run dev`. Run `npm test`, `npm run typecheck` and `npm run build` before publishing. The output is `dist/`; its generated HTML and assets go to the GitHub Pages repository root. Keep the separate FreqLab output unchanged.

- `src/PortfolioBook.tsx`: one physical cover and leaf dimensions; desktop presents two leaves and compact displays one leaf at a time. Native non-passive touchmove/touchend handling complements mouse/pen Pointer Events. The full scene accepts gestures; vertical page scrolling remains available for longer content.
- `src/PageCurl.tsx`, `src/pageMotion.ts` and `tests/pageMotion.test.ts`: curved double-sided paper, direct drag, spring settling, navigation and tests.
- `src/Portfolio.tsx`, `src/ForestAtmosphere.tsx`: matched low and raised camera plates with subtle foliage, warm moving light and fire particles. Lightweight procedural simulation, not hardware ray tracing. Motion can be paused in the contents and respects reduced-motion preferences.
- `src/book.css` and `src/style.css`: single geometry, actual leather/paper texture assets, contact shadows, responsive typography, and camera crossfade.
- `public/*.webp`: original AI-generated textures and matching landscape/portrait forest plates, optimized for browser delivery.

The FreqLab architecture SVGs and public project links remain available inside the book.

For a repeatable phone-sized smoke test, copy `tests/touch-harness.html` into a locally served `dist/` as `touch-test.html` after building. It sends actual browser `TouchEvent` objects to the same-origin 390 × 844 iframe and exercises downward reveal, horizontal opening, held curls, return, commit, reverse and cancellation. It does not replace a real iPhone/Safari test.
