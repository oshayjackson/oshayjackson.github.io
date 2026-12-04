const profiles = [
  { label: 'GitHub', url: 'https://github.com/oshayjackson' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/oshayjackson' },
];

function Navigation() {
  return <nav aria-label="Main navigation">
    <a className="mark" href="./" aria-label="Portfolio home">OJ.</a>
    <div className="links">{profiles.map(({label, url}) => <a key={label} href={url}>{label}</a>)}</div>
  </nav>;
}

function Hero() {
  return <section className="hero">
    <span className="label">ENGINEERING · OPERATIONS · LEADERSHIP</span>
    <h1>Oshay<br/><span>Jackson.</span></h1>
    <p className="intro">Software development engineer, Marine Corps veteran, and lifelong problem solver. I enjoy building useful tools and improving how people and processes work together.</p>
  </section>;
}

const peakPoints = [[20,140],[55,126],[91,95],[126,132],[162,68],[197,82],[233,38],[268,86],[304,119],[340,153]];
function SpectrumIllustration() {
  return <div className="visual" aria-hidden="true">
    <svg viewBox="0 0 360 220" fill="none">
      <defs><linearGradient id="g"><stop stopColor="#59e6ea"/><stop offset="1" stopColor="#bd89ff"/></linearGradient></defs>
      <path d="M20 30H340M20 70H340M20 110H340M20 150H340M20 190H340M20 30V190M100 30V190M180 30V190M260 30V190M340 30V190" stroke="#65718c" opacity=".35"/>
      <path d="M20 161L55 142 91 113 126 149 162 83 197 99 233 52 268 101 304 133 340 170" stroke="url(#g)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
      <g fill="#ff787f">{peakPoints.map(([x,y]) => <circle key={x} cx={x} cy={y} r="4"/>)}</g>
    </svg>
  </div>;
}

function FeaturedProject() {
  return <section aria-labelledby="projects">
    <span className="label" id="projects">01 / FEATURED PROJECT</span>
    <article className="card">
      <div className="copy">
        <span className="label">AUDIO TOOL · LIVE DEMO</span>
        <h2>FreqLab</h2>
        <p>See the sound in your recordings. Analyze ten frequency bands, track peaks, and export session statistics directly from your browser.</p>
        <div className="tags">{['React','TypeScript','Web Audio','Local processing'].map(tag => <span key={tag}>{tag}</span>)}</div>
        <a className="button" href="./freqlab/">Open FreqLab <span aria-hidden="true">↗</span></a>
        <p><small>No installation. Your clips stay on your device.</small></p>
      </div>
      <SpectrumIllustration />
    </article>
  </section>;
}

function Architecture() {
  return <section className="architecture" aria-labelledby="architecture-heading">
    <span className="label">02 / SYSTEM DESIGN</span>
    <h2 id="architecture-heading">How FreqLab works</h2>
    <p>Follow the audio signal through the browser, from your recording to the live frequency reference. Animated paths indicate the direction of signal and measurement data.</p>
    <a className="diagram-link" href="./readme-assets/freqlab-architecture.svg" aria-label="Open full-size animated FreqLab architecture diagram"><img src="./readme-assets/freqlab-architecture.svg" alt="Local recording enters the media element, splits into unmodified playback and stereo band-pass metering, then flows to session statistics, React Canvas, and optional CSV export." loading="lazy" /></a>
    <p className="diagram-note"><a href="./readme-assets/freqlab-architecture.svg">Open full-size diagram ↗</a> · Everything stays on the device.</p>
  </section>;
}

function DeploymentArchitecture() {
  return <section className="architecture" aria-labelledby="delivery-heading">
    <span className="label">03 / DELIVERY ARCHITECTURE</span>
    <h2 id="delivery-heading">How this portfolio is hosted</h2>
    <p>Two React projects build independently and publish static assets to a single GitHub Pages site. Follow the animated paths from source to your browser.</p>
    <a className="diagram-link" href="./readme-assets/github-pages-architecture.svg" aria-label="Open full-size deployment architecture diagram"><img src="./readme-assets/github-pages-architecture.svg" alt="React source repositories build with Vite, tested assets are copied into the public GitHub Pages repo, and GitHub Pages delivers the static portfolio and FreqLab to the visitor." loading="lazy" /></a>
    <p className="diagram-note"><a href="./readme-assets/github-pages-architecture.svg">Open full-size diagram ↗</a> · No backend needed.</p>
  </section>;
}

export function Portfolio() {
  return <><Navigation/><main><Hero/><FeaturedProject/><Architecture/><DeploymentArchitecture/></main><footer>Oshay Jackson · Projects and experiments</footer></>;
}
