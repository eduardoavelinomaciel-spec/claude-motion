import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Grain, Mask} from '../components/primitives';
import {BASE, blinkAt, Heart, POP, useFonts} from './BrotinhoR01';
import {Face, Mom} from './Mom';
import {ChairBack, ChairFront, growAt, Plant, Room} from './Scene';
import {C, clamp, easeIn, easeInOut, easeOut, F, lerp, prog, rand, sp, win} from './util';
import timeline from '../../timelines/brotinho-r02.json';

export const R2 = timeline;
const TL = R2;
const FPS = TL.fps;

// ---------- face states, one reaction per screen ----------
const STATES: Array<[Partial<Face>, (t: number) => number]> = [
  // "cansada e emocionada ao mesmo tempo": heavy lids, a teary smile, blushing
  [{tired: 0.9, open: 0.9, smile: 0.45, brow: -0.55, blush: 1}, (t) => win(t, TL.s1.react, TL.s1.out + 0.1, 0.35, 0.3)],
  // "mamadas, fraldas e cochilos": dizzy from the loop, the baby wide awake
  [{open: 1.12, tired: 0.4, smile: 0.05, brow: 0.6, sweat: 0.8, babyAwake: 1, babyFuss: 0.5}, (t) => win(t, TL.s2.react, TL.s2.out + 0.1, 0.3, 0.3)],
  // "nenhum dia é igual ao outro": surprised by the weather changing
  [{open: 1.18, tired: 0.2, smile: 0.3, brow: 0.9, babyAwake: 1}, (t) => win(t, TL.s3.react, TL.s3.out + 0.1, 0.3, 0.3)],
  // "ninguém nasce sabendo": unsure, the baby fussing...
  [{tired: 0.5, smile: -0.15, brow: -0.6, babyAwake: 1, babyFuss: 1}, (t) => win(t, TL.s4.react, TL.s4.learn, 0.3, 0.3)],
  // ...then "todo mundo está aprendendo": she gets it, the baby calms
  [{tired: 0.1, smile: 0.85, brow: 0.5, blush: 0.7, babyAwake: 0.6, babyFuss: 0, open: 1.05}, (t) => win(t, TL.s4.learn + 0.05, TL.s4.out + 0.1, 0.3, 0.3)],
  // "você está indo bem, mamãe."
  [{happy: 1, tired: 0, smile: 0.7, brow: 0.3, blush: 1, hug: 1, babyAwake: 0, babyFuss: 0}, (t) => prog(t, TL.turn.calm + 0.1, TL.turn.words[4] + 0.2, easeInOut)],
];

const faceAt = (t: number): Face => {
  const f = {...BASE};
  for (const [s, w] of STATES) {
    const k = w(t);
    for (const key of Object.keys(s) as (keyof Face)[]) f[key] = lerp(f[key], s[key]!, k);
  }
  return f;
};

// ---------- text ----------
const HookTitle: React.FC<{t: number}> = ({t}) => {
  const out = prog(t, TL.hook.dock, TL.hook.dock + 0.4, easeIn);
  if (out >= 1) return null;
  const lines = [
    <>Coisas que ninguém</>,
    <>avisa sobre as</>,
    <><span style={{color: C.sageDark}}>primeiras semanas:</span></>,
  ];
  const under = prog(t, TL.hook.lines[2] + 0.5, TL.hook.lines[2] + 1.1, easeOut);
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 320, textAlign: 'center', fontFamily: F.round, fontWeight: 600, fontSize: 92, lineHeight: 1.12, color: C.brown, letterSpacing: '-0.015em'}}>
      {lines.map((l, i) => {
        // frame 0 is the feed thumbnail: the title is already readable, it only settles
        const settle = 1 - prog(t, TL.hook.lines[i] - 0.12, TL.hook.lines[i] + 0.6, easeOut);
        return (
          <div key={i} style={{position: 'relative', transform: `translateY(${settle * 26}px)`}}>
            <Mask k={1} out={clamp(out * 1.3 - i * 0.1)}>{l}</Mask>
          </div>
        );
      })}
      <svg width={420} height={30} viewBox="0 0 360 30" style={{display: 'block', margin: '-4px auto 0', opacity: 1 - out}}>
        <path d="M6 18 C60 6 110 28 170 16 S290 6 354 16" stroke={C.sage} strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray={380} strokeDashoffset={380 * (1 - under)} />
      </svg>
    </div>
  );
};

