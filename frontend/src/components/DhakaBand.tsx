import React from 'react';

// One repeat of each band, drawn thread by thread on a 16x9 grid:
// R dhaka red, Y marigold, M magenta, W cotton, G leaf, . ground.
const PATTERNS = {
  diamond: [
    'RRRRRRRRRRRRRRRR',
    '................',
    '.......YY.......',
    '.....YYMMYY.....',
    'G..YYMMWWMMYY..G',
    '.....YYMMYY.....',
    '.......YY.......',
    '................',
    'RRRRRRRRRRRRRRRR',
  ],
  // Stepped peaks, the hills the cloth comes from.
  peaks: [
    'RRRRRRRRRRRRRRRR',
    '................',
    '.......YY.......',
    '......YMMY......',
    '.....YMWWMY.....',
    '....YMWMMWMY....',
    '...YMWMYYMWMY...',
    'GGGGGGGGGGGGGGGG',
    'RRRRRRRRRRRRRRRR',
  ],
  // Small paired lozenges between dotted rows.
  lozenge: [
    'RRRRRRRRRRRRRRRR',
    'Y.Y.Y.Y.Y.Y.Y.Y.',
    '...G.......G....',
    '..GWG.....GWG...',
    '.GWMWG...GWMWG..',
    '..GWG.....GWG...',
    '...G.......G....',
    '.Y.Y.Y.Y.Y.Y.Y.Y',
    'RRRRRRRRRRRRRRRR',
  ],
} as const;
const THREAD: Record<string, string> = {
  R: '#b51f2c',
  Y: '#f2a516',
  M: '#c2185b',
  W: '#f3efe8',
  G: '#2f7d3a',
};
const GROUND = { loom: '#151114', cotton: '#f3efe8' } as const;

type Pattern = keyof typeof PATTERNS;
type Ground = keyof typeof GROUND;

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
const TILES = Object.fromEntries(
  (Object.keys(PATTERNS) as Pattern[]).flatMap((p) => (Object.keys(GROUND) as Ground[]).map((g) => [`${p}-${g}`, tile(p, g)]))
);

export const DHAKA_TILE = TILES['diamond-loom'];

const CELL = { sm: 3, md: 4, lg: 6 } as const;

interface DhakaBandProps {
  size?: keyof typeof CELL;
  /** Weave in row by row once, like cloth coming off the loom. */
  weave?: boolean;
  pattern?: Pattern;
  ground?: Ground;
  className?: string;
}

export const DhakaBand: React.FC<DhakaBandProps> = ({ size = 'md', weave = false, pattern = 'diamond', ground = 'loom', className = '' }) => {
  const cell = CELL[size];
  return (
    <div
      aria-hidden="true"
      className={`w-full ${weave ? 'animate-weave' : ''} ${className}`}
      style={{
        height: cell * 9,
        backgroundImage: TILES[`${pattern}-${ground}`],
        backgroundSize: `${cell * 16}px ${cell * 9}px`,
        imageRendering: 'pixelated',
      }}
    />
  );
};
