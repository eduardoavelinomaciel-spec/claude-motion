import React from 'react';
import {clamp01, lerp} from '../lib';
import {P} from './theme';

// All icons draw in a -100..100 box. `fix` 0→1 moves each one from the mistake to the right way.

const mix = (a: string, b: string, k: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(lerp(v, pb[i], k))).join(',')})`;
};

const STROKE = {strokeWidth: 7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none'};

/** Erro 1: gota de água quente; o vapor some quando vira água morna. */
export const HotDrop: React.FC<{t: number; fix: number}> = ({t, fix}) => {
  const steam = 1 - fix;
  return (
    <g>
      {[-38, 0, 38].map((x, i) => {
        const rise = ((t * 0.55 + i * 0.33) % 1);
        const y = -78 - rise * 22;
        return (
          <path
            key={i}
            d={`M ${x} ${y + 30} q 12 -10 0 -20 q -12 -10 0 -20`}
            stroke={P.roseDeep}
            {...STROKE}
            strokeWidth={6}
            opacity={steam * Math.sin(rise * Math.PI) * 0.95}
          />
        );
      })}
      <path
        d="M 0 -62 C 22 -30 52 0 52 30 C 52 60 28 80 0 80 C -28 80 -52 60 -52 30 C -52 0 -22 -30 0 -62 Z"
        fill={mix(P.roseDeep, P.sage, fix)}
      />
      <path d="M -26 30 C -26 46 -16 56 -4 60" stroke={P.white} {...STROKE} strokeWidth={6} opacity={0.75} />
    </g>
  );
};

/** Erro 2: toalha esfregando; vira batidinhas leves. */
export const Towel: React.FC<{t: number; fix: number}> = ({t, fix}) => {
  const scrub = (1 - fix) * Math.sin(t * Math.PI * 2 * 3.2) * 16;
  const pat = fix * Math.max(0, Math.sin(t * Math.PI * 2 * 1.6)) * 10;
  return (
    <g>
      <g transform={`translate(${scrub - 18} ${-pat})`}>
        <rect x={-54} y={-62} width={108} height={124} rx={18} fill={mix(P.roseDeep, P.sage, fix)} />
        {[-26, 26].map((y) => (
          <line key={y} x1={-54} x2={54} y1={y} y2={y} stroke={P.white} strokeWidth={7} opacity={0.6} />
        ))}
        <path d="M -54 46 l 0 22 M -32 62 l 0 10 M -10 62 l 0 10 M 12 62 l 0 10 M 34 62 l 0 10" stroke={mix(P.roseDeep, P.sage, fix)} {...STROKE} strokeWidth={6} />
      </g>
      <g opacity={1 - fix}>
        {[0, 1].map((i) => (
          <path
            key={i}
            d={`M ${58 + i * 20} -50 l 14 14 l -14 14 l 14 14 l -14 14 l 14 14 l -14 14`}
            stroke={P.roseDeep}
            {...STROKE}
            strokeWidth={6}
            opacity={0.55 + 0.45 * Math.abs(Math.sin(t * 9 + i))}
          />
        ))}
      </g>
      <g opacity={fix}>
        {[-40, 0, 40].map((y, i) => (
          <circle
            key={y}
            cx={70}
            cy={y}
            r={7 + 3 * Math.max(0, Math.sin(t * Math.PI * 2 * 1.6 - i * 0.6))}
            fill={P.sageDeep}
          />
        ))}
      </g>
    </g>
  );
};

/** Erro 3: lua e "zz" de quem dormiu sem limpar; brilhos quando a limpeza entra. */
export const Moon: React.FC<{t: number; fix: number}> = ({t, fix}) => (
  <g>
    <path
      d="M 22 -70 A 72 72 0 1 0 64 34 A 58 58 0 1 1 22 -70 Z"
      transform="translate(-14 4)"
      fill={mix(P.roseDeep, P.gold, fix)}
    />
    <g opacity={1 - fix} fill={P.roseDeep} style={{fontFamily: 'Georgia, serif', fontStyle: 'italic'}}>
      {[0, 1].map((i) => {
        const k = (t * 0.5 + i * 0.5) % 1;
        return (
          <text key={i} x={44 + i * 22 + k * 10} y={-34 - i * 30 - k * 14} fontSize={30 + i * 6} opacity={Math.sin(k * Math.PI)}>
            z
          </text>
        );
      })}
    </g>
    {[
      [56, -52, 16],
      [78, 6, 11],
      [30, -88, 9],
    ].map(([x, y, r], i) => {
      const k = clamp01(fix * 1.6 - i * 0.25);
      const tw = 0.85 + 0.15 * Math.sin(t * 5 + i * 2);
      const s = r * k * tw;
      return (
        <path
          key={i}
          d={`M ${x} ${y - s} Q ${x} ${y} ${x + s} ${y} Q ${x} ${y} ${x} ${y + s} Q ${x} ${y} ${x - s} ${y} Q ${x} ${y} ${x} ${y - s} Z`}
          fill={P.gold}
        />
      );
    })}
  </g>
);

/** Marcador de "salvar". `fill` 0→1 enche o ícone. */
export const Bookmark: React.FC<{fill: number}> = ({fill}) => (
  <g>
    <defs>
      <clipPath id="bmClip">
        <path d="M -48 -70 Q -48 -82 -36 -82 L 36 -82 Q 48 -82 48 -70 L 48 80 L 0 48 L -48 80 Z" />
      </clipPath>
    </defs>
    <g clipPath="url(#bmClip)">
      <rect x={-60} y={-90} width={120} height={180} fill={P.white} />
      <rect x={-60} y={90 - 180 * fill} width={120} height={180} fill={P.wine} />
    </g>
    <path
      d="M -48 -70 Q -48 -82 -36 -82 L 36 -82 Q 48 -82 48 -70 L 48 80 L 0 48 L -48 80 Z"
      stroke={P.wine}
      {...STROKE}
      strokeWidth={8}
    />
  </g>
);

/** Selo verde de "jeito certo". */
export const Check: React.FC<{k: number}> = ({k}) => (
  <g transform={`scale(${k})`}>
    <circle r={34} fill={P.sageDeep} />
    <path
      d="M -14 0 L -4 11 L 16 -11"
      stroke={P.white}
      {...STROKE}
      strokeWidth={8}
      strokeDasharray={60}
      strokeDashoffset={60 * (1 - clamp01(k * 1.4 - 0.3))}
    />
  </g>
);
