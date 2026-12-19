import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {clamp01, easeInOut, easeOut, lerp, prog, sp} from '../lib';
import {Grain, Mask} from '../components/primitives';
import {useFonts} from '../components/useFonts';
import {Backdrop, Label, Ripples} from './brand';
import {Bottles, Check, Face, HotDrop, Moon, Patch, Towel} from './Icons';
import {Bottle, Sun} from './Reel2';
import {F, FPS, P, W} from './theme';
import ap from '../../timelines/caradericaskincare-story-apresentacao.json';
import cv from '../../timelines/caradericaskincare-story-convite.json';
import en from '../../timelines/caradericaskincare-story-enquete-0312.json';
import av from '../../timelines/caradericaskincare-story-aviso-0312.json';
import cr from '../../timelines/caradericaskincare-story-convite-0412.json';
import dc from '../../timelines/caradericaskincare-story-dica-0512.json';
import cx from '../../timelines/caradericaskincare-story-caixinha-0612.json';
import cx8 from '../../timelines/caradericaskincare-story-caixinha-0812.json';
import e7 from '../../timelines/caradericaskincare-story-enquete-0712.json';
import a7 from '../../timelines/caradericaskincare-story-aviso-0712.json';
import b7 from '../../timelines/caradericaskincare-story-bastidor-0712.json';
import r1 from '../../timelines/caradericaskincare-reel1.json';
import q9 from '../../timelines/caradericaskincare-story-quiz-0912.json';
import a9 from '../../timelines/caradericaskincare-story-aviso-0912.json';
import b9 from '../../timelines/caradericaskincare-story-bastidor-0912.json';
import e10 from '../../timelines/caradericaskincare-story-enquete-1012.json';
import d10 from '../../timelines/caradericaskincare-story-duvidas-1012.json';
import q11 from '../../timelines/caradericaskincare-story-quiz-1112.json';
import d11 from '../../timelines/caradericaskincare-story-dica-1112.json';
import a11 from '../../timelines/caradericaskincare-story-aviso-1112.json';
import e13 from '../../timelines/caradericaskincare-story-enquete-1312.json';
import d13 from '../../timelines/caradericaskincare-story-dica-1312.json';
import e14 from '../../timelines/caradericaskincare-story-enquete-1412.json';
import a15 from '../../timelines/caradericaskincare-story-aviso-1512.json';
import c17 from '../../timelines/caradericaskincare-story-contagem-1712.json';

// Stories de 02/12: apresentação (09:00) e convite para o carrossel "Comece aqui" (14:00).
// Stories de 03 a 06/12: enquete e aviso (03), convite ao Reel Mito ou Verdade (04), dica de sábado (05), caixinha (06).
// Enquete e caixinha deixam uma área vazia para a figurinha do Instagram.

export const LANC_TL = {
  apresentacao: ap,
  convite: cv,
  'enquete-0312': en,
  'aviso-0312': av,
  'convite-0412': cr,
  'dica-0512': dc,
  'caixinha-0612': cx,
  'enquete-0712': e7,
  'bastidor-0712': b7,
  'aviso-0712': a7,
  'quiz-0912': q9,
  'bastidor-0912': b9,
  'aviso-0912': a9,
  'caixinha-0812': cx8,
  'enquete-1012': e10,
  'duvidas-1012': d10,
  'quiz-1112': q11,
  'dica-1112': d11,
  'aviso-1112': a11,
  'enquete-1312': e13,
  'dica-1312': d13,
  'enquete-1412': e14,
  'aviso-1512': a15,
  'contagem-1712': c17,
};
export type LancKind = keyof typeof LANC_TL;
const PAD = 96;
const CX = W / 2;
const rise = (t: number, at: number, d = 0.8) => prog(t, at, at + d, easeOut);

const Serif: React.FC<{size: number; italic?: boolean; color?: string; children: React.ReactNode}> = ({
  size,
  italic,
  color = P.wine,
  children,
}) => (
  <span
    style={{
      fontFamily: F.serif,
      fontStyle: italic ? 'italic' : 'normal',
      fontSize: size,
      lineHeight: 1.04,
      letterSpacing: '-0.02em',
      color,
    }}
  >
    {children}
  </span>
);

const Apresentacao: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = ap;
  const circle = sp(frame, tl.circle, {damping: 15, stiffness: 140});
  const divider = rise(t, tl.divider);
  return (
    <>
      <svg width={W} height={1920} style={{position: 'absolute', inset: 0}}>
        <circle cx={CX} cy={760} r={(340 + 6 * Math.sin(t * 1.6)) * lerp(0.7, 1, circle)} fill={P.blush} opacity={circle} />
        <circle
          cx={CX}
          cy={760}
          r={360 * lerp(0.7, 1, circle)}
          fill="none"
          stroke={P.gold}
          strokeWidth={2.5}
          strokeDasharray="2 14"
          strokeLinecap="round"
          opacity={0.9 * circle}
          transform={`rotate(${t * 6} ${CX} 760)`}
        />
      </svg>
      <div style={{position: 'absolute', top: 560, width: W, textAlign: 'center'}}>
        <div style={{opacity: rise(t, tl.title - 0.25)}}>
          <Label color={P.goldDeep}>Oi, prazer!</Label>
        </div>
        <div style={{marginTop: 34}}>
          <Mask k={rise(t, tl.title, 0.9)}>
            <Serif size={150}>
              Cara de <i>Rica</i>
            </Serif>
          </Mask>
        </div>
        <div style={{margin: '30px auto 24px', width: 400 * divider, height: 3, background: P.gold, borderRadius: 2}} />
        <div style={{opacity: divider}}>
          <Label color={P.goldDeep} style={{fontSize: 38, letterSpacing: '0.5em', marginRight: '-0.5em'}}>
            Skincare
          </Label>
        </div>
      </div>
      <div style={{position: 'absolute', top: 1220, width: W, textAlign: 'center'}}>
        <Mask k={rise(t, tl.items[1])}>
          <Serif size={92}>Skincare simples,</Serif>
        </Mask>
        <br />
        <Mask k={rise(t, tl.items[2])}>
          <Serif size={92} italic color={P.roseDeep}>
            sem gastar à toa.
          </Serif>
        </Mask>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 1520,
          width: W,
          textAlign: 'center',
          opacity: rise(t, tl.footer),
          transform: `translateX(${(1 - rise(t, tl.footer)) * -30}px)`,
        }}
      >
        <Label color={P.sageDeep} style={{fontSize: 34}}>
          Comece aqui nos próximos stories{' '}
          <span style={{display: 'inline-block', transform: `translateX(${Math.max(0, Math.sin(t * 5)) * 10}px)`}}>→</span>
        </Label>
      </div>
    </>
  );
};

