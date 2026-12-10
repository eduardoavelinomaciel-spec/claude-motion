import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {easeOut, prog, sp} from '../lib';
import {Grain} from '../components/primitives';
import {useFonts} from '../components/useFonts';
import {Backdrop, Label} from './brand';
import {Big, CTA, I, Wordmark} from './CarrosselComeceAqui';
import {Check} from './Icons';
import {Sun} from './Reel2';
import {F, FPS, P, W} from './theme';
import capa from '../../timelines/caradericaskincare-post2-capa.json';

// Post 2 "O passo que mais falta na rotina" (10/12, 12:00), fórmula A.T.O.M, pilar Engajamento que vende.
// Só a capa anima (3 s, palavra por palavra). No quadro 0 a frase já aparece em tom claro, para a miniatura.
// A capa não mostra o sol: a resposta (protetor solar) fica para o slide 2.

export const PROT_TL = capa;
const PAD = 100;

// Capa: uma linha por item; as palavras acendem em sequência, na ordem de capa.words.
const COVER: {text: string; size: number; italic?: boolean}[] = [
  {text: 'Você não vai acreditar', size: 74},
  {text: 'no passo que', size: 132},
  {text: 'mais falta', size: 158, italic: true},
  {text: 'na rotina de quase', size: 80},
  {text: 'todo mundo.', size: 80},
];

