import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {easeOut, lerp, prog, sp} from '../lib';
import {Grain, Mask} from '../components/primitives';
import {useFonts} from '../components/useFonts';
import {Backdrop, Label} from './brand';
import {Check} from './Icons';
import {F, FPS, P, W} from './theme';
import s1 from '../../timelines/caradericaskincare-story1.json';
import s2 from '../../timelines/caradericaskincare-story2.json';
import s3 from '../../timelines/caradericaskincare-story3.json';

// Stories "Comece aqui" (02/12): 1 o que tem aqui, 2 a rotina em 4 passos, 3 como ter a sua rotina.
// Instagram cobre ~250 px no topo e ~280 px embaixo; tudo fica entre 300 e 1640.

export const STORY_TL = [s1, s2, s3];
const PAD = 96;

type Beat = {label: number; title: number; items: number[]; footer: number};

const Header: React.FC<{t: number; n: number; tl: Beat; title: React.ReactNode[]}> = ({t, n, tl, title}) => (
  <div style={{position: 'absolute', top: 300, left: PAD, right: PAD}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 18, opacity: prog(t, tl.label, tl.label + 0.5, easeOut)}}>
      <Label color={P.goldDeep}>Comece aqui</Label>
      <div style={{display: 'flex', gap: 8}}>
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            style={{
              width: i === n ? 44 : 14,
              height: 14,
              borderRadius: 7,
              background: i === n ? P.roseDeep : i < n ? P.rose : P.creamDeep,
              boxShadow: `inset 0 0 0 2px ${i <= n ? P.roseDeep : P.rose}`,
            }}
          />
        ))}
      </div>
    </div>
    <div style={{marginTop: 30}}>
      {title.map((line, j) => (
        <div key={j}>
          <Mask k={prog(t, tl.title + j * 0.12, tl.title + 0.85 + j * 0.12, easeOut)}>
            <span style={{fontFamily: F.serif, fontSize: 138, lineHeight: 1.02, letterSpacing: '-0.02em', color: P.wine}}>
              {line}
            </span>
          </Mask>
        </div>
      ))}
    </div>
  </div>
);

const Accent: React.FC<{children: React.ReactNode}> = ({children}) => (
  <i style={{color: P.roseDeep}}>{children}</i>
);

const rise = (t: number, at: number) => prog(t, at, at + 0.7, easeOut);

/** Linha de lista com selo à esquerda. */
const Row: React.FC<{t: number; at: number; badge: React.ReactNode; title: string; note?: string; color?: string}> = ({
  t,
  at,
  badge,
  title,
  note,
  color = P.roseDeep,
}) => {
  const k = rise(t, at);
  const frame = Math.round(t * FPS);
  const pop = sp(frame, at, {damping: 10, stiffness: 220, mass: 0.7});
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 34, opacity: k, transform: `translateX(${(1 - k) * 40}px)`}}>
      <div
        style={{
          flex: 'none',
          width: 108,
          height: 108,
          borderRadius: 54,
          background: color,
          color: P.white,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: F.serif,
          fontSize: 62,
          transform: `scale(${pop})`,
        }}
      >
        {badge}
      </div>
      <div>
        <div style={{fontFamily: F.serif, fontSize: 86, lineHeight: 1, color: P.wine}}>{title}</div>
        {note && (
          <div style={{fontFamily: F.sans, fontSize: 38, marginTop: 10, color: P.wineDim, fontWeight: 500}}>{note}</div>
        )}
      </div>
    </div>
  );
};

const Footer: React.FC<{t: number; at: number; top: number; children: React.ReactNode}> = ({t, at, top, children}) => (
  <div style={{position: 'absolute', top, left: PAD, right: PAD}}>
    <Mask k={rise(t, at)}>
      <span style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 66, lineHeight: 1.1, color: P.roseDeep}}>
        {children}
      </span>
    </Mask>
  </div>
);

const Story1: React.FC<{t: number}> = ({t}) => {
  const tl = s1;
  const items = [
    ['?', 'Mito ou verdade'],
    ['✓', 'Quiz'],
    ['→', 'Passo a passo'],
    ['✦', 'Dicas rápidas'],
  ];
  return (
    <>
      <Header t={t} n={1} tl={tl} title={['O que tem', <Accent key="a">aqui</Accent>]} />
      <div style={{position: 'absolute', top: 780, left: PAD, display: 'flex', flexDirection: 'column', gap: 60}}>
        {items.map(([b, s], i) => (
          <Row key={s} t={t} at={tl.items[i]} badge={b} title={s} color={i % 2 ? P.sageDeep : P.roseDeep} />
        ))}
      </div>
      <Footer t={t} at={tl.footer} top={1470}>
        Toda semana, em animação.
      </Footer>
    </>
  );
};

