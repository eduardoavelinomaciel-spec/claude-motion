import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {rand} from '../lib';
import {F, P} from './theme';

// Identidade v2: marfim acetinado, poeira dourada, moldura em fio de ouro.

/** Poeira dourada: pontos finos que flutuam e cintilam devagar. */
export const GoldDust: React.FC<{t: number}> = ({t}) => {
  const {width, height} = useVideoConfig();
  return (
    <svg width={width} height={height} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: 46}, (_, i) => {
        const r = 1.2 + rand(i) * 2.6;
        const speed = 6 + rand(i + 40) * 12;
        const y = ((rand(i + 7) * (height + 80) - t * speed) % (height + 80) + height + 80) % (height + 80) - 40;
        const x = 70 + rand(i + 19) * (width - 140) + Math.sin(t * 0.4 + i) * 10;
        const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * (1 + rand(i + 3) * 1.5) + i * 1.7));
        return <circle key={i} cx={x} cy={y} r={r} fill={P.gold} opacity={0.55 * tw} />;
      })}
    </svg>
  );
};

/** Moldura em fio de ouro, com cantos marcados. */
export const Frame: React.FC<{inset?: number; opacity?: number}> = ({inset = 44, opacity = 1}) => {
  const {width, height} = useVideoConfig();
  const c = 26;
  const corners = [
    [inset, inset, 1, 1],
    [width - inset, inset, -1, 1],
    [inset, height - inset, 1, -1],
    [width - inset, height - inset, -1, -1],
  ];
  return (
    <svg width={width} height={height} style={{position: 'absolute', inset: 0, opacity}}>
      <rect
        x={inset}
        y={inset}
        width={width - inset * 2}
        height={height - inset * 2}
        fill="none"
        stroke={P.gold}
        strokeWidth={1.5}
        opacity={0.7}
      />
      {corners.map(([x, y, dx, dy], i) => (
        <path
          key={i}
          d={`M ${x + dx * 12} ${y + dy * (12 + c)} L ${x + dx * 12} ${y + dy * 12} L ${x + dx * (12 + c)} ${y + dy * 12}`}
          fill="none"
          stroke={P.gold}
          strokeWidth={1.5}
        />
      ))}
    </svg>
  );
};

export const Backdrop: React.FC<{t: number; frame?: boolean}> = ({t, frame = true}) => {
  const sweep = ((t * 0.09) % 1.6) - 0.3;
  return (
    <AbsoluteFill style={{background: P.cream}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 80% 45% at ${50 + Math.sin(t * 0.2) * 5}% 22%, ${P.blush} 0%, rgba(238,217,210,0) 72%)`,
          opacity: 0.85,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 70% 38% at ${50 + Math.cos(t * 0.17) * 5}% 96%, rgba(169,183,160,0.26) 0%, rgba(169,183,160,0) 72%)`,
        }}
      />
      {/* brilho acetinado atravessando devagar */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(115deg, rgba(255,255,255,0) ${(sweep - 0.18) * 100}%, rgba(255,252,246,0.55) ${sweep * 100}%, rgba(255,255,255,0) ${(sweep + 0.18) * 100}%)`,
        }}
      />
      <GoldDust t={t} />
      {frame && <Frame />}
    </AbsoluteFill>
  );
};

export const Label: React.FC<{children: React.ReactNode; color: string; style?: React.CSSProperties}> = ({
  children,
  color,
  style,
}) => (
  <div
    style={{
      fontFamily: F.sans,
      fontWeight: 500,
      fontSize: 30,
      letterSpacing: '0.34em',
      textTransform: 'uppercase',
      color,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Rótulo entre dois fios: ——  DEPOIS  ——. `k` estende os fios. */
export const RuledLabel: React.FC<{children: React.ReactNode; color: string; k?: number; width?: number}> = ({
  children,
  color,
  k = 1,
  width = 70,
}) => (
  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22}}>
    <div style={{width: width * k, height: 1.5, background: P.gold}} />
    <Label color={color} style={{marginRight: '-0.34em'}}>
      {children}
    </Label>
    <div style={{width: width * k, height: 1.5, background: P.gold}} />
  </div>
);

/** Monograma CR num losango de fio dourado. */
export const Monogram: React.FC<{size?: number; color?: string}> = ({size = 120, color = P.gold}) => (
  <svg width={size} height={size} viewBox="-60 -60 120 120" style={{display: 'block', overflow: 'visible'}}>
    <rect x={-40} y={-40} width={80} height={80} transform="rotate(45)" fill="none" stroke={color} strokeWidth={1.6} />
    <rect x={-34} y={-34} width={68} height={68} transform="rotate(45)" fill="none" stroke={color} strokeWidth={0.8} />
    <text
      x={0}
      y={13}
      textAnchor="middle"
      fontFamily={F.serif}
      fontSize={38}
      fontWeight={500}
      letterSpacing="0.04em"
      fill={color}
    >
      CR
    </text>
  </svg>
);

/** Brilho de quatro pontas. */
export const Sparkle: React.FC<{x: number; y: number; s: number; color?: string}> = ({x, y, s, color = P.gold}) => (
  <path
    d={`M ${x} ${y - s} Q ${x} ${y} ${x + s * 0.8} ${y} Q ${x} ${y} ${x} ${y + s} Q ${x} ${y} ${x - s * 0.8} ${y} Q ${x} ${y} ${x} ${y - s} Z`}
    fill={color}
  />
);
