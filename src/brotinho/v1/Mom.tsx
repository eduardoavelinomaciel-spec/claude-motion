import React from 'react';
import {C, clamp} from './util';

export type Face = {
  /** eye openness, 1 = normal, >1 = wide (forced calm) */
  open: number;
  /** 0..1 crossfade to closed happy ^ eyes */
  happy: number;
  /** heavy lids + eye bags */
  tired: number;
  /** -0.5 frown .. 1 big smile */
  smile: number;
  /** brows: -1 worried .. 1 raised */
  brow: number;
  blush: number;
  sweat: number;
  /** eye-twitch shake amount */
  twitch: number;
  babyAwake: number;
  babyFuss: number;
  /** arms squeeze the baby closer */
  hug: number;
};

const Eye: React.FC<{x: number; f: Face; t: number; blink: number; side: -1 | 1}> = ({
  x,
  f,
  t,
  blink,
  side,
}) => {
  const y = 248;
  const tw = f.twitch * Math.sin(t * 90 + side) * 3;
  const ry = 23 * f.open * blink * (1 - 0.42 * f.tired);
  const rx = 17 * (0.85 + 0.15 * f.open);
  const lidY = y - ry + 2;
  return (
    <g transform={`translate(${tw}, 0)`}>
      <g opacity={1 - f.happy}>
        {ry > 1.5 ? (
          <>
            <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={C.hair} />
            <circle cx={x + 6} cy={y - ry * 0.35} r={Math.min(6.5, ry * 0.4)} fill={C.white} />
            <circle cx={x - 5} cy={y + ry * 0.35} r={Math.min(3, ry * 0.2)} fill={C.white} opacity={0.8} />
          </>
        ) : (
          <path d={`M${x - 18} ${y} Q${x} ${y + 6} ${x + 18} ${y}`} stroke={C.hair} strokeWidth={6} fill="none" strokeLinecap="round" />
        )}
        {/* heavy lid line */}
        <path
          d={`M${x - 22} ${lidY + 2 - side * 2} Q${x} ${lidY - 4} ${x + 22} ${lidY + 2 + side * 2}`}
          stroke={C.hair}
          strokeWidth={5}
          fill="none"
          strokeLinecap="round"
          opacity={clamp(f.tired * 1.4)}
        />
      </g>
      <path
        d={`M${x - 19} ${y + 6} Q${x} ${y - 16} ${x + 19} ${y + 6}`}
        stroke={C.hair}
        strokeWidth={7}
        fill="none"
        strokeLinecap="round"
        opacity={f.happy}
      />
      {/* eye bags */}
      <path
        d={`M${x - 14} ${y + 33} Q${x} ${y + 40} ${x + 14} ${y + 33}`}
        stroke={C.skinShade}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
        opacity={f.tired * 0.9}
      />
    </g>
  );
};

const Baby: React.FC<{f: Face; t: number}> = ({f, t}) => {
  const cx = 212;
  const cy = 468;
  const awake = f.babyAwake;
  const wig = f.babyFuss * Math.sin(t * 22) * 2.5;
  return (
    <g transform={`rotate(${wig}, ${cx}, ${cy + 40})`}>
      {/* sprout tuft: the brand's "brotinho" */}
      <path d={`M${cx + 4} ${cy - 58} q-2 -22 6 -34`} stroke={C.sageDark} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d={`M${cx + 9} ${cy - 90} q-30 -14 -38 6 q22 10 38 -6 z`} fill={C.sage} />
      <path d={`M${cx + 10} ${cy - 90} q26 -20 40 -4 q-20 16 -40 4 z`} fill={C.sageLight} />
      <circle cx={cx} cy={cy} r={64} fill={C.baby} />
      <ellipse cx={cx - 58} cy={cy + 6} rx={12} ry={15} fill={C.babyShade} />
      {/* eyes */}
      <g opacity={1 - awake}>
        <path d={`M${cx - 34} ${cy + 2} q12 10 24 0`} stroke={C.hair} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d={`M${cx + 14} ${cy + 2} q12 10 24 0`} stroke={C.hair} strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
      <g opacity={awake}>
        <circle cx={cx - 22} cy={cy} r={10 + 2 * awake} fill={C.hair} />
        <circle cx={cx + 26} cy={cy} r={10 + 2 * awake} fill={C.hair} />
        <circle cx={cx - 18} cy={cy - 4} r={3.5} fill={C.white} />
        <circle cx={cx + 30} cy={cy - 4} r={3.5} fill={C.white} />
      </g>
      <ellipse cx={cx - 40} cy={cy + 24} rx={12} ry={8} fill={C.blush} opacity={0.55} />
      <ellipse cx={cx + 44} cy={cy + 24} rx={12} ry={8} fill={C.blush} opacity={0.55} />
      {/* mouth: sleepy smile -> little "o" when awake, wider when fussing */}
      <path d={`M${cx - 8} ${cy + 30} q8 7 16 0`} stroke={C.brown} strokeWidth={4} fill="none" strokeLinecap="round" opacity={1 - awake} />
      <ellipse cx={cx + 2} cy={cy + 32} rx={6 + 4 * f.babyFuss} ry={(6 + 7 * f.babyFuss) * awake} fill={C.brown} opacity={awake} />
    </g>
  );
};

