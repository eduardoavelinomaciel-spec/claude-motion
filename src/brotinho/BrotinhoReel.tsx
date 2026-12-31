import React from 'react';
import {AbsoluteFill, CalculateMetadataFunction, Img, staticFile, useCurrentFrame} from 'remotion';
import {Grain, Mask} from '../components/primitives';
import {BASE, blinkAt, Bubble, Heart, POP, useFonts} from './BrotinhoR01';
import {Face, Mom, MaeContext, type Mae} from './Mom';
import {AnoNovo} from './AnoNovo';
import {Natal} from './Natal';
import {ChairBack, ChairFront, growAt, Plant, Room} from './Scene';
import {DownArrow, DY, K, Wall} from './StoryS2';
import {C, clamp, easeIn, easeInOut, easeOut, F, lerp, prog, rand, sp, win} from './util';
import example from '../../timelines/auto/brotinho-r02.json';

// A Reel driven entirely by a timeline made by brotinho/plan.py from brotinho/reels/<nome>.json.
type Beat = {text: string[]; items?: string[]; style?: 'card' | 'bubble' | 'checklist'; face?: string; bebe?: string; prop?: string; propDy?: number; side: number; in: number; react: number; out: number};
type Trecho = {dur: number; de?: number; app?: boolean; zoom?: [number, number]};
export type ReelTL = {
  prova?: {pasta: string; trechos: Trecho[]};  // Reels das 19h: leite real e tela do app no lugar da cena
  layout?: 'reel' | 'story';
  night?: boolean;
  natal?: boolean;  // enfeites de Natal no cenário
  anoNovo?: boolean;  // bandeirinhas 2027 e balões no cenário
  fixo?: boolean;  // cenário 100% estático (só rosto e textos animam) e cards sem caixa vazia
  corte?: boolean;  // capa parada no quadro 0, corte seco para o 1º card e textos que entram inteiros (sem máscara)
  mae?: Mae;
  fps: number;
  duration: number;
  hook: {lines: string[]; accent?: number; label?: string; face?: string; lines_at: number[]; dock: number};
  beats: Beat[];
  turn: {lead?: string[]; big: string[]; accent?: string; calm: number; lead_at: number; hero: number; words: number[]; sprout: number; hearts: number; out: number};
  cta: {lines: string[]; accent?: number; icon?: string; face?: string; typed?: string; sticker?: boolean; aviso?: string; in: number; pill: number; typeStart: number; typeEnd: number; end: number};
};

export const reelMetadata: CalculateMetadataFunction<{tl: ReelTL}> = ({props}) => ({
  durationInFrames: Math.round(props.tl.duration * props.tl.fps),
  fps: props.tl.fps,
});
export const exampleReel = example as unknown as ReelTL;

export const FACES: Record<string, Partial<Face>> = {
  neutra: {},
  cansada: {tired: 0.9, open: 0.95, smile: -0.25, brow: -0.7, sweat: 1},
  exausta: {tired: 1, smile: -0.35, brow: -0.8, sweat: 1},
  forcado: {open: 1.2, tired: 0, smile: 1, brow: 0.9, twitch: 1, sweat: 0.7},
  sorriso: {smile: 0.6, blush: 0.8, tired: 0.1},
  feliz: {happy: 1, smile: 0.7, blush: 1, tired: 0},
  apaixonada: {happy: 1, smile: 0.7, blush: 1, tired: 0, brow: 0.3, hug: 1},  // feliz, com o bebê mais perto
  sorrindo: {happy: 1, smile: 1, blush: 1, tired: 0, brow: 0.3},  // sorriso aberto, o mesmo da BrotinhoMaeFeliz
  emocionada: {tired: 0.55, smile: 0.3, brow: -0.5, blush: 1},
  pensativa: {smile: 0.05, brow: 0.6, tired: 0.2},
};
const BABY: Record<string, Partial<Face>> = {
  dormindo: {babyAwake: 0, babyFuss: 0},
  acordado: {babyAwake: 1, babyFuss: 0},
  agitado: {babyAwake: 1, babyFuss: 1},
};

