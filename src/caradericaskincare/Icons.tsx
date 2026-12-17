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

/** Mito "quanto mais produtos": cinco frascos apertados; os excessos saem e ficam três, em sálvia. */
export const Bottles: React.FC<{t: number; fix: number}> = ({t, fix}) => (
  <g>
    {[-2, -1, 0, 1, 2].map((i) => {
      const extra = Math.abs(i) === 2;
      const keep = extra ? 1 - fix : 1;
      const x = i * lerp(34, 46, fix) + (extra ? i * 30 * fix : 0);
      const wob = (1 - fix) * Math.sin(t * 7 + i * 1.7) * 4;
      const h = [96, 120, 132, 112, 90][i + 2];
      return (
        <g key={i} transform={`translate(${x} ${70 - h / 2}) rotate(${wob})`} opacity={keep}>
          <rect x={-17} y={-h / 2} width={34} height={14} rx={4} fill={P.wine} opacity={0.75} />
          <rect x={-24} y={-h / 2 + 12} width={48} height={h - 12} rx={12} fill={extra ? P.roseDeep : mix(P.roseDeep, P.sage, fix)} />
          <rect x={-14} y={-h / 2 + 34} width={28} height={22} rx={5} fill={P.white} opacity={0.7} />
        </g>
      );
    })}
  </g>
);

/** Mito "uma aplicação vale o dia todo": sol; a seta de reaplicar dá a volta nele quando a explicação entra. */
export const SunClock: React.FC<{t: number; fix: number}> = ({t, fix}) => {
  const R = 80;
  const C = 2 * Math.PI * R;
  const a = -Math.PI / 2 + fix * Math.PI * 1.7;
  return (
    <g>
      {Array.from({length: 8}, (_, i) => {
        const ang = (i / 8) * Math.PI * 2 + t * 0.4;
        return (
          <line key={i} x1={Math.cos(ang) * 44} y1={Math.sin(ang) * 44} x2={Math.cos(ang) * 60} y2={Math.sin(ang) * 60} stroke={P.gold} strokeWidth={7} strokeLinecap="round" />
        );
      })}
      <circle r={34} fill={P.gold} />
      <circle
        r={R}
        fill="none"
        stroke={P.sageDeep}
        strokeWidth={7}
        strokeLinecap="round"
        strokeDasharray={C}
        strokeDashoffset={C * (1 - fix * 0.85)}
        transform="rotate(-90)"
        opacity={clamp01(fix * 4)}
      />
      <g transform={`translate(${Math.cos(a) * R} ${Math.sin(a) * R}) rotate(${(a * 180) / Math.PI + 90})`} opacity={clamp01(fix * 4)}>
        <path d="M -12 -10 L 4 0 L -12 10" stroke={P.sageDeep} {...STROKE} />
      </g>
    </g>
  );
};

/** Verdade "testar em área pequena": antebraço com um ponto de teste; o anel marca as 24 a 48 horas. */
export const Patch: React.FC<{t: number; fix: number}> = ({t, fix}) => {
  const R = 30;
  const C = 2 * Math.PI * R;
  const pulse = 1 + 0.08 * Math.sin(t * 4);
  return (
    <g transform="rotate(-24)">
      <rect x={-104} y={-38} width={208} height={76} rx={38} fill={P.rose} />
      <path d="M -70 -20 C -40 -26 10 -26 60 -18" stroke={P.white} {...STROKE} strokeWidth={5} opacity={0.5} />
      <circle cx={18} cy={4} r={14 * pulse} fill={mix(P.roseDeep, P.sage, fix)} />
      <circle cx={18} cy={4} r={R + 6} fill="none" stroke={P.gold} strokeWidth={3} strokeDasharray="2 9" strokeLinecap="round" opacity={1 - fix} transform={`rotate(${t * 30} 18 4)`} />
      <circle
        cx={18}
        cy={4}
        r={R}
        fill="none"
        stroke={P.sageDeep}
        strokeWidth={6}
        strokeLinecap="round"
        strokeDasharray={C}
        strokeDashoffset={C * (1 - fix)}
        transform="rotate(-90 18 4)"
      />
    </g>
  );
};

/** Enquete tipo de pele: rosto com a zona T brilhando (testa e nariz), como na pergunta do quiz. */
export const Face: React.FC<{t: number}> = ({t}) => {
  const tw = (i: number) => 0.55 + 0.45 * Math.sin(t * 3.2 + i * 2.1);
  const star = (x: number, y: number, s: number) =>
    `M ${x} ${y - s} Q ${x} ${y} ${x + s} ${y} Q ${x} ${y} ${x} ${y + s} Q ${x} ${y} ${x - s} ${y} Q ${x} ${y} ${x} ${y - s} Z`;
  return (
    <g>
      <ellipse cx={0} cy={6} rx={66} ry={84} fill={P.rose} />
      <path d="M -44 -58 C -20 -78 20 -78 44 -58" stroke={P.white} {...STROKE} strokeWidth={6} opacity={0.5} />
      <path d="M -30 2 q 10 -8 20 0 M 10 2 q 10 -8 20 0" stroke={P.wine} {...STROKE} strokeWidth={5} />
      <path d="M 0 10 L -6 32 L 4 34" stroke={P.roseDeep} {...STROKE} strokeWidth={5} />
      <path d="M -16 52 q 16 12 32 0" stroke={P.wine} {...STROKE} strokeWidth={5} />
      <path d={star(-6, -42, 13)} fill={P.white} opacity={tw(0)} />
      <path d={star(20, -50, 8)} fill={P.white} opacity={tw(1)} />
      <path d={star(10, 22, 8)} fill={P.white} opacity={tw(2)} />
    </g>
  );
};
