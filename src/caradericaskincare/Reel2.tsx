import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {easeIn, easeInOut, easeOut, lerp, prog, sp} from '../lib';
import {Grain, Mask} from '../components/primitives';
import {useFonts} from '../components/useFonts';
import {Moon} from './Icons';
import {Backdrop, Label, Ripples} from './brand';
import {F, FPS, H, P, W} from './theme';
import TL from '../../timelines/caradericaskincare-reel2.json';

// Reel 2 "POV: a ordem certa da rotina" (qua 09/12, 19:00) — plano Cara de Rica Skincare, semana 1.

export const REEL2_TL = TL;
const CX = W / 2;
const ICON_Y = 600;
const ICON_R = 190;
const LABEL_Y = 850;
const CARD_Y = 950;
const CARD_STEP = 178;

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mixC = (a: string, b: string, k: number) => {
  const pa = hex(a);
  const pb = hex(b);
  return `rgb(${pa.map((v, i) => Math.round(lerp(v, pb[i], k))).join(',')})`;
};

type Step = {n: number; title: string; note?: string; color: string};
const MORNING: Step[] = [
  {n: 1, title: 'Limpar', color: P.roseDeep},
  {n: 2, title: 'Hidratar', color: P.roseDeep},
  {n: 3, title: 'Protetor solar', color: P.sageDeep},
];
const NIGHT: Step[] = [
  {n: 1, title: 'Limpar', color: P.wine},
  {n: 2, title: 'Tratar', note: 'sérum, se você usa', color: P.wine},
  {n: 3, title: 'Hidratar', color: P.wine},
];

export const Sun: React.FC<{t: number}> = ({t}) => (
  <g>
    {Array.from({length: 8}, (_, i) => {
      const a = (i / 8) * Math.PI * 2 + t * 0.4;
      return (
        <line
          key={i}
          x1={Math.cos(a) * 82}
          y1={Math.sin(a) * 82}
          x2={Math.cos(a) * 112}
          y2={Math.sin(a) * 112}
          stroke={P.gold}
          strokeWidth={9}
          strokeLinecap="round"
        />
      );
    })}
    <circle r={62} fill={P.gold} />
  </g>
);

/** Frasco simples; `fill` 0→1 enche de dourado, senão fica só o contorno tracejado. */
export const Bottle: React.FC<{fill: number; dashed?: boolean}> = ({fill, dashed}) => (
  <g>
    <defs>
      <clipPath id="r2bottle">
        <rect x={-34} y={-46} width={68} height={110} rx={18} />
      </clipPath>
    </defs>
    <g clipPath="url(#r2bottle)">
      <rect x={-40} y={64 - 110 * fill} width={80} height={120} fill={P.gold} />
    </g>
    <rect
      x={-34}
      y={-46}
      width={68}
      height={110}
      rx={18}
      fill="none"
      stroke={dashed ? P.rose : P.goldDeep}
      strokeWidth={5}
      strokeDasharray={dashed ? '3 11' : undefined}
      strokeLinecap="round"
    />
    <rect x={-16} y={-72} width={32} height={24} rx={6} fill={dashed ? P.rose : P.wine} opacity={dashed ? 0.6 : 0.85} />
  </g>
);

const StepCard: React.FC<{s: Step; k: number; y: number; night: boolean}> = ({s, k, y, night}) => (
  <div
    style={{
      position: 'absolute',
      top: y,
      left: 100,
      width: W - 200,
      height: s.note ? 160 : 140,
      borderRadius: 40,
      background: P.white,
      boxShadow: `0 18px 44px rgba(122,52,70,0.10), inset 0 0 0 3px ${night ? 'rgba(122,52,70,0.35)' : P.rose}`,
      display: 'flex',
      alignItems: 'center',
      gap: 34,
      padding: '0 40px',
      opacity: k,
      transform: `translateX(${(1 - k) * 120}px)`,
    }}
  >
    <div
      style={{
        flex: 'none',
        width: 92,
        height: 92,
        borderRadius: 46,
        background: s.color,
        color: night ? P.gold : P.white,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: F.serif,
        fontSize: 62,
        transform: `scale(${lerp(0.5, 1, k)})`,
      }}
    >
      {s.n}
    </div>
    <div>
      <div style={{fontFamily: F.serif, fontSize: 80, lineHeight: 1, letterSpacing: '-0.015em', color: P.wine}}>{s.title}</div>
      {s.note && (
        <div style={{fontFamily: F.sans, fontSize: 36, marginTop: 10, color: P.wineDim, fontWeight: 500}}>{s.note}</div>
      )}
    </div>
  </div>
);

