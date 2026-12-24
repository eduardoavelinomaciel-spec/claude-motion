import React from 'react';
import {C} from './util';

const BULBS = [C.sun, C.blush, C.cream, C.pot];

/** Enfeites de Natal do cenário (peças com "natal": true): pisca-pisca no varão da cortina e arvorezinha atrás da poltrona.
 * Tudo parado: o cenário fixo não pisca. */
export const Natal: React.FC = () => {
  const x0 = 222, w = 159, y0 = 756, sag = 74;
  const bulbs = Array.from({length: 4}).flatMap((_, s) =>
    [0.14, 0.38, 0.62, 0.86].map((k) => ({x: x0 + w * (s + k), y: y0 + 4 * (sag / 2) * k * (1 - k)})),
  );
  const balls: Array<[number, number, number]> = [
    [978, 1262, 0], [930, 1330, 1], [1010, 1352, 2], [962, 1400, 3], [1036, 1452, 0], [990, 1500, 1], [1046, 1562, 3], [986, 1590, 2],
  ];
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      {/* arvorezinha */}
      <rect x={958} y={1590} width={34} height={70} rx={8} fill={C.brownSoft} />
      <path d="M975 1330 L1090 1610 Q975 1650 860 1610 Z" fill={C.sageDark} />
      <path d="M975 1240 L1066 1480 Q975 1514 884 1480 Z" fill={C.sage} />
      <path d="M975 1160 L1040 1350 Q975 1378 910 1350 Z" fill={C.sageLight} />
      <path d="M922 1322 Q970 1366 1026 1374 M900 1446 Q970 1498 1048 1510" stroke={C.cream} strokeWidth={7} fill="none" strokeLinecap="round" />
      {balls.map(([x, y, c], i) => <circle key={i} cx={x} cy={y} r={12} fill={BULBS[c]} />)}
      <path d="M0 -34 L9 -11 L33 -10 L14 5 L20 28 L0 15 L-20 28 L-14 5 L-33 -10 L-9 -11 Z" fill={C.sun} transform="translate(975 1156)" />
      {/* pisca-pisca */}
      <path d={`M${x0} ${y0} ${Array.from({length: 4}).map(() => `q${w / 2} ${sag} ${w} 0`).join(' ')}`} stroke={C.brownSoft} strokeWidth={5} fill="none" strokeLinecap="round" />
      {bulbs.map(({x, y}, i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle cy={16} r={26} fill={BULBS[i % 4]} opacity={0.28} />
          <rect x={-5} y={-2} width={10} height={9} rx={3} fill={C.brownSoft} />
          <ellipse cy={17} rx={9} ry={13} fill={BULBS[i % 4]} />
        </g>
      ))}
    </svg>
  );
};