const Label: React.FC<{t: number}> = ({t}) => {
  const k = prog(t, TL.hook.dock + 0.3, TL.hook.dock + 0.75, easeOut);
  const out = prog(t, TL.turn.calm - 0.1, TL.turn.calm + 0.2, easeIn);
  if (k <= 0 || out >= 1) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 262, display: 'flex', justifyContent: 'center', opacity: k * (1 - out), transform: `translateY(${(1 - k) * 24 - out * 20}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '16px 34px', borderRadius: 60, background: C.cream, fontFamily: F.round, fontWeight: 600, fontSize: 40, color: C.brownSoft}}>
        <Heart size={30} color={C.sage} />
        O que ninguém avisa
      </div>
    </div>
  );
};

type Beat = {in: number; out: number};
/** One numbered card per screen: pops in from alternating sides, leaves with a small lift. */
const Card: React.FC<{t: number; frame: number; beat: Beat; n: number; side: -1 | 1; lines: React.ReactNode[]; late?: Array<number | undefined>}> = ({
  t, frame, beat, n, side, lines, late = [],
}) => {
  if (t < beat.in - 0.05 || t > beat.out + 0.4) return null;
  const k = sp(frame, beat.in, POP);
  const out = prog(t, beat.out, beat.out + 0.2, easeIn);
  const badge = sp(frame, beat.in + 0.15, {damping: 9, stiffness: 220});
  return (
    <div
      style={{
        position: 'absolute', left: 80, right: 80, top: 370,
        transform: `translate(${-side * (1 - k) * 60 + side * out * 80}px, ${out * -30}px) scale(${(0.5 + 0.5 * k) * (1 - 0.2 * out)}) rotate(${side * (1 - k) * -5 + side * -1.2}deg)`,
        transformOrigin: '50% 100%', opacity: clamp(k * 3) * (1 - out),
      }}
    >
      <div style={{padding: '58px 40px 46px', borderRadius: 64, background: C.cream, boxShadow: `0 14px 0 ${C.bgDeep}`, textAlign: 'center', fontFamily: F.round, fontWeight: 600, fontSize: 74, lineHeight: 1.1, color: C.brown, letterSpacing: '-0.015em'}}>
        {lines.map((l, i) => {
          const at = late[i];
          const m = at === undefined ? 1 : prog(t, at, at + 0.55, easeOut);
          return (
            <div key={i}>
              <Mask k={m}>{l}</Mask>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: side < 0 ? 40 : undefined, right: side > 0 ? 40 : undefined, top: -42, width: 88, height: 88, borderRadius: 44, background: C.sage, color: C.cream, fontFamily: F.round, fontWeight: 600, fontSize: 54, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${badge}) rotate(${side * -8}deg)`, boxShadow: `0 6px 0 ${C.sageDark}`}}>
        {n}
      </div>
    </div>
  );
};

// ---------- reactions ----------
/** s1: "z z" beside her (tired), a beating heart on the other side and a tear on the cheek (moved). */
const Moved: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const b = TL.s1;
  const out = prog(t, b.out, b.out + 0.25, easeIn);
  const z = sp(frame, b.react + 0.1, POP) * (1 - out);
  const h = sp(frame, b.react + 0.45, {damping: 8, stiffness: 200}) * (1 - out);
  const tear = prog(t, b.react + 0.7, b.react + 1.7, easeInOut) * (1 - out);
  if (z <= 0.001 && h <= 0.001) return null;
  const pulse = 1 + 0.1 * Math.max(0, Math.sin(t * 9));
  return (
    <>
      <div style={{position: 'absolute', left: 190, top: 790, fontFamily: F.round, fontWeight: 600, color: C.brownSoft, transform: `scale(${z}) rotate(-14deg)`, lineHeight: 0.9, opacity: 0.9}}>
        {[44, 62, 82].map((s, i) => (
          <div key={i} style={{fontSize: s, marginLeft: i * 34, transform: `translateY(${Math.sin(t * 3 + i) * 6}px)`, opacity: clamp(prog(t, b.react + 0.15 * i, b.react + 0.15 * i + 0.3) * 1.2)}}>z</div>
        ))}
      </div>
      <Heart size={120} color={C.blush} style={{position: 'absolute', left: 790, top: 820, transform: `scale(${h * pulse}) rotate(8deg)`}} />
      {tear > 0.01 ? (
        <svg width={40} height={60} viewBox="-20 -30 40 60" style={{position: 'absolute', left: 455, top: 1140 + tear * 70, opacity: Math.min(1, tear * 4) * (1 - prog(tear, 0.8, 1))}}>
          <path d="M0 -22 C10 -6 14 4 14 10 a14 14 0 0 1 -28 0 C-14 4 -10 -6 0 -22 Z" fill={C.sky} stroke={C.brownSoft} strokeWidth={3} />
        </svg>
      ) : null}
    </>
  );
};

