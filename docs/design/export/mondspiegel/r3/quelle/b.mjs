import fs from 'fs'; const q = await import('./q.mjs');
const d = '/private/tmp/claude-501/s/470520097575/scratchpad/bau7/docs/design/export/mondspiegel/figures/';
let o = '<path d="M0 0H600V120H0Z" fill="#2a5a68"/>';
for (let i = 1; i <= 5; i++) o += `<g transform="translate(${i * 110 - 50} 60)">${fs.readFileSync(d + `bild-${i}.svg`, 'utf8').replace(/^<svg[^>]*>|<\/svg>\s*$/g, '')}</g>`;
await q.png(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 120" width="600" height="120">${o}</svg>`, '../shots/bild.png', [0, 0, 600, 120], 1.5);
