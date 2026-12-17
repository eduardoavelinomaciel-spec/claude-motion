import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {easeOut, prog, sp} from '../lib';
import {Grain} from '../components/primitives';
import {useFonts} from '../components/useFonts';
import {Backdrop, Label} from './brand';
import {Big, CTA, I, Wordmark} from './CarrosselComeceAqui';
import {Caret, DayNight} from './CarrosselConfessar';
import {F, FPS, P, W} from './theme';
import capa from '../../timelines/caradericaskincare-post3-capa.json';

// Post 3 (plano: 12/12 10:00; sai em 13/12 pelo calendário deslocado), versão sem dados:
// a conta não tem respostas reais, então nada de número, porcentagem ou "vocês responderam".
// Retoma a pergunta da enquete de 10/12 e responde 3 dúvidas comuns já tratadas na semana.

export const DUV_TL = capa;
const PAD = 100;
const LABEL = 'Dúvidas da semana';

const COVER: {text: string; italic?: boolean; br?: boolean}[] = [
  {text: 'Você sabe', br: true},
  {text: 'a ordem', br: true},
  {text: 'da sua', br: true},
  {text: 'rotina', italic: true},
  {text: '?'},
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
        <Label color={P.goldDeep}>{LABEL}</Label>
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
                  width={460}
                  height={50}
                  viewBox="0 0 600 50"
                  preserveAspectRatio="none"
                  style={{position: 'absolute', left: '50%', bottom: -10, marginLeft: -230, overflow: 'visible'}}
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

const Text: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: F.sans, fontSize: 46, lineHeight: 1.4, color: P.wine, fontWeight: 500}}>{children}</div>
);

/** Resposta curta num cartão branco (slides 5 e 6). */
const Answer: React.FC<{yes: boolean; children: React.ReactNode}> = ({yes, children}) => (
  <div
    style={{
      padding: '44px 48px 50px',
      borderRadius: 40,
      background: P.white,
      boxShadow: `inset 0 0 0 3px ${P.rose}`,
    }}
  >
    <Label color={yes ? P.sageDeep : P.roseDeep}>Resposta rápida</Label>
    <div style={{marginTop: 22, fontFamily: F.serif, fontSize: 92, lineHeight: 1, color: yes ? P.sageDeep : P.roseDeep}}>
      {yes ? 'Sim.' : 'Não.'}
    </div>
    <div style={{marginTop: 22}}>
      <Text>{children}</Text>
    </div>
  </div>
);

const Questions: React.FC<{items: string[]}> = ({items}) => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 30}}>
    {items.map((s, i) => (
      <div key={s} style={{display: 'flex', alignItems: 'baseline', gap: 26}}>
        <span style={{fontFamily: F.serif, fontSize: 80, lineHeight: 1, color: P.gold, width: 44}}>{i + 1}</span>
        <span style={{fontFamily: F.serif, fontSize: 64, lineHeight: 1.08, color: P.wine}}>{s}</span>
      </div>
    ))}
  </div>
);

// Textos do plano, sem dados: não está sozinha, 3 perguntas, respostas rápidas, sua dúvida, ROTINA.
const SLIDES: {big: React.ReactNode; size?: number; extra?: React.ReactNode}[] = [
  {big: null},
  {
    big: <>Se a resposta foi <I>não,</I> você não está sozinha.</>,
    extra: <Text>A ordem da rotina é uma das dúvidas mais comuns de quem está começando.</Text>,
  },
  {
    big: <>3 perguntas que <I>sempre</I> aparecem:</>,
    extra: <Questions items={['Qual é a ordem?', 'Preciso de muitos produtos?', 'Pele oleosa precisa de hidratante?']} />,
  },
  {big: <>1. Qual é a <I>ordem?</I></>, size: 92, extra: <DayNight />},
  {
    big: <>2. Preciso de <I>muitos</I> produtos?</>,
    extra: <Answer yes={false}>Rotina simples e constante funciona melhor. Excesso de produtos pode irritar a pele.</Answer>,
  },
  {
    big: <>3. Pele oleosa precisa de <I>hidratante?</I></>,
    extra: <Answer yes>Oleosidade é excesso de gordura. Desidratação é falta de água. As duas podem aparecer juntas.</Answer>,
  },
  {
    big: <>E a <I>sua</I> dúvida?</>,
    size: 130,
    extra: (
      <>
        <Text>Comente aqui: ela pode virar o próximo conteúdo. Quer a rotina na ordem certa?</Text>
        <div style={{marginTop: 44}}>
          <CTA />
        </div>
      </>
    ),
  },
];

export const DUV_SLIDES = SLIDES.length;

export const CarrosselDuvidas: React.FC<{slide: number; tall: boolean}> = ({slide, tall}) => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const s = SLIDES[slide - 1];
  // No TikTok a interface cobre ~380 px embaixo e a coluna de botões à direita.
  const top = tall ? 360 : 150;
  return (
    <AbsoluteFill style={{background: P.cream}}>
      <Backdrop t={t + slide * 2.3 + 9} />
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
              <Label color={P.goldDeep}>{LABEL}</Label>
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
