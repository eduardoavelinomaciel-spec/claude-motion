import React from 'react';
import {AbsoluteFill} from 'remotion';
import {F, H, P, W} from './theme';

/**
 * Ondas na água: anéis finos que saem da borda de um objeto quando algo pousa na tela,
 * como uma gota caindo. Cada tempo em `times` solta 3 anéis.
 */
export const Ripples: React.FC<{t: number; x: number; y: number; r0: number; times: number[]}> = ({
  t,
  x,
  y,
  r0,
  times,
}) => (
  <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
    {times.flatMap((t0, i) =>
      [0, 1, 2].map((j) => {
        const p = (t - t0 - j * 0.17) / 2.4;
        if (p <= 0 || p >= 1) return null;
        const k = 1 - Math.pow(1 - p, 3);
        return (
          <circle
            key={`${i}-${j}`}
            cx={x}
            cy={y}
            r={r0 + 18 + k * 560}
            fill="none"
            stroke={j === 1 ? P.gold : P.roseDeep}
            strokeWidth={2.5 - j * 0.5}
            opacity={0.42 * Math.pow(1 - p, 1.6)}
          />
        );
      }),
    )}
  </svg>
);

export const Backdrop: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{background: P.cream}}>
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 70% 40% at ${50 + Math.sin(t * 0.3) * 6}% 18%, ${P.blush} 0%, rgba(244,220,214,0) 70%)`,
      }}
    />
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 60% 35% at ${46 + Math.cos(t * 0.25) * 6}% 92%, rgba(169,187,160,0.38) 0%, rgba(169,187,160,0) 70%)`,
      }}
    />
  </AbsoluteFill>
);

export const Label: React.FC<{children: React.ReactNode; color: string; style?: React.CSSProperties}> = ({
  children,
  color,
  style,
}) => (
  <div
    style={{
      fontFamily: F.sans,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '0.22em',
      textTransform: 'uppercase',
      color,
      ...style,
    }}
  >
    {children}
  </div>
);

