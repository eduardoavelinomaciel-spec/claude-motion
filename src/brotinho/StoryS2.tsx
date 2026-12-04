import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Grain, Mask} from '../components/primitives';
import {BASE, blinkAt, Heart, POP, useFonts} from './BrotinhoR01';
import {Face, Mom} from './Mom';
import {ChairBack, ChairFront, Plant, Room} from './Scene';
import {C, clamp, easeIn, easeInOut, easeOut, F, lerp, prog, sp, win} from './util';
import timeline from '../../timelines/brotinho-s2.json';

export const S2 = timeline;
const FPS = S2.fps;

// Story layout: the room is scaled down and lifted so the bottom of the frame stays free for the
// interactive sticker (slider, poll) that is added in the Instagram app.
export const K = 0.72;
export const DY = 140;
const FLOOR_Y = Math.round(1640 * K + DY);

export const Wall: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.bgLight} 0%, ${C.bg} 60%)`}} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <defs>
        <pattern id="paperS" width={86} height={86} patternUnits="userSpaceOnUse">
          <path d="M22 22 q7 -10 14 0 q-7 10 -14 0 z" fill={C.sage} opacity={0.22} />
          <circle cx={65} cy={65} r={3.6} fill={C.bgDeep} opacity={0.55} />
        </pattern>
      </defs>
      <rect width={1080} height={FLOOR_Y} fill="url(#paperS)" />
      <rect x={0} y={FLOOR_Y} width={1080} height={1920 - FLOOR_Y} fill={C.wood} />
      {[44, 94, 152, 230, 330, 450].map((d, i) => (
        <path key={d} d={`M0 ${FLOOR_Y + d} L1080 ${FLOOR_Y + d}`} stroke={C.woodLine} strokeWidth={3} opacity={0.55 - i * 0.05} />
      ))}
      <rect x={0} y={FLOOR_Y - 4} width={1080} height={9} fill={C.bgDeep} />
    </svg>
  </AbsoluteFill>
);

/** The room, chair, plant and the mother, scaled for Stories. */
export const StorySet: React.FC<{t: number; f: Face; blink: number; day: number; gloom: number; stars: number; warm?: number; grow?: number}> = ({
  t, f, blink, day, gloom, stars, warm = 0.3, grow = 0,
}) => {
  const rock = Math.sin(t * 1.5) * 1.1 * (1 - 0.5 * f.babyFuss) + f.babyFuss * Math.sin(t * 13) * 0.4;
  const breathe = 1 + 0.008 * Math.sin(t * 2.2);
  return (
    <>
      <Wall />
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${DY}px) scale(${K})`, transformOrigin: '540px 0px'}}>
        <Room t={t} warm={warm} stars={stars} day={day} gloom={gloom} wall={false} />
        <Plant t={t} grow={grow} />
        <div style={{position: 'absolute', inset: 0, transform: `rotate(${rock}deg)`, transformOrigin: '540px 1770px'}}>
          <ChairBack />
          <div style={{position: 'absolute', left: 190, top: 823, width: 700, height: 817, transform: `scaleY(${breathe})`, transformOrigin: '50% 100%'}}>
            <Mom f={f} t={t} blink={blink} />
          </div>
          <ChairFront />
        </div>
      </div>
    </>
  );
};

const blend = (t: number, states: Array<[Partial<Face>, (t: number) => number]>): Face => {
  const f = {...BASE};
  for (const [s, w] of states) {
    const k = w(t);
    for (const key of Object.keys(s) as (keyof Face)[]) f[key] = lerp(f[key], s[key]!, k);
  }
  return f;
};

