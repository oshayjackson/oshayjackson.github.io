import {useLayoutEffect, useRef, type ReactNode, type RefObject} from 'react';
import {stepSpring,type TurnMotion} from './pageMotion';

const STRIPS = 20;
const TURN_MS = 900;
const smooth = (t:number) => t*t*(3-2*t);
/**
 * A continuous sheet built from connected double-sided tangents. During a
 * gesture the angle comes directly from the pointer. On release the sheet
 * settles toward the committed spread or gently returns to its original side.
 */
export function PageCurl({direction,compact,front,back,motion,frontScroll=0,onFinish}:{
  direction:1|-1;compact:boolean;front:ReactNode;back:ReactNode;
  motion:RefObject<TurnMotion>;frontScroll?:number;onFinish:(complete:boolean)=>void
}) {
  const root=useRef<HTMLDivElement>(null);
  const finish=useRef(onFinish);
  finish.current=onFinish;
  useLayoutEffect(()=>{
    const stage=root.current;
    if(!stage)return;
    let frame=0, stopped=false;
    const strips=Array.from(stage.querySelectorAll<HTMLElement>('.curl-strip'));
    const frontFaces=strips.map(node=>node.querySelector<HTMLElement>('.curl-front')!);
    const backFaces=strips.map(node=>node.querySelector<HTMLElement>('.curl-back')!);
    const width=stage.clientWidth/(compact?1:2), stripWidth=width/STRIPS;
    const hinge=compact?(direction===1?0:width):width;
    stage.style.setProperty('--sheet-width',width+'px');
    stage.style.setProperty('--strip-width',stripWidth+'px');
    for(let i=0;i<STRIPS;i++){
      const fromLeft=direction===1?i:STRIPS-i-1;
      const frontFace=frontFaces[i];
      const backFace=backFaces[i];
      frontFace.style.setProperty('--clip-x',(-fromLeft*stripWidth)+'px');
      const printed=frontFace.querySelector<HTMLElement>('.leaf-content');if(printed)printed.scrollTop=frontScroll;
      backFace.style.setProperty('--clip-x',(-(STRIPS-1-fromLeft)*stripWidth)+'px');
    }
    const draw=(p:number)=>{
      const bend=1.52*Math.sin(Math.PI*p);
      let x=0,z=0;
      for(let i=0;i<STRIPS;i++){
        const fraction=(i+.5)/STRIPS;
        const theta=Math.max(0,Math.min(Math.PI,Math.PI*p+bend*(fraction-.48)));
        const dx=direction*stripWidth*Math.cos(theta),dz=stripWidth*Math.sin(theta);
        const node=strips[i];
        node.style.left=(hinge+x+dx/2-stripWidth/2)+'px';
        node.style.transform='translate3d(0,0,'+(z+dz/2)+'px) rotateY('+(-direction*theta)+'rad)';
        node.style.setProperty('--sheet-shadow',String(.31*Math.pow(Math.sin(theta),1.45)));
        frontFaces[i].style.visibility=theta<=Math.PI/2?'visible':'hidden';
        backFaces[i].style.visibility=theta<=Math.PI/2?'hidden':'visible';
        x+=dx;z+=dz;
      }
      stage.dataset.progress=p.toFixed(3);
    };
    const started=performance.now();
    let last=started,lastDraw=-1;
    const tick=(now:number)=>{
      if(stopped)return;
      const m=motion.current;
      if(m.mode==='auto'){
        m.progress=smooth(Math.min(1,(now-started)/TURN_MS));
        if(m.progress>=1){draw(1);finish.current(true);return;}
      } else if(m.mode==='settle'){
        // Critically damped spring. Limit integration step across a stalled frame.
        const dt=Math.min(.032,(now-last)/1000);
        const settled=stepSpring(m,dt);
        if(settled){
          draw(m.target);finish.current(m.target===1);return;
        }
      }
      if(Math.abs(m.progress-lastDraw)>.0002){draw(m.progress);lastDraw=m.progress;}
      last=now;frame=requestAnimationFrame(tick);
    };
    draw(motion.current.progress);
    frame=requestAnimationFrame(tick);
    return()=>{stopped=true;cancelAnimationFrame(frame);};
  },[compact,direction,motion,frontScroll]);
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
    const front=element.querySelector<HTMLElement>('.cover-turn-front')!;
    const back=element.querySelector<HTMLElement>('.cover-turn-back')!;
    const start=performance.now();
    let frame=0,stopped=false;
    const draw=(p:number)=>{
      const angle=-180*p;
      const translate=compact?0:-50*(1-Math.min(1,p/.48));
      element.style.transform='translateX('+translate+'%) rotateY('+angle+'deg)';
      // Explicitly choose the physical face. Some compositors flatten the
      // nested cover artwork despite CSS backface-visibility.
      front.style.visibility=p<.5?'visible':'hidden';
      back.style.visibility=p<.5?'hidden':'visible';
      element.style.opacity=String(p>.87?Math.max(0,1-(p-.87)/.13):1);
    };
    const tick=(now:number)=>{
      if(stopped)return;
      const time=Math.min(1,(now-start)/1000);
      draw(closing?1-smooth(time):smooth(time));
      if(time===1){finish.current();return;}
      frame=requestAnimationFrame(tick);
    };
    draw(closing?1:0);
    frame=requestAnimationFrame(tick);
    return()=>{stopped=true;cancelAnimationFrame(frame);};
  },[closing,compact]);
  return <div ref={root} className="cover-turn" aria-hidden="true" inert>
    <div className="cover-turn-front">{cover}</div>
    <div className="cover-turn-back"><span>❦</span><i>Ex libris</i><strong>Oshay Jackson</strong></div>
  </div>;
}
