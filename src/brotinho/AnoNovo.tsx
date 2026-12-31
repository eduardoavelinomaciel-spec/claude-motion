import React from 'react';
import {C, F} from './util';

const FLAGS: Array<[string, string]> = [['', C.sun], ['2', C.blush], ['0', C.cream], ['2', C.sun], ['7', C.blush], ['', C.cream]];
const BALOES: Array<[number, number, number, string]> = [[948, 1290, 50, C.blush], [1020, 1262, 46, C.cream], [990, 1184, 52, C.sun]];

/** Enfeites de Ano Novo do cenário (peças com "anoNovo": true): bandeirinhas "2027" no varão da cortina e balões atrás
 * da poltrona. Tudo parado: o cenário fixo não pisca. */
export const AnoNovo: React.FC = () => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
    {BALOES.map(([x, y, r, cor], i) => (
      <g key={i}>
        <path d={`M${x} ${y + r * 1.2} Q${x - 22} ${y + 190} 985 1640`} stroke={C.brownSoft} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d={`M${x - 10} ${y + r * 1.2 + 12} L${x} ${y + r * 1.2 - 6} L${x + 10} ${y + r * 1.2 + 12} Z`} fill={cor} />
        <ellipse cx={x} cy={y} rx={r} ry={r * 1.2} fill={cor} />
        <ellipse cx={x - r * 0.35} cy={y - r * 0.5} rx={r * 0.14} ry={r * 0.26} fill={C.bgLight} opacity={0.75} transform={`rotate(24 ${x - r * 0.35} ${y - r * 0.5})`} />
      </g>
    ))}
    <path d="M985 1634 L1012 1668 Q985 1680 958 1668 Z" fill={C.sageDark} />
    {FLAGS.map(([n, cor], i) => {
      const x = 540 + (i - 2.5) * 100;
      return (
        <g key={i} transform={`translate(${x} 758)`}>
          <path d="M-44 0 L44 0 L44 46 L0 78 L-44 46 Z" fill={cor} stroke={C.brownSoft} strokeWidth={3} strokeLinejoin="round" />
          {n ? (
            <text y={51} textAnchor="middle" fontFamily={F.round} fontWeight={600} fontSize={54} fill={C.brown}>{n}</text>
          ) : (
            <path transform="translate(0 32) scale(.62)" d="M0 -34 L9 -11 L33 -10 L14 5 L20 28 L0 15 L-20 28 L-14 5 L-33 -10 L-9 -11 Z" fill={cor === C.cream ? C.sun : C.cream} />
          )}
        </g>
      );
    })}
  </svg>
);
