import React from 'react';
import {Composition, Still} from 'remotion';
import {ArticleCover} from './ArticleCover';
import {EffortVideo} from './EffortVideo';
import {BrotinhoR01} from './brotinho/BrotinhoR01';
import * as BR from './brotinho/theme';
import {FPS, H, TL, W} from './lib';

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
      id="BrotinhoR01"
      component={BrotinhoR01}
      durationInFrames={Math.round(BR.TL.duration * BR.FPS)}
      fps={BR.FPS}
      width={BR.W}
      height={BR.H}
    />
    <Still id="ArticleCover" component={ArticleCover} width={2000} height={800} />
  </>
);
