import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Grain, Mask} from '../components/primitives';
import {BASE, blinkAt, Heart, POP, useFonts} from './BrotinhoR01';
import {Face} from './Mom';
import {DownArrow, StorySet, Wall} from './StoryS2';
import {C, clamp, easeIn, easeInOut, easeOut, F, lerp, prog, sp, win} from './util';
import timeline from '../../timelines/brotinho-s4.json';

export const S4 = timeline;
const FPS = S4.fps;

export const AVISO = 'Conteúdo informativo. Não substitui orientação médica.';

const blend = (t: number, states: Array<[Partial<Face>, (t: number) => number]>): Face => {
  const f = {...BASE};
  for (const [s, w] of states) {
    const k = w(t);
    for (const key of Object.keys(s) as (keyof Face)[]) f[key] = lerp(f[key], s[key]!, k);
  }
  return f;
};

const STATES: Array<[Partial<Face>, (t: number) => number]> = [
  [{smile: 0.45, tired: 0.25}, () => 1],
  // "Quer saber o que tem no app?": curious, brows up
  [{open: 1.1, brow: 0.7, smile: 0.5, tired: 0.1}, (t) => win(t, S4.ask.phone, S4.items.react, 0.3, 0.3)],
  // the cards fill the phone: delighted
  [{happy: 1, smile: 0.8, blush: 1, tired: 0, hug: 0.5}, (t) => win(t, S4.items.react, S4.link.in, 0.35, 0.3)],
  // "Toque no link"
  [{smile: 0.7, open: 1.08, brow: 0.4, blush: 0.6, tired: 0.05}, (t) => win(t, S4.link.in, S4.dm.in, 0.3, 0.3)],
  // "Dúvidas? Me manda uma mensagem."
  [{smile: 0.75, blush: 0.8, tired: 0, hug: 0.4, babyAwake: 0.6}, (t) => prog(t, S4.dm.in, S4.dm.in + 0.4, easeInOut)],
];

/** The Mamãe Nutre sprout: two leaves on a stem. */
const Sprout: React.FC<{size: number; style?: React.CSSProperties}> = ({size, style}) => (
  <svg width={size} height={size} viewBox="-60 -80 120 90" style={{display: 'block', overflow: 'visible', ...style}}>
    <path d="M0 6 q-3 -40 8 -64" stroke={C.sageDark} strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M8 -58 q-46 -22 -58 10 q32 16 58 -10 z" fill={C.sage} />
    <path d="M9 -58 q40 -32 62 -6 q-30 26 -62 6 z" fill={C.sageLight} />
  </svg>
);

const Book = () => (
  <svg width={46} height={46} viewBox="-24 -24 48 48">
    <path d="M0 -12 q-10 -6 -20 -4 v26 q10 -2 20 4 q10 -6 20 -4 v-26 q-10 -2 -20 4 z" fill={C.cream} stroke={C.brown} strokeWidth={3} strokeLinejoin="round" />
    <path d="M0 -12 v26" stroke={C.brown} strokeWidth={3} />
  </svg>
);
const Bowl = () => (
  <svg width={46} height={46} viewBox="-24 -24 48 48">
    <path d="M-6 -6 q-4 -6 0 -12 M6 -6 q-4 -6 0 -12" stroke={C.cream} strokeWidth={3} fill="none" strokeLinecap="round" />
    <path d="M-20 0 h40 q-2 18 -20 18 q-18 0 -20 -18 z" fill={C.cream} stroke={C.brown} strokeWidth={3} strokeLinejoin="round" />
  </svg>
);
const Cup = () => (
  <svg width={46} height={46} viewBox="-24 -24 48 48">
    <path d="M14 -2 q10 0 10 7 q0 7 -10 7" stroke={C.brown} strokeWidth={3} fill="none" />
    <path d="M-18 -6 h32 v10 q0 14 -16 14 q-16 0 -16 -14 z" fill={C.cream} stroke={C.brown} strokeWidth={3} strokeLinejoin="round" />
    <path d="M-2 -10 q-2 -10 8 -14 q2 10 -8 14 z" fill={C.cream} />
  </svg>
);

const CARDS: Array<{n: number | null; label: string; icon: React.ReactNode; bg: string}> = [
  {n: 14, label: 'guias', icon: <Book />, bg: C.sage},
  {n: null, label: 'receitas', icon: <Bowl />, bg: C.blush},
  {n: null, label: 'chás', icon: <Cup />, bg: C.sageDark},
];

