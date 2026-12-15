import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp01, easeOut, lerp, prog, sp} from '../lib';
import {Grain} from '../components/primitives';
import {useFonts} from '../components/useFonts';
import {Backdrop, Label, Ripples} from './brand';
import {Big, CTA, I, Wordmark} from './CarrosselComeceAqui';
import {Check} from './Icons';
import {F, FPS, P, W} from './theme';
import capa from '../../timelines/caradericaskincare-post4-capa.json';
import reel from '../../timelines/caradericaskincare-post4-reel.json';

// Post 4 "Antes e depois da sua rotina" (plano: 15/12 12:00; sai em 16/12 pelo calendário deslocado).
// Transformação da rotina, nunca da pele. Carrossel 1080x1350 (IG) e 1080x1920 (TikTok), mais a versão Reel 9:16:
// os mesmos slides um após o outro, com entrada animada. Nos PNGs do carrossel cada slide aparece já completo.

export const AD_CAPA = capa;
export const AD_REEL = reel;
const PAD = 100;
const LABEL = 'Antes e depois';
const DONE = 99;

type Beats = Record<string, number | number[]>;
const BEATS = reel.beats as Record<string, Beats>;

// Frascos: base no ponto (x, y), giro em volta da base. Caixa de 900x400.
const STEP_COLORS = [P.rose, P.gold, P.sage, P.sageDeep];
const MESSY = [
  {x: 120, y: 300, rot: -18, h: 150, c: P.rose, step: 0},
  {x: 235, y: 362, rot: 24, h: 120, c: P.gold, step: -1},
  {x: 335, y: 282, rot: -8, h: 172, c: P.sage, step: -1},
  {x: 452, y: 352, rot: 32, h: 140, c: P.sageDeep, step: 3},
  {x: 560, y: 292, rot: -26, h: 160, c: P.rose, step: -1},
  {x: 662, y: 372, rot: 12, h: 132, c: P.sage, step: 2},
  {x: 765, y: 302, rot: -34, h: 152, c: P.gold, step: 1},
  {x: 830, y: 384, rot: 20, h: 112, c: P.roseDeep, step: -1},
];
const ROW_Y = 330;
const rowX = (k: number) => 450 + (k - 1.5) * 190;

const Bottle: React.FC<{x: number; y: number; rot: number; h: number; c: string; s?: number; o?: number}> = ({
  x,
  y,
  rot,
  h,
  c,
  s = 1,
  o = 1,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-35} y={-h} width={70} height={h} rx={18} fill={c} />
    <rect x={-17} y={-h - 26} width={34} height={30} rx={7} fill={P.wine} opacity={0.75} />
    <rect x={-20} y={-h + 34} width={40} height={30} rx={6} fill={P.white} opacity={0.7} />
  </g>
);