const STATES: Array<[Partial<Face>, (t: number) => number]> = [
  [{smile: 0.4, tired: 0.25}, () => 1],
  // "Tem dia leve."
  [{happy: 1, smile: 0.7, blush: 1, tired: 0, hug: 0.6}, (t) => win(t, S2.light.react, S2.heavy.in, 0.35, 0.3)],
  // "Tem dia que pesa."
  [{tired: 1, smile: -0.3, brow: -0.8, sweat: 0.8, babyAwake: 1, babyFuss: 1, happy: 0}, (t) => win(t, S2.heavy.react, S2.heavy.clear, 0.35, 0.45)],
  // "Arraste o emoji e me conta."
  [{smile: 0.6, tired: 0.15, open: 1.05, blush: 0.6}, (t) => prog(t, S2.cta.in - 0.1, S2.cta.in + 0.4, easeInOut)],
];

/** Cartoon weather beside and above her head: a sun for a light day, a rain cloud for a heavy one. */
const Weather: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const sun = sp(frame, S2.light.react + 0.1, POP) * (1 - prog(t, S2.heavy.in, S2.heavy.in + 0.3, easeIn));
  const cloud = sp(frame, S2.heavy.react, {damping: 13, stiffness: 160}) * (1 - prog(t, S2.heavy.clear, S2.heavy.clear + 0.35, easeIn));
  return (
    <>
      {sun > 0.001 ? (
        <svg width={190} height={190} viewBox="-60 -60 120 120" style={{position: 'absolute', left: 770, top: 620, transform: `scale(${sun})`, overflow: 'visible'}}>
          <g transform={`rotate(${t * 30})`}>
            {Array.from({length: 10}).map((_, i) => (
              <line key={i} x1={0} y1={-34} x2={0} y2={-50} stroke={C.sun} strokeWidth={8} strokeLinecap="round" transform={`rotate(${i * 36})`} />
            ))}
          </g>
          <circle r={27} fill={C.sun} />
          <path d="M-10 4 q10 9 20 0" stroke={C.brown} strokeWidth={4} fill="none" strokeLinecap="round" />
          <circle cx={-9} cy={-6} r={3.5} fill={C.brown} />
          <circle cx={9} cy={-6} r={3.5} fill={C.brown} />
        </svg>
      ) : null}
      {cloud > 0.001 ? (
        <svg width={340} height={230} viewBox="-170 -90 340 230" style={{position: 'absolute', left: 540 - 170, top: 600, transform: `scale(${cloud}) translateX(${Math.sin(t * 1.6) * 6}px)`, transformOrigin: '50% 40%', overflow: 'visible'}}>
          {Array.from({length: 9}).map((_, i) => {
            const x = -100 + i * 25;
            const y = 20 + ((t * 300 + i * 41) % 110);
            return <line key={i} x1={x} y1={y} x2={x - 5} y2={y + 18} stroke={C.rain} strokeWidth={6} strokeLinecap="round" opacity={0.95} />;
          })}
          <path d="M-120 20 q-40 0 -36 -36 q4 -34 44 -30 q12 -46 64 -40 q30 -34 76 -6 q50 -10 64 34 q40 4 34 42 q-4 36 -46 36 z" fill={C.cloudDark} />
          <path d="M-30 -6 q6 6 12 0 M18 -6 q6 6 12 0" stroke={C.brown} strokeWidth={4} fill="none" strokeLinecap="round" />
        </svg>
      ) : null}
    </>
  );
};

/** Small hand-drawn arrow pointing at the free space where the sticker goes. */
export const DownArrow: React.FC<{k: number; t: number; top: number}> = ({k, t, top}) => (
  <svg width={160} height={260} viewBox="0 0 160 260" style={{position: 'absolute', left: 858, top, transform: `translateY(${Math.sin(t * 4) * 8 * k}px)`, overflow: 'visible'}}>
    <path d="M96 10 C 150 80, 130 170, 44 226" stroke={C.brown} strokeWidth={11} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
    <path d="M34 190 L40 230 L80 226" stroke={C.brown} strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={clamp((k - 0.85) * 7)} />
  </svg>
);