const Cover: React.FC<{t: number; frame: number; tall: boolean}> = ({t, frame, tall}) => {
  const {height} = useVideoConfig();
  const cy = height * (tall ? 0.44 : 0.47);
  const under = prog(t, capa.underline, capa.underline + 0.6, easeOut);
  const spark = sp(frame, capa.sparkle, {damping: 8, stiffness: 200});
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
          transform={`translate(${W / 2 + 350} ${cy - 120}) scale(${spark}) rotate(${t * 30})`}
        />
      </svg>
      <div style={{position: 'absolute', top: cy - 330, width: W, textAlign: 'center'}}>
        {COVER.map((line, li) => {
          const words = line.text.split(' ').map((w, wi) => {
            const at = capa.words[i++];
            const k = prog(t, at, at + 0.3, easeOut);
            return (
              <span
                key={wi}
                style={{
                  display: 'inline-block',
                  marginRight: '0.24em',
                  opacity: 0.2 + 0.8 * k,
                  transform: `translateY(${(1 - k) * 10}px)`,
                  color: line.italic ? P.roseDeep : P.wine,
                }}
              >
                {w}
              </span>
            );
          });
          return (
            <div
              key={li}
              style={{
                fontFamily: F.serif,
                fontSize: line.size,
                fontStyle: line.italic ? 'italic' : 'normal',
                lineHeight: 1.08,
                letterSpacing: '-0.018em',
                marginLeft: '0.24em',
                marginTop: li === 1 || li === 3 ? 18 : 0,
              }}
            >
              {line.italic ? (
                <span style={{position: 'relative', display: 'inline-block'}}>
                  {words}
                  <svg
                    width={660}
                    height={50}
                    viewBox="0 0 660 50"
                    style={{position: 'absolute', left: '50%', bottom: -12, marginLeft: -340, overflow: 'visible'}}
                  >
                    <path
                      d="M 14 32 C 180 10 380 8 646 26"
                      stroke={P.gold}
                      strokeWidth={9}
                      strokeLinecap="round"
                      fill="none"
                      strokeDasharray={660}
                      strokeDashoffset={660 * (1 - under)}
                    />
                  </svg>
                </span>
              ) : (
                words
              )}
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', top: cy + 540, width: W, textAlign: 'center'}}>
        <Wordmark size={54} />
      </div>
    </>
  );
};

const DAYS = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];

/** Sol e a semana inteira marcada (slide 2). */
const SunWeek: React.FC = () => (
  <div style={{display: 'flex', alignItems: 'center', gap: 40}}>
    <svg width={240} height={240} viewBox="-120 -120 240 240" style={{flexShrink: 0}}>
      <Sun t={0} />
    </svg>
    <div style={{display: 'flex', gap: 12}}>
      {DAYS.map((d, i) => (
        <div key={i} style={{textAlign: 'center'}}>
          <svg width={72} height={72} viewBox="-36 -36 72 72">
            <Check k={1} />
          </svg>
          <div style={{fontFamily: F.sans, fontWeight: 600, fontSize: 26, letterSpacing: '0.1em', color: P.goldDeep, marginTop: 10}}>
            {d}
          </div>
        </div>
      ))}
    </div>
  </div>
);

/** Três situações em que o UV chega à pele (slide 3). */
const Situations: React.FC = () => (
  <div style={{display: 'flex', gap: 22}}>
    {[
      {t: 'Dia de sol', icon: <Sun t={0} />},
      {
        t: 'Dia nublado',
        icon: (
          <g>
            <g transform="translate(26 -22) scale(0.6)">
              <Sun t={0} />
            </g>
            <path d="M -70 40 a 34 34 0 0 1 20 -60 a 44 44 0 0 1 82 6 a 30 30 0 0 1 22 54 Z" fill={P.white} stroke={P.rose} strokeWidth={5} />
          </g>
        ),
      },
      {
        t: 'Perto da janela',
        icon: (
          <g>
            <rect x={-70} y={-80} width={140} height={160} rx={10} fill={P.white} stroke={P.roseDeep} strokeWidth={6} />
            <line x1={0} y1={-80} x2={0} y2={80} stroke={P.roseDeep} strokeWidth={6} />
            <line x1={-70} y1={0} x2={70} y2={0} stroke={P.roseDeep} strokeWidth={6} />
            {[-30, 0, 30].map((x) => (
              <line key={x} x1={x - 40} y1={-60} x2={x + 10} y2={60} stroke={P.gold} strokeWidth={5} strokeLinecap="round" opacity={0.8} />
            ))}
          </g>
        ),
      },
    ].map((c) => (
      <div
        key={c.t}
        style={{
          flex: 1,
          padding: '34px 0 30px',
          borderRadius: 34,
          background: P.white,
          boxShadow: `inset 0 0 0 3px ${P.rose}`,
          textAlign: 'center',
        }}
      >
        <svg width={170} height={170} viewBox="-120 -120 240 240">
          {c.icon}
        </svg>
        <div style={{fontFamily: F.sans, fontSize: 32, fontWeight: 600, marginTop: 14, color: P.wine}}>{c.t}</div>
      </div>
    ))}
  </div>
);

/** Dois dedos com uma linha de protetor cada (slide 4). */
const TwoFingers: React.FC = () => (
  <div style={{display: 'flex', alignItems: 'center', gap: 46}}>
    <svg width={300} height={340} viewBox="0 0 300 340" style={{flexShrink: 0, overflow: 'hidden'}}>
      {[0, 1].map((i) => {
        const x = 50 + i * 110;
        const h = i ? 300 : 280;
        const y = 330 - h;
        return (
          <g key={i} transform={`rotate(${i ? 4 : -4} ${x + 48} 330)`}>
            <rect x={x} y={y} width={96} height={h + 40} rx={48} fill={P.blush} stroke={P.roseDeep} strokeWidth={5} />
            <rect x={x + 22} y={y + 14} width={52} height={64} rx={24} fill={P.white} stroke={P.rose} strokeWidth={3} />
            {[0.52, 0.8].map((f) => (
              <path key={f} d={`M ${x + 28} ${y + h * f} q 20 8 40 0`} stroke={P.roseDeep} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.6} />
            ))}
            <rect x={x + 30} y={y + 92} width={36} height={h - 120} rx={18} fill={P.white} />
            <path d={`M ${x + 40} ${y + 110} L ${x + 40} ${y + h - 50}`} stroke={P.gold} strokeWidth={4} strokeLinecap="round" opacity={0.5} />
          </g>
        );
      })}
    </svg>
    <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
      {['Rosto', 'Pescoço'].map((s) => (
        <div
          key={s}
          style={{
            padding: '22px 40px',
            borderRadius: 50,
            background: P.sageDeep,
            color: P.white,
            fontFamily: F.sans,
            fontWeight: 600,
            fontSize: 44,
            alignSelf: 'flex-start',
          }}
        >
          {s}
        </div>
      ))}
    </div>
  </div>
);

/** Linha do tempo: aplique e reaplique a cada 2 a 3 horas (slide 5). */
const Reapply: React.FC = () => (
  <div style={{position: 'relative', height: 260}}>
    <div style={{position: 'absolute', top: 64, left: 40, right: 40, height: 6, borderRadius: 3, background: P.rose}} />
    <div style={{display: 'flex', justifyContent: 'space-between'}}>
      {['Aplique', 'Reaplique', 'Reaplique'].map((s, i) => (
        <div key={i} style={{width: 260, textAlign: 'center', position: 'relative'}}>
          <div
            style={{
              width: 130,
              height: 130,
              margin: '0 auto',
              borderRadius: 65,
              background: i ? P.white : P.blush,
              boxShadow: `inset 0 0 0 4px ${P.gold}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width={90} height={90} viewBox="-120 -120 240 240">
              <Sun t={0} />
            </svg>
          </div>
          <div style={{fontFamily: F.serif, fontSize: 54, color: P.wine, marginTop: 18}}>{s}</div>
        </div>
      ))}
    </div>
    {[0, 1].map((i) => (
      <div
        key={i}
        style={{
          position: 'absolute',
          top: -16,
          left: 222 + i * 300,
          width: 196,
          textAlign: 'center',
          fontFamily: F.sans,
          fontWeight: 700,
          fontSize: 28,
          letterSpacing: '0.08em',
          color: P.sageDeep,
        }}
      >
        + 2 A 3 H
      </div>
    ))}
  </div>
);

/** Copo com escova de dentes e o protetor ao lado (slide 6). */
const Sink: React.FC = () => (
  <svg width={880} height={340} viewBox="0 0 880 340">
    <rect x={0} y={300} width={880} height={14} rx={7} fill={P.creamDeep} />
    {/* copo e escova */}
    <g transform="translate(300 0)">
      <rect x={66} y={40} width={16} height={200} rx={8} fill={P.roseDeep} transform="rotate(-10 74 240)" />
      <rect x={52} y={22} width={36} height={60} rx={10} fill={P.white} stroke={P.rose} strokeWidth={4} transform="rotate(-10 74 240)" />
      <path d="M 20 150 L 150 150 L 138 300 L 32 300 Z" fill={P.white} stroke={P.rose} strokeWidth={5} strokeLinejoin="round" />
    </g>
    {/* protetor */}
    <g transform="translate(500 0)">
      <rect x={0} y={110} width={120} height={190} rx={30} fill={P.gold} />
      <rect x={30} y={78} width={60} height={40} rx={10} fill={P.wine} opacity={0.85} />
      <circle cx={60} cy={200} r={30} fill={P.white} opacity={0.9} />
      <g transform="translate(60 200) scale(0.2)">
        <Sun t={0} />
      </g>
    </g>
    {/* brilho de "lembrete" */}
    <path d="M 0 -22 Q 0 0 22 0 Q 0 0 0 22 Q 0 0 -22 0 Q 0 0 0 -22 Z" fill={P.gold} transform="translate(660 70)" />
  </svg>
);

// Textos do plano, slide a slide (A.T.O.M: atenção, tensão, oportunidade, movimento).
const SLIDES: {big: React.ReactNode; size?: number; extra?: React.ReactNode}[] = [
  {big: null},
  {big: <>Protetor solar. <I>Todos os dias.</I></>, size: 130, extra: <SunWeek />},
  {big: <>Sem ele, a pele recebe radiação UV todo dia, até em <I>dia nublado</I> e perto da janela.</>, size: 92, extra: <Situations />},
  {big: <>Quantidade: cerca de <I>2 dedos</I> para rosto e pescoço.</>, extra: <TwoFingers />},
  {big: <>Sob sol direto, reaplique a cada <I>2 a 3 horas.</I></>, extra: <Reapply />},
  {big: <>Dica de hábito: deixe o frasco ao lado da <I>escova de dentes.</I></>, size: 100, extra: <Sink />},
  {big: <>Quer saber qual protetor combina com a sua <I>pele?</I></>, size: 112, extra: <CTA />},
];

export const PROT_SLIDES = SLIDES.length;

export const CarrosselProtetor: React.FC<{slide: number; tall: boolean}> = ({slide, tall}) => {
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
              <Label color={P.goldDeep}>O passo que falta</Label>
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