/** A phone with the Mamãe Nutre app: splash, then the guide/recipe/tea cards, then the link button. */
const Phone: React.FC<{t: number; frame: number; v1: boolean; leite: boolean}> = ({t, frame, v1, leite}) => {
  const enter = sp(frame, S4.ask.phone, {damping: 14, stiffness: 140});
  const head = prog(t, S4.items.in, S4.items.in + 0.5, easeInOut); // splash logo docks into the header
  const button = sp(frame, S4.link.button, POP);
  const press = win(t, S4.link.tap, S4.link.tap + 0.12, 0.08, 0.15);
  const ripple = prog(t, S4.link.tap, S4.link.tap + 0.6, easeOut);
  const finger = win(t, S4.link.tap - 0.45, S4.link.tap + 0.5, 0.35, 0.35);
  const bob = Math.sin(t * 1.7) * 6;
  return (
    <div
      style={{
        position: 'absolute', left: 714, top: 690, width: 290, height: 560,
        transform: `translateY(${(1 - enter) * 700 + bob}px) rotate(${6 - enter * 2 + Math.sin(t * 1.2) * 1}deg)`,
        transformOrigin: '50% 100%',
      }}
    >
      <div style={{position: 'absolute', inset: 0, borderRadius: 48, background: C.brown, boxShadow: `14px 18px 0 ${C.bgDeep}`}} />
      <div style={{position: 'absolute', left: 13, top: 13, right: 13, bottom: 13, borderRadius: 36, background: C.cream, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 102, top: 10, width: 60, height: 16, borderRadius: 10, background: C.brown}} />
        {/* header bar */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: lerp(534, 110, head), background: C.bgLight, borderBottom: head > 0.5 ? `3px solid ${C.bgDeep}` : 'none'}} />
        <div
          style={{
            position: 'absolute', left: 0, right: 0, top: lerp(170, 40, head),
            display: 'flex', flexDirection: head > 0.5 ? 'row' : 'column', alignItems: 'center', justifyContent: 'center', gap: lerp(14, 8, head),
          }}
        >
          <Sprout size={lerp(110, 44, head)} />
          <div style={{fontFamily: F.round, fontWeight: 600, fontSize: lerp(40, 28, head), color: C.brown, letterSpacing: '-0.01em', whiteSpace: 'nowrap'}}>Mamãe Nutre</div>
        </div>
        {head < 1 ? (
          <div style={{position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', fontFamily: F.body, fontWeight: 700, fontSize: 21, color: C.brownSoft, opacity: 1 - head * 2}}>
            {leite ? <>para aumentar a<br />produção de leite</> : 'guias · receitas · chás'}
          </div>
        ) : null}
        {CARDS.map((c, i) => {
          const k = sp(frame, S4.items.cards[i], POP);
          const total = c.n ?? (v1 ? 3 : null);
          const n = total === null ? null : Math.round(total * prog(t, S4.items.cards[i], S4.items.cards[i] + 0.5, easeOut));
          return k > 0.001 ? (
            <div
              key={c.label}
              style={{
                position: 'absolute', left: 16, right: 16, top: 128 + i * 98, height: 84, borderRadius: 22, background: c.bg,
                display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px',
                transform: `translateX(${(1 - k) * 260}px)`, opacity: clamp(k * 2),
              }}
            >
              {c.icon}
              {n === null ? null : <div style={{fontFamily: F.round, fontWeight: 600, fontSize: 44, color: C.cream, minWidth: 54, textAlign: 'right'}}>{n}</div>}
              <div style={{fontFamily: F.round, fontWeight: 500, fontSize: 30, color: C.cream}}>{c.label}</div>
            </div>
          ) : null;
        })}
        {button > 0.001 ? (
          <div
            style={{
              position: 'absolute', left: 22, right: 22, top: 438, height: 64, borderRadius: 40, background: C.brown,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: F.round, fontWeight: 600, fontSize: 27, color: C.cream,
              transform: `scale(${button * (1 - press * 0.08)})`,
            }}
          >
            Conhecer o app
          </div>
        ) : null}
        {ripple > 0 && ripple < 1 ? (
          <div style={{position: 'absolute', left: 132 - 90 * ripple, top: 470 - 90 * ripple, width: 180 * ripple, height: 180 * ripple, borderRadius: '50%', border: `4px solid ${C.sage}`, opacity: 1 - ripple}} />
        ) : null}
      </div>
      {finger > 0.001 ? (
        <svg width={90} height={110} viewBox="-30 -10 60 75" style={{position: 'absolute', left: 120, top: 470 + (1 - finger) * 120 + press * 10, opacity: finger, overflow: 'visible'}}>
          <path d="M-8 0 q0 -8 8 -8 q8 0 8 8 v22 q14 0 18 10 q2 22 -10 38 h-30 q-10 -14 -12 -30 q0 -8 10 -6 z" fill={C.skin} stroke={C.skinShade} strokeWidth={3} strokeLinejoin="round" />
        </svg>
      ) : null}
    </div>
  );
};

/** Chat bubble with typing dots, then a heart: "me manda uma mensagem". */
const Bubble: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const k = sp(frame, S4.dm.bubble, POP);
  const heart = sp(frame, S4.dm.heart, {damping: 8, stiffness: 200});
  if (k < 0.001) return null;
  return (
    <div style={{position: 'absolute', left: 80, top: 700, transform: `scale(${k}) rotate(${-5 + Math.sin(t * 2) * 2}deg)`, transformOrigin: '80% 100%'}}>
      <svg width={230} height={170} viewBox="0 0 230 170" style={{overflow: 'visible'}}>
        <path d="M30 10 h170 q22 0 22 22 v70 q0 22 -22 22 h-40 l18 36 l-52 -36 h-98 q-22 0 -22 -22 v-70 q0 -22 22 -22 z" fill={C.cream} stroke={C.brown} strokeWidth={5} strokeLinejoin="round" />
        {heart < 0.05
          ? [0, 1, 2].map((i) => (
              <circle key={i} cx={75 + i * 40} cy={67 - Math.max(0, Math.sin(t * 9 - i * 0.9)) * 9} r={11} fill={C.sage} />
            ))
          : null}
      </svg>
      {heart > 0.001 ? <Heart size={78} color={C.blush} style={{position: 'absolute', left: 76, top: 28, transform: `scale(${heart})`}} /> : null}
    </div>
  );
};

