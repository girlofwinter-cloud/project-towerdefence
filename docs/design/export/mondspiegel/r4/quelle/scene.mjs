import fs from 'fs';
import { wrap } from './lib.mjs';
import * as A from './teil1.mjs';
import { weg, quelle, boden } from './teil2.mjs';
import { BAU, zuschauer } from './teil3.mjs';
import { HIN } from './hin.mjs';
import * as V from './teil4.mjs';
import { gruen, dorf } from './dorf.mjs';
const D = new URL('../', import.meta.url).pathname;
export const BAUTEN = HIN.filter((h) => BAU[h.typ]).sort((a, b) => (a.tile[1] + a.size[1]) - (b.tile[1] + b.size[1])).map((h) => BAU[h.typ]()).join('');
export const STAT = [[90, 490], [170, 170], [450, 250], [730, 170], [810, 490]];
export function szene(extra = []) { return [A.himmel(), A.sternbild(), A.gipfelAlle(), A.kueste(), A.mond(), A.halbrund(), V.orchestra(), gruen(), V.licht(), boden(), V.vordergrund(), V.randfels(), weg(), V.glitzern(), quelle(), BAUTEN, dorf(), V.nebelUnten(), ...extra].join(''); }
export const statuen = (wach) => STAT.map(([x, y], i) => `<g transform="translate(${x} ${y}) scale(1.08)">${zuschauer(i, wach === i)}</g>`).join('');
