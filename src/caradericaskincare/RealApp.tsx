import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {easeInOut, easeOut, lerp, prog} from '../lib';
import {useFonts} from '../components/useFonts';
import {Backdrop, Label} from './brand';
import {BrandLines, HumorCard} from './RealHumor';
import {F, P} from './theme';
import tl from '../../timelines/caraderica-app.json';

// Reels das 19h: cena real com a frase, tela do app (gravação da usuária) e assinatura.

export const APP_TL = tl;

type Screen = {img: string; at: number; scroll?: number; scrollEnd?: number; ring?: number[]; ringAt?: number};

const PW = 820;
const PH = 1220;
const K = PW / 576; // telas extraídas da gravação de 576 px de largura

export const RealApp: React.FC<{id: string}> = ({id}) => {
  useFonts();
  const t = useCurrentFrame() / tl.fps;
  const v = tl.videos.find((x) => x.id === id)!;
  const screens = v.screens as Screen[];
  const {note, noteAt = 0} = v as {note?: string[]; noteAt?: number};
  const pop = note ? prog(t, noteAt, noteAt + 0.35, easeOut) : 0;
  const enter = prog(t, tl.app, tl.app + 0.45, easeOut);
  const out = prog(t, tl.end, tl.end + 0.4, easeInOut);
  const line = prog(t, tl.end + 0.15, tl.end + 0.55, easeOut);

  return (
    <AbsoluteFill style={{background: P.cream}}>
      {enter < 1 && (
        <Sequence durationInFrames={120}>
          <AbsoluteFill style={{transform: `scale(${lerp(1, 1.04, t / tl.app)})`}}>
            <OffthreadVideo muted src={staticFile(`caraderica-real/${v.clip}.mp4`)} />
          </AbsoluteFill>
          <AbsoluteFill style={{background: P.rose, mixBlendMode: 'soft-light', opacity: 0.4}} />
          <HumorCard top={v.top} text={v.text} />
        </Sequence>
      )}

      {t >= tl.app && (
        <AbsoluteFill style={{transform: `translateY(${(1 - enter) * 100}%)`}}>
          <Backdrop t={t} />
          <div style={{position: 'absolute', top: 200, width: '100%', textAlign: 'center', opacity: 1 - out}}>
            <BrandLines text={v.head} size={96} />
          </div>
          <div style={{position: 'absolute', left: (1080 - PW) / 2 - 14, top: 470, width: PW, height: PH, boxSizing: 'content-box', border: `14px solid ${P.wine}`, borderRadius: 76, overflow: 'hidden', background: '#F7F5F1', boxShadow: '0 40px 90px rgba(122,52,70,0.28)', opacity: 1 - out, transform: `translateY(${out * 160}px) scale(${lerp(1, 1.03, prog(t, tl.app, tl.end, (x) => x))})`}}>
            {screens.map((s, i) => {
              const until = screens[i + 1]?.at ?? tl.end + 0.5;
              const slide = i === 0 ? 1 : prog(t, s.at, s.at + 0.3, easeOut);
              if (t < s.at || t > until + 0.3) return null;
              const y = (s.scroll ?? 0) * prog(t, s.at + (i === 0 ? 0.35 : 0.1), s.scrollEnd ?? tl.end - 0.1, easeInOut);
              const r = s.ringAt ? prog(t, s.ringAt, s.ringAt + 0.3, easeOut) : 0;
              return (
                <div key={s.img} style={{position: 'absolute', inset: 0, background: '#F7F5F1', transform: `translateX(${(1 - slide) * 100}%)`}}>
                  <Img src={staticFile(`caraderica-app/${s.img}.png`)} style={{position: 'absolute', top: -y, width: PW}} />
                  {s.ring && r > 0 && (
                    <div style={{position: 'absolute', left: s.ring[0] * K, top: s.ring[1] * K, width: s.ring[2] * K, height: s.ring[3] * K, boxSizing: 'border-box', border: `7px solid ${P.roseDeep}`, borderRadius: 40, opacity: r, transform: `scale(${lerp(1.08, 1, r)})`}} />
                  )}
                </div>
              );
            })}
          </div>

          {/* prévia: a tela aparece borrada e o conteúdo completo fica no app */}
          {note && pop > 0 && (
            <div style={{position: 'absolute', top: 0, width: '100%', opacity: pop * (1 - prog(t, tl.end, tl.end + 0.15, easeOut)), transform: `translateY(${(1 - pop) * 40}px)`}}>
              <HumorCard top={890} text={note} />
            </div>
          )}

          {line > 0 && (
            <div style={{position: 'absolute', top: 760, width: '100%', textAlign: 'center', opacity: line, transform: `translateY(${(1 - line) * 30}px)`}}>
              <Label color={P.goldDeep} style={{fontSize: 40}}>Conheça o app</Label>
              <div style={{marginTop: 26, fontFamily: F.serif, fontSize: 190, lineHeight: 1, letterSpacing: '-0.02em', color: P.wine}}>
                Cara de <span style={{fontStyle: 'italic', color: P.roseDeep}}>Rica</span>
              </div>
            </div>
          )}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