const SLIDES: React.ReactNode[] = [
  <>
    Skincare não precisa ser <i style={{color: P.roseDeep}}>complicado.</i>
  </>,
  <>
    Muita gente compra 10 produtos e não sabe a <i style={{color: P.roseDeep}}>ordem certa.</i>
  </>,
  <>
    O básico: limpar, tratar, hidratar e <i style={{color: P.roseDeep}}>proteger.</i>
  </>,
  <>
    Segue, salva e comenta <i style={{color: P.roseDeep}}>ROTINA.</i>
  </>,
];
const SLIDE_NO = [1, 2, 4, 7];

/** Miniatura do carrossel "Comece aqui", passando os slides. */
const Carousel: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = cv;
  const k = sp(frame, tl.card, {damping: 14, stiffness: 120, mass: 0.9});
  const cw = 660;
  const ch = 825;
  const swipe = tl.items.reduce((a, s) => a + prog(t, s, s + 0.55, easeInOut), 0);
  const idx = Math.min(SLIDES.length - 1, Math.round(swipe));
  return (
    <div
      style={{
        position: 'absolute',
        left: CX - cw / 2,
        top: 590,
        width: cw,
        height: ch,
        borderRadius: 36,
        overflow: 'hidden',
        background: P.cream,
        boxShadow: '0 30px 70px rgba(122,52,70,0.18), 0 0 0 3px rgba(198,164,106,0.55)',
        opacity: clamp01(k * 1.5),
        transform: `translateY(${(1 - k) * 160}px) rotate(${(1 - k) * -6 + Math.sin(t * 0.9) * 0.6}deg)`,
      }}
    >
      {SLIDES.map((s, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            inset: 0,
            transform: `translateX(${(i - swipe) * cw}px)`,
            background: i % 2 ? P.cream : P.blush,
            padding: '120px 60px 0',
            boxSizing: 'border-box',
          }}
        >
          <div style={{fontFamily: F.serif, fontSize: 78, lineHeight: 1.06, letterSpacing: '-0.015em', color: P.wine}}>{s}</div>
        </div>
      ))}
      <div
        style={{
          position: 'absolute',
          top: 30,
          right: 30,
          padding: '6px 16px',
          borderRadius: 20,
          background: 'rgba(122,52,70,0.75)',
          color: P.white,
          fontFamily: F.sans,
          fontSize: 24,
          fontWeight: 600,
        }}
      >
        {SLIDE_NO[idx]}/7
      </div>
      <div style={{position: 'absolute', bottom: 40, left: 56}}>
        <span style={{fontFamily: F.serif, fontSize: 38, color: P.wine}}>
          Cara de <i>Rica</i>
        </span>
      </div>
      <div style={{position: 'absolute', bottom: 52, right: 56, display: 'flex', gap: 8}}>
        {SLIDES.map((_, i) => (
          <div
            key={i}
            style={{
              width: 12,
              height: 12,
              borderRadius: 6,
              background: i === idx ? P.roseDeep : 'rgba(201,130,126,0.35)',
            }}
          />
        ))}
      </div>
    </div>
  );
};

const Convite: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = cv;
  return (
    <>
      <div style={{position: 'absolute', top: 300, left: PAD, right: PAD, textAlign: 'center'}}>
        <div style={{opacity: rise(t, tl.label, 0.5)}}>
          <Label color={P.goldDeep}>Comece aqui · 7 slides</Label>
        </div>
        <div style={{marginTop: 24}}>
          <Mask k={rise(t, tl.title, 0.85)}>
            <Serif size={130}>
              Post novo <i style={{color: P.roseDeep}}>no feed</i>
            </Serif>
          </Mask>
        </div>
      </div>
      <Carousel t={t} frame={frame} />
      <div style={{position: 'absolute', top: 1480, width: W, textAlign: 'center'}}>
        <Mask k={rise(t, tl.footer)}>
          <Serif size={84}>
            Veja no feed e <i style={{color: P.roseDeep}}>salve.</i>
          </Serif>
        </Mask>
        <div style={{marginTop: 18, opacity: rise(t, tl.footer + 0.3)}}>
          <span style={{fontFamily: F.sans, fontSize: 36, color: P.wineDim, fontWeight: 500}}>
            Fixado no topo do perfil
          </span>
        </div>
      </div>
    </>
  );
};

/** Círculo rosé da marca com o anel tracejado; as ondas saem dele. */
const Medal: React.FC<{t: number; frame: number; at: number; y: number; r: number; ripples: number[]; children?: React.ReactNode}> = ({
  t,
  frame,
  at,
  y,
  r,
  ripples,
  children,
}) => {
  const k = sp(frame, at, {damping: 15, stiffness: 140});
  const rr = (r + 4 * Math.sin(t * 1.6)) * lerp(0.7, 1, k);
  return (
    <>
      <Ripples t={t} x={CX} y={y} r0={rr} times={ripples} />
      <svg width={W} height={1920} style={{position: 'absolute', inset: 0}}>
        <circle cx={CX} cy={y} r={rr} fill={P.blush} opacity={k} />
        <circle
          cx={CX}
          cy={y}
          r={rr + 18}
          fill="none"
          stroke={P.gold}
          strokeWidth={2.5}
          strokeDasharray="2 14"
          strokeLinecap="round"
          opacity={0.9 * k}
          transform={`rotate(${t * 6} ${CX} ${y})`}
        />
        <g transform={`translate(${CX} ${y}) scale(${k})`} opacity={k}>
          {children}
        </g>
      </svg>
    </>
  );
};

const Lines: React.FC<{t: number; at: number; top: number; size: number; lines: React.ReactNode[]}> = ({t, at, top, size, lines}) => (
  <div style={{position: 'absolute', top, width: W, textAlign: 'center'}}>
    {lines.map((l, j) => (
      <div key={j}>
        <Mask k={rise(t, at + j * 0.12)}>
          <Serif size={size}>{l}</Serif>
        </Mask>
      </div>
    ))}
  </div>
);

const Note: React.FC<{t: number; at: number; top: number; children: React.ReactNode}> = ({t, at, top, children}) => (
  <div style={{position: 'absolute', top, width: W, textAlign: 'center', opacity: rise(t, at), transform: `translateY(${(1 - rise(t, at)) * 16}px)`}}>
    <span style={{fontFamily: F.sans, fontSize: 38, color: P.wineDim, fontWeight: 500}}>{children}</span>
  </div>
);

const Rose: React.FC<{children: React.ReactNode}> = ({children}) => <i style={{color: P.roseDeep}}>{children}</i>;

