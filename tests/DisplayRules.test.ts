import {describe,it,expect} from 'vitest';
import {fitGameViewport} from '../src/game/systems/DisplayRules';

describe('rotated game viewport fitting',()=>{
 it.each([[1280,589],[589,1280],[1194,834],[834,1194]])('fits the complete 16:9 game inside a %i × %i viewport', (width,height)=>{
  const fit=fitGameViewport(width,height);
  expect(fit.left).toBeGreaterThanOrEqual(0);
  expect(fit.top).toBeGreaterThanOrEqual(0);
  expect(fit.left+fit.width).toBeLessThanOrEqual(width+1e-8);
  expect(fit.top+fit.height).toBeLessThanOrEqual(height+1e-8);
  expect(fit.width/fit.height).toBeCloseTo(16/9);
 });
 it('returns to the same scale and framing after portrait-to-landscape rotation',()=>{
  const before=fitGameViewport(1280,589);
  const portrait=fitGameViewport(589,1280);
  const after=fitGameViewport(1280,589);
  expect(portrait.width).toBeLessThan(before.width);
  expect(portrait.height).toBeLessThan(before.height);
  expect(after).toEqual(before);
 });
});
