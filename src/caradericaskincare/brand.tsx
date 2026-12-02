import React from 'react';
import {AbsoluteFill} from 'remotion';
import {rand} from '../lib';
import {F, H, P, W} from './theme';

/** Espuma: bolhas subindo devagar, sempre em movimento. */
export const Foam: React.FC<{t: number}> = ({t}) => (
  <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
    {Array.from({length: 18}, (_, i) => {
      const r = 10 + rand(i) * 34;
      const speed = 22 + rand(i + 40) * 30;
      const y = ((rand(i + 7) * (H + 200) - t * speed) % (H + 200) + H + 200) % (H + 200) - 100;
      const x = 60 + rand(i + 19) * (W - 120) + Math.sin(t * 0.7 + i) * 14;
      return (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          fill="none"
          stroke={i % 3 === 0 ? P.gold : P.rose}
          strokeWidth={2.5}
          opacity={0.38}
        />
      );
    })}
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
    <Foam t={t} />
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

