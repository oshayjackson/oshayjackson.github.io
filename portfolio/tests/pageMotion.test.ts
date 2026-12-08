import test from 'node:test';
import assert from 'node:assert/strict';
import {dragAngle,shouldCommit,stepSpring,type TurnMotion} from '../src/pageMotion.ts';

test('normalized drag responds smoothly and reversibly to position',()=>{
  assert.equal(dragAngle(0),0);
  assert.equal(dragAngle(.5),.5);
  assert.equal(dragAngle(1),1);
  assert.equal(dragAngle(-1),0);
  assert.equal(dragAngle(2),1);
  for(let i=1;i<101;i++)assert.ok(dragAngle(i/100)>dragAngle((i-1)/100));
});
test('peeking and reversing do not commit a short release',()=>{
  assert.equal(shouldCommit(25,400,4),false);
  assert.equal(shouldCommit(130,400,0),false);
  assert.equal(shouldCommit(130,400,-2),false);
});
test('long drags and quick swipes commit',()=>{
  assert.equal(shouldCommit(210,400,0),true);
  assert.equal(shouldCommit(62,400,.52),true);
  assert.equal(shouldCommit(62,400,.10),false);
});
test('spring settles to exactly either destination without crossing endpoints',()=>{
  for(const target of [0,1] as const)for(const progress of [0,.01,.25,.5,.8,.99,1])for(const velocity of [-2,0,2]){
    const m:TurnMotion={mode:'settle',progress,target,velocity};
    let settled=false;
    for(let i=0;i<360&&!settled;i++){settled=stepSpring(m,1/60);assert.ok(m.progress>=0&&m.progress<=1);}
    assert.ok(settled,`failed to settle to ${target} from ${progress} at velocity ${velocity}`);
    assert.equal(m.progress,target);
    assert.equal(m.velocity,0);
  }
});
test('a stalled frame is clamped to prevent explosive movement',()=>{
  const m:TurnMotion={mode:'settle',progress:.6,target:1,velocity:0};
  stepSpring(m,5);assert.ok(m.progress>.6&&m.progress<1);
});
