import '@fontsource-variable/fredoka';
import '@fontsource-variable/nunito';
import timeline from '../../../timelines/brotinho-r01.json';

export const TL = timeline;
export const FPS = TL.fps;
export const W = 1080;
export const H = 1920;

/** Brotinho de Mãe: fundo pêssego, detalhes verde-sálvia, texto marrom. */
export const C = {
  bg: '#FAD7C3',
  bgLight: '#FEEADF',
  bgDeep: '#F5BFA3',
  halo: '#FCE2D3',
  cream: '#FFF8F2',
  sage: '#8DAE88',
  sageLight: '#B5CDA9',
  sageDark: '#5D7F58',
  brown: '#5B3A2C',
  brownSoft: '#8C6352',
  skin: '#D69B74',
  skinShade: '#BF8159',
  hair: '#3A251E',
  hairHi: '#5A3A2E',
  blush: '#EE8A78',
  baby: '#F0C3A3',
  babyShade: '#DFA884',
  blanket: '#FFF1E6',
  blanketShade: '#F3D3BF',
  white: '#FFFFFF',
};

export const F = {
  round: '"Fredoka Variable", "Nunito Variable", system-ui, sans-serif',
  body: '"Nunito Variable", system-ui, sans-serif',
};

/** Deterministic 0..1 noise for idle motion. */
export const rand = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
