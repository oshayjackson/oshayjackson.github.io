import { useEffect, useRef, useState } from 'react';

type Chapter = {
  number: string;
  period: string;
  title: string;
  subtitle: string;
  highlight: string;
  paragraphs: string[];
  highlights: string[];
  links?: { label: string; href: string }[];
  illustration?: { src: string; alt: string; href: string };
};

// All portfolio copy below is drawn from the existing public portfolio and README.
const chapters: Chapter[] = [
  { number:'01',period:'Profile',title:'A little about me',subtitle:'Engineering · Operations · Leadership',highlight:'Building useful tools and improving how people and processes work together.',paragraphs:[
    "I'm a software development engineer and Marine Corps veteran.",
    "My background spans aviation program management, cross-functional leadership, continuous improvement, and software development. I enjoy building useful tools, simplifying complex systems, and improving how people and processes work together."
  ],highlights:['Software development','Aviation program management','Cross-functional leadership','Continuous improvement'] },
  { number:'02',period:'Featured project',title:'FreqLab',subtitle:'Audio spectrum analyzer · Interactive demo',highlight:'See the sound in your recordings.',paragraphs:[
    'FreqLab is a browser-local audio spectrum analyzer. Open an audio or video recording, play it, and choose the default ten-band or alternate eight-band reference layout.',
    'Watch the spectrum move in real time, track levels and statistics, and export your results to CSV. Your recordings stay on your device.'
  ],highlights:['React and TypeScript','Web Audio API','Local processing'],links:[{label:'Launch FreqLab',href:'./freqlab/'}],illustration:{src:'./readme-assets/freqlab.svg',alt:'FreqLab interactive audio spectrum analyzer',href:'./freqlab/'} },
  { number:'03',period:'System design',title:'Under the hood',subtitle:'FreqLab architecture · Animated flow',highlight:'Follow the audio signal through the browser.',paragraphs:[
    'Decoded audio splits into direct, unmodified playback and a separate silent measurement path. Frequency statistics appear in the live visualization and can be exported to CSV.',
    'The entire signal path stays inside the device.'
  ],highlights:['Local recording','Stereo band filters','Session statistics and React Canvas'],links:[{label:'Open the animated architecture',href:'./diagrams/freqlab.html'}],illustration:{src:'./readme-assets/freqlab-architecture.svg',alt:'FreqLab architecture from local recording to playback and frequency statistics',href:'./diagrams/freqlab.html'} },
  { number:'04',period:'Delivery architecture',title:'From source to site',subtitle:'GitHub Pages · Static deployment',highlight:'Two projects, one portfolio.',paragraphs:[
    'The portfolio and FreqLab build independently with Vite. Their static assets are published on a single GitHub Pages site.',
    'GitHub Pages delivers the portfolio and FreqLab directly to the visitor’s browser. No backend is required.'
  ],highlights:['React','TypeScript','Vite','GitHub Pages'],links:[{label:'Open the deployment diagram',href:'./diagrams/github-pages.html'}],illustration:{src:'./readme-assets/github-pages-architecture.svg',alt:'Two React projects build independently and are delivered through GitHub Pages',href:'./diagrams/github-pages.html'} },
  { number:'05',period:'Find me online',title:'The next chapter',subtitle:'Projects · Connections',highlight:'Simplicity, curiosity, and continuous improvement.',paragraphs:[
    'Explore the projects and experiments in my portfolio, or connect with me online.'
  ],highlights:['GitHub','LinkedIn'],links:[{label:'GitHub profile',href:'https://github.com/oshayjackson'},{label:'LinkedIn profile',href:'https://www.linkedin.com/in/oshayjackson'}] }
];

