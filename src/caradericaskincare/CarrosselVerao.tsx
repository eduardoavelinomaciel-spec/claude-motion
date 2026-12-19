import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp01, easeOut, lerp, prog, sp} from '../lib';
import {Grain} from '../components/primitives';
import {useFonts} from '../components/useFonts';
import {Backdrop, Label} from './brand';
import {Big, CTA, I, Wordmark} from './CarrosselComeceAqui';
import {F, FPS, P, W} from './theme';
import capa from '../../timelines/caradericaskincare-post5-capa.json';
import reel from '../../timelines/caradericaskincare-post5-reel.json';

// Post 5 "O verão começa em 21/12" (plano: 17/12 12:00; sai em 18/12 pelo calendário deslocado).
// Carrossel de 6 slides (texto do plano) 1080x1350 (IG) e 1080x1920 (TikTok). Só a capa anima.
// A versão Reel NÃO repete o carrossel: mostra 3 sinais da pele no calor (o carrossel mostra 3 ajustes).

export const VER_CAPA = capa;
export const VER_REEL = reel;
export const VER_SLIDES = 6;
const PAD = 100;
const LABEL = 'Rotina de verão';
const DONE = 99;

const STROKE = {strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none'};

const Sun: React.FC<{r?: number; rays?: number; spin?: number}> = ({r = 70, rays = 1, spin = 0}) => (
  <g>
    {Array.from({length: 12}, (_, i) => {
      const a = (i / 12) * Math.PI * 2 + spin;
      const r0 = r + 26;
      const r1 = r + 26 + 46 * rays;
      return (
        <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * r1} y2={Math.sin(a) * r1} stroke={P.gold} strokeWidth={10} strokeLinecap="round" opacity={clamp01(rays * 1.5)} />
      );
    })}
    <circle r={r} fill={P.gold} />
    <circle r={r - 18} fill={P.goldDeep} opacity={0.18} />
  </g>
);

const Jar: React.FC<{x: number; y: number; c: string; s?: number}> = ({x, y, c, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-85} y={-130} width={170} height={36} rx={12} fill={P.wine} opacity={0.8} />
    <rect x={-95} y={-96} width={190} height={96} rx={26} fill={c} />
    <rect x={-50} y={-70} width={100} height={36} rx={8} fill={P.white} opacity={0.7} />
  </g>
);

const Tube: React.FC<{x: number; y: number; c: string; s?: number}> = ({x, y, c, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -45 0 L -38 -190 Q 0 -206 38 -190 L 45 0 Z" fill={c} />
    <rect x={-30} y={-228} width={60} height={42} rx={9} fill={P.wine} opacity={0.8} />
    <rect x={-26} y={-130} width={52} height={40} rx={8} fill={P.white} opacity={0.7} />
  </g>
);

const Drop: React.FC<{x: number; y: number; s: number; o?: number; c?: string}> = ({x, y, s, o = 1, c = P.rose}) => (
  <path
    d="M 0 -34 C 22 -6 26 6 26 16 A 26 26 0 0 1 -26 16 C -26 6 -22 -6 0 -34 Z"
    fill={c}
    opacity={o}
    transform={`translate(${x} ${y}) scale(${s})`}
  />
);

const Moon: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 40 -90 A 90 90 0 1 0 90 40 A 70 70 0 0 1 40 -90 Z" fill={P.sageDeep} />
    <path d="M 120 -90 l 8 22 l 22 8 l -22 8 l -8 22 l -8 -22 l -22 -8 l 22 -8 Z" fill={P.gold} />
  </g>
);

const Tag: React.FC<{color: string; children: React.ReactNode}> = ({color, children}) => (
  <div style={{display: 'inline-block', padding: '16px 30px 14px', borderRadius: 40, background: color, marginBottom: 34}}>
    <Label color={P.white}>{children}</Label>
  </div>
);

