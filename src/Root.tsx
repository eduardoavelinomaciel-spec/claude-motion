import React from 'react';
import {Composition, Still} from 'remotion';
import {ArticleCover} from './ArticleCover';
import {EffortVideo} from './EffortVideo';
import {FPS, H, TL, W} from './lib';
import {Reel1} from './caradericaskincare/Reel1';
import {CAPA_TL, CarrosselComeceAqui} from './caradericaskincare/CarrosselComeceAqui';
import {LANC_TL, StoryLancamento} from './caradericaskincare/StoriesLancamento';
import {STORY_TL, StoryComeceAqui} from './caradericaskincare/StoriesComeceAqui';
import * as CDR from './caradericaskincare/theme';

export const Root: React.FC = () => (
  <>
    <Composition
      id="EffortVideo"
      component={EffortVideo}
      durationInFrames={Math.round(TL.duration * FPS)}
      fps={FPS}
      width={W}
      height={H}
    />
    <Composition
      id="CaraDeRicaReel1"
      component={Reel1}
      durationInFrames={Math.round(CDR.TL.duration * CDR.FPS)}
      fps={CDR.FPS}
      width={CDR.W}
      height={CDR.H}
    />
    {([1, 2, 3] as const).map((n) => (
      <Composition
        key={n}
        id={`CaraDeRicaComeceAquiStory${n}`}
        component={StoryComeceAqui}
        defaultProps={{n}}
        durationInFrames={Math.round(STORY_TL[n - 1].duration * CDR.FPS)}
        fps={CDR.FPS}
        width={CDR.W}
        height={CDR.H}
      />
    ))}
    {(['apresentacao', 'convite'] as const).map((kind) => (
      <Composition
        key={kind}
        id={`CaraDeRicaStory-${kind}`}
        component={StoryLancamento}
        defaultProps={{kind}}
        durationInFrames={Math.round(LANC_TL[kind].duration * CDR.FPS)}
        fps={CDR.FPS}
        width={CDR.W}
        height={CDR.H}
      />
    ))}
    {(['ig', 'tt'] as const).map((fmt) => (
      <Composition
        key={fmt}
        id={`CaraDeRicaCarrossel-${fmt}`}
        component={CarrosselComeceAqui}
        defaultProps={{slide: 1, tall: fmt === 'tt'}}
        durationInFrames={Math.round(CAPA_TL.duration * CDR.FPS)}
        fps={CDR.FPS}
        width={CDR.W}
        height={fmt === 'tt' ? 1920 : 1350}
      />
    ))}
    <Still id="ArticleCover" component={ArticleCover} width={2000} height={800} />
  </>
);
