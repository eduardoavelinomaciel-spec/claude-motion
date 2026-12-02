import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {clamp01, easeIn, easeInOut, easeOut, lerp, prog, rand, sp} from '../lib';
import {Grain, Mask} from '../components/primitives';
import {useFonts} from '../components/useFonts';
import {Bookmark, Check, HotDrop, Moon, Towel} from './Icons';
import {F, FPS, H, P, TL, W} from './theme';

// Reel 1 "Você lava o rosto errado?" — plano Cara de Rica Skincare, semana 1.

const ERRORS = [
  {err: ['Água muito quente.'], fix: ['Água morna', 'resseca menos.'], Icon: HotDrop},
  {err: ['Esfregar com força', 'ou toalha áspera.'], fix: ['Seque com', 'batidinhas leves.'], Icon: Towel},
  {err: ['Pular a limpeza', 'à noite.'], fix: ['Limpe antes de', 'dormir, sempre.'], Icon: Moon},
];

const CX = W / 2;
const ICON_Y = 640;
const ICON_R = 200;
const PILLS_Y = 300;
const ERR_Y = 930;
const FIX_Y = 1250;

/** Espuma: bolhas subindo devagar, sempre em movimento. */
const Foam: React.FC<{t: number}> = ({t}) => (
  <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
    {Array.from({length: 18}, (_, i) => {
      const r = 10 + rand(i) * 34;
      const speed = 22 + rand(i + 40) * 30;
      const y = ((rand(i + 7) * (H + 200) - t * speed) % (H + 200) + H + 200) % (H + 200) - 100;
      const x = 60 + rand(i + 19) * (W - 120) + Math.sin(t * 0.7 + i) * 14;
      return (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          fill="none"
          stroke={i % 3 === 0 ? P.gold : P.rose}
          strokeWidth={2.5}
          opacity={0.38}
        />
      );
    })}
  </svg>
);

const Backdrop: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{background: P.cream}}>
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 70% 40% at ${50 + Math.sin(t * 0.3) * 6}% 18%, ${P.blush} 0%, rgba(244,220,214,0) 70%)`,
      }}
    />
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 60% 35% at ${46 + Math.cos(t * 0.25) * 6}% 92%, rgba(169,187,160,0.38) 0%, rgba(169,187,160,0) 70%)`,
      }}
    />
    <Foam t={t} />
  </AbsoluteFill>
);

