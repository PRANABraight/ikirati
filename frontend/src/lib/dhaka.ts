// Dhaka band tiles, drawn thread by thread as tiny SVGs and shared as CSS background images.
// Dhaka's own threads: R red, Y saffron, O orange, W white, G green, . ground.
export const PATTERNS = {
  diamond: [
    'RRRRRRRRRRRRRRRR',
    '................',
    '.......YY.......',
    '.....YYOOYY.....',
    'G..YYOOWWOOYY..G',
    '.....YYOOYY.....',
    '.......YY.......',
    '................',
    'RRRRRRRRRRRRRRRR',
  ],
  // Stepped peaks, the hills the cloth comes from.
  peaks: [
    'RRRRRRRRRRRRRRRR',
    '................',
    '.......YY.......',
    '......YOOY......',
    '.....YOWWOY.....',
    '....YOWOOWOY....',
    '...YOWOYYOWOY...',
    'GGGGGGGGGGGGGGGG',
    'RRRRRRRRRRRRRRRR',
  ],
  // Small paired lozenges between dotted rows.
  lozenge: [
    'RRRRRRRRRRRRRRRR',
    'Y.Y.Y.Y.Y.Y.Y.Y.',
    '...G.......G....',
    '..GWG.....GWG...',
    '.GWOWG...GWOWG..',
    '..GWG.....GWG...',
    '...G.......G....',
    '.Y.Y.Y.Y.Y.Y.Y.Y',
    'RRRRRRRRRRRRRRRR',
  ],
} as const;
const THREAD: Record<string, string> = {
  R: '#b51f2c',
  Y: '#f2a516',
  O: '#e0601b',
  W: '#f3efe8',
  G: '#2f7d3a',
};
const GROUND = { loom: '#151114', cotton: '#f3efe8' } as const;

export type Pattern = keyof typeof PATTERNS;
export type Ground = keyof typeof GROUND;

const tile = (pattern: Pattern, ground: Ground) => {
  const rects = PATTERNS[pattern]
    .flatMap((row, y) =>
      [...row].map((c, x) => (THREAD[c] ? `<rect x="${x}" y="${y}" width="1" height="1" fill="${THREAD[c]}"/>` : ''))
    )
    .join('');
  return `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9" shape-rendering="crispEdges"><rect width="16" height="9" fill="${GROUND[ground]}"/>${rects}</svg>`
  )}")`;
};
export const TILES = Object.fromEntries(
  (Object.keys(PATTERNS) as Pattern[]).flatMap((p) => (Object.keys(GROUND) as Ground[]).map((g) => [`${p}-${g}`, tile(p, g)]))
);

export const DHAKA_TILE = TILES['diamond-loom'];

