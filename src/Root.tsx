import React from 'react';
import {Composition, Still} from 'remotion';
import {ArticleCover} from './ArticleCover';
import {EffortVideo} from './EffortVideo';
import {FPS, H, TL, W} from './lib';
import {Reel1} from './caradericaskincare/Reel1';
import {ReelSiga, SIGA_TL} from './caradericaskincare/ReelSiga';
import {QUIZ_TL, QuizPele} from './caradericaskincare/QuizPele';
import {CAPA_TL, CarrosselComeceAqui} from './caradericaskincare/CarrosselComeceAqui';
import {LANC_TL, LancKind, StoryLancamento} from './caradericaskincare/StoriesLancamento';
import {STORY_TL, StoryComeceAqui} from './caradericaskincare/StoriesComeceAqui';
import {CONF_TL, CarrosselConfessar} from './caradericaskincare/CarrosselConfessar';
import {PROT_TL, CarrosselProtetor} from './caradericaskincare/CarrosselProtetor';
import {REEL2_TL, Reel2} from './caradericaskincare/Reel2';
import {DUV_TL, CarrosselDuvidas} from './caradericaskincare/CarrosselDuvidas';
import {AD_CAPA, AD_REEL, CarrosselAntesDepois, ReelAntesDepois} from './caradericaskincare/CarrosselAntesDepois';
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
      id="CaraDeRicaReel4-quiz-pele"
      component={QuizPele}
      durationInFrames={Math.round(QUIZ_TL.duration * CDR.FPS)}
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
