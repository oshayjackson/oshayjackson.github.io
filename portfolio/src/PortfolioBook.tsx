import { useEffect, useRef, useState, type ReactNode, type PointerEvent as ReactPointerEvent } from 'react';
import { PageCurl, CoverTurn } from './PageCurl';
import { dragAngle, shouldCommit, type TurnMotion } from './pageMotion';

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

function Cover({ heading }: {heading?: React.Ref<HTMLHeadingElement>}) {
  return <div className="book-cover">
    <div className="cover-frame" aria-hidden="true"><i/><i/><i/><i/></div>
    <div className="book-cover-inner">
      <span className="cover-small">THE PORTFOLIO COLLECTION</span>
      <div className="cover-monogram" aria-hidden="true"><span>OJ</span><small>◆</small></div>
      <h2 tabIndex={-1} ref={heading}>Oshay<br/>Jackson</h2>
      <div className="cover-rule" aria-hidden="true">❦</div>
      <p>Engineering · Operations · Leadership</p>
      <span className="cover-edition">VOLUME I · DIGITAL EDITION</span>
    </div>
    <span className="cover-spine" aria-hidden="true">OSHAY JACKSON · A PORTFOLIO</span>
  </div>;
}

function Leaf({page, side, heading, navigate, ambience}: {
  page:number; side:'left'|'right'; heading?:React.Ref<HTMLHeadingElement>; navigate?:(page:number)=>void; ambience?:{still:boolean;toggle:()=>void}
}) {
  const chapter = chapterAt(page);
  return <div className={'book-leaf book-leaf-'+side}>
    {side === 'left' ? <>
      <div className="book-running-header">O. JACKSON <span>◆</span> A PORTFOLIO</div>
      <span className="book-chapter-number">{chapter?.number || 'I—V'}</span>
      <span className="book-period">{chapter?.period || 'The collection'}</span>
      <h3 ref={heading} tabIndex={-1}>{chapter?.title || 'Contents'}</h3>
      <p className="book-subtitle">{chapter?.subtitle || 'Explore my background, projects, and how they work.'}</p>
      <div className="book-quote">{chapter?.highlight || 'Engineering, operations, and leadership.'}</div>
      {page===1&&ambience&&<button className="book-ambience" aria-pressed={ambience.still} onClick={ambience.toggle}>{ambience.still?'Resume firelight':'Pause firelight'}</button>}
      <div className="book-page-number">{String(page*2-1).padStart(2,'0')}</div>
    </> : <>
      <div className="book-running-header">{chapter ? 'CHAPTER '+chapter.number : 'TABLE OF CONTENTS'} <span>◆</span> VOL. I</div>
      {chapter ? <div className="book-copy">{chapter.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}<h4>Highlights</h4><ul>{chapter.highlights.map(item=><li key={item}>{item}</li>)}</ul>{chapter.illustration && <a className="book-illustration" href={chapter.illustration.href}><img src={chapter.illustration.src} alt={chapter.illustration.alt}/></a>}{chapter.links && <div className="book-links">{chapter.links.map(link=><a key={link.href} href={link.href}>{link.label} <span aria-hidden="true">→</span></a>)}</div>}</div> :
        <ol className="book-contents">{chapters.map((item,index)=><li key={item.number}><button onClick={()=>navigate?.(index+2)}><span className="toc-number">{item.number}</span><span><strong>{item.title}</strong><small>{item.period}</small></span><span aria-hidden="true">→</span></button></li>)}</ol>}
      <div className="book-page-number">{String(page*2).padStart(2,'0')}</div>
    </>}
  </div>;
}

function Spread({leftPage,rightPage,heading,navigate,ambience}:{
  leftPage:number;rightPage:number;heading?:React.Ref<HTMLHeadingElement>;navigate?:(page:number)=>void;ambience?:{still:boolean;toggle:()=>void}
}) {
  return <div className="book-spread"><Leaf page={leftPage} side="left" heading={heading} ambience={ambience}/><Leaf page={rightPage} side="right" navigate={navigate}/></div>;
}

