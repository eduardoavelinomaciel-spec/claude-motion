import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Grain} from '../components/primitives';
import {useFonts} from '../components/useFonts';
import {F, P, W} from './theme';

// Capas dos Destaques do Instagram (1080x1920). O Instagram recorta um círculo no centro:
// tudo o que importa fica dentro de r ≈ 400 a partir do meio. Sem texto: o nome vai no Instagram.

export const DESTAQUES = ['comece', 'quiz', 'mitos', 'rotina', 'duvidas', 'app'] as const;
export type Destaque = (typeof DESTAQUES)[number];

const CY = 960;
const STROKE = {strokeWidth: 14, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none'};
const star = (x: number, y: number, s: number) =>
  `M ${x} ${y - s} Q ${x} ${y} ${x + s} ${y} Q ${x} ${y} ${x} ${y + s} Q ${x} ${y} ${x - s} ${y} Q ${x} ${y} ${x} ${y - s} Z`;

/** Comece aqui: brilho dourado grande com dois menores. */
const Comece = () => (
  <g>
    <path d={star(-20, 20, 150)} fill={P.gold} />
    <path d={star(130, -130, 52)} fill={P.roseDeep} />
    <path d={star(150, 120, 34)} fill={P.wine} />
  </g>
);

/** Quiz: três opções, a do meio marcada. */
const Quiz = () => (
  <g>
    {[-130, 0, 130].map((y, i) => (
      <g key={y}>
        <rect x={-190} y={y - 48} width={380} height={96} rx={48} fill={i === 1 ? P.sageDeep : P.white} />
        {i !== 1 && <rect x={-190} y={y - 48} width={380} height={96} rx={48} {...STROKE} strokeWidth={8} stroke={P.rose} />}
        <text
          x={-130}
          y={y + 22}
          textAnchor="middle"
          fontFamily={F.serif}
          fontStyle="italic"
          fontSize={66}
          fill={i === 1 ? P.white : P.roseDeep}
        >
          {'ABC'[i]}
        </text>
        {i === 1 ? (
          <path d={`M 90 ${y} l 26 28 l 48 -54`} {...STROKE} stroke={P.white} />
        ) : (
          <line x1={-70} x2={110} y1={y} y2={y} {...STROKE} strokeWidth={10} stroke={P.rose} />
        )}
      </g>
    ))}
  </g>
);

/** Mitos: metade ✕ em rosé, metade ✓ em sálvia. */
const Mitos = () => (
  <g>
    <circle cx={-92} cy={0} r={118} fill={P.roseDeep} />
    <path d="M -132 -40 L -52 40 M -52 -40 L -132 40" {...STROKE} stroke={P.white} strokeWidth={18} />
    <circle cx={92} cy={0} r={118} fill={P.sageDeep} />
    <path d="M 44 2 L 78 38 L 142 -34" {...STROKE} stroke={P.white} strokeWidth={18} />
  </g>
);

/** Dúvidas: balão de conversa com "?". */
const Duvidas = () => (
  <g>
    <path
      d="M -190 -150 Q -190 -190 -150 -190 L 150 -190 Q 190 -190 190 -150 L 190 90 Q 190 130 150 130 L -40 130 L -120 200 L -110 130 L -150 130 Q -190 130 -190 90 Z"
      {...STROKE}
      fill={P.white}
      stroke={P.wine}
    />
    <text x={0} y={60} textAnchor="middle" fontFamily={F.serif} fontStyle="italic" fontSize={260} fill={P.roseDeep}>
      ?
    </text>
  </g>
);

/** Rotina: sol (manhã) e lua (noite) lado a lado, o par centrado no círculo. */
const Rotina = () => (
  <g transform="scale(0.88) translate(52 0)">
    <circle cx={-125} cy={0} r={78} fill={P.gold} />
    {Array.from({length: 8}, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return (
        <line
          key={i}
          x1={-125 + Math.cos(a) * 112}
          y1={Math.sin(a) * 112}
          x2={-125 + Math.cos(a) * 146}
          y2={Math.sin(a) * 146}
          {...STROKE}
          stroke={P.gold}
        />
      );
    })}
    <path d="M 175 -110 A 112 112 0 1 0 175 110 A 86 86 0 1 1 175 -110 Z" fill={P.wine} />
  </g>
);

/** App: celular com a rotina marcada. */
const App = () => (
  <g>
    <rect x={-130} y={-215} width={260} height={430} rx={46} {...STROKE} fill={P.white} stroke={P.wine} />
    <line x1={-34} x2={34} y1={-182} y2={-182} {...STROKE} strokeWidth={10} stroke={P.rose} />
    {[-100, -10, 80].map((y, i) => (
      <g key={y}>
        <circle cx={-66} cy={y} r={26} fill={i < 2 ? P.sageDeep : 'none'} stroke={i < 2 ? 'none' : P.rose} strokeWidth={8} />
        {i < 2 && <path d={`M -78 ${y} l 9 10 l 17 -19`} {...STROKE} strokeWidth={8} stroke={P.white} />}
        <line x1={-20} x2={82} y1={y} y2={y} {...STROKE} strokeWidth={12} stroke={i < 2 ? P.roseDeep : P.rose} />
      </g>
    ))}
    <path d={star(118, -200, 44)} fill={P.gold} />
  </g>
);

const ICON: Record<Destaque, React.FC> = {comece: Comece, quiz: Quiz, mitos: Mitos, rotina: Rotina, duvidas: Duvidas, app: App};

export const DestaqueCover: React.FC<{kind: Destaque}> = ({kind}) => {
  useFonts();
  const Icon = ICON[kind];
  return (
    <AbsoluteFill style={{background: P.blush}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, ${P.cream} 0%, ${P.blush} 34%)`, opacity: 0.6}} />
      <svg width={W} height={1920} style={{position: 'absolute', inset: 0}}>
        <circle cx={W / 2} cy={CY} r={380} fill="none" stroke={P.gold} strokeWidth={5} strokeDasharray="3 22" strokeLinecap="round" />
        <g transform={`translate(${W / 2} ${CY}) scale(1.35)`}>
          <Icon />
        </g>
      </svg>
      <Grain frame={0} opacity={0.05} />
    </AbsoluteFill>
  );
};
