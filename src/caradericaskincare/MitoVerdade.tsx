import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {clamp01, easeIn, easeInOut, easeOut, lerp, prog, sp} from '../lib';
import {Grain, Mask} from '../components/primitives';
import {useFonts} from '../components/useFonts';
import {Bookmark, Bottles, Check, HotDrop, Moon, Patch, SunClock, Towel} from './Icons';
import {Backdrop, Label, Ripples} from './brand';
import {F, FPS, H, P, W} from './theme';

// Reel "Mito ou Verdade" (lançamento 04/12; modelo da parte 2 de 11/12).
// Tudo vem do JSON em `tl`: textos, gabarito, ícone e tempos. Parte nova = JSON novo em timelines/.

type Answer = 'mito' | 'verdade';
export type MitoItem = {
  statement: string[];
  answer: Answer;
  why: string[];
  icon: keyof typeof ICONS;
  enter: number;
  count: number;
  reveal: number;
  explain: number;
  exit: number;
};
export type MitoTimeline = {
  fps: number;
  duration: number;
  title: string[];
  sub: string;
  hook: {title: number; underline: number; sub: number; exit: number};
  items: MitoItem[];
  score: {merge: number; text: number; chips: number; save: number; exit: number};
  end: {iris: number; logo: number; line: number};
  ripples: number[];
};

