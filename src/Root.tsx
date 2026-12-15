import React from 'react';
import {Composition, Still} from 'remotion';
import {ArticleCover} from './ArticleCover';
import {EffortVideo} from './EffortVideo';
import {BrotinhoR01} from './brotinho/BrotinhoR01';
import {LOOP as CAPA_LOOP, SlideCapaAnim} from './brotinho/SlideAnim';
import * as BR from './brotinho/theme';
import {Slide, StoryFundo, StoryTexto} from './brotinho/Stills';
import {BrotinhoReel, exampleReel, reelMetadata} from './brotinho/BrotinhoReel';
import {LogoHorizontal, LogoPerfil, LogoPerfilAnel, LogoSimbolo, LogoSimboloCereja} from './brotinho/Logo';
import {BrotinhoR01v1} from './brotinho/v1/BrotinhoR01';
import * as BRv1 from './brotinho/v1/theme';
import {S2, StoryS2, StoryS2Poll, StoryS2Text} from './brotinho/StoryS2';
import {BrotinhoR02, R2} from './brotinho/BrotinhoR02';
import {S3, StoryS3, StoryS3Poll} from './brotinho/StoryS3';
import {S4, StoryS4, StoryS4Aviso} from './brotinho/StoryS4';
import {HighlightCover, HIGHLIGHTS} from './brotinho/Highlights';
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
    <Composition id="BrotinhoR02" component={BrotinhoR02} durationInFrames={Math.round(R2.duration * R2.fps)} fps={R2.fps} width={1080} height={1920} />
    <Composition id="BrotinhoS3" component={StoryS3} durationInFrames={Math.round(S3.duration * S3.fps)} fps={S3.fps} width={1080} height={1920} />
    <Still id="BrotinhoS3Enquete" component={StoryS3Poll} width={1080} height={1920} />
    <Composition id="BrotinhoS4" component={StoryS4} durationInFrames={Math.round(S4.duration * S4.fps)} fps={S4.fps} width={1080} height={1920} />
    <Composition id="BrotinhoS4v3" component={StoryS4} defaultProps={{aviso: true}} durationInFrames={Math.round(S4.duration * S4.fps)} fps={S4.fps} width={1080} height={1920} />
    <Composition id="BrotinhoS4v2" component={StoryS4} defaultProps={{leite: false, aviso: true}} durationInFrames={Math.round(S4.duration * S4.fps)} fps={S4.fps} width={1080} height={1920} />
    <Composition id="BrotinhoS4v1" component={StoryS4} defaultProps={{v1: true, leite: false, aviso: true}} durationInFrames={Math.round(S4.duration * S4.fps)} fps={S4.fps} width={1080} height={1920} />
    <Still id="BrotinhoS4Aviso" component={StoryS4Aviso} width={1080} height={1920} />
    <Still id="BrotinhoS4Avisov1" component={StoryS4Aviso} defaultProps={{leite: false}} width={1080} height={1920} />
    {HIGHLIGHTS.map((h) => (
      <Still key={h} id={`BrotinhoDestaque-${h}`} component={HighlightCover} defaultProps={{icon: h}} width={1080} height={1920} />
    ))}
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
    <Composition id="BrotinhoSlideCapa" component={SlideCapaAnim} defaultProps={{total: 6, lines: ['Quer saber o que tem', 'dentro do app', 'Mamãe Nutre?'], accent: 2, mae: 'clara' as const}} durationInFrames={CAPA_LOOP * 30} fps={30} width={1080} height={1350} />
    <Still id="ArticleCover" component={ArticleCover} width={2000} height={800} />
  </>
);
