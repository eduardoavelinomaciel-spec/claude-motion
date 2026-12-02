import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BASE, useFonts} from './BrotinhoR01';
import {Face, Mom} from './Mom';
import {C} from './util';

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