const CX = W / 2;
const ICON_Y = 640;
const ICON_R = 200;
const PILLS_Y = 300;
const TEXT_Y = 870;
const CARD_Y = 1268;

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => {
  const pa = hex(a);
  const pb = hex(b);
  return `rgb(${pa.map((v, i) => Math.round(lerp(v, pb[i], k))).join(',')})`;
};
const STROKE = {strokeWidth: 7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none'};

/** Gota de hidratante: ganha brilho quando a hidratação entra. */
const Drop: React.FC<{t: number; fix: number}> = ({t, fix}) => (
  <g>
    <path
      d="M 0 -76 C 24 -40 56 -6 56 28 C 56 62 30 84 0 84 C -30 84 -56 62 -56 28 C -56 -6 -24 -40 0 -76 Z"
      fill={mix(P.roseDeep, P.sage, fix)}
    />
    <path d="M -28 28 C -28 46 -17 58 -4 62" stroke={P.white} {...STROKE} strokeWidth={6} opacity={0.75} />
    {[
      [62, -50, 15],
      [80, 4, 10],
      [-70, -28, 11],
    ].map(([x, y, r], i) => {
      const s = r * clamp01(fix * 1.6 - i * 0.25) * (0.85 + 0.15 * Math.sin(t * 5 + i * 2));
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

/** Sol atrás da nuvem; os raios atravessam a nuvem quando a explicação entra. */
const CloudSun: React.FC<{t: number; fix: number}> = ({t, fix}) => (
  <g>
    <g transform="translate(26 -30)">
      {Array.from({length: 8}, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + t * 0.4;
        return (
          <line
            key={i}
            x1={Math.cos(a) * 52}
            y1={Math.sin(a) * 52}
            x2={Math.cos(a) * 72}
            y2={Math.sin(a) * 72}
            stroke={P.gold}
            strokeWidth={7}
            strokeLinecap="round"
          />
        );
      })}
      <circle r={40} fill={P.gold} />
    </g>
    <path
      d="M -70 50 C -98 50 -98 10 -70 8 C -70 -22 -30 -30 -16 -8 C -6 -28 32 -26 34 4 C 64 2 70 50 40 50 Z"
      {...STROKE}
      fill={P.white}
      stroke={P.roseDeep}
      strokeWidth={6}
    />
    {[-40, -4, 32].map((x, i) => {
      const k = clamp01(fix * 1.5 - i * 0.2);
      const flow = (t * 1.2 + i * 0.3) % 1;
      return (
        <line
          key={x}
          x1={x}
          y1={56}
          x2={x - 10}
          y2={56 + 44 * k}
          stroke={P.gold}
          strokeWidth={7}
          strokeLinecap="round"
          strokeDasharray="10 10"
          strokeDashoffset={-flow * 20}
          opacity={k}
        />
      );
    })}
  </g>
);

const ICONS = {drop: Drop, moon: Moon, hotdrop: HotDrop, cloudsun: CloudSun, towel: Towel, bottles: Bottles, sunclock: SunClock, patch: Patch};

const XBadge: React.FC<{k: number}> = ({k}) => (
  <g transform={`scale(${k})`}>
    <circle r={34} fill={P.roseDeep} />
    <path d="M -11 -11 L 11 11 M 11 -11 L -11 11" stroke={P.white} {...STROKE} strokeWidth={8} />
  </g>
);

const color = (a: Answer) => (a === 'mito' ? P.roseDeep : P.sageDeep);
const word = (a: Answer) => (a === 'mito' ? 'Mito.' : 'Verdade.');

export const MitoVerdade: React.FC<{tl: MitoTimeline}> = ({tl}) => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const {hook, items, score, end} = tl;
  const n = items.length;

  const st = items.map((e) => ({
    on: t >= e.enter - 0.05 && t < e.exit + 0.32,
    enter: prog(t, e.enter, e.enter + 0.7, easeOut),
    counting: t >= e.count && t < e.reveal,
    left: clamp01((t - e.count) / (e.reveal - e.count)),
    icon: sp(frame, e.reveal, {damping: 11, stiffness: 200, mass: 0.7}),
    badge: sp(frame, e.reveal + 0.2, {damping: 10, stiffness: 220, mass: 0.7}),
    card: prog(t, e.reveal, e.reveal + 0.6, easeOut),
    fix: prog(t, e.explain, e.explain + 1.2, easeInOut),
    strike: prog(t, e.explain, e.explain + 0.6, easeOut),
    out: prog(t, e.exit, e.exit + 0.3, easeIn),
  }));

  // O círculo rosé atravessa o vídeo: fundo do título, mostrador da contagem, ícone, marcador, fundo do final.
  const dock = prog(t, hook.exit - 0.15, items[0].enter + 0.5, easeInOut);
  const iris = prog(t, end.iris, end.iris + 0.75, easeInOut);
  const circleY = lerp(960, ICON_Y, dock);
  const circleR = lerp(400, ICON_R, dock) * (1 + 0.012 * Math.sin(t * 1.6)) + iris * 1400;

  const hookOut = prog(t, hook.exit, hook.exit + 0.3, easeIn);
  const zoom = lerp(1.04, 1, prog(t, 0, hook.exit, easeOut));
  const underline = prog(t, hook.underline, hook.underline + 0.6, easeOut);
  const sub = prog(t, hook.sub, hook.sub + 0.8, easeOut);

  const pillsIn = prog(t, items[0].enter, items[0].enter + 0.6, easeOut);
  const merge = prog(t, score.merge, score.merge + 0.4, easeIn);
  const activeIdx = items.reduce((a, e, i) => (t >= e.enter ? i : a), 0);
  const active = st.find((s) => s.counting);
  const ring = active ? 1 - active.left : 0;

  const bm = sp(frame, score.merge + 0.3, {damping: 8, stiffness: 200, mass: 0.8});
  const bmFill = prog(t, score.save, score.save + 0.5, easeOut);
  const scoreText = prog(t, score.text, score.text + 0.8, easeOut);
  const scoreOut = prog(t, score.exit, score.exit + 0.35, easeIn);

  const logo = prog(t, end.logo, end.logo + 0.9, easeOut);
  const endLine = prog(t, end.line, end.line + 0.8, easeOut);
  const divider = prog(t, end.logo + 0.3, end.logo + 1.1, easeOut);
  const C = 2 * Math.PI * (ICON_R + 18);

  return (
    <AbsoluteFill style={{background: P.cream}}>
      <Backdrop t={t + 7} />
      <Ripples t={t} x={CX} y={circleY} r0={circleR} times={tl.ripples} />

      {/* círculo persistente e anel da contagem */}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <circle cx={CX} cy={circleY} r={circleR} fill={P.blush} />
        <circle
          cx={CX}
          cy={circleY}
          r={circleR + 18}
          fill="none"
          stroke={P.gold}
          strokeWidth={2.5}
          strokeDasharray="2 14"
          strokeLinecap="round"
          opacity={0.9 * (1 - iris)}
          transform={`rotate(${t * 6} ${CX} ${circleY})`}
        />
        {active && (
          <circle
            cx={CX}
            cy={ICON_Y}
            r={ICON_R + 18}
            fill="none"
            stroke={P.gold}
            strokeWidth={9}
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - ring)}
            transform={`rotate(-90 ${CX} ${ICON_Y})`}
          />
        )}
      </svg>

      {/* gancho */}
      {hookOut < 1 && (
        <AbsoluteFill
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            transform: `translateY(${-hookOut * 60}px) scale(${zoom})`,
            opacity: 1 - hookOut,
          }}
        >
          <div style={{textAlign: 'center', marginTop: 40}}>
            <div style={{fontFamily: F.serif, fontSize: 170, lineHeight: 1, letterSpacing: '-0.02em', color: P.wine}}>
              {tl.title[0]}
            </div>
            <div
              style={{
                position: 'relative',
                display: 'inline-block',
                fontFamily: F.serif,
                fontStyle: 'italic',
                fontSize: 196,
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                color: P.roseDeep,
              }}
            >
              {tl.title[1]}
              <svg
                width={640}
                height={60}
                viewBox="0 0 640 60"
                style={{position: 'absolute', left: '50%', bottom: -14, marginLeft: -320, overflow: 'visible'}}
              >
                <path
                  d="M 12 38 C 160 14 340 12 628 30"
                  stroke={P.gold}
                  strokeWidth={9}
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={640}
                  strokeDashoffset={640 * (1 - underline)}
                />
              </svg>
            </div>
            <div style={{marginTop: 70, overflow: 'hidden'}}>
              <Mask k={sub}>
                <Label color={P.goldDeep} style={{fontSize: 34}}>
                  {tl.sub}
                </Label>
              </Mask>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* contador no topo; no placar ele cai dentro do marcador de salvar */}
      {pillsIn > 0 && merge < 1 && (
        <>
          <div style={{position: 'absolute', top: PILLS_Y - 80, width: W, textAlign: 'center', opacity: pillsIn * (1 - merge)}}>
            <Label color={P.goldDeep}>
              Afirmação {activeIdx + 1} de {n}
            </Label>
          </div>
          {items.map((e, i) => {
            const s = st[i];
            const shown = t >= e.reveal;
            const on = s.enter > 0;
            const x0 = CX + (i - (n - 1) / 2) * 118;
            const x = lerp(x0, CX, merge);
            const y = lerp(PILLS_Y, ICON_Y, merge);
            const w = lerp(96, 20, merge);
            const c = shown ? color(e.answer) : on ? P.wine : P.creamDeep;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: x - w / 2,
                  top: y - 9 + (1 - pillsIn) * 20,
                  width: w,
                  height: 18,
                  borderRadius: 9,
                  opacity: pillsIn,
                  background: c,
                  boxShadow: `inset 0 0 0 2px ${shown || on ? c : P.rose}`,
                }}
              />
            );
          })}
        </>
      )}

      {/* dentro do círculo: contagem, depois ícone com selo */}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {items.map((e, i) => {
          const s = st[i];
          if (!s.on) return null;
          const Icon = ICONS[e.icon];
          return (
            <g key={i} opacity={1 - s.out}>
              {s.counting && (() => {
                const step = (e.reveal - e.count) / 3;
                const k = Math.min(2, Math.floor((t - e.count) / step));
                const pop = sp(frame, e.count + k * step, {damping: 9, stiffness: 220});
                return (
                  <g transform={`translate(${CX} ${ICON_Y}) scale(${lerp(0.6, 1, pop)})`}>
                    <text y={78} textAnchor="middle" fontFamily={F.serif} fontSize={230} fill={P.wine}>
                      {3 - k}
                    </text>
                  </g>
                );
              })()}
              {!s.counting && t < e.count && (
                <text x={CX} y={ICON_Y + 70} textAnchor="middle" fontFamily={F.serif} fontStyle="italic" fontSize={230} fill={P.roseDeep} opacity={s.enter}>
                  ?
                </text>
              )}
              {s.icon > 0 && (
                <g transform={`translate(${CX} ${ICON_Y - s.out * 60}) scale(${1.15 * s.icon})`}>
                  <Icon t={t} fix={s.fix} />
                </g>
              )}
              <g transform={`translate(${CX + 142} ${ICON_Y + 142})`}>
                {e.answer === 'verdade' ? <Check k={s.badge} /> : <XBadge k={s.badge} />}
              </g>
            </g>
          );
        })}
        {bm > 0 && scoreOut < 1 && (
          <g transform={`translate(${CX} ${ICON_Y - scoreOut * 60}) scale(${1.3 * bm})`} opacity={1 - scoreOut}>
            <Bookmark fill={bmFill} />
          </g>
        )}
      </svg>

      {/* afirmação e cartão do gabarito */}
      {items.map((e, i) => {
        const s = st[i];
        if (!s.on) return null;
        const dim = lerp(1, 0.5, s.fix);
        return (
          <div key={i} style={{position: 'absolute', inset: 0, opacity: 1 - s.out, transform: `translateY(${-s.out * 70}px)`}}>
            <div style={{position: 'absolute', top: TEXT_Y, width: W, textAlign: 'center'}}>
              <Mask k={s.enter}>
                <Label color={P.roseDeep}>Mito ou verdade?</Label>
              </Mask>
              <div style={{marginTop: 22, opacity: dim}}>
                {e.statement.map((line, j) => (
                  <div key={j}>
                    <span style={{position: 'relative', display: 'inline-block'}}>
                      <Mask k={prog(t, e.enter + 0.1 + j * 0.12, e.enter + 0.9 + j * 0.12, easeOut)}>
                        <span style={{fontFamily: F.serif, fontSize: 94, lineHeight: 1.02, letterSpacing: '-0.015em', color: P.wine}}>
                          {line}
                        </span>
                      </Mask>
                      {e.answer === 'mito' && (
                        <span
                          style={{
                            position: 'absolute',
                            left: -8,
                            top: '54%',
                            height: 7,
                            borderRadius: 4,
                            width: `calc(${clamp01(s.strike * 1.3 - j * 0.15) * 100}% + 16px)`,
                            background: P.roseDeep,
                            opacity: clamp01(s.strike * 4),
                          }}
                        />
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {s.card > 0 && (
              <div
                style={{
                  position: 'absolute',
                  top: CARD_Y,
                  left: 90,
                  width: W - 180,
                  padding: '26px 40px 36px',
                  boxSizing: 'border-box',
                  borderRadius: 44,
                  background: P.white,
                  boxShadow: `0 18px 50px rgba(122,52,70,0.12), inset 0 0 0 3px ${e.answer === 'mito' ? P.rose : P.sage}`,
                  textAlign: 'center',
                  opacity: s.card,
                  transform: `translateY(${(1 - s.card) * 60}px) scale(${lerp(0.96, 1, s.card)})`,
                }}
              >
                <Mask k={prog(t, e.reveal + 0.05, e.reveal + 0.75, easeOut)}>
                  <span style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 104, lineHeight: 1.02, color: color(e.answer)}}>
                    {word(e.answer)}
                  </span>
                </Mask>
                <div style={{marginTop: 10}}>
                  {e.why.map((line, j) => (
                    <div key={j}>
                      <Mask k={prog(t, e.explain + j * 0.1, e.explain + 0.7 + j * 0.1, easeOut)}>
                        <span style={{fontFamily: F.sans, fontSize: 43, lineHeight: 1.28, fontWeight: 500, color: P.wine}}>{line}</span>
                      </Mask>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* placar */}
      {scoreText > 0 && scoreOut < 1 && (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - scoreOut, transform: `translateY(${-scoreOut * 70}px)`}}>
          <div style={{position: 'absolute', top: TEXT_Y, width: W, textAlign: 'center'}}>
            <Mask k={scoreText}>
              <span style={{fontFamily: F.serif, fontSize: 140, lineHeight: 1, letterSpacing: '-0.02em', color: P.wine}}>Quantas você</span>
            </Mask>
            <br />
            <Mask k={prog(t, score.text + 0.1, score.text + 0.9, easeOut)}>
              <span style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 140, lineHeight: 1.08, letterSpacing: '-0.02em', color: P.roseDeep}}>
                acertou?
              </span>
            </Mask>
          </div>
          <div style={{position: 'absolute', top: 1255, left: 90, right: 90, display: 'flex', gap: 18}}>
            {items.map((e, i) => {
              const k = prog(t, score.chips + i * 0.15, score.chips + i * 0.15 + 0.5, easeOut);
              return (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    padding: '22px 0 24px',
                    borderRadius: 30,
                    background: color(e.answer),
                    textAlign: 'center',
                    opacity: k,
                    transform: `translateY(${(1 - k) * 30}px)`,
                  }}
                >
                  <div style={{fontFamily: F.serif, fontSize: 56, lineHeight: 1, color: P.white}}>{i + 1}</div>
                  <div style={{fontFamily: F.sans, fontSize: 28, fontWeight: 600, marginTop: 8, color: P.white}}>
                    {e.answer === 'mito' ? 'Mito' : 'Verdade'}
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{position: 'absolute', top: 1470, width: W, textAlign: 'center', opacity: prog(t, score.save - 0.2, score.save + 0.4, easeOut)}}>
            <Label color={P.goldDeep} style={{fontSize: 34}}>
              Comente de 0 a {n} e salve
            </Label>
          </div>
        </div>
      )}

      {/* final com a marca */}
      {logo > 0 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div style={{textAlign: 'center', marginTop: -120}}>
            <Mask k={logo}>
              <span style={{fontFamily: F.serif, fontSize: 168, lineHeight: 1, letterSpacing: '-0.02em', color: P.wine}}>
                Cara de <i>Rica</i>
              </span>
            </Mask>
            <div style={{margin: '34px auto 26px', width: 420 * divider, height: 3, background: P.gold, borderRadius: 2}} />
            <div style={{opacity: logo}}>
              <Label color={P.goldDeep} style={{fontSize: 40, letterSpacing: '0.5em', marginRight: '-0.5em'}}>
                Skincare
              </Label>
            </div>
            <div style={{marginTop: 150}}>
              <Mask k={endLine}>
                <span style={{fontFamily: F.serif, fontSize: 82, lineHeight: 1.1, color: P.wine}}>Rotina completa no app,</span>
              </Mask>
              <br />
              <Mask k={prog(t, end.line + 0.12, end.line + 0.92, easeOut)}>
                <span style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 82, lineHeight: 1.1, color: P.roseDeep}}>
                  link na bio.
                </span>
              </Mask>
            </div>
          </div>
        </AbsoluteFill>
      )}

      <Grain frame={frame} opacity={0.07} />
    </AbsoluteFill>
  );
};
