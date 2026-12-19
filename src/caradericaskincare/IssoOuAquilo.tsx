import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {clamp01, easeIn, easeInOut, easeOut, lerp, prog, sp} from '../lib';
import {Grain, Mask} from '../components/primitives';
import {useFonts} from '../components/useFonts';
import {Backdrop, Label, Ripples} from './brand';
import {F, FPS, H, P, W} from './theme';
import tl from '../../timelines/caradericaskincare-reel5-isso-ou-aquilo.json';

// Reel 5 "Isso ou Aquilo: rotina" (plano: qua 16/12; calendário deslocado: qui 17/12 19h).
// Mesmo esqueleto do QuizPele: o círculo rosé atravessa o vídeo (gancho, "ou", final).
// 4 pares de 4 s: duas opções (1 e 2), depois o texto final do par. Pedido: comentar 1 ou 2 em cada par.

export const ISSO_TL = tl;

const CX = W / 2;
const ICON_Y = 640;
const ICON_R = 200;
const PILLS_Y = 300;
const TEXT_Y = 860;
const OPT_Y = 990;
const FINAL_Y = 1310;
const TONE = [P.roseDeep, P.sageDeep];

const Badge: React.FC<{n: number; k: number; r?: number}> = ({n, k, r = 44}) => (
  <g transform={`scale(${k})`}>
    <circle r={r} fill={TONE[n - 1]} />
    <text y={r * 0.36} textAnchor="middle" fontFamily={F.serif} fontSize={r * 1.15} fill={P.white}>
      {n}
    </text>
  </g>
);

