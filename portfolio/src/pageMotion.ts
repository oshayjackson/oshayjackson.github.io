export const clamp = (p:number) => Math.max(0,Math.min(1,p));

/** Convert horizontal travel into the angular progress of a bound sheet. */
export function dragAngle(fraction:number) {
  return Math.acos(1-2*clamp(fraction))/Math.PI;
}

export type TurnMotion = {
  mode:'auto'|'drag'|'settle';
  progress:number;
  target:0|1;
  velocity:number;
};

/** A deliberate long drag or a short, quick swipe turns the page. */
export function shouldCommit(distance:number,width:number,velocity:number) {
  const fraction=clamp(distance/Math.max(1,width));
  return fraction>=.47 || (distance>=46 && fraction>=.10 && velocity>=.30);
}

/** critically damped spring with bounded normalized travel */
export function stepSpring(m:TurnMotion,dt:number) {
  dt=Math.max(0,Math.min(.032,dt));
  m.velocity+=(155*(m.target-m.progress)-25*m.velocity)*dt;
  m.progress=clamp(m.progress+m.velocity*dt);
  if(Math.abs(m.target-m.progress)<.004&&Math.abs(m.velocity)<.08){
    m.progress=m.target;m.velocity=0;return true;
  }
  return false;
}

/** Each number represents the same physical leaf on desktop and mobile. */
export const spreadFor=(leaf:number)=>Math.ceil(leaf/2);
export const sideFor=(leaf:number):'left'|'right'=>leaf%2===0?'right':'left';
export const jumpLeaf=(spread:number,compact:boolean)=>spread<=0?0:spread===1&&compact?2:spread*2-1;
export function stepLeaf(leaf:number,direction:1|-1,compact:boolean,maxLeaf:number):number|null {
  if(leaf===0)return direction===1?jumpLeaf(1,compact):null;
  if(compact){
    if(leaf===2&&direction===-1)return 0; // start on the actual contents list
    const next=leaf+direction;
    return next>=0&&next<=maxLeaf?next:null;
  }
  const spread=spreadFor(leaf)+direction;
  return spread>=0&&spread<=spreadFor(maxLeaf)?jumpLeaf(spread,false):null;
}
