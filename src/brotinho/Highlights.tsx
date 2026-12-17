import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Sprout} from './Logo';
import {C} from './util';

// Instagram highlight covers: uploaded as a 1080×1920 story, then cropped to a centred circle.
// Everything that matters sits inside the cream disc in the middle of the frame.

const S = {stroke: C.brown, strokeWidth: 7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
const heart = (x: number, y: number, k: number, fill: string) => (
  <path d="M0 9 C-11 2 -11 -9 -4.5 -9 C-1.8 -9 0 -6.5 0 -5 C0 -6.5 1.8 -9 4.5 -9 C11 -9 11 2 0 9 Z" fill={fill} transform={`translate(${x} ${y}) scale(${k})`} />
);
const star = (x: number, y: number, k: number) => (
  <path d="M0 -14 L3.5 -3.5 L14 0 L3.5 3.5 L0 14 L-3.5 3.5 L-14 0 L-3.5 -3.5 Z" fill={C.sun} transform={`translate(${x} ${y}) scale(${k})`} />
);

const ICONS: Record<string, React.ReactNode> = {
  inicio: null,
  rotina: (
    <g>
      <circle cx={100} cy={106} r={70} fill={C.cream} {...S} />
      <circle cx={100} cy={106} r={56} fill="none" stroke={C.sageLight} strokeWidth={10} opacity={0.6} />
      {[0, 90, 180, 270].map((a) => <line key={a} x1={100} y1={52} x2={100} y2={62} {...S} transform={`rotate(${a} 100 106)`} />)}
      <line x1={100} y1={106} x2={100} y2={70} stroke={C.sageDark} strokeWidth={9} strokeLinecap="round" />
      <line x1={100} y1={106} x2={128} y2={120} stroke={C.brown} strokeWidth={9} strokeLinecap="round" />
      <circle cx={100} cy={106} r={7} fill={C.brown} />
      <path d="M44 48 q-8 -14 6 -22 M156 48 q8 -14 -6 -22" {...S} fill="none" />
      {heart(152, 168, 2.1, C.blush)}
    </g>
  ),
  cuidado: (
    <g>
      <path d="M86 58 q-12 -14 0 -26 q12 -12 0 -24" {...S} stroke={C.sageDark} fill="none" opacity={0.8} />
      <path d="M114 58 q-12 -14 0 -26" {...S} stroke={C.sageDark} fill="none" opacity={0.8} />
      <path d="M40 76 h120 v28 q0 58 -60 58 q-60 0 -60 -58 z" fill={C.cream} {...S} />
      <path d="M160 92 q34 0 30 26 q-4 24 -38 22" {...S} fill="none" />
      <path d="M44 88 h112" stroke={C.sage} strokeWidth={10} />
      {heart(100, 120, 2.4, C.blush)}
      <path d="M24 176 h152" {...S} />
    </g>
  ),
  app: (
    <g>
      <rect x={52} y={18} width={96} height={168} rx={22} fill={C.cream} {...S} />
      <rect x={64} y={40} width={72} height={118} rx={10} fill={C.bgLight} />
      <line x1={88} y1={30} x2={112} y2={30} {...S} />
      <g transform="translate(100 82) scale(0.34) translate(-100 -100)">
        <path d="M100 160 C100 128 96 104 104 76" stroke={C.sageDark} strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d="M103 80 C70 46 26 56 22 86 C56 106 86 102 103 80 Z" fill={C.sage} />
        <path d="M105 76 C124 34 170 28 184 56 C160 88 128 92 105 76 Z" fill={C.sageLight} />
      </g>
      <rect x={74} y={118} width={52} height={9} rx={4.5} fill={C.sage} />
      <rect x={80} y={134} width={40} height={9} rx={4.5} fill={C.blanketShade} />
      <line x1={92} y1={172} x2={108} y2={172} {...S} />
      {heart(160, 40, 2.1, C.blush)}
    </g>
  ),
  mitos: (
    <g>
      <path d="M18 34 h96 q14 0 14 14 v50 q0 14 -14 14 h-58 l-22 20 v-20 h-16 q-14 0 -14 -14 v-50 q0 -14 14 -14 z" fill={C.cream} {...S} />
      <path d="M58 60 q0 -14 14 -14 q14 0 14 12 q0 10 -12 14 v8" stroke={C.sageDark} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={74} cy={96} r={6} fill={C.sageDark} />
      <path d="M100 96 h82 q12 0 12 12 v46 q0 12 -12 12 h-12 v18 l-20 -18 h-50 q-12 0 -12 -12 v-46 q0 -12 12 -12 z" fill={C.sage} {...S} />
      <line x1={141} y1={112} x2={141} y2={140} stroke={C.cream} strokeWidth={11} strokeLinecap="round" />
      <circle cx={141} cy={155} r={6.5} fill={C.cream} />
    </g>
  ),
  bastidores: (
    <g>
      <rect x={40} y={26} width={112} height={150} rx={14} fill={C.cream} {...S} />
      <rect x={40} y={26} width={26} height={150} rx={10} fill={C.sage} {...S} />
      {[58, 84, 110].map((y) => <line key={y} x1={82} y1={y} x2={136} y2={y} stroke={C.blanketShade} strokeWidth={8} strokeLinecap="round" />)}
      {heart(108, 140, 1.9, C.blush)}
      <g transform="rotate(32 150 120)">
        <rect x={140} y={44} width={22} height={112} rx={6} fill={C.sun} {...S} />
        <path d="M140 156 l11 24 l11 -24 z" fill={C.cream} {...S} />
        <rect x={140} y={44} width={22} height={18} rx={6} fill={C.blush} {...S} />
      </g>
      {star(36, 22, 0.9)}
    </g>
  ),
  noite: (
    <g>
      <path d="M92 30 a72 72 0 1 0 76 92 a58 58 0 1 1 -76 -92 z" fill={C.sun} {...S} />
      <path d="M82 116 q10 8 20 0" {...S} fill="none" />
      <path d="M66 98 q6 5 12 0 M106 98 q6 5 12 0" {...S} fill="none" />
      <ellipse cx={62} cy={118} rx={10} ry={6} fill={C.blush} opacity={0.6} />
      {star(150, 44, 1.3)}
      {star(176, 82, 0.8)}
      {star(36, 40, 0.9)}
    </g>
  ),
};

export const HIGHLIGHTS = Object.keys(ICONS);

export const HighlightCover: React.FC<{icon: string}> = ({icon}) => (
  <AbsoluteFill style={{background: C.bg, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{width: 820, height: 820, borderRadius: 410, background: C.cream, boxShadow: `inset 0 0 0 22px ${C.bgLight}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      {icon === 'inicio' ? (
        <Sprout size={500} />
      ) : (
        <svg width={500} height={500} viewBox="0 0 200 200" style={{overflow: 'visible'}}>
          {ICONS[icon]}
        </svg>
      )}
    </div>
  </AbsoluteFill>
);
