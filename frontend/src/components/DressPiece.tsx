import React from 'react';
import { PATTERNS, THREAD, GROUND, type Pattern, type Ground } from '../lib/dhaka';

const INK = '#1e1a1d';

// Dhaka tiles as SVG fill patterns, so each piece is cut from the same cloth as the bands.
export const ClothDefs: React.FC = () => (
  <svg aria-hidden="true" width="0" height="0" className="absolute">
    <defs>
      {(['diamond', 'peaks', 'lozenge'] as Pattern[]).flatMap((p) =>
        (['loom', 'cotton'] as Ground[]).map((g) => (
          <pattern key={`${p}-${g}`} id={`cloth-${p}-${g}`} width="16" height="9" patternUnits="userSpaceOnUse" patternTransform="scale(1.25)">
            <rect width="16" height="9" fill={GROUND[g]} />
            {PATTERNS[p].flatMap((row, y) =>
              [...row].map((c, x) => (THREAD[c] ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={THREAD[c]} /> : null))
            )}
          </pattern>
        ))
      )}
      <pattern id="cloth-stripes" width="10" height="15" patternUnits="userSpaceOnUse">
        <rect width="10" height="3" y="0" fill="#b51f2c" />
        <rect width="10" height="3" y="3" fill="#f2a516" />
        <rect width="10" height="3" y="6" fill="#151114" />
        <rect width="10" height="3" y="9" fill="#2f7d3a" />
        <rect width="10" height="3" y="12" fill="#f3efe8" />
      </pattern>
      <pattern id="cloth-dots" width="6" height="6" patternUnits="userSpaceOnUse">
        <rect width="6" height="6" fill="#151114" />
        <circle cx="1.5" cy="1.5" r="0.8" fill="#f3efe8" />
        <circle cx="4.5" cy="4.5" r="0.8" fill="#f3efe8" />
      </pattern>
      <pattern id="cloth-allo" width="4" height="4" patternUnits="userSpaceOnUse">
        <rect width="4" height="4" fill="#e6dfd4" />
        <path d="M0 4 L4 0" stroke="#5a5257" strokeWidth="0.6" />
      </pattern>
    </defs>
  </svg>
);

const fringe = (x: number, y1: number, y2: number, dir: 1 | -1) =>
  Array.from({ length: 6 }, (_, i) => y1 + ((y2 - y1) * (i + 0.5)) / 6).map((y) => (
    <line key={`${x}-${y}`} x1={x} y1={y} x2={x + 6 * dir} y2={y} stroke={INK} strokeWidth="1.2" />
  ));

const beads = (cy: number, rx: number, ry: number, n: number, fill = '#b51f2c', r = 3.2) =>
  Array.from({ length: n }, (_, i) => {
    const a = Math.PI * (0.1 + (0.8 * i) / (n - 1));
    return <circle key={`${cy}-${i}`} cx={50 - rx * Math.cos(a)} cy={cy + ry * Math.sin(a)} r={r} fill={fill} stroke={INK} strokeWidth="0.8" />;
  });

const sash = (fill: string) => (
  <>
    <path d="M10 40 H90 V60 H10 Z" fill={fill} stroke={INK} strokeWidth="1.5" />
    <path d="M10 46 H90 M10 54 H90" stroke={INK} strokeWidth="0.6" opacity="0.5" />
    {fringe(10, 40, 60, -1)}
    {fringe(90, 40, 60, 1)}
  </>
);

const vest = (fill: string, coins: boolean) => (
  <>
    <path d="M30 8 L46 16 V80 H14 L18 34 Z" fill={fill} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M70 8 L54 16 V80 H86 L82 34 Z" fill={fill} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
    {coins &&
      [26, 38, 50, 62, 74].map((y) => <circle key={y} cx="62" cy={y} r="3.4" fill="#b9b0b5" stroke={INK} strokeWidth="0.8" />)}
  </>
);

const s = { stroke: INK, strokeWidth: 1.5, strokeLinejoin: 'round' as const };

