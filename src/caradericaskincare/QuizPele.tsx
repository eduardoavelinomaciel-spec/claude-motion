import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {clamp01, easeIn, easeInOut, easeOut, lerp, prog, sp} from '../lib';
import {Grain, Mask} from '../components/primitives';
import {useFonts} from '../components/useFonts';
import {Backdrop, Label, Ripples} from './brand';
import {F, FPS, H, P, W} from './theme';
import tl from '../../timelines/caradericaskincare-quiz-pele.json';

// Reel 4 "Quiz: qual é o seu tipo de pele?" (plano: seg 14/12; calendário deslocado: ter 15/12 19h).
// Mesmo esqueleto do MitoVerdade: o círculo rosé atravessa o vídeo (gancho, contagem, ícone, final).
// Uma pergunta, 3 respostas, contagem de 3 s, os 3 resultados, aviso de dermatologista e "Comente A, B ou C".

export const QUIZ_TL = tl;

const CX = W / 2;
const ICON_Y = 640;
const ICON_R = 200;
const PILLS_Y = 300;
const TEXT_Y = 860;
const CARD_Y = 1268;
const OPT_Y = 1175;
const STROKE = {strokeWidth: 6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none'};

const TONE: Record<string, string> = {A: P.roseDeep, B: P.sageDeep, C: P.goldDeep};
const star = (x: number, y: number, s: number) =>
  `M ${x} ${y - s} Q ${x} ${y} ${x + s} ${y} Q ${x} ${y} ${x} ${y + s} Q ${x} ${y} ${x - s} ${y} Q ${x} ${y} ${x} ${y - s} Z`;

/** Rosto com o sinal de cada tipo: brilho no rosto todo (A), linhas de repuxar (B), brilho só na zona T (C). */
const SkinFace: React.FC<{t: number; kind: string; k: number}> = ({t, kind, k}) => {
  const tw = (i: number) => (0.55 + 0.45 * Math.sin(t * 3.2 + i * 2.1)) * k;
  const shine =
    kind === 'A'
      ? [
          [-34, -40, 13],
          [30, -46, 10],
          [-40, 30, 11],
          [42, 26, 12],
          [4, 16, 9],
        ]
      : kind === 'C'
        ? [
            [-4, -46, 13],
            [20, -36, 8],
            [6, 18, 10],
          ]
        : [];
  return (
    <g>
      <ellipse cx={0} cy={6} rx={66} ry={84} fill={kind === 'B' ? P.blush : P.rose} stroke={kind === 'B' ? P.roseDeep : 'none'} strokeWidth={4} />
      <path d="M -30 2 q 10 -8 20 0 M 10 2 q 10 -8 20 0" stroke={P.wine} {...STROKE} strokeWidth={5} />
      <path d="M 0 10 L -6 32 L 4 34" stroke={P.roseDeep} {...STROKE} strokeWidth={5} />
      <path d="M -16 54 q 16 8 32 0" stroke={P.wine} {...STROKE} strokeWidth={5} />
      {kind === 'C' && (
        <path
          d="M -40 -44 Q 0 -64 40 -44 L 14 -30 L 14 36 L -14 36 L -14 -30 Z"
          stroke={P.gold}
          {...STROKE}
          strokeWidth={3}
          strokeDasharray="4 8"
          opacity={k}
        />
      )}
      {kind === 'B' &&
        [
          [-52, 20],
          [38, 20],
        ].map(([x, y], i) => (
          <path
            key={i}
            d={`M ${x} ${y} l 8 -8 l 6 10 l 8 -9`}
            stroke={P.roseDeep}
            {...STROKE}
            strokeWidth={4}
            strokeDasharray={40}
            strokeDashoffset={40 * (1 - clamp01(k * 1.4 - i * 0.3))}
          />
        ))}
      {shine.map(([x, y, s], i) => (
        <path key={i} d={star(x, y, s * clamp01(k * 1.6 - i * 0.15))} fill={P.white} opacity={tw(i)} />
      ))}
    </g>
  );
};

/** Cruz de cuidado, para o aviso do dermatologista. */
const Care: React.FC<{k: number}> = ({k}) => (
  <g transform={`scale(${lerp(0.7, 1, k)})`} opacity={k}>
    <rect x={-70} y={-70} width={140} height={140} rx={34} fill={P.white} stroke={P.sage} strokeWidth={5} />
    <path d="M -16 -42 h 32 v 26 h 26 v 32 h -26 v 26 h -32 v -26 h -26 v -32 h 26 Z" fill={P.sageDeep} />
  </g>
);

const LetterBadge: React.FC<{letter: string; k: number; r?: number}> = ({letter, k, r = 44}) => (
  <g transform={`scale(${k})`}>
    <circle r={r} fill={TONE[letter]} />
    <text y={r * 0.36} textAnchor="middle" fontFamily={F.serif} fontSize={r * 1.15} fill={P.white}>
      {letter}
    </text>
  </g>
);

export const QuizPele: React.FC = () => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const {hook, question: q, options, results, note, cta, end} = tl;

  // círculo: grande no gancho, encaixa no topo, abre no final
  const dock = prog(t, hook.exit - 0.15, q.enter + 0.5, easeInOut);
  const iris = prog(t, end.iris, end.iris + 0.75, easeInOut);
  const circleY = lerp(960, ICON_Y, dock);
  const circleR = lerp(400, ICON_R, dock) * (1 + 0.012 * Math.sin(t * 1.6)) + iris * 1400;

  const hookOut = prog(t, hook.exit, hook.exit + 0.3, easeIn);
  const zoom = lerp(1.04, 1, prog(t, 0, hook.exit, easeOut));
  const underline = prog(t, hook.underline, hook.underline + 0.6, easeOut);
  const sub = prog(t, hook.sub, hook.sub + 0.8, easeOut);

  const qOn = t >= q.enter - 0.05 && t < q.exit + 0.32;
  const qOut = prog(t, q.exit, q.exit + 0.3, easeIn);
  const counting = t >= q.count && t < q.reveal;
  const ring = counting ? clamp01((t - q.count) / (q.reveal - q.count)) : 0;
  const C = 2 * Math.PI * (ICON_R + 18);

  const res = results.map((r) => ({
    on: t >= r.enter - 0.05 && t < r.exit + 0.32,
    enter: prog(t, r.enter, r.enter + 0.7, easeOut),
    face: sp(frame, r.enter, {damping: 11, stiffness: 200, mass: 0.7}),
    badge: sp(frame, r.enter + 0.25, {damping: 10, stiffness: 220, mass: 0.7}),
    card: prog(t, r.enter + 0.35, r.enter + 0.95, easeOut),
    out: prog(t, r.exit, r.exit + 0.3, easeIn),
  }));
  const active = results.reduce((a, r, i) => (t >= r.enter ? i : a), -1);

  const pillsIn = prog(t, q.enter, q.enter + 0.6, easeOut);
  const pillsOut = prog(t, results[2].exit, results[2].exit + 0.3, easeIn);

  const noteOn = t >= note.enter - 0.05 && t < note.exit + 0.32;
  const noteOut = prog(t, note.exit, note.exit + 0.3, easeIn);
  const ctaOn = t >= cta.enter - 0.05 && t < cta.exit + 0.35;
  const ctaOut = prog(t, cta.exit, cta.exit + 0.35, easeIn);

  const logo = prog(t, end.logo, end.logo + 0.9, easeOut);
  const endLine = prog(t, end.line, end.line + 0.8, easeOut);
  const divider = prog(t, end.logo + 0.3, end.logo + 1.1, easeOut);

  return (
    <AbsoluteFill style={{background: P.cream}}>
      <Backdrop t={t + 7} />
      <Ripples t={t} x={CX} y={circleY} r0={circleR} times={tl.ripples} />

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
        {counting && (
          <circle
            cx={CX}
            cy={ICON_Y}
            r={ICON_R + 18}
            fill="none"
            stroke={P.gold}
            strokeWidth={9}
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * ring}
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
            <div style={{fontFamily: F.serif, fontSize: 150, lineHeight: 1, letterSpacing: '-0.02em', color: P.wine}}>{tl.title[0]}</div>
            <div
              style={{
                position: 'relative',
                display: 'inline-block',
                fontFamily: F.serif,
                fontStyle: 'italic',
                fontSize: 170,
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                color: P.roseDeep,
              }}
            >
              {tl.title[1]}
              <svg
                width={760}
                height={60}
                viewBox="0 0 760 60"
                style={{position: 'absolute', left: '50%', bottom: -14, marginLeft: -380, overflow: 'visible'}}
              >
                <path
                  d="M 12 38 C 190 14 400 12 748 30"
                  stroke={P.gold}
                  strokeWidth={9}
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={760}
                  strokeDashoffset={760 * (1 - underline)}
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

      {/* pílulas A, B, C no topo */}
      {pillsIn > 0 && pillsOut < 1 && (
        <div style={{position: 'absolute', inset: 0, opacity: pillsIn * (1 - pillsOut)}}>
          <div style={{position: 'absolute', top: PILLS_Y - 90, width: W, textAlign: 'center'}}>
            <Label color={P.goldDeep}>{active < 0 ? 'Responda A, B ou C' : `Resultado ${results[active].letter}`}</Label>
          </div>
          {options.map((o, i) => {
            const lit = active === i;
            const done = active > i;
            return (
              <div
                key={o.letter}
                style={{
                  position: 'absolute',
                  left: CX + (i - 1) * 96 - 38,
                  top: PILLS_Y - 38 + (1 - pillsIn) * 20,
                  width: 76,
                  height: 76,
                  borderRadius: 38,
                  background: lit ? TONE[o.letter] : done ? P.creamDeep : P.white,
                  boxShadow: `inset 0 0 0 3px ${lit ? TONE[o.letter] : P.rose}`,
                  transform: `scale(${lit ? 1.12 : 1})`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: F.serif,
                  fontSize: 46,
                  color: lit ? P.white : P.wine,
                }}
              >
                {o.letter}
              </div>
            );
          })}
        </div>
      )}

      {/* dentro do círculo */}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {qOn && (
          <g opacity={1 - qOut}>
            {counting
              ? (() => {
                  const step = (q.reveal - q.count) / 3;
                  const k = Math.min(2, Math.floor((t - q.count) / step));
                  const pop = sp(frame, q.count + k * step, {damping: 9, stiffness: 220});
                  return (
                    <g transform={`translate(${CX} ${ICON_Y}) scale(${lerp(0.6, 1, pop)})`}>
                      <text y={78} textAnchor="middle" fontFamily={F.serif} fontSize={230} fill={P.wine}>
                        {3 - k}
                      </text>
                    </g>
                  );
                })()
              : t < q.count && (
                  <text
                    x={CX}
                    y={ICON_Y + 70}
                    textAnchor="middle"
                    fontFamily={F.serif}
                    fontStyle="italic"
                    fontSize={230}
                    fill={P.roseDeep}
                    opacity={prog(t, q.enter, q.enter + 0.6, easeOut)}
                  >
                    ?
                  </text>
                )}
          </g>
        )}
        {results.map((r, i) => {
          const s = res[i];
          if (!s.on) return null;
          return (
            <g key={r.letter} opacity={1 - s.out}>
              <g transform={`translate(${CX} ${ICON_Y - s.out * 60}) scale(${1.55 * s.face})`}>
                <SkinFace t={t} kind={r.letter} k={prog(t, r.enter + 0.3, r.enter + 1.3, easeInOut)} />
              </g>
              <g transform={`translate(${CX + 142} ${ICON_Y + 142})`}>
                <LetterBadge letter={r.letter} k={s.badge} />
              </g>
            </g>
          );
        })}
        {noteOn && (
          <g transform={`translate(${CX} ${ICON_Y - noteOut * 60})`} opacity={1 - noteOut}>
            <Care k={sp(frame, note.enter, {damping: 11, stiffness: 200, mass: 0.7})} />
          </g>
        )}
        {ctaOn && (
          <g opacity={1 - ctaOut} transform={`translate(0 ${-ctaOut * 60})`}>
            {options.map((o, i) => {
              const k = sp(frame, cta.chips + i * 0.18, {damping: 9, stiffness: 220, mass: 0.7});
              const bob = Math.sin(t * 3 + i * 1.3) * 6;
              return (
                <g key={o.letter} transform={`translate(${CX + (i - 1) * 118} ${ICON_Y + bob})`}>
                  <LetterBadge letter={o.letter} k={k} r={52} />
                </g>
              );
            })}
          </g>
        )}
      </svg>

      {/* pergunta e respostas */}
      {qOn && (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - qOut, transform: `translateY(${-qOut * 70}px)`}}>
          <div style={{position: 'absolute', top: TEXT_Y, width: W, textAlign: 'center'}}>
            {q.lines.map((line, j) => (
              <div key={j}>
                <Mask k={prog(t, q.enter + 0.1 + j * 0.12, q.enter + 0.9 + j * 0.12, easeOut)}>
                  <span
                    style={{
                      fontFamily: F.serif,
                      fontStyle: j === 2 ? 'italic' : 'normal',
                      fontSize: 86,
                      lineHeight: 1.02,
                      letterSpacing: '-0.015em',
                      color: j === 2 ? P.roseDeep : P.wine,
                    }}
                  >
                    {line}
                  </span>
                </Mask>
              </div>
            ))}
          </div>
          {options.map((o, i) => {
            const k = sp(frame, q.options + i * 0.22, {damping: 14, stiffness: 160, mass: 0.8});
            const flash = sp(frame, q.reveal, {damping: 8, stiffness: 240});
            return (
              <div
                key={o.letter}
                style={{
                  position: 'absolute',
                  top: OPT_Y + i * 140,
                  left: 100,
                  width: W - 200,
                  height: 116,
                  boxSizing: 'border-box',
                  borderRadius: 58,
                  background: P.white,
                  boxShadow: `0 14px 40px rgba(122,52,70,0.10), inset 0 0 0 3px ${TONE[o.letter]}`,
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 30px 0 16px',
                  opacity: clamp01(k * 1.5),
                  transform: `translateX(${(1 - k) * 120}px) scale(${1 + 0.04 * Math.sin(flash * Math.PI)})`,
                }}
              >
                <div
                  style={{
                    width: 86,
                    height: 86,
                    borderRadius: 43,
                    background: TONE[o.letter],
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: F.serif,
                    fontSize: 60,
                    color: P.white,
                    flexShrink: 0,
                  }}
                >
                  {o.letter}
                </div>
                <div style={{marginLeft: 26, fontFamily: F.sans, fontSize: 41, fontWeight: 500, color: P.wine, lineHeight: 1.1}}>{o.text}</div>
              </div>
            );
          })}
        </div>
      )}

      {/* resultados */}
      {results.map((r, i) => {
        const s = res[i];
        if (!s.on) return null;
        const tone = TONE[r.letter];
        return (
          <div key={r.letter} style={{position: 'absolute', inset: 0, opacity: 1 - s.out, transform: `translateY(${-s.out * 70}px)`}}>
            <div style={{position: 'absolute', top: TEXT_Y + 10, width: W, textAlign: 'center'}}>
              <Mask k={s.enter}>
                <Label color={tone}>Se você respondeu {r.letter}</Label>
              </Mask>
              <div style={{marginTop: 26}}>
                <Mask k={prog(t, r.enter + 0.12, r.enter + 0.9, easeOut)}>
                  <span style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 150, lineHeight: 1.02, letterSpacing: '-0.02em', color: tone}}>
                    {r.skin}
                  </span>
                </Mask>
              </div>
            </div>
            {s.card > 0 && (
              <div
                style={{
                  position: 'absolute',
                  top: CARD_Y + 40,
                  left: 90,
                  width: W - 180,
                  padding: '36px 40px 40px',
                  boxSizing: 'border-box',
                  borderRadius: 44,
                  background: P.white,
                  boxShadow: `0 18px 50px rgba(122,52,70,0.12), inset 0 0 0 3px ${tone}`,
                  textAlign: 'center',
                  opacity: s.card,
                  transform: `translateY(${(1 - s.card) * 60}px) scale(${lerp(0.96, 1, s.card)})`,
                }}
              >
                {r.tip.map((line, j) => (
                  <div key={j}>
                    <Mask k={prog(t, r.enter + 0.45 + j * 0.1, r.enter + 1.15 + j * 0.1, easeOut)}>
                      <span style={{fontFamily: F.sans, fontSize: 46, lineHeight: 1.3, fontWeight: 500, color: P.wine}}>{line}</span>
                    </Mask>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}

      {/* aviso */}
      {noteOn && (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - noteOut, transform: `translateY(${-noteOut * 70}px)`}}>
          <div style={{position: 'absolute', top: TEXT_Y, width: W, textAlign: 'center'}}>
            <Mask k={prog(t, note.enter, note.enter + 0.6, easeOut)}>
              <Label color={P.sageDeep}>Importante</Label>
            </Mask>
            <div style={{marginTop: 26}}>
              {note.lines.map((line, j) => (
                <div key={j}>
                  <Mask k={prog(t, note.enter + 0.15 + j * 0.12, note.enter + 0.95 + j * 0.12, easeOut)}>
                    <span
                      style={{
                        fontFamily: F.serif,
                        fontStyle: j === 3 ? 'italic' : 'normal',
                        fontSize: 96,
                        lineHeight: 1.04,
                        letterSpacing: '-0.015em',
                        color: j === 3 ? P.sageDeep : P.wine,
                      }}
                    >
                      {line}
                    </span>
                  </Mask>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* pedido */}
      {ctaOn && (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - ctaOut, transform: `translateY(${-ctaOut * 70}px)`}}>
          <div style={{position: 'absolute', top: TEXT_Y + 10, width: W, textAlign: 'center'}}>
            <Mask k={prog(t, cta.enter, cta.enter + 0.8, easeOut)}>
              <span style={{fontFamily: F.serif, fontSize: 150, lineHeight: 1, letterSpacing: '-0.02em', color: P.wine}}>Comente</span>
            </Mask>
            <br />
            <Mask k={prog(t, cta.enter + 0.12, cta.enter + 0.92, easeOut)}>
              <span style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 150, lineHeight: 1.08, letterSpacing: '-0.02em', color: P.roseDeep}}>
                A, B ou C.
              </span>
            </Mask>
          </div>
          <div style={{position: 'absolute', top: 1400, width: W, textAlign: 'center', opacity: prog(t, cta.chips + 0.4, cta.chips + 1.0, easeOut)}}>
            <Label color={P.goldDeep} style={{fontSize: 34}}>
              Cada tipo pede uma rotina diferente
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
                <span style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 82, lineHeight: 1.1, color: P.roseDeep}}>link na bio.</span>
              </Mask>
            </div>
          </div>
        </AbsoluteFill>
      )}

      <Grain frame={frame} opacity={0.07} />
    </AbsoluteFill>
  );
};
