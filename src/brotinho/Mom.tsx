import React from 'react';
import {C as BASE, clamp} from './util';

import {Mom as MomBranca} from './v1/Mom';

/** Personagem. 'morena': a das peças até 14/12. 'branca': a personagem já salva do Reel 1 (src/brotinho/v1), principal a partir de 15/12.
 *  'clara': recoloração da morena feita em 14/12 e trocada pela 'branca' a pedido; guardada, sem uso.
 *  'ruiva': criada em 30/12, aprovada, estreia em 09/01/2027: cabelo ruivo ondulado e sardas, mesmo corpo, rosto e bebê das outras.
 *  'claraCoque' e 'claraChanel': opções de cabelo da clara recusadas (30/12), guardadas.
 *  'claraTranca': clara com trança de lado, castanho escuro; aprovada, usar em toda peça nova da clara. */
export type Mae = 'morena' | 'branca' | 'clara' | 'ruiva' | 'claraCoque' | 'claraChanel' | 'claraTranca';
const BRANCA = {...BASE, skin: '#F3D2BD', skinShade: '#DDA98B', hair: '#4A2C1E', hairHi: '#7A5040', lip: '#B4605A', baby: '#F1CDB5', babyShade: '#DCAD92'};
const RUIVA = {...BASE, skin: '#F8DCC8', skinShade: '#E0A98B', hair: '#A9441F', hairHi: '#D0703A', eye: '#2B1A12', lip: '#B85C50', baby: '#F6D5BF', babyShade: '#E2AE92'};
const CLARA_NOVA = {...BRANCA, hair: '#8F5D35', hairHi: '#BE8A55'};
export const MaeContext = React.createContext<Mae>('morena');
const useC = () => {
  const mae = React.useContext(MaeContext);
  return mae === 'clara' || mae === 'claraTranca' ? BRANCA : mae === 'ruiva' ? RUIVA : mae === 'claraCoque' || mae === 'claraChanel' ? CLARA_NOVA : BASE;
};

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

