import fs from 'fs';
export const MOTION = JSON.parse(fs.readFileSync(new URL('../drei-tore-motion.json', import.meta.url)));