const Bottle: React.FC = () => (
  <svg viewBox="-40 -60 80 120" width="100%" height="100%" style={{overflow: 'visible'}}>
    <path d="M-10 -52 q10 -12 20 0 l2 12 h-24 z" fill={C.blush} />
    <rect x={-20} y={-42} width={40} height={12} rx={5} fill={C.sage} />
    <rect x={-24} y={-30} width={48} height={82} rx={18} fill={C.cream} stroke={C.brown} strokeWidth={5} />
    <path d="M-19 6 h38 v26 q0 16 -16 16 h-6 q-16 0 -16 -16 z" fill={C.blanketShade} />
    {[-14, -2, 10].map((y) => <line key={y} x1={8} y1={y} x2={18} y2={y} stroke={C.brownSoft} strokeWidth={4} strokeLinecap="round" />)}
  </svg>
);
const Diaper: React.FC = () => (
  <svg viewBox="-60 -45 120 90" width="100%" height="100%" style={{overflow: 'visible'}}>
    <path d="M-52 -30 h104 v14 q-10 46 -52 50 q-42 -4 -52 -50 z" fill={C.cream} stroke={C.brown} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-52} y={-34} width={104} height={14} rx={6} fill={C.sageLight} stroke={C.brown} strokeWidth={5} />
    <path d="M0 14 C-8 8 -8 0 -3 0 C-1 0 0 2 0 3 C0 2 1 0 3 0 C8 0 8 8 0 14 Z" fill={C.blush} transform="scale(2) translate(0 -2)" />
  </svg>
);
const Moon: React.FC = () => (
  <svg viewBox="-50 -50 100 100" width="100%" height="100%" style={{overflow: 'visible'}}>
    <path d="M-4 -40 a40 40 0 1 0 40 54 a32 32 0 1 1 -40 -54 z" fill={C.sun} stroke={C.brown} strokeWidth={4} />
    <path d="M-8 8 q6 5 12 0" stroke={C.brown} strokeWidth={4} fill="none" strokeLinecap="round" />
    <text x={22} y={-22} fontFamily={F.round} fontWeight={600} fontSize={26} fill={C.brownSoft}>z</text>
  </svg>
);

/** s2: bottle, diaper and moon circle above her head: the day becomes one loop. */
const Loop: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const b = TL.s2;
  if (t < b.icons[0] - 0.05 || t > b.out + 0.4) return null;
  const out = prog(t, b.out, b.out + 0.3, easeIn);
  const ring = prog(t, b.react, b.react + 0.6, easeOut) * (1 - out);
  const spin = (t - b.react) * 1.3;
  const CX = 862;
  const CY = 850;
  const R = 95;
  const items = [Bottle, Diaper, Moon];
  return (
    <>
      <svg width={300} height={300} viewBox="-150 -150 300 300" style={{position: 'absolute', left: CX - 150, top: CY - 150, overflow: 'visible', opacity: ring}}>
        <g transform={`rotate(${spin * 57.3})`}>
          <circle r={R} stroke={C.brownSoft} strokeWidth={5} strokeDasharray="14 16" fill="none" opacity={0.5} />
          {[0, 120, 240].map((d) => (
            <path key={d} d={`M${R - 12} -14 L${R} 2 L${R + 14} -12`} stroke={C.brownSoft} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.7} transform={`rotate(${d + 60})`} />
          ))}
        </g>
      </svg>
      {items.map((Icon, i) => {
        const k = sp(frame, b.icons[i], POP) * (1 - out);
        const a = spin + (i * Math.PI * 2) / 3 - Math.PI / 2;
        const x = CX + Math.cos(a) * R;
        const y = CY + Math.sin(a) * R;
        return (
          <div key={i} style={{position: 'absolute', left: x - 55, top: y - 55, width: 110, height: 110, transform: `scale(${k}) rotate(${Math.sin(t * 4 + i) * 10}deg)`}}>
            <Icon />
          </div>
        );
      })}
    </>
  );
};