export const StoryS2: React.FC = () => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const f = blend(t, STATES);
  const blink = f.happy > 0.6 ? 1 : blinkAt(t);
  const gloom = win(t, S2.heavy.in, S2.heavy.clear, 0.5, 0.9);

  const big: React.CSSProperties = {fontFamily: F.round, fontWeight: 600, fontSize: 96, lineHeight: 1.08, color: C.brown, letterSpacing: '-0.02em'};
  // question: readable on frame 0, docks to a pill when the answers start
  const askOut = prog(t, S2.ask.dock, S2.ask.dock + 0.4, easeIn);
  const pill = prog(t, S2.ask.dock + 0.3, S2.ask.dock + 0.75, easeOut) * (1 - prog(t, S2.cta.in - 0.2, S2.cta.in + 0.1, easeIn));
  const light = prog(t, S2.light.in, S2.light.in + 0.6, easeOut);
  const heavy = prog(t, S2.heavy.in, S2.heavy.in + 0.6, easeOut);
  const linesOut = prog(t, S2.cta.in - 0.25, S2.cta.in + 0.1, easeIn);
  const cta = [0, 0.12].map((d) => prog(t, S2.cta.in + d, S2.cta.in + d + 0.6, easeOut));
  const arrow = prog(t, S2.cta.arrow, S2.cta.arrow + 0.7, easeOut);
  const heart = sp(frame, S2.light.react + 0.2, POP) * (1 - prog(t, S2.heavy.in, S2.heavy.in + 0.25, easeIn));

  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      <StorySet t={t} f={f} blink={blink} day={1} gloom={gloom} stars={0} />

      {askOut < 1 ? (
        <div style={{position: 'absolute', left: 60, right: 60, top: 300, textAlign: 'center', ...big}}>
          <div><Mask k={1} out={askOut}>Como está o seu</Mask></div>
          <div><Mask k={1} out={clamp(askOut * 1.2 - 0.1)}>dia hoje, <span style={{color: C.sageDark}}>mamãe?</span></Mask></div>
        </div>
      ) : null}

      {pill > 0 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 262, display: 'flex', justifyContent: 'center', opacity: pill, transform: `translateY(${(1 - pill) * 20}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '14px 30px', borderRadius: 60, background: C.cream, fontFamily: F.round, fontWeight: 600, fontSize: 40, color: C.brownSoft}}>
            <Heart size={28} color={C.sage} />
            Como está o seu dia hoje?
          </div>
        </div>
      ) : null}

      {t > S2.light.in - 0.05 && linesOut < 1 ? (
        <div style={{position: 'absolute', left: 60, right: 60, top: 372, textAlign: 'center', ...big, fontSize: 92, opacity: 1 - linesOut}}>
          <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18}}>
            <Mask k={light}>Tem dia <span style={{color: C.sageDark}}>leve.</span></Mask>
            <Heart size={60} color={C.blush} style={{transform: `scale(${heart})`}} />
          </div>
          <div style={{opacity: t > S2.heavy.in - 0.05 ? 1 : 0}}>
            <Mask k={heavy}>Tem dia que <span style={{color: C.brownSoft}}>pesa.</span></Mask>
          </div>
        </div>
      ) : null}

      {t > S2.cta.in - 0.05 ? (
        <div style={{position: 'absolute', left: 60, right: 60, top: 330, textAlign: 'center', ...big}}>
          <div><Mask k={cta[0]}>Arraste o emoji</Mask></div>
          <div><Mask k={cta[1]}>e me <span style={{color: C.sageDark}}>conta.</span></Mask></div>
        </div>
      ) : null}
      <Weather t={t} frame={frame} />
      {/* the arrow sits beside the set and points down to the free floor */}
      <DownArrow k={arrow} t={t} top={1190} />
      <Grain frame={frame} opacity={0.05} />
    </AbsoluteFill>
  );
};

/** Story 2 of the day: plain text over the peach wall. */
export const StoryS2Text: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Wall />
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, ${C.bgLight} 0%, rgba(254,234,223,0) 60%)`}} />
      <div style={{position: 'absolute', left: 90, right: 90, top: 560, padding: '90px 60px 80px', borderRadius: 64, background: C.cream, boxShadow: `0 16px 0 ${C.bgDeep}`, textAlign: 'center'}}>
        <svg width={120} height={110} viewBox="-60 -100 120 110" style={{display: 'block', margin: '-150px auto 30px', overflow: 'visible'}}>
          <path d="M0 0 q-3 -40 8 -64" stroke={C.sageDark} strokeWidth={9} fill="none" strokeLinecap="round" />
          <path d="M8 -64 q-46 -22 -58 10 q32 16 58 -10 z" fill={C.sage} />
          <path d="M9 -64 q40 -32 62 -6 q-30 26 -62 6 z" fill={C.sageLight} />
        </svg>
        <div style={{fontFamily: F.round, fontWeight: 600, fontSize: 84, lineHeight: 1.12, color: C.brown, letterSpacing: '-0.015em'}}>
          Tem dia <span style={{color: C.sageDark}}>leve,</span>
          <br />
          tem dia que <span style={{color: C.brownSoft}}>pesa.</span>
        </div>
        <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, marginTop: 44, fontFamily: F.round, fontWeight: 600, fontSize: 96, color: C.sageDark}}>
          E tudo bem.
          <Heart size={70} color={C.blush} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1440, textAlign: 'center', fontFamily: F.round, fontWeight: 500, fontSize: 40, color: C.brownSoft}}>@brotinhodemae</div>
    </AbsoluteFill>
  );
};