// Ruiva: ondas longas até os ombros, risca de lado. Atrás do corpo, na frente dos ombros e franja.
const Ondas: React.FC<{parte: 'tras' | 'mechas' | 'franja'}> = ({parte}) => {
  const C = useC();
  const fio = (d: string) => <path d={d} stroke={C.hairHi} strokeWidth={6} fill="none" strokeLinecap="round" />;
  if (parte === 'tras') return <path d="M300 28 C400 26 512 92 518 206 C522 250 490 262 494 296 C500 330 530 332 526 372 C522 408 494 412 500 444 C504 470 520 474 508 492 C486 512 440 504 404 480 L196 480 C160 504 114 512 92 492 C80 474 96 470 100 444 C106 412 78 408 74 372 C70 332 100 330 106 296 C110 262 78 250 82 206 C88 92 200 26 300 28 Z" fill={C.hair} />;
  if (parte === 'mechas')
    return (
      <>
        <path d="M440 236 C462 262 440 290 446 318 C452 350 476 356 470 390 C464 420 442 428 450 458 C454 478 470 488 488 498 C506 500 516 478 500 444 C494 412 522 408 526 372 C530 332 500 330 494 296 C490 262 522 250 518 206 Z" fill={C.hair} />
        <path d="M160 236 C138 262 160 290 154 318 C148 350 124 356 130 390 C136 420 158 428 150 458 C146 478 130 488 112 498 C94 500 84 478 100 444 C106 412 78 408 74 372 C70 332 100 330 106 296 C110 262 78 250 82 206 Z" fill={C.hair} />
        {fio('M484 236 C500 262 466 286 472 316 C478 346 504 350 498 382 C492 408 470 416 476 446')}
        {fio('M116 236 C100 262 134 286 128 316 C122 346 96 350 102 382 C108 408 130 416 124 446')}
        {fio('M438 104 C468 126 486 158 486 200')}
        {fio('M162 104 C132 126 114 158 114 200')}
      </>
    );
  return (
    <>
      <path d="M352 84 C330 142 226 146 168 272 C136 222 136 128 214 84 C262 58 322 58 352 84 Z" fill={C.hair} />
      <path d="M340 82 C362 140 418 160 434 270 C470 216 464 126 400 86 C378 72 354 72 340 82 Z" fill={C.hair} />
      {fio('M318 92 C276 122 212 134 176 200')}
      {fio('M276 82 C234 92 190 118 168 160')}
      {fio('M376 98 C410 124 434 156 440 200')}
    </>
  );
};
const Espelho: React.FC<{children: React.ReactNode}> = ({children}) => (
  <>
    {children}
    <g transform="translate(600 0) scale(-1 1)">{children}</g>
  </>
);
/** Opção 1 da clara: coque alto bagunçado, com mechas soltas. */
const Coque: React.FC<{parte: 'tras' | 'frente'}> = ({parte}) => {
  const C = useC();
  const fio = (d: string) => <path d={d} stroke={C.hairHi} strokeWidth={6} fill="none" strokeLinecap="round" />;
  if (parte === 'tras')
    return (
      <>
        <path d="M352 -18 q22 -26 40 -16 M246 -12 q-26 -18 -38 0 M364 40 q30 -4 34 12" stroke={C.hair} strokeWidth={9} fill="none" strokeLinecap="round" />
        <circle cx={300} cy={22} r={66} fill={C.hair} />
        <ellipse cx={300} cy={72} rx={92} ry={30} fill={C.hair} />
        <circle cx={258} cy={34} r={36} fill={C.hair} />
        <circle cx={342} cy={36} r={36} fill={C.hair} />
        {fio('M262 32 C256 -6 304 -24 332 4 C350 26 326 52 302 42 C284 32 296 12 310 18')}
        {fio('M250 56 C268 72 292 74 312 68')}
        <path d="M300 52 C420 52 474 130 470 236 C468 276 446 304 414 316 L186 316 C154 304 132 276 130 236 C126 130 180 52 300 52 Z" fill={C.hair} />
      </>
    );
  return (
    <Espelho>
      <path d="M304 82 C278 142 204 156 164 280 C124 210 142 116 212 78 C250 58 296 60 304 82 Z" fill={C.hair} />
      <path d="M150 236 C126 292 160 326 134 388 C128 404 138 410 150 402 C182 372 186 316 176 254 Z" fill={C.hair} />
      {fio('M276 84 C240 114 190 136 168 196')}
      {fio('M236 82 C196 98 162 130 152 176')}
    </Espelho>
  );
};
/** Opção 2 da clara: chanel liso com franja reta. */
const Chanel: React.FC<{parte: 'tras' | 'frente'}> = ({parte}) => {
  const C = useC();
  const fio = (d: string) => <path d={d} stroke={C.hairHi} strokeWidth={6} fill="none" strokeLinecap="round" />;
  if (parte === 'tras')
    return <path d="M300 32 C436 32 508 118 514 232 C516 300 524 350 510 410 C484 432 446 426 420 404 L180 404 C154 426 116 432 90 410 C76 350 84 300 86 232 C92 118 164 32 300 32 Z" fill={C.hair} />;
  return (
    <>
      <path d="M156 262 C130 120 214 56 300 56 C386 56 470 120 444 262 C440 224 432 200 420 184 Q300 160 180 184 C168 200 160 224 156 262 Z" fill={C.hair} />
      <Espelho>
        <path d="M170 196 C152 270 160 340 186 400 C154 430 116 432 90 410 C76 350 84 300 88 232 Z" fill={C.hair} />
        {fio('M132 200 C116 262 118 320 126 388')}
        {fio('M250 82 C236 106 230 132 228 160')}
        {fio('M206 100 C192 120 184 142 182 166')}
      </Espelho>
      {fio('M300 78 C298 104 298 130 298 154')}
    </>
  );
};
/** Clara: risca de lado e trança grossa sobre o ombro direito da tela (o bebê fica do outro lado). */
const GOMOS = Array.from({length: 5}).map((_, i) => ({x: 458 - Math.sin(i * 0.6) * 8, y: 352 + i * 33, k: 1.32 - i * 0.12}));
const Tranca: React.FC<{parte: 'tras' | 'franja' | 'tranca'}> = ({parte}) => {
  const C = useC();
  const fio = (d: string) => <path d={d} stroke={C.hairHi} strokeWidth={6} fill="none" strokeLinecap="round" />;
  if (parte === 'tras')
    return <path d="M300 34 C424 34 494 118 492 228 C490 292 506 326 494 372 L404 392 L186 330 C140 320 112 290 108 228 C106 118 176 34 300 34 Z" fill={C.hair} />;
  if (parte === 'franja')
    return (
      <>
        <path d="M236 80 C276 156 398 142 438 282 C492 226 474 118 398 76 C350 50 262 52 236 80 Z" fill={C.hair} />
        <path d="M252 76 C242 142 190 166 164 282 C116 220 128 122 202 80 C224 68 250 66 252 76 Z" fill={C.hair} />
        <path d="M130 262 C130 296 158 320 144 366 C142 380 152 384 162 374 C184 344 182 302 174 256 Z" fill={C.hair} />
        {fio('M286 84 C326 118 398 124 436 188')}
        {fio('M340 78 C390 88 440 122 456 172')}
        {fio('M464 214 C474 254 462 286 470 322')}
        {fio('M222 92 C206 128 172 148 156 198')}
      </>
    );
  const fim = GOMOS[GOMOS.length - 1];
  return (
    <>
      <path d={`M${fim.x - 10} ${fim.y + 22} C${fim.x - 30} ${fim.y + 46} ${fim.x - 14} ${fim.y + 58} ${fim.x - 2} ${fim.y + 68} C${fim.x + 18} ${fim.y + 56} ${fim.x + 26} ${fim.y + 44} ${fim.x + 10} ${fim.y + 22} Z`} fill={C.hair} />
      <path d={`M${GOMOS[0].x} ${GOMOS[0].y - 10} ${GOMOS.map(({x, y}) => `L${x} ${y + 14}`).join(' ')}`} stroke={C.hair} strokeWidth={28} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {GOMOS.map(({x, y, k}, i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>
          {[-1, 1].map((d) => (
            <g key={d} transform={`scale(${d} 1)`}>
              <path d="M-2 26 C-2 4 10 -20 32 -24 C48 -14 42 18 -2 32 Z" fill={C.hair} stroke={C.hairHi} strokeWidth={4} strokeLinejoin="round" />
            </g>
          ))}
        </g>
      ))}
      <rect x={fim.x - 15} y={fim.y + 18} width={30} height={16} rx={8} fill={C.blush} />
    </>
  );
};
const SARDAS: Array<[number, number]> = [[190, 292], [204, 284], [220, 290], [198, 302], [214, 304], [380, 290], [396, 284], [410, 292], [386, 304], [402, 302], [284, 276], [316, 276], [300, 270]];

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
      {mae === 'ruiva' ? <Ondas parte="tras" /> : mae === 'claraCoque' ? <Coque parte="tras" /> : mae === 'claraChanel' ? <Chanel parte="tras" /> : mae === 'claraTranca' ? <Tranca parte="tras" /> : (
        <>
          <ellipse cx={300} cy={262} rx={172} ry={190} fill={C.hair} />
          {CURLS.map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={C.hair} />
          ))}
          <CurlMarks pts={CURLS} />
        </>
      )}

      {/* body */}
      <rect x={272} y={334} width={56} height={60} fill={C.skinShade} />
      <path d="M96 720 C96 482 168 390 300 390 C432 390 504 482 504 720 Z" fill={C.sage} />
      <path d="M262 390 Q300 432 338 390" fill={C.skinShade} />
      <path d="M248 390 Q300 448 352 390" stroke={C.sageDark} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.45} />

      {/* face */}
      <ellipse cx={300} cy={240} rx={140} ry={150} fill={C.skin} />
      {headband ? <path d="M178 116 Q300 34 422 116" stroke={headband} strokeWidth={20} fill="none" strokeLinecap="round" /> : null}
      {mae === 'ruiva' ? (
        <>
          <Ondas parte="mechas" />
          <Ondas parte="franja" />
        </>
      ) : mae === 'claraCoque' ? <Coque parte="frente" /> : mae === 'claraChanel' ? <Chanel parte="frente" /> : mae === 'claraTranca' ? <Tranca parte="franja" /> : (
        <>
          {FRINGE.map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={C.hair} />
          ))}
          <CurlMarks pts={FRINGE} every={2} />
        </>
      )}

      <path d={`M220 ${204 - browLift + f.tired * 4 + (f.brow < 0 ? -f.brow * 6 : 0)} q24 ${-10 - browLift * 0.5} 48 ${f.brow < 0 ? -f.brow * 8 : 0}`} stroke={C.hair} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d={`M332 ${204 - browLift + f.tired * 4 + (f.brow < 0 ? f.brow * 2 : 0)} q24 ${-10 - browLift * 0.5 + (f.brow < 0 ? -f.brow * 8 : 0)} 48 ${f.brow < 0 ? f.brow * 2 : 0}`} stroke={C.hair} strokeWidth={8} fill="none" strokeLinecap="round" />

      <Eye x={244} f={f} t={t} blink={blink} side={-1} />
      <Eye x={356} f={f} t={t} blink={blink} side={1} />

      {/* nose */}
      <path d="M292 286 q8 6 16 0" stroke={C.skinShade} strokeWidth={5} fill="none" strokeLinecap="round" />
      <ellipse cx={208} cy={304} rx={26} ry={15} fill={C.blush} opacity={0.4 + 0.45 * f.blush} />
      <ellipse cx={392} cy={304} rx={26} ry={15} fill={C.blush} opacity={0.4 + 0.45 * f.blush} />
      {mae === 'ruiva' ? SARDAS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.2} fill="#C9845F" opacity={0.8} />) : null}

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
      {mae === 'claraTranca' ? <Tranca parte="tranca" /> : null}
    </svg>
  );
};
