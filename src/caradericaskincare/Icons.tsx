import React from 'react';
import {clamp01, lerp} from '../lib';
import {P} from './theme';

// Ícones em traço fino (identidade v2), numa caixa de -100 a 100.
// `fix` 0→1 leva cada ícone do erro (rosé) ao jeito certo (sálvia).

const mix = (a: string, b: string, k: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(lerp(v, pb[i], k))).join(',')})`;
};

const LINE = {strokeWidth: 3.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none'};

/** Erro 1: gota de água quente; o vapor some quando vira água morna. */
export const HotDrop: React.FC<{t: number; fix: number}> = ({t, fix}) => {
  const c = mix(P.roseDeep, P.sageDeep, fix);
  return (
    <g>
      {[-30, 0, 30].map((x, i) => {
        const rise = (t * 0.45 + i * 0.33) % 1;
        const y = -74 - rise * 20;
        return (
          <path
            key={i}
            d={`M ${x} ${y + 26} q 9 -8 0 -16 q -9 -8 0 -16`}
            stroke={P.gold}
            {...LINE}
            strokeWidth={3}
            opacity={(1 - fix) * Math.sin(rise * Math.PI)}
          />
        );
      })}
      <path
        d="M 0 -58 C 20 -28 48 0 48 28 C 48 56 26 74 0 74 C -26 74 -48 56 -48 28 C -48 0 -20 -28 0 -58 Z"
        stroke={c}
        {...LINE}
      />
      <path d="M -24 30 C -24 44 -15 53 -4 56" stroke={P.gold} {...LINE} strokeWidth={3} />
    </g>
  );
};

/** Erro 2: toalha esfregando; vira batidinhas leves. */
export const Towel: React.FC<{t: number; fix: number}> = ({t, fix}) => {
  const c = mix(P.roseDeep, P.sageDeep, fix);
  const scrub = (1 - fix) * Math.sin(t * Math.PI * 2 * 3) * 12;
  const pat = fix * Math.max(0, Math.sin(t * Math.PI * 2 * 1.4)) * 8;
  return (
    <g>
      <g transform={`translate(${scrub - 16} ${-pat})`}>
        <rect x={-50} y={-58} width={100} height={116} rx={10} stroke={c} {...LINE} />
        {[-22, 22].map((y) => (
          <line key={y} x1={-50} x2={50} y1={y} y2={y} stroke={P.gold} strokeWidth={2.5} />
        ))}
        <path d="M -34 58 l 0 14 M -12 58 l 0 14 M 10 58 l 0 14 M 32 58 l 0 14" stroke={c} {...LINE} strokeWidth={3} />
      </g>
      <g opacity={1 - fix}>
        {[0, 1].map((i) => (
          <path
            key={i}
            d={`M ${56 + i * 18} -44 l 12 12 l -12 12 l 12 12 l -12 12 l 12 12 l -12 12`}
            stroke={P.roseDeep}
            {...LINE}
            strokeWidth={3}
            opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 8 + i))}
          />
        ))}
      </g>
      <g opacity={fix}>
        {[-36, 0, 36].map((y, i) => (
          <circle
            key={y}
            cx={68}
            cy={y}
            r={5 + 3 * Math.max(0, Math.sin(t * Math.PI * 2 * 1.4 - i * 0.6))}
            stroke={P.sageDeep}
            strokeWidth={3}
            fill="none"
          />
        ))}
      </g>
    </g>
  );
};

/** Erro 3: lua de quem dormiu sem limpar; brilhos quando a limpeza entra. */
export const Moon: React.FC<{t: number; fix: number}> = ({t, fix}) => (
  <g>
    <path
      d="M 22 -70 A 72 72 0 1 0 64 34 A 58 58 0 1 1 22 -70 Z"
      transform="translate(-14 4)"
      stroke={mix(P.roseDeep, P.gold, fix)}
      {...LINE}
    />
    <g opacity={1 - fix} fill={P.roseDeep} style={{fontFamily: 'Georgia, serif', fontStyle: 'italic'}}>
      {[0, 1].map((i) => {
        const k = (t * 0.45 + i * 0.5) % 1;
        return (
          <text key={i} x={44 + i * 22 + k * 10} y={-34 - i * 30 - k * 14} fontSize={28 + i * 6} opacity={Math.sin(k * Math.PI)}>
            z
          </text>
        );
      })}
    </g>
    {[
      [56, -52, 16],
      [80, 6, 10],
      [30, -88, 8],
    ].map(([x, y, r], i) => {
      const k = clamp01(fix * 1.6 - i * 0.25);
      const s = r * k * (0.85 + 0.15 * Math.sin(t * 4 + i * 2));
      return (
        <path
          key={i}
          d={`M ${x} ${y - s} Q ${x} ${y} ${x + s * 0.8} ${y} Q ${x} ${y} ${x} ${y + s} Q ${x} ${y} ${x - s * 0.8} ${y} Q ${x} ${y} ${x} ${y - s} Z`}
          fill={P.gold}
        />
      );
    })}
  </g>
);

/** Marcador de "salvar" em fio dourado; `fill` 0→1 enche de vinho. */
export const Bookmark: React.FC<{fill: number}> = ({fill}) => {
  const d = 'M -44 -66 Q -44 -78 -32 -78 L 32 -78 Q 44 -78 44 -66 L 44 76 L 0 46 L -44 76 Z';
  return (
    <g>
      <defs>
        <clipPath id="bmClip">
          <path d={d} />
        </clipPath>
      </defs>
      <g clipPath="url(#bmClip)">
        <rect x={-60} y={76 - 160 * fill} width={120} height={170} fill={P.wine} />
      </g>
      <path d={d} stroke={P.gold} {...LINE} strokeWidth={3} />
    </g>
  );
};

/** Selo do "jeito certo": círculo e visto em fio sálvia. */
export const Check: React.FC<{k: number}> = ({k}) => (
  <g opacity={clamp01(k * 1.5)}>
    <circle r={30} stroke={P.sageDeep} strokeWidth={2.5} fill={P.white} strokeDasharray={190} strokeDashoffset={190 * (1 - clamp01(k))} />
    <path
      d="M -12 0 L -4 9 L 13 -9"
      stroke={P.sageDeep}
      {...LINE}
      strokeWidth={3.5}
      strokeDasharray={50}
      strokeDashoffset={50 * (1 - clamp01(k * 1.4 - 0.3))}
    />
  </g>
);
