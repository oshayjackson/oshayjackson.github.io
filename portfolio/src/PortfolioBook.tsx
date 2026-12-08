import { useEffect, useRef, useState, type ReactNode, type PointerEvent as ReactPointerEvent } from 'react';
import { PageCurl, CoverTurn } from './PageCurl';
import { dragAngle, shouldCommit, stepLeaf, jumpLeaf, spreadFor, sideFor, type TurnMotion } from './pageMotion';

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
const chapterAt = (page: number) => page > 1 ? chapters[page-2] : null;

type Side='left'|'right';
type Ambience={still:boolean;toggle:()=>void};

function Cover({heading}:{heading?:React.Ref<HTMLHeadingElement>}) {
  return <div className="book-cover">
    <div className="cover-frame" aria-hidden="true"/>
    <div className="book-cover-inner">
      <span className="cover-small">THE PORTFOLIO COLLECTION</span>
      <div className="cover-monogram" aria-hidden="true">OJ</div>
      <h2 tabIndex={-1} ref={heading}>Oshay<br/>Jackson</h2>
      <div className="cover-rule" aria-hidden="true">❦</div>
      <p>Engineering · Operations · Leadership</p>
      <span className="cover-edition">VOLUME I · DIGITAL EDITION</span>
    </div>
    <span className="cover-spine" aria-hidden="true">OSHAY JACKSON · A PORTFOLIO</span>
  </div>;
}

function Leaf({page,side,heading,navigate,ambience,compact=false}:{
  page:number;side:Side;heading?:React.Ref<HTMLHeadingElement>;navigate?:(page:number)=>void;ambience?:Ambience;compact?:boolean
}) {
  const chapter=chapterAt(page);
  const pageNumber=side==='left'?page*2-1:page*2;
  const ambienceButton=ambience&&<button className="book-ambience" aria-pressed={ambience.still} onClick={ambience.toggle}>{ambience.still?'Resume firelight':'Pause firelight'}</button>;
  return <div className={'book-leaf book-leaf-'+side+(compact?' single-leaf':'')} data-leaf={pageNumber}>
    <div className="leaf-content">
      {side==='left'?<>
        <div className="book-running-header">O. JACKSON <span>◆</span> A PORTFOLIO</div>
        <span className="book-chapter-number">{chapter?.number || 'I—V'}</span>
        <span className="book-period">{chapter?.period || 'The collection'}</span>
        <h3 ref={heading} tabIndex={-1}>{chapter?.title || 'Contents'}</h3>
        <p className="book-subtitle">{chapter?.subtitle || 'Explore my background, projects, and how they work.'}</p>
        <div className="book-quote">{chapter?.highlight || 'Engineering, operations, and leadership.'}</div>
        {page===1&&ambienceButton}
      </>:<>
        <div className="book-running-header">{chapter?'CHAPTER '+chapter.number:'TABLE OF CONTENTS'} <span>◆</span> VOL. I</div>
        {compact&&<h3 className="compact-leaf-title" tabIndex={-1} ref={heading}>{chapter?.title || 'Contents'}</h3>}
        {chapter?<div className="book-copy">{chapter.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}<h4>Highlights</h4><ul>{chapter.highlights.map(item=><li key={item}>{item}</li>)}</ul>{chapter.illustration&&<a className="book-illustration" href={chapter.illustration.href}><img src={chapter.illustration.src} alt={chapter.illustration.alt}/></a>}{chapter.links&&<div className="book-links">{chapter.links.map(link=><a key={link.href} href={link.href}>{link.label} <span aria-hidden="true">→</span></a>)}</div>}</div>:<>
          <ol className="book-contents">{chapters.map((item,index)=><li key={item.number}><button onClick={()=>navigate?.(index+2)}><span className="toc-number">{item.number}</span><span><strong>{item.title}</strong><small>{item.period}</small></span><span aria-hidden="true">→</span></button></li>)}</ol>
          {compact&&ambienceButton}
        </>}
      </>}
    </div>
    <div className="book-page-number">{String(pageNumber).padStart(2,'0')}</div>
  </div>;
}
function Spread({leftPage,rightPage,heading,navigate,ambience}:{
  leftPage:number;rightPage:number;heading?:React.Ref<HTMLHeadingElement>;navigate?:(page:number)=>void;ambience?:Ambience
}) {
  return <div className="book-spread"><Leaf page={leftPage} side="left" heading={heading} ambience={ambience}/><Leaf page={rightPage} side="right" navigate={navigate}/></div>;
}
function SingleLeaf({leaf,heading,navigate,ambience}:{
  leaf:number;heading?:React.Ref<HTMLHeadingElement>;navigate?:(page:number)=>void;ambience?:Ambience
}) {
  return <Leaf key={leaf} page={spreadFor(leaf)} side={sideFor(leaf)} compact heading={heading} navigate={navigate} ambience={ambience}/>;
}

