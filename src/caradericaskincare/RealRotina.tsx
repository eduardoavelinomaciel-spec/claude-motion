import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {easeIn, easeOut, lerp, prog} from '../lib';
import {Mask} from '../components/primitives';
import {useFonts} from '../components/useFonts';
import {F, P} from './theme';
import tl from '../../timelines/caraderica-real-01.json';

// Conta nova, vídeo real 1 "rotina satisfatória": clipes do Pexels (ver brands/caraderica/conta-nova.md).

export const REAL1_TL = tl;

const SHADOW = '0 4px 34px rgba(40,16,22,0.55), 0 2px 6px rgba(40,16,22,0.45)';
const serif: React.CSSProperties = {
  fontFamily: F.serif,
  lineHeight: 1,
  letterSpacing: '-0.02em',
  color: P.white,
  textShadow: SHADOW,
};

export const RealRotina: React.FC = () => {
  useFonts();
  const t = useCurrentFrame() / tl.fps;
  const hookOut = prog(t, tl.hook.exit - 0.3, tl.hook.exit, easeIn);

  return (
    <AbsoluteFill style={{background: P.creamDeep}}>
      {tl.shots.map((s) => {
        const from = Math.round(s.at * tl.fps);
        const k = prog(t, s.at, s.end, (x) => x);
        // chega com um leve recuo e segue aproximando
        const punch = s.at === 0 ? 0 : 1 - prog(t, s.at, s.at + 0.35, easeOut);
        return (
          <Sequence key={s.id} from={from} durationInFrames={Math.round(s.end * tl.fps) - from}>
            <AbsoluteFill style={{transform: `scale(${lerp(1.01, 1.05, k) + punch * 0.07})`}}>
              <OffthreadVideo muted src={staticFile(`caraderica-real/${s.id}.mp4`)} />
            </AbsoluteFill>
          </Sequence>
        );
      })}

      {/* gancho: já inteiro no quadro 0, que é a capa */}
      {hookOut < 1 && (
        <AbsoluteFill style={{opacity: 1 - hookOut}}>
          <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(40,16,22,0) 46%, rgba(40,16,22,0.68) 66%, rgba(40,16,22,0.62) 80%, rgba(40,16,22,0.1) 100%)'}} />
          <div style={{position: 'absolute', top: 1140, width: '100%', textAlign: 'center', transform: `translateY(${-hookOut * 40}px)`}}>
            <div style={{...serif, fontSize: 112}}>{tl.hook.lines[0]}</div>
            <div style={{...serif, fontSize: 176, fontStyle: 'italic', color: P.blush}}>{tl.hook.lines[1]}</div>
            <div style={{...serif, fontSize: 112}}>{tl.hook.lines[2]}</div>
          </div>
        </AbsoluteFill>
      )}

      {/* passo de cada cena */}
      {tl.shots.map((s) =>
        s.label && t >= s.at && t < s.end ? (
          <div key={s.id} style={{position: 'absolute', top: 225, width: '100%', textAlign: 'center'}}>
            <Mask k={prog(t, s.at, s.at + 0.35, easeOut)}>
              <span style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 132, lineHeight: 1.05, color: P.wine, background: P.cream, borderRadius: 70, padding: '0 58px 14px', display: 'inline-block'}}>
                {s.label}
              </span>
            </Mask>
          </div>
        ) : null,
      )}

      {/* fim */}
      {t >= tl.end.line && (
        <>
          <AbsoluteFill style={{opacity: prog(t, tl.end.line, tl.end.line + 0.4, easeOut), background: 'linear-gradient(180deg, rgba(40,16,22,0) 45%, rgba(40,16,22,0.55) 75%, rgba(40,16,22,0.2) 100%)'}} />
          <div style={{position: 'absolute', top: 1130, width: '100%', textAlign: 'center'}}>
            <Mask k={prog(t, tl.end.line, tl.end.line + 0.5, easeOut)}>
              <span style={{...serif, fontSize: 150, fontStyle: 'italic'}}>Pronto. Paz.</span>
            </Mask>
            <div style={{marginTop: 26, opacity: prog(t, tl.end.save, tl.end.save + 0.4, easeOut)}}>
              <span style={{fontFamily: F.sans, fontWeight: 600, fontSize: 54, color: P.white, textShadow: SHADOW}}>Salve para hoje à noite</span>
            </div>
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};
