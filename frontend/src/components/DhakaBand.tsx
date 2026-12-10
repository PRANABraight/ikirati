import React from 'react';
import { TILES, type Pattern, type Ground } from '../lib/dhaka';

const CELL = { sm: 3, md: 4, lg: 6 } as const;

interface DhakaBandProps {
  size?: keyof typeof CELL;
  /** Weave in row by row once, like cloth coming off the loom. */
  weave?: boolean;
  pattern?: Pattern;
  ground?: Ground;
  className?: string;
}

export const DhakaBand: React.FC<DhakaBandProps> = ({ size = 'md', weave = false, pattern = 'diamond', ground = 'cotton', className = '' }) => {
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