const Story2: React.FC<{t: number}> = ({t}) => {
  const tl = s2;
  const steps = [
    ['Limpar', 'tira sujeira e oleosidade'],
    ['Tratar', 'sérum, se você usa'],
    ['Hidratar', 'todo tipo de pele precisa'],
    ['Proteger', 'protetor solar, de manhã'],
  ];
  const line = prog(t, tl.line, tl.items[3] + 0.4, easeOut);
  return (
    <>
      <Header t={t} n={2} tl={tl} title={['A rotina em', <Accent key="a">4 passos</Accent>]} />
      <svg width={W} height={1920} style={{position: 'absolute', inset: 0}}>
        <line x1={PAD + 54} x2={PAD + 54} y1={850} y2={850 + 580 * line} stroke={P.gold} strokeWidth={4} strokeDasharray="2 12" strokeLinecap="round" />
      </svg>
      <div style={{position: 'absolute', top: 780, left: PAD, display: 'flex', flexDirection: 'column', gap: 44}}>
        {steps.map(([s, note], i) => (
          <Row key={s} t={t} at={tl.items[i]} badge={i + 1} title={s} note={note} color={i === 3 ? P.sageDeep : P.roseDeep} />
        ))}
      </div>
      <Footer t={t} at={tl.footer} top={1545}>
        Nessa ordem. Sem gastar à toa.
      </Footer>
    </>
  );
};

const Story3: React.FC<{t: number}> = ({t}) => {
  const tl = s3;
  const frame = Math.round(t * FPS);
  const items = ['Rotina personalizada', 'Vídeos explicativos', 'Lista de produtos'];
  const price = sp(frame, tl.price, {damping: 9, stiffness: 210, mass: 0.75});
  return (
    <>
      <Header t={t} n={3} tl={tl} title={['Como ter a', <span key="a"><Accent>sua</Accent> rotina</span>]} />
      <div style={{position: 'absolute', top: 700, left: PAD, opacity: rise(t, tl.items[0] - 0.25)}}>
        <Label color={P.sageDeep}>No app Cara de Rica</Label>
      </div>
      <div style={{position: 'absolute', top: 780, left: PAD, display: 'flex', flexDirection: 'column', gap: 38}}>
        {items.map((s, i) => {
          const k = rise(t, tl.items[i]);
          return (
            <div key={s} style={{display: 'flex', alignItems: 'center', gap: 28, opacity: k, transform: `translateX(${(1 - k) * 40}px)`}}>
              <svg width={72} height={72} viewBox="-36 -36 72 72" style={{flex: 'none'}}>
                <Check k={sp(frame, tl.items[i] + 0.1, {damping: 10, stiffness: 220, mass: 0.7})} />
              </svg>
              <span style={{fontFamily: F.serif, fontSize: 80, lineHeight: 1, color: P.wine}}>{s}</span>
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: 'absolute',
          top: 1190,
          left: PAD,
          right: PAD,
          padding: '30px 0 34px',
          borderRadius: 44,
          background: P.white,
          boxShadow: `0 18px 50px rgba(122,52,70,0.12), inset 0 0 0 3px ${P.rose}`,
          textAlign: 'center',
          opacity: Math.min(1, price * 1.5),
          transform: `scale(${lerp(0.85, 1, price)})`,
        }}
      >
        <div style={{fontFamily: F.serif, fontSize: 112, lineHeight: 1, color: P.wine}}>
          R$ 29,90 <span style={{fontSize: 60, color: P.roseDeep, fontStyle: 'italic'}}>por ano</span>
        </div>
        <div style={{fontFamily: F.sans, fontSize: 34, marginTop: 12, color: P.wineDim, fontWeight: 500}}>
          ou R$ 2,49 por mês
        </div>
      </div>
      <Footer t={t} at={tl.footer} top={1450}>
        Toque no link aqui embaixo
      </Footer>
      <div style={{position: 'absolute', top: 1538, left: PAD, opacity: rise(t, tl.footer + 0.3)}}>
        <span style={{fontFamily: F.sans, fontSize: 36, color: P.wineDim, fontWeight: 500}}>
          ou comente ROTINA em qualquer post
        </span>
      </div>
    </>
  );
};

const STORIES = [Story1, Story2, Story3];

export const StoryComeceAqui: React.FC<{n: 1 | 2 | 3}> = ({n}) => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const Body = STORIES[n - 1];
  return (
    <AbsoluteFill style={{background: P.cream}}>
      <Backdrop t={t + n * 3} />
      <Body t={t} />
      <Grain frame={frame} opacity={0.07} />
    </AbsoluteFill>
  );
};