/** Story 3 of the day: background for the poll "Você conseguiu dormir bem esta noite?". */
export const StoryS2Poll: React.FC = () => {
  useFonts();
  const f: Face = {...BASE, tired: 1, open: 0.9, smile: 0.15, brow: -0.3, blush: 0.3};
  const big: React.CSSProperties = {fontFamily: F.round, fontWeight: 600, fontSize: 92, lineHeight: 1.08, color: C.brown, letterSpacing: '-0.02em'};
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <StorySet t={0.4} f={f} blink={1} day={0} gloom={0} stars={1} warm={0.8} />
      <div style={{position: 'absolute', left: 60, right: 60, top: 300, textAlign: 'center', ...big}}>
        <div style={{fontSize: 48, fontWeight: 500, color: C.brownSoft, marginBottom: 14}}>Pergunta rápida:</div>
        <div>E a noite de</div>
        <div>ontem, <span style={{color: C.sageDark}}>mamãe?</span></div>
      </div>
      <svg width={220} height={200} viewBox="-110 -100 220 200" style={{position: 'absolute', left: 750, top: 590, overflow: 'visible'}}>
        <path d="M-6 -56 a56 56 0 1 0 52 80 a46 46 0 1 1 -52 -80 z" fill={C.sun} />
        <circle cx={-18} cy={-8} r={4} fill={C.brown} opacity={0.0} />
        <path d="M2 8 q8 6 16 0" stroke={C.brown} strokeWidth={4} fill="none" strokeLinecap="round" transform="translate(-14 0)" />
        {[[-80, -60, 1], [70, -70, 0.8], [80, 40, 0.7]].map(([x, y, k], i) => (
          <path key={i} d="M0 -14 L3.5 -3.5 L14 0 L3.5 3.5 L0 14 L-3.5 3.5 L-14 0 L-3.5 -3.5 Z" fill={C.cream} transform={`translate(${x} ${y}) scale(${k})`} />
        ))}
      </svg>
      <div style={{position: 'absolute', left: 250, top: 930, fontFamily: F.round, fontWeight: 600, fontSize: 52, color: C.brownSoft, transform: 'rotate(-12deg)', lineHeight: 0.9}}>
        <div style={{marginLeft: 40, fontSize: 40}}>z</div>
        <div style={{marginLeft: 10}}>z</div>
      </div>
      <DownArrow k={1} t={0} top={1190} />
    </AbsoluteFill>
  );
};
