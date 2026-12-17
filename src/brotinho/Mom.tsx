import React from 'react';
import {C as BASE, clamp} from './util';

import {Mom as MomBranca} from './v1/Mom';

/** Personagem. 'morena': a das peças até 14/12. 'branca': a personagem já salva do Reel 1 (src/brotinho/v1), principal a partir de 15/12.
 *  'clara': recoloração da morena feita em 14/12 e trocada pela 'branca' a pedido; guardada, sem uso. */
export type Mae = 'morena' | 'branca' | 'clara';
const BRANCA = {...BASE, skin: '#F3D2BD', skinShade: '#DDA98B', hair: '#4A2C1E', hairHi: '#7A5040', lip: '#B4605A', baby: '#F1CDB5', babyShade: '#DCAD92'};
export const MaeContext = React.createContext<Mae>('morena');
const useC = () => (React.useContext(MaeContext) === 'clara' ? BRANCA : BASE);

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
  /** arms lift the baby closer */
  hug: number;
};

// Curly hair: a cloud of curls around the head, falling to the shoulders.
const CURLS: Array<[number, number, number]> = (() => {
  const out: Array<[number, number, number]> = [];
  const n = 17;
  for (let i = 0; i < n; i++) {
    const a = (-28 + (236 * i) / (n - 1)) * (Math.PI / 180);
    const r = 176 + (i % 2) * 12;
    out.push([300 + r * Math.cos(a), 236 - r * Math.sin(a), 46 + (i % 3) * 5]);
  }
  for (const [x, y, r] of [
    [134, 330, 46], [128, 388, 44], [142, 440, 40], [172, 466, 32],
    [466, 330, 46], [472, 388, 44], [458, 440, 40], [428, 466, 32],
  ] as const) {
    out.push([x, y, r]);
  }
  return out;
})();
const FRINGE: Array<[number, number, number]> = [
  [176, 176, 40], [214, 140, 42], [258, 120, 42], [302, 114, 42], [346, 120, 42], [390, 140, 42], [428, 176, 40],
];

const CurlMarks: React.FC<{pts: Array<[number, number, number]>; every?: number}> = ({pts, every = 2}) => {
  const C = useC();
  return (
  <>
    {pts.map(([x, y, r], i) =>
      i % every === 0 ? (
        <path
          key={i}
          d={`M${x - r * 0.45} ${y + r * 0.1} a${r * 0.42} ${r * 0.42} 0 1 1 ${r * 0.5} ${r * 0.38}`}
          stroke={C.hairHi}
          strokeWidth={6}
          fill="none"
          strokeLinecap="round"
        />
      ) : null,
    )}
  </>
  );
};

const Eye: React.FC<{x: number; f: Face; t: number; blink: number; side: -1 | 1}> = ({x, f, t, blink, side}) => {
  const C = useC();
  const y = 250;
  const tw = f.twitch * Math.sin(t * 90 + side) * 3;
  const ry = 23 * f.open * blink * (1 - 0.42 * f.tired);
  const rx = 17 * (0.85 + 0.15 * f.open);
  const lidY = y - ry + 2;
  return (
    <g transform={`translate(${tw}, 0)`}>
      <g opacity={1 - f.happy}>
        {ry > 1.5 ? (
          <>
            <ellipse cx={x} cy={y} rx={rx + 4} ry={ry + 4} fill={C.cream} opacity={0.9} />
            <ellipse cx={x} cy={y + 1} rx={rx} ry={ry} fill={C.eye} />
            <circle cx={x + 6} cy={y - ry * 0.35} r={Math.min(6.5, ry * 0.4)} fill={C.white} />
            <circle cx={x - 5} cy={y + ry * 0.38} r={Math.min(3, ry * 0.2)} fill={C.white} opacity={0.8} />
            {/* lashes */}
            <path d={`M${x + side * (rx + 2)} ${y - ry * 0.55} l${side * 10} ${-8}`} stroke={C.eye} strokeWidth={5} strokeLinecap="round" />
          </>
        ) : (
          <path d={`M${x - 18} ${y} Q${x} ${y + 6} ${x + 18} ${y}`} stroke={C.eye} strokeWidth={6} fill="none" strokeLinecap="round" />
        )}
        <path
          d={`M${x - 24} ${lidY + 2 - side * 2} Q${x} ${lidY - 5} ${x + 24} ${lidY + 2 + side * 2}`}
          stroke={C.eye}
          strokeWidth={5}
          fill="none"
          strokeLinecap="round"
          opacity={clamp(f.tired * 1.4)}
        />
      </g>
      <path d={`M${x - 19} ${y + 6} Q${x} ${y - 16} ${x + 19} ${y + 6}`} stroke={C.eye} strokeWidth={7} fill="none" strokeLinecap="round" opacity={f.happy} />
      <path d={`M${x - 15} ${y + 34} Q${x} ${y + 41} ${x + 15} ${y + 34}`} stroke={C.skinShade} strokeWidth={5} fill="none" strokeLinecap="round" opacity={f.tired} />
    </g>
  );
};