// A crossover blouse, tied at the front.
const blouse = (fill: string) => (
  <>
    <path d="M32 20 L50 30 L68 20 L90 34 L82 48 L72 43 V72 H28 V43 L18 48 L10 34 Z" fill={fill} {...s} />
    <path d="M32 20 L62 60" stroke={INK} strokeWidth="1.2" />
    <path d="M44 38 l-8 4 M56 54 l-8 4" stroke={INK} strokeWidth="1.4" />
  </>
);

// Each piece drawn flat, as if laid out on a bed sheet before a festival.
const PIECES = {
  topi: (
    <>
      <path d="M12 78 V40 L88 22 V78 Z" fill="url(#cloth-diamond-loom)" {...s} />
      <path d="M12 70 H88" stroke={INK} strokeWidth="1.5" />
    </>
  ),
  paga: (
    <>
      <path d="M72 64 Q82 80 76 96 M78 62 Q92 76 90 94" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="square" />
      <path d="M72 64 Q82 80 76 96 M78 62 Q92 76 90 94" fill="none" stroke="#f3efe8" strokeWidth="2.6" strokeLinecap="square" />
      <path d="M16 70 L50 10 L84 70 Z" fill="#f3efe8" {...s} />
      <path d="M16 70 H84 V76 H16 Z" fill="#f3efe8" {...s} />
    </>
  ),
  mekhli: (
    <>
      <path d="M36 6 L50 24 L64 6 L82 13 L74 38 L86 96 L14 96 L26 38 L18 13 Z" fill="url(#cloth-peaks-loom)" {...s} />
      <path d="M36 6 L62 44" stroke={INK} strokeWidth="1.5" />
    </>
  ),
  sim: (
    <>
      <path d="M22 14 H78 L90 92 H10 Z" fill="#b51f2c" {...s} />
      <path d="M62 14 L72 92" stroke={INK} strokeWidth="1.2" />
    </>
  ),
  ningkheng: (
    <>
      <path d="M36 10 H64 V90 H36 Z" fill="url(#cloth-lozenge-cotton)" {...s} />
      {Array.from({ length: 6 }, (_, i) => 38 + i * 4.8).map((x) => (
        <g key={x}>
          <line x1={x} y1="10" x2={x} y2="4" stroke={INK} strokeWidth="1.2" />
          <line x1={x} y1="90" x2={x} y2="96" stroke={INK} strokeWidth="1.2" />
        </g>
      ))}
    </>
  ),
  chhakchha: (
    <>
      <path d="M30 8 L46 16 V92 H14 L18 34 Z" fill="url(#cloth-allo)" {...s} />
      <path d="M70 8 L54 16 V92 H86 L82 34 Z" fill="url(#cloth-allo)" {...s} />
    </>
  ),
  ponche: (
    <>
      {beads(22, 34, 40, 15)}
      {beads(30, 26, 34, 12)}
      {beads(38, 18, 28, 9)}
    </>
  ),
  yarling: (
    <>
      {[32, 68].map((x) => (
        <g key={x}>
          <path d={`M${x} 18 q6 0 6 6`} fill="none" stroke={INK} strokeWidth="1.5" />
          <path d={`M${x} 30 C${x + 16} 46 ${x + 12} 72 ${x} 82 C${x - 12} 72 ${x - 16} 46 ${x} 30 Z`} fill="#f2a516" {...s} />
          <path d={`M${x} 34 V78 M${x} 50 l-7 14 M${x} 50 l7 14`} fill="none" stroke={INK} strokeWidth="1" />
        </g>
      ))}
    </>
  ),
  hukpangi: (
    <>
      <circle cx="50" cy="50" r="30" fill="none" stroke={INK} strokeWidth="13" />
      <circle cx="50" cy="50" r="30" fill="none" stroke="#b9b0b5" strokeWidth="10" />
    </>
  ),
  // Wound flat, with no hanging tail: the tail is worn only by Mangpa, Mangma, Nakchhong and Mundhum scholars.
  turban: (
    <>
      <path d="M16 72 Q12 40 50 26 Q88 40 84 72 Z" fill="#f3efe8" {...s} />
      <path d="M18 60 Q48 38 82 50 M20 68 Q50 48 83 60 M30 40 Q56 34 76 44" fill="none" stroke={INK} strokeWidth="1" />
    </>
  ),
  blouse: blouse('#f3efe8'),
  'blouse-dhaka': blouse('url(#cloth-lozenge-loom)'),
  'blouse-blue': blouse('#8cc4e8'),
  shirt: (
    <>
      <path d="M33 8 L50 18 L67 8 L90 22 L84 36 L74 32 L76 94 H24 L26 32 L16 36 L10 22 Z" fill="#f3efe8" {...s} />
      <path d="M33 8 L64 52" fill="none" stroke={INK} strokeWidth="1.2" />
      <path d="M46 30 l-7 2 M54 42 l-7 2 M62 52 l-7 2" stroke={INK} strokeWidth="1.2" />
    </>
  ),
  trousers: (
    <>
      <path d="M26 8 H74 L80 92 H60 L50 40 L40 92 H20 Z" fill="#f3efe8" {...s} />
      <path d="M26 15 H74" stroke={INK} strokeWidth="1" />
    </>
  ),
  cape: (
    <>
      <path d="M36 10 H64 L92 86 H8 Z" fill="url(#cloth-stripes)" {...s} />
      <path d="M36 10 H64" stroke={INK} strokeWidth="3" />
    </>
  ),
  shawl: (
    <>
      <path d="M8 18 H92 L50 86 Z" fill="url(#cloth-diamond-cotton)" {...s} />
      {Array.from({ length: 9 }, (_, i) => 12 + i * 9.5).map((x) => (
        <line key={x} x1={x} y1="18" x2={x} y2="11" stroke={INK} strokeWidth="1.2" />
      ))}
    </>
  ),
  coins: (
    <>
      <path d="M16 26 Q50 92 84 26" fill="none" stroke={INK} strokeWidth="1" />
      {beads(26, 34, 56, 9, '#f2a516', 5.5)}
    </>
  ),
  'sash-white': sash('#f3efe8'),
  'sash-saffron': sash('#f2a516'),
  'skirt-dots': (
    <>
      <path d="M22 14 H78 L90 92 H10 Z" fill="url(#cloth-dots)" {...s} />
      <path d="M62 14 L72 92" stroke="#f3efe8" strokeWidth="1.5" />
    </>
  ),
  headband: (
    <>
      <path d="M8 46 Q50 30 92 46 L92 58 Q50 42 8 58 Z" fill="#f3efe8" {...s} />
      <path d="M86 56 l4 18 M80 54 l2 18" stroke={INK} strokeWidth="1.5" />
    </>
  ),
  disc: (
    <>
      <circle cx="50" cy="50" r="30" fill="#f2a516" {...s} />
      <circle cx="50" cy="50" r="20" fill="none" stroke={INK} strokeWidth="1" strokeDasharray="2 3" />
      <circle cx="50" cy="50" r="7" fill="#b51f2c" {...s} />
    </>
  ),
  // A gold disc with no stone: the sirphul and sunko phul.
  'disc-gold': (
    <>
      <circle cx="50" cy="50" r="30" fill="#e8b84a" {...s} />
      <circle cx="50" cy="50" r="18" fill="none" stroke={INK} strokeWidth="1" />
    </>
  ),
  purse: (
    <>
      <path d="M30 30 Q50 22 70 30 L78 82 H22 Z" fill="#b51f2c" {...s} />
      <path d="M26 44 H74" stroke="#2f7d3a" strokeWidth="4" />
      <path d="M38 28 Q36 10 50 8 Q64 10 62 28" fill="none" stroke={INK} strokeWidth="1.5" />
    </>
  ),
  bhoto: vest('#7d1420', false),
  'bhoto-coins': vest('#7d1420', true),
  tilhari: (
    <>
      {beads(20, 32, 42, 15, '#2f7d3a', 2.6)}
      <path d="M44 66 H56 V86 L50 92 L44 86 Z" fill="#f2a516" {...s} />
    </>
  ),
  'coins-silver': (
    <>
      <path d="M16 26 Q50 92 84 26" fill="none" stroke={INK} strokeWidth="1" />
      {beads(26, 34, 56, 9, '#b9b0b5', 5.5)}
    </>
  ),
  'beads-white': (
    <>
      {beads(22, 34, 40, 15, '#f3efe8')}
      {beads(32, 24, 32, 11, '#f3efe8')}
    </>
  ),
  // Thread flowers (bung) hung on the chest on a cord. Their colours are not recorded.
  pechuri: (
    <>
      <path d="M20 8 Q50 56 80 8" fill="none" stroke={INK} strokeWidth="1.5" />
      <path d="M50 32 V46" stroke={INK} strokeWidth="2" />
      {(
        [
          [50, 52], [38, 62], [62, 62], [44, 76], [56, 76], [50, 89],
        ] as const
      ).map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="7.5" fill="#fbf8f2" stroke={INK} strokeWidth="1.2" strokeDasharray="1.5 1" />
      ))}
    </>
  ),
  coat: (
    <>
      <path d="M33 8 L50 18 L67 8 L90 22 L84 36 L74 32 L78 94 H22 L26 32 L16 36 L10 22 Z" fill="#1c1718" {...s} />
      <path d="M50 18 V94 M33 8 L44 40 L50 34 M67 8 L56 40 L50 34" fill="none" stroke="#8a8085" strokeWidth="1.5" />
    </>
  ),
  nesse: (
    <>
      {[30, 70].map((cx) => (
        <g key={cx}>
          <path d={`M${cx} 22 v10`} stroke={INK} strokeWidth="1.5" />
          <circle cx={cx} cy="52" r="18" fill="#e8b84a" {...s} />
          <circle cx={cx} cy="52" r="9" fill="none" stroke={INK} strokeWidth="1" />
        </g>
      ))}
    </>
  ),
  namloyee: (
    <>
      <path d="M18 10 Q50 70 82 10" fill="none" stroke={INK} strokeWidth="6" />
      <path d="M18 10 Q50 70 82 10" fill="none" stroke="#d4d8dc" strokeWidth="3.6" />
      <rect x="36" y="46" width="28" height="28" fill="#d4d8dc" {...s} />
      <rect x="44" y="54" width="12" height="12" fill="#e0604a" {...s} />
    </>
  ),
  bulaki: (
    <>
      <circle cx="50" cy="16" r="7" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M50 23 V36" stroke={INK} strokeWidth="2" />
      <path d="M50 36 C66 42 68 66 50 88 C32 66 34 42 50 36 Z" fill="#e8b84a" {...s} />
      <path d="M50 46 C58 52 58 66 50 78 C42 66 42 52 50 46 Z" fill="none" stroke={INK} strokeWidth="1" />
    </>
  ),
  'shawl-red': (
    <>
      <path d="M8 18 H92 L50 86 Z" fill="#b51f2c" {...s} />
      <path d="M16 24 H84 M24 30 H76" stroke="#f3efe8" strokeWidth="2.5" />
      {Array.from({ length: 9 }, (_, i) => 12 + i * 9.5).map((x) => (
        <line key={x} x1={x} y1="18" x2={x} y2="11" stroke={INK} strokeWidth="1.2" />
      ))}
    </>
  ),
};

export type Shape = keyof typeof PIECES;

/**
 * One piece of dress, drawn flat. Decorative: the name is always given in text beside it.
 * `plain`: no source records its colour, so it is drawn as line only (see .piece-plain in index.css).
 */
export const Piece: React.FC<{ shape: Shape; plain?: boolean; className?: string }> = ({ shape, plain, className = '' }) => (
  <svg viewBox="0 0 100 100" aria-hidden="true" className={`${plain ? 'piece-plain ' : ''}${className}`}>
    {PIECES[shape]}
  </svg>
);
