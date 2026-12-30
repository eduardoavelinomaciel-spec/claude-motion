import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BASE, useFonts} from './BrotinhoR01';
import {FACES} from './BrotinhoReel';
import {MaeContext, Mom, type Mae} from './Mom';
import {C, F} from './util';

/** Folha de aprovação de uma personagem: as expressões usadas nos Reels. */
const ROSTOS: Array<[string, string, number]> = [['feliz', 'Feliz', 0], ['sorriso', 'Sorriso', 0], ['pensativa', 'Pensativa', 1], ['cansada', 'Cansada', 1], ['exausta', 'Exausta', 0], ['emocionada', 'Emocionada', 0]];
export const MaeExpressoes: React.FC<{mae: Mae}> = ({mae}) => {
  useFonts();
  return (
    <AbsoluteFill style={{background: C.bg, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 24, padding: 36, boxSizing: 'border-box'}}>
      {ROSTOS.map(([k, nome, babyAwake]) => (
        <div key={k} style={{background: C.bgLight, borderRadius: 40, overflow: 'hidden', position: 'relative'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center', fontFamily: F.round, fontWeight: 600, fontSize: 44, color: C.brown}}>{nome}</div>
          <div style={{position: 'absolute', left: -24, bottom: -14, width: 368, height: 429}}>
            <MaeContext.Provider value={mae}><Mom f={{...BASE, ...FACES[k], babyAwake}} t={0.35} blink={1} /></MaeContext.Provider>
          </div>
        </div>
      ))}
    </AbsoluteFill>
  );
};