/** Capa: os 8 frascos bagunçados viram 4 passos em fila. */
const Cover: React.FC<{t: number; frame: number; tall: boolean}> = ({t, frame, tall}) => {
  const top = tall ? 330 : 120;
  const under = prog(t, capa.underline, capa.underline + 0.6, easeOut);
  const spark = sp(frame, capa.sparkle, {damping: 8, stiffness: 200});
  const boxY = top + 520;
  const wob = (k: number) => Math.sin(t * 6 + k * 1.9) * 3 * (1 - prog(t, 0, 0.6));
  return (
    <>
      <svg width={W} height={tall ? 1920 : 1350} style={{position: 'absolute', inset: 0}}>
        <ellipse cx={W / 2} cy={boxY + 230} rx={470 + 6 * Math.sin(t * 1.6)} ry={250} fill={P.blush} />
      </svg>
      <Ripples t={t} x={W / 2} y={boxY + ROW_Y - 60} r0={260} times={[capa.land[3]]} />
      <div style={{position: 'absolute', top, width: W, textAlign: 'center'}}>
        <Label color={P.goldDeep}>{LABEL}</Label>
        <div style={{marginTop: 30}}>
          <Big size={112}>
            Antes e depois
            <br />
            da sua{' '}
            <span style={{position: 'relative', display: 'inline-block'}}>
              <I>rotina,</I>
              <svg
                width={330}
                height={40}
                viewBox="0 0 330 40"
                style={{position: 'absolute', left: '50%', bottom: -8, marginLeft: -165, overflow: 'visible'}}
              >
                <path
                  d="M 8 26 C 90 8 200 6 322 20"
                  stroke={P.gold}
                  strokeWidth={8}
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={340}
                  strokeDashoffset={340 * (1 - under)}
                />
              </svg>
            </span>
            <br />
            não da sua pele.
          </Big>
        </div>
      </div>
      <svg
        width={900}
        height={480}
        viewBox="0 0 900 480"
        style={{position: 'absolute', left: (W - 900) / 2, top: boxY, overflow: 'visible'}}
      >
        {MESSY.map((b, i) => {
          if (b.step < 0) {
            const k = prog(t, capa.out[0] + i * 0.06, capa.out[1] + i * 0.06, easeOut);
            return <Bottle key={i} {...b} rot={b.rot + wob(i)} y={b.y + k * 40} s={1 - 0.4 * k} o={1 - k} />;
          }
          const land = capa.land[b.step];
          const k = prog(t, land - capa.move, land, easeOut);
          return (
            <Bottle
              key={i}
              x={lerp(b.x, rowX(b.step), k)}
              y={lerp(b.y, ROW_Y, k)}
              rot={lerp(b.rot + wob(i), 0, k)}
              h={lerp(b.h, 170, k)}
              c={b.c}
            />
          );
        })}
        <path
          d="M 0 -26 Q 0 0 26 0 Q 0 0 0 26 Q 0 0 -26 0 Q 0 0 0 -26 Z"
          fill={P.gold}
          transform={`translate(${rowX(3) + 90} ${ROW_Y - 230}) scale(${spark}) rotate(${t * 30})`}
        />
      </svg>
      {capa.numbers.map((n, k) => {
        const s = sp(frame, n, {damping: 10, stiffness: 220});
        return (
          <div
            key={k}
            style={{
              position: 'absolute',
              left: (W - 900) / 2 + rowX(k) - 50,
              top: boxY + ROW_Y + 22,
              width: 100,
              textAlign: 'center',
              fontFamily: F.serif,
              fontSize: 76,
              lineHeight: 1,
              color: STEP_COLORS[k] === P.sageDeep ? P.sageDeep : P.roseDeep,
              transform: `scale(${s})`,
              opacity: clamp01(s * 2),
            }}
          >
            {k + 1}
          </div>
        );
      })}
      <div style={{position: 'absolute', top: boxY + 520, width: W, textAlign: 'center'}}>
        <Wordmark size={54} />
      </div>
    </>
  );
};

const Tag: React.FC<{color: string; children: React.ReactNode}> = ({color, children}) => (
  <div
    style={{
      display: 'inline-block',
      padding: '16px 30px 14px',
      borderRadius: 40,
      background: color,
      marginBottom: 34,
    }}
  >
    <Label color={P.white}>{children}</Label>
  </div>
);

const beat = (slide: number, key: string) => BEATS[String(slide)][key];
const list = (slide: number, key: string) => beat(slide, key) as number[];

/** Slide 2: os 8 frascos caem bagunçados. */
const Messy: React.FC<{lt: number}> = ({lt}) => (
  <svg width={880} height={420} viewBox="0 0 900 430">
    {MESSY.map((b, i) => {
      const k = prog(lt, list(2, 'drop')[i], list(2, 'drop')[i] + 0.4, easeOut);
      return <Bottle key={i} {...b} y={b.y - (1 - k) * 80} o={k} />;
    })}
  </svg>
);

/** Slide 3: três frascos e a dúvida em cima de cada um. */
const Doubt: React.FC<{lt: number}> = ({lt}) => (
  <svg width={880} height={380} viewBox="0 0 880 380">
    {[0, 1, 2].map((i) => {
      const x = 180 + i * 260;
      const s = clamp01(prog(lt, list(3, 'ask')[i], list(3, 'ask')[i] + 0.35, easeOut));
      return (
        <g key={i}>
          <Bottle x={x} y={360} rot={[-6, 4, -3][i]} h={[150, 180, 140][i]} c={[P.rose, P.gold, P.sage][i]} />
          <text
            x={x}
            y={[150, 120, 160][i]}
            textAnchor="middle"
            fontFamily={F.serif}
            fontSize={110}
            fill={P.roseDeep}
            opacity={s}
            transform={`translate(${x} ${[150, 120, 160][i]}) scale(${0.6 + 0.4 * s}) translate(${-x} ${-[150, 120, 160][i]})`}
          >
            ?
          </text>
        </g>
      );
    })}
  </svg>
);

