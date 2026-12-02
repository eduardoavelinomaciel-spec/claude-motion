import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {clamp01, easeInOut, easeOut, lerp, prog, sp} from '../lib';
import {Grain, Mask} from '../components/primitives';
import {useFonts} from '../components/useFonts';
import {Backdrop, Label} from './brand';
import {F, FPS, P, W} from './theme';
import ap from '../../timelines/caradericaskincare-story-apresentacao.json';
import cv from '../../timelines/caradericaskincare-story-convite.json';

// Stories de 02/12: apresentação (09:00) e convite para o carrossel "Comece aqui" (14:00).

export const LANC_TL = {apresentacao: ap, convite: cv};
const PAD = 96;
const CX = W / 2;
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

const Apresentacao: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = ap;
  const circle = sp(frame, tl.circle, {damping: 15, stiffness: 140});
  const divider = rise(t, tl.divider);
  return (
    <>
      <svg width={W} height={1920} style={{position: 'absolute', inset: 0}}>
        <circle cx={CX} cy={760} r={(340 + 6 * Math.sin(t * 1.6)) * lerp(0.7, 1, circle)} fill={P.blush} opacity={circle} />
        <circle
          cx={CX}
          cy={760}
          r={360 * lerp(0.7, 1, circle)}
          fill="none"
          stroke={P.gold}
          strokeWidth={2.5}
          strokeDasharray="2 14"
          strokeLinecap="round"
          opacity={0.9 * circle}
          transform={`rotate(${t * 6} ${CX} 760)`}
        />
      </svg>
      <div style={{position: 'absolute', top: 560, width: W, textAlign: 'center'}}>
        <div style={{opacity: rise(t, tl.title - 0.25)}}>
          <Label color={P.goldDeep}>Oi, prazer!</Label>
        </div>
        <div style={{marginTop: 34}}>
          <Mask k={rise(t, tl.title, 0.9)}>
            <Serif size={150}>
              Cara de <i>Rica</i>
            </Serif>
          </Mask>
        </div>
        <div style={{margin: '30px auto 24px', width: 400 * divider, height: 3, background: P.gold, borderRadius: 2}} />
        <div style={{opacity: divider}}>
          <Label color={P.goldDeep} style={{fontSize: 38, letterSpacing: '0.5em', marginRight: '-0.5em'}}>
            Skincare
          </Label>
        </div>
      </div>
      <div style={{position: 'absolute', top: 1220, width: W, textAlign: 'center'}}>
        <Mask k={rise(t, tl.items[1])}>
          <Serif size={92}>Skincare simples,</Serif>
        </Mask>
        <br />
        <Mask k={rise(t, tl.items[2])}>
          <Serif size={92} italic color={P.roseDeep}>
            sem gastar à toa.
          </Serif>
        </Mask>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 1520,
          width: W,
          textAlign: 'center',
          opacity: rise(t, tl.footer),
          transform: `translateX(${(1 - rise(t, tl.footer)) * -30}px)`,
        }}
      >
        <Label color={P.sageDeep} style={{fontSize: 34}}>
          Comece aqui nos próximos stories{' '}
          <span style={{display: 'inline-block', transform: `translateX(${Math.max(0, Math.sin(t * 5)) * 10}px)`}}>→</span>
        </Label>
      </div>
    </>
  );
};

const SLIDES: React.ReactNode[] = [
  <>
    Skincare não precisa ser <i style={{color: P.roseDeep}}>complicado.</i>
  </>,
  <>
    Muita gente compra 10 produtos e não sabe a <i style={{color: P.roseDeep}}>ordem certa.</i>
  </>,
  <>
    O básico: limpar, tratar, hidratar e <i style={{color: P.roseDeep}}>proteger.</i>
  </>,
  <>
    Segue, salva e comenta <i style={{color: P.roseDeep}}>ROTINA.</i>
  </>,
];
const SLIDE_NO = [1, 2, 4, 7];