/** Mãe morena segurando o bebê. Drawn in a 600×700 box, bottom edge is cut by the floor. */
export const Mom: React.FC<{f: Face; t: number; blink: number}> = ({f, t, blink}) => {
  const smileY = 318 + f.smile * 22;
  const mouthW = 30 + 10 * Math.max(0, f.smile);
  const bigSmile = clamp((f.smile - 0.75) * 4);
  const browLift = f.brow * 8;
  const hug = f.hug;
  return (
    <svg viewBox="0 0 600 700" width="100%" height="100%" style={{overflow: 'visible', display: 'block'}}>
      {/* hair back + messy bun */}
      <circle cx={300} cy={70} r={60} fill={C.hair} />
      <path d="M262 40 q-24 -30 6 -44" stroke={C.hair} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M338 36 q30 -22 14 -46" stroke={C.hair} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M282 78 q30 -40 52 -8" stroke={C.hairHi} strokeWidth={6} fill="none" strokeLinecap="round" />
      <ellipse cx={300} cy={235} rx={170} ry={172} fill={C.hair} />
      <path d="M132 260 C118 360 150 420 190 430 L190 300 Z" fill={C.hair} />
      <path d="M468 260 C482 360 450 420 410 430 L410 300 Z" fill={C.hair} />

      {/* body */}
      <rect x={272} y={330} width={56} height={60} fill={C.skinShade} />
      <path d="M100 720 C100 480 170 386 300 386 C430 386 500 480 500 720 Z" fill={C.sage} />
      <path d="M262 386 Q300 430 338 386" fill={C.skinShade} opacity={0.9} />
      <path d="M250 386 Q300 446 350 386" stroke={C.sageDark} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5} />

      {/* face */}
      <ellipse cx={160} cy={250} rx={20} ry={26} fill={C.skin} />
      <ellipse cx={440} cy={250} rx={20} ry={26} fill={C.skin} />
      <ellipse cx={300} cy={238} rx={140} ry={150} fill={C.skin} />
      <path d="M158 214 C160 118 232 84 300 84 C372 84 444 116 446 222 C420 168 372 146 338 152 C318 176 250 186 158 214 Z" fill={C.hair} />
      <path d="M200 150 q40 -40 96 -44" stroke={C.hairHi} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* loose strand: mom life */}
      <path d="M178 196 q-22 46 -4 96" stroke={C.hair} strokeWidth={6} fill="none" strokeLinecap="round" />

      {/* brows */}
      <path d={`M222 ${200 - browLift + f.tired * 4} q22 ${-10 - browLift * 0.5} 44 ${f.brow < 0 ? -f.brow * 8 : 0}`} stroke={C.hair} strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d={`M334 ${200 - browLift + (f.brow < 0 ? f.brow * 8 : 0) + f.tired * 4} q22 ${-10 - browLift * 0.5} 44 ${f.brow < 0 ? 0 : 0}`} stroke={C.hair} strokeWidth={7} fill="none" strokeLinecap="round" />

      <Eye x={244} f={f} t={t} blink={blink} side={-1} />
      <Eye x={356} f={f} t={t} blink={blink} side={1} />

      <ellipse cx={210} cy={300} rx={26} ry={15} fill={C.blush} opacity={0.35 + 0.4 * f.blush} />
      <ellipse cx={390} cy={300} rx={26} ry={15} fill={C.blush} opacity={0.35 + 0.4 * f.blush} />

      {/* mouth */}
      <path
        d={`M${300 - mouthW} 318 Q300 ${smileY} ${300 + mouthW} 318`}
        stroke={C.brown}
        strokeWidth={7}
        fill="none"
        strokeLinecap="round"
        opacity={1 - bigSmile}
      />
      <path
        d={`M${300 - mouthW} 314 Q300 ${314 + 50} ${300 + mouthW} 314 Z`}
        fill={C.brown}
        stroke={C.brown}
        strokeWidth={6}
        strokeLinejoin="round"
        opacity={bigSmile}
      />
      <path d={`M${300 - mouthW + 10} 316 L${300 + mouthW - 10} 316 L${300 + mouthW - 16} 326 L${300 - mouthW + 16} 326 Z`} fill={C.white} opacity={bigSmile} />

      {/* sweat drop */}
      <g opacity={f.sweat} transform={`translate(0, ${f.sweat * 10})`}>
        <path d="M452 150 q-16 26 0 34 q16 -8 0 -34 z" fill={C.cream} stroke={C.brownSoft} strokeWidth={4} />
      </g>

      {/* baby bundle across the arms */}
      <g transform={`translate(${-hug * 6}, ${-hug * 10}) rotate(${-hug * 3}, 300, 520)`}>
        <ellipse cx={318} cy={540} rx={176} ry={96} transform="rotate(-10, 318, 540)" fill={C.blanket} />
        <path d="M180 560 Q300 640 470 520" stroke={C.blanketShade} strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d="M260 500 Q340 470 420 500" stroke={C.blanketShade} strokeWidth={8} fill="none" strokeLinecap="round" />
        <Baby f={f} t={t} />
      </g>
      {/* arms */}
      <path d={`M440 450 C520 560 470 640 360 ${630 - hug * 8}`} stroke={C.sage} strokeWidth={70} fill="none" strokeLinecap="round" />
      <ellipse cx={346} cy={622 - hug * 8} rx={36} ry={30} fill={C.skin} />
      <path d="M160 450 C100 540 120 600 170 590" stroke={C.sage} strokeWidth={70} fill="none" strokeLinecap="round" />
      <ellipse cx={176} cy={566} rx={30} ry={34} fill={C.skin} />
    </svg>
  );
};