/** Slide 4: 8 frascos em fila; ficam só os 4 que você precisa. */
const Choose: React.FC<{lt: number}> = ({lt}) => {
  const dim = prog(lt, beat(4, 'dim') as number, (beat(4, 'dim') as number) + 0.5);
  const order = [0, 6, 5, 3];
  return (
    <svg width={880} height={330} viewBox="0 0 880 330">
      {MESSY.map((b, i) => {
        const x = 60 + i * 108;
        const keep = b.step >= 0;
        const k = keep ? prog(lt, list(4, 'keep')[order.indexOf(i)], list(4, 'keep')[order.indexOf(i)] + 0.4, easeOut) : 0;
        return (
          <g key={i}>
            <Bottle x={x} y={250} rot={0} h={keep ? 170 : 150} c={b.c} s={0.82} o={keep ? 1 : 1 - 0.78 * dim} />
            {keep && (
              <g transform={`translate(${x} 296)`}>
                <Check k={k * 0.8} />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
};

/** Slide 5: os 4 passos na ordem. */
const Steps: React.FC<{lt: number; frame: number}> = ({lt, frame}) => (
  <div style={{display: 'flex', gap: 22}}>
    {['Limpar', 'Tratar', 'Hidratar', 'Proteger'].map((s, i) => {
      const t0 = list(5, 'steps')[i];
      const k = lt >= DONE ? 1 : sp(frame, t0, {damping: 12, stiffness: 180});
      return (
        <div
          key={s}
          style={{
            flex: 1,
            padding: '44px 0 40px',
            borderRadius: 34,
            background: i === 3 ? P.sageDeep : P.white,
            boxShadow: `inset 0 0 0 3px ${i === 3 ? P.sageDeep : P.rose}`,
            textAlign: 'center',
            opacity: clamp01(k * 1.5),
            transform: `translateY(${(1 - k) * 40}px)`,
          }}
        >
          <div style={{fontFamily: F.serif, fontSize: 96, lineHeight: 1, color: i === 3 ? P.white : P.roseDeep}}>{i + 1}</div>
          <div style={{fontFamily: F.sans, fontSize: 32, fontWeight: 600, marginTop: 14, color: i === 3 ? P.white : P.wine}}>
            {s}
          </div>
        </div>
      );
    })}
  </div>
);

/** Slide 6: uma semana inteira marcada, a constância. */
const Week: React.FC<{lt: number}> = ({lt}) => (
  <div style={{display: 'flex', justifyContent: 'space-between'}}>
    {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d, i) => {
      const k = prog(lt, list(6, 'days')[i], list(6, 'days')[i] + 0.35, easeOut);
      return (
        <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
          <svg width={100} height={100} viewBox="-50 -50 100 100">
            <circle r={40} fill={P.white} stroke={P.rose} strokeWidth={3} />
            <Check k={k * 1.15} />
          </svg>
          <span style={{fontFamily: F.sans, fontWeight: 600, fontSize: 32, color: P.wine}}>{d}</span>
        </div>
      );
    })}
  </div>
);

const SLIDE_COUNT = 7;

const Slide: React.FC<{slide: number; lt: number; frame: number}> = ({slide, lt, frame}) => {
  switch (slide) {
    case 2:
      return (
        <Body tag={<Tag color={P.roseDeep}>Antes</Tag>} big={<>8 produtos sem ordem, comprados por <I>impulso.</I></>} lt={lt}>
          <Messy lt={lt} />
        </Body>
      );
    case 3:
      return (
        <Body tag={<Tag color={P.roseDeep}>Antes</Tag>} big={<>dúvida todo dia sobre o que passar <I>primeiro.</I></>} lt={lt}>
          <Doubt lt={lt} />
        </Body>
      );
    case 4:
      return (
        <Body tag={<Tag color={P.goldDeep}>O que muda</Tag>} big={<>você escolhe 4 passos e <I>só o que precisa.</I></>} lt={lt}>
          <Choose lt={lt} />
        </Body>
      );
    case 5:
      return (
        <Body tag={<Tag color={P.sageDeep}>Depois</Tag>} big={<>limpar, tratar, hidratar e proteger, <I>na ordem.</I></>} lt={lt}>
          <Steps lt={lt} frame={frame} />
        </Body>
      );
    case 6:
      return (
        <Body tag={<Tag color={P.sageDeep}>Resultado</Tag>} big={<>menos dúvida e <I>mais constância.</I></>} lt={lt}>
          <Week lt={lt} />
        </Body>
      );
    default: {
      const k = lt >= DONE ? 1 : sp(frame, (beat(7, 'cta') as number), {damping: 11, stiffness: 190});
      return (
        <Body big={<>Monte a <I>sua.</I> Comente:</>} size={130} lt={lt}>
          <div style={{transform: `scale(${0.85 + 0.15 * k})`, transformOrigin: 'left center', opacity: clamp01(k * 1.5)}}>
            <CTA />
          </div>
        </Body>
      );
    }
  }
};

const Body: React.FC<{tag?: React.ReactNode; big: React.ReactNode; size?: number; lt: number; children: React.ReactNode}> = ({
  tag,
  big,
  size = 104,
  lt,
  children,
}) => {
  const a = prog(lt, reel.enter.big, reel.enter.big + 0.5, easeOut);
  const b = prog(lt, reel.enter.extra, reel.enter.extra + 0.5, easeOut);
  return (
    <>
      <div style={{opacity: a, transform: `translateY(${(1 - a) * 30}px)`}}>
        {tag}
        <Big size={size}>{big}</Big>
      </div>
      <div style={{marginTop: 70, opacity: b, transform: `translateY(${(1 - b) * 30}px)`}}>{children}</div>
    </>
  );
};

/** Um slide inteiro. `lt` é o tempo local do slide no Reel; nos PNGs do carrossel o slide aparece completo. */
const Page: React.FC<{slide: number; tall: boolean; t: number; lt: number; frame: number}> = ({slide, tall, t, lt, frame}) => {
  const top = tall ? 360 : 150;
  const head = prog(lt, reel.enter.head, reel.enter.head + 0.4, easeOut);
  return (
    <AbsoluteFill style={{background: P.cream}}>
      <Backdrop t={t + slide * 2.3 + 17} />
      {slide === 1 ? (
        <Cover t={lt} frame={frame} tall={tall} />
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
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: head}}>
              <Label color={P.goldDeep}>{LABEL}</Label>
              <Label color={P.roseDeep}>
                {slide}/{SLIDE_COUNT}
              </Label>
            </div>
            <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
              <Slide slide={slide} lt={lt} frame={frame} />
            </div>
          </div>
          <div style={{position: 'absolute', bottom: tall ? 420 : 70, left: PAD, opacity: head}}>
            <Wordmark size={40} />
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};

export const AD_SLIDES = SLIDE_COUNT;

/** Carrossel: a capa anima 3 s; os outros slides saem como PNG, já completos. */
export const CarrosselAntesDepois: React.FC<{slide: number; tall: boolean}> = ({slide, tall}) => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  return (
    <AbsoluteFill>
      <Page slide={slide} tall={tall} t={t} lt={slide === 1 ? t : DONE} frame={frame} />
      <Grain frame={frame} opacity={0.07} />
    </AbsoluteFill>
  );
};

/** Versão Reel 9:16: os 7 slides em sequência, cada um entrando animado. */
export const ReelAntesDepois: React.FC = () => {
  useFonts();
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const idx = reel.starts.reduce((acc, s, i) => (t >= s ? i : acc), 0);
  const start = reel.starts[idx];
  const end = reel.starts[idx + 1] ?? reel.duration;
  const lt = t - start;
  const fade = idx === reel.starts.length - 1 ? 1 : 1 - prog(t, end - reel.exit, end);
  return (
    <AbsoluteFill style={{background: P.cream}}>
      <AbsoluteFill style={{opacity: fade}}>
        <Page slide={idx + 1} tall t={t} lt={lt} frame={frame - Math.round(start * fps)} />
      </AbsoluteFill>
      <Grain frame={frame} opacity={0.07} />
    </AbsoluteFill>
  );
};
