import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {clamp01, easeIn, easeInOut, easeOut, lerp, prog, sp} from '../lib';
import {Grain, Mask} from '../components/primitives';
import {useFonts} from '../components/useFonts';
import {Bottles, Check, Moon} from './Icons';
import {Sun} from './Reel2';
import {Backdrop, Label, Ripples} from './brand';
import {F, H, P, W} from './theme';
import tl from '../../timelines/caradericaskincare-reel-siga.json';

// Reel fora do plano (14/12), para atrair as primeiras seguidoras: "Siga esta conta se você...".
// Sem número de seguidoras, sem preço, sem promessa de resultado de pele.

export const SIGA_TL = tl;
const FPS = tl.fps;

const ITEMS = [
  {lines: ['compra produto e', 'não sabe a ordem.'], Icon: ({t, fix}: {t: number; fix: number}) => <Bottles t={t} fix={fix} />},
  {lines: ['dorme sem', 'lavar o rosto.'], Icon: ({t, fix}: {t: number; fix: number}) => <Moon t={t} fix={fix} />},
  {lines: ['esquece o', 'protetor solar.'], Icon: ({t}: {t: number; fix: number}) => <g transform="scale(0.8)"><Sun t={t} /></g>},
];
const CHIPS = ['Mito ou verdade', 'Quiz', 'Passo a passo', 'Dicas rápidas'];

const CX = W / 2;
const ICON_Y = 640;
const ICON_R = 200;
const PILLS_Y = 300;
const TEXT_Y = 930;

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
      lineHeight: 1.05,
      letterSpacing: '-0.02em',
      color,
    }}
  >
    {children}
  </span>
);

