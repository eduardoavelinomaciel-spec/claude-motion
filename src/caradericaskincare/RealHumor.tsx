import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {lerp} from '../lib';
import {useFonts} from '../components/useFonts';
import {F, P} from './theme';
import tl from '../../timelines/caraderica-humor.json';

// Formato dos Reels em alta do nicho: uma cena só, uma frase fixa do primeiro ao último quadro,
// com a identidade da marca (cartão creme, contorno rosé, serifada vinho, destaque em itálico).
// Referências e métricas em brands/caraderica/REFERENCIAS_VIRAIS.md.

export const HUMOR_TL = tl;

export const RealHumor: React.FC<{id: string}> = ({id}) => {
  useFonts();
  const t = useCurrentFrame() / tl.fps;
  const v = tl.videos.find((x) => x.id === id)!;
  return (
    <AbsoluteFill style={{background: P.creamDeep}}>
      <AbsoluteFill style={{transform: `scale(${lerp(1, 1.035, t / tl.duration)})`}}>
        <OffthreadVideo muted src={staticFile(`caraderica-real/${v.clip}.mp4`)} />
      </AbsoluteFill>
      {/* aproxima os clipes da paleta da marca */}
      <AbsoluteFill style={{background: P.rose, mixBlendMode: 'soft-light', opacity: 0.4}} />
      <div style={{position: 'absolute', top: v.top, width: '100%', display: 'flex', justifyContent: 'center'}}>
        <div style={{background: P.cream, border: `3px solid ${P.rose}`, borderRadius: 44, padding: '34px 52px 42px', boxShadow: '0 18px 50px rgba(122,52,70,0.22)', textAlign: 'center'}}>
          {v.text.map((line) => {
            const em = line.startsWith('*');
            return (
              <div key={line} style={{fontFamily: F.serif, fontStyle: em ? 'italic' : 'normal', fontSize: em ? 94 : 84, lineHeight: 1.08, letterSpacing: '-0.018em', color: P.wine, whiteSpace: 'nowrap'}}>
                {em ? line.slice(1, -1) : line}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
