import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, useCurrentFrame} from 'remotion';
import {Grain, Mask} from '../../components/primitives';
import {Face, Mom} from './Mom';
import {C, clamp, easeIn, easeInOut, easeOut, F, FPS, lerp, prog, rand, sp, TL, win} from './util';

const useFonts = () => {
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all([
      document.fonts.load('600 100px "Fredoka Variable"'),
      document.fonts.load('500 100px "Fredoka Variable"'),
      document.fonts.load('700 40px "Nunito Variable"'),
    ]).then(() => continueRender(handle));
  }, [handle]);
};

const POP = {damping: 11, stiffness: 210, mass: 0.7};

// ---------- face states ----------
const BASE: Face = {
  open: 1, happy: 0, tired: 0.35, smile: 0.25, brow: 0, blush: 0.2, sweat: 0,
  twitch: 0, babyAwake: 0, babyFuss: 0, hug: 0,
};
const STATES: Array<[Partial<Face>, (t: number) => number]> = [
  // "Dorme quando o bebê dormir!" — the baby is wide awake
  [{tired: 0.95, open: 0.95, smile: -0.25, brow: -0.7, sweat: 1, babyAwake: 1}, (t) => win(t, TL.p1.react, TL.p1.out + 0.1, 0.35, 0.3)],
  // "Aproveita, que passa rápido!"
  [{tired: 0.7, smile: 0.1, brow: -0.4, babyAwake: 0.25}, (t) => win(t, TL.p2.react, TL.p2.out + 0.1, 0.35, 0.3)],
  // "Nossa, mas você está tão calma!" — forced smile, twitching eye
  [{open: 1.2, tired: 0, smile: 1, brow: 0.9, twitch: 1, sweat: 0.7, babyAwake: 1, babyFuss: 1}, (t) => win(t, TL.p3.react, TL.p3.out + 0.05, 0.3, 0.3)],
  // "você está indo bem, mamãe."
  [{happy: 1, tired: 0, smile: 0.7, brow: 0.3, blush: 1, hug: 1, babyAwake: 0}, (t) => prog(t, TL.turn.calm + 0.25, TL.turn.hero + 0.2, easeInOut)],
  // CTA: eyes open again, still warm
  [{happy: 0, open: 1.05}, (t) => prog(t, TL.cta.in, TL.cta.in + 0.4, easeInOut)],
];

const faceAt = (t: number): Face => {
  const f = {...BASE};
  for (const [s, w] of STATES) {
    const k = w(t);
    for (const key of Object.keys(s) as (keyof Face)[]) f[key] = lerp(f[key], s[key]!, k);
  }
  return f;
};

const blinkAt = (t: number) => {
  const period = 3.3;
  const ph = (t + 1.1) % period;
  const d = 0.16;
  return ph < d ? 1 - Math.sin((ph / d) * Math.PI) : 1;
};

// ---------- pieces ----------
const Backdrop: React.FC<{t: number; warm: number}> = ({t, warm}) => (
  <AbsoluteFill>
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 40%, ${C.bgLight} 0%, ${C.bg} 62%, ${C.bgDeep} 120%)`}} />
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 62%, ${C.cream} 0%, rgba(255,248,242,0) 55%)`, opacity: 0.55 * warm}} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      {Array.from({length: 14}).map((_, i) => {
        const x = 70 + rand(i) * 940;
        const y = ((rand(i + 40) * 1920 - t * (14 + rand(i + 9) * 16)) % 1920 + 1920) % 1920;
        const r = 7 + rand(i + 3) * 9;
        const leaf = i % 3 === 0;
        const rot = t * 20 * (rand(i + 7) - 0.5) + rand(i) * 360;
        return leaf ? (
          <path key={i} d={`M0 ${-r * 1.4} q${r} ${r * 1.4} 0 ${r * 2.8} q${-r} ${-r * 1.4} 0 ${-r * 2.8} z`} fill={C.sage} opacity={0.35} transform={`translate(${x} ${y}) rotate(${rot})`} />
        ) : (
          <circle key={i} cx={x} cy={y} r={r * 0.6} fill={C.cream} opacity={0.55} />
        );
      })}
    </svg>
  </AbsoluteFill>
);