/** s3: a tear-off calendar beside her; every page is a different day. */
const Calendar: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const b = TL.s3;
  const k = sp(frame, b.react, POP) * (1 - prog(t, b.out, b.out + 0.25, easeIn));
  if (k <= 0.001) return null;
  const pages = ['sun', 'rain', 'heart', 'moon'];
  const idx = b.flips.filter((f) => t >= f).length;
  const flipK = b.flips.map((f) => prog(t, f, f + 0.4, easeIn));
  const icon = (p: string) =>
    p === 'sun' ? (
      <g><circle r={22} fill={C.sun} />{Array.from({length: 8}).map((_, i) => <line key={i} y1={-30} y2={-40} stroke={C.sun} strokeWidth={6} strokeLinecap="round" transform={`rotate(${i * 45})`} />)}</g>
    ) : p === 'rain' ? (
      <g><path d="M-34 6 q-14 -2 -12 -16 q2 -14 16 -12 q6 -18 26 -14 q16 -12 30 4 q16 0 16 16 q0 14 -14 14 z" fill={C.cloudDark} />{[-18, 0, 18].map((x) => <line key={x} x1={x} y1={18} x2={x - 4} y2={32} stroke={C.rain} strokeWidth={5} strokeLinecap="round" />)}</g>
    ) : p === 'heart' ? (
      <path d="M0 26 C-34 6 -34 -26 -14 -26 C-6 -26 0 -18 0 -14 C0 -18 6 -26 14 -26 C34 -26 34 6 0 26 Z" fill={C.blush} />
    ) : (
      <path d="M-4 -30 a30 30 0 1 0 30 40 a24 24 0 1 1 -30 -40 z" fill={C.sun} />
    );
  const page = (p: string, i: number, flip = 0) => (
    <g key={i} transform={`translate(0 ${-flip * 60}) rotate(${flip * -25})`} opacity={1 - flip}>
      <rect x={-70} y={-62} width={140} height={132} rx={16} fill={C.cream} stroke={C.brown} strokeWidth={5} />
      <rect x={-70} y={-62} width={140} height={30} rx={14} fill={C.blush} />
      <g transform="translate(0 20)">{icon(p)}</g>
    </g>
  );
  return (
    <svg width={220} height={220} viewBox="-90 -90 180 180" style={{position: 'absolute', left: 760, top: 780, transform: `scale(${k}) rotate(6deg)`, overflow: 'visible'}}>
      {idx + 1 < pages.length ? page(pages[idx + 1], 9) : null}
      {page(pages[idx], 8)}
      {idx > 0 ? page(pages[idx - 1], 7, flipK[idx - 1]) : null}
      {[-40, 0, 40].map((x) => <circle key={x} cx={x} cy={-62} r={7} fill={C.brown} />)}
    </svg>
  );
};