const Baby: React.FC<{f: Face; t: number}> = ({f, t}) => {
  const C = useC();
  const cx = 232;
  const cy = 478;
  const awake = f.babyAwake;
  const wig = f.babyFuss * Math.sin(t * 22) * 3;
  return (
    <g transform={`rotate(${wig}, ${cx}, ${cy + 40})`}>
      {/* sprout tuft: the brand's "brotinho" */}
      <path d={`M${cx + 4} ${cy - 60} q-2 -22 6 -34`} stroke={C.sageDark} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d={`M${cx + 9} ${cy - 92} q-30 -14 -38 6 q22 10 38 -6 z`} fill={C.sage} />
      <path d={`M${cx + 10} ${cy - 92} q26 -20 40 -4 q-20 16 -40 4 z`} fill={C.sageLight} />
      <circle cx={cx} cy={cy} r={66} fill={C.baby} />
      {/* tiny curls on the baby's head */}
      <path d={`M${cx - 30} ${cy - 54} a10 10 0 1 1 14 6 M${cx + 14} ${cy - 58} a9 9 0 1 1 13 5`} stroke={C.hair} strokeWidth={5} fill="none" strokeLinecap="round" />
      <ellipse cx={cx - 60} cy={cy + 6} rx={12} ry={15} fill={C.babyShade} />
      <g opacity={1 - awake}>
        <path d={`M${cx - 36} ${cy + 2} q12 10 24 0`} stroke={C.eye} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d={`M${cx + 14} ${cy + 2} q12 10 24 0`} stroke={C.eye} strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
      <g opacity={awake}>
        <circle cx={cx - 22} cy={cy} r={11 + 2 * awake} fill={C.cream} />
        <circle cx={cx + 26} cy={cy} r={11 + 2 * awake} fill={C.cream} />
        <circle cx={cx - 22} cy={cy + 1} r={9 + 2 * awake} fill={C.eye} />
        <circle cx={cx + 26} cy={cy + 1} r={9 + 2 * awake} fill={C.eye} />
        <circle cx={cx - 18} cy={cy - 3} r={3.5} fill={C.white} />
        <circle cx={cx + 30} cy={cy - 3} r={3.5} fill={C.white} />
      </g>
      <ellipse cx={cx - 40} cy={cy + 24} rx={12} ry={8} fill={C.blush} opacity={0.7} />
      <ellipse cx={cx + 44} cy={cy + 24} rx={12} ry={8} fill={C.blush} opacity={0.7} />
      <path d={`M${cx - 8} ${cy + 30} q8 7 16 0`} stroke={C.lip} strokeWidth={4} fill="none" strokeLinecap="round" opacity={1 - awake} />
      <ellipse cx={cx + 2} cy={cy + 32} rx={6 + 4 * f.babyFuss} ry={(6 + 7 * f.babyFuss) * awake} fill={C.lip} opacity={awake} />
    </g>
  );
};