export const Reel2: React.FC = () => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const {hook, morning, night, rule, end} = TL;

  // O círculo atravessa o vídeo: fundo do título, janela do céu (sol, lua), frasco, e no fim cobre a tela.
  const dock = prog(t, hook.exit - 0.15, morning.enter + 0.5, easeInOut);
  const dusk = prog(t, morning.exit, night.enter + 0.4, easeInOut);
  const dawn = prog(t, night.exit, rule.enter + 0.4, easeInOut);
  const iris = prog(t, end.iris, end.iris + 0.8, easeInOut);
  const circleY = lerp(960, ICON_Y, dock);
  const circleR = lerp(420, ICON_R, dock) * (1 + 0.012 * Math.sin(t * 1.6)) + iris * 1500;
  const nightK = dusk * (1 - dawn);
  const circleFill = mixC(P.blush, P.wine, nightK);

  // Título
  const hookOut = prog(t, hook.exit, hook.exit + 0.3, easeIn);
  const zoom = lerp(1.04, 1, prog(t, 0, hook.exit, easeOut));
  const underline = prog(t, hook.underline, hook.underline + 0.6, easeOut);

  // Sol se põe dentro do círculo, a lua nasce
  const sunIn = prog(t, morning.enter, morning.enter + 0.7, easeOut);
  const sunY = lerp(140, 0, sunIn) + prog(t, morning.exit, morning.exit + 0.4, easeIn) * 340;
  const moonY = lerp(-340, 0, prog(t, night.enter + 0.2, night.enter + 0.9, easeOut)) + dawn * 340;
  const bottleIn = prog(t, rule.enter, rule.enter + 0.7, easeOut);
  const bottleFill = prog(t, rule.bottle, rule.bottle + 0.6, easeOut);
  const bottleOut = prog(t, rule.exit, rule.exit + 0.3, easeIn);

  const section = (enter: number, exit: number) => ({
    k: prog(t, enter + 0.1, enter + 0.7, easeOut),
    out: prog(t, exit, exit + 0.3, easeIn),
  });
  const mSec = section(morning.enter, morning.exit);
  const nSec = section(night.enter, night.exit);
  const rSec = section(rule.enter, rule.exit);

  const endText = prog(t, end.text, end.text + 0.8, easeOut);
  const tag = sp(frame, end.tag, {damping: 9, stiffness: 210, mass: 0.7});
  const logo = prog(t, end.logo, end.logo + 0.8, easeOut);

  const sectionLabel = (text: string, s: {k: number; out: number}, color: string) =>
    s.k > 0 && s.out < 1 ? (
      <div style={{position: 'absolute', top: LABEL_Y, width: W, textAlign: 'center', opacity: 1 - s.out}}>
        <Mask k={s.k}>
          <Label color={color} style={{fontSize: 40}}>
            {text}
          </Label>
        </Mask>
      </div>
    ) : null;

  const cards = (steps: Step[], times: number[], exit: number, isNight: boolean) => {
    const out = prog(t, exit, exit + 0.3, easeIn);
    if (t < times[0] - 0.05 || out >= 1) return null;
    let y = CARD_Y;
    return (
      <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `translateY(${-out * 70}px)`}}>
        {steps.map((s, i) => {
          const k = prog(t, times[i], times[i] + 0.6, easeOut);
          const yy = y;
          y += s.note ? CARD_STEP + 20 : CARD_STEP;
          return <StepCard key={i} s={s} k={k} y={yy} night={isNight} />;
        })}
      </div>
    );
  };

  return (
    <AbsoluteFill style={{background: P.cream}}>
      <Backdrop t={t + 4} />
      <Ripples t={t} x={CX} y={circleY} r0={circleR} times={TL.ripples} />

      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <defs>
          <clipPath id="r2sky">
            <circle cx={CX} cy={circleY} r={circleR} />
          </clipPath>
        </defs>
        <circle cx={CX} cy={circleY} r={circleR} fill={iris > 0 ? P.blush : circleFill} />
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
        {iris === 0 && (
          <g clipPath="url(#r2sky)">
            {sunIn > 0 && dusk < 1 && (
              <g transform={`translate(${CX} ${ICON_Y + sunY})`}>
                <Sun t={t} />
              </g>
            )}
            {dusk > 0 && dawn < 1 && (
              <g transform={`translate(${CX} ${ICON_Y + moonY}) scale(1.25)`}>
                <Moon t={t} fix={1} />
              </g>
            )}
            {bottleIn > 0 && bottleOut < 1 && (
              <g transform={`translate(${CX} ${ICON_Y + 14 + (1 - bottleIn) * 260 - bottleOut * 40}) scale(1.3)`} opacity={1 - bottleOut}>
                <Bottle fill={bottleFill} />
              </g>
            )}
          </g>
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
          <div style={{textAlign: 'center', marginTop: 20}}>
            <div
              style={{
                display: 'inline-block',
                padding: '14px 36px 16px',
                borderRadius: 40,
                background: P.wine,
                color: P.cream,
                fontFamily: F.sans,
                fontWeight: 700,
                fontSize: 44,
                letterSpacing: '0.2em',
                marginBottom: 40,
              }}
            >
              POV
            </div>
            <div style={{fontFamily: F.serif, fontSize: 124, lineHeight: 1.02, letterSpacing: '-0.02em', color: P.wine}}>
              você descobre a
            </div>
            <div
              style={{
                position: 'relative',
                display: 'inline-block',
                fontFamily: F.serif,
                fontStyle: 'italic',
                fontSize: 184,
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                color: P.roseDeep,
              }}
            >
              ordem certa
              <svg
                width={760}
                height={60}
                viewBox="0 0 760 60"
                style={{position: 'absolute', left: '50%', bottom: -12, marginLeft: -380, overflow: 'visible'}}
              >
                <path
                  d="M 12 38 C 200 14 420 12 748 30"
                  stroke={P.gold}
                  strokeWidth={9}
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={760}
                  strokeDashoffset={760 * (1 - underline)}
                />
              </svg>
            </div>
            <div style={{fontFamily: F.serif, fontSize: 124, lineHeight: 1.1, letterSpacing: '-0.02em', color: P.wine}}>
              da rotina.
            </div>
          </div>
        </AbsoluteFill>
      )}

      {sectionLabel('Manhã', mSec, P.goldDeep)}
      {sectionLabel('Noite', nSec, P.wine)}
      {sectionLabel('Regra de ouro', rSec, P.goldDeep)}
      {cards(MORNING, morning.cards, morning.exit, false)}
      {cards(NIGHT, night.cards, night.exit, true)}

      {/* regra de ouro */}
      {rSec.k > 0 && rSec.out < 1 && (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - rSec.out, transform: `translateY(${-rSec.out * 70}px)`}}>
          <div style={{position: 'absolute', top: CARD_Y + 10, width: W, textAlign: 'center'}}>
            <Mask k={prog(t, rule.text, rule.text + 0.8, easeOut)}>
              <span style={{fontFamily: F.serif, fontSize: 130, lineHeight: 1, letterSpacing: '-0.02em', color: P.wine}}>
                Um produto
              </span>
            </Mask>
            <br />
            <Mask k={prog(t, rule.text + 0.12, rule.text + 0.92, easeOut)}>
              <span
                style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 130, lineHeight: 1.08, letterSpacing: '-0.02em', color: P.roseDeep}}
              >
                novo por vez.
              </span>
            </Mask>
          </div>
          <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
            {[0, 1, 2, 3].map((i) => {
              const k = prog(t, rule.text + 0.3 + i * 0.08, rule.text + 0.9 + i * 0.08, easeOut);
              return (
                <g key={i} transform={`translate(${CX + (i - 1.5) * 170} ${1400 + (1 - k) * 40})`} opacity={k * (i === 0 ? 1 : 0.8)}>
                  <Bottle fill={i === 0 ? bottleFill : 0} dashed={i > 0} />
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {/* final: marque uma amiga e a marca */}
      {endText > 0 && (
        <AbsoluteFill style={{alignItems: 'center'}}>
          <div style={{position: 'absolute', top: 560, width: W, textAlign: 'center'}}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 150,
                height: 150,
                borderRadius: 75,
                background: P.wine,
                color: P.cream,
                fontFamily: F.sans,
                fontWeight: 600,
                fontSize: 84,
                transform: `scale(${tag}) rotate(${(1 - tag) * -20}deg)`,
                marginBottom: 50,
              }}
            >
              @
            </div>
            <br />
            <Mask k={endText}>
              <span style={{fontFamily: F.serif, fontSize: 138, lineHeight: 1, letterSpacing: '-0.02em', color: P.wine}}>
                Marque quem
              </span>
            </Mask>
            <br />
            <Mask k={prog(t, end.text + 0.12, end.text + 0.92, easeOut)}>
              <span
                style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 138, lineHeight: 1.08, letterSpacing: '-0.02em', color: P.roseDeep}}
              >
                precisa ver isso.
              </span>
            </Mask>
          </div>
          <div style={{position: 'absolute', top: 1250, width: W, textAlign: 'center', opacity: logo, transform: `translateY(${(1 - logo) * 24}px)`}}>
            <div style={{fontFamily: F.serif, fontSize: 96, lineHeight: 1, color: P.wine}}>
              Cara de <i>Rica</i>
            </div>
            <div style={{margin: '22px auto 18px', width: 260 * logo, height: 3, background: P.gold, borderRadius: 2}} />
            <Label color={P.goldDeep} style={{fontSize: 30, letterSpacing: '0.5em', marginRight: '-0.5em'}}>
              Skincare
            </Label>
          </div>
        </AbsoluteFill>
      )}

      <Grain frame={frame} opacity={0.07} />
    </AbsoluteFill>
  );
};