const Enquete: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = en;
  return (
    <>
      <Medal t={t} frame={frame} at={tl.circle} y={570} r={170} ripples={tl.ripples}>
        <g transform="scale(1.1)">
          <HotDrop t={t} fix={0} />
        </g>
      </Medal>
      <div style={{position: 'absolute', top: 800, width: W, textAlign: 'center', opacity: rise(t, tl.label, 0.5)}}>
        <Label color={P.goldDeep}>Enquete</Label>
      </div>
      <Lines t={t} at={tl.title} top={860} size={116} lines={['Água bem quente', 'deixa a pele', <Rose key="r">mais limpa?</Rose>]} />
      <Note t={t} at={tl.footer} top={1540}>
        Resposta amanhã, no Mito ou Verdade.
      </Note>
    </>
  );
};

const Aviso: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = av;
  return (
    <>
      <div style={{position: 'absolute', top: 330, width: W, textAlign: 'center', opacity: rise(t, tl.label, 0.5)}}>
        <Label color={P.goldDeep} style={{fontSize: 38}}>
          Amanhã · 12h
        </Label>
      </div>
      <Medal t={t} frame={frame} at={tl.circle} y={860} r={370} ripples={tl.ripples} />
      <div style={{position: 'absolute', top: 690, width: W, textAlign: 'center'}}>
        <Mask k={rise(t, tl.title, 0.9)}>
          <Serif size={156}>Mito ou</Serif>
        </Mask>
        <br />
        <Mask k={rise(t, tl.title + 0.12, 0.9)}>
          <Serif size={180} italic color={P.roseDeep}>
            verdade?
          </Serif>
        </Mask>
      </div>
      <div style={{position: 'absolute', top: 1330, width: W, display: 'flex', justifyContent: 'center', gap: 26}}>
        {tl.items.map((at, i) => {
          const k = sp(frame, at, {damping: 10, stiffness: 220, mass: 0.7});
          return (
            <div
              key={i}
              style={{
                width: 130,
                height: 150,
                borderRadius: 28,
                background: P.white,
                boxShadow: `inset 0 0 0 3px ${P.rose}, 0 14px 30px rgba(122,52,70,0.10)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${k}) rotate(${(i - 1.5) * 4 * k}deg)`,
              }}
            >
              <Serif size={96} italic color={P.roseDeep}>
                ?
              </Serif>
            </div>
          );
        })}
      </div>
      <Note t={t} at={tl.footer} top={1545}>
        4 afirmações, 3 segundos para cada.
      </Note>
    </>
  );
};

/** Miniatura do Reel: a primeira afirmação com a contagem, sem revelar a resposta. */
const ReelCard: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = cr;
  const k = sp(frame, tl.card, {damping: 14, stiffness: 120, mass: 0.9});
  const cw = 470;
  const ch = 836;
  const left = clamp01((t - tl.count) / 3);
  const n = t < tl.count ? null : t < tl.count + 3 ? 3 - Math.floor(t - tl.count) : '?';
  const pop = sp(frame, t < tl.count ? tl.count : tl.count + Math.min(3, Math.floor(t - tl.count)), {damping: 9, stiffness: 220});
  const C = 2 * Math.PI * 104;
  return (
    <div
      style={{
        position: 'absolute',
        left: CX - cw / 2,
        top: 560,
        width: cw,
        height: ch,
        borderRadius: 36,
        overflow: 'hidden',
        background: P.cream,
        boxShadow: '0 30px 70px rgba(122,52,70,0.18), 0 0 0 3px rgba(198,164,106,0.55)',
        opacity: clamp01(k * 1.5),
        transform: `translateY(${(1 - k) * 160}px) rotate(${(1 - k) * -6 + Math.sin(t * 0.9) * 0.6}deg)`,
      }}
    >
      <div style={{position: 'absolute', top: 70, width: cw, textAlign: 'center'}}>
        <Label color={P.goldDeep} style={{fontSize: 18}}>
          Afirmação 1 de 4
        </Label>
      </div>
      <svg width={cw} height={ch} style={{position: 'absolute', inset: 0}}>
        <circle cx={cw / 2} cy={270} r={92} fill={P.blush} />
        {n !== null && n !== '?' && (
          <circle
            cx={cw / 2}
            cy={270}
            r={104}
            fill="none"
            stroke={P.gold}
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * left}
            transform={`rotate(-90 ${cw / 2} 270)`}
          />
        )}
        <g transform={`translate(${cw / 2} 270) scale(${n === null ? 1 : lerp(0.6, 1, pop)})`}>
          <text
            y={40}
            textAnchor="middle"
            fontFamily={F.serif}
            fontStyle={n === null || n === '?' ? 'italic' : 'normal'}
            fontSize={120}
            fill={n === null || n === '?' ? P.roseDeep : P.wine}
          >
            {n === null ? '?' : n}
          </text>
        </g>
      </svg>
      <div style={{position: 'absolute', top: 420, width: cw, textAlign: 'center'}}>
        <Label color={P.roseDeep} style={{fontSize: 16}}>
          Mito ou verdade?
        </Label>
        <div style={{marginTop: 12, fontFamily: F.serif, fontSize: 50, lineHeight: 1.04, color: P.wine}}>
          Pele oleosa
          <br />
          não precisa de
          <br />
          hidratante.
        </div>
      </div>
      <div style={{position: 'absolute', bottom: 40, width: cw, textAlign: 'center'}}>
        <span style={{fontFamily: F.serif, fontSize: 32, color: P.wine}}>
          Cara de <i>Rica</i>
        </span>
      </div>
    </div>
  );
};

const ConviteReel: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = cr;
  return (
    <>
      <Ripples t={t} x={CX} y={980} r0={360} times={tl.ripples} />
      <div style={{position: 'absolute', top: 300, left: PAD, right: PAD, textAlign: 'center'}}>
        <div style={{opacity: rise(t, tl.label, 0.5)}}>
          <Label color={P.goldDeep}>Saiu no feed · Reel</Label>
        </div>
        <div style={{marginTop: 24}}>
          <Mask k={rise(t, tl.title, 0.85)}>
            <Serif size={124}>
              Mito ou <i style={{color: P.roseDeep}}>verdade?</i>
            </Serif>
          </Mask>
        </div>
      </div>
      <ReelCard t={t} frame={frame} />
      <div style={{position: 'absolute', top: 1450, width: W, textAlign: 'center'}}>
        <Mask k={rise(t, tl.footer)}>
          <Serif size={84}>
            Quantas você <i style={{color: P.roseDeep}}>acerta?</i>
          </Serif>
        </Mask>
        <div style={{marginTop: 18, opacity: rise(t, tl.footer + 0.3)}}>
          <Label color={P.sageDeep} style={{fontSize: 32}}>
            Veja no feed{' '}
            <span style={{display: 'inline-block', transform: `translateX(${Math.max(0, Math.sin(t * 5)) * 10}px)`}}>→</span>
          </Label>
        </div>
      </div>
    </>
  );
};