/** Capa: o sol sobe, os raios abrem e a data 21/12 entra. */
const Cover: React.FC<{t: number; frame: number; tall: boolean}> = ({t, frame, tall}) => {
  const top = tall ? 330 : 120;
  const rise = prog(t, capa.rise[0], capa.rise[1], easeOut);
  const rays = prog(t, capa.rays[0], capa.rays[1], easeOut);
  const date = sp(frame, capa.date, {damping: 10, stiffness: 200});
  const under = prog(t, capa.underline, capa.underline + 0.6, easeOut);
  const spark = sp(frame, capa.sparkle, {damping: 8, stiffness: 200});
  const boxY = top + 560;
  return (
    <>
      <svg width={W} height={tall ? 1920 : 1350} style={{position: 'absolute', inset: 0}}>
        <ellipse cx={W / 2} cy={boxY + 200} rx={470 + 6 * Math.sin(t * 1.6)} ry={240} fill={P.blush} />
      </svg>
      <div style={{position: 'absolute', top, width: W, textAlign: 'center'}}>
        <Label color={P.goldDeep}>{LABEL}</Label>
        <div style={{marginTop: 30}}>
          <Big size={112}>
            O verão começa
            <br />
            em{' '}
            <span style={{position: 'relative', display: 'inline-block'}}>
              <I>21/12.</I>
              <svg width={300} height={40} viewBox="0 0 300 40" style={{position: 'absolute', left: '50%', bottom: -8, marginLeft: -150, overflow: 'visible'}}>
                <path d="M 8 26 C 80 8 190 6 292 20" stroke={P.gold} strokeWidth={8} strokeLinecap="round" fill="none" strokeDasharray={320} strokeDashoffset={320 * (1 - under)} />
              </svg>
            </span>
          </Big>
        </div>
        <div style={{marginTop: 40, fontFamily: F.sans, fontSize: 38, fontWeight: 500, color: P.wine, opacity: prog(t, 1.5, 2.0)}}>
          Sua rotina está pronta?
        </div>
      </div>
      <svg width={900} height={440} viewBox="-450 -260 900 440" style={{position: 'absolute', left: (W - 900) / 2, top: boxY, overflow: 'visible'}}>
        <g transform={`translate(0 ${lerp(180, 0, rise)})`}>
          <Sun r={90} rays={rays} spin={t * 0.25} />
        </g>
        <g transform={`translate(190 -150) scale(${date})`}>
          <circle r={74} fill={P.white} stroke={P.roseDeep} strokeWidth={4} />
          <text textAnchor="middle" y={14} fontFamily={F.serif} fontSize={56} fill={P.wine}>
            21/12
          </text>
        </g>
        <path d="M 0 -26 Q 0 0 26 0 Q 0 0 0 26 Q 0 0 -26 0 Q 0 0 0 -26 Z" fill={P.gold} transform={`translate(-210 -140) scale(${spark}) rotate(${t * 30})`} />
      </svg>
      <div style={{position: 'absolute', top: boxY + 520, width: W, textAlign: 'center'}}>
        <Wordmark size={54} />
      </div>
    </>
  );
};

