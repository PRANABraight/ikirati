import React from 'react';
import { DhakaBand } from './DhakaBand';
import type { Pattern, Ground } from '../lib/dhaka';

// Rows of a dhaka cloth, alternating motif and ground the way a shawl is woven.
const ROWS: [Pattern, Ground][] = [
  ['lozenge', 'loom'],
  ['peaks', 'cotton'],
  ['diamond', 'loom'],
  ['peaks', 'loom'],
  ['lozenge', 'cotton'],
  ['diamond', 'loom'],
];

interface ClothPanelProps {
  image: string;
  alt: string;
  className?: string;
}

// A tall panel of woven cloth with a photograph set into it.
export const ClothPanel: React.FC<ClothPanelProps> = ({ image, alt, className = '' }) => (
  <figure className={`relative overflow-hidden bg-loom ${className}`}>
    <div aria-hidden="true" className="absolute inset-0 flex flex-col">
      {[...ROWS, ...ROWS, ...ROWS].map(([pattern, ground], i) => (
        <DhakaBand key={i} size="lg" pattern={pattern} ground={ground} />
      ))}
    </div>
    <img
      src={image}
      alt={alt}
      width={900}
      height={1100}
      className="cloth-photo absolute top-[54px] left-0 md:left-24 w-full md:w-[calc(100%-6rem)] object-cover object-top border-y-[3px] md:border-l-[3px] border-loom"
    />
  </figure>
);