const DicaSabado: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = dc;
  const fix = prog(t, tl.fix, tl.fix + 1.2, easeInOut);
  return (
    <>
      <div style={{position: 'absolute', top: 300, width: W, textAlign: 'center', opacity: rise(t, tl.label, 0.5)}}>
        <Label color={P.goldDeep}>Sábado de skincare</Label>
      </div>
      <Medal t={t} frame={frame} at={tl.circle} y={620} r={190} ripples={tl.ripples}>
        <g transform="scale(1.2)">
          <Moon t={t} fix={fix} />
        </g>
      </Medal>
      <Lines t={t} at={tl.title} top={900} size={124} lines={['Antes de dormir,', <Rose key="r">limpe o rosto.</Rose>]} />
      <div style={{position: 'absolute', top: 1210, width: W, textAlign: 'center', opacity: rise(t, tl.sub)}}>
        <div style={{fontFamily: F.sans, fontSize: 42, lineHeight: 1.35, color: P.wine, fontWeight: 500}}>
          Mesmo cansada: maquiagem e oleosidade
          <br />
          não devem passar a noite na pele.
        </div>
      </div>
    </>
  );
};

const CaixinhaBody: React.FC<{t: number; frame: number; tl: typeof cx; label: string; lines: React.ReactNode[]}> = ({
  t,
  frame,
  tl,
  label,
  lines,
}) => (
  <>
    <div style={{position: 'absolute', top: 300, width: W, textAlign: 'center', opacity: rise(t, tl.label, 0.5)}}>
      <Label color={P.goldDeep}>{label}</Label>
    </div>
    <Medal t={t} frame={frame} at={tl.circle} y={560} r={150} ripples={tl.ripples}>
      <text y={70} textAnchor="middle" fontFamily={F.serif} fontStyle="italic" fontSize={220} fill={P.roseDeep}>
        ?
      </text>
    </Medal>
    <Lines t={t} at={tl.title} top={780} size={116} lines={lines} />
    <Note t={t} at={tl.footer} top={1545}>
      Sua dúvida pode virar o próximo post.
    </Note>
  </>
);

const Caixinha: React.FC<{t: number; frame: number}> = (p) => (
  <CaixinhaBody {...p} tl={cx} label="Domingo de skincare" lines={['O que você quer', <Rose key="r">aprender</Rose>, 'esta semana?']} />
);

// Terça 08/12, 14:00: caixinha do modelo de terça.
const Caixinha0812: React.FC<{t: number; frame: number}> = (p) => (
  <CaixinhaBody {...p} tl={cx8} label="Caixinha" lines={['Qual é a sua', <Rose key="r">dúvida</Rose>, 'de skincare?']} />
);

// Semana 1, modelo de Stories por dia: segunda 09:00 enquete e 20:00 Reel no ar; quarta 09:00 quiz e 20:00 Reel no ar.

const Enquete0712: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = e7;
  return (
    <>
      <Medal t={t} frame={frame} at={tl.circle} y={570} r={170} ripples={tl.ripples}>
        <g transform="scale(1.1)">
          <Moon t={t} fix={0} />
        </g>
      </Medal>
      <div style={{position: 'absolute', top: 800, width: W, textAlign: 'center', opacity: rise(t, tl.label, 0.5)}}>
        <Label color={P.goldDeep}>Enquete</Label>
      </div>
      <Lines t={t} at={tl.title} top={860} size={116} lines={['Você lava o rosto', 'antes de', <Rose key="r">dormir?</Rose>]} />
      <Note t={t} at={tl.footer} top={1540}>
        Hoje às 19h: 3 erros ao lavar o rosto.
      </Note>
    </>
  );
};

/** Miniatura de um Reel já no feed: capa com o ícone e o título. */
const FeedCard: React.FC<{t: number; frame: number; at: number; icon: React.ReactNode; title: React.ReactNode}> = ({
  t,
  frame,
  at,
  icon,
  title,
}) => {
  const k = sp(frame, at, {damping: 14, stiffness: 120, mass: 0.9});
  const cw = 470;
  const ch = 836;
  return (
    <div
      style={{
        position: 'absolute',
        left: CX - cw / 2,
        top: 560,
        width: cw,
        height: ch,
        borderRadius: 36,
        overflow: 'hidden',
        background: P.cream,
        boxShadow: '0 30px 70px rgba(122,52,70,0.18), 0 0 0 3px rgba(198,164,106,0.55)',
        opacity: clamp01(k * 1.5),
        transform: `translateY(${(1 - k) * 160}px) rotate(${(1 - k) * -6 + Math.sin(t * 0.9) * 0.6}deg)`,
      }}
    >
      <svg width={cw} height={ch} style={{position: 'absolute', inset: 0}}>
        <circle cx={cw / 2} cy={250} r={120} fill={P.blush} />
        <circle cx={cw / 2} cy={250} r={132} fill="none" stroke={P.gold} strokeWidth={2} strokeDasharray="2 10" strokeLinecap="round" />
        <g transform={`translate(${cw / 2} 250) scale(0.85)`}>{icon}</g>
      </svg>
      <div style={{position: 'absolute', top: 430, width: cw, textAlign: 'center', fontFamily: F.serif, fontSize: 70, lineHeight: 1.02, color: P.wine}}>
        {title}
      </div>
      <div style={{position: 'absolute', bottom: 40, width: cw, textAlign: 'center'}}>
        <span style={{fontFamily: F.serif, fontSize: 32, color: P.wine}}>
          Cara de <i>Rica</i>
        </span>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 26,
          right: 26,
          width: 54,
          height: 54,
          borderRadius: 27,
          background: 'rgba(122,52,70,0.75)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg width={22} height={24} viewBox="0 0 22 24">
          <path d="M 3 2 L 20 12 L 3 22 Z" fill={P.white} />
        </svg>
      </div>
    </div>
  );
};

const Aviso0712: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = a7;
  return (
    <>
      <Ripples t={t} x={CX} y={980} r0={360} times={tl.ripples} />
      <div style={{position: 'absolute', top: 300, left: PAD, right: PAD, textAlign: 'center'}}>
        <div style={{opacity: rise(t, tl.label, 0.5)}}>
          <Label color={P.goldDeep}>Reel novo no feed</Label>
        </div>
        <div style={{marginTop: 24}}>
          <Mask k={rise(t, tl.title, 0.85)}>
            <Serif size={120}>
              Já está <i style={{color: P.roseDeep}}>no ar</i>
            </Serif>
          </Mask>
        </div>
      </div>
      <FeedCard
        t={t}
        frame={frame}
        at={tl.card}
        icon={<HotDrop t={t} fix={0} />}
        title={
          <>
            Você lava
            <br />o rosto
            <br />
            <i style={{color: P.roseDeep}}>errado?</i>
          </>
        }
      />
      <div style={{position: 'absolute', top: 1450, width: W, textAlign: 'center'}}>
        <Mask k={rise(t, tl.footer)}>
          <Serif size={80}>
            Qual erro você <i style={{color: P.roseDeep}}>fazia?</i>
          </Serif>
        </Mask>
        <div style={{marginTop: 18, opacity: rise(t, tl.footer + 0.3)}}>
          <Label color={P.sageDeep} style={{fontSize: 32}}>
            Veja no feed{' '}
            <span style={{display: 'inline-block', transform: `translateX(${Math.max(0, Math.sin(t * 5)) * 10}px)`}}>→</span>
          </Label>
        </div>
      </div>
    </>
  );
};

