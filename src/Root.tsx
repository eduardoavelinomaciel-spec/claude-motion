import React from 'react';
import {Composition, Still} from 'remotion';
import {ArticleCover} from './ArticleCover';
import {EffortVideo} from './EffortVideo';
import {FPS, H, TL, W} from './lib';
import {Reel1} from './caradericaskincare/Reel1';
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
    <Still id="ArticleCover" component={ArticleCover} width={2000} height={800} />
  </>
);
