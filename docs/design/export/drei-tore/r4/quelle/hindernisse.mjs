import { pathTiles, SPRING, score } from './geo.mjs';
export const HIN = {
  'Kopf links mit Gipfel': [[0,0],[1,0],[0,1],[1,1],[0,3],[1,3],[0,4],[1,4]],
  'Kopf oben mit Gipfel': [[8,0],[9,0],[11,0],[11,1],[12,0]],
  'Kopf rechts mit Gipfel': [[18,0],[19,0],[18,1],[19,1],[18,3],[19,3],[18,4],[19,4]],
  'Fuenf Zuschauer auf den Raengen': [[2,0],[4,0],[6,0],[15,0],[17,0]],
  'Feuerschalen an den Toren': [[3,1],[16,1]],
  'Stele am oberen Tor': [[6,1],[6,2]],
  'Runenstele am rechten Tor': [[15,2],[15,3]],
  'Honigkuchen-Opfer am linken Tor': [[2,3],[2,4]],
  'Zypresse am rechten Tor': [[17,3],[17,4]],
  'Dreifuss der Seherin': [[8,2],[9,2],[8,3],[9,3]],
  'Schrifttafeln': [[4,2],[5,2],[4,3],[5,3]],
  'Alter Olivenbaum': [[5,4],[6,4],[5,5],[6,5]],
  'Gestuerzte Saeule': [[5,7],[6,7]],
  'Saeulenstumpf': [[9,7]],
  'Runenstein in der Schleife': [[9,5]],
  'Schatzhaus der Pilger': [[12,3],[13,3],[12,4],[13,4]],
  'Gebrochene Saeule': [[11,5]],
  'Opferaltar': [[14,5],[15,5]],
  'Opfergaben an der Kreuzung': [[11,7],[12,7]],
  'Haus der Toepfer': [[5,10],[6,10],[5,11],[6,11]],
  'Zypressenpaar an der Quelle': [[14,10],[14,11]],
};
export function pruefe() {
  const all = Object.values(HIN).flat().map(String), seen = new Set(all);
  const bad = all.filter((k) => pathTiles.has(k) || SPRING.includes(k));
  const frei = []; for (let r = 0; r < 14; r++) for (let c = 0; c < 20; c++) { const k = c + ',' + r; if (!pathTiles.has(k) && !SPRING.includes(k) && !seen.has(k)) frei.push([c, r]); }
  const amWeg = frei.filter(([c, r]) => [[1,0],[-1,0],[0,1],[0,-1]].some(([a, b]) => pathTiles.has((c + a) + ',' + (r + b))));
  const top = frei.map(([c, r]) => [c, r, score(c, r)]).sort((a, b) => b[2] - a[2]);
  return { bad, doppelt: all.length - seen.size, gesperrt: seen.size + 4, frei: frei.length, weg: pathTiles.size, amWeg: amWeg.length, top: top.slice(0, 8), seen };
}