// Bastidor 14h: "print do processo". Quadros reais do Reel 1 (renderizados do CaraDeRicaReel1) numa janela de editor,
// com a régua de tempo do Reel e as marcas de cada erro.
const SHOTS = [5, 9, 13];
const Bastidor0712: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = b7;
  const k = sp(frame, tl.card, {damping: 14, stiffness: 120, mass: 0.9});
  const cw = 900;
  const ch = 760;
  const tw = 252;
  const th = 448;
  const gap = (cw - 3 * tw) / 4;
  const ruler = rise(t, tl.line, 1.0);
  const dur = r1.duration;
  const head = lerp(SHOTS[0], dur - 2, clamp01((t - tl.line - 0.4) / 4.2));
  const beats = [r1.hook.title, ...r1.errors.map((e) => e.enter), r1.save.pop, r1.end.logo];
  const rx = (s: number) => gap + (s / dur) * (cw - 2 * gap);
  return (
    <>
      <div style={{position: 'absolute', top: 250, width: W, textAlign: 'center', opacity: rise(t, tl.label, 0.5)}}>
        <Label color={P.goldDeep}>Bastidor</Label>
      </div>
      <Lines t={t} at={tl.title} top={310} size={104} lines={['O Reel de hoje,', <Rose key="r">quadro a quadro</Rose>]} />
      <div
        style={{
          position: 'absolute',
          left: CX - cw / 2,
          top: 600,
          width: cw,
          height: ch,
          borderRadius: 28,
          overflow: 'hidden',
          background: P.white,
          boxShadow: '0 30px 70px rgba(122,52,70,0.18), 0 0 0 3px rgba(198,164,106,0.55)',
          opacity: clamp01(k * 1.5),
          transform: `translateY(${(1 - k) * 160}px) rotate(${(1 - k) * -5 + Math.sin(t * 0.9) * 0.5}deg)`,
        }}
      >
        <div style={{height: 64, background: P.creamDeep, display: 'flex', alignItems: 'center', padding: '0 26px', gap: 12}}>
          {[P.rose, P.gold, P.sage].map((c) => (
            <div key={c} style={{width: 18, height: 18, borderRadius: 9, background: c}} />
          ))}
          <span style={{marginLeft: 18, fontFamily: F.sans, fontSize: 24, fontWeight: 500, color: P.wineDim}}>reel-1.mp4</span>
        </div>
        {SHOTS.map((s, i) => {
          const a = rise(t, tl.items[i], 0.6);
          const on = clamp01((1.6 - Math.abs(head - s)) / 0.6) * clamp01((t - tl.line - 0.3) * 3);
          return (
            <div
              key={s}
              style={{
                position: 'absolute',
                left: gap + i * (tw + gap),
                top: 100,
                width: tw,
                height: th,
                borderRadius: 14,
                overflow: 'hidden',
                opacity: a,
                transform: `translateY(${(1 - a) * 30}px)`,
                boxShadow: `0 0 0 2px rgba(198,164,106,0.5), 0 0 0 ${on * 5}px ${P.roseDeep}`,
              }}
            >
              <Img src={staticFile(`caradericaskincare-bastidor-0712/reel1-${s}s.jpg`)} style={{width: tw, height: th, objectFit: 'cover'}} />
            </div>
          );
        })}
        <svg width={cw} height={ch} style={{position: 'absolute', inset: 0}}>
          <line x1={gap} x2={gap + (cw - 2 * gap) * ruler} y1={640} y2={640} stroke={P.creamDeep} strokeWidth={10} strokeLinecap="round" />
          {beats.map((b) => (
            <circle key={b} cx={rx(b)} cy={640} r={7} fill={P.gold} opacity={ruler > 0 ? clamp01((ruler - b / dur) * 8 + 0.01) : 0} />
          ))}
          <g opacity={clamp01((t - tl.line - 0.3) * 3)}>
            <line x1={rx(head)} x2={rx(head)} y1={604} y2={676} stroke={P.roseDeep} strokeWidth={4} strokeLinecap="round" />
            <circle cx={rx(head)} cy={604} r={9} fill={P.roseDeep} />
          </g>
          <text x={gap} y={712} fontFamily={F.sans} fontSize={22} fill={P.wineDim}>
            0:00
          </text>
          <text x={cw - gap} y={712} textAnchor="end" fontFamily={F.sans} fontSize={22} fill={P.wineDim}>
            0:{String(dur).padStart(2, '0')}
          </text>
        </svg>
      </div>
      <Note t={t} at={tl.footer} top={1430}>
        3 erros em 19 segundos.
      </Note>
      <div style={{position: 'absolute', top: 1500, width: W, textAlign: 'center'}}>
        <Mask k={rise(t, tl.footer + 0.2)}>
          <Serif size={84}>
            Hoje às <Rose>19h</Rose> no feed.
          </Serif>
        </Mask>
      </div>
    </>
  );
};

const Quiz0912: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = q9;
  return (
    <>
      <Medal t={t} frame={frame} at={tl.circle} y={570} r={170} ripples={tl.ripples}>
        <g transform="scale(0.95)">
          <Sun t={t} />
        </g>
      </Medal>
      <div style={{position: 'absolute', top: 800, width: W, textAlign: 'center', opacity: rise(t, tl.label, 0.5)}}>
        <Label color={P.goldDeep}>Quiz</Label>
      </div>
      <Lines t={t} at={tl.title} top={860} size={116} lines={['De manhã, qual', 'passo vem', <Rose key="r">por último?</Rose>]} />
      <Note t={t} at={tl.footer} top={1540}>
        Resposta hoje às 19h, no Reel.
      </Note>
    </>
  );
};