/** Miniatura do carrossel "Comece aqui", passando os slides. */
const Carousel: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = cv;
  const k = sp(frame, tl.card, {damping: 14, stiffness: 120, mass: 0.9});
  const cw = 660;
  const ch = 825;
  const swipe = tl.items.reduce((a, s) => a + prog(t, s, s + 0.55, easeInOut), 0);
  const idx = Math.min(SLIDES.length - 1, Math.round(swipe));
  return (
    <div
      style={{
        position: 'absolute',
        left: CX - cw / 2,
        top: 590,
        width: cw,
        height: ch,
        borderRadius: 36,
        overflow: 'hidden',
        background: P.cream,
        boxShadow: '0 30px 70px rgba(122,52,70,0.18), 0 0 0 3px rgba(198,164,106,0.55)',
        opacity: clamp01(k * 1.5),
        transform: `translateY(${(1 - k) * 160}px) rotate(${(1 - k) * -6 + Math.sin(t * 0.9) * 0.6}deg)`,
      }}
    >
      {SLIDES.map((s, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            inset: 0,
            transform: `translateX(${(i - swipe) * cw}px)`,
            background: i % 2 ? P.cream : P.blush,
            padding: '120px 60px 0',
            boxSizing: 'border-box',
          }}
        >
          <div style={{fontFamily: F.serif, fontSize: 78, lineHeight: 1.06, letterSpacing: '-0.015em', color: P.wine}}>{s}</div>
        </div>
      ))}
      <div
        style={{
          position: 'absolute',
          top: 30,
          right: 30,
          padding: '6px 16px',
          borderRadius: 20,
          background: 'rgba(122,52,70,0.75)',
          color: P.white,
          fontFamily: F.sans,
          fontSize: 24,
          fontWeight: 600,
        }}
      >
        {SLIDE_NO[idx]}/7
      </div>
      <div style={{position: 'absolute', bottom: 40, left: 56}}>
        <span style={{fontFamily: F.serif, fontSize: 38, color: P.wine}}>
          Cara de <i>Rica</i>
        </span>
      </div>
      <div style={{position: 'absolute', bottom: 52, right: 56, display: 'flex', gap: 8}}>
        {SLIDES.map((_, i) => (
          <div
            key={i}
            style={{
              width: 12,
              height: 12,
              borderRadius: 6,
              background: i === idx ? P.roseDeep : 'rgba(201,130,126,0.35)',
            }}
          />
        ))}
      </div>
    </div>
  );
};

const Convite: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = cv;
  return (
    <>
      <div style={{position: 'absolute', top: 300, left: PAD, right: PAD, textAlign: 'center'}}>
        <div style={{opacity: rise(t, tl.label, 0.5)}}>
          <Label color={P.goldDeep}>Comece aqui · 7 slides</Label>
        </div>
        <div style={{marginTop: 24}}>
          <Mask k={rise(t, tl.title, 0.85)}>
            <Serif size={130}>
              Post novo <i style={{color: P.roseDeep}}>no feed</i>
            </Serif>
          </Mask>
        </div>
      </div>
      <Carousel t={t} frame={frame} />
      <div style={{position: 'absolute', top: 1480, width: W, textAlign: 'center'}}>
        <Mask k={rise(t, tl.footer)}>
          <Serif size={84}>
            Veja no feed e <i style={{color: P.roseDeep}}>salve.</i>
          </Serif>
        </Mask>
        <div style={{marginTop: 18, opacity: rise(t, tl.footer + 0.3)}}>
          <span style={{fontFamily: F.sans, fontSize: 36, color: P.wineDim, fontWeight: 500}}>
            Fixado no topo do perfil
          </span>
        </div>
      </div>
    </>
  );
};

export const StoryLancamento: React.FC<{kind: 'apresentacao' | 'convite'}> = ({kind}) => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  return (
    <AbsoluteFill style={{background: P.cream}}>
      <Backdrop t={t + (kind === 'convite' ? 11 : 0)} />
      {kind === 'apresentacao' ? <Apresentacao t={t} frame={frame} /> : <Convite t={t} frame={frame} />}
      <Grain frame={frame} opacity={0.07} />
    </AbsoluteFill>
  );
};
