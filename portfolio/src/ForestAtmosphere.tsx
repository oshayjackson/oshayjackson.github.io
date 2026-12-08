import {useEffect,useRef} from 'react';

/**
 * A low-cost, layered lighting simulation over the painted forest plate.
 * Soft shafts, moving branch occlusion, buoyant flame wisps and sparks share
 * the same gentle wind. The image remains legible when animation is disabled.
 */
export function ForestAtmosphere({still,raised=false}:{still:boolean;raised?:boolean}){
  const canvas=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvasEl=canvas.current;
    if(!canvasEl)return;
    const context=canvasEl.getContext('2d',{alpha:true});
    if(!context)return;
    const ctx=context;
    const query=window.matchMedia('(prefers-reduced-motion: reduce)');
    const narrow=window.matchMedia('(max-width: 720px)');
    let raf=0,stopped=false,last=0;
    let width=1,height=1;
    function size(){
      const rect=canvasEl!.getBoundingClientRect();
      const scale=Math.min(1,1200/Math.max(1,rect.width,rect.height));
      width=Math.max(1,Math.round(rect.width*scale));
      height=Math.max(1,Math.round(rect.height*scale));
      canvasEl!.width=width;canvasEl!.height=height;
    }
    const resize=new ResizeObserver(size);resize.observe(canvasEl);size();
    // Deterministic starting phases: no requirement for a large particle engine.
    const particles=Array.from({length:22},(_,i)=>({
      phase:((i*0.61803398875)%1),life:3.3+(i%7)*.53,
      spread:Math.sin(i*39.3),drift:Math.sin(i*17.8),brightness:.4+(i%5)*.12
    }));
    function render(t:number){
      ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,width,height);
      ctx.setTransform(width,0,0,height,0,0);
      const mobile=narrow.matches;
      const origin=raised?(mobile?{x:.12,y:.018}:{x:.28,y:.01}):(mobile?{x:.065,y:.016}:{x:.15,y:.015});
      const fire=raised?(mobile?{x:.92,y:.19}:{x:.93,y:.205}):(mobile?{x:.941,y:.527}:{x:.921,y:.565});
      const wind=Math.sin(t*.53)*.57+Math.sin(t*.29+1.5)*.43;
      // Tapered sun shafts, diffused through leaves and mist. The dark gaps
      // drift with the same wind, simulating canopy shadows crossing the light.
      for(let i=0;i<4;i++){
        const shift=wind*.008+i*.014;
        const xEnd=origin.x+.22+i*.075+shift,yEnd=.43+i*.025;
        const ray=ctx.createLinearGradient(origin.x,origin.y,xEnd,yEnd);
        ray.addColorStop(0,'rgba(255,229,172,0.045)');
        ray.addColorStop(.38,'rgba(255,225,163,0.045)');
        ray.addColorStop(1,'rgba(255,224,160,0)');
        ctx.fillStyle=ray;ctx.beginPath();
        ctx.moveTo(origin.x+i*.006,origin.y);
        ctx.lineTo(origin.x+i*.009+.011,origin.y+.013);
        ctx.lineTo(xEnd+.025,yEnd);
        ctx.lineTo(xEnd-.024,yEnd);
        ctx.closePath();ctx.fill();
      }
      // Soft occluders from the moving canopy; only a very small variation
      // in the original rays, so the effect remains unobtrusive.
      for(let i=0;i<3;i++){
        const sx=origin.x+.012+i*.013+wind*.007;
        const ex=sx+.20+i*.068+wind*.025,ey=.36+i*.055;
        const shade=ctx.createLinearGradient(sx,0,ex,ey);
        shade.addColorStop(0,'rgba(15,30,18,0.055)');
        shade.addColorStop(.4,'rgba(15,30,18,0.04)');
        shade.addColorStop(1,'rgba(15,30,18,0)');
        ctx.fillStyle=shade;ctx.beginPath();ctx.moveTo(sx-.006,.03);
        ctx.lineTo(sx+.006,.024);ctx.lineTo(ex+.018,ey);ctx.lineTo(ex-.013,ey);ctx.closePath();ctx.fill();
      }
      // Very restrained heat shimmer and flame flicker. Layer the moving
      // wisps into the photographic fire rather than drawing cartoon fire.
      const pulse=.72+.18*Math.sin(t*7.2)+.08*Math.sin(t*11.1);
      const glow=ctx.createRadialGradient(fire.x,fire.y-.035,0,fire.x,fire.y-.035,.103);
      glow.addColorStop(0,`rgba(255,147,48,${.12*pulse})`);
      glow.addColorStop(.4,`rgba(255,131,34,${.06*pulse})`);
      glow.addColorStop(1,'rgba(255,120,22,0)');
      ctx.fillStyle=glow;ctx.fillRect(fire.x-.12,fire.y-.16,.24,.25);
      for(let i=0;i<9;i++){
        const age=(t*(.56+(i%3)*.14)+i*.37)%1;
        const x=fire.x+Math.sin(i*19.1)*.010+wind*.011*age+Math.sin(t*4.5+i)*.004*age;
        const y=fire.y-.013-age*(mobile?.084:.105);
        const radius=.015*(1-age)+.004;
        const flame=ctx.createRadialGradient(x,y,0,x,y,radius);
        const alpha=Math.sin(age*Math.PI)*.13;
        flame.addColorStop(0,`rgba(255,205,100,${alpha})`);flame.addColorStop(1,'rgba(255,125,18,0)');
        ctx.fillStyle=flame;ctx.fillRect(x-radius,y-radius,radius*2,radius*2);
      }
      // Cooling sparks follow buoyant paths and gradually move with the wind.
      for(const p of particles){
        const age=(t/p.life+p.phase)%1;
        const x=fire.x+p.spread*.015+wind*age*.026+p.drift*age*.023;
        const y=fire.y-.025-age*(.13+.04*p.brightness);
        const opacity=Math.sin(Math.PI*age)*.72*p.brightness;
        const r=(.0011+.0012*p.brightness)*(1-age*.65);
        ctx.beginPath();ctx.fillStyle=`rgba(255,214,135,${opacity})`;
        ctx.ellipse(x,y,r,r*width/height,0,0,2*Math.PI);ctx.fill();
      }
    }
    const tick=(now:number)=>{
      if(stopped)return;
      if(now-last>=34){render(now/1000);last=now;}
      if(!still&&!query.matches&&!document.hidden)raf=requestAnimationFrame(tick);
    };
    const refresh=()=>{
      cancelAnimationFrame(raf);
      if(still||query.matches||document.hidden){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,width,height);}
      else{last=0;raf=requestAnimationFrame(tick);}
    };
    query.addEventListener('change',refresh);document.addEventListener('visibilitychange',refresh);
    refresh();
    return()=>{stopped=true;cancelAnimationFrame(raf);resize.disconnect();query.removeEventListener('change',refresh);document.removeEventListener('visibilitychange',refresh);};
  },[still,raised]);
  return <canvas className="forest-atmosphere" ref={canvas} aria-hidden="true"/>;
}
