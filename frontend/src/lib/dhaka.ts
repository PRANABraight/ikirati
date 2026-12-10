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
export const THREAD: Record<string, string> = {
  R: '#b51f2c',
  Y: '#f2a516',
  O: '#e0601b',
  W: '#f3efe8',
  G: '#2f7d3a',
};
export const GROUND = { loom: '#151114', cotton: '#f3efe8' } as const;

export type Pattern = keyof typeof PATTERNS;
export type Ground = keyof typeof GROUND;

/** Any 16 by 9 thread grid as an SVG document. */
export const tileSvg = (rows: readonly string[], ground: Ground) => {
  const rects = rows
    .flatMap((row, y) =>
      [...row].map((c, x) => (THREAD[c] ? `<rect x="${x}" y="${y}" width="1" height="1" fill="${THREAD[c]}"/>` : ''))
    )
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9" shape-rendering="crispEdges"><rect width="16" height="9" fill="${GROUND[ground]}"/>${rects}</svg>`;
};
export const tileUrl = (rows: readonly string[], ground: Ground) =>
  `url("data:image/svg+xml,${encodeURIComponent(tileSvg(rows, ground))}")`;
const tile = (pattern: Pattern, ground: Ground) => tileUrl(PATTERNS[pattern], ground);
export const TILES = Object.fromEntries(
  (Object.keys(PATTERNS) as Pattern[]).flatMap((p) => (Object.keys(GROUND) as Ground[]).map((g) => [`${p}-${g}`, tile(p, g)]))
);

export const DHAKA_TILE = TILES['diamond-loom'];


// The reader's own sash: a pattern woven on the Home loom, worn under the nav.
export type Weave = { rows: string[]; ground: Ground };
const SASH_KEY = 'kh-sash';
export const SASH_EVENT = 'kh-sash';
const VALID = /^[RYOWG.]{16}$/;
export const readSash = (): Weave | null => {
  try {
    const w = JSON.parse(localStorage.getItem(SASH_KEY) ?? 'null');
    return w && w.rows?.length === 9 && w.rows.every((r: string) => VALID.test(r)) && w.ground in GROUND ? w : null;
  } catch {
    return null;
  }
};
export const wearSash = (w: Weave | null) => {
  try {
    if (w) localStorage.setItem(SASH_KEY, JSON.stringify(w));
    else localStorage.removeItem(SASH_KEY);
  } catch {
    // Storage blocked: the sash still changes for this visit.
  }
  window.dispatchEvent(new CustomEvent(SASH_EVENT, { detail: w }));
};