/** Mãe morena de cabelo cacheado (ou a personagem branca do Reel 1, via MaeContext), com o bebê no colo. 600×700 box, bottom cut by the chair. */
export const Mom: React.FC<{f: Face; t: number; blink: number; headband?: string}> = ({f, t, blink, headband}) => {
  const C = useC();
  const mae = React.useContext(MaeContext);
  if (mae === 'branca') return <MomBranca f={f} t={t} blink={blink} />;
  const smileY = 320 + f.smile * 22;
  const mouthW = 30 + 10 * Math.max(0, f.smile);
  const bigSmile = clamp((f.smile - 0.75) * 4);
  const browLift = f.brow * 8;
  const hug = f.hug;
  const lift = hug * 12;
  return (
    <svg viewBox="0 0 600 700" width="100%" height="100%" style={{overflow: 'visible', display: 'block'}}>
      {/* hair volume behind */}
      <ellipse cx={300} cy={262} rx={172} ry={190} fill={C.hair} />
      {CURLS.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={C.hair} />
      ))}
      <CurlMarks pts={CURLS} />

      {/* body */}
      <rect x={272} y={334} width={56} height={60} fill={C.skinShade} />
      <path d="M96 720 C96 482 168 390 300 390 C432 390 504 482 504 720 Z" fill={C.sage} />
      <path d="M262 390 Q300 432 338 390" fill={C.skinShade} />
      <path d="M248 390 Q300 448 352 390" stroke={C.sageDark} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.45} />

      {/* face */}
      <ellipse cx={300} cy={240} rx={140} ry={150} fill={C.skin} />
      {headband ? <path d="M178 116 Q300 34 422 116" stroke={headband} strokeWidth={20} fill="none" strokeLinecap="round" /> : null}
      {FRINGE.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={C.hair} />
      ))}
      <CurlMarks pts={FRINGE} every={2} />

      <path d={`M220 ${204 - browLift + f.tired * 4 + (f.brow < 0 ? -f.brow * 6 : 0)} q24 ${-10 - browLift * 0.5} 48 ${f.brow < 0 ? -f.brow * 8 : 0}`} stroke={C.hair} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d={`M332 ${204 - browLift + f.tired * 4 + (f.brow < 0 ? f.brow * 2 : 0)} q24 ${-10 - browLift * 0.5 + (f.brow < 0 ? -f.brow * 8 : 0)} 48 ${f.brow < 0 ? f.brow * 2 : 0}`} stroke={C.hair} strokeWidth={8} fill="none" strokeLinecap="round" />

      <Eye x={244} f={f} t={t} blink={blink} side={-1} />
      <Eye x={356} f={f} t={t} blink={blink} side={1} />

      {/* nose */}
      <path d="M292 286 q8 6 16 0" stroke={C.skinShade} strokeWidth={5} fill="none" strokeLinecap="round" />
      <ellipse cx={208} cy={304} rx={26} ry={15} fill={C.blush} opacity={0.4 + 0.45 * f.blush} />
      <ellipse cx={392} cy={304} rx={26} ry={15} fill={C.blush} opacity={0.4 + 0.45 * f.blush} />

      <path d={`M${300 - mouthW} 322 Q300 ${smileY} ${300 + mouthW} 322`} stroke={C.lip} strokeWidth={7} fill="none" strokeLinecap="round" opacity={1 - bigSmile} />
      <path d={`M${300 - mouthW} 318 Q300 ${318 + 50} ${300 + mouthW} 318 Z`} fill={C.lip} stroke={C.lip} strokeWidth={6} strokeLinejoin="round" opacity={bigSmile} />
      <path d={`M${300 - mouthW + 10} 320 L${300 + mouthW - 10} 320 L${300 + mouthW - 16} 330 L${300 - mouthW + 16} 330 Z`} fill={C.white} opacity={bigSmile} />

      <g opacity={f.sweat} transform={`translate(0, ${f.sweat * 10})`}>
        <path d="M446 168 q-16 26 0 34 q16 -8 0 -34 z" fill={C.cream} stroke={C.brownSoft} strokeWidth={4} />
      </g>

      {/* arms: upper arms down the sides, forearms under the bundle */}
      <path d={`M150 470 C116 560 130 640 200 ${656 - lift}`} stroke={C.sage} strokeWidth={72} fill="none" strokeLinecap="round" />
      <path d={`M450 470 C484 560 470 640 400 ${656 - lift}`} stroke={C.sage} strokeWidth={72} fill="none" strokeLinecap="round" />
      <path d={`M200 ${652 - lift} L400 ${652 - lift}`} stroke={C.skin} strokeWidth={58} strokeLinecap="round" />

      {/* baby bundle rests on the forearms; nothing covers the face */}
      <g transform={`translate(0, ${-lift})`}>
        <ellipse cx={312} cy={560} rx={178} ry={96} transform="rotate(-8, 312, 560)" fill={C.blanket} />
        <path d="M168 586 Q310 664 476 540" stroke={C.blanketShade} strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d="M300 520 Q380 494 452 516" stroke={C.blanketShade} strokeWidth={8} fill="none" strokeLinecap="round" />
        <circle cx={318} cy={532} r={17} fill={C.baby} />
        <Baby f={f} t={t} />
      </g>
      {/* hands hold the bundle from the sides */}
      <ellipse cx={142} cy={590 - lift} rx={30} ry={36} fill={C.skin} />
      <ellipse cx={478} cy={570 - lift} rx={30} ry={36} fill={C.skin} />
    </svg>
  );
};
