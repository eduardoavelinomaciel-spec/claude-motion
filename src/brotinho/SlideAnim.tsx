import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {BASE, Heart, useFonts} from './BrotinhoR01';
import {Face, Mom, MaeContext, type Mae} from './Mom';
import {Paper} from './Stills';
import {C, F, easeInOut, easeOut, lerp, prog, win} from './util';

// Animated carousel cover (slide 1), 1080×1350. A seamless loop: frame 0 equals the last frame and shows the
// whole design, because Instagram uses the first frame as the grid thumbnail.
export const LOOP = 6;

const PENSA: Partial<Face> = {tired: 0.6, smile: 0.2, brow: -0.3, blush: 0.6};
const CURIOSA: Partial<Face> = {tired: 0.15, smile: 0.65, brow: 0.45, blush: 0.9, open: 1.08};
const BLINKS = [0.9, 3.9, 5.2];
const blink = (t: number) => {
  for (const b of BLINKS) if (t >= b && t < b + 0.16) return 1 - Math.sin(((t - b) / 0.16) * Math.PI);
  return 1;
};
const faceAt = (t: number): Face => {
  const f: Face = {...BASE, ...PENSA};
  const k = prog(t, 1.4, 1.9, easeInOut) * (1 - prog(t, 4.9, 5.5, easeInOut));
  for (const key of Object.keys(CURIOSA) as (keyof Face)[]) f[key] = lerp(f[key], CURIOSA[key]!, k);
  return f;
};

const HEARTS = [{x: 300, at: 2.0, s: 64}, {x: 790, at: 2.3, s: 54}, {x: 220, at: 2.75, s: 46}, {x: 860, at: 3.1, s: 60}, {x: 540, at: 3.5, s: 42}];

export const SlideCapaAnim: React.FC<{total: number; lines: string[]; accent?: number; mae?: Mae}> = ({total, lines, accent, mae = 'morena'}) => {
  useFonts();
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const breathe = 1 + 0.012 * Math.sin((t / 3) * Math.PI * 2);
  // accent line: a small lift and a drawn underline while the mom brightens
  const lift = win(t, 1.2, 4.9, 0.5, 0.6);
  const draw = prog(t, 1.35, 2.0, easeOut) * (1 - prog(t, 4.8, 5.4, easeInOut));
  const nudge = Math.max(0, Math.sin(((t - 1) / 1.5) * Math.PI * 2)) * prog(t, 1, 1.3) * (1 - prog(t, 5.2, 5.6));
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 40%, ${C.bgLight} 0%, ${C.bg} 75%)`}}>
      <Paper h={1350} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 64, display: 'flex', justifyContent: 'center'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '12px 28px', borderRadius: 60, background: C.cream, fontFamily: F.round, fontWeight: 600, fontSize: 34, color: C.brownSoft}}>
          <div style={{transform: `scale(${1 + 0.18 * win(t, 2.0, 2.3, 0.15, 0.3)})`}}><Heart size={26} color={C.sage} /></div>
          Brotinho de Mãe
        </div>
      </div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 200, textAlign: 'center', fontFamily: F.round, fontWeight: 600, fontSize: 84, lineHeight: 1.14, letterSpacing: '-0.015em'}}>
        {lines.map((l, i) => i === accent ? (
          <div key={i} style={{color: C.sageDark, position: 'relative', display: 'inline-block', transform: `translateY(${-8 * lift}px) scale(${1 + 0.05 * lift})`}}>
            {l}
            <svg width={560} height={30} viewBox="0 0 560 30" style={{position: 'absolute', left: '50%', marginLeft: -280, bottom: -22, overflow: 'visible'}}>
              <path d="M8 18 q140 -14 272 -4 q140 10 272 -6" stroke={C.sage} strokeWidth={9} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} opacity={draw > 0.001 ? 1 : 0} />
            </svg>
          </div>
        ) : <div key={i} style={{color: C.brown}}>{l}</div>)}
      </div>
      <div style={{position: 'absolute', left: 540 - 300, top: 700, width: 600, height: 600, borderRadius: 300, overflow: 'hidden', transform: `scale(${breathe})`, background: `radial-gradient(circle at 50% 42%, ${C.cream} 0%, ${C.halo} 80%)`}}>
        <div style={{position: 'absolute', left: 300 - 270, top: 70, width: 540, height: 630}}>
          <MaeContext.Provider value={mae}><Mom f={faceAt(t)} t={t} blink={blink(t)} /></MaeContext.Provider>
        </div>
      </div>
      {HEARTS.map((h, i) => {
        const k = prog(t, h.at, h.at + 1.8);
        if (k <= 0 || k >= 1) return null;
        return (
          <div key={i} style={{position: 'absolute', left: h.x - h.s / 2, top: 820 - 220 * easeOut(k), opacity: Math.sin(k * Math.PI), transform: `rotate(${(i % 2 ? 1 : -1) * 10 * k}deg)`}}>
            <Heart size={h.s} color={i % 2 ? C.blush : C.sage} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 70, right: 70, bottom: 56, display: 'flex', justifyContent: 'space-between', fontFamily: F.round, fontWeight: 600, fontSize: 34, color: C.brownSoft}}>
        <span>1/{total}</span>
        <span style={{transform: `translateX(${14 * nudge}px)`}}>arraste →</span>
      </div>
    </AbsoluteFill>
  );
};