type Turn={from:number;to:number;direction:1|-1;frontScroll:number};
type Source='pointer'|'touch';
type Gesture={
  source:Source;id:number;x:number;y:number;lastX:number;lastY:number;lastTime:number;velocity:number;
  width:number;kind:'pending'|'page'|'swipe'|'camera';direction?:1|-1;next?:number;distance:number;moved:boolean
};
const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const maxLeaf=lastPage*2;

function ClosedVolume({revealed,heading,open,reveal,busy}:{
  revealed:boolean;heading:React.Ref<HTMLHeadingElement>;open:()=>void;reveal:()=>void;busy:boolean
}) {
  return <><div className={'closed-stage'+(revealed?' cover-revealed':' cover-resting')}>
    <div className="contact-shadow" aria-hidden="true"/>
    <div className="closed-volume">
      <div className="volume-back" aria-hidden="true"/>
      <div className="volume-bottom" aria-hidden="true"><i/></div>
      <div className="volume-fore-edge" aria-hidden="true"/>
      <div className="volume-spine" aria-hidden="true"/>
      <div className="volume-front"><Cover heading={heading}/></div>
      <span className="ribbon-tail" aria-hidden="true"/>
    </div>
    </div><div className={'closed-clasp'+(revealed?' cover-revealed':'')}>
      <button className="clasp-main" onClick={open} disabled={busy}>Open the book <span aria-hidden="true">→</span></button>
      <button className="clasp-secondary" onClick={reveal} disabled={busy}>{revealed?'Lay the book down':'View cover · swipe down'}</button>
    </div>
  </>;
}
export function PortfolioBook({still,toggleAmbience,onReadingView}:{
  still:boolean;toggleAmbience:()=>void;onReadingView:(reading:boolean)=>void
}) {
  const [leaf,setLeaf]=useState(0);
  const [revealed,setRevealed]=useState(false);
  const [cameraBusy,setCameraBusy]=useState(false);
  const [turn,setTurn]=useState<Turn|null>(null);
  const [compact,setCompact]=useState(()=>window.matchMedia('(max-width: 720px)').matches);
  const [grabbing,setGrabbing]=useState(false);
  const active=useRef(false);
  const gesture=useRef<Gesture|null>(null);
  const motion=useRef<TurnMotion>({mode:'auto',progress:0,target:1,velocity:0});
  const cameraTimer=useRef<number|undefined>(undefined);
  const suppressClick=useRef(0);
  const heading=useRef<HTMLHeadingElement>(null);
  const surface=useRef<HTMLElement>(null);
  const shell=useRef<HTMLDivElement>(null);
  const previousLeaf=useRef(leaf);

  useEffect(()=>{
    const query=window.matchMedia('(max-width: 720px)');
    const update=()=>{setCompact(query.matches);};
    query.addEventListener('change',update);
    return()=>{query.removeEventListener('change',update);window.clearTimeout(cameraTimer.current);};
  },[]);
  useEffect(()=>{onReadingView(revealed||leaf>0||!!turn);},[revealed,leaf,turn,onReadingView]);
  useEffect(()=>{
    if(previousLeaf.current!==leaf){
      previousLeaf.current=leaf;heading.current?.focus({preventScroll:true});
      shell.current?.querySelectorAll('.leaf-content').forEach(el=>el.scrollTop=0);
    }
  },[leaf]);

  function beginTurn(next:number,mode:'auto'|'drag',progress=0) {
    motion.current={mode,progress,target:1,velocity:0};
    const direction=next>leaf?1:-1;
    const source=compact?'.spread-underlay .leaf-content':'.spread-underlay .book-leaf-'+(direction===1?'right':'left')+' .leaf-content';
    const frontScroll=shell.current?.querySelector(source)?.scrollTop||0;
    active.current=true;setTurn({from:leaf,to:next,direction,frontScroll});
  }
  function navigate(next:number|null) {
    if(next===null||active.current||next===leaf||next<0||next>maxLeaf)return;
    if(reduced()){setLeaf(next);if(next===0)setRevealed(true);return;}
    if(leaf===0&&!revealed){
      active.current=true;setCameraBusy(true);setRevealed(true);
      cameraTimer.current=window.setTimeout(()=>{setCameraBusy(false);beginTurn(next,'auto');},720);
      return;
    }
    beginTurn(next,'auto');
  }
  const jump=(page:number)=>navigate(jumpLeaf(page,compact));
  function finishTurn(complete=true){
    if(!turn)return;
    if(complete){setLeaf(turn.to);if(turn.to===0)setRevealed(true);}
    else if(turn.frontScroll){const position=turn.frontScroll;const selector=compact?'.spread-underlay .leaf-content':'.spread-underlay .book-leaf-'+(turn.direction===1?'right':'left')+' .leaf-content';requestAnimationFrame(()=>{const src=shell.current?.querySelector(selector);if(src)src.scrollTop=position;});}
    setTurn(null);setGrabbing(false);active.current=false;
    motion.current={mode:'auto',progress:0,target:1,velocity:0};
  }
  function startGesture(source:Source,id:number,x:number,y:number,time:number,target:EventTarget|null){
    suppressClick.current=0;
    if(active.current||gesture.current)return;
    if(target instanceof Element&&target.closest('input,textarea,select'))return;
    const width=(shell.current?.clientWidth||1)*.90;
    gesture.current={source,id,x,y,lastX:x,lastY:y,lastTime:time,velocity:0,width,
      kind:'pending',distance:0,moved:false};
  }
  function moveGesture(source:Source,id:number,x:number,y:number,time:number){
    const g=gesture.current;
    if(!g||g.source!==source||g.id!==id)return false;
    const dx=x-g.x,dy=y-g.y,dt=time-g.lastTime;
    if(dt>0)g.velocity=.65*((x-g.lastX)/dt)+.35*g.velocity;
    g.lastX=x;g.lastY=y;g.lastTime=time;
    if(g.kind==='pending'){
      if(Math.abs(dy)>9&&Math.abs(dy)>Math.abs(dx)*1.15){
        if(leaf===0){g.kind='camera';g.moved=true;setGrabbing(true);}
        else{gesture.current=null;return false;}
      }else if(Math.abs(dx)>7&&Math.abs(dx)>Math.abs(dy)*1.1){
        const direction:1|-1=dx<0?1:-1;
        const next=stepLeaf(leaf,direction,compact,maxLeaf);
        if(next===null){gesture.current=null;return false;}
        g.direction=direction;g.next=next;g.moved=true;
        if(leaf===0||next===0||reduced())g.kind='swipe';
        else{
          g.kind='page';g.distance=Math.max(0,-direction*dx);
          beginTurn(next,'drag',dragAngle(g.distance/g.width));
        }
        setGrabbing(true);
      }else return false;
    }
    if(g.kind==='page'||g.kind==='swipe'){
      g.distance=Math.max(0,-g.direction!*dx);
      if(g.kind==='page')motion.current.progress=dragAngle(g.distance/g.width);
    }else if(g.kind==='camera')g.distance=dy;
    return true;
  }
  function endGesture(source:Source,id:number,time:number,cancelled=false){
    const g=gesture.current;if(!g||g.source!==source||g.id!==id)return false;
    gesture.current=null;
    if(!g.moved)return false;
    suppressClick.current=performance.now()+350;setGrabbing(false);
    const velocity=(time-g.lastTime)>120?0:-(g.direction||1)*g.velocity;
    if(g.kind==='page'){
      const complete=!cancelled&&shouldCommit(g.distance,g.width,velocity);
      motion.current.mode='settle';motion.current.target=complete?1:0;
      motion.current.velocity=Math.max(-2,Math.min(2,velocity*1000/g.width));
    }else if(!cancelled&&g.kind==='camera'&&Math.abs(g.distance)>34){
      setRevealed(g.distance>0);
    }else if(!cancelled&&g.kind==='swipe'&&g.next!==undefined&&shouldCommit(g.distance,g.width,velocity)){
      navigate(g.next);
    }
    return true;
  }
  // Safari can cancel pointer gestures when it negotiates scrolling. Use
  // separate, non-passive native Touch Events on the full viewport instead
  // of relying on Pointer Events or setPointerCapture for fingers.
  const handlers=useRef({startGesture,moveGesture,endGesture});
  handlers.current={startGesture,moveGesture,endGesture};
  useEffect(()=>{
    const el=surface.current;if(!el)return;
    const start=(e:TouchEvent)=>{
      if(e.touches.length!==1)return;
      const t=e.touches[0];handlers.current.startGesture('touch',t.identifier,t.clientX,t.clientY,e.timeStamp,e.target);
    };
    const move=(e:TouchEvent)=>{
      if(e.touches.length!==1){
        const g=gesture.current;if(g?.source==='touch')handlers.current.endGesture('touch',g.id,e.timeStamp,true);
        return;
      }
      const t=e.touches[0];
      if(handlers.current.moveGesture('touch',t.identifier,t.clientX,t.clientY,e.timeStamp)&&e.cancelable)e.preventDefault();
    };
    const finish=(e:TouchEvent,cancelled=false)=>{
      const g=gesture.current;if(g?.source!=='touch')return;
      const t=Array.from(e.changedTouches).find(t=>t.identifier===g.id);if(!t)return;
      if(!cancelled&&(g.kind==='pending'||t.clientX!==g.lastX||t.clientY!==g.lastY))handlers.current.moveGesture('touch',t.identifier,t.clientX,t.clientY,e.timeStamp);
      if(handlers.current.endGesture('touch',t.identifier,e.timeStamp,cancelled)&&e.cancelable)e.preventDefault();
    };
    const end=(e:TouchEvent)=>finish(e);
    const cancel=(e:TouchEvent)=>finish(e,true);
    el.addEventListener('touchstart',start,{passive:true});
    el.addEventListener('touchmove',move,{passive:false});
    el.addEventListener('touchend',end,{passive:false});
    el.addEventListener('touchcancel',cancel,{passive:true});
    return()=>{el.removeEventListener('touchstart',start);el.removeEventListener('touchmove',move);el.removeEventListener('touchend',end);el.removeEventListener('touchcancel',cancel);};
  },[]);
  function pointerDown(e:ReactPointerEvent<HTMLElement>){
    if(e.pointerType==='touch'||!e.isPrimary||e.button!==0)return;
    startGesture('pointer',e.pointerId,e.clientX,e.clientY,e.timeStamp,e.target);
  }
  function pointerMove(e:ReactPointerEvent<HTMLElement>){
    if(e.pointerType==='touch')return;
    if(moveGesture('pointer',e.pointerId,e.clientX,e.clientY,e.timeStamp)){
      if(!e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.setPointerCapture(e.pointerId);
      if(e.cancelable)e.preventDefault();
    }
  }
  function pointerEnd(e:ReactPointerEvent<HTMLElement>,cancelled=false){
    if(e.pointerType==='touch')return;
    const g=gesture.current;
    if(!cancelled&&g?.source==='pointer'&&g.id===e.pointerId&&g.kind==='pending')moveGesture('pointer',e.pointerId,e.clientX,e.clientY,e.timeStamp);
    endGesture('pointer',e.pointerId,e.timeStamp,cancelled);
    if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);
  }

  const page=spreadFor(leaf),chapter=chapterAt(page);
  const open=leaf>0||!!turn;
  const coverTurn=turn&&(turn.from===0||turn.to===0)?turn:null;
  const spreadTurn=turn&&!coverTurn?turn:null;
  let leftPage=page,rightPage=page,shownLeaf=leaf;
  if(coverTurn){shownLeaf=coverTurn.from===0?coverTurn.to:coverTurn.from;leftPage=rightPage=spreadFor(shownLeaf);}
  if(spreadTurn){
    if(compact)shownLeaf=spreadTurn.to;
    else if(spreadTurn.direction===1)rightPage=spreadFor(spreadTurn.to);
    else leftPage=spreadFor(spreadTurn.to);
  }
  let curlFront:ReactNode=null,curlBack:ReactNode=null;
  if(spreadTurn){
    curlFront=compact?<SingleLeaf leaf={spreadTurn.from}/>:<Leaf page={spreadFor(spreadTurn.from)} side={spreadTurn.direction===1?'right':'left'}/>;
    curlBack=compact?<SingleLeaf leaf={spreadTurn.to}/>:<Leaf page={spreadFor(spreadTurn.to)} side={spreadTurn.direction===1?'left':'right'}/>;
  }
  const prev=stepLeaf(leaf,-1,compact,maxLeaf),next=stepLeaf(leaf,1,compact,maxLeaf);
  const ambience=turn?undefined:{still,toggle:toggleAmbience};
  return <section ref={surface} className={'career-book'+(open?' reading':' closed')+(revealed?' revealed':'')+(grabbing?' grabbing':'')} id="career" aria-labelledby="career-book-title"
    data-leaf={leaf} data-camera={open?'reading':revealed?'overhead':'resting'}
    onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={e=>pointerEnd(e)}
    onPointerCancel={e=>pointerEnd(e,true)} onLostPointerCapture={e=>pointerEnd(e,true)}
    onPointerLeave={()=>{if(gesture.current?.source==='pointer'&&gesture.current.kind==='pending')gesture.current=null;}}
    onDragStart={e=>e.preventDefault()}
    onClickCapture={e=>{if(performance.now()<suppressClick.current){e.preventDefault();e.stopPropagation();}}}
    onKeyDown={event=>{
      if(event.altKey||event.ctrlKey||event.metaKey)return;
      if(event.key==='ArrowRight'){event.preventDefault();navigate(next);}
      else if(event.key==='ArrowLeft'){event.preventDefault();navigate(prev);}
      else if(event.key==='ArrowDown'&&leaf===0&&!active.current){event.preventDefault();setRevealed(true);}
      else if(event.key==='Escape'&&leaf>0&&!active.current){event.preventDefault();jump(0);}
    }}>
    <h1 className="sr-only" id="career-book-title">Oshay Jackson · A portfolio in chapters</h1>
    <div className="book-reader">
      <div ref={shell} className={'book-shell '+(open?'book-open':'book-closed')+(coverTurn?' cover-transition':'')+(coverTurn?.to===0?' cover-closing':'')}>
        {open?<><div className="book-contact-shadow" aria-hidden="true"/><div className="book-binding" aria-hidden="true"/><div className="page-stack" aria-hidden="true"/>
          <div className="spread-underlay" inert={!!turn}>
            {compact?<SingleLeaf leaf={shownLeaf} heading={turn?undefined:heading} navigate={jump} ambience={ambience}/>:<Spread leftPage={leftPage} rightPage={rightPage} heading={turn?undefined:heading} navigate={jump} ambience={ambience}/>}
          </div>
          {!turn&&<>
            <div className="binding-tabs"><button onClick={()=>jump(1)} disabled={page===1}>Contents</button><button onClick={()=>jump(0)}>Close book</button></div>
            <button className="page-corner corner-left" aria-label="Turn previous page" disabled={prev===null} onClick={()=>navigate(prev)}><span>←</span></button>
            <button className="page-corner corner-right" aria-label="Turn next page" disabled={next===null} onClick={()=>navigate(next)}><span>→</span></button>
          </>}
        </>:<ClosedVolume revealed={revealed} heading={heading} busy={cameraBusy} open={()=>navigate(stepLeaf(0,1,compact,maxLeaf))} reveal={()=>setRevealed(v=>!v)}/>}
        {coverTurn&&<CoverTurn compact={compact} closing={coverTurn.to===0} cover={<Cover/>} onFinish={()=>finishTurn(true)}/>}
        {spreadTurn&&<PageCurl direction={spreadTurn.direction} compact={compact} front={curlFront} back={curlBack} motion={motion} frontScroll={spreadTurn.frontScroll} onFinish={finishTurn}/>}
      </div>
      <span className="sr-only" aria-live="polite">{leaf===0?'Cover':page===1?'Contents':'Chapter '+chapter?.number}. {leaf>0?'Page '+(compact?leaf:(page*2-1)+'–'+(page*2))+' of '+maxLeaf+'. Swipe or drag a page edge; release to turn or return.':'Swipe down to see the cover.'}</span>
    </div>
  </section>;
}
