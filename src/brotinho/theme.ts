import '@fontsource-variable/fredoka';
import '@fontsource-variable/nunito';
import timeline from '../../timelines/brotinho-r01.json';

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
  skin: '#A86B4B',
  skinShade: '#8C5437',
  hair: '#2A1913',
  hairHi: '#5B3829',
  eye: '#1C100C',
  lip: '#6E3426',
  blush: '#D8705F',
  baby: '#B97C5A',
  babyShade: '#9E6446',
  blanket: '#FFF1E6',
  blanketShade: '#F3D3BF',
  chair: '#D98C6E',
  chairShade: '#C27459',
  chairLight: '#E8A68B',
  wood: '#EDB596',
  woodLine: '#DE9F80',
  sky: '#FFE9D4',
  skyLow: '#FAC8AC',
  pot: '#C9785C',
  sun: '#FFD089',
  skyDay: '#FFF3E4',
  cloud: '#E6D3CA',
  cloudDark: '#CDB8AE',
  rain: '#B9A79E',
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