type Turn = {from:number;to:number;direction:1|-1;height:number};
type Gesture = {
  id:number;x:number;y:number;lastX:number;lastTime:number;velocity:number;
  width:number;kind:'pending'|'page'|'swipe'|'camera';direction?:1|-1;distance:number; moved:boolean;
};
const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const validPage=(n:number)=>n>=0&&n<=lastPage;

function ClosedVolume({revealed,heading,open,reveal,busy}:{
  revealed:boolean;heading:React.Ref<HTMLHeadingElement>;open:()=>void;reveal:()=>void;busy:boolean
}) {
  return <div className={'closed-stage'+(revealed?' cover-revealed':' cover-resting')}>
    <div className="closed-volume">
      <div className="volume-back" aria-hidden="true"/>
      <div className="volume-bottom" aria-hidden="true"><i/></div>
      <div className="volume-fore-edge" aria-hidden="true"/>
      <div className="volume-spine" aria-hidden="true"/>
      <div className="volume-front"><Cover heading={heading}/></div>
      <span className="ribbon-tail" aria-hidden="true"/>
    </div>
    <div className="closed-clasp">
      <button className="clasp-main" onClick={open} disabled={busy}>Open the book <span aria-hidden="true">→</span></button>
      <button className="clasp-secondary" onClick={reveal} disabled={busy}>{revealed?'Lay the book down':'View cover · swipe down'}</button>
    </div>
  </div>;
}

