import {useState} from 'react';
import { PortfolioBook } from './PortfolioBook';
import { ForestAtmosphere } from './ForestAtmosphere';

export function Portfolio() {
  const [still,setStill]=useState(false);
  const [reading,setReading]=useState(false);
  return <>
    <div className={'forest-scene'+(still?' still':'')+(reading?' camera-raised':'')} aria-hidden="true">
      <div className="forest-photo">
        <div className="canopy-sway"/>
        <div className="fern-sway"/>
        <div className="flame-sway"/>
        <div className="sun-haze"/>
        <ForestAtmosphere still={still||reading}/>
      </div>
      <div className="reading-plate"><div className="reading-sway"/><div className="reading-light"/><ForestAtmosphere still={still||!reading} raised/></div>
      <div className="forest-vignette"/>
    </div>
    <main id="portfolio"><PortfolioBook still={still} toggleAmbience={()=>setStill(s=>!s)} onReadingView={setReading}/></main>
  </>;
}
