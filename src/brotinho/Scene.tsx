import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, clamp, easeOut, prog} from './util';

/** Wall with a soft leaf wallpaper, a window at dusk, curtains, a lamp, a frame, the floor and a rug. */
/**
 * `day` 0 = dusk (moon, stars), 1 = daytime (sun). `gloom` 0..1 = a rain cloud over the window.
 * `wall` false leaves the wall to the caller (for layouts that scale the room).
 */
export const Room: React.FC<{t: number; warm: number; stars: number; day?: number; gloom?: number; wall?: boolean; laco?: string}> = ({
  t, warm, stars, day = 0, gloom = 0, wall = true, laco = C.blush,
}) => (
  <AbsoluteFill>
    {wall ? <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.bgLight} 0%, ${C.bg} 70%)`}} /> : null}
    <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
      <defs>
        <pattern id="paper" width={120} height={120} patternUnits="userSpaceOnUse">
          <path d="M30 30 q10 -14 20 0 q-10 14 -20 0 z" fill={C.sage} opacity={0.22} />
          <circle cx={90} cy={90} r={5} fill={C.bgDeep} opacity={0.55} />
        </pattern>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.sky} />
          <stop offset="1" stopColor={C.skyLow} />
        </linearGradient>
        <radialGradient id="lampGlow">
          <stop offset="0" stopColor={C.cream} stopOpacity={0.95} />
          <stop offset="1" stopColor={C.cream} stopOpacity={0} />
        </radialGradient>
      </defs>
      {wall ? <rect width={1080} height={1650} fill="url(#paper)" /> : null}

      <g transform="translate(0 96)">
      {/* window at dusk */}
      <path d="M300 1200 L300 920 A240 240 0 0 1 780 920 L780 1200 Z" fill="url(#sky)" />
      <circle cx={430} cy={1010} r={70} fill={C.cream} opacity={0.5 + 0.3 * warm} />
      <path d="M380 1080 q30 -30 60 -6 q20 -24 50 0 q24 0 24 18 l-150 0 q-6 -12 16 -12 z" fill={C.cream} opacity={0.9} transform={`translate(${Math.sin(t * 0.4) * 10} 0)`} />
      <path d="M620 960 q24 -24 48 -4 q18 -18 40 0 q18 0 18 14 l-120 0 q-4 -10 14 -10 z" fill={C.cream} opacity={0.85} transform={`translate(${Math.sin(t * 0.35 + 2) * 12} 0)`} />
      {/* daylight: a paler sky and the sun */}
      <path d="M300 1200 L300 920 A240 240 0 0 1 780 920 L780 1200 Z" fill={C.skyDay} opacity={day * (1 - 0.6 * gloom)} />
      <g opacity={day} transform={`translate(650 810) scale(${1 + 0.04 * Math.sin(t * 2)})`}>
        <circle r={62} fill={C.sun} opacity={0.35} />
        <circle r={44} fill={C.sun} />
      </g>
      {/* crescent moon and first stars: it's evening */}
      <path opacity={1 - day} d="M672 800 a44 44 0 1 0 40 62 a36 36 0 1 1 -40 -62 z" fill={C.cream} />
      {[
        [560, 820], [380, 880], [700, 1000], [470, 760], [610, 1100],
      ].map(([x, y], i) => {
        const tw = 0.55 + 0.45 * Math.sin(t * 2.2 + i * 1.7);
        const k = (i < 2 ? 1 : stars) * (1 - day);
        return <path key={i} d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z" fill={C.cream} opacity={tw * k} transform={`translate(${x} ${y}) scale(${(0.7 + 0.3 * tw) * k})`} />;
      })}
      {/* rain cloud: a heavy day */}
      {gloom > 0.001 ? (
        <g>
          <path d="M300 1200 L300 920 A240 240 0 0 1 780 920 L780 1200 Z" fill={C.cloud} opacity={0.55 * gloom} />
          <g opacity={gloom} transform={`translate(${(1 - gloom) * 260 + Math.sin(t * 0.8) * 6} 0)`}>
            <path d="M470 880 q10 -60 80 -56 q30 -50 96 -20 q60 -10 70 46 q50 10 40 56 l-290 0 q-40 -10 4 -26 z" fill={C.cloudDark} />
            <path d="M380 960 q8 -44 60 -40 q24 -36 72 -14 q44 -6 52 34 q36 8 30 40 l-212 0 q-30 -8 -2 -20 z" fill={C.cloud} />
          </g>
          {Array.from({length: 16}).map((_, i) => {
            const x = 340 + ((i * 53) % 420);
            const y = 900 + (((t * 520 + i * 97) % 300));
            return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 26} stroke={C.rain} strokeWidth={5} strokeLinecap="round" opacity={gloom * 0.9} />;
          })}
        </g>
      ) : null}
      <path d="M300 1200 L300 920 A240 240 0 0 1 780 920 L780 1200 Z" fill="none" stroke={C.cream} strokeWidth={22} />
      <path d="M540 680 L540 1200 M300 960 L780 960" stroke={C.cream} strokeWidth={14} />
      <rect x={270} y={1196} width={540} height={26} rx={10} fill={C.cream} />
      <rect x={270} y={1218} width={540} height={10} rx={5} fill={C.bgDeep} />

      {/* curtains */}
      <rect x={220} y={652} width={640} height={12} rx={6} fill={C.brownSoft} />
      <circle cx={222} cy={658} r={14} fill={C.brownSoft} />
      <circle cx={858} cy={658} r={14} fill={C.brownSoft} />
      <path d="M232 664 L372 664 C360 800 330 900 316 980 C330 1080 350 1180 360 1260 L232 1260 Z" fill={C.sage} />
      <path d="M848 664 L708 664 C720 800 750 900 764 980 C750 1080 730 1180 720 1260 L848 1260 Z" fill={C.sage} />
      <path d="M270 680 C276 820 290 900 296 980 M810 680 C804 820 790 900 784 980" stroke={C.sageDark} strokeWidth={6} fill="none" opacity={0.35} strokeLinecap="round" />
      <rect x={290} y={968} width={50} height={22} rx={10} fill={laco} />
      <rect x={740} y={968} width={50} height={22} rx={10} fill={laco} />

      </g>

      {/* a little frame on the wall: a heart and a sprout */}
      <rect x={66} y={760} width={150} height={180} rx={18} fill={C.cream} />
      <rect x={82} y={776} width={118} height={148} rx={10} fill={C.halo} />
      <path d="M141 880 q-2 -30 6 -48" stroke={C.sageDark} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M146 832 q-28 -14 -36 6 q20 10 36 -6 z M147 832 q24 -20 38 -4 q-18 16 -38 4 z" fill={C.sage} />
      <path d="M141 905 C125 895 125 884 133 884 C137 884 141 888 141 890 C141 888 145 884 149 884 C157 884 157 895 141 905 Z" fill={C.blush} />

      {/* wall shelf for the plant */}
      <rect x={862} y={1050} width={196} height={18} rx={8} fill={C.brownSoft} />
      <path d="M900 1068 l0 30 l24 -30 M1020 1068 l0 30 l-24 -30" stroke={C.brownSoft} strokeWidth={8} fill="none" strokeLinejoin="round" />

      {/* floor lamp */}
      <circle cx={112} cy={1100} r={170 + 30 * warm} fill="url(#lampGlow)" opacity={0.55 + 0.35 * warm} />
      <rect x={106} y={1130} width={12} height={520} rx={6} fill={C.brownSoft} />
      <ellipse cx={112} cy={1650} rx={56} ry={14} fill={C.brownSoft} />
      <path d="M52 1140 L172 1140 L148 1040 L76 1040 Z" fill={C.cream} />
      <path d="M52 1140 L172 1140" stroke={C.sage} strokeWidth={10} strokeLinecap="round" />

      {/* floor and rug */}
      <rect x={0} y={1640} width={1080} height={280} fill={C.wood} />
      {[1700, 1770, 1850].map((y, i) => (
        <path key={y} d={`M0 ${y} L1080 ${y}`} stroke={C.woodLine} strokeWidth={4} opacity={0.6 - i * 0.1} />
      ))}
      <rect x={0} y={1636} width={1080} height={12} fill={C.bgDeep} />
      <ellipse cx={540} cy={1790} rx={460} ry={92} fill={C.cream} />
      <ellipse cx={540} cy={1790} rx={410} ry={70} fill="none" stroke={C.sageLight} strokeWidth={8} strokeDasharray="22 18" />
    </svg>
  </AbsoluteFill>
);

/** Potted plant by the chair: the brand's "brotinho". It sprouts new leaves and flowers on the warm line. */
export const Plant: React.FC<{t: number; grow: number}> = ({t, grow}) => {
  const sway = Math.sin(t * 1.3) * 2;
  const leaves: Array<[number, number, number, boolean]> = [
    // angle, length, height along stem, new?
    [-38, 110, 0.15, false], [34, 120, 0.3, false], [-30, 100, 0.5, false], [40, 96, 0.62, false],
    [-44, 90, 0.78, true], [30, 84, 0.9, true], [-10, 70, 1.0, true],
  ];
  const stemH = 300 + 60 * grow;
  return (
    <svg width={186} height={347} viewBox="-150 -440 300 560" style={{position: 'absolute', left: 862, top: 734, overflow: 'visible'}}>
      <g transform={`rotate(${sway}, 0, -40)`}>
        <path d={`M0 -40 C-14 ${-40 - stemH * 0.4} 14 ${-40 - stemH * 0.7} 0 ${-40 - stemH}`} stroke={C.sageDark} strokeWidth={9} fill="none" strokeLinecap="round" />
        {leaves.map(([a, len, h, isNew], i) => {
          const s = isNew ? clamp((grow - (i - 4) * 0.18) / 0.4) : 1;
          if (s <= 0) return null;
          const y = -40 - stemH * h;
          return <path key={i} d={`M0 0 q${len * 0.5} ${-len * 0.45} ${len} 0 q${-len * 0.5} ${len * 0.4} ${-len} 0 z`} fill={i % 2 ? C.sageLight : C.sage} transform={`translate(0 ${y}) rotate(${a < 0 ? 180 + a : a}) scale(${s})`} />;
        })}
        {[[-60, 0.55], [56, 0.72], [0, 1.02]].map(([x, h], i) => {
          const s = clamp((grow - 0.4 - i * 0.15) / 0.35);
          if (s <= 0) return null;
          const y = -40 - stemH * h;
          return (
            <g key={i} transform={`translate(${x * 0.7} ${y}) scale(${easeOut(s)}) rotate(${t * 20})`}>
              {[0, 72, 144, 216, 288].map((r) => (
                <ellipse key={r} cx={0} cy={-11} rx={8} ry={12} fill={C.blush} transform={`rotate(${r})`} />
              ))}
              <circle r={7} fill={C.cream} />
            </g>
          );
        })}
      </g>
      <path d="M-70 -50 L70 -50 L56 70 L-56 70 Z" fill={C.pot} />
      <rect x={-80} y={-66} width={160} height={28} rx={10} fill={C.chairShade} />
    </svg>
  );
};

/** Rocking chair: back (behind the character) and arms + seat + runners (in front). */
export const ChairBack: React.FC = () => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
    <path d="M206 1660 L206 1330 C206 1150 330 1080 540 1080 C750 1080 874 1150 874 1330 L874 1660 Z" fill={C.chair} />
    <path d="M250 1640 L250 1340 C250 1190 360 1126 540 1126 C720 1126 830 1190 830 1340 L830 1640 Z" fill={C.chairLight} />
    {[380, 540, 700].map((x) => (
      <circle key={x} cx={x} cy={1200} r={9} fill={C.chairShade} />
    ))}
  </svg>
);

export const ChairFront: React.FC = () => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
    <rect x={190} y={1600} width={700} height={110} rx={40} fill={C.chair} />
    <rect x={214} y={1600} width={652} height={34} rx={16} fill={C.chairLight} />
    <rect x={120} y={1430} width={170} height={290} rx={70} fill={C.chair} />
    <rect x={790} y={1430} width={170} height={290} rx={70} fill={C.chair} />
    <rect x={132} y={1440} width={146} height={50} rx={25} fill={C.chairLight} />
    <rect x={802} y={1440} width={146} height={50} rx={25} fill={C.chairLight} />
    <rect x={220} y={1700} width={26} height={80} rx={10} fill={C.chairShade} />
    <rect x={834} y={1700} width={26} height={80} rx={10} fill={C.chairShade} />
    {/* rockers */}
    <path d="M120 1760 Q540 1830 960 1760" stroke={C.brownSoft} strokeWidth={18} fill="none" strokeLinecap="round" />
  </svg>
);

export const growAt = (t: number, start: number) => prog(t, start, start + 1.6, easeOut);
