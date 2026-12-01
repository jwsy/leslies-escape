import {describe,expect,it} from 'vitest';
import {paradePose,paradeSpriteFrame,showFinalParade} from '../src/game/systems/ParadeMotion';
import atlas from '../src/game/characters/leslieFrames.json';

describe('completion parade',()=>{
  it('reserves the running flock parade for finishing the final chapter',()=>{
    expect(showFinalParade(1)).toBe(false);
    expect(showFinalParade(2)).toBe(false);
    expect(showFinalParade(3)).toBe(true);
  });
  it('runs right, turns around at the edge, and returns left',()=>{
    expect(paradePose(0)).toEqual({xPercent:9,facing:1});
    expect(paradePose(1800)).toEqual({xPercent:50,facing:1});
    expect(paradePose(3600)).toEqual({xPercent:91,facing:-1});
    expect(paradePose(5400)).toEqual({xPercent:50,facing:-1});
  });
  it('loops into another rightward run after the round trip',()=>{
    expect(paradePose(7200)).toEqual({xPercent:9,facing:1});
    expect(paradePose(8100).facing).toBe(1);
  });
  it('composes Leslie’s separate happy face over every body-only run frame',()=>{
    for(let i=0;i<atlas.poses.run.length;i++){
      const frame=paradeSpriteFrame(i);
      expect(frame.bodyFrame).toBe(atlas.poses.run[i]!.frame);
      expect(frame.headFrame).toBe(atlas.heads.happy);
    }
  });
});
