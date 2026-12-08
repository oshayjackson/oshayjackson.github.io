import {useLayoutEffect, useRef, type ReactNode} from 'react';

const STRIPS = 16;
const TURN_MS = 980;
const smooth = (t:number) => t*t*(3-2*t);

/**
 * Bends a sheet from its binding to its outer edge. A row of narrow, double-sided
 * surfaces share the same content and contiguous tangents. Integrating those
 * tangents keeps the paper connected while its free edge curls over the spine.
 */
export function PageCurl({direction,compact,front,back,onFinish}:{
  direction:1|-1;compact:boolean;front:ReactNode;back:ReactNode;onFinish:()=>void
}) {
  const root=useRef<HTMLDivElement>(null);
  const finish=useRef(onFinish);
  finish.current=onFinish;
  useLayoutEffect(()=>{
    const stage=root.current;
    if(!stage)return;
    let frame=0, stopped=false;
    const strips=Array.from(stage.querySelectorAll<HTMLElement>('.curl-strip'));
    const width=stage.clientWidth/(compact?1:2), stripWidth=width/STRIPS;
    const hinge=compact?(direction===1?0:width):width;
    stage.style.setProperty('--sheet-width',width+'px');
    stage.style.setProperty('--strip-width',stripWidth+'px');
    for(let i=0;i<STRIPS;i++){
      const fromLeft=direction===1?i:STRIPS-i-1;
      const frontFace=strips[i].querySelector<HTMLElement>('.curl-front')!;
      const backFace=strips[i].querySelector<HTMLElement>('.curl-back')!;
      frontFace.style.setProperty('--clip-x',(-fromLeft*stripWidth)+'px');
      backFace.style.setProperty('--clip-x',(-(STRIPS-1-fromLeft)*stripWidth)+'px');
    }
    const draw=(progress:number)=>{
      const p=smooth(progress), bend=1.52*Math.sin(Math.PI*p);
      let x=0,z=0;
      for(let i=0;i<STRIPS;i++){
        const fraction=(i+.5)/STRIPS;
        const theta=Math.max(0,Math.min(Math.PI,Math.PI*p+bend*(fraction-.48)));
        const dx=direction*stripWidth*Math.cos(theta),dz=stripWidth*Math.sin(theta);
        const node=strips[i];
        node.style.left=(hinge+x+dx/2-stripWidth/2)+'px';
        node.style.transform='translate3d(0,0,'+(z+dz/2)+'px) rotateY('+(-direction*theta)+'rad)';
        node.style.setProperty('--sheet-shadow',String(.34*Math.pow(Math.sin(theta),1.45)));
        x+=dx;z+=dz;
      }
    };
    const start=performance.now();
    const tick=(now:number)=>{
      if(stopped)return;
      const progress=Math.min(1,(now-start)/TURN_MS);
      draw(progress);
      if(progress<1)frame=requestAnimationFrame(tick);
      else finish.current();
    };
    draw(0);
    frame=requestAnimationFrame(tick);
    return()=>{stopped=true;cancelAnimationFrame(frame);};
  },[compact,direction]);
  return <div className="page-curl" ref={root} aria-hidden="true" inert>
    {Array.from({length:STRIPS},(_,i)=><div className="curl-strip" key={i}>
      <div className="curl-face curl-front"><div className="curl-print">{front}</div></div>
      <div className="curl-face curl-back"><div className="curl-print">{back}</div></div>
    </div>)}
  </div>;
}

export function CoverTurn({closing,compact,cover,onFinish}:{
  closing:boolean;compact:boolean;cover:ReactNode;onFinish:()=>void
}) {
  const root=useRef<HTMLDivElement>(null);
  const finish=useRef(onFinish);
  finish.current=onFinish;
  useLayoutEffect(()=>{
    const element=root.current;
    if(!element)return;
    const animation=element.animate(
      compact ? [{transform:'rotateY(0deg)',opacity:1},{transform:'rotateY(-150deg)',opacity:0}] :
      [{transform:'translateX(-50%) rotateY(0deg)',opacity:1},{transform:'translateX(0) rotateY(-72deg)',opacity:1,offset:.52},{transform:'translateX(0) rotateY(-180deg)',opacity:1}],
      {duration:1100,easing:'cubic-bezier(.45,.03,.26,1)',fill:'forwards',direction:closing?'reverse':'normal'}
    );
    animation.onfinish=()=>finish.current();
    return()=>{animation.onfinish=null;animation.cancel();};
  },[closing,compact]);
  return <div ref={root} className="cover-turn" aria-hidden="true" inert>
    <div className="cover-turn-front">{cover}</div>
    <div className="cover-turn-back"><span>❦</span><i>Ex libris</i><strong>Oshay Jackson</strong></div>
  </div>;
}
