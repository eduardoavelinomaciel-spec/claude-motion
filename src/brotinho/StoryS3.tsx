import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Grain, Mask} from '../components/primitives';
import {BASE, blinkAt, Heart, POP, useFonts} from './BrotinhoR01';
import {Face} from './Mom';
import {DownArrow, StorySet} from './StoryS2';
import {C, clamp, easeIn, easeInOut, easeOut, F, lerp, prog, sp, win} from './util';
import timeline from '../../timelines/brotinho-s3.json';

export const S3 = timeline;
const FPS = S3.fps;

const blend = (t: number, states: Array<[Partial<Face>, (t: number) => number]>): Face => {
  const f = {...BASE};
  for (const [s, w] of states) {
    const k = w(t);
    for (const key of Object.keys(s) as (keyof Face)[]) f[key] = lerp(f[key], s[key]!, k);
  }
  return f;
};

const STATES: Array<[Partial<Face>, (t: number) => number]> = [
  [{smile: 0.4, tired: 0.3}, () => 1],
  // "Já bebeu água hoje?": eyebrows up, a little guilty
  [{open: 1.12, brow: 0.8, smile: 0.1, tired: 0.2, babyAwake: 0.6}, (t) => win(t, S3.water.react, S3.water.sip, 0.3, 0.3)],
  // ...the glass fills and she smiles
  [{smile: 0.8, blush: 0.8, tired: 0.1, brow: 0.3}, (t) => win(t, S3.water.sip, S3.pause.in, 0.35, 0.3)],
  // "Dois minutos de pausa também contam.": eyes closed, breathing out
  [{happy: 1, smile: 0.6, blush: 0.9, tired: 0, hug: 0.6, babyAwake: 0}, (t) => win(t, S3.pause.react, S3.cta.in, 0.4, 0.35)],
  // "Toque na enquete e me conta."
  [{smile: 0.65, tired: 0.1, open: 1.05, blush: 0.6}, (t) => prog(t, S3.cta.in - 0.1, S3.cta.in + 0.4, easeInOut)],
];

/** A glass of water with a smiling face; `level` 0..1 is how full it is. */
const Glass: React.FC<{level: number; t: number; style?: React.CSSProperties}> = ({level, t, style}) => {
  const top = 70 - level * 110;
  const wave = Math.sin(t * 5) * 4;
  return (
    <svg width={200} height={230} viewBox="-60 -70 120 140" style={{overflow: 'visible', ...style}}>
      <defs>
        <clipPath id="glassIn">
          <path d="M-40 -48 L-32 60 q2 8 10 8 h44 q8 0 10 -8 L40 -48 z" />
        </clipPath>
      </defs>
      <g clipPath="url(#glassIn)">
        <path d={`M-50 ${top} q25 ${wave} 50 0 t50 0 V80 H-50 z`} fill={C.sky} />
        <path d={`M-50 ${top} q25 ${wave} 50 0 t50 0`} stroke={C.white} strokeWidth={4} fill="none" opacity={0.8} />
      </g>
      <path d="M-40 -48 L-32 60 q2 8 10 8 h44 q8 0 10 -8 L40 -48" stroke={C.brown} strokeWidth={5} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M-26 -36 L-21 40" stroke={C.white} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
      <circle cx={-10} cy={20} r={3.5} fill={C.brown} />
      <circle cx={10} cy={20} r={3.5} fill={C.brown} />
      <path d="M-8 30 q8 7 16 0" stroke={C.brown} strokeWidth={4} fill="none" strokeLinecap="round" />
    </svg>
  );
};

/** A two-minute timer: the sage arc fills as she takes the pause. */
const Timer: React.FC<{k: number; fill: number; t: number}> = ({k, fill, t}) => (
  <div style={{position: 'absolute', left: 90, top: 600, transform: `scale(${k}) rotate(${-6 + Math.sin(t * 2) * 2}deg)`, opacity: clamp(k * 3)}}>
    <svg width={230} height={230} viewBox="-60 -60 120 120" style={{overflow: 'visible'}}>
      <rect x={-8} y={-60} width={16} height={10} rx={3} fill={C.brown} />
      <circle r={46} fill={C.cream} stroke={C.brown} strokeWidth={5} />
      <circle r={36} fill="none" stroke={C.sageLight} strokeWidth={10} opacity={0.5} />
      <circle r={36} fill="none" stroke={C.sage} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - fill} transform="rotate(-90)" />
      <text y={9} textAnchor="middle" fontFamily={F.round} fontWeight={600} fontSize={26} fill={C.brown}>2 min</text>
    </svg>
  </div>
);