const Label: React.FC<{children: React.ReactNode; color: string; style?: React.CSSProperties}> = ({
  children,
  color,
  style,
}) => (
  <div
    style={{
      fontFamily: F.sans,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '0.22em',
      textTransform: 'uppercase',
      color,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Qual erro está ativo (0..2) e o quanto cada fase andou. */
const errorState = (t: number, frame: number) =>
  TL.errors.map((e) => ({
    on: t >= e.enter - 0.05 && t < e.exit + 0.32,
    enter: prog(t, e.enter, e.enter + 0.7, easeOut),
    icon: prog(t, e.enter - 0.02, e.enter + 0.6, easeOut),
    line: prog(t, e.line, e.line + 0.8, easeOut),
    fix: prog(t, e.fix, e.fix + 0.6, easeInOut),
    fixIn: prog(t, e.fix + 0.15, e.fix + 0.95, easeOut),
    check: sp(frame, e.fix + 0.35, {damping: 10, stiffness: 220, mass: 0.7}),
    out: prog(t, e.exit, e.exit + 0.3, easeIn),
  }));

export const Reel1: React.FC = () => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const {hook, errors, save, end} = TL;
  const st = errorState(t, frame);

  // O círculo rosé atravessa o vídeo: fundo do título, moldura dos ícones, depois vira o fundo do final.
  const dock = prog(t, hook.exit - 0.15, errors[0].enter + 0.5, easeInOut);
  const iris = prog(t, end.iris, end.iris + 0.75, easeInOut);
  const circleY = lerp(960, ICON_Y, dock);
  const circleR = lerp(400, ICON_R, dock) * (1 + 0.012 * Math.sin(t * 1.6)) + iris * 1400;

  // Título
  const hookOut = prog(t, hook.exit, hook.exit + 0.3, easeIn);
  const zoom = lerp(1.04, 1, prog(t, 0, hook.exit, easeOut));
  const underline = prog(t, hook.underline, hook.underline + 0.6, easeOut);
  const sub = prog(t, hook.sub, hook.sub + 0.8, easeOut);

  // Contador 1-2-3 no topo; no fim ele voa para dentro do marcador de salvar.
  const pillsIn = prog(t, errors[0].enter, errors[0].enter + 0.6, easeOut);
  const merge = prog(t, save.merge, save.pop, easeIn);
  const activeIdx = TL.errors.reduce((a, e, i) => (t >= e.enter ? i : a), 0);

  // Salvar
  const bm = sp(frame, save.pop, {damping: 8, stiffness: 200, mass: 0.8});
  const bmFill = prog(t, save.pop + 0.1, save.pop + 0.6, easeOut);
  const saveText = prog(t, save.text, save.text + 0.8, easeOut);
  const saveOut = prog(t, save.exit, save.exit + 0.35, easeIn);

  // Final
  const logo = prog(t, end.logo, end.logo + 0.9, easeOut);
  const endLine = prog(t, end.line, end.line + 0.8, easeOut);
  const divider = prog(t, end.logo + 0.3, end.logo + 1.1, easeOut);

  return (
    <AbsoluteFill style={{background: P.cream}}>
      <Backdrop t={t} />

      {/* círculo persistente */}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <circle cx={CX} cy={circleY} r={circleR} fill={iris > 0 ? P.blush : P.blush} />
        <circle
          cx={CX}
          cy={circleY}
          r={circleR + 18}
          fill="none"
          stroke={P.gold}
          strokeWidth={2.5}
          strokeDasharray="2 14"
          strokeLinecap="round"
          opacity={0.9 * (1 - iris)}
          transform={`rotate(${t * 6} ${CX} ${circleY})`}
        />
      </svg>

      {/* gancho */}
      {hookOut < 1 && (
        <AbsoluteFill
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            transform: `translateY(${-hookOut * 60}px) scale(${zoom})`,
            opacity: 1 - hookOut,
          }}
        >
          <div style={{textAlign: 'center', marginTop: 40}}>
            <div style={{fontFamily: F.serif, fontSize: 150, lineHeight: 1, letterSpacing: '-0.02em', color: P.wine}}>
              Você lava
              <br />o rosto
            </div>
            <div
              style={{
                position: 'relative',
                display: 'inline-block',
                fontFamily: F.serif,
                fontStyle: 'italic',
                fontSize: 196,
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                color: P.roseDeep,
              }}
            >
              errado?
              <svg
                width={560}
                height={60}
                viewBox="0 0 560 60"
                style={{position: 'absolute', left: '50%', bottom: -14, marginLeft: -280, overflow: 'visible'}}
              >
                <path
                  d="M 12 38 C 140 14 300 12 548 30"
                  stroke={P.gold}
                  strokeWidth={9}
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={560}
                  strokeDashoffset={560 * (1 - underline)}
                />
              </svg>
            </div>
            <div style={{marginTop: 70, overflow: 'hidden'}}>
              <Mask k={sub}>
                <Label color={P.goldDeep} style={{fontSize: 34}}>
                  3 erros que quase todo mundo comete
                </Label>
              </Mask>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* contador */}
      {pillsIn > 0 && merge < 1 && (
        <>
          <div
            style={{
              position: 'absolute',
              top: PILLS_Y - 80,
              width: W,
              textAlign: 'center',
              opacity: pillsIn * (1 - merge),
            }}
          >
            <Label color={P.goldDeep}>Erro {activeIdx + 1} de 3</Label>
          </div>
          {[0, 1, 2].map((i) => {
            const s = st[i];
            const done = s.fix;
            const active = s.enter > 0 ? 1 : 0;
            const x0 = CX + (i - 1) * 118;
            const x = lerp(x0, CX, merge);
            const y = lerp(PILLS_Y, ICON_Y, merge);
            const w = lerp(96, 20, merge);
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: x - w / 2,
                  top: y - 9 + (1 - pillsIn) * 20,
                  width: w,
                  height: 18,
                  borderRadius: 9,
                  opacity: pillsIn,
                  background: done > 0.5 ? P.sageDeep : active ? P.roseDeep : P.creamDeep,
                  boxShadow: `inset 0 0 0 2px ${done > 0.5 ? P.sageDeep : active ? P.roseDeep : P.rose}`,
                }}
              />
            );
          })}
        </>
      )}

      {/* ícones dentro do círculo */}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {ERRORS.map(({Icon}, i) => {
          const s = st[i];
          if (!s.on) return null;
          const k = s.icon * (1 - s.out);
          return (
            <g key={i}>
              <g
                transform={`translate(${CX} ${ICON_Y + (1 - s.icon) * 50 - s.out * 60}) scale(${1.15 * (0.6 + 0.4 * k)})`}
                opacity={k}
              >
                <Icon t={t} fix={s.fix} />
              </g>
              <g transform={`translate(${CX + 142} ${ICON_Y + 142})`} opacity={1 - s.out}>
                <Check k={s.check} />
              </g>
            </g>
          );
        })}
        {bm > 0 && saveOut < 1 && (
          <g
            transform={`translate(${CX} ${ICON_Y - saveOut * 60}) scale(${1.3 * bm})`}
            opacity={1 - saveOut}
          >
            <Bookmark fill={bmFill} />
          </g>
        )}
      </svg>

      {/* textos do erro e do jeito certo */}
      {ERRORS.map(({err, fix}, i) => {
        const s = st[i];
        if (!s.on) return null;
        const dim = lerp(1, 0.5, s.fix);
        return (
          <div key={i} style={{position: 'absolute', inset: 0, opacity: 1 - s.out, transform: `translateY(${-s.out * 70}px)`}}>
            <div style={{position: 'absolute', top: ERR_Y, width: W, textAlign: 'center'}}>
              <Mask k={s.enter}>
                <Label color={P.roseDeep}>Erro {i + 1}</Label>
              </Mask>
              <div style={{marginTop: 22, opacity: dim}}>
                {err.map((line, j) => (
                  <div key={j} style={{position: 'relative', display: 'block'}}>
                    <span style={{position: 'relative', display: 'inline-block'}}>
                      <Mask k={prog(t, TL.errors[i].line + j * 0.12, TL.errors[i].line + j * 0.12 + 0.8, easeOut)}>
                        <span
                          style={{
                            fontFamily: F.serif,
                            fontSize: 104,
                            lineHeight: 1.04,
                            letterSpacing: '-0.015em',
                            color: P.wine,
                          }}
                        >
                          {line}
                        </span>
                      </Mask>
                      <span
                        style={{
                          position: 'absolute',
                          left: -8,
                          top: '54%',
                          height: 7,
                          borderRadius: 4,
                          width: `calc(${clamp01(s.fix * 1.3 - j * 0.3) * 100}% + 16px)`,
                          background: P.roseDeep,
                          opacity: clamp01(s.fix * 4),
                        }}
                      />
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {s.fixIn > 0 && (
              <div
                style={{
                  position: 'absolute',
                  top: FIX_Y,
                  left: 90,
                  width: W - 180,
                  padding: '34px 0 42px',
                  borderRadius: 44,
                  background: P.white,
                  boxShadow: `0 18px 50px rgba(95,123,90,0.16), inset 0 0 0 3px ${P.sage}`,
                  textAlign: 'center',
                  opacity: s.fixIn,
                  transform: `translateY(${(1 - s.fixIn) * 60}px) scale(${lerp(0.96, 1, s.fixIn)})`,
                }}
              >
                <Label color={P.sageDeep}>Depois</Label>
                <div style={{marginTop: 14}}>
                  {fix.map((line, j) => (
                    <div key={j}>
                      <Mask k={prog(t, TL.errors[i].fix + 0.2 + j * 0.1, TL.errors[i].fix + 0.95 + j * 0.1, easeOut)}>
                        <span
                          style={{
                            fontFamily: F.serif,
                            fontStyle: j === fix.length - 1 ? 'italic' : 'normal',
                            fontSize: 92,
                            lineHeight: 1.05,
                            letterSpacing: '-0.015em',
                            color: P.sageDeep,
                          }}
                        >
                          {line}
                        </span>
                      </Mask>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* salvar */}
      {saveText > 0 && saveOut < 1 && (
        <div
          style={{
            position: 'absolute',
            top: ERR_Y + 30,
            width: W,
            textAlign: 'center',
            opacity: 1 - saveOut,
            transform: `translateY(${-saveOut * 70}px)`,
          }}
        >
          <Mask k={saveText}>
            <span style={{fontFamily: F.serif, fontSize: 150, lineHeight: 1, letterSpacing: '-0.02em', color: P.wine}}>
              Salve para
            </span>
          </Mask>
          <br />
          <Mask k={prog(t, save.text + 0.1, save.text + 0.9, easeOut)}>
            <span
              style={{
                fontFamily: F.serif,
                fontStyle: 'italic',
                fontSize: 150,
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                color: P.roseDeep,
              }}
            >
              lembrar.
            </span>
          </Mask>
        </div>
      )}

      {/* final com a marca */}
      {logo > 0 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div style={{textAlign: 'center', marginTop: -120}}>
            <Mask k={logo}>
              <span style={{fontFamily: F.serif, fontSize: 168, lineHeight: 1, letterSpacing: '-0.02em', color: P.wine}}>
                Cara de <i>Rica</i>
              </span>
            </Mask>
            <div
              style={{
                margin: '34px auto 26px',
                width: 420 * divider,
                height: 3,
                background: P.gold,
                borderRadius: 2,
              }}
            />
            <div style={{opacity: logo}}>
              <Label color={P.goldDeep} style={{fontSize: 40, letterSpacing: '0.5em', marginRight: '-0.5em'}}>
                Skincare
              </Label>
            </div>
            <div style={{marginTop: 150}}>
              <Mask k={endLine}>
                <span style={{fontFamily: F.serif, fontSize: 82, lineHeight: 1.1, color: P.wine}}>
                  Rotina completa no app,
                </span>
              </Mask>
              <br />
              <Mask k={prog(t, end.line + 0.12, end.line + 0.92, easeOut)}>
                <span style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 82, lineHeight: 1.1, color: P.roseDeep}}>
                  link na bio.
                </span>
              </Mask>
            </div>
          </div>
        </AbsoluteFill>
      )}

      <Grain frame={frame} opacity={0.07} />
    </AbsoluteFill>
  );
};
