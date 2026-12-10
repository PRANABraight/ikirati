import React from 'react';

// Pixel dancers woven on the same thread grid as the bands: W cotton, Y marigold, K loom.
// Two poses each, swapped on the beat: arms raised, then arms swept out with a step.
type Pose = readonly string[];
const COLOR: Record<string, string> = { W: '#f3efe8', Y: '#f2a516', K: '#151114' };

const WOMAN: [Pose, Pose] = [
  [
    '.....K.....', '....YYY....', '....WWW....', 'W...WWW...W', '.W...W...W.', '..WWWWWWW..', '....WWW....',
    '....WWW....', '....YYY....', '...WWWWW...', '...WKWKW...', '..WWWWWWW..', '..WKWKWKW..', '..WWWWWWW..', '...W...W...',
  ],
  [
    '.....K.....', '....YYY....', '....WWW....', '...........', '.....W.....', '.WWWWWWWWW.', 'W...WWW...W',
    '....WWW....', '....YYY....', '...WWWWW...', '...WKWKW...', '..WWWWWWW..', '..WKWKWKW..', '..WWWWWWW..', '..W.....W..',
  ],
];
const MAN: [Pose, Pose] = [
  [
    '....WWW....', '....YYY....', '....WWW....', 'W...WWW...W', '.W...W...W.', '..WWWWWWW..', '....WWW....',
    '....WWW....', '....KKK....', '....WWW....', '....WWW....', '....W.W....', '....W.W....', '...W...W...', '...W...W...',
  ],
  [
    '....WWW....', '....YYY....', '....WWW....', '...........', '.....W.....', '.WWWWWWWWW.', 'W...WWW...W',
    '....WWW....', '....KKK....', '....WWW....', '....WWW....', '....W.W....', '....W..W...', '....W...W..', '....W......',
  ],
];

const rects = (pose: Pose) =>
  pose.flatMap((row, y) => [...row].map((c, x) => (COLOR[c] ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={COLOR[c]} /> : null)));

const Dancer: React.FC<{ poses: [Pose, Pose]; offbeat: boolean }> = ({ poses, offbeat }) => (
  <svg viewBox="0 0 11 15" shapeRendering="crispEdges" className="w-6 md:w-9 h-auto drop-shadow-[0_2px_0_rgba(21,17,20,0.35)]" style={{ '--beat': offbeat ? '-0.45s' : '0s' } as React.CSSProperties}>
    <g className="sakela-a">{rects(poses[0])}</g>
    <g className="sakela-b">{rects(poses[1])}</g>
  </svg>
);

// The ring's eight open arcs, between each photograph and each people's name.
const GAPS = Array.from({ length: 8 }, (_, k) => ((22.5 + k * 45) * Math.PI) / 180);

// The Sakela circle: a woman and a man in every open arc of the ring, stepping and swaying on the beat.
// Still under reduced motion.
export const SakelaDancers: React.FC = () => (
  <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
    {GAPS.map((a, k) => (
      <div
        key={k}
        className="absolute -translate-x-1/2 -translate-y-[85%]"
        style={{ left: `${50 + 49.5 * Math.cos(a)}%`, top: `${50 + 49.5 * Math.sin(a)}%` }}
      >
        <div className="flex sakela-sway" style={{ animationDelay: k % 2 ? '-0.9s' : '0s' }}>
          <Dancer poses={k % 2 ? MAN : WOMAN} offbeat={false} />
          <Dancer poses={k % 2 ? WOMAN : MAN} offbeat />
        </div>
      </div>
    ))}
  </div>
);