export const StoryS3: React.FC = () => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const f = blend(t, STATES);
  const blink = f.happy > 0.6 ? 1 : blinkAt(t);

  const big: React.CSSProperties = {fontFamily: F.round, fontWeight: 600, fontSize: 96, lineHeight: 1.08, color: C.brown, letterSpacing: '-0.02em'};
  // opening line: readable on frame 0, docks to a pill when the reminders start
  const askOut = prog(t, S3.ask.dock, S3.ask.dock + 0.4, easeIn);
  const pill = prog(t, S3.ask.dock + 0.3, S3.ask.dock + 0.75, easeOut) * (1 - prog(t, S3.cta.in - 0.2, S3.cta.in + 0.1, easeIn));
  const water = prog(t, S3.water.in, S3.water.in + 0.6, easeOut);
  const waterOut = prog(t, S3.pause.in - 0.25, S3.pause.in + 0.05, easeIn);
  const pause = [0, 0.12, 0.24].map((d) => prog(t, S3.pause.in + d, S3.pause.in + d + 0.6, easeOut));
  const pauseOut = prog(t, S3.cta.in - 0.25, S3.cta.in + 0.1, easeIn);
  const cta = [0.15, 0.27].map((d) => prog(t, S3.cta.in + d, S3.cta.in + d + 0.6, easeOut));
  const arrow = prog(t, S3.cta.arrow, S3.cta.arrow + 0.7, easeOut);

  const glass = sp(frame, S3.water.react, POP) * (1 - prog(t, S3.pause.in, S3.pause.in + 0.3, easeIn));
  const level = 0.15 + 0.75 * prog(t, S3.water.sip, S3.water.sip + 0.8, easeInOut);
  const check = sp(frame, S3.water.sip + 0.8, {damping: 8, stiffness: 200}) * (1 - prog(t, S3.pause.in, S3.pause.in + 0.25, easeIn));
  const timer = sp(frame, S3.pause.react, POP) * (1 - prog(t, S3.cta.in - 0.1, S3.cta.in + 0.2, easeIn));
  const fill = prog(t, S3.pause.fill[0], S3.pause.fill[1], easeInOut);
  const done = sp(frame, S3.pause.fill[1], {damping: 8, stiffness: 200}) * (1 - prog(t, S3.cta.in - 0.1, S3.cta.in + 0.2, easeIn));

  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      <StorySet t={t} f={f} blink={blink} day={1} gloom={0} stars={0} grow={prog(t, S3.pause.react, S3.pause.react + 1.6, easeOut)} />

      {askOut < 1 ? (
        <div style={{position: 'absolute', left: 60, right: 60, top: 300, textAlign: 'center', ...big}}>
          <div><Mask k={1} out={askOut}>Lembrete rápido</Mask></div>
          <div><Mask k={1} out={clamp(askOut * 1.2 - 0.1)}>da <span style={{color: C.sageDark}}>mamãe:</span></Mask></div>
        </div>
      ) : null}

      {pill > 0 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 262, display: 'flex', justifyContent: 'center', opacity: pill, transform: `translateY(${(1 - pill) * 20}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '14px 30px', borderRadius: 60, background: C.cream, fontFamily: F.round, fontWeight: 600, fontSize: 40, color: C.brownSoft}}>
            <Heart size={28} color={C.sage} />
            Lembrete rápido da mamãe
          </div>
        </div>
      ) : null}

      {t > S3.water.in - 0.05 && waterOut < 1 ? (
        <div style={{position: 'absolute', left: 60, right: 60, top: 380, textAlign: 'center', ...big, opacity: 1 - waterOut}}>
          <div><Mask k={water}>Já bebeu <span style={{color: C.sageDark}}>água</span></Mask></div>
          <div><Mask k={prog(t, S3.water.in + 0.12, S3.water.in + 0.72, easeOut)}>hoje?</Mask></div>
        </div>
      ) : null}

      {t > S3.pause.in - 0.05 && pauseOut < 1 ? (
        <div style={{position: 'absolute', left: 60, right: 60, top: 372, textAlign: 'center', ...big, fontSize: 84, opacity: 1 - pauseOut}}>
          <div><Mask k={pause[0]}>Dois minutos de</Mask></div>
          <div><Mask k={pause[1]}>pausa também</Mask></div>
          <div><Mask k={pause[2]} style={{color: C.sageDark}}>contam.</Mask></div>
        </div>
      ) : null}

      {t > S3.cta.in - 0.05 ? (
        <div style={{position: 'absolute', left: 60, right: 60, top: 330, textAlign: 'center', ...big}}>
          <div><Mask k={cta[0]}>Toque na enquete</Mask></div>
          <div><Mask k={cta[1]}>e me <span style={{color: C.sageDark}}>conta.</span></Mask></div>
        </div>
      ) : null}

      {glass > 0.001 ? (
        <div style={{position: 'absolute', left: 760, top: 640, transform: `scale(${glass}) rotate(${8 + Math.sin(t * 3) * 3}deg)`}}>
          <Glass level={level} t={t} />
          <svg width={90} height={90} viewBox="-30 -30 60 60" style={{position: 'absolute', left: 140, top: -20, transform: `scale(${check})`}}>
            <circle r={26} fill={C.sage} />
            <path d="M-11 0 l7 8 l14 -16" stroke={C.cream} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      ) : null}
      {timer > 0.001 ? <Timer k={timer} fill={fill} t={t} /> : null}
      {done > 0.001 ? <Heart size={80} color={C.blush} style={{position: 'absolute', left: 250, top: 600, transform: `scale(${done})`}} /> : null}

      <DownArrow k={arrow} t={t} top={1190} />
      <Grain frame={frame} opacity={0.05} />
    </AbsoluteFill>
  );
};

/** Background for the poll "Já bebeu água hoje?" (Já / Vou beber agora). */
export const StoryS3Poll: React.FC = () => {
  useFonts();
  const f: Face = {...BASE, smile: 0.6, tired: 0.15, open: 1.05, brow: 0.4, blush: 0.6};
  const big: React.CSSProperties = {fontFamily: F.round, fontWeight: 600, fontSize: 92, lineHeight: 1.08, color: C.brown, letterSpacing: '-0.02em'};
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <StorySet t={0.4} f={f} blink={1} day={1} gloom={0} stars={0} />
      <div style={{position: 'absolute', left: 60, right: 60, top: 300, textAlign: 'center', ...big}}>
        <div style={{fontSize: 48, fontWeight: 500, color: C.brownSoft, marginBottom: 14}}>Lembrete rápido:</div>
        <div>Já bebeu <span style={{color: C.sageDark}}>água</span></div>
        <div>hoje, mamãe?</div>
      </div>
      <div style={{position: 'absolute', left: 760, top: 640, transform: 'rotate(8deg)'}}>
        <Glass level={0.6} t={0} />
      </div>
      <DownArrow k={1} t={0} top={1190} />
    </AbsoluteFill>
  );
};