export const ReelSiga: React.FC = () => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const {hook, items, week, follow, end} = tl;

  // O círculo rosé atravessa o vídeo: fundo do gancho, moldura dos ícones, botão de seguir, fundo do final.
  const dock = prog(t, hook.exit - 0.15, items[0].enter + 0.5, easeInOut);
  const iris = prog(t, end.iris, end.iris + 0.75, easeInOut);
  const circleY = lerp(960, ICON_Y, dock);
  const circleR = lerp(400, ICON_R, dock) * (1 + 0.012 * Math.sin(t * 1.6)) + iris * 1400;

  const hookOut = prog(t, hook.exit, hook.exit + 0.3, easeIn);
  const zoom = lerp(1.04, 1, prog(t, 0, hook.exit, easeOut));
  const underline = prog(t, hook.underline, hook.underline + 0.6, easeOut);
  const sub = prog(t, hook.sub, hook.sub + 0.8, easeOut);

  const st = items.map((e) => ({
    on: t >= e.enter - 0.05 && t < e.exit + 0.32,
    enter: prog(t, e.enter, e.enter + 0.7, easeOut),
    icon: prog(t, e.enter - 0.02, e.enter + 0.6, easeOut),
    fix: prog(t, e.check, e.check + 0.8, easeInOut),
    check: sp(frame, e.check, {damping: 10, stiffness: 220, mass: 0.7}),
    out: prog(t, e.exit, e.exit + 0.3, easeIn),
  }));
  const pillsIn = prog(t, items[0].enter, items[0].enter + 0.6, easeOut);
  const pillsOut = prog(t, items[2].exit, items[2].exit + 0.3, easeIn);

  const weekIn = prog(t, week.enter, week.enter + 0.7, easeOut);
  const weekOut = prog(t, week.exit, week.exit + 0.3, easeIn);

  const btn = sp(frame, follow.enter, {damping: 11, stiffness: 170, mass: 0.8});
  const press = Math.sin(clamp01((t - follow.tap) / 0.22) * Math.PI);
  const done = prog(t, follow.tap + 0.05, follow.tap + 0.4, easeOut);
  const tapDot = prog(t, follow.tap - 0.55, follow.tap, easeInOut);
  const tapFade = 1 - prog(t, follow.tap + 0.15, follow.tap + 0.5, easeOut);
  const fText = prog(t, follow.text, follow.text + 0.8, easeOut);
  const followOut = prog(t, follow.exit, follow.exit + 0.3, easeIn);

  const logo = prog(t, end.logo, end.logo + 0.9, easeOut);
  const endLine = prog(t, end.line, end.line + 0.8, easeOut);
  const divider = prog(t, end.logo + 0.3, end.logo + 1.1, easeOut);
  const circleShow = 1 - prog(t, week.enter - 0.1, week.enter + 0.4, easeInOut) + prog(t, end.iris - 0.05, end.iris + 0.1);

  const BW = 560;
  const BH = 150;
  const BY = 880;

  return (
    <AbsoluteFill style={{background: P.cream}}>
      <Backdrop t={t} />
      <Ripples t={t} x={CX} y={circleY} r0={circleR} times={tl.ripples.filter((r) => r < follow.enter)} />
      <Ripples t={t} x={CX} y={BY + BH / 2} r0={BH / 2} times={[follow.tap]} />

      {/* círculo persistente */}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: clamp01(circleShow)}}>
        <circle cx={CX} cy={circleY} r={circleR} fill={P.blush} />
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
            <Serif size={150}>
              Siga esta
              <br />
              conta
            </Serif>
            <br />
            <div style={{position: 'relative', display: 'inline-block'}}>
              <Serif size={196} italic color={P.roseDeep}>
                se você...
              </Serif>
              <svg
                width={600}
                height={60}
                viewBox="0 0 600 60"
                style={{position: 'absolute', left: '50%', bottom: -14, marginLeft: -300, overflow: 'visible'}}
              >
                <path
                  d="M 12 38 C 150 14 320 12 588 30"
                  stroke={P.gold}
                  strokeWidth={9}
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={600}
                  strokeDashoffset={600 * (1 - underline)}
                />
              </svg>
            </div>
            <div style={{marginTop: 70, overflow: 'hidden'}}>
              <Mask k={sub}>
                <Label color={P.goldDeep} style={{fontSize: 34}}>
                  skincare sem complicar
                </Label>
              </Mask>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* contador */}
      {pillsIn > 0 && pillsOut < 1 && (
        <div style={{position: 'absolute', inset: 0, opacity: pillsIn * (1 - pillsOut)}}>
          <div style={{position: 'absolute', top: PILLS_Y - 80, width: W, textAlign: 'center'}}>
            <Label color={P.goldDeep}>Se você...</Label>
          </div>
          {[0, 1, 2].map((i) => {
            const s = st[i];
            const active = s.enter > 0;
            const ok = s.fix > 0.5;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: CX + (i - 1) * 118 - 48,
                  top: PILLS_Y - 9 + (1 - pillsIn) * 20,
                  width: 96,
                  height: 18,
                  borderRadius: 9,
                  background: ok ? P.sageDeep : active ? P.roseDeep : P.creamDeep,
                  boxShadow: `inset 0 0 0 2px ${ok ? P.sageDeep : active ? P.roseDeep : P.rose}`,
                }}
              />
            );
          })}
        </div>
      )}

      {/* ícones */}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {ITEMS.map(({Icon}, i) => {
          const s = st[i];
          if (!s.on) return null;
          const k = s.icon * (1 - s.out);
          return (
            <g key={i}>
              <g transform={`translate(${CX} ${ICON_Y + (1 - s.icon) * 50 - s.out * 60}) scale(${1.15 * (0.6 + 0.4 * k)})`} opacity={k}>
                <Icon t={t} fix={s.fix} />
              </g>
              <g transform={`translate(${CX + 142} ${ICON_Y + 142})`} opacity={1 - s.out}>
                <Check k={s.check} />
              </g>
            </g>
          );
        })}
      </svg>

      {/* frases */}
      {ITEMS.map(({lines}, i) => {
        const s = st[i];
        if (!s.on) return null;
        const e = items[i];
        return (
          <div key={i} style={{position: 'absolute', top: TEXT_Y, width: W, textAlign: 'center', opacity: 1 - s.out, transform: `translateY(${-s.out * 70}px)`}}>
            {lines.map((line, j) => (
              <div key={j}>
                <Mask k={prog(t, e.line + j * 0.12, e.line + j * 0.12 + 0.8, easeOut)}>
                  <Serif size={112} italic={j === lines.length - 1} color={j === lines.length - 1 ? P.roseDeep : P.wine}>
                    {line}
                  </Serif>
                </Mask>
              </div>
            ))}
            <div style={{marginTop: 60, opacity: prog(t, e.check + 0.1, e.check + 0.6, easeOut)}}>
              <Label color={P.sageDeep} style={{fontSize: 34}}>
                Aqui você aprende o jeito certo
              </Label>
            </div>
          </div>
        );
      })}

      {/* o que tem aqui */}
      {weekIn > 0 && weekOut < 1 && (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - weekOut, transform: `translateY(${-weekOut * 70}px)`}}>
          <div style={{position: 'absolute', top: ICON_Y - 150, width: W, textAlign: 'center'}}>
            <Mask k={weekIn}>
              <Serif size={128}>Toda semana</Serif>
            </Mask>
            <br />
            <Mask k={prog(t, week.enter + 0.12, week.enter + 0.9, easeOut)}>
              <Serif size={128} italic color={P.roseDeep}>
                aqui tem:
              </Serif>
            </Mask>
          </div>
          <div style={{position: 'absolute', top: TEXT_Y + 10, left: 110, width: W - 220, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
            {CHIPS.map((c, i) => {
              const k = sp(frame, week.chips[i], {damping: 11, stiffness: 200, mass: 0.7});
              return (
                <div
                  key={c}
                  style={{
                    padding: '22px 54px',
                    borderRadius: 60,
                    background: P.white,
                    boxShadow: `0 14px 34px rgba(122,52,70,0.10), inset 0 0 0 3px ${i % 2 ? P.sage : P.rose}`,
                    fontFamily: F.serif,
                    fontSize: 70,
                    lineHeight: 1,
                    color: P.wine,
                    opacity: clamp01(k * 1.4),
                    transform: `scale(${lerp(0.7, 1, k)}) rotate(${(i % 2 ? 1.5 : -1.5) * (1 - k)}deg)`,
                  }}
                >
                  {c}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* seguir */}
      {btn > 0.001 && followOut < 1 && (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - followOut, transform: `translateY(${-followOut * 70}px)`}}>
          <div style={{position: 'absolute', top: 590, width: W, textAlign: 'center', opacity: clamp01(btn)}}>
            <Label color={P.goldDeep} style={{fontSize: 34}}>
              @caradericaskincare
            </Label>
          </div>
          <div
            style={{
              position: 'absolute',
              left: CX - BW / 2,
              top: BY,
              width: BW,
              height: BH,
              borderRadius: BH / 2,
              background: done > 0.5 ? P.sageDeep : P.wine,
              boxShadow: '0 24px 60px rgba(122,52,70,0.22)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${btn * (1 - 0.06 * press)})`,
            }}
          >
            <div style={{position: 'absolute', opacity: 1 - done}}>
              <Serif size={84} color={P.white}>
                Seguir
              </Serif>
            </div>
            <div style={{position: 'absolute', opacity: done, transform: `translateY(${(1 - done) * 20}px)`}}>
              <Serif size={84} italic color={P.white}>
                Seguindo ✓
              </Serif>
            </div>
          </div>
          {/* dedo: um ponto que desce e toca o botão */}
          <svg width={W} height={H} style={{position: 'absolute', inset: 0}} opacity={tapFade * clamp01(tapDot * 3)}>
            <circle cx={CX + 150 - tapDot * 60} cy={BY + BH / 2 + 220 - tapDot * 200} r={34 * (1 - 0.15 * press)} fill={P.white} stroke={P.gold} strokeWidth={4} opacity={0.95} />
          </svg>
          <div style={{position: 'absolute', top: BY + BH + 150, width: W, textAlign: 'center'}}>
            <Mask k={fText}>
              <Serif size={92}>Amanhã às 19h:</Serif>
            </Mask>
            <br />
            <Mask k={prog(t, follow.text + 0.12, follow.text + 0.92, easeOut)}>
              <Serif size={92} italic color={P.roseDeep}>
                quiz do tipo de pele.
              </Serif>
            </Mask>
          </div>
        </div>
      )}

      {/* final */}
      {logo > 0 && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div style={{textAlign: 'center', marginTop: -120}}>
            <Mask k={logo}>
              <Serif size={168}>
                Cara de <i>Rica</i>
              </Serif>
            </Mask>
            <div style={{margin: '34px auto 26px', width: 420 * divider, height: 3, background: P.gold, borderRadius: 2}} />
            <div style={{opacity: logo}}>
              <Label color={P.goldDeep} style={{fontSize: 40, letterSpacing: '0.5em', marginRight: '-0.5em'}}>
                Skincare
              </Label>
            </div>
            <div style={{marginTop: 150}}>
              <Mask k={endLine}>
                <Serif size={82}>Siga para cuidar da pele</Serif>
              </Mask>
              <br />
              <Mask k={prog(t, end.line + 0.12, end.line + 0.92, easeOut)}>
                <Serif size={82} italic color={P.roseDeep}>
                  sem complicar.
                </Serif>
              </Mask>
            </div>
          </div>
        </AbsoluteFill>
      )}

      <Grain frame={frame} opacity={0.07} />
    </AbsoluteFill>
  );
};