// Bastidor 09/12 14h: as 4 cenas do Reel 2 entram como cartões de storyboard e cada uma recebe o selo de escolhida.
const SCENES: {name: string; icon: (t: number) => React.ReactNode}[] = [
  {
    name: 'POV',
    icon: () => (
      <>
        <rect x={-74} y={-34} width={148} height={68} rx={34} fill={P.wine} />
        <text y={14} textAnchor="middle" fill={P.white} style={{fontFamily: F.sans, fontWeight: 700, fontSize: 38, letterSpacing: '0.12em'}}>
          POV
        </text>
      </>
    ),
  },
  {name: 'Manhã', icon: (t) => <g transform="scale(0.62)"><Sun t={t} /></g>},
  {name: 'Noite', icon: (t) => <g transform="scale(0.7)"><Moon t={t} fix={1} /></g>},
  {name: 'Regra de ouro', icon: () => <g transform="translate(0 8) scale(0.9)"><Bottle fill={1} /></g>},
];

const Bastidor0912: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = b9;
  const cw = 380;
  const ch = 400;
  const gap = 40;
  const left = CX - cw - gap / 2;
  const top = 650;
  return (
    <>
      <Ripples t={t} x={CX} y={top + ch + gap / 2} r0={300} times={tl.ripples} />
      <div style={{position: 'absolute', top: 300, width: W, textAlign: 'center', opacity: rise(t, tl.label, 0.5)}}>
        <Label color={P.goldDeep}>Bastidores</Label>
      </div>
      <Lines t={t} at={tl.title} top={370} size={112} lines={['Escolhendo', <Rose key="r">as cenas</Rose>]} />
      {SCENES.map((s, i) => {
        const k = sp(frame, tl.items[i], {damping: 14, stiffness: 130});
        const c = sp(frame, tl.checks[i], {damping: 11, stiffness: 180});
        const x = left + (i % 2) * (cw + gap);
        const y = top + Math.floor(i / 2) * (ch + gap);
        return (
          <div
            key={s.name}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: cw,
              height: ch,
              borderRadius: 36,
              background: P.white,
              boxShadow: '0 22px 50px rgba(122,52,70,0.12), 0 0 0 3px rgba(198,164,106,0.5)',
              opacity: clamp01(k * 1.5),
              transform: `translateY(${(1 - k) * 90}px) rotate(${(1 - k) * (i % 2 ? 5 : -5) + Math.sin(t * 0.9 + i) * 0.5}deg)`,
            }}
          >
            <div style={{position: 'absolute', top: 26, left: 30}}>
              <Label color={P.wineDim} style={{fontSize: 24, letterSpacing: '0.18em'}}>
                Cena {i + 1}
              </Label>
            </div>
            <svg width={cw} height={ch} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
              <circle cx={cw / 2} cy={188} r={104} fill={P.blush} />
              <g transform={`translate(${cw / 2} 188)`}>{s.icon(t)}</g>
              <g transform={`translate(${cw - 34} 34)`}>
                <Check k={c} />
              </g>
            </svg>
            <div style={{position: 'absolute', top: 318, width: cw, textAlign: 'center'}}>
              <Serif size={52}>{s.name}</Serif>
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', top: 1560, width: W, textAlign: 'center'}}>
        <Mask k={rise(t, tl.footer)}>
          <Serif size={80}>
            O Reel sai <Rose>hoje às 19h.</Rose>
          </Serif>
        </Mask>
      </div>
    </>
  );
};

const Aviso0912: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = a9;
  return (
    <>
      <div style={{position: 'absolute', top: 300, width: W, textAlign: 'center', opacity: rise(t, tl.label, 0.5)}}>
        <Label color={P.goldDeep}>Reel novo no feed</Label>
      </div>
      <Lines t={t} at={tl.title} top={370} size={104} lines={['POV: a ordem', <Rose key="r">certa da rotina</Rose>]} />
      <Medal t={t} frame={frame} at={tl.circle} y={800} r={120} ripples={tl.ripples}>
        <g transform="translate(-58 0) scale(0.55)">
          <Sun t={t} />
        </g>
        <g transform="translate(62 6) scale(0.55)">
          <Moon t={t} fix={1} />
        </g>
      </Medal>
      <Lines
        t={t}
        at={tl.sub}
        top={990}
        size={96}
        lines={['Você sabia?', 'Um produto novo', <Rose key="r">por vez.</Rose>]}
      />
      <div style={{position: 'absolute', top: 1530, width: W, textAlign: 'center', opacity: rise(t, tl.footer + 0.3)}}>
        <Label color={P.sageDeep} style={{fontSize: 32}}>
          Veja o Reel no feed{' '}
          <span style={{display: 'inline-block', transform: `translateX(${Math.max(0, Math.sin(t * 5)) * 10}px)`}}>→</span>
        </Label>
      </div>
    </>
  );
};

// Quinta 10/12: 09:00 enquete que vira o dado do Post 3 (12/12); 14:00 duas dúvidas respondidas em animação curta.
const Enquete1012: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = e10;
  return (
    <>
      <Medal t={t} frame={frame} at={tl.circle} y={570} r={170} ripples={tl.ripples}>
        <g transform="translate(-70 0) scale(0.7)">
          <Sun t={t} />
        </g>
        <g transform="translate(74 6) scale(0.7)">
          <Moon t={t} fix={1} />
        </g>
      </Medal>
      <div style={{position: 'absolute', top: 800, width: W, textAlign: 'center', opacity: rise(t, tl.label, 0.5)}}>
        <Label color={P.goldDeep}>Enquete</Label>
      </div>
      <Lines t={t} at={tl.title} top={860} size={116} lines={['Você sabe a ordem', 'da sua', <Rose key="r">rotina?</Rose>]} />
      <Note t={t} at={tl.footer} top={1540}>
        Viu o Reel de quarta? Resultado no sábado.
      </Note>
    </>
  );
};

// As perguntas não vieram da caixinha (não houve respostas reais): o rótulo diz "dúvidas comuns", nunca "vocês perguntaram".
// A primeira retoma o Reel 2 (09/12, a ordem certa da rotina), já postado.
const QA: {q: string; a: React.ReactNode; note?: string}[] = [
  {
    q: 'Protetor vai antes ou depois do hidratante?',
    a: <>Depois. É o <Rose>último passo</Rose> da manhã.</>,
    note: 'Como no Reel de quarta: limpar, hidratar, protetor solar.',
  },
  {q: 'Pele oleosa pode usar protetor?', a: <>Pode e deve. Prefira textura em <Rose>gel ou toque seco.</Rose></>},
];