/** s4: a question mark while she is unsure, then a light bulb when she gets it. */
const Learn: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const b = TL.s4;
  const out = prog(t, b.out, b.out + 0.25, easeIn);
  const q = sp(frame, b.react + 0.1, POP) * (1 - prog(t, b.learn - 0.1, b.learn + 0.15, easeIn));
  const bulb = sp(frame, b.learn, {damping: 8, stiffness: 200}) * (1 - out);
  return (
    <>
      {q > 0.001 ? (
        <div style={{position: 'absolute', left: 770, top: 780, fontFamily: F.round, fontWeight: 600, fontSize: 170, color: C.brownSoft, transform: `scale(${q}) rotate(${12 + Math.sin(t * 6) * 6}deg)`}}>?</div>
      ) : null}
      {bulb > 0.001 ? (
        <svg width={200} height={240} viewBox="-60 -80 120 140" style={{position: 'absolute', left: 760, top: 770, transform: `scale(${bulb}) rotate(10deg)`, overflow: 'visible'}}>
          {Array.from({length: 7}).map((_, i) => (
            <line key={i} x1={0} y1={-58} x2={0} y2={-72} stroke={C.sun} strokeWidth={7} strokeLinecap="round" transform={`rotate(${-75 + i * 25} 0 -10) `} opacity={0.6 + 0.4 * Math.sin(t * 8 + i)} />
          ))}
          <path d="M-30 -14 a30 30 0 1 1 60 0 c0 16 -12 22 -14 36 h-32 c-2 -14 -14 -20 -14 -36 z" fill={C.sun} stroke={C.brown} strokeWidth={5} />
          <rect x={-17} y={26} width={34} height={18} rx={5} fill={C.sage} stroke={C.brown} strokeWidth={5} />
          <path d="M-8 4 q8 -12 16 0" stroke={C.brown} strokeWidth={4} fill="none" strokeLinecap="round" />
        </svg>
      ) : null}
    </>
  );
};

const Hearts: React.FC<{t: number}> = ({t}) => {
  if (t < TL.turn.hearts) return null;
  return (
    <>
      {Array.from({length: 7}).map((_, i) => {
        const life = 2.4;
        const t0 = TL.turn.hearts + i * 0.34;
        const lt = (t - t0) % (life * 2.6);
        if (t < t0 || lt > life) return null;
        const p = lt / life;
        // rise beside the character, never across her face
        const x = 540 + (i % 2 ? 1 : -1) * (310 + rand(i + 3) * 120) - 25 + Math.sin(lt * 3 + i) * 18;
        const y = 1240 - p * 400;
        const fade = Math.min(1, p * 6) * (1 - prog(p, 0.65, 1, easeIn));
        return <Heart key={i} size={34 + rand(i) * 26} color={i % 2 ? C.blush : C.sage} style={{position: 'absolute', left: x, top: y, opacity: fade * 0.9}} />;
      })}
    </>
  );
};

const Bookmark: React.FC<{fill: number}> = ({fill}) => (
  <svg width={58} height={70} viewBox="-16 -20 32 40" style={{overflow: 'visible'}}>
    <path d="M-12 -17 h24 v34 l-12 -9 l-12 9 z" fill={fill > 0.5 ? C.sage : 'none'} stroke={C.sageDark} strokeWidth={3.6} strokeLinejoin="round" transform={`scale(${1 + 0.25 * Math.sin(Math.PI * clamp(fill))})`} />
  </svg>
);

