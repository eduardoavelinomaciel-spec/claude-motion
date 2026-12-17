import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {easeOut, prog, sp} from '../lib';
import {Grain} from '../components/primitives';
import {useFonts} from '../components/useFonts';
import {Backdrop, Label} from './brand';
import {Bad, Big, Bottles, CTA, I, Steps, Wordmark} from './CarrosselComeceAqui';
import {F, FPS, P, W} from './theme';
import capa from '../../timelines/caradericaskincare-post1-capa.json';

// Post 1 "Preciso confessar uma coisa sobre skincare" (08/12, 12:00), fórmula A.T.O.M, modelo Desabafo.
// Só a capa anima (3 s, letra por letra). No quadro 0 a frase já aparece em tom claro, para a miniatura.

export const CONF_TL = capa;
const PAD = 100;

// Capa: cada trecho com o seu estilo; a digitação percorre todos em sequência.
const COVER: {text: string; italic?: boolean; br?: boolean}[] = [
  {text: 'Preciso', br: true},
  {text: 'confessar uma', br: true},
  {text: 'coisa sobre', br: true},
  {text: 'skincare', italic: true},
  {text: '...'},
];
const TOTAL = COVER.reduce((a, s) => a + s.text.length, 0);

const Cover: React.FC<{t: number; frame: number; tall: boolean}> = ({t, frame, tall}) => {
  const {height} = useVideoConfig();
  const cy = height * (tall ? 0.44 : 0.47);
  const typed = prog(t, capa.type[0], capa.type[1], (x) => x) * TOTAL;
  const under = prog(t, capa.underline, capa.underline + 0.6, easeOut);
  const spark = sp(frame, capa.sparkle, {damping: 8, stiffness: 200});
  const done = typed >= TOTAL;
  const caretOn = done ? Math.cos(t * 9) > -0.2 : true;
  let i = 0;
  return (
    <>
      <svg width={W} height={height} style={{position: 'absolute', inset: 0}}>
        <circle cx={W / 2} cy={cy} r={440 + 6 * Math.sin(t * 1.6)} fill={P.blush} />
        <circle
          cx={W / 2}
          cy={cy}
          r={462}
          fill="none"
          stroke={P.gold}
          strokeWidth={2.5}
          strokeDasharray="2 14"
          strokeLinecap="round"
          transform={`rotate(${t * 8} ${W / 2} ${cy})`}
        />
        <path
          d="M 0 -26 Q 0 0 26 0 Q 0 0 0 26 Q 0 0 -26 0 Q 0 0 0 -26 Z"
          fill={P.gold}
          transform={`translate(${W / 2 + 330} ${cy - 290}) scale(${spark}) rotate(${t * 30})`}
        />
      </svg>
      <div style={{position: 'absolute', top: cy - 330, width: W, textAlign: 'center'}}>
        <Label color={P.goldDeep}>Um desabafo</Label>
        <div style={{marginTop: 34, fontFamily: F.serif, fontSize: 132, lineHeight: 1.04, letterSpacing: '-0.018em'}}>
          {COVER.map((seg, si) => {
            const chars = seg.text.split('').map((c) => {
              const k = i++;
              const on = k < typed;
              const caret = !done && k === Math.floor(typed) - 1;
              return (
                <span key={k} style={{color: seg.italic ? P.roseDeep : P.wine, opacity: on ? 1 : 0.2, position: 'relative'}}>
                  {c}
                  {caret && <Caret />}
                </span>
              );
            });
            const body = seg.italic ? (
              <span style={{position: 'relative', display: 'inline-block', fontStyle: 'italic', fontSize: 158}}>
                {chars}
                <svg
                  width={600}
                  height={50}
                  viewBox="0 0 600 50"
                  style={{position: 'absolute', left: '50%', bottom: -10, marginLeft: -300, overflow: 'visible'}}
                >
                  <path
                    d="M 14 32 C 160 10 340 8 586 26"
                    stroke={P.gold}
                    strokeWidth={9}
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray={600}
                    strokeDashoffset={600 * (1 - under)}
                  />
                </svg>
              </span>
            ) : (
              chars
            );
            return (
              <React.Fragment key={si}>
                {body}
                {si === COVER.length - 1 && done && <Caret off={!caretOn} />}
                {seg.br && <br />}
              </React.Fragment>
            );
          })}
        </div>
      </div>
      <div style={{position: 'absolute', top: cy + 540, width: W, textAlign: 'center'}}>
        <Wordmark size={54} />
      </div>
    </>
  );
};

export const Caret: React.FC<{off?: boolean}> = ({off}) => (
  <span
    style={{
      position: 'absolute',
      right: -14,
      top: '18%',
      width: 6,
      height: '68%',
      borderRadius: 3,
      background: P.gold,
      opacity: off ? 0 : 1,
    }}
  />
);

