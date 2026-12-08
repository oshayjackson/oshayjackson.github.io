import {useState} from 'react';
import { PortfolioBook } from './PortfolioBook';
import { ForestAtmosphere } from './ForestAtmosphere';

export function Portfolio() {
  const [still,setStill]=useState(false);
  return <>
    <div className={'forest-scene'+(still?' still':'')} aria-hidden="true">
      <div className="forest-photo">
        <div className="canopy-sway"/>
        <div className="fern-sway"/>
        <div className="flame-sway"/>
        <div className="sun-haze"/>
        <ForestAtmosphere still={still}/>
      </div>
      <div className="forest-vignette"/>
    </div>
    <main id="portfolio"><PortfolioBook still={still} toggleAmbience={()=>setStill(s=>!s)}/></main>
  </>;
}
