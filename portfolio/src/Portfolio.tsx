import { PortfolioBook } from './PortfolioBook';

export function Portfolio() {
  return <>
    <nav aria-label="Portfolio navigation">
      <a className="mark" href="./" aria-label="Portfolio home">OJ<span>.</span></a>
      <div className="links">
        <a href="#portfolio">Book</a>
        <a href="./freqlab/">FreqLab</a>
        <a href="https://github.com/oshayjackson">GitHub</a>
        <a href="https://www.linkedin.com/in/oshayjackson">LinkedIn</a>
      </div>
    </nav>
    <main id="portfolio"><PortfolioBook/></main>
    <footer><span>Oshay Jackson</span><span>Projects and experiments</span></footer>
  </>;
}
