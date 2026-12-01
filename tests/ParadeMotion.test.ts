import {describe,expect,it} from 'vitest';
import {paradePose} from '../src/game/systems/ParadeMotion';

describe('completion parade',()=>{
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
});
