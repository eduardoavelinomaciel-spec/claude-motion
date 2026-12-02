import {SpringConfig} from 'remotion';
import {easeIn, easeInOut, easeOut, prog as prog0, sp as sp0} from '../../lib';
import {FPS} from './theme';

export * from './theme';
export {easeIn, easeInOut, easeOut};

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const prog = prog0;
/** Spring 0→1 starting at `startSec`, on this video's frame rate. */
export const sp = (frame: number, startSec: number, config: Partial<SpringConfig> = {}) =>
  sp0(frame, startSec, config, FPS);
/** 1 while inside [a, b], with eased edges `ein` / `eout` seconds long. */
export const win = (t: number, a: number, b: number, ein = 0.3, eout = 0.25) =>
  prog(t, a, a + ein, easeOut) * (1 - prog(t, b, b + eout, easeIn));
