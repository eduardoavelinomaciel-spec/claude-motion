import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BASE, Heart, useFonts} from './BrotinhoR01';
import {Face, Mom, MaeContext, type Mae} from './Mom';
import {DownArrow, StorySet} from './StoryS2';
import {C, F} from './util';

// Data-driven stills, rendered with --props by scripts/brotinho-semana.sh.

const SproutMini: React.FC<{size: number}> = ({size}) => (
  <svg width={size} height={size * 0.92} viewBox="-60 -100 120 110" style={{display: 'block', margin: '0 auto', overflow: 'visible'}}>
    <path d="M0 0 q-3 -40 8 -64" stroke={C.sageDark} strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M8 -64 q-46 -22 -58 10 q32 16 58 -10 z" fill={C.sage} />
    <path d="M9 -64 q40 -32 62 -6 q-30 26 -62 6 z" fill={C.sageLight} />
  </svg>
);

export const Paper: React.FC<{h: number}> = ({h}) => (
  <svg width={1080} height={h} style={{position: 'absolute', left: 0, top: 0}}>
    <defs>
      <pattern id="paperT" width={86} height={86} patternUnits="userSpaceOnUse">
        <path d="M22 22 q7 -10 14 0 q-7 10 -14 0 z" fill={C.sage} opacity={0.22} />
        <circle cx={65} cy={65} r={3.6} fill={C.bgDeep} opacity={0.55} />
      </pattern>
    </defs>
    <rect width={1080} height={h} fill="url(#paperT)" />
  </svg>
);

const accentLine = (l: string, i: number, accent?: number) => (
  <div key={i} style={{color: i === accent ? C.sageDark : C.brown}}>{l}</div>
);