const Heart: React.FC<{size: number; color: string; style?: React.CSSProperties}> = ({size, color, style}) => (
  <svg width={size} height={size} viewBox="-12 -11 24 22" style={{display: 'block', overflow: 'visible', ...style}}>
    <path d="M0 9 C-11 2 -11 -9 -4.5 -9 C-1.8 -9 0 -6.5 0 -5 C0 -6.5 1.8 -9 4.5 -9 C11 -9 11 2 0 9 Z" fill={color} />
  </svg>
);

const Bubble: React.FC<{t: number; frame: number; beat: {in: number; out: number}; side: -1 | 1; lines: string[]}> = ({
  t, frame, beat, side, lines,
}) => {
  if (t < beat.in - 0.05 || t > beat.out + 0.4) return null;
  const k = sp(frame, beat.in, POP);
  const out = prog(t, beat.out, beat.out + 0.28, easeIn);
  const s = (0.4 + 0.6 * k) * (1 - 0.25 * out);
  const tailX = side < 0 ? 120 : 690;
  return (
    <div
      style={{
        position: 'absolute', left: 135 + side * 20, top: 430, width: 810,
        transform: `translate(${-side * (1 - k) * 60 + side * out * 80}px, ${out * -30}px) scale(${s}) rotate(${side * (1 - k) * -6 + side * -1.5}deg)`,
        transformOrigin: `${side < 0 ? '15%' : '85%'} 110%`,
        opacity: clamp(k * 3) * (1 - out),
      }}
    >
      <svg width={810} height={330} viewBox="0 0 810 330" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <rect x={0} y={14} width={810} height={260} rx={70} fill={C.bgDeep} />
        <path d={`M${tailX - 40} 250 L${tailX + side * 90} 330 L${tailX + 50} 250 Z`} fill={C.bgDeep} transform="translate(0 12)" />
        <rect x={0} y={0} width={810} height={260} rx={70} fill={C.cream} />
        <path d={`M${tailX - 40} 240 L${tailX + side * 90} 322 L${tailX + 50} 240 Z`} fill={C.cream} />
      </svg>
      <div
        style={{
          position: 'relative', height: 260, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', fontFamily: F.round, fontWeight: 600,
          fontSize: 76, lineHeight: 1.08, color: C.brown, letterSpacing: '-0.01em', textAlign: 'center',
        }}
      >
        {lines.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>
    </div>
  );
};

const Label: React.FC<{t: number}> = ({t}) => {
  const k = prog(t, TL.hook.dock + 0.35, TL.hook.dock + 0.8, easeOut);
  const out = prog(t, TL.turn.calm, TL.turn.calm + 0.3, easeIn);
  if (k <= 0 || out >= 1) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 262, display: 'flex', justifyContent: 'center', opacity: k * (1 - out), transform: `translateY(${(1 - k) * 24 - out * 20}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '16px 34px', borderRadius: 60, background: C.cream, fontFamily: F.round, fontWeight: 600, fontSize: 40, color: C.brownSoft}}>
        <Heart size={30} color={C.sage} />
        Frases que toda mãe já ouviu
      </div>
    </div>
  );
};

const HookTitle: React.FC<{t: number}> = ({t}) => {
  const out = prog(t, TL.hook.dock, TL.hook.dock + 0.4, easeIn);
  if (out >= 1) return null;
  const lines = [
    <>Frases que toda</>,
    <>mãe de recém-nascido</>,
    <>
      <span style={{color: C.sageDark}}>já ouviu:</span>
    </>,
  ];
  const under = prog(t, TL.hook.lines[2] + 0.5, TL.hook.lines[2] + 1.1, easeOut);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 330, textAlign: 'center', fontFamily: F.round, fontWeight: 600, fontSize: 88, lineHeight: 1.12, color: C.brown, letterSpacing: '-0.015em'}}>
      {lines.map((l, i) => {
        // frame 0 is the feed thumbnail: the title is already readable, it only settles
        const k = 1;
        const settle = 1 - prog(t, TL.hook.lines[i] - 0.12, TL.hook.lines[i] + 0.6, easeOut);
        return (
          <div key={i} style={{position: 'relative', transform: `translateY(${settle * 26}px)`}}>
            <Mask k={k} out={clamp(out * 1.3 - i * 0.1)}>{l}</Mask>
          </div>
        );
      })}
      <svg width={360} height={30} viewBox="0 0 360 30" style={{display: 'block', margin: '-6px auto 0', opacity: 1 - out}}>
        <path d="M6 18 C60 6 110 28 170 16 S290 6 354 16" stroke={C.sage} strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray={380} strokeDashoffset={380 * (1 - under)} />
      </svg>
    </div>
  );
};

const Clock: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = sp(frame, TL.p2.react, POP) * (1 - prog(t, TL.p2.out, TL.p2.out + 0.25, easeIn));
  if (k <= 0.001) return null;
  const a = (t - TL.p2.react) * 900;
  return (
    <svg width={170} height={170} viewBox="-50 -50 100 100" style={{position: 'absolute', left: 812, top: 860, transform: `scale(${k}) rotate(${Math.sin(t * 9) * 6}deg)`}}>
      <circle r={40} fill={C.cream} stroke={C.brown} strokeWidth={6} />
      <line x1={0} y1={0} x2={0} y2={-26} stroke={C.brown} strokeWidth={6} strokeLinecap="round" transform={`rotate(${a})`} />
      <line x1={0} y1={0} x2={0} y2={-17} stroke={C.sageDark} strokeWidth={6} strokeLinecap="round" transform={`rotate(${a / 12})`} />
      <circle r={5} fill={C.brown} />
      {[-1, 1].map((s) => (
        <path key={s} d={`M${s * 48} -34 q${s * 10} 8 ${s * 6} 20`} stroke={C.brownSoft} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
      ))}
    </svg>
  );
};

const Scribble: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = sp(frame, TL.p3.react + 0.1, POP) * (1 - prog(t, TL.p3.out, TL.p3.out + 0.25, easeIn));
  if (k <= 0.001) return null;
  return (
    <svg width={200} height={150} viewBox="-60 -45 120 90" style={{position: 'absolute', left: 790, top: 860, transform: `scale(${k}) rotate(${t * 40}deg)`}}>
      <path d="M-40 0 C-40 -30 30 -30 35 -5 C40 20 -25 30 -30 5 C-34 -15 20 -20 22 0 C24 15 -12 18 -14 4 C-15 -6 6 -8 6 2" stroke={C.brown} strokeWidth={5} fill="none" strokeLinecap="round" />
    </svg>
  );
};

const Alarm: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = sp(frame, TL.p1.react + 0.15, POP) * (1 - prog(t, TL.p1.out, TL.p1.out + 0.25, easeIn));
  if (k <= 0.001) return null;
  return (
    <svg width={120} height={120} viewBox="-30 -30 60 60" style={{position: 'absolute', left: 150, top: 1090, transform: `scale(${k}) rotate(-12deg)`}}>
      {[-12, 0, 12].map((x, i) => (
        <line key={i} x1={x * 1.3} y1={-18 + Math.abs(x) * 0.4} x2={x * 1.7} y2={-28 + Math.abs(x) * 0.5} stroke={C.brown} strokeWidth={5} strokeLinecap="round" transform={`translate(0 ${Math.sin(t * 20 + i) * 1.5})`} />
      ))}
    </svg>
  );
};

const Sprout: React.FC<{x: number; t: number; start: number; flip: 1 | -1; h: number}> = ({x, t, start, flip, h}) => {
  const g = prog(t, start, start + 1.1, easeOut);
  if (g <= 0) return null;
  const sway = Math.sin(t * 1.6 + x) * 3;
  const leaf = (p: number) => clamp((g - p) / 0.3);
  return (
    <svg width={240} height={h + 40} viewBox={`-120 ${-h - 20} 240 ${h + 40}`} style={{position: 'absolute', left: x - 120, top: 1620 - h - 20, overflow: 'visible', transform: `rotate(${sway}deg)`, transformOrigin: '50% 100%'}}>
      <path d={`M0 20 C${flip * 30} ${-h * 0.4} ${-flip * 30} ${-h * 0.7} 0 ${-h}`} stroke={C.sageDark} strokeWidth={10} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - g} />
      {[0.25, 0.5, 0.75].map((p, i) => {
        const s = leaf(p);
        const side = i % 2 === 0 ? 1 : -1;
        return <path key={i} d="M0 0 q40 -36 80 -8 q-40 30 -80 8 z" fill={i === 1 ? C.sageLight : C.sage} transform={`translate(${(i === 1 ? -flip : flip) * 8} ${-h * p}) scale(${side * s} ${s}) rotate(-12)`} />;
      })}
      <circle cx={0} cy={-h} r={14 * leaf(0.85)} fill={C.sageLight} />
    </svg>
  );
};

const Hearts: React.FC<{t: number}> = ({t}) => {
  if (t < TL.turn.hearts) return null;
  return (
    <>
      {Array.from({length: 7}).map((_, i) => {
        const life = 2.6;
        const t0 = TL.turn.hearts + i * 0.38;
        const lt = (t - t0) % (life * 2.6);
        if (t < t0 || lt > life) return null;
        const p = lt / life;
        // rise beside the character, never across her face
        const x = 540 + (i % 2 ? 1 : -1) * (310 + rand(i + 3) * 120) - 25 + Math.sin(lt * 3 + i) * 18;
        const y = 1240 - p * 420;
        const fade = Math.min(1, p * 6) * (1 - prog(p, 0.65, 1, easeIn));
        return <Heart key={i} size={34 + rand(i) * 26} color={i % 2 ? C.blush : C.sage} style={{position: 'absolute', left: x, top: y, opacity: fade * 0.9}} />;
      })}
    </>
  );
};

const HeroText: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  if (t < TL.turn.lead - 0.05) return null;
  const out = prog(t, TL.turn.out, TL.turn.out + 0.35, easeIn);
  if (out >= 1) return null;
  const lead = prog(t, TL.turn.lead, TL.turn.lead + 0.6, easeOut);
  const w = TL.turn.words.map((s) => prog(t, s, s + 0.55, easeOut));
  const under = prog(t, TL.turn.words[3] + 0.35, TL.turn.words[3] + 0.9, easeOut);
  const heart = sp(frame, TL.turn.words[4] + 0.3, {damping: 8, stiffness: 200});
  const big: React.CSSProperties = {fontFamily: F.round, fontWeight: 600, fontSize: 118, lineHeight: 1.04, color: C.brown, letterSpacing: '-0.02em'};
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 250, textAlign: 'center', opacity: 1 - out, transform: `translateY(${-out * 40}px)`}}>
      <div style={{fontFamily: F.round, fontWeight: 500, fontSize: 54, lineHeight: 1.18, color: C.brownSoft, marginBottom: 34}}>
        <Mask k={lead}>Mas o que a gente mais</Mask>
        <br />
        <Mask k={prog(t, TL.turn.lead + 0.12, TL.turn.lead + 0.72, easeOut)}>precisa ouvir é:</Mask>
      </div>
      <div style={big}>
        <Mask k={w[0]}>você</Mask> <Mask k={w[1]}>está</Mask>
      </div>
      <div style={big}>
        <Mask k={w[2]}>indo</Mask>{' '}
        <span style={{position: 'relative', display: 'inline-block'}}>
          <Mask k={w[3]} style={{color: C.sageDark}}>bem,</Mask>
          <svg width={230} height={34} viewBox="0 0 230 34" style={{position: 'absolute', left: -6, bottom: -18}}>
            <path d="M6 20 C60 6 120 30 224 12" stroke={C.sage} strokeWidth={11} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - under} />
          </svg>
        </span>
      </div>
      <div style={{...big, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22}}>
        <Mask k={w[4]}>mamãe.</Mask>
        <Heart size={84} color={C.blush} style={{transform: `scale(${heart * (1 + 0.05 * Math.sin(t * 6))})`}} />
      </div>
    </div>
  );
};

const CTA: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  if (t < TL.cta.in - 0.05) return null;
  const l = [0, 0.12, 0.24].map((d) => prog(t, TL.cta.in + d, TL.cta.in + d + 0.6, easeOut));
  const pill = sp(frame, TL.cta.pill, POP);
  const name = 'amiga';
  const typed = Math.floor(clamp(prog(t, TL.cta.typeStart, TL.cta.typeEnd, (x) => x)) * name.length + 0.0001);
  const caret = t > TL.cta.typeEnd ? (Math.floor(t * 2.4) % 2 === 0 ? 1 : 0) : 1;
  const beat = sp(frame, TL.cta.typeEnd + 0.15, {damping: 8, stiffness: 200});
  const big: React.CSSProperties = {fontFamily: F.round, fontWeight: 600, fontSize: 96, lineHeight: 1.08, color: C.brown, letterSpacing: '-0.02em'};
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 270, textAlign: 'center'}}>
      <div style={big}><Mask k={l[0]}>Marque uma mãe</Mask></div>
      <div style={big}><Mask k={l[1]}>que precisa ouvir</Mask></div>
      <div style={big}><Mask k={l[2]} style={{color: C.sageDark}}>isso hoje.</Mask></div>
      <div style={{display: 'flex', justifyContent: 'center', marginTop: 44}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '18px 34px 18px 20px', borderRadius: 80, background: C.cream, boxShadow: `0 10px 0 ${C.bgDeep}`, transform: `scale(${0.5 + 0.5 * pill})`, opacity: clamp(pill * 3), minWidth: 420}}>
          <div style={{width: 76, height: 76, borderRadius: 40, background: C.sage, color: C.cream, fontFamily: F.round, fontWeight: 600, fontSize: 50, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>@</div>
          <div style={{fontFamily: F.round, fontWeight: 500, fontSize: 56, color: C.brown, flex: 1, textAlign: 'left'}}>
            {name.slice(0, typed)}
            <span style={{display: 'inline-block', width: 5, height: 56, background: C.brownSoft, marginLeft: 4, verticalAlign: '-8px', opacity: caret}} />
          </div>
          <Heart size={58} color={C.blush} style={{transform: `scale(${0.6 + 0.4 * beat})`}} />
        </div>
      </div>
    </div>
  );
};

export const BrotinhoR01v1: React.FC = () => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const f = faceAt(t);
  const warm = prog(t, TL.turn.calm, TL.turn.hero + 0.5, easeInOut);
  const halo = 1 + 0.07 * warm + 0.012 * Math.sin(t * 1.4);
  const rock = Math.sin(t * 1.7) * 1.3 * (1 - 0.5 * f.babyFuss) + f.babyFuss * Math.sin(t * 13) * 0.6;
  const breathe = 1 + 0.008 * Math.sin(t * 2.2);
  const blink = f.happy > 0.6 ? 1 : blinkAt(t);
  const momTop = 823;

  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      <Backdrop t={t} warm={warm} />
      {/* halo behind the character */}
      <div style={{position: 'absolute', left: 540 - 440, top: 1210 - 440, width: 880, height: 880, borderRadius: 440, background: `radial-gradient(circle, ${C.cream} 0%, ${C.halo} 58%, rgba(252,226,211,0) 72%)`, opacity: 0.75 + 0.25 * warm, transform: `scale(${halo})`}} />
      <Sprout x={150} t={t} start={TL.turn.sprout} flip={1} h={330} />
      <Sprout x={930} t={t} start={TL.turn.sprout + 0.2} flip={-1} h={270} />
      <div style={{position: 'absolute', left: 190, top: momTop, width: 700, height: 817, transform: `rotate(${rock}deg) scaleY(${breathe})`, transformOrigin: '50% 100%'}}>
        <Mom f={f} t={t} blink={blink} />
      </div>
      {/* floor */}
      <svg width={1080} height={420} viewBox="0 0 1080 420" style={{position: 'absolute', left: 0, top: 1580}}>
        <path d="M-40 60 C260 0 820 0 1120 60 L1120 420 L-40 420 Z" fill={C.bgDeep} />
        <path d="M120 60 C380 28 700 28 960 60" stroke={C.cream} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5} />
      </svg>
      <Alarm t={t} frame={frame} />
      <Clock t={t} frame={frame} />
      <Scribble t={t} frame={frame} />
      <Hearts t={t} />

      <HookTitle t={t} />
      <Label t={t} />
      <Bubble t={t} frame={frame} beat={TL.p1} side={-1} lines={['“Dorme quando', 'o bebê dormir!”']} />
      <Bubble t={t} frame={frame} beat={TL.p2} side={1} lines={['“Aproveita, que', 'passa rápido!”']} />
      <Bubble t={t} frame={frame} beat={TL.p3} side={-1} lines={['“Nossa, mas você', 'está tão calma!”']} />
      <HeroText t={t} frame={frame} />
      <CTA t={t} frame={frame} />
      <Grain frame={frame} opacity={0.06} />
    </AbsoluteFill>
  );
};
