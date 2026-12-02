import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {easeOut, lerp, prog, sp} from '../lib';
import {Grain} from '../components/primitives';
import {useFonts} from '../components/useFonts';
import {Backdrop, Label} from './brand';
import {Check} from './Icons';
import {F, FPS, P, W} from './theme';
import capa from '../../timelines/caradericaskincare-carrossel-capa.json';

// Carrossel "Comece aqui" (02/12, 12:00): 7 slides 1080x1350 no Instagram, 1080x1920 no TikTok (modo foto).
// Só a capa anima (3 s). O quadro 0 da capa já mostra frase e marca, porque é a miniatura do perfil.

export const CAPA_TL = capa;
const PAD = 100;

const I: React.FC<{children: React.ReactNode}> = ({children}) => <i style={{color: P.roseDeep}}>{children}</i>;

const Big: React.FC<{size?: number; children: React.ReactNode}> = ({size = 108, children}) => (
  <div style={{fontFamily: F.serif, fontSize: size, lineHeight: 1.06, letterSpacing: '-0.018em', color: P.wine}}>
    {children}
  </div>
);

const Wordmark: React.FC<{size?: number}> = ({size = 46}) => (
  <span style={{fontFamily: F.serif, fontSize: size, color: P.wine}}>
    Cara de <i>Rica</i>
  </span>
);

/** Frascos fora de ordem (slide 2). */
const Bottles: React.FC = () => (
  <svg width={880} height={250} viewBox="0 0 880 250">
    {Array.from({length: 10}, (_, i) => {
      const x = 40 + i * 82;
      const h = 110 + ((i * 37) % 70);
      const rot = ((i * 53) % 30) - 15;
      const c = [P.rose, P.sage, P.gold, P.roseDeep][i % 4];
      return (
        <g key={i} transform={`rotate(${rot} ${x + 26} 230)`}>
          <rect x={x} y={230 - h} width={52} height={h} rx={14} fill={c} />
          <rect x={x + 14} y={230 - h - 22} width={24} height={26} rx={6} fill={P.wine} opacity={0.75} />
        </g>
      );
    })}
  </svg>
);

const Steps: React.FC = () => (
  <div style={{display: 'flex', gap: 22}}>
    {['Limpar', 'Tratar', 'Hidratar', 'Proteger'].map((s, i) => (
      <div
        key={s}
        style={{
          flex: 1,
          padding: '44px 0 40px',
          borderRadius: 34,
          background: i === 3 ? P.sageDeep : P.white,
          boxShadow: `inset 0 0 0 3px ${i === 3 ? P.sageDeep : P.rose}`,
          textAlign: 'center',
        }}
      >
        <div style={{fontFamily: F.serif, fontSize: 96, lineHeight: 1, color: i === 3 ? P.white : P.roseDeep}}>{i + 1}</div>
        <div style={{fontFamily: F.sans, fontSize: 32, fontWeight: 600, marginTop: 14, color: i === 3 ? P.white : P.wine}}>
          {s}
        </div>
      </div>
    ))}
  </div>
);

const Chips: React.FC<{items: string[]}> = ({items}) => (
  <div style={{display: 'flex', flexWrap: 'wrap', gap: 24}}>
    {items.map((s, i) => (
      <div
        key={s}
        style={{
          padding: '26px 44px',
          borderRadius: 50,
          background: i % 2 ? P.sageDeep : P.roseDeep,
          color: P.white,
          fontFamily: F.sans,
          fontWeight: 600,
          fontSize: 46,
        }}
      >
        {s}
      </div>
    ))}
  </div>
);

const Checks: React.FC<{items: string[]}> = ({items}) => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 26}}>
    {items.map((s) => (
      <div key={s} style={{display: 'flex', alignItems: 'center', gap: 26}}>
        <svg width={72} height={72} viewBox="-36 -36 72 72">
          <Check k={1} />
        </svg>
        <span style={{fontFamily: F.serif, fontSize: 68, color: P.wine}}>{s}</span>
      </div>
    ))}
  </div>
);

const Bad: React.FC<{items: string[]}> = ({items}) => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 24}}>
    {items.map((s) => (
      <div key={s} style={{display: 'flex', alignItems: 'center', gap: 26}}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 32,
            background: P.roseDeep,
            color: P.white,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: F.sans,
            fontSize: 34,
            fontWeight: 700,
          }}
        >
          ✕
        </div>
        <span style={{fontFamily: F.serif, fontSize: 66, color: P.wine}}>{s}</span>
      </div>
    ))}
  </div>
);