/** Story de texto: a card on the peach wall. `final` is the closing line in sage with a heart. */
export const StoryTexto: React.FC<{lines: string[]; accent?: number; final?: string; small?: boolean}> = ({lines, accent, final, small}) => {
  useFonts();
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, ${C.bgLight} 0%, ${C.bg} 70%)`}}>
      <Paper h={1920} />
      <div style={{position: 'absolute', left: 90, right: 90, top: '50%', transform: 'translateY(-55%)', padding: '90px 60px 80px', borderRadius: 64, background: C.cream, boxShadow: `0 16px 0 ${C.bgDeep}`, textAlign: 'center'}}>
        <div style={{margin: '-150px auto 30px'}}><SproutMini size={120} /></div>
        <div style={{fontFamily: F.round, fontWeight: 600, fontSize: small ? 60 : 80, lineHeight: 1.14, letterSpacing: '-0.015em'}}>
          {lines.map((l, i) => accentLine(l, i, accent))}
        </div>
        {final ? (
          <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, marginTop: 40, fontFamily: F.round, fontWeight: 600, fontSize: 84, color: C.sageDark}}>
            {final}
            <Heart size={64} color={C.blush} />
          </div>
        ) : null}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1480, textAlign: 'center', fontFamily: F.round, fontWeight: 500, fontSize: 40, color: C.brownSoft}}>@brotinhodemae</div>
    </AbsoluteFill>
  );
};

const FACES: Record<string, Partial<Face>> = {
  sono: {tired: 1, open: 0.9, smile: 0.15, brow: -0.3, blush: 0.3},
  sorriso: {smile: 0.6, blush: 0.8, tired: 0.1},
  pensativa: {smile: 0.05, brow: 0.6, tired: 0.2},
  feliz: {smile: 0.7, blush: 1, tired: 0},
};

/** Background for a poll / question box: the room with a free floor for the sticker. */
export const StoryFundo: React.FC<{pre?: string; lines: string[]; accent?: number; night?: boolean; face?: string; mae?: Mae}> = ({pre, lines, accent, night, face = 'sorriso', mae = 'morena'}) => {
  useFonts();
  const f: Face = {...BASE, ...FACES[face]};
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <MaeContext.Provider value={mae}><StorySet t={0.4} f={f} blink={1} day={night ? 0 : 1} gloom={0} stars={night ? 1 : 0} warm={night ? 0.8 : 0.3} /></MaeContext.Provider>
      <div style={{position: 'absolute', left: 60, right: 60, top: 290, textAlign: 'center', fontFamily: F.round, fontWeight: 600, fontSize: 88, lineHeight: 1.08, letterSpacing: '-0.02em'}}>
        {pre ? <div style={{fontSize: 48, fontWeight: 500, color: C.brownSoft, marginBottom: 14}}>{pre}</div> : null}
        {lines.map((l, i) => accentLine(l, i, accent))}
      </div>
      <DownArrow k={1} t={0} top={1190} />
    </AbsoluteFill>
  );
};

/** Carousel slide, 1080×1350. Slide 1 carries the portrait; the last one carries the CTA pill. */
export const Slide: React.FC<{n: number; total: number; lines: string[]; accent?: number; cta?: string; mae?: Mae}> = ({n, total, lines, accent, cta, mae = 'morena'}) => {
  useFonts();
  const first = n === 1;
  const last = n === total;
  const words = lines.join(' ').split(' ').length;
  const size = first ? 84 : words > 14 ? 66 : 74;
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 40%, ${C.bgLight} 0%, ${C.bg} 75%)`}}>
      <Paper h={1350} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 64, display: 'flex', justifyContent: 'center'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '12px 28px', borderRadius: 60, background: C.cream, fontFamily: F.round, fontWeight: 600, fontSize: 34, color: C.brownSoft}}>
          <Heart size={26} color={C.sage} />
          Brotinho de Mãe
        </div>
      </div>
      <div style={{position: 'absolute', left: 80, right: 80, top: first ? 200 : 0, bottom: first ? 'auto' : 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center'}}>
        {!first ? <div style={{marginBottom: 36}}><SproutMini size={96} /></div> : null}
        <div style={{fontFamily: F.round, fontWeight: 600, fontSize: size, lineHeight: 1.14, letterSpacing: '-0.015em'}}>
          {lines.map((l, i) => accentLine(l, i, accent))}
        </div>
        {last && cta ? (
          <div style={{display: 'flex', justifyContent: 'center', marginTop: 50}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '16px 34px 16px 18px', borderRadius: 80, background: C.cream, boxShadow: `0 10px 0 ${C.bgDeep}`, fontFamily: F.round, fontWeight: 600, fontSize: 54, color: C.brown}}>
              <div style={{width: 70, height: 70, borderRadius: 36, background: C.sage, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <svg width={40} height={36} viewBox="0 0 44 40"><path d="M6 4 h32 a4 4 0 0 1 4 4 v18 a4 4 0 0 1 -4 4 h-18 l-10 8 v-8 h-4 a4 4 0 0 1 -4 -4 v-18 a4 4 0 0 1 4 -4 z" fill={C.cream} /></svg>
              </div>
              {cta}
              <Heart size={50} color={C.blush} />
            </div>
          </div>
        ) : null}
      </div>
      {first ? (
        <div style={{position: 'absolute', left: 540 - 300, top: 700, width: 600, height: 600, borderRadius: 300, overflow: 'hidden', background: `radial-gradient(circle at 50% 42%, ${C.cream} 0%, ${C.halo} 80%)`}}>
          <div style={{position: 'absolute', left: 300 - 270, top: 70, width: 540, height: 630}}>
            <MaeContext.Provider value={mae}><Mom f={{...BASE, tired: 0.6, smile: 0.2, brow: -0.3, blush: 0.6}} t={0.35} blink={1} /></MaeContext.Provider>
          </div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 70, right: 70, bottom: 56, display: 'flex', justifyContent: 'space-between', fontFamily: F.round, fontWeight: 600, fontSize: 34, color: C.brownSoft}}>
        <span>{n}/{total}</span>
        {!last ? <span>arraste →</span> : <span>@brotinhodemae</span>}
      </div>
    </AbsoluteFill>
  );
};

/** Só a personagem na cena do Brotinho, com a expressão feliz (usada no card final do Reel mãe real). */
export const MaeFeliz: React.FC<{mae?: Mae}> = ({mae = 'clara'}) => {
  useFonts();
  // smile 1 = sorriso aberto com dentes (ver bigSmile em Mom.tsx)
  const f: Face = {...BASE, ...FACES.feliz, smile: 1};
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <MaeContext.Provider value={mae}><StorySet t={0.4} f={f} blink={1} day={1} gloom={0} stars={0} warm={0.3} /></MaeContext.Provider>
    </AbsoluteFill>
  );
};