/** Manhã e noite lado a lado (slide 6). */
export const DayNight: React.FC = () => (
  <div style={{display: 'flex', flexWrap: 'wrap', gap: 26}}>
    {[
      {t: 'Manhã', s: ['Limpar', 'Hidratar', 'Proteger do sol'], bg: P.white, fg: P.wine, n: P.roseDeep},
      {t: 'Noite', s: ['Limpar', 'Tratar', 'Hidratar'], bg: P.wine, fg: P.cream, n: P.gold},
    ].map((c) => (
      <div
        key={c.t}
        style={{
          flex: '1 1 420px',
          padding: '40px 40px 46px',
          borderRadius: 40,
          background: c.bg,
          boxShadow: `inset 0 0 0 3px ${c.bg === P.white ? P.rose : P.wine}`,
        }}
      >
        <Label color={c.n}>{c.t}</Label>
        <div style={{display: 'flex', flexDirection: 'column', gap: 22, marginTop: 30}}>
          {c.s.map((s, i) => (
            <div key={s + i} style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
              <span style={{fontFamily: F.serif, fontSize: 64, lineHeight: 1, color: c.n, width: 34}}>{i + 1}</span>
              <span style={{fontFamily: F.serif, fontSize: 58, lineHeight: 1.05, color: c.fg}}>{s}</span>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

/** Três etiquetas "novo" (slide 3). */
const NewTags: React.FC = () => (
  <div style={{display: 'flex', gap: 20}}>
    {['Sérum', 'Creme', 'Esfoliante'].map((s, i) => (
      <div
        key={s}
        style={{
          padding: '18px 30px 20px',
          borderRadius: 18,
          background: P.white,
          boxShadow: `inset 0 0 0 3px ${P.rose}`,
          transform: `rotate(${[-4, 3, -2][i]}deg)`,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <span style={{fontFamily: F.serif, fontSize: 48, color: P.wine}}>{s}</span>
        <span
          style={{
            padding: '6px 14px',
            borderRadius: 10,
            background: P.gold,
            color: P.white,
            fontFamily: F.sans,
            fontWeight: 700,
            fontSize: 22,
            letterSpacing: '0.12em',
          }}
        >
          NOVO
        </span>
      </div>
    ))}
  </div>
);

// Textos do plano, slide a slide (A.T.O.M: atenção, tensão, oportunidade, movimento).
const SLIDES: {big: React.ReactNode; size?: number; extra?: React.ReactNode}[] = [
  {big: null},
  {big: <>A maioria de nós compra o produto <I>antes</I> de ter uma rotina.</>, extra: <Bottles />},
  {
    big: <>Sérum novo, creme novo, esfoliante novo.</>,
    extra: (
      <>
        <NewTags />
        <div style={{marginTop: 70}}>
          <Big size={84}>
            E ninguém explica <I>a ordem.</I>
          </Big>
        </div>
      </>
    ),
  },
  {big: <>O resultado:</>, extra: <Bad items={['gasto à toa', 'pele sobrecarregada', 'a sensação de que nada funciona']} />},
  {big: <>A boa notícia: a base cabe em <I>4 passos.</I></>, extra: <Steps />},
  {big: <>Na ordem <I>certa:</I></>, extra: <DayNight />},
  {big: <>Quer a sua rotina <I>pronta?</I></>, size: 130, extra: <CTA />},
];

export const CONF_SLIDES = SLIDES.length;

export const CarrosselConfessar: React.FC<{slide: number; tall: boolean}> = ({slide, tall}) => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const s = SLIDES[slide - 1];
  // No TikTok a interface cobre ~380 px embaixo e a coluna de botões à direita.
  const top = tall ? 360 : 150;
  return (
    <AbsoluteFill style={{background: P.cream}}>
      <Backdrop t={t + slide * 2.3 + 5} />
      {slide === 1 ? (
        <Cover t={t} frame={frame} tall={tall} />
      ) : (
        <>
          <div
            style={{
              position: 'absolute',
              top,
              bottom: tall ? 520 : 170,
              left: PAD,
              right: tall ? PAD + 60 : PAD,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <Label color={P.goldDeep}>Um desabafo</Label>
              <Label color={P.roseDeep}>
                {slide}/{SLIDES.length}
              </Label>
            </div>
            <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
              <Big size={s.size}>{s.big}</Big>
              <div style={{marginTop: 70}}>{s.extra}</div>
            </div>
          </div>
          <div style={{position: 'absolute', bottom: tall ? 420 : 70, left: PAD}}>
            <Wordmark size={40} />
          </div>
        </>
      )}
      <Grain frame={frame} opacity={0.07} />
    </AbsoluteFill>
  );
};