export function PortfolioBook({still,toggleAmbience}:{still:boolean;toggleAmbience:()=>void}) {
  const [page,setPage]=useState(0);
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
  const reader=useRef<HTMLDivElement>(null);
  const shell=useRef<HTMLDivElement>(null);
  const previousPage=useRef(page);

  useEffect(()=>{
    const query=window.matchMedia('(max-width: 720px)');
    const update=()=>setCompact(query.matches);
    query.addEventListener('change',update);
    return ()=>{query.removeEventListener('change',update);window.clearTimeout(cameraTimer.current);};
  },[]);
  useEffect(()=>{
    if(previousPage.current!==page){
      previousPage.current=page;
      heading.current?.focus({preventScroll:true});
      const bounds=reader.current?.getBoundingClientRect();
      if(bounds&&bounds.top<0)reader.current?.scrollIntoView({block:'start',behavior:'instant'});
    }
  },[page]);

  function beginTurn(next:number,mode:'auto'|'drag',progress=0) {
    motion.current={mode,progress,target:1,velocity:0};
    active.current=true;
    setTurn({from:page,to:next,direction:next>page?1:-1,height:page===0?0:(shell.current?.clientHeight||0)});
  }
  function navigate(next:number) {
    if(active.current||next===page||!validPage(next))return;
    if(reduced()){setPage(next);setRevealed(false);return;}
    if(page===0&&!revealed){
      active.current=true;setCameraBusy(true);setRevealed(true);
      cameraTimer.current=window.setTimeout(()=>{
        setCameraBusy(false);beginTurn(next,'auto');
      },680);
      return;
    }
    beginTurn(next,'auto');
  }
  function finishTurn(complete=true){
    if(!turn)return;
    if(complete){setPage(turn.to);if(turn.to===0)setRevealed(true);}
    setTurn(null);setGrabbing(false);active.current=false;
    motion.current={mode:'auto',progress:0,target:1,velocity:0};
  }

  function pointerDown(event:ReactPointerEvent<HTMLDivElement>){
    if(event.isPrimary&&event.button===0)suppressClick.current=0;
    if(active.current||gesture.current||!event.isPrimary||event.button!==0)return;
    const target=event.target as HTMLElement;
    if(target.closest('.closed-clasp,.binding-tabs,.book-ambience,input,textarea,select'))return;
    gesture.current={id:event.pointerId,x:event.clientX,y:event.clientY,lastX:event.clientX,lastTime:event.timeStamp,
      velocity:0,width:(shell.current?.getBoundingClientRect().width||1)*.90,kind:'pending',distance:0,moved:false};
    // Mouse may leave the page before the drag threshold. Capture the pointer
    // on the stable shell only after recognizing a horizontal gesture.
  }
  function pointerMove(event:ReactPointerEvent<HTMLDivElement>){
    const g=gesture.current;
    if(!g||g.id!==event.pointerId)return;
    const dx=event.clientX-g.x,dy=event.clientY-g.y;
    const dt=event.timeStamp-g.lastTime;
    if(dt>0)g.velocity=.65*((event.clientX-g.lastX)/dt)+.35*g.velocity;
    g.lastX=event.clientX;g.lastTime=event.timeStamp;
    if(g.kind==='pending'){
      if(Math.abs(dy)>14&&Math.abs(dy)>Math.abs(dx)*1.25){
        if(page===0){
          g.kind='camera';g.moved=true;
          event.currentTarget.setPointerCapture(event.pointerId);setGrabbing(true);
        }else{gesture.current=null;return;}
      }else if(Math.abs(dx)>9&&Math.abs(dx)>Math.abs(dy)*1.2){
        const direction:1|-1=dx<0?1:-1;
        if(!validPage(page+direction)||page===0&&direction===-1){gesture.current=null;return;}
        g.direction=direction;g.moved=true;
        // Cover and contents-to-cover swipes use the distinct hardcover
        // animation; interior sheets are fully direct-manipulation.
        if(page===0||page+direction===0||reduced())g.kind='swipe';
        else{
          g.kind='page';g.distance=Math.max(0,-direction*dx);
          beginTurn(page+direction,'drag',dragAngle(g.distance/g.width));
        }
        event.currentTarget.setPointerCapture(event.pointerId);setGrabbing(true);
      }else return;
    }
    if(g.kind==='page'||g.kind==='swipe'){
      g.distance=Math.max(0,-g.direction!*dx);
      if(g.kind==='page')motion.current.progress=dragAngle(g.distance/g.width);
      if(event.cancelable)event.preventDefault();
    }else if(g.kind==='camera'){
      g.distance=dy;
      if(event.cancelable)event.preventDefault();
    }
  }
  function endPointer(event:ReactPointerEvent<HTMLDivElement>,cancelled=false){
    const g=gesture.current;if(!g||g.id!==event.pointerId)return;
    gesture.current=null;
    if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId);
    if(!g.moved)return;
    suppressClick.current=performance.now()+350;
    setGrabbing(false);
    const velocity=(event.timeStamp-g.lastTime)>100?0:-(g.direction||1)*g.velocity;
    if(g.kind==='page'){
      const complete=!cancelled&&shouldCommit(g.distance,g.width,velocity);
      motion.current.mode='settle';motion.current.target=complete?1:0;
      motion.current.velocity=Math.max(-2,Math.min(2,velocity*1000/g.width));
    }else if(!cancelled&&g.kind==='camera'&&Math.abs(g.distance)>42){
      setRevealed(g.distance>0);
    }else if(!cancelled&&g.kind==='swipe'&&g.direction&&shouldCommit(g.distance,g.width,velocity)){
      navigate(page+g.direction);
    }
  }

  const chapter=chapterAt(page);
  const coverTurn=turn&&(turn.from===0||turn.to===0)?turn:null;
  const spreadTurn=turn&&!coverTurn?turn:null;
  let leftPage=page,rightPage=page;
  if(coverTurn){leftPage=rightPage=coverTurn.from===0?coverTurn.to:coverTurn.from;}
  if(spreadTurn){
    if(compact)leftPage=rightPage=spreadTurn.to;
    else if(spreadTurn.direction===1)rightPage=spreadTurn.to;
    else leftPage=spreadTurn.to;
  }
  let curlFront:ReactNode=null,curlBack:ReactNode=null;
  if(spreadTurn){
    curlFront=compact?<Spread leftPage={spreadTurn.from} rightPage={spreadTurn.from}/>:<Leaf page={spreadTurn.from} side={spreadTurn.direction===1?'right':'left'}/>;
    curlBack=compact?<Spread leftPage={spreadTurn.to} rightPage={spreadTurn.to}/>:<Leaf page={spreadTurn.to} side={spreadTurn.direction===1?'left':'right'}/>;
  }
  const open=page>0||!!turn;
  return <section className="career-book" id="career" aria-labelledby="career-book-title">
    <h1 className="sr-only" id="career-book-title">Oshay Jackson · A portfolio in chapters</h1>
    <div className="book-reader" ref={reader}
      onKeyDown={event=>{
        if(event.altKey||event.ctrlKey||event.metaKey)return;
        if(event.key==='ArrowRight'){event.preventDefault();navigate(page+1);}
        else if(event.key==='ArrowLeft'){event.preventDefault();navigate(page-1);}
        else if(event.key==='ArrowDown'&&page===0&&!active.current){event.preventDefault();setRevealed(true);}
        else if(event.key==='Escape'&&page>0&&!active.current){event.preventDefault();navigate(0);}
      }}>
      <div ref={shell} className={'book-shell '+(open?'book-open':'book-closed')+(coverTurn?' cover-transition':'')+(coverTurn?.to===0?' cover-closing':'')+(grabbing?' grabbing':'')}
        style={turn?{'--turn-height':turn.height+'px'} as React.CSSProperties:undefined}
        onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={e=>endPointer(e)}
        onPointerCancel={e=>endPointer(e,true)} onLostPointerCapture={e=>endPointer(e,true)}
        onPointerLeave={()=>{if(gesture.current?.kind==='pending')gesture.current=null;}} onDragStart={e=>e.preventDefault()}
        onClickCapture={e=>{if(performance.now()<suppressClick.current){e.preventDefault();e.stopPropagation();}}}>
        {open?<><div className="book-binding" aria-hidden="true"/><div className="page-stack" aria-hidden="true"/>
          <div className={'spread-underlay'+(turn?' turning':'')} inert={!!turn}>
            <Spread leftPage={leftPage} rightPage={rightPage} heading={turn?undefined:heading} navigate={navigate} ambience={turn?undefined:{still,toggle:toggleAmbience}}/>
          </div>
          {!turn&&<>
            <div className="binding-tabs">
              <button onClick={()=>navigate(1)} disabled={page===1}>Contents</button><button onClick={()=>navigate(0)}>Close book</button>
            </div>
            <button className="page-corner corner-left" aria-label="Turn previous page" onClick={()=>navigate(page-1)}><span>←</span></button>
            <button className="page-corner corner-right" aria-label="Turn next page" disabled={page===lastPage} onClick={()=>navigate(page+1)}><span>→</span></button>
          </>}
        </>:<ClosedVolume revealed={revealed} heading={heading} open={()=>navigate(1)} reveal={()=>setRevealed(v=>!v)} busy={cameraBusy}/>}
        {coverTurn&&<CoverTurn closing={coverTurn.to===0} compact={compact} cover={<Cover/>} onFinish={()=>finishTurn(true)}/>}
        {spreadTurn&&<PageCurl direction={spreadTurn.direction} compact={compact} front={curlFront} back={curlBack} motion={motion} onFinish={finishTurn}/>}
      </div>
      <span className="sr-only" aria-live="polite">{page===0?'Cover':page===1?'Contents':'Chapter '+chapter?.number} · {page+1}/{lastPage+1}. {page===0?'Swipe down to see the cover.':'Swipe or drag a page edge, release to turn or return. Arrow keys also turn pages.'}</span>
    </div>
  </section>;
}
