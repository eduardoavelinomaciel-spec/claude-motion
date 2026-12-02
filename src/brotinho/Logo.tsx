import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BASE, Heart, useFonts} from './BrotinhoR01';
import {Face, Mom} from './Mom';
import {C, F} from './util';

const PORTRAIT: Face = {...BASE, tired: 0, smile: 0.62, blush: 0.9, brow: 0.25, open: 1.02};

/** One leaf pointing up in a 40×60 box. */
const Leaf: React.FC<{color: string}> = ({color}) => <path d="M0 -30 C22 -14 20 14 0 30 C-20 14 -22 -14 0 -30 Z" fill={color} />;

/** Wreath of leaves with little flowers, like the first logo, around the halo. */
const Wreath: React.FC = () => {
  const n = 22;
  const items = Array.from({length: n}).map((_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const r = 470;
    const x = 540 + r * Math.cos(a);
    const y = 540 + r * Math.sin(a);
    const deg = (a * 180) / Math.PI + 90;
    return {x, y, deg, i};
  });
  const tones = [C.sage, C.sageLight, C.sageDark];
  return (
    <svg width={1080} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {items.map(({x, y, deg, i}) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${deg})`}>
          <g transform="translate(-16 0) rotate(-38)"><Leaf color={tones[i % 3]} /></g>
          <g transform="translate(16 0) rotate(38)"><Leaf color={tones[(i + 1) % 3]} /></g>
          {i % 2 === 0 ? (
            <g transform="translate(0 30)">
              <circle r={13} fill={C.blush} />
              <circle r={5.5} fill={C.cream} />
            </g>
          ) : null}
        </g>
      ))}
    </svg>
  );
};

/** Profile picture: mother and baby inside a halo, framed by a wreath of leaves and flowers. */
export const LogoPerfil: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, ${C.bgLight} 0%, ${C.bg} 75%)`}}>
      <Wreath />
      <div style={{position: 'absolute', left: 540 - 415, top: 540 - 415, width: 830, height: 830, borderRadius: '50%', background: `radial-gradient(circle at 50% 42%, ${C.cream} 0%, ${C.halo} 80%)`}} />
      {/* like the first logo, she rises out of the halo down to the bottom edge */}
      <div style={{position: 'absolute', left: 540 - 380, top: 236, width: 760, height: 887}}>
        <Mom f={PORTRAIT} t={0.35} blink={1} headband={C.blush} />
      </div>
    </AbsoluteFill>
  );
};

// Earlier logo variants, kept on request (nothing is deleted).

/** Brand mark: a sprout whose two leaves meet as a heart. Drawn in a 200×200 box. */
export const Sprout: React.FC<{size: number; leaf?: string; leafLight?: string; stem?: string; dot?: string}> = ({
  size, leaf = C.sage, leafLight = C.sageLight, stem = C.sageDark, dot = C.blush,
}) => {
  const half = 'M100 132 C52 104 40 66 62 52 C78 42 96 54 100 70 Z';
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" style={{display: 'block', overflow: 'visible'}}>
      <path d="M100 186 C100 166 98 150 100 128" stroke={stem} strokeWidth={13} fill="none" strokeLinecap="round" />
      <g transform="rotate(-10 100 132)">
        <path d={half} fill={leaf} />
        <path d="M94 116 C80 100 70 86 68 70" stroke={C.sageDark} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.35} />
      </g>
      <g transform="rotate(10 100 132) translate(200 0) scale(-1 1)">
        <path d={half} fill={leafLight} />
        <path d="M94 116 C80 100 70 86 68 70" stroke={C.sageDark} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.3} />
      </g>
    </svg>
  );
};

/** Circle-safe profile picture: mother and baby on peach, with a sage ring. */
export const LogoPerfilAnel: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: '50%', overflow: 'hidden', background: `radial-gradient(circle at 50% 40%, ${C.bgLight} 0%, ${C.bg} 70%)`}}>
        <div style={{position: 'absolute', left: 540 - 400, top: 190, width: 800, height: 933}}>
          <Mom f={PORTRAIT} t={0.35} blink={1} />
        </div>
      </div>
      <div style={{position: 'absolute', inset: 22, borderRadius: '50%', border: `22px solid ${C.sage}`}} />
      <div style={{position: 'absolute', left: 760, top: 150}}>
        <Heart size={70} color={C.blush} />
      </div>
      <div style={{position: 'absolute', left: 230, top: 210, transform: 'rotate(-14deg)'}}>
        <Heart size={44} color={C.sageDark} />
      </div>
    </AbsoluteFill>
  );
};

/** Horizontal logo: sprout-heart mark + wordmark. `bg` false renders on transparent. */
export const LogoHorizontal: React.FC<{bg?: boolean}> = ({bg = true}) => {
  useFonts();
  return (
    <AbsoluteFill style={{background: bg ? C.bgLight : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 56}}>
        <div style={{width: 360, height: 360, borderRadius: 180, background: C.cream, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 14px 0 ${C.bgDeep}`}}>
          <Sprout size={250} />
        </div>
        <div style={{fontFamily: F.round, color: C.brown, letterSpacing: '-0.02em'}}>
          <div style={{fontSize: 220, fontWeight: 600, lineHeight: 0.92}}>Brotinho</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 8}}>
            <span style={{fontSize: 150, fontWeight: 600, lineHeight: 1, color: C.sageDark}}>de Mãe</span>
            <Heart size={96} color={C.blush} />
          </div>
          <div style={{fontFamily: F.round, fontSize: 50, fontWeight: 500, color: C.brownSoft, marginTop: 22, letterSpacing: '0.01em'}}>maternidade com apoio e carinho</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Square symbol for highlight covers and small uses. */
export const LogoSimbolo: React.FC<{bg?: string}> = ({bg = C.bg}) => (
  <AbsoluteFill style={{background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{width: 760, height: 760, borderRadius: 380, background: C.cream, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Sprout size={520} />
    </div>
  </AbsoluteFill>
);

/** First draft of the symbol (sprout out of a heart), kept on request. */
export const SproutCereja: React.FC<{size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 200 200" style={{display: 'block', overflow: 'visible'}}>
    <path d="M100 150 C100 118 96 96 104 70" stroke={C.sageDark} strokeWidth={13} fill="none" strokeLinecap="round" />
    <path d="M103 74 C70 40 26 50 22 80 C56 100 86 96 103 74 Z" fill={C.sage} />
    <path d="M105 70 C124 28 170 22 184 50 C160 82 128 86 105 70 Z" fill={C.sageLight} />
    <path d="M100 190 C58 166 50 136 70 128 C84 122 96 132 100 140 C104 132 116 122 130 128 C150 136 142 166 100 190 Z" fill={C.blush} />
  </svg>
);

export const LogoSimboloCereja: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{width: 760, height: 760, borderRadius: 380, background: C.cream, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <SproutCereja size={520} />
    </div>
  </AbsoluteFill>
);
