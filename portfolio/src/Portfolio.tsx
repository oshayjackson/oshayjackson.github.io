import {useState} from 'react';
import { PortfolioBook } from './PortfolioBook';

export function Portfolio() {
  const [still,setStill]=useState(false);
  return <>
    <div className={'forest-scene'+(still?' still':'')} aria-hidden="true">
      <div className="forest-photo">
        <div className="sun-haze"/>
        <div className="firelight"/>
        <div className="embers">{Array.from({length:12},(_,i)=><i key={i} style={{'--i':i} as React.CSSProperties}/>)}</div>
      </div>
      <div className="forest-vignette"/>
    </div>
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
    <footer><span>Oshay Jackson · Projects and experiments</span><button className="ambience-control" type="button" aria-pressed={still} onClick={()=>setStill(s=>!s)}>{still?'Resume ambience':'Pause ambience'}</button></footer>
  </>;
}