const Aviso: React.FC<{k?: number}> = ({k = 1}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 1528, display: 'flex', justifyContent: 'center', opacity: k}}>
    <div style={{padding: '8px 22px', borderRadius: 30, background: 'rgba(255,248,242,0.75)', fontFamily: F.body, fontWeight: 700, fontSize: 27, color: C.brownSoft}}>{AVISO}</div>
  </div>
);

/** `v1`: first version, with "3 receitas e 3 chás". `leite`: the app is about increasing milk supply (v3, the default). `aviso`: on-screen medical notice (v1 to v3; dropped 13/12). */
export const StoryS4: React.FC<{v1?: boolean; leite?: boolean; aviso?: boolean}> = ({v1 = false, leite = true, aviso = false}) => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const f = blend(t, STATES);
  const blink = f.happy > 0.6 ? 1 : blinkAt(t);

  const big: React.CSSProperties = {fontFamily: F.round, fontWeight: 600, fontSize: 92, lineHeight: 1.08, color: C.brown, letterSpacing: '-0.02em'};
  const askOut = prog(t, S4.ask.dock, S4.ask.dock + 0.4, easeIn);
  const pill = prog(t, S4.ask.dock + 0.3, S4.ask.dock + 0.75, easeOut);
  const items = [0, 0.12, 0.24].map((d) => prog(t, S4.items.in + d, S4.items.in + d + 0.6, easeOut));
  const itemsOut = prog(t, S4.link.in - 0.25, S4.link.in + 0.1, easeIn);
  const link = [0.1, 0.22].map((d) => prog(t, S4.link.in + d, S4.link.in + d + 0.6, easeOut));
  const linkOut = prog(t, S4.dm.in - 0.25, S4.dm.in + 0.1, easeIn);
  const dm = [0.1, 0.22].map((d) => prog(t, S4.dm.in + d, S4.dm.in + d + 0.6, easeOut));
  const arrow = prog(t, S4.link.arrow, S4.link.arrow + 0.7, easeOut);

  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      <StorySet t={t} f={f} blink={blink} day={1} gloom={0} stars={0} />

      {askOut < 1 ? (
        <div style={{position: 'absolute', left: 60, right: 60, top: 290, textAlign: 'center', ...big}}>
          <div><Mask k={1} out={askOut}>Quer saber o que</Mask></div>
          <div><Mask k={1} out={clamp(askOut * 1.2 - 0.1)}>tem no app</Mask></div>
          <div><Mask k={1} out={clamp(askOut * 1.4 - 0.2)} style={{color: C.sageDark}}>Mamãe Nutre?</Mask></div>
        </div>
      ) : null}

      {pill > 0 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 262, display: 'flex', justifyContent: 'center', opacity: pill, transform: `translateY(${(1 - pill) * 20}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '14px 30px', borderRadius: 60, background: C.cream, fontFamily: F.round, fontWeight: 600, fontSize: 40, color: C.brownSoft}}>
            <Heart size={28} color={C.sage} />
            Por dentro do app Mamãe Nutre
          </div>
        </div>
      ) : null}

      {t > S4.items.in - 0.05 && itemsOut < 1 ? (
        <div style={{position: 'absolute', left: 60, right: 60, top: 372, textAlign: 'center', ...big, fontSize: 84, opacity: 1 - itemsOut}}>
          <div><Mask k={items[0]}><span style={{color: C.sageDark}}>14 guias,</span> {v1 ? '3 ' : ''}receitas</Mask></div>
          <div><Mask k={items[1]}>{v1 ? 'e 3 chás para' : leite ? 'e chás para aumentar' : 'e chás para'}</Mask></div>
          <div><Mask k={items[2]}>{leite ? <>a <span style={{color: C.sageDark}}>produção de leite.</span></> : 'a rotina.'}</Mask></div>
        </div>
      ) : null}

      {t > S4.link.in - 0.05 && linkOut < 1 ? (
        <div style={{position: 'absolute', left: 60, right: 60, top: 372, textAlign: 'center', ...big, opacity: 1 - linkOut}}>
          <div><Mask k={link[0]}>Toque no <span style={{color: C.sageDark}}>link</span></Mask></div>
          <div><Mask k={link[1]}>para conhecer.</Mask></div>
        </div>
      ) : null}

      {t > S4.dm.in - 0.05 ? (
        <div style={{position: 'absolute', left: 60, right: 60, top: 372, textAlign: 'center', ...big}}>
          <div><Mask k={dm[0]}>Dúvidas? Me manda</Mask></div>
          <div><Mask k={dm[1]}>uma <span style={{color: C.sageDark}}>mensagem.</span></Mask></div>
        </div>
      ) : null}

      <Phone t={t} frame={frame} v1={v1} leite={leite} />
      <Bubble t={t} frame={frame} />
      <DownArrow k={arrow} t={t} top={1250} />
      {aviso ? <Aviso /> : null}
      <Grain frame={frame} opacity={0.05} />
    </AbsoluteFill>
  );
};

/** Story 2 of the day: the medical notice as plain text over the peach wall. */
export const StoryS4Aviso: React.FC<{leite?: boolean}> = ({leite = true}) => {
  useFonts();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Wall />
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, ${C.bgLight} 0%, rgba(254,234,223,0) 60%)`}} />
      <div style={{position: 'absolute', left: 90, right: 90, top: 520, padding: '90px 64px 80px', borderRadius: 64, background: C.cream, boxShadow: `0 16px 0 ${C.bgDeep}`, textAlign: 'center'}}>
        <Sprout size={120} style={{margin: '-150px auto 30px'}} />
        <div style={{fontFamily: F.round, fontWeight: 600, fontSize: 52, color: C.sageDark, marginBottom: 26}}>Um lembrete com carinho</div>
        <div style={{fontFamily: F.round, fontWeight: 600, fontSize: 74, lineHeight: 1.12, color: C.brown, letterSpacing: '-0.015em'}}>
          Conteúdo informativo.
          <br />
          Não substitui <span style={{color: C.sageDark}}>orientação médica.</span>
        </div>
        <div style={{marginTop: 40, fontFamily: F.body, fontWeight: 600, fontSize: 40, lineHeight: 1.35, color: C.brownSoft}}>
          {leite
            ? 'O app Mamãe Nutre traz guias, receitas e chás para aumentar a produção de leite. Na dúvida, converse com o seu médico ou consultora de amamentação.'
            : 'O app Mamãe Nutre é um apoio para organizar a sua rotina. Na dúvida, converse com o seu médico ou profissional de saúde.'}
        </div>
        <Heart size={64} color={C.blush} style={{margin: '40px auto 0'}} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1500, textAlign: 'center', fontFamily: F.round, fontWeight: 500, fontSize: 40, color: C.brownSoft}}>@brotinhodemae</div>
    </AbsoluteFill>
  );
};