const faceAt = (tl: ReelTL, t: number): Face => {
  const f: Face = {...BASE, ...(tl.hook.face ? FACES[tl.hook.face] : {})};  // hook.face: rosto da capa; sem ele, o de antes
  const mix = (s: Partial<Face>, k: number) => {
    for (const key of Object.keys(s) as (keyof Face)[]) f[key] = lerp(f[key], s[key]!, k);
  };
  for (const b of tl.beats) {
    const k = win(t, b.react, b.out + 0.1, 0.35, 0.3);
    if (k > 0) mix({...FACES[b.face ?? 'neutra'], ...BABY[b.bebe ?? 'dormindo']}, k);
  }
  mix({happy: 1, tired: 0, smile: 0.7, brow: 0.3, blush: 1, hug: 1, babyAwake: 0, babyFuss: 0}, prog(t, tl.turn.calm + 0.25, tl.turn.hero + 0.2, easeInOut));
  // cta.face (ex. "sorrindo"): card final com a personagem sorrindo; sem ele, o rosto neutro de antes
  mix(tl.cta.face ? {...FACES[tl.cta.face], babyAwake: 0, babyFuss: 0} : {happy: 0, open: 1.05}, prog(t, tl.cta.in, tl.cta.in + 0.4, easeInOut));
  return f;
};

const big = (size: number): React.CSSProperties => ({fontFamily: F.round, fontWeight: 600, fontSize: size, lineHeight: 1.08, color: C.brown, letterSpacing: '-0.02em'});