const Body: React.FC<{tag?: React.ReactNode; big: React.ReactNode; size?: number; lt: number; en: {big: number; extra: number}; children: React.ReactNode}> = ({
  tag,
  big,
  size = 104,
  lt,
  en,
  children,
}) => {
  const a = prog(lt, en.big, en.big + 0.5, easeOut);
  const b = prog(lt, en.extra, en.extra + 0.5, easeOut);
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

const Frame: React.FC<{svgW?: number; svgH: number; children: React.ReactNode}> = ({svgW = 880, svgH, children}) => (
  <svg width={svgW} height={svgH} viewBox={`0 0 ${svgW} ${svgH}`} style={{overflow: 'visible'}}>
    {children}
  </svg>
);

/** Slides do carrossel (texto do plano). Estáticos: nos PNGs tudo já aparece completo. */
const CarSlide: React.FC<{slide: number}> = ({slide}) => {
  const en = {big: 0, extra: 0};
  const lt = DONE;
  switch (slide) {
    case 2:
      return (
        <Body tag={<Tag color={P.roseDeep}>Calor</Tag>} big={<>Calor e suor podem deixar a pele mais oleosa. E o sol fica <I>mais forte.</I></>} size={92} lt={lt} en={en}>
          <Frame svgH={300}>
            <g transform="translate(220 150)">
              <Sun r={80} rays={1} />
            </g>
            {[0, 1, 2, 3, 4].map((i) => (
              <Drop key={i} x={500 + i * 80} y={90 + (i % 2) * 90} s={1.3} c={i % 2 ? P.rose : P.roseDeep} />
            ))}
          </Frame>
        </Body>
      );
    case 3:
      return (
        <Body tag={<Tag color={P.sageDeep}>Ajuste 1 de 3</Tag>} big={<>Hidratante mais leve, em gel ou <I>fluido.</I></>} lt={lt} en={en}>
          <Frame svgH={300}>
            <Jar x={250} y={280} c={P.sage} s={1.5} />
            <Drop x={640} y={150} s={3} c={P.sage} />
            <Drop x={760} y={230} s={1.6} c={P.sageDeep} o={0.7} />
          </Frame>
        </Body>
      );
    case 4:
      return (
        <Body tag={<Tag color={P.goldDeep}>Ajuste 2 de 3</Tag>} big={<>Protetor solar todos os dias e reaplicação sob <I>sol direto.</I></>} size={92} lt={lt} en={en}>
          <Frame svgH={300}>
            <Tube x={250} y={290} c={P.gold} s={1.2} />
            <g transform="translate(600 150)">
              <Sun r={64} rays={1} />
            </g>
          </Frame>
        </Body>
      );
    case 5:
      return (
        <Body tag={<Tag color={P.sageDeep}>Ajuste 3 de 3</Tag>} big={<>Limpeza suave à noite para tirar suor, protetor e <I>sujeira.</I></>} size={92} lt={lt} en={en}>
          <Frame svgH={300}>
            <Moon x={250} y={170} s={1.4} />
            {[0, 1, 2].map((i) => (
              <Drop key={i} x={560 + i * 110} y={170 + (i % 2) * 40} s={1.5} c={P.rose} />
            ))}
          </Frame>
        </Body>
      );
    default:
      return (
        <Body big={<>Monte a sua rotina de <I>verão.</I> Comente:</>} size={118} lt={lt} en={en}>
          <CTA />
        </Body>
      );
  }
};

/** Cenas do Reel: 3 sinais da pele no calor. Texto e visual novos, sem repetir os 3 ajustes do carrossel. */
const BEATS = reel.beats as Record<string, Record<string, number | number[]>>;
const list = (s: number, k: string) => BEATS[String(s)][k] as number[];
const one = (s: number, k: string) => BEATS[String(s)][k] as number;

const ReelScene: React.FC<{slide: number; lt: number; frame: number}> = ({slide, lt, frame}) => {
  const en = reel.enter;
  switch (slide) {
    case 1: {
      const s = sp(frame, one(1, 'sun'), {damping: 10, stiffness: 180});
      return (
        <Body big={<>No calor, sua pele <I>avisa.</I></>} size={124} lt={lt} en={en}>
          <Frame svgH={340}>
            <g transform={`translate(440 170) scale(${s})`}>
              <Sun r={92} rays={s} spin={lt * 0.3} />
            </g>
          </Frame>
        </Body>
      );
    }
    case 2:
      return (
        <Body tag={<Tag color={P.roseDeep}>Sinal 1</Tag>} big={<>O brilho aparece <I>mais cedo.</I></>} lt={lt} en={en}>
          <Frame svgH={340}>
            <ellipse cx={440} cy={170} rx={130} ry={165} fill={P.blush} stroke={P.rose} strokeWidth={4} />
            {list(2, 'glint').map((t0, i) => {
              const k = prog(lt, t0, t0 + 0.4, easeOut);
              const [x, y] = [[400, 100], [500, 150], [420, 220]][i];
              return <path key={i} d="M 0 -30 Q 0 0 30 0 Q 0 0 0 30 Q 0 0 -30 0 Q 0 0 0 -30 Z" fill={P.gold} transform={`translate(${x} ${y}) scale(${k}) rotate(${lt * 40})`} />;
            })}
          </Frame>
        </Body>
      );
    case 3:
      return (
        <Body tag={<Tag color={P.goldDeep}>Sinal 2</Tag>} big={<>O hidratante parece <I>pesado.</I></>} lt={lt} en={en}>
          <Frame svgH={340}>
            <Jar x={440} y={320} c={P.rose} s={1.6} />
            {list(3, 'heat').map((t0, i) => {
              const k = prog(lt, t0, t0 + 0.6, easeOut);
              const x = 300 + i * 140;
              return <path key={i} d={`M ${x} 150 q 22 -28 0 -56 q -22 -28 0 -56`} stroke={P.roseDeep} strokeWidth={8} {...STROKE} opacity={k} transform={`translate(0 ${-k * 30 + 30})`} />;
            })}
          </Frame>
        </Body>
      );
    case 4: {
      const k = prog(lt, one(4, 'flush'), one(4, 'flush') + 0.6, easeOut);
      const n = prog(lt, one(4, 'note'), one(4, 'note') + 0.5, easeOut);
      return (
        <Body tag={<Tag color={P.sageDeep}>Sinal 3</Tag>} big={<>Ardor ou vermelhidão depois do <I>sol.</I></>} size={96} lt={lt} en={en}>
          <Frame svgH={340}>
            <ellipse cx={300} cy={170} rx={120} ry={150} fill={P.blush} stroke={P.rose} strokeWidth={4} />
            <circle cx={255} cy={190} r={40 * k} fill={P.roseDeep} opacity={0.55} />
            <circle cx={345} cy={190} r={40 * k} fill={P.roseDeep} opacity={0.55} />
            <g transform="translate(640 120)">
              <Sun r={50} rays={1} />
            </g>
          </Frame>
          <div style={{marginTop: 30, fontFamily: F.sans, fontSize: 38, fontWeight: 600, color: P.wine, opacity: n}}>
            Se acontecer, fale com um dermatologista.
          </div>
        </Body>
      );
    }
    default:
      return (
        <Body big={<>Qual sinal é o <I>seu?</I></>} size={128} lt={lt} en={en}>
          <div style={{display: 'flex', gap: 34}}>
            {[1, 2, 3].map((n, i) => {
              const k = lt >= DONE ? 1 : sp(frame, list(5, 'nums')[i], {damping: 11, stiffness: 190});
              return (
                <div key={n} style={{width: 190, height: 190, borderRadius: 95, background: P.white, boxShadow: `inset 0 0 0 4px ${P.rose}, 0 18px 40px rgba(122,52,70,0.12)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.serif, fontSize: 124, color: P.roseDeep, transform: `scale(${k})`, opacity: clamp01(k * 1.5)}}>
                  {n}
                </div>
              );
            })}
          </div>
          <div style={{marginTop: 34}}>
            <Label color={P.goldDeep}>Comente 1, 2 ou 3</Label>
          </div>
        </Body>
      );
  }
};

const Page: React.FC<{kind: 'car' | 'reel'; slide: number; tall: boolean; t: number; lt: number; frame: number}> = ({kind, slide, tall, t, lt, frame}) => {
  const top = tall ? 360 : 150;
  const head = prog(lt, reel.enter.head, reel.enter.head + 0.4, easeOut);
  const total = kind === 'car' ? VER_SLIDES : reel.starts.length;
  const cover = kind === 'car' && slide === 1;
  return (
    <AbsoluteFill style={{background: P.cream}}>
      <Backdrop t={t + slide * 2.3 + 29} />
      {cover ? (
        <Cover t={lt} frame={frame} tall={tall} />
      ) : (
        <>
          <div style={{position: 'absolute', top, bottom: tall ? 520 : 170, left: PAD, right: tall ? PAD + 60 : PAD, display: 'flex', flexDirection: 'column'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: head}}>
              <Label color={P.goldDeep}>{LABEL}</Label>
              <Label color={P.roseDeep}>
                {slide}/{total}
              </Label>
            </div>
            <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
              {kind === 'car' ? <CarSlide slide={slide} /> : <ReelScene slide={slide} lt={lt} frame={frame} />}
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

/** Carrossel: a capa anima 3 s; os outros slides saem como PNG, já completos. */
export const CarrosselVerao: React.FC<{slide: number; tall: boolean}> = ({slide, tall}) => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  return (
    <AbsoluteFill>
      <Page kind="car" slide={slide} tall={tall} t={t} lt={slide === 1 ? t : DONE} frame={frame} />
      <Grain frame={frame} opacity={0.07} />
    </AbsoluteFill>
  );
};

/** Reel 9:16, conteúdo próprio: 3 sinais da pele no calor. */
export const ReelVerao: React.FC = () => {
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
        <Page kind="reel" slide={idx + 1} tall t={t} lt={lt} frame={frame - Math.round(start * fps)} />
      </AbsoluteFill>
      <Grain frame={frame} opacity={0.07} />
    </AbsoluteFill>
  );
};
