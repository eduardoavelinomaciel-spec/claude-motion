import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {clamp01, easeIn, easeInOut, easeOut, lerp, prog, sp} from '../lib';
import {Grain} from '../components/primitives';
import {useFonts} from '../components/useFonts';
import {Bookmark, Check, HotDrop, Moon, Towel} from './Icons';
import {Backdrop, Frame, Label, Monogram, RuledLabel, Sparkle} from './brand';
import {F, FPS, H, P, SERIF_WEIGHT, TL, W} from './theme';

// Reel 1 "Você lava o rosto errado?" — plano Cara de Rica Skincare, semana 1. Identidade v2.

const ERRORS = [
  {err: ['Água muito quente.'], fix: ['Água morna', 'resseca menos.'], Icon: HotDrop},
  {err: ['Esfregar com força', 'ou toalha áspera.'], fix: ['Seque com', 'batidinhas leves.'], Icon: Towel},
  {err: ['Pular a limpeza', 'à noite.'], fix: ['Limpe antes de', 'dormir, sempre.'], Icon: Moon},
];
const ROMAN = ['I', 'II', 'III'];

const CX = W / 2;
const ICON_Y = 660;
const ICON_R = 190;
const COUNT_Y = 250;
const ERR_Y = 940;
const FIX_Y = 1250;

