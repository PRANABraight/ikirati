import React, { useEffect, useRef, useState } from 'react';
import { readSash, tileUrl, PATTERNS, SASH_EVENT, type Weave } from '../lib/dhaka';

const HOUSE: Weave = { rows: [...PATTERNS.diamond], ground: 'cotton' };

// The patuka: a woven sash tied under the nav that weaves itself across as you read.
// Wears the reader's own pattern once they have woven one on the Home loom.
export const PatukaSash: React.FC = () => {
  const [weave, setWeave] = useState<Weave>(() => readSash() ?? HOUSE);
  const fill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onSash = (e: Event) => setWeave((e as CustomEvent<Weave | null>).detail ?? HOUSE);
    window.addEventListener(SASH_EVENT, onSash);
    return () => window.removeEventListener(SASH_EVENT, onSash);
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 1;
      // Whole repeats only, like cloth coming off the loom a motif at a time.
      const el = fill.current;
      if (el) el.style.clipPath = `inset(0 ${100 - Math.round(p * 40) * 2.5}% 0 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div aria-hidden="true" className="relative h-[18px] bg-cotton-deep border-t-2 border-ink">
      <div
        ref={fill}
        className="absolute inset-0 transition-[clip-path] duration-150 ease-out"
        style={{
          backgroundImage: tileUrl(weave.rows, weave.ground),
          backgroundSize: '32px 18px',
          imageRendering: 'pixelated',
          clipPath: 'inset(0 100% 0 0)',
        }}
      />
    </div>
  );
};
