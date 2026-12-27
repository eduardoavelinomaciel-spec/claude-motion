import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {lerp} from '../lib';
import {useFonts} from '../components/useFonts';
import {F, P} from './theme';
import tl from '../../timelines/caraderica-humor.json';

// Formato dos Reels em alta do nicho: uma cena só, uma frase fixa do primeiro ao último quadro.
// Referências e métricas em brands/caraderica/REFERENCIAS_VIRAIS.md.

export const HUMOR_TL = tl;

export const RealHumor: React.FC<{id: string}> = ({id}) => {
  useFonts();
  const t = useCurrentFrame() / tl.fps;
  const v = tl.videos.find((x) => x.id === id)!;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${lerp(1, 1.035, t / tl.duration)})`}}>
        <OffthreadVideo muted src={staticFile(`caraderica-real/${v.clip}.mp4`)} />
      </AbsoluteFill>
      {/* faixas brancas como as do próprio app: legíveis sobre qualquer cena */}
      <div style={{position: 'absolute', top: v.top, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        {v.text.map((line, i) => (
          <span key={i} style={{fontFamily: F.sans, fontWeight: 650, fontSize: 62, lineHeight: 1.2, letterSpacing: '-0.02em', color: v.dark ? P.white : '#141012', background: v.dark ? P.wine : '#fff', borderRadius: 18, padding: '7px 26px 9px', marginTop: i ? -5 : 0}}>
            {line}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