/** Texto que surge com foco: sobe 26 px, desfoca de 10 px a 0. */
const Reveal: React.FC<{k: number; out?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({
  k,
  out = 0,
  children,
  style,
}) => (
  <div
    style={{
      opacity: k * (1 - out),
      transform: `translateY(${(1 - k) * 26 - out * 30}px)`,
      filter: `blur(${(1 - k) * 10 + out * 6}px)`,
      ...style,
    }}
  >
    {children}
  </div>
);

const serif = (size: number, color: string, italic = false): React.CSSProperties => ({
  fontFamily: F.serif,
  fontWeight: SERIF_WEIGHT,
  fontStyle: italic ? 'italic' : 'normal',
  fontSize: size,
  lineHeight: 1.0,
  letterSpacing: '-0.01em',
  color,
});

/** Medalhão: aro de relógio em fio dourado com marcações, girando devagar. */
const Medallion: React.FC<{cx: number; cy: number; r: number; t: number; fillK: number; wine: number}> = ({
  cx,
  cy,
  r,
  t,
  fillK,
  wine,
}) => (
  <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
    <defs>
      <radialGradient id="medal" cx="50%" cy="42%" r="60%">
        <stop offset="0%" stopColor={P.white} />
        <stop offset="100%" stopColor={P.blush} />
      </radialGradient>
    </defs>
    <circle cx={cx} cy={cy} r={r} fill={wine > 0 ? P.wine : 'url(#medal)'} opacity={fillK} />
    <g opacity={1 - wine}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={P.gold} strokeWidth={2} />
      <circle cx={cx} cy={cy} r={r + 22} fill="none" stroke={P.gold} strokeWidth={1} opacity={0.8} />
      <g transform={`rotate(${t * 4} ${cx} ${cy})`}>
        {Array.from({length: 60}, (_, i) => {
          const long = i % 5 === 0;
          const a = (i / 60) * Math.PI * 2;
          const r0 = r + 8;
          const r1 = r + (long ? 20 : 14);
          return (
            <line
              key={i}
              x1={cx + Math.cos(a) * r0}
              y1={cy + Math.sin(a) * r0}
              x2={cx + Math.cos(a) * r1}
              y2={cy + Math.sin(a) * r1}
              stroke={P.gold}
              strokeWidth={long ? 2 : 1}
              opacity={long ? 0.95 : 0.6}
            />
          );
        })}
      </g>
    </g>
  </svg>
);

const errorState = (t: number, frame: number) =>
  TL.errors.map((e) => ({
    on: t >= e.enter - 0.05 && t < e.exit + 0.4,
    label: prog(t, e.enter, e.enter + 0.8, easeOut),
    icon: prog(t, e.enter - 0.02, e.enter + 0.8, easeOut),
    fix: prog(t, e.fix, e.fix + 0.7, easeInOut),
    fixIn: prog(t, e.fix + 0.1, e.fix + 1.0, easeOut),
    check: prog(t, e.fix + 0.35, e.fix + 1.1, easeOut),
    out: prog(t, e.exit, e.exit + 0.35, easeIn),
  }));

export const Reel1: React.FC = () => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const {hook, errors, save, end} = TL;
  const st = errorState(t, frame);

  // O medalhão atravessa o vídeo: fundo do título, moldura dos ícones, e no fim se abre em vinho.
  const dock = prog(t, hook.exit - 0.15, errors[0].enter + 0.55, easeInOut);
  const iris = prog(t, end.iris, end.iris + 0.9, easeInOut);
  const circleY = lerp(930, ICON_Y, dock);
  const circleR = lerp(420, ICON_R, dock) * (1 + 0.008 * Math.sin(t * 1.4)) + iris * 1500;
  const wine = iris > 0.02 ? 1 : 0;

  const hookOut = prog(t, hook.exit, hook.exit + 0.35, easeIn);
  const underline = prog(t, hook.underline, hook.underline + 0.9, easeOut);
  const sub = prog(t, hook.sub, hook.sub + 0.9, easeOut);

  const countIn = prog(t, errors[0].enter, errors[0].enter + 0.8, easeOut);
  const countOut = prog(t, save.merge, save.merge + 0.4, easeIn);
  const activeIdx = TL.errors.reduce((a, e, i) => (t >= e.enter ? i : a), 0);

  const bm = sp(frame, save.pop, {damping: 18, stiffness: 120, mass: 0.9});
  const bmFill = prog(t, save.pop + 0.2, save.pop + 1.0, easeInOut);
  const saveText = prog(t, save.text, save.text + 0.9, easeOut);
  const saveOut = prog(t, save.exit, save.exit + 0.35, easeIn);

  const mono = prog(t, end.logo - 0.1, end.logo + 0.8, easeOut);
  const logo = prog(t, end.logo, end.logo + 1.0, easeOut);
  const rule = prog(t, end.logo + 0.35, end.logo + 1.2, easeOut);
  const endLine = prog(t, end.line, end.line + 0.9, easeOut);

  return (
    <AbsoluteFill style={{background: P.cream}}>
      <Backdrop t={t} />
      <Medallion cx={CX} cy={circleY} r={circleR} t={t} fillK={1} wine={wine} />

      {/* gancho */}
      {hookOut < 1 && (
        <AbsoluteFill style={{opacity: 1 - hookOut, filter: `blur(${hookOut * 8}px)`}}>
          <div style={{position: 'absolute', top: 150, width: W, display: 'flex', justifyContent: 'center'}}>
            <Monogram size={110} />
          </div>
          <div style={{position: 'absolute', top: 690, width: W, textAlign: 'center'}}>
            <div style={serif(158, P.wine)}>
              Você lava
              <br />o rosto
            </div>
            <div style={{position: 'relative', display: 'inline-block', marginTop: 6}}>
              <span style={serif(236, P.roseDeep, true)}>errado?</span>
              <svg
                width={620}
                height={40}
                viewBox="0 0 620 40"
                style={{position: 'absolute', left: '50%', bottom: -10, marginLeft: -310, overflow: 'visible'}}
              >
                <path
                  d="M 20 22 C 180 8 400 6 600 18"
                  stroke={P.gold}
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={600}
                  strokeDashoffset={600 * (1 - underline)}
                />
                {underline > 0.9 && <Sparkle x={604} y={18} s={16 * clamp01((underline - 0.9) * 10)} />}
              </svg>
            </div>
          </div>
          <div style={{position: 'absolute', top: 1460, width: W}}>
            <Reveal k={sub}>
              <RuledLabel color={P.goldDeep} k={sub}>
                3 erros comuns
              </RuledLabel>
            </Reveal>
          </div>
        </AbsoluteFill>
      )}

      {/* contador em numerais romanos */}
      {countIn > 0 && countOut < 1 && (
        <div
          style={{
            position: 'absolute',
            top: COUNT_Y,
            width: W,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 34,
            opacity: countIn * (1 - countOut),
          }}
        >
          {ROMAN.map((r, i) => {
            const done = st[i].fix > 0.5;
            const active = i === activeIdx;
            return (
              <React.Fragment key={r}>
                {i > 0 && (
                  <svg width={10} height={10} viewBox="-5 -5 10 10">
                    <rect x={-3} y={-3} width={6} height={6} transform="rotate(45)" fill={P.gold} />
                  </svg>
                )}
                <div style={{textAlign: 'center'}}>
                  <div style={serif(64, done ? P.sageDeep : active ? P.wine : P.goldLight, true)}>{r}</div>
                  <div
                    style={{
                      height: 2,
                      marginTop: 8,
                      background: P.gold,
                      transform: `scaleX(${active ? 1 : 0})`,
                    }}
                  />
                </div>
              </React.Fragment>
            );
          })}
        </div>
      )}

      {/* ícones dentro do medalhão */}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {ERRORS.map(({Icon}, i) => {
          const s = st[i];
          if (!s.on) return null;
          const k = s.icon * (1 - s.out);
          return (
            <g key={i} opacity={k}>
              <g transform={`translate(${CX} ${ICON_Y + (1 - s.icon) * 30 - s.out * 40}) scale(1.15)`}>
                <Icon t={t} fix={s.fix} />
              </g>
              <g transform={`translate(${CX + 136} ${ICON_Y + 136})`}>
                <Check k={s.check} />
              </g>
            </g>
          );
        })}
        {bm > 0 && saveOut < 1 && (
          <g transform={`translate(${CX} ${ICON_Y + (1 - bm) * 30}) scale(1.25)`} opacity={clamp01(bm * 1.4) * (1 - saveOut)}>
            <Bookmark fill={bmFill} />
          </g>
        )}
      </svg>

      {/* erro e jeito certo */}
      {ERRORS.map(({err, fix}, i) => {
        const s = st[i];
        if (!s.on) return null;
        const e = TL.errors[i];
        return (
          <div key={i} style={{position: 'absolute', inset: 0, opacity: 1 - s.out, filter: `blur(${s.out * 6}px)`}}>
            <div style={{position: 'absolute', top: ERR_Y, width: W, textAlign: 'center'}}>
              <Reveal k={s.label}>
                <Label color={P.roseDeep} style={{marginRight: '-0.34em'}}>
                  Erro {ROMAN[i]}
                </Label>
              </Reveal>
              <div style={{marginTop: 26, opacity: lerp(1, 0.42, s.fix)}}>
                {err.map((line, j) => (
                  <Reveal key={j} k={prog(t, e.line + j * 0.12, e.line + j * 0.12 + 0.9, easeOut)}>
                    <span style={{position: 'relative', display: 'inline-block', ...serif(112, P.wine), lineHeight: 1.08}}>
                      {line}
                      <span
                        style={{
                          position: 'absolute',
                          left: -6,
                          top: '56%',
                          height: 2.5,
                          width: `calc(${clamp01(s.fix * 1.3 - j * 0.3) * 100}% + 12px)`,
                          background: P.roseDeep,
                        }}
                      />
                    </span>
                  </Reveal>
                ))}
              </div>
            </div>

            {s.fixIn > 0 && (
              <div
                style={{
                  position: 'absolute',
                  top: FIX_Y,
                  left: 110,
                  width: W - 220,
                  padding: '40px 0 48px',
                  background: 'rgba(253,250,246,0.72)',
                  boxShadow: `inset 0 0 0 1.5px ${P.gold}`,
                  textAlign: 'center',
                  opacity: s.fixIn,
                  transform: `translateY(${(1 - s.fixIn) * 30}px)`,
                }}
              >
                <RuledLabel color={P.sageDeep} k={s.fixIn} width={60}>
                  Depois
                </RuledLabel>
                <div style={{marginTop: 22}}>
                  {fix.map((line, j) => (
                    <Reveal key={j} k={prog(t, e.fix + 0.25 + j * 0.12, e.fix + 1.1 + j * 0.12, easeOut)}>
                      <span style={{...serif(98, P.sageDeep, j === fix.length - 1), lineHeight: 1.06}}>{line}</span>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* salvar */}
      {saveText > 0 && saveOut < 1 && (
        <div style={{position: 'absolute', top: ERR_Y + 20, width: W, textAlign: 'center'}}>
          <Reveal k={saveText} out={saveOut}>
            <span style={serif(170, P.wine)}>Salve para</span>
          </Reveal>
          <Reveal k={prog(t, save.text + 0.12, save.text + 1.0, easeOut)} out={saveOut}>
            <span style={serif(190, P.roseDeep, true)}>lembrar.</span>
          </Reveal>
        </div>
      )}

      {/* final em vinho e dourado */}
      {mono > 0 && (
        <AbsoluteFill>
          <Frame opacity={mono} />
          <div style={{position: 'absolute', top: 470, width: W, display: 'flex', justifyContent: 'center'}}>
            <Reveal k={mono}>
              <Monogram size={150} color={P.goldLight} />
            </Reveal>
          </div>
          <div style={{position: 'absolute', top: 720, width: W, textAlign: 'center'}}>
            <Reveal k={logo}>
              <span style={serif(178, P.cream)}>
                Cara de <i style={{color: P.goldLight}}>Rica</i>
              </span>
            </Reveal>
            <div style={{marginTop: 34}}>
              <RuledLabel color={P.goldLight} k={rule} width={90}>
                Skincare
              </RuledLabel>
            </div>
          </div>
          <div style={{position: 'absolute', top: 1180, width: W, textAlign: 'center'}}>
            <Reveal k={endLine}>
              <span style={serif(84, P.cream)}>Rotina completa no app,</span>
            </Reveal>
            <Reveal k={prog(t, end.line + 0.15, end.line + 1.05, easeOut)}>
              <span style={serif(84, P.goldLight, true)}>link na bio.</span>
            </Reveal>
          </div>
        </AbsoluteFill>
      )}

      <Grain frame={frame} opacity={0.05} />
    </AbsoluteFill>
  );
};