const CTA: React.FC = () => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 26, alignItems: 'flex-start'}}>
    <div
      style={{
        padding: '40px 64px',
        borderRadius: '44px 44px 44px 10px',
        background: P.white,
        boxShadow: `inset 0 0 0 3px ${P.rose}, 0 18px 40px rgba(122,52,70,0.12)`,
        fontFamily: F.sans,
        fontSize: 72,
        fontWeight: 700,
        letterSpacing: '0.12em',
        color: P.wine,
      }}
    >
      ROTINA
    </div>
    <Label color={P.goldDeep}>Comente e receba o link no direct</Label>
  </div>
);

// Textos do plano, slide a slide (fórmula A.T.O.M).
const SLIDES: {big: React.ReactNode; size?: number; extra?: React.ReactNode}[] = [
  {big: null},
  {big: <>Muita gente compra 10 produtos e não sabe a <I>ordem certa.</I></>, extra: <Bottles />},
  {
    big: <>O resultado:</>,
    extra: <Bad items={['gasto à toa', 'rotina bagunçada', 'pele irritada com excesso de produtos']} />,
  },
  {big: <>Aqui você aprende <I>o básico.</I></>, extra: <Steps />},
  {
    big: <>Toda semana, em animação de <I>30 segundos:</I></>,
    extra: <Chips items={['Mitos', 'Passo a passo', 'Quiz', 'Dicas']} />,
  },
  {
    big: <>E o app <I>Cara de Rica:</I></>,
    extra: (
      <div>
        <Checks items={['Rotina personalizada', 'Vídeos explicativos', 'Lista de produtos']} />
        <div style={{marginTop: 34, fontFamily: F.serif, fontSize: 64, color: P.roseDeep, fontStyle: 'italic'}}>
          por R$ 29,90 ao ano.
        </div>
      </div>
    ),
  },
  {big: <>Segue, salva e <I>comenta:</I></>, size: 130, extra: <CTA />},
];

const Cover: React.FC<{t: number; frame: number; tall: boolean}> = ({t, frame, tall}) => {
  const {height} = useVideoConfig();
  const cy = height * (tall ? 0.44 : 0.47);
  const under = prog(t, capa.underline, capa.underline + 0.7, easeOut);
  const mark = prog(t, capa.wordmark, capa.wordmark + 0.8, easeOut);
  const settle = prog(t, 0, 1.2, easeOut);
  const spark = sp(frame, capa.sparkle, {damping: 8, stiffness: 200});
  return (
    <>
      <svg width={W} height={height} style={{position: 'absolute', inset: 0}}>
        <circle cx={W / 2} cy={cy} r={430 + 6 * Math.sin(t * 1.6)} fill={P.blush} />
        <circle
          cx={W / 2}
          cy={cy}
          r={452}
          fill="none"
          stroke={P.gold}
          strokeWidth={2.5}
          strokeDasharray="2 14"
          strokeLinecap="round"
          transform={`rotate(${t * 8} ${W / 2} ${cy})`}
        />
        <path
          d={`M 0 -26 Q 0 0 26 0 Q 0 0 0 26 Q 0 0 -26 0 Q 0 0 0 -26 Z`}
          fill={P.gold}
          transform={`translate(${W / 2 + 300} ${cy - 250}) scale(${spark}) rotate(${t * 30})`}
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          top: cy - 260,
          width: W,
          textAlign: 'center',
          transform: `translateY(${(1 - settle) * 24}px)`,
        }}
      >
        <Label color={P.goldDeep}>Comece aqui</Label>
        <div style={{marginTop: 30}}>
          <Big size={124}>
            Skincare não
            <br />
            precisa ser
          </Big>
          <div style={{position: 'relative', display: 'inline-block'}}>
            <Big size={150}>
              <I>complicado.</I>
            </Big>
            <svg
              width={640}
              height={50}
              viewBox="0 0 640 50"
              style={{position: 'absolute', left: '50%', bottom: -12, marginLeft: -320, overflow: 'visible'}}
            >
              <path
                d="M 14 32 C 170 10 360 8 626 26"
                stroke={P.gold}
                strokeWidth={9}
                strokeLinecap="round"
                fill="none"
                strokeDasharray={640}
                strokeDashoffset={640 * (1 - under)}
              />
            </svg>
          </div>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          top: cy + 520,
          width: W,
          textAlign: 'center',
          opacity: lerp(0.35, 1, mark),
          transform: `translateY(${(1 - mark) * 20}px)`,
        }}
      >
        <Wordmark size={54} />
      </div>
    </>
  );
};

export const CarrosselComeceAqui: React.FC<{slide: number; tall: boolean}> = ({slide, tall}) => {
  useFonts();
  const frame = useCurrentFrame();
  const {height} = useVideoConfig();
  const t = frame / FPS;
  const s = SLIDES[slide - 1];
  // No TikTok a interface cobre ~380 px embaixo e a coluna de botões à direita.
  const top = tall ? 360 : 150;
  return (
    <AbsoluteFill style={{background: P.cream}}>
      <Backdrop t={t + slide * 2.3} />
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
              <Label color={P.goldDeep}>Comece aqui</Label>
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