export const IssoOuAquilo: React.FC = () => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const {hook, pairs, cta, end} = tl;

  const dock = prog(t, hook.exit - 0.15, pairs[0].enter + 0.5, easeInOut);
  const iris = prog(t, end.iris, end.iris + 0.75, easeInOut);
  const circleY = lerp(960, ICON_Y, dock);
  const circleR = lerp(400, ICON_R, dock) * (1 + 0.012 * Math.sin(t * 1.6)) + iris * 1400;

  const hookOut = prog(t, hook.exit, hook.exit + 0.3, easeIn);
  const zoom = lerp(1.04, 1, prog(t, 0, hook.exit, easeOut));
  const underline = prog(t, hook.underline, hook.underline + 0.6, easeOut);
  const sub = prog(t, hook.sub, hook.sub + 0.8, easeOut);

  const active = pairs.reduce((a, p, i) => (t >= p.enter ? i : a), -1);
  const pillsIn = prog(t, pairs[0].enter, pairs[0].enter + 0.6, easeOut);
  const pillsOut = prog(t, pairs[3].exit, pairs[3].exit + 0.3, easeIn);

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
            <div style={{fontFamily: F.serif, fontSize: 170, lineHeight: 1, letterSpacing: '-0.02em', color: P.wine}}>{tl.title[0]}</div>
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
              <svg width={760} height={60} viewBox="0 0 760 60" style={{position: 'absolute', left: '50%', bottom: -14, marginLeft: -380, overflow: 'visible'}}>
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

      {/* progresso: 4 pares */}
      {pillsIn > 0 && pillsOut < 1 && (
        <div style={{position: 'absolute', inset: 0, opacity: pillsIn * (1 - pillsOut)}}>
          <div style={{position: 'absolute', top: PILLS_Y - 90, width: W, textAlign: 'center'}}>
            <Label color={P.goldDeep}>{`Par ${Math.max(active, 0) + 1} de 4`}</Label>
          </div>
          {pairs.map((_, i) => {
            const lit = active === i;
            const done = active > i;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: CX + (i - 1.5) * 96 - 38,
                  top: PILLS_Y - 38 + (1 - pillsIn) * 20,
                  width: 76,
                  height: 76,
                  borderRadius: 38,
                  background: lit ? P.wine : done ? P.creamDeep : P.white,
                  boxShadow: `inset 0 0 0 3px ${lit ? P.wine : P.rose}`,
                  transform: `scale(${lit ? 1.12 : 1})`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: F.serif,
                  fontSize: 46,
                  color: lit ? P.white : P.wine,
                }}
              >
                {i + 1}
              </div>
            );
          })}
        </div>
      )}

      {/* "ou" dentro do círculo */}
      {active >= 0 && t < pairs[3].exit + 0.3 && (
        <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
          {pairs.map((p, i) => {
            if (t < p.enter - 0.05 || t >= p.exit + 0.32) return null;
            const out = prog(t, p.exit, p.exit + 0.3, easeIn);
            const k = sp(frame, p.enter, {damping: 11, stiffness: 200, mass: 0.7});
            return (
              <g key={i} opacity={1 - out} transform={`translate(${CX} ${ICON_Y - out * 60})`}>
                <g transform={`scale(${lerp(0.6, 1, k)})`}>
                  <text x={-150} y={20} textAnchor="middle" fontFamily={F.serif} fontSize={120} fill={TONE[0]}>
                    1
                  </text>
                  <text y={30} textAnchor="middle" fontFamily={F.serif} fontStyle="italic" fontSize={110} fill={P.wine}>
                    ou
                  </text>
                  <text x={150} y={20} textAnchor="middle" fontFamily={F.serif} fontSize={120} fill={TONE[1]}>
                    2
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      )}

      {/* os pares */}
      {pairs.map((p, i) => {
        if (t < p.enter - 0.05 || t >= p.exit + 0.32) return null;
        const out = prog(t, p.exit, p.exit + 0.3, easeIn);
        const fin = prog(t, p.final_at, p.final_at + 0.6, easeOut);
        return (
          <div key={i} style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `translateY(${-out * 70}px)`}}>
            <div style={{position: 'absolute', top: TEXT_Y, width: W, textAlign: 'center'}}>
              <Mask k={prog(t, p.enter + 0.1, p.enter + 0.8, easeOut)}>
                <span style={{fontFamily: F.serif, fontSize: 92, lineHeight: 1.02, letterSpacing: '-0.015em', color: P.wine}}>
                  Qual você <i style={{color: P.roseDeep}}>escolhe?</i>
                </span>
              </Mask>
            </div>
            {[p.a, p.b].map((text, j) => {
              const k = sp(frame, p.options + j * 0.22, {damping: 14, stiffness: 160, mass: 0.8});
              return (
                <div
                  key={j}
                  style={{
                    position: 'absolute',
                    top: OPT_Y + j * 140,
                    left: 100,
                    width: W - 200,
                    height: 116,
                    boxSizing: 'border-box',
                    borderRadius: 58,
                    background: P.white,
                    boxShadow: `0 14px 40px rgba(122,52,70,0.10), inset 0 0 0 3px ${TONE[j]}`,
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0 30px 0 16px',
                    opacity: clamp01(k * 1.5),
                    transform: `translateX(${(j ? 1 : -1) * (1 - k) * 120}px)`,
                  }}
                >
                  <svg width={86} height={86} viewBox="-43 -43 86 86" style={{flexShrink: 0}}>
                    <Badge n={j + 1} k={1} r={43} />
                  </svg>
                  <div style={{marginLeft: 26, fontFamily: F.sans, fontSize: 44, fontWeight: 500, color: P.wine, lineHeight: 1.1}}>{text}</div>
                </div>
              );
            })}
            {fin > 0 && (
              <div
                style={{
                  position: 'absolute',
                  top: FINAL_Y,
                  left: 90,
                  width: W - 180,
                  padding: '34px 40px 38px',
                  boxSizing: 'border-box',
                  borderRadius: 44,
                  background: P.white,
                  boxShadow: `0 18px 50px rgba(122,52,70,0.12), inset 0 0 0 3px ${P.gold}`,
                  textAlign: 'center',
                  opacity: fin,
                  transform: `translateY(${(1 - fin) * 60}px) scale(${lerp(0.96, 1, fin)})`,
                }}
              >
                {p.final.map((line, j) => (
                  <div key={j}>
                    <Mask k={prog(t, p.final_at + 0.1 + j * 0.1, p.final_at + 0.8 + j * 0.1, easeOut)}>
                      <span style={{fontFamily: F.sans, fontSize: 42, lineHeight: 1.32, fontWeight: 500, color: P.wine}}>{line}</span>
                    </Mask>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}

      {/* pedido */}
      {ctaOn && (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - ctaOut, transform: `translateY(${-ctaOut * 70}px)`}}>
          <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
            {[1, 2].map((n, i) => {
              const k = sp(frame, cta.chips + i * 0.18, {damping: 9, stiffness: 220, mass: 0.7});
              const bob = Math.sin(t * 3 + i * 1.3) * 6;
              return (
                <g key={n} transform={`translate(${CX + (i ? 1 : -1) * 90} ${ICON_Y + bob})`}>
                  <Badge n={n} k={k} r={64} />
                </g>
              );
            })}
          </svg>
          <div style={{position: 'absolute', top: TEXT_Y + 10, width: W, textAlign: 'center'}}>
            <Mask k={prog(t, cta.enter, cta.enter + 0.8, easeOut)}>
              <span style={{fontFamily: F.serif, fontSize: 150, lineHeight: 1, letterSpacing: '-0.02em', color: P.wine}}>Comente</span>
            </Mask>
            <br />
            <Mask k={prog(t, cta.enter + 0.12, cta.enter + 0.92, easeOut)}>
              <span style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 150, lineHeight: 1.08, letterSpacing: '-0.02em', color: P.roseDeep}}>
                1 ou 2.
              </span>
            </Mask>
          </div>
          <div style={{position: 'absolute', top: 1400, width: W, textAlign: 'center', opacity: prog(t, cta.chips + 0.4, cta.chips + 1.0, easeOut)}}>
            <Label color={P.goldDeep} style={{fontSize: 34}}>
              Em cada par · marque uma amiga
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