const lastPage = chapters.length + 1;
export function PortfolioBook() {
  const [page, setPage] = useState(0);
  const [turn, setTurn] = useState<{direction:'forward'|'back'; title:string; fromCover:boolean} | null>(null);
  const active = useRef(false);
  const timers = useRef<number[]>([]);
  const touchStart = useRef<{x:number;y:number}|null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const reader = useRef<HTMLDivElement>(null);
  const previousPage = useRef(page);
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);
  useEffect(() => {
    if (previousPage.current !== page) {
      previousPage.current = page;
      heading.current?.focus({ preventScroll: true });
      const bounds = reader.current?.getBoundingClientRect();
      if (bounds && bounds.top < 0) reader.current?.scrollIntoView({block:"start",behavior:"instant"});
    }
  }, [page]);

  function navigate(next: number) {
    if (active.current || next === page || next < 0 || next > lastPage) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPage(next);
      return;
    }
    active.current = true;
    setTurn({direction: next > page ? 'forward' : 'back', fromCover: page===0, title: page === 0 ? 'Oshay Jackson' : page === 1 ? 'Contents' : chapters[page-2].title});
    timers.current.forEach(window.clearTimeout);
    timers.current = [
      window.setTimeout(() => setPage(next), 280),
      window.setTimeout(() => { setTurn(null); active.current = false; }, 650)
    ];
  }
  const chapter = page > 1 ? chapters[page-2] : null;

  return <section className="career-book" id="career" aria-labelledby="career-book-title">
    <div className="book-topline"><div><span className="book-kicker">THE PORTFOLIO COLLECTION</span><h1 id="career-book-title">A portfolio in chapters.</h1></div><span className="book-edition">DIGITAL EDITION<br/>VOL. 01</span></div>
    <div className="book-reader" ref={reader} onTouchStart={event=>{const t=event.changedTouches[0];touchStart.current=t?{x:t.clientX,y:t.clientY}:null;}} onTouchEnd={event=>{const t=event.changedTouches[0];const start=touchStart.current;touchStart.current=null;if (!start||!t)return;const dx=t.clientX-start.x,dy=t.clientY-start.y;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5) navigate(page+(dx<0?1:-1));}} onTouchCancel={()=>{touchStart.current=null;}} onKeyDown={event => { if (event.altKey || event.ctrlKey || event.metaKey) return; if (event.key === 'ArrowRight') { event.preventDefault(); navigate(page+1); } else if (event.key === 'ArrowLeft') { event.preventDefault(); navigate(page-1); } }}>
      <div className={'book-shell '+(page===0?'book-closed':'book-open')}>
        {page===0 ? <div className="book-cover">
          <div className="book-cover-inner"><div className="cover-monogram" aria-hidden="true">OJ<span>.</span></div><span className="cover-small">A PORTFOLIO</span><h3 tabIndex={-1} ref={heading}>Oshay<br/>Jackson<span>.</span></h3><div className="cover-rule"/><p>Engineering. Operations. Leadership.</p><span className="cover-edition">DIGITAL EDITION · VOL. 01</span><button className="book-cover-button" onClick={()=>navigate(1)}>Open the book <span aria-hidden="true">↗</span></button></div>
          <span className="cover-spine" aria-hidden="true">OSHAY JACKSON · A PORTFOLIO</span>
        </div> : <div className="book-spread">
          <div className="book-leaf book-leaf-left">
            <div className="book-running-header">O. JACKSON <span>•</span> A PORTFOLIO</div>
            {chapter ? <><span className="book-chapter-number">{chapter.number}</span><span className="book-period">{chapter.period}</span><h3 ref={heading} tabIndex={-1}>{chapter.title}<span>.</span></h3><p className="book-subtitle">{chapter.subtitle}</p><div className="book-quote">{chapter.highlight}</div></> : <><span className="book-chapter-number">01—05</span><span className="book-period">THE COLLECTION</span><h3 ref={heading} tabIndex={-1}>Contents<span>.</span></h3><p className="book-subtitle">Explore my background, projects, and how they work.</p><div className="book-quote">Engineering, operations, and leadership.</div></>}
            <div className="book-page-number"> {String(page*2-1).padStart(2,'0')} </div>
          </div>
          <div className="book-leaf book-leaf-right">
            <div className="book-running-header">{chapter ? 'CHAPTER '+chapter.number : 'TABLE OF CONTENTS'} <span>◆</span> VOL. 01</div>
            {chapter ? <div className="book-copy">{chapter.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}<h4>Highlights</h4><ul>{chapter.highlights.map(item=><li key={item}>{item}</li>)}</ul>{chapter.illustration && <a className="book-illustration" href={chapter.illustration.href}><img src={chapter.illustration.src} alt={chapter.illustration.alt}/></a>}{chapter.links && <div className="book-links">{chapter.links.map(link=><a key={link.href} href={link.href}>{link.label} <span aria-hidden="true">↗</span></a>)}</div>}</div> : <ol className="book-contents">{chapters.map((item,index)=><li key={item.number}><button onClick={()=>navigate(index+2)}><span className="toc-number">{item.number}</span><span><strong>{item.title}</strong><small>{item.period}</small></span><span aria-hidden="true">↗</span></button></li>)}</ol>}
            <div className="book-page-number">{String(page*2).padStart(2,'0')}</div>
          </div>
        </div>}
        {turn && <div className={'book-turn '+turn.direction+(turn.fromCover?' opening-cover':'')} aria-hidden="true"><div className="turn-face turn-front"><span>O. JACKSON · A PORTFOLIO</span><strong>{turn.title}</strong><div className="turn-ornament">◆</div></div><div className="turn-face turn-back"><span>THE PORTFOLIO COLLECTION</span><div className="turn-ornament">◆</div></div></div>}
      </div>
      <div className="book-controls">
        <button onClick={()=>navigate(page-1)} disabled={page===0||!!turn} aria-label="Previous page">← <span>Previous</span></button>
        <div className="book-position"><span>{page===0?'Cover':page===1?'Contents':'Chapter '+chapter?.number} <span aria-hidden="true">·</span> {page+1}/{lastPage+1}</span><div className="book-progress" aria-hidden="true">{Array.from({length:lastPage+1},(_,index)=><i key={index} className={index<=page?'filled':''}/>)}</div></div>
        <button onClick={()=>navigate(page+1)} disabled={page===lastPage||!!turn} aria-label="Next page"><span>Next</span> →</button>
      </div>
      <div className="book-bottom"><button onClick={()=>navigate(1)} disabled={page===1||!!turn}>Table of contents</button><span>Use buttons, ← → keys or swipe</span><button onClick={()=>navigate(0)} disabled={page===0||!!turn}>Back to cover</button></div>
    </div>
    <p className="book-reader-note">Explore each chapter at your own pace. On touch screens, swipe horizontally to turn pages.</p>
  </section>;
}
