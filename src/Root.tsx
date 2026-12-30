import React from 'react';
import {Composition, Still} from 'remotion';
import {ArticleCover} from './ArticleCover';
import {EffortVideo} from './EffortVideo';
import {BrotinhoR01} from './brotinho/BrotinhoR01';
import {LOOP as CAPA_LOOP, SlideCapaAnim} from './brotinho/SlideAnim';
import * as BR from './brotinho/theme';
import {MaeFeliz, Slide, StoryFundo, StoryTexto} from './brotinho/Stills';
import {MaeExpressoes} from './brotinho/Expressoes';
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
import {Reel1} from './caradericaskincare/Reel1';
import {ReelSiga, SIGA_TL} from './caradericaskincare/ReelSiga';
import {ISSO_TL, IssoOuAquilo} from './caradericaskincare/IssoOuAquilo';
import {NIA_TL, Niacinamida} from './caradericaskincare/Niacinamida';
import {POST6_REEL_TL, Post6Reel} from './caradericaskincare/Post6Reel';
import {APP_TL, RealApp} from './caradericaskincare/RealApp';
import {HUMOR_TL, RealHumor} from './caradericaskincare/RealHumor';
import {REAL1_TL, RealRotina} from './caradericaskincare/RealRotina';
import {QUIZ_TL, QuizPele} from './caradericaskincare/QuizPele';
import {CAPA_TL, CarrosselComeceAqui} from './caradericaskincare/CarrosselComeceAqui';
import {LANC_TL, LancKind, StoryLancamento} from './caradericaskincare/StoriesLancamento';
import {STORY_TL, StoryComeceAqui} from './caradericaskincare/StoriesComeceAqui';
import {CONF_TL, CarrosselConfessar} from './caradericaskincare/CarrosselConfessar';
import {PROT_TL, CarrosselProtetor} from './caradericaskincare/CarrosselProtetor';
import {REEL2_TL, Reel2} from './caradericaskincare/Reel2';
import {DUV_TL, CarrosselDuvidas} from './caradericaskincare/CarrosselDuvidas';
import {AD_CAPA, AD_REEL, CarrosselAntesDepois, ReelAntesDepois} from './caradericaskincare/CarrosselAntesDepois';
import {VER_CAPA, VER_REEL, CarrosselVerao, ReelVerao} from './caradericaskincare/CarrosselVerao';
import {DICA_TL, StoryDica} from './caradericaskincare/StoryDica';
import {MitoTimeline, MitoVerdade} from './caradericaskincare/MitoVerdade';
import mito1 from '../timelines/caradericaskincare-mito-parte1.json';
import mito2 from '../timelines/caradericaskincare-mito-parte2.json';
import {DESTAQUES, DestaqueCover} from './caradericaskincare/Destaques';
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
    <Still id="BrotinhoMaeExpressoes" component={MaeExpressoes} defaultProps={{mae: 'ruiva' as const}} width={1080} height={1120} />
    <Still id="BrotinhoMaeFeliz" component={MaeFeliz} defaultProps={{mae: 'clara'}} width={1080} height={1920} />
    <Still id="BrotinhoTexto" component={StoryTexto} defaultProps={{lines: ['Tem dia leve,', 'tem dia que pesa.']}} width={1080} height={1920} />
    <Still id="BrotinhoFundo" component={StoryFundo} defaultProps={{lines: ['E a noite de', 'ontem, mamãe?']}} width={1080} height={1920} />
    <Still id="BrotinhoSlide" component={Slide} defaultProps={{n: 1, total: 6, lines: ['Preciso confessar:', 'ninguém me avisou que', 'amamentar cansa.']}} width={1080} height={1350} />
    <Composition id="BrotinhoSlideCapa" component={SlideCapaAnim} defaultProps={{total: 6, lines: ['Quer saber o que tem', 'dentro do app', 'Mamãe Nutre?'], accent: 2, mae: 'clara' as const}} durationInFrames={CAPA_LOOP * 30} fps={30} width={1080} height={1350} />
    <Composition
      id="CaraDeRicaReel4-quiz-pele"
      component={QuizPele}
      durationInFrames={Math.round(QUIZ_TL.duration * CDR.FPS)}
      fps={CDR.FPS}
      width={CDR.W}
      height={CDR.H}
    />
    <Composition
      id="CaraDeRicaReel5-isso-ou-aquilo"
      component={IssoOuAquilo}
      durationInFrames={Math.round(ISSO_TL.duration * CDR.FPS)}
      fps={CDR.FPS}
      width={CDR.W}
      height={CDR.H}
    />
    <Composition
      id="CaraDeRicaReel6-niacinamida"
      component={Niacinamida}
      durationInFrames={Math.round(NIA_TL.duration * CDR.FPS)}
      fps={CDR.FPS}
      width={CDR.W}
      height={CDR.H}
    />
    <Composition
      id="CaraDeRicaReal-01"
      component={RealRotina}
      durationInFrames={Math.round(REAL1_TL.duration * REAL1_TL.fps)}
      fps={REAL1_TL.fps}
      width={CDR.W}
      height={CDR.H}
    />
    {APP_TL.videos.map((v) => (
      <Composition
        key={v.id}
        id={`CaraDeRicaApp-${v.id}`}
        component={RealApp}
        defaultProps={{id: v.id}}
        durationInFrames={APP_TL.duration * APP_TL.fps}
        fps={APP_TL.fps}
        width={CDR.W}
        height={CDR.H}
      />
    ))}
    {HUMOR_TL.videos.map((v) => (
      <Composition
        key={v.id}
        id={`CaraDeRicaHumor-${v.id}`}
        component={RealHumor}
        defaultProps={{id: v.id}}
        durationInFrames={HUMOR_TL.duration * HUMOR_TL.fps}
        fps={HUMOR_TL.fps}
        width={CDR.W}
        height={CDR.H}
      />
    ))}
    <Composition
      id="CaraDeRicaPost6-reel"
      component={Post6Reel}
      durationInFrames={Math.round(POST6_REEL_TL.duration * CDR.FPS)}
      fps={CDR.FPS}
      width={CDR.W}
      height={CDR.H}
    />
    <Composition
      id="CaraDeRicaReelSiga"
      component={ReelSiga}
      durationInFrames={Math.round(SIGA_TL.duration * CDR.FPS)}
      fps={CDR.FPS}
      width={CDR.W}
      height={CDR.H}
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
    {(Object.keys(LANC_TL) as LancKind[]).map((kind) => (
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
    <Composition
      id="CaraDeRicaReel2"
      component={Reel2}
      durationInFrames={Math.round(REEL2_TL.duration * CDR.FPS)}
      fps={CDR.FPS}
      width={CDR.W}
      height={CDR.H}
    />
    <Composition
      id="CaraDeRicaStory-dica-0812"
      component={StoryDica}
      durationInFrames={Math.round(DICA_TL.duration * CDR.FPS)}
      fps={CDR.FPS}
      width={CDR.W}
      height={CDR.H}
    />
    {(['ig', 'tt'] as const).map((fmt) => (
      <Composition
        key={fmt}
        id={`CaraDeRicaPost1-${fmt}`}
        component={CarrosselConfessar}
        defaultProps={{slide: 1, tall: fmt === 'tt'}}
        durationInFrames={Math.round(CONF_TL.duration * CDR.FPS)}
        fps={CDR.FPS}
        width={CDR.W}
        height={fmt === 'tt' ? 1920 : 1350}
      />
    ))}
    {(['ig', 'tt'] as const).map((fmt) => (
      <Composition
        key={fmt}
        id={`CaraDeRicaPost2-${fmt}`}
        component={CarrosselProtetor}
        defaultProps={{slide: 1, tall: fmt === 'tt'}}
        durationInFrames={Math.round(PROT_TL.duration * CDR.FPS)}
        fps={CDR.FPS}
        width={CDR.W}
        height={fmt === 'tt' ? 1920 : 1350}
      />
    ))}
    {(['ig', 'tt'] as const).map((fmt) => (
      <Composition
        key={fmt}
        id={`CaraDeRicaPost3-${fmt}`}
        component={CarrosselDuvidas}
        defaultProps={{slide: 1, tall: fmt === 'tt'}}
        durationInFrames={Math.round(DUV_TL.duration * CDR.FPS)}
        fps={CDR.FPS}
        width={CDR.W}
        height={fmt === 'tt' ? 1920 : 1350}
      />
    ))}
    {(['ig', 'tt'] as const).map((fmt) => (
      <Composition
        key={fmt}
        id={`CaraDeRicaPost4-${fmt}`}
        component={CarrosselAntesDepois}
        defaultProps={{slide: 1, tall: fmt === 'tt'}}
        durationInFrames={Math.round(AD_CAPA.duration * CDR.FPS)}
        fps={CDR.FPS}
        width={CDR.W}
        height={fmt === 'tt' ? 1920 : 1350}
      />
    ))}
    <Composition
      id="CaraDeRicaPost4-reel"
      component={ReelAntesDepois}
      durationInFrames={Math.round(AD_REEL.duration * AD_REEL.fps)}
      fps={AD_REEL.fps}
      width={CDR.W}
      height={CDR.H}
    />
    {(['ig', 'tt'] as const).map((fmt) => (
      <Composition
        key={fmt}
        id={`CaraDeRicaPost5-${fmt}`}
        component={CarrosselVerao}
        defaultProps={{slide: 1, tall: fmt === 'tt'}}
        durationInFrames={Math.round(VER_CAPA.duration * CDR.FPS)}
        fps={CDR.FPS}
        width={CDR.W}
        height={fmt === 'tt' ? 1920 : 1350}
      />
    ))}
    <Composition
      id="CaraDeRicaPost5-reel"
      component={ReelVerao}
      durationInFrames={Math.round(VER_REEL.duration * VER_REEL.fps)}
      fps={VER_REEL.fps}
      width={CDR.W}
      height={CDR.H}
    />
    {([['parte1', mito1], ['parte2', mito2]] as [string, MitoTimeline][]).map(([name, tl]) => (
      <Composition
        key={name}
        id={`CaraDeRicaMito-${name}`}
        component={MitoVerdade}
        defaultProps={{tl}}
        durationInFrames={Math.round(tl.duration * tl.fps)}
        fps={tl.fps}
        width={CDR.W}
        height={CDR.H}
      />
    ))}
    {DESTAQUES.map((kind) => (
      <Still key={kind} id={`CaraDeRicaDestaque-${kind}`} component={DestaqueCover} defaultProps={{kind}} width={CDR.W} height={CDR.H} />
    ))}
    <Still id="ArticleCover" component={ArticleCover} width={2000} height={800} />
  </>
);
