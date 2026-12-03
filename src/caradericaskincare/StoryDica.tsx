import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {clamp01, easeOut, prog, sp} from '../lib';
import {Grain, Mask} from '../components/primitives';
import {useFonts} from '../components/useFonts';
import {Backdrop, Label} from './brand';
import {Check} from './Icons';
import {F, FPS, P} from './theme';
import tl from '../../timelines/caradericaskincare-story-dica-0812.json';

// Story de terça 08/12, 09:00: "Dica de uma frase em animação" (modelo de Stories do plano).
// Instagram cobre ~250 px no topo e ~280 px embaixo; tudo fica entre 300 e 1640.

export const DICA_TL = tl;
const PAD = 96;
const DAYS = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
const rise = (t: number, at: number, d = 0.8) => prog(t, at, at + d, easeOut);

const Serif: React.FC<{size: number; italic?: boolean; color?: string; children: React.ReactNode}> = ({
  size,
  italic,
  color = P.wine,
  children,
}) => (
  <span
    style={{
      fontFamily: F.serif,
      fontStyle: italic ? 'italic' : 'normal',
      fontSize: size,
      lineHeight: 1.04,
      letterSpacing: '-0.02em',
      color,
    }}
  >
    {children}
  </span>
);

export const StoryDica: React.FC = () => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const strike = prog(t, tl.strike, tl.strike + 0.45, easeOut);
  const dim = 1 - 0.45 * strike;
  const under = prog(t, tl.accent, tl.accent + 0.6, easeOut);
  const spark = sp(frame, tl.accent + 0.3, {damping: 8, stiffness: 200});
  return (
    <AbsoluteFill style={{background: P.cream}}>
      <Backdrop t={t + 11} />
      <div style={{position: 'absolute', top: 300, left: PAD, right: PAD}}>
        <div style={{opacity: rise(t, tl.label, 0.5)}}>
          <Label color={P.goldDeep}>Dica do dia</Label>
        </div>
        <div style={{marginTop: 40, opacity: dim}}>
          {['A pele não', 'precisa de'].map((s, j) => (
            <div key={s}>
              <Mask k={rise(t, tl.line1 + j * 0.12)}>
                <Serif size={132}>{s}</Serif>
              </Mask>
            </div>
          ))}
          <div style={{position: 'relative', display: 'inline-block'}}>
            <Mask k={rise(t, tl.line1 + 0.24)}>
              <Serif size={132} italic color={P.roseDeep}>
                10 passos.
              </Serif>
            </Mask>
            <div
              style={{
                position: 'absolute',
                left: -10,
                top: '52%',
                height: 9,
                borderRadius: 5,
                width: `calc(${strike * 100}% + 20px)`,
                background: P.roseDeep,
                opacity: clamp01(strike * 4),
              }}
            />
          </div>
        </div>
        <div style={{marginTop: 80}}>
          <div>
            <Mask k={rise(t, tl.line2)}>
              <Serif size={132}>Precisa de</Serif>
            </Mask>
          </div>
          <div style={{position: 'relative', display: 'inline-block'}}>
            <Mask k={rise(t, tl.line2 + 0.15)}>
              <Serif size={176} italic color={P.sageDeep}>
                constância.
              </Serif>
            </Mask>
            <svg
              width={760}
              height={50}
              viewBox="0 0 760 50"
              style={{position: 'absolute', left: 0, bottom: -6, overflow: 'visible'}}
            >
              <path
                d="M 10 32 C 200 10 460 8 740 26"
                stroke={P.gold}
                strokeWidth={9}
                strokeLinecap="round"
                fill="none"
                strokeDasharray={760}
                strokeDashoffset={760 * (1 - under)}
              />
              <path
                d="M 0 -24 Q 0 0 24 0 Q 0 0 0 24 Q 0 0 -24 0 Q 0 0 0 -24 Z"
                fill={P.gold}
                transform={`translate(770 -150) scale(${spark}) rotate(${t * 30})`}
              />
            </svg>
          </div>
        </div>
      </div>

      {/* a semana inteira marcada */}
      <div style={{position: 'absolute', top: 1270, left: PAD, right: PAD, display: 'flex', justifyContent: 'space-between'}}>
        {DAYS.map((d, i) => {
          const at = tl.dots[i];
          const k = rise(t, at - 0.1, 0.5);
          const fill = prog(t, at, at + 0.25, easeOut);
          const check = sp(frame, at + 0.05, {damping: 10, stiffness: 220, mass: 0.7});
          return (
            <div key={i} style={{textAlign: 'center', opacity: k, transform: `translateY(${(1 - k) * 24}px)`}}>
              <div style={{position: 'relative', width: 112, height: 112}}>
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 56,
                    background: P.white,
                    boxShadow: `inset 0 0 0 3px ${P.rose}`,
                  }}
                />
                <svg width={112} height={112} viewBox="-56 -56 112 112" style={{position: 'absolute', inset: 0}}>
                  <g transform={`scale(${1.4 * fill})`}>
                    <Check k={check} />
                  </g>
                </svg>
              </div>
              <div style={{fontFamily: F.sans, fontWeight: 600, fontSize: 30, letterSpacing: '0.1em', color: P.goldDeep, marginTop: 14}}>
                {d}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{position: 'absolute', top: 1500, left: PAD, right: PAD}}>
        <Mask k={rise(t, tl.footer)}>
          <Serif size={66} italic color={P.roseDeep}>
            Simples, na ordem certa, todo dia.
          </Serif>
        </Mask>
      </div>
      <Grain frame={frame} opacity={0.07} />
    </AbsoluteFill>
  );
};