const Duvidas1012: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = d10;
  return (
    <>
      <div style={{position: 'absolute', top: 300, width: W, textAlign: 'center', opacity: rise(t, tl.label, 0.5)}}>
        <Label color={P.goldDeep}>Dúvidas comuns</Label>
      </div>
      {QA.map((x, i) => {
        const top = 420 + i * 580;
        const k = sp(frame, tl.items[i], {damping: 14, stiffness: 160});
        const ck = sp(frame, tl.checks[i], {damping: 10, stiffness: 220, mass: 0.7});
        return (
          <div key={i} style={{position: 'absolute', top, left: PAD, right: PAD}}>
            <div
              style={{
                padding: '34px 44px',
                borderRadius: '40px 40px 40px 10px',
                background: P.white,
                boxShadow: `inset 0 0 0 3px ${P.rose}, 0 18px 40px rgba(122,52,70,0.10)`,
                fontFamily: F.sans,
                fontWeight: 600,
                fontSize: 46,
                lineHeight: 1.25,
                color: P.wine,
                opacity: k,
                transform: `translateY(${(1 - k) * 30}px) scale(${lerp(0.92, 1, k)})`,
                transformOrigin: 'left bottom',
              }}
            >
              {x.q}
            </div>
            <div style={{display: 'flex', alignItems: 'flex-start', gap: 26, marginTop: 40}}>
              <svg width={76} height={76} viewBox="-38 -38 76 76" style={{flexShrink: 0, marginTop: 6}}>
                <Check k={ck} />
              </svg>
              <div>
                <Mask k={rise(t, tl.checks[i] + 0.05)}>
                  <Serif size={80}>{x.a}</Serif>
                </Mask>
                {x.note && (
                  <div
                    style={{
                      marginTop: 22,
                      fontFamily: F.sans,
                      fontWeight: 500,
                      fontSize: 34,
                      lineHeight: 1.3,
                      color: P.sageDeep,
                      opacity: rise(t, tl.checks[i] + 0.45),
                    }}
                  >
                    {x.note}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
      <Note t={t} at={tl.footer} top={1545}>
        Sua dúvida pode virar o próximo post.
      </Note>
    </>
  );
};

// 11/12: quiz novo 09h (não entrega respostas da parte 2), dica do teste 14h, "quantas você acertou?" 20h.
const Quiz1112: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = q11;
  return (
    <>
      <Medal t={t} frame={frame} at={tl.circle} y={570} r={170} ripples={tl.ripples}>
        <g transform="scale(1.05)">
          <Towel t={t} fix={0} />
        </g>
      </Medal>
      <div style={{position: 'absolute', top: 800, width: W, textAlign: 'center', opacity: rise(t, tl.label, 0.5)}}>
        <Label color={P.goldDeep}>Quiz</Label>
      </div>
      <Lines t={t} at={tl.title} top={860} size={116} lines={['Esfoliar todo dia', 'deixa a pele', <Rose key="r">mais lisa?</Rose>]} />
      <Note t={t} at={tl.footer} top={1540}>
        Mais mitos hoje às 12h, no Reel.
      </Note>
    </>
  );
};

const Dica1112: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = d11;
  const fix = prog(t, tl.fix, tl.fix + 1.2, easeInOut);
  return (
    <>
      <div style={{position: 'absolute', top: 300, width: W, textAlign: 'center', opacity: rise(t, tl.label, 0.5)}}>
        <Label color={P.goldDeep}>Dica</Label>
      </div>
      <Medal t={t} frame={frame} at={tl.circle} y={620} r={190} ripples={tl.ripples}>
        <g transform="scale(1.2)">
          <Patch t={t} fix={fix} />
        </g>
      </Medal>
      <Lines t={t} at={tl.title} top={900} size={124} lines={['Produto novo?', <Rose key="r">Teste antes.</Rose>]} />
      <div style={{position: 'absolute', top: 1210, width: W, textAlign: 'center', opacity: rise(t, tl.sub)}}>
        <div style={{fontFamily: F.sans, fontSize: 42, lineHeight: 1.35, color: P.wine, fontWeight: 500}}>
          Passe um pouco no antebraço ou atrás
          <br />
          da orelha e observe por 24 a 48 horas.
        </div>
      </div>
      <div style={{position: 'absolute', top: 1470, width: W, textAlign: 'center', opacity: rise(t, tl.footer)}}>
        <Label color={P.sageDeep} style={{fontSize: 32}}>
          Está no Reel de hoje{' '}
          <span style={{display: 'inline-block', transform: `translateX(${Math.max(0, Math.sin(t * 5)) * 10}px)`}}>→</span>
        </Label>
      </div>
    </>
  );
};

const Aviso1112: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = a11;
  return (
    <>
      <Ripples t={t} x={CX} y={980} r0={360} times={tl.ripples} />
      <div style={{position: 'absolute', top: 300, left: PAD, right: PAD, textAlign: 'center'}}>
        <div style={{opacity: rise(t, tl.label, 0.5)}}>
          <Label color={P.goldDeep}>Mito ou verdade · parte 2</Label>
        </div>
        <div style={{marginTop: 24}}>
          <Mask k={rise(t, tl.title, 0.85)}>
            <Serif size={110}>
              Quantas você <i style={{color: P.roseDeep}}>acertou?</i>
            </Serif>
          </Mask>
        </div>
      </div>
      <FeedCard
        t={t}
        frame={frame}
        at={tl.card}
        icon={
          <text y={78} textAnchor="middle" fontFamily={F.serif} fontStyle="italic" fontSize={230} fill={P.roseDeep}>
            ?
          </text>
        }
        title={
          <>
            Mito ou
            <br />
            <i style={{color: P.roseDeep}}>verdade?</i>
            <br />
            <span style={{fontSize: 44}}>parte 2</span>
          </>
        }
      />
      <div style={{position: 'absolute', top: 1450, width: W, textAlign: 'center'}}>
        <Mask k={rise(t, tl.footer)}>
          <Serif size={80}>
            Comente de <i style={{color: P.roseDeep}}>0 a 4</i>
          </Serif>
        </Mask>
        <div style={{marginTop: 18, opacity: rise(t, tl.footer + 0.3)}}>
          <Label color={P.sageDeep} style={{fontSize: 32}}>
            Veja no feed{' '}
            <span style={{display: 'inline-block', transform: `translateX(${Math.max(0, Math.sin(t * 5)) * 10}px)`}}>→</span>
          </Label>
        </div>
      </div>
    </>
  );
};

// 13/12 (era 12/12, calendário deslocado): enquete 09h "Qual passo você mais pula?" e dica 14h.
// A dica de 05/12 já disse "Antes de dormir, limpe o rosto"; esta fala de limpar mesmo cansada.
const Enquete1312: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = e13;
  return (
    <>
      <Medal t={t} frame={frame} at={tl.circle} y={570} r={170} ripples={tl.ripples}>
        <g transform="scale(1.05)">
          <Bottles t={t} fix={0} />
        </g>
      </Medal>
      <div style={{position: 'absolute', top: 800, width: W, textAlign: 'center', opacity: rise(t, tl.label, 0.5)}}>
        <Label color={P.goldDeep}>Enquete</Label>
      </div>
      <Lines t={t} at={tl.title} top={860} size={116} lines={['Qual passo', 'você mais', <Rose key="r">pula?</Rose>]} />
      <Note t={t} at={tl.footer} top={1540}>
        Às 14h, uma dica para não pular mais.
      </Note>
    </>
  );
};

const Dica1312: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = d13;
  const fix = prog(t, tl.fix, tl.fix + 1.2, easeInOut);
  return (
    <>
      <div style={{position: 'absolute', top: 300, width: W, textAlign: 'center', opacity: rise(t, tl.label, 0.5)}}>
        <Label color={P.goldDeep}>Dica</Label>
      </div>
      <Medal t={t} frame={frame} at={tl.circle} y={620} r={190} ripples={tl.ripples}>
        <g transform="scale(1.2)">
          <Moon t={t} fix={fix} />
        </g>
      </Medal>
      <Lines t={t} at={tl.title} top={900} size={124} lines={['Cansada?', <Rose key="r">Limpe mesmo assim.</Rose>]} />
      <div style={{position: 'absolute', top: 1210, width: W, textAlign: 'center', opacity: rise(t, tl.sub)}}>
        <div style={{fontFamily: F.sans, fontSize: 42, lineHeight: 1.35, color: P.wine, fontWeight: 500}}>
          Um minuto antes de dormir: limpador
          <br />
          suave, água morna e pronto.
        </div>
      </div>
      <div style={{position: 'absolute', top: 1450, width: W, textAlign: 'center'}}>
        <Mask k={rise(t, tl.footer)}>
          <Serif size={70} italic color={P.roseDeep}>
            Envie para quem precisa ouvir isso.
          </Serif>
        </Mask>
      </div>
    </>
  );
};