const Card: React.FC<{t: number; frame: number; b: Beat; top: number; fixo?: boolean; corte?: boolean}> = ({t, frame, b, top, fixo, corte}) => {
  // fixo: a caixa só existe com texto (entra em b.in junto com a 1ª linha e sai em 0,15 s)
  if (t < (fixo ? b.in : b.in - 0.05) || t > b.out + (fixo ? 0.2 : 0.4)) return null;
  const k = sp(frame, b.in, {damping: 15, stiffness: 170});
  const out = prog(t, b.out, b.out + (fixo ? 0.15 : 0.3), easeIn);
  return (
    <div style={{position: 'absolute', left: 90, right: 90, top, padding: '44px 40px', borderRadius: 56, background: C.cream, boxShadow: `0 12px 0 ${C.bgDeep}`, textAlign: 'center', ...big(68), lineHeight: 1.12,
      opacity: (corte ? 1 : clamp(k * 3)) * (1 - out), transform: `translateY(${(1 - k) * (corte ? 20 : 50) - out * 30}px) scale(${0.94 + 0.06 * k})`}}>
      {b.text.map((l, i) => (
        <div key={i}><Mask k={corte ? 1 : prog(t, b.in + (fixo ? 0 : 0.05) + i * 0.12, b.in + (fixo ? 0 : 0.05) + 0.6 + i * 0.12, easeOut)}>{l}</Mask></div>
      ))}
      {b.style === 'checklist' && b.items ? (
        <div style={{display: 'inline-block', textAlign: 'left', marginTop: 18, fontSize: 58, fontWeight: 500}}>
          {b.items.map((it, i) => {
            const at = b.in + 0.5 + i * ((b.out - b.in - 0.9) / b.items!.length);
            const tick = prog(t, at, at + 0.3, easeOut);
            return (
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, margin: '8px 0', opacity: 0.35 + 0.65 * tick}}>
                <svg width={52} height={52} viewBox="0 0 52 52">
                  <rect x={3} y={3} width={46} height={46} rx={12} fill={tick > 0.5 ? C.sage : C.cream} stroke={C.sage} strokeWidth={5} />
                  <path d="M14 27 l8 8 l16 -18" stroke={C.cream} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - tick} />
                </svg>
                {it}
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
};

const PROVA_FADE = 0.2;
/** Painel com os quadros reais de scripts/brotinho_prova.py. Cada trecho entra por cima do último quadro do anterior. */
const Prova: React.FC<{tl: ReelTL; t: number}> = ({tl, t}) => {
  const p = tl.prova;
  const start = tl.beats[0].in;
  if (!p || t < start || t >= tl.cta.in) return null;
  let at = start;
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Wall />
      <div style={{position: 'absolute', left: 65, top: 514, width: 930, height: 1056, border: `10px solid ${C.cream}`, borderRadius: 56, overflow: 'hidden', boxShadow: `0 12px 0 ${C.bgDeep}`, background: C.cream}}>
        {p.trechos.map((c, i) => {
          const a = at;
          at += c.dur;
          // o relógio usa quadros inteiros: a soma das durações acumula erro de ponto flutuante
          const n = Math.round((t - a) * tl.fps);
          const total = Math.round(c.dur * tl.fps);
          if (n < 0 || n >= total + PROVA_FADE * tl.fps) return null;
          const f = c.de === undefined ? 0 : Math.min(n, total - 1);
          const [z0, z1] = c.zoom ?? [1.08, 1.15];
          return (
            <Img key={i} src={staticFile(`prova/${p.pasta}/${i}-${String(f).padStart(3, '0')}.jpg`)}
              style={{position: 'absolute', inset: 0, width: '100%', height: '100%', transformOrigin: '50% 40%',
                opacity: i ? clamp((n + 1) / (PROVA_FADE * tl.fps)) : 1, transform: `scale(${c.app ? 1 : lerp(z0, z1, clamp(n / total))})`}} />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Little reactions near her head; `at`/`until` are the beat's react/out times. */
const Prop: React.FC<{kind: string; t: number; frame: number; at: number; until: number}> = ({kind, t, frame, at, until}) => {
  const k = sp(frame, at + 0.1, POP) * (1 - prog(t, until, until + 0.25, easeIn));
  if (k <= 0.001) return null;
  const box = (x: number, y: number, w: number, extra = ''): React.CSSProperties => ({position: 'absolute', left: x, top: y, width: w, transform: `scale(${k}) ${extra}`, overflow: 'visible'});
  const dt = t - at;
  switch (kind) {
    case 'relogio':
      return (
        <svg viewBox="-50 -50 100 100" style={box(742, 820, 170, `rotate(${Math.sin(t * 9) * 6}deg)`)}>
          <circle r={40} fill={C.cream} stroke={C.brown} strokeWidth={6} />
          <line x2={0} y2={-26} stroke={C.brown} strokeWidth={6} strokeLinecap="round" transform={`rotate(${dt * 900})`} />
          <line x2={0} y2={-17} stroke={C.sageDark} strokeWidth={6} strokeLinecap="round" transform={`rotate(${dt * 75})`} />
          <circle r={5} fill={C.brown} />
        </svg>
      );
    case 'rabisco':
      return (
        <svg viewBox="-60 -45 120 90" style={box(730, 830, 200, `rotate(${t * 40}deg)`)}>
          <path d="M-40 0 C-40 -30 30 -30 35 -5 C40 20 -25 30 -30 5 C-34 -15 20 -20 22 0 C24 15 -12 18 -14 4 C-15 -6 6 -8 6 2" stroke={C.brown} strokeWidth={5} fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'susto':
      return (
        <svg viewBox="-30 -30 60 60" style={box(320, 1230, 120, 'rotate(-12deg)')}>
          {[-12, 0, 12].map((x, i) => (
            <line key={i} x1={x * 1.3} y1={-18 + Math.abs(x) * 0.4} x2={x * 1.7} y2={-28 + Math.abs(x) * 0.5} stroke={C.brown} strokeWidth={5} strokeLinecap="round" />
          ))}
        </svg>
      );
    case 'lagrima': {
      const fall = (dt * 0.6) % 1;
      return (
        <svg viewBox="0 0 40 60" style={{...box(452, 1128 + fall * 40, 30), opacity: k * (1 - fall * 0.8)}}>
          <path d="M20 4 C10 22 6 32 6 40 a14 14 0 0 0 28 0 C34 32 30 22 20 4 Z" fill={C.cream} stroke={C.brownSoft} strokeWidth={3} />
        </svg>
      );
    }
    case 'tempo': {
      const second = prog(t, at + (until - at) / 2, at + (until - at) / 2 + 0.3, easeInOut);
      return (
        <svg viewBox="-80 -60 160 120" style={box(730, 790, 220)}>
          <g opacity={1 - second} transform={`rotate(${t * 30})`}>
            {Array.from({length: 10}).map((_, i) => (
              <line key={i} y1={-34} y2={-48} stroke={C.sun} strokeWidth={7} strokeLinecap="round" transform={`rotate(${i * 36})`} />
            ))}
            <circle r={26} fill={C.sun} />
          </g>
          <g opacity={second} transform={`translate(${(1 - second) * 30} 0)`}>
            {Array.from({length: 6}).map((_, i) => {
              const y = 10 + ((t * 120 + i * 17) % 40);
              return <line key={i} x1={-40 + i * 16} y1={y} x2={-44 + i * 16} y2={y + 12} stroke={C.rain} strokeWidth={5} strokeLinecap="round" />;
            })}
            <path d="M-56 10 q-22 0 -20 -20 q2 -20 26 -18 q8 -28 40 -24 q20 -20 46 -4 q30 -6 38 20 q24 2 20 26 q-2 20 -28 20 z" fill={C.cloudDark} />
          </g>
        </svg>
      );
    }
    case 'duvida':
      return (
        <>
          {[[760, 820, 0], [820, 900, 1], [290, 860, 2]].map(([x, y, i]) => (
            <div key={i} style={{position: 'absolute', left: x, top: y + Math.sin(t * 3 + i) * 8, fontFamily: F.round, fontWeight: 600, fontSize: 90 - i * 14, color: i === 1 ? C.sageDark : C.brown, transform: `scale(${k}) rotate(${(i - 1) * 14}deg)`}}>?</div>
          ))}
        </>
      );
    case 'celular':
      return (
        <div style={{...box(770, 760, 230, `rotate(${6 + Math.sin(t * 2) * 2}deg)`), height: 430, borderRadius: 40, background: C.brown, padding: 12, boxSizing: 'border-box'}}>
          <div style={{width: '100%', height: '100%', borderRadius: 30, background: C.cream, padding: '22px 16px', boxSizing: 'border-box', fontFamily: F.round, color: C.brown}}>
            <div style={{fontSize: 26, fontWeight: 600, color: C.sageDark, textAlign: 'center', marginBottom: 14}}>Mamãe Nutre</div>
            {[['14', 'guias'], ['', 'receitas'], ['', 'chás']].map(([n, l], i) => (
              <div key={l} style={{display: 'flex', alignItems: 'center', gap: 10, background: i % 2 ? C.halo : C.bgLight, borderRadius: 16, padding: '12px 12px', marginBottom: 10, fontSize: 26, fontWeight: 600, opacity: clamp((dt - 0.3 - i * 0.25) * 4)}}>
                <span style={{color: C.sageDark, fontSize: 34}}>{n}</span>{l}
              </div>
            ))}
          </div>
        </div>
      );
    case 'zzz':
      return (
        <div style={{position: 'absolute', left: 330, top: 1250, fontFamily: F.round, fontWeight: 600, color: C.brownSoft, transform: `scale(${k}) rotate(-12deg)`, lineHeight: 0.9}}>
          <div style={{marginLeft: 40, fontSize: 40}}>z</div>
          <div style={{marginLeft: 10, fontSize: 56}}>z</div>
        </div>
      );
    default:
      return null;
  }
};

const HookTitle: React.FC<{tl: ReelTL; t: number}> = ({tl, t}) => {
  const out = tl.corte ? (t >= tl.hook.dock ? 1 : 0) : prog(t, tl.hook.dock, tl.hook.dock + 0.4, easeIn);
  if (out >= 1) return null;
  const acc = tl.hook.accent ?? tl.hook.lines.length - 1;
  const under = tl.corte ? 1 : prog(t, 0.9, 1.5, easeOut);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 330, textAlign: 'center', ...big(88), lineHeight: 1.12}}>
      {tl.hook.lines.map((l, i) => {
        const settle = tl.corte ? 0 : 1 - prog(t, tl.hook.lines_at[i] - 0.12, tl.hook.lines_at[i] + 0.6, easeOut);
        return (
          <div key={i} style={{transform: `translateY(${settle * 26}px)`, color: i === acc ? C.sageDark : C.brown}}>
            <Mask k={1} out={clamp(out * 1.3 - i * 0.1)}>{l}</Mask>
          </div>
        );
      })}
      <svg width={360} height={30} viewBox="0 0 360 30" style={{display: 'block', margin: '-6px auto 0', opacity: 1 - out}}>
        <path d="M6 18 C60 6 110 28 170 16 S290 6 354 16" stroke={C.sage} strokeWidth={9} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - under} />
      </svg>
    </div>
  );
};

const Label: React.FC<{tl: ReelTL; t: number}> = ({tl, t}) => {
  const k = prog(t, tl.hook.dock + 0.35, tl.hook.dock + 0.8, easeOut);
  const out = prog(t, tl.turn.calm, tl.turn.calm + 0.3, easeIn);
  if (!tl.hook.label || k <= 0 || out >= 1) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 262, display: 'flex', justifyContent: 'center', opacity: k * (1 - out)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '16px 34px', borderRadius: 60, background: C.cream, fontFamily: F.round, fontWeight: 600, fontSize: 40, color: C.brownSoft}}>
        <Heart size={30} color={C.sage} />
        {tl.hook.label}
      </div>
    </div>
  );
};

const HeroText: React.FC<{tl: ReelTL; t: number; frame: number}> = ({tl, t, frame}) => {
  const T = tl.turn;
  if (!T.big.length || t < T.lead_at - 0.05) return null;
  const out = prog(t, T.out, T.out + 0.35, easeIn);
  if (out >= 1) return null;
  let w = 0;
  const heart = sp(frame, (T.words[T.words.length - 1] ?? T.hero) + 0.3, {damping: 8, stiffness: 200});
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: T.lead ? 214 : 300, textAlign: 'center', opacity: 1 - out, transform: `translateY(${-out * 40}px)`}}>
      {T.lead ? (
        <div style={{fontFamily: F.round, fontWeight: 500, fontSize: 50, lineHeight: 1.18, color: C.brownSoft, marginBottom: 26}}>
          {T.lead.map((l, i) => (
            <div key={i}><Mask k={prog(t, T.lead_at + i * 0.12, T.lead_at + 0.6 + i * 0.12, easeOut)}>{l}</Mask></div>
          ))}
        </div>
      ) : null}
      {T.big.map((line, li) => (
        <div key={li} style={{...big(104), lineHeight: 1.04, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.25em'}}>
          {line.split(' ').map((word) => {
            const s = T.words[w++] ?? T.hero;
            const k = prog(t, s, s + 0.55, easeOut);
            const acc = word === T.accent;
            return (
              <span key={word + w} style={{position: 'relative', display: 'inline-block'}}>
                <Mask k={k} style={acc ? {color: C.sageDark} : undefined}>{word}</Mask>
                {acc ? (
                  <svg width="100%" height={34} viewBox="0 0 230 34" preserveAspectRatio="none" style={{position: 'absolute', left: 0, bottom: -18}}>
                    <path d="M6 20 C60 6 120 30 224 12" stroke={C.sage} strokeWidth={11} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prog(t, s + 0.35, s + 0.9, easeOut)} />
                  </svg>
                ) : null}
              </span>
            );
          })}
          {li === T.big.length - 1 ? <Heart size={74} color={C.blush} style={{transform: `scale(${heart})`}} /> : null}
        </div>
      ))}
    </div>
  );
};

const PillIcon: React.FC<{icon?: string}> = ({icon}) => {
  const circle: React.CSSProperties = {width: 76, height: 76, borderRadius: 40, background: C.sage, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.cream, fontFamily: F.round, fontWeight: 600, fontSize: 50};
  if (icon === 'salvar')
    return (
      <div style={circle}>
        <svg width={36} height={44} viewBox="0 0 36 44"><path d="M4 4 h28 v36 l-14 -10 l-14 10 z" fill={C.cream} /></svg>
      </div>
    );
  if (icon === 'comentar')
    return (
      <div style={circle}>
        <svg width={44} height={40} viewBox="0 0 44 40"><path d="M6 4 h32 a4 4 0 0 1 4 4 v18 a4 4 0 0 1 -4 4 h-18 l-10 8 v-8 h-4 a4 4 0 0 1 -4 -4 v-18 a4 4 0 0 1 4 -4 z" fill={C.cream} /></svg>
      </div>
    );
  if (icon === 'seguir')
    return (
      <div style={circle}>
        <svg width={40} height={40} viewBox="0 0 40 40"><path d="M16 4 h8 v12 h12 v8 h-12 v12 h-8 v-12 h-12 v-8 h12 z" fill={C.cream} /></svg>
      </div>
    );
  if (icon === 'broto')
    return (
      <div style={circle}>
        <svg width={44} height={44} viewBox="0 0 44 44"><path d="M21 42 v-18" stroke={C.cream} strokeWidth={5} strokeLinecap="round" fill="none" /><path d="M21 26 C8 26 3 16 4 6 C15 6 21 14 21 26 z" fill={C.cream} /><path d="M22 22 C24 12 31 6 41 7 C41 17 33 23 22 22 z" fill={C.cream} /></svg>
      </div>
    );
  return <div style={circle}>@</div>;
};

const CTA: React.FC<{tl: ReelTL; t: number; frame: number}> = ({tl, t, frame}) => {
  const c = tl.cta;
  if (t < (tl.corte ? c.in : c.in - 0.05)) return null;
  const pop = tl.corte ? sp(frame, c.in, POP) : 1;
  const pill = sp(frame, c.pill, POP);
  const typedText = c.typed ?? '';
  const typed = Math.floor(clamp(prog(t, c.typeStart, c.typeEnd, (x) => x)) * typedText.length + 0.0001);
  const caret = t > c.typeEnd ? (Math.floor(t * 2.4) % 2 === 0 ? 1 : 0) : 1;
  const beat = sp(frame, c.typeEnd + 0.15, {damping: 8, stiffness: 200});
  const acc = c.accent ?? c.lines.length - 1;
  // long lines shrink instead of wrapping into the scene below (960 px wide, ~0.5 em per glyph)
  const size = Math.min(c.lines.length > 2 ? 96 : 104, Math.floor(960 / (Math.max(...c.lines.map((l) => l.length)) * 0.5)));
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 300, textAlign: 'center', transform: `scale(${0.88 + 0.12 * pop})`}}>
      {c.lines.map((l, i) => (
        <div key={i} style={{...big(size), whiteSpace: 'nowrap'}}>
          <Mask k={tl.corte ? 1 : prog(t, c.in + i * 0.12, c.in + i * 0.12 + 0.6, easeOut)} style={i === acc ? {color: C.sageDark} : undefined}>{l}</Mask>
        </div>
      ))}
      {c.sticker ? null : (
      <div style={{display: 'flex', justifyContent: 'center', marginTop: 44}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '18px 34px 18px 20px', borderRadius: 80, background: C.cream, boxShadow: `0 10px 0 ${C.bgDeep}`, transform: `scale(${0.5 + 0.5 * pill})`, opacity: clamp(pill * 3), minWidth: 420}}>
          <PillIcon icon={c.icon} />
          <div style={{fontFamily: F.round, fontWeight: 500, fontSize: 56, color: C.brown, flex: 1, textAlign: 'left'}}>
            {typedText.slice(0, typed)}
            <span style={{display: 'inline-block', width: 5, height: 56, background: C.brownSoft, marginLeft: 4, verticalAlign: '-8px', opacity: caret}} />
          </div>
          <Heart size={58} color={C.blush} style={{transform: `scale(${0.6 + 0.4 * beat})`}} />
        </div>
      </div>
      )}
      {c.aviso ? (
        <div style={{display: 'inline-block', marginTop: 26, padding: '10px 24px', borderRadius: 30, background: C.cream, fontFamily: F.body, fontWeight: 700, fontSize: 30, color: C.brownSoft, opacity: prog(t, c.pill, c.pill + 0.5, easeOut)}}>{c.aviso}</div>
      ) : null}
    </div>
  );
};

