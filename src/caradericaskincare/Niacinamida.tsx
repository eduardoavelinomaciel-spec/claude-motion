import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {clamp01, easeIn, easeInOut, easeOut, lerp, prog, sp} from '../lib';
import {Grain, Mask} from '../components/primitives';
import {useFonts} from '../components/useFonts';
import {Backdrop, Label, Ripples} from './brand';
import {F, FPS, H, P, W} from './theme';
import tl from '../../timelines/caradericaskincare-reel6-niacinamida.json';

// Reel 6 "Ingrediente em foco: niacinamida" (plano: sex 18/12; calendário deslocado: sáb 19/12 12h IG, 19h TikTok).
// Mesmo esqueleto do Reel 5: círculo rosé atravessa o vídeo; 4 blocos numerados (o que é, por que usam, como começar, atenção) e pedido de comentário.

export const NIA_TL = tl;

const CX = W / 2;
const ICON_Y = 640;
const ICON_R = 200;
const PILLS_Y = 300;
const TEXT_Y = 860;
const OPT_Y = 990;
const FINAL_Y = 1310;
export const Niacinamida: React.FC = () => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const {hook, beats, cta, end} = tl;

  const dock = prog(t, hook.exit - 0.15, beats[0].enter + 0.5, easeInOut);
  const iris = prog(t, end.iris, end.iris + 0.75, easeInOut);
  const circleY = lerp(960, ICON_Y, dock);
  const circleR = lerp(400, ICON_R, dock) * (1 + 0.012 * Math.sin(t * 1.6)) + iris * 1400;

  const hookOut = prog(t, hook.exit, hook.exit + 0.3, easeIn);
  const zoom = lerp(1.04, 1, prog(t, 0, hook.exit, easeOut));
  const underline = prog(t, hook.underline, hook.underline + 0.6, easeOut);
  const sub = prog(t, hook.sub, hook.sub + 0.8, easeOut);

  const active = beats.reduce((a, p, i) => (t >= p.enter ? i : a), -1);
  const pillsIn = prog(t, beats[0].enter, beats[0].enter + 0.6, easeOut);
  const pillsOut = prog(t, beats[3].exit, beats[3].exit + 0.3, easeIn);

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
            <div style={{fontFamily: F.serif, fontSize: 112, lineHeight: 1, letterSpacing: '-0.02em', color: P.wine}}>{tl.title[0]}</div>
            <div
              style={{
                position: 'relative',
                display: 'inline-block',
                fontFamily: F.serif,
                fontStyle: 'italic',
                fontSize: 190,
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
            <Label color={P.goldDeep}>{`${Math.max(active, 0) + 1} de 4`}</Label>
          </div>
          {beats.map((_, i) => {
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

      {/* número dentro do círculo */}
      {active >= 0 && t < beats[3].exit + 0.3 && (
        <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
          {beats.map((p, i) => {
            if (t < p.enter - 0.05 || t >= p.exit + 0.32) return null;
            const out = prog(t, p.exit, p.exit + 0.3, easeIn);
            const k = sp(frame, p.enter, {damping: 11, stiffness: 200, mass: 0.7});
            return (
              <g key={i} opacity={1 - out} transform={`translate(${CX} ${ICON_Y - out * 60})`}>
                <g transform={`scale(${lerp(0.6, 1, k)})`}>
                  <text y={62} textAnchor="middle" fontFamily={F.serif} fontStyle="italic" fontSize={190} fill={i === 3 ? P.sageDeep : P.roseDeep}>
                    {i + 1}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      )}

      {/* os blocos */}
      {beats.map((p, i) => {
        if (t < p.enter - 0.05 || t >= p.exit + 0.32) return null;
        const out = prog(t, p.exit, p.exit + 0.3, easeIn);
        const tone = i === 3 ? P.sageDeep : P.gold;
        return (
          <div key={i} style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `translateY(${-out * 70}px)`}}>
            <div style={{position: 'absolute', top: TEXT_Y, width: W, textAlign: 'center'}}>
              <Mask k={prog(t, p.enter + 0.1, p.enter + 0.8, easeOut)}>
                <span style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 120, lineHeight: 1.02, letterSpacing: '-0.015em', color: P.wine}}>
                  {p.label}
                </span>
              </Mask>
            </div>
            <div
              style={{
                position: 'absolute',
                top: OPT_Y + 40,
                left: 90,
                width: W - 180,
                padding: '50px 40px 56px',
                boxSizing: 'border-box',
                borderRadius: 44,
                background: P.white,
                boxShadow: `0 18px 50px rgba(122,52,70,0.12), inset 0 0 0 3px ${tone}`,
                textAlign: 'center',
                opacity: prog(t, p.text, p.text + 0.6, easeOut),
                transform: `translateY(${(1 - prog(t, p.text, p.text + 0.6, easeOut)) * 60}px)`,
              }}
            >
              {p.lines.map((line, j) => (
                <div key={j}>
                  <Mask k={prog(t, p.text + 0.1 + j * 0.12, p.text + 0.8 + j * 0.12, easeOut)}>
                    <span style={{fontFamily: F.sans, fontSize: 56, lineHeight: 1.3, fontWeight: 500, color: P.wine}}>{line}</span>
                  </Mask>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {/* pedido */}
      {ctaOn && (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - ctaOut, transform: `translateY(${-ctaOut * 70}px)`}}>
          <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
            {(() => {
              const k = sp(frame, cta.chips, {damping: 9, stiffness: 220, mass: 0.7});
              const bob = Math.sin(t * 3) * 6;
              return (
                <g transform={`translate(${CX} ${ICON_Y + bob}) scale(${k})`}>
                  <text y={62} textAnchor="middle" fontFamily={F.serif} fontStyle="italic" fontSize={190} fill={P.roseDeep}>
                    ?
                  </text>
                </g>
              );
            })()}
          </svg>
          <div style={{position: 'absolute', top: TEXT_Y + 20, width: W, textAlign: 'center'}}>
            <Mask k={prog(t, cta.enter, cta.enter + 0.8, easeOut)}>
              <span style={{fontFamily: F.serif, fontSize: 112, lineHeight: 1.04, letterSpacing: '-0.02em', color: P.wine}}>Qual ingrediente</span>
            </Mask>
            <br />
            <Mask k={prog(t, cta.enter + 0.12, cta.enter + 0.92, easeOut)}>
              <span style={{fontFamily: F.serif, fontSize: 112, lineHeight: 1.04, letterSpacing: '-0.02em', color: P.wine}}>você quer na</span>
            </Mask>
            <br />
            <Mask k={prog(t, cta.enter + 0.24, cta.enter + 1.04, easeOut)}>
              <span style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 130, lineHeight: 1.08, letterSpacing: '-0.02em', color: P.roseDeep}}>próxima? Comente.</span>
            </Mask>
          </div>
          <div style={{position: 'absolute', top: 1400, width: W, textAlign: 'center', opacity: prog(t, cta.chips + 0.4, cta.chips + 1.0, easeOut)}}>
            <Label color={P.goldDeep} style={{fontSize: 34}}>
              Salve este vídeo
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