// 14/12 20h (era 13/12 20h, calendário deslocado): enquete tipo de pele, prepara o Reel 4 de 15/12 19h.
// Opções da figurinha: Oleosa, Seca, Mista, Não sei.
const Enquete1412: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = e14;
  return (
    <>
      <Medal t={t} frame={frame} at={tl.circle} y={570} r={170} ripples={tl.ripples}>
        <g transform="scale(1.1)">
          <Face t={t} />
        </g>
      </Medal>
      <div style={{position: 'absolute', top: 800, width: W, textAlign: 'center', opacity: rise(t, tl.label, 0.5)}}>
        <Label color={P.goldDeep}>Enquete</Label>
      </div>
      <Lines t={t} at={tl.title} top={860} size={116} lines={['Qual é o seu', 'tipo de', <Rose key="r">pele?</Rose>]} />
      <Note t={t} at={tl.footer} top={1540}>
        Amanhã às 19h: quiz do tipo de pele.
      </Note>
    </>
  );
};

// 15/12 20h (era 14/12 20h, calendário deslocado): aviso do Reel 4 no ar, pede A, B ou C também nos Stories.
const Aviso1512: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = a15;
  return (
    <>
      <Ripples t={t} x={CX} y={980} r0={360} times={tl.ripples} />
      <div style={{position: 'absolute', top: 300, left: PAD, right: PAD, textAlign: 'center'}}>
        <div style={{opacity: rise(t, tl.label, 0.5)}}>
          <Label color={P.goldDeep}>Quiz do tipo de pele</Label>
        </div>
        <div style={{marginTop: 24}}>
          <Mask k={rise(t, tl.title, 0.85)}>
            <Serif size={120}>
              Já está <i style={{color: P.roseDeep}}>no ar</i>
            </Serif>
          </Mask>
        </div>
      </div>
      <FeedCard
        t={t}
        frame={frame}
        at={tl.card}
        icon={<Face t={t} />}
        title={
          <>
            Qual é o seu
            <br />
            tipo de
            <br />
            <i style={{color: P.roseDeep}}>pele?</i>
          </>
        }
      />
      <div style={{position: 'absolute', top: 1450, width: W, textAlign: 'center'}}>
        <Mask k={rise(t, tl.footer)}>
          <Serif size={80}>
            Você é <i style={{color: P.roseDeep}}>A, B ou C?</i>
          </Serif>
        </Mask>
        <div style={{marginTop: 18, opacity: rise(t, tl.footer + 0.3)}}>
          <Label color={P.sageDeep} style={{fontSize: 32}}>
            Responda no Reel do feed{' '}
            <span style={{display: 'inline-block', transform: `translateX(${Math.max(0, Math.sin(t * 5)) * 10}px)`}}>→</span>
          </Label>
        </div>
      </div>
    </>
  );
};

// 17/12 20h: contagem regressiva até o início do verão (21/12, data fixa do plano). Faltam 4 dias; chama o Post 5 de amanhã 12h.
const Contagem1712: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const tl = c17;
  return (
    <>
      <Medal t={t} frame={frame} at={tl.circle} y={570} r={170} ripples={tl.ripples}>
        <g transform="scale(0.95)">
          <Sun t={t} />
        </g>
      </Medal>
      <div style={{position: 'absolute', top: 800, width: W, textAlign: 'center', opacity: rise(t, tl.label, 0.5)}}>
        <Label color={P.goldDeep}>Contagem regressiva</Label>
      </div>
      <Lines t={t} at={tl.title} top={860} size={116} lines={['Faltam', <Rose key="r">4 dias</Rose>, 'para o verão.']} />
      <Note t={t} at={tl.footer} top={1540}>
        O verão começa em 21/12.
      </Note>
    </>
  );
};

const BODIES: Record<LancKind, React.FC<{t: number; frame: number}>> = {
  apresentacao: Apresentacao,
  convite: Convite,
  'enquete-0312': Enquete,
  'aviso-0312': Aviso,
  'convite-0412': ConviteReel,
  'dica-0512': DicaSabado,
  'caixinha-0612': Caixinha,
  'enquete-0712': Enquete0712,
  'bastidor-0712': Bastidor0712,
  'aviso-0712': Aviso0712,
  'quiz-0912': Quiz0912,
  'bastidor-0912': Bastidor0912,
  'aviso-0912': Aviso0912,
  'caixinha-0812': Caixinha0812,
  'enquete-1012': Enquete1012,
  'duvidas-1012': Duvidas1012,
  'quiz-1112': Quiz1112,
  'dica-1112': Dica1112,
  'aviso-1112': Aviso1112,
  'enquete-1312': Enquete1312,
  'dica-1312': Dica1312,
  'enquete-1412': Enquete1412,
  'aviso-1512': Aviso1512,
  'contagem-1712': Contagem1712,
};

export const StoryLancamento: React.FC<{kind: LancKind}> = ({kind}) => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const Body = BODIES[kind];
  return (
    <AbsoluteFill style={{background: P.cream}}>
      <Backdrop t={t + (kind === 'apresentacao' ? 0 : 11)} />
      <Body t={t} frame={frame} />
      <Grain frame={frame} opacity={0.07} />
    </AbsoluteFill>
  );
};