const Hearts: React.FC<{tl: ReelTL; t: number}> = ({tl, t}) => {
  if (t < tl.turn.hearts) return null;
  return (
    <>
      {Array.from({length: 7}).map((_, i) => {
        const life = 2.6;
        const t0 = tl.turn.hearts + i * 0.38;
        const lt = (t - t0) % (life * 2.6);
        if (t < t0 || lt > life) return null;
        const p = lt / life;
        const x = 540 + (i % 2 ? 1 : -1) * (310 + rand(i + 3) * 120) - 25 + Math.sin(lt * 3 + i) * 18;
        const fade = Math.min(1, p * 6) * (1 - prog(p, 0.65, 1, easeIn));
        return <Heart key={i} size={34 + rand(i) * 26} color={i % 2 ? C.blush : C.sage} style={{position: 'absolute', left: x, top: 1240 - p * 420, opacity: fade * 0.9}} />;
      })}
    </>
  );
};

export const BrotinhoReel: React.FC<{tl: ReelTL}> = ({tl}) => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / tl.fps;
  const f = faceAt(tl, t);
  const warm = prog(t, tl.turn.calm, tl.turn.hero + 0.5, easeInOut);
  const rock = Math.sin(t * 1.5) * 1.1 * (1 - 0.5 * f.babyFuss) + f.babyFuss * Math.sin(t * 13) * 0.4;
  const breathe = 1 + 0.008 * Math.sin(t * 2.2);
  const blink = f.happy > 0.6 ? 1 : blinkAt(t);
  const story = tl.layout === 'story';
  const day = story && !tl.night ? 1 : 0;
  const stars = tl.night ? 1 : prog(t, tl.turn.hero, tl.turn.hero + 1.2, easeOut);
  // cenário fixo: o tempo do fundo fica parado em 0 (nuvens, estrelas, planta, balanço da cadeira)
  const ts = tl.fixo ? 0 : t;
  const set = (
    <>
      <Room t={ts} warm={tl.night || tl.fixo ? 0.8 : warm} stars={tl.fixo ? 1 : stars} day={day} wall={!story}
        // com o coque ou a trança o prendedor rosa da cortina encosta na cabeça e parece tiara: fica verde
        laco={tl.mae === 'claraCoque' || tl.mae === 'claraTranca' ? C.sageDark : undefined} />
      {tl.natal ? <Natal /> : null}
      {tl.anoNovo ? <AnoNovo /> : null}
      <Plant t={ts} grow={tl.fixo ? 1 : growAt(t, tl.turn.sprout)} />
      <div style={{position: 'absolute', inset: 0, transform: `rotate(${tl.fixo ? 0 : rock}deg)`, transformOrigin: '540px 1770px'}}>
        <ChairBack />
        <div style={{position: 'absolute', left: 190, top: 823, width: 700, height: 817, transform: `scaleY(${tl.fixo ? 1 : breathe})`, transformOrigin: '50% 100%'}}>
          <MaeContext.Provider value={tl.mae ?? 'morena'}><Mom f={f} t={t} blink={blink} /></MaeContext.Provider>
        </div>
        <ChairFront />
        {tl.beats.filter((b) => b.prop === 'lagrima').map((b, i) => (
          <Prop key={i} kind="lagrima" t={t} frame={frame} at={b.react} until={b.out} />
        ))}
      </div>
      {tl.beats.filter((b) => b.prop && b.prop !== 'lagrima').map((b, i) => (
        // propDy: per-beat vertical nudge, for a prop that a tall card would cover
        <div key={i} style={{position: 'absolute', inset: 0, transform: `translateY(${b.propDy ?? 0}px)`}}>
          <Prop kind={b.prop!} t={t} frame={frame} at={b.react} until={b.out} />
        </div>
      ))}
      <Hearts tl={tl} t={t} />
      {tl.night ? (
        <svg width={220} height={200} viewBox="-110 -100 220 200" style={{position: 'absolute', left: 750, top: 590, overflow: 'visible'}}>
          <path d="M-6 -56 a56 56 0 1 0 52 80 a46 46 0 1 1 -52 -80 z" fill={C.sun} />
          {[[-80, -60, 1], [70, -70, 0.8], [80, 40, 0.7]].map(([x, y, k], i) => (
            <path key={i} d="M0 -14 L3.5 -3.5 L14 0 L3.5 3.5 L0 14 L-3.5 3.5 L-14 0 L-3.5 -3.5 Z" fill={C.cream} opacity={0.6 + 0.4 * Math.sin(ts * 2.2 + i * 1.7)} transform={`translate(${x} ${y}) scale(${k})`} />
          ))}
        </svg>
      ) : null}
    </>
  );
  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      {story ? (
        <>
          <Wall />
          <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${DY}px) scale(${K})`, transformOrigin: '540px 0px'}}>{set}</div>
        </>
      ) : (
        set
      )}
      <Prova tl={tl} t={t} />
      <HookTitle tl={tl} t={t} />
      <Label tl={tl} t={t} />
      {tl.beats.map((b, i) =>
        b.style === 'bubble' ? (
          <Bubble key={i} t={t} frame={frame} beat={b} side={b.side < 0 ? -1 : 1} lines={b.text} />
        ) : (
          <Card key={i} t={t} frame={frame} b={b} top={story ? 350 : tl.prova ? 224 : 410} fixo={tl.fixo} corte={tl.corte} />
        ),
      )}
      <HeroText tl={tl} t={t} frame={frame} />
      <CTA tl={tl} t={t} frame={frame} />
      {story && tl.cta.sticker ? <DownArrow k={prog(t, tl.cta.pill, tl.cta.pill + 0.7, easeOut)} t={t} top={1190} /> : null}
      <Grain frame={frame} opacity={0.06} />
    </AbsoluteFill>
  );
};