/** Hero line stays; the save pill arrives under it. */
const Hero: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  if (t < TL.turn.words[0] - 0.05) return null;
  const w = TL.turn.words.map((s) => prog(t, s, s + 0.55, easeOut));
  const under = prog(t, TL.turn.words[3] + 0.35, TL.turn.words[3] + 0.9, easeOut);
  const heart = sp(frame, TL.turn.words[4] + 0.3, {damping: 8, stiffness: 200});
  const big: React.CSSProperties = {fontFamily: F.round, fontWeight: 600, fontSize: 104, lineHeight: 1.04, color: C.brown, letterSpacing: '-0.02em'};
  const pill = sp(frame, TL.cta.in, POP);
  const fill = prog(t, TL.cta.save, TL.cta.save + 0.35, easeOut);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 250, textAlign: 'center'}}>
      <div style={big}>
        <Mask k={w[0]}>Você</Mask> <Mask k={w[1]}>está</Mask>
      </div>
      <div style={big}>
        <Mask k={w[2]}>indo</Mask>{' '}
        <span style={{position: 'relative', display: 'inline-block'}}>
          <Mask k={w[3]} style={{color: C.sageDark}}>bem,</Mask>
          <svg width={204} height={34} viewBox="0 0 230 34" style={{position: 'absolute', left: -6, bottom: -18}}>
            <path d="M6 20 C60 6 120 30 224 12" stroke={C.sage} strokeWidth={11} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - under} />
          </svg>
        </span>
      </div>
      <div style={{...big, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22}}>
        <Mask k={w[4]}>mamãe.</Mask>
        <Heart size={74} color={C.blush} style={{transform: `scale(${heart * (1 + 0.05 * Math.sin(t * 6))})`}} />
      </div>
      <div style={{display: 'flex', justifyContent: 'center', marginTop: 40}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '20px 40px 20px 26px', borderRadius: 60, background: C.cream, boxShadow: `0 10px 0 ${C.bgDeep}`, transform: `scale(${0.5 + 0.5 * pill})`, opacity: clamp(pill * 3)}}>
          <Bookmark fill={fill} />
          <div style={{fontFamily: F.round, fontWeight: 600, fontSize: 46, lineHeight: 1.12, color: C.brown, textAlign: 'left'}}>
            Salve para lembrar
            <br />
            <span style={{color: C.sageDark}}>nos dias difíceis.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const BrotinhoR02: React.FC = () => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const f = faceAt(t);
  const warm = prog(t, TL.turn.calm, TL.turn.words[4] + 0.5, easeInOut);
  // s3: the window goes from dusk to a sunny day, a quick rain, and back
  const day = win(t, TL.s3.react, TL.s3.out, 0.35, 0.5);
  const gloom = win(t, TL.s3.rain, TL.s3.flips[2], 0.25, 0.3);
  const rock = Math.sin(t * 1.5) * 1.1 * (1 - 0.5 * f.babyFuss) + f.babyFuss * Math.sin(t * 13) * 0.4;
  const breathe = 1 + 0.008 * Math.sin(t * 2.2);
  const blink = f.happy > 0.6 ? 1 : blinkAt(t);

  const hl = (s: string, c: string) => <span style={{color: c}}>{s}</span>;
  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      <Room t={t} warm={warm} stars={prog(t, TL.turn.words[4], TL.turn.words[4] + 1.2, easeOut)} day={day} gloom={gloom} />
      <Plant t={t} grow={growAt(t, TL.s4.sprout)} />
      <div style={{position: 'absolute', inset: 0, transform: `rotate(${rock}deg)`, transformOrigin: '540px 1770px'}}>
        <ChairBack />
        <div style={{position: 'absolute', left: 190, top: 823, width: 700, height: 817, transform: `scaleY(${breathe})`, transformOrigin: '50% 100%'}}>
          <Mom f={f} t={t} blink={blink} />
        </div>
        <ChairFront />
      </div>
      <Moved t={t} frame={frame} />
      <Calendar t={t} frame={frame} />
      <Learn t={t} frame={frame} />
      <Hearts t={t} />

      <HookTitle t={t} />
      <Label t={t} />
      <Card t={t} frame={frame} beat={TL.s1} n={1} side={-1} lines={['Você vai se sentir', <>{hl('cansada', C.brownSoft)} e {hl('emocionada', C.sageDark)}</>, 'ao mesmo tempo.']} />
      <Card t={t} frame={frame} beat={TL.s2} n={2} side={1} lines={['O dia vira', <>{hl('mamadas', C.sageDark)}, {hl('fraldas', C.sageDark)}</>, <>e {hl('cochilos', C.sageDark)}.</>]} />
      <Card t={t} frame={frame} beat={TL.s3} n={3} side={-1} lines={[<>{hl('Nenhum dia', C.sageDark)} é</>, 'igual ao outro.']} />
      <Card t={t} frame={frame} beat={TL.s4} n={4} side={1} lines={['Ninguém nasce sabendo.', <>Todo mundo está</>, hl('aprendendo.', C.sageDark)]} late={[undefined, TL.s4.learn - 0.2, TL.s4.learn - 0.05]} />
      <Loop t={t} frame={frame} />
      <Hero t={t} frame={frame} />
      <Grain frame={frame} opacity={0.06} />
    </AbsoluteFill>
  );
};
