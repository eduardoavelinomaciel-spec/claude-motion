import React from 'react';
import {Composition, Still} from 'remotion';
import {ArticleCover} from './ArticleCover';
import {EffortVideo} from './EffortVideo';
import {BrotinhoR01} from './brotinho/BrotinhoR01';
import * as BR from './brotinho/theme';
import {Slide, StoryFundo, StoryTexto} from './brotinho/Stills';
import {BrotinhoReel, exampleReel, reelMetadata} from './brotinho/BrotinhoReel';
import {LogoHorizontal, LogoPerfil, LogoPerfilAnel, LogoSimbolo, LogoSimboloCereja} from './brotinho/Logo';
import {BrotinhoR01v1} from './brotinho/v1/BrotinhoR01';
import * as BRv1 from './brotinho/v1/theme';
import {S2, StoryS2, StoryS2Poll, StoryS2Text} from './brotinho/StoryS2';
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
    <Composition id="BrotinhoS2" component={StoryS2} durationInFrames={Math.round(S2.duration * S2.fps)} fps={S2.fps} width={1080} height={1920} />
    <Still id="BrotinhoS2Texto" component={StoryS2Text} width={1080} height={1920} />
    <Still id="BrotinhoS2Enquete" component={StoryS2Poll} width={1080} height={1920} />
    <Still id="BrotinhoPerfil" component={LogoPerfil} width={1080} height={1080} />
    <Still id="BrotinhoPerfilAnel" component={LogoPerfilAnel} width={1080} height={1080} />
    <Still id="BrotinhoLogo" component={LogoHorizontal} width={2000} height={800} />
    <Still id="BrotinhoLogoTransparente" component={LogoHorizontal} defaultProps={{bg: false}} width={2000} height={800} />
    <Still id="BrotinhoSimbolo" component={LogoSimbolo} width={1080} height={1080} />
    <Still id="BrotinhoSimboloCereja" component={LogoSimboloCereja} width={1080} height={1080} />
    <Composition id="BrotinhoR01v1" component={BrotinhoR01v1} durationInFrames={Math.round(BRv1.TL.duration * BRv1.FPS)} fps={BRv1.FPS} width={1080} height={1920} />
    <Composition id="BrotinhoReel" component={BrotinhoReel} defaultProps={{tl: exampleReel}} calculateMetadata={reelMetadata} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Still id="BrotinhoTexto" component={StoryTexto} defaultProps={{lines: ['Tem dia leve,', 'tem dia que pesa.']}} width={1080} height={1920} />
    <Still id="BrotinhoFundo" component={StoryFundo} defaultProps={{lines: ['E a noite de', 'ontem, mamãe?']}} width={1080} height={1920} />
    <Still id="BrotinhoSlide" component={Slide} defaultProps={{n: 1, total: 6, lines: ['Preciso confessar:', 'ninguém me avisou que', 'amamentar cansa.']}} width={1080} height={1350} />
    <Still id="ArticleCover" component={ArticleCover} width={2000} height={800} />
  </>
);
